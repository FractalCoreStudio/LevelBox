# Level Box Studio · UE 5.9 · 0.12 Preview 2

[Bedienung, Änderungen und Prüfstand](LevelBox/STUDIO_UPDATE_DE.md) · [Installation](LevelBox/README_DE.md) · [Unreal-Implementierungsplan](LevelBox/UNREAL_IMPLEMENTIERUNGSPLAN_DE.md)

Diese interne Windows-Vorschau enthält das Editor-Plugin, Projektinhalte und den Generator. Vorhandene Projekte vor dem Zusammenführen sichern. Für einen unabhängigen Test zuerst ein separates UE-5.9-Projekt verwenden.

1. Content, Plugins und LevelBox neben die .uproject kopieren. Die Unreal-Inhalte unter /Game/LevelBox belassen. Node.js ab 20 im PATH bereitstellen.
2. Level Box Studio, Python Editor Script Plugin, Editor Scripting Utilities, Web Browser Widget, PCG und Procedural Mesh Component aktivieren. Den Editor neu starten.
3. **Werkzeuge → Level Box Studio öffnen**. Im andockbaren Tab eine Karte gestalten und **An Unreal senden** drücken. Die Werkzeuge laufen in Unreal.
4. **Vorschau im Level** zeigt den Umriss und die Routen. Danach **Im Level platzieren**, **Karte aktualisieren** oder **Neues Level erstellen** wählen. Eigene Meshes und Materialien können am Karten-Actor zugewiesen werden.
5. Im Kartenmenü **Lindenhafen testen** wählen. Die [Testfahrt](LevelBox/VERKEHRSTEST_DE.md) nutzt eine getrennte Sitzung im Studio. Das platzierte Level enthält keine laufende Verkehrssimulation.
6. Als Beispiel enthält das Paket /Game/LevelBox/Maps/L_LB_Harbour. Weitere Entwürfe liegen unter LevelBox/Examples.

**Hinweis zu Strg+Z nach einer Aktualisierung** · Falls Flächen fehlen, im Studio **Geometrie wiederherstellen** oder die zurückgeholte Karte mit **Werkzeuge → Level Box | Import / Reimport** erneut aufbauen. Erst danach das Level speichern.

Die Abnahme für Fab, Installation in Fremdprojekten, Cook und Packaging steht aus.
