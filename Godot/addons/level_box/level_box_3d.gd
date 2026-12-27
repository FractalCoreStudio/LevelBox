@tool
class_name LevelBox3D
extends Node3D
## Level Box 0.6. Only the generated subtree is replaced. Coordinates in local meters.

@export_file("*.json") var source_file: String
@export var surface_collision := false
@export var include_trees := true
@export var include_markers := true
@export var draw_paths := true
@export var variant_seed := 0
## Per slot, assign a Mesh or an Array of Mesh resources. Per-ID overrides win.
@export var meshes: Dictionary = {}
@export var by_id: Dictionary = {}
@export var materials: Dictionary = {}
@export var hidden_slots: PackedStringArray = []
@export_tool_button("Importieren", "Reload") var import_button = import_level
@export_tool_button("Instanzen aktualisieren", "MultiMesh") var instances_button = rebuild_instances

func _v(p: Dictionary) -> Vector3:
    return Vector3(p.X, p.Z, p.Y) * 0.01

func _group(parent: Node, title: String) -> Node3D:
    var node := Node3D.new()
    node.name = title
    parent.add_child(node, true)
    return node

func _set_owner(node: Node, root: Node):
    node.owner = root
    for sub in node.get_children():
        _set_owner(sub, root)

func _scene_owner() -> Node:
    if is_inside_tree() and Engine.is_editor_hint() and get_tree().edited_scene_root:
        return get_tree().edited_scene_root
    return owner if owner else self

func _generated() -> Node3D:
    for child in get_children():
        if child.get_meta(&"level_box_generated", false):
            return child
    return null

func _surface(parent: Node3D, s: Dictionary, images: Dictionary) -> bool:
    var raw := Marshalls.base64_to_raw(s.get("Buffer", ""))
    var count := raw.size() / 16
    if not count or raw.size() % 48 != 0:
        return false
    var verts := PackedVector3Array()
    var colors := PackedColorArray()
    var normals := PackedVector3Array()
    var uvs := PackedVector2Array()
    var source_uvs: Array = s.get("UVs", [])
    if not source_uvs.is_empty() and source_uvs.size() != count:
        return false
    verts.resize(count)
    colors.resize(count)
    normals.resize(count)
    if not source_uvs.is_empty():
        uvs.resize(count)
    for i in count:
        # Clockwise winding for Godot.
        var k: int = i + [0, 1, -1][i % 3]
        var off := k * 16
        verts[i] = Vector3(raw.decode_float(off), raw.decode_float(off+8), raw.decode_float(off+4)) * 0.01
        if not verts[i].is_finite():
            return false
        colors[i] = Color(raw[off+12]/255.0,raw[off+13]/255.0,raw[off+14]/255.0,1.0).linear_to_srgb()
        if not uvs.is_empty():
            uvs[i] = Vector2(source_uvs[k].X,1.0-source_uvs[k].Y)
        if i % 3 == 2:
            var n := (verts[i]-verts[i-2]).cross(verts[i-1]-verts[i-2]).normalized()
            normals[i] = n
            normals[i-1] = n
            normals[i-2] = n
    if s.Layer == "terrain":
        var buckets := {}
        for i in count:
            if normals[i].y > 0.001:
                buckets[verts[i]] = buckets.get(verts[i], Vector3.ZERO) + normals[i]
        for i in count:
            if normals[i].y > 0.001:
                normals[i] = buckets[verts[i]].normalized()
    var arrays := []
    arrays.resize(Mesh.ARRAY_MAX)
    arrays[Mesh.ARRAY_VERTEX] = verts
    arrays[Mesh.ARRAY_NORMAL] = normals
    arrays[Mesh.ARRAY_COLOR] = colors
    if not uvs.is_empty():
        arrays[Mesh.ARRAY_TEX_UV] = uvs
    var mesh := ArrayMesh.new()
    mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
    var visual := MeshInstance3D.new()
    var key: String = s.get("MaterialKey",s.Layer)
    visual.name = key
    visual.mesh = mesh
    var mat := StandardMaterial3D.new()
    mat.cull_mode = BaseMaterial3D.CULL_DISABLED
    mat.vertex_color_use_as_albedo = true
    mat.vertex_color_is_srgb = true
    if not uvs.is_empty() and images.has(key.get_slice("_",1)):
        var url: String = images[key.get_slice("_",1)]
        var data := Marshalls.base64_to_raw(url.get_slice(",",1))
        var image := Image.new()
        var result := image.load_webp_from_buffer(data) if url.begins_with("data:image/webp") else image.load_png_from_buffer(data)
        if result == OK:
            image.generate_mipmaps()
            mat.albedo_texture = ImageTexture.create_from_image(image)
            mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
    visual.material_override = materials.get(key,materials.get(s.Layer,mat))
    parent.add_child(visual,true)
    if surface_collision and s.Layer != "water":
        visual.create_trimesh_collision()
    return true

