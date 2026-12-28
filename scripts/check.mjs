// Release checks run on the actual archives, independently of the build host.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { archivePath, extract } from './package.mjs'
import { nodeDistribution } from './runtime.mjs'

const app = '/Applications/Winc.app/Contents/MacOS/winc'
const winc = process.env.WINC_BIN || (existsSync(app) ? app : 'winc')
function check(target) {
  const temp = mkdtempSync('dist/check-')
  try {
    const folder = join(temp, 'plugin')
    if (process.platform === 'darwin')
      execFileSync('/usr/bin/unzip', ['-q', archivePath(target), '-d', folder])
    else extract(target, folder)
    if (target?.platform === 'macos') {
      const runtime = join(folder, 'runtime/node')
      execFileSync('lipo', ['-verify_arch', target.arch === 'x64' ? 'x86_64' : 'arm64', runtime], {
        stdio: 'inherit',
      })
      execFileSync('codesign', ['--verify', runtime], { stdio: 'inherit' })
    }
    execFileSync(winc, ['plugin', 'check', folder], { stdio: 'inherit' })
    execFileSync(winc, ['plugin', 'pack', folder, '-o', join(temp, 'checked.zip')], { stdio: 'inherit' })
  } finally {
    rmSync(temp, { recursive: true, force: true })
  }
}
check(nodeDistribution())
check()
