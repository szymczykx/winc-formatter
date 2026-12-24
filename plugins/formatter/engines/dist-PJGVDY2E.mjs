import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@scalar/kotlin-fmt/dist/index.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

// node_modules/@scalar/kotlin-fmt/dist/format.js
var createFormat = (formatter) => {
  const format2 = async (source, options = {}) => (await formatter.boot()).format(source, options);
  const formatSync2 = (source, options = {}) => {
    const booted = formatter.bootSync();
    if (!booted) {
      throw new Error("formatSync was called before the artifact was fetched. In a browser, await init() once before the first formatSync, or use the async format(), which waits on its own.");
    }
    return booted.format(source, options);
  };
  const init2 = async () => {
    await formatter.boot();
  };
  return { format: format2, formatSync: formatSync2, init: init2 };
};

// node_modules/@scalar/kotlin-fmt/dist/kotlin-formatter.js
var OK = 0;
var INHERIT = -1;
var STYLES = /* @__PURE__ */ new Map([
  ["meta", 0],
  ["google", 1],
  ["kotlinlang", 2]
]);
var TRAILING_COMMAS = /* @__PURE__ */ new Map([
  ["none", 0],
  ["onlyAdd", 1],
  ["complete", 2]
]);
var flag = (value) => value === void 0 ? INHERIT : Number(value);
var encodeOptions = (options) => {
  const style = STYLES.get(options.style ?? "meta");
  if (style === void 0)
    throw new TypeError(`unknown style ${JSON.stringify(options.style)}`);
  const trailingCommas = options.trailingCommas === void 0 ? INHERIT : TRAILING_COMMAS.get(options.trailingCommas);
  if (trailingCommas === void 0) {
    throw new TypeError(`unknown trailingCommas ${JSON.stringify(options.trailingCommas)}`);
  }
  for (const key of ["maxWidth", "blockIndent", "continuationIndent"]) {
    const value = options[key];
    if (value !== void 0 && !(Number.isInteger(value) && value >= 0 && value <= 2147483647)) {
      throw new TypeError(`${key} must be a non-negative integer, not ${String(value)}`);
    }
  }
  return [
    style,
    options.maxWidth ?? INHERIT,
    options.blockIndent ?? INHERIT,
    options.continuationIndent ?? INHERIT,
    trailingCommas,
    flag(options.removeUnusedImports),
    flag(options.preserveLambdaBreaks)
  ];
};
var encoder = new TextEncoder();
var decoder = new TextDecoder();
var createKotlinFormatter = (source) => {
  let current;
  const instantiate = (module) => {
    const exports = new WebAssembly.Instance(module, {}).exports;
    const formatter = {
      format: (input, options) => {
        const encoded = encodeOptions(options);
        const text = String(input);
        const capacity = text.length * 3;
        let status;
        try {
          const pointer = exports.kotlin_fmt_alloc(capacity);
          const { written } = encoder.encodeInto(text, new Uint8Array(exports.memory.buffer, pointer, capacity));
          status = exports.kotlin_fmt_format(pointer, capacity, written, ...encoded);
        } catch (error) {
          if (current === formatter)
            current = void 0;
          throw new Error(error instanceof RangeError ? "the formatter ran out of stack on this source - it is nested more deeply than it can follow" : "the formatter crashed on this source - please report this", { cause: error });
        }
        const result = decoder.decode(new Uint8Array(exports.memory.buffer, exports.kotlin_fmt_result_ptr(), exports.kotlin_fmt_result_len()));
        if (status !== OK)
          throw new Error(result);
        return result;
      }
    };
    return formatter;
  };
  const bootSync = () => {
    if (current)
      return current;
    const module = source.compileSync();
    if (module)
      current = instantiate(module);
    return current;
  };
  const boot = async () => {
    const ready = bootSync();
    if (ready)
      return ready;
    const module = await source.compile();
    current ??= instantiate(module);
    return current;
  };
  return { boot, bootSync };
};

// node_modules/@scalar/kotlin-fmt/dist/version.js
var ktfmtVersion = "0.65";
var ktrsVersion = "0.5.3";

// node_modules/@scalar/kotlin-fmt/dist/index.js
var here = path.dirname(fileURLToPath(import.meta.url));
var ARTIFACT = path.join(here, "..", "kotlin_fmt.wasm.br");
var compiled;
var compileSync = () => {
  if (compiled)
    return compiled;
  if (!fs.existsSync(ARTIFACT)) {
    throw new Error(`kotlin_fmt.wasm.br is missing from ${path.dirname(ARTIFACT)}. It is committed to the repository and ships inside the published package, so this usually means a partial checkout; build/kotlin_fmt/build.sh regenerates it.`);
  }
  compiled = new WebAssembly.Module(zlib.brotliDecompressSync(fs.readFileSync(ARTIFACT)));
  return compiled;
};
var nodeArtifact = {
  compile: async () => compileSync(),
  compileSync
};
var { format, formatSync, init } = createFormat(createKotlinFormatter(nodeArtifact));
var dist_default = format;
export {
  dist_default as default,
  format,
  formatSync,
  init,
  ktfmtVersion,
  ktrsVersion
};
