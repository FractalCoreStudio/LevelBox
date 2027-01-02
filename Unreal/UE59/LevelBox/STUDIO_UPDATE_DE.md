# Level Box Studio · 0.14.0 Preview 2

## Neu in Preview 2

**Region oder Stadt planen**

1. Im Generator **Neue Region planen** öffnen. Landschaft, Relief, Bewaldung und je nach Landschaft Küste oder Fluss abstimmen. Bei einer Flussbreite von null entfällt der Fluss. Die Übernahme ersetzt die offene Karte. Zum Ergänzen eines bestehenden Entwurfs stattdessen **Stadt auf dieser Karte** wählen.
2. Für einen kombinierten Entwurf **Stadt hinzufügen** aktivieren. Raster, Straßendorf oder gewachsenen Grundriss auswählen. Stadt und Gelände haben eigene Seeds. Mit einem Klick auf die Vorschau die Stadtmitte festlegen oder **Geeigneten Standort suchen** wählen.
3. Die Vorschau zählt Straßen, geplante Bauplätze und betroffene Bäume. Zu steile oder blockierte Abschnitte entfallen. Beim Ergänzen bleiben bestehende Straßen und Gebäude stehen. Neue Verbindungen zum Bestandsnetz von Hand einrasten lassen.
4. Übernehmen und die erzeugten Objekte einzeln bearbeiten. **Strg + Z** nimmt die Übernahme zurück. Der Planer läuft im Webeditor und in der Studio-Oberfläche. Er liefert die Karte für den Unreal-Import. Ein eigener nativer PCG-Graph für die beiden Planer steht noch aus.

**Landschaft bearbeiten**

Eine Geländeform mit der Maus oder bei aktivem Geländewerkzeug anklicken. Bei überlappenden Formen hilft die Liste im Werkzeug. Für Gebirge lassen sich einzelne Gipfel auswählen und ihre Höhe, Breite und Flanken verändern. Zum Überzeichnen **Strg** halten oder **Nur zeichnen** einschalten. **Gewässer → Seekontur** legt mit mindestens drei Punkten einen bearbeitbaren See an. Die Höhe aus früheren Seepinselstrichen bleibt Bestandteil des Bodens.

**Kacheln erweitern**

Im Generator mit dem Plus eine neue Variante erzeugen oder über den Reglerknopf Landschaft, Biom und Seed anpassen. Die Vorschau bezieht die vorhandenen Nachbarn ein. Am gemeinsamen Rand übernimmt die neue Kachel die angrenzenden Höhen und passt den Übergang an die Steigung an. Flussverläufe und Straßensplines über die Kachelgrenze bei Bedarf von Hand fortführen.

**Bahnhof und Verkehrswege**

Im Studio oder Webeditor einen Bahnhof auswählen und einen der beiden Endgriffe ziehen. Die Vorschau meldet die resultierende Länge und Hindernisse. Loslassen übernimmt die Länge, **Esc** verwirft den Schritt. Der separate Griff im Unreal-Viewport bewegt den Bahnhof als Ganzes.

Freie Radwege glätten kurze Steigungsspitzen. Auf langen Steilhängen kann die angezeigte Steigung hoch bleiben. Geschützte Flächen haben beim Geländeschnitt Vorrang. Bei fehlender Parkplatzzufahrt die Fläche weiter von der Kreuzung oder von Hindernissen weg verschieben. Alte Parkplätze bleiben an ihrer Position. Straßen- und Bahnbrücken haben seitliche Träger, Widerlager, Stützen und offene Geländer. Durchfahrten im Zielprojekt prüfen.

Der [Verkehrstest in Lindenhafen](VERKEHRSTEST_DE.md) zeigt Zugfahrten mit Sitzplätzen, Bahnübergänge und Einparkvorgänge mit Einkauf am Konbini. Diese Simulation läuft im Studio und im Browser. Der Unreal-Import übernimmt die erzeugte Geometrie und Anschlüsse. Verkehr im verpackten Spiel benötigt eine eigene Laufzeitintegration.

## Aus Preview 1

**Straßen und Wege.** Mit aktivem Fang zeigt ein Kreis ein Ende oder Portal, eine Raute einen Verlauf, Rand oder Knoten und ein Quadrat das Raster. Ein oranges Kreuz erklärt einen abgelehnten Anschluss. Bei mehreren passenden Zielen mit **Tab** wechseln. **Strg + Klick** beginnt eine neue Linie auf einem bestehenden Griff. **Nur zeichnen** schaltet die Auswahl beim Zeichnen aus. **Umschalt** priorisiert die Winkelhilfe. Höhenunterschied und Steigung sind Näherungen vor dem endgültigen Profilbau. Der Rasterfang lässt sich unten unabhängig umschalten.

