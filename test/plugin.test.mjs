import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, symlinkSync } from 'node:fs'
import { homedir, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { after, test } from 'node:test'
import { id } from '../src/manifest.mjs'
import { extract } from '../scripts/package.mjs'
import { nodeDistribution } from '../scripts/runtime.mjs'

// Use the ZIP, with no node_modules or project build output on the runtime classpath.
const registry = process.env.WINC_DISTRIBUTION === 'registry'
const home = mkdtempSync(join(tmpdir(), 'winc-测试 home-'))
after(() => rmSync(home, { recursive: true, force: true }))
writeFileSync(join(home, '.prettierrc'), '{}')
writeFileSync(join(home, '.editorconfig'), 'root=true\n')
writeFileSync(join(home, '.prettierignore'), '')
const platform = { darwin: 'macos', win32: 'windows', linux: 'linux' }[process.platform]
const windows = platform === 'windows'
const config = { macos: 'Library/Application Support', linux: '.config', windows: 'AppData/Roaming' }[
  platform
]
const install = join(home, config, 'winc/plugins', id)
const target = registry ? null : nodeDistribution()
if (target) {
  assert.equal(target.platform, platform, 'Run plugin tests on the target system')
  assert.equal(target.arch, process.arch, 'Run plugin tests on the target architecture')
}
extract(target, install)
const bin = join(home, 'bin')
mkdirSync(bin)
if (!windows) {
  if (registry) symlinkSync(process.execPath, join(bin, 'node'))
  else symlinkSync('/usr/bin/env', join(bin, 'env'))
}
const manifest = JSON.parse(readFileSync(join(install, 'plugin.json')))
const { contributes: plugin } = manifest
const defaults = Object.fromEntries(
  plugin.settings.map(({ key, default: value, discover }) => [key, discover?.auto?.[platform] ?? value]),
)

function run(language, filename, source, settings = {}, task = 'format') {
  const file = join(home, filename)
  const options = { ...defaults, ...settings }
  const tools = task === 'fix' ? plugin.fixers : plugin.formatters
  const command =
    language === 'auto'
      ? plugin.commands.find((c) => c.args.includes('--task=' + task))
      : tools.find((f) => f.language === language)
  const template = language === 'auto' ? command.args : command.command.split(' ').slice(1)
  const expand = (word) =>
    word
      .replaceAll('${plugin:dir}', install)
      .replaceAll('${file:path}', file)
      .replaceAll('{file}', file)
      .replaceAll('{rust-edition}', options.rustEdition ?? '2021')
      .replace(/\$\{setting:(\w+)\}/g, (_, key) => String(options[key]).replace(/^~\//, home + '/'))
  const args = template.map(expand)
  const program = expand(command.command.split(' ')[0])
  return spawnSync(program, args, {
    cwd: home,
    encoding: 'utf8',
    input: source,
    env: {
      PATH: windows && registry ? dirname(process.execPath) : bin,
      HOME: home,
      LANG: 'en_US.UTF-8',
      ...(windows ? { USERPROFILE: home, SystemRoot: process.env.SystemRoot, TEMP: home, TMP: home } : {}),
    },
    timeout: 30000,
  })
}
function format(...args) {
  const result = run(...args)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stderr, '')
  return result.stdout
}

const cases = {
  javascript: ['a.jsx', 'const a=<div data-n={3}>好</div>', 'const a = <div'],
  typescript: ['a.ts', 'const a :number=42', 'const a: number = 42;'],
  tsx: ['a.tsx', 'const A=()=> <b>hi</b>', 'const A = () => <b>hi</b>;'],
  vue: [
    'a.vue',
    '<template><div>{{a}}</div></template><script setup lang="ts">const a:number=1</script>',
    'const a: number = 1;',
  ],
  html: ['a.html', '<main><p   id="one">ok</p><p>two</p></main>', '\n  <p id="one">ok</p>'],
  angular: ['a.component.html', '<div *ngIf="a==1">{{a}}</div>', '{{ a }}'],
  css: ['a.css', 'p{color:red}', '  color: red;'],
  scss: ['a.scss', '$x:red;p{color:$x}', '$x: red;'],
  less: ['a.less', '@x:red;p{color:@x}', '@x: red;'],
  json: ['a.json', '{"x":1}', '"x": 1'],
  markdown: ['a.md', '# Title\n\n-   item', '- item'],
  mdx: ['a.mdx', '# Title\n\n<Badge n={1+2}/>', '<Badge n={1 + 2} />'],
  yaml: ['a.yaml', 'key:   42', 'key: 42'],
  graphql: ['a.graphql', 'query A{thing{name}}', '  thing {'],
  xml: ['pom.xml', '<root><name>中文</name></root>', '\n  <name>中文</name>'],
  sql: ['a.sql', 'select id from test where x=1', 'x = 1'],
  java: ['有 空格.java', 'class Example{boolean ok(int x){return x>0;}}', '\n        return x > 0;'],
  handlebars: ['card.hbs', '<div   class="hello">{{#if   active}}<p>Yes</p>{{/if}}</div>', '{{#if active}}'],
  svg: ['icon.svg', '<svg><path d="M0 0"/></svg>', '\n  <path'],
  wxs: ['a.wxs', 'var id=1', 'var id = 1;'],
  wxml: ['card.wxml', '<view    wx:if="{{ok}}"><text>Hi</text></view>', '<view wx:if="{{ok}}">'],
  wxss: ['card.wxss', '.test{margin:10rpx}', 'margin: 10rpx;'],
  astro: ['page.astro', '---\nconst title="Hello"\n---\n<h1>{title}</h1>', 'const title = "Hello";'],
  svelte: ['App.svelte', '<script>let n=1</script><h1>{n}</h1>', 'let n = 1;'],
  php: ['index.php', '<?php function sum($x,$y){return $x+$y;}', 'return $x + $y;'],
  pug: ['card.pug', 'p(  id="demo" ) Hello', 'Hello'],
  liquid: ['card.liquid', '<div>{{product.title}}</div>', '{{ product.title }}'],
  jinja: ['card.jinja', '<div>\n<p>{{user}}</p>\n</div>', '\n  <p>'],
  nunjucks: ['card.njk', '<div>\n<p>{{user}}</p>\n</div>', '\n  <p>'],
  nginx: ['nginx.conf', 'server {listen 80;location / {return 200;}}', 'listen 80;'],
  latex: ['paper.tex', '\\begin{itemize}\n\\item Hello\n\\end{itemize}', '  \\item'],
  solidity: ['A.sol', 'contract A{uint public x=1;}', 'x = 1;'],
  prisma: ['schema.prisma', 'model User {\nid  Int @id\nname String\n}', '\n  id'],
  sass: ['a.sass', 'body\n    color:  red', '  color: red'],
  toml: ['Cargo.toml', '[package]\nname="demo"', 'name = "demo"'],
  python: ['app.py', 'def add(x,y):return x+y', '\n    return x + y'],
  go: ['main.go', 'package main\nfunc f()int{return 1}', 'func f() int { return 1 }'],
  shell: ['test.sh', 'if true;then\necho "ok"\nfi', '\n  echo "ok"'],
  lua: ['a.lua', 'local n=1+2', 'local n = 1 + 2'],
  zig: ['a.zig', 'const x=1+2;', 'const x = 1 + 2;'],
  dart: ['a.dart', 'void main(){print("ok");}', '  print("ok");'],
  kotlin: ['Test.kt', 'fun sum(x:Int,y:Int)=x+y', 'x + y'],
  ruby: ['a.rb', 'def add(x,y)\nx+y\nend', '  x + y'],
  rust: ['main.rs', 'fn main(){let x=1;}', '    let x = 1;'],
  swift: ['main.swift', 'func add(_ x:Int,_ y:Int)->Int{return x+y}', 'return x + y'],
  c: ['a.c', 'int main(){return 0;}', 'int main() { return 0; }'],
  cpp: ['a.cpp', 'int f(int x){return x+1;}', 'return x + 1;'],
  'objective-c': ['a.m', '@interface Foo:NSObject\n-(void)run:(int)x;\n@end', '- (void)run:(int)x;'],
  'objective-cpp': ['a.mm', 'int f(){return 1+2;}', 'return 1 + 2;'],
  csharp: ['a.cs', 'class A{void Run(){int x=1;}}', 'int x = 1;'],
  protobuf: ['test.proto', 'syntax="proto3";message P{int32 a=1;}', 'int32 a = 1;'],
  verilog: ['a.sv', 'module test; logic a; assign a=1; endmodule', 'assign a = 1;'],
  dockerfile: ['Dockerfile', 'from alpine\nrun   echo hi', 'FROM alpine'],
  fsharp: ['Example.fs', 'module Demo\nlet x=1+2', 'let x = 1 + 2'],
  typst: ['a.typ', '#let x=1+2', '#let x = 1 + 2'],
  ini: ['a.ini', '[s]\nkey=1', 'key = 1'],
  vb: ['Hello.vb', 'Module M\nSub Main()\nDim x As Integer=1\nEnd Sub\nEnd Module', 'Dim x As Integer = 1'],
  nix: ['default.nix', '{foo=1;}', 'foo = 1;'],
  kdl: ['a.kdl', 'node    "str"  a=1\n', 'node str a=1'],
  glsl: ['a.glsl', 'void main(){gl_Position=vec4(1.0);}', 'gl_Position = vec4(1.0);'],
  clojure: ['a.clj', '(defn foo [x]\n(+ x 1))', '\n  (+ x 1)'],
  properties: ['application.properties', 'app.name=测试', 'app.name = 测试'],
}
test('Each native registration has a fixture', () => {
  assert.deepEqual(
    plugin.formatters
      .filter((f) => !f.when.settings.basic)
      .map((f) => f.language)
      .sort(),
    Object.keys(cases).sort(),
  )
})
for (const [language, [file, input, expected]] of Object.entries(cases)) {
  test(language + ' formats and is idempotent', () => {
    const output = format(language, file, input)
    assert.ok(output.includes(expected), output)
    assert.notEqual(output.trim(), input.trim(), 'Fixture must require formatting')
    assert.equal(format('auto', file, input), output)
    assert.equal(format(language, file, output), output)
  })
}
test('Background command works without the configured native runner', () => {
  const options = { runner: '/missing', singleQuote: true, semi: false, indent: 4 }
  assert.equal(
    format('auto', "方 法's.js", 'if(ok){run("你好")}', options),
    "if (ok) {\n    run('你好')\n}\n",
  )
  assert.match(
    format('auto', 'Hello.java', 'record Hello(int n){int f(){return n;}}', { javaIndent: 2 }),
    /\n    return n;/,
  )
  assert.match(
    format('auto', '查询.sql', 'select * from dual where a=:id', {
      dialect: 'plsql',
      keywords: 'upper',
    }),
    /SELECT[\s\S]*WHERE\n  a = :id/,
  )
})
test('Handles comments, annotations and anonymous classes without a Java build', () => {
  const input =
    'class Demo{@Bean Object adapter(){return new Adapter(){@Override protected boolean check(Handler h){return h.getType()==Controller.class;}};}}'
  const output = format('java', 'Demo.java', input)
  assert.match(
    output,
    /@Override\n +protected boolean check\(Handler h\) \{\n +return h.getType\(\) == Controller.class;/,
  )
  assert.match(
    format('java', 'module-info.java', 'module test.demo{requires java.base;}'),
    /\n    requires java.base;/,
  )
})
test('Project config overrides defaults, respects ignore files and never edits disk', () => {
  const dir = join(home, 'web')
  mkdirSync(dir)
  writeFileSync(join(dir, 'a.js'), 'unsaved buffer differs')
  writeFileSync(join(dir, '.prettierrc'), '{"singleQuote":true, "semi":false}')
  writeFileSync(join(dir, '.editorconfig'), 'root=true\n[*]\nindent_style=space\nindent_size=4\n')
  const source = 'if(a){f("123")}'
  assert.equal(
    format('javascript', 'web/a.js', source, { projectConfig: true }),
    "if (a) {\n    f('123')\n}\n",
  )
  assert.equal(format('javascript', 'web/a.js', source), 'if (a) {\n  f("123");\n}\n')
  writeFileSync(join(dir, '.prettierignore'), 'a.js\n')
  assert.equal(format('javascript', 'web/a.js', source), source)
  assert.equal(readFileSync(join(dir, 'a.js'), 'utf8'), 'unsaved buffer differs')
})
test('Empty buffers, UTF-8 BOM, CRLF and non-ASCII text', () => {
  assert.equal(format('javascript', 'a.js', '   \n'), '   \n')
  assert.equal(
    format('javascript', 'a.js', '\uFEFFlet x="你好";\r\nx++'),
    '\uFEFFlet x = "你好";\r\nx++;\r\n',
  )
})
for (const [lang, file, source] of [
  ['java', 'A.java', 'class A{boolean f( {'],
  ['javascript', 'a.js', 'const = 1'],
  ['xml', 'a.xml', '<root><bad>'],
  ['sql', 'a.sql', "select 'unterminated"],
]) {
  test('No document replacement on invalid ' + lang, () => {
    const result = run(lang, file, source)
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /Winc Formatter/)
    assert.equal(result.stdout, '')
  })
}

test('Missing JDK returns a clear error and no replacement', () => {
  const result = run('java', 'A.java', 'class A{}', {
    javaEngine: 'jdt',
    javaHome: join(home, 'missing JDK'),
  })
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /JDK 17/)
  assert.equal(result.stdout, '')
})

test('Logging from project configuration cannot become source code', () => {
  const dir = join(home, 'configured')
  mkdirSync(dir)
  writeFileSync(join(dir, 'prettier.config.mjs'), "console.log('loading'); export default {semi:false}")
  const untrusted = run('javascript', 'configured/a.js', 'const a=3')
  assert.equal(untrusted.status, 0)
  assert.equal(untrusted.stderr, '')
  assert.equal(untrusted.stdout, 'const a = 3;\n')
  const result = run('javascript', 'configured/a.js', 'const a=3', { projectConfig: true })
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout, 'const a = 3\n')
  assert.match(result.stderr, /loading/)
})

