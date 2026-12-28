# Winc Formatter

Format 62 file types in Winc on macOS, Windows and Linux, including web files, Java, SQL and Python. The community edition requires Node.js 24.15+ on PATH. Choose the standalone ZIP for your OS and CPU to use bundled Node.js. No JDK is needed for the default Java engine.

The plugin overrides auto-detected project formatters and language server formatting. Explicit commands take priority. To keep your previous tools, turn off **Use for Format Document** and invoke the plugin with Ctrl+Alt+F.

| Action | Shortcut | Scope |
| --- | --- | --- |
| Format Document | Ctrl+Alt+L / ⌥⌘L | Winc’s selected formatter |
| Winc Formatter: Format Document | Ctrl+Alt+F | Use this plugin directly |
| Winc Formatter: Fix Document | Ctrl+Alt+Shift+F | Available when fixers are enabled |
| Undo | Ctrl+Z / ⌘Z | Revert the last edit |

Use the editor context menu or status bar for named files. Winc controls formatting on save. In Settings → Plugins → Winc Formatter you can enable basic text formatting and fixes separately. See the README for coverage and limitations.
