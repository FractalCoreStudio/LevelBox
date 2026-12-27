"""Menu registration for the Level Box project kit (UE 5.9)."""
from pathlib import Path
import sys
import unreal as u


def register_level_box():
    project=Path(u.Paths.convert_relative_path_to_full(u.Paths.project_dir()))
    modules=project/'Content/Python'
    if not (modules/'levelbox_panel.py').is_file() or not (project/'Content/LevelBox/Editor/EUW_LevelBox.uasset').is_file():
        u.log_warning('Level Box | Kit fehlt. Content und LevelBox aus demselben Paket im Projekt installieren.')
        return
    if str(modules) not in sys.path:
        sys.path.append(str(modules))
    import levelbox_editor
    levelbox_editor.install()
    menus=u.ToolMenus.get()
    path='LevelEditor.MainMenu.Tools'
    key='LevelBox_OpenStudio'
    menus.remove_entry(path,'LevelBox',key)
    entry=u.ToolMenuEntry(name=key,type=u.MultiBlockType.MENU_ENTRY)
    entry.set_label('Level Box | Level im Studio bearbeiten')
    entry.set_tool_tip('Öffnet das Originalprojekt der Auswahl mit allen Webwerkzeugen im lokalen Browser.')
    entry.set_string_command(u.ToolMenuStringCommandType.PYTHON,'','import levelbox_panel; levelbox_panel.open_studio()')
    menus.extend_menu(path).add_menu_entry('LevelBox',entry)
    menus.refresh_all_widgets()


register_level_box()
