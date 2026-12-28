"""Level Box Studio, safe map transitions and spline round trips."""
from pathlib import Path
import json
import os
import shutil
import subprocess
import traceback
import uuid
import unreal as u
import levelbox_editor as lb

A=lb.A
L=u.get_editor_subsystem(u.LevelEditorSubsystem)
PROJECT=Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
SAVED=Path(u.Paths.convert_relative_path_to_full(u.Paths.project_saved_dir()))/'LevelBox'
ENGINE=PROJECT/'LevelBox/Generator'
transition=None
V=u.Vector


def launch(name,folder):
    node=shutil.which('node.exe' if os.name=='nt' else 'node',path=os.environ.get('PATH',''))
    if not node:raise ValueError('Node.js ab Version 20 im PATH erforderlich.')
    with (folder/'log.txt').open('wb') as log:
        return subprocess.Popen([node,str(ENGINE/name),str(folder)],cwd=ENGINE,
            stdin=subprocess.DEVNULL,stdout=log,stderr=log,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))


def owners():
    return [a for a in A.get_all_level_actors() if a.get_class().get_name()=='BP_LB_Map_C']


def current():
    import levelbox_panel as ui
    try:return ui.selected('Map')
    except ValueError:
        maps=owners()
        if len(maps)==1:return maps[0]
        raise ValueError('Bitte eine Level-Box-Karte oder ein erzeugtes Objekt auswählen.')


def project(owner):
    path=Path(owner.get_editor_property('SourceFile').file_path)
    if not path.is_absolute():path=PROJECT/path
    src=path.with_name(path.name.removesuffix('.ue.json')+'.json')
    if not src.is_file():raise ValueError('Originalprojekt fehlt. Über Generatorwerte laden lässt sich eine neue Variante erstellen.')
    return src


def persist(preview):
    folder=PROJECT/'LevelBox/Projects'/uuid.uuid4().hex
    folder.mkdir(parents=True)
    for name in ('Map.levelbox.json','Map.levelbox.ue.json','Preview.png','Summary.json','settings.json'):
        shutil.copyfile(preview/name,folder/name)
    return folder


def spline_edits():
    owner=current()
    data=json.loads(owner.get_editor_property('NetworkJSON'))
    unit=data['LevelBoxGenerator']['settings']['size']/10
    tr=owner.get_actor_transform()
    edits=[]
    supported=0
    for a in owner.get_attached_actors():
        tags=[str(t) for t in a.get_editor_property('tags')]
        idx=next((int(t[8:]) for t in tags if t.startswith('LBRoute_')),None)
        if idx is None:continue
        r=data['Routes'][idx]
        if r['Kind'] not in ('river','road','rail','foot','bike','pier'):continue
        supported+=1
        spline=a.get_component_by_class(u.SplineComponent)
        pts=[tr.inverse_transform_location(spline.get_location_at_spline_point(i,u.SplineCoordinateSpace.WORLD))
             for i in range(spline.get_number_of_spline_points())]
        old=r.get('Controls',[])
        if len(old)==len(pts) and all(abs(p.x-q['X'])<.1 and abs(p.y-q['Y'])<.1 for p,q in zip(pts,old)):continue
        if r.get('StationOwner'):
            raise ValueError('Zusatzgleise werden vom Bahnhof erzeugt. Bitte im Studio am Bahnhof anpassen.')
        edits.append(dict(id=r['RouteId'],points=[dict(x=p.x/unit,z=p.y/unit) for p in pts]))
    if not supported:raise ValueError('Ältere Karte zuerst über das Originalprojekt aktualisieren.')
    if not edits:raise ValueError('Keine Änderungen in X/Y. Spline-Punkt verschieben, einfügen oder entfernen. Die Höhe folgt dem Gelände.')
    return project(owner),edits


def lighting():
    def spawn(cls,z,rot=u.Rotator()):
        a=A.spawn_actor_from_class(cls,V(0,0,z),rot)
        a.set_folder_path('LevelBox/Light')
        return a
    spawn(u.SkyAtmosphere,0)
    for main in (True,False):
        a=spawn(u.DirectionalLight,400 if main else 500,u.Rotator(pitch=-42 if main else -30,yaw=34 if main else -146))
        c=a.get_component_by_class(u.DirectionalLightComponent)
        c.set_mobility(u.ComponentMobility.MOVABLE)
        c.set_editor_properties(dict(intensity=6.2 if main else 1.65,atmosphere_sun_light=main,cast_shadows=main,forward_shading_priority=2 if main else 0))
    c=spawn(u.SkyLight,700).get_component_by_class(u.SkyLightComponent)
    c.set_mobility(u.ComponentMobility.MOVABLE)
    c.set_editor_property('real_time_capture',True)
    c=spawn(u.ExponentialHeightFog,0).get_component_by_class(u.ExponentialHeightFogComponent)
    c.set_editor_property('fog_density',.004)


def clean():
    if L.is_in_play_in_editor():raise ValueError('Zuerst den Spielmodus beenden.')
    utils=u.EditorLoadingAndSavingUtils
    if utils.get_dirty_map_packages() or utils.get_dirty_content_packages():
        raise ValueError('Vor dem Levelwechsel bitte alle Änderungen speichern. Das offene Level bleibt erhalten.')


def switch(path=None,directory=None,reopen_studio=False):
    global transition
    if transition is not None:raise ValueError('Levelwechsel läuft bereits.')
    clean()
    import levelbox_panel as ui
    if not path:
        size=json.loads((directory/'settings.json').read_text())['size']
        path=u.AssetToolsHelpers.get_asset_tools().create_unique_asset_name(lb.ROOT+f'Maps/L_LB_Studio_{size}m','')[0]
    state=[0]
    def step(dt):
        global transition
        if state[0]==0:
            state[0]=1
            ui.stop()
            ui.ED.close_tab_by_id(ui.ED.get_tab_id_from_blueprint(u.load_asset(ui.TAB)))
            return
        u.unregister_slate_post_tick_callback(transition)
        transition=None
        try:
            clean()
            if directory:
                if u.EditorAssetLibrary.does_asset_exist(path):raise ValueError('Levelname bereits belegt.')
                packet=json.loads((directory/'Map.levelbox.ue.json').read_text('utf-8'))
                lb.validate(packet)
                if not L.new_level(path):raise RuntimeError('Level konnte nicht erstellt werden.')
                lighting()
                ui.apply_packet(packet,directory)
                if not L.save_current_level():raise RuntimeError('Karte erstellt. Bitte Level manuell speichern.')
                msg='Gespeichert unter '+path
            else:
                if not L.load_level(path,u.LevelEditorUnsavedChangesPolicy.FAIL):raise RuntimeError('Level konnte nicht geöffnet werden.')
                maps=owners()
                if maps:ui.focus(maps[0])
                msg='Geöffnet · '+path
            u.log('Level Box | '+msg)
            ui.resume=(msg,False)
        except Exception as exc:
            ui.resume=(str(exc),True)
            u.log_error('Level Box | '+traceback.format_exc())
        finally:
            if reopen_studio:ui.open_studio()
            else:ui.open_workbench()
    transition=u.register_slate_post_tick_callback(step)
    return path
