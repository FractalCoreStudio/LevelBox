# Level Box Studio für Unreal 5.9

Version 0.14.0 Preview 2 für Windows · Vorabversion. [Aktueller Funktionsstand, Bedienung und bekannte Grenzen](STUDIO_UPDATE_DE.md).

## Installation und erste Schritte

1. Für einen Test das Archiv in ein separates UE-5.9-Projekt mit leerem Zielpfad entpacken. Die Verzeichnisse Plugins, Content und LevelBox liegen neben der .uproject. Bestehende Dateien vor einem Zusammenführen sichern. Insbesondere eine vorhandene Content/Python/init_unreal.py erhalten. Der darin enthaltene Fallback ist nur für ältere Projekte ohne Plugin relevant.
2. Level Box Studio, Python Editor Script Plugin, Editor Scripting Utilities, PCG und Procedural Mesh Component aktivieren. Für Generator und Studio sind Node.js ab 20 im PATH und das WebBrowserWidget des Unreal-Editors mit WebGL 2 erforderlich. Zur Laufzeit im Spiel sind weder Node noch Python als Generator erforderlich.
3. Im Editor „Werkzeuge → Level Box Studio öffnen“ wählen. Falls der Menüeintrag fehlt, die Freigabe der vertrauenswürdigen Plugin-Startskripte überprüfen. Bei Bedarf das eigene Skript Plugins/LevelBoxStudio/Content/Python/init_unreal.py über „Execute Python Script“ ausführen. Die Projektinhalte behalten ihren Pfad /Game/LevelBox. Das Plugin-Verzeichnis allein reicht für die Installation nicht aus.
4. Zum Einstieg die enthaltene Karte /Game/LevelBox/Maps/L_LB_Harbour oder ein leeres Level verwenden. Mehrere Karten werden über den ausgewählten Karten-Actor oder eines seiner erzeugten Kinder unterschieden.

## Gestaltung und Austausch

Die 2D- und 3D-Werkzeuge laufen direkt im andockbaren Unreal-Studio. Gelände, Wasser, Bebauung, Straßennetze, Simulation und die übrigen Webwerkzeuge sind dort erreichbar. „An Unreal senden“ überträgt das Projekt in die Unreal-Vorschau. Laufende Zeichenwerkzeuge zuvor abschließen. Im Level platzieren, Karte aktualisieren und Neues Level erstellen stehen nach der Übernahme zur Wahl.

- Die Vorschau berechnet sich nach kurzer Eingabepause automatisch. Ein Klick auf das Vorschaubild vergrößert oder verkleinert es. Rechts stehen Anzahl der Routen, Bauten und Bäume.
- Änderungen an den Generatorreglern erzeugen eine neue Variante aus den Parametern. Individuelle Bearbeitungen immer im Studio fortsetzen. Vor dem Schließen den Entwurf an Unreal senden oder das Projekt sichern. „Entwurf wiederherstellen“ öffnet eine neuere lokale Sicherung zur gleichen Quelle.
- „Neues Level“ legt eine eigene beleuchtete Karte ohne das Standard-Landscape an. Bei offenen Änderungen zuerst speichern. Der Wechsel wird bei ungespeicherten Paketen blockiert. Neue Level erhalten einen freien Namen.
- „Im Level“ legt eine zusätzliche Karte neben vorhandenen Level-Box-Karten an. Ein überlappendes Landscape führt zu einem Höhenversatz für die gesamte Insel. Das vorhandene Landscape wird nicht verformt. Für eine eigenständige Landschaft ist „Neues Level“ der passende Modus.
- „Ersetzen“ prüft die Auswahl und fragt vor dem Ersetzen nach. Es ersetzt nur die generierten Kinder der Zielkarte. Eigene Mesh- und Materialregeln bleiben erhalten. Fremde Kinder an generierten Actors vorher abtrennen. Änderungen am bestehenden Level anschließend selbst speichern. Bleiben Flächen nach Strg+Z im Unreal-Viewport unsichtbar, „Geometrie wiederherstellen“ wählen oder die zurückgeholte Quelle erneut importieren. Vor dem Speichern kontrollieren.
- „Werkzeuge“ bietet Zugriff auf die gespeicherten Level, das Originalprojekt und die Geometrieprüfung. Die Schaltfläche „Karte einpassen“ richtet die Editoransicht auf die Karte aus.

## Straßen, Flüsse und Bauplätze

Bei neu erzeugten Karten den gewünschten „LB road“ oder „LB river“ im Outliner und dessen Spline auswählen. Punkte in X/Y verschieben, einfügen oder löschen. Anschließend unter Werkzeuge „Spline-Änderungen übernehmen“ wählen. Alle seit dem letzten Import veränderten Routen dieser Karte werden zusammen neu berechnet. Die Vorschau prüfen und „Ersetzen“ bestätigen. Die Höhen ergeben sich aus dem Gelände und den Streckenprofilen. Für Breite, Brücken, Ufer, manuelle Tangenten und weitere Attribute das Studio verwenden. Der reine Z-Versatz eines Kontrollpunkts wird nicht als Änderung übertragen. Für ältere Karten zuerst „Originalprojekt laden“ und neu platzieren.

