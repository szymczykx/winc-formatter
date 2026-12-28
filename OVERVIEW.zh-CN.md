# Winc Formatter

在 macOS、Windows 和 Linux 上格式化前端、Java、SQL、Python 等文件。社区版需要 Node.js 24.15 或更高版本，内置版请选择对应系统和架构的 ZIP。默认 Java 引擎无需 JDK。

启用后，插件会取代自动检测的项目格式化工具和语言服务器的格式化。显式指定的命令仍优先。要保留原来的工具，可关闭「接入『格式化文档』」，按 Ctrl+Alt+F 单独使用插件。

## 常用操作

| 操作 | 默认快捷键 | 作用 |
| --- | --- | --- |
| 格式化文档 | Ctrl+Alt+L / ⌥⌘L | 使用 Winc 为当前语言选中的工具 |
| Winc Formatter：格式化当前文档 | Ctrl+Alt+F | 直接使用本插件，保留未保存的编辑 |
| Winc Formatter：修复当前文档 | Ctrl+Alt+Shift+F | 仅在开启「启用修复工具」后可用 |
| 撤销 | Ctrl+Z / ⌘Z | 撤销上一次编辑 |

也可以点击状态栏的格式化图标，或在编辑区右键选择命令。保存时格式化由「设置 → 格式化」控制。

## 支持范围

62 种语言或文件类型有专用处理，包括 JavaScript、TypeScript、Vue、Java、SQL、Python、Go、Rust、C/C++、Objective-C、Swift 和 XML。PostgreSQL 的 `DO $$ … $$` 默认自动识别，块内原文保留。

「设置 → 插件 → Winc Formatter」中还有两个默认关闭的选项。

- **为其他语言启用基础排版**　对另外 67 种类型统一换行和文件末尾，按项目规则处理行尾空格。
- **启用修复工具**　修复重复 BOM、混用换行。部分语言另有 Biome 或 Ruff 代码修复。

完整列表、引擎选择和限制见「说明」。
