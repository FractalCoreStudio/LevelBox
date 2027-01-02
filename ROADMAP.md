# Roadmap

## Aktueller Fokus

- Level Box im Browser und in Unreal Engine 5.9 für die tägliche Arbeit stabilisieren.
- Import, Materialregeln, große Karten und Beleuchtung in unabhängigen Unreal-Projekten prüfen.
- Installations- und Verpackungstests für die geplante Fab-Ausgabe abschließen.

## Nächste Aufgaben nach dem GitHub-Release von 0.14 Preview 2

1. Eine neu gestaltete Testkarte mit hochwertigen Beispielen für alle verfügbaren Funktionen und kurzen, reproduzierbaren Testrouten bauen.
2. Am Plus von Straßen, Gleisen und weiteren Bézierpfaden ein kompaktes Schnellmenü öffnen. Runde, gruppierte Symbolknöpfe ohne sichtbaren Text in einem Bogen oberhalb des Punkts anordnen, bei Platzmangel stapeln. Punkt und Kurvengriffe bleiben bedienbar.
3. Ungewollte Stillstände selbst gesteuerter Fahrzeuge reproduzieren und beseitigen. Anfahren, Richtungswechsel, Übergänge und längere Fahrten testen.
4. Englische Oberfläche und dauerhaft gespeicherte Sprachwahl ergänzen.
5. In der Egoansicht Hände und Körper darstellen, mit passenden Haltungen für Fahrrad und Auto.
6. Sprinten und Springen mit Animationen und sauberen Übergängen einbauen.
7. Händler mit Kauf über die Oberfläche sowie greifbaren 3D-Artikeln und einem einfachen Testinventar umsetzen. In Unreal das Inventar über Blueprints bereitstellen.
8. Mit mehreren spezialisierten Agenten die Verkehrssysteme von Cities: Skylines untersuchen. Bedienabläufe, Oberfläche und Funktionsumfang getrennt vergleichen und daraus eigene Verbesserungen für Level Box mit messbaren Qualitätszielen ableiten.

## 0.14 Preview 2

- Region und Stadt lassen sich separat planen, in der Vorschau kombinieren und als bearbeitbare Karte übernehmen. Nächste Schritte sind die Verknüpfung mit vorhandenen Straßen und native PCG-Graphen.
- Landschaftsformen sind in Auswahl- und Geländemodus anklickbar. Die Seekontur ergänzt den Seepinsel.
- Bahnsteigenden im Editor ziehen, Radwege im Gelände führen, Zufahrten prüfen und Brücken mit Trägern, Widerlagern und Geländern ausgeben. Die [Testmatrix](Unreal/UE59/LevelBox/PARITAET_DE.md) dokumentiert ausstehende Prüfungen.

## 0.14 Preview 1

- Straßen und Wege zeigen passende und blockierte Anschlüsse in der Karte. Tab wechselt das Ziel. Als Nächstes Fangwahl und Sichtbarkeit bei engen Kurven und gestapelten Verkehrsebenen in beiden Ansichten prüfen.
- Strandprofile und Pinsel zeigen ihren Verlauf. Schmale Küstenabschnitte erhalten lokal ein feineres Raster. Die [Testmatrix](Unreal/UE59/LevelBox/PARITAET_DE.md) trennt Modell- und Editorprüfungen.
- Erste bidirektionale Bearbeitung für Bahnhöfe mit einem temporären Griff. Gleichbleibende Flächen werden bei Aktualisierungen wiederverwendet.

## Weitere Arbeit

- Küsten bei sehr großen Wasserflächen und knappen Dreiecksbudgets prüfen. Vorschau für die tatsächliche Böschung inklusive benachbarter Bauwerke ergänzen.
- Bei dichtem Verkehr Abstände, Vorfahrt, Busbegegnungen und barrierefreie Wege unter Last prüfen. Schiffen Ausweichmanöver, Durchfahrtshöhen und Hafenmanöver geben.
- Den Detailmodus um verzweigte Questbedingungen, Auslöser und einen Testlauf am Ort erweitern. Maßstab und Zugänge auch bei generierten Gebäuden und Ersatzmodellen prüfen.

## Als Nächstes in Unreal

- Bahnhofswerkzeug im angedockten Studio mit aktivem Rendering abnehmen. Vorschau und Auswahl auf weitere Objekttypen erweitern. Änderungen pro Kachel aktualisieren.
- Orthografische Kartenbilder aus einem frei wählbaren Weltbereich inklusive eigener Actors erzeugen. Kartenmaßstab und Ursprung für eine UMG-Minimap exportieren.
- Undo bei wechselnder Flächenanzahl und Migration alter Platzierungen prüfen. Installation in Fremdprojekten, Cook und Packaging separat abnehmen.

## Langfristig

- **Native Godot-Integration.** Importer für aktuelle Godot-Versionen pflegen und mit realen Projekten testen. Tile-Geometrie, Straßenlichter und das Szenendatenmodell abdecken. Der experimentelle Quellstand bleibt als Referenz im Ordner Godot.
