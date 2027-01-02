"""Restore transient procedural sections after Undo/Redo in a bound UE 5.9 map."""
import math

import unreal as u
import levelbox_editor as lb


def _restore(actor, mesh):
    get = actor.get_editor_property
    vertices, triangles = get('Positions'), get('Indices')
    normals, uv, colors = get('VertexNormals'), get('TexCoords'), get('Colors')
    count = len(vertices)
    # The importer writes at most 10,000 triangles to one Surface. UE clamps
    # large indices but cannot safely consume negative ones. Never "fix"
    # malformed actor data by changing the saved arrays.
    if (not 3 <= count <= 30000 or not 3 <= len(triangles) <= 30000 or
            len(triangles) % 3 or any(len(a) not in (0, count) for a in (normals, uv, colors)) or
            any(i < 0 or i >= count for i in triangles) or
            any(not (math.isfinite(p.x) and math.isfinite(p.y) and math.isfinite(p.z)) for p in vertices)):
        raise ValueError('Ungültige gespeicherte Flächendaten.')

    # A directly assigned material takes precedence over the Blueprint default.
    material = mesh.get_material(0) or get('SurfaceMaterial')
    # Mirror BP_LB_Surface's CreateMeshSection_LinearColor. UV1..3 and tangents
    # are empty. Colors are already linear. SolidSurface is false for water.
    mesh.create_mesh_section_linear_color(
        0, vertices, triangles, normals, uv, [], [], [], colors, [], get('SolidSurface'), False)
    if mesh.get_num_sections() != 1:
        raise RuntimeError('Fläche konnte nicht wiederhergestellt werden.')
    if material and not mesh.get_material(0):
        mesh.set_material(0, material)


def repair_missing(owner) -> int:
    """Repair only empty generated Surface components in the confirmed map.

    Called by Studio after an observed source transition, outside the Undo/Redo
    callback. No new transaction, actor edits, selection changes or source I/O.
    Existing sections, including hidden ones, are always left alone.
    """
    valid = u.SystemLibrary.is_valid
    if (not owner or not valid(owner) or
            u.get_editor_subsystem(u.LevelEditorSubsystem).is_in_play_in_editor() or
            owner.get_class() != lb.bp('Map') or owner not in lb.A.get_all_level_actors()):
        return 0
    surface = lb.bp('Surface')
    repaired = 0
    for actor in owner.get_attached_actors():
        if (not valid(actor) or actor.get_class() != surface or
                actor.get_attach_parent_actor() != owner or actor.get_outer() != owner.get_outer() or
                lb.TAG not in map(str, actor.get_editor_property('tags'))):
            continue
        meshes = actor.get_components_by_class(u.ProceduralMeshComponent)
        if len(meshes) != 1 or not valid(meshes[0]) or meshes[0].get_num_sections() != 0:
            continue
        try:
            _restore(actor, meshes[0])
        except (ValueError, TypeError, RuntimeError, AttributeError) as error:
            u.log_warning(f'Level Box | {actor.get_name()} | {error}')
        else:
            repaired += 1
    return repaired
