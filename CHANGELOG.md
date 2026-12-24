# 更新日志

## 0.2.1

- 新增适用于 macOS 的社区版，调用 PATH 中的 Node.js 24.15+。保留内置 Node.js 的 Apple 芯片 Mac 完整版，两者共用格式化引擎。
- 默认关闭项目 Prettier 脚本配置。需要项目规则时，在可信项目中开启「信任并使用项目 Prettier 配置」。
- 新增中英文安装说明、插件许可证和打包校验。

## 0.2.0

- Apple 芯片 Mac 安装包自带 Node.js 和格式化引擎。Java 默认使用内置引擎，保留可选 Eclipse JDT。升级时需要核对新的 env 启动权限。
- 加入 PostgreSQL 美元引号识别，保留块内原文。SQL 方言可手动指定。
- 62 种专用格式化，另附可选的 67 种基础文本排版。修复工具单独开启。
- Control + Option + F 直接格式化，Control + Option + Shift + F 在启用后修复文档。

## 0.1.0

- 首次提供 Winc 原生格式化、状态栏入口和右键命令。
