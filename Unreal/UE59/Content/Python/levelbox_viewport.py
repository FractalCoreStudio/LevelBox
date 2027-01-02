"""Station-only viewport adapter. Edits go back to Studio, never to the baked map."""
import json
import re
import time
import unreal as u
import levelbox_editor as lb
import levelbox_workflow as wf


def station_id(actor, owner):
    if not owner or actor.get_attach_parent_actor()!=owner or actor.get_class().get_name()!='BP_LB_Surface_C':
        return None
    tags=list(map(str,actor.get_editor_property('tags')))
    if lb.TAG not in tags:
        return None
    for tag in tags:
        if re.fullmatch(r'LBStation_(?:[a-fA-F0-9]{2}){1,48}',tag):
            key=bytes.fromhex(tag[10:])
            if key.isalnum():
                return key.decode('ascii')
    return None


def parse_focus(data):
    rev=data['rev']
    if type(rev)!=int or not 0<rev<2**53:
        raise ValueError('Ungültige Vorschauversion.')
    s=data['station']
    if s is None:
        return rev,None
    if (not re.fullmatch('[a-zA-Z0-9]{1,48}',s['id']) or type(s['handle'])!=bool or
            not 1<=lb.number(s['cm'])<=1000 or len(s['lines'])>384):
        raise ValueError('Ungültige Bahnhofsvorschau.')
    def point(p):
        if len(p)!=3:
            raise ValueError('Ungültige Position.')
        return u.Vector(*(lb.number(x) for x in p))
    for k in ('left','right','top','bottom'):
        n=s['tiles'][k]
        if type(n)!=int or not 0<=n<=100:
            raise ValueError('Ungültige Kachelgrenze.')
    lines=[]
    for kind,a,b in s['lines']:
        if type(kind)!=int or not 0<=kind<=3:
            raise ValueError('Ungültige Linie.')
        lines.append((kind,point(a),point(b)))
    return rev,dict(s,origin=point(s['origin']),lines=lines)


class StationViewport:
    def __init__(self):
        self.marker=None
        self.rev=0
        self.station=None
        self.grip=None
        self.anchor=None
        self.pending=0
        self.motion=None
        self.last_selection=None
        self.free=None
        self.colors=[u.LinearColor(*c,1) for c in ((.1,1,.6),(1,.6,.1),(.2,.8,1),(.6,.9,.3))]

    def release(self):
        if self.grip and u.SystemLibrary.is_valid(self.grip):
            wf.A.destroy_actor(self.grip)
        self.grip=self.anchor=self.motion=None

    def send(self,browser,op,key,**args):
        if not self.rev or self.pending or not browser:
            return
        cmd=dict(op=op,id=key,rev=self.rev,**args)
        payload=json.dumps(cmd,allow_nan=False)
        browser.execute_javascript('window.dispatchEvent(new CustomEvent("levelbox-viewport",{detail:'+payload+'}))')
        self.pending=time.monotonic()+3

    def update(self,session,browser,now):
        owner=session.target()
        if (not session.server or not session.url or not browser or browser.get_url()!=session.url
                or not session.same_level() or wf.L.is_in_play_in_editor() or (session.owner_path and not owner)):
            self.release()
            self.marker=None
            return
        path=session.folder/'focus.json'
        if not path.is_file():
            return
        marker=path.stat().st_mtime_ns
        changed=marker!=self.marker
        if changed:
            if path.stat().st_size>98304:
                raise ValueError('Bahnhofsvorschau ist zu groß.')
            rev,state=parse_focus(json.loads(path.read_text('utf-8')))
            self.rev,self.station,self.marker=rev,state,marker
            self.pending=0
            self.free=self.motion=None
        s=self.station
        if not s or not s['handle']:
            self.release()
        if self.pending and now>=self.pending:
            self.pending=0
            self.motion=None
            changed=True
            session.tell('Keine Antwort vom Studio. Griff auf den letzten bestätigten Stand gesetzt.',True)
        selected=wf.A.get_selected_level_actors()
        single=selected[0] if len(selected)==1 else None
        if single!=self.last_selection:
            self.last_selection=single
            key=station_id(single,owner) if single else None
            if key and (not s or s['id']!=key):
                self.send(browser,'select',key)
                return
        if not s:
            return
        if owner:
            transform=owner.get_actor_transform()
        else:
            if self.free is None:
                from levelbox_panel import free_location
                self.free=free_location(s['cm']*10,s['tiles'])
            transform=u.Transform(location=self.free)
        if changed and owner and not s['handle'] and not self.pending:
            matches=[a for a in owner.get_attached_actors() if station_id(a,owner)==s['id']]
            if matches and (not selected or single==owner or (single and station_id(single,owner))):
                wf.A.set_selected_level_actors(matches)
                self.last_selection=matches[0] if len(matches)==1 else None
        world=owner.get_world() if owner else u.get_editor_subsystem(u.UnrealEditorSubsystem).get_editor_world()
        lift=u.Vector(0,0,45)
        for layer,a,b in s['lines']:
            u.SystemLibrary.draw_debug_line(world,transform.transform_location(a+lift),
                transform.transform_location(b+lift),self.colors[layer],.36,6 if layer!=3 else 2)
        if not s['handle']:
            return
        goal=transform.transform_location(s['origin']+u.Vector(0,0,140))
        if not self.grip or not u.SystemLibrary.is_valid(self.grip):
            if not changed:
                return
            self.grip=wf.A.spawn_actor_from_class(u.TargetPoint,goal,u.Rotator(),True)
            if not self.grip:
                raise RuntimeError('Viewport-Griff konnte nicht angelegt werden.')
            self.grip.set_actor_label('Level Box · Bahnhofsvorschau '+s['id'],False)
            wf.A.set_selected_level_actors([self.grip])
            session.tell('Griff am Gleis verschieben · Nur der Entwurf ändert sich. Übernehmen mit „An Unreal senden“.')
        if changed or not self.anchor or (goal-self.anchor).length()>.1:
            self.grip.set_actor_location(goal,False,True)
            self.anchor=goal
            self.motion=None
            return
        actual=self.grip.get_actor_location()
        if self.pending or (actual-goal).length()<.1:
            self.motion=None
            return
        # Wait for the gizmo to settle. Intermediate drag frames are not commands.
        if not self.motion or (actual-self.motion[0]).length()>.1:
            self.motion=(actual,now)
        elif now-self.motion[1]>=.28:
            p=transform.inverse_transform_location(actual)
            self.send(browser,'move',s['id'],x=p.x/s['cm'],z=p.y/s['cm'])
            self.motion=None