**Gelände.** Unter **Gewässer → Strand** ein Startprofil wählen und Breite, Flachwasser und Tiefe einstellen. Die Kurve zeigt beim Zeichnen ein Schema. Beim Bearbeiten eines Ankers vergleicht sie Zielprofil und ursprünglichen Boden. Die vertikale Achse ist überhöht. Änderungen gelten am aktiven Anker, bis **Profil auf alle Punkte anwenden** gewählt wird. Straßen, Gebäude, überlagerte Formen und das Dreiecksbudget können die sichtbare Böschung verändern. Der Pinsel zeigt Durchmesser und Wirkungsverlauf.

**Bahnhof im Level.** Das Studio mit der gewünschten Karte öffnen. Bei neu importierten Standard-Bahnhofsflächen wählt ein Klick auf die Fläche den zugehörigen Bahnhof im Studio. Eigene Meshes, ältere zusammengefasste Flächen und die isolierte Testfahrt haben diese Zuordnung nicht. Zum Ausprobieren die Lindenhafen-Projektdatei als regulären Entwurf öffnen.

1. Angebundenen Bahnhof auswählen und **Im UE-Viewport verschieben** einschalten. Das Studio erzeugt einen temporären Griff. Grün zeigt Bahnsteige, Orange die Gleisverläufe, Blau die Zugänge und Hellgrün Geländequerschnitte.
2. Den Griff am Stammgleis verschieben und kurz ruhen lassen. Passt der Bahnhof dort nicht, springt der Griff zurück. **Entwurf zurück** und **Wiederholen** verwenden dieselbe Historie wie der Webeditor.
3. **Viewport-Griff ausblenden** beendet die Griffbearbeitung. Für die endgültige Platzierung **An Unreal senden** und das Ziel prüfen. Eine neuere abweichende Entwurfssicherung sperrt die alte Vorschau.

Die lokale Vorschau besteht aus Hilfslinien. Die platzierte Geometrie bleibt bis zur Übernahme bestehen. Bei neuen Platzierungen ohne gebundenen Karten-Actor kann sich der freie Ursprung ändern, wenn weitere Karten im Level hinzukommen. [Prüfstand und Grenzen](PARITAET_DE.md)

Im Kartenmenü **Lindenhafen testen** öffnet die [Testkarte mit Steuerung und Grenzen](VERKEHRSTEST_DE.md). **Zurück zum Projekt** stellt den vorherigen Entwurf wieder her.

Diese Vorabversion ist für UE 5.9 unter Windows und den Offline-Editor gebaut. Für die Abnahme zuerst eine neue Karte oder eine Kopie verwenden. Eigene Entwürfe vor dem Update über **Projekt speichern** sichern.

## Neu in 0.13

- **Gewässer → Strand** erzeugt eine editierbare Küstenkurve. Pro Anker lassen sich die Breite an Land, die Flachwasserzone und die Wassertiefe verändern. Palmen können entlang der Kurve oder einzeln gesetzt werden.
- **Tunnel → Bézier** verbindet passende Straßen- und Gleisenden über frei formbare Zwischenanker.
- **Personenmenü → Buslinien** ordnet die Halte für Hin- und Rückfahrt. **F** wechselt zwischen Sitzen und Stehen, **H** meldet den Haltewunsch, **E** steigt bei geöffneten Türen ein und aus.
- **Detailmodus** neben dem Kartennamen bietet einen ersten lokalen Arbeitsbereich für Gebäude, Händler, Ausstattung und Queststationen.
- Der Editor bündelt Autos beim Zeichnen und verwendet einen räumlichen Index für Bodenabfragen. Neue Einzelobjekte haben größenunabhängige Ausgangsmaße. Bestehende Entwürfe behalten ihre Maße.

## In Unreal loslegen

1. Im aktualisierten Projekt den Unreal-Editor einmal neu starten. Optional einen vorhandenen Level-Box-Karten-Actor auswählen.
2. **Werkzeuge → Level Box Studio öffnen**. Das andockbare Studio enthält die 2D- und 3D-Werkzeuge. Die Oberfläche läuft im eingebetteten WebBrowserWidget. Der lokale Generator benötigt Node.js ab 20 im PATH.
3. Die Bearbeitung abschließen und **An Unreal senden** drücken. Die Sicherung eines Entwurfs allein verändert das Level nicht. Nach erfolgreicher Berechnung zeigt **Vorschau im Level** die Umrisse und Routen für zwölf Sekunden im Viewport.
4. **Im Level platzieren** legt eine zusätzliche Karte an. **Karte aktualisieren** bearbeitet nach Bestätigung das gebundene Ziel. **Neues Level erstellen** legt eine eigene Leveldatei an. Einen neuen Levelwechsel erst nach dem Sichern der bisherigen Arbeit starten.
5. Die Datei *.levelbox.json* behält die bearbeitbaren Objekte und Kurven. *.levelbox.ue.json* ist das Baupaket für den Import. Im Tab landen Dateien unter **Exportordner**. **Entwurf wiederherstellen** erscheint, wenn für dieselbe Quelle und gegebenenfalls denselben Actor eine neuere lokale Entwurfssicherung verfügbar ist. Die Sitzungen liegen unter Saved/LevelBox/Studio.