test('XML text in MyBatis expressions is not stripped', () => {
  const input =
    '<mapper><select id="get">select * from a <if test="id != null">where id = #{id}</if> order by id</select></mapper>'
  const output = format('auto', 'Mapper.xml', input)
  assert.match(output, /from a <if test="id != null">where id = #\{id\}<\/if> order by id/)
})

test('The Winc 0.3.1030 language catalog and Pug have separate formatting and fix registrations', () => {
  const full = plugin.formatters.map((t) => t.language)
  assert.equal(new Set(full).size, 129)
  assert.deepEqual(
    plugin.fixers.map((t) => t.language),
    full,
  )
  assert.equal(defaults.basic, false)
  assert.equal(defaults.fixers, false)
  assert.ok(plugin.fixers.every((t) => t.when.settings.fixers && t.command.includes('--task=fix')))
  assert.ok(
    plugin.commands.every(
      (c) => c.shell === false && c.stdin === 'document' && c.output === 'replaceDocument',
    ),
  )
  assert.deepEqual(
    plugin.keybindings.map((k) => k.key),
    ['ctrl+alt+f', 'ctrl+alt+f', 'ctrl+alt+shift+f'],
  )
  for (const binding of plugin.keybindings) {
    const cmd = plugin.commands.find((c) => id + '.' + c.id === binding.command)
    assert.deepEqual(binding.when, cmd.when)
  }
})

test('All basic language registrations preserve indentation, trailing spaces and tabs', () => {
  const sample = '\tdata,  \r\n+lines\n\tvalue\t'
  const expected = '\tdata,  \r\n+lines\r\n\tvalue\t\r\n'
  for (const entry of plugin.formatters.filter((f) => f.when.settings.basic)) {
    assert.equal(format(entry.language, 'sample', sample, { basic: true }), expected, entry.language)
  }
  assert.equal(format('auto', 'a.diff', sample, { basic: true }, 'text'), expected)
})

test('Text mode honors EditorConfig without changing patch content by default', () => {
  const dir = join(home, 'text')
  mkdirSync(dir)
  writeFileSync(
    join(dir, '.editorconfig'),
    'root=true\n[*.scala]\nend_of_line=lf\ntrim_trailing_whitespace=true\ninsert_final_newline=false\n',
  )
  assert.equal(format('scala', 'text/a.scala', 'val a = 1  \r\nval b = 2 \r\n'), 'val a = 1\nval b = 2')
  assert.equal(format('diff', 'text/a.diff', ' \n+abc \n'), ' \n+abc \n')
})

test('Fixers remove repeated BOMs and repair mixed line endings for each language', () => {
  for (const entry of plugin.fixers) {
    const filename = cases[entry.language]?.[0] ?? 'sample'
    const sample = ['javascript', 'typescript', 'tsx', 'css'].includes(entry.language) ? '/*ok*/' : '# text'
    const text = sample + '\n' + sample + '\r\n'
    assert.equal(
      format(entry.language, filename, '\uFEFF\uFEFF' + text, { fixers: true }, 'fix'),
      '\uFEFF' + text.replace(/\r/g, ''),
      entry.language,
    )
  }
})

test('Fixes are separate from formatting and apply only on request', () => {
  assert.equal(format('javascript', 'one.js', 'let x=1;console.log(x)'), 'let x = 1;\nconsole.log(x);\n')
  for (const [file, source, output] of [
    ['a.js', 'let x=1;console.log(x)', 'const x=1;console.log(x)'],
    ['a.ts', 'let x:number=1;console.log(x)', 'const x:number=1;console.log(x)'],
    ['a.tsx', 'let x=<div/>;console.log(x)', 'const x=<div/>;console.log(x)'],
    ['a.py', 'import a, b\r\nname=f"中文😀";\r\n', 'import a\r\nimport b\r\nname="中文😀"\r\n'],
  ]) {
    assert.equal(format('auto', file, source, { fixers: true }, 'fix'), output)
    assert.equal(format('auto', file, output, { fixers: true }, 'fix'), output)
  }
  for (const [file, source] of [
    ['x.js', 'let = ;'],
    ['x.py', 'def broken(:'],
  ]) {
    const r = run('auto', file, source, { fixers: true }, 'fix')
    assert.notEqual(r.status, 0, file)
    assert.equal(r.stdout, '')
  }
})

test('PostgreSQL migration with anonymous and tagged dollar bodies: both entries and repeat formatting', () => {
  const block = "$$\nBEGIN\n    RAISE NOTICE '中文';\nEND $$"
  const fn = '$cleanup$\nBEGIN\n  RETURN $$unchanged$$;\nEND\n$cleanup$'
  const sql = [
    '-- migration',
    'BEGIN;',
    '',
    '-- step one',
    'select 1;',
    '',
    '-- step two',
    'DO ' + block + ';',
    'create function f() returns text as ' + fn + ' language plpgsql;',
    'select 1::int as v where id=$1;',
    'COMMIT;',
  ].join('\n')
  const output = format('sql', 'migration.sql', sql)
  assert.ok(output.includes(block) && output.includes(fn))
  assert.match(output, /id = \$1/)
  assert.equal(output, format('auto', 'migration.sql', sql))
  assert.equal(output, format('sql', 'migration.sql', output))
  assert.equal(output, format('sql', 'migration.sql', sql, { dialect: 'postgresql' }))
  const manual = run('sql', 'migration.sql', sql, { dialect: 'sql' })
  assert.notEqual(manual.status, 0)
  assert.equal(manual.stdout, '')
  assert.equal(run('sql', 'broken.sql', 'DO $$ BEGIN null;').stdout, '')
})

test('SQL hints in comments and strings do not override bind placeholders', () => {
  const source = "-- DO $$ begin\nselect 'abc::int', '$$' /* $tag$ */ from dual where id=:id;"
  assert.equal(format('sql', 'a.sql', source), format('sql', 'a.sql', source, { dialect: 'plsql' }))
  assert.match(format('auto', 'a.mysql', 'select `a` from `t` where x=1;'), /x = 1/)
  assert.match(format('auto', 'a.pgsql', 'select 1::int;'), /1::int/)
})

test('PostgreSQL operators and escape literals independently select the dialect', () => {
  for (const [expr, expected] of [
    ["data->>'name'", "data ->> 'name'"],
    ["data->'key'", "data -> 'key'"],
    ['fn(a=>1)', 'a => 1'],
    [String.raw`E'a\nb'`, String.raw`E'a\nb'`],
    [String.raw`e'it\'s here'`, String.raw`e'it\'s here'`],
  ]) {
    const source = 'select ' + expr + ' from demo where n=-1;'
    const output = format('sql', 'query.sql', source)
    assert.ok(output.includes(expected), output)
    assert.match(output, /n = -1/)
    assert.equal(output, format('sql', 'query.sql', source, { dialect: 'postgresql' }))
    assert.equal(output, format('auto', 'query.sql', output))
  }
})

test('SQL keeps the original buffer when formatting splits an operator or literal prefix', () => {
  for (const expr of ["data->>'name'", 'fn(a=>1)', String.raw`E'a\nb'`]) {
    const source = '\uFEFFselect ' + expr + '\r\nfrom demo where x=1;'
    assert.equal(format('auto', 'query.sql', source, { dialect: 'sql' }), source)
  }
  const custom = 'select a @@@@ b, 1::int;'
  assert.equal(format('sql', 'query.sql', custom), custom)
  const quoted = 'select \'x->>y\', "a=>b" from dual /* ->> */ where id=:id;'
  assert.match(format('sql', 'query.sql', quoted), /id = :id/)
  const mysql = 'select `a` from `t` where `a`=`b`;'
  assert.match(format('sql', 'query.sql', mysql), /`a` = `b`/)
})

const mysqlJson = "select\n  id,\n  # customer name\n  data->>'$.name' as name\nfrom t;"
const tsqlVars = 'select @i from #tmp where @i<@n;'
const oracleArgs = "select fn(a=>1),N'abc' from dual where id=:name;"

function checkDialect(input, dialect, expected) {
  const output = format('sql', 'query.sql', input)
  assert.match(output, expected)
  assert.equal(output, format('sql', 'query.sql', input, { dialect }))
  assert.equal(output, format('auto', 'query.sql', input))
  assert.equal(output, format('auto', 'query.sql', output))
}

test('MySQL hash comments end before JSON expressions, even without a space after #', () => {
  checkDialect("select data->>'$.name' from t where id=@id;", 'mysql', /data ->> '\$\.name'[\s\S]*id = @id/)
  checkDialect(mysqlJson, 'mysql', /# customer name\n\s+data ->> '\$\.name' as name/)
  checkDialect("select @v, #note :id ::int\ndata->'$.id' from t;", 'mysql', /#note :id ::int\n\s+data -> /)
})

test('SQL never moves a table or column onto a possible hash comment line', () => {
  for (const input of [
    'select * from #note\ncustomers where id=1;',
    'select id,\n#customer.name\nname from t;',
  ]) {
    assert.equal(format('sql', 'query.sql', input), input)
  }
  checkDialect("select id,\n#>> comment\ndata->>'$.id' from t;", 'mysql', /#>> comment\n\s+data ->> /)
})

test('SQL Server GO stays on its own line through both formatter entrypoints', () => {
  const input = 'CREATE TABLE dbo.Users (Id INT NOT NULL)\nGO\nINSERT INTO dbo.Users VALUES (1)\nGO\n'
  checkDialect(input, 'transactsql', /NOT NULL\)\nGO\nINSERT INTO[\s\S]*\(1\)\nGO\n/)
  for (const entry of ['sql', 'auto']) {
    assert.equal(format(entry, 'query.sql', input, { dialect: 'sql' }), input)
    assert.equal(format(entry, 'query.pgsql.sql', input), input)
  }
  const counted = 'select 1\r\ngo 2 -- repeat\r\nselect 2\r\nGO'
  const output = format('sql', 'query.sql', counted, { keywords: 'upper' })
  assert.match(output, /1\r\nGO 2 -- repeat\r\nSELECT[\s\S]*2\r\nGO/)
  assert.equal(format('auto', 'query.sql', counted, { keywords: 'upper' }), output)
  assert.equal(format('auto', 'query.sql', output, { keywords: 'upper' }), output)
})

test('SQL Server comparisons keep variables and temporary table names intact', () => {
  checkDialect(tsqlVars, 'transactsql', /@i\s+from\s+#tmp\s+where\s+@i < @n/)
  checkDialect(
    'select #tmp.id from #tmp join #other on #tmp.id=#other.id;',
    'transactsql',
    /#tmp\.id = #other\.id/,
  )
  checkDialect(
    'select @@ROWCOUNT from ##tmp where id=@id;',
    'transactsql',
    /@@ROWCOUNT\s+from\s+##tmp\s+where\s+id = @id/,
  )
})

test('Oracle bind parameters take priority over named argument arrows', () => {
  checkDialect("select fn(a=>:name),N'abc' from dual;", 'plsql', /a => :name\),\s+N'abc'/)
  checkDialect(oracleArgs, 'plsql', /a => 1\),\s+N'abc'\s+from\s+dual\s+where\s+id = :name/)
})

test('SQL protection rejects damaged comments, variables, table names and literal prefixes', () => {
  for (const sql of [mysqlJson, tsqlVars, 'select @id;', 'select * from #tmp;', "select N'abc' from dual;"]) {
    const input = '\uFEFF' + sql.replaceAll('\n', '\r\n') + '\r\n\r\n'
    assert.equal(format('sql', 'query.sql', input, { dialect: 'postgresql' }), input)
    assert.equal(format('auto', 'query.pgsql.sql', input), input)
  }
  assert.match(
    format('sql', 'query.pgsql.sql', mysqlJson, { dialect: 'mysql' }),
    /# customer name\n\s+data ->> /,
  )
})

test('SQL compact operators still format placeholders, variables and unary signs', () => {
  checkDialect('select * from t where a=? and b!=? and c!=-1;', 'sql', /a = \?\s+and b != \?\s+and c != -1/)
  checkDialect('select * from t where id=@id;', 'transactsql', /id = @id/)
  checkDialect(
    'select * from t where a=? and id=@id and b!=-1;',
    'transactsql',
    /a = \?\s+and id = @id\s+and b != -1/,
  )
})

test('SQL leaves an ambiguous compact <@ intact unless the dialect is known', () => {
  const sql = 'select x<@y from t;'
  assert.equal(format('sql', 'query.sql', sql), sql)
  assert.match(format('sql', 'query.pgsql.sql', sql), /x <@ y/)
  assert.match(format('sql', 'query.tsql.sql', sql), /x < @y/)
  checkDialect('select x<@y from t where id=$1;', 'postgresql', /x <@ y/)
})

test('SQL dialect hints inside comments, strings and dollar bodies stay local', () => {
  const sql =
    "select '#x @var :id'::text, /* # tmp @id */ data#>>'{name}', arr <@ other from t -- # @n :bind\nwhere id=1;"
  checkDialect(sql, 'postgresql', /data #>> '\{name\}',\s+arr <@ other[\s\S]*id = 1/)
  const body = "$fn$begin -- # :x @var\n return 'abc'; end$fn$"
  const output = format('auto', 'query.sql', 'select ' + body + ' where x=$1;', { keywords: 'upper' })
  assert.ok(output.includes(body))
  assert.match(output, /WHERE\s+x = \$1/)
})

test('SQL inline hash operators cannot move later expressions into MySQL comments', () => {
  for (const operator of ['#>', '#>>', '#-', '#=']) {
    const prose = 'select amount ' + operator + ' comment where foo=1\n - discount AS net from orders;'
    assert.equal(format('sql', 'order.sql', prose), prose)
    const input = 'select amount ' + operator + ' discount\n - discount AS net from orders;'
    for (const [language, file, settings] of [
      ['sql', 'order.sql', {}],
      ['auto', 'order.mysql.sql', {}],
      ['sql', 'order.sql', { dialect: 'mysql' }],
      ['auto', 'order.pgsql.sql', {}],
    ]) {
      const output = format(language, file, input, settings)
      assert.ok(output.includes(operator + ' discount\n'), output)
      assert.match(output, /\n\s*-\s*discount AS net/i)
      assert.equal(output, format(language, file, output, settings))
    }
  }
})

test('PostgreSQL hash paths require evidence before the hash or an explicit dialect', () => {
  const query = "select data#>>'{a,b}' from demo where n=-1;"
  checkUnchanged('sql', 'query.sql', query)
  const expected = format('sql', 'query.sql', query, { dialect: 'postgresql' })
  assert.match(expected, /data #>> '\{a,b\}'[\s\S]*n = -1/)
  assert.equal(format('auto', 'query.pgsql.sql', query), expected)
  assert.equal(format('sql', 'query.pgsql.sql', expected), expected)
  checkDialect(
    "select data::jsonb#>>'{a,b}' from demo where n=-1;",
    'postgresql',
    /#>> '\{a,b\}'[\s\S]*n = -1/,
  )
  for (const lhs of ['1 as id', 'true', 'current_date', 'alias', '1 as label']) {
    for (const tail of ['', '\nlimit 1;', '\n;']) {
      const input = 'select ' + lhs + "#>>'{a}' from t where 1=0" + tail
      checkUnchanged('sql', 'query.sql', input)
    }
  }
  checkUnchanged('sql', 'a.sql', "select 1::int; select true#>>'{a}' from t where 1=0;")
  checkUnchanged('sql', 'a.sql', "select '::jsonb', true#>>'{a}' from t where 1=0;")
})

test('SQL cannot promote possible MySQL comment text to an executable clause', () => {
  for (const [prefix, comment, suffix] of [
    ['select 1 ', "#> '{a}' where 1=0", ';'],
    ['select 1 ', '#> WHERE name=:name', ';'],
    ['select 1 ', "#>> '{a}' union select 2", ';'],
    ['select 1 ', "#- '{a}' limit 0", ';'],
    ['select 1 ', "#= '{a}' from t", ';'],
    ['select id', "#>>'{a}' from t where 1=0", 'from orders;'],
    ['select id from customers', "#>'{a}' from t where x=1", ';'],
    ['select * from ', '#note where x=1', 'customers;'],
    ['select @id from ', '#foo where id=1', 'customers;'],
    ['select 1 ', "#> '{a}' union select 2", ''],
  ]) {
    const input = prefix + comment + '\n' + suffix
    checkUnchanged('sql', 'orders.sql', input)
    const upper = format('auto', 'orders.sql', input, { keywords: 'upper' })
    assert.ok(upper.includes(comment + '\n'), upper)
    const explicit = format('sql', 'orders.mysql.sql', input)
    assert.ok(explicit.includes(comment + '\n'), explicit)
    assert.equal(explicit, format('auto', 'orders.mysql.sql', explicit))
  }
  const table = 'select * from #tmp where id=1\nand code=2;'
  assert.match(format('sql', 'a.tsql.sql', table), /#tmp\s+where\s+id = 1\s+and code = 2/)
  const path = "select payload #> '{x}' from t where id=1;"
  assert.match(format('sql', 'a.pgsql.sql', path), /payload #> '\{x\}'\s+from\s+t\s+where\s+id = 1/)
})

test('Keyword casing keeps ClickHouse columns and table identifiers intact', () => {
  for (const [keywords, input, expected] of [
    [
      'upper',
      "select name, database from system.tables where name='users';",
      /name,\s+database\s+from\s+system.tables\s+where\s+name = 'users'/,
    ],
    [
      'lower',
      'SELECT N, NAME, DATA FROM Test WHERE NAME=1;',
      /N,\s+NAME,\s+DATA\s+FROM\s+Test\s+WHERE\s+NAME = 1/,
    ],
  ]) {
    const output = format('sql', 'a.sql', input, { dialect: 'clickhouse', keywords })
    assert.match(output, expected)
    assert.equal(format('auto', 'a.clickhouse.sql', input, { keywords }), output)
    assert.equal(format('sql', 'a.clickhouse.sql', output, { keywords }), output)
  }
  const query = 'select name, data from t where name=1;'
  assert.match(format('auto', 'a.oracle.sql', query, { keywords: 'upper' }), /name,\s+data[\s\S]*name = 1;/)
  assert.match(
    format('auto', 'a.sql', 'select x from t where id=1;', { keywords: 'upper' }),
    /SELECT\s+x\s+FROM\s+t\s+WHERE\s+id = 1;/,
  )
})

test('SQL preserves newlines between adjacent string literals, including explicit PostgreSQL', () => {
  for (const input of ["select 'foo'\n'bar'::text;", "select E'a'\r\n'b'\r\n'c';", "select 'a'\n'b';"]) {
    assert.equal(format('sql', 'query.sql', input), input)
    assert.equal(format('auto', 'query.pgsql.sql', input), input)
    assert.equal(format('sql', 'query.sql', input, { dialect: 'postgresql' }), input)
  }
})

test('SQLite keeps numbered, positional and named parameters bound in order', () => {
  checkDialect('select ?2, ?1;', 'sqlite', /\?2,\s+\?1/)
  checkDialect('select * from t where id=? and col=:v;', 'sqlite', /id = \?\s+and col = :v/)
  checkDialect('select ?2, :v, @name, $id, ?1;', 'sqlite', /\?2,\s+:v,\s+@name,\s+\$id,\s+\?1/)
  checkDialect('select * from t where id=?12 and col=:v;', 'sqlite', /id = \?12\s+and col = :v/)
  const source = '\uFEFFselect ?2, ?1;\r\n\r\n'
  assert.equal(format('sql', 'query.sql', source, { dialect: 'sql' }), source)
  assert.equal(format('auto', 'query.pgsql.sql', source), source)
})

test('SQLite read-only fixtures preserve actual bindings and literal bytes', async () => {
  const { DatabaseSync } = await import('node:sqlite')
  const db = new DatabaseSync(':memory:')
  try {
    for (const [input, params] of [
      ['select ?2 as b, ?1 as a;', [{ '?1': 11, '?2': 22 }]],
      ['select ? as a, :v as b;', [{ ':v': 22 }, 11]],
      ["select 1,\r\n 'a\nb' as body;", []],
      ["select hex('line1\r\nline2') as data,\n 1;", []],
    ]) {
      const expected = db.prepare(input).get(...params)
      for (const name of ['sample.sql', 'sample.sqlite.sql']) {
        const output = format('auto', name, input)
        assert.deepEqual(db.prepare(output).get(...params), expected)
      }
    }
  } finally {
    db.close()
  }
})

test('SQL checks final line endings in quoted text, comments and dollar bodies', () => {
  for (const input of [
    "select 1,\r\n 'a\nb';",
    "select 1,\n 'a\r\nb';",
    'select 1,\r\n "a\nb";',
    'select 1;\n/* a\r\nb */ select 2;',
    'select 1;\r\nDO $$\nBEGIN\nEND $$;',
    'select 1;\nDO $body$\r\nBEGIN\r\nEND $body$;',
  ]) {
    const source = '\uFEFF' + input
    assert.equal(format('sql', 'query.sql', source), source)
    assert.equal(format('auto', 'query.sql', source), source)
    assert.equal(format('auto', 'query.sql', source, { fixers: true }, 'fix'), source)
  }
  const safe = format('sql', 'query.sql', 'select 1,\r\n2\nfrom t where id=1;')
  assert.match(safe, /id = 1;\r\n$/)
  assert.doesNotMatch(safe, /(?<!\r)\n/)
})

test('SQL menu dialects preserve comments, quoted clues and statement boundaries', () => {
  const source = "select 'x--:n #tmp' as label, 1 as n /* ?2 */ from t where id=1; -- note"
  for (const dialect of plugin.settings.find((s) => s.key === 'dialect').options) {
    if (dialect === 'auto') continue
    const output = format('sql', 'sample.sql', source, { dialect })
    assert.match(output, /'x--:n #tmp'[\s\S]*\/\* \?2 \*\/[\s\S]*id = 1;\s*-- note/, dialect)
    assert.equal(format('auto', 'sample.' + dialect + '.sql', source), output, dialect)
    assert.equal(format('sql', 'sample.sql', output, { dialect }), output, dialect)
  }
})

test('Rust uses the edition supplied by Winc and the shortcut defaults to 2021', () => {
  const modern = 'async fn fetch(){let value=1;}'
  const expected = 'async fn fetch() {\n    let value = 1;\n}\n'
  assert.equal(format('auto', 'demo.rs', modern), expected)
  for (const rustEdition of ['2018', '2021', '2024'])
    assert.equal(format('rust', 'demo.rs', modern, { rustEdition }), expected)
  const old = run('rust', 'demo.rs', modern, { rustEdition: '2015' })
  assert.notEqual(old.status, 0)
  assert.match(old.stderr, /2015/)
  assert.equal(old.stdout, '')
  assert.match(format('rust', 'demo.rs', 'fn async(){}', { rustEdition: '2015' }), /fn async\(\) \{\}/)
})

test('YAML preserves final blank lines in keep-chomping blocks through both commands', () => {
  for (const [indicator, eol, count] of [
    ['|+', '\n', 3],
    ['>+', '\r\n', 4],
    ['|2+', '\n', 0],
  ]) {
    const block = 'body: ' + indicator + eol + '  text' + eol.repeat(count)
    const input = '\uFEFFkey:    1' + eol + block
    const expected = '\uFEFFkey: 1' + eol + block
    assert.equal(format('yaml', 'sample.yaml', input), expected)
    assert.equal(format('auto', 'sample.yml', input), expected)
    assert.equal(format('yaml', 'sample.yaml', expected), expected)
  }
})

test('YAML trailing indentation without a final newline keeps block content and blank lines', () => {
  for (const [indicator, eol, tail, expected, formatted = indicator] of [
    ['|+', '\n', '\n  ', '\n'],
    ['>+', '\r\n', '\r\n\r\n  ', '\r\n\r\n'],
    ['|2+', '\n', '\n  \n  ', '\n\n'],
    ['>+2', '\n', '\n\n ', '\n\n', '>2+'],
    ['|+', '\n', '\n    ', '\n    '],
  ]) {
    const block = 'body: ' + indicator + eol + '  text'
    const source = '\uFEFFkey:    1' + eol + block + tail
    const output = '\uFEFFkey: 1' + eol + 'body: ' + formatted + eol + '  text' + expected
    assert.equal(format('yaml', 'sample.yaml', source), output)
    assert.equal(format('auto', 'sample.yml', source), output)
    assert.equal(format('yaml', 'sample.yaml', output), output)
  }
})

test('YAML terminal literal and folded blocks respect a missing final newline', () => {
  for (const style of ['|', '>', '|2', '>2', '|-', '>-', '|+', '>+']) {
    const eol = style.startsWith('|') ? '\n' : '\r\n'
    const last = 'body: ' + style + ' # value' + eol + '  text'
    const source = 'key:    1' + eol + last
    const expected = 'key: 1' + eol + last
    assert.equal(format('yaml', 'sample.yaml', source), expected)
    assert.equal(format('auto', 'sample.yml', source), expected)
    assert.equal(format('yaml', 'sample.yaml', expected), expected)
  }
  assert.equal(format('auto', 'sample.yaml', 'body: |\n  text'), 'body: |\n  text')
  assert.equal(format('auto', 'sample.yaml', 'key:   1\n# |+'), 'key: 1\n# |+\n')
  assert.equal(format('auto', 'sample.yaml', 'body: |+\n  text\nkey:   1'), 'body: |+\n  text\nkey: 1\n')
})

test('Mixed line endings inside multiline content survive dedicated formatters', () => {
  for (const [file, source] of [
    ['a.js', 'const x=1;\r\nconst s = `a\nb`;'],
    ['a.rs', 'const N:u8=1;\r\nconst S:&str=r#"a\nb"#;'],
    ['a.py', 'n=1\r\nx="""a\nb"""'],
    ['a.sh', "v=1\r\ncat <<'EOF'\na\nb\nEOF\n"],
    ['a.lua', 'local n=1\r\nlocal x=[[a\nb]]'],
    ['a.xml', '<doc>\r\n<val><![CDATA[a\nb]]></val>\n</doc>'],
    ['a.md', 'A\r\n\n```text\na\nb\n```\n'],
  ]) {
    assert.equal(format('auto', file, source), source, file)
  }
})

function checkUnchanged(language, file, input) {
  assert.equal(format(language, file, input), input, file)
  assert.equal(format('auto', file, input), input, file)
}

test('Embedded Ruby DATA and PHP output keep their exact bytes and EOF', () => {
  checkUnchanged('ruby', 'data.rb', 'print( DATA.read )\n__END__\nabc\n\n\n')
  checkUnchanged('ruby', 'data.rb', 'print DATA.read\r\n__END__\r\nabc')
  checkUnchanged('php', 'data.php', '<?php $i=1; __halt_compiler();ABC')
  checkUnchanged('php', 'data.php', '<?php $i=1; __halt_compiler /* payload */ ();ABC')
  checkUnchanged('php', 'data.php', '<?php $i=1; __halt_compiler();\nABC\n\n\n')
  checkUnchanged('php', 'output.php', '<?php $i=1;?>Hi!')
  checkUnchanged('php', 'output.php', 'Template text only!')
  const php = '<?php $i=1;\r\n__halt_compiler();ABC\n\n'
  assert.equal(format('php', 'data.php', php, { fixers: true }, 'fix'), php)
  assert.equal(format('auto', 'data.php', php, { fixers: true }, 'fix'), php)
})

test('PHP fixes remove duplicate BOMs before code and preserve embedded payloads', () => {
  const bom = '\uFEFF'
  for (const language of ['php', 'auto']) {
    const fix = (text) => format(language, 'a.php', text, { fixers: true }, 'fix')
    for (const prefix of [bom, bom.repeat(2), bom.repeat(3)]) {
      const php = prefix + '<?php\n$a=1;\r\n'
      const output = fix(php)
      assert.equal(output, bom + '<?php\n$a=1;\n')
      assert.equal(fix(output), output)
    }
    for (const source of [
      '<?php\n__halt_compiler();ABC\r\n',
      '<?php\n$a=1;?>Hi!\r\n',
      'template\n<?php echo 1;\r\n',
    ]) {
      const input = bom.repeat(2) + source
      assert.equal(fix(input), input)
    }
  }
})

test('Shell quoted values and here-documents preserve CR and CRLF bytes', () => {
  checkUnchanged('shell', 'a.sh', "if true;then\nprintf '%s' 'a\r\nb'\nfi\n")
  checkUnchanged('shell', 'a.sh', "v=1\nprintf    '%s' 'a\rb'\n")
  checkUnchanged('shell', 'a.sh', "if true;then\ncat <<'EOF'\na\r\nb\nEOF\nfi\n")
})

test('Quoted Sass values, Python docstrings and INI multiline values preserve spaces', () => {
  checkUnchanged('sass', 'a.sass', 'p::before\n    content: "a:  b  c"\n    font-family: "A  B"\n')
  for (const quote of ['"', '"""', "'''"]) {
    checkUnchanged(
      'python',
      'a.py',
      'def doc():\n    ' + quote + '  hello   world   ' + quote + '\n    return 1\n',
    )
  }
  for (const name of ['scene.tscn', 'label.tres', 'project.godot']) {
    checkUnchanged(
      'ini',
      name,
      '[gd_scene format=3]\n\n[node name="Label" type="Label"]\ntext = "Hello\nfoo=bar\nWorld"\n',
    )
  }
  checkUnchanged('ini', 'env.conf', 'APP_NAME=demo\nPORT=8888')
  assert.match(format('ini', 'env.conf', '[app]\nPORT=8888'), /PORT = 8888/)
})

test('CSV and TSV quoted multiline records survive text formatting and line-ending repair', () => {
  for (const [lang, sep] of [
    ['csv', ','],
    ['tsv', '\t'],
  ]) {
    const file = 'data.' + lang
    const source = 'id' + sep + 'data\r\n1' + sep + '"a ""quote""\nb"\r\n'
    assert.equal(format(lang, file, source, { basic: true }), source)
    assert.equal(format('auto', file, source, { basic: true }, 'text'), source)
    assert.equal(format(lang, file, source, { fixers: true }, 'fix'), source)
  }
})

test('SVG, JSX, WXML and MDX preserve whitespace in rendered text', () => {
  for (const tag of ['text', 'textPath']) {
    const body = '<' + tag + '><tspan>A</tspan><tspan>B</tspan></' + tag + '>'
    assert.ok(format('auto', 'a.svg', '<svg>' + body + '</svg>').includes(body))
    assert.ok(format('svg', 'a.svg', '<svg>' + body + '</svg>').includes(body))
  }
  checkUnchanged('javascript', 'a.jsx', 'const M=()=> <pre>A    B</pre>')
  checkUnchanged('tsx', 'a.tsx', 'const M=()=> <span>A    B</span>')
  checkUnchanged('javascript', 'a.jsx', 'const M=()=> <span>{foo}A    B</span>')
  checkUnchanged('tsx', 'a.tsx', 'const M=()=> <span>\n  A    B\n</span>')
  checkUnchanged('mdx', 'a.mdx', '<Foo>{bar}hello    world</Foo>')
  checkUnchanged('mdx', 'a.mdx', '<pre>a  b\n  c</pre>')
  checkUnchanged('wxml', 'a.wxml', '<text space="nbsp">A    B</text>')
})

test('Markdown fences and raw template blocks preserve fixed-width data', () => {
  for (const marker of ['```', '~~~']) {
    for (const label of ['', 'text', 'diff', 'patch', 'text title="data.txt"', 'DIFF {1,3}']) {
      const source = marker + label + '\nA  \nB    \n' + marker + '\n'
      assert.ok(format('auto', 'a.md', source).includes('\nA  \nB    \n'))
    }
  }
  for (const file of ['a.jinja', 'a.njk', 'a.liquid']) {
    const raw = '{% raw %}\n  a     b  \n\n   c\n{% endraw %}'
    assert.ok(format('auto', file, raw).includes(raw))
  }
})

test('Markdown and MDX protect code in lists, quoted blocks and arbitrary fences', () => {
  for (const [language, file] of [
    ['markdown', 'a.md'],
    ['mdx', 'a.mdx'],
  ]) {
    for (const source of [
      '- ```text\n  A  \n  B   \n  ```\n',
      '> ~~~unknown\n> A  \n> ~~~\n',
      '```{.text}\nA  \nB   \n```\n',
      '```text{1,2}\nA  \nB   \n```\n',
      "```bash\ncat <<'EOF'\nx  \n  y\nEOF\n```\n",
      '```python\na = """x  \n  y"""\n```\n',
      '```js\nconst html=s=>s[0]; console.log(html`<b>A    B</b>`);\n```\n',
      '    cat hello   \n    x  \n',
    ]) {
      const output = format(language, file, source)
      assert.equal(output, source, file + ' ' + JSON.stringify(source))
      assert.equal(format('auto', file, source), output)
    }
  }
  const example = '```js\nlet answer=  42;\n```\n'
  assert.equal(format('auto', 'a.md', '-   item\n\n' + example), '- item\n\n' + example)
})

test('Handlebars protects preformatted content and script data', () => {
  checkUnchanged('handlebars', 'card.hbs', '<textarea>A    B</textarea>')
  checkUnchanged('handlebars', 'card.hbs', '<script type="application/octet-stream">A    B  \n   C</script>')
})

test('C family stringification macros preserve argument spacing, including continuations', () => {
  for (const [language, file] of [
    ['c', 'a.c'],
    ['cpp', 'a.cpp'],
    ['objective-c', 'a.m'],
    ['objective-cpp', 'a.mm'],
  ]) {
    checkUnchanged(language, file, '#define S(x) #x\nconst char *msg=S(a+b);\n')
    checkUnchanged(language, file, '#define S(x) #/**/x\nconst char *msg=S(a+b);\n')
  }
  checkUnchanged('c', 'a.c', '#/**/define S(x) /*a*/ # /*b*/ x\nconst char *msg=S(a+b);\n')
  checkUnchanged('c', 'a.c', '%:define S(x) %:x\nconst char *msg=S(a+b);\n')
  checkUnchanged('c', 'a.c', '#define S(x) ' + '\\' + '\n  # x\nconst char *msg=S(a+b);\n')
})

test('JavaScript family tagged templates keep literal bytes without disabling ordinary formatting', () => {
  for (const [language, file] of [
    ['javascript', 'a.js'],
    ['typescript', 'a.ts'],
    ['tsx', 'a.tsx'],
    ['wxs', 'a.wxs'],
  ]) {
    for (const [tag, text] of [
      ['html', '<p>A    B</p>'],
      ['css', 'p{color:red}'],
      ['gql', 'query Test{ id }'],
    ]) {
      const literal = tag + '`' + text + '`'
      const source = 'const ' + tag + '=s=>s[0];console.log(' + literal + ');'
      const output = format(language, file, source)
      assert.ok(output.includes(literal), output)
      assert.match(output, / = /)
      assert.equal(output, format('auto', file, source))
      assert.equal(output, format('auto', file, output))
    }
  }
})

test('Component scripts preserve template literals and plain data blocks', () => {
  const literal = 'html`<p>A   B</p>`'
  const script = 'const html=(s)=>s[0]; let t=' + literal
  for (const type of ['html', 'svelte', 'vue', 'astro']) {
    const source =
      type === 'astro' ? '---\n' + script + '\n---\n<p>{t}</p>' : '<script>' + script + '</script>'
    const output = format(type, 'a.' + type, source)
    assert.ok(output.includes(literal), output)
    assert.equal(format('auto', 'a.' + type, source), output)
    assert.equal(format('auto', 'a.' + type, output), output)
  }
  checkUnchanged('html', 'a.html', '<script type="text/plain">A     B</script>')
})

test('HTML data scripts preserve bytes for unknown MIME types while modules still format', () => {
  for (const attrs of [
    'type="application/octet-stream"',
    "type='text/x-template'",
    'type=application/custom',
    'title="a > b" data-type="module" TYPE="X-Template"',
    'type="application/json"',
  ]) {
    const body = attrs.includes('json') ? '{"value":   1}' : 'A    B  \n   C'
    const source = '<script ' + attrs + '>' + body + '</script>'
    checkUnchanged('html', 'a.html', source)
  }
  for (const attrs of ['', 'type="module"', 'type="text/javascript"', 'data-type="text/plain"']) {
    assert.match(format('auto', 'a.html', '<script ' + attrs + '>const a=1</script>'), /const a = 1;/)
  }
})

test('Adjacent Angular spans settle on the first command', () => {
  const source = '<div><span>{{ a }}</span><span>{{ b }}</span></div>'
  const output = format('angular', 'a.component.html', source)
  assert.match(output, /<\/span><span>/)
  assert.equal(format('auto', 'a.component.html', output), output)
})

test('VBScript and classic Basic are never parsed as Visual Basic .NET', () => {
  checkUnchanged('vb', 'a.vbs', 'MsgBox "Hello"\n')
  checkUnchanged('vb', 'a.bas', 'Sub Main()\nMsgBox "Hello"\nEnd Sub\n')
})

test('Direct shortcuts recognize build files and distinguish YAML from Yarn Classic', () => {
  for (const file of ['BUILD.bazel', 'SConstruct', 'rules.bzl', 'rules.star']) {
    const source = 'lib(name="a",srcs=["b","c"])'
    const formatted = format('auto', file, source)
    assert.equal(formatted, 'lib(name="a", srcs=["b", "c"])\n')
    assert.equal(formatted, format('python', file, source))
  }
  const classic = '# yarn lockfile v1\n\nfoo@1:\n  version "1.0.0"\n'
  for (const language of ['yaml', 'auto']) {
    assert.equal(format(language, 'yarn.lock', classic), classic)
    assert.equal(format(language, 'yarn.lock', '__metadata: {version: 8}'), '__metadata: { version: 8 }\n')
  }
})

test('Prettier aliases, config plugins and XML filenames', () => {
  for (const [file, source, pattern] of [
    ['a.js.flow', 'declare var x:number;', /x: number/],
    ['a.mts', 'const x:number=1', /x: number = 1;/],
    ['a.jsonc', '{\n// test\n"x":1}', /\/\/ test\n  "x": 1/],
    ['a.json5', '{x:1}', /x: 1/],
    ['a.pcss', 'p{color:red}', /color: red;/],
    ['a.mjml', '<mjml>  <mj-body>  </mj-body></mjml>', /mj-body/],
    ['a.graphqls', 'type A{id:ID!}', /id: ID!/],
    ['a.csproj', '<Project><Name>Test</Name></Project>', /\n  <Name>/],
  ])
    assert.match(format('auto', file, source), pattern, file)
  const dir = join(home, 'plugin')
  mkdirSync(dir)
  writeFileSync(join(dir, '.prettierrc'), JSON.stringify({ plugins: ['@prettier/plugin-xml'], tabWidth: 4 }))
  assert.match(format('xml', 'plugin/test.xml', '<a><b/></a>', { projectConfig: true }), /\n    <b/)
})

test('JSON Lines and Java properties preserve data and continued lines', () => {
  const json = '{"big":9007199254740993,"x":"a,b: c","x":true}\n{"a":[1,2]}'
  assert.equal(
    format('json', 'a.ndjson', json),
    '{"big": 9007199254740993, "x": "a,b: c", "x": true}\n{"a": [1, 2]}\n',
  )
  assert.equal(run('json', 'a.jsonl', '{"a":1}\n{').stdout, '')
  const prop = '# x=y\na\\=b=test  \\n'.replace('\\n', '\\\n') + '  key=keep\nurl:https://example.org'
  assert.equal(
    format('properties', 'a.properties', prop),
    prop.replace('b=test', 'b = test').replace('url:', 'url : ') + '\n',
  )
})

test('Ignored SQL, code fixes and binary data never become replacement text', () => {
  const dir = join(home, 'skip')
  mkdirSync(dir)
  writeFileSync(join(dir, '.prettierignore'), '*.sql\n*.js\n')
  assert.equal(format('sql', 'skip/file.sql', 'SELECT 1,2;'), 'SELECT 1,2;')
  assert.equal(
    format('javascript', 'skip/file.js', 'let a=1;console.log(a)', {}, 'fix'),
    'let a=1;console.log(a)',
  )
  assert.equal(run('csv', 'a.csv', 'bad\0text').stdout, '')
})

test('Built-in Java retains imports, optional JDT honors custom indentation', () => {
  const java = 'import java.util.HashMap;\nclass Foo{int get(){return 1;}}'
  assert.match(format('java', 'Foo.java', java), /import java.util.HashMap;/)
  const sdk = join(homedir(), '.sdkman/candidates/java/current')
  const javaHome =
    process.env.JAVA_HOME ??
    (existsSync(join(sdk, 'bin/java'))
      ? sdk
      : platform === 'macos'
        ? execFileSync('/usr/libexec/java_home', { encoding: 'utf8' }).trim()
        : undefined)
  assert.ok(javaHome, 'Set JAVA_HOME to test Eclipse JDT')
  const output = format('java', 'Foo.java', java, { javaEngine: 'jdt', javaHome, javaIndent: 3 })
  assert.match(output, /\n {6}return 1;/)
})

test('Distribution permissions and requirements match the actual launch command', () => {
  const direct = !registry && windows
  const program = registry ? 'node' : direct ? '${plugin:dir}/runtime/node.exe' : 'env'
  assert.deepEqual(manifest.platforms, registry ? ['macos', 'linux', 'windows'] : [platform])
  assert.deepEqual(manifest.permissions, direct ? ['process'] : [{ kind: 'process', command: program }])
  assert.equal(manifest.license, 'MIT')
  assert.equal(defaults.projectConfig, false)
  assert.equal(existsSync(join(install, 'runtime')), !registry)
  assert.equal(Object.hasOwn(defaults, 'runtime'), !registry)
  assert.ok(plugin.commands.every((c) => c.command === program && c.args[0] === '--'))
  assert.ok(
    [...plugin.formatters, ...plugin.fixers].every(
      (tool) =>
        tool.command.startsWith((direct ? '${setting:runtime}' : program) + ' -- ') &&
        tool.localBin.length === 0,
    ),
  )
  if (registry)
    assert.deepEqual(
      manifest.requires.map((r) => r.program),
      ['node'],
    )
  else if (platform === 'macos')
    execFileSync('/usr/bin/codesign', ['--verify', join(install, 'runtime/node')])
})

test('Distribution includes both localizations and documentation', () => {
  for (const doc of [
    'LICENSE',
    'README.md',
    'README.zh-CN.md',
    'OVERVIEW.md',
    'OVERVIEW.zh-CN.md',
    'CHANGELOG.md',
  ]) {
    assert.equal(readFileSync(join(install, doc), 'utf8'), readFileSync(doc, 'utf8'))
  }
  const keys = (tag) =>
    Object.keys(JSON.parse(readFileSync(join(install, 'locales/' + tag + '.json')))).sort()
  assert.deepEqual(keys('en-US'), keys('zh-CN'))
})
