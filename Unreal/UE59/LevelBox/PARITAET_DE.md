# Funktionsparität · Level Box 0.14.0 Preview 2

## Prüfstand Preview 2

Die Typprüfung und 47 Testsuiten bestanden. Das sind 46 TypeScript-Modelltests und eine Python-Suite mit vier Reparaturtests.

Der UE-5.9-Editor hat Lindenhafen in einem separaten Projekt über die Studio-Schnittstelle importiert. Der Test prüfte 25 Flächen, die Zuordnung des Bahnhofs und die Rücknahme und Wiederholung der Aktualisierung. Nach Speichern, Kartenwechsel und Neuladen stimmten Bahnsteigspanne, Geometrie, Quelldatei und Modellüberschreibung. Der Lauf erfolgte ohne Rendering.

| Bereich | Geprüft | Noch offen |
| --- | --- | --- |
| Stadt und Region | Vorschau im Browser, Verschieben der Mitte, Übernahme. `city-plan-model` | Nativer PCG-Graph und automatische Anschlüsse an den Bestand |
| Landschaft | Im Browser Gipfel in beiden Modi gewählt, Seekontur gezeichnet und mit dem Geländewerkzeug wieder geöffnet. `land-pick-model` | Einzelne ältere Pinselstriche lassen sich nicht als Kontur zurückholen |
| Bahnsteig | Lindenhafen im Browser von 53 auf 65 und dann auf 56 m verändert. Rückgängig stellte 65 m wieder her. `station-handles-model` | Beide Endgriffe direkt im 3D-Viewport von Unreal |
| Kacheln | Neue Seeds, Biomwahl, Übergänge mit Höhen und Steigungen aus Nachbarkacheln. `tiles-model`, `tile-transition-model` | Automatische Fortsetzung von Fluss- und Straßensplines |
| Zugfahrt | Im Browser eingestiegen, gesessen, während der Fahrt gesperrten Ausstieg geprüft und am Halt ausgestiegen. `rail-passenger-model`, `railcar-model` | Fahrbetrieb im verpackten Spiel |
| Radweg | Küstenweg in Lindenhafen, Markierungen, konstante Steigung, Engkurve und Wechsel der Straßenseite. `cycle-surface-model`, `street-seams-model` | Zusätzliche Karten mit überlappenden Schutzflächen |
| Bahnübergang | Sichtprüfung in Lindenhafen, Höhen von Geh- und Radwegen, Schranken und Warnkreuze an schräger dreigleisiger Kreuzung. `rail-crossing-model` | Durchfahrt mit Spielphysik |
| Parken und Straßen | Zufahrten und Stellflächen, Abbiegen und Warten auf freie Spur, Einkauf und Rückkehr. `parking-access-model`, `parking-traffic-model`, `transport-model` | Migration ungünstig platzierter Bestandsflächen, gleichzeitige Einparkvorgänge je Zufahrt |
| Brücken | Freiraum, Auflager, Schienenkurve und Unreal-Geometrie. `bridge-detail-model` | Sichtprüfung mit finalen Materialien und Fahrkollision im Spiel |

## Bisherige Abnahme

Die Matrix folgt den Abnahmekriterien im [Unreal-Implementierungsplan](UNREAL_IMPLEMENTIERUNGSPLAN_DE.md). **Implementiert** kennzeichnet die vorhandene Funktion. **Geprüft** erfordert einen erfolgreichen Test auf der jeweiligen Oberfläche oder, in der Spalte **Gespeichert**, einen verifizierten Dateirundlauf. **Offen** kennzeichnet ausstehende Abnahme oder Umsetzung. **Nicht anwendbar** gilt für reine Autorenfunktionen im verpackten Spiel. Die Modellnachweise stehen in der letzten Spalte.

