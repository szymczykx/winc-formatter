# Winc Formatter

[English](README.md) · 简体中文

在 macOS、Windows 和 Linux 的 Winc 中格式化当前文档。提供 62 种专用格式化和 67 种可选的基础排版，支持快捷键、右键菜单、状态栏和保存时格式化。手动操作会保留未保存的编辑，可撤销。SQL 仅做文本排版，不连接数据库。

## 安装与升级

使用 Winc 0.3.1030 或兼容版本。在「设置 → 模块」开启「插件」，再在「设置 → 插件」中选择一种安装方式。

| 版本 | 安装方法 | 所需程序与权限 |
| --- | --- | --- |
| 社区版 | 在「浏览」中搜索 Winc Formatter。找不到时，在「添加插件 → 从 Git 地址安装」输入下方仓库地址 | 安装 [Node.js](https://nodejs.org/) 24.15 或更高版本，允许启动 `node` |
| 内置运行环境版 | 从 [GitHub Releases](https://github.com/szymczykx/winc-formatter/releases) 下载对应系统和架构的 ZIP，在「添加插件」中选择它 | macOS 和 Linux 允许 `env` 启动内置 Node.js。Windows 需授予 `process` 权限以按路径启动 `node.exe` |

```text
https://github.com/szymczykx/winc-formatter.git
```

两个版本的插件 ID 都是 `iks.formatter`，使用其中一个即可。切换来源时请核对替换提示和权限。启用后，打开一个已命名的本地文件，按 **Ctrl+Alt+F**。在「设置 → 格式化」中可核对当前语言下是否显示「来自 Winc Formatter」。

## 启用后会使用哪个格式化工具

默认开启「接入『格式化文档』」。对插件接管的语言，Winc 优先使用项目或用户在设置里显式指定的格式化命令。没有显式命令时，**Winc Formatter 会取代自动检测到的项目格式化工具和语言服务器的格式化功能**，包括保存时格式化。

想继续使用原有工具时，在「设置 → 插件 → Winc Formatter」关闭「接入『格式化文档』」。仍可按 **Ctrl+Alt+F** 单独调用插件。这个快捷键直接运行插件，不受 Winc 的工具选择影响。

## 所需程序

插件自带排版引擎，不会自动下载软件。社区版需要 Winc 能在 PATH 中找到 `node`，在终端用 `node -v` 检查版本。两个版本默认都无需另装 Prettier、google-java-format 或 JDK。希望沿用 0.1.0 的 Java 风格时，可在插件设置中选择 Eclipse JDT，此时 Node.js 会启动本机的 Java，需 JDK 17 或更高版本。

## 命令与快捷键

| 命令 | 默认快捷键 | 作用 |
| --- | --- | --- |
| 格式化文档 | Ctrl+Alt+L / ⌥⌘L | 使用 Winc 当前选择的格式化工具。项目或用户明确指定的命令优先 |
| Winc Formatter：格式化当前文档 | Ctrl+Alt+F | 对支持的代码、模板和配置文件直接调用插件 |
| Winc Formatter：基础文本排版 | Ctrl+Alt+F | 对其他类型处理换行和文件末尾，仅在开启基础排版时出现 |
| Winc Formatter：修复当前文档 | Ctrl+Alt+Shift+F | 应用独立的修复规则，仅在开启修复工具时出现 |
| 撤销 | Ctrl+Z / ⌘Z | 撤销上一次编辑 |

Mac 上 Alt 对应 Option。快捷键可在「设置 → 快捷键」搜索 Winc Formatter 后调整。原生快捷键以当前键位方案为准。右键菜单和状态栏提供手动格式化入口。保存时格式化和排除语言在「设置 → 格式化」中设置。

## 专用格式化

下面 62 种类型默认接入「格式化文档」。语言名称与扩展名并非一一对应。例如 JSX 归入 JavaScript，JSONC、JSON5、JSON Lines 归入 JSON。

| 类型 | 处理方式 |
| --- | --- |
| JavaScript、TypeScript、TSX、Angular、Vue、HTML、Handlebars、CSS、SCSS、Less、JSON、Markdown、MDX、YAML、GraphQL | Prettier 3，覆盖 JSX、Flow、Glimmer、MJML、PostCSS 等。JSON Lines 保留一行一条记录 |
| Astro、Svelte、PHP、Pug、Liquid、Jinja、Nunjucks、Nginx、LaTeX、Solidity、Prisma、GLSL | 预装的 Prettier 扩展 |
| XML、SVG | XML 插件，默认保留文本节点空白，适用于 pom.xml 和 MyBatis 映射文件 |
| WXML、WXS、WXSS | 分别按 HTML、JavaScript、CSS 兼容语法处理 |
| Java | 默认 4 空格 AOSP，可换 2 空格 Google。保留未使用的 import。Eclipse JDT 可选 1 到 8 空格 |
| SQL | sql-formatter。支持手选 PostgreSQL、MySQL、Oracle 查询（plsql）、SQLite、SQL Server 等方言 |
| C、C++、Objective-C、Objective-C++、C#、Protobuf、Verilog | clang-format，默认 LLVM 风格，不重排 include |
| Python、Go、Shell、Lua、TOML、Zig、Dart | 内置 Ruff、gofmt、shfmt、Lua 格式化器、Taplo、Zig 和 Dart 格式化器 |
| Rust | 原生格式化使用 Winc 根据项目解析的 Rust edition，无法确定时使用 2021。Ctrl+Alt+F 直接调用插件时固定使用 2021 |
| Kotlin、Ruby、Swift | 内置 WebAssembly 引擎 |
| Dockerfile、F#、INI、KDL、Typst、Nix、Visual Basic | dprint 插件，包括 Fantomas 和 Roslyn |
| Sass、Clojure、Properties | Sass Formatter、Standard Clojure Style 和 Java 属性分隔符排版。Properties 保留续行、注释与值里的空白 |

## 基础排版的完整列表

在「设置 → 插件 → Winc Formatter」打开「为其他语言启用基础排版」后，下列 67 种类型可使用原生格式化或 Ctrl+Alt+F。插件只处理换行、文件末尾和项目明确指定的行尾空格，保留原有缩进和代码布局。

| 首字母 | Winc 语言名称 |
| --- | --- |
| A–C | Ada、ANTLR、Apache、ArkTS、AsciiDoc、ASL、Assembly、AWK、Batch、Caddyfile、Cangjie、CMake、CODEOWNERS、Common Lisp、CSV、CUE |
| D–G | D、Device Tree、Diff、Dotenv、Elixir、Elm、Erlang、Fish、Fortran、GDScript、Git Attributes、Gleam、Groovy |
| H–L | Haskell、HCL、HLSL、HTTP、Ignore、Jai、jq、Julia、Justfile、Lean、LLVM IR、Log |
| M–P | Makefile、MATLAB、Mermaid、Meson、MoonBit、Nim、Nushell、OCaml、Odin、Pascal、Perl、PowerShell、Prolog |
| R–W | R、reStructuredText、Scala、Scheme、SPARQL、Tcl、Thrift、TSV、Vala、VHDL、Vim Script、WebAssembly Text、WGSL |

## 常用设置

在「设置 → 插件 → Winc Formatter」修改。通用缩进默认 2 空格，建议行宽默认 120。部分引擎有自己的固定样式。JavaScript 默认双引号和分号。

- **项目规则**　默认关闭「信任并使用项目 Prettier 配置」。开启后会读取 Prettier 配置和 `.editorconfig`，并可能在本机执行项目脚本和第三方扩展。仅在信任的项目中开启。无论开关状态如何，插件都遵循从文件目录到 Git 根目录之间最近的 `.prettierignore`。
- **SQL 方言**　优先使用手选方言。自动模式先看文件名（如 `query.mysql.sql`、`query.tsql.sql`、`query.oracle.sql`、`query.pgsql.sql`），再看语法。遇到 `->>`、`=>` 等共用运算符时，会结合 MySQL 的 `#` 注释、SQL Server 的 `GO` 批次分隔符、变量和临时表、Oracle 的绑定参数判断。识别 SQLite 的 `?2` 和 `?` 与 `:name` 混用，保护 PostgreSQL 美元引号内的正文和相邻字符串间的换行。仅凭 `x<@y` 无法区分包含运算和变量比较，此时保留原文，可手选方言。若检测到注释、运算符、变量或带前缀的字符串等被破坏，整份文档保持原样。
- **基础排版**　默认关闭。只有 `.editorconfig` 明确要求时才会去掉行尾空格。补丁上下文、表格字段和 Makefile 制表符可能有意义，启用前请核对项目规则。
- **修复工具**　默认关闭。启用后为所有已列类型修复重复 UTF-8 BOM 和混用的换行。JS、TS、TSX、CSS 另用 Biome 的安全修复，Python 仅处理多重导入、冗余分号和无占位符的 f 字符串。修复可能改变代码，建议先按 Ctrl+Alt+Shift+F 检查结果。启用后插件会接管受支持语言的自动修复工具。Winc 显式指定的修复命令仍优先，Ctrl+Alt+Shift+F 始终直接调用插件。

## 哪些情况会保留原文

- **SQL**　例如行内的 `#>` 可能是 PostgreSQL 运算符，也可能是 MySQL 注释。自动识别时，单凭 `#>>` 后的路径或 `FROM` 无法消除歧义，会保留原文。可手选 PostgreSQL 或用 `.pgsql.sql` 文件名。插件检查最终换行处理后的文本，确保 `GO` 批次分隔符保持独立行，防止字段被并入注释或注释变成可执行语句。为保护列名和表名，ClickHouse 始终保留原始大小写，其他方言检测到疑似标识符被改写时会按原大小写重新排版。
- **混合换行**　除 SQL 外，专用格式化发现同一文档混用 LF、CRLF 或 CR 时会保留原文，防止改变多行字符串或 heredoc。主动调用修复仍可统一换行，请在保存前检查。CSV 和 TSV 存在带引号的跨行字段时，基础排版和修复都保留原文。
- **文本内容**　若检测到 YAML 文本块、Python 字符串、Sass 或 INI 引号内容、SVG 文字、模板原始块、Markdown 和 MDX 代码块的内容发生变化，会放弃本次排版。Markdown 和 JS 系列模板字符串关闭内嵌语言排版，组件内嵌脚本也会核对模板字面量。含非空数据脚本（如 `<script type="text/plain">`）的文档会保留原文。
- **特殊文件**　含 `__END__` 数据的 Ruby、含数据尾段或脚本外输出的 PHP、定义字符串化宏的 C 系列文件、没有节名的 `.conf` 文件会保持原样。Roslyn 处理 Visual Basic .NET 的 `.vb` 文件，`.vbs`、`.bas` 保留原文。

## 排查

- Ctrl+Alt+F 可用但原生格式化没有调用插件时，检查「接入『格式化文档』」和该语言的显式命令。
- SQL 仍提示 `Unexpected "$$"` 时，确认版本至少为 0.2.0，且 SQL 方言为「自动识别」或 `postgresql`。
- JDT 启动失败时选择包含 `bin/java` 的 JDK 目录，或改用内置引擎。JDT 仍按 Java 21 语法排版。
- 便携版或自定义安装目录请在插件设置中选择实际的 `formatter.mjs`。内置版还需选择 `runtime/` 下的 Node.js。

## 已知限制

适用于本地工作区。未覆盖远程主机、其他插件动态新增的语言或任意二进制文件。Winc 一个语言分类下可能有多种语法，例如 Shell 中的 zsh 扩展、Python 分类下的 Starlark、Visual Basic 分类下的 VBScript 不保证兼容。遇到解析错误时不提交替换内容。插件使用自身的引擎和设置，输出可能与项目原先使用的工具不同。

## 许可证与源码

[Winc Formatter](https://github.com/szymczykx/winc-formatter) 的原创代码采用 [MIT 许可证](LICENSE)。随包引擎和依赖沿用各自的许可，详见插件目录中的 `LICENSES.txt` 和对应组件的声明。
