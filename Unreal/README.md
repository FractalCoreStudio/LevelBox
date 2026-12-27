# Level Box für Unreal Engine 5.5

Dieses Paket enthält ein C++-Plugin und ein Editor-Skript. Das Skript erzeugt die editierbaren Assets in deinem eigenen Projekt. Die Zielversion ist UE 5.5. Die API wurde mit der Dokumentation abgeglichen. Der Unreal-Editor und die Build-Tools für UE standen im Entwicklungsumfeld nicht zur Verfügung. Kompilierung, Asset-Erzeugung, Rendering und PCG-Ausführung in UE sind noch zu testen.

## Einrichtung

1. Kopiere den Ordner **LevelBox** neben dieser Anleitung nach **DeinProjekt/Plugins/LevelBox**. Die Datei `LevelBox.uplugin` liegt direkt in diesem Ordner. Verwende ein UE-5.5-C++-Projekt mit passender Toolchain. Bei einem reinen Blueprint-Projekt kannst du zunächst eine leere C++-Klasse anlegen.
2. Erzeuge die Projektdateien neu und baue das Editor-Target in Development Editor. Aktiviere **Level Box**, **Procedural Content Generation Framework**, **Procedural Mesh Component** und für die Einrichtung **Python Editor Script Plugin** sowie **Editor Scripting Utilities**. Starte den Editor neu.
3. Führe im UE-Editor über **Tools → Execute Python Script** die Datei `SetupLevelBox.py` aus. Das Skript erzeugt in `/Game/LevelBox` den Blueprint `BP_LevelBox`, den Graphen `PCG_LevelBox` und das Material `M_LevelBox`. Es legt keine Actor in der offenen Map ab und überschreibt keine gleichnamigen Assets. Wenn ein abgebrochener Lauf leere Assets hinterlässt, benenne diese vor einem erneuten Lauf um oder prüfe die Zuordnung wie unten beschrieben.
4. Ziehe **BP_LevelBox** ins Level, zunächst bei Position und Rotation null sowie Skalierung 1. Wähle im Browser **Exportieren → Unreal Engine**. Weise dem Actor unter **Source File** die Datei `*.levelbox.ue.json` zu. Klicke **Import Level Box**. Prüfe **Status** und speichere das Level. Der Import ist als Editor-Vorgang gedacht. Die externe Datei muss für einen erneuten Import verfügbar sein.
5. Die Oberfläche kommt aus dem Web-Editor. Die Objektplätze starten in UE mit skalierten Würfeln. Ersetze die gewünschten Platzhalter in **Rules** und wähle **Rebuild Instances**. Für ein rein statisches Abbild mit allen modellierten Details verwende stattdessen den separaten GLB-Export.

## Blueprint und PCG manuell einrichten

Bei Bedarf lege eine Blueprint-Unterklasse von `LevelBoxWorld` an. Im PCG-Graphen verbindest du den Ausgang **Out** des Quellknotens **Level Box Sockets** mit **In** eines **Static Mesh Spawner**. Wähle **Mesh Selector By Attribute** und als Attribut **Mesh**. Der Spawner ist ein Endknoten. Weise diesen Graphen als **Placement Graph** zu. Der Quellknoten liest die Daten aus dem besitzenden Level-Box-Actor. Verwende ihn daher im lokalen Graphen des Actors. Der Graph braucht keine Landschaft als Eingang.

Für **Surface Materials** kann ein doppelseitiges Material mit **Vertex Color → Base Color** den Ebenen `terrain`, `water`, `road`, `rail` und `paths` zugewiesen werden. Ändere das Material vor dem Import oder importiere die Flächen danach neu. Die Flächen sind ein statischer Stand der Geometrie im Procedural Mesh. `Surface Collision` erzeugt komplexe Dreieckskollisionen außer für Wasser. Bei großen Karten kann das Kochen der Kollision teuer werden.

## Eigene Assets und Sockets

