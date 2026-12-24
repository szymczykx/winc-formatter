import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  __commonJS,
  __require
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/@biomejs/wasm-nodejs/biome_wasm.js
var require_biome_wasm = __commonJS({
  "node_modules/@biomejs/wasm-nodejs/biome_wasm.js"(exports) {
    var DiagnosticPrinter = class {
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DiagnosticPrinterFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_diagnosticprinter_free(ptr, 0);
      }
      /**
       * @returns {string}
       */
      finish() {
        let deferred2_0;
        let deferred2_1;
        try {
          const ptr = this.__destroy_into_raw();
          const ret = wasm.diagnosticprinter_finish(ptr);
          var ptr1 = ret[0];
          var len1 = ret[1];
          if (ret[3]) {
            ptr1 = 0;
            len1 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred2_0 = ptr1;
          deferred2_1 = len1;
          return getStringFromWasm0(ptr1, len1);
        } finally {
          wasm.__wbindgen_free_command_export(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * @param {string} file_name
       * @param {string} file_source
       */
      constructor(file_name, file_source) {
        const ptr0 = passStringToWasm0(file_name, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(file_source, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.diagnosticprinter_new(ptr0, len0, ptr1, len1);
        this.__wbg_ptr = ret >>> 0;
        DiagnosticPrinterFinalization.register(this, this.__wbg_ptr, this);
        return this;
      }
      /**
       * @param {Diagnostic} diagnostic
       */
      print_simple(diagnostic) {
        const ret = wasm.diagnosticprinter_print_simple(this.__wbg_ptr, diagnostic);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * @param {Diagnostic} diagnostic
       */
      print_verbose(diagnostic) {
        const ret = wasm.diagnosticprinter_print_verbose(this.__wbg_ptr, diagnostic);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
    };
    if (Symbol.dispose) DiagnosticPrinter.prototype[Symbol.dispose] = DiagnosticPrinter.prototype.free;
    exports.DiagnosticPrinter = DiagnosticPrinter;
    var MemoryFileSystem = class {
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        MemoryFileSystemFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_memoryfilesystem_free(ptr, 0);
      }
      /**
       * @param {string} path
       * @param {Uint8Array} data
       */
      insert(path, data) {
        const ptr0 = passStringToWasm0(path, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(data, wasm.__wbindgen_malloc_command_export);
        const len1 = WASM_VECTOR_LEN;
        wasm.memoryfilesystem_insert(this.__wbg_ptr, ptr0, len0, ptr1, len1);
      }
      constructor() {
        const ret = wasm.memoryfilesystem_new();
        this.__wbg_ptr = ret >>> 0;
        MemoryFileSystemFinalization.register(this, this.__wbg_ptr, this);
        return this;
      }
      /**
       * @param {string} path
       */
      remove(path) {
        const ptr0 = passStringToWasm0(path, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
        const len0 = WASM_VECTOR_LEN;
        wasm.memoryfilesystem_remove(this.__wbg_ptr, ptr0, len0);
      }
    };
    if (Symbol.dispose) MemoryFileSystem.prototype[Symbol.dispose] = MemoryFileSystem.prototype.free;
    exports.MemoryFileSystem = MemoryFileSystem;
    var Workspace = class _Workspace {
      static __wrap(ptr) {
        ptr = ptr >>> 0;
        const obj = Object.create(_Workspace.prototype);
        obj.__wbg_ptr = ptr;
        WorkspaceFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
      }
      __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WorkspaceFinalization.unregister(this);
        return ptr;
      }
      free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_workspace_free(ptr, 0);
      }
      /**
       * @param {ChangeFileParams} params
       * @returns {ChangeFileResult}
       */
      changeFile(params) {
        const ret = wasm.workspace_changeFile(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {CloseFileParams} params
       */
      closeFile(params) {
        const ret = wasm.workspace_closeFile(this.__wbg_ptr, params);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * @param {DropPatternParams} params
       */
      dropPattern(params) {
        const ret = wasm.workspace_dropPattern(this.__wbg_ptr, params);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * @param {FileExistsParams} params
       * @returns {boolean}
       */
      fileExists(params) {
        const ret = wasm.workspace_fileExists(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
      }
      /**
       * @param {SupportsFeatureParams} params
       * @returns {FileFeaturesResult}
       */
      fileFeatures(params) {
        const ret = wasm.workspace_fileFeatures(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {FixFileParams} params
       * @returns {FixFileResult}
       */
      fixFile(params) {
        const ret = wasm.workspace_fixFile(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {FormatFileParams} params
       * @returns {any}
       */
      formatFile(params) {
        const ret = wasm.workspace_formatFile(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {FormatOnTypeParams} params
       * @returns {any}
       */
      formatOnType(params) {
        const ret = wasm.workspace_formatOnType(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {FormatRangeParams} params
       * @returns {any}
       */
      formatRange(params) {
        const ret = wasm.workspace_formatRange(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {GetControlFlowGraphParams} params
       * @returns {string}
       */
      getControlFlowGraph(params) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ret = wasm.workspace_getControlFlowGraph(this.__wbg_ptr, params);
          var ptr1 = ret[0];
          var len1 = ret[1];
          if (ret[3]) {
            ptr1 = 0;
            len1 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred2_0 = ptr1;
          deferred2_1 = len1;
          return getStringFromWasm0(ptr1, len1);
        } finally {
          wasm.__wbindgen_free_command_export(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * @param {GetFileContentParams} params
       * @returns {string}
       */
      getFileContent(params) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ret = wasm.workspace_getFileContent(this.__wbg_ptr, params);
          var ptr1 = ret[0];
          var len1 = ret[1];
          if (ret[3]) {
            ptr1 = 0;
            len1 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred2_0 = ptr1;
          deferred2_1 = len1;
          return getStringFromWasm0(ptr1, len1);
        } finally {
          wasm.__wbindgen_free_command_export(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * @param {GetFormatterIRParams} params
       * @returns {string}
       */
      getFormatterIr(params) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ret = wasm.workspace_getFormatterIr(this.__wbg_ptr, params);
          var ptr1 = ret[0];
          var len1 = ret[1];
          if (ret[3]) {
            ptr1 = 0;
            len1 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred2_0 = ptr1;
          deferred2_1 = len1;
          return getStringFromWasm0(ptr1, len1);
        } finally {
          wasm.__wbindgen_free_command_export(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * @param {GetModuleGraphParams} params
       * @returns {GetModuleGraphResult}
       */
      getModuleGraph(params) {
        const ret = wasm.workspace_getModuleGraph(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {GetRegisteredTypesParams} params
       * @returns {string}
       */
      getRegisteredTypes(params) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ret = wasm.workspace_getRegisteredTypes(this.__wbg_ptr, params);
          var ptr1 = ret[0];
          var len1 = ret[1];
          if (ret[3]) {
            ptr1 = 0;
            len1 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred2_0 = ptr1;
          deferred2_1 = len1;
          return getStringFromWasm0(ptr1, len1);
        } finally {
          wasm.__wbindgen_free_command_export(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * @param {GetSemanticModelParams} params
       * @returns {string}
       */
      getSemanticModel(params) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ret = wasm.workspace_getSemanticModel(this.__wbg_ptr, params);
          var ptr1 = ret[0];
          var len1 = ret[1];
          if (ret[3]) {
            ptr1 = 0;
            len1 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred2_0 = ptr1;
          deferred2_1 = len1;
          return getStringFromWasm0(ptr1, len1);
        } finally {
          wasm.__wbindgen_free_command_export(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * @param {GetSyntaxTreeParams} params
       * @returns {GetSyntaxTreeResult}
       */
      getSyntaxTree(params) {
        const ret = wasm.workspace_getSyntaxTree(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {GetTypeInfoParams} params
       * @returns {string}
       */
      getTypeInfo(params) {
        let deferred2_0;
        let deferred2_1;
        try {
          const ret = wasm.workspace_getTypeInfo(this.__wbg_ptr, params);
          var ptr1 = ret[0];
          var len1 = ret[1];
          if (ret[3]) {
            ptr1 = 0;
            len1 = 0;
            throw takeFromExternrefTable0(ret[2]);
          }
          deferred2_0 = ptr1;
          deferred2_1 = len1;
          return getStringFromWasm0(ptr1, len1);
        } finally {
          wasm.__wbindgen_free_command_export(deferred2_0, deferred2_1, 1);
        }
      }
      /**
       * @param {PathIsIgnoredParams} params
       * @returns {boolean}
       */
      isPathIgnored(params) {
        const ret = wasm.workspace_isPathIgnored(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
      }
      constructor() {
        const ret = wasm.workspace_new();
        this.__wbg_ptr = ret >>> 0;
        WorkspaceFinalization.register(this, this.__wbg_ptr, this);
        return this;
      }
      /**
       * @param {OpenFileParams} params
       * @returns {OpenFileResult}
       */
      openFile(params) {
        const ret = wasm.workspace_openFile(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {OpenProjectParams} params
       * @returns {OpenProjectResult}
       */
      openProject(params) {
        const ret = wasm.workspace_openProject(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {ParsePatternParams} params
       * @returns {ParsePatternResult}
       */
      parsePattern(params) {
        const ret = wasm.workspace_parsePattern(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {PullActionsParams} params
       * @returns {PullActionsResult}
       */
      pullActions(params) {
        const ret = wasm.workspace_pullActions(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {PullDiagnosticsParams} params
       * @returns {PullDiagnosticsResult}
       */
      pullDiagnostics(params) {
        const ret = wasm.workspace_pullDiagnostics(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {RenameParams} params
       * @returns {RenameResult}
       */
      rename(params) {
        const ret = wasm.workspace_rename(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {ScanProjectParams} params
       * @returns {ScanProjectResult}
       */
      scanProject(params) {
        const ret = wasm.workspace_scanProject(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {SearchPatternParams} params
       * @returns {SearchResults}
       */
      searchPattern(params) {
        const ret = wasm.workspace_searchPattern(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {UpdateModuleGraphParams} params
       */
      updateModuleGraph(params) {
        const ret = wasm.workspace_updateModuleGraph(this.__wbg_ptr, params);
        if (ret[1]) {
          throw takeFromExternrefTable0(ret[0]);
        }
      }
      /**
       * @param {UpdateSettingsParams} params
       * @returns {UpdateSettingsResult}
       */
      updateSettings(params) {
        const ret = wasm.workspace_updateSettings(this.__wbg_ptr, params);
        if (ret[2]) {
          throw takeFromExternrefTable0(ret[1]);
        }
        return takeFromExternrefTable0(ret[0]);
      }
      /**
       * @param {MemoryFileSystem} fs
       * @returns {Workspace}
       */
      static withFileSystem(fs) {
        _assertClass(fs, MemoryFileSystem);
        const ret = wasm.workspace_withFileSystem(fs.__wbg_ptr);
        return _Workspace.__wrap(ret);
      }
    };
    if (Symbol.dispose) Workspace.prototype[Symbol.dispose] = Workspace.prototype.free;
    exports.Workspace = Workspace;
    function main() {
      wasm.main();
    }
    exports.main = main;
    function __wbg_get_imports() {
      const import0 = {
        __proto__: null,
        __wbg_Error_2e59b1b37a9a34c3: function(arg0, arg1) {
          const ret = Error(getStringFromWasm0(arg0, arg1));
          return ret;
        },
        __wbg_Number_e6ffdb596c888833: function(arg0) {
          const ret = Number(arg0);
          return ret;
        },
        __wbg_String_8564e559799eccda: function(arg0, arg1) {
          const ret = String(arg1);
          const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
          const len1 = WASM_VECTOR_LEN;
          getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
          getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_bigint_get_as_i64_2c5082002e4826e2: function(arg0, arg1) {
          const v = arg1;
          const ret = typeof v === "bigint" ? v : void 0;
          getDataViewMemory0().setBigInt64(arg0 + 8 * 1, isLikeNone(ret) ? BigInt(0) : ret, true);
          getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_boolean_get_a86c216575a75c30: function(arg0) {
          const v = arg0;
          const ret = typeof v === "boolean" ? v : void 0;
          return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
        },
        __wbg___wbindgen_debug_string_dd5d2d07ce9e6c57: function(arg0, arg1) {
          const ret = debugString(arg1);
          const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
          const len1 = WASM_VECTOR_LEN;
          getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
          getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_in_4bd7a57e54337366: function(arg0, arg1) {
          const ret = arg0 in arg1;
          return ret;
        },
        __wbg___wbindgen_is_bigint_6c98f7e945dacdde: function(arg0) {
          const ret = typeof arg0 === "bigint";
          return ret;
        },
        __wbg___wbindgen_is_function_49868bde5eb1e745: function(arg0) {
          const ret = typeof arg0 === "function";
          return ret;
        },
        __wbg___wbindgen_is_object_40c5a80572e8f9d3: function(arg0) {
          const val = arg0;
          const ret = typeof val === "object" && val !== null;
          return ret;
        },
        __wbg___wbindgen_is_string_b29b5c5a8065ba1a: function(arg0) {
          const ret = typeof arg0 === "string";
          return ret;
        },
        __wbg___wbindgen_is_undefined_c0cca72b82b86f4d: function(arg0) {
          const ret = arg0 === void 0;
          return ret;
        },
        __wbg___wbindgen_jsval_eq_7d430e744a913d26: function(arg0, arg1) {
          const ret = arg0 === arg1;
          return ret;
        },
        __wbg___wbindgen_jsval_loose_eq_3a72ae764d46d944: function(arg0, arg1) {
          const ret = arg0 == arg1;
          return ret;
        },
        __wbg___wbindgen_number_get_7579aab02a8a620c: function(arg0, arg1) {
          const obj = arg1;
          const ret = typeof obj === "number" ? obj : void 0;
          getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
          getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_string_get_914df97fcfa788f2: function(arg0, arg1) {
          const obj = arg1;
          const ret = typeof obj === "string" ? obj : void 0;
          var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
          var len1 = WASM_VECTOR_LEN;
          getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
          getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_81fc77679af83bc6: function(arg0, arg1) {
          throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_call_7f2987183bb62793: function() {
          return handleError(function(arg0, arg1) {
            const ret = arg0.call(arg1);
            return ret;
          }, arguments);
        },
        __wbg_done_547d467e97529006: function(arg0) {
          const ret = arg0.done;
          return ret;
        },
        __wbg_entries_616b1a459b85be0b: function(arg0) {
          const ret = Object.entries(arg0);
          return ret;
        },
        __wbg_error_a6fa202b58aa1cd3: function(arg0, arg1) {
          let deferred0_0;
          let deferred0_1;
          try {
            deferred0_0 = arg0;
            deferred0_1 = arg1;
            console.error(getStringFromWasm0(arg0, arg1));
          } finally {
            wasm.__wbindgen_free_command_export(deferred0_0, deferred0_1, 1);
          }
        },
        __wbg_getRandomValues_cc7f052a444bb2ce: function() {
          return handleError(function(arg0, arg1) {
            globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
          }, arguments);
        },
        __wbg_getTime_f6ac312467f7cf09: function(arg0) {
          const ret = arg0.getTime();
          return ret;
        },
        __wbg_getTimezoneOffset_ac5be603b21a5797: function(arg0) {
          const ret = arg0.getTimezoneOffset();
          return ret;
        },
        __wbg_get_4848e350b40afc16: function(arg0, arg1) {
          const ret = arg0[arg1 >>> 0];
          return ret;
        },
        __wbg_get_ed0642c4b9d31ddf: function() {
          return handleError(function(arg0, arg1) {
            const ret = Reflect.get(arg0, arg1);
            return ret;
          }, arguments);
        },
        __wbg_get_unchecked_7d7babe32e9e6a54: function(arg0, arg1) {
          const ret = arg0[arg1 >>> 0];
          return ret;
        },
        __wbg_get_with_ref_key_6412cf3094599694: function(arg0, arg1) {
          const ret = arg0[arg1];
          return ret;
        },
        __wbg_instanceof_ArrayBuffer_ff7c1337a5e3b33a: function(arg0) {
          let result;
          try {
            result = arg0 instanceof ArrayBuffer;
          } catch (_) {
            result = false;
          }
          const ret = result;
          return ret;
        },
        __wbg_instanceof_Map_a10a2795ef4bfe97: function(arg0) {
          let result;
          try {
            result = arg0 instanceof Map;
          } catch (_) {
            result = false;
          }
          const ret = result;
          return ret;
        },
        __wbg_instanceof_Uint8Array_4b8da683deb25d72: function(arg0) {
          let result;
          try {
            result = arg0 instanceof Uint8Array;
          } catch (_) {
            result = false;
          }
          const ret = result;
          return ret;
        },
        __wbg_isArray_db61795ad004c139: function(arg0) {
          const ret = Array.isArray(arg0);
          return ret;
        },
        __wbg_isSafeInteger_ea83862ba994770c: function(arg0) {
          const ret = Number.isSafeInteger(arg0);
          return ret;
        },
        __wbg_iterator_de403ef31815a3e6: function() {
          const ret = Symbol.iterator;
          return ret;
        },
        __wbg_length_0c32cb8543c8e4c8: function(arg0) {
          const ret = arg0.length;
          return ret;
        },
        __wbg_length_6e821edde497a532: function(arg0) {
          const ret = arg0.length;
          return ret;
        },
        __wbg_new_0_bfa2ef4bc447daa2: function() {
          const ret = /* @__PURE__ */ new Date();
          return ret;
        },
        __wbg_new_0f6d2ddfe083319b: function(arg0) {
          const ret = new Date(arg0);
          return ret;
        },
        __wbg_new_227d7c05414eb861: function() {
          const ret = new Error();
          return ret;
        },
        __wbg_new_4f9fafbb3909af72: function() {
          const ret = new Object();
          return ret;
        },
        __wbg_new_99cabae501c0a8a0: function() {
          const ret = /* @__PURE__ */ new Map();
          return ret;
        },
        __wbg_new_a560378ea1240b14: function(arg0) {
          const ret = new Uint8Array(arg0);
          return ret;
        },
        __wbg_new_e3b04b4d53d1b593: function(arg0, arg1) {
          const ret = new Error(getStringFromWasm0(arg0, arg1));
          return ret;
        },
        __wbg_new_f3c9df4f38f3f798: function() {
          const ret = new Array();
          return ret;
        },
        __wbg_next_01132ed6134b8ef5: function(arg0) {
          const ret = arg0.next;
          return ret;
        },
        __wbg_next_b3713ec761a9dbfd: function() {
          return handleError(function(arg0) {
            const ret = arg0.next();
            return ret;
          }, arguments);
        },
        __wbg_now_88621c9c9a4f3ffc: function() {
          const ret = Date.now();
          return ret;
        },
        __wbg_now_e7c6795a7f81e10f: function(arg0) {
          const ret = arg0.now();
          return ret;
        },
        __wbg_performance_3fcf6e32a7e1ed0a: function(arg0) {
          const ret = arg0.performance;
          return ret;
        },
        __wbg_prototypesetcall_3e05eb9545565046: function(arg0, arg1, arg2) {
          Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_set_08463b1df38a7e29: function(arg0, arg1, arg2) {
          const ret = arg0.set(arg1, arg2);
          return ret;
        },
        __wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
          arg0[arg1] = arg2;
        },
        __wbg_set_6c60b2e8ad0e9383: function(arg0, arg1, arg2) {
          arg0[arg1 >>> 0] = arg2;
        },
        __wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
          const ret = arg1.stack;
          const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc_command_export, wasm.__wbindgen_realloc_command_export);
          const len1 = WASM_VECTOR_LEN;
          getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
          getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_static_accessor_GLOBAL_THIS_a1248013d790bf5f: function() {
          const ret = typeof globalThis === "undefined" ? null : globalThis;
          return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_f2e0f995a21329ff: function() {
          const ret = typeof global === "undefined" ? null : global;
          return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_24f78b6d23f286ea: function() {
          const ret = typeof self === "undefined" ? null : self;
          return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_59fd959c540fe405: function() {
          const ret = typeof window === "undefined" ? null : window;
          return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_value_7f6052747ccf940f: function(arg0) {
          const ret = arg0.value;
          return ret;
        },
        __wbindgen_cast_0000000000000001: function(arg0) {
          const ret = arg0;
          return ret;
        },
        __wbindgen_cast_0000000000000002: function(arg0) {
          const ret = arg0;
          return ret;
        },
        __wbindgen_cast_0000000000000003: function(arg0, arg1) {
          const ret = getStringFromWasm0(arg0, arg1);
          return ret;
        },
        __wbindgen_cast_0000000000000004: function(arg0) {
          const ret = BigInt.asUintN(64, arg0);
          return ret;
        },
        __wbindgen_init_externref_table: function() {
          const table = wasm.__wbindgen_externrefs;
          const offset = table.grow(4);
          table.set(0, void 0);
          table.set(offset + 0, void 0);
          table.set(offset + 1, null);
          table.set(offset + 2, true);
          table.set(offset + 3, false);
        }
      };
      return {
        __proto__: null,
        "./biome_wasm_bg.js": import0
      };
    }
    var DiagnosticPrinterFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_diagnosticprinter_free(ptr >>> 0, 1));
    var MemoryFileSystemFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_memoryfilesystem_free(ptr >>> 0, 1));
    var WorkspaceFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
    }, unregister: () => {
    } } : new FinalizationRegistry((ptr) => wasm.__wbg_workspace_free(ptr >>> 0, 1));
    function addToExternrefTable0(obj) {
      const idx = wasm.__externref_table_alloc_command_export();
      wasm.__wbindgen_externrefs.set(idx, obj);
      return idx;
    }
    function _assertClass(instance, klass) {
      if (!(instance instanceof klass)) {
        throw new Error(`expected instance of ${klass.name}`);
      }
    }
    function debugString(val) {
      const type = typeof val;
      if (type == "number" || type == "boolean" || val == null) {
        return `${val}`;
      }
      if (type == "string") {
        return `"${val}"`;
      }
      if (type == "symbol") {
        const description = val.description;
        if (description == null) {
          return "Symbol";
        } else {
          return `Symbol(${description})`;
        }
      }
      if (type == "function") {
        const name = val.name;
        if (typeof name == "string" && name.length > 0) {
          return `Function(${name})`;
        } else {
          return "Function";
        }
      }
      if (Array.isArray(val)) {
        const length = val.length;
        let debug = "[";
        if (length > 0) {
          debug += debugString(val[0]);
        }
        for (let i = 1; i < length; i++) {
          debug += ", " + debugString(val[i]);
        }
        debug += "]";
        return debug;
      }
      const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
      let className;
      if (builtInMatches && builtInMatches.length > 1) {
        className = builtInMatches[1];
      } else {
        return toString.call(val);
      }
      if (className == "Object") {
        try {
          return "Object(" + JSON.stringify(val) + ")";
        } catch (_) {
          return "Object";
        }
      }
      if (val instanceof Error) {
        return `${val.name}: ${val.message}
${val.stack}`;
      }
      return className;
    }
    function getArrayU8FromWasm0(ptr, len) {
      ptr = ptr >>> 0;
      return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
    }
    var cachedDataViewMemory0 = null;
    function getDataViewMemory0() {
      if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
      }
      return cachedDataViewMemory0;
    }
    function getStringFromWasm0(ptr, len) {
      ptr = ptr >>> 0;
      return decodeText(ptr, len);
    }
    var cachedUint8ArrayMemory0 = null;
    function getUint8ArrayMemory0() {
      if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
      }
      return cachedUint8ArrayMemory0;
    }
    function handleError(f, args) {
      try {
        return f.apply(this, args);
      } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store_command_export(idx);
      }
    }
    function isLikeNone(x) {
      return x === void 0 || x === null;
    }
    function passArray8ToWasm0(arg, malloc) {
      const ptr = malloc(arg.length * 1, 1) >>> 0;
      getUint8ArrayMemory0().set(arg, ptr / 1);
      WASM_VECTOR_LEN = arg.length;
      return ptr;
    }
    function passStringToWasm0(arg, malloc, realloc) {
      if (realloc === void 0) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr2 = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr2, ptr2 + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr2;
      }
      let len = arg.length;
      let ptr = malloc(len, 1) >>> 0;
      const mem = getUint8ArrayMemory0();
      let offset = 0;
      for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 127) break;
        mem[ptr + offset] = code;
      }
      if (offset !== len) {
        if (offset !== 0) {
          arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);
        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
      }
      WASM_VECTOR_LEN = offset;
      return ptr;
    }
    function takeFromExternrefTable0(idx) {
      const value = wasm.__wbindgen_externrefs.get(idx);
      wasm.__externref_table_dealloc_command_export(idx);
      return value;
    }
    var cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
    cachedTextDecoder.decode();
    function decodeText(ptr, len) {
      return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
    }
    var cachedTextEncoder = new TextEncoder();
    if (!("encodeInto" in cachedTextEncoder)) {
      cachedTextEncoder.encodeInto = function(arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
          read: arg.length,
          written: buf.length
        };
      };
    }
    var WASM_VECTOR_LEN = 0;
    var wasmPath = `${import.meta.dirname}/biome_wasm_bg.wasm`;
    var wasmBytes = __require("fs").readFileSync(wasmPath);
    var wasmModule = new WebAssembly.Module(wasmBytes);
    var wasm = new WebAssembly.Instance(wasmModule, __wbg_get_imports()).exports;
    wasm.__wbindgen_start();
  }
});

// node_modules/@biomejs/js-api/dist/wasm.js
var require_wasm = __commonJS({
  "node_modules/@biomejs/js-api/dist/wasm.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.tryCatchWrapper = tryCatchWrapper;
    var WasmError = class extends Error {
      constructor(stackTrace) {
        super();
        this.stackTrace = stackTrace;
      }
    };
    function tryCatchWrapper(func) {
      try {
        return func();
      } catch (err) {
        throw new WasmError(err);
      }
    }
  }
});

// node_modules/@biomejs/js-api/dist/common.js
var require_common = __commonJS({
  "node_modules/@biomejs/js-api/dist/common.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BiomeCommon = void 0;
    exports.spanInBytesToSpanInCodeUnits = spanInBytesToSpanInCodeUnits;
    var wasm_1 = require_wasm();
    function isHighSurrogate(code) {
      return code >= 55296 && code <= 56319;
    }
    function isLowSurrogate(code) {
      return code >= 56320 && code <= 57343;
    }
    function getUtf8ByteLengthAt(str, index) {
      const code = str.charCodeAt(index);
      if (code < 128) {
        return [1, 1];
      }
      if (code < 2048) {
        return [2, 1];
      }
      if (isHighSurrogate(code)) {
        const nextCode = str.charCodeAt(index + 1);
        if (isLowSurrogate(nextCode)) {
          return [4, 2];
        }
        return [3, 1];
      }
      if (isLowSurrogate(code)) {
        return [3, 1];
      }
      return [3, 1];
    }
    function spanInBytesToSpanInCodeUnits(span, str) {
      const [startInBytes, endInBytes] = span;
      const spanInCodeUnits = [startInBytes, endInBytes];
      let currCodeUnitIndex = 0;
      let bytePos = 0;
      while (bytePos < startInBytes && currCodeUnitIndex < str.length) {
        const [byteLength, codeUnitsConsumed] = getUtf8ByteLengthAt(str, currCodeUnitIndex);
        bytePos += byteLength;
        currCodeUnitIndex += codeUnitsConsumed;
      }
      spanInCodeUnits[0] = currCodeUnitIndex;
      while (bytePos < endInBytes && currCodeUnitIndex < str.length) {
        const [byteLength, codeUnitsConsumed] = getUtf8ByteLengthAt(str, currCodeUnitIndex);
        bytePos += byteLength;
        currCodeUnitIndex += codeUnitsConsumed;
      }
      spanInCodeUnits[1] = currCodeUnitIndex;
      return spanInCodeUnits;
    }
    function isFormatContentDebug(options) {
      return "debug" in options && options.debug !== void 0;
    }
    var initialized = /* @__PURE__ */ new WeakSet();
    var BiomeCommon = class {
      constructor(module2) {
        this.module = module2;
        if (!initialized.has(module2)) {
          module2.main();
          initialized.add(module2);
        }
        this.workspace = new module2.Workspace();
      }
      /**
       * Stop this instance of Biome
       *
       * After calling `shutdown()` on this object, it should be considered
       * unusable as calling any method on it will fail
       */
      shutdown() {
        this.workspace.free();
      }
      /**
       * Allows to apply a custom configuration.
       *
       * It fails when the configuration is incorrect.
       *
       * @param projectKey The identifier of the project
       * @param configuration
       */
      applyConfiguration(projectKey, configuration) {
        (0, wasm_1.tryCatchWrapper)(() => {
          this.workspace.updateSettings({
            projectKey,
            configuration,
            workspaceDirectory: "./"
          });
        });
      }
      /**
       * Open a possible workspace project folder. Returns the key of said project. Use this key when you want to switch to different projects.
       *
       * @param [path]
       */
      openProject(path) {
        return this.workspace.openProject({
          path: path || "",
          openUninitialized: true
        });
      }
      withFile(projectKey, path, content, func) {
        return (0, wasm_1.tryCatchWrapper)(() => {
          this.workspace.openFile({
            projectKey,
            content: { type: "fromClient", content, version: 0 },
            path
          });
          try {
            return func(path);
          } finally {
            this.workspace.closeFile({
              projectKey,
              path
            });
          }
        });
      }
      /**
       * It formats some content.
       *
       * @param projectKey The identifier of the project
       * @param content The content to format
       * @param options Options needed when formatting some content
       */
      formatContent(projectKey, content, options) {
        return this.withFile(projectKey, options.filePath, content, (path) => {
          let code = content;
          const result = this.workspace.pullDiagnostics({
            projectKey,
            path,
            categories: ["syntax"],
            pullCodeActions: false
          });
          if (0 === result.errors) {
            if (options.range) {
              const result2 = this.workspace.formatRange({
                projectKey,
                path,
                range: options.range
              });
              code = result2.code;
            } else {
              const result2 = this.workspace.formatFile({
                projectKey,
                path
              });
              code = result2.code;
            }
            if (isFormatContentDebug(options)) {
              const ir = this.workspace.getFormatterIr({
                projectKey,
                path
              });
              return {
                content: code,
                diagnostics: result.diagnostics,
                ir
              };
            }
          }
          return {
            content: code,
            diagnostics: result.diagnostics
          };
        });
      }
      /**
       * Lint the content of a file.
       *
       * @param projectKey The identifier of the project
       * @param content The content to lint
       * @param options Options needed when linting some content
       */
      lintContent(projectKey, content, { filePath, fixFileMode }) {
        const maybeFixedContent = fixFileMode ? this.withFile(projectKey, filePath, content, (path) => {
          const { code } = this.workspace.fixFile({
            projectKey,
            path,
            fixFileMode,
            shouldFormat: false,
            ruleCategories: ["syntax", "lint", "action"]
          });
          return code;
        }) : content;
        return this.withFile(projectKey, filePath, maybeFixedContent, (path) => {
          const { diagnostics } = this.workspace.pullDiagnostics({
            projectKey,
            path,
            categories: ["syntax", "lint", "action"],
            pullCodeActions: false
          });
          return {
            content: maybeFixedContent,
            diagnostics
          };
        });
      }
      /**
       * Print a list of diagnostics to an HTML string.
       *
       * @param diagnostics The list of diagnostics to print
       * @param options Options needed for printing the diagnostics
       */
      printDiagnostics(diagnostics, options) {
        return (0, wasm_1.tryCatchWrapper)(() => {
          const printer = new this.module.DiagnosticPrinter(options.filePath, options.fileSource);
          try {
            for (const diag of diagnostics) {
              if (options.verbose) {
                printer.print_verbose(diag);
              } else {
                printer.print_simple(diag);
              }
            }
            return printer.finish();
          } catch (err) {
            printer.free();
            throw err;
          }
        });
      }
      /**
       * Parse a GritQL pattern for searching code.
       *
       * It fails when the pattern is invalid.
       *
       * @param pattern The GritQL pattern to parse
       * @param options Options needed when parsing a pattern
       * @returns The identifier of the parsed pattern. Pass it to `searchContent`,
       * and to `dropPattern` once the pattern is no longer needed.
       */
      parsePattern(pattern, { defaultLanguage }) {
        return (0, wasm_1.tryCatchWrapper)(() => {
          const { patternId } = this.workspace.parsePattern({
            pattern,
            defaultLanguage
          });
          return patternId;
        });
      }
      /**
       * Search the content of a file for matches of a parsed GritQL pattern.
       *
       * @param projectKey The identifier of the project
       * @param content The content to search
       * @param options Options needed when searching some content
       */
      searchContent(projectKey, content, { filePath, patternId }) {
        return this.withFile(projectKey, filePath, content, (path) => {
          const { matches } = this.workspace.searchPattern({
            projectKey,
            path,
            pattern: patternId
          });
          return { matches };
        });
      }
      /**
       * Release a pattern parsed by `parsePattern`.
       *
       * @param patternId The identifier of the pattern to release
       */
      dropPattern(patternId) {
        (0, wasm_1.tryCatchWrapper)(() => {
          this.workspace.dropPattern({ pattern: patternId });
        });
      }
    };
    exports.BiomeCommon = BiomeCommon;
  }
});

// node_modules/@biomejs/js-api/dist/nodejs.js
var require_nodejs = __commonJS({
  "node_modules/@biomejs/js-api/dist/nodejs.js"(exports) {
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || /* @__PURE__ */ (function() {
      var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function(o2) {
          var ar = [];
          for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
          return ar;
        };
        return ownKeys(o);
      };
      return function(mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) {
          for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        }
        __setModuleDefault(result, mod);
        return result;
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Biome = exports.spanInBytesToSpanInCodeUnits = void 0;
    var moduleNodeJs = __importStar(require_biome_wasm());
    var common_1 = require_common();
    var common_2 = require_common();
    Object.defineProperty(exports, "spanInBytesToSpanInCodeUnits", { enumerable: true, get: function() {
      return common_2.spanInBytesToSpanInCodeUnits;
    } });
    var Biome = class extends common_1.BiomeCommon {
      constructor() {
        super(moduleNodeJs);
      }
    };
    exports.Biome = Biome;
  }
});
export default require_nodejs();
