import { readFileSync } from 'node:fs'
import { supportedDialects } from 'sql-formatter'
import { associations, languages, basicLanguages, allLanguages } from './languages.mjs'

export const id = 'iks.formatter'
export const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)))
const zh = {}
const en = {}
function label(key, chinese, english) {
  zh[key] = chinese
  en[key] = english
  return '%' + key + '%'
}
export const locales = { 'zh-CN': zh, 'en-US': en }

function setting(key, chinese, english, value, extras = {}) {
  const title = label('settings.' + key, chinese, english)
  const type = extras.options ? 'choice' : typeof value
  return { key, title, type, default: value, ...extras }
}
// Winc expands discover.auto per platform in native tools. Background commands use the plugin directory.
const roots = {
  macos: '~/Library/Application Support/winc/plugins/' + id,
  linux: '~/.config/winc/plugins/' + id,
  windows: '~/AppData/Roaming/winc/plugins/' + id,
}
function pluginFile(path) {
  const auto = Object.fromEntries(
    Object.entries(roots).map(([platform, root]) => [platform, root + '/' + path]),
  )
  return { type: 'choice', discover: { browse: 'file', auto } }
}
const settings = [
  setting('native', '接入「格式化文档」', 'Use for Format Document', true, {
    description: label(
      'native.help',
      '接管自动检测的项目工具和语言服务器的格式化。显式配置的命令优先。关闭后仍可按 ⌃⌥F 直接格式化。',
      'Override auto-detected formatters and language server formatting. Explicit commands take priority. Turn off to use ⌃⌥F only.',
    ),
  }),
  setting('basic', '为其他语言启用基础排版', 'Basic text formatting for other languages', false, {
    description: label(
      'basic.help',
      '按 .editorconfig 处理换行、文件末尾和明确指定的行尾空格。不会分析代码结构。',
      'Apply EditorConfig line endings, final newline and explicit trailing-space rules. No code reindentation.',
    ),
  }),
  setting('fixers', '启用修复工具', 'Enable fixers', false, {
    description: label(
      'fix.help',
      '修复重复 BOM 和混用换行。JS、TS、TSX、CSS 另用 Biome 安全修复，Python 另用限定的 Ruff 规则。',
      'Repair duplicate BOMs and mixed line endings. Also apply Biome safe fixes for JS, TS, TSX and CSS, or selected Ruff rules for Python.',
    ),
  }),
  setting('width', '每行字符数建议上限', 'Preferred line width', 120, { integer: true, min: 40, max: 300 }),
  setting('indent', '通用缩进空格数', 'Default indentation', 2, { integer: true, min: 1, max: 8 }),
  setting('javaEngine', 'Java 格式化引擎', 'Java engine', 'builtin', {
    options: ['builtin', 'jdt'],
    optionLabels: [
      label('java.builtin', '内置（无需 JDK）', 'Bundled (no JDK)'),
      label('java.jdt', 'Eclipse JDT（需 JDK 17+）', 'Eclipse JDT (JDK 17+)'),
    ],
  }),
  setting('javaIndent', 'Java 缩进空格数', 'Java indentation', 4, {
    integer: true,
    min: 1,
    max: 8,
    description: label(
      'java.indent',
      '内置引擎支持 2 空格（Google）或 4 空格（AOSP）。其他宽度请选择 Eclipse JDT。',
      'Use 2 (Google) or 4 (AOSP) for the bundled engine. Select JDT for other widths.',
    ),
  }),
  setting('singleQuote', 'JavaScript 优先使用单引号', 'Prefer single quotes in JavaScript', false),
  setting('semi', 'JavaScript 语句结尾加分号', 'Use semicolons in JavaScript', true),
  setting(
    'projectConfig',
    '信任并使用项目 Prettier 配置',
    'Trust and use project Prettier configuration',
    false,
    {
      description: label(
        'project.help',
        '读取 .editorconfig 和 Prettier 配置。项目中的脚本配置和扩展会由 Node.js 执行，仅在可信项目启用。',
        'Read .editorconfig and Prettier settings. Script configs and plugins run in Node.js. Enable only for trusted projects.',
      ),
    },
  ),
  setting('xmlWhitespace', 'XML 空白处理', 'XML whitespace', 'preserve', {
    options: ['preserve', 'strict', 'ignore'],
    optionLabels: [
      label('xml.preserve', '保留文本空白', 'Preserve text whitespace'),
      label('xml.strict', '严格保留', 'Strict'),
      label('xml.ignore', '重新排版', 'Ignore whitespace'),
    ],
  }),
  setting('dialect', 'SQL 方言', 'SQL dialect', 'auto', {
    options: ['auto', ...supportedDialects],
    optionLabels: [label('sql.auto', '自动识别', 'Automatic'), ...supportedDialects],
    description: label(
      'sql.help',
      '自动模式先看文件名，再按 GO 批次分隔符、注释、变量和运算符判断。遇到歧义可手选方言，Oracle 查询选 plsql。',
      'Check filenames first, then GO batch separators, comments, variables and operators. Choose a dialect for ambiguous SQL. Use plsql for Oracle queries.',
    ),
  }),
  setting('keywords', 'SQL 关键字大小写', 'SQL keyword case', 'preserve', {
    options: ['preserve', 'upper', 'lower'],
    optionLabels: [
      label('sql.keep', '保持原样', 'Preserve'),
      label('sql.upper', '大写', 'Uppercase'),
      label('sql.lower', '小写', 'Lowercase'),
    ],
  }),
  setting('javaHome', 'Eclipse JDT 的 JDK 目录（可选）', 'JDK home for Eclipse JDT (optional)', '', {
    type: 'folder',
    description: label(
      'jdk.help',
      '选择包含 bin/java 的 JDK 17+ 目录。留空时依次查找 JAVA_HOME、SDKMAN 和 PATH。',
      'A JDK 17+ folder containing bin/java. Otherwise use JAVA_HOME, SDKMAN, then PATH.',
    ),
  }),
  setting('runtime', '原生格式化运行时路径', 'Native formatter runtime', '', {
    ...pluginFile('runtime/node'),
    description: label(
      'runtime.help',
      '非默认安装目录请选择插件 runtime 目录下的 Node.js。',
      'For custom installs, select the Node.js executable in the plugin’s runtime folder.',
    ),
  }),
  setting('runner', '原生格式化脚本路径', 'Native formatter script path', '', {
    ...pluginFile('formatter.mjs'),
    description: label(
      'path.help',
      '非默认安装目录请选择插件内的 formatter.mjs。',
      'For custom installs, select formatter.mjs in the plugin folder.',
    ),
  }),
]
const parameters = settings
  .filter(({ key }) => !['native', 'basic', 'fixers', 'runner', 'runtime'].includes(key))
  .map(({ key }) => '--' + key + '=${setting:' + key + '}')
