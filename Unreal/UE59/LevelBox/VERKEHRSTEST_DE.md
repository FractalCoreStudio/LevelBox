# Level Box · Verkehrstest Lindenhafen

## Im Unreal-Editor starten

1. Im Projekt **Werkzeuge → Level Box Studio öffnen** wählen. Eine laufende Sitzung nach dem Sichern schließen und neu öffnen.
2. Links oben auf den Kartennamen klicken und **Lindenhafen testen** wählen. Das Studio bewahrt das eigene Projekt mit seiner Rückgängig-Historie im Speicher auf. Mit **Zurück zum Projekt** im selben Menü kehrst du zurück. Änderungen an der Testkarte bleiben nur bis zum Verlassen erhalten. Über **Projekt speichern** kannst du sie separat exportieren.

   Alternativ lässt sich `LevelBox/Examples/Lindenhafen.levelbox.json` mit **Projekt öffnen…** als regulärer Entwurf laden. Die Testkarte enthält einen zweigleisigen Bahnhof, eine Unterführung, Zugänge, Stellplätze, einen Bus- und einen Taxihalt, einen Bahnübergang und einen Küstenweg.
3. Im Personenmenü oben unter **Mitfahren** den **Bus** auswählen und auf die Strecke klicken. Die Simulation startet automatisch. Ein Klick wählt die nächstgelegene Linie. Die Kamera springt in das aktuell fahrende Fahrzeug.
4. Zum Platzieren im Unreal-Level **An Unreal senden** drücken und die Vorschau sowie das Ziel prüfen. Die Fahrten dienen der Prüfung im Studio. Das platzierte Level erhält keine eigenständige Verkehrssimulation.

Für den Offline-Test öffne `LevelBox/Generator/LevelBoxStudio.html` und wähle im Kartenmenü **Lindenhafen testen**.

## Drei Stellen für den Verkehrstest

1. **Uferstraße**. In der 3D-Ansicht die Simulation starten und auf den Parkplatz und den Konbini zoomen. Autos biegen von der äußeren Spur ab, parken und warten bei der Rückkehr auf eine Lücke. Am Konbini geht eine Person zur Tür, bleibt kurz im Laden und trägt beim Rückweg eine Tüte. Pro Zufahrt läuft ein Vorgang gleichzeitig. Die Vorschau simuliert den Einkauf ohne Warenbestand oder Bezahlung.
2. **Uferstraße und Ring**. Dem Radweg durch die Kurve folgen. Die markierte Querung führt auf die andere Straßenseite. Am Bahnübergang den durchgehenden Schienenkopf und die sich schließenden Schranken prüfen.
3. **Bahnhof**. Den Bahnhof auswählen und **Am Bahnsteig warten** wählen. An der offenen Tür mit **E** einsteigen. Alternativ über **Mitfahren → Zug** direkt im Wagen starten. Beim nächsten Halt aussteigen und am Bahnsteig wieder einsteigen.

## Steuerung

| Situation | Bedienung |
| --- | --- |
| Zu Fuß | WASD, Shift zum Sprinten, ziehen zum Umschauen. Bei laufender Simulation am wartenden Bus E zum Einsteigen drücken. |
| Bus | Mit WASD im Gang bewegen. F setzt dich hin oder lässt dich aufstehen. Die Türen öffnen und schließen automatisch. H meldet den Haltewunsch an und verlängert die nächste Haltezeit um vier Sekunden. E steigt während des Halts aus. Der Bus bedient alle planmäßigen Halte. |
| Taxi | Im Personenmenü Taxi wählen, dann die Linie anklicken. Mit E an einem Halt aussteigen. |
| Zug als Fahrgast | WASD bewegt dich im Gang. F setzt dich hin oder lässt dich aufstehen. E steigt bei geöffneter Tür am Bahnsteig ein oder aus. |
| Zug selbst fahren | W und S regeln die Fahrt. Die Leertaste bremst. Mit der Maus den Blick ziehen, mit R zurücksetzen. |
| Auto und Fahrrad | Während der Fahrt mit 1, 2 und 3 zwischen Gehen, Fahrrad und Auto wechseln. W und S geben Gas oder bremsen bis zur Rückwärtsfahrt. A und D lenken. Leertaste bremst. R richtet den Blick aus. |
| Schiff | Im Personenmenü **Schiff** wählen und auf freie Wasserfläche klicken. Mit W und S die Fahrt regeln, mit A und D steuern. |
| Frei fliegen | WASD bewegt horizontal, auch bei gedrückter rechter Maustaste. Q und E ändern die Höhe. |
| Zur Karte | Esc verlässt die Testperspektive. |

## Kurven und Endpunkte

