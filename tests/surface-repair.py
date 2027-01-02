"""Run outside UE with python -B tests/surface-repair.py."""
import importlib.util
from pathlib import Path
import sys
from types import SimpleNamespace
import unittest
from unittest.mock import patch


class Mesh:
    valid = True

    def __init__(self, sections=0, material=None):
        self.sections, self.material = sections, material
        self.calls = []

    def get_material(self, index):
        assert index == 0
        return self.material

    def set_material(self, index, material):
        assert index == 0 and self.material is None
        self.material = material

    def get_num_sections(self):
        return self.sections

    def create_mesh_section_linear_color(self, *args):
        assert not self.sections
        self.calls.append(args)
        self.sections = 1


class Actor:
    valid = True
    outer = object()

    def __init__(self, kind, owner=None, **options):
        self.kind, self.owner = kind, owner
        self.children = []
        self.meshes = [Mesh()]
        p = SimpleNamespace(x=1, y=2, z=3)
        self.properties = dict(tags=['LevelBox.Generated.v1'], Positions=[p]*3, Indices=[0,1,2],
                               VertexNormals=[p]*3, Colors=['color']*3, TexCoords=['uv']*3,
                               SolidSurface=True, SurfaceMaterial='fallback')
        self.properties.update(options)
        if owner:
            owner.children.append(self)

    def get_editor_property(self, key):
        return self.properties[key]

    def get_components_by_class(self, cls):
        assert cls is Mesh
        return self.meshes

    def get_outer(self):
        return self.outer

    def get_class(self):
        return self.kind

    def get_name(self):
        return self.kind

    def get_attach_parent_actor(self):
        return self.owner

    def get_attached_actors(self):
        return self.children


class RepairTest(unittest.TestCase):
    def setUp(self):
        self.owner = Actor('Map')
        self.other = Actor('Map')
        self.pie = False
        self.warnings = []
        actors = SimpleNamespace(get_all_level_actors=lambda:[self.owner, self.other])
        lb = SimpleNamespace(bp=lambda name:name, A=actors, TAG='LevelBox.Generated.v1')
        ue = SimpleNamespace(SystemLibrary=SimpleNamespace(is_valid=lambda obj:obj.valid),
                             LevelEditorSubsystem=object, ProceduralMeshComponent=Mesh,
                             get_editor_subsystem=lambda cls:SimpleNamespace(is_in_play_in_editor=lambda:self.pie),
                             log_warning=self.warnings.append)
        path = Path(__file__).resolve().parents[1]/'Unreal/UE59/Content/Python/levelbox_repair.py'
        spec = importlib.util.spec_from_file_location('levelbox_repair', path)
        mod = importlib.util.module_from_spec(spec)
        with patch.dict(sys.modules, unreal=ue, levelbox_editor=lb):
            spec.loader.exec_module(mod)
        self.repair = mod.repair_missing

    def test_roundtrip(self):
        land = Actor('Surface', self.owner)
        water = Actor('Surface', self.owner, SolidSurface=False)
        water.meshes[0].material = 'custom'
        self.assertEqual(self.repair(self.owner), 2)
        self.assertEqual(self.repair(self.owner), 0)
        for actor, collision, material in [(land, True, 'fallback'), (water, False, 'custom')]:
            p, mesh = actor.properties, actor.meshes[0]
            self.assertEqual(mesh.calls, [(0, p['Positions'], p['Indices'], p['VertexNormals'],
                p['TexCoords'], [], [], [], p['Colors'], [], collision, False)])
            self.assertEqual(mesh.material, material)
        self.assertFalse(self.warnings)

    def test_ownership_and_sections(self):
        Actor('Route', self.owner)
        Actor('Surface', self.owner, tags=[])
        Actor('Surface', self.owner).outer = object()
        Actor('Surface', self.owner).owner = self.other
        Actor('Surface', self.owner).valid = False
        Actor('Surface', self.owner).meshes = []
        Actor('Surface', self.owner).meshes.append(Mesh())
        Actor('Surface', self.owner).meshes[0].valid = False
        Actor('Surface', self.owner).meshes[0].sections = 1
        Actor('Surface', self.other)
        self.assertEqual(self.repair(self.owner), 0)
        self.assertFalse(self.warnings)
        for a in self.owner.children+self.other.children:
            for mesh in a.meshes:
                self.assertFalse(mesh.calls)

    def test_invalid_data_isolated(self):
        for arrays in [dict(Indices=[-1,0,1]), dict(Indices=[0,1,3]), dict(Indices=[0,1]),
                       dict(Colors=['missing']), dict(Positions=[SimpleNamespace(x=float('nan'),y=0,z=0)]*3)]:
            Actor('Surface', self.owner, **arrays)
        valid = Actor('Surface', self.owner)
        self.assertEqual(self.repair(self.owner), 1)
        self.assertEqual(valid.meshes[0].sections, 1)
        self.assertEqual(len(self.warnings), 5)

    def test_inactive_target(self):
        Actor('Surface', self.owner)
        self.assertEqual(self.repair(None), 0)
        stale = Actor('Map')
        Actor('Surface', stale)
        self.assertEqual(self.repair(stale), 0)
        self.pie = True
        self.assertEqual(self.repair(self.owner), 0)
        self.pie = False
        self.owner.valid = False
        self.assertEqual(self.repair(self.owner), 0)


if __name__ == '__main__':
    unittest.main()
