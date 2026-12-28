import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { test } from 'node:test'
import { unzipSync } from 'fflate'
import { pack } from '../scripts/package.mjs'
import { createManifest } from '../src/manifest.mjs'

test('Portable ZIP includes lazy assets and keeps the target runtime out of the community package', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'winc zip-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const folder = join(root, 'plugin')
  const zip = join(root, 'plugin.zip')
  function put(name, data) {
    const path = join(folder, name)
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, data)
  }
  for (const name of ['LICENSE', 'README.md', 'formatter.mjs', 'java/formatter.jar', 'java/lib/jdt.jar'])
    put(name, name)
  put('engines/example.wasm', Buffer.from([0, 97, 115, 109]))
  put('plugin.json', JSON.stringify(createManifest({ bundled: false })))
  pack(folder, null, zip)
  const files = unzipSync(readFileSync(zip))
  assert.deepEqual([...files['engines/example.wasm']], [0, 97, 115, 109])
  assert.equal(Buffer.from(files['java/lib/jdt.jar']).toString(), 'java/lib/jdt.jar')

  put('runtime/node', 'target executable')
  assert.throws(() => pack(folder, null, zip), /runtime/)
  const target = { platform: 'linux', arch: 'arm64' }
  put('plugin.json', JSON.stringify(createManifest({ bundled: true, platform: target.platform })))
  assert.throws(() => pack(folder, target, zip), /LICENSE/)
  put('runtime/LICENSE', 'node license')
  pack(folder, target, zip)
  const bundled = unzipSync(readFileSync(zip))
  assert.equal(Buffer.from(bundled['runtime/node']).toString(), 'target executable')
  assert.equal(Buffer.from(bundled['runtime/LICENSE']).toString(), 'node license')
})

test('Native tools and direct commands select the same files on each platform', () => {
  const roots = {
    macos: '~/Library/Application Support/winc/plugins/iks.formatter',
    linux: '~/.config/winc/plugins/iks.formatter',
    windows: '~/AppData/Roaming/winc/plugins/iks.formatter',
  }
  const community = createManifest({ bundled: false })
  assert.deepEqual(community.platforms, Object.keys(roots))
  for (const [platform, root] of Object.entries(roots)) {
    for (const bundled of [false, true]) {
      const manifest = bundled ? createManifest({ bundled, platform }) : community
      const { settings, commands, formatters, fixers } = manifest.contributes
      const paths = Object.fromEntries(
        settings.filter((s) => s.discover).map((s) => [s.key, s.discover.auto[platform]]),
      )
      const exe = platform === 'windows' ? 'node.exe' : 'node'
      const launcher = !bundled
        ? ['node']
        : platform === 'windows'
          ? [root + '/runtime/node.exe']
          : ['env', '--', root + '/runtime/node']
      if (bundled) {
        assert.deepEqual(manifest.platforms, [platform])
        assert.equal(paths.runtime, root + '/runtime/' + exe)
      }
      const start = [...launcher, '--', root + '/formatter.mjs']
      for (const tool of [...formatters, ...fixers]) {
        const args = tool.command.split(' ').slice(0, start.length)
        assert.deepEqual(
          args.map((word) => word.replace(/\$\{setting:(\w+)\}/g, (_, key) => paths[key])),
          start,
        )
      }
      for (const cmd of commands) {
        const args = [cmd.command, ...cmd.args].slice(0, start.length)
        assert.deepEqual(
          args.map((word) => word.replace('${plugin:dir}', root)),
          start,
        )
      }
    }
  }
})
