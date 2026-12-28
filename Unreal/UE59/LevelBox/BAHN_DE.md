## Züge und Bahnhöfe

Zum Ausprobieren die eigene Karte mit Strg+S sichern, im Kartenmenü **Öffnen** wählen und `Lindenthal.levelbox.json` laden. **Simulation** startet die Regionalbahn. Mit dem Fadenkreuz folgt die Kamera dem Zug. Die Taste **1×** schaltet die Bahnvorschau auf 2× und 4×. Verschieben der Kamera beendet das Folgen.

1. Unter **B → Gleise** Zugtempo, Wagenzahl und Gleise einstellen. Auf der Karte Anker setzen, zum Biegen ziehen und mit Enter abschließen. Für einen Ring den letzten Punkt am ersten einrasten lassen.
2. **Bahnhof** wählen und neben die Trasse klicken. Bei mehreren Gleisen wird das äußere Gleis auf dieser Seite bedient. Für einen weiteren Bahnsteig auf der Gegenseite erneut platzieren. Auf einer freien Strecke mit Platz an beiden Enden gibt es die Aktion **Zwei Endbahnhöfe anlegen**.
3. Über den Namen auf der Karte oder den Eintrag im Bahnwerkzeug einen Bahnhof wählen. Namen und Aufenthalt anpassen, den Bahnhof am Gleis entlangziehen oder die Bahnsteigseite wechseln. 0 Sekunden bedeuten Durchfahrt. Ältere freistehende Bahnhöfe über **An nächstes Gleis setzen** verbinden.
4. Über **Simulation** fahren die Züge auch ohne Straßen. Die Vorschau setzt einen Zug je zusammenhängendem Fahrweg ein. Am Ende wird der Führerstand gewechselt. An Weichen werden befahrbare Abzweige abwechselnd genutzt. Die Gleiskreuzung bleibt bis zum letzten Wagen reserviert. Sehr kurze Strecken begrenzen die Wagenzahl. Die Vorschau ist für die Streckenplanung gedacht. Fahrpläne, Fahrgastwechsel und ein vollständiges Stellwerk sind nicht enthalten.

Projektdateien speichern die Bahnparameter. GLB enthält statische Bahnhöfe. Der Unreal-Export enthält Bahnhofgeometrie, Bahnsteigzuordnung, Haltedauer und Zugdaten. In UE 5.9 hat ein eigenes Stationsmesh Vorrang vor der generierten Geometrie. Die Zugbewegung läuft im Webeditor und in der über Unreal geöffneten Studio-Sitzung. Eine native Zugsteuerung im Spiel gehört nicht zum Import.



## Nordhafen

[Beispielprojekt](Examples/Nordhafen.levelbox.json) über das Kartenmenü öffnen. Den bisherigen Entwurf vorher mit Strg+S sichern.

Ein Bahnhof folgt seinem Gleis. Bei einer engen Kurve kürzt sich der Bahnsteig. Wenn der Platz nicht reicht, wird die Änderung abgelehnt. Wähle im Bahnhof unter **Bahnhofsgleise** bis zu drei zusätzliche Gleise. Dafür braucht die Trasse freie Fläche gegenüber dem Gebäude und Platz für die Weichen vor und hinter dem Halt. An kurzen Endbahnhöfen funktioniert das nicht.

Unter **Weitere Strecken** kannst du benachbarte Linien zum gemeinsamen Halt hinzufügen. Zusätzliche Bahnsteige werden über Treppen und eine Fußgängerbrücke verbunden. Der gemeinsame Halt ist ein Umstieg. Züge wechseln die Strecke nur über eine Gleisverbindung. **Umfeld anlegen** ergänzt Zuweg mit automatischen Stufen, Parkplatz oder Bushalt an geeigneten Stellen. Ein von Hand veränderter Zuweg wird unabhängig vom Gebäude bearbeitet.
