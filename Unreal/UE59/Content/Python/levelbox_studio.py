"""Local Studio session for the dockable Level Box editor utility widget."""
import filecmp
import json
import os
import re
import shutil
import time
import uuid
from pathlib import Path

import unreal as u

import levelbox_editor as lb
import levelbox_workflow as wf
from levelbox_viewport import StationViewport
from levelbox_repair import repair_missing


LIMIT = 32_000_000
URL_PATTERN = re.compile(r'http://127\.0\.0\.1:[0-9]{1,5}/[a-f0-9-]{36}')
EDITOR = u.get_editor_subsystem(u.UnrealEditorSubsystem)


def read_bounded(path, limit):
    if path.stat().st_size > limit:
        raise ValueError(f'{path.name} überschreitet die erlaubte Dateigröße.')
    return json.loads(path.read_text('utf-8-sig'))


def previous_draft(source_key):
    newest = None
    newest_time = 0
    newest_marker = None
    transferred_time = 0
    for metadata in (wf.SAVED/'Studio').glob('*/session.json'):
        try:
            state = read_bounded(metadata, 65_536)
            if not isinstance(state, dict) or state.get('source')!=source_key:
                continue
            folder = metadata.parent
            marker = folder/'revision.txt'
            if marker.is_file() and (modified:=marker.stat().st_mtime_ns)>transferred_time:
                newest_marker, transferred_time = marker, modified
            draft = folder/'draft.json'
            if draft.is_file() and (modified:=draft.stat().st_mtime_ns)>newest_time:
                newest, newest_time = draft, modified
        except (OSError, ValueError):
            continue
    if newest_time<=transferred_time:
        return None
    if newest_marker:
        try:
            revision = int(newest_marker.read_text('utf-8'))
            transfer = newest_marker.parent/f'transfer-{revision}.json'
            if transfer.is_file() and filecmp.cmp(newest, transfer, shallow=False):
                return None
        except (OSError, ValueError):
            pass
    return newest


