import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  createBridgeHost
} from "./chunk-2Y5T2HYP.mjs";
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@wasm-fmt/lua_fmt/lua_fmt_binding.js
var encoder = new TextEncoder();
var adapter = {
  create(wasm, host) {
    const runtime = host.createRuntime(wasm, { encodeConfig });
    const api = {
      /**
       * @param {string} source
       * @param {import("./lua_fmt.d.ts").ConfigInput | null} [config]
       */
      format(source, config) {
        return runtime.format(source, config ?? void 0);
      },
      /**
       * @param {string} source
       * @param {readonly import("./lua_fmt.d.ts").TextRange[]} ranges
       * @param {import("./lua_fmt.d.ts").ConfigInput | null} [config]
       */
      formatRanges(source, ranges, config) {
        return runtime.formatRanges(source, ranges, config ?? void 0);
      },
      /** @param {import("./lua_fmt_config.d.ts").Config} [config] */
      createConfig(config) {
        return (
          /** @type {import("./lua_fmt.d.ts").ConfigHandle} */
          runtime.createConfig(config ?? {})
        );
      },
      /** @param {import("./lua_fmt.d.ts").ConfigHandle} handle */
      releaseConfig(handle) {
        return runtime.releaseConfig(handle);
      }
    };
    return api;
  }
};
var lua_fmt_binding_default = adapter;
function encodeConfig(config) {
  if (typeof config === "string") return encoder.encode(config);
  const json = JSON.stringify(config);
  if (json === void 0) {
    throw new TypeError("config must be JSON serializable");
  }
  return encoder.encode(json);
}

// node_modules/@wasm-fmt/lua_fmt/lua_fmt_factory.js
function createFormatter(moduleOrBuffer) {
  const __bridge_module2 = moduleOrBuffer instanceof WebAssembly.Module ? moduleOrBuffer : new WebAssembly.Module(moduleOrBuffer);
  const __bridge_host = createBridgeHost();
  const __bridge_wasm = new WebAssembly.Instance(__bridge_module2, __bridge_host.imports).exports;
  const __bridge_api = lua_fmt_binding_default.create(__bridge_wasm, __bridge_host);
  if (__bridge_api === null || typeof __bridge_api !== "object") {
    throw new TypeError("formatter adapter create(wasm, host) must return an object");
  }
  return {
    ["format"]: __bridge_require_function(__bridge_api["format"], "format"),
    ["formatRanges"]: __bridge_require_function(__bridge_api["formatRanges"], "formatRanges"),
    ["createConfig"]: __bridge_require_function(__bridge_api["createConfig"], "createConfig"),
    ["releaseConfig"]: __bridge_require_function(__bridge_api["releaseConfig"], "releaseConfig")
  };
}
function __bridge_require_function(value, name) {
  if (typeof value !== "function") throw new TypeError(`formatter adapter export ${name} must be a function`);
  return value;
}

// node_modules/@wasm-fmt/lua_fmt/lua_fmt_node.js
import { readFileSync as __bridge_read } from "node:fs";
var __bridge_module = __bridge_read(new URL("./lua_fmt_bg.wasm", import.meta.url));
var { format: __bridge_export_format, formatRanges: __bridge_export_formatRanges, createConfig: __bridge_export_createConfig, releaseConfig: __bridge_export_releaseConfig } = createFormatter(__bridge_module);
export {
  __bridge_export_createConfig as createConfig,
  __bridge_export_format as format,
  __bridge_export_formatRanges as formatRanges,
  __bridge_export_releaseConfig as releaseConfig
};