### Wichtig beim Rückgängigmachen in UE 5.9

Beim Ersetzen einer vorhandenen Karte konnte Strg+Z im Unreal-Viewport die Quelle und die Actors wiederherstellen, während die prozeduralen Flächen unsichtbar blieben. In diesem Fall **Geometrie wiederherstellen** im Studio wählen. Bei geschlossenem Studio die zurückgeholte Karte auswählen und **Werkzeuge → Level Box | Import / Reimport** aufrufen. Vor dem Speichern die sichtbare Geometrie prüfen. Die ursprüngliche gespeicherte Quelle dafür behalten. Rückgängig im Studio betrifft den Kartenentwurf.

## Änderungen und Prüfpunkte

| Arbeitsbereich | Bedienung und erwartetes Ergebnis |
| --- | --- |
| Straßen | Unter Straßen die türkise Raute ziehen. Die verbundenen Zufahrten folgen zusammen. Nach Auswahl und Heranzoomen formen die kleinen Quadrate jeden Arm separat. Die zusätzlichen Anker entstehen erst beim Ziehen. Brücken über einer Strecke bleiben getrennt. |
| Profile | Fahrbahn und Bordstein nutzen gemeinsame Anschlusskanten, Sackgassen runde Enden. Niedrige Unterbauten und angepasste Bauflächen reduzieren Stufen am Hang. Parkflächen zeigen Asphalt und Markierungen. Topografie behält Straßenmarkierungen. |
| Ausstattung | Unter Laternen und Ampeln die Grenzen eines Abschnitts in Prozent setzen. Signale an Kreuzungen sind Ausstattung. Die Ampeln steuern den Verkehr nicht. Nachts erscheinen Lampen mit Leuchteffekt. Lichtquellen gehen in den GLB- und UE-Export ein. |
| Schiene | Am grünen Plus Haltepunkt, Bahnhof oder Mehrgleisig auswählen. Bei geeigneter Bestandsstation erscheint Bahnhof anbinden. Deaktivierte Optionen erklären die fehlenden Voraussetzungen beim Überfahren. Die Station bietet Zusatzgleise, weitere Linien, Zugänge, Stellplätze und Haltestellen. |
| Gewässer und Inseln | Die Flussvorschau markiert Quelle, Reihenfolge und Ufer. Gegenüberliegende Tangenten drehen gemeinsam. Alt löst die Kopplung. Türkise Rauten ändern die Breite. Mit Strand die Küste bearbeiten. Inselentwürfe zeigen eine Vorschau und einen Haken zum Bestätigen. Der Hafen umfasst Stege und Wellenbrecher. |
| Berge und Vegetation | Grundhöhe, Küstenbreite und Klippen im Generator wählen. Gebirge zeichnen, am Anker die Gipfelhöhe bearbeiten oder mit Shift den Verlauf verschieben. Wald und Wiesen besitzen geschlossene Kurven, Lichtungen sparen Teilflächen aus. Auch die Schließkante besitzt einen Einfügepunkt. |
| Naturwege | Wegnetz verwendet Start, Zwischenziele und Ziel. Wald oder Gebäude können als Ziel dienen. Seed, Nebenwege und Bänke vor der Berechnung anpassen. Bézier erlaubt direktes Formen durch Ziehen. Nach dem Anlegen lassen sich Belag, Breite, Bänke und Kontrollpunkte separat ändern. Neu berechnen ersetzt die Gruppe einschließlich manueller Änderungen. |
| Bauflächen | Unter Straßen einen eingeschlossenen Baublock anklicken und Park, Platz, Viertel oder See erzeugen. Unter Gebäude mit Bebauung freie Plätze an Straßen füllen oder eine neue Straße mit Gebäuden zeichnen. |
| Tunnel | Straßen- oder Gleisprofil wählen, Geh- und Radwege zuschalten. Die Mindestbreite folgt dem Profil und der Zahl der Gleise. Ein bis vier Tunnelgleise sind mit der Zugsimulation verbunden. Die Anschlussgleise müssen am Portal auf gleicher Höhe und in passender Richtung enden. Offene Abschnitte schaffen Tageslicht. Ein Portal kann an eine nahe passende Trasse anschließen oder eine neue Kurve starten. |
| Kacheln | Auf ein freies Plus klicken, bestehende Kachel zum Neuwürfeln überfahren oder per Rechtsklick Biom, Seed und Bebauung einstellen. Das Innere der gewählten Kachel wird neu erzeugt. Vor großen Änderungen eine Projektkopie speichern. |
| Bedienung | Die Achsen des Gizmos skalieren getrennt, der Mittelpunkt proportional, der Ring dreht. Shift mit Mausrad dreht, Strg mit Mausrad skaliert. WASD bewegt horizontal, Q und E ändern im Freiflug die Höhe. Die Schnellleiste über der Ansicht enthält die Kurvenaktionen. |
| Darstellung | Beide Whitebox-Ansichten verwenden dunklere Straßen und hellere Gehwege. Die fünf Ansichtsoptionen sind gleich groß. Die Farblegende über der Karte entfällt. |
| Testfahrten | Im Personenmenü selbst steuern oder in Bus und Taxi mitfahren. Auto und Fahrrad haben eine eigene Lenkung. Schiffe planen um Ufer, Inseln und Stege herum. Die Simulation behandelt Brücken vorsichtshalber als gesperrt. Gegenseitiges Ausweichen auf dem Wasser und Hafenmanöver bleiben offen. |
| Export | Gesamtkarte schreibt eine nordorientierte PNG über alle Kacheln mit 2048 Pixeln an der langen Seite. Für neue UE-Karten stehen detaillierte Gebäudeflächen zur Verfügung. Eigene Mesh-Zuordnungen und vorhandene Slots haben Vorrang. Bei sehr vielen Dreiecken fällt der Export für weitere Häuser auf Meshes zurück. |

