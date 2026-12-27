# Level Box Studio für Unreal Engine 5.9

Interne Ausgabe 0.11. Kopiere die Ordner Content, Plugins und LevelBox aus diesem Verzeichnis neben die .uproject deines UE-5.9-Projekts. Aktiviere Level Box Studio, Python Editor Script Plugin, Editor Scripting Utilities, PCG und Procedural Mesh Component. Für Generator und Studio sind Node.js ab 20 im PATH und ein WebGL-fähiger Browser vorgesehen.

1. Im Editor **Werkzeuge → Level Box | Generator & Werkzeuge** öffnen.
2. Rechts die Vorschau prüfen und **Neues Level**, **Im Level** oder **Ersetzen** wählen.
3. Über **Studio öffnen** den Entwurf im Browser bearbeiten. **An Unreal senden** übernimmt ihn in die Vorschau. Die Platzierung erfolgt im Editor.
4. Zum Einstieg die Beispielkarte /Game/LevelBox/Maps/L_LB_Harbour oder ein neues leeres Level verwenden. Eine .levelbox.ue.json lässt sich am Karten-Actor im Feld Source File auswählen. Danach **Werkzeuge → Level Box | Import / Reimport** aufrufen.

Bei fehlendem Menü prüfe, ob das Editor-Plugin und Python-Startskripte aktiviert sind. Alternativ kannst du das Skript Plugins/LevelBoxStudio/Content/Python/init_unreal.py im Editor ausführen.

Die Werkzeuge für Straßen, Flüsse, Stege, Quests und Kacheln werden im Studio bedient. Unreal importiert die resultierende Geometrie und erzeugt beim Import die exportierten Laternen. Über **Werkzeuge → Laternen** lässt sich deren Intensität im Editor umschalten. Native Quest- und Verkehrssimulation bleiben Teil des jeweiligen Spielprojekts.

Vor der Fab-Freigabe stehen Installations-, Cook- und Lasttests in unabhängigen Projekten aus. Bereits vorhandene Editorprojekte vor dem Zusammenführen sichern.
