import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import "./chunk-W5BUCSEZ.mjs";

// node_modules/@wasm-fmt/zig_fmt/zig_fmt_node.js
import { readFileSync } from "node:fs";

// node_modules/@wasm-fmt/zig_fmt/zig_fmt_binding.js
function format(wasm2, source, filepath) {
  const in_ptr = writeString(wasm2, source);
  const is_zon = filepath && filepath.toLowerCase().endsWith(".zon");
  try {
    const out_ptr = wasm2.format(in_ptr, is_zon ? 1 : 0);
    return readString(wasm2, out_ptr);
  } finally {
    wasm2.free_all();
  }
}
function writeString(wasm2, str) {
  const bytes = encoder.encode(str);
  const ptr = wasm2.alloc(4 + bytes.length);
  if (ptr === 0) {
    throw new Error("Failed to allocate memory");
  }
  new DataView(wasm2.memory.buffer).setUint32(ptr, bytes.length, true);
  new Uint8Array(wasm2.memory.buffer, ptr + 4, bytes.length).set(bytes);
  return ptr;
}
function readString(wasm2, ptr) {
  if (ptr === 0) {
    throw new Error("Format failed");
  }
  const len = new DataView(wasm2.memory.buffer).getUint32(ptr, true);
  return decoder.decode(new Uint8Array(wasm2.memory.buffer, ptr + 4, len));
}
var encoder = new TextEncoder();
var decoder = new TextDecoder();

// node_modules/@wasm-fmt/zig_fmt/zig_fmt_node.js
var wasmUrl = new URL("zig_fmt.wasm", import.meta.url);
var wasmBytes = readFileSync(wasmUrl);
var wasmModule = new WebAssembly.Module(wasmBytes);
var instance = new WebAssembly.Instance(wasmModule);
var wasm = instance.exports;
function format2(source, filepath) {
  return format(wasm, source, filepath);
}
export {
  format2 as format
};
