import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'

// Exercise the document protocol without a Winc installation or generated assets.
const root = mkdtempSync(join(tmpdir(), 'winc source 测试-'))
after(() => rmSync(root, { recursive: true, force: true }))
writeFileSync(join(root, '.prettierignore'), 'ignored.js\n')
writeFileSync(
  join(root, '.editorconfig'),
  'root = true\n[*]\nend_of_line = crlf\ntrim_trailing_whitespace = true\n',
)
const entry = fileURLToPath(new URL('../src/formatter.mjs', import.meta.url))

function run(name, input, ...args) {
  const result = spawnSync(process.execPath, [entry, '--file=' + join(root, name), ...args], {
    input,
    cwd: root,
    encoding: 'utf8',
  })
  if (result.error) throw result.error
  return result
}

function format(name, input, ...args) {
  const result = run(name, input, ...args)
  assert.equal(result.status, 0, result.stderr)
  return result.stdout
}

test('Formatting uses the supplied document, respects ignore rules and preserves the BOM', () => {
  const input = '\uFEFFconst msg="ok"\r\n'
  assert.equal(format('app.js', input, '--singleQuote=true'), "\uFEFFconst msg = 'ok';\r\n")
  assert.equal(format('ignored.js', input), input)
})

test('YAML formatting keeps literal content and the original final line ending', () => {
  const input = 'title:   demo\r\nbody: |+\r\n  value\r\n\r\n'
  assert.equal(format('data.yaml', input), input.replace('   demo', ' demo'))
})

test('Basic formatting follows EditorConfig without rewriting multiline CSV fields', () => {
  assert.equal(format('notes.txt', 'one  \ntwo', '--task=text'), 'one\r\ntwo\r\n')
  const csv = '1,"one  \ntwo"\n'
  assert.equal(format('rows.csv', csv, '--task=text'), csv)
})

test('A failed document produces no replacement on stdout', () => {
  for (const input of ['const x =', 'a\0b']) {
    const result = run('broken.js', input)
    assert.equal(result.status, 1)
    assert.equal(result.stdout, '')
    assert.match(result.stderr, /Winc Formatter/)
  }
})
