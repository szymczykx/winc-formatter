# Winc Formatter

Format 62 file types in Winc on macOS, including web files, Java, SQL and Python. The community edition requires Node.js 24.15+ on PATH. The standalone ZIP for Apple Silicon Macs includes Node.js. No JDK is needed for the default Java engine.

The plugin overrides auto-detected project formatters and language server formatting. Explicit commands take priority. To keep your previous tools, turn off **Use for Format Document** and invoke the plugin with ⌃⌥F.

| Action | Shortcut | Scope |
| --- | --- | --- |
| Format Document | ⌥⌘L | Winc’s selected formatter |
| Winc Formatter: Format Document | ⌃⌥F | Use this plugin directly |
| Winc Formatter: Fix Document | ⌃⌥⇧F | Available when fixers are enabled |
| Undo | ⌘Z | Revert the last edit |

Use the editor context menu or status bar for named files. Winc controls formatting on save. In Settings → Plugins → Winc Formatter you can enable basic text formatting and fixes separately. See the README for coverage and limitations.
