import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  createBridgeHost
} from "./chunk-2Y5T2HYP.mjs";
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@wasm-fmt/shfmt/shfmt_binding.js
var encoder = new TextEncoder();
var adapter = {
  create(wasm, host) {
    const runtime = host.createRuntime(wasm, {
      encodeConfig
    });
    const api = {
      /**
       * @param {string} source
       * @param {string | object | symbol} [path]
       * @param {object | symbol} [config]
       */
      format(source, path, config) {
        return runtime.format(source, path, config);
      },
      /**
       * @param {object | string} [config]
       */
      createConfig(config) {
        return (
          /** @type {import("./shfmt.d.ts").ConfigHandle} */
          runtime.createConfig(config ?? {})
        );
      },
      /**
       * @param {symbol} handle
       */
      releaseConfig(handle) {
        return runtime.releaseConfig(handle);
      }
    };
    return api;
  }
};
var shfmt_binding_default = adapter;
function encodeConfig(config) {
  if (typeof config === "string") {
    return encoder.encode(config);
  }
  const json = JSON.stringify(config);
  if (json === void 0) {
    throw new TypeError("config must be JSON serializable");
  }
  return encoder.encode(json);
}

// node_modules/@wasm-fmt/shfmt/shfmt_factory.js
function createFormatter(moduleOrBuffer) {
  const __bridge_module2 = moduleOrBuffer instanceof WebAssembly.Module ? moduleOrBuffer : new WebAssembly.Module(moduleOrBuffer);
  const __bridge_host = createBridgeHost();
  const __bridge_wasm = new WebAssembly.Instance(__bridge_module2, __bridge_host.imports).exports;
  __bridge_wasm._initialize();
  const __bridge_api = shfmt_binding_default.create(__bridge_wasm, __bridge_host);
  if (__bridge_api === null || typeof __bridge_api !== "object") {
    throw new TypeError("formatter adapter create(wasm, host) must return an object");
  }
  return {
    ["format"]: __bridge_require_function(__bridge_api["format"], "format"),
    ["createConfig"]: __bridge_require_function(__bridge_api["createConfig"], "createConfig"),
    ["releaseConfig"]: __bridge_require_function(__bridge_api["releaseConfig"], "releaseConfig")
  };
}
function __bridge_require_function(value, name) {
  if (typeof value !== "function") throw new TypeError(`formatter adapter export ${name} must be a function`);
  return value;
}

// node_modules/@wasm-fmt/shfmt/shfmt_node.js
import { readFileSync as __bridge_read } from "node:fs";
var __bridge_module = __bridge_read(new URL("./shfmt.wasm", import.meta.url));
var { format: __bridge_export_format, createConfig: __bridge_export_createConfig, releaseConfig: __bridge_export_releaseConfig } = createFormatter(__bridge_module);
export {
  __bridge_export_createConfig as createConfig,
  __bridge_export_format as format,
  __bridge_export_releaseConfig as releaseConfig
};