class Studio:
    def __init__(self):
        self.viewport = StationViewport()
        self.known_sources = set()
        self.observed_source = None
        self.folder = None
        self.server = None
        self.generator = None
        self.url = None
        self.level_package = None
        self.level_changed = False
        self.owner_path = None
        self.owner_guid = None
        self.owner_source = None
        self.undo_source = None
        self.source_key = None
        self.recovery = None
        self.title = 'Level Box Studio'
        self.status = 'Studio wird vorbereitet …'
        self.error = False
        self.started = 0
        self.job_started = 0
        self.last = 0
        self.latest = 0
        self.pending = 0
        self.ready = 0
        self.applied = 0
        self.draft_matches = True

    def tell(self, text, error=False):
        self.status = str(text)
        self.error = error

    def open(self, source, owner=None, recovering=False):
        if not (wf.ENGINE/'LevelBoxStudio.html').is_file():
            raise ValueError('Das mitgelieferte LevelBoxStudio.html fehlt.')
        if source is not None:
            project = read_bounded(source, LIMIT)
        else:
            from levelbox_panel import DEFAULTS
            settings = dict(DEFAULTS, land='flat', town=False, density=0, water=0)
            project = dict(format='levelbox-1', name='Unbenannte Karte', settings=settings,
                           heights=[0]*(181*181), routes=[], objects=[])
        if not isinstance(project, dict) or project.get('format') not in ('mapform-1', 'levelbox-1'):
            raise ValueError('Die gewählte Datei ist kein Level-Box-Projekt.')
        source_key = self.source_key
        if not recovering:
            path = os.path.normcase(str(source.resolve())) if source is not None else ''
            owner_guid = owner.get_editor_property('actor_guid').export_text() if owner else ''
            source_key = f'{path}|{owner_guid}'
        recovery = None if recovering else previous_draft(source_key)
        folder = wf.SAVED/'Studio'/uuid.uuid4().hex
        folder.mkdir(parents=True)
        (folder/'session.json').write_text(json.dumps({'source':source_key}), encoding='utf-8')
        (folder/'source.json').write_text(
            json.dumps(project, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
        server = wf.launch('studio-bridge.cjs', folder)
        self.stop()
        self.folder = folder
        self.source_key = source_key
        self.recovery = recovery
        self.server = server
        world = EDITOR.get_editor_world()
        self.level_package = world.get_path_name() if world else None
        if owner:
            self.track(owner)
        self.title = project.get('name') or 'Level Box Studio'
        self.started = time.monotonic()
        self.tell('Studio wird lokal geöffnet …')

    def restore_draft(self):
        if not self.recovery or not self.recovery.is_file():
            raise ValueError('Kein automatisch gesicherter Entwurf verfügbar.')
        self.open(self.recovery, self.target(), recovering=True)

    def stop(self):
        self.viewport.release()
        for job in (self.generator, self.server):
            if job and job.poll() is None:
                job.terminate()
        self.__init__()

    def preview(self):
        return self.folder/f'preview-{self.ready}' if self.folder and self.ready else None

    def same_level(self):
        world = EDITOR.get_editor_world()
        return bool(not self.level_changed and world and world.get_path_name() == self.level_package)

    def track(self, owner):
        if self.owner_path!=owner.get_path_name():
            self.known_sources.clear()
        self.owner_path = owner.get_path_name()
        self.owner_guid = owner.get_editor_property('actor_guid').export_text()
        self.owner_source = owner.get_editor_property('SourceFile').file_path
        self.observed_source = self.owner_source
        self.known_sources.add(self.owner_source)
        self.viewport.marker = None

    def check_restored_surfaces(self):
        if not self.owner_path or wf.L.is_in_play_in_editor():
            return
        owner = self.owner_instance()
        if not owner:
            self.observed_source = None
            return
        source = owner.get_editor_property('SourceFile').file_path
        if source == self.observed_source:
            return
        self.observed_source = source
        if source and source in self.known_sources:
            repaired = repair_missing(owner)
            if repaired:
                self.tell(f'{repaired} Flächen nach Rückgängig oder Wiederholen wiederhergestellt.')

    def owner_instance(self):
        if self.same_level() and self.owner_path:
            owner = u.find_object(None, self.owner_path)
            if (owner and u.SystemLibrary.is_valid(owner) and
                    owner.get_editor_property('actor_guid').export_text()==self.owner_guid):
                return owner
        return None

    def target(self):
        owner = self.owner_instance()
        if owner and owner.get_editor_property('SourceFile').file_path==self.owner_source:
            return owner
        return None

    def geometry_recovery_target(self):
        if not self.undo_source or wf.L.is_in_play_in_editor():
            return None
        owner = self.owner_instance()
        if not owner or owner.get_editor_property('SourceFile').file_path!=self.undo_source:
            return None
        if not (wf.PROJECT/Path(self.undo_source)).is_file():
            return None
        for actor in owner.get_attached_actors():
            if actor.get_class().get_name()!='BP_LB_Surface_C' or lb.TAG not in map(str,actor.get_editor_property('tags')):
                continue
            component = actor.get_component_by_class(u.ProceduralMeshComponent)
            if not component or not u.SystemLibrary.is_valid(component) or component.get_num_sections()==0:
                return owner
        return None

    def restore_geometry(self):
        owner = self.geometry_recovery_target()
        if not owner:
            raise ValueError('Keine wiederherstellbare Geometrie in der zuletzt aktualisierten Karte gefunden.')
        lb.rebuild(owner)
        self.track(owner)
        self.undo_source = None
        self.tell('Geometrie aus der vorherigen Quelldatei wiederhergestellt.')

    def on_map_changed(self, flags):
        # MapChangeEventFlags::NewMap. Rebuild notifications do not change the target.
        if flags & 1:
            self.level_changed = True

    def show_exports(self):
        if not self.folder:
            raise ValueError('Zuerst ein Studio-Projekt öffnen.')
        exports = self.folder/'Exports'
        exports.mkdir(exist_ok=True)
        if os.name == 'nt':
            os.startfile(str(exports))
        else:
            u.SystemLibrary.clipboard_copy(str(exports))
        self.tell(str(exports))

    def can_apply(self):
        return (self.latest > 0 and self.draft_matches and self.ready == self.latest and self.ready != self.applied and
                self.same_level() and not wf.L.is_in_play_in_editor())

    def update_revision(self):
        marker = self.folder/'revision.txt'
        if marker.is_file():
            self.latest = int(marker.read_text('utf-8'))
            draft = self.folder/'draft-revision.txt'
            self.draft_matches = not draft.is_file() or draft.read_text('utf-8')==str(self.latest)

    def apply(self, mode):
        from levelbox_panel import apply_packet
        if self.folder:
            self.update_revision()
        if not self.can_apply():
            raise ValueError('Zuerst den Entwurf an Unreal senden und die aktuelle Vorschau abwarten.')
        owner = self.target() if mode == 'replace' else None
        if mode == 'replace' and not owner:
            raise ValueError('Die Zielkarte wurde geändert oder ist in diesem Level nicht mehr verfügbar. Erneut im Studio öffnen.')
        packet = read_bounded(self.preview()/'Map.levelbox.ue.json', 256*1024*1024)
        lb.validate(packet)
        if mode == 'new':
            wf.clean()
            target = wf.switch(directory=wf.persist(self.preview()), reopen_studio=True)
            self.applied = self.ready
            self.tell('Erstelle '+target)
            return
        previous_source = owner.get_editor_property('SourceFile').file_path if owner else None
        result = apply_packet(packet, self.preview(), mode == 'replace', target_owner=owner, persist=True)
        if result:
            self.track(result)
            self.undo_source = previous_source
            self.applied = self.ready
            state = (' aktualisiert. Nach Strg+Z können fehlende Flächen im Studio wiederhergestellt werden.'
                     if mode == 'replace' else ' platziert. Strg+Z im Unreal-Viewport nimmt die Platzierung zurück.')
            self.tell(result.get_actor_label()+state)

    def viewport_preview(self):
        from levelbox_panel import free_location
        if self.folder:
            self.update_revision()
        if not self.can_apply():
            raise ValueError('Zuerst den Entwurf an Unreal senden und die aktuelle Vorschau abwarten.')
        packet = read_bounded(self.preview()/'Map.levelbox.ue.json', 256*1024*1024)
        world = EDITOR.get_editor_world()
        owner = self.target()
        size = packet['LevelBoxGenerator']['settings']['size']
        tiles = packet.get('Tiles') or {}
        origin = owner.get_actor_location() if owner else free_location(size,tiles)
        transform = owner.get_actor_transform() if owner else u.Transform(location=origin)
        v = u.Vector
        colors = {'road':u.LinearColor(1,.75,.19,1), 'rail':u.LinearColor(1,.35,.13,1),
                  'river':u.LinearColor(.16,.67,1,1)}
        edge = u.LinearColor(.64,.98,.3,1)

        def line(a,b,color):
            a = transform.transform_location(a+v(0,0,50))
            b = transform.transform_location(b+v(0,0,50))
            u.SystemLibrary.draw_debug_line(world,a,b,color,12,10)

        unit = size*100
        x1,x2 = -(tiles.get('left',0)+.5)*unit,(tiles.get('right',0)+.5)*unit
        y1,y2 = -(tiles.get('top',0)+.5)*unit,(tiles.get('bottom',0)+.5)*unit
        corners = [v(x1,y1,0),v(x2,y1,0),v(x2,y2,0),v(x1,y2,0)]
        for a,b in zip(corners,corners[1:]+corners[:1]):
            line(a,b,edge)
        routes = packet['Routes']
        stride = max(1,sum(len(route['Points']) for route in routes)//850)
        remaining = 1200
        for route in routes:
            if remaining<=0:
                break
            points = route['Points'][::stride]
            if route['Points'] and points[-1]!=route['Points'][-1]:
                points.append(route['Points'][-1])
            for a,b in list(zip(points,points[1:]))[:remaining]:
                line(lb.vector(a),lb.vector(b),colors.get(route['Kind'],edge))
                remaining -= 1
        focus=transform.transform_location(v((x1+x2)*.5,(y1+y2)*.5,0))
        distance=max(x2-x1,y2-y1)*.7
        EDITOR.set_level_viewport_camera_info(focus+v(-.40,-1.17,1.59)*distance,u.Rotator(pitch=-51,yaw=71.1))
        self.tell('Umriss und Routen sind für 12 Sekunden im Unreal-Viewport sichtbar.')

    def start_revision(self):
        revision = self.latest
        self.pending = revision
        incoming = self.folder/f'transfer-{revision}.json'
        project = read_bounded(incoming, LIMIT)
        if not isinstance(project, dict) or project.get('format') != 'levelbox-1':
            raise ValueError('Ungültiger Studio-Entwurf.')
        from levelbox_panel import read_settings
        output = self.folder/f'preview-{revision}'
        output.mkdir(exist_ok=True)
        shutil.copyfile(incoming, output/'source.json')
        (output/'settings.json').write_text(json.dumps(read_settings(project['settings'])), encoding='utf-8')
        self.generator = wf.launch('levelbox-next.cjs', output)
        self.job_started = time.monotonic()
        self.tell(f'Unreal-Vorschau für Entwurf {revision} wird berechnet …')

    def tick(self):
        now = time.monotonic()
        if not self.folder or now-self.last < .2:
            return
        self.last = now
        if self.server and self.server.poll() is not None:
            self.server = None
            self.tell('Lokale Studio-Sitzung beendet. Erneut öffnen. Protokoll: '+str(self.folder/'log.txt'), True)
        if self.server and not self.url:
            path = self.folder/'url.txt'
            if path.is_file():
                url = path.read_text('utf-8').strip()
                if not URL_PATTERN.fullmatch(url):
                    raise ValueError('Ungültige Adresse der lokalen Studio-Sitzung.')
                self.url = url
                if self.recovery:
                    self.tell('Eine automatische Sicherung für diese Quelle ist verfügbar.')
                else:
                    self.tell('Bearbeite die Karte im Studio. „An Unreal senden“ erstellt eine Vorschau für die Übernahme.')
            elif now-self.started > 15:
                self.server.terminate()
                self.server = None
                raise ValueError('Die lokale Studio-Sitzung antwortet nicht.')

        self.check_restored_surfaces()
        self.update_revision()
        if self.generator:
            code = self.generator.poll()
            if code is None:
                if self.pending < self.latest or now-self.job_started > 120:
                    self.generator.terminate()
                    self.generator = None
                    if self.pending == self.latest:
                        raise ValueError('Zeitlimit bei der Vorschau erreicht. Bitte erneut an Unreal senden.')
                return
            self.generator = None
            if self.pending == self.latest:
                folder = self.folder/f'preview-{self.pending}'
                if code or not all((folder/name).is_file() for name in (
                        'Map.levelbox.json', 'Map.levelbox.ue.json', 'Summary.json', 'Preview.png')):
                    log=folder/'log.txt'
                    if log.is_file() and 'eine Million Dreiecke' in log.read_text('utf-8',errors='replace')[-8192:]:
                        raise ValueError('Mehr als eine Million Dreiecke. Bitte die Karte in kleinere Bereiche aufteilen.')
                    raise ValueError('Unreal-Export fehlgeschlagen. Protokoll: '+str(log))
                info = read_bounded(folder/'Summary.json', 1_000_000)
                self.ready = self.pending
                self.tell(f'Entwurf {self.ready} bereit · {info.get("routes", 0)} Routen · '
                          f'{info.get("buildings", 0)} Gebäude · {info.get("trees", 0)} Bäume')
        if not self.same_level():
            if not self.error:
                self.tell('Das offene Level hat gewechselt. Studio mit „Aktive Karte“ oder „Leere Karte“ neu öffnen.', True)
            return
        if self.latest > self.pending and not wf.L.is_in_play_in_editor():
            self.start_revision()
        elif not self.draft_matches and self.latest==self.ready and not self.error:
            self.tell('Der Entwurf hat sich geändert. Für eine aktuelle Vorschau erneut an Unreal senden.')
