import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@scalar/java-fmt/dist/boot-module.js
var MINIMUM_NODE_MAJOR = 24;
var MINIMUM_NODE_FOR_EXNREF = "24.15.0";
var CATCH_REF_PROBE = Uint8Array.from([
  0,
  97,
  115,
  109,
  1,
  0,
  0,
  0,
  // magic and version
  1,
  8,
  2,
  96,
  0,
  0,
  96,
  0,
  1,
  105,
  // types: () -> (), and () -> (ref exn)
  3,
  3,
  2,
  0,
  1,
  // functions: one of each type
  13,
  3,
  1,
  0,
  0,
  // tags: one, of type 0
  10,
  22,
  2,
  // code
  3,
  0,
  1,
  11,
  // $g: empty
  16,
  0,
  2,
  100,
  105,
  31,
  64,
  1,
  1,
  0,
  0,
  16,
  0,
  11,
  0,
  11,
  11
]);
var supportsExnref = () => {
  try {
    new WebAssembly.Module(CATCH_REF_PROBE);
    return true;
  } catch {
    return false;
  }
};
var checkRuntime = () => {
  const version = typeof process === "undefined" ? void 0 : process.versions.node;
  if (version !== void 0 && Number.parseInt(version, 10) < MINIMUM_NODE_MAJOR) {
    throw new Error(`@scalar/java-fmt needs Node ${MINIMUM_NODE_FOR_EXNREF} or newer (this is v${version}). V8 rejects the module before then, and on Node 22 it also consumes memory until the process is killed.`);
  }
  if (!supportsExnref()) {
    throw new Error(version === void 0 ? "@scalar/java-fmt needs an engine that types a `catch_ref` label as the wasm spec does, sending a non-nullable `(ref exn)`. Chrome 137 and Safari 18.4 do; older browsers may compile the opcodes and still reject the module." : `@scalar/java-fmt needs Node ${MINIMUM_NODE_FOR_EXNREF} or newer (this is v${version}). The module uses the final wasm exception-handling opcodes, which V8 rejects on earlier Node 24 releases; running this one with --experimental-wasm-exnref also works.`);
  }
};
var createBootModule = (loadModule2) => {
  let bootPromise;
  let current;
  const boot = () => {
    bootPromise ??= (async () => {
      checkRuntime();
      const exports = await loadModule2();
      const format2 = exports["format"];
      if (typeof format2 !== "function") {
        throw new Error("java_fmt.wasm did not export format; the artifact and the runtime are out of step.");
      }
      current = format2;
      return current;
    })().catch((error) => {
      bootPromise = void 0;
      throw error;
    });
    return bootPromise;
  };
  const peek = () => current;
  return { boot, peek };
};

// node_modules/@scalar/java-fmt/dist/format.js
var ERROR = "E";
var encodeOptions = (options) => [
  options.style === "aosp" ? "aosp" : "google",
  options.sortImports === false ? "0" : "1",
  options.removeUnusedImports === false ? "0" : "1",
  options.reflowLongStrings === false ? "0" : "1"
].join("|");
var through = (formatSource, source, options) => {
  const result = formatSource(String(source), encodeOptions(options));
  if (result.startsWith(ERROR))
    throw new Error(result.slice(1));
  return result.slice(1);
};
var createFormat = (loadModule2) => {
  const { boot, peek } = createBootModule(loadModule2);
  const format2 = async (source, options = {}) => {
    const formatSource = await boot();
    return through(formatSource, source, options);
  };
  const formatSync2 = (source, options = {}) => {
    const formatSource = peek();
    if (!formatSource) {
      throw new Error("formatSync was called before the module finished booting. Await init() once before the first formatSync, or use the async format() instead, which waits on its own.");
    }
    return through(formatSource, source, options);
  };
  const init2 = async () => {
    await boot();
  };
  return { format: format2, formatSync: formatSync2, init: init2 };
};

// node_modules/@scalar/java-fmt/dist/load-artifact.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import zlib from "node:zlib";
var here = path.dirname(fileURLToPath(import.meta.url));
var RUNTIME = path.join(here, "..", "java_fmt.runtime.mjs");
var ARTIFACT = path.join(here, "..", "java_fmt.wasm.br");
var readArtifact = () => {
  if (!fs.existsSync(ARTIFACT)) {
    throw new Error(`java_fmt.wasm.br is missing from ${path.dirname(ARTIFACT)}. It is committed to the repository and ships inside the published package, so this usually means a partial checkout; build/java_fmt_teavm/build.sh regenerates it.`);
  }
  const wasm = zlib.brotliDecompressSync(fs.readFileSync(ARTIFACT));
  return wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength);
};
var loadModule = async () => {
  const runtime = await import(pathToFileURL(RUNTIME).href);
  const { exports } = await runtime.load(readArtifact(), {});
  return exports;
};

// node_modules/@scalar/java-fmt/dist/version.js
var googleJavaFormatVersion = "1.36.1";

// node_modules/@scalar/java-fmt/dist/index.js
var { format, formatSync, init } = createFormat(loadModule);
var dist_default = format;
export {
  dist_default as default,
  format,
  formatSync,
  googleJavaFormatVersion,
  init
};
