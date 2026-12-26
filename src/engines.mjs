import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import { dprintEngines } from './dprint.mjs'

function formatProperties(source) {
  let continued = false
  return source
    .split(/\r\n|\n|\r/)
    .map((line) => {
      if (!continued && /^\s*[#!]/.test(line)) return line
      const valueLine = continued
      continued = line.match(/\\+$/)?.[0].length % 2 === 1
      // Change only the first explicit separator. Whitespace within the value is significant.
      return valueLine ? line : line.replace(/^([ \t]*(?:\\.|[^\s\\=:])+)[ \t]*([=:])[ \t]*/, '$1 $2 ')
    })
    .join('\n')
}

export async function formatCode(source, file, language, opts) {
  const { indent, width } = opts
  const name = basename(file)
  // Winc groups both generations under YAML. Yarn Classic uses its own lockfile syntax.
  if (language === 'yaml' && name === 'yarn.lock' && /^# yarn lockfile v1\b/m.test(source)) return source
  if (Object.hasOwn(dprintEngines, language)) {
    const engine = dprintEngines[language]
    const { createFromBuffer } = await import('@dprint/formatter')
    const formatter = createFromBuffer(
      readFileSync(new URL('./engines/' + engine + '.wasm', import.meta.url)),
    )
    formatter.setConfig({ indentWidth: indent, lineWidth: width }, {})
    return formatter.formatText({
      filePath: language === 'dockerfile' ? 'Dockerfile' : name,
      fileText: source,
    })
  }
  switch (language) {
    case 'java':
      if (![2, 4].includes(opts.javaIndent))
        throw new Error('内置 Java 引擎支持 2 或 4 空格，其他缩进请选择 Eclipse JDT。')
      return (await import('@scalar/java-fmt')).format(source, {
        style: opts.javaIndent === 2 ? 'google' : 'aosp',
        sortImports: false,
        removeUnusedImports: false,
        reflowLongStrings: false,
      })
    case 'python':
      return (await import('@wasm-fmt/ruff_fmt')).format(source, name, { line_width: width })
    case 'go':
      return (await import('@wasm-fmt/gofmt')).format(source, name)
    case 'shell':
      return (await import('@wasm-fmt/shfmt')).format(source, name, { indent })
    case 'toml':
      return (await import('@wasm-fmt/taplo_fmt')).format(source, {
        column_width: width,
        indent_string: ' '.repeat(indent),
      })
    case 'lua':
      return (await import('@wasm-fmt/lua_fmt')).format(source, {
        indent_style: 'space',
        indent_width: indent,
        line_width: width,
      })
    case 'zig':
      return (await import('@wasm-fmt/zig_fmt')).format(source, name)
    case 'dart':
      return (await import('@wasm-fmt/dart_fmt')).format(source, name, { line_width: width })
    case 'kotlin':
      return (await import('@scalar/kotlin-fmt')).format(source, {
        maxWidth: width,
        removeUnusedImports: false,
      })
    case 'rust':
      return (await import('@scalar/rust-fmt')).format(source, {
        edition: opts.rustEdition,
        maxWidth: width,
        reorderImports: false,
        reorderModules: false,
      })
    case 'ruby':
      return (await import('@scalar/ruby-fmt')).format(source, { printWidth: width })
    case 'swift':
      return (await import('@scalar/swift-fmt')).format(source, {
        lineLength: width,
        indentation: { spaces: indent },
      })
    case 'c':
    case 'cpp':
    case 'objective-c':
    case 'objective-cpp':
    case 'csharp':
    case 'protobuf':
    case 'verilog':
      return (await import('@wasm-fmt/clang-format')).format(
        source,
        name,
        '{BasedOnStyle: LLVM, SortIncludes: Never, IndentWidth: ' + indent + ', ColumnLimit: ' + width + '}',
      )
    case 'clojure': {
      const clj = (await import('@chrisoakman/standard-clojure-style')).default
      const result = clj.format(source)
      if (result.status !== 'success') throw new Error(result.reason || 'Clojure 格式化失败。')
      return result.out
    }
    case 'sass':
      return (await import('sass-formatter')).default.SassFormatter.Format(source, {
        tabSize: indent,
        insertSpaces: true,
        convert: false,
      })
    case 'properties':
      return formatProperties(source)
    case 'sql':
      return (await import('./sql.mjs')).formatSql(source, file, opts)
    default: {
      const web = await import('./web.mjs')
      if (language === 'json' && /\.(jsonl|ndjson)$/i.test(name)) return web.formatJsonLines(source)
      return web.formatWeb(source, file, language, opts)
    }
  }
}
