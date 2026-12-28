import { closeSync, existsSync, openSync, readSync } from 'node:fs'
import { dirname, join } from 'node:path'

// Identify official Node distributions by the executable, not the build host or folder name.
export function identifyRuntime(header) {
  if (header.length >= 64) {
    if (header.readUInt32LE(0) === 0xfeedfacf) {
      const cpu = header.readUInt32LE(4)
      if (cpu === 0x01000007 || cpu === 0x0100000c)
        return { platform: 'macos', arch: cpu === 0x01000007 ? 'x64' : 'arm64' }
    }
    if (header.readUInt32BE(0) === 0x7f454c46 && header[4] === 2 && header[5] === 1) {
      const cpu = header.readUInt16LE(18)
      if (cpu === 62 || cpu === 183) return { platform: 'linux', arch: cpu === 62 ? 'x64' : 'arm64' }
    }
    if (header.readUInt16LE(0) === 0x5a4d) {
      const pe = header.readUInt32LE(60)
      if (pe + 6 <= header.length && header.readUInt32LE(pe) === 0x4550) {
        const cpu = header.readUInt16LE(pe + 4)
        if (cpu === 0x8664 || cpu === 0xaa64)
          return { platform: 'windows', arch: cpu === 0x8664 ? 'x64' : 'arm64' }
      }
    }
  }
  throw new Error('Expected a macOS, Linux or Windows Node.js executable for x64 or arm64.')
}

export function nodeDistribution() {
  const bin = dirname(process.execPath)
  const dir = process.env.WINC_NODE_DIR || (process.platform === 'win32' ? bin : dirname(bin))
  const runtime = existsSync(join(dir, 'node.exe')) ? join(dir, 'node.exe') : join(dir, 'bin', 'node')
  const license = join(dir, 'LICENSE')
  if (!existsSync(runtime) || !existsSync(license))
    throw new Error(
      'Set WINC_NODE_DIR to the extracted Node.js distribution with its LICENSE or use npm run package:registry.',
    )
  const fd = openSync(runtime, 'r')
  try {
    const header = Buffer.alloc(4096)
    const target = identifyRuntime(header.subarray(0, readSync(fd, header)))
    return { ...target, runtime, license }
  } finally {
    closeSync(fd)
  }
}
