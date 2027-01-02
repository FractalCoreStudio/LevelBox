"""Level Box 0.12-preview. Editor-only panel, loaded by EUW_LevelBox."""
from pathlib import Path
import json
import random
import os
import shutil
import subprocess
import time
import traceback
import uuid
import unreal as u
import levelbox_editor as lb
import levelbox_workflow as wf
from levelbox_studio import Studio
resume=None
open_view=None

PROJECT = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
SAVED = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_saved_dir())) / 'LevelBox'
ENGINE = PROJECT / 'LevelBox/Generator'
TAB = '/Game/LevelBox/Editor/EUW_LevelBox'
A = lb.A
L = u.get_editor_subsystem(u.LevelEditorSubsystem)
ED = u.get_editor_subsystem(u.EditorUtilitySubsystem)
V = u.Vector
H, W = u.HorizontalAlignment, u.VerticalAlignment
G = 'b7f66a'
FG = 'f2f4f6'
SUB = 'abb2bb'
BG = '191b1f'
BOX = '292c31'
LINE = '383c42'
INK = '14171b'
LAND = dict(coast='Küste',valley='Tal',mountains='Berge',flat='Ebene')
SIZE = {500:'500 m',1000:'1 km',2000:'2 km',4000:'4 km'}
COUNTRY = dict(de='Deutschland',jp='Japan',gb='Großbritannien',us='USA',fr='Frankreich')
STYLE = dict(modern='Modern',alpine='Alpin',japan='Japan',med='Mediterran',brick='Backstein')
DEFAULTS = dict(land='coast',size=1000,seed=28471,relief=65,water=35,density=55,
                town=True,country='de',styleSet='modern',maxSlope=32)
panel = None
handle = None


def color(code):
    return u.LinearColor(*[(int(code[i:i+2],16)/255)**2.2 for i in (0,2,4)],1)


def tint(code):
    return u.SlateColor(specified_color=color(code),color_use_rule=u.SlateColorStylingMode.USE_COLOR_SPECIFIED)


def brush(code,r=6,edge=None):
    outline=u.SlateBrushOutlineSettings(rounding_type=u.SlateBrushRoundingType.FIXED_RADIUS,
        corner_radii=u.Vector4(r,r,r,r),width=1 if edge else 0,color=tint(edge or code))
    return u.SlateBrush(draw_as=u.SlateBrushDrawType.ROUNDED_BOX,tint_color=tint(code),outline_settings=outline)


def pad(m):
    if isinstance(m,(int,float)): m=(m,m,m,m)
    return u.Margin(left=m[0],top=m[1],right=m[2],bottom=m[3])


def visible(w,show):
    w.set_visibility(u.SlateVisibility.VISIBLE if show else u.SlateVisibility.COLLAPSED)


def attach(parent,child,margin=0,fill=0,center=False):
    slot=parent.add_child(child)
    if margin:slot.set_padding(pad(margin))
    if fill:slot.set_size(u.SlateChildSize(value=fill,size_rule=u.SlateSizeRule.FILL))
    if center:slot.set_vertical_alignment(W.V_ALIGN_CENTER)
    return child


def read_settings(source):
    cfg=DEFAULTS.copy()
    for k in cfg:
        v=source.get(k,cfg[k])
        if k in ('land','size','country','styleSet'):
            if v not in dict(land=LAND,size=SIZE,country=COUNTRY,styleSet=STYLE)[k]:continue
        elif k=='town':
            if type(v)!=bool:continue
        elif type(v)!=int or not 0<=v<=(999999 if k=='seed' else 100):continue
        if k=='maxSlope':v=max(5,min(50,v))
        cfg[k]=v
    return cfg


def selected(kind):
    actors=A.get_selected_level_actors()
    if len(actors)==1:
        a=actors[0]
        if kind=='Map' and a.get_class()!=lb.bp('Map'):
            a=a.get_attach_parent_actor()
        if a and a.get_class()==lb.bp(kind):return a
    raise ValueError('Bitte genau einen BP_LB_'+kind+' auswählen.')


def bounds(owner):
    parts=[a.get_actor_bounds(False) for a in owner.get_attached_actors()
           if lb.TAG in map(str,a.get_editor_property('tags'))]
    if not parts:return owner.get_actor_bounds(False)
    lo=V(*(min(getattr(o,k)-getattr(e,k) for o,e in parts) for k in 'xyz'))
    hi=V(*(max(getattr(o,k)+getattr(e,k) for o,e in parts) for k in 'xyz'))
    return (hi+lo)*.5,(hi-lo)*.5


def focus(owner):
    origin,ext=bounds(owner)
    radius=max(ext.x,ext.y,500)
    u.get_editor_subsystem(u.UnrealEditorSubsystem).set_level_viewport_camera_info(
        origin+V(-.4,-1.17,1.59)*radius,u.Rotator(pitch=-51,yaw=71.1))
    A.set_selected_level_actors([owner])


def prepare_map(owner,style='modern',preserve_existing=False,detailed=()):
    def mesh(n):return u.load_asset(lb.ROOT+'Meshes/SM_LB_'+n)
    jp=style=='japan'
    rules={'tree':'Zelkova','house':'Machiya' if jp else 'Courtyard','shop':'Shophouse','tower':'Midrise',
           'station':'Shophouse','konbini':'Shophouse','fuel':'Petrol','lamp':'Lantern','stop':'Shelter','bench':'Seat','signpost':'Wayfinding',
           'plaza':'Piazza','parking':'Carpark','rock':'Boulder'}
    alts={'tree':'Hornbeam','house':'Courtyard' if jp else 'Machiya'}
    owner.modify()
    mats=dict(owner.get_editor_property('LayerMaterials'))
    for layer,name in [('water','River'),('terrain','Meadow'),('road','Asphalt'),('paths','Asphalt')]:
        if not mats.get(layer):mats[layer]=lb.material(name)
    owner.set_editor_property('LayerMaterials',mats)
    for prop,values in [('SlotMeshes',rules),('Alternates',alts)]:
        current=dict(owner.get_editor_property(prop))
        for key,name in values.items():
            if key in detailed:
                continue
            existing=current.get(key)
            if not existing or (not preserve_existing and existing.get_path_name().split('.')[0] in
                                [lb.ROOT+'Meshes/SM_LB_'+n for n in ('Fir','Loft','Arcade','Linden')]):
                current[key]=mesh(name)
        owner.set_editor_property(prop,current)