- Ein Klick setzt einen Anker. Halten und Ziehen formt die Kurve. Shift rastet in 45°-Schritten ein. Mit **Enter** oder **Linie abschließen** beendest du den Entwurf.
- Am ausgewählten Verlauf wechseln die Pfeile unten zwischen den Ankern. Das grüne Plus am Ende, **Start +** oder **Ende +** in der Leiste und **Enter** am aktiven Endpunkt öffnen das Anschlussmenü. Die kleinen Pluszeichen zwischen den Ankern fügen einen Punkt ein.
- **Rücktaste** entfernt beim Zeichnen den letzten Punkt und an einer ausgewählten Kurve den aktiven Anker. **Entf** entfernt die Auswahl. **Strg Z** nimmt den letzten Schritt zurück. Beim Glätten zwei Anker als Abschnittsgrenzen anklicken.
- Das Menü unterscheidet Verlängerungen, neue Anschlüsse und passende Gebäude. Bei Gleisen erklärt es fehlenden Platz für den Bahnhof oder für zusätzliche Weichen.
- Auf der rechten Seite bleiben die wichtigsten Maße sichtbar. Das runde Infosymbol öffnet den Hinweis zur jeweiligen Einstellung.

## Eigene Karte

- Eine Straße auswählen und einen Bushalt oder Taxistand daran setzen. Am Bahnhof, Laden oder Konbini stehen die Optionen unter **Umfeld anlegen**. Ein Haltepunkt direkt am Gleis verwendet die Bahnhofswerkzeuge. Freie, ausreichend lange Straßenstücke abseits von Brücken und Kreuzungen eignen sich am besten.
- Auf einer längeren Straße ohne zwei geeignete Haltestellen ergänzt die Simulation temporäre Testhalte. Diese verändern die Projektdatei nicht. Die Linien nutzen verbundene Straßen. Für ein absichtlich geteiltes Netz gibt es getrennte Linien.
- Im Gehwegwerkzeug **Geländer** auf links, rechts oder beidseitig stellen. Die Richtung folgt der Zeichenrichtung. Shift sperrt Anker und Tangenten in Schritten von 45 Grad.
- Für Radwege **Hindernisse umfahren** einschalten. Die automatische Variante plant zwischen Klickpunkten. Gezogene Béziergriffe geben die Kurve manuell vor.
- Im Personenmenü **Buslinien** öffnen. Eine Linie benennen und die Halte für die Hinfahrt in der gewünschten Reihenfolge hinzufügen. Neben gesetzten Bushalten sind auch Bahnhöfe und Konbinis verfügbar. Die Pfeile verschieben einen Halt. **Richtung tauschen** kehrt die Reihenfolge um. Die Rückfahrt entsteht automatisch. **Linien übernehmen** prüft die Verbindung vor dem Speichern. Lösche alle eigenen Linien und übernimm die Automatik, um zum Ausgangsverhalten zurückzukehren.
- Straßen- oder Gleisenden lassen sich mit **Tunnel → Bézier** verbinden. Wähle den passenden Innenraum und aktiviere die automatische Verbindung. Setze die Portale am Ende einer passenden Strecke und ziehe dazwischen die Kurvengriffe.

## Küsten und Detailmodus

- Unter **Gewässer → Strand** den Modus **Bézier** oder **Pinsel** wählen. An der Küste mindestens zwei Anker setzen und mit Enter übernehmen. Später einen Punkt auswählen. Der gelbe Griff steuert die Breite an Land, der blaue die Flachwasserzone. **Wassertiefe** verändert den Meeresboden. Mit **Profil auf alle Punkte anwenden** erhält der ganze Verlauf dieselben Maße.
- **Palmen am Strand** verteilt Palmen entlang der Kurve. Für einzelne Bäume unter **Baumarten** die Palmen wählen. Bei neuen Inseln ist **Bewuchs → Palmen** voreingestellt. Beim Unreal-Export ist der Slot `palm` austauschbar. Wenn das Dreieckslimit für weitere Palmen erreicht ist, greift das Standard-Baummodell.
- **Detailmodus** neben dem Kartennamen öffnet den lokalen Editor. Einen Bereich wählen, ein Geschäft einrichten, Ausstattung platzieren und die Stationen einer Quest ordnen. Für einen Verkäufer braucht es ein erreichbares Wohnhaus. Das Werkzeug meldet fehlende Zugänge.

## Grenzen dieser Testversion

Die Simulation verwendet vereinfachte Kollisionen und Bremswege. Bei großen Karten begrenzt das Höhenraster, wie schmal ein sichtbarer Strand sein kann. Die Schifffahrt berücksichtigt Ufer, Inseln, Stege und Tiefgang. Brücken gelten vorsichtshalber als gesperrt. Schiffe weichen einander noch nicht dynamisch aus. Es gibt keine Fahrplantakte, Taxibestellungen oder Hafenmanöver. Der Detailmodus prüft Orte und Laufwege. Ein vollständiges Questskript für das fertige Spiel entsteht daraus noch nicht.
