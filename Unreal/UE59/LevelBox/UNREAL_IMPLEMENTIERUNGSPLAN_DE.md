# Level Box Studio in Unreal Engine 5.9

**Entscheidungsvorlage und Umsetzungsplan** · Zielplattform für die erste interne Abnahme ist der Windows-Editor des Projekts Test1.

**Stand 0.12 Preview** · Der integrierte Studio-Tab, das Senden, die Vorschau, die Platzierung und der Austausch eigener Meshes sind umgesetzt. Die native Live-Synchronisation und die Runtime-Architektur bleiben Ziele. Der [Abgleich mit dem Build](STUDIO_UPDATE_DE.md) beschreibt die Prüfungen und offenen Punkte.

## 1 · Produktentscheidung

Der Einstieg in Unreal sollte **„Level Box öffnen“** heißen. Ein Klick öffnet den Entwurf der ausgewählten Karte mit allen Werkzeugen. Ohne Auswahl erscheinen zuletzt geöffnete Projekte, „Leere Karte“, „Beispiel Nordhafen“ und „Generieren“. Der Generator ist ein Werkzeug im Studio. Ein Anwender muss für einen neuen Bahnsteig weder das Level wechseln noch eine Datei von Hand exportieren.

Ich empfehle **eine gemeinsame Autorenoberfläche mit einem nativen Unreal-Viewport und einer bidirektionalen Verbindung**. Der Webeditor bleibt offline nutzbar. Er liefert zuerst die vollständigen Werkzeuge im Editor. Unreal übernimmt Vorschau, Auswahl, Rückgängig, Asset-Zuordnung und den endgültigen Bau. Native Manipulatoren kommen schrittweise für häufige Handgriffe hinzu. Eine zweite, separat gepflegte Oberfläche für jede Webfunktion würde Feature-Parität auf Dauer teuer machen.

Für die erste technische Probe würde ich die bereits vorhandene Karte Nordhafen öffnen, einen Bahnhof verschieben und die Änderung mit Strg+Z zurücknehmen. An diesem Fall zeigt sich, ob Auswahl, Gleisbindung, Treppen, Nebengebäude, Änderungen über Kachelgrenzen und Erhalt eigener Assets gemeinsam funktionieren.

## 2 · Was im Projekt vorhanden ist

| Fundstelle | Heute verwendbar | Entscheidung |
|---|---|---|
| LevelBox/Web/src | Kartenmodell, Bézier-Werkzeuge, Topografie, Verkehr, Gebäude, Inseln, Editor | Als vollständige Referenz und eigenständiges Produkt behalten. Werkzeuge von DOM-Ereignissen trennen. |
| Plugins/LevelBoxStudio/LevelBoxStudio.uplugin | Content-Plugin mit Abhängigkeiten auf Python, Editor Scripting, PCG und Procedural Mesh | Die Installation umfasst aktuell weitere Projektordner. In ein eigenständig installierbares Plugin überführen. |
| Content/Python/levelbox_panel.py und levelbox_workflow.py | Vorschau, Levelwahl, Platzierung, externe Studio-Sitzung, Übertragung und Spline-Rückweg | Als funktionierende Migration und Vergleichsweg behalten. Das heutige „Studio öffnen“ startet den Browser. |
| Content/Python/levelbox_editor.py | Paketprüfung, geschützte Fremdobjekte, Transaktionen, Instanzgruppen, Material- und Mesh-Overrides | Diese Schutzmechanismen als automatisierte Abnahmetests übernehmen. |
| Content/LevelBox | BP_LB_Map, BP_LB_Route, BP_LB_Surface, BP_LB_Cluster, EUW_LevelBox und PCG_LB_Bollards | Vorhandene Assets über Adapter und Weiterleitungen übernehmen. PCG-Bollards als erste austauschbare Regel verwenden. |
| Unreal/LevelBox/Source im Veröffentlichungsprojekt | Separater C++-Importpfad mit ALevelBoxWorld, Splines, Sockets, PCG und Blueprint-Ereignissen | Für UE 5.9 separat kompilieren und prüfen. Nur die bewährten Teile in das neue Plugin ziehen. |
| LevelBox/Generator | Node-Generator, Studio-HTML, lokale Bridge, Vorschau und UE-Paket | Als Übergang und Referenz für identische Ergebnisse nutzen. Node, Python und Browser aus dem ausgelieferten Spiel heraushalten. |

