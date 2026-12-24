import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  createBridgeHost
} from "./chunk-2Y5T2HYP.mjs";
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@wasm-fmt/gofmt/gofmt_binding.js
var adapter = {
  create(wasm, host) {
    const runtime = host.createRuntime(wasm);
    const api = {
      /**
       * @param {string} source
       * @param {string} [path]
       */
      format(source, path) {
        return runtime.format(source, path);
      }
    };
    return api;
  }
};
var gofmt_binding_default = adapter;

// node_modules/@wasm-fmt/gofmt/gofmt_factory.js
function createFormatter(moduleOrBuffer) {
  const __bridge_module2 = moduleOrBuffer instanceof WebAssembly.Module ? moduleOrBuffer : new WebAssembly.Module(moduleOrBuffer);
  const __bridge_host = createBridgeHost();
  const __bridge_wasm = new WebAssembly.Instance(__bridge_module2, __bridge_host.imports).exports;
  __bridge_wasm._initialize();
  const __bridge_api = gofmt_binding_default.create(__bridge_wasm, __bridge_host);
  if (__bridge_api === null || typeof __bridge_api !== "object") {
    throw new TypeError("formatter adapter create(wasm, host) must return an object");
  }
  return {
    ["format"]: __bridge_require_function(__bridge_api["format"], "format")
  };
}
function __bridge_require_function(value, name) {
  if (typeof value !== "function") throw new TypeError(`formatter adapter export ${name} must be a function`);
  return value;
}

// node_modules/@wasm-fmt/gofmt/gofmt_node.js
import { readFileSync as __bridge_read } from "node:fs";
var __bridge_module = __bridge_read(new URL("./gofmt.wasm", import.meta.url));
var { format: __bridge_export_format } = createFormatter(__bridge_module);
export {
  __bridge_export_format as format
};
