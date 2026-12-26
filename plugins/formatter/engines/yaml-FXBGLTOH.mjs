import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  init_yaml,
  tr
} from "./chunk-QLQ24GIK.mjs";
import "./chunk-W5BUCSEZ.mjs";

// src/yaml.mjs
init_yaml();
function blocks(text) {
  const lf = text.replace(/\r\n?/g, "\n");
  const values = [];
  let end = -1;
  function visit(node) {
    if (node.type === "blockLiteral" || node.type === "blockFolded") {
      values.push(node.value);
      end = node.position.end.offset;
    }
    node.children?.forEach(visit);
  }
  visit(tr.yaml.parse(lf));
  return { values, terminal: end >= 0 && !lf.slice(end).trim() };
}
function finishYaml(source, output) {
  const eol = source.match(/\r\n?|\n/)?.[0] ?? "\n";
  let result = output.replace(/\r\n?|\n/g, eol);
  if (!/[|>]/.test(source)) return result;
  const before = blocks(source);
  if (before.terminal && !/[\r\n]$/.test(source) && result.endsWith(eol)) {
    const tailBreaks = (text) => text.slice(text.trimEnd().length).match(/\r\n?|\n/g)?.length ?? 0;
    if (tailBreaks(result) > tailBreaks(source)) result = result.slice(0, -eol.length);
  }
  const after = blocks(result);
  if (after.values.length !== before.values.length || after.values.some((value, i) => value !== before.values[i]))
    return source;
  return result;
}
export {
  finishYaml
};
