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
    assert len(children)==6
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
