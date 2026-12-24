import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  ConsoleStdout,
  File,
  OpenFile,
  PreopenDirectory,
  WASI
} from "./chunk-NZ26LP2Q.mjs";
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@scalar/ruby-fmt/dist/compile-artifact.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
var here = path.dirname(fileURLToPath(import.meta.url));
var ARTIFACT = path.join(here, "..", "rbcop_fmt.wasm.br");
var compiled;
var compileSync = () => {
  if (compiled)
    return compiled;
  if (!fs.existsSync(ARTIFACT)) {
    throw new Error(`rbcop_fmt.wasm.br is missing from ${path.dirname(ARTIFACT)}. It is committed to the repository and ships inside the published package, so this usually means a partial checkout; build/rbcop_fmt/build.sh regenerates it.`);
  }
  compiled = new WebAssembly.Module(zlib.brotliDecompressSync(fs.readFileSync(ARTIFACT)));
  return compiled;
};
var nodeArtifact = {
  compile: async () => compileSync(),
  compileSync
};

// node_modules/@scalar/ruby-fmt/dist/rubocop.js
var TARGET_RUBY_VERSION = 3.4;
var DEFAULT_PRINT_WIDTH = 120;
var printWidthOf = (options) => {
  const printWidth = Number(options.printWidth ?? DEFAULT_PRINT_WIDTH);
  if (!Number.isInteger(printWidth) || printWidth < 1) {
    throw new TypeError(`printWidth must be a positive integer, received ${String(options.printWidth)}`);
  }
  return printWidth;
};
var buildRuboCopConfig = (options = {}) => {
  const base = {
    AllCops: { TargetRubyVersion: TARGET_RUBY_VERSION },
    "Layout/LineLength": { Max: printWidthOf(options) }
  };
  return `${JSON.stringify({ ...base, ...options.rubocopConfig }, null, 2)}
`;
};

// node_modules/@scalar/ruby-fmt/dist/format.js
var configFor = (options) => {
  if (options.rubocop === false) {
    throw new TypeError("the `rubocop` option has been removed. The package is the RuboCop Layout pass and nothing else, so `rubocop: false` would leave nothing to run. Drop the option; to skip formatting a file, do not call format.");
  }
  return buildRuboCopConfig(options);
};
var createFormat = (rbcop) => {
  const format2 = async (source, options = {}) => {
    const config = configFor(options);
    return (await rbcop.boot()).correct(source, config);
  };
  const formatSync2 = (source, options = {}) => {
    const config = configFor(options);
    const corrector = rbcop.bootSync();
    if (!corrector) {
      throw new Error("formatSync could not instantiate the formatter without awaiting. In a browser, await init() once before the first formatSync - and again after a crash on the main thread - or use the async format(), which waits on its own.");
    }
    return corrector.correct(source, config);
  };
  const init2 = async () => {
    await rbcop.boot();
  };
  return { format: format2, formatSync: formatSync2, init: init2 };
};

// node_modules/@scalar/ruby-fmt/dist/rbcop.js
var WORK_DIR = "/work";
var OK = 0;
var encoder = new TextEncoder();
var decoder = new TextDecoder();
var prepare = () => {
  const stderr = [];
  const wasi = new WASI(
    [],
    [],
    [
      new OpenFile(new File([])),
      ConsoleStdout.lineBuffered(() => {
      }),
      ConsoleStdout.lineBuffered((line) => stderr.push(line)),
      new PreopenDirectory(WORK_DIR, /* @__PURE__ */ new Map())
    ],
    // The shim's debug.enable(undefined) resolves to `true`, so omitting this
    // floods stdout with "wasi:" tracing on every syscall.
    { debug: false }
  );
  return { wasi, stderr };
};
var importsFor = (wasi) => ({
  wasi_snapshot_preview1: wasi.wasiImport
});
var createRbcop = (source) => {
  let current;
  let booting;
  const finish = ({ wasi, stderr }, instance) => {
    wasi.initialize(instance);
    const exports = instance.exports;
    const copyIn = (text) => {
      const bytes = encoder.encode(text);
      const pointer = exports.rbcop_alloc(bytes.length);
      new Uint8Array(exports.memory.buffer, pointer, bytes.length).set(bytes);
      return [pointer, bytes.length];
    };
    const corrector = {
      correct: (input, config) => {
        let status;
        try {
          const [sourcePointer, sourceLength] = copyIn(input);
          const [configPointer, configLength] = copyIn(config);
          status = exports.rbcop_correct(sourcePointer, sourceLength, configPointer, configLength);
        } catch (error) {
          if (current === corrector)
            current = void 0;
          const panic = stderr.splice(0).join("\n").trim();
          throw new Error(`the RuboCop pass crashed on this source${panic ? ` (${panic})` : ""} - please report this`, {
            cause: error
          });
        }
        const result = decoder.decode(new Uint8Array(exports.memory.buffer, exports.rbcop_result_ptr(), exports.rbcop_result_len()));
        if (status !== OK)
          throw new Error(result);
        return result;
      }
    };
    return corrector;
  };
  const instantiateSync = (module) => {
    const pending = prepare();
    let instance;
    try {
      instance = new WebAssembly.Instance(module, importsFor(pending.wasi));
    } catch {
      return void 0;
    }
    return finish(pending, instance);
  };
  const bootSync = () => {
    if (current)
      return current;
    const module = source.compileSync();
    if (module)
      current = instantiateSync(module);
    return current;
  };
  const boot = async () => {
    const ready = bootSync();
    if (ready)
      return ready;
    booting ??= (async () => {
      const module = await source.compile();
      const pending = prepare();
      const instance = await WebAssembly.instantiate(module, importsFor(pending.wasi));
      current ??= finish(pending, instance);
      return current;
    })().finally(() => {
      booting = void 0;
    });
    return booting;
  };
  return { boot, bootSync };
};

// node_modules/@scalar/ruby-fmt/dist/index.js
var { format, formatSync, init } = createFormat(createRbcop(nodeArtifact));
var dist_default = format;
export {
  dist_default as default,
  format,
  formatSync,
  init
};
