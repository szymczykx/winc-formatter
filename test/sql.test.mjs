import assert from 'node:assert/strict'
import { test } from 'node:test'
import { supportedDialects } from 'sql-formatter'
import { formatSql, safeSqlLineEndings } from '../src/sql.mjs'

// Exercise the entire dialect menu without spawning a process for every mismatch.
// ZIP tests cover both Winc commands and require successful edits for supported inputs.
const fixtures = [
  [
    "select x, /* ?2 */ 'a  # -- :x' as value from t where id=2; -- end",
    /\/\* \?2 \*\/[\s\S]*'a  # -- :x'[\s\S]*-- end/,
  ],
  ["select 1,\r\n 'a\nb' as value;", /'a\nb'/],
  ["select 1,\n 'a\r\nb' as value;", /'a\r\nb'/],
  ["select 'foo'\n'bar' as value;", /'foo'\s*\n\s*'bar'/],
  ['select ?2, ?1;', /\?2,\s*\?1/],
  ['select id from t where id=? and col=:v;', /id\s*=\s*\?[\s\S]*:v/],
  ['select @i from #tmp where @i<@n;', /@i\s+from\s+#tmp\s+where\s+@i\s*<\s*@n/],
  ["select fn(a=>:name),N'abc' from dual;", /=>\s*:name\),\s*N'abc'/],
  ["select data->>'$.name',\n# customer name\n data->>'$.id' from t;", /# customer name\n\s*data\s*->>/],
  ["select payload#>>'{x}' as v from t;", /#>>\s*'\{x\}'/],
  ...['#>', '#>>', '#-', '#='].map((op) => [
    'select amount ' + op + ' discount\n - discount AS net from orders;',
    /#[>=-]+ discount\n\s*-\s*discount AS net/,
  ]),
  ...[
    "N'abc'",
    "E'a\\nb'",
    "X'1B'",
    "B'101'",
    "U&'hi'",
    "q'[a  b]'",
    "_utf8'ab'",
    "R'abc'",
    "BR'bytes'",
    "G'a'",
  ].map((literal) => ['select ' + literal + ' from t where n=1;', literal]),
  ['select * from t where a!=-1 and b=?;', /!=\s*-1[\s\S]*=\s*\?/],
  ['select 1;\r\nDO $$\nBEGIN\nEND $$;', '$$\nBEGIN\nEND $$'],
  ['select 1 /* a\nb */\r\nfrom dual;', '/* a\nb */'],
  ["select 'a#> x', '-- ?3', 'a=>b', '@id' from t;", /'a#> x',\s*'-- \?3',\s*'a=>b',\s*'@id'/],
]

function checkedOutput(input, file, dialect, expected) {
  const run = (text) => formatSql(text, file, { dialect, indent: 2, keywords: 'preserve' })
  let result
  try {
    result = run(input)
  } catch (error) {
    // The chosen database may not accept another dialect's syntax.
    if (file === 'example.sql' && dialect === 'auto') throw error
    assert.match(error.message, /Parse error/)
    return null
  }
  const context = JSON.stringify({ file, dialect, input, result })
  if (typeof expected === 'string') assert.ok(result.includes(expected), context)
  else assert.match(result, expected, context)
  if (result !== input) assert.equal(run(result), result, context)
  return result
}

test('SQL protection survives automatic, filename and explicit dialect combinations', () => {
  for (const [input, expected] of fixtures) {
    checkedOutput(input, 'example.sql', 'auto', expected)
    for (const dialect of supportedDialects) {
      const manual = checkedOutput(input, 'example.sql', dialect, expected)
      const named = checkedOutput(input, 'example.' + dialect + '.sql', 'auto', expected)
      assert.equal(named, manual, dialect + ' did not match the filename')
    }
  }
})

test('SQL Server batch boundaries remain intact in auto and explicitly selected dialects', () => {
  const input = 'CREATE TABLE dbo.Users (Id INT NOT NULL)\nGO\nINSERT INTO dbo.Users VALUES (1)\nGO\n'
  const run = (source, dialect = 'auto', file = 'example.sql', keywords = 'preserve') =>
    formatSql(source, file, { dialect, indent: 2, keywords })
  const output = run(input)
  assert.notEqual(output, input)
  assert.match(output, /NOT NULL\)\nGO\nINSERT INTO[\s\S]*\(1\)\nGO\n/)
  assert.equal(run(output), output)
  assert.equal(run(input, 'transactsql'), output)
  assert.equal(run(input, 'auto', 'example.tsql.sql'), output)
  assert.equal(run(input, 'sql'), input)
  assert.equal(run(input, 'auto', 'example.pgsql.sql'), input)

  const counted = 'select 1\r\n  go 2 -- repeat\r\nselect 2\r\nGO'
  const upper = run(counted, 'auto', 'example.sql', 'upper')
  assert.notEqual(upper, counted)
  assert.match(upper, /1\r\nGO 2 -- repeat\r\nSELECT[\s\S]*2\r\nGO\r?\n?$/)
  assert.equal(run(upper, 'auto', 'example.sql', 'upper'), upper)
  assert.equal(run(counted, 'sql'), counted)
  assert.equal(safeSqlLineEndings(counted, counted.replace('go 2', 'go\r\n2')), false)
})

test('GO inside comments and literals does not select SQL Server', () => {
  const run = (source, dialect = 'auto') =>
    formatSql(source, 'example.sql', { dialect, indent: 2, keywords: 'preserve' })
  for (const input of [
    "select 'a\nGO\nb' as value from t where x=1;",
    'select 1 /* a\nGO\nb */ from t where x=1;',
    'select 1 -- GO\nfrom t where x=1;',
  ]) {
    assert.equal(run(input), run(input, 'sql'))
  }
  const pg = 'select $$a\nGO\nb$$ where x=$1;'
  assert.equal(run(pg), run(pg, 'postgresql'))
})
