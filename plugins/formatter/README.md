# Winc Formatter

English · [简体中文](README.zh-CN.md)

Format local documents in [Winc](https://winc.si/) on macOS. Choose from 62 dedicated formatters and opt into basic text formatting for 67 additional languages. Use a shortcut, the editor menu, the status bar or format on save.

## Install

Enable Plugins under Settings → Modules in Winc 0.3.1030 or newer. Use one of these editions. Both share the plugin ID `iks.formatter`.

| Edition | Installation | Permission |
| --- | --- | --- |
| Community | Install [Node.js](https://nodejs.org/) 24.15 or newer on PATH. Search for Winc Formatter in Settings → Plugins → Browse. If unavailable, choose Add Plugin → Install from Git and enter the URL below. | Launch `node` |
| Standalone | On an Apple Silicon Mac, download `iks.formatter-0.2.4.zip` from [Releases](https://github.com/szymczykx/winc-formatter/releases). Choose Add Plugin and open the ZIP. | Launch the signed, bundled Node.js runtime via macOS `env` |

```text
https://github.com/szymczykx/winc-formatter.git
```

Enable Winc Formatter, review the requested permission, open a named local file and press **⌃⌥F**. Both editions include the formatting engines. The optional Eclipse JDT engine starts Java through Node.js and needs a local JDK 17 or newer. The plugin does not install software.

## Which formatter runs?

By default, Winc uses an explicit project or user command first. For languages handled by the plugin, **Winc Formatter takes precedence over auto-detected project tools and language server formatting** when no explicit command is set. This also affects format on save.

To keep using your existing formatter, turn off **Use for Format Document** in Settings → Plugins → Winc Formatter. Press **⌃⌥F** to invoke the plugin directly whenever you need it. The plugin uses its own engines and settings, so its output can differ from the project's usual style.

## Commands

| Command | Default keys | Use |
| --- | --- | --- |
| Format Document | ⌥⌘L | Use Winc’s selected formatter. Explicit project and user commands take priority. |
| Winc Formatter: Format Document | ⌃⌥F | Format the active buffer, including unsaved edits. |
| Winc Formatter: Format Text | ⌃⌥F | Apply basic text rules for other languages when enabled. |
| Winc Formatter: Fix Document | ⌃⌥⇧F | Apply the optional fixer to the document. |
| Undo | ⌘Z | Undo the previous edit. |

The editor context menu and status bar also expose formatting. Winc controls format on save and exclusions under Settings → Formatting. Shortcut presets and user bindings may override defaults.

## Coverage and settings

62 types have dedicated formatters. These include Prettier’s web and data formats, Svelte, Astro, PHP, Pug, XML, SVG, Java, SQL, Python, Go, Rust, Swift, C-family languages, Shell, TOML and others. See the [language table](README.zh-CN.md) for the complete list. JSON Lines preserves record boundaries.

SQL uses your explicit dialect first, then a filename such as `query.mysql.sql`, `query.tsql.sql`, `query.oracle.sql` or `query.pgsql.sql`, then syntax clues. MySQL hash comments, SQL Server batch separators (`GO`), variables and temporary tables, and Oracle bind parameters help distinguish shared operators such as `->>` and `=>`. SQLite numbered parameters such as `?2` and a mix of `?` and `:name` are detected. PostgreSQL dollar-quoted bodies and newlines separating adjacent string literals are protected. If a compact expression like `x<@y` is ambiguous, choose a dialect to format it.

The plugin checks the final replacement, including line endings and standalone `GO` batch boundaries, for changes to protected SQL tokens such as comments, operators, parameters and prefixed strings. It leaves the document unchanged if that check fails. It never executes SQL. ClickHouse keeps the original letter case even when uppercase or lowercase keywords are requested. Other dialects retry with the original case if the formatter appears to have changed an identifier.

For Rust, the native Format Document command uses the edition supplied by Winc for the project. The fallback is 2021. The direct plugin shortcut uses 2021 because Winc only expands `{rust-edition}` in native tool commands.

Java now uses bundled google-java-format by default, with four-space AOSP or two-space Google indentation. Choose Eclipse JDT to keep the 0.1.0 formatter and other indentation widths. The closest `.prettierignore` up to the Git root is honored. Project Prettier and EditorConfig overrides are off by default. Enable them only for trusted projects because script configurations and extra plugins may execute locally. Basic text formatting independently reads EditorConfig when enabled.

Two features are off by default. Basic formatting applies line endings, final newline and explicit EditorConfig trimming rules to 67 additional languages. Fixers repair mixed line endings and duplicate BOMs, with additional Biome safe fixes for JS, TS, TSX and CSS and three targeted Ruff rules for Python. When enabled, plugin fixes take precedence over automatic fixer detection. Explicit Winc fixer commands still take priority. The plugin shortcut calls its fixer directly. Review fixes before saving. Unusual dialects, remote workspaces, binary files and third-party language registrations are outside the tested scope.

## When formatting leaves a file unchanged

- SQL may be ambiguous. For example, text after `#>` can be part of a MySQL comment. A path or a FROM clause after the hash may itself be part of the comment. Choose PostgreSQL or use a matching filename such as `query.pgsql.sql` to format ambiguous path operators. If parsing fails, Winc receives no replacement.
- Outside SQL, dedicated formatters skip documents with mixed line endings because a line break might be part of a literal or here-document. Explicit fixes can still normalize line endings. Review the result before saving. Quoted multiline CSV and TSV records are left alone by basic formatting and fixes.
- The plugin keeps the input if it detects changes to protected YAML block values, Python strings, Sass or INI quoted values, SVG text, raw template blocks or Markdown and MDX code examples. It disables embedded language formatting for Markdown and JavaScript-family template strings. In components it checks that embedded template literals survive. Documents with nonempty data scripts such as `<script type="text/plain">` are left unchanged.
- Files with Ruby `__END__` data, PHP payloads or surrounding output, and C-family files defining stringification macros are left unchanged. The same applies to sectionless `.conf` files and to `.vbs` and `.bas`. Roslyn formats Visual Basic .NET `.vb` files.

These checks cover known cases. Review edits to mixed-language files and project-specific syntax.

## Build from source

Use an Apple Silicon Mac, the official macOS arm64 Node.js distribution (24.15 or later with LICENSE), npm, JDK 17+, Maven and Winc. Set WINC_BIN to override the CLI location.

```sh
npm ci
npm test
```

The tests build both distributions and run the commands from the extracted ZIPs with isolated home directories and PATHs. To prepare a release, run `npm run stage:registry` after testing. It copies the verified community build into `plugins/formatter/` and checks it byte for byte. Use `npm run stage:registry -- --check` to compare without writing. The standalone ZIP in `dist/` contains the additional runtime. Winc's pack command by itself misses lazy imports, WebAssembly assets and JDT libraries.

For development, load one plugin directory and set its native script path to `formatter.mjs` inside that directory. For the standalone build, also select `runtime/node`. Standard installations use the default paths.

## License and source

[Winc Formatter](https://github.com/szymczykx/winc-formatter) is licensed under [MIT](LICENSE). The bundled third-party components retain their respective licenses. See `LICENSES.txt` in the plugin directory, the original notices in the Java libraries and the runtime license in the standalone package.
