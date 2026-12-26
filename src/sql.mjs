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

// Strings and comments can contain examples of entirely different dialects.
// Scan whole operator runs so a formatter splitting "->>" into "-", ">", ">" is detectable.
const tokens =
  /--[^\r\n]*|\/\*[\s\S]*?\*\/|(?<![\w$])[Ee]'(?:\\[\s\S]|''|[^'\\])*'|'(?:''|[^'])*'|"(?:""|[^"])*"|`(?:``|[^`])*`|(?<![\w$])\$(?:[a-zA-Z_]\w*\$|\$|\d+)|::|:=|:[a-zA-Z_]\w*|(?:(?!--|\/\*)[+*/<>=~!@#%^&|?-])+/g

function inspectSql(source) {
  const protectedTokens = []
  let postgres = false
  let mysql = false
  let bind = false
  const scanner = new RegExp(tokens)
  for (let match; (match = scanner.exec(source));) {
    let [token] = match
    if (token.startsWith('--') || token.startsWith('/*')) continue
    if (token.startsWith('$')) {
      postgres = true
      if (token.endsWith('$')) {
        const end = source.indexOf(token, scanner.lastIndex)
        if (end >= 0) {
          scanner.lastIndex = end + token.length
          token = source.slice(match.index, scanner.lastIndex)
        }
      }
    } else if (token.startsWith('`')) mysql = true
    else if (token === '::' || /^[Ee]'/.test(token)) postgres = true
    else if (/^:[a-z_]/i.test(token)) bind = true
    else if (!token.startsWith("'") && !token.startsWith('"')) {
      // PostgreSQL lexes "=-" and "*-" as two operators, but "@-" can be one.
      if (/->|=>|#>|#-|@>|<@|@\?|\?[&|]|!~|~\*|<#>|<~>/.test(token)) postgres = true
      if (!/[~!@#%^&|?]/.test(token)) {
        let end = token.length
        while (end > 1 && /[+-]/.test(token[end - 1])) end--
        protectedTokens.push(token.slice(0, end))
        for (const sign of token.slice(end)) protectedTokens.push(sign)
        continue
      }
    }
    protectedTokens.push(token)
  }
  const dialect = mysql ? 'mysql' : postgres ? 'postgresql' : bind ? 'plsql' : 'sql'
  return { dialect, protectedTokens }
}

export function formatSql(source, file, opts) {
  const before = inspectSql(source)
  const tag = basename(file)
    .toLowerCase()
    .replace(/\.sql$/, '')
    .split('.')
    .at(-1)
  const detected = Object.hasOwn(fileDialects, tag) ? fileDialects[tag] : before.dialect
  const language = opts.dialect === 'auto' ? detected : opts.dialect
  const output = format(source, { language, keywordCase: opts.keywords, tabWidth: opts.indent })
  const after = inspectSql(output).protectedTokens
  if (after.length !== before.protectedTokens.length || after.some((t, i) => t !== before.protectedTokens[i]))
    return source
  return output
}
