import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  require_dist
} from "./chunk-EFQGSBYY.mjs";
import {
  __commonJS
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/sass-formatter/dist/regex/regex.js
var require_regex = __commonJS({
  "node_modules/sass-formatter/dist/regex/regex.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.escapeRegExp = escapeRegExp;
    exports.isVar = isVar;
    exports.isAtImport = isAtImport;
    exports.isStar = isStar;
    exports.isCssSelector = isCssSelector;
    exports.isClassOrId = isClassOrId;
    exports.isSelectorOperator = isSelectorOperator;
    exports.isAdjacentSelector = isAdjacentSelector;
    exports.isEmptyOrWhitespace = isEmptyOrWhitespace;
    exports.isProperty = isProperty;
    exports.isAnd = isAnd;
    exports.isAtExtend = isAtExtend;
    exports.isInclude = isInclude;
    exports.isKeyframes = isKeyframes;
    exports.isPseudo = isPseudo;
    exports.isBracketSelector = isBracketSelector;
    exports.isHtmlTag = isHtmlTag;
    exports.isVoidHtmlTag = isVoidHtmlTag;
    exports.isReset = isReset;
    exports.isIgnore = isIgnore;
    exports.isSassSpace = isSassSpace;
    exports.isScssOrCss = isScssOrCss;
    exports.isCssPseudo = isCssPseudo;
    exports.isCssOneLiner = isCssOneLiner;
    exports.isComment = isComment;
    exports.isBlockCommentStart = isBlockCommentStart;
    exports.isBlockCommentEnd = isBlockCommentEnd;
    exports.isMoreThanOneClassOrId = isMoreThanOneClassOrId;
    exports.isBracketOrWhitespace = isBracketOrWhitespace;
    exports.isAtForwardOrAtUse = isAtForwardOrAtUse;
    exports.isInterpolatedProperty = isInterpolatedProperty;
    exports.hasPropertyValueSpace = hasPropertyValueSpace;
    exports.getDistance = getDistance;
    function escapeRegExp(text) {
      return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
    }
    function isVar(text) {
      return /^[\t ]*(\$|--)\S+[\t ]*:.*/.test(text);
    }
    function isAtImport(text) {
      return /^[\t ]*@import/.test(text);
    }
    function isStar(text) {
      return /^[\t ]*?\*/.test(text);
    }
    function isCssSelector(text) {
      return /^[\t ]*[{}]?[\t ]*[#\.%@=]/.test(text);
    }
    function isClassOrId(text) {
      return /^[\t ]*[#\.%]/.test(text);
    }
    function isSelectorOperator(text) {
      return /^[\t ]*[>~]/.test(text);
    }
    function isAdjacentSelector(text) {
      return /^[\t ]*\+[\t ]+/.test(text);
    }
    function isEmptyOrWhitespace(text) {
      return /^[\t ]*\r?\n?$/.test(text);
    }
    function isProperty(text) {
      return /^[\t ]*[\w\-]+[\t ]*:/.test(text);
    }
    function isAnd(text) {
      return /^[\t ]*&/.test(text);
    }
    function isAtExtend(text) {
      return /^[\t ]*@extend/.test(text);
    }
    function isInclude(text) {
      return /^[\t ]*(@include|\+\w)/.test(text);
    }
    function isKeyframes(text) {
      return /^[\t ]*@keyframes/.test(text);
    }
    function isPseudo(text) {
      return /^[\t ]*\\?::?/.test(text);
    }
    function isBracketSelector(text) {
      return /^[\t ]*\[[\w=\-*'' ]*\]/.test(text);
    }
    function isHtmlTag(text) {
      return /^[\t ]*(a|abbr|address|area|article|aside|audio|b|base|bdi|bdo|blockquote|body|br|button|canvas|caption|cite|code|col|colgroup|data|datalist|dd|del|details|dfn|dialog|div|dl|dt|em|embed|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|head|header|hgroup|hr|html|i|iframe|img|picture|input|ins|kbd|keygen|label|legend|li|link|main|map|mark|menu|menuitem|meta|meter|nav|noscript|object|ol|optgroup|option|output|p|param|pre|progress|q|rb|rp|rt|rtc|ruby|s|samp|script|section|select|small|source|span|strong|style|sub|summary|sup|svg|table|tbody|td|template|textarea|tfoot|th|thead|time|title|tr|track|u|ul|var|video|wbr|path|circle|ellipse|line|polygon|polyline|rect|text|slot|h[1-6]?|([a-z]+\-[a-z]+[\t ]*(?!:)))((:|::|,|\.|#|\[)[\^:$#{}()\w\-\[\]='",\.# \t+\/>]*)?[ \t]*[&]?[ \t]*{?$/.test(text);
    }
    function isVoidHtmlTag(text) {
      return /^[\t ]*(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr|command|keygen|menuitem|path)((:|::|,|\.|#|\[)[:$#{}()\w\-\[\]='",\.# ]*)?$/.test(text);
    }
    function isReset(text) {
      return /^[\t ]*\/?\/\/ *R *$/.test(text);
    }
    function isIgnore(text) {
      return /^[\t ]*\/?\/\/ *I *$/.test(text);
    }
    function isSassSpace(text) {
      return /^[\t ]*\/?\/\/ *S *$/.test(text);
    }
    function isScssOrCss(text) {
      return /[;\{\}][\t ]*(\/\/.*)?$/.test(text);
    }
    function isCssPseudo(text) {
      return /^[\t ]*[&.#%].*:/.test(text);
    }
    function isCssOneLiner(text) {
      return /^[\t ]*[&.#%][\w-]*(?!#)[\t ]*\{.*[;\}][\t ]*$/.test(text);
    }
    function isComment(text) {
      return /^[\t ]*(\/\/|\/\*)/.test(text);
    }
    function isBlockCommentStart(text) {
      return /^[\t ]*(\/\*)/.test(text);
    }
    function isBlockCommentEnd(text) {
      return /[\t ]*(\*\/)/.test(text);
    }
    function isMoreThanOneClassOrId(text) {
      return /^[\t ]*[\.#%].* ?, *[\.#%].*/.test(text);
    }
    function isBracketOrWhitespace(text) {
      return /^[\t ]*[}{]+[\t }{]*$/.test(text);
    }
    function isAtForwardOrAtUse(text) {
      return /[\t ]*@forward|[\t ]*@use/.test(text);
    }
    function isInterpolatedProperty(text) {
      return /^[\t ]*[\w-]*#\{.*?\}[\w-]*:(?!:)/.test(text);
    }
    function hasPropertyValueSpace(text) {
      return /^[\t ]*([\w ]+|[\w ]*#\{.*?\}[\w ]*): [^ ]/.test(text);
    }
    function getDistance(text, tabSize) {
      let count = 0;
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char !== " " && char !== "	") {
          break;
        }
        if (char === "	") {
          count += tabSize;
        } else {
          count++;
        }
      }
      return count;
    }
  }
});

// node_modules/sass-formatter/dist/logger.js
var require_logger = __commonJS({
  "node_modules/sass-formatter/dist/logger.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LogDebugResult = LogDebugResult;
    exports.ResetDebugLog = ResetDebugLog;
    exports.SetDebugLOCAL_CONTEXT = SetDebugLOCAL_CONTEXT;
    exports.SetConvertData = SetConvertData;
    exports.PushDebugInfo = PushDebugInfo;
    var suf_log_1 = require_dist();
    (0, suf_log_1.SetEnvironment)("node");
    var colon = (0, suf_log_1.styler)(":", "#777");
    var pipe = (0, suf_log_1.styler)("|", "#f64");
    var TEXT = (text) => (0, suf_log_1.styler)(text, "#eee");
    var NUMBER = (number) => (0, suf_log_1.styler)(number.toString(), "#f03");
    var BOOL = (bool) => (0, suf_log_1.styler)(bool.toString(), bool ? "#4f6" : "#f03");
    function LogDebugResult(result) {
      const data = StoreLog.logs;
      let out = (0, suf_log_1.styler)("FORMAT", { "font-weight": "bold", color: "#0af" });
      for (let i = 0; i < data.length; i++) {
        out += "\n";
        out += InfoLogHelper(data[i]);
      }
      out += `
${pipe}${(0, suf_log_1.styler)(replaceWhitespace(result.replace(/\n/g, "|\n|")), "#c76")}${pipe}`;
      console.log(out);
    }
    function ResetDebugLog() {
      StoreLog.reset();
    }
    var StoreLog = class {
      static tempConvertData;
      static tempLOCAL_CONTEXT;
      static resetTemp() {
        this.tempConvertData = void 0;
        this.tempLOCAL_CONTEXT = void 0;
      }
      static logs = [];
      static reset() {
        this.resetTemp();
        this.logs = [];
      }
    };
    function SetDebugLOCAL_CONTEXT(data) {
      StoreLog.tempLOCAL_CONTEXT = data;
    }
    function SetConvertData(data) {
      StoreLog.tempConvertData = data;
    }
    function PushDebugInfo(info) {
      if (info.debug) {
        StoreLog.logs.push({
          info,
          convertData: StoreLog.tempConvertData,
          LOCAL_CONTEXT: StoreLog.tempLOCAL_CONTEXT
        });
      }
      StoreLog.resetTemp();
    }
    function InfoLogHelper(data) {
      const { convertData, info, LOCAL_CONTEXT } = data;
      const notProvided = null;
      const title = (0, suf_log_1.styler)(info.title, "#cc0");
      const lineNumber = `${TEXT("Line Number")}${colon} ${NUMBER(info.lineNumber)}`;
      const offset = info.offset !== void 0 ? `${TEXT("Offset")}${colon} ${NUMBER(info.offset)}` : "";
      const originalOffset = info.originalOffset !== void 0 ? `${TEXT("Original Offset")}${colon} ${NUMBER(info.originalOffset)}` : "";
      const nextLine = info.nextLine !== void 0 ? JSON.stringify(info.nextLine).replace(/[{}]/g, "").replace(/:/g, ": ").replace(/,/g, ", ").replace(/".*?"/g, (s) => {
        return (0, suf_log_1.styler)(s, "#c76");
      }) : notProvided;
      const replace = info.replaceSpaceOrTabs !== void 0 ? BOOL(info.replaceSpaceOrTabs) : notProvided;
      const CONVERT = convertData ? `
      ${TEXT("Convert")}        ${colon} ${(0, suf_log_1.styler)(convertData.type, "#f64")}` : "";
      const newText = info.newLineText ? `
      ${TEXT("New")}            ${colon} ${(0, suf_log_1.styler)(replaceWhitespace(info.newLineText.replace(/\n/g, "\\n")), "#0af")}` : "";
      switch (info.newLineText) {
        case "DELETED":
          return ` ${title} ${lineNumber} ${TEXT("Next Line")}${colon} ${nextLine}`;
        case "NEWLINE":
        case "NULL":
          return ` ${title} ${lineNumber}`;
        default:
          let data2 = "";
          data2 += nextLine !== null ? `
      ${TEXT("Next Line")}      ${colon} ${nextLine}` : "";
          data2 += replace !== null ? `
      ${TEXT("Replace")}        ${colon} ${replace}` : "";
          if (LOCAL_CONTEXT) {
            data2 += `
 ${(0, suf_log_1.styler)("LOCAL_CONTEXT", "#f64")} ${(0, suf_log_1.styler)("{", "#777")}`;
            for (const key in LOCAL_CONTEXT) {
              if (Object.prototype.hasOwnProperty.call(LOCAL_CONTEXT, key)) {
                const val = LOCAL_CONTEXT[key];
                data2 += `
    ${(0, suf_log_1.styler)(key, "#777")}${colon} ${parseValue(val)}`;
              }
            }
            data2 += (0, suf_log_1.styler)("\n }", "#777");
          }
          return ` ${title} ${lineNumber} ${offset} ${originalOffset}
      ${TEXT("Old")}            ${colon} ${(0, suf_log_1.styler)(replaceWhitespace(info.oldLineText), "#d75")}${newText}${CONVERT}${data2}`;
      }
    }
    function replaceWhitespace(text) {
      return text.replace(/ /g, "·").replace(/\t/g, "⟶");
    }
    function parseValue(val) {
      const type = typeof val;
      if (type === "boolean") {
        return BOOL(val);
      } else if (type === "string") {
        return (0, suf_log_1.styler)(val, "#f64");
      } else if (type === "object") {
        return (0, suf_log_1.styler)(JSON.stringify(val), "#0af");
      }
      return val;
    }
  }
});

// node_modules/sass-formatter/dist/utility.js
var require_utility = __commonJS({
  "node_modules/sass-formatter/dist/utility.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getBlockHeaderOffset = getBlockHeaderOffset;
    exports.replaceWithOffset = replaceWithOffset;
    exports.getIndentationOffset = getIndentationOffset;
    exports.replaceSpacesOrTabs = replaceSpacesOrTabs;
    exports.convertLine = convertLine;
    exports.isKeyframePointAndSetIndentation = isKeyframePointAndSetIndentation;
    var regex_1 = require_regex();
    function getBlockHeaderOffset(distance, tabSize, current, ignoreCurrent) {
      if (distance === 0) {
        return 0;
      }
      if (tabSize * Math.round(distance / tabSize - 0.1) > current && !ignoreCurrent) {
        return current - distance;
      }
      return tabSize * Math.round(distance / tabSize - 0.1) - distance;
    }
    function replaceWithOffset(text, offset, STATE) {
      if (offset < 0) {
        text = text.replace(/\t/g, " ".repeat(STATE.CONFIG.tabSize)).replace(new RegExp(`^ {${Math.abs(offset)}}`), "");
        if (!STATE.CONFIG.insertSpaces) {
          text = replaceSpacesOrTabs(text, STATE, false);
        }
      } else {
        text = text.replace(/^/, STATE.CONFIG.insertSpaces ? " ".repeat(offset) : "	".repeat(offset / STATE.CONFIG.tabSize));
      }
      return text;
    }
    function getIndentationOffset(text, indentation, tabSize) {
      const distance = (0, regex_1.getDistance)(text, tabSize);
      return { offset: indentation - distance, distance };
    }
    function isKeyframePoint(text, isAtKeyframe) {
      if (isAtKeyframe === false) {
        return false;
      }
      return /^[\t ]*\d+%/.test(text) || /^[\t ]*from[\t ]*$|^[\t ]*to[\t ]*$/.test(text);
    }
    function replaceSpacesOrTabs(text, STATE, insertSpaces) {
      if (insertSpaces !== void 0 ? insertSpaces : STATE.CONFIG.insertSpaces) {
        return text.replace(/\t/g, " ".repeat(STATE.CONFIG.tabSize));
      } else {
        return text.replace(new RegExp(" ".repeat(STATE.CONFIG.tabSize), "g"), "	");
      }
    }
    function convertLine(line, STATE) {
      return STATE.CONFIG.convert && (0, regex_1.isScssOrCss)(line.get()) && !(0, regex_1.isComment)(line.get());
    }
    function isKeyframePointAndSetIndentation(line, STATE) {
      const isAtKeyframesPoint = isKeyframePoint(line.get(), STATE.CONTEXT.keyframes.isIn);
      if (STATE.CONTEXT.keyframes.isIn && isAtKeyframesPoint) {
        STATE.CONTEXT.indentation = Math.max(0, STATE.CONTEXT.keyframes.indentation);
      }
      return isAtKeyframesPoint;
    }
  }
});

// node_modules/sass-formatter/dist/formatters/format.property.js
var require_format_property = __commonJS({
  "node_modules/sass-formatter/dist/formatters/format.property.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FormatProperty = FormatProperty;
    exports.setPropertyValueSpaces = setPropertyValueSpaces;
    var logger_1 = require_logger();
    var regex_1 = require_regex();
    var utility_1 = require_utility();
    var format_convert_1 = require_format_convert();
    function FormatProperty(line, STATE) {
      let convert = false;
      let replaceSpaceOrTabs = false;
      let edit = line.get();
      const isComment = (0, regex_1.isComment)(line.get());
      line.set(setPropertyValueSpaces(STATE, line.get()));
      if ((0, utility_1.convertLine)(line, STATE)) {
        const convertRes = (0, format_convert_1.convertScssOrCss)(line.get(), STATE);
        line.set(convertRes.text);
        convert = true;
      }
      STATE.CONTEXT.convert.wasLastLineCss = convert;
      const move = STATE.LOCAL_CONTEXT.indentation.offset !== 0 && !isComment;
      if (!move && canReplaceSpacesOrTabs(STATE, line.get())) {
        line.set((0, utility_1.replaceSpacesOrTabs)(line.get(), STATE).trimRight());
        replaceSpaceOrTabs = true;
      }
      if (move) {
        let offset = STATE.LOCAL_CONTEXT.indentation.offset;
        const distance = STATE.LOCAL_CONTEXT.indentation.distance;
        if (STATE.CONTEXT.wasLastHeaderIncludeMixin || STATE.CONTEXT.wasLastHeaderNestedProp) {
          if (distance >= STATE.CONTEXT.indentation - STATE.CONFIG.tabSize) {
            offset = (0, utility_1.getBlockHeaderOffset)(distance, STATE.CONFIG.tabSize, STATE.CONTEXT.indentation, false);
          } else {
            offset = STATE.CONTEXT.indentation - STATE.CONFIG.tabSize - distance;
            STATE.CONTEXT.wasLastHeaderIncludeMixin = false;
            STATE.CONTEXT.wasLastHeaderNestedProp = false;
            STATE.CONTEXT.indentation = STATE.CONTEXT.indentation - STATE.CONFIG.tabSize;
          }
        } else if (STATE.LOCAL_CONTEXT.isVariable || STATE.LOCAL_CONTEXT.isImport) {
          offset = (0, utility_1.getBlockHeaderOffset)(distance, STATE.CONFIG.tabSize, STATE.CONTEXT.indentation, false);
        }
        edit = (0, utility_1.replaceWithOffset)(line.get(), offset, STATE).trimRight();
        (0, logger_1.PushDebugInfo)({
          title: "PROPERTY: MOVE",
          lineNumber: STATE.currentLine,
          oldLineText: STATE.lines[STATE.currentLine],
          newLineText: edit,
          debug: STATE.CONFIG.debug,
          offset,
          originalOffset: STATE.LOCAL_CONTEXT.indentation.offset,
          replaceSpaceOrTabs
        });
      } else {
        edit = line.get().trimRight();
        (0, logger_1.PushDebugInfo)({
          title: "PROPERTY: DEFAULT",
          lineNumber: STATE.currentLine,
          oldLineText: STATE.lines[STATE.currentLine],
          newLineText: edit,
          debug: STATE.CONFIG.debug,
          replaceSpaceOrTabs
        });
      }
      if (STATE.CONTEXT.keyframes.isIn && STATE.LOCAL_CONTEXT.isAtKeyframesPoint) {
        STATE.CONTEXT.indentation = Math.max(0, STATE.CONTEXT.indentation + STATE.CONFIG.tabSize);
      }
      return edit;
    }
    function canReplaceSpacesOrTabs(STATE, text) {
      return STATE.CONFIG.insertSpaces ? /\t/g.test(text) : new RegExp(" ".repeat(STATE.CONFIG.tabSize), "g").test(text);
    }
    function setPropertyValueSpaces(STATE, text) {
      if (text && (!STATE.LOCAL_CONTEXT.isHtmlTag && (STATE.LOCAL_CONTEXT.isProp || STATE.LOCAL_CONTEXT.isInterpolatedProp || STATE.LOCAL_CONTEXT.isVariable) && STATE.CONFIG.setPropertySpace)) {
        let newPropValue = "";
        const [propName, propValue] = text.split(/:(.*)/);
        let wasLastCharSpace = true;
        for (let i = 0; i < propValue.length; i++) {
          const char = propValue[i];
          switch (char) {
            case " ":
              if (!wasLastCharSpace) {
                newPropValue += char;
                wasLastCharSpace = true;
              }
              break;
            case ".":
              wasLastCharSpace = true;
              newPropValue += char;
              break;
            default:
              wasLastCharSpace = false;
              newPropValue += char;
              break;
          }
        }
        return `${propName.trimEnd()}:${propValue ? " " + newPropValue : ""}`;
      }
      return text;
    }
  }
});

// node_modules/sass-formatter/dist/formatters/format.convert.js
var require_format_convert = __commonJS({
  "node_modules/sass-formatter/dist/formatters/format.convert.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.convertScssOrCss = convertScssOrCss;
    var regex_1 = require_regex();
    var logger_1 = require_logger();
    var utility_1 = require_utility();
    var format_property_1 = require_format_property();
    function convertScssOrCss(text, STATE) {
      const isMultiple = (0, regex_1.isMoreThanOneClassOrId)(text);
      let lastSelector = STATE.CONTEXT.convert.lastSelector;
      if (!/[\t ]*[#.%]\{.*?}/.test(text)) {
        if (lastSelector && new RegExp("^.*" + (0, regex_1.escapeRegExp)(lastSelector)).test(text)) {
          if (STATE.CONFIG.debug)
            (0, logger_1.SetConvertData)({ type: "LAST SELECTOR", text });
          return {
            lastSelector,
            text: (0, utility_1.replaceWithOffset)(removeInvalidChars(text.replaceAll(lastSelector, "&")).trimEnd(), STATE.CONFIG.tabSize, STATE)
          };
        } else if ((0, regex_1.isCssOneLiner)(text)) {
          if (STATE.CONFIG.debug)
            (0, logger_1.SetConvertData)({ type: "ONE LINER", text });
          const split = text.split("{");
          const properties = split[1].split(";");
          STATE.LOCAL_CONTEXT.isProp = true;
          const selector = split[0].trim();
          return {
            lastSelector: selector,
            text: selector.concat("\n", properties.map((v) => (0, utility_1.replaceWithOffset)((0, format_property_1.setPropertyValueSpaces)(STATE, removeInvalidChars(v)).trim(), STATE.CONFIG.tabSize, STATE)).join("\n")).trimEnd()
          };
        } else if ((0, regex_1.isCssPseudo)(text) && !isMultiple) {
          if (STATE.CONFIG.debug)
            (0, logger_1.SetConvertData)({ type: "PSEUDO", text });
          return {
            lastSelector,
            text: removeInvalidChars(text).trimEnd()
          };
        } else if ((0, regex_1.isCssSelector)(text)) {
          if (STATE.CONFIG.debug)
            (0, logger_1.SetConvertData)({ type: "SELECTOR", text });
          lastSelector = removeInvalidChars(text).trimEnd();
          return { text: lastSelector, lastSelector };
        }
      }
      if (STATE.CONFIG.debug)
        (0, logger_1.SetConvertData)({ type: "DEFAULT", text });
      return { text: removeInvalidChars(text).trimEnd(), lastSelector };
    }
    function removeInvalidChars(text) {
      let newText = "";
      let isInQuotes = false;
      let isInComment = false;
      let isInInterpolation = false;
      let quoteChar = "";
      for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (!isInQuotes && char === "/" && text[i + 1] === "/") {
          isInComment = true;
        } else if (/['"]/.test(char)) {
          if (!isInQuotes || char === quoteChar) {
            isInQuotes = !isInQuotes;
            if (isInQuotes) {
              quoteChar = char;
            }
          }
        } else if (/#/.test(char) && /{/.test(text[i + 1])) {
          isInInterpolation = true;
        } else if (isInInterpolation && /}/.test(text[i - 1])) {
          isInInterpolation = false;
        }
        if (!/[;\{\}]/.test(char) || isInQuotes || isInComment || isInInterpolation) {
          newText += char;
        }
      }
      return newText;
    }
  }
});

// node_modules/sass-formatter/dist/formatters/format.atForwardOrAtUse.js
var require_format_atForwardOrAtUse = __commonJS({
  "node_modules/sass-formatter/dist/formatters/format.atForwardOrAtUse.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FormatAtForwardOrAtUse = FormatAtForwardOrAtUse;
    var format_convert_1 = require_format_convert();
    var utility_1 = require_utility();
    var logger_1 = require_logger();
    function FormatAtForwardOrAtUse(line, STATE) {
      if ((0, utility_1.convertLine)(line, STATE)) {
        const convertRes = (0, format_convert_1.convertScssOrCss)(line.get(), STATE);
        line.set(convertRes.text);
      }
      line.set(line.get().trimStart());
      (0, logger_1.PushDebugInfo)({
        title: "@forward or @use",
        lineNumber: STATE.currentLine,
        oldLineText: STATE.lines[STATE.currentLine],
        newLineText: line.get(),
        debug: STATE.CONFIG.debug
      });
      return line.get();
    }
  }
});

// node_modules/sass-formatter/dist/formatters/format.blockComment.js
var require_format_blockComment = __commonJS({
  "node_modules/sass-formatter/dist/formatters/format.blockComment.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FormatHandleBlockComment = FormatHandleBlockComment;
    var utility_1 = require_utility();
    function FormatHandleBlockComment(text, STATE) {
      if (/^[\t ]*\/\*/.test(text)) {
        return (0, utility_1.replaceSpacesOrTabs)(text, STATE);
      }
      return (0, utility_1.replaceWithOffset)(text, (0, utility_1.getIndentationOffset)(text, STATE.CONTEXT.blockCommentDistance + 1, STATE.CONFIG.tabSize).offset, STATE);
    }
  }
});

// node_modules/sass-formatter/dist/formatters/format.header.js
var require_format_header = __commonJS({
  "node_modules/sass-formatter/dist/formatters/format.header.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FormatBlockHeader = FormatBlockHeader;
    var logger_1 = require_logger();
    var regex_1 = require_regex();
    var utility_1 = require_utility();
    var format_convert_1 = require_format_convert();
    function FormatBlockHeader(line, STATE) {
      let replaceSpaceOrTabs = false;
      let hasBeenConverted = false;
      let edit = line.get();
      if (STATE.CONFIG.convert && (0, regex_1.isScssOrCss)(line.get()) && !(0, regex_1.isComment)(line.get())) {
        const convertRes = (0, format_convert_1.convertScssOrCss)(line.get(), STATE);
        STATE.CONTEXT.convert.lastSelector = convertRes.lastSelector;
        line.set(convertRes.text);
        STATE.LOCAL_CONTEXT.indentation = (0, utility_1.getIndentationOffset)(line.get(), STATE.CONTEXT.indentation, STATE.CONFIG.tabSize);
        hasBeenConverted = true;
      }
      let offset = STATE.LOCAL_CONTEXT.isAdjacentSelector && STATE.CONTEXT.wasLastLineSelector ? STATE.CONTEXT.lastSelectorIndentation - STATE.LOCAL_CONTEXT.indentation.distance : (0, utility_1.getBlockHeaderOffset)(STATE.LOCAL_CONTEXT.indentation.distance, STATE.CONFIG.tabSize, STATE.CONTEXT.indentation, STATE.LOCAL_CONTEXT.isReset);
      if (STATE.LOCAL_CONTEXT.isElse && STATE.CONTEXT.if.isIn) {
        offset = STATE.CONTEXT.if.indentation - STATE.CONFIG.tabSize - STATE.LOCAL_CONTEXT.indentation.distance;
      } else if (!STATE.LOCAL_CONTEXT.isIf) {
        STATE.CONTEXT.keyframes.isIn = STATE.LOCAL_CONTEXT.isAtKeyframes || STATE.LOCAL_CONTEXT.isAtKeyframesPoint;
      }
      STATE.CONTEXT.allowSpace = false;
      if (!hasBeenConverted && STATE.LOCAL_CONTEXT.isClassOrIdSelector) {
        STATE.CONTEXT.convert.lastSelector = "";
      }
      STATE.CONTEXT.convert.wasLastLineCss = hasBeenConverted;
      if (STATE.CONTEXT.firstCommaHeader.exists) {
        offset = STATE.CONTEXT.firstCommaHeader.distance - STATE.LOCAL_CONTEXT.indentation.distance;
      }
      if (line.get().trim().endsWith(",")) {
        if (STATE.CONTEXT.firstCommaHeader.exists !== true) {
          STATE.CONTEXT.firstCommaHeader.distance = STATE.LOCAL_CONTEXT.indentation.distance + offset;
        }
        STATE.CONTEXT.firstCommaHeader.exists = true;
      } else {
        STATE.CONTEXT.firstCommaHeader.exists = false;
      }
      if (STATE.CONFIG.insertSpaces ? /\t/g.test(line.get()) : / /g.test(line.get())) {
        line.set((0, utility_1.replaceSpacesOrTabs)(line.get(), STATE));
        replaceSpaceOrTabs = true;
      }
      if (offset !== 0) {
        edit = (0, utility_1.replaceWithOffset)(line.get(), offset, STATE).trimRight();
        (0, logger_1.PushDebugInfo)({
          title: "BLOCK HEADER: MOVE",
          lineNumber: STATE.currentLine,
          oldLineText: STATE.lines[STATE.currentLine],
          newLineText: edit,
          debug: STATE.CONFIG.debug,
          replaceSpaceOrTabs,
          offset
        });
      } else {
        edit = line.get().trimRight();
        (0, logger_1.PushDebugInfo)({
          title: "BLOCK HEADER: DEFAULT",
          lineNumber: STATE.currentLine,
          oldLineText: STATE.lines[STATE.currentLine],
          newLineText: edit,
          debug: STATE.CONFIG.debug,
          replaceSpaceOrTabs
        });
      }
      STATE.CONTEXT.lastSelectorIndentation = Math.max(STATE.LOCAL_CONTEXT.indentation.distance + offset, 0);
      if (STATE.LOCAL_CONTEXT.isReset) {
        STATE.CONTEXT.indentation = Math.max(0, STATE.LOCAL_CONTEXT.indentation.distance + offset);
      } else {
        STATE.CONTEXT.indentation = Math.max(0, STATE.LOCAL_CONTEXT.indentation.distance + offset + // keep in mind that +offset can decrease the number.
        STATE.CONFIG.tabSize);
      }
      if (STATE.LOCAL_CONTEXT.isAtKeyframes) {
        STATE.CONTEXT.keyframes.indentation = STATE.CONTEXT.indentation;
      }
      if (STATE.LOCAL_CONTEXT.isIf) {
        STATE.CONTEXT.if.indentation = STATE.CONTEXT.indentation;
        STATE.CONTEXT.if.isIn = true;
      } else {
        STATE.CONTEXT.if.isIn = false;
      }
      STATE.CONTEXT.wasLastHeaderIncludeMixin = STATE.LOCAL_CONTEXT.isInclude;
      STATE.CONTEXT.wasLastHeaderNestedProp = STATE.LOCAL_CONTEXT.isNestPropHead;
      return edit;
    }
  }
});

// node_modules/sass-formatter/dist/sassTextLine.js
var require_sassTextLine = __commonJS({
  "node_modules/sass-formatter/dist/sassTextLine.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SassTextLine = void 0;
    var regex_1 = require_regex();
    var SassTextLine = class {
      text;
      isEmptyOrWhitespace;
      constructor(text) {
        this.text = text;
        this.isEmptyOrWhitespace = (0, regex_1.isEmptyOrWhitespace)(text);
      }
      /**Sets the text of the line. */
      set(text) {
        this.text = text;
      }
      /**Gets the text of the line. */
      get() {
        return this.text;
      }
    };
    exports.SassTextLine = SassTextLine;
  }
});