- Importiere die gewünschten statischen Meshes aus Fab oder aus lokalen Dateien in den Content Browser. Im Browser werden keine Marketplace-Assets heruntergeladen. Trage unter **Rules → Slot → Variants** die Meshes ein. Zum Beispiel kannst du für `tree` drei Baumarten, für `station` einen Bahnhof und für `parkingBay` parkende Fahrzeuge einsetzen. Alle Varianten eines Slots sollen dieselbe lokale Orientierung verwenden. Das Grundmodell eines Gebäudes zeigt mit der Front nach **+Y**, die Länge eines Fahrzeugs folgt **+X**.
- Die generierten **Kartensockets** sind Transform-Daten. Der Actor stellt sie über **Sockets** und **Find Socket Transforms** bereit. **LB_Base** ist zusätzlich ein echter, optionaler Socket auf dem Austausch-Mesh. Setze ihn im Static Mesh Editor am gewünschten Anschlusspunkt. Höhe, Lage und Rotation dieses Sockets werden beim Austausch berücksichtigt. Fehlt er, nutzt der Actor die untere Mitte der Bounding Box. **Mesh Socket** kann pro Regel einen anderen Namen erhalten.
- **Fit Box** skaliert auf die Whitebox-Maße. Das kann das Seitenverhältnis verändern. Ohne diese Option bleibt die importierte Mesh-Größe erhalten. **Adjustment** korrigiert Versatz, Rotation und Skalierung. Für unterschiedliche Anker innerhalb eines Slots verwende konsistent ausgerichtete Sockets auf allen Varianten.
- **Variant Seed** ändert die deterministische Auswahl. Für eigene Logik überschreibe im Blueprint **Adjust Placement** und gib den bearbeiteten lokalen Transform zurück. **On Level Box Rebuilt** wird nach dem Anstoßen der Generierung ausgelöst. Die asynchrone PCG-Generierung kann zu diesem Zeitpunkt noch laufen.
- **Use PCG** ist standardmäßig aktiv. Mit zugewiesenem Graphen übernimmt PCG die entsprechenden Punkte. Ohne Graph oder mit ausgeschaltetem **Use PCG** bündelt das Plugin Instanzen pro Mesh in einer HISM-Komponente pro Level-Box-Actor. **Hidden** überspringt einen Slot. Für reine Markierungen ohne Mesh deaktiviere **Require Mesh** in einem weiteren Quellknoten und filtere nach **Slot**. **Only Managed** verhindert, dass die Standardkette bereits über HISM erzeugte Objekte doppelt erzeugt.
- Die Standardkette erwartet einen funktionsfähigen Spawner. Wenn ein eigener Graph Punkte verwirft, erscheinen sie auch nicht in der HISM-Ausgabe. Für häufig wiederholte statische Elemente ist die Instanzierung vorgesehen. Einzelne interaktive Actors kannst du aus dem Blueprint gezielt an den Kartensockets erzeugen. Eigene Actors sind beim Neuaufbau selbst zu verwalten.

## Daten und Grenzen

Die Unreal-Datei hat die Kennung `levelbox-ue-1`. Die Koordinaten liegen in Zentimetern und sind relativ zum Actor. Browser-X wird UE-X, Browser-Z wird UE-Y und die Höhe wird UE-Z. Die Mitte der Karte auf Meereshöhe ist der Ursprung. Flächen sind als Dreiecke mit 16 Bytes je Eckpunkt kodiert. Drei Float32-Werte im Little-Endian-Format werden von vier linearen Farbbytes gefolgt. Diese Daten werden als Base64 übertragen. Die Datei enthält auch ausgeblendete Ebenen.

| Daten | Verwendung |
| --- | --- |
| `Routes` und `Splines` | Gesampelte Mittellinien, Breite, Spur- oder Gleiszahl, Unterbau, Seitenwege und Parkeinstellungen. Eine lineare Spline-Komponente pro Route. |
| `Lines` und `ForwardLines` | Anzahl der Spuren und Anteil in Zeichenrichtung. Bei einer einzigen Spur teilen sich beide Richtungen die Fahrbahn. |
| `Kind = river` | Die Punkte liegen auf Höhe des Wasserspiegels. `PointWidths` liefert die volle Breite pro Punkt in cm. `Depth` und `BankWidth` enthalten Tiefe und Uferbreite in cm. Der Geländeausschnitt ist im importierten Mesh enthalten. |
| `Base` | Objektplätze für Häuser, Läden, Vegetation, Bahnhöfe, Haltestellen, Plätze, Tankstellen und Parkplätze. |
| `Entrance`, `Roof` | Berechnete Anker am Eingang und auf dem Dach der Whitebox. |
| `Side`, `Parking` | Anker für `streetlight`, `catenary` und `parkingBay`. |
| `Start`, `End` | Streckenenden mit Richtung und Routenindex. |
| `Junction` | `junction`, `fork`, `exit`, `switch`, `railcross` und `crossing`. `Links` referenziert Routenindizes. `Distances` enthält die zugehörigen horizontalen Distanzen ab Beginn in cm. Die Länge entlang einer 3D-Spline kann davon abweichen. |
| PCG-Metadaten | `Slot`, `SocketName`, `OwnerIndex`, `BoxSize` und `Mesh`. Seed und Transform sind Eigenschaften des PCG-Punkts. |

