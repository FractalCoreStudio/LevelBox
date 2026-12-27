"""Run once in the UE 5.5 Editor after building the LevelBox plugin.
Existing assets are retained. Nothing is placed or saved in the current level.
"""
import unreal as ue

ROOT = "/Game/LevelBox"
ASSETS = ue.AssetToolsHelpers.get_asset_tools()
LIB = ue.EditorAssetLibrary


def get_or_create(name, cls, factory):
    path = ROOT + "/" + name
    if LIB.does_asset_exist(path):
        return LIB.load_asset(path), False
    asset = ASSETS.create_asset(name, ROOT, cls, factory)
    if not asset:
        raise RuntimeError("Could not create " + path)
    return asset, True


def create_graph():
    graph, new = get_or_create("PCG_LevelBox", ue.PCGGraph, ue.PCGGraphFactory())
    if not new:
        return graph
    source, _ = graph.add_node_of_type(ue.LevelBoxSocketsSettings)
    spawner, settings = graph.add_node_of_type(ue.PCGStaticMeshSpawnerSettings)
    source.set_node_position(-740, 330)
    spawner.set_node_position(-350, 330)
    settings.set_mesh_selector_type(ue.PCGMeshSelectorByAttribute)
    selector = settings.get_editor_property("mesh_selector_parameters")
    selector.set_editor_property("attribute_name", "Mesh")
    graph.add_edge(source, "Out", spawner, "In")
    # Static Mesh Spawner is a terminal node. The graph does not require landscape input.
    LIB.save_loaded_asset(graph, only_if_is_dirty=False)
    return graph


def create_surface_material():
    material, new = get_or_create("M_LevelBox", ue.Material, ue.MaterialFactoryNew())
    if new:
        material.set_editor_property("two_sided", True)
        edit = ue.MaterialEditingLibrary
        node = edit.create_material_expression(material, ue.MaterialExpressionVertexColor, -290, 0)
        edit.connect_material_property(node, "", ue.MaterialProperty.MP_BASE_COLOR)
        edit.recompile_material(material)
        LIB.save_loaded_asset(material, only_if_is_dirty=False)
    return material


def setup():
    if not hasattr(ue, "LevelBoxWorld"):
        raise RuntimeError("Enable and build the LevelBox plugin first.")
    if not LIB.does_directory_exist(ROOT):
        LIB.make_directory(ROOT)
    factory = ue.BlueprintFactory()
    factory.set_editor_property("parent_class", ue.LevelBoxWorld)
    blueprint, new = get_or_create("BP_LevelBox", ue.Blueprint, factory)
    graph = create_graph()
    material = create_surface_material()
    if new:
        defaults = ue.get_default_object(blueprint.generated_class())
        defaults.set_editor_property("placement_graph", graph)
        defaults.set_editor_property("surface_materials", {
            layer: material for layer in ("terrain", "water", "road", "paths", "rail")
        })
        LIB.save_loaded_asset(blueprint, only_if_is_dirty=False)
    else:
        ue.log("Existing BP_LevelBox kept. Check Placement Graph and Surface Materials in Class Defaults.")
    ue.log("Level Box assets are in " + ROOT)


if __name__ == "__main__":
    setup()
