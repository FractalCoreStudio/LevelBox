extends SceneTree

func _initialize():
    call_deferred("_test")

func _test():
    var world = load("res://addons/level_box/level_box_3d.gd").new()
    root.add_child(world)
    world.source_file = OS.get_cmdline_user_args()[0]
    world.surface_collision = true
    if not world.import_level():
        quit(1)
        return
    var manual := Node3D.new()
    manual.name = "Handmade"
    world.add_child(manual)
    var generated = world._generated()
    var routes = generated.get_node("Routes")
    assert(routes.get_child_count() > 0)
    assert(routes.get_child(0) is Path3D)
    assert(routes.get_child(0).curve.get_baked_length() > 1)
    assert(generated.get_node("Surfaces/terrain").mesh.get_aabb().size.x > 490)
    assert(generated.get_node("Surfaces/terrain").get_child_count() > 0)
    if OS.get_cmdline_user_args().has("--river"):
        var metadata = routes.get_child(1).get_meta("route")
        assert(metadata.Kind == "river")
        assert(metadata.PointWidths.size() == routes.get_child(1).curve.point_count)
        assert(metadata.PointWidths.max() == 10000)
        assert(routes.get_child(0).get_meta("route").ForwardLines == 3)
        print("River widths and lane distribution OK")
    if OS.get_cmdline_user_args().has("--people"):
        var npc = generated.get_node("Residents").get_child(0)
        assert(npc.get_node("PreviewPath").curve.point_count>45)
        var prefab = PackedScene.new()
        var actor = CharacterBody3D.new()
        var agent = NavigationAgent3D.new()
        agent.name = "NavigationAgent3D"
        actor.add_child(agent)
        agent.owner = actor
        assert(prefab.pack(actor)==OK)
        actor.free()
        var avatars = {"BP_Mika":prefab}
        var residents = world.spawn_residents(avatars)
        assert(residents.size()==1)
        assert(world.spawn_residents(avatars)[0]==residents[0])
        assert(world.apply_resident_schedule(12)==1)
        assert(residents[0].get_node("NavigationAgent3D").target_position==npc.get_node("Destination").global_position)
        assert(world.apply_resident_schedule(20)==1)
        assert(residents[0].get_node("NavigationAgent3D").target_position==npc.get_node("Home").global_position)
        print("NPC profile, spawn, navigation targets and schedule OK")
    var cube_count = generated.get_node("Instances").get_child_count()
    print("Paths ",routes.get_child_count()," markers ",generated.get_node("Sockets").get_child_count()," batches ",cube_count)
    var quest_data = generated.get_meta("quests")
    if quest_data.size():
        assert(world.quest_locations(quest_data[0].QuestId).size() == quest_data[0].Steps.size())
        print("Quest markers OK")
    world.meshes["parkingBay"] = [SphereMesh.new(), CylinderMesh.new()]
    world.rebuild_instances()
    if OS.get_cmdline_user_args().has("--parking"):
        assert(generated.get_node("Instances").get_child_count()>cube_count)
    if OS.get_cmdline_user_args().has("--texture"):
        var ok = false
        for mesh in generated.get_node("Surfaces").get_children():
            if mesh.material_override.albedo_texture:
                ok = true
        assert(ok)
    assert(world.import_level() and world.get_child_count()==2 and is_instance_valid(manual))
    var packed := PackedScene.new()
    assert(packed.pack(world)==OK)
    var again = packed.instantiate()
    assert(again.get_node("LevelBoxImport/Routes").get_child_count()>0)
    print("Level Box Godot native import passed")
    again.free()
    world.free()
    quit(0)