Unreal zeigt die dichten Fahrbahn- und Gewässerflächen zusammen mit wenigen separat editierbaren Steuerpunkten. Gelände und Straßen werden bei der Übernahme neu gebaut. Für die Webgeometrie Native Roads ausgeschaltet lassen. Der vereinfachte native Straßenmodus ersetzt auch Kreuzungsdetails und Markierungen der Fahrbahnebene. „Straße projizieren“ ist für eigenständige manuelle Straßen gedacht und trifft die höchste sichtbare Kollision.

Die Platzierung berechnet Bauflächen auf trockenem Gelände, prüft den gedrehten Grundriss und zieht das Fundament unter den tiefsten Messpunkt. Explizite Höhenversätze im Webprojekt und Meshes mit Native Size Slots sind Sonderfälle. Bei starken Gefällen Hauseingänge kontrollieren. Für eigene statische Meshes gilt LB_Base als Fußpunkt. Ohne Socket wird die untere Mitte der Bounding Box verwendet. Slot Meshes, Alternates, Object Overrides, Hidden Slots und Layer Materials erlauben projektspezifische Ersetzungen. Mit Variant Seed lässt sich die zweite Variante wechseln. Zusätzliche Pollerreihen nutzen den PCG-Graphen des Kits.

## Daten und Sicherung

- Die platzierte Karte liegt in Content/LevelBox/Maps. Das jeweilige Originalprojekt, der UE-Export und die Vorschau liegen in LevelBox/Projects unter einer eigenen ID. Beim Kopieren diese Daten mit der Karte zusammen weitergeben. Bei World Partition gehören auch die External-Actor- und External-Object-Pakete zur jeweiligen Karte.
- Die Web-Projektdatei endet auf .levelbox.json. Das Austauschformat für einen direkten Import im Detailfeld Source File endet auf .levelbox.ue.json. Nur ein Originalprojekt ermöglicht die Bearbeitung im Studio. Die direkte Importfunktion rekonstruiert keine fehlenden Webdaten.
- Saved/LevelBox/Preview enthält wechselnde Zwischenergebnisse, Saved/LevelBox/Studio die lokalen Sitzungen. Die Übertragung bindet nur an die lokale Loopback-Adresse. Nach vier Stunden Inaktivität endet die Verbindung. Nach Ablauf das Studio erneut öffnen und die angebotene Entwurfssicherung prüfen.
- Für die Weitergabe eigene Bild- und Texturrechte prüfen. Das interne Archiv enthält keine persönliche Sitzung, Projektkonfiguration oder Wiederherstellungskopie.

## Grenzen dieser Ausgabe

Der Studio-Tab vereint den eingebetteten Editor und native Unreal-Bedienelemente für die Übernahme. Personen, Aufgaben und weitere Webdaten bleiben im Projekt oder im Datenexport. Laufende Verkehrssimulation, Bewohner-KI und Questlogik sind keine implementierten Unreal-Spielsysteme. Eigene Bildmaterialien werden nicht automatisch in UE-Materialien übersetzt. Die Architektur nutzt ein detaillierteres modulares Beispielset. Nicht alle Regionen und Stile besitzen eigene Modelle. Gelände und Wasser sind prozedurale Meshes. Es handelt sich nicht um native Landscape- oder Water-Actors.

Der Austausch unterstützt maximal 32 MB pro Studio-Übertragung. Die UE-Dateiprüfung begrenzt auf 256 MiB, 1 Mio. Dreiecke, 2000 Routen, 200000 Abtastpunkte und 150000 Sockets. Große prozedurale Oberflächen verursachen hohe Speicher- und Ladezeiten. Für die interne 500-m-Karte sind etwa 219 MB auf der Festplatte einzuplanen. Vor der Weitergabe auf anderer Hardware prüfen. Für die Verkaufsfreigabe fehlen insbesondere eine saubere Installation in einem zweiten Projekt, Cook und Paketierung, Tests der Versionskontrolle, Last- und Undo-Tests, Rechteprüfung sowie die Fab-Abnahme.

Quellprojekt [Fractal Core Studio bei GitHub](https://github.com/FractalCoreStudio/LevelBox). Die gebündelten Studio- und Generator-Dateien werden mitgeliefert. Zum Nachbauen den passenden Webquellstand mit den Node-Abhängigkeiten verwenden. Studio-Patch vor dem portablen Webbuild anwenden. Den Wasser- und Gelände-Patch anschließend nur für den separaten UE-Generator anwenden und levelbox-entry.ts mit esbuild für node20 als levelbox-next.cjs bündeln.
