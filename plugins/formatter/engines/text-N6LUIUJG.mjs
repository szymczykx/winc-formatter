import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import "./chunk-W5BUCSEZ.mjs";

// src/text.mjs
async function formatText(source, file) {
  const rules = await (await import("./lib-SM5SJBEG.mjs")).default.parse(file);
  const eol = { lf: "\n", crlf: "\r\n", cr: "\r" }[rules.end_of_line] ?? source.match(/\r\n|\r|\n/)?.[0] ?? "\n";
  let text = source.replace(/\r\n|\r|\n/g, eol);
  if (rules.trim_trailing_whitespace === true) text = text.replace(/[ \t]+$/gm, "");
  if (rules.insert_final_newline === false) return text.replace(/[\r\n]+$/, "");
  return text.endsWith(eol) ? text : text + eol;
}
export {
  formatText
};