// node_modules/sass-formatter/dist/config.js
var require_config = __commonJS({
  "node_modules/sass-formatter/dist/config.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.defaultSassFormatterConfig = void 0;
    exports.defaultSassFormatterConfig = {
      insertSpaces: true,
      tabSize: 2,
      convert: true,
      debug: false,
      deleteEmptyRows: true,
      deleteWhitespace: true,
      setPropertySpace: true,
      lineEnding: "LF"
    };
  }
});

// node_modules/sass-formatter/dist/state.js
var require_state = __commonJS({
  "node_modules/sass-formatter/dist/state.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FormattingState = void 0;
    var config_1 = require_config();
    var FormattingState = class {
      lines = [];
      /** Current line index. */
      currentLine = 0;
      LINE_ENDING = "\n";
      /** Formatting Result */
      RESULT = "";
      /** Context For Each Line. */
      LOCAL_CONTEXT = {
        isAdjacentSelector: false,
        isHtmlTag: false,
        isReset: false,
        indentation: {
          distance: 0,
          offset: 0
        },
        isAtExtend: false,
        isAnd: false,
        isClassOrIdSelector: false,
        isIf: false,
        isElse: false,
        isAtKeyframes: false,
        isAtKeyframesPoint: false,
        isProp: false,
        isInterpolatedProp: false,
        isInclude: false,
        isVariable: false,
        isImport: false,
        isNestPropHead: false
      };
      CONTEXT = {
        if: {
          isIn: false,
          indentation: 0
        },
        blockCommentDistance: 0,
        wasLastHeaderIncludeMixin: false,
        wasLastHeaderNestedProp: false,
        isFirstLine: true,
        isLastLine: false,
        allowSpace: false,
        isInBlockComment: false,
        ignoreLine: false,
        lastSelectorIndentation: 0,
        wasLastLineSelector: false,
        convert: {
          lastSelector: "",
          wasLastLineCss: false
        },
        keyframes: {
          isIn: false,
          indentation: 0
        },
        indentation: 0,
        firstCommaHeader: { exists: false, distance: 0 }
      };
      CONFIG = config_1.defaultSassFormatterConfig;
      setLocalContext(context) {
        this.LOCAL_CONTEXT = context;
      }
    };
    exports.FormattingState = FormattingState;
  }
});