Der Import erzeugt beim erneuten Einlesen die Flächen und die generierten Splines neu. Bewahre eigene Regeln im Blueprint oder Actor auf. Routenindizes gelten jeweils für einen Export. Das Verschieben einer Spline in UE aktualisiert die importierte Straßenoberfläche nicht automatisch. Die Abzweige beschreiben Geometrie und Verbindungen. Weichensteuerung, Wegfindung, Signaltechnik und parkende KI sind separate Gameplay-Systeme.

Der Import lädt Varianten synchron mit einem Pfad-Cache pro Neuaufbau. Es gibt keine Asset-Ladung pro Tick. Die Graph-Verarbeitung kann Assets in UE zusätzlich über das Streaming-System anfordern. Bei großen Welten sind Profiling, Streaming und nach Bedarf eine Aufteilung in räumliche Zellen sinnvoll. Eine garantierte Bildrate lässt sich aus der Anzahl der Meshes nicht ableiten.

Mit **Check Instances** kannst du nach Abschluss von PCG den Aufbau kontrollieren. **Status** zeigt die Gesamtzahl der Instanzen, die Zahl der verwendeten Meshes und die Zahl der lokalen ISM- und HISM-Komponenten. **Missing** und **Extra** vergleichen die Soll- und Ist-Anzahl je Mesh. Beide sollten mit dem Standardgraphen null sein. Das ist eine Mengenprüfung. Sie erkennt keinen Positionsfehler und berücksichtigt keine Instanzen auf externen Actors. Zusätzliche Blueprint-Komponenten oder eigene Filter im Graphen können zu beabsichtigten Abweichungen führen.

## Erster Test in UE

1. Beginne mit einer kurzen Straße, zwei Gebäuden und einer kleinen Baumgruppe. Prüfe das Größenverhältnis anhand eines 100 cm großen Würfels.
2. Weise `tree` zwei Varianten zu. Prüfe nach zweimaligem **Rebuild Instances**, dass Anzahl und Platzierung stabil bleiben. Schalte **Use PCG** für diese Regel aus und prüfe, ob die HISM-Gruppe die PCG-Instanzen ersetzt.
3. Verschiebe und drehe den Actor, generiere erneut und kontrolliere Sockelausrichtung und Koordinaten. Speichere und öffne das Level erneut.
4. Falls das Mesh im Spawner fehlt, prüfe zuerst `Mesh` im Dateninspektor und die Regel für den Slot. Die Instanzen erscheinen ohne Graph über den HISM-Pfad.

