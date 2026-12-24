import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  format2,
  get_file_info_default,
  init_prettier,
  resolveConfig
} from "./chunk-ZV72CPKH.mjs";
import "./chunk-36WKHJIO.mjs";
import "./chunk-W5BUCSEZ.mjs";

// src/web.mjs
init_prettier();
import { createRequire } from "node:module";
var parsers = {
  javascript: "babel",
  typescript: "typescript",
  tsx: "typescript",
  html: "html",
  angular: "angular",
  vue: "vue",
  css: "css",
  scss: "scss",
  less: "less",
  json: "json",
  markdown: "markdown",
  mdx: "mdx",
  yaml: "yaml",
  graphql: "graphql",
  handlebars: "glimmer",
  xml: "xml",
  svg: "xml",
  glsl: "glsl-parser",
  wxs: "babel",
  wxss: "css",
  wxml: "html",
  astro: "astro",
  svelte: "svelte",
  php: "php",
  pug: "pug",
  jinja: "jinja-template",
  nunjucks: "nunjucks",
  nginx: "nginx",
  latex: "latex-parser",
  solidity: "solidity-parse",
  prisma: "prisma-parse",
  liquid: "liquid-html"
};
var plugins = {
  "glsl-parser": ["prettier-plugin-glsl", () => import("./prettier-plugin.es-RFE7E42T.mjs")],
  xml: ["@prettier/plugin-xml", () => import("./plugin-4HXQF7LB.mjs")],
  php: ["@prettier/plugin-php", () => import("./src-VL5H6UFH.mjs")],
  pug: ["@prettier/plugin-pug", () => import("./dist-V75CJ56I.mjs")],
  astro: ["prettier-plugin-astro", () => import("./dist-ZKVQTJ3C.mjs")],
  svelte: ["prettier-plugin-svelte", () => import("./plugin-FRFMXLD4.mjs")],
  "liquid-html": ["@shopify/prettier-plugin-liquid", () => import("./dist-UICZHQUM.mjs")],
  "jinja-template": ["prettier-plugin-jinja-template", () => import("./lib-CFGYWHO4.mjs")],
  nunjucks: ["prettier-plugin-nunjucks", () => import("./plugin-2ZIG6CAA.mjs")],
  nginx: ["prettier-plugin-nginx", () => import("./esm-67NHIQCJ.mjs")],
  "latex-parser": ["prettier-plugin-latex", () => import("./prettier-plugin-latex-IERO7WUK.mjs")],
  "solidity-parse": ["prettier-plugin-solidity", () => import("./src-UPIZFU5P.mjs")],
  "prisma-parse": ["prettier-plugin-prisma", () => import("./plugin-NHU5NVNV.mjs")]
};
async function loadPlugins(names, file) {
  const builtin = new Map(Object.values(plugins));
  return Promise.all(
    [...new Set(names)].map(async (name) => {
      if (typeof name !== "string") return name;
      const load = builtin.get(name);
      if (load) {
        const module = await load();
        return module.default ?? module;
      }
      try {
        return createRequire(file).resolve(name);
      } catch {
        return name;
      }
    })
  );
}
async function formatWeb(source, file, language, opts) {
  const info = await get_file_info_default(file, { resolveConfig: false });
  if (info.ignored) return source;
  const config = opts.projectConfig === "true" ? await resolveConfig(file, { editorconfig: true }) : null;
  const fallback = parsers[language];
  const parser = config?.parser ?? (plugins[fallback] || language === "angular" ? fallback : info.inferredParser ?? fallback);
  const names = [...config?.plugins ?? []];
  if (plugins[parser]) names.unshift(plugins[parser][0]);
  if (parser === "vue" && /<template\b[^>]*\blang=["']pug["']/.test(source))
    names.unshift("@prettier/plugin-pug");
  return format2(source, {
    parser,
    tabWidth: opts.indent,
    useTabs: false,
    printWidth: opts.width,
    singleQuote: opts.singleQuote === "true",
    semi: opts.semi === "true",
    endOfLine: "auto",
    ...parser === "xml" ? { xmlWhitespaceSensitivity: opts.xmlWhitespace } : {},
    ...config,
    filepath: file,
    plugins: await loadPlugins(names, file)
  });
}
function formatJsonLines(source) {
  return source.split(/\r\n|\n|\r/).map((line, i) => {
    if (!line.trim()) return "";
    try {
      JSON.parse(line);
    } catch {
      throw new Error("JSON Lines 第 " + (i + 1) + " 行语法错误。");
    }
    return line.replace(/"(?:[^"\\]|\\.)*"|\s+|[:,]/g, (token) => {
      if (token.startsWith('"')) return token;
      return token === ":" || token === "," ? token + " " : "";
    });
  }).join("\n");
}
export {
  formatJsonLines,
  formatWeb
};