## Prüfumfang für 0.13

Geprüft wurden der Editor im Testfenster, der lokale Studio-Datenaustausch, der Generator und die exportierten Daten. Die Interaktionen umfassten auch das Bearbeiten und erneute Laden einer Linie, die Sitzposition im Bus, Bootssteuerung, Strand, Tunnel und Detailmodus. Die Testfahrt läuft im Editor. Ein eigenständiges Verkehrssystem im verpackten Unreal-Spiel ist noch offen.

## Frühere Prüfungen im Projekt

- Der TypeScript-Check und fokussierte Modelltests decken Kreuzungen, Haltepunkte, Bahnhöfe, Weichen, Höhenverläufe, Kacheln, Landschaft, Wanderwege, Hafen, Beleuchtung und den Unreal-Datenaustausch ab.
- Die UI-Tests mit isolierten Karten decken unter anderem die sechs letzten Rückmeldungen, das Ziehen einer gemeinsamen Kreuzung, Rückgängig, das Setzen eines mehrgleisigen Bahnhofs, manuelle Béziergriffe, Wald mit Lichtung und das automatische Wegenetz ab.
- Eine bebaute Testkarte wurde über die lokale Studio-Verbindung gesichert, übertragen und als Projektdatei verglichen. Das ist eine eigene Prüfung neben dem Import kleinerer Karten in UE.
- Der frühere Test in UE 5.9 umfasste eingebettetes WebGL 2, Übernahme, Umrissvorschau, Platzierung, Abbruch, Aktualisierung, fremde Actors, eigene Meshes und die Wiederherstellung der Flächen nach Strg+Z. Kein Nutzerlevel wurde gespeichert.

## Noch offen vor einer Freigabe

- Das Speichern und erneute Öffnen wurde in UE 5.9 mit Lindenhafen geprüft. Den gesamten Ablauf über die sichtbare Oberfläche in einem weiteren Projekt prüfen. Installation, Cook, Packaging, längere Sitzungen und große Karten messen.
- Die Platzierung erzeugt prozedurale Flächen, Instanzen und editierbare Routen. Der native Viewport zeigt keine kontinuierliche bidirektionale Mesh-Vorschau. Native Landscape- und Water-Actors, vollständige PCG-Regeln, frei austauschbare Fassadenmodule sowie die Trennung von Runtime und Editor bleiben Entwicklungsschritte.
- Die Spielsimulation des Editors wird nicht automatisch zur Unreal-Laufzeitlogik. Importierte Bilder brauchen eigene Unreal-Materialzuordnungen.
- Für die geplante Unreal-Minimap sollen eine frei wählbare Weltbegrenzung und ein orthografischer Capture auch vorhandene Fremdgeometrie erfassen. Kachelbilder, Ursprung, Nordrichtung und Maßstab werden gemeinsam gespeichert. Ein UMG-Widget kann daraus Spielerposition und Marker berechnen. Abnahme mit einer fremden Map, gedrehten Actors, World Partition und einem Hin- und Rücktest von Kartenpixeln zu Weltkoordinaten.