func _instances(parent: Node3D, sockets: Array) -> Node3D:
    var root := _group(parent,"Instances")
    var batches := {}
    var cube := BoxMesh.new()
    for s in sockets:
        var slot: String = s.Slot
        if slot in hidden_slots or (slot == "tree" and not include_trees):
            continue
        var item_id: String = s.get("ObjectId","")
        var variant = meshes.get(slot)
        if s.SocketName == "Base":
            variant = by_id.get(item_id,variant)
        if variant is Array:
            variant = variant[posmod(int(s.Seed)^variant_seed,variant.size())] if variant.size() else null
        var transform3d := Transform3D(Basis(Vector3.UP,-deg_to_rad(s.Yaw)),_v(s.Position))
        if not variant is Mesh:
            if s.SocketName != "Base":
                continue
            variant = cube
            transform3d.basis = transform3d.basis.scaled_local(_v(s.Size))
        var bounds: AABB = variant.get_aabb()
        var pivot := bounds.get_center()
        pivot.y = bounds.position.y
        transform3d.origin -= transform3d.basis * pivot
        if not batches.has(variant):
            batches[variant] = []
        batches[variant].append(transform3d)
    for shape in batches:
        var batch := MultiMesh.new()
        batch.transform_format = MultiMesh.TRANSFORM_3D
        batch.mesh = shape
        batch.instance_count = batches[shape].size()
        for i in batch.instance_count:
            batch.set_instance_transform(i,batches[shape][i])
        var renderer := MultiMeshInstance3D.new()
        renderer.name = "Batch"
        renderer.multimesh = batch
        root.add_child(renderer, true)
    return root

func rebuild_instances():
    var root := _generated()
    if not root:
        return
    var old := root.get_node_or_null("Instances")
    if old:
        old.free()
    var batch_root := _instances(root,root.get_meta("sockets"))
    _set_owner(batch_root,_scene_owner())

func find_location(id: String) -> Marker3D:
    var root := _generated()
    if root and root.has_node("Sockets"):
        for marker in root.get_node("Sockets").get_children():
            if marker.get_meta("object_id","") == id and marker.get_meta("socket_name") == "Base":
                return marker
    return null

func quest_locations(id: String) -> Array[Marker3D]:
    var out: Array[Marker3D] = []
    var root := _generated()
    if root:
        for quest in root.get_meta("quests",[]):
            if quest.QuestId == id:
                for key in quest.Steps:
                    var location := find_location(key)
                    if location:
                        out.append(location)
    return out

