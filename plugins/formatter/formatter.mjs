import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  contentPreserved,
  normalizeDocument,
  preserveDocument
} from "./engines/chunk-6JJ32FXI.mjs";
import "./engines/chunk-W5BUCSEZ.mjs";

// src/formatter.mjs
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync as readFileSync2 } from "node:fs";
import { homedir } from "node:os";
import { basename as basename3, delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// src/languages.mjs
import { basename } from "node:path";
var builtins = {
  javascript: "js jsx mjs cjs",
  typescript: "ts mts cts",
  tsx: "tsx",
  angular: "component.html",
  vue: "vue",
  html: "html htm xhtml",
  handlebars: "hbs handlebars mustache",
  css: "css",
  scss: "scss",
  less: "less",
  json: "json json5 jsonc jsonl ndjson geojson webmanifest code-workspace winc-project sublime-project",
  markdown: "md markdown mdown mkd mkdn",
  mdx: "mdx",
  yaml: "yaml yml",
  graphql: "graphql gql graphqls",
  xml: "xml plist xsd xsl xslt xaml axaml csproj fsproj vbproj vcxproj props targets nuspec resx storyboard xib xcscheme wsdl rss atom kml",
  svg: "svg",
  sql: "sql",
  java: "java",
  wxml: "wxml",
  wxs: "wxs",
  wxss: "wxss",
  astro: "astro",
  svelte: "svelte",
  php: "php phtml php3 php4 php5 php8 phps",
  liquid: "liquid",
  jinja: "j2 jinja jinja2",
  nunjucks: "njk nunjucks",
  nginx: "nginx",
  latex: "tex ltx sty cls dtx",
  solidity: "sol",
  prisma: "prisma",
  sass: "sass",
  toml: "toml",
  python: "py pyi pyw bzl star",
  go: "go",
  shell: "sh bash ash ksh zsh",
  lua: "lua luau rockspec",
  zig: "zig zon",
  dart: "dart",
  kotlin: "kt kts",
  ruby: "rb rake gemspec rbi podspec jbuilder",
  rust: "rs",
  swift: "swift",
  c: "c h",
  cpp: "cpp cc cxx c++ hpp hh hxx h++ inl ipp tpp ixx cppm cu cuh ino",
  "objective-c": "m",
  "objective-cpp": "mm",
  csharp: "cs csx",
  protobuf: "proto",
  verilog: "v vh sv svh",
  dockerfile: "dockerfile",
  properties: "properties",
  ini: "ini cfg conf desktop service inf tscn tres",
  fsharp: "fs fsi fsx",
  kdl: "kdl",
  typst: "typ",
  nix: "nix",
  vb: "vb vbs bas",
  clojure: "clj cljs cljc edn bb",
  glsl: "glsl vert frag geom tesc tese comp"
};
var associations = [
  { id: "pug", name: "Pug", extensions: ["pug", "jade"] },
  { language: "javascript", extensions: ["js.flow", "es", "es6", "javascript", "jsm", "jslib", "jake"] },
  { language: "css", extensions: ["pcss", "postcss"] },
  { language: "html", extensions: ["mjml", "hta", "xht"] },
  { language: "markdown", extensions: ["mdwn", "mkdown", "livemd", "ronn"] },
  {
    language: "json",
    extensions: [
      "json.example",
      "code-snippets",
      "hujson",
      "topojson",
      "importmap",
      "avsc",
      "gltf",
      "har",
      "mcmeta",
      "sarif",
      "webapp"
    ],
    fileNames: [".babelrc.json", ".jscsrc", ".jslintrc", ".nycrc", ".watchmanconfig", ".tern-project"]
  },
  { language: "yaml", fileNames: [".stylelintrc", ".lintstagedrc", ".gemrc", ".clangd", "CITATION.cff"] },
  {
    language: "xml",
    extensions: ["pom", "rdf", "xul", "xlf", "xliff", "xjb", "xpl", "iml", "xacro", "urdf", "gpx", "jspx"]
  },
  {
    language: "sql",
    extensions: ["ddl", "dml", "psql", "pgsql", "plsql", "mysql", "sqlite.sql", "tsql", "hql"]
  },
  { language: "protobuf", extensions: ["textproto", "pbtxt", "prototxt"] }
];
var files = {
  json: ".babelrc .eslintrc .prettierrc .jshintrc .swcrc composer.lock flake.lock",
  yaml: "yarn.lock .clang-format .clang-tidy .yamllint",
  python: "SConstruct SConscript BUILD BUILD.bazel WORKSPACE WORKSPACE.bazel MODULE.bazel BUCK",
  toml: "Cargo.lock Pipfile poetry.lock uv.lock pdm.lock",
  nginx: "nginx.conf",
  ini: ".editorconfig .gitconfig .gitmodules .npmrc .pylintrc .flake8 .coveragerc project.godot",
  dockerfile: "Dockerfile Containerfile",
  ruby: "config.ru Gemfile Rakefile Podfile Vagrantfile Brewfile Fastfile Appfile Guardfile Capfile Dangerfile Steepfile",
  shell: ".bashrc .bash_profile .bash_aliases .bash_logout .zshrc .zprofile .zshenv .zlogin .zlogout .profile .envrc PKGBUILD APKBUILD"
};
var extensions = /* @__PURE__ */ new Map();
var names = /* @__PURE__ */ new Map();
for (const [language, list] of Object.entries(builtins)) {
  for (const ext of list.split(" ")) extensions.set(ext, language);
}
for (const [language, list] of Object.entries(files)) {
  for (const name of list.split(" ")) names.set(name, language);
}
for (const entry of associations) {
  for (const ext of entry.extensions ?? []) extensions.set(ext, entry.language ?? entry.id);
  for (const name of entry.fileNames ?? []) names.set(name, entry.language ?? entry.id);
}
var languages = [...new Set(extensions.values())];
var basicLanguages = [
  "ada",
  "antlr",
  "apache",
  "arkts",
  "asciidoc",
  "asl",
  "assembly",
  "awk",
  "batch",
  "caddy",
  "cangjie",
  "cmake",
  "codeowners",
  "common-lisp",
  "csv",
  "cue",
  "d",
  "device-tree",
  "diff",
  "dotenv",
  "elixir",
  "elm",
  "erlang",
  "fish",
  "fortran",
  "gdscript",
  "gitattributes",
  "gleam",
  "groovy",
  "haskell",
  "hcl",
  "hlsl",
  "http",
  "ignore",
  "jai",
  "jq",
  "julia",
  "justfile",
  "lean",
  "llvm",
  "log",
  "makefile",
  "matlab",
  "mermaid",
  "meson",
  "moonbit",
  "nim",
  "nushell",
  "ocaml",
  "odin",
  "pascal",
  "perl",
  "powershell",
  "prolog",
  "r",
  "restructuredtext",
  "scala",
  "scheme",
  "sparql",
  "tcl",
  "thrift",
  "tsv",
  "vala",
  "vhdl",
  "vim",
  "wat",
  "wgsl"
];
var allLanguages = [...languages, ...basicLanguages];
function detect(file) {
  const name = basename(file);
  if (names.has(name)) return names.get(name);
  if (/^(Dockerfile|Containerfile)\./i.test(name)) return "dockerfile";
  const parts = name.toLowerCase().split(".");
  return extensions.get(parts.slice(-2).join(".")) ?? extensions.get(parts.at(-1));
}

// src/engines.mjs
import { readFileSync } from "node:fs";
import { basename as basename2 } from "node:path";

// src/dprint.mjs
var dprintEngines = {
  dockerfile: "dockerfile",
  fsharp: "fantomas",
  ini: "ini",
  kdl: "kdl",
  typst: "typstyle",
  nix: "alejandra",
  vb: "roslyn"
};

// src/engines.mjs
function formatProperties(source) {
  let continued = false;
  return source.split(/\r\n|\n|\r/).map((line) => {
    if (!continued && /^\s*[#!]/.test(line)) return line;
    const valueLine = continued;
    continued = line.match(/\\+$/)?.[0].length % 2 === 1;
    return valueLine ? line : line.replace(/^([ \t]*(?:\\.|[^\s\\=:])+)[ \t]*([=:])[ \t]*/, "$1 $2 ");
  }).join("\n");
}
async function formatCode(source, file, language, opts) {
  const { indent, width } = opts;
  const name = basename2(file);
  if (language === "yaml" && name === "yarn.lock" && /^# yarn lockfile v1\b/m.test(source)) return source;
  if (Object.hasOwn(dprintEngines, language)) {
    const engine = dprintEngines[language];
    const { createFromBuffer } = await import("./engines/mod-SSTM5XUO.mjs");
    const formatter = createFromBuffer(
      readFileSync(new URL("./engines/" + engine + ".wasm", import.meta.url))
    );
    formatter.setConfig({ indentWidth: indent, lineWidth: width }, {});
    return formatter.formatText({
      filePath: language === "dockerfile" ? "Dockerfile" : name,
      fileText: source
    });
  }
  switch (language) {
    case "java":
      if (![2, 4].includes(opts.javaIndent))
        throw new Error("内置 Java 引擎支持 2 或 4 空格，其他缩进请选择 Eclipse JDT。");
      return (await import("./engines/dist-2Y3DE5KP.mjs")).format(source, {
        style: opts.javaIndent === 2 ? "google" : "aosp",
        sortImports: false,
        removeUnusedImports: false,
        reflowLongStrings: false
      });
    case "python":
      return (await import("./engines/ruff_fmt_node-ROVRL3NK.mjs")).format(source, name, { line_width: width });
    case "go":
      return (await import("./engines/gofmt_node-KPAOTA2X.mjs")).format(source, name);
    case "shell":
      return (await import("./engines/shfmt_node-4RZJP4LM.mjs")).format(source, name, { indent });
    case "toml":
      return (await import("./engines/taplo_fmt_node-CTT54NVI.mjs")).format(source, {
        column_width: width,
        indent_string: " ".repeat(indent)
      });
    case "lua":
      return (await import("./engines/lua_fmt_node-HFNW2TXH.mjs")).format(source, {
        indent_style: "space",
        indent_width: indent,
        line_width: width
      });
    case "zig":
      return (await import("./engines/zig_fmt_node-GVVXEFAK.mjs")).format(source, name);
    case "dart":
      return (await import("./engines/dart_fmt_node-J7PTLC7G.mjs")).format(source, name, { line_width: width });
    case "kotlin":
      return (await import("./engines/dist-PJGVDY2E.mjs")).format(source, {
        maxWidth: width,
        removeUnusedImports: false
      });
    case "rust":
      return (await import("./engines/dist-YMBWRZPO.mjs")).format(source, {
        edition: opts.rustEdition,
        maxWidth: width,
        reorderImports: false,
        reorderModules: false
      });
    case "ruby":
      return (await import("./engines/dist-R6LAW2AC.mjs")).format(source, { printWidth: width });
    case "swift":
      return (await import("./engines/dist-M6V5UQ7B.mjs")).format(source, {
        lineLength: width,
        indentation: { spaces: indent }
      });
    case "c":
    case "cpp":
    case "objective-c":
    case "objective-cpp":
    case "csharp":
    case "protobuf":
    case "verilog":
      return (await import("./engines/clang-format-node-5TZFUZ4G.mjs")).format(
        source,
        name,
        "{BasedOnStyle: LLVM, SortIncludes: Never, IndentWidth: " + indent + ", ColumnLimit: " + width + "}"
      );
    case "clojure": {
      const clj = (await import("./engines/standard-clojure-style-2Q7PQYI4.mjs")).default;
      const result = clj.format(source);
      if (result.status !== "success") throw new Error(result.reason || "Clojure 格式化失败。");
      return result.out;
    }
    case "sass":
      return (await import("./engines/dist-ZQHVM7FQ.mjs")).default.SassFormatter.Format(source, {
        tabSize: indent,
        insertSpaces: true,
        convert: false
      });
    case "properties":
      return formatProperties(source);
    case "sql":
      return (await import("./engines/sql-PAC4SBFD.mjs")).formatSql(source, file, opts);
    default: {
      const web = await import("./engines/web-VWIP7GLK.mjs");
      if (language === "json" && /\.(jsonl|ndjson)$/i.test(name)) return web.formatJsonLines(source);
      return web.formatWeb(source, file, language, opts);
    }
  }
}

// src/formatter.mjs
var root = dirname(fileURLToPath(import.meta.url));
function number(value, min, max, name) {
  const n = Number(value);
  if (!Number.isInteger(n) || n < min || n > max) throw new Error("无效的设置 " + name);
  return n;
}
function formatJava(source, file, opts) {
  const executable = process.platform === "win32" ? "java.exe" : "java";
  const candidates = [process.env.JAVA_HOME, join(homedir(), ".sdkman/candidates/java/current")];
  const jdk = opts.javaHome || candidates.find((home) => home && existsSync(join(home, "bin", executable)));
  const java = jdk ? join(jdk, "bin", executable) : executable;
  const classpath = [join(root, "java/formatter.jar"), join(root, "java/lib/*")].join(delimiter);
  const args = [
    "-XX:TieredStopAtLevel=1",
    "-Dfile.encoding=UTF-8",
    "-cp",
    classpath,
    "iks.winc.JdtFormatter",
    basename3(file),
    String(opts.javaIndent),
    String(opts.width)
  ];
  const result = spawnSync(java, args, {
    input: source,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    timeout: 25e3
  });
  if (result.error || result.status !== 0) {
    const message = result.error?.message || result.stderr.trim() || "进程意外结束";
    if (result.error?.code === "ENOENT" || /UnsupportedClassVersionError|Unable to locate a Java Runtime/.test(message)) {
      throw new Error("请在插件设置中选择包含 bin/java 的 JDK 17+ 目录。");
    }
    throw new Error("Eclipse JDT 格式化失败。" + message);
  }
  return result.stdout;
}
function nearestIgnore(file) {
  for (let dir = dirname(file); ; dir = dirname(dir)) {
    const candidate = join(dir, ".prettierignore");
    if (existsSync(candidate)) return candidate;
    if (existsSync(join(dir, ".git")) || dirname(dir) === dir) return;
  }
}
async function format(source, file, language, opts) {
  const ignorePath = nearestIgnore(file);
  if (ignorePath) {
    const prettier = await import("./engines/prettier-TAIABY5X.mjs");
    if ((await prettier.getFileInfo(file, { ignorePath, resolveConfig: false })).ignored) return source;
  }
  if (opts.task === "fix") return (await import("./engines/fix-ABXIOK67.mjs")).fix(source, language, file);
  if (opts.task === "text") return (await import("./engines/text-N6LUIUJG.mjs")).formatText(source, file);
  if (language === "java" && opts.javaEngine === "jdt") return formatJava(source, file, opts);
  return formatCode(source, file, language, opts);
}
async function main() {
  const { values: opts } = parseArgs({
    options: Object.fromEntries(
      Object.entries({
        file: "",
        language: "auto",
        task: "format",
        width: "120",
        indent: "2",
        singleQuote: "false",
        semi: "true",
        projectConfig: "false",
        javaHome: "",
        javaEngine: "builtin",
        rustEdition: "2021",
        javaIndent: "4",
        dialect: "auto",
        keywords: "preserve",
        xmlWhitespace: "preserve"
      }).map(([name, value]) => [name, { type: "string", default: value }])
    )
  });
  opts.width = number(opts.width, 40, 300, "width");
  opts.indent = number(opts.indent, 1, 8, "indent");
  opts.javaIndent = number(opts.javaIndent, 1, 8, "javaIndent");
  if (!opts.file) throw new Error("请先为文档指定文件名。");
  const input = readFileSync2(0, "utf8");
  const bom = input.startsWith("\uFEFF") ? "\uFEFF" : "";
  const source = input.slice(bom.length);
  if (!source.trim()) return input;
  if (source.includes("\0")) throw new Error("文档包含二进制内容，已保留原文。");
  const file = resolve(opts.file);
  const language = opts.language === "auto" ? detect(file) : opts.language;
  const content = opts.task === "fix" ? source.replace(/^\uFEFF+/, "") : source;
  if (preserveDocument(content, language, opts.task, file)) return input;
  const output = await format(source, file, language, opts);
  if (typeof output !== "string" || !output.trim()) throw new Error("格式化结果为空，已保留原文。");
  if (output === source) return input;
  if (language === "sql" && opts.task !== "text") {
    if (opts.task === "fix" && !(await import("./engines/sql-PAC4SBFD.mjs")).safeSqlLineEndings(content, output)) return input;
    return bom + output;
  }
  if (opts.task !== "format") return bom + output;
  if (language === "yaml") return bom + (await import("./engines/yaml-FXBGLTOH.mjs")).finishYaml(source, output);
  const result = normalizeDocument(source, output);
  return await contentPreserved(source, result, language) ? bom + result : input;
}
var writeResult = process.stdout.write.bind(process.stdout);
process.stdout.write = process.stderr.write.bind(process.stderr);
try {
  writeResult(await main());
} catch (error) {
  console.error("Winc Formatter · " + error.message);
  process.exitCode = 1;
}