[PCG Graph API](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/PCGGraph?application_version=5.5) · [Static Mesh Spawner](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/PCGStaticMeshSpawnerSettings?application_version=5.5) · [PCG Component](https://dev.epicgames.com/documentation/en-us/unreal-engine/API/Plugins/PCG/UPCGComponent?application_version=5.5)

## Neue Daten in Version 0.4

- **Objekt-IDs** bleiben für gespeicherte Objekte beim Umbau erhalten. Trage unter **Object Overrides** eine Objekt-ID als Schlüssel und ein Mesh als Wert ein. Für einen Basisplatz hat diese Zuordnung Vorrang vor den Varianten der Gruppe. **Rules** bleibt für alle übrigen Einstellungen zuständig. Verschieben, Löschen oder vollständiges Neuerzeugen der Karte kann die Menge der Plätze ändern. Verwende einen eigenen Actor pro Karte.
- Im Blueprint stehen an den Sockets zusätzlich **Object Id**, **Label**, **Usage**, **Architecture** und **Roof** bereit. Die PCG-Quelle gibt `ObjectId`, `Usage` und `Architecture` als Attribute aus. Du kannst im Graphen beispielsweise über `Usage` nach `npc` oder `shop` filtern. Die weiteren Nutzungswerte sind `home`, `quest`, `service` und `decor`.
- **Quests** enthält **Quest Id**, **Label** und die geordneten Objekt-IDs in **Steps**. Die Blueprint-Funktion **Quest Locations** liefert die zugehörigen Basis-Transforms im Weltraum. Für eine Quest mit wiederholtem Besuch desselben Orts bleibt die Reihenfolge erhalten. Dialogsysteme und Questzustände kannst du in einem eigenen Blueprint verwalten.
- Die Strecken tragen **Route Id**, **Region**, **Traffic**, **Limit**, **Marking**, **Crosswalk**, **Arrows** und **Lamps**. **Traffic** kann `left` oder `right` enthalten. **Limit** ist die Geschwindigkeit in km/h. Die Route-ID liegt auch als Component Tag vor.
- Für eigene Straßentexturen enthalten separate Abschnitte die **UVs** und einen **Material Key**, z. B. `surface_…` oder `crosswalk_…`. Diese Schlüssel werden nach dem ersten Import unter **Surface Materials** angelegt. Importiere die Originalbilder im Unreal Content Browser und hinterlege dort erstellte Materialien unter den passenden Schlüsseln. Verwende UV-Kanal 0 und für transparente Zeichen ein maskiertes Material. Der UE-Importer legt aus den eingebetteten Bildern keine Texturassets an. Der GLB-Export und der Godot-Importer verwenden die eingebetteten Bilder direkt.
- Für die Prüfung mit `Check Instances` lasse den Graphen vollständig durchlaufen. Die mitgelieferten Klassen und das Einrichtungsskript liegen als Quellcode vor. Ein erfolgreicher Build mit UE 5.5 und die Laufzeitprüfung im Unreal Editor stehen aus.

## Bewohner und Zugänge

Der Import befüllt **Characters** mit Profilen, Haus- und Ziel-IDs, Geschwindigkeit in cm/s, Schichtzeiten, Positionen und **PreviewPath** in lokalen Unreal-Zentimetern. Am Gebäude gehören die Sockets **Entrance** (Fassade), **Doorstep** (Standpunkt vor der Tür) und **WalkConnection** (Gehweg) zur selben **ObjectId**. Der letzte existiert nur bei einem Anschluss. Sein **Links**-Eintrag ist der nullbasierte Index der zugehörigen Route. Die Slot-Namen für **FindSocketTransforms** lauten `entrance`, `doorstep` und `walkConnection`.

1. Weise in **Character Classes** jedem gewünschten Schlüssel einen Blueprint auf Basis von **Character** mit **AIController** als Controller-Klasse zu. Für einen MetaHuman bindest du deine eigenen Meshes und Animations-Blueprints dort ein. Die Kapsel passend zu Figur und Tür ausrichten. **HeightCm** ist ein Profilwert, den du etwa in **On Resident Spawned** auswerten kannst. Das Plugin lädt nur zugeordnete Klassen und lädt dieselbe Klasse pro Schlüssel im Spawn-Durchlauf einmal.
2. Aktiviere **Surface Collision** vor dem Import. Lege ein **NavMeshBoundsVolume** über die Karte und prüfe mit **P** die begehbaren Flächen, insbesondere Vorplätze und Bürgersteige. Beschränke das NavMesh mit eigenen Kollisionen und Nav Modifier Volumes auf erlaubte Bereiche. Sperre Gebäudegrundflächen, Wasserbett und Fahrbahnen außerhalb der Querungen. Die Whitebox-Instanzen blockieren die Navigation standardmäßig nicht. Das importierte **PreviewPath** ist eine Planungshilfe, kein gebackenes NavMesh.
3. Rufe **Spawn Residents** auf dem Server auf, sobald die Navigation bereit ist. Die Funktion überspringt deaktivierte Profile, fehlende Zugänge am Wohnhaus, ungeeignete Spawnpositionen und bereits vorhandene Figuren. **Residents** ordnet die Instanzen den Profil-IDs zu. **On Resident Spawned** erhält Figur und Profil.
4. Rufe **Apply Resident Schedule** beim Start und bei Stundenwechsel mit der Spielstunde 0–23 auf. Alternativ schickst du eine Figur per **Move Resident** mit ihrer ID nach Hause oder zum Tagesziel. Der AIController sucht die Route auf dem lokalen NavMesh. Überprüfe bei eigenen Assets die Lage der Türen. Bei einem neuen Import musst du das NavMesh gegebenenfalls neu bauen.

