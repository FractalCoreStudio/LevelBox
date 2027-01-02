"""Level Box 0.12-preview | Editor bridge for levelbox-ue-1. No Python at runtime."""
import base64
import collections
import hashlib
import json
import math
from pathlib import Path
import struct
import unreal as u

ROOT = '/Game/LevelBox/'
V, R, T = u.Vector, u.Rotator, u.Transform
TAG = 'LevelBox.Generated.v1'
A = u.get_editor_subsystem(u.EditorActorSubsystem)


def bp(name):
    cls = u.EditorAssetLibrary.load_blueprint_class(ROOT + 'Blueprints/BP_LB_' + name)
    if not cls:
        raise ValueError('Missing Level Box Blueprint ' + name)
    return cls


def material(name):
    return u.load_asset(ROOT + 'Materials/M_LB_' + name)


def number(n):
    if type(n) not in (int, float) or not math.isfinite(n) or abs(n) > 10000000:
        raise ValueError('Invalid numeric input: ' + str(n)[:50])
    return n


def vector(p):
    return V(*(number(p[k]) for k in 'XYZ'))


def validate(data):
    if data.get('Format') != 'levelbox-ue-1':
        raise ValueError('Use Export > Unreal Engine. Expected levelbox-ue-1.')
    for key in ('Routes', 'Sockets', 'Surfaces'):
        if not isinstance(data.get(key), list):
            raise ValueError('Expected array ' + key)
    if not any(data[k] for k in ('Surfaces', 'Routes', 'Sockets')):
        raise ValueError('Empty scene. Keeping last import.')
    if len(data['Routes']) > 2000 or len(data['Sockets']) > 150000:
        raise ValueError('Editor budget exceeded. Split scene before import.')
    route_ids, object_ids = set(), set()
    for r in data['Routes']:
        key = r.get('RouteId')
        if key and key in route_ids:
            raise ValueError('Duplicate route ID ' + key)
        route_ids.add(key)
        if 'Controls' in r and not 2<=len(r['Controls'])<=5000:
            raise ValueError('Invalid control point count')
        if not 2 <= len(r['Points']) <= 50000 or number(r['Width']) <= 0:
            raise ValueError('Invalid route ' + str(key))
        pts = [vector(p) for p in r['Points']]
        if any((a-b).length() < 0.01 for a, b in zip(pts, pts[1:])):
            raise ValueError('Duplicate spline point in ' + str(key))
    for s in data['Sockets']:
        vector(s['Position'])
        # The 0.7 exporter passes [] as dimensions for pedestrian connections.
        if s['SocketName']=='WalkConnection' and s['Size']==dict(X=None,Y=None,Z=None):
            s['Size'] = dict(X=0,Y=0,Z=0)
        vector(s['Size'])
        number(s['Yaw'])
        if any(type(i) is not int or not 0 <= i < len(data['Routes']) for i in s.get('Links', [])):
            raise ValueError('Invalid route link in ' + s['Slot'])
        if s['SocketName'] == 'Base':
            key = s.get('ObjectId')
            if key and key in object_ids:
                raise ValueError('Duplicate object ID ' + key)
            object_ids.add(key)
    buffers = []
    count = 0
    for layer in data['Surfaces']:
        raw = base64.b64decode(layer['Buffer'], validate=True)
        count += len(raw) // 16
        if len(raw) % 48 or (layer.get('UVs') and len(layer['UVs']) != len(raw)//16):
            raise ValueError('Incomplete triangle or UV data in ' + layer['Layer'])
        if count > 3000000:
            raise ValueError('Over 1M triangles. Split this scene before import.')
        buffers.append(raw)
    lights=data.get('Lights',[])
    if not isinstance(lights,list) or len(lights)>4096:raise ValueError('Invalid or oversized light list.')
    for f in lights:
        vector(f['Position'])
        if not (0<=number(f['NightFactor'])<=1 and 0<=number(f['IntensityCd'])<=50000 and 0<number(f['RadiusCm'])<=50000 and 1000<=number(f['TemperatureK'])<=15000):
            raise ValueError('Invalid street lamp parameters.')
    return buffers


def populate_surface(spawn, layers, buffers, materials, native, progress, reusable, updates, retained):
    fallback = material('Surface')
    section = 0
    counts = collections.Counter()
    for layer, raw in zip(layers, buffers):
        name = layer['Layer']
        progress.enter_progress_frame(1, name)
        if native and name == 'road':
            continue
        uv = layer.get('UVs') or []
        mat = materials.get(layer.get('MaterialKey')) or materials.get(name) or fallback
        for start in range(0, len(raw), 480000):
            if progress.should_cancel():
                raise RuntimeError('Import cancelled')
            # Keep component identity across edits. Undoing a destroyed Blueprint
            # can otherwise run its construction script on a pending-kill mesh.
            identity=(name,layer.get('MaterialKey'),layer.get('OwnerId'))
            slot='LBPart_'+hashlib.sha256(json.dumps([identity,counts[identity]]).encode()).hexdigest()
            counts[identity]+=1
            chunk=raw[start:start+480000]
            digest=hashlib.sha256(chunk)
            digest.update(mat.get_path_name().encode())
            if uv:
                digest.update(json.dumps(uv[start//16:(start+len(chunk))//16],allow_nan=False).encode())
            signature='LBData_'+digest.hexdigest()
            prev=reusable.get(slot)
            if prev:
                retained.add(prev)
                mesh=prev.get_component_by_class(u.ProceduralMeshComponent)
                if (mesh and mesh.get_num_sections()==1 and
                        signature in map(str,prev.get_editor_property('tags'))):
                    section+=1
                    continue
            # Preserve UV and colour seams. Share vertices across the elevation grid.
            verts, colors, normals, indices, tex = [], [], [], [], []
            seen={}
            smooth=name in ('terrain','water') and not uv
            for j,record in enumerate(struct.iter_unpack('<fffBBBB',chunk)):
                x,y,z,r,g,b,a=record
                item=seen.get(record) if smooth else None
                if item is None:
                    item=len(verts)
                    if smooth:seen[record]=item
                    verts.append(V(number(x),number(y),number(z)))
                    colors.append(u.LinearColor(r/255,g/255,b/255,a/255))
                    normals.append(V())
                    if uv:
                        v=uv[start//16+j]
                        tex.append(u.Vector2D(number(v['X']),number(v['Y'])))
                    else:
                        tex.append(u.Vector2D(x/100,y/100))
                indices.append(item)
                if j%3==2:
                    i0,i1,i2=indices[-3:]
                    if i0==i1 or i1==i2 or i0==i2:
                        del indices[-3:]
                        continue
                    norm=(verts[i2]-verts[i0]).cross(verts[i1]-verts[i0]).normal()
                    for index in (i0,i1,i2):normals[index]=normals[index]+norm
            normals=[normal.normal() for normal in normals]
            tags=[TAG,slot,signature]
            if name=='station' and layer.get('OwnerId'):
                # FName is case insensitive. Hex preserves case-sensitive project IDs.
                key = str(layer['OwnerId']).encode('utf-8')
                if len(key)<=48 and key.isalnum():
                    tags.append('LBStation_'+key.hex())
            props=dict(Positions=verts,Indices=indices,VertexNormals=normals,TexCoords=tex,
                       Colors=colors,SolidSurface=name!='water',SurfaceMaterial=mat,tags=tags)
            if prev:
                updates.append((prev,props))
            else:
                actor = spawn('Surface',name+' '+str(section))
                actor.set_editor_properties(props)
                if actor.get_component_by_class(u.ProceduralMeshComponent).get_num_sections()!=1:
                    raise RuntimeError('Section count mismatch')
            section += 1
    return section


def control_points(route):
    # The generator exports real knots. Legacy packets only contain sampled centrelines.
    if route.get('Controls'):
        return [vector(p) for p in route['Controls']]
    pts=[vector(p) for p in route['Points']]
    if len(pts)<5:return pts
    keep={0,len(pts)-1}
    work=[(0,len(pts)-1)]
    tol=max(30,min(140,route['Width']*.095))
    while work:
        a,b=work.pop()
        v=pts[b]-pts[a]
        denom=max(.00001,v.x*v.x+v.y*v.y+v.z*v.z)
        best,t=tol,None
        for j in range(a+1,b):
            d=pts[j]-pts[a]
            f=max(0,min(1,(v.x*d.x+v.y*d.y+v.z*d.z)/denom))
            deviation=(d-v*f).length()
            if deviation>best:best,t=deviation,j
        if t:
            keep.add(t)
            work.extend([(a,t),(t,b)])
    return [pts[i] for i in sorted(keep)]


def refresh(actor):
    enabled = actor.get_editor_property('BuildSurface')
    if enabled:
        actor.set_editor_property('BuildSurface',False)
        actor.set_editor_property('BuildSurface',True)


def set_path(actor, pts, linear=True):
    s = actor.get_component_by_class(u.SplineComponent)
    s.modify()
    s.set_spline_points(pts,u.SplineCoordinateSpace.LOCAL,False)
    if linear:
        for i in range(len(pts)):
            s.set_spline_point_type(i,u.SplinePointType.LINEAR,False)
    s.update_spline()
    s.set_editor_property('spline_has_been_edited',True)
    if actor.get_class()==bp("Route"):
        refresh(actor)
    if actor.get_component_by_class(u.SplineComponent).get_number_of_spline_points() != len(pts):
        raise RuntimeError('Spline rebuild lost points')


def placement(mesh, p, yaw, size, fit):
    bounds = mesh.get_bounds()
    ex, origin = bounds.box_extent, bounds.origin
    scale = V(1,1,1)
    if fit and min(size.x,size.y,size.z,ex.x,ex.y,ex.z) > 0.001:
        scale = V(size.x/(2*ex.x),size.y/(2*ex.y),size.z/(2*ex.z))
    socket = mesh.find_socket('LB_Base')
    anchor = socket.get_editor_property('relative_location') if socket else origin - V(0,0,ex.z)
    rot = R(yaw=yaw)
    if socket:
        rot = T(rotation=socket.get_editor_property('relative_rotation')).inverse().multiply(T(rotation=rot)).rotation.rotator()
    offset = T(rotation=rot,scale=scale).transform_location(anchor)
    return T(location=p-offset,rotation=rot,scale=scale)


def setup_lamp(actor,light):
    c=actor.get_component_by_class(u.PointLightComponent)
    c.set_mobility(u.ComponentMobility.MOVABLE)
    c.set_editor_properties(dict(intensity_units=u.LightUnits.CANDELAS,use_temperature=True,
        temperature=light['TemperatureK'],intensity=light['IntensityCd']*light['NightFactor'],
        attenuation_radius=light['RadiusCm'],cast_shadows=False,max_draw_distance=max(6000,light['RadiusCm']*8)))
    actor.set_actor_relative_location(vector(light['Position']),False,True)
    actor.set_editor_property('tags',[TAG,'LBStreetLight','LBPower_'+str(light['IntensityCd'])])


def rebuild(owner, data=None):
    if u.get_editor_subsystem(u.LevelEditorSubsystem).is_in_play_in_editor():
        raise RuntimeError('Stop Play before editing.')
    get = owner.get_editor_property
    if data is None:
        source = Path(get('SourceFile').file_path)
        if not source.is_absolute():
            source = Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir())) / source
        if not source.is_file() or source.stat().st_size > 256*1024*1024:
            raise ValueError('Select a readable UE export under 256 MiB in Source File.')
        data = json.loads(source.read_text(encoding='utf-8-sig'))
    buffers = validate(data)
    if sum(len(r['Points']) for r in data['Routes']) > 200000:
        raise ValueError('Split this route network before import')
    if not any(buffers) and not data['Routes'] and not data['Sockets']:
        raise ValueError('No usable data')
    if owner.get_class() != bp('Map'):
        raise ValueError('Expected BP_LB_Map')
    old = [a for a in owner.get_attached_actors() if TAG in map(str,a.get_editor_property('tags'))]
    generated_classes = {bp(k) for k in ('Route','Cluster','Surface','Guide')}
    if any(a.get_class() not in generated_classes and not (isinstance(a,u.PointLight) and 'LBStreetLight' in map(str,a.get_editor_property('tags'))) for a in old):
        raise ValueError('Foreign actor with reserved generation tag. Detach first.')
    if any(a.get_attached_actors() for a in old):
        raise ValueError('Detach manual children from generated actors first.')
    created = []
    reusable,updates,retained,rollback={},[],set(),[]
    surface_class=bp('Surface')
    for existing in old:
        if existing.get_class()!=surface_class or existing.get_outer()!=owner.get_outer():
            continue
        keys=[key for key in map(str,existing.get_editor_property('tags')) if key.startswith('LBPart_')]
        if len(keys)==1:
            if keys[0] in reusable:
                raise ValueError('Doppelte Flächen-ID. Kopierte Flächen vor dem Aktualisieren lösen.')
            reusable[keys[0]]=existing
    rules, alts, overrides = [dict(get(k)) for k in ('SlotMeshes','Alternates','ObjectOverrides')]
    hidden, original = set(get('HiddenSlots')), set(get('NativeSizeSlots'))
    native = get('NativeRoads') and any(r['Kind']=='road' for r in data['Routes'])
    generated_assets = {'palm', 'station', 'parking', 'bench', 'lamp', 'signpost', 'stop',
                        'house', 'shop', 'tower', 'konbini', 'fuel', 'plaza'}
    detailed_surfaces = {s.get('OwnerId') for s in data['Surfaces'] if s['Layer'] in generated_assets and s.get('OwnerId')}
    use_platform = set()
    bases = collections.defaultdict(list)
    anchors = {}
    cube = u.load_asset('/Engine/BasicShapes/Cube')
    for i, s in enumerate(data['Sockets']):
        p, yaw, slot = vector(s['Position']), s['Yaw'], s['Slot']
        key = s.get('ObjectId') or '@'+str(i)
        anchor = key + '/' + s['SocketName']
        if anchor in anchors:
            anchor += '/'+str(i)
        anchors[anchor] = T(location=p,rotation=R(yaw=yaw))
        if slot in hidden or (slot == 'palm' and 'tree' in hidden) or s['SocketName'] not in ('Base','Side','Parking'):
            continue
        mesh = overrides.get(key) if s['SocketName']=='Base' else None
        if not mesh and (int(s['Seed']) ^ get('VariantSeed')) & 1:
            mesh = alts.get(slot)
        if slot in generated_assets and key in detailed_surfaces and not mesh:
            default = rules.get(slot)
            # Older generator presets used a shop as a placeholder for every station.
            if not default or (slot=='station' and default.get_path_name().split('.')[0]==ROOT+'Meshes/SM_LB_Shophouse'):
                use_platform.add(key)
                continue
        mesh = mesh or rules.get(slot)
        finish = ''
        if not mesh:
            if s['SocketName'] != 'Base':
                continue
            mesh, finish = cube, 'Chalk'
            if slot in ('tree', 'palm'):
                mesh, finish = u.load_asset(ROOT+'Meshes/SM_LB_Zelkova'), ''
            elif slot in ('house','shop','tower'):
                mesh,finish=u.load_asset(ROOT+'Meshes/SM_LB_'+dict(house='Courtyard',shop='Shophouse',tower='Midrise')[slot]),''
        size=vector(s['Size'])
        bases[mesh,finish].append(placement(mesh,p,yaw,size,slot not in original))
        if 'FoundationZ' in s and slot not in original and s['SocketName']=='Base':
            floor=number(s['FoundationZ'])
            h=p.z-floor
            if h>0 and min(size.x,size.y)>0:
                base=V(p.x,p.y,floor+h*.5)
                bases[cube,'Concrete'].append(T(location=base,rotation=R(yaw=yaw),scale=V(size.x*.0096,size.y*.0096,h/100)))
    if len(bases)>1000:
        raise ValueError('Over 1000 mesh groups. Consolidate variants first.')
    metadata = json.dumps({k:v for k,v in data.items() if k not in ('Surfaces','Images')},ensure_ascii=False,separators=(',',':'))
    def spawn(kind,label):
        a = A.spawn_actor_from_class(u.PointLight if kind=='Light' else bp(kind),V())
        if not a:
            raise RuntimeError('Spawn failed for '+kind)
        created.append(a)
        if a.get_outer()!=owner.get_outer():
            raise ValueError('Aktiviere das Sublevel der Zielkarte, bevor du sie aktualisierst.')
        a.set_actor_label('LB '+label[:90])
        a.set_folder_path('LevelBox/Generated')
        a.set_editor_property('tags',[TAG])
        rel = u.AttachmentRule.KEEP_RELATIVE
        if not a.attach_to_actor(owner,'None',rel,rel,rel,False):
            raise RuntimeError('Could not attach '+label)
        return a
    with u.ScopedEditorTransaction('Level Box | Rebuild'), u.ScopedSlowTask(len(buffers)+len(data['Routes'])+len(bases),'Level Box') as progress:
        progress.make_dialog_delayed(1,True)
        try:
            sections = 0
            if any(buffers):
                visible = [(layer, raw) for layer, raw in zip(data['Surfaces'],buffers)
                           if not layer.get('OwnerId') or layer['Layer'] not in generated_assets or layer.get('OwnerId') in use_platform]
                # Match overrides per object, then batch compatible surfaces before creating actors.
                batches = collections.defaultdict(list)
                single = []
                for layer, raw in visible:
                    if layer.get('OwnerId') and layer['Layer'] in generated_assets and layer['Layer']!='station' and not layer.get('UVs'):
                        batches[(layer['Layer'], layer.get('MaterialKey'))].append(raw)
                    else:
                        single.append((layer, raw))
                visible = single + [({'Layer':kind,'MaterialKey':mat},b''.join(parts))
                                    for (kind,mat),parts in batches.items()]
                sections = populate_surface(spawn,[v[0] for v in visible],[v[1] for v in visible],
                                            dict(get('LayerMaterials')),native,progress,reusable,updates,retained)
            for i,r in enumerate(data['Routes']):
                progress.enter_progress_frame(1,'Routes')
                if progress.should_cancel():
                    raise RuntimeError('Import cancelled')
                build = bool(native and r['Kind']=='road')
                a = spawn('Route' if build else 'Guide',r['Kind']+' '+str(r.get('RouteId') or i))
                if build:
                    # Preserve baked paths, which can include detached stairs and trails.
                    paths = any(t['Layer']=='paths' for t in data['Surfaces'])
                    a.set_editor_properties(dict(BuildSurface=False,RoadWidth=r['Width'],
                        LeftWalk=0.0 if paths or r.get('Left')=='none' else 160.0,
                        RightWalk=0.0 if paths or r.get('Right')=='none' else 160.0,
                        CenterLine=r.get('Marking')!='none' and r.get('Lines',2)>1,
                        Bridge=r.get('Support')=='bridge'))
                controls=control_points(r)
                a.set_editor_property('tags',[TAG,'LBRoute_'+str(i),'LBKind_'+r['Kind']])
                set_path(a,controls,linear=len(controls)<3 or r['Kind'] in ('tunnel','pier'))
                if build:
                    a.set_editor_property('BuildSurface',True)
            for (mesh,finish),transforms in bases.items():
                progress.enter_progress_frame(1,mesh.get_name())
                if progress.should_cancel():
                    raise RuntimeError('Import cancelled')
                actor = spawn('Cluster',mesh.get_name()+' '+finish)
                c = actor.get_component_by_class(u.HierarchicalInstancedStaticMeshComponent)
                c.modify()
                c.set_static_mesh(mesh)
                if finish:
                    c.set_material(0,material(finish))
                c.add_instances(transforms,False,False,True)
                if c.get_instance_count()!=len(transforms):
                    raise RuntimeError('Instance count mismatch')
            for i,light in enumerate(data.get('Lights',[])):
                if progress.should_cancel():raise RuntimeError('Import cancelled')
                setup_lamp(spawn('Light','Lamp '+str(i+1)),light)
            report = (f"{sections} sections | {len(data['Routes'])} routes | {len(anchors)} anchors | "
                      f"{sum(map(len,bases.values()))} instances in {len(bases)} groups")
            # Only touch live sections after every cancellable generation step.
            if progress.should_cancel():
                raise RuntimeError('Import cancelled')
            for actor,props in updates:
                saved={k:actor.get_editor_property(k) for k in props}
                for k in ('Positions','Indices','VertexNormals','TexCoords','Colors','tags'):
                    saved[k]=list(saved[k])
                rollback.append((actor,saved))
                actor.modify()
                actor.set_editor_properties(props)
                if actor.get_component_by_class(u.ProceduralMeshComponent).get_num_sections()!=1:
                    raise RuntimeError('Section update failed')
            owner.modify()
            owner.set_editor_properties(dict(Anchors=anchors,NetworkJSON=metadata,ImportReport=report))
        except Exception:
            for actor,saved in reversed(rollback):
                actor.set_editor_properties(saved)
            if created:
                A.destroy_actors(created)
            A.set_selected_level_actors([owner])
            raise
        retired=[a for a in old if a not in retained]
        if retired and not A.destroy_actors(retired):
            raise RuntimeError('Could not retire all previous actors. Undo the rebuild.')
        A.set_selected_level_actors([owner])
    u.log('Level Box | '+report)
    return report


def conform(actor):
    if actor.get_editor_property('Bridge'):
        raise ValueError('Bridge projection is disabled. Edit the ramp points manually.')
    spline = actor.get_component_by_class(u.SplineComponent)
    space = u.SplineCoordinateSpace.WORLD
    pts, hits = [], 0
    for i in range(spline.get_number_of_spline_points()):
        p = spline.get_location_at_spline_point(i,space)
        hit = u.SystemLibrary.line_trace_single(actor,p+V(0,0,5000),p-V(0,0,5000),
            u.TraceTypeQuery.ECC_VISIBILITY,True,[actor],u.DrawDebugTrace.NONE)
        if hit:
            p = hit.to_tuple()[4]+V(0,0,4)
            hits += 1
        pts.append(p)
    if hits:
        with u.ScopedEditorTransaction('Level Box | Project control points'):
            actor.modify()
            spline.modify()
            for i,p in enumerate(pts):
                spline.set_location_at_spline_point(i,p,space,False)
            spline.update_spline()
            spline.set_editor_property('spline_has_been_edited',True)
            refresh(actor)
    return f'{hits}/{len(pts)} spline points projected'


def command(action):
    try:
        selected = A.get_selected_level_actors()
        name = 'Map' if action=='rebuild' else 'Route'
        if action=='rebuild' and len(selected)==1 and selected[0].get_class()!=bp(name):
            parent=selected[0].get_attach_parent_actor()
            if parent:selected=[parent]
        if len(selected)!=1 or selected[0].get_class()!=bp(name):
            raise ValueError('Select one BP_LB_'+name+' actor.')
        result = rebuild(selected[0]) if action=='rebuild' else conform(selected[0])
    except Exception as exc:
        result = 'Level Box | '+str(exc)
        u.log_warning(result)
    u.EditorDialog.show_message('Level Box',result,u.AppMsgType.OK)


def install():
    menus = u.ToolMenus.get()
    path = 'LevelEditor.MainMenu.Tools'
    menu = menus.extend_menu(path)
    menus.remove_entry(path,'LevelBox','LevelBox_Panel')
    panel=u.ToolMenuEntry(name='LevelBox_Panel',type=u.MultiBlockType.MENU_ENTRY)
    panel.set_label('Level Box | Generator & Werkzeuge')
    panel.set_tool_tip('Karte entwerfen, Vorschau prüfen und im Level platzieren.')
    panel.set_string_command(u.ToolMenuStringCommandType.PYTHON,'','import levelbox_panel; levelbox_panel.open_workbench()')
    menu.add_menu_entry('LevelBox',panel)
    for action,label,tip in [
        ('rebuild','Level Box | Import / Reimport','Select a Map actor. Replaces only generated children.'),
        ('conform','Level Box | Project Route','Snap a Route to the highest visibility hit within 50 m. Avoid bridges and buildings.')]:
        key = 'LevelBox_'+action
        menus.remove_entry(path,'LevelBox',key)
        item = u.ToolMenuEntry(name=key,type=u.MultiBlockType.MENU_ENTRY)
        item.set_label(label)
        item.set_tool_tip(tip)
        item.set_string_command(u.ToolMenuStringCommandType.PYTHON,'',f'import levelbox_editor; levelbox_editor.command("{action}")')
        menu.add_menu_entry('LevelBox',item)
    menus.refresh_all_widgets()
