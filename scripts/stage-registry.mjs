// Publish the directory tested in the ZIP, never the local Node runtime or build cache.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { cp } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { unzipSync } from 'fflate'
import { id, version } from '../src/manifest.mjs'

const target = join('plugins', 'formatter')
const built = join('dist', 'registry', target)
const archive = unzipSync(readFileSync(join('dist', id + '-' + version + '-registry.zip')))
const manifest = JSON.parse(Buffer.from(archive['plugin.json']))
assert.equal(manifest.id, id)
assert.equal(manifest.version, version)
assert.equal(manifest.permissions[0].command, 'node')
assert.ok(!Object.keys(archive).some((path) => path.startsWith('runtime/')))
function compare(dir) {
  const entries = readdirSync(dir, { recursive: true, withFileTypes: true })
  assert.ok(entries.every((e) => e.isFile() || e.isDirectory()))
  const names = entries
    .filter((e) => e.isFile())
    .map((e) => relative(dir, join(e.parentPath, e.name)).replaceAll(sep, '/'))
  assert.deepEqual(names.sort(), Object.keys(archive).sort())
  for (const name of names) assert.ok(readFileSync(join(dir, name)).equals(archive[name]), name)
}
compare(built)
if (process.argv.includes('--check')) compare(target)
else {
  if (existsSync(target)) {
    assert.equal(JSON.parse(readFileSync(join(target, 'plugin.json'))).id, id)
    rmSync(target, { recursive: true })
  }
  await cp(built, target, { recursive: true })
  compare(target)
}
console.log('Verified ' + Object.keys(archive).length + ' files at ' + target)
