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

function dialectFor(file, source) {
  const tag = basename(file)
    .toLowerCase()
    .replace(/\.sql$/, '')
    .split('.')
    .at(-1)
  if (Object.hasOwn(fileDialects, tag)) return fileDialects[tag]
  // Do not infer a dialect from examples inside comments or string literals.
  const tokens =
    /--[^\r\n]*|\/\*[\s\S]*?\*\/|'(?:''|[^'])*'|"(?:""|[^"])*"|`(?:``|[^`])*`|::|:[a-z_]\w*|(?<![\w$])\$(?:[a-z_]\w*\$|\$|\d+)/gi
  let bind = false
  for (const [token] of source.matchAll(tokens)) {
    if (token.startsWith('$') || token === '::') return 'postgresql'
    if (token.startsWith('`')) return 'mysql'
    if (token.startsWith(':')) bind = true
  }
  return bind ? 'plsql' : 'sql'
}

export function formatSql(source, file, opts) {
  const language = opts.dialect === 'auto' ? dialectFor(file, source) : opts.dialect
  return format(source, { language, keywordCase: opts.keywords, tabWidth: opts.indent })
}