| Funktion | Webeditor | Studio-Tab | Unreal-Viewport | Gespeichert | Verpacktes Spiel | Referenzfälle und Modellnachweis |
| --- | --- | --- | --- | --- | --- | --- |
| Kartenverwaltung und Wiederherstellung | implementiert | implementiert | offen | geprüft (Projektdatei), offen (Sitzungs- und Levelzustand) | nicht anwendbar | Leere Karte anlegen, Nordhafen erneut öffnen, Konflikt bei doppelter ID abweisen. `reference-projects-model`, `network-model`. |
| Gelände, Kacheln und Inseln | geprüft (Pinselvorschau) | implementiert | offen | geprüft (Inselrezept), offen (Kachelworkflow) | offen | Auf neuer Karte Insel und Pinsel prüfen, Nordhafen neu laden, Kachelrand und Schutz bestehender Objekte prüfen. `terrain-model`, `terrain-preview-model`, `tiles-model` und separat der Inselteil von `landforms-model`. |
| Flüsse, Ufer und Strand | geprüft (Startprofile und Querschnitt) | implementiert | offen | geprüft (Projektdatei) | offen | Strandprofil auf neuer Karte setzen, Lindenthal mit Fluss laden, Strandnaht über zwei Kacheln und Rückbau prüfen. `landscape-model`, `beach-model`, `coastal-mesh-model`, `terrain-preview-model`. |
| Straßen, Kreuzungen und Fangwahl | geprüft (2D-Zeichnen und Undo/Redo) | implementiert | offen | geprüft (Projektdatei) | offen | T- und X-Knoten formen, Lindenhafen laden, überlagerte Kandidaten und höhengetrennte Kreuzung prüfen. `intersections-model`, `snapping-model`, `street-seams-model`, `network-model`. |
| Tunnel | implementiert | implementiert | offen | geprüft (Projektdatei) | offen | Bézier-Tunnel zeichnen, gespeicherten Testtunnel laden, Portal mit unpassender Höhe oder Richtung abweisen. `rail-tunnel-model`, `tunnel-curve-model`, `landforms-model` mit beiden Zeichenrichtungen und Portalhöhen. |
| Bahn und Halte | geprüft (Bahnhofsauswahl) | implementiert | geprüft (Griff und Koordinaten), offen (durchgängige Bedienung) | geprüft (Projektdatei) | offen | Endhalt anlegen, Nordhafen und Lindenthal laden, fehlenden Platz für ein Zusatzgleis erkennen. `endpoint-station-model`, `platform-fit-model`, `railway-model`, `reference-projects-model`. |
| Häfen und Schifffahrt | implementiert | implementiert | offen | geprüft (Projektdatei) | offen | Stege und Wellenbrecher anlegen, Nordhafen laden, zu flache und gesperrte Passagen erkennen. `district-model`, `sailing-model`, `reference-projects-model`. |
| Gebäude und Zugänge | implementiert | implementiert | offen | geprüft (Projektdatei), offen (UE-Zuordnung) | offen | Haus mit Zugang anlegen, Lindenhafen laden, Kollision mit Straße und blockierten Eingang prüfen. `connections-model`, `local-design-model`, `asset-scale-model`. |
| Vegetation | implementiert | implementiert | offen | geprüft (Projektdatei) | offen | Wald und Lichtung anlegen, Lindenthal laden, Bäume im Flussbett und ausgeschlossene Flächen prüfen. `terrain-model`, `landscape-model`, `reference-projects-model`. |
| NPCs und Quests | implementiert | implementiert | offen | geprüft (Projektdatei) | offen | Person und Quest auf neuer Karte anlegen, gespeicherten Testentwurf laden, unerreichbares Ziel prüfen. `people-model`, `local-design-model`, `studio-model`. |
| Zeit und Licht | implementiert | implementiert | offen | geprüft (Uhrzeit) | offen | Uhrzeit auf neuer Karte ändern, Nordhafen erneut öffnen, Leuchten gemeinsam mit ihren Routen prüfen. `reference-projects-model` prüft die Uhrzeit, `terrain-model` die Straßenausstattung. |
| Ansichten | geprüft (2D und 3D) | implementiert | offen | offen | nicht anwendbar | Neue Karte zwischen 2D- und 3D-Ansicht wechseln, Nordhafen öffnen, Fokus bei engem Fenster und Texteingabe prüfen. |
| Begehen und Testfahrten | implementiert | implementiert | offen | offen | offen | Neue Karte begehen, Lindenhafen im Bus abfahren, blockierten Bahnübergang und konkurrierende Busse prüfen. `driving-model`, `traffic-motion-model`, `bus-lines-model`, `performance-model`. |
| Projekt- und Engine-Export | implementiert | implementiert | offen | geprüft (Projektdatei, UE-Datenpaket und UE-Level Lindenhafen), offen (PNG und GLB) | nicht anwendbar | Neue Karte exportieren, alle drei Beispiele erneut laden, unzulässige Projektdaten abweisen. `district-model`, `network-model`, `reference-projects-model`, `StudioIntegrationSmoke.py`. |

## Wiederholbare Modellregression

Im Repository-Stamm mit Node und den installierten Node-Abhängigkeiten ausführen.

```powershell
& ./tests/run-model-regressions.ps1
& ./tests/run-model-regressions.ps1 -PythonExecutable python
```