def safe_position(pos,size,tiles=None):
    tiles=tiles or {}
    wide=1+2*max(tiles.get('left',0),tiles.get('right',0))
    deep=1+2*max(tiles.get('top',0),tiles.get('bottom',0))
    # Avoid unrelated starter landscapes crossing through the sea and river beds.
    z=pos.z
    for a in wf.A.get_all_level_actors():
        if isinstance(a,u.LandscapeProxy):
            o,e=a.get_actor_bounds(False)
            if abs(pos.x-o.x)<size*50*wide+e.x and abs(pos.y-o.y)<size*50*deep+e.y:
                z=max(z,o.z+e.z+size*5+300)
    return V(pos.x,pos.y,z)


def free_location(size,tiles=None):
    extra=(tiles or {}).get('left',0)*100*size
    maps=wf.owners()
    edge=max([o.x+e.x for o,e in (bounds(a) for a in maps)]+[0])
    return safe_position(V(edge+size*50+extra+10000 if maps else 0,0,0),size,tiles)

def confirm_replacement(target):
    message='Generierte Inhalte von „'+target.get_actor_label()+'“ ersetzen? Änderungen an generierten Kindern gehen verloren. Eigene Regeln bleiben erhalten.'
    original=Path(target.get_editor_property('SourceFile').file_path)
    if (PROJECT/original).is_file():
        message+=' Nach Strg+Z können Flächen einen erneuten Import der vorherigen Quelldatei benötigen.'
    else:
        message+=' Für diese Karte ist keine vorherige Unreal-Quelldatei zum erneuten Import verfügbar.'
    return u.EditorDialog.show_message('Level Box',message,u.AppMsgType.YES_NO)==u.AppReturnType.YES


def apply_packet(packet,directory,replace=False,target_owner=None,persist=False):
    if L.is_in_play_in_editor():raise ValueError('Zuerst den Spielmodus beenden.')
    settings=packet['LevelBoxGenerator']['settings']
    old_selection=list(A.get_selected_level_actors())
    target=(target_owner if target_owner is not None else wf.current()) if replace else None
    if replace:
        if not u.SystemLibrary.is_valid(target) or target not in wf.owners():
            raise ValueError('Die Zielkarte ist im aktuellen Level nicht verfügbar.')
        if not confirm_replacement(target):
            return None
    if persist:
        directory=wf.persist(directory)
    source=u.FilePath(file_path=os.path.relpath(directory/'Map.levelbox.ue.json',PROJECT).replace(chr(92),'/'))
    with u.ScopedEditorTransaction('Level Box | Karte erzeugen'):
        if not target:
            pos=free_location(settings['size'],packet.get('Tiles'))
            target=A.spawn_actor_from_class(lb.bp('Map'),pos)
            if not target:raise RuntimeError('Karten-Actor konnte nicht erstellt werden.')
            target.set_actor_location(pos,False,True)
        try:
            if not replace:
                target.set_actor_label('Level Box · '+LAND[settings['land']]+' '+str(settings['seed']))
            prev=[dict(target.get_editor_property(k)) for k in ('SlotMeshes','Alternates','LayerMaterials')]
            detail_slots={s['Layer'] for s in packet['Surfaces'] if s.get('OwnerId')}
            prepare_map(target,settings.get('styleSet'),preserve_existing=replace,detailed=detail_slots)
            lb.rebuild(target,packet)
        except Exception:
            if replace:target.set_editor_properties(dict(SlotMeshes=prev[0],Alternates=prev[1],LayerMaterials=prev[2]))
            else:
                A.destroy_actor(target)
                A.set_selected_level_actors(old_selection)
            raise
        # A generated map's recipe travels inside NetworkJSON. The export is a local cache.
        target.modify()
        target.set_editor_property('SourceFile',source)
    focus(target)
    return target