Der [Produktentwurf in Notion](https://app.notion.com/p/4436537f4d0f81758e9bfdf31650702f) priorisiert Offline-Betrieb, eigene Assets und anpassbare Blueprints und PCG. Seine alte Versionsangabe bildet den hiesigen UE-5.9-Stand nur teilweise ab. Für die technische Planung sind die Projektdateien maßgeblich.

## 3 · Der tägliche Ablauf

1. **Öffnen.** Level Box als andockbarer Tab mit derselben Werkzeugleiste, Schnellwerkzeugen, Eigenschaften, Tastaturkürzeln und deutschen Begriffen wie im Browser. Die Kopfzeile zeigt Projektname, Ziellevel, Entwurfsstand und letzte erfolgreiche Vorschau.
2. **Zeichnen.** Der Nutzer zeichnet in der 2D-Karte oder direkt im Unreal-Viewport. Beide Ansichten wählen dieselbe Objekt-ID. Ein Doppelklick im Outliner fokussiert das Objekt im Plan. Bei Fokus im Texteingabefeld bleiben Tastatureingaben dort.
3. **Prüfen.** Die Vorschau erscheint beim Bearbeiten. Während des Ziehens sind nur Hilfslinien und vereinfachte Geometrie aktiv. Beim Loslassen entstehen zuerst die betroffenen Flächen, danach Instanzen, Kollision und Navigation. Ein Status zeigt betroffene Kacheln und fehlende Assets. Die alte Vorschau bleibt bis zum erfolgreichen Ersatz sichtbar.
4. **Gestalten.** Ein Preset ordnet Materialien, Gebäude, Vegetation und Straßenmöbel zu. Ein einzelnes Objekt kann ein anderes Asset erhalten oder in einen frei editierbaren Actor umgewandelt werden.
5. **Übernehmen.** Vor der Bestätigung sind drei Ziele sichtbar. „Neues Level“ verlangt einen freien Paketnamen und beachtet ungespeicherte Leveländerungen. „Hier platzieren“ zeigt einen verschiebbaren Ursprung mit Drehung. „Ausgewählte Level-Box-Karte aktualisieren“ ist nur mit eindeutiger Map-ID aktiv. Die Vorschau listet neue, geänderte und entfallende Objekte.
6. **Weiterarbeiten.** Das Schließen des Tabs zerstört keine platzierten Ergebnisse. Nach einem Neustart öffnet der Karten-Actor sein Projekt, inklusive Kamera, Zoom und letzter Auswahl. „Vorschau verwerfen“ und „Platzierung entfernen“ sind getrennte Aktionen.

### Vorschlag für die Oberfläche

```text
Projekt   Nordhafen · Entwurf 32     2D | Unreal | Teilen     Vorschau ✓   Übernehmen
────────────────────────────────────────────────────────────────────────────────────
Werkzeuge     Schnellwahl       2D-Plan oder Unreal-Viewport       Auswahl · Bahnhof
Auswahl       Anker             gemeinsamer Fokus                 Nordhafen Hbf
Gelände       Glätten           Achsen und Höhen                  1 Stammgleis
Wasser        Fortsetzen        Konflikte direkt am Objekt        2 Zusatzgleise
Straßen                                                           1 weitere Strecke
Bahn                                                              Zuweg  Parken  Bus
Gebäude                                                           Asset ersetzen
Vegetation                                                        Änderungen schützen
────────────────────────────────────────────────────────────────────────────────────
Kacheln   Ebenen   Warnungen   Leistung      Ziel · L_Nordhafen      Revision 32
```

Der Tab merkt sich Breiten und geteilte Ansicht pro Benutzer. Beim Bearbeiten einer Strecke erscheinen nur ihre Anker. Kontextmenüs am Endpunkt bieten zulässige Folgeabschnitte. Bei mehreren nahen Strecken hebt das Überfahren eines Listeneintrags genau deren Verlauf hervor. Abgeleitete Zusatzgleise zeigen den Besitzer und führen zum Bahnhof.

## 4 · Technische Architektur

Die folgenden Modul- und Klassennamen sind Vorschläge. Der erste Schritt ist ein kleiner Durchstich mit beiden Editoren.

| Modul | Aufgabe | Abhängigkeiten und Lebensdauer |
|---|---|---|
| LevelBoxCore | Projektversion, stabile IDs, Koordinaten, Validierung, Änderungslisten und räumlicher Index | Daten und deterministische Funktionen ohne Editor-UI |
| LevelBoxEditor | Studio-Tab, Auswahl, Transaktionen, Asset-Wähler, Vorschau, Import und Übernehmen | Nur im Editor, Bindung an das aktive Level und seine World |
| LevelBoxRuntime | Karten-Actor, optionale Spline- und Netzdaten, Gameplay-Ereignisse, Zugriff auf Halte und Ziele | Nur für Projekte, die Laufzeitfunktionen brauchen |
| LevelBoxPCG | Punktdaten, Ausschlussflächen und Beispielgraphen | Eigener Adapter. Basiskarte funktioniert mit direkter Instanzierung. |
| LevelBoxExamples | Nordhafen, Lindenthal, Materialprofile, Beispielregeln und kleine Testmaps | Separat installierbar, keine harte Laufzeitreferenz vom Kern |

### Gemeinsame Oberfläche zuerst

- Aus main.ts vier Grenzen herauslösen. Der Befehlsdienst verarbeitet beispielsweise SetKnot, AddTile, SetStationTracks und AssignAsset. Das Projektmodell liefert die neue Revision. Der Szenenbauer erzeugt Geometrie und Platzierungspunkte. Die Anzeige zeichnet den aktuellen Stand. Browser und Unreal verwenden dieselbe Befehlssemantik.
- Der erste UE-Tab lädt das mitgelieferte Studio lokal. Eine kleine Bridge übergibt ausschließlich freigegebene Befehle und Objektdaten. Unreal unterstützt eine asynchrone Bindung zwischen JavaScript und einem UObject. Die Bindung wird nur für die lokale Studio-Seite geöffnet und beim Schließen entfernt. [Epic · SWebBrowser::BindUObject](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/WebBrowser/SWebBrowser/BindUObject?lang=en-US)
- Vorab auf der Zielhardware WebGL 2, Eingabefokus, DPI, Dateiauswahl, Drag-and-drop, Tastatur und GPU-Verbrauch testen. Bei unzuverlässigem eingebettetem WebGL wird die Oberfläche mit einem reinen 2D-Canvas für den Plan geladen. Der Unreal-Viewport übernimmt die 3D-Ansicht. Der externe Offline-Editor bleibt während der Migration verfügbar.
- Einbettung allein reicht nicht. Zuerst müssen Auswahl, Änderung und Rückgängig zwischen Tab und Unreal korrekt zurücklaufen. Für die native Bearbeitung von Splines, Flussbreiten und Transformationsgriffen das [Interactive Tools Framework](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/InteractiveToolsFramework/UInteractiveTool) im Editor einsetzen.
- Die Bridge darf weder beliebige Dateien auslesen noch Konsolenbefehle weiterreichen. Externe Navigation sperren. Dateiauswahl, Speichern und Asset-Laden laufen über schmale Unreal-Funktionen. Große Mesh-Pakete außerhalb des UI-Nachrichtenkanals übertragen.

### Eine verbindliche Projektquelle

Ein ULevelBoxProject-Asset speichert die editierbaren Entwurfsdaten, Quellversion und Bauprofile. Die importierte .levelbox.json bleibt austauschbar. Das heutige .levelbox.ue.json ist ein abgeleitetes Baupaket. Aus Dreiecken oder dicht abgetasteten Splines lässt sich der ursprüngliche Entwurf mit Tangenten, Regeln und Inselrezepten nicht zuverlässig rekonstruieren.

- Stabile IDs für Projekt, Instanz im Level, Objekt, Strecke, Anker und erzeugte Teile. Zwei Platzierungen derselben Vorlage erhalten unterschiedliche Instanz-IDs. Keine dauerhafte Zuordnung über Array-Indizes oder Anzeigenamen.
- Koordinaten einmalig an der Grenze transformieren. Im aktuellen Modell entsprechen 1.000 Karteneinheiten der eingestellten Kantenlänge in Metern. X und Z werden zu UE-X und UE-Y, die Höhe zu UE-Z. Einheitenfaktor in Zentimetern ist Kantenlänge geteilt durch zehn. Tests mit verschobenem und gedrehtem Karten-Actor sowie negativer Kachelkoordinate.
- Ein Befehl enthält Projekt-ID, erwartete Revision, Befehls-ID, betroffene IDs und Parameter. Unreal bestätigt die neue Revision oder meldet den Konflikt. Veraltete Vorschauen werden verworfen. Ein Ziehvorgang bildet genau eine Undo-Transaktion. Ein Versionskonflikt bietet „Neu laden“ und „Entwurf als Kopie sichern“.
- Nur das Autorenmodell und explizite Overrides sind dauerhaft. Meshes, Nav-Daten und Instanzlisten sind wiederherstellbare Ergebnisse. Ein Abbruch lässt die letzte gültige Revision unangetastet.
- Pro Kachel getrennte Höhenblöcke und Quellen für große Karten. Gemeinsame Randdaten haben einen eindeutigen Eigentümer. Ein Randpinsel markiert beide Nachbarn. Leere Flächen in L-förmigen Karten erzeugen keine Landschaft, Navigation oder Kollision. R16 benötigt eine rechteckige Ausdehnung und eine zusätzliche Belegungsmaske oder einzelne Dateien pro aktiver Kachel.

## 5 · Was C++, Blueprints und PCG jeweils übernehmen

**C++** übernimmt die Datenverträge, den räumlichen Index, Stapelverarbeitung, Spline-Sampling und die sichere Aktualisierung des Levels. Nur reine Datenberechnungen auf Arbeits-Threads ausführen. Actor- und Komponentenänderungen in kleinen Paketen auf dem Game Thread durchführen.

**Blueprints** bilden den Erweiterungspunkt für Anwender. Ein Asset-Profil wählt etwa BP_LB_Station, BP_LB_Port oder eine eigene Gebäudeklasse. Die Vorschläge für Blueprint-Ereignisse sind GetFootprint, GetSockets, ApplyLayout, OnGenerated und OnDetached. Die Eingaben sind beschriftete Strukturen mit Einheiten, Achsen und Beispielen. Ein Kunde kann so sein eigenes Bahnhofsgebäude einhängen, ohne die Gleisberechnung anzufassen.

**PCG** erhält die bereits entschiedenen Positionen und Sperrflächen. Ein Graph darf aus mehreren zulässigen Baumarten wählen, darf aber keinen Schienenabstand verändern oder einen Fluss überbauen. Stabile Seeds aus Projekt, Kachel, Regel und Objekt halten unberührte Bereiche konstant. Dichte Vegetation kann feiner partitioniert werden als Gebäude. Epic beschreibt die Aufteilung nach Rastergrößen für lokale Aktualisierungen in [Hierarchical Generation](https://dev.epicgames.com/documentation/unreal-engine/hierarchical-generation?lang=en-US).

### Reihenfolge und Abhängigkeiten

| Auslöser | Neu berechnen | Bewahren |
|---|---|---|
| Flussanker oder Breite | Betroffene Höhenzellen, Ufer, Wasser, Brückenauflager, Sperrflächen und lokale Wege | Unverändertes Grundgelände und entfernte Inseln |
| Straße verschoben | Profil, betroffene Knoten, Gehwege, Zufahrten, Häuserfronten, Lampen und Zugangsdaten | Manuell gelöste Actors und andere Straßenzüge |
| Bahnhof erweitert | Gleisfächer, Belegungsprüfung, Bahnsteige, Halle, Treppen, Umstiege und Halte | Freie Strecke außerhalb der Weichen und unabhängige Gebäude |
| Haus ausgetauscht | Standfläche, Eingang, Fundament und nächster Weg | Gespeicherte Fassadenwahl und andere Instanzgruppen |
| Kachel ergänzt | Neue Oberfläche und gemeinsamer Rand, Anschlüsse an offenen Enden | Globale Koordinaten, alte Höhen, Seeds und vorhandene IDs |
| Uhrzeit oder Darstellung geändert | Materialparameter, Lichtgruppen und Editor-Overlay | Alle Geometrie- und Navigationsdaten |

### Beispiel Bahnhof und Hafen

**Bahnhof.** Daten getrennt speichern für Strecken, physische Gleise, Bahnsteigkanten und Stationsgebäude. Jede Kante referenziert eine Strecke, Richtung und Distanz entlang der Kurve. Aus der Zuglänge ergibt sich die benötigte Bahnsteiglänge. Die Weichen brauchen Anlauf und einen freien Korridor. Bei zu engem Radius werden zulässige kürzere Varianten angeboten. Ein gemeinsamer Umstieg erzeugt keine automatische Zugverbindung. Fahrstraßen und Signale verwenden separate Fahrwegdaten.

Das Stationsprofil gibt Rastermaß, Hallenbreite, Segmentlängen, lichte Höhe und Anschluss-Sockets vor. Der Bau kombiniert Anfang, wiederholbare Mittelstücke und Abschluss. Pro Bahnsteig gibt es eine stufenfreie Alternative, sofern im Profil vorhanden. Vorplatz, Treppe, Bushalt und Parkplätze erhalten Vorschläge mit Kollisionsprüfung. Bei Konflikten bleibt die letzte gültige Variante stehen und der betroffene Abschnitt wird markiert.

**Hafen.** Die Uferlinie definiert die Landseite. Stege, Dalben, Poller und Wellenbrecher werden anhand von Wassertiefe und Deckhöhe vorgeschlagen. Das erste Ziel sind editierbare Baugruppen, danach Liegeplätze mit Freiflächen je Bootsklasse. Schiffsrouten und Anlegerbelegung sind eine eigene spätere Simulation.

**Gebäude.** Jede Vorlage beschreibt Grundfläche, Pivot am Boden, zulässige Maßbereiche, Türen, Zufahrt, Materialvarianten und Kollisionsformen. Mehrpunkt-Abtastung entscheidet zwischen ebener Standfläche, Sockel, terrassiertem Fundament oder Ablehnung. Ein Austausch skaliert Fenster und Türen nicht blind mit dem Grundriss. Wiederholbare Fassadenmodule füllen die verbleibende Breite.

## 6 · Qualität und Leistung

Drei Darstellungsstufen teilen dieselben Entwurfsdaten. Im Plan sind Farben, Konturen und Beschriftungen wichtig. Die Arbeitsvorschau nutzt vereinfachte Geometrie und reduzierte Kollision. Die endgültige Fassung verwendet modulare Meshes mit abgestimmten Materialien, UVs, Anschlüssen und Kollision. Fehlende Assets erscheinen mit einem Zuordnungsbericht. Ein Würfel ist nur als ausdrücklich gewähltes Diagnoseobjekt zulässig.

- Eine Instanzgruppe pro Kachel, Mesh, Materialprofil und Kollisionsklasse. ISM und HISM anhand einer identischen Kamerafahrt vergleichen. Interaktive Objekte nur bei Bedarf als Actors anlegen. [Epic · Instanced Static Mesh Component](https://dev.epicgames.com/documentation/unreal-engine/instanced-static-mesh-component-in-unreal-engine)
- Geometriepreview beim Ziehen auf den lokalen Abschnitt begrenzen. Kollisionsbau und Navigation erst nach Bestätigung bzw. kurzer Eingabepause. Oberflächen in Kacheln aufteilen. Eine Änderung am Bahnhof darf kein komplettes Gelände neu triangulieren.
- Beleuchtung über emissive Materialien und gruppierte Tagesparameter. Dynamische Lichtquellen nur im benötigten Umkreis, mit konfigurierbarem Schattenbudget. Entfernung und Nachtfaktor im Spiel prüfen.
- Züge und Fußgänger nutzen getrennte Graphen. Die UI-Simulation ist eine Planungshilfe. Die spätere Laufzeit bekommt eigene Aktualisierungsraten, Detailstufen und eine explizite Option zum Abschalten.

**Vorgeschlagene Abnahmeziele, noch keine Messwerte.** Referenzrechner, Auflösung und Editor-Konfiguration vor der Messung protokollieren. Nordhafen, Lindenthal und eine große Karte mit neun belegten Kacheln verwenden. Jeweils drei Durchgänge und das 95. Perzentil dokumentieren.

| Messung | Erstes Ziel |
|---|---|
| Eingabe bis sichtbarer Hilfslinie | höchstens 50 ms |
| Anker loslassen bis lokale Arbeitsvorschau | höchstens 250 ms auf Nordhafen |
| Editor während einer längeren Übernahme | Abbrechen bleibt erreichbar, Fortschritt mindestens viermal pro Sekunde |
| 20 Rebuilds derselben Revision | konstante Objekt- und Instanzzahlen, keine wachsende Anzahl von Materialien oder Jobs |
| Rückgängig und Wiederholen | identische IDs, Maße, Zuordnungen und Anschlüsse |
| Level schließen, erneut öffnen und verpacken | kein Datenverlust und keine Abhängigkeit des Spiels von Node oder Python |

## 7 · Lieferreihenfolge und Freigabe

| Etappe | Ergebnis zum Ausprobieren | Abnahme vor dem Weitergehen |
|---|---|---|
| 0 · Ausgangsstand sichern | Leeres UE-5.9-Projekt, bestehender Import, Referenzkarten und Vergleichsbilder | Eigenständige Installation dokumentiert. Bestehende Maps und Materialzuordnungen lassen sich wiederherstellen. |
| 1 · Vollständiger Studio-Tab | Karte über Actor öffnen, im Studio bearbeiten und in Unreal sehen | Nordhafen laden, Bahnhof wählen, Gleis hinzufügen, Strg+Z, speichern und neu öffnen. Kein manueller Dateitransfer. |
| 2 · Sichere Aktualisierungen | Änderungen nach ID und Kachel anwenden, ältere Jobs verwerfen | Fehler während Übernahme, Abbruch, Doppelklick und Projektwechsel lassen das alte Level intakt. |
| 3 · Native Werkzeuge | Bézier-, Breiten-, Insel-, Transformations- und Kachelgriffe im Unreal-Viewport | Gleiche Kontrollpunkte, Tangenten und Breiten nach Hin- und Rückweg. Ein Griff erzeugt einen Undo-Schritt. |
| 4 · Produktionsassets | Austauschbare Straßen-, Stations-, Gebäude-, Ufer- und Hafenmodule, PCG-Beispiele | Eigener Mesh-Satz, manuelle Ausnahme und Materialwechsel überstehen Änderungen ohne Doppelplatzierung. |
| 5 · Simulation und Bake | Wahlweise editierbare Karte oder statisches Ergebnis mit optionalen Gameplay-Daten | Züge bedienen gemeinsame Halte, Wege sind erreichbar, Lichtwechsel und Kollision funktionieren im Spiel. |
| 6 · Vertrieb | Aufgeräumtes Plugin, Beispiele, Migration, Anleitung und Profiling-Bericht | Neuinstallation, Update älterer Projekte, Cook, verpacktes Spiel, Rechteprüfung der Assets und aktuelle Fab-Prüfung abgeschlossen. |

### Funktionsparität messbar machen

Für jede Funktion wird eine Zeile mit **Webeditor**, **Studio-Tab**, **Unreal-Viewport**, **gespeichert** und **verpacktes Spiel** geführt. Die Werte sind „offen“, „implementiert“, „geprüft“ oder „nicht anwendbar“. Ein sichtbarer Button allein zählt nicht als geprüft.

Die ersten Referenzabläufe sind Kartenverwaltung und Wiederherstellung, Gelände und Inseln, Flüsse und Ufer, Straßen und Kreuzungen, Tunnel, Bahn und Halte, Häfen, Gebäude und Zugänge, Vegetation, NPCs und Quests, Zeit und Licht, Ansichten, Begehen sowie Projekt- und Engine-Export. Für jede Gruppe mindestens eine neue Karte, einen alten Entwurf und einen Konfliktfall verwenden.

**Konkreter nächster Sprint.** Den Studio-Tab mit Nordhafen aufbauen, eine Auswahl mit stabiler ID in beide Richtungen übertragen und genau eine lokale Bahnhofsvorschau inklusive Rückgängig implementieren. Parallel die Installation ohne lose Projektdateien erproben. Erst wenn dieser Ablauf funktioniert, die verbleibenden Werkzeuge an dieselbe Schnittstelle anschließen. Eine neue Generatoroberfläche hat dabei niedrige Priorität.
