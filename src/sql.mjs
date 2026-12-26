import { format } from 'sql-formatter'
import { basename } from 'node:path'

const fileDialects = {
  psql: 'postgresql',
  pgsql: 'postgresql',
  postgres: 'postgresql',
  postgresql: 'postgresql',
  plsql: 'plsql',
  oracle: 'plsql',
  mysql: 'mysql',
  mariadb: 'mariadb',
  sqlite: 'sqlite',
  tsql: 'transactsql',
  mssql: 'transactsql',
  hql: 'hive',
  bigquery: 'bigquery',
  snowflake: 'snowflake',
  duckdb: 'duckdb',
  clickhouse: 'clickhouse',
}

// Match literals before looking for dialect hints. Stop operator runs at comments
// and variables, but keep PostgreSQL operators such as #>>, @> and ?| intact.
const tokens = new RegExp(
  [
    /(?<comment>--[^\r\n]*|\/\*[\s\S]*?\*\/)/,
    /(?<escape>E'(?:\\[\s\S]|''|[^'\\])*')/,
    /(?:NQ?|Q|B|X|U&|_\w+)?'(?:''|[^'])*'|(?:U&)?"(?:""|[^"])*"|`(?:``|[^`])*`/,
    /(?<dollar>\$(?:[a-z_]\w*\$|\$|\d+))|::|:=|(?<bind>:[\p{L}\p{N}_$]+)/,
    /(?<variable>@@?[\p{L}\p{N}_$]+)|(?<hash>##?[\p{L}\p{N}_$]+|#(?![>=-]))/,
    /(?<operator>(?:(?!--|\/\*|@@?[\p{L}\p{N}_$]|#(?![>=-]))[+*/<>=~!@#%^&|?-])+)/,
    /(?<word>[\p{L}\p{N}_$]+)|\S/,
  ]
    .map((pattern) => pattern.source)
    .join('|'),
  'giu',
)

function detectDialect(hints) {
  if (hints.has('mysql')) return 'mysql'
  if (hints.has('table')) return 'transactsql'
  if (hints.has('variable')) return hints.has('jsonArrow') ? 'mysql' : 'transactsql'
  if (hints.has('postgres')) return 'postgresql'
  if (hints.has('bind')) return 'plsql'
  // In isolation x<@y can be either containment or a comparison with a variable.
  if (hints.has('ambiguous')) return null
  if (hints.has('jsonArrow') || hints.has('pgOperator')) return 'postgresql'
  return 'sql'
}

function protectOperator(token, result) {
  // Do not split arbitrary custom operators. Only a comparison can absorb a
  // placeholder here, and != can be followed immediately by a unary sign.
  const compact = token.match(/^(<>|!=|<=|>=|[=<>])([?+-])$/)
  if (compact) result.push(compact[1], compact[2])
  else if (/[~!@#%^&|?]/.test(token)) result.push(token)
  else {
    let end = token.length
    while (end > 1 && /[+-]/.test(token[end - 1])) end--
    result.push(token.slice(0, end))
    for (const sign of token.slice(end)) result.push(sign)
  }
}

function inspectSql(source, language) {
  const protectedTokens = []
  const hints = new Set()
  const hashLineEnds = []
  let tableCount = 0
  const newline = /[\r\n]/g
  let lineEnd = -1
  function finishHashLine() {
    while (hashLineEnds.length < tableCount) hashLineEnds.push(protectedTokens.length)
    lineEnd = -1
  }
  let previous = ''
  const scanner = new RegExp(tokens)
  for (let match; (match = scanner.exec(source));) {
    let [token] = match
    const kind = match.groups
    if (lineEnd >= 0 && match.index >= lineEnd) finishHashLine()
    if (kind.comment) {
      protectedTokens.push(token)
      continue
    }
    const expressionStart = /^(select|,|;|\(|)$/i.test(previous)
    if (kind.hash || (expressionStart && token.startsWith('#'))) {
      // A temporary table may be on the line following FROM or qualified as #tmp.id.
      const table = /^(from|join|into|update|table|merge|using|delete|\.)$/i.test(previous)
      if (kind.hash && token.length > 1 && (table || source[scanner.lastIndex] === '.')) {
        // If this is really a MySQL comment, moving the next line up would hide code.
        tableCount++
        if (lineEnd < 0) {
          newline.lastIndex = scanner.lastIndex
          lineEnd = newline.exec(source)?.index ?? source.length
        }
        hints.add('table')
      } else {
        hints.add('mysql')
        while (scanner.lastIndex < source.length && !/[\r\n]/.test(source[scanner.lastIndex]))
          scanner.lastIndex++
        protectedTokens.push(source.slice(match.index, scanner.lastIndex))
        continue
      }
    } else if (kind.dollar) {
      hints.add('postgres')
      if (token.endsWith('$')) {
        const end = source.indexOf(token, scanner.lastIndex)
        if (end >= 0) {
          scanner.lastIndex = end + token.length
          token = source.slice(match.index, scanner.lastIndex)
        }
      }
    } else if (token.startsWith('`')) hints.add('mysql')
    else if (kind.variable) hints.add(source[match.index - 1] === '<' ? 'ambiguous' : 'variable')
    else if (kind.bind) hints.add('bind')
    else if (token === '::' || kind.escape) hints.add('postgres')
    else if (kind.operator) {
      if (language === 'postgresql' && token === '<' && source[scanner.lastIndex] === '@') {
        token = '<@'
        scanner.lastIndex++
      }
      if (token === '->' || token === '->>') hints.add('jsonArrow')
      if (/=>|#>|#-|@>|<@|@\?|\?[&|]|!~|~\*|<#>|<~>/.test(token)) hints.add('pgOperator')
    } else if (kind.word) token = token.toLowerCase()
    if (kind.operator) protectOperator(token, protectedTokens)
    else protectedTokens.push(token)
    previous = token
  }
  finishHashLine()
  return { protectedTokens, hashLineEnds, hints }
}

export function formatSql(source, file, opts) {
  const tag = basename(file)
    .toLowerCase()
    .replace(/\.sql$/, '')
    .split('.')
    .at(-1)
  const fileDialect = Object.hasOwn(fileDialects, tag) ? fileDialects[tag] : undefined
  const requested = opts.dialect === 'auto' ? fileDialect : opts.dialect
  let before = inspectSql(source, requested)
  const language = requested ?? detectDialect(before.hints)
  if (!language) return source
  if (!requested && language === 'postgresql' && before.hints.has('ambiguous'))
    before = inspectSql(source, language)
  const output = format(source, {
    language,
    keywordCase: opts.keywords,
    tabWidth: opts.indent,
    // SQL Server queries sent through drivers can mix ? markers with @variables.
    ...(['transactsql', 'tsql'].includes(language) ? { paramTypes: { positional: true } } : {}),
  })
  const after = inspectSql(output, language)
  if (
    before.hashLineEnds.length !== after.hashLineEnds.length ||
    before.hashLineEnds.some((end, i) => after.hashLineEnds[i] > end)
  )
    return source
  if (
    after.protectedTokens.length !== before.protectedTokens.length ||
    after.protectedTokens.some((t, i) => t !== before.protectedTokens[i])
  )
    return source
  return output
}