const commands = [
  {
    id: 'format-document',
    task: 'format',
    key: 'ctrl+alt+f',
    icon: 'winc:format',
    title: label('command.format', 'Winc Formatter：格式化当前文档', 'Winc Formatter: Format Document'),
    when: { languages, remote: false },
  },
  {
    id: 'format-text',
    task: 'text',
    key: 'ctrl+alt+f',
    icon: 'winc:format',
    title: label('command.text', 'Winc Formatter：基础文本排版', 'Winc Formatter: Format Text'),
    when: { languages: basicLanguages, remote: false, settings: { basic: true } },
  },
  {
    id: 'fix-document',
    task: 'fix',
    key: 'ctrl+alt+shift+f',
    icon: 'winc:lint',
    title: label('command.fix', 'Winc Formatter：修复当前文档', 'Winc Formatter: Fix Document'),
    when: { languages: allLanguages, remote: false, settings: { fixers: true } },
  },
]

// Winc 0.3.1030 allows settings in formatter arguments. Only commands expand the plugin folder.
const entry = '${setting:runner}'
const script = '${plugin:dir}/formatter.mjs'
function tool(language, task, launcher) {
  const settings =
    task === 'fix' ? { fixers: true } : task === 'text' ? { native: true, basic: true } : { native: true }
  return {
    language,
    localBin: [],
    command: [
      ...launcher,
      '--',
      entry,
      '--file={file}',
      '--language=' + language,
      ...(language === 'rust' && task === 'format' ? ['--rustEdition={rust-edition}'] : []),
      '--task=' + task,
      ...parameters,
    ].join(' '),
    when: { settings },
  }
}
const descriptions = {
  bundled: label(
    'description.bundled',
    '一键格式化前端、Java、SQL、Python 等文件，支持保存时格式化。内置 Node.js。',
    'Format web, Java, SQL, Python and more. Includes Node.js.',
  ),
  registry: label(
    'description.registry',
    '格式化前端、Java、SQL、Python 等 62 种文件，支持保存时格式化与可选修复。需要 Node.js 24.15+。',
    'Format 62 file types including web, Java, SQL and Python. Optional fixes. Requires Node.js 24.15+.',
  ),
}
const nodeHelp = label(
  'node.help',
  '请安装 Node.js 24.15 或更高版本，并确保 Winc 能在 PATH 中找到 node。',
  'Install Node.js 24.15 or newer and make node available on PATH.',
)

