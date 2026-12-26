import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);

// src/output.mjs
function normalizeDocument(source, output) {
  const eol = source.match(/\r\n?|\n/)?.[0] ?? "\n";
  return output.replace(/\r\n?|\n/g, eol).replace(/[\r\n]+$/, "") + eol;
}
function hasMultilineField(text) {
  let quoted2 = false;
  for (const char of text) {
    if (char === '"') quoted2 = !quoted2;
    else if (quoted2 && (char === "\r" || char === "\n")) return true;
  }
  return false;
}
function preserveDocument(source, language, task, file) {
  if (language === "csv" || language === "tsv" || /\.[ct]sv$/i.test(file)) return hasMultilineField(source);
  if (task === "text") return false;
  if (language === "ruby" && /^__END__$/m.test(source)) return true;
  if (language === "php" && (task === "format" || source.includes("<?")) && (/\b__halt_compiler\b/i.test(source) || !source.startsWith("<?") || /\?>[\s\S]/.test(source)))
    return true;
  if (task !== "format" || language === "sql") return false;
  if (markup.has(language) && hasDataScript(source)) return true;
  if (language === "vb" && /\.(?:vbs|bas)$/i.test(file)) return true;
  if (["c", "cpp", "objective-c", "objective-cpp"].includes(language) && /#|%:/.test(source)) {
    const logicalLines = source.replace(/\\(?:\r\n?|\n)/g, "").replace(/%:/g, "#");
    const stringify = /^[^\S\r\n]*#[^\S\r\n]*define[^\S\r\n]+\w+\([^\r\n)]*\)[^\r\n]*?(?<!#)#(?!#)/m;
    if (stringify.test(logicalLines) || stringify.test(logicalLines.replace(/\/\*[\s\S]*?\*\//g, " ")))
      return true;
  }
  if (language === "ini" && /\.conf$/i.test(file) && !/^[ \t]*\[[^\r\n\]]+\]/m.test(source)) return true;
  let first;
  for (const [end] of source.matchAll(/\r\n?|\n/g)) {
    first ??= end;
    if (end !== first) return true;
  }
  return false;
}
function sameParts(source, output, pattern, group = 0) {
  const after = output.matchAll(pattern);
  for (const match of source.matchAll(pattern)) {
    const next = after.next();
    if (next.done || match[group] !== next.value[group]) return false;
  }
  return after.next().done;
}
var quoted = /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'/g;
var pythonStrings = /#[^\r\n]*|("""|'''|"|')((?:\\[\s\S]|(?!\1)[^\\])*)\1/g;
var rawBlock = /{%-?\s*(raw|verbatim)\s*-?%}([\s\S]*?){%-?\s*end\1\s*-?%}/gi;
var sensitiveElement = /<((?:[\w.-]+:)?(?:pre|textarea|text|tspan|textPath))\b[^>]*>([\s\S]*?)<\/\1\s*>/gi;
var templateLiteral = /`(?:\\[\s\S]|[^`\\])*`/g;
function hasDataScript(text) {
  const scripts = /<script(?=[\s>])((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)<\/script\s*>/gi;
  const attributes = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  for (const [, attrs, body] of text.matchAll(scripts)) {
    if (!body) continue;
    for (const [, key, double, single, bare] of attrs.matchAll(attributes)) {
      if (key.toLowerCase() !== "type") continue;
      const type = (double ?? single ?? bare ?? "").trim();
      if (type && !/^(?:module|(?:application|text)\/(?:java|ecma|type)script)$/i.test(type)) return true;
      break;
    }
  }
  return false;
}
var components = /* @__PURE__ */ new Set([
  "html",
  "angular",
  "vue",
  "svelte",
  "astro",
  "mdx",
  "handlebars",
  "jinja",
  "nunjucks",
  "liquid",
  "wxml"
]);
var jsx = /* @__PURE__ */ new Set(["javascript", "typescript", "tsx", "mdx"]);
var markup = /* @__PURE__ */ new Set([...components, ...jsx, "markdown", "svg", "xml"]);
function spacedJsxText(text) {
  const parts = [];
  if (!/<(?:[\w$]|>)/.test(text)) return parts;
  for (const [, raw] of text.matchAll(/[>}]([^<>{}]+)(?=[<{])/g)) {
    const value = raw.replace(/[ \t]*[\r\n]+[ \t]*/g, "\n");
    if (/[ \t]{2}|\t/.test(value)) parts.push(value);
  }
  return parts;
}
function sameBlocks(before, after) {
  return before.length === after.length && before.every((text, i) => text === after[i]);
}
async function markdownCode(text, parser) {
  const { parsers } = await import("./markdown-GWXRPBMW.mjs");
  const tree = await parsers[parser].parse(text.replace(/\r\n?/g, "\n"), { parser });
  const blocks = [];
  function visit(node) {
    if (node.type === "code" || node.type === "inlineCode") blocks.push(node.value);
    node.children?.forEach(visit);
  }
  visit(tree);
  return blocks;
}
async function contentPreserved(source, output, language) {
  if (language === "sass" || language === "ini") return sameParts(source, output, quoted);
  if (language === "python") return sameParts(source, output, pythonStrings, 2);
  if (!markup.has(language)) return true;
  if (!sameParts(source, output, sensitiveElement, 2)) return false;
  if (components.has(language) && !sameParts(source, output, templateLiteral)) return false;
  if (jsx.has(language) && !sameBlocks(spacedJsxText(source), spacedJsxText(output))) return false;
  if (["liquid", "jinja", "nunjucks"].includes(language) && !sameParts(source, output, rawBlock, 2))
    return false;
  if (language === "markdown" || language === "mdx") {
    const before = await markdownCode(source, language);
    const after = await markdownCode(output, language);
    return sameBlocks(before, after);
  }
  return true;
}

export {
  normalizeDocument,
  preserveDocument,
  contentPreserved
};
