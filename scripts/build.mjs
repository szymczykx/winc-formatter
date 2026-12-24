import { execFileSync } from 'node:child_process'
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { build } from 'esbuild'
import { dprintEngines } from '../src/dprint.mjs'
import { createManifest, id, locales } from '../src/manifest.mjs'

const output = join('dist', id)
if (process.platform !== 'darwin' || process.arch !== 'arm64')
  throw new Error('Build the macOS arm64 distribution on an Apple Silicon Mac.')
const runtime = process.execPath
const license = join(dirname(dirname(runtime)), 'LICENSE')
execFileSync('codesign', ['--verify', runtime])
if (!existsSync(license))
  throw new Error('Use the official Node.js macOS arm64 distribution with its LICENSE file.')

const sdk = join(homedir(), '.sdkman/candidates/java/current')
const env = { ...process.env }
if (!env.JAVA_HOME && existsSync(join(sdk, 'bin/javac'))) env.JAVA_HOME = sdk
// Do not let jars from earlier dependency versions leak into the distribution.
rmSync('target/runtime', { recursive: true, force: true })
execFileSync('mvn', ['-B', '-ntp', '-q', 'package'], { stdio: 'inherit', env })

rmSync(output, { recursive: true, force: true })
mkdirSync(join(output, 'locales'), { recursive: true })
function json(name, data) {
  writeFileSync(join(output, name), JSON.stringify(data, null, 2) + '\n')
}
json('plugin.json', createManifest({ bundled: true }))
cpSync('LICENSE', join(output, 'LICENSE'))
for (const [tag, values] of Object.entries(locales)) json('locales/' + tag + '.json', values)
for (const doc of readdirSync('.').filter((name) => /^(README|OVERVIEW|CHANGELOG).*\.md$/.test(name)))
  cpSync(doc, join(output, doc))
cpSync(runtime, join(output, 'runtime/node'))
cpSync(license, join(output, 'runtime/LICENSE'))

cpSync('target/formatter.jar', join(output, 'java/formatter.jar'))
cpSync('target/runtime', join(output, 'java/lib'), { recursive: true })

await build({
  entryPoints: ['src/formatter.mjs'],
  outdir: output,
  outExtension: { '.js': '.mjs' },
  splitting: true,
  chunkNames: 'engines/[name]-[hash]',
  platform: 'node',
  target: 'node24',
  format: 'esm',
  bundle: true,
  // Leave the bridge and tool integrations readable for catalog reviewers.
  minify: false,
  charset: 'utf8',
  // Replace free CommonJS globals only. Prettier declares its own scoped versions.
  define: { __dirname: 'import.meta.dirname', __filename: 'import.meta.filename' },
  banner: {
    js: 'import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);',
  },
})

// The engines resolve adjacent WASM assets relative to the lazily loaded JS chunks.
function asset(path, dir = 'engines') {
  cpSync(join('node_modules', path), join(output, dir, basename(path)))
}
for (const filename of [
  'clang-format.wasm',
  'gofmt.wasm',
  'shfmt.wasm',
  'zig_fmt.wasm',
  'dart_fmt.wasm',
  'lua_fmt_bg.wasm',
  'ruff_fmt_bg.wasm',
  'taplo_fmt_bg.wasm',
]) {
  asset('@wasm-fmt/' + filename.replace(/(_bg)?\.wasm$/, '') + '/' + filename)
}
for (const language of ['java', 'kotlin', 'rust', 'ruby', 'swift']) {
  const folder = '@scalar/' + language + '-fmt'
  for (const file of readdirSync(join('node_modules', folder))) {
    if (/\.wasm\.br$|\.runtime\.mjs$/.test(file)) asset(folder + '/' + file, '.')
  }
}
for (const engine of Object.values(dprintEngines)) {
  const path = join(output, 'engines', engine + '.wasm')
  cpSync(join('node_modules/@dprint', engine, 'plugin.wasm'), path)
  chmodSync(path, 0o644)
}
asset('@biomejs/wasm-nodejs/biome_wasm_bg.wasm')
asset('@astral-sh/ruff-wasm-web/ruff_wasm_bg.wasm')
asset('@one-ini/wasm/one_ini_bg.wasm')
asset('@prisma/prisma-schema-wasm/src/prisma_schema_build_bg.wasm')
asset('@astrojs/compiler/dist/astro.wasm', '.')

const notices = [
  'Winc Formatter — third-party notices',
  'The original Eclipse JDT and platform libraries are included in java/lib without modifications.',
  'See each jar for the applicable notices. Matching sources are available from Maven Central.',
  'https://repo.maven.apache.org/maven2/org/eclipse/jdt/',
  'https://repo.maven.apache.org/maven2/org/eclipse/platform/',
  ...readdirSync('target/runtime').sort(),
  ...readdirSync('notices')
    .sort()
    .map((file) => readFileSync(join('notices', file), 'utf8')),
  readFileSync('LICENSE', 'utf8').replace(
    '2026 szymczykx',
    'Rich Harris (is-reference, locate-character) and Lyndsey Browning (trie-prefix-tree)',
  ),
  ...['assert-plus', 'isarray', 'railroad-diagrams'].map(
    (name) =>
      name +
      '\n' +
      readFileSync(join('node_modules', name, 'README.md'), 'utf8')
        .split(/\n(?:## )?License\s*\n/)
        .at(-1),
  ),
]
const { packages } = JSON.parse(readFileSync('package-lock.json'))
for (const [folder, pkg] of Object.entries(packages)) {
  if (!folder || pkg.dev || !existsSync(folder)) continue
  notices.push(
    '\n## ' +
      folder.replace('node_modules/', '') +
      ' ' +
      pkg.version +
      ' (' +
      (pkg.license ?? 'see included license') +
      ')',
  )
  for (const name of readdirSync(folder).filter((n) =>
    /^(licenses?|rome-license|notice|third-party-notices)\b/i.test(n),
  )) {
    const path = join(folder, name)
    if (name.toLowerCase() === 'licenses') {
      for (const sub of readdirSync(path)) notices.push(readFileSync(join(path, sub), 'utf8'))
    } else {
      notices.push(readFileSync(path, 'utf8'))
    }
  }
}
writeFileSync(join(output, 'LICENSES.txt'), notices.join('\n') + '\n')
// The registry installs a pinned directory. Only the standalone ZIP includes the macOS runtime.
const registry = join('dist', 'registry', 'plugins', 'formatter')
rmSync(registry, { recursive: true, force: true })
cpSync(output, registry, { recursive: true, filter: (source) => source !== join(output, 'runtime') })
writeFileSync(
  join(registry, 'plugin.json'),
  JSON.stringify(createManifest({ bundled: false }), null, 2) + '\n',
)
console.log('Built ' + output + ' and ' + registry)
