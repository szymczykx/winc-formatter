import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, sep } from 'node:path'
import { unzipSync, zipSync } from 'fflate'
import { createManifest, id, version } from '../src/manifest.mjs'

export function archivePath(target) {
  const suffix = target ? target.platform + '-' + target.arch : 'registry'
  return join('dist', id + '-' + version + '-' + suffix + '.zip')
}

export function pack(folder, target, filename = archivePath(target)) {
  // Include lazy imports, WASM assets and JDT libraries that Winc's manifest packer misses.
  const entries = readdirSync(folder, { recursive: true, withFileTypes: true })
  assert.ok(
    entries.every((e) => e.isFile() || e.isDirectory()),
    'Unexpected link in build directory',
  )
  const paths = entries
    .filter((e) => e.isFile())
    .map((e) => relative(folder, join(e.parentPath, e.name)).replaceAll(sep, '/'))
    .sort()
  const files = Object.fromEntries(paths.map((name) => [name, readFileSync(join(folder, name))]))
  assert.deepEqual(
    JSON.parse(files['plugin.json']),
    createManifest({ bundled: !!target, platform: target?.platform }),
  )
  for (const name of ['LICENSE', 'README.md', 'formatter.mjs', 'java/formatter.jar'])
    assert.ok(files[name]?.length, 'Missing ' + name)

  if (target) {
    const executable = target.platform === 'windows' ? 'runtime/node.exe' : 'runtime/node'
    const node = files[executable]
    assert.ok(node?.length && files['runtime/LICENSE']?.length, 'Missing bundled Node.js or LICENSE')
    // Winc restores executable bits only for Unix ZIP entries, regardless of the build host.
    files[executable] = [node, { os: 3, attrs: 0o100755 << 16 }]
  } else {
    const sizes = paths.map((name) => files[name].length)
    assert.ok(!paths.some((name) => name.startsWith('runtime/')), 'Community ZIP must not contain a runtime')
    assert.ok(paths.length <= 10000 && Math.max(...sizes) <= 64 * 1024 ** 2)
    assert.ok(sizes.reduce((a, b) => a + b, 0) <= 256 * 1024 ** 2)
    assert.equal(new Set(paths.map((p) => p.toLowerCase())).size, paths.length)
  }
  writeFileSync(filename, zipSync(files, { level: 6, mtime: new Date(2026, 0, 1) }))
  console.log('Packaged ' + filename + ' (' + paths.length + ' files)')
}

// Extract our own build artifacts for validation without depending on a system ZIP utility.
export function extract(target, folder) {
  const files = unzipSync(readFileSync(archivePath(target)))
  for (const [name, bytes] of Object.entries(files)) {
    assert.ok(!/[\\:]/.test(name) && name.split('/').every((part) => part && part !== '..' && part !== '.'))
    const file = join(folder, name)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, bytes, { flag: 'wx', mode: name === 'runtime/node' ? 0o755 : 0o644 })
  }
}
