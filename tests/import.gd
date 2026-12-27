extends SceneTree

# Usage: godot --headless --script tests/import.gd -- exported.glb
func _initialize():
    call_deferred("_test")

func _test():
    var document := GLTFDocument.new()
    var state := GLTFState.new()
    var error := document.append_from_file(OS.get_cmdline_user_args()[0], state)
    if error != OK:
        printerr("GLB import failed ", error)
        quit(1)
        return
    var scene := document.generate_scene(state)
    root.add_child(scene)
    var meshes := scene.find_children("*", "MeshInstance3D", true, false)
    meshes.append_array(scene.find_children("*", "ImporterMeshInstance3D", true, false))
    var valid := false
    var required := ["terrain", "water", "road", "buildings", "forest"]
    if OS.get_cmdline_user_args().has("--paths"):
        required = ["terrain", "road", "paths", "buildings"]
    for node in meshes:
        var mesh: Mesh = node.mesh.get_mesh() if node.mesh is ImporterMesh else node.mesh
        var bounds: AABB = node.global_transform * mesh.get_aabb()
        print(node.name, " ", bounds)
        if mesh.get_surface_count() > 0 and bounds.size.x > 0 and bounds.size.z > 0:
            required.erase(String(node.name))
        if node.name == "paths":
            var points = mesh.surface_get_arrays(0)[Mesh.ARRAY_VERTEX]
            var risers = 0
            for i in range(0, points.size(), 3):
                var a: Vector3 = points[i]
                var b: Vector3 = points[i+1]
                var c: Vector3 = points[i+2]
                if a.x == b.x and a.x == c.x and max(a.y,b.y,c.y) - min(a.y,b.y,c.y) > 0.05:
                    risers += 1
            print("Riser triangles ", risers)
            if risers < 10:
                valid = false
                break
        if node.name == "terrain" and is_equal_approx(bounds.size.x, 1000.0) and is_equal_approx(bounds.size.z, 1000.0):
            valid = true
    scene.free()
    quit(0 if valid and required.is_empty() else 1)

