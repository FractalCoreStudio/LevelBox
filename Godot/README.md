**Status** · Experimenteller Quellstand. Die native Godot-Integration steht auf der [langfristigen Roadmap](../ROADMAP.md).

# Level Box für Godot 4.4+

Das Add-on enthält ein GDScript mit der globalen Klasse **LevelBox3D**. Der Importer läuft als Tool-Skript im Editor. Die Schaltflächen benötigen Godot 4.4 oder neuer. Der Import, die Instanzierung und das Packen wurden mit Godot 4.7.2 im Headless-Modus geprüft.

## Einrichtung

1. Kopiere **addons/level_box** aus diesem Ordner in den Ordner **addons** deines Projekts. Das Beispielprojekt in diesem Paket ist optional. Kopiere dessen `project.godot` nicht über eine eigene Projektdatei.
2. Wähle in Level Box **Exportieren → Godot 4**. Lege die Datei mit der Endung `.levelbox.godot.json` im Godot-Projekt ab.
3. Erstelle in deiner Szene einen **LevelBox3D**-Node. Falls die Klasse noch nicht im Dialog angezeigt wird, hänge `addons/level_box/level_box_3d.gd` an einen neuen Node3D.
4. Wähle bei **Source File** die JSON-Datei und drücke **Importieren**. Speichere die Szene. Nutze eine eigene Kamera und Beleuchtung. Für große Karten empfiehlt sich das binäre Szenenformat `.scn`.
5. Lege eigene Nodes neben den Teilbaum **LevelBoxImport**. Bei einem neuen Import wird nur dieser generierte Teilbaum ersetzt. Individuelle Anpassungen darin gehen verloren.

## Objekte und Performance

- **Meshes** ist ein Dictionary mit Textschlüsseln. Hinterlege etwa für `house`, `tree`, `parkingBay`, `station` oder `lamp` je eine Mesh-Ressource. Ein Array von Mesh-Ressourcen ermöglicht Varianten. Ein typisches Vorgehen ist das Speichern des Mesh einer importierten MeshInstance3D als eigene Ressource. Das Add-on setzt die untere Mitte der Bounding Box auf den Anker.
- **By Id** erlaubt eine Ausnahme für einen bestimmten Objektplatz. Verwende die ID aus dem Level-Box-Inspektor. Gebäude zeigen mit ihrer Vorderseite nach +Z, die Fahrtrichtung eines Autos ist +X. Ersetzte Meshes behalten ihre Originalgröße. Platzhalter nutzen die Whitebox-Maße.
- **Variant Seed**, **Hidden Slots**, **By Id**, **Include Trees** und **Meshes** lassen sich mit **Instanzen aktualisieren** ohne erneuten Aufbau der Oberflächen anwenden. Alle Instanzen derselben Mesh-Ressource landen in einem MultiMesh. Für Gameplay-Objekte mit eigenem Verhalten kannst du den Slot ausblenden und eigene Szenen an seinen Markern erzeugen.
- **Materials** überschreibt einzelne Materialschlüssel oder Ebenen, beispielsweise `terrain`, `road`, `rail`, `paths` oder `water`. Eigene Texturbilder aus der Datei werden mit UVs importiert. Für Materialänderungen erneut importieren.
- **Surface Collision** erzeugt Dreieckskollisionen für feste Flächen. Kollisionen und Navigation für einzelne Gebäude und Assets ergänzt du in der Zielszene. Viele Einzelkollisionen erhöhen die Importkosten.

## Native Daten

Das Metadatum `route` enthält bei Straßen die Gesamtspurzahl `Lines` und die Anzahl in Zeichenrichtung `ForwardLines`. Flüsse (`Kind = river`) enthalten in `PointWidths` eine Breite für jeden Punkt der Curve3D. Die Zahlen in den Metadaten benutzen Zentimeter, auch bei `Depth` und `BankWidth`. Teile sie für Meter durch 100. Die Positionen der Kurve sind bereits in Metern. Das importierte Gelände enthält das Flussbett.

**Routes** enthält Path3D-Nodes mit Curve3D und den Streckeneinstellungen im Metadatum `route`. **Sockets** enthält Marker3D mit den Metadaten `object_id`, `usage` und `socket`. Bäume stehen aus Performancegründen nur in den Instanzdaten. Alle Sockets und Questlinien liegen unter `LevelBoxImport` in den Metadaten `sockets` und `quests`. `find_location(id)` gibt den Basis-Marker eines Gebäudes zurück. `quest_locations(quest_id)` liefert die verbundenen Marker in Reihenfolge, wenn **Include Markers** aktiv ist.

```gdscript
@onready var level: LevelBox3D = $LevelBox3D

func _ready():
    for quest in level.get_node("LevelBoxImport").get_meta("quests"):
        for location in level.quest_locations(quest.QuestId):
            print(quest.Label, " · ", location.global_position)
```

Die Dateien für Godot und Unreal teilen sich das Zwischenformat `levelbox-ue-1`. Godot wandelt die Zentimeter- und Z-Hoch-Koordinaten automatisch in Meter mit Y nach oben um. Die Pfade sind abgetastete Mittellinien. Das Ändern einer Curve3D in Godot verformt die separat importierte Oberfläche nicht. Questziele sind Verweise für eigene Spiellogik.

## Bewohner und Zugänge

Am Gebäude teilen sich **Entrance** (Fassade), **Doorstep** (Standfläche) und bei vorhandenem Gehweg **WalkConnection** dieselbe Objekt-ID. Der Import erzeugt unter **Residents** einen Knoten pro Profil mit den Metadaten `profile`, den verfügbaren Markern **Home** und **Destination** sowie bei vorhandener Route **PreviewPath**.

Lege eine **NavigationRegion3D** an und backe begehbare Flächen mit Zugang zu den Markern. Prüfe, dass Gebäude, Wasser und Fahrbahnen außerhalb der Querungen gesperrt sind. Weise jedem Blueprint-Schlüssel eine eigene PackedScene zu, beispielsweise ein **CharacterBody3D** mit einem Kind namens **NavigationAgent3D**. Rufe nach dem Synchronisieren der Navigation zur Laufzeit am LevelBox3D-Node beispielsweise Folgendes auf.

```gdscript
level_box.spawn_residents({"Default": preload("res://bewohner.tscn")})
level_box.apply_resident_schedule(9)
```

Ein erneuter Spawn-Aufruf verwendet vorhandene Instanzen. Rufe den Zeitplan beim Stundenwechsel auf. Er setzt die Zielposition des Agenten. Die Spielfigur übernimmt das Laufen mit `get_next_path_position()` und `move_and_slide()`. Die Profilgeschwindigkeit **SpeedCm** wird durch 100 geteilt, wenn du in Metern pro Sekunde arbeitest. Für die Navigation in der Engine ist das NavMesh maßgeblich.