Die zweite Variante führt zusätzlich `surface-repair.py` mit nachgebildeten Unreal-Objekten aus. Der Referenztest lädt [Nordhafen](Examples/Nordhafen.levelbox.json), [Lindenthal](Examples/Lindenthal.levelbox.json) und [Lindenhafen](Examples/Lindenhafen.levelbox.json), prüft den Dateirundlauf mit geänderter Uhrzeit, lehnt eine doppelte Routen-ID ab und prüft Routen, Anschlusspunkte und Flächendaten im abgeleiteten UE-Paket. Browserbedienung, Unreal-Import und Packaging erfordern eigene Abnahmeläufe.

Im Lauf für 0.14.0 Preview 1 bestanden 35 von 35 TypeScript-Modelltests, vier Python-Reparaturtests und die TypeScript-Typprüfung. Der Tunneltest berücksichtigt jetzt den Abstand von 20 cm zum ursprünglichen Gelände am Portal. Die Höhenabfrage verwendet das nächstgelegene Segment. Damit hängt das Ergebnis bei mehreren nahen Segmenten nicht mehr vom zuerst gefundenen Treffer ab.

## Einzelprüfungen der Vorschau

- **Browser** · In der 2D-Karte eine Straße angeschlossen und die Änderung zurückgenommen und wiederholt. Fangmarkierung und Hinweis auf alternative Ziele geprüft. In der 3D-Ansicht Pinselvorschau und die drei Strandprofile aufgerufen und die Reaktion des Querschnitts auf die Tiefe kontrolliert. Der separate Playwright-Test `tests/snapping.mjs` konnte in dieser Umgebung keinen Browser starten.
- **Studio im Browser** · Über eine lokale Studio-Sitzung Lindenhafen Hbf ausgewählt. Die Aktivierung des Griffs lieferte die ID `hbf`, Griffstatus und Konturen an die Brücke. Dabei war kein Unreal-Viewport verbunden.
- **Harbour in UE 5.9** · Der Test prüft Navigation, Reimport, Instanzen, eine absichtlich entfernte Mesh-Sektion mit Material sowie den temporären Griff auf einer gedrehten Karte. Die empfangenen JavaScript-Befehle werden aufgezeichnet.
- **Lindenhafen in UE 5.9** · Der Unreal-Editor startete den lokalen Node-Prozess. Der Test übertrug das Projekt per HTTP, prüfte die Sperre veralteter Vorschauen und platzierte 25 Flächen, 10 Routen, 1.215 Anker und 995 Instanzen. Er versetzte den Bahnhof im Quelldatensatz und aktualisierte die Karte in einer Editor-Transaktion. Undo und Redo erhielten fremde Actors, Flächen und die Objektzuordnung. Nach dem Speichern in einem neuen Level, einem Kartenwechsel und dem Neuladen stimmten Bahnhofspunkt, geprüfter Mesh-Vertex, Quelldatei und das Ersatzmodell eines Baums. Die Testkarte enthält auch die Harbour-Szene und belegte rund 207 MiB.

## Unreal-Tests wiederholen

Nur ein entbehrliches UE-5.9-Testprojekt mit dem [vollständigen Kit](README_DE.md) verwenden. Beide Skripte mit `UnrealEditor-Cmd.exe`, dem vollständigen Projektpfad, `/Game/LevelBox/Maps/L_LB_Harbour`, `-unattended -nullrhi -NoShaderCompile` und jeweils `-ExecutePythonScript=<absoluter Skriptpfad>` einzeln starten.

1. [HarbourSmoke.py](Tests/HarbourSmoke.py) verwendet temporäre Actors. Erwartete Schlussmeldung ist `Level Box | Smoke PASS`.
2. Für [StudioIntegrationSmoke.py](Tests/StudioIntegrationSmoke.py) im Testprojekt eine leere Datei `AllowLevelBoxSmoke.marker` neben der Projektdatei anlegen. Der Test schreibt Importdaten und pro Durchlauf eine eigene Karte unter `/Game/LevelBoxSmoke`. Erwartete Schlussmeldung ist `Save, reload, mesh vertices, source binding and live override PASS`.

Die Editorprüfungen liefen ohne Rendering. Die durchgängige Bedienung im angedockten WebBrowserWidget, Abbruch während eines großen Imports, Undo bei wechselnder Flächenanzahl und die Migration von Platzierungen aus 0.13 bleiben offen. Vor einer Fab-Freigabe fehlen außerdem Lasttests, Installation in Fremdprojekten, Cook und Packaging. Die Konturvorschau deckt Bahnhöfe ab. Native Landscape- und Water-Actors sowie die Verkehrssimulation im Spiel sind noch offen.
