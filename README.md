# Level Box 0.14.0 Preview 2

[Webeditor starten](https://fractalcorestudio.github.io/LevelBox/) · [Unreal Studio für UE 5.9](Unreal/UE59/README.md) · [Roadmap](ROADMAP.md)

Level Box ist ein 2D- und 3D-Karteneditor für Level-Blockouts. Öffne den Editor im Browser oder lade [LevelBox.html](LevelBox.html) für die Offline-Nutzung herunter. Die Anwendung benötigt WebGL 2 und speichert Entwürfe lokal im Browser.

## Neu in Preview 2

[Offline-Editor](LevelBox.html) · [Unreal-Anleitung](Unreal/UE59/LevelBox/STUDIO_UPDATE_DE.md) · [Prüfstand und Parität](Unreal/UE59/LevelBox/PARITAET_DE.md)

- Im **Generator** eine **Neue Region planen** oder mit **Stadt auf dieser Karte** den offenen Entwurf ergänzen. Straßen und Bebauung erscheinen in der Vorschau. Ein Klick versetzt die Stadtmitte. Erst die Übernahme ändert die Karte.
- Mit dem Auswahlwerkzeug oder dem Geländewerkzeug eine Landschaftsform anklicken. Für einen später veränderbaren See **Gewässer → Seekontur** verwenden.
- Bahnhof auswählen und einen der beiden äußeren Griffe ziehen. Die Länge folgt der Vorschau. **Esc** bricht ab.
- Freie Radwege erhalten einen angepassten Geländeschnitt, Parkplätze eine geprüfte Zufahrt und Brücken Träger, Widerlager und offene Geländer.
- Über **Generator → Kacheln** Landschaft, Biom und Seed je Erweiterung wählen. Die Vorschau zeigt die angrenzende Karte. Die neuen Höhen folgen dem Gelände am gemeinsamen Rand.
- Unter **Mitfahren → Zug** einen Zug wählen oder am Bahnhof **Am Bahnsteig warten** verwenden. Bei offener Tür mit **E** ein- und aussteigen, mit **F** hinsetzen oder aufstehen. Die eigene Zugsteuerung bietet **W/S** und die Leertaste als Bremse.
- In **Lindenhafen** die Simulation starten. An der Uferstraße fahren Autos auf den Parkplatz und zum Konbini. Fahrgäste laufen zum Eingang und kommen mit einer Einkaufstüte zurück. [Verkehrstest und Bedienung](Unreal/UE59/LevelBox/VERKEHRSTEST_DE.md)
- Beim Zeichnen von Straßen und Wegen zeigt die Karte das Fangziel. **Tab** wechselt zwischen Kandidaten. **Strg + Klick** beginnt an einem vorhandenen Verlauf.
- **Gewässer → Strand** bietet Sandbucht, Steilufer und Flussdelta als Startprofile. Der Querschnitt reagiert auf die drei Maße. Schmale Küsten erhalten innerhalb des Dreiecksbudgets ein feineres Raster.
- In Unreal lässt sich ein angebundener Bahnhof mit einem temporären Griff entlang seines Gleises verschieben. Die Vorschau zeigt lokale Konturen. Erst eine bestätigte Übernahme baut die Platzierung um.

Für den Windows-Build ohne esbuild-Dienst zuerst `node node_modules/typescript/bin/tsc --noEmit` und dann `node scripts/portable.mjs --cli` aufrufen. Der Regressionstest steht in `tests/run-model-regressions.ps1`.

## Vorherige Veröffentlichung 0.13.0

[Alle Downloads](https://github.com/FractalCoreStudio/LevelBox/releases/tag/v0.13.0) · Vorabversion für den Webeditor und Unreal Engine 5.9 unter Windows. Die Abnahme in einem frischen Unreal-Projekt, Cook und Packaging stehen aus.

- **Gewässer → Strand** erzeugt eine editierbare Bézierkurve an der Küste. Mit dem gelben Griff änderst du die Landbreite, mit dem blauen die Flachwasserzone. Die Wassertiefe lässt sich pro Anker einstellen. Neue Inseln bieten Palmen und Mischwald.
- **Detailmodus** neben dem Kartennamen öffnet den ersten lokalen Arbeitsbereich für Gebäude, Händler, Ausstattung und Queststationen.
- **Personenmenü → Buslinien** ordnet die Halte und erstellt die Rückfahrt. Fußgänger, Radfahrer und Fahrzeuge reagieren auf Hindernisse und geschlossene Bahnschranken. Eine vereinfachte Simulation regelt Einfahrt und Bremsweg.
- Neue Tunnel können einer Bézierkurve folgen. Auch Gehwegecken, Zebrastreifen, Bahnsteige und Zugänge wurden überarbeitet. Autos werden für das Zeichnen zusammengefasst.

## Lindenhafen testen

Im Unreal-Studio auf den Kartennamen klicken und **Lindenhafen testen** wählen. Über **Zurück zum Projekt** den Test beenden. Im Personenmenü **Mitfahren → Bus** wählen und eine Strecke anklicken. **F** wechselt zwischen Sitzen und Stehen, **H** meldet den Haltewunsch an, **E** steigt am Halt aus. Die Simulation läuft im Editor. Das platzierte Unreal-Level übernimmt die Geometrie und die Lichtquellen.

[Download der eigenständigen Testkarte](https://github.com/FractalCoreStudio/LevelBox/releases/download/v0.13.0/LevelBox-Verkehrstest.html) · [Kartenprojekt](Unreal/UE59/LevelBox/Examples/Lindenhafen.levelbox.json) · [Steuerung und Grenzen](Unreal/UE59/LevelBox/VERKEHRSTEST_DE.md)

Die untere Kurvenleiste wechselt zwischen Ankern. **Enter** am Endpunkt öffnet die Anschlussoptionen. Beim Zeichnen schließt **Enter** die Linie ab. Die Rücktaste entfernt einen einzelnen Anker. Shift rastet in Schritten von 45 Grad ein.

## Studio-Update

[Werkzeuge, geprüfte Abläufe und bekannte Grenzen](Unreal/UE59/LevelBox/STUDIO_UPDATE_DE.md) · In UE 5.9 über **Werkzeuge → Level Box Studio öffnen** direkt im Editor arbeiten.

## Seit 0.11

- Straßen rasten an Strecken und Endpunkten ein. Straßen, Flüsse und Stege lassen sich an beiden Enden verlängern, die Werkzeugkategorien markieren passende Kontrollpunkte.
- Flussprofile mit variabler Breite, Tiefe und Ufergestaltung für Sand, Fels und Wiese.
- Questlinien mit Suchfunktion, Kartenansicht, Zielbeschreibungen und editierbarer Reihenfolge.
- Straßenlaternen mit Ausrichtung zum nächsten Weg, Nachtbeleuchtung und Lichtquellen im Unreal- und GLB-Export.
- Bis zu neun belegte Geländekacheln in vier Richtungen. Die vorhandene Geometrie behält Koordinaten und Maßstab.

## Nordhafen ausprobieren

Den eigenen Entwurf mit **Strg+S** als Projekt sichern. Über **Öffnen** die Beispielkarte [Nordhafen](Unreal/UE59/LevelBox/Examples/Nordhafen.levelbox.json) laden. Unter **B** den Hauptbahnhof wählen. **Simulation** zeigt die Züge.

Ein Bahnhof folgt seinem Gleis. Bei einer engen Kurve kürzt sich der Bahnsteig. Wenn der Platz nicht reicht, wird die Änderung abgelehnt. Wähle im Bahnhof unter **Bahnhofsgleise** bis zu drei zusätzliche Gleise. Dafür braucht die Trasse freie Fläche gegenüber dem Gebäude und Platz für die Weichen vor und hinter dem Halt. An kurzen Endbahnhöfen funktioniert das nicht.

Unter **Weitere Strecken** kannst du benachbarte Linien zum gemeinsamen Halt hinzufügen. Bei mehrgleisigen Bahnhöfen verbindet eine Unterführung die Zugänge. Der gemeinsame Halt ist ein Umstieg. Züge wechseln die Strecke nur über eine Gleisverbindung. **Umfeld anlegen** ergänzt Zuweg mit automatischen Stufen, Parkplatz oder Bushalt an geeigneten Stellen. Ein von Hand veränderter Zuweg wird unabhängig vom Gebäude bearbeitet.

- **Wasser → Hafen** am flachen Ufer wählen und ins freie Wasser ziehen. Ein Klick sucht eine Richtung. Je nach Platz entstehen Hauptsteg, Kai, Seitenstege und Wellenbrecher. Mit **V** Segmente einzeln ändern. Schiffe planen um Inseln, Ufer und Stege herum. Brücken gelten als gesperrt. Dynamisches Ausweichen zwischen Schiffen und Hafenmanöver stehen noch aus.
- **Flüsse** mit Bach, Fluss oder Strom als Ausgangsprofil bearbeiten. Zurück und Weiter wechseln den aktiven Anker. Nur sein Breitenpaar ist sichtbar. Alt beim Ziehen des türkisen Griffs verteilt die Breitenänderung auf bis zu zwei Nachbarn je Seite.
- **Inseln** zeigen beim Zeichnen mit dem Stift ab drei Punkten eine Vorschau. Der Haken unter der Insel übernimmt den Entwurf. Esc verwirft ihn.
- **Topografie** ist die Standardansicht. **Whitebox Farbe** trennt Natur, Wasser, Bebauung und Verkehr. Natur, Whitebox und Verkehr bleiben wählbar.
- Unter „Karte erweitern“ im Generator eine freie Nachbarfläche im Raster wählen. Norden liegt oben. Das Plus fügt genau eine Kachel hinzu. Bis zu neun aktive Kacheln in einem umschließenden Raster aus maximal 25 Feldern sind möglich. Der Ursprung bleibt am weißen Punkt. Beim R16-Export füllt der Editor unbelegte Flächen im Rechteck mit dem minimalen Höhenwert. Große Karten zusätzlich mit Strg+S sichern.

## Einstieg

1. **Startfläche wählen.** Öffne oben links das Menü neben dem Kartennamen und wähle „Leere Karte“. Alternativ wähle rechts Küste, Tal oder Berge. Schalte „Straßen & Gebäude“ aus, wenn du nur Gelände erzeugen willst. „Neu generieren“ ersetzt den Entwurf und lässt sich rückgängig machen. Bleiben alle Parameter unverändert, verwendet der Generator einen neuen Seed.
2. **Formen.** Hebe mit dem Gelände-Werkzeug Hügel an, senke Flächen ab oder ebne sie auf die Höhe des ersten Pinselpunkts. Seen und Flüsse schneiden das Gelände bis unter den gemeinsamen Wasserspiegel. Verwende den Waldpinsel für Baumgruppen.
3. **Erschließen.** Wähle Straße oder Gleise. Ein Klick setzt einen Anker. Halte die Maustaste beim Setzen gedrückt und ziehe, um die Kurve zu formen. Mit Enter, Doppelklick oder „Linie abschließen“ bestätigst du den Verlauf. Esc bricht ab. Die Option „Bebauung“ platziert beim Abschließen einer Straße auf geeigneten Grundstücken Häuser oder Läden. Brücken entstehen bei niedrigen Ufer- und Wasserabschnitten. Beim Tunnel kannst du eine Gerade oder eine Bézierkurve wählen.
4. **Platzieren.** Klicke für einzelne Gebäude, Bäume, Plätze und Haltestellen. Zeichne Stege vom Land ins Wasser. Mit V wechselst du zur Auswahl. Klicke ein Objekt an, ändere seine Maße, ziehe es oder entferne es mit Entf. R dreht platzierbare Objekte um 45 Grad.
5. **Prüfen.** Ziehen mit der rechten Maustaste dreht die 3D-Ansicht. Wenn du außerhalb der Karte auf dem freien Raster zu ziehen beginnst, verschiebst du die Kamera mit jedem Werkzeug. Begonnene Linien bleiben erhalten. Auf der Karte funktioniert das auch mit der mittleren Maustaste oder Leertaste und Ziehen. Das Mausrad zoomt. 0 passt die Karte ein. Die 2D-Ansicht hilft beim präzisen Zeichnen. Der Straßenfang richtet Punkte an Enden und Fahrbahnmitten aus. Der Rasterfang lässt sich separat aktivieren. Auf kleinen Bildschirmen öffnen die Regler oben rechts die Werkzeugoptionen. Ein Tipp auf die Karte schließt sie.
6. **Sichern.** Die letzte bearbeitete Karte wird lokal im Browser abgelegt. Jeder neue Entwurf belegt denselben Speicherplatz. Für getrennte Projekte verwende **Strg+S** oder **Exportieren → Projektdatei**. Die JSON-Datei öffnest du über das Kartenmenü. Die Rückgängig-Historie gilt für die aktuelle Sitzung. Beim Öffnen als lokale Datei kann der Browser die Speicherung einschränken.

## Schnellwerkzeuge und Kurven

Die zweite Leiste folgt links der aktiven Kategorie. Auf kleinen Bildschirmen sitzt sie über der unteren Werkzeugleiste. Die ausführlichen Einstellungen bleiben rechts.

- Bei Straßen, Wegen, Gleisen, Stegen und Flüssen setzt jeder Klick genau einen Anker. Ziehen legt die beiden blauen Griffe fest. Die Vorschau folgt der Bewegung. „Automatische Tangenten“ rundet auch Punkte ohne eigene Griffe ab.
- Klicke auf den ersten oder letzten Anker einer ausgewählten Kurve oder auf das grüne Plus daneben. Im Menü „Nächster Abschnitt“ wählst du eine Gerade, eine tangentiale Fortsetzung oder Bézier. Setze den neuen Anker und ziehe bei Bedarf, um die Kurve zu formen. Esc bricht ab. Ein Abzweig wird als eigene Strecke angelegt. Das kleine Plus zwischen zwei Ankern teilt einen Abschnitt.
- Zum Drehen eines ausgewählten Assets oder einer Platzierungsvorschau halte **Shift** und scrolle über der Karte. Mit **Strg und Mausrad oder Trackpad** skalierst du proportional. Ziehe alternativ den Griff in der Mitte oder gib den Prozentwert ein und bestätige mit Enter. Der Kreispfeil setzt die Größe auf 100 % zurück. Wenn du eine einzelne Abmessung änderst, gilt die neue Größe als 100 %.
- Wähle **Abschnitt glätten** und klicke zwei verschiedene Anker an. Die Vorschau markiert den Bereich vor dem zweiten Klick. Die Anker und Breiten bleiben bestehen. Esc bricht die Auswahl ab.

## Straßen und Gleise

- Neue Straßen erhalten beidseitige Gehwege. Unter **Geh- und Radwege** wählst du mit einem Klick **Ohne**, **Gehwege** oder **Rad + Fuß** für beide Seiten. Links und rechts lassen sich auch getrennt einstellen, ebenso an Gleisen. Beim kombinierten Profil liegt der Gehweg auf der Häuserseite. Fußgänger nutzen den Gehweg und markierte Querungen. Radstreifen haben keine eigene Verkehrssimulation.
- Wähle eine Straße mit **V**. Unter **An Straße platzieren** wählst du **Ausfahrt** und setzt den ersten Anker auf der Straße. Für einen **Konbini**, eine **Tankstelle** oder einen **Parkplatz** klickst oder ziehst du an die gewünschte Seite der Straße. Wähle das reguläre Gebäudewerkzeug für freie Platzierung.
- Ebenerdige Kreuzungen mit Gleisen erhalten automatisch einen Bahnübergang mit Andreaskreuzen. Die Höhensteuerung trennt Überführungen von Kreuzungen. Die Schilder sind statisch.
- Straßen und Gleise bekommen geglättete Höhenprofile mit Geländeabtrag und Aufschüttung. Beim Löschen berechnet der Editor die Oberfläche neu. Die Szenenexporte enthalten die angepasste Geometrie, R16 bleibt das ursprüngliche Höhenfeld. Bei extrem engen Winkeln, Gefällen und dicht aufeinanderfolgenden Knoten solltest du die Übergänge und Hauseingänge im Begehmodus prüfen.

## Tunnel durch einen Berg

1. Öffne **L → Tunnel**. Wähle **Bézier** und ziehe beim Setzen der Anker für einen gekrümmten Verlauf. Mit **Enter** abschließen. Für einen direkten Verlauf wähle **Gerade**. Klicke am Fuß des Berges auf festes Land für Portal A. Auf der anderen Seite setzt du mit dem zweiten Klick Portal B. Alternativ ziehst du einmal von A nach B. Der Editor erzeugt eine gerade Röhre mit gleichmäßiger Steigung. Dreh die Ansicht mit der rechten Maustaste oder wechsle zwischendurch in 2D, um die Rückseite zu erreichen.
2. **X** schaltet die Röntgenansicht ein und aus. Beim Start des Werkzeugs ist sie aktiv. Die türkise Linie zeigt die Achse des Tunnels durch den Berg. Mit **V** kannst du sie auch unter dem Gelände anklicken. Ziehe A oder B zum Versetzen. Der Längsschnitt zeigt die Steigung und die maximale Höhe des Geländes über dem Scheitel der Röhre. Bei fehlender Überdeckung erscheint ein Hinweis.
3. **Ab A gehen** und **Ab B gehen** versetzen dich an den jeweiligen Eingang. Bewege dich mit WASD und kehre mit Esc zum Bearbeiten zurück.

Der Editor schneidet die Durchbrüche in die 3D-Geometrie. GLB und die Szenendateien für Unreal enthalten diese Flächen. Das R16-Höhenfeld enthält nur die Oberfläche des Berges. Die Portale können an passende Straßen- oder Gleisenden einrasten. Ältere Projekte mit zusätzlichen Tunnelpunkten behalten ihre Linienführung.

## Inselgenerator

1. Drücke **I** oder wähle das Palmensymbol. Setze mit **Bézier** einzelne Anker, ziehe für Kurven und schließe die Fläche mit Enter oder einem Klick auf den Startpunkt. **Freihand** vereinfacht einen gezeichneten Umriss automatisch. Für **Ellipse** und **Rechteck** ziehst du eine Fläche auf oder klickst zwei gegenüberliegende Ecken an.
2. Die gestrichelte Kontur zeigt deine Vorgabe. Bei **0 % Küstenvariation** folgt die Küste der Kontur im Rahmen der Geländeauflösung. Höhere Werte runden Ecken ab und erzeugen Buchten und Vorsprünge. Probiere den Würfel oder gib einen **Insel-Seed** ein. Der Seed der gesamten Karte bleibt gleich. Die Vorschau berechnet jede Variante aus dem Zustand vor der Bearbeitung. Du kannst Höhe, Strandbreite und Walddichte separat ändern.
3. **Insel übernehmen** oder Enter bestätigt die Vorschau. Esc oder ein Werkzeugwechsel verwirft sie. Strg+Z macht eine übernommene Insel rückgängig. Klicke im Inselwerkzeug auf die Nummer einer Insel oder ihren Eintrag im Inspektor. Verschiebe weiße Anker, ziehe die blauen Griffe oder füge mit **+** einen Anker hinzu. Nach dem Loslassen wird die Vorschau neu berechnet. In alten Projekten steht die zuletzt gespeicherte Kontur als Vorlage zur Verfügung. Dort fehlen die ursprünglichen Höhenwerte unter der Insel.

Am besten funktioniert der Generator in freiem Wasser. Auf Land legt er zusätzlich einen Wasserstreifen um die Fläche an. Das verändert auch Gelände und Vegetation unmittelbar außerhalb der Kontur. Gebäude und bestehende Strecken haben Vorrang. In ihrer Nähe können Landverbindungen bleiben. Flüsse werden anschließend wieder in das Gelände eingeschnitten.

## Eingänge und Bewohner

1. **Zugang prüfen.** Wähle mit **V** ein Gebäude. Die Zeile im Inspektor zeigt den angeschlossenen Weg und die Länge des Zugangs. Das Augensymbol führt an die Tür. Unter **Eingang & Zugang** kannst du die Fassade festlegen und die Tür seitlich verschieben. Ist die Mitte versperrt, probiert die Automatik versetzte Positionen. Mit **Türposition automatisch** löst du eine manuell fixierte Position. Bei Anlagen wie Haltestellen oder Parkplätzen liegt der Zugang am Rand des Grundstücks.
2. **Wege verbinden.** Die Automatik sucht von der Tür aus bis zu 36 Karteneinheiten, bei Bahnhöfen bis zu 56 Karteneinheiten nach einem freien Anschluss an einen Bürgersteig, Fußweg oder Steg. Sie prüft unter anderem die Richtung, die Steigung, Gewässer, Gebäude, Straßen und Gleise. Fehlt der Anschluss, wähle **Gehweg ab Eingang**, zeichne bis zum nächsten Fußweg und bestätige mit Enter. Neu generierte Städte haben beidseitige Bürgersteige. Für ältere Karten ohne Gehwege bietet **N → Gehwege ergänzen** diese Möglichkeit zum Nachrüsten.
3. **NPCs einrichten.** Drücke **N** und wähle **NPC anlegen** oder **+5** für bis zu fünf freie Wohnhäuser. Die Automatik bevorzugt angeschlossene Häuser und sucht ein erreichbares Tagesziel im selben Wegenetz. Du kannst Zuhause und Ziel auch in der Liste oder auf der Karte auswählen. Lege Namen, Aufbruch und Rückkehr fest. Unter **Profil & Engine** findest du Rolle, Körpergröße, Tempo und Blueprint-Schlüssel. Bis zu 128 Profile bleiben im Projekt gespeichert. Entfernst du ein zugeordnetes Haus, bleibt das Profil zum Neuzuweisen erhalten.
4. **Route testen.** Das Kartensymbol passt den Fußweg ins Bild ein. **Simulation** lässt die Figuren je nach Vorschauzeit zum Tagesziel oder zurück nach Hause gehen. Das Tempo lässt sich für die Vorschau erhöhen. Gleiche Uhrzeiten bedeuten zuhause bleiben. Bei fehlenden Verbindungen weist der Inspektor auf das Problem hin. **Zugang prüfen** öffnet das Gebäude. Prüfe bei getrennten Wegen auch die Zebrastreifen an Kreuzungen.
5. **Maßstab vergleichen.** Unter **N → Referenz** platzierst du eine Figur zwischen 120 und 225 cm. Du kannst ein eigenes GLB mit eingebetteten Ressourcen bis zu 64 MB lokal laden. Position, Drehung und Größe werden gespeichert. Die GLB-Datei bleibt in der Sitzung und wird weder ins Projekt noch in Engine-Pakete eingebettet. Deinen MetaHuman verknüpfst du in Unreal über einen Character-Blueprint.

Für die Vorschau verwendet der Editor A* auf einem Raster mit zwei Karteneinheiten Zellabstand. Die Navigation führt vom Vorplatz über den Zugang auf Gehwege, Treppen, Stege und markierte Straßenquerungen. Schmale Lücken, übereinanderliegende Wege und steile Übergänge können im Raster abweichen. Die Vorschau simuliert keine Innenräume, Ampelphasen oder gegenseitige Kollisionsvermeidung. Unreal und Godot erhalten Türpunkte, Profil- und Zielinformationen sowie die Vorschaupfade. Für das Laufzeitverhalten richtest du die Navigation der Engine ein. Details stehen in den jeweiligen README-Dateien.

## Modelle und Detailansichten

Die Standardfigur trägt eine Jacke, einen Rucksack und Schuhe. Die Größe ist von der Sohle bis zum Scheitel bemessen. In **N → Referenz → Nahansicht** erscheint neben ihr ein Maßstab. Die NPCs teilen sich Geometrien für Körper, Arme und Beine. Der Editor animiert die Gelenke und setzt je nach Figur eine andere Jackenfarbe ein.

In der Ansicht **Natur** haben die Gebäude Fenster mit Glas und Rahmen, Vordächer und je nach Baustil Balkone, Dachaufbauten oder Solarmodule. Im Inspektor kannst du unter **Fassadendetails** die Fenster und Balkone ausblenden. Der Eingang bleibt sichtbar. **Whitebox** hilft beim Prüfen der Volumen. Die Schattenauflösung passt sich bei Nahansichten an den Bildausschnitt an.

Für eine statische Kopie der detaillierten Häuser, Wege und Baumformen wähle **3D-Modell (.glb)**. Die Beleuchtung, das Oberflächenrauschen, die Vorschaufiguren und deren Animationen sind auf die Vorschau beschränkt. Die nativen Engine-Dateien übertragen Häuser und Bäume als Platzhalter mit Sockets für eigene Assets. Für die Spielfiguren ordnest du in der Engine eigene Character-Blueprints oder Szenen zu.

## Vorschau und Begehung

Oben neben **2D** und **3D** findest du das Personensymbol und die Ansichtsauswahl. Auf schmalen Bildschirmen zeigt das Palettensymbol auch die Uhr an.

- **Natur** zeigt geglättetes Gelände, Ufer, Wasser, Fassaden und Vegetation. **Whitebox** reduziert die Szene auf schattierte Volumen. **Topografie** legt Höhenlinien im Abstand von 10 m auf das Gelände. Die PNG-Ausgabe verwendet den gewählten Look. Projekt und Engine-Daten bleiben unverändert.
- **Verkehr** zeigt eine Schätzung des Engpassrisikos. Die Farben von Türkis bis Rot berücksichtigen Spurzahl, Tempo, geplante Straßenbebauung und Nähe zu Anschlüssen. Diese Ansicht enthält keine gemessenen Fahrzeugdichten.
- Über **Tageszeit** lassen sich einzelne Uhrzeiten, vier Lichtstimmungen und ein laufender Tag-Nacht-Wechsel einstellen. Der Zyklus dauert bei flüssiger Darstellung eine Minute. Tageszeit und Kameraposition sind Vorschauoptionen.
- Zum **Begehen** klicke auf das Personensymbol oder drücke Tab bei aktivem Kartenbereich. Klicke dann auf eine freie Stelle am Boden oder auf einer Straße. Mit WASD gehst du, Shift beschleunigt, Ziehen mit der Maus oder die Pfeiltasten ändern die Blickrichtung. Esc bringt dich zur bisherigen Kamera zurück. Die Augenhöhe beträgt 1,70 m. Die Vorschau prüft Gelände, Straßen, Stege, Wege und einfache Gebäudegrundrisse. Sie simuliert keine Innenräume oder vollständige Spielphysik.

## Gelände, Vegetation und Flüsse

- Mit **F** öffnest du die Vegetation. Ziehe ein **Feld** oder eine **Wiese** zwischen zwei Ecken auf. Ein Klick verwendet die eingestellten Maße. Bei einer **Hecke** legst du durch Ziehen die Richtung und Länge fest. Wähle die Fläche mit **V** wieder aus, um sie zu verschieben oder anzupassen. Der Waldpinsel bietet Baumarten, Mindestabstand, Größe und Pflanzdichte. **Auslichten** entfernt nur Bäume.
- Unter **G** findest du sechs Pinsel. **Anheben** und **Absenken** versetzen den Boden. **Ebnen** übernimmt die Höhe am Anfang des Strichs oder eine feste Zielhöhe. Mit 25 % Stärke schließt ein einzelner Klick im Zentrum ein Viertel der Höhendifferenz. **Glätten** mittelt die Höhen in der Umgebung. **Aufrauen** zeichnet kleine Bodenwellen. **Terrassen** formt Stufen in der gewählten Höhe.
- **Pinselradius**, **Stärke** und **Weicher Rand** gelten pro Werkzeug. Bei 0 % Rand wirkt der Pinsel bis zum Rand mit voller Stärke, bei 100 % nimmt sie ab der Mitte ab. Auch der See und die drei Küstenpinsel haben eigene Regler. Der Browser speichert diese Vorlieben lokal.
- Unter **F** legt **Max. Hangneigung** die Grenze für alle Bäume fest. Die Voreinstellung beträgt 32°. Der Editor prüft die Wurzelfläche und die Umgebung auf Gefälle, Wasser und Kartenränder. Er berücksichtigt die Grenze bei Erzeugung, Platzierung und Geländebearbeitung. Beim Öffnen älterer Projekte entfallen Bäume an ungeeigneten Standorten. Bewahre die Originaldatei auf. Das Absenken der Grenze im Editor lässt sich mit Strg+Z zurücknehmen.
- Unter **U → Fluss** zeichnest du den Verlauf mit einzelnen Klicks. Ziehen beim Setzen formt eine Kurve. Enter bestätigt den Fluss. Einen vorhandenen Fluss wählst du mit **V** auf dem Wasser oder über **U → Breite** auf der Karte oder in der Liste. Klicke einen weißen Punkt an und ziehe eine der türkisen Rauten zur Mitte oder nach außen. Der Wert am Griff gibt die volle Breite an. Die Ufer passen sich beim Loslassen an. Mit **+** setzt du zusätzliche Punkte. Blaue Griffe ändern die Biegung.
- Generierte Flüsse verwenden vereinfachte Bézierkurven. Einzeln geklickte Punkte bleiben erhalten. Bei einem vorhandenen Fluss kannst du **Punkte reduzieren** wählen. Prüfe danach Ufer und lokale Breiten. Strg+Z stellt die ursprüngliche Kurve wieder her.
- Der Inspektor bietet eine genaue Breite für den aktiven Punkt, einen Knopf zur Übernahme für den gesamten Fluss, die Tiefe des Betts und die Breite des Uferhangs. Die Rasterauflösung begrenzt die Genauigkeit der Wasserlinie. Die Breite bezeichnet das Flussbett auf Höhe des Wasserspiegels. An einer Mündung oder im See kann das Wasser weiter reichen.
- Beim Verschieben, Verschmälern oder Löschen eines Flusses erscheint das darunterliegende Gelände wieder. Die Flüsse neu generierter Küsten und Täler lassen sich ebenfalls bearbeiten. Für ältere Karten erscheint bei erkennbarer Übereinstimmung mit dem Seed unter **U → Breite** die Option **Generatorfluss übernehmen**. Sie nähert den Verlauf an, wodurch sich Ufer und Bauplätze ändern können. Alte handgemalte Gewässer bleiben Teil des Höhenfelds. Sie enthalten keine Kurvenpunkte.

## Züge und Bahnhöfe

Zum Ausprobieren die eigene Karte mit Strg+S sichern, im Kartenmenü **Öffnen** wählen und [Lindenthal.levelbox.json](Unreal/UE59/LevelBox/Examples/Lindenthal.levelbox.json) laden. **Simulation** startet die Regionalbahn. Mit dem Fadenkreuz folgt die Kamera dem Zug. Die Taste **1×** schaltet die Bahnvorschau auf 2× und 4×. Verschieben der Kamera beendet das Folgen.

1. Unter **B → Gleise** Zugtempo, Wagenzahl und Gleise einstellen. Auf der Karte Anker setzen, zum Biegen ziehen und mit Enter abschließen. Für einen Ring den letzten Punkt am ersten einrasten lassen.
2. **Bahnhof** wählen und neben die Trasse klicken. Bei mehreren Gleisen wird das äußere Gleis auf dieser Seite bedient. Für einen weiteren Bahnsteig auf der Gegenseite erneut platzieren. Auf einer freien Strecke mit Platz an beiden Enden gibt es die Aktion **Zwei Endbahnhöfe anlegen**.
3. Über den Namen auf der Karte oder den Eintrag im Bahnwerkzeug einen Bahnhof wählen. Namen und Aufenthalt anpassen, den Bahnhof am Gleis entlangziehen oder die Bahnsteigseite wechseln. 0 Sekunden bedeuten Durchfahrt. Ältere freistehende Bahnhöfe über **An nächstes Gleis setzen** verbinden.
4. Über **Simulation** fahren die Züge auch ohne Straßen. Die Vorschau setzt einen Zug je zusammenhängendem Fahrweg ein. Am Ende wird der Führerstand gewechselt. An Weichen werden befahrbare Abzweige abwechselnd genutzt. Die Gleiskreuzung bleibt bis zum letzten Wagen reserviert. Sehr kurze Strecken begrenzen die Wagenzahl. Die Vorschau ist für die Streckenplanung gedacht. Fahrpläne, Fahrgastwechsel und ein vollständiges Stellwerk sind nicht enthalten.

Projektdateien speichern die Bahnparameter. GLB enthält statische Bahnhöfe. Der Unreal-Export enthält Bahnhofgeometrie, Bahnsteigzuordnung, Haltedauer und Zugdaten. In UE 5.9 hat ein eigenes Stationsmesh Vorrang vor der generierten Geometrie. Die Zugbewegung läuft im Webeditor und in der über Unreal geöffneten Studio-Sitzung. Eine native Zugsteuerung im Spiel gehört nicht zum Import.

## Straßennetz und Bahn

- **Trassen zeichnen** – Drücke **L** für Straßen mit einer bis acht Spuren. Eine einzelne Spur wird in beiden Richtungen genutzt. Ab drei Spuren bestimmt **Aufteilung**, wie viele der Zeichenrichtung folgen und wie viele zurückführen. Bei Linksverkehr wechseln die Seiten. Markierungen, Richtungspfeile und Fahrzeuge berücksichtigen die Verteilung. Unter **B** findest du Bahnstrecken mit einem bis vier Gleisen. Die Auswahl der Anzahl schlägt eine Gesamtbreite vor. Diese kannst du anschließend anpassen. Mit **V** wählst du eine bestehende Strecke zum Bearbeiten aus.
- **Kurven bearbeiten** – Wähle mit V eine Straße oder ein Gleis. Ziehe einen weißen Punkt und lasse ihn an der neuen Position los. Der aktive Punkt wird grün. Die hellblauen Griffe an den gestrichelten Linien bestimmen die beiden Bézier-Tangenten unabhängig voneinander. Mit **+** fügst du einen Punkt ein. Über den Inspektor kannst du einen Punkt entfernen oder die Tangenten zurücksetzen. Beim Ziehen der Strecke neben den Griffen verschiebst du die gesamte Trasse. Das vollständige Modell wird beim Loslassen neu aufgebaut.
- **Kreuzungen und Abzweige** – Zeichne zwei getrennte Strecken übereinander oder beginne eine zweite auf der ersten. Der Editor erkennt Kreuzungen, Gabelungen, Weichen und Bahnübergänge zwischen verschiedenen Strecken. Die Fahrbahnen erhalten an einem ebenerdigen Anschluss eine gemeinsame Höhe. Für bewusst getrennte Ebenen verwende eine Brücke oder zusätzliche Höhe. Die Verbindung entfällt, wenn der tatsächliche Abstand über 1,8 m liegt und eine Brücke oder eine entsprechende Anhebung vorliegt. Für einen gezielten Abzweig wähle „Ausfahrt ansetzen“ oder „Weiche ansetzen“ und klicke nahe der vorhandenen Strecke. Der Anfang rastet ein und übernimmt nach Möglichkeit deren Höhe. Der Inspektor zählt Anschlüsse. Die Vorschau kann an ihnen abbiegen. Ein Selbstschnitt innerhalb einer einzelnen Route wird nicht als Kreuzung gewertet.
- **Hochbahn und Rampen** – Öffne „Höhe & Unterbau“. Die Start- und Endhöhe erhöhen die Strecke relativ zu ihrem normalen Verlauf. Wähle beispielsweise für eine Auffahrt 0 m und 8 m, für die anschließende Brücke zweimal 8 m. Für Brücken lässt sich der Pfeilerabstand ändern. Wo zwei Trassen einander in unterschiedlicher Höhe kreuzen, spart die obere Brücke automatisch einen Bereich für die untere Straße oder Bahn aus. Durchfahrtshöhe und enge Kurven solltest du im Zielprojekt prüfen. „Fundament“ erzeugt senkrechte Seiten bis zum Boden, „Böschung“ einen schrägen Damm.
- **Schrägparken** – Öffne bei einer Straße „Parkbuchten“. Stelle die Seite in Zeichenrichtung und einen Winkel von 30°, 45°, 60° oder 90° ein. Die Markierungen lassen die erkannten Anschlussbereiche frei. Für einen Küstenstreifen kannst du beispielsweise landseitig einen Gehweg und wasserseitig 30°-Buchten wählen.
- **Haltestellen und Bahnhöfe** – Wähle unter **B** die Haltestelle für eine Straße oder ein Gleis oder den Bahnhof für ein Gleis. Klicke neben die Strecke. Bei aktiver Ausrichtung richtet sich der Bahnsteig beim Einsetzen nach Richtung und Höhe der Strecke. Bei neu angebundenen Haltestellen und Bahnhöfen passt der Editor Position und Höhe nach einer Trassenänderung an. Gebundene Bahnhöfe lassen sich entlang der Trasse verschieben.

### Modulare Profile

Unter **L → Straße → Land** findest du Deutschland, Japan, Großbritannien, USA und Frankreich. Die Profile sind frei anpassbare Entwurfswerte. Japan und Großbritannien starten mit Linksverkehr. Lege unter **Verkehr & Markierungen** Fahrseite, Tempo, Linien, Pfeile, Zebrastreifen und Laternen fest. Die Simulation nutzt Tempo, Fahrseite und die verbundenen Straßen. Verkehrsregeln wie Ampelphasen, Abstände und Vorfahrt sind weiterhin offen.

Unter **Texturen & Profile** kannst du eigene JPG-, PNG- oder WebP-Dateien für Fahrbahn, Streifen, Zeichen, Zebrastreifen und straßenbegleitende Gehwege laden. Die längste Bildkante wird auf höchstens 768 Pixel verkleinert. Wähle für eine Gehwegtextur zusätzlich den Gehweg auf der gewünschten Seite. Pfeile und Zebrastreifen erscheinen an passenden Kreuzungsarmen. Verwende für Markierungen eine transparente Grafik. Speichere den Querschnitt und die Texturen über **Profile verwalten** als Projektvorlage. Klicke später auf den Vorlagennamen, um sie anzuwenden. Große Bilder können den lokalen Browserspeicher füllen. Sichere dann das gesamte Projekt mit Strg+S.

### Ufer und Bauplätze

Unter **U** kannst du mit „Abtragen“ Buchten einschneiden, mit „Land“ Küste hinzugewinnen und mit „Abflachen“ Übergänge verändern. Der Seepinsel schützt Straßen und Gleise samt Rändern. Der automatische Unterbau überbrückt tiefe Flussquerungen. Für eine durchgehende erhöhte Strecke wähle „Brücke“. Bei neuen Straßen und Gleisen kürzt der Editor ungeeignete Enden bis zum Land zurück oder verwirft eine ungültige Änderung. Stege dürfen ins Wasser führen.

Automatisch erzeugte Gebäude folgen ihrer Straße anhand ihrer Position entlang der Trasse. Ein Konflikttest mit gedrehtem Grundriss berücksichtigt auch benachbarte Straßen und Gleise. Bei Konflikten sucht der Editor einen freien Bauplatz. Unbenannte, automatisch gesetzte Objekte ohne Questverweis können entfallen, wenn kein Platz frei ist. Bei geschützten Objekten wird die Änderung dann zurückgesetzt. Mit Strg+Z lässt sich der gesamte Bearbeitungsschritt rückgängig machen. Ältere Projekte besitzen keine eindeutigen Straßenbindungen. Level Box leitet sie bei der ersten Übernahme anhand der Lage ab. Bewahre die Originaldatei auf.

## Architektur, Ausstattung und Questlinien

Im Generator legst du unter **Region & Architektur** die Voreinstellungen für die nächste Karte fest. Für Häuser, Hochhäuser und Läden kannst du den Baustil, ein Flach- oder Giebeldach und Fassadendetails einzeln wählen. Die Stile Modern, Alpin, Japan, Mediterran und Backstein steuern Materialfarben, Dächer und Fassadenteile. Im Straßenwerkzeug bestimmt **Bebauung** die bei Fertigstellung erzeugten Grundstücke. Unter **P** stehen außerdem Laterne, Bank, Schild und Felsen zur Verfügung.

Wähle ein Gebäude mit **V**, trage einen Namen ein und lege die Nutzung fest. Zur Auswahl stehen Kulisse, bewohnbares Gebäude, NPC-Gebäude, Geschäft, Questort und Infrastruktur. Bewohnbare und NPC-Gebäude stehen als Zuhause zur Verfügung. Kulissen sind als Tagesziel ausgeschlossen. Dialoge und Innenräume legst du in der Engine an.

Öffne **Questlinien** im Kartenmenü, im Generator oder beim Gebäude. Lege über **+** eine Questlinie an. Wähle für jeden Schritt einen Ort und füge ihn über das zweite **+** hinzu. Über den Pfeil verschiebst du einen Schritt, mit dem Kreuz entfernst du ihn. Ein Klick auf einen Schritt springt zum Objekt. Objekt-IDs bleiben bei der Bearbeitung erhalten. Speichere Questlinien mit der Projektdatei. Eine neu generierte Karte ist ein neuer Entwurf.

## Wege, Stufen und Grundstücke

- **Straßenrand** – Drücke **L**, wähle „Straße“ und stelle links und rechts unabhängig voneinander „Gehweg“, „Radweg“, „Rad + Gehweg“ oder „Keine“ ein. Die Seiten beziehen sich auf die Zeichenrichtung. Bei der Kombination liegt der Radweg direkt an der Fahrbahn. Mit **V** kannst du eine vorhandene Straße auswählen und nachrüsten. Begleitwege gehören zur Straße, folgen ihrem Gefälle und bewegen sich mit ihr. Bei Änderungen der Breite folgen zugeordnete Gebäude ihrem Straßenrand, soweit Platz ist.
- **Freie Wege** – Wähle unter **L** „Gehweg“ oder „Radweg“. Setze Punkte und bestätige mit Enter. Mit **V** kannst du nachträglich den Wegtyp und die Breite ändern. Die Ebene „Geh- & Radwege“ umfasst freie und straßenbegleitende Wege und wird beim GLB-Export separat ausgegeben.
- **Stufen** – Ein eigenständiger Gehweg bekommt ab 15 % Steigung oder Gefälle automatisch Stufen. Die Grenze ist von 5 bis 50 % einstellbar. 15 % entsprechen 1,5 m Höhenunterschied auf 10 m horizontaler Strecke. Der Editor wertet kurze Teilstücke einzeln aus. Im Höhenprofil markiert Orange die Treppen. Die Einstellung „Stufenlos“ erhält eine durchgehende Oberfläche, auch wenn sie sehr steil ist. Radwege bleiben immer stufenlos.
- **Manuelle Treppe** – Wähle bei einem Gehweg „Stufen → Treppe“. „Ende anheben“ fügt gleichmäßig über die Weglänge zusätzliche Höhe in Metern hinzu. Bei einer neu gezeichneten Treppe sind 3 m voreingestellt. Auf einem Hang kannst du den Wert auf 0 setzen, damit die Treppe dem Terrain folgt. Die Tritt- und Setzflächen sind Teil des 3D-Modells. Die Höhenkarte bleibt unverändert. Die Maße dienen dem Blockout. Ungewöhnlich steile Abschnitte und Übergänge sind in der Zielengine auf Begehbarkeit zu prüfen.
- **Gebäude & Parken** – Unter **J** findest du Parkplatz, Tankstelle und Konbini. Aktiviere „An Straße ausrichten“ und bewege die Maus in die Nähe der gewünschten Straßenseite. Die Vorschau berücksichtigt vorhandene Begleitwege. Der Editor bindet das Grundstück beim Einrasten an die Straße. Für freie Platzierung schalte die Option ab. In der Simulation nutzen Autos geeignete Stellflächen an freien Zufahrten zu Parkplätzen und Konbinis. Zu kleine, blockierte oder zu steile Zufahrten bleiben ungenutzt.

## Export

- **Unreal Engine (.levelbox.ue.json)** enthält alle Ebenen, Flächen mit Vertex-Farben, Strecken, Knoten sowie Objekt- und Anschlussdaten für das Level-Box-Plugin. Die Koordinaten sind in Zentimetern mit Z nach oben angegeben. Gebäude und Bäume werden als austauschbare Platzhalter übertragen.
- **3D-Modell (.glb)** enthält sichtbare Ebenen als getrennte, statische Dreiecksnetze. Eine glTF-Einheit entspricht einem Meter. Den Mittelpunkt bildet die Kartenmitte auf Meereshöhe. Farben liegen im Attribut COLOR_0. Geometrie kann am Rand leicht über die Terrainfläche hinausragen. Für reine Whiteboxes kannst du z. B. die Vegetation vor dem Export ausblenden.
- **Projektdatei (.levelbox.json)** erhält alle Ebenen, den Seed, die Höhen und die editierbaren Objekte. Auch ausgeblendete Elemente bleiben erhalten. Über das Kartenmenü lassen sich ältere Mapform-Projektdateien öffnen. Beim nächsten Speichern entsteht eine Level-Box-Datei.
- **Höhenkarte (.r16)** enthält nur die Geländeoberfläche für eine editierbare Unreal Landscape. Die Datei speichert bei einer Kachel 1009 × 1009 vorzeichenlose 16-Bit-Werte im Little-Endian-Format, zeilenweise von Nord nach Süd. Der Wert 32768 entspricht dem Wasserspiegel. Das Höhenraster wird linear auf das Zielformat interpoliert. Jede weitere Kachelspalte oder -zeile ergänzt 1008 Rasterwerte auf ihrer Achse.
- **Ansicht (.png)** speichert die aktuelle Kamera ohne Bedienoberfläche und Arbeitsraster.

### Unreal Engine

Für Unreal Engine 5.9 enthält [Unreal Studio](Unreal/UE59/README.md) das Editor-Plugin, Blueprints, PCG und Beispielinhalte. Das Panel bietet Generatorvorschau, Platzierungsmodi und eine lokale Verbindung zur Weboberfläche. Alternativ lässt sich eine .levelbox.ue.json am Karten-Actor importieren. Der [Quellstand für UE 5.5](Unreal/README.md) ist für ältere Projekte im Repository verfügbar.

Für ein statisches Modell öffne die GLB-Datei mit dem glTF-/Interchange-Import deiner Engine-Version. Falls die Flächen weiß erscheinen, verbinde im Material den RGB-Ausgang von Vertex Color mit Base Color. Für editierbares Gelände wähle im Landscape-Modus den Import aus einer Datei und gib die R16-Datei an. Verwende 1009 × 1009 Punkte, zum Beispiel 16 × 16 Komponenten mit je einem Abschnitt von 63 × 63 Quads. Setze Landscape Z auf Meereshöhe. Die Skalierung hängt von der gewählten Karte ab.

| Seitenlänge | Skalierung X und Y | Skalierung Z |
| --- | ---: | ---: |
| 500 m | 49,60317 | 100 |
| 1 km | 99,20635 | 200 |
| 2 km | 198,41270 | 400 |
| 4 km | 396,82540 | 800 |

Wenn du das Gelände per R16 aufbaust, blende die Geländeebene vor dem zusätzlichen GLB-Export aus. Prüfe bei der Kombination die Ausrichtung der Achsen, den Mittelpunkt und die Skalierung. Die Importvoreinstellungen unterscheiden sich je nach Engine-Version.

### Weitere Engines

GLB enthält statische Geometrie und die exportierten Lichtquellen. Prüfe Kollisionen und Navigation in deiner Zielengine. Eine native Godot-Integration ist in der [langfristigen Roadmap](ROADMAP.md) eingeordnet.

## Datenmodell und Entwicklung

`levelbox-1` verwendet auf der Startkachel den Bereich −500 bis +500 in X und Z. Benachbarte Kacheln liegen je 1.000 Einheiten weiter in X oder Z. Y ist die Höhe. Einheitsfaktor in Metern ist `settings.size / 1000`. Dieser Faktor skaliert das gesamte Modell einschließlich Straßen und Objekten. `heights` enthält 181 Zeilen mit jeweils 181 Höhenwerten pro Startkachel und 180 zusätzlichen Werten je weiterer Kachel in Zeilen von −Z nach +Z und innerhalb jeder Zeile von −X nach +X. `routes` enthält die Stützpunkte und Breiten der Strecken, `objects` die einzelnen Gebäude und Bäume. Winkel sind im Bogenmaß von +X in Richtung +Z angegeben. Seen sind Änderungen des Höhenfeldes. Sobald die Karte einen editierbaren Fluss enthält, speichert `ground` das Höhenfeld vor dem Flusseinschnitt. Seine Mittellinie und Breiten stehen als Route vom Typ `river` in `knots` und den daraus abgeleiteten `points`. `heights` enthält immer das fertige Gelände für die Anzeige und den Export.

Für die Entwicklung aus dem Quellcode mit Node.js 22.12+ oder 24 und npm arbeite im entpackten Ordner.

```sh
npm ci
npm run dev
```

Der lokale Server läuft auf Port 3000. `npm run build` prüft TypeScript und erstellt die Browser-Version im Ordner `dist`. `npm run portable` erzeugt die eigenständige HTML-Datei. `npm test` verwendet einen laufenden Server und Chromium unter `/usr/bin/chromium`. Die Umgebungsvariablen `URL` und `CHROMIUM` wählen andere Pfade. `tests/import.gd` prüft in Godot den GLB-Export der 1-km-Startfläche.

Weitere Browsertests laufen mit einem gestarteten Server über `npm run test:roads`, `npm run test:paths`, `npm run test:network`, `npm run test:studio`, `npm run test:landscape`, `npm run test:landforms` und `npm run test:people`. Für Stufen, Streckenknoten, Instanzierung und das Unreal-Datenformat gibt es auch Tests ohne Browser.

```sh
npm run test:model
npm run test:network-model
npm run test:grade-model
npm run test:studio-model
npm run test:landscape-model
npm run test:landforms-model
npm run test:people-model
```

Die wesentlichen Module sind `src/model.ts` für Erzeugung und Höhenfeld, `src/island.ts` für die Inseln, `src/tunnels.ts` für die Durchbrüche, `src/survey.ts` für die Tunnelachsen und Inselkonturen, `src/rivers.ts` für Flussbett und Ufer, `src/lanes.ts` für Spurverteilung, `src/paths.ts` für Höhenprofile und Treppen, `src/network.ts` für Strecken und Knoten, `src/geometry.ts` für die Geometrie, `src/access.ts` für Eingänge und Fußweganschlüsse, `src/people.ts` für die Wegsuche, `src/figure.ts` und `src/crowd.ts` für die Figuren und ihre Bewegung, `src/view.ts` für Darstellung und Vorschau sowie `src/files.ts`, `src/unreal.ts` und `src/heightmap.ts` für den Austausch mit Engines. Der Editor zeigt Bäume mit bis zu acht gemeinsam genutzten Baumgeometrien als Instanzen an. Beim GLB-Export werden sie für den statischen Import in einer Ebene zusammengefasst. Die Lizenzen von Three.js, Lucide und Inter sind in der portablen HTML-Datei enthalten.