class Panel:
    def __init__(self,widget):
        self.widget=widget
        self.tab_id=ED.get_tab_id_from_blueprint(u.load_asset(TAB))
        self.root=widget.get_editor_property('LevelBoxRoot')
        self.tree=self.root.get_outer()
        self.cfg=DEFAULTS.copy()
        self.page='Generator'
        self.compact=False
        self.mode='new'
        self.zoom=False
        self.authored=False
        self.due=time.monotonic()+.45
        self.job=None
        self.directory=None
        self.preview_cfg=None
        self.summary=None
        self.notice='Vorschau wird automatisch geladen.'
        self.issue=False
        self.textures={}
        self.time=0
        self.request=None
        self.pending=False
        self.redraw=False
        self.busy=False
        self.last=0
        self.buttons={}
        self.view='workbench'
        self.studio_session=Studio()
        self.studio_shell=None
        self.studio_browser=None
        self.studio_url=None
        self.studio_navigation=None
        self.browser_probe_at=0
        self.map_changed=self.studio_session.on_map_changed
        L.get_editor_property('on_map_changed').add_callable(self.map_changed)
        try:
            state=json.loads((SAVED/'Panel.json').read_text('utf-8'))
            self.cfg=read_settings(state['settings'])
            if state.get('version')==2 and state['id'] in ('0','1','2'):
                self.ready(SAVED/'Preview'/state['id'])
                self.due=0
                self.authored=state.get('authored',False)
        except (OSError,ValueError,TypeError,KeyError):pass

        global resume
        if resume:
            self.message(*resume)
            resume=None

    def make(self,cls,**props):
        obj=cls(outer=self.tree)
        if props:obj.set_editor_properties(props)
        return obj

    def text(self,s,size=10,col=FG,bold=False,wrap=False,center=False):
        x=self.make(u.TextBlock)
        f=x.get_editor_property('font')
        f.set_editor_properties(dict(size=size,typeface_font_name='Bold' if bold else 'Regular'))
        x.set_font(f)
        x.set_text(str(s))
        x.set_color_and_opacity(tint(col))
        if wrap:x.set_auto_wrap_text(True)
        if center:x.set_editor_property('justification',u.TextJustify.CENTER)
        return x

    def area(self,col,margin=0,r=0,edge=None):
        x=self.make(u.Border)
        x.set_brush(brush(col,r,edge))
        x.set_padding(pad(margin))
        return x

    def size(self,x,width=0,height=0):
        box=self.make(u.SizeBox)
        if width:box.set_width_override(width)
        if height:box.set_height_override(height)
        box.add_child(x)
        return box

    def picture(self,path):
        key=str(path)
        if key not in self.textures:
            tex=u.RenderingLibrary.import_file_as_texture2d(self.widget,key)
            if not tex:raise ValueError('Bild fehlt: '+path.name)
            self.textures[key]=tex
        image=self.make(u.Image)
        image.set_brush_from_texture(self.textures[key],True)
        return image

    def fit(self,obj,stretch=u.Stretch.SCALE_TO_FIT):
        box=self.make(u.ScaleBox)
        box.set_stretch(stretch)
        box.add_child(obj)
        return box

    def style(self,b,mode):
        bg,hover,edge={ 'active':('283822','364b2a',G),'main':(G,'caff8c',None),
            'quiet':(BG,BOX,None),'base':(BOX,'373b42',None),'warn':('472e2c','663c36',None)}[mode]
        st=u.ButtonStyle(normal=brush(bg,6,edge),hovered=brush(hover,6,edge),
            pressed=brush('87bf44' if mode=='main' else '41464d'),disabled=brush('23262b'),
            normal_padding=pad(0),pressed_padding=pad((0,1,0,0)))
        b.set_style(st)

    def bind(self,item,event,fn):
        item.get_editor_property(event).add_callable(fn)
        self.callbacks.append(fn)

    def button(self,s,fn,mode='base',height=32,tip='',content=None,enabled=True):
        b=self.make(u.Button)
        self.style(b,mode)
        col=INK if mode=='main' else G if mode=='active' else SUB if mode=='quiet' else FG
        label=content or self.text(s,10 if mode=='main' else 9,col if enabled else '757d86',True,center=True)
        slot=b.add_child(label)
        slot.set_padding(pad(2))
        slot.set_horizontal_alignment(H.H_ALIGN_FILL)
        slot.set_vertical_alignment(W.V_ALIGN_CENTER)
        b.set_is_enabled(enabled)
        if tip:b.set_tool_tip_text(tip)
        self.bind(b,'on_clicked',lambda:self.queue(fn))
        self.buttons[s]=b
        return self.size(b,height=height)

    def queue(self,fn):
        if not self.busy and not self.request:self.request=fn

    def row(self,parent,margin=0):
        return attach(parent,self.make(u.HorizontalBox),margin)

    def caption(self,p,s):
        return attach(p,self.text(s,9,SUB,True), (0,12,0,6))

    def message(self,s,error=False):
        self.notice=str(s)
        self.issue=error
        self.redraw=True

    def studio_status(self):
        session=self.studio_session
        self.studio_notice.set_text(session.status)
        self.studio_notice.set_color_and_opacity(tint('ffa492' if session.error else SUB))
        owner=session.target()
        level=session.level_package.rsplit('/',1)[-1].split('.')[0] if session.level_package else '–'
        self.studio_title.set_text(f'{level} · {owner.get_actor_label()}' if owner else level)
        valid=session.can_apply()
        self.buttons['Im Level platzieren'].set_is_enabled(valid)
        self.buttons['Neues Level erstellen'].set_is_enabled(valid)
        self.buttons['Karte aktualisieren'].set_is_enabled(valid and owner is not None)
        self.buttons['Vorschau im Level'].set_is_enabled(valid)
        self.buttons['Exportordner'].set_is_enabled(session.folder is not None)
        visible(self.studio_recover,session.recovery is not None)
        visible(self.studio_repair,session.geometry_recovery_target() is not None)
        active=session.viewport.station is not None and session.same_level() and not L.is_in_play_in_editor()
        visible(self.station_history,active)
        if self.studio_url!=session.url:
            self.studio_canvas.clear_children()
            self.studio_browser=None
            self.studio_url=session.url
            if session.url:
                browser=self.make(u.WebBrowser,initial_url=session.url)
                self.bind(browser,'on_before_popup',lambda url,frame:None)
                self.bind(browser,'on_url_changed',self.studio_navigation_changed)
                self.bind(browser,'on_console_message',self.studio_console)
                self.studio_canvas.add_child(browser)
                self.studio_browser=browser
                self.studio_canvas.set_horizontal_alignment(H.H_ALIGN_FILL)
                self.studio_canvas.set_vertical_alignment(W.V_ALIGN_FILL)
                self.browser_probe_at=time.monotonic()+3
        if self.studio_browser and self.studio_navigation:
            self.studio_navigation=None
            self.studio_browser.load_url(self.studio_url)
        if self.studio_browser and self.browser_probe_at and time.monotonic()>=self.browser_probe_at:
            if self.studio_browser.get_url()==self.studio_url and self.studio_browser.get_title_text():
                self.browser_probe_at=0
                self.studio_browser.execute_javascript(
                    'console.info("Level Box Studio WebGL2: " + Boolean(document.createElement("canvas").getContext("webgl2")))')

    def studio_navigation_changed(self,text):
        url=str(text)
        if url not in ('','about:blank',self.studio_url):
            self.studio_navigation=url

    def studio_console(self,message,source,line):
        if str(message).startswith('Level Box Studio WebGL2:'):
            u.log(str(message))
        elif 'WebGL' in str(message):
            u.log_warning('Level Box Studio | '+str(message)[:200])

    def render_studio(self):
        if not self.studio_shell:
            self.root.clear_children()
            self.root.set_brush(brush(BG,0))
            self.root.set_padding(pad(0))
            self.root.set_horizontal_alignment(H.H_ALIGN_FILL)
            self.root.set_vertical_alignment(W.V_ALIGN_FILL)
            self.callbacks=[]
            self.buttons={}
            shell=self.studio_shell=attach(self.root,self.make(u.VerticalBox))
            header=attach(shell,self.area(INK,(8,6,8,6)))
            toolbar=attach(header,self.make(u.VerticalBox))
            row=self.row(toolbar)
            for label,action in (
                    ('Aktive Karte',self.edit_map),('Leere Karte',lambda:self.show_studio(None)),
                    ('Nordhafen',lambda:self.show_studio(PROJECT/'LevelBox/Examples/Nordhafen.levelbox.json')),
                    ('Exportordner',self.studio_session.show_exports),
                    ('Unreal-Werkzeuge',self.show_workbench)):
                attach(row,self.button(label,action,height=28),(0,0,6,0))
            self.studio_recover=attach(row,self.button('Entwurf wiederherstellen',self.studio_session.restore_draft,height=28),
                                       (0,0,6,0))
            self.studio_title=attach(row,self.text('',9,SUB,wrap=True),(4,0,0,0),1,True)
            row=self.row(toolbar,(0,5,0,0))
            attach(row,self.button('Vorschau im Level',self.studio_session.viewport_preview,height=28),(0,0,6,0))
            for label,mode in (('Im Level platzieren','add'),('Karte aktualisieren','replace'),
                               ('Neues Level erstellen','new')):
                attach(row,self.button(label,lambda mode=mode:self.studio_session.apply(mode),height=28),
                       (0,0,6,0))
            self.studio_repair=attach(row,self.button('Geometrie wiederherstellen',self.studio_session.restore_geometry,
                height=28,tip='Importiert die generierten Inhalte aus der vorherigen Unreal-Quelldatei erneut.'),(0,0,6,0))
            self.studio_notice=attach(row,self.text('',9,SUB,wrap=True),(4,0,0,0),1,True)
            self.station_history=self.row(toolbar,(0,4,0,0))
            for label,op in (('Entwurf zurück','undo'),('Wiederholen','redo')):
                attach(self.station_history,self.button(label,lambda op=op:self.station_command(op),
                    height=26,tip='Betrifft den letzten Schritt im Studio-Entwurf.'),(0,0,6,0))
            attach(self.station_history,self.text('Bahnhof · Lokale Vorschau im Viewport',9,SUB,wrap=True),(4,0,0,0),1,True)
            self.studio_canvas=attach(shell,self.area(BG),fill=1)
        self.studio_status()

    def station_command(self,op):
        view=self.studio_session.viewport
        if view.station and self.studio_browser and self.studio_browser.get_url()==self.studio_session.url:
            view.send(self.studio_browser,op,view.station['id'])

    def show_workbench(self):
        self.studio_session.viewport.release()
        self.view='workbench'
        self.studio_shell=None
        self.studio_browser=None
        self.studio_url=None
        self.redraw=True

    def show_studio(self,source,owner=None):
        self.view='studio'
        self.redraw=True
        try:
            self.studio_session.open(source,owner)
        except Exception as exc:
            self.studio_session.tell(str(exc),True)
            u.log_warning('Level Box Studio | '+traceback.format_exc())

    def default_studio(self):
        if self.studio_session.folder:
            self.view='studio'
            self.redraw=True
            return
        try:
            owner=wf.current()
            source=wf.project(owner)
        except ValueError:
            source=owner=None
        self.show_studio(source,owner)

    def change(self,key,val):
        if self.cfg[key]==val:return
        self.cfg[key]=val
        self.invalidate()
        self.redraw=True

    def choose(self,p,key,options):
        row=self.row(p)
        for i,(v,s) in enumerate(options.items()):
            attach(row,self.button(s,lambda v=v:self.change(key,v),'active' if self.cfg[key]==v else 'base',29),
                   (5 if i else 0,0,0,0),1)

    def cycle(self,p,name,key,options):
        row=self.row(p,(0,5,0,0))
        attach(row,self.text(name,10),fill=1,center=True)
        values=list(options)
        def advance():self.change(key,values[(values.index(self.cfg[key])+1)%len(values)])
        attach(row,self.size(self.button(options[self.cfg[key]]+'   ›',advance,height=28,tip='Weiter zur nächsten Option'),136))

    def slider(self,p,key,label):
        row=self.row(p,(0,8,0,0))
        attach(row,self.text(label,10),fill=1,center=True)
        units='°' if key=='maxSlope' else ' %'
        value=attach(row,self.text(str(self.cfg[key])+units,10,G,True))
        s=self.make(u.Slider,mouse_uses_step=True)
        st=s.get_editor_property('widget_style')
        st.set_editor_property('bar_thickness',4)
        for attr in ('normal_bar_image','hovered_bar_image'):
            st.set_editor_property(attr,brush('ffffff',2))
        for attr in ('normal_thumb_image','hovered_thumb_image'):
            knob=brush('ffffff',6)
            knob.set_editor_property('image_size',u.DeprecateSlateVector2D(x=12,y=12))
            st.set_editor_property(attr,knob)
        s.set_editor_property('widget_style',st)
        s.set_min_value(5 if key=='maxSlope' else 0)
        s.set_max_value(50 if key=='maxSlope' else 100)
        s.set_step_size(1)
        s.set_value(self.cfg[key])
        s.set_slider_bar_color(color('666f77'))
        s.set_slider_handle_color(color(G))
        def moved(n):
            if self.cfg[key]==int(round(n)):return
            self.cfg[key]=int(round(n))
            value.set_text(str(self.cfg[key])+units)
            self.invalidate()
        self.bind(s,'on_value_changed',moved)
        attach(p,self.size(s,height=16))


    def controls(self,p):
        attach(p,self.text('Landschaft',11,FG,True),(0,0,0,8))
        row=self.row(p)
        for i,k in enumerate(['coast','valley','mountains']):
            chosen=self.cfg['land']==k
            card=self.make(u.VerticalBox)
            pic=self.fit(self.picture(ENGINE/'Art'/(k+'.png')),u.Stretch.SCALE_TO_FILL)
            pic.set_editor_property('clipping',u.WidgetClipping.CLIP_TO_BOUNDS)
            attach(card,self.size(pic,height=52))
            attach(card,self.text(LAND[k],9,G if chosen else FG,True,center=True),(0,4,0,3))
            attach(row,self.button(LAND[k],lambda k=k:self.change('land',k),'active' if chosen else 'base',82,content=card),
                   (5 if i else 0,0,0,0),1)
        self.caption(p,'Kartengröße')
        self.choose(p,'size',SIZE)
        row=self.row(p,(0,10,0,2))
        attach(row,self.text('Seed',10),fill=1,center=True)
        seed=self.make(u.SpinBox,min_fractional_digits=0,max_fractional_digits=0,delta=1.0,always_uses_delta_snap=True)
        f=seed.get_editor_property('font')
        f.set_editor_property('size',10)
        seed.set_editor_property('font',f)
        seed.set_min_value(0)
        seed.set_max_value(999999)
        seed.set_value(self.cfg['seed'])
        def changed(val):
            if self.cfg['seed']==round(val):return
            self.cfg['seed']=round(val)
            self.invalidate()
        self.bind(seed,'on_value_changed',changed)
        attach(row,self.size(seed,104,28))
        attach(row,self.size(self.button('Zufall',lambda:self.change('seed',random.randrange(1000000)),height=28,
               tip='Neuen Seed würfeln. Die Karte im Level bleibt unverändert.'),65),(5,0,0,0))
        if self.cfg['land']!='flat':
            self.slider(p,'relief','Geländehöhe')
            self.slider(p,'water','Wasserstand')
        else:attach(p,self.text('Ebene ohne Höhenprofil',9,G),(0,12,0,2))
        self.slider(p,'density','Walddichte')
        row=self.row(p,(0,9,0,0))
        attach(row,self.text('Straßen & Gebäude',10),fill=1,center=True)
        val=self.cfg['town']
        attach(row,self.size(self.button('An' if val else 'Aus',lambda:self.change('town',not val),'active' if val else 'base',26),60))
        if val:
            self.cycle(p,'Region','country',COUNTRY)
            self.cycle(p,'Baustil','styleSet',STYLE)
            self.slider(p,'maxSlope','Max. Steigung')
        row=self.row(p,(0,10,0,0))
        attach(row,self.button('Leere Ebene',self.flat,'quiet',26),fill=1)
        attach(row,self.button('Zurücksetzen',self.reset,'quiet',26),fill=1)

    def flat(self):
        self.cfg.update(land='flat',town=False,density=0)
        self.invalidate()
        self.redraw=True

    def reset(self):
        self.cfg=DEFAULTS.copy()
        self.invalidate()
        self.redraw=True

    def invalidate(self):
        valid=self.cfg==self.preview_cfg and not self.job
        self.due=0 if valid else time.monotonic()+.5
        self.notice='Vorschau ist aktuell.' if valid else 'Vorschau wird automatisch aktualisiert …'
        self.issue=False
        for key in ['Entwurf platzieren','Studio öffnen']:
            if key in self.buttons:self.buttons[key].set_is_enabled(valid)
        if hasattr(self,'status'):self.status.set_text(self.notice)
        if hasattr(self,'preview') and u.SystemLibrary.is_valid(self.preview):self.preview.set_render_opacity(1.0 if valid else 0.48)

    def result(self,p):
        valid=self.preview_cfg==self.cfg and not self.job and not self.due
        row=self.row(p)
        attach(row,self.text('Vorschau',11,FG,True),fill=1)
        attach(row,self.text('Aktualisiere …' if self.job or self.due else 'Draufsicht' if self.summary else 'Noch kein Entwurf',9,SUB))
        bg=self.area(INK,5,7,LINE)
        if self.summary:
            pic=self.fit(self.picture(self.directory/'Preview.png'))
            badge=self.summary
            cfg=self.preview_cfg
            detail=f"{LAND[cfg['land']]}   /   {SIZE[cfg['size']]}   /   Seed {cfg['seed']}"
            if badge.get('tiles',1)>1:detail+=f"  ·  {badge['tiles']} Kacheln"
            if badge.get('lights',0):detail+=f"  ·  {badge['lights']} Lichter"
        else:
            title='Ebene' if self.cfg['land']=='flat' else self.cfg['land']
            pic=self.fit(self.picture(ENGINE/'Art'/('mark.png' if title=='Ebene' else title+'.png')))
            detail='Motiv aus der Webapp'
        self.preview=pic
        if not valid and self.summary:pic.set_render_opacity(.48)
        picture=self.button('Vergrößern',self.toggle_zoom,'quiet',428 if self.zoom else 208,
                            'Klicken zum Vergrößern oder Verkleinern',content=pic)
        bg.add_child(picture)
        attach(p,bg,(0,9,0,6))
        attach(p,self.text(detail,9,SUB,center=True))
        if self.summary:
            row=self.row(p,(0,10,0,2))
            for key,tag in [('routes','Routen'),('buildings','Bauten'),('trees','Bäume')]:
                col=attach(row,self.make(u.VerticalBox),fill=1)
                attach(col,self.text(badge[key],13,FG,True,center=True))
                attach(col,self.text(tag,8,SUB,center=True))
        self.caption(p,'Platzierung')
        row=self.row(p)
        for i,(key,title) in enumerate([('new','Neues Level'),('add','Im Level'),('replace','Ersetzen')]):
            attach(row,self.button(title,lambda k=key:self.choose_mode(k),'active' if self.mode==key else 'base',30),
                   (4 if i else 0,0,0,0),1)
        hint={'new':'Eigene Karte mit Tageslicht. Das aktuelle Level bleibt erhalten.',
              'add':'Zusätzliche Karte im offenen Level, mit Abstand zu anderen Karten.',
              'replace':'Nur generierte Inhalte der gewählten Karte nach Bestätigung ersetzen.'}[self.mode]
        attach(p,self.text(hint,9,SUB,wrap=True),(0,7,0,7))
        attach(p,self.button('Entwurf platzieren',self.commit,'main' if valid else 'base',36,enabled=valid))
        row=self.row(p,(0,6,0,0))
        attach(row,self.button('Vorschau neu laden',self.refresh,'base',30,enabled=not self.job),fill=1)
        attach(row,self.button('Karte einpassen',self.frame,'quiet',30),fill=1)

    def toggle_zoom(self):
        self.zoom=not self.zoom
        self.redraw=True

    def choose_mode(self,key):
        self.mode=key
        self.redraw=True

    def tools(self,p):
        attach(p,self.text('Aktive Karte',12,FG,True))
        attach(p,self.text('Bei mehreren Karten ein Objekt der gewünschten Karte auswählen.',9,SUB,wrap=True),(0,5,0,9))
        for label,action in [('Karte im Studio öffnen',self.edit_map),('Originalprojekt laden',self.original),('Karte einpassen',self.frame),
                             ('Generatorwerte laden',self.from_actor),('Geometrie prüfen',self.check),
                             ('Webdatei importieren',self.web),('Karten-Actor anlegen',self.empty)]:
            attach(p,self.button(label,action,height=32),(0,0,0,5))
        if self.directory:
            attach(p,self.button('Web-Projektpfad kopieren',self.copy_path,height=32),(0,0,0,5))
        revisions=list((SAVED/'Studio').glob('*/transfer-*.json'))
        if revisions:
            latest=max(revisions,key=lambda x:x.stat().st_mtime_ns)
            attach(p,self.button('Letzten Studio-Stand laden',lambda:self.start(latest),height=32),(0,0,0,5))
        self.caption(p,'Gespeicherte Level')
        for path in sorted(u.EditorAssetLibrary.list_assets(lb.ROOT+'Maps'),reverse=True):
            if '_HLOD' not in path and path.rsplit('/',1)[1].startswith('L_LB_') and '/' not in path.split('/Maps/')[1]:
                attach(p,self.button(path.split('.')[-1],lambda path=path:wf.switch(path.split('.')[0]),height=31),(0,0,0,4))
        draft=SAVED/'Drafts/UserBeforeUpgrade/Map.levelbox.json'
        if draft.is_file():
            attach(p,self.button('Entwurf vor Update',lambda:self.start(draft),height=31),(0,4,0,4))


    def placement(self,p):
        attach(p,self.text('Straßen und Flüsse',12,FG,True))
        attach(p,self.text('Spline im Level verschieben. Danach Gelände, Ufer und Bauplätze aus dem neuen Verlauf berechnen.',9,SUB,wrap=True),(0,6,0,9))
        attach(p,self.button('Spline-Änderungen übernehmen',self.splines,'active',35),(0,0,0,12))
        attach(p,self.text('Manuell platzieren',12,FG,True))
        attach(p,self.text('Platziert am Treffer in der Mitte der Editoransicht. Position wird auf 10 cm gerundet.',10,SUB,wrap=True),(0,5,0,9))
        for k,s in [('Route','Straße'),('Block','Gebäude'),('Avenue','Pollerreihe')]:
            attach(p,self.button(s+' platzieren',lambda k=k:self.place(k),height=34),(0,0,0,6))
        self.caption(p,'Laternen')
        row=self.row(p)
        attach(row,self.button('Tag',lambda:self.lamps(0),height=29),fill=1)
        attach(row,self.button('Dämmerung',lambda:self.lamps(.45),height=29),(4,0,0,0),1)
        attach(row,self.button('Nacht',lambda:self.lamps(1),height=29),(4,0,0,0),1)
        self.caption(p,'Gelände')
        attach(p,self.button('Straße projizieren',self.conform,height=34))
        attach(p,self.text('Die Kontrollpunkte der ausgewählten Straße folgen der obersten Kollision. Brücken sind ausgenommen.',9,SUB,wrap=True),(0,7,0,4))
        attach(p,self.button('Navigation neu aufbauen',self.nav,height=34),(0,6,0,0))

    def render(self):
        self.redraw=False
        if self.view=='studio':
            self.render_studio()
            return
        self.callbacks=[]
        self.buttons={}
        self.root.clear_children()
        self.root.set_brush(brush(BG,0))
        self.root.set_padding(pad(0))
        self.root.set_horizontal_alignment(H.H_ALIGN_FILL)
        self.root.set_vertical_alignment(W.V_ALIGN_FILL)
        body=attach(self.root,self.make(u.VerticalBox))
        head=attach(body,self.area(INK,(14,9,14,9)))
        top=attach(head,self.make(u.HorizontalBox))
        mark=self.picture(ENGINE/'Art/mark.png')
        attach(top,self.size(mark,27,27),center=True)
        attach(top,self.text('Level Box',14,FG,True),(7,0,0,0),1,True)
        if not self.compact:
            attach(top,self.text('UNREAL   /   0.11',8,SUB,True),(0,0,10,0),center=True)
        row=self.row(body,(14,9,14,0)) if self.compact else top
        for page in ['Generator','Werkzeuge']:
            btn=self.button(page,lambda page=page:self.switch(page),'active' if self.page==page else 'base',30)
            attach(row,btn if self.compact else self.size(btn,102),(6,0,0,0),1 if self.compact else 0,True)
        bar=self.row(body,(14,9,14,0))
        attach(bar,self.button('Studio öffnen',self.studio,'main',35,'Öffnet den Entwurf direkt im Unreal-Studio.',enabled=bool(self.directory and not self.job and not self.due and self.cfg==self.preview_cfg)),fill=1)
        attach(bar,self.button('Level bearbeiten',self.edit_map,'base',35,'Gespeicherte Karte im Studio öffnen.'),(6,0,0,0),1)
        scroll=attach(body,self.make(u.ScrollBox),fill=1)
        layout=attach(scroll,self.make(u.VerticalBox if self.compact else u.HorizontalBox))
        for i,fn in enumerate([self.controls,self.result] if self.page=='Generator' else [self.tools,self.placement]):
            outer=self.area(BG if not i else '202328',15,0)
            attach(layout,outer,fill=0 if self.compact else 1)
            inner=attach(outer,self.make(u.VerticalBox))
            fn(inner)
        foot=attach(body,self.area(INK,(14,9,14,10)))
        self.status=attach(foot,self.text(self.notice,9,'ffa492' if self.issue else SUB,wrap=True))
        self.scroll=scroll

    def switch(self,page):
        self.page=page
        self.message('Vorschau vor dem Platzieren prüfen.' if page=='Generator' else 'Neue Objekte bleiben beim Reimport erhalten.')


    def refresh(self):
        if self.authored and self.directory and self.cfg==self.preview_cfg:
            self.start(self.directory/'Map.levelbox.json')
        else:self.start()

    def start(self,source=None,edits=None):
        if self.job:
            if source:raise ValueError('Bitte die aktuelle Berechnung abwarten.')
            return
        self.due=0
        if source:
            if source.stat().st_size>32000000:raise ValueError('Projekt überschreitet 32 MB.')
            self.cfg=read_settings(json.loads(source.read_text('utf-8-sig'))['settings'])
            self.page='Generator'
        # Three rotating preview folders. Placed maps and incoming Studio revisions are permanent.
        slot=next(str(i) for i in range(3) if SAVED/'Preview'/str(i)!=self.directory and
                  (not source or SAVED/'Preview'/str(i)!=source.parent))
        folder=SAVED/'Preview'/slot
        folder.mkdir(parents=True,exist_ok=True)
        for name in ('source.json','edits.json','Map.levelbox.json','Map.levelbox.ue.json','Summary.json','Preview.png'):
            (folder/name).unlink(missing_ok=True)
        self.running=self.cfg.copy()
        self.from_source=bool(source)
        (folder/'settings.json').write_text(json.dumps(self.running),encoding='utf-8')
        if source:shutil.copyfile(source,folder/'source.json')
        if edits:(folder/'edits.json').write_text(json.dumps(edits),encoding='utf-8')
        self.dest=folder
        self.last=time.monotonic()
        self.job=wf.launch('levelbox-next.cjs',folder)
        self.message('Karte wird lokal berechnet …')

    def studio(self):
        if self.job or self.due or not self.directory or self.cfg!=self.preview_cfg:raise ValueError('Vorschau wird vorbereitet.')
        self.show_studio(self.directory/'Map.levelbox.json')

    def edit_map(self):
        owner=wf.current()
        self.show_studio(wf.project(owner),owner)

    def original(self):
        self.start(wf.project(wf.current()))
        self.mode='replace'

    def splines(self):
        source,edits=wf.spline_edits()
        self.start(source,edits)
        self.mode='replace'
        self.message(f'{len(edits)} Spline-Änderungen werden eingepasst. Danach Ersetzen bestätigen.')


    def ready(self,folder):
        info=json.loads((folder/'Summary.json').read_text('utf-8'))
        if not all((folder/n).is_file() for n in ('Preview.png','Map.levelbox.ue.json','Map.levelbox.json')):
            raise ValueError('Unvollständige Vorschau. Bitte erneut erzeugen.')
        self.preview_cfg=read_settings(json.loads((folder/'settings.json').read_text('utf-8')))
        if self.directory:self.textures.pop(str(self.directory/'Preview.png'),None)
        self.directory=folder
        self.summary=info
        self.message('Vorschau bereit. Änderungen am Generator erzeugen einen neuen Entwurf.' if self.cfg==self.preview_cfg else 'Vorschau wird aktualisiert …')

    def commit(self):
        if self.due or self.job or self.cfg!=self.preview_cfg or not self.directory:
            raise ValueError('Bitte zuerst die Vorschau aktualisieren.')
        file=self.directory/'Map.levelbox.ue.json'
        if file.stat().st_size>256*1024*1024:raise ValueError('Export über 256 MiB.')
        packet=json.loads(file.read_text('utf-8'))
        if read_settings(packet['LevelBoxGenerator']['settings'])!=self.cfg:
            raise ValueError('Vorschau stimmt nicht mehr überein.')
        if self.mode=='new':
            wf.clean()
            self.message('Erstelle '+wf.switch(directory=wf.persist(self.directory)))
            return
        if self.mode=='replace':wf.current()
        owner=apply_packet(packet,self.directory,self.mode=='replace',persist=True)
        if owner:
            state=' aktualisiert.' if self.mode=='replace' else ' platziert. Level speichern oder mit Strg+Z zurücknehmen.'
            self.message(owner.get_actor_label()+state)

    def from_actor(self):
        fields=json.loads(wf.current().get_editor_property('NetworkJSON') or '{}')
        info=fields.get('LevelBoxGenerator')
        if not info:raise ValueError('Die Auswahl enthält kein Rezept aus dem Unreal-Generator.')
        self.cfg=read_settings(info['settings'])
        self.page='Generator'
        self.invalidate()
        self.redraw=True

    def frame(self):
        owner=wf.current()
        focus(owner)
        self.message(owner.get_actor_label()+' im Fokus.')

    def copy_path(self):
        path=self.directory/'Map.levelbox.json'
        if not path.is_file():raise ValueError('Keine Projektdatei gefunden.')
        u.SystemLibrary.clipboard_copy(str(path))
        self.message('Pfad der letzten Vorschau kopiert. In der Webapp über „Projekt öffnen“ verwenden.')

    def empty(self):
        with u.ScopedEditorTransaction('Level Box | Importziel'):
            a=A.spawn_actor_from_class(lb.bp('Map'),free_location(1000))
            prepare_map(a)
            a.set_actor_label('Level Box · Web Import')
            A.set_selected_level_actors([a])
        self.message('Source File in den Details auswählen und anschließend importieren.')

    def web(self):
        owner=wf.current()
        if not owner.get_editor_property('SourceFile').file_path:
            raise ValueError('Source File in den Details der Karte auswählen.')
        if owner.get_attached_actors() and u.EditorDialog.show_message('Level Box','Generierte Inhalte von „'+owner.get_actor_label()+'“ neu importieren?',u.AppMsgType.YES_NO)!=u.AppReturnType.YES:return
        result=lb.rebuild(owner)
        focus(owner)
        self.message(result)

    def check(self):
        owner=wf.current()
        children=[a for a in owner.get_attached_actors() if lb.TAG in map(str,a.get_editor_property('tags'))]
        n=sum(c.get_instance_count() for a in children for c in a.get_components_by_class(u.HierarchicalInstancedStaticMeshComponent))
        parts=sum(c.get_num_sections() for a in children for c in a.get_components_by_class(u.ProceduralMeshComponent))
        routes=sum(len(a.get_components_by_class(u.SplineComponent)) for a in children)
        self.message(f'{parts} Abschnitte   ·   {routes} Splines   ·   {n} HISM-Instanzen   ·   {len(owner.get_editor_property("Anchors"))} Anker')

    def lamps(self,level):
        lights=[a for a in wf.current().get_attached_actors() if isinstance(a,u.PointLight) and 'LBStreetLight' in map(str,a.get_editor_property('tags'))]
        with u.ScopedEditorTransaction('Level Box | Beleuchtung'):
            for a in lights:
                c=a.get_component_by_class(u.PointLightComponent)
                c.modify()
                power=next((float(str(t)[8:]) for t in a.get_editor_property('tags') if str(t).startswith('LBPower_')),420)
                c.set_editor_property('intensity',power*level)
        self.message(f'{len(lights)} Laternen angepasst.')

    def nav(self):
        world=u.get_editor_subsystem(u.UnrealEditorSubsystem).get_editor_world()
        if not any(isinstance(a,u.NavMeshBoundsVolume) for a in A.get_all_level_actors()):
            raise ValueError('Zuerst ein NavMeshBoundsVolume über der Karte platzieren.')
        u.SystemLibrary.execute_console_command(world,'RebuildNavigation')
        self.message('Navigation für das Level angefordert. Mit P die Abdeckung prüfen.')

    def place(self,kind):
        loc,rot=u.get_editor_subsystem(u.UnrealEditorSubsystem).get_level_viewport_camera_info()
        world=u.get_editor_subsystem(u.UnrealEditorSubsystem).get_editor_world()
        ray=u.MathLibrary.get_forward_vector(rot)
        hit=u.SystemLibrary.line_trace_single(world,loc,loc+ray*2000000,
            u.TraceTypeQuery.ECC_VISIBILITY,True,[],u.DrawDebugTrace.NONE)
        if not hit:raise ValueError('Ansicht auf eine Fläche mit Kollision richten.')
        v=hit.to_tuple()[4]
        p=V(round(v.x/10)*10,round(v.y/10)*10,round(v.z/10)*10+(10 if kind=='Route' else 0))
        with u.ScopedEditorTransaction('Level Box | Platzieren'):
            if kind=='Block':
                a=A.spawn_actor_from_class(u.StaticMeshActor,v)
                c=a.get_component_by_class(u.StaticMeshComponent)
                c.set_static_mesh(u.load_asset(lb.ROOT+'Meshes/SM_LB_Courtyard'))
                a.set_actor_label('LB Courtyard')
            else:a=A.spawn_actor_from_class(lb.bp(kind),p)
            a.set_folder_path('LevelBox/Manual')
            A.set_selected_level_actors([a])
        self.message(a.get_actor_label()+' platziert und ausgewählt.')

    def conform(self):
        self.message(lb.conform(selected('Route')))

    def tick(self,dt):
        if self.busy:return
        self.busy=True
        try:
            self.time+=dt
            if self.time>.25:
                self.time=0
                self.studio_session.tick()
                if self.view=='studio' and self.studio_shell:
                    self.studio_status()
                    self.studio_session.viewport.update(self.studio_session,self.studio_browser,time.monotonic())
                width=self.widget.get_editor_property('PanelWidth')
                if width>0 and (width<530)!=self.compact:
                    self.compact=width<530
                    self.redraw=True
            if self.request:
                fn,self.request=self.request,None
                if L.is_in_play_in_editor():raise ValueError('Zuerst den Spielmodus beenden.')
                fn()
            if self.view=='workbench' and not self.job and self.due and time.monotonic()>=self.due and not L.is_in_play_in_editor():
                self.start()
            if self.job:
                rc=self.job.poll()
                if rc is not None:
                    self.job=None
                    if self.cfg!=self.running:
                        self.due=self.due or time.monotonic()
                    else:
                        self.due=0
                        if rc:raise ValueError('Generatorfehler. Siehe '+str(self.dest/'log.txt'))
                        self.ready(self.dest)
                        self.authored=self.from_source
                        (SAVED/'Panel.json').write_text(json.dumps(dict(id=self.dest.name,version=2,authored=self.authored,settings=self.preview_cfg)),encoding='utf-8')
                elif time.monotonic()-self.last>120:
                    self.job.terminate()
                    self.job=None
                    raise ValueError('Zeitlimit erreicht. Bitte Vorschau neu starten.')
        except Exception as exc:
            if self.view=='studio':
                self.studio_session.tell(str(exc),True)
                self.redraw=True
            else:self.message(str(exc)[:280],True)
            u.log_warning('Level Box | '+traceback.format_exc())
        finally:self.busy=False
        if self.redraw:
            offset=self.scroll.get_scroll_offset() if self.view=='workbench' and hasattr(self,'scroll') else 0
            self.render()
            if self.view=='workbench':self.scroll.set_scroll_offset(offset)


