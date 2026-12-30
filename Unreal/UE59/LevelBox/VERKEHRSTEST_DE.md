# Level Box · Verkehrstest Lindenhafen

## Im Unreal-Editor starten

1. Im Projekt **Werkzeuge → Level Box Studio öffnen** wählen. Eine laufende Sitzung nach dem Sichern schließen und neu öffnen.
2. Links oben auf den Kartennamen klicken und **Lindenhafen testen** wählen. Das Studio bewahrt das eigene Projekt mit seiner Rückgängig-Historie im Speicher auf. Mit **Zurück zum Projekt** im selben Menü kehrst du zurück. Änderungen an der Testkarte bleiben nur bis zum Verlassen erhalten. Über **Projekt speichern** kannst du sie separat exportieren.

   Alternativ lässt sich `LevelBox/Examples/Lindenhafen.levelbox.json` mit **Projekt öffnen…** als regulärer Entwurf laden. Die Testkarte enthält einen zweigleisigen Bahnhof, eine Unterführung, Zugänge, Stellplätze, einen Bus- und einen Taxihalt, einen Bahnübergang und einen Küstenweg.
3. Im Personenmenü oben unter **Mitfahren** den **Bus** auswählen und auf die Strecke klicken. Die Simulation startet automatisch. Ein Klick wählt die nächstgelegene Linie. Die Kamera springt in das aktuell fahrende Fahrzeug.
4. Zum Platzieren im Unreal-Level **An Unreal senden** drücken und die Vorschau sowie das Ziel prüfen. Die Fahrten dienen der Prüfung im Studio. Das platzierte Level erhält keine eigenständige Verkehrssimulation.

Für den Offline-Test öffnet `LevelBox/Web/LevelBox-Verkehrstest.html` dieselbe Karte mit getrenntem automatischem Speicher. Zum Zurücksetzen die Beispielkarte über das Kartenmenü erneut laden.

## Steuerung

| Situation | Bedienung |
| --- | --- |
| Zu Fuß | WASD, Shift zum Sprinten, ziehen zum Umschauen. Bei laufender Simulation am wartenden Bus E zum Einsteigen drücken. |
| Bus | Mit WASD im Gang bewegen. H meldet den Haltewunsch an und verlängert die nächste Haltezeit um vier Sekunden. E steigt während des Halts aus. Der Bus bedient alle planmäßigen Halte. |
| Taxi | Im Personenmenü Taxi wählen, dann die Linie anklicken. Mit E an einem Halt aussteigen. |
| Auto und Fahrrad | Während der Fahrt mit 1, 2 und 3 zwischen Gehen, Fahrrad und Auto wechseln. W und S geben Gas oder bremsen bis zur Rückwärtsfahrt. A und D lenken. Leertaste bremst. R richtet den Blick aus. |
| Frei fliegen | WASD bewegt horizontal, Q und E ändern die Höhe. |
| Zur Karte | Esc verlässt die Testperspektive. |

## Kurven und Endpunkte

- Ein Klick setzt einen Anker. Halten und Ziehen formt die Kurve. Shift rastet in 45°-Schritten ein. Mit **Enter** oder **Linie abschließen** beendest du den Entwurf.
- Am ausgewählten Verlauf wechseln die Pfeile unten zwischen den Ankern. Das grüne Plus am Ende, **Start +** oder **Ende +** in der Leiste und **Enter** am aktiven Endpunkt öffnen das Anschlussmenü. Die kleinen Pluszeichen zwischen den Ankern fügen einen Punkt ein.
- **Rücktaste** entfernt beim Zeichnen den letzten Punkt und an einer ausgewählten Kurve den aktiven Anker. **Entf** entfernt die Auswahl. **Strg Z** nimmt den letzten Schritt zurück. Beim Glätten zwei Anker als Abschnittsgrenzen anklicken.
- Das Menü unterscheidet Verlängerungen, neue Anschlüsse und passende Gebäude. Bei Gleisen erklärt es fehlenden Platz für den Bahnhof oder für zusätzliche Weichen.
- Auf der rechten Seite bleiben die wichtigsten Maße sichtbar. **Bedienung** enthält die Hinweise zum gerade verwendeten Werkzeug.

## Eigene Karte

- Eine Straße auswählen und einen Bushalt oder Taxistand daran setzen. Am Bahnhof, Laden oder Konbini stehen die Optionen unter **Umfeld anlegen**. Ein Haltepunkt direkt am Gleis verwendet die Bahnhofswerkzeuge. Freie, ausreichend lange Straßenstücke abseits von Brücken und Kreuzungen eignen sich am besten.
- Auf einer längeren Straße ohne zwei geeignete Haltestellen ergänzt die Simulation temporäre Testhalte. Diese verändern die Projektdatei nicht. Die Linien nutzen verbundene Straßen. Für ein absichtlich geteiltes Netz gibt es getrennte Linien.
- Im Gehwegwerkzeug **Geländer** auf links, rechts oder beidseitig stellen. Die Richtung folgt der Zeichenrichtung. Shift sperrt Anker und Tangenten in Schritten von 45 Grad.
- Für Radwege **Hindernisse umfahren** einschalten. Die automatische Variante plant zwischen Klickpunkten. Gezogene Béziergriffe geben die Kurve manuell vor.
- Eine Buslinie ist eine automatisch geplante Hin- und Rückfahrt. Das Taxi fährt zwischen Halten. Schiffe nutzen freie gerade Wasserabschnitte. Komplexe Fahrpläne, Taxibestellungen, Hafenmanöver und vollständige Kollisionsvermeidung sind nicht enthalten.