// node_modules/sass-formatter/dist/index.js
var require_dist2 = __commonJS({
  "node_modules/sass-formatter/dist/index.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SassFormatter = exports.defaultSassFormatterConfig = void 0;
    var format_atForwardOrAtUse_1 = require_format_atForwardOrAtUse();
    var format_blockComment_1 = require_format_blockComment();
    var format_header_1 = require_format_header();
    var format_property_1 = require_format_property();
    var logger_1 = require_logger();
    var regex_1 = require_regex();
    var sassTextLine_1 = require_sassTextLine();
    var state_1 = require_state();
    var utility_1 = require_utility();
    var config_1 = require_config();
    Object.defineProperty(exports, "defaultSassFormatterConfig", { enumerable: true, get: function() {
      return config_1.defaultSassFormatterConfig;
    } });
    var SassFormatter = class {
      static Format(text, config) {
        const STATE = new state_1.FormattingState();
        STATE.lines = text.split(/\r?\n/);
        STATE.CONFIG = {
          ...STATE.CONFIG,
          ...config
        };
        STATE.LINE_ENDING = STATE.CONFIG.lineEnding === "LF" ? "\n" : "\r\n";
        for (let i = 0; i < STATE.lines.length; i++) {
          STATE.currentLine = i;
          this.formatLine(new sassTextLine_1.SassTextLine(STATE.lines[i]), STATE);
        }
        if (!STATE.RESULT.endsWith(STATE.LINE_ENDING)) {
          this.addNewLine(STATE);
        }
        if (STATE.CONFIG.debug) {
          (0, logger_1.LogDebugResult)(STATE.RESULT);
          (0, logger_1.ResetDebugLog)();
        }
        return STATE.RESULT;
      }
      static formatLine(line, STATE) {
        if ((0, regex_1.isBlockCommentStart)(line.get())) {
          STATE.CONTEXT.isInBlockComment = true;
          STATE.CONTEXT.blockCommentDistance = (0, regex_1.getDistance)(line.get(), STATE.CONFIG.tabSize);
        } else if (!line.isEmptyOrWhitespace && STATE.CONTEXT.isInBlockComment && STATE.CONTEXT.blockCommentDistance >= (0, regex_1.getDistance)(line.get(), STATE.CONFIG.tabSize)) {
          STATE.CONTEXT.isInBlockComment = false;
          STATE.CONTEXT.blockCommentDistance = 0;
        }
        if (STATE.CONTEXT.ignoreLine) {
          STATE.CONTEXT.ignoreLine = false;
          this.addNewLine(STATE);
          STATE.RESULT += line.get();
          (0, logger_1.PushDebugInfo)({
            title: "IGNORED",
            lineNumber: STATE.currentLine,
            oldLineText: line.get(),
            debug: STATE.CONFIG.debug,
            newLineText: "NULL"
          });
        } else if (STATE.CONTEXT.isInBlockComment) {
          this.handleCommentBlock(STATE, line);
        } else {
          if ((0, regex_1.isIgnore)(line.get())) {
            STATE.CONTEXT.ignoreLine = true;
            this.addNewLine(STATE);
            STATE.RESULT += line.get();
            (0, logger_1.PushDebugInfo)({
              title: "IGNORE",
              lineNumber: STATE.currentLine,
              oldLineText: line.get(),
              debug: STATE.CONFIG.debug,
              newLineText: "NULL"
            });
          } else {
            if ((0, regex_1.isSassSpace)(line.get())) {
              STATE.CONTEXT.allowSpace = true;
            }
            if (line.isEmptyOrWhitespace || (STATE.CONFIG.convert ? (0, regex_1.isBracketOrWhitespace)(line.get()) : false)) {
              this.handleEmptyLine(STATE, line);
            } else {
              STATE.setLocalContext({
                isAtKeyframesPoint: (0, utility_1.isKeyframePointAndSetIndentation)(line, STATE),
                // IMPORTANT: has to be first
                indentation: (0, utility_1.getIndentationOffset)(line.get(), STATE.CONTEXT.indentation, STATE.CONFIG.tabSize),
                isIf: /[\t ]*@if/i.test(line.get()),
                isElse: /[\t ]*@else/i.test(line.get()),
                isAtKeyframes: (0, regex_1.isKeyframes)(line.get()),
                isReset: (0, regex_1.isReset)(line.get()),
                isAnd: (0, regex_1.isAnd)(line.get()),
                isProp: (0, regex_1.isProperty)(line.get()),
                isAdjacentSelector: (0, regex_1.isAdjacentSelector)(line.get()),
                isHtmlTag: (0, regex_1.isHtmlTag)(line.get()),
                isClassOrIdSelector: (0, regex_1.isClassOrId)(line.get()),
                isAtExtend: (0, regex_1.isAtExtend)(line.get()),
                isInterpolatedProp: (0, regex_1.isInterpolatedProperty)(line.get()),
                isInclude: (0, regex_1.isInclude)(line.get()),
                isVariable: (0, regex_1.isVar)(line.get()),
                isImport: (0, regex_1.isAtImport)(line.get()),
                isNestPropHead: /^[\t ]* \S*[\t ]*:[\t ]*\{?$/.test(line.get())
              });
              if (STATE.CONFIG.debug) {
                if (/\/\/[\t ]*info[\t ]*$/.test(line.get())) {
                  (0, logger_1.SetDebugLOCAL_CONTEXT)(STATE.LOCAL_CONTEXT);
                }
              }
              if ((0, regex_1.isAtForwardOrAtUse)(line.get())) {
                this.addNewLine(STATE);
                STATE.RESULT += (0, format_atForwardOrAtUse_1.FormatAtForwardOrAtUse)(line, STATE);
              } else if (this.isBlockHeader(line, STATE)) {
                this.addNewLine(STATE);
                STATE.RESULT += (0, format_header_1.FormatBlockHeader)(line, STATE);
              } else if (this.isProperty(STATE)) {
                STATE.CONTEXT.firstCommaHeader.exists = false;
                this.addNewLine(STATE);
                STATE.RESULT += (0, format_property_1.FormatProperty)(line, STATE);
              } else {
                (0, logger_1.PushDebugInfo)({
                  title: "NO CHANGE",
                  lineNumber: STATE.currentLine,
                  oldLineText: line.get(),
                  debug: STATE.CONFIG.debug,
                  newLineText: "NULL"
                });
                this.addNewLine(STATE);
                STATE.RESULT += line.get();
              }
              STATE.CONTEXT.wasLastLineSelector = STATE.LOCAL_CONTEXT.isClassOrIdSelector || STATE.LOCAL_CONTEXT.isAdjacentSelector || STATE.LOCAL_CONTEXT.isHtmlTag;
            }
          }
        }
      }
      static handleCommentBlock(STATE, line) {
        this.addNewLine(STATE);
        const edit = line.isEmptyOrWhitespace ? "" : (0, format_blockComment_1.FormatHandleBlockComment)(line.get(), STATE);
        STATE.RESULT += edit;
        if ((0, regex_1.isBlockCommentEnd)(line.get())) {
          STATE.CONTEXT.isInBlockComment = false;
        }
        (0, logger_1.PushDebugInfo)({
          title: "COMMENT BLOCK",
          lineNumber: STATE.currentLine,
          oldLineText: STATE.lines[STATE.currentLine],
          newLineText: edit,
          debug: STATE.CONFIG.debug
        });
      }
      static handleEmptyLine(STATE, line) {
        STATE.CONTEXT.firstCommaHeader.exists = false;
        let pass = true;
        if (STATE.CONFIG.deleteEmptyRows && !STATE.CONTEXT.isLastLine) {
          const nextLine = new sassTextLine_1.SassTextLine(STATE.lines[STATE.currentLine + 1]);
          const compact = !(0, regex_1.isProperty)(nextLine.get());
          const nextLineWillBeDeleted = STATE.CONFIG.convert ? (0, regex_1.isBracketOrWhitespace)(nextLine.get()) : false;
          if (compact && !STATE.CONTEXT.allowSpace && nextLine.isEmptyOrWhitespace || compact && !STATE.CONTEXT.allowSpace && nextLineWillBeDeleted) {
            (0, logger_1.PushDebugInfo)({
              title: "EMPTY LINE: DELETE",
              nextLine,
              lineNumber: STATE.currentLine,
              oldLineText: STATE.lines[STATE.currentLine],
              newLineText: "DELETED",
              debug: STATE.CONFIG.debug
            });
            pass = false;
          }
        }
        if (line.get().length > 0 && pass) {
          (0, logger_1.PushDebugInfo)({
            title: "EMPTY LINE: WHITESPACE",
            lineNumber: STATE.currentLine,
            oldLineText: STATE.lines[STATE.currentLine],
            newLineText: "NEWLINE",
            debug: STATE.CONFIG.debug
          });
          this.addNewLine(STATE);
        } else if (pass) {
          (0, logger_1.PushDebugInfo)({
            title: "EMPTY LINE",
            lineNumber: STATE.currentLine,
            oldLineText: STATE.lines[STATE.currentLine],
            newLineText: "NEWLINE",
            debug: STATE.CONFIG.debug
          });
          this.addNewLine(STATE);
        }
      }
      static isBlockHeader(line, STATE) {
        return !STATE.LOCAL_CONTEXT.isInterpolatedProp && !STATE.LOCAL_CONTEXT.isAtExtend && !STATE.LOCAL_CONTEXT.isImport && (STATE.LOCAL_CONTEXT.isAdjacentSelector || STATE.LOCAL_CONTEXT.isReset || STATE.LOCAL_CONTEXT.isAnd || STATE.LOCAL_CONTEXT.isHtmlTag && !/^[\t ]*style[\t ]*:/.test(line.get()) || STATE.LOCAL_CONTEXT.isInclude || STATE.LOCAL_CONTEXT.isNestPropHead || (0, regex_1.isPseudo)(line.get()) || (0, regex_1.isSelectorOperator)(line.get()) || (0, regex_1.isStar)(line.get()) || (0, regex_1.isBracketSelector)(line.get()) || (0, regex_1.isCssSelector)(line.get()));
      }
      static isProperty(STATE) {
        return STATE.LOCAL_CONTEXT.isImport || STATE.LOCAL_CONTEXT.isAtExtend || STATE.LOCAL_CONTEXT.isVariable || STATE.LOCAL_CONTEXT.isInterpolatedProp || STATE.LOCAL_CONTEXT.isProp || STATE.LOCAL_CONTEXT.isAtKeyframesPoint;
      }
      /** Adds new Line If not first line. */
      static addNewLine(STATE) {
        if (!STATE.CONTEXT.isFirstLine) {
          STATE.RESULT += STATE.LINE_ENDING;
        } else {
          STATE.CONTEXT.isFirstLine = false;
        }
      }
    };
    exports.SassFormatter = SassFormatter;
  }
});
export default require_dist2();
