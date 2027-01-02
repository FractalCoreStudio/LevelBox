"""Run in the Level Box Harbour demo outside PIE. Temporary actors are removed."""
import copy
import json
from pathlib import Path
import unreal as u
import levelbox_editor as lb

A = lb.A
V = u.Vector
world = u.get_editor_subsystem(u.UnrealEditorSubsystem).get_editor_world()
assert world.get_path_name() == '/Game/LevelBox/Maps/L_LB_Harbour.L_LB_Harbour'
assert not u.get_editor_subsystem(u.LevelEditorSubsystem).is_in_play_in_editor()
demo = {a.get_actor_label():a for a in A.get_all_level_actors()}
bridge = demo['Harbour Bridge']
assert bridge.get_component_by_class(u.ProceduralMeshComponent).get_num_sections()==7
assert bridge.get_component_by_class(u.InstancedStaticMeshComponent).get_instance_count()==7
assert sum(c.get_instance_count() for c in demo['Quay Bollards'].get_components_by_class(u.InstancedStaticMeshComponent))==10
assert sum(c.get_num_sections() for a in demo['Web Import'].get_attached_actors()
           for c in a.get_components_by_class(u.ProceduralMeshComponent))==2
path = u.NavigationSystemV1.find_path_to_location_synchronously(world,V(-6000,0,350),V(6000,0,350))
assert path and path.is_valid() and not path.is_partial()
source = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))/'LevelBox/Examples/Harbour.levelbox.ue.json'
scene = json.loads(source.read_text(encoding='utf-8-sig'))
saved = A.get_selected_level_actors()
test = A.spawn_actor_from_class(lb.bp('Map'),V(25000,0,0),u.Rotator(yaw=90))
def snapshot():
    return sorted((c.get_editor_property('static_mesh').get_name(), c.get_instance_count(),
        str(c.get_instance_transform(0).translation.x)) for a in test.get_attached_actors()
        for c in a.get_components_by_class(u.HierarchicalInstancedStaticMeshComponent))
try:
    sphere = u.load_asset('/Engine/BasicShapes/Sphere')
    test.set_editor_properties(dict(ObjectOverrides={'home0':sphere},Alternates={'tree':sphere},VariantSeed=42,NativeRoads=True))
    lb.rebuild(test,scene)
    first = snapshot()
    assert sum(t[1] for t in first)==114 and any(t[0]=='Sphere' and t[1]==53 for t in first),first
    lb.rebuild(test,scene)
    assert first==snapshot()
    children = set(test.get_attached_actors())
    # Two surfaces, one native route and four independent mesh groups.
    from collections import Counter
    groups=Counter(a.get_class().get_name() for a in children)
    assert groups=={'BP_LB_Surface_C':2,'BP_LB_Route_C':1,'BP_LB_Cluster_C':4},groups
    from levelbox_repair import repair_missing
    surface=next(a for a in children if a.get_class()==lb.bp('Surface'))
    component=surface.get_component_by_class(u.ProceduralMeshComponent)
    material=component.get_material(0)
    component.clear_all_mesh_sections()
    assert repair_missing(test)==1 and component.get_num_sections()==1
    assert component.get_material(0)==material and repair_missing(test)==0
    assert set(test.get_attached_actors())==children and snapshot()==first
    u.log('Level Box | Surface recovery PASS')
    # Exercise the native editor half of the bridge on a rotated map.
    # Capture outbound JS rather than requiring WebGL in a headless run.
    import uuid
    from contextlib import contextmanager
    @contextmanager
    def focus_folder():
        folder=Path(u.Paths.convert_relative_path_to_full(u.Paths.project_saved_dir()))/('StationTest-'+uuid.uuid4().hex)
        folder.mkdir()
        try:
            yield folder
        finally:
            (folder/'focus.json').unlink(missing_ok=True)
            folder.rmdir()
    import levelbox_studio
    from levelbox_viewport import StationViewport,station_id
    from types import SimpleNamespace
    import levelbox_panel
    assert levelbox_studio.Studio().can_apply() is False
    messages=[]
    browser=SimpleNamespace(get_url=lambda:'local',execute_javascript=messages.append)
    test_id='HbF1'
    original=list(surface.get_editor_property('tags'))
    surface.set_editor_property('tags',original+['LBStation_'+test_id.encode().hex()])
    assert station_id(surface,test)==test_id and station_id(surface,demo['Web Import']) is None
    adapter=StationViewport()
    try:
        with focus_folder() as folder:
            session=SimpleNamespace(target=lambda:test,server=True,url='local',owner_path=test.get_path_name(),
                same_level=lambda:True,folder=Path(folder),tell=lambda *args:None)
            focus=Path(folder)/'focus.json'
            focus.write_text(json.dumps(dict(rev=1,station=None)))
            A.set_selected_level_actors([surface])
            adapter.update(session,browser,1)
            assert len(messages)==1 and '"op": "select"' in messages[0] and test_id in messages[0]
            state=dict(id=test_id,cm=50,handle=True,origin=[100,200,40],tiles=dict(left=0,top=0,right=0,bottom=0),
                       lines=[[0,[100,200,40],[200,200,40]]])
            focus.write_text(json.dumps(dict(rev=2,station=state)))
            adapter.marker=None
            adapter.update(session,browser,2)
            pos=test.get_actor_transform().transform_location(V(100,200,180))
            assert (adapter.grip.get_actor_location()-pos).length()<.1
            adapter.grip.set_actor_location(test.get_actor_transform().transform_location(V(250,-300,180)),False,True)
            for now in (3,3.4,3.8):
                adapter.update(session,browser,now)
            assert len(messages)==2 and '"op": "move"' in messages[1],messages
            move=json.loads(messages[1].split('detail:')[1].split('}))')[0])
            assert abs(move['x']-5)<.001 and abs(move['z']+6)<.001 and move['rev']==2,move
            u.log('Level Box | Native station grip and selection PASS')
    finally:
        adapter.release()
        surface.set_editor_property('tags',original)
    assert test.get_editor_property('ObjectOverrides')['home0']==sphere
    assert (test.get_actor_transform().transform_location(test.get_editor_property('Anchors')['home0/Doorstep'].translation)-V(23960,2900,330)).length()<0.1
    route = next(a for a in children if a.get_class()==lb.bp('Route'))
    assert route.get_component_by_class(u.ProceduralMeshComponent).get_num_sections()==4
    assert lb.conform(route)=='3/3 spline points projected'
    for kind in ['format','buffer','duplicate','coordinate']:
        bad = copy.deepcopy(scene)
        if kind=='format':bad['Format']='levelbox-1'
        if kind=='buffer':bad['Surfaces'][0]['Buffer']='AA=='
        if kind=='duplicate':bad['Sockets'].append(bad['Sockets'][0])
        if kind=='coordinate':bad['Surfaces'][1]['UVs']=[dict(X=float('nan'),Y=0)]*6
        try:lb.rebuild(test,bad)
        except ValueError:pass
        else:raise AssertionError(kind)
        assert set(test.get_attached_actors())==children and snapshot()==first
    u.log('Level Box | Smoke PASS')
finally:
    if test.get_attached_actors():A.destroy_actors(test.get_attached_actors())
    A.destroy_actor(test)
    A.set_selected_level_actors(saved)