def stop():
    global panel,handle
    if handle is not None:
        u.unregister_slate_post_tick_callback(handle)
        handle=None
    if panel and panel.job and panel.job.poll() is None:panel.job.terminate()
    if panel:
        L.get_editor_property('on_map_changed').remove_callable(panel.map_changed)
        panel.studio_session.stop()
    panel=None


def mount():
    global handle
    stop()
    handle=u.register_slate_post_tick_callback(on_tick)


def on_tick(dt):
    global panel,open_view
    try:
        if panel is None:
            w=ED.find_utility_widget_from_blueprint(u.load_asset(TAB))
            if not w:return
            panel=Panel(w)
            if open_view is None:open_view='studio'
        if not u.SystemLibrary.is_valid(panel.widget) or not ED.does_tab_exist(panel.tab_id):
            stop()
            return
        if open_view:
            view,open_view=open_view,None
            if view=='studio':panel.default_studio()
            else:panel.show_workbench()
        panel.tick(dt)
    except Exception:
        u.log_error('Level Box | '+traceback.format_exc())
        stop()


def show():
    b=u.load_asset(TAB)
    ED.spawn_and_register_tab(b)
    if panel is None:mount()


def open_studio():
    global open_view
    open_view='studio'
    show()


def open_workbench():
    global open_view
    open_view='workbench'
    show()
