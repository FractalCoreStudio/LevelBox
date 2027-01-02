"""Use -ExecutePythonScript in a disposable UE 5.9 project running Harbour only."""
from pathlib import Path
import json
import time
import urllib.request
import uuid
import unreal as u
import levelbox_editor as lb
import levelbox_workflow as wf
import levelbox_studio as studio
from levelbox_viewport import station_id

world=studio.EDITOR.get_editor_world()
assert world.get_path_name()=='/Game/LevelBox/Maps/L_LB_Harbour.L_LB_Harbour'
assert not wf.L.is_in_play_in_editor()
assert (wf.PROJECT/'AllowLevelBoxSmoke.marker').is_file(), 'Use a disposable project only'
session=studio.Studio()
source=wf.PROJECT/'LevelBox/Examples/Lindenhafen.levelbox.json'
project=json.loads(source.read_text('utf-8-sig'))
initial=set(wf.A.get_all_level_actors())
saved=wf.A.get_selected_level_actors()
opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))

def wait_for(predicate):
    start=time.monotonic()
    while not predicate():
        session.tick()
        assert time.monotonic()-start<130,session.status
        time.sleep(.21)

def post(suffix,data):
    req=urllib.request.Request(session.url+suffix,json.dumps(data).encode('utf-8'),
        headers={'Origin':session.url.rsplit('/',1)[0],'Content-Type':'application/json'})
    with opener.open(req,timeout=10) as response:
        assert response.status==200

def verify(owner):
    children=owner.get_attached_actors()
    assert any(station_id(a,owner)=='hbf' for a in children)
    surfaces=[a for a in children if a.get_class()==lb.bp('Surface')]
    assert surfaces and all(a.get_component_by_class(u.ProceduralMeshComponent).get_num_sections()==1 for a in surfaces)
    assert initial.issubset(set(wf.A.get_all_level_actors()))
    return len(surfaces)

try:
    session.open(source)
    wait_for(lambda:session.url)
    with opener.open(session.url,timeout=10) as page:
        assert b'window.__lbProject=' in page.read()
    post('/draft',project)
    assert not (session.folder/'revision.txt').exists()
    post('',project)
    wait_for(lambda:session.can_apply())
    post('/draft',dict(project,hour=3 if project.get('hour')!=3 else 4))
    session.update_revision()
    assert not session.can_apply()
    post('/draft',project)
    session.update_revision()
    assert session.can_apply()
    u.log('Level Box | Node, transfer and stale draft guard PASS')
    session.apply('add')
    owner=session.target()
    assert owner and not session.can_apply()
    count=verify(owner)
    u.log(f'Level Box | Lindenhafen import, {count} surfaces and station identity PASS')
    # Do not open the confirmation dialog or replace the user's active level.
    # This project only contains a freshly spawned test map and the Harbour fixture.
    sphere=u.load_asset('/Engine/BasicShapes/Sphere')
    tree_id=next(o['id'] for o in project['objects'] if o['kind']=='tree' and o.get('id'))
    owner.set_editor_property('ObjectOverrides',{tree_id:sphere})
    before=owner.get_editor_property('SourceFile').file_path
    def station_x():
        return owner.get_editor_property('Anchors')['hbf/Base'].translation.x
    start=station_x()
    station=next(a for a in owner.get_attached_actors() if station_id(a,owner)=='hbf')
    def sample():
        x=station.get_editor_property('Positions')[0].x
        mesh=station.get_component_by_class(u.ProceduralMeshComponent)
        vertices=u.ProceduralMeshLibrary.get_section_from_procedural_mesh(mesh,0)[0]
        assert vertices and abs(vertices[0].x-x)<.01,(vertices[0].x,x)
        return x
    old_vertex=sample()
    def station_span():
        points=station.get_editor_property('Positions')
        return max(v.x for v in points)-min(v.x for v in points)
    old_span=station_span()
    hbf=next(o for o in project['objects'] if o.get('id')=='hbf')
    hbf['x']+=2
    hbf['z']-=.045
    hbf['w']+=6
    post('',project)
    wait_for(lambda:session.ready==2 and session.can_apply())
    packet=studio.read_bounded(session.preview()/'Map.levelbox.ue.json',256*1024*1024)
    copy=wf.persist(session.preview())
    after=(copy/'Map.levelbox.ue.json').relative_to(wf.PROJECT).as_posix()
    assert before!=after
    with u.ScopedEditorTransaction('Level Box | Test swap'):
        owner.modify()
        lb.rebuild(owner,packet)
        owner.set_editor_property('SourceFile',u.FilePath(file_path=after))
    session.track(owner)
    end=station_x()
    new_vertex=sample()
    new_span=station_span()
    assert new_span>old_span+250,(old_span,new_span)
    assert abs(end-start)>1 and abs(new_vertex-old_vertex)>1
    for action,expected,x,vertex in [('UNDO',before,start,old_vertex),('REDO',after,end,new_vertex)]:
        u.SystemLibrary.execute_console_command(world,'TRANSACTION '+action)
        assert owner.get_editor_property('SourceFile').file_path==expected,action
        session.check_restored_surfaces()
        assert verify(owner)==count
        assert abs(station_x()-x)<.01 and abs(sample()-vertex)<.01
        assert abs(station_span()-(old_span if action=='UNDO' else new_span))<.01
        assert owner.get_editor_property('ObjectOverrides')[tree_id]==sphere
        u.log('Level Box | '+action+' surfaces, override and foreign actors PASS')
    def has_sphere():
        return any(mesh.get_editor_property('static_mesh')==sphere and mesh.get_instance_count()==1
            for a in owner.get_attached_actors() for mesh in a.get_components_by_class(u.HierarchicalInstancedStaticMeshComponent))
    assert has_sphere()
    session.stop()
    # Save under a unique name. Neither the Harbour fixture nor the user's
    # maps are a destination for this smoke test.
    dest='/Game/LevelBoxSmoke/Lindenhafen_'+uuid.uuid4().hex
    assert u.EditorLoadingAndSavingUtils.save_map(world,dest)
    saved=[]
    assert u.EditorLoadingAndSavingUtils.load_map('/Game/LevelBox/Maps/L_LB_Harbour')
    assert u.EditorLoadingAndSavingUtils.load_map(dest)
    owner=next(a for a in wf.owners() if a.get_editor_property('SourceFile').file_path==after)
    station=next(a for a in owner.get_attached_actors() if station_id(a,owner)=='hbf')
    assert abs(station_x()-end)<.01 and abs(sample()-new_vertex)<.01
    assert abs(station_span()-new_span)<.01
    u.log('Level Box | Platform span after save and reload PASS')
    assert owner.get_editor_property('ObjectOverrides')[tree_id]==sphere and has_sphere()
    assert wf.project(owner).is_file()
    assert all(a.get_component_by_class(u.ProceduralMeshComponent).get_num_sections()==1
        for a in owner.get_attached_actors() if a.get_class()==lb.bp('Surface'))
    u.log('Level Box | Save, reload, mesh vertices, source binding and live override PASS')
finally:
    session.stop()
    wf.A.set_selected_level_actors(saved)
