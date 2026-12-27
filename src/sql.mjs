import { format, supportedDialects } from 'sql-formatter'
import { basename } from 'node:path'
import { normalizeDocument } from './output.mjs'

const fileDialects = new Map(supportedDialects.map((name) => [name, name]))
const aliases = {
  psql: 'postgresql',
  pgsql: 'postgresql',
  postgres: 'postgresql',
  oracle: 'plsql',
  mssql: 'transactsql',
  hql: 'hive',
}
for (const [alias, dialect] of Object.entries(aliases)) fileDialects.set(alias, dialect)

const hashComments = new Set(['mysql', 'mariadb', 'tidb', 'singlestoredb', 'bigquery', 'clickhouse', 'n1ql'])

// Match literals before looking for dialect hints. Stop operator runs at comments
// and variables, but keep PostgreSQL operators such as #>>, @> and ?| intact.
const tokens = new RegExp(
  [
    /(?<comment>--[^\r\n]*|\/\*[\s\S]*?\*\/)/,
    /(?<escape>E'(?:\\[\s\S]|''|[^'\\])*')/,
    /(?<literal>(?:NQ?|Q|[BGUR]?X|BR?|RB?|G|U&|_\w+)?'(?:''|[^'])*')|(?:U&|BR?|RB?)?"(?:""|[^"])*"|`(?:``|[^`])*`/,
    /(?<dollar>\$(?:[a-z_]\w*\$|\$|\d+))|::|:=|(?<bind>:[\p{L}\p{N}_$]+)/,
    /(?<indexed>\?\d+)|(?<named>\$[a-z_]\w*(?:::[a-z_]\w*)*(?:\([^)]*\))?)/,
    /(?<variable>@@?[\p{L}\p{N}_$]+)|(?<hash>##?[\p{L}\p{N}_$]+|#(?![>=-]))/,
    /(?<operator>(?:(?!--|\/\*|\?\d|@@?[\p{L}\p{N}_$]|#(?![>=-]))[+*/<>=~!@#%^&|?-])+)/,
    /(?<word>[\p{L}\p{N}_$]+)|\S/,
  ]
    .map((pattern) => pattern.source)
    .join('|'),
  'giu',
)

function detectDialect(hints) {
  if (hints.has('sqlite') || (hints.has('positional') && hints.has('bind'))) return 'sqlite'
  if (hints.has('mysql')) return 'mysql'
  if (hints.has('batch') || hints.has('table')) return 'transactsql'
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

// Context-dependent words such as NAME, DATA and TYPE can be identifiers.
// Only fold core syntax for the optional keyword-case comparison.
const coreSyntax =
  /^(?:select|from|where|join|on|as|and|or|not|is|null|in|like|between|distinct|inner|outer|left|right|full|cross|union|all|group|by|having|order|asc|desc|limit|offset|case|when|then|else|end|insert|into|values|update|set|delete|create|alter|drop|table|with|exists)$/i
const tableContext = /^(from|join|into|update|table|merge|using|delete|\.)$/i

function inspectSql(source, language) {
  const protectedTokens = []
  const hints = new Set()
  // Anything after a possible MySQL # is comment text, including quoted
  // JSON paths, FROM and other SQL-looking clues. Use only prior evidence.
  let postgresCast = false
  let finalTableLine = false
  const lastCode = source.trimEnd().length
  let previous = ''
  let literalEnd = null
  const scanner = new RegExp(tokens)
  for (let match; (match = scanner.exec(source));) {
    let [token] = match
    const kind = match.groups
    if (kind.comment) {
      protectedTokens.push(token)
      continue
    }
    // PostgreSQL concatenates adjacent string literals only across a newline.
    if (kind.literal || kind.escape) {
      if (literalEnd !== null && /[\r\n]/.test(source.slice(literalEnd, match.index)))
        protectedTokens.push('\n')
      literalEnd = scanner.lastIndex
    } else literalEnd = null

    const hashComment = hashComments.has(language) || /^(select|,|;|\(|)$/i.test(previous)
    if (kind.hash || (hashComment && token.startsWith('#'))) {
      // A temporary table may be on the line following FROM or qualified as #tmp.id.
      const table = tableContext.test(previous)
      if (
        !hashComments.has(language) &&
        kind.hash &&
        token.length > 1 &&
        (table || source[scanner.lastIndex] === '.')
      ) {
        // A table name can complete FROM or SELECT #t.col at EOF.
        // With a following line, that line could be the actual table.
        if (language && language !== 'tsql' && language !== 'transactsql') hints.add('ambiguousHash')
        if (!language && !finalTableLine && !hints.has('ambiguousHash')) {
          const tail = source.slice(match.index, lastCode)
          if ((!table && !/^select$/i.test(previous)) || /[\r\n]/.test(tail)) hints.add('ambiguousHash')
          else finalTableLine = true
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
    else if (kind.indexed || kind.named) hints.add('sqlite')
    else if (kind.variable) hints.add(source[match.index - 1] === '<' ? 'ambiguous' : 'variable')
    else if (kind.bind) hints.add('bind')
    else if (token === '::' || kind.escape) hints.add('postgres')
    else if (kind.operator) {
      if (token.includes('#')) {
        const postgres = language ? language === 'postgresql' : postgresCast
        if (!postgres || !/^[ \t]*'\{/.test(source.slice(scanner.lastIndex))) hints.add('ambiguousHash')
      }
      if (/^(?:<>|!=|<=|>=|[=<>])?\?$/.test(token)) hints.add('positional')
      if (language === 'postgresql' && token === '<' && source[scanner.lastIndex] === '@') {
        token = '<@'
        scanner.lastIndex++
      }
      if (token === '->' || token === '->>') hints.add('jsonArrow')
      if (/=>|#[>=-]|@>|<@|@\?|\?[&|]|!~|~\*|<#>|<~>/.test(token)) hints.add('pgOperator')
    }
    // SQL Server clients interpret a standalone GO as a batch boundary, not
    // ordinary SQL whitespace. Only recognize it outside comments/literals.
    if (kind.word && /^go$/i.test(token)) {
      let start = match.index
      while (start && /[ \t]/.test(source[start - 1])) start--
      const suffix = /^(?:[ \t]+(\d+))?[ \t]*(?:--[^\r\n]*)?(?:[\r\n]|$)/.exec(source.slice(scanner.lastIndex))
      if (suffix && (!start || /[\r\n]/.test(source[start - 1]))) {
        hints.add('batch')
        protectedTokens.push('\nGO ' + (suffix[1] ?? '') + '\n')
        token = 'GO'
      }
    }
    if (kind.operator) protectOperator(token, protectedTokens)
    else protectedTokens.push(token)
    if (token === '::') postgresCast = true
    if (token === ';') postgresCast = false
    previous = token
  }
  return { protectedTokens, hints }
}

export function formatSql(source, file, opts) {
  const tag = basename(file)
    .toLowerCase()
    .replace(/\.sql$/, '')
    .split('.')
    .at(-1)
  const fileDialect = fileDialects.get(tag)
  const requested = opts.dialect === 'auto' ? fileDialect : opts.dialect
  let before = inspectSql(source, requested)
  // Applying either interpretation risks hiding code or activating a comment.
  if (before.hints.has('ambiguousHash')) return source
  const language = requested ?? detectDialect(before.hints)
  if (!language) return source
  if (
    !requested &&
    (hashComments.has(language) || (language === 'postgresql' && before.hints.has('ambiguous')))
  )
    before = inspectSql(source, language)
  const options = {
    language,
    // ClickHouse permits even SQL keywords as case-sensitive identifiers.
    keywordCase: language === 'clickhouse' ? 'preserve' : opts.keywords,
    tabWidth: opts.indent,
    // SQL Server queries sent through drivers can mix ? markers with @variables.
    ...(['transactsql', 'tsql'].includes(language) ? { paramTypes: { positional: true } } : {}),
  }
  // Compare the actual replacement, including the editor's line endings.
  // If a keyword choice changes an ambiguous name, retry without recasing.
  const output = normalizeDocument(source, format(source, options))
  if (options.keywordCase !== 'preserve') {
    if (safeSqlEdit(before, output, language, true)) return output
    const originalCase = normalizeDocument(source, format(source, { ...options, keywordCase: 'preserve' }))
    return safeSqlEdit(before, originalCase, language) ? originalCase : source
  }
  return safeSqlEdit(before, output, language) ? output : source
}

export function safeSqlLineEndings(source, output) {
  return safeSqlEdit(inspectSql(source), output)
}

function safeSqlEdit(before, output, language, recase = false) {
  const after = inspectSql(output, language)
  if (
    after.protectedTokens.length !== before.protectedTokens.length ||
    after.protectedTokens.some((t, i) => {
      const old = before.protectedTokens[i]
      if (t === old) return false
      return !recase || !coreSyntax.test(old) || t.toLowerCase() !== old.toLowerCase()
    })
  )
    return false
  return true
}
