import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  ConsoleStdout,
  File,
  OpenFile,
  PreopenDirectory,
  WASI
} from "./chunk-NZ26LP2Q.mjs";
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@scalar/swift-fmt/dist/compile-artifact.js
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";
var here = path.dirname(fileURLToPath(import.meta.url));
var ARTIFACT = path.join(here, "..", "swift_fmt.wasm.br");
var modulePromise;
var compileArtifact = () => {
  if (modulePromise)
    return modulePromise;
  modulePromise = (async () => {
    if (!fs.existsSync(ARTIFACT)) {
      throw new Error(`swift_fmt.wasm.br is missing from ${path.dirname(ARTIFACT)}. It is committed to the repository and ships inside the published package, so this usually means a partial checkout; build/swift_fmt/build.sh regenerates it.`);
    }
    const wasm = zlib.brotliDecompressSync(fs.readFileSync(ARTIFACT));
    return WebAssembly.compile(wasm);
  })();
  return modulePromise;
};

// node_modules/@scalar/swift-fmt/dist/boot-module.js
var importsFor = (wasi) => ({ wasi_snapshot_preview1: wasi.wasiImport });
var prepare = () => {
  const workFiles = /* @__PURE__ */ new Map();
  const diagnostics = [];
  const wasi = new WASI(
    ["swift_fmt"],
    [],
    [
      new OpenFile(new File([])),
      ConsoleStdout.lineBuffered(() => {
      }),
      ConsoleStdout.lineBuffered((line) => diagnostics.push(line)),
      new PreopenDirectory("/work", workFiles)
    ],
    // Required: the shim's debug.enable(undefined) resolves to `true`, so
    // omitting this floods stdout with "wasi:" tracing on every syscall.
    { debug: false }
  );
  return { wasi, workFiles, diagnostics };
};
var finish = ({ wasi, workFiles, diagnostics }, instance) => {
  wasi.initialize(instance);
  const run = instance.exports["run"];
  return { run, workFiles, diagnostics };
};
var instantiate = async (module) => {
  const pending = prepare();
  return finish(pending, await WebAssembly.instantiate(module, importsFor(pending.wasi)));
};
var instantiateSync = (module) => {
  const pending = prepare();
  try {
    return finish(pending, new WebAssembly.Instance(module, importsFor(pending.wasi)));
  } catch {
    return void 0;
  }
};
var createBootModule = (compileArtifact2) => {
  let bootPromise;
  let compiled;
  let current;
  const boot = () => {
    bootPromise ??= compileArtifact2().then(async (module) => {
      compiled = module;
      current = await instantiate(module);
      return current;
    }).catch((error) => {
      bootPromise = void 0;
      throw error;
    });
    return bootPromise;
  };
  const peek = () => current;
  const recycle = () => {
    if (!compiled) {
      bootPromise = void 0;
      current = void 0;
      return void 0;
    }
    current = instantiateSync(compiled);
    bootPromise = current ? Promise.resolve(current) : void 0;
    return current;
  };
  return { boot, peek, recycle };
};

// node_modules/@scalar/swift-fmt/dist/format.js
var STATUS_OK = 0;
var formatThrough = (booted, recycle, source, options) => {
  const { run, workFiles, diagnostics } = booted;
  const encoder = new TextEncoder();
  workFiles.set("input.swift", new File(encoder.encode(String(source))));
  workFiles.set("config.json", new File(encoder.encode(JSON.stringify(options))));
  workFiles.delete("output.swift");
  diagnostics.length = 0;
  let status;
  try {
    status = run();
  } catch (error) {
    recycle();
    throw new Error(`swift-format crashed while formatting. This is usually deeply nested source exhausting the module's stack. (${error instanceof Error ? error.message : String(error)})`);
  }
  if (status !== STATUS_OK) {
    throw new Error(diagnostics.length > 0 ? diagnostics.join("\n") : `swift-format failed with status ${status}`);
  }
  const output = workFiles.get("output.swift");
  if (!output)
    throw new Error("swift-format reported success but produced no output");
  return new TextDecoder().decode(output.data);
};
var createFormat = (compileArtifact2) => {
  const { boot, peek, recycle } = createBootModule(compileArtifact2);
  const format2 = async (source, options = {}) => formatThrough(await boot(), recycle, source, options);
  const formatSync2 = (source, options = {}) => {
    const booted = peek();
    if (!booted) {
      throw new Error("the module is not ready to format synchronously. Await init() once before the first formatSync - or again after a trap this environment could not recover from without awaiting - or use the async format() instead, which waits on its own.");
    }
    return formatThrough(booted, recycle, source, options);
  };
  const init2 = async () => {
    await boot();
  };
  return { format: format2, formatSync: formatSync2, init: init2 };
};

// node_modules/@scalar/swift-fmt/dist/index.js
var { format, formatSync, init } = createFormat(compileArtifact);
var dist_default = format;
export {
  dist_default as default,
  format,
  formatSync,
  init
};
