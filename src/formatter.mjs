import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, delimiter, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { detect } from './languages.mjs'
import { formatCode } from './engines.mjs'

const root = dirname(fileURLToPath(import.meta.url))

function number(value, min, max, name) {
  const n = Number(value)
  if (!Number.isInteger(n) || n < min || n > max) throw new Error('无效的设置 ' + name)
  return n
}

function formatJava(source, file, opts) {
  const candidates = [process.env.JAVA_HOME, join(homedir(), '.sdkman/candidates/java/current')]
  const jdk = opts.javaHome || candidates.find((home) => home && existsSync(join(home, 'bin/java')))
  const java = jdk ? join(jdk, 'bin/java') : 'java'
  const classpath = [join(root, 'java/formatter.jar'), join(root, 'java/lib/*')].join(delimiter)
  const args = [
    '-XX:TieredStopAtLevel=1',
    '-Dfile.encoding=UTF-8',
    '-cp',
    classpath,
    'iks.winc.JdtFormatter',
    basename(file),
    String(opts.javaIndent),
    String(opts.width),
  ]
  const result = spawnSync(java, args, {
    input: source,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    timeout: 25000,
  })
  if (result.error || result.status !== 0) {
    const message = result.error?.message || result.stderr.trim() || '进程意外结束'
    if (
      result.error?.code === 'ENOENT' ||
      /UnsupportedClassVersionError|Unable to locate a Java Runtime/.test(message)
    ) {
      throw new Error('请在插件设置中选择包含 bin/java 的 JDK 17+ 目录。')
    }
    throw new Error('Eclipse JDT 格式化失败。' + message)
  }
  return result.stdout
}

function nearestIgnore(file) {
  for (let dir = dirname(file); ; dir = dirname(dir)) {
    const candidate = join(dir, '.prettierignore')
    if (existsSync(candidate)) return candidate
    if (existsSync(join(dir, '.git')) || dirname(dir) === dir) return
  }
}

async function format(source, file, language, opts) {
  const ignorePath = nearestIgnore(file)
  if (ignorePath) {
    const prettier = await import('prettier')
    if ((await prettier.getFileInfo(file, { ignorePath, resolveConfig: false })).ignored) return source
  }
  if (opts.task === 'fix') return (await import('./fix.mjs')).fix(source, language, file)
  if (opts.task === 'text') return (await import('./text.mjs')).formatText(source, file)
  if (language === 'java' && opts.javaEngine === 'jdt') return formatJava(source, file, opts)
  return formatCode(source, file, language, opts)
}

async function main() {
  const { values: opts } = parseArgs({
    options: Object.fromEntries(
      Object.entries({
        file: '',
        language: 'auto',
        task: 'format',
        width: '120',
        indent: '2',
        singleQuote: 'false',
        semi: 'true',
        projectConfig: 'false',
        javaHome: '',
        javaEngine: 'builtin',
        rustEdition: '2021',
        javaIndent: '4',
        dialect: 'auto',
        keywords: 'preserve',
        xmlWhitespace: 'preserve',
      }).map(([name, value]) => [name, { type: 'string', default: value }]),
    ),
  })
  opts.width = number(opts.width, 40, 300, 'width')
  opts.indent = number(opts.indent, 1, 8, 'indent')
  opts.javaIndent = number(opts.javaIndent, 1, 8, 'javaIndent')
  if (!opts.file) throw new Error('请先为文档指定文件名。')
  const input = readFileSync(0, 'utf8')
  const bom = input.startsWith('\uFEFF') ? '\uFEFF' : ''
  const source = input.slice(bom.length)
  if (!source.trim()) return input
  if (source.includes('\0')) throw new Error('文档包含二进制内容，已保留原文。')
  const file = resolve(opts.file)
  const language = opts.language === 'auto' ? detect(file) : opts.language
  const output = await format(source, file, language, opts)
  if (typeof output !== 'string' || !output.trim()) throw new Error('格式化结果为空，已保留原文。')
  if (output === source) return input
  if (opts.task !== 'format') return bom + output
  const eol = source.match(/\r\n|\n|\r/)?.[0] ?? '\n'
  const normalized = output.replace(/\r\n|\r|\n/g, eol)
  // YAML keep-chomping scalars (|+ and >+) include trailing blank lines in their value.
  if (language === 'yaml') {
    const keep = /(?:^|\s)[|>](?:[1-9]?\+|\+[1-9]?)(?=\s|$)/.test(source)
    if (keep && !/[\r\n]$/.test(source)) {
      // Prettier can emit one extra line break for a final indentation-only line.
      const tailBreaks = (text) => text.slice(text.trimEnd().length).match(/\r\n?|\n/g)?.length ?? 0
      if (normalized.endsWith(eol) && tailBreaks(normalized) > tailBreaks(source))
        return bom + normalized.slice(0, -eol.length)
    }
    return bom + normalized
  }
  return bom + normalized.replace(/[\r\n]+$/, '') + eol
}

// Winc treats stdout as the complete replacement. Do not emit logs or partial results there.
const writeResult = process.stdout.write.bind(process.stdout)
process.stdout.write = process.stderr.write.bind(process.stderr)
try {
  writeResult(await main())
} catch (error) {
  console.error('Winc Formatter · ' + error.message)
  process.exitCode = 1
}