export function createManifest({ bundled, platform }) {
  if (bundled && !Object.hasOwn(roots, platform)) throw new Error('Missing target platform')
  const windows = bundled && platform === 'windows'
  const command = !bundled ? 'node' : windows ? '${plugin:dir}/runtime/node.exe' : 'env'
  const launcher = !bundled
    ? ['node']
    : windows
      ? ['${setting:runtime}']
      : ['env', '--', '${setting:runtime}']
  const options = settings
    .filter(({ key }) => bundled || key !== 'runtime')
    .map((s) => (s.key === 'runtime' && windows ? { ...s, ...pluginFile('runtime/node.exe') } : s))
  return {
    $schema: 'https://winc.si/schema/plugin.schema.json',
    manifestVersion: 1,
    type: 'declarative',
    id,
    name: 'Winc Formatter',
    version,
    description: bundled ? descriptions.bundled : descriptions.registry,
    winc: '>=0.3.1030',
    license: 'MIT',
    platforms: bundled ? [platform] : Object.keys(roots),
    // Winc 0.3.1030 requires process permission for native tools that start an executable by path.
    permissions: windows ? ['process'] : [{ kind: 'process', command }],
    ...(bundled ? {} : { requires: [{ program: 'node', url: 'https://nodejs.org/', message: nodeHelp }] }),
    contributes: {
      languages: associations,
      settings: options,
      formatters: [
        ...languages.map((language) => tool(language, 'format', launcher)),
        ...basicLanguages.map((language) => tool(language, 'text', launcher)),
      ],
      fixers: allLanguages.map((language) => tool(language, 'fix', launcher)),
      commands: commands.map(({ id, title, task, when }) => ({
        id,
        title,
        when,
        command,
        shell: false,
        args: [
          ...(bundled && !windows ? ['--', '${plugin:dir}/runtime/node'] : []),
          '--',
          script,
          '--file=${file:path}',
          '--language=auto',
          '--task=' + task,
          ...parameters,
        ],
        in: 'background',
        stdin: 'document',
        output: 'replaceDocument',
      })),
      keybindings: commands.map(({ id: cmd, key, when }) => ({ key, command: id + '.' + cmd, when })),
      menus: commands.map(({ id: command, icon, when }) => ({ where: ['editor'], command, icon, when })),
      buttons: commands
        .filter((c) => c.task !== 'fix')
        .map(({ id: command, icon, title, when }) => ({
          where: 'statusBar',
          command,
          icon,
          title,
          when,
        })),
    },
  }
}