func import_level() -> bool:
    var data = JSON.parse_string(FileAccess.get_file_as_string(source_file))
    if not data is Dictionary or data.get("Format") != "levelbox-ue-1" or not data.get("Surfaces") is Array or data.Surfaces.is_empty() or not data.get("Routes") is Array or not data.get("Sockets") is Array:
        push_error("Choose a Level Box engine export.")
        return false
    var root := Node3D.new()
    root.name = "LevelBoxImport"
    root.set_meta(&"level_box_generated",true)
    root.set_meta("sockets",data.Sockets)
    root.set_meta("quests",data.get("Quests",[]))
    root.set_meta("map_name",data.get("MapName",""))
    var surfaces := _group(root,"Surfaces")
    for s in data.Surfaces:
        if not _surface(surfaces,s,data.get("Images",{})):
            root.free()
            return false
    var routes := _group(root,"Routes")
    if draw_paths:
        for r in data.Routes:
            if r.Kind == "river":
                var widths = r.get("PointWidths")
                if not widths is Array or widths.size() != r.Points.size() or widths.any(func(w): return not (w is float or w is int) or not is_finite(w) or w <= 0):
                    root.free()
                    push_error("Each river spline point needs a positive width.")
                    return false
            var node := Path3D.new()
            node.name = r.Kind+"_"+r.get("RouteId","")
            node.curve = Curve3D.new()
            for p in r.Points:
                node.curve.add_point(_v(p))
            var info: Dictionary = r.duplicate()
            info.erase("Points")
            node.set_meta("route",info)
            routes.add_child(node,true)
    var residents := _group(root, "Residents")
    for profile in data.get("Characters", []):
        var person := _group(residents, "NPC_" + str(profile.CharacterId))
        person.set_meta("profile", profile)
        if profile.HasSpawn:
            var spawn := Marker3D.new()
            spawn.name = "Home"
            spawn.position = _v(profile.Spawn)
            person.add_child(spawn)
        if profile.HasGoal:
            var goal := Marker3D.new()
            goal.name = "Destination"
            goal.position = _v(profile.Destination)
            person.add_child(goal)
        if draw_paths and profile.PreviewPath.size() > 1:
            var path := Path3D.new()
            path.name = "PreviewPath"
            path.curve = Curve3D.new()
            for sample in profile.PreviewPath:
                path.curve.add_point(_v(sample))
            person.add_child(path)
    var anchors := _group(root,"Sockets")
    if include_markers:
        for s in data.Sockets:
            if s.Slot == "tree":
                continue
            var marker := Marker3D.new()
            marker.name = s.Slot+"_"+s.get("ObjectId","")
            marker.position = _v(s.Position)
            marker.rotation.y = -deg_to_rad(s.Yaw)
            marker.set_meta("socket_name",s.SocketName)
            marker.set_meta("object_id",s.get("ObjectId",""))
            marker.set_meta("usage",s.get("Usage",""))
            marker.set_meta("socket",s)
            anchors.add_child(marker,true)
    _instances(root,data.Sockets)
    var old := _generated()
    if old:
        old.free()
    add_child(root,true)
    _set_owner(root,_scene_owner())
    return true

## Call at runtime with a dictionary of avatar key -> PackedScene.
## Use scenes with a Node3D root whose origin is at the feet.
func spawn_residents(avatars: Dictionary) -> Array[Node3D]:
    var result: Array[Node3D] = []
    var root := _generated()
    if not root or Engine.is_editor_hint() or not root.has_node("Residents"):
        return result
    for person in root.get_node("Residents").get_children():
        var profile: Dictionary = person.get_meta("profile")
        var scene = avatars.get(profile.Avatar)
        if not profile.Enabled or not person.has_node("Home") or not scene is PackedScene:
            continue
        if person.has_node("Actor"):
            result.append(person.get_node("Actor"))
            continue
        var actor = scene.instantiate()
        if not actor is Node3D:
            actor.free()
            continue
        actor.name = "Actor"
        actor.position = person.get_node("Home").position
        actor.set_meta("profile", profile)
        person.add_child(actor)
        result.append(actor)
    return result

## For CharacterBody3D scenes that implement their own NavigationAgent3D movement.
func apply_resident_schedule(hour: int) -> int:
    var root := _generated()
    if not root or not root.has_node("Residents") or hour < 0 or hour > 23:
        return 0
    var count := 0
    for person in root.get_node("Residents").get_children():
        if not person.has_node("Actor"):
            continue
        var agent := person.get_node("Actor").find_child("NavigationAgent3D", true, false) as NavigationAgent3D
        if not agent:
            continue
        var p: Dictionary = person.get_meta("profile")
        var away := posmod(hour - int(p.StartHour), 24) < posmod(int(p.EndHour) - int(p.StartHour), 24)
        agent.target_position = person.get_node("Destination" if away and p.HasGoal else "Home").global_position
        count += 1
    return count
