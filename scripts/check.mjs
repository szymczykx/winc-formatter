import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { unzipSync, zipSync } from 'fflate'
import { id, version } from '../src/manifest.mjs'

const app = '/Applications/Winc.app/Contents/MacOS/winc'
const winc = process.env.WINC_BIN || (existsSync(app) ? app : 'winc')
function checkAndPack(folder, bundled) {
  const filename = join('dist', id + '-' + version + (bundled ? '' : '-registry') + '.zip')
  const temp = mkdtempSync('dist/pack-')
  try {
    const packed = join(temp, 'checked.zip')
    execFileSync(winc, ['plugin', 'check', folder], { stdio: 'inherit' })
    execFileSync(winc, ['plugin', 'pack', folder, '-o', packed], { stdio: 'inherit' })
    const files = unzipSync(readFileSync(packed))
    const paths = readdirSync(folder, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) =>
        join(entry.parentPath, entry.name)
          .slice(folder.length + 1)
          .replaceAll('\\', '/'),
      )
    // Winc packs manifest references, but cannot see Node's lazy imports and JDT libraries.
    for (const name of paths) {
      if (!(name in files)) files[name] = readFileSync(join(folder, name))
    }
    assert.deepEqual(Object.keys(files).sort(), paths.sort(), 'Missing files in ZIP')
    // Winc restores executable bits only for Unix ZIP entries.
    assert.ok(files.LICENSE?.length && files['README.md']?.length)
    if (bundled) {
      files['runtime/node'] = [files['runtime/node'], { os: 3, attrs: 0o100755 << 16 }]
    } else {
      const sizes = paths.map((name) => files[name].length)
      assert.ok(!paths.some((name) => name.startsWith('runtime/')))
      assert.ok(paths.length <= 10000 && Math.max(...sizes) <= 64 * 1024 ** 2)
      assert.ok(sizes.reduce((a, b) => a + b, 0) <= 256 * 1024 ** 2)
      assert.equal(new Set(paths.map((p) => p.toLowerCase())).size, paths.length)
    }
    const zip = zipSync(files, { level: 6, mtime: new Date(2026, 0, 1) })
    writeFileSync(filename, zip)
    console.log('Packaged ' + filename + ' (' + paths.length + ' files)')
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
}
checkAndPack(join('dist', id), true)
checkAndPack(join('dist', 'registry', 'plugins', 'formatter'), false)
