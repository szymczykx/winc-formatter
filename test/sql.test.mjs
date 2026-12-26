import assert from 'node:assert/strict'
import { test } from 'node:test'
import { supportedDialects } from 'sql-formatter'
import { formatSql } from '../src/sql.mjs'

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
