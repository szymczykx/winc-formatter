import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import "./chunk-N76ZAJQB.mjs";
import {
  init_doc,
  public_exports
} from "./chunk-36WKHJIO.mjs";
import {
  require_dist
} from "./chunk-EFQGSBYY.mjs";
import {
  Oa,
  init_babel
} from "./chunk-KLSCXQZT.mjs";
import {
  __commonJS,
  __toESM
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/regex/regex.js
var require_regex = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/regex/regex.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.getDistance = exports.hasPropertyValueSpace = exports.isInterpolatedProperty = exports.isAtForwardOrAtUse = exports.isBracketOrWhitespace = exports.isMoreThanOneClassOrId = exports.isBlockCommentEnd = exports.isBlockCommentStart = exports.isComment = exports.isCssOneLiner = exports.isCssPseudo = exports.isScssOrCss = exports.isSassSpace = exports.isIgnore = exports.isReset = exports.isVoidHtmlTag = exports.isHtmlTag = exports.isBracketSelector = exports.isPseudo = exports.isKeyframes = exports.isInclude = exports.isAtExtend = exports.isAnd = exports.isProperty = exports.isEmptyOrWhitespace = exports.isAdjacentSelector = exports.isSelectorOperator = exports.isClassOrId = exports.isCssSelector = exports.isStar = exports.isAtImport = exports.isVar = exports.escapeRegExp = void 0;
    function escapeRegExp(text) {
      return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
    }
    exports.escapeRegExp = escapeRegExp;
    function isVar(text) {
      return /^[\t ]*(\$|--)\S+[\t ]*:.*/.test(text);
    }
    exports.isVar = isVar;
    function isAtImport(text) {
      return /^[\t ]*@import/.test(text);
    }
    exports.isAtImport = isAtImport;
    function isStar(text) {
      return /^[\t ]*?\*/.test(text);
    }
    exports.isStar = isStar;
    function isCssSelector(text) {
      return /^[\t ]*[{}]?[\t ]*[#\.%@=]/.test(text);
    }
    exports.isCssSelector = isCssSelector;
    function isClassOrId(text) {
      return /^[\t ]*[#\.%]/.test(text);
    }
    exports.isClassOrId = isClassOrId;
    function isSelectorOperator(text) {
      return /^[\t ]*[>~]/.test(text);
    }
    exports.isSelectorOperator = isSelectorOperator;
    function isAdjacentSelector(text) {
      return /^[\t ]*\+[\t ]+/.test(text);
    }
    exports.isAdjacentSelector = isAdjacentSelector;
    function isEmptyOrWhitespace(text) {
      return /^[\t ]*\r?\n?$/.test(text);
    }
    exports.isEmptyOrWhitespace = isEmptyOrWhitespace;
    function isProperty(text) {
      return /^[\t ]*[\w\-]+[\t ]*:/.test(text);
    }
    exports.isProperty = isProperty;
    function isAnd(text) {
      return /^[\t ]*&/.test(text);
    }
    exports.isAnd = isAnd;
    function isAtExtend(text) {
      return /^[\t ]*@extend/.test(text);
    }
    exports.isAtExtend = isAtExtend;
    function isInclude(text) {
      return /^[\t ]*(@include|\+\w)/.test(text);
    }
    exports.isInclude = isInclude;
    function isKeyframes(text) {
      return /^[\t ]*@keyframes/.test(text);
    }
    exports.isKeyframes = isKeyframes;
    function isPseudo(text) {
      return /^[\t ]*\\?::?/.test(text);
    }
    exports.isPseudo = isPseudo;
    function isBracketSelector(text) {
      return /^[\t ]*\[[\w=\-*'' ]*\]/.test(text);
    }
    exports.isBracketSelector = isBracketSelector;
    function isHtmlTag(text) {
      return /^[\t ]*(a|abbr|address|area|article|aside|audio|b|base|bdi|bdo|blockquote|body|br|button|canvas|caption|cite|code|col|colgroup|data|datalist|dd|del|details|dfn|dialog|div|dl|dt|em|embed|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|head|header|hgroup|hr|html|i|iframe|img|picture|input|ins|kbd|keygen|label|legend|li|link|main|map|mark|menu|menuitem|meta|meter|nav|noscript|object|ol|optgroup|option|output|p|param|pre|progress|q|rb|rp|rt|rtc|ruby|s|samp|script|section|select|small|source|span|strong|style|sub|summary|sup|svg|table|tbody|td|template|textarea|tfoot|th|thead|time|title|tr|track|u|ul|var|video|wbr|path|circle|ellipse|line|polygon|polyline|rect|text|slot|h[1-6]?|([a-z]+\-[a-z]+[\t ]*(?!:)))((:|::|,|\.|#|\[)[\^:$#{}()\w\-\[\]='",\.# \t+\/>]*)?[ \t]*[&]?[ \t]*{?$/.test(text);
    }
    exports.isHtmlTag = isHtmlTag;
    function isVoidHtmlTag(text) {
      return /^[\t ]*(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr|command|keygen|menuitem|path)((:|::|,|\.|#|\[)[:$#{}()\w\-\[\]='",\.# ]*)?$/.test(text);
    }
    exports.isVoidHtmlTag = isVoidHtmlTag;
    function isReset(text) {
      return /^[\t ]*\/?\/\/ *R *$/.test(text);
    }
    exports.isReset = isReset;
    function isIgnore(text) {
      return /^[\t ]*\/?\/\/ *I *$/.test(text);
    }
    exports.isIgnore = isIgnore;
    function isSassSpace(text) {
      return /^[\t ]*\/?\/\/ *S *$/.test(text);
    }
    exports.isSassSpace = isSassSpace;
    function isScssOrCss(text) {
      return /[;\{\}][\t ]*(\/\/.*)?$/.test(text);
    }
    exports.isScssOrCss = isScssOrCss;
    function isCssPseudo(text) {
      return /^[\t ]*[&.#%].*:/.test(text);
    }
    exports.isCssPseudo = isCssPseudo;
    function isCssOneLiner(text) {
      return /^[\t ]*[&.#%][\w-]*(?!#)[\t ]*\{.*[;\}][\t ]*$/.test(text);
    }
    exports.isCssOneLiner = isCssOneLiner;
    function isComment(text) {
      return /^[\t ]*(\/\/|\/\*)/.test(text);
    }
    exports.isComment = isComment;
    function isBlockCommentStart(text) {
      return /^[\t ]*(\/\*)/.test(text);
    }
    exports.isBlockCommentStart = isBlockCommentStart;
    function isBlockCommentEnd(text) {
      return /[\t ]*(\*\/)/.test(text);
    }
    exports.isBlockCommentEnd = isBlockCommentEnd;
    function isMoreThanOneClassOrId(text) {
      return /^[\t ]*[\.#%].* ?, *[\.#%].*/.test(text);
    }
    exports.isMoreThanOneClassOrId = isMoreThanOneClassOrId;
    function isBracketOrWhitespace(text) {
      return /^[\t ]*[}{]+[\t }{]*$/.test(text);
    }
    exports.isBracketOrWhitespace = isBracketOrWhitespace;
    function isAtForwardOrAtUse(text) {
      return /[\t ]*@forward|[\t ]*@use/.test(text);
    }
    exports.isAtForwardOrAtUse = isAtForwardOrAtUse;
    function isInterpolatedProperty(text) {
      return /^[\t ]*[\w-]*#\{.*?\}[\w-]*:(?!:)/.test(text);
    }
    exports.isInterpolatedProperty = isInterpolatedProperty;
    function hasPropertyValueSpace(text) {
      return /^[\t ]*([\w ]+|[\w ]*#\{.*?\}[\w ]*): [^ ]/.test(text);
    }
    exports.hasPropertyValueSpace = hasPropertyValueSpace;
    function getDistance(text, tabSize) {
      var count = 0;
      for (var i2 = 0; i2 < text.length; i2++) {
        var char = text[i2];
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
    exports.getDistance = getDistance;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/logger.js
var require_logger = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/logger.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.PushDebugInfo = exports.SetConvertData = exports.SetDebugLOCAL_CONTEXT = exports.ResetDebugLog = exports.LogDebugResult = void 0;
    var suf_log_1 = require_dist();
    suf_log_1.SetEnvironment("node");
    var colon = suf_log_1.styler(":", "#777");
    var pipe = suf_log_1.styler("|", "#f64");
    var TEXT = function(text) {
      return suf_log_1.styler(text, "#eee");
    };
    var NUMBER = function(number) {
      return suf_log_1.styler(number.toString(), "#f03");
    };
    var BOOL = function(bool) {
      return suf_log_1.styler(bool.toString(), bool ? "#4f6" : "#f03");
    };
    function LogDebugResult(result) {
      var data = StoreLog.logs;
      var out = suf_log_1.styler("FORMAT", { "font-weight": "bold", color: "#0af" });
      for (var i2 = 0; i2 < data.length; i2++) {
        out += "\n";
        out += InfoLogHelper(data[i2]);
      }
      out += "\n" + pipe + suf_log_1.styler(replaceWhitespace(result.replace(/\n/g, "|\n|")), "#c76") + pipe;
      console.log(out);
    }
    exports.LogDebugResult = LogDebugResult;
    function ResetDebugLog() {
      StoreLog.reset();
    }
    exports.ResetDebugLog = ResetDebugLog;
    var StoreLog = (
      /** @class */
      (function() {
        function StoreLog2() {
        }
        StoreLog2.resetTemp = function() {
          this.tempConvertData = void 0;
          this.tempLOCAL_CONTEXT = void 0;
        };
        StoreLog2.reset = function() {
          this.resetTemp();
          this.logs = [];
        };
        StoreLog2.logs = [];
        return StoreLog2;
      })()
    );
    function SetDebugLOCAL_CONTEXT(data) {
      StoreLog.tempLOCAL_CONTEXT = data;
    }
    exports.SetDebugLOCAL_CONTEXT = SetDebugLOCAL_CONTEXT;
    function SetConvertData(data) {
      StoreLog.tempConvertData = data;
    }
    exports.SetConvertData = SetConvertData;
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
    exports.PushDebugInfo = PushDebugInfo;
    function InfoLogHelper(data) {
      var convertData = data.convertData, info = data.info, LOCAL_CONTEXT = data.LOCAL_CONTEXT;
      var notProvided = null;
      var title = suf_log_1.styler(info.title, "#cc0");
      var lineNumber = "" + TEXT("Line Number") + colon + " " + NUMBER(info.lineNumber);
      var offset = info.offset !== void 0 ? "" + TEXT("Offset") + colon + " " + NUMBER(info.offset) : "";
      var originalOffset = info.originalOffset !== void 0 ? "" + TEXT("Original Offset") + colon + " " + NUMBER(info.originalOffset) : "";
      var nextLine = info.nextLine !== void 0 ? JSON.stringify(info.nextLine).replace(/[{}]/g, "").replace(/:/g, ": ").replace(/,/g, ", ").replace(/".*?"/g, function(s2) {
        return suf_log_1.styler(s2, "#c76");
      }) : notProvided;
      var replace = info.replaceSpaceOrTabs !== void 0 ? BOOL(info.replaceSpaceOrTabs) : notProvided;
      var CONVERT = convertData ? "\n      " + TEXT("Convert") + "        " + colon + " " + suf_log_1.styler(convertData.type, "#f64") : "";
      var newText = info.newLineText ? "\n      " + TEXT("New") + "            " + colon + " " + suf_log_1.styler(replaceWhitespace(info.newLineText.replace(/\n/g, "\\n")), "#0af") : "";
      switch (info.newLineText) {
        case "DELETED":
          return " " + title + " " + lineNumber + " " + TEXT("Next Line") + colon + " " + nextLine;
        case "NEWLINE":
        case "NULL":
          return " " + title + " " + lineNumber;
        default:
          var data_1 = "";
          data_1 += nextLine !== null ? "\n      " + TEXT("Next Line") + "      " + colon + " " + nextLine : "";
          data_1 += replace !== null ? "\n      " + TEXT("Replace") + "        " + colon + " " + replace : "";
          if (LOCAL_CONTEXT) {
            data_1 += "\n " + suf_log_1.styler("LOCAL_CONTEXT", "#f64") + " " + suf_log_1.styler("{", "#777");
            for (var key in LOCAL_CONTEXT) {
              if (Object.prototype.hasOwnProperty.call(LOCAL_CONTEXT, key)) {
                var val = LOCAL_CONTEXT[key];
                data_1 += "\n    " + suf_log_1.styler(key, "#777") + colon + " " + parseValue(val);
              }
            }
            data_1 += suf_log_1.styler("\n }", "#777");
          }
          return " " + title + " " + lineNumber + " " + offset + " " + originalOffset + "\n      " + TEXT("Old") + "            " + colon + " " + suf_log_1.styler(replaceWhitespace(info.oldLineText), "#d75") + newText + CONVERT + data_1;
      }
    }
    function replaceWhitespace(text) {
      return text.replace(/ /g, "·").replace(/\t/g, "⟶");
    }
    function parseValue(val) {
      var type = typeof val;
      if (type === "boolean") {
        return BOOL(val);
      } else if (type === "string") {
        return suf_log_1.styler(val, "#f64");
      } else if (type === "object") {
        return suf_log_1.styler(JSON.stringify(val), "#0af");
      }
      return val;
    }
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/utility.js
var require_utility = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/utility.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.isKeyframePointAndSetIndentation = exports.convertLine = exports.replaceSpacesOrTabs = exports.getIndentationOffset = exports.replaceWithOffset = exports.getBlockHeaderOffset = void 0;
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
    exports.getBlockHeaderOffset = getBlockHeaderOffset;
    function replaceWithOffset(text, offset, STATE) {
      if (offset < 0) {
        text = text.replace(/\t/g, " ".repeat(STATE.CONFIG.tabSize)).replace(new RegExp("^ {" + Math.abs(offset) + "}"), "");
        if (!STATE.CONFIG.insertSpaces) {
          text = replaceSpacesOrTabs(text, STATE, false);
        }
      } else {
        text = text.replace(/^/, STATE.CONFIG.insertSpaces ? " ".repeat(offset) : "	".repeat(offset / STATE.CONFIG.tabSize));
      }
      return text;
    }
    exports.replaceWithOffset = replaceWithOffset;
    function getIndentationOffset(text, indentation, tabSize) {
      var distance = regex_1.getDistance(text, tabSize);
      return { offset: indentation - distance, distance };
    }
    exports.getIndentationOffset = getIndentationOffset;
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
    exports.replaceSpacesOrTabs = replaceSpacesOrTabs;
    function convertLine(line2, STATE) {
      return STATE.CONFIG.convert && regex_1.isScssOrCss(line2.get()) && !regex_1.isComment(line2.get());
    }
    exports.convertLine = convertLine;
    function isKeyframePointAndSetIndentation(line2, STATE) {
      var isAtKeyframesPoint = isKeyframePoint(line2.get(), STATE.CONTEXT.keyframes.isIn);
      if (STATE.CONTEXT.keyframes.isIn && isAtKeyframesPoint) {
        STATE.CONTEXT.indentation = Math.max(0, STATE.CONTEXT.keyframes.indentation);
      }
      return isAtKeyframesPoint;
    }
    exports.isKeyframePointAndSetIndentation = isKeyframePointAndSetIndentation;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.property.js
var require_format_property = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.property.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.setPropertyValueSpaces = exports.FormatProperty = void 0;
    var logger_1 = require_logger();
    var regex_1 = require_regex();
    var utility_1 = require_utility();
    var format_convert_1 = require_format_convert();
    function FormatProperty(line2, STATE) {
      var convert = false;
      var replaceSpaceOrTabs = false;
      var edit = line2.get();
      var isComment = regex_1.isComment(line2.get());
      line2.set(setPropertyValueSpaces(STATE, line2.get()));
      if (utility_1.convertLine(line2, STATE)) {
        var convertRes = format_convert_1.convertScssOrCss(line2.get(), STATE);
        line2.set(convertRes.text);
        convert = true;
      }
      STATE.CONTEXT.convert.wasLastLineCss = convert;
      var move = STATE.LOCAL_CONTEXT.indentation.offset !== 0 && !isComment;
      if (!move && canReplaceSpacesOrTabs(STATE, line2.get())) {
        line2.set(utility_1.replaceSpacesOrTabs(line2.get(), STATE).trimRight());
        replaceSpaceOrTabs = true;
      }
      if (move) {
        var offset = STATE.LOCAL_CONTEXT.indentation.offset;
        var distance = STATE.LOCAL_CONTEXT.indentation.distance;
        if (STATE.CONTEXT.wasLastHeaderIncludeMixin || STATE.CONTEXT.wasLastHeaderNestedProp) {
          if (distance >= STATE.CONTEXT.indentation - STATE.CONFIG.tabSize) {
            offset = utility_1.getBlockHeaderOffset(distance, STATE.CONFIG.tabSize, STATE.CONTEXT.indentation, false);
          } else {
            offset = STATE.CONTEXT.indentation - STATE.CONFIG.tabSize - distance;
            STATE.CONTEXT.wasLastHeaderIncludeMixin = false;
            STATE.CONTEXT.wasLastHeaderNestedProp = false;
            STATE.CONTEXT.indentation = STATE.CONTEXT.indentation - STATE.CONFIG.tabSize;
          }
        } else if (STATE.LOCAL_CONTEXT.isVariable || STATE.LOCAL_CONTEXT.isImport) {
          offset = utility_1.getBlockHeaderOffset(distance, STATE.CONFIG.tabSize, STATE.CONTEXT.indentation, false);
        }
        edit = utility_1.replaceWithOffset(line2.get(), offset, STATE).trimRight();
        logger_1.PushDebugInfo({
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
        edit = line2.get().trimRight();
        logger_1.PushDebugInfo({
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
    exports.FormatProperty = FormatProperty;
    function canReplaceSpacesOrTabs(STATE, text) {
      return STATE.CONFIG.insertSpaces ? /\t/g.test(text) : new RegExp(" ".repeat(STATE.CONFIG.tabSize), "g").test(text);
    }
    function setPropertyValueSpaces(STATE, text) {
      if (text && (!STATE.LOCAL_CONTEXT.isHtmlTag && (STATE.LOCAL_CONTEXT.isProp || STATE.LOCAL_CONTEXT.isInterpolatedProp || STATE.LOCAL_CONTEXT.isVariable) && STATE.CONFIG.setPropertySpace)) {
        var newPropValue = "";
        var _a = text.split(/:(.*)/), propName = _a[0], propValue = _a[1];
        var wasLastCharSpace = true;
        for (var i2 = 0; i2 < propValue.length; i2++) {
          var char = propValue[i2];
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
        return propName.trimEnd() + ":" + (propValue ? " " + newPropValue : "");
      }
      return text;
    }
    exports.setPropertyValueSpaces = setPropertyValueSpaces;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.convert.js
var require_format_convert = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.convert.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.convertScssOrCss = void 0;
    var regex_1 = require_regex();
    var logger_1 = require_logger();
    var utility_1 = require_utility();
    var format_property_1 = require_format_property();
    function convertScssOrCss(text, STATE) {
      var isMultiple = regex_1.isMoreThanOneClassOrId(text);
      var lastSelector = STATE.CONTEXT.convert.lastSelector;
      if (!/[\t ]*[#.%]\{.*?}/.test(text)) {
        if (lastSelector && new RegExp("^.*" + regex_1.escapeRegExp(lastSelector)).test(text)) {
          if (STATE.CONFIG.debug)
            logger_1.SetConvertData({ type: "LAST SELECTOR", text });
          return {
            lastSelector,
            text: utility_1.replaceWithOffset(removeInvalidChars(text.replaceAll(lastSelector, "&")).trimEnd(), STATE.CONFIG.tabSize, STATE)
          };
        } else if (regex_1.isCssOneLiner(text)) {
          if (STATE.CONFIG.debug)
            logger_1.SetConvertData({ type: "ONE LINER", text });
          var split = text.split("{");
          var properties = split[1].split(";");
          STATE.LOCAL_CONTEXT.isProp = true;
          var selector = split[0].trim();
          return {
            lastSelector: selector,
            text: selector.concat("\n", properties.map(function(v3) {
              return utility_1.replaceWithOffset(format_property_1.setPropertyValueSpaces(STATE, removeInvalidChars(v3)).trim(), STATE.CONFIG.tabSize, STATE);
            }).join("\n")).trimEnd()
          };
        } else if (regex_1.isCssPseudo(text) && !isMultiple) {
          if (STATE.CONFIG.debug)
            logger_1.SetConvertData({ type: "PSEUDO", text });
          return {
            lastSelector,
            text: removeInvalidChars(text).trimEnd()
          };
        } else if (regex_1.isCssSelector(text)) {
          if (STATE.CONFIG.debug)
            logger_1.SetConvertData({ type: "SELECTOR", text });
          lastSelector = removeInvalidChars(text).trimEnd();
          return { text: lastSelector, lastSelector };
        }
      }
      if (STATE.CONFIG.debug)
        logger_1.SetConvertData({ type: "DEFAULT", text });
      return { text: removeInvalidChars(text).trimEnd(), lastSelector };
    }
    exports.convertScssOrCss = convertScssOrCss;
    function removeInvalidChars(text) {
      var newText = "";
      var isInQuotes = false;
      var isInComment = false;
      var isInInterpolation = false;
      var quoteChar = "";
      for (var i2 = 0; i2 < text.length; i2++) {
        var char = text[i2];
        if (!isInQuotes && char === "/" && text[i2 + 1] === "/") {
          isInComment = true;
        } else if (/['"]/.test(char)) {
          if (!isInQuotes || char === quoteChar) {
            isInQuotes = !isInQuotes;
            if (isInQuotes) {
              quoteChar = char;
            }
          }
        } else if (/#/.test(char) && /{/.test(text[i2 + 1])) {
          isInInterpolation = true;
        } else if (isInInterpolation && /}/.test(text[i2 - 1])) {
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

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.atForwardOrAtUse.js
var require_format_atForwardOrAtUse = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.atForwardOrAtUse.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.FormatAtForwardOrAtUse = void 0;
    var format_convert_1 = require_format_convert();
    var utility_1 = require_utility();
    var logger_1 = require_logger();
    function FormatAtForwardOrAtUse(line2, STATE) {
      if (utility_1.convertLine(line2, STATE)) {
        var convertRes = format_convert_1.convertScssOrCss(line2.get(), STATE);
        line2.set(convertRes.text);
      }
      line2.set(line2.get().trimStart());
      logger_1.PushDebugInfo({
        title: "@forward or @use",
        lineNumber: STATE.currentLine,
        oldLineText: STATE.lines[STATE.currentLine],
        newLineText: line2.get(),
        debug: STATE.CONFIG.debug
      });
      return line2.get();
    }
    exports.FormatAtForwardOrAtUse = FormatAtForwardOrAtUse;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.blockComment.js
var require_format_blockComment = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.blockComment.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.FormatHandleBlockComment = void 0;
    var utility_1 = require_utility();
    function FormatHandleBlockComment(text, STATE) {
      if (/^[\t ]*\/\*/.test(text)) {
        return utility_1.replaceSpacesOrTabs(text, STATE);
      }
      return utility_1.replaceWithOffset(text, utility_1.getIndentationOffset(text, STATE.CONTEXT.blockCommentDistance + 1, STATE.CONFIG.tabSize).offset, STATE);
    }
    exports.FormatHandleBlockComment = FormatHandleBlockComment;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.header.js
var require_format_header = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/formatters/format.header.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.FormatBlockHeader = void 0;
    var logger_1 = require_logger();
    var regex_1 = require_regex();
    var utility_1 = require_utility();
    var format_convert_1 = require_format_convert();
    function FormatBlockHeader(line2, STATE) {
      var replaceSpaceOrTabs = false;
      var hasBeenConverted = false;
      var edit = line2.get();
      if (STATE.CONFIG.convert && regex_1.isScssOrCss(line2.get()) && !regex_1.isComment(line2.get())) {
        var convertRes = format_convert_1.convertScssOrCss(line2.get(), STATE);
        STATE.CONTEXT.convert.lastSelector = convertRes.lastSelector;
        line2.set(convertRes.text);
        STATE.LOCAL_CONTEXT.indentation = utility_1.getIndentationOffset(line2.get(), STATE.CONTEXT.indentation, STATE.CONFIG.tabSize);
        hasBeenConverted = true;
      }
      var offset = STATE.LOCAL_CONTEXT.isAdjacentSelector && STATE.CONTEXT.wasLastLineSelector ? STATE.CONTEXT.lastSelectorIndentation - STATE.LOCAL_CONTEXT.indentation.distance : utility_1.getBlockHeaderOffset(STATE.LOCAL_CONTEXT.indentation.distance, STATE.CONFIG.tabSize, STATE.CONTEXT.indentation, STATE.LOCAL_CONTEXT.isReset);
      if (STATE.LOCAL_CONTEXT.isElse && STATE.CONTEXT["if"].isIn) {
        offset = STATE.CONTEXT["if"].indentation - STATE.CONFIG.tabSize - STATE.LOCAL_CONTEXT.indentation.distance;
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
      if (line2.get().trim().endsWith(",")) {
        if (STATE.CONTEXT.firstCommaHeader.exists !== true) {
          STATE.CONTEXT.firstCommaHeader.distance = STATE.LOCAL_CONTEXT.indentation.distance + offset;
        }
        STATE.CONTEXT.firstCommaHeader.exists = true;
      } else {
        STATE.CONTEXT.firstCommaHeader.exists = false;
      }
      if (STATE.CONFIG.insertSpaces ? /\t/g.test(line2.get()) : / /g.test(line2.get())) {
        line2.set(utility_1.replaceSpacesOrTabs(line2.get(), STATE));
        replaceSpaceOrTabs = true;
      }
      if (offset !== 0) {
        edit = utility_1.replaceWithOffset(line2.get(), offset, STATE).trimRight();
        logger_1.PushDebugInfo({
          title: "BLOCK HEADER: MOVE",
          lineNumber: STATE.currentLine,
          oldLineText: STATE.lines[STATE.currentLine],
          newLineText: edit,
          debug: STATE.CONFIG.debug,
          replaceSpaceOrTabs,
          offset
        });
      } else {
        edit = line2.get().trimRight();
        logger_1.PushDebugInfo({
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
        STATE.CONTEXT["if"].indentation = STATE.CONTEXT.indentation;
        STATE.CONTEXT["if"].isIn = true;
      } else {
        STATE.CONTEXT["if"].isIn = false;
      }
      STATE.CONTEXT.wasLastHeaderIncludeMixin = STATE.LOCAL_CONTEXT.isInclude;
      STATE.CONTEXT.wasLastHeaderNestedProp = STATE.LOCAL_CONTEXT.isNestPropHead;
      return edit;
    }
    exports.FormatBlockHeader = FormatBlockHeader;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/sassTextLine.js
var require_sassTextLine = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/sassTextLine.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.SassTextLine = void 0;
    var regex_1 = require_regex();
    var SassTextLine = (
      /** @class */
      (function() {
        function SassTextLine2(text) {
          this.text = text;
          this.isEmptyOrWhitespace = regex_1.isEmptyOrWhitespace(text);
        }
        SassTextLine2.prototype.set = function(text) {
          this.text = text;
        };
        SassTextLine2.prototype.get = function() {
          return this.text;
        };
        return SassTextLine2;
      })()
    );
    exports.SassTextLine = SassTextLine;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/config.js
var require_config = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/config.js"(exports) {
    "use strict";
    exports.__esModule = true;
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

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/state.js
var require_state = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/state.js"(exports) {
    "use strict";
    exports.__esModule = true;
    exports.FormattingState = void 0;
    var config_1 = require_config();
    var FormattingState = (
      /** @class */
      (function() {
        function FormattingState2() {
          this.lines = [];
          this.currentLine = 0;
          this.LINE_ENDING = "\n";
          this.RESULT = "";
          this.LOCAL_CONTEXT = {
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
          this.CONTEXT = {
            "if": {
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
          this.CONFIG = config_1.defaultSassFormatterConfig;
        }
        FormattingState2.prototype.setLocalContext = function(context) {
          this.LOCAL_CONTEXT = context;
        };
        return FormattingState2;
      })()
    );
    exports.FormattingState = FormattingState;
  }
});

// node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/index.js
var require_dist2 = __commonJS({
  "node_modules/prettier-plugin-astro/node_modules/sass-formatter/dist/index.js"(exports) {
    "use strict";
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s2, i2 = 1, n2 = arguments.length; i2 < n2; i2++) {
          s2 = arguments[i2];
          for (var p2 in s2) if (Object.prototype.hasOwnProperty.call(s2, p2))
            t[p2] = s2[p2];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      Object.defineProperty(o, k2, { enumerable: true, get: function() {
        return m2[k];
      } });
    }) : (function(o, m2, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m2[k];
    }));
    exports.__esModule = true;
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
    __createBinding(exports, config_1, "defaultSassFormatterConfig");
    var SassFormatter2 = (
      /** @class */
      (function() {
        function SassFormatter3() {
        }
        SassFormatter3.Format = function(text, config) {
          var STATE = new state_1.FormattingState();
          STATE.lines = text.split(/\r?\n/);
          STATE.CONFIG = __assign(__assign({}, STATE.CONFIG), config);
          STATE.LINE_ENDING = STATE.CONFIG.lineEnding === "LF" ? "\n" : "\r\n";
          for (var i2 = 0; i2 < STATE.lines.length; i2++) {
            STATE.currentLine = i2;
            this.formatLine(new sassTextLine_1.SassTextLine(STATE.lines[i2]), STATE);
          }
          if (!STATE.RESULT.endsWith(STATE.LINE_ENDING)) {
            this.addNewLine(STATE);
          }
          if (STATE.CONFIG.debug) {
            logger_1.LogDebugResult(STATE.RESULT);
            logger_1.ResetDebugLog();
          }
          return STATE.RESULT;
        };
        SassFormatter3.formatLine = function(line2, STATE) {
          if (regex_1.isBlockCommentStart(line2.get())) {
            STATE.CONTEXT.isInBlockComment = true;
            STATE.CONTEXT.blockCommentDistance = regex_1.getDistance(line2.get(), STATE.CONFIG.tabSize);
          } else if (!line2.isEmptyOrWhitespace && STATE.CONTEXT.isInBlockComment && STATE.CONTEXT.blockCommentDistance >= regex_1.getDistance(line2.get(), STATE.CONFIG.tabSize)) {
            STATE.CONTEXT.isInBlockComment = false;
            STATE.CONTEXT.blockCommentDistance = 0;
          }
          if (STATE.CONTEXT.ignoreLine) {
            STATE.CONTEXT.ignoreLine = false;
            this.addNewLine(STATE);
            STATE.RESULT += line2.get();
            logger_1.PushDebugInfo({
              title: "IGNORED",
              lineNumber: STATE.currentLine,
              oldLineText: line2.get(),
              debug: STATE.CONFIG.debug,
              newLineText: "NULL"
            });
          } else if (STATE.CONTEXT.isInBlockComment) {
            this.handleCommentBlock(STATE, line2);
          } else {
            if (regex_1.isIgnore(line2.get())) {
              STATE.CONTEXT.ignoreLine = true;
              this.addNewLine(STATE);
              STATE.RESULT += line2.get();
              logger_1.PushDebugInfo({
                title: "IGNORE",
                lineNumber: STATE.currentLine,
                oldLineText: line2.get(),
                debug: STATE.CONFIG.debug,
                newLineText: "NULL"
              });
            } else {
              if (regex_1.isSassSpace(line2.get())) {
                STATE.CONTEXT.allowSpace = true;
              }
              if (line2.isEmptyOrWhitespace || (STATE.CONFIG.convert ? regex_1.isBracketOrWhitespace(line2.get()) : false)) {
                this.handleEmptyLine(STATE, line2);
              } else {
                STATE.setLocalContext({
                  isAtKeyframesPoint: utility_1.isKeyframePointAndSetIndentation(line2, STATE),
                  indentation: utility_1.getIndentationOffset(line2.get(), STATE.CONTEXT.indentation, STATE.CONFIG.tabSize),
                  isIf: /[\t ]*@if/i.test(line2.get()),
                  isElse: /[\t ]*@else/i.test(line2.get()),
                  isAtKeyframes: regex_1.isKeyframes(line2.get()),
                  isReset: regex_1.isReset(line2.get()),
                  isAnd: regex_1.isAnd(line2.get()),
                  isProp: regex_1.isProperty(line2.get()),
                  isAdjacentSelector: regex_1.isAdjacentSelector(line2.get()),
                  isHtmlTag: regex_1.isHtmlTag(line2.get()),
                  isClassOrIdSelector: regex_1.isClassOrId(line2.get()),
                  isAtExtend: regex_1.isAtExtend(line2.get()),
                  isInterpolatedProp: regex_1.isInterpolatedProperty(line2.get()),
                  isInclude: regex_1.isInclude(line2.get()),
                  isVariable: regex_1.isVar(line2.get()),
                  isImport: regex_1.isAtImport(line2.get()),
                  isNestPropHead: /^[\t ]* \S*[\t ]*:[\t ]*\{?$/.test(line2.get())
                });
                if (STATE.CONFIG.debug) {
                  if (/\/\/[\t ]*info[\t ]*$/.test(line2.get())) {
                    logger_1.SetDebugLOCAL_CONTEXT(STATE.LOCAL_CONTEXT);
                  }
                }
                if (regex_1.isAtForwardOrAtUse(line2.get())) {
                  this.addNewLine(STATE);
                  STATE.RESULT += format_atForwardOrAtUse_1.FormatAtForwardOrAtUse(line2, STATE);
                } else if (this.isBlockHeader(line2, STATE)) {
                  this.addNewLine(STATE);
                  STATE.RESULT += format_header_1.FormatBlockHeader(line2, STATE);
                } else if (this.isProperty(STATE)) {
                  STATE.CONTEXT.firstCommaHeader.exists = false;
                  this.addNewLine(STATE);
                  STATE.RESULT += format_property_1.FormatProperty(line2, STATE);
                } else {
                  logger_1.PushDebugInfo({
                    title: "NO CHANGE",
                    lineNumber: STATE.currentLine,
                    oldLineText: line2.get(),
                    debug: STATE.CONFIG.debug,
                    newLineText: "NULL"
                  });
                  this.addNewLine(STATE);
                  STATE.RESULT += line2.get();
                }
                STATE.CONTEXT.wasLastLineSelector = STATE.LOCAL_CONTEXT.isClassOrIdSelector || STATE.LOCAL_CONTEXT.isAdjacentSelector || STATE.LOCAL_CONTEXT.isHtmlTag;
              }
            }
          }
        };
        SassFormatter3.handleCommentBlock = function(STATE, line2) {
          this.addNewLine(STATE);
          var edit = line2.isEmptyOrWhitespace ? "" : format_blockComment_1.FormatHandleBlockComment(line2.get(), STATE);
          STATE.RESULT += edit;
          if (regex_1.isBlockCommentEnd(line2.get())) {
            STATE.CONTEXT.isInBlockComment = false;
          }
          logger_1.PushDebugInfo({
            title: "COMMENT BLOCK",
            lineNumber: STATE.currentLine,
            oldLineText: STATE.lines[STATE.currentLine],
            newLineText: edit,
            debug: STATE.CONFIG.debug
          });
        };
        SassFormatter3.handleEmptyLine = function(STATE, line2) {
          STATE.CONTEXT.firstCommaHeader.exists = false;
          var pass = true;
          if (STATE.CONFIG.deleteEmptyRows && !STATE.CONTEXT.isLastLine) {
            var nextLine = new sassTextLine_1.SassTextLine(STATE.lines[STATE.currentLine + 1]);
            var compact = !regex_1.isProperty(nextLine.get());
            var nextLineWillBeDeleted = STATE.CONFIG.convert ? regex_1.isBracketOrWhitespace(nextLine.get()) : false;
            if (compact && !STATE.CONTEXT.allowSpace && nextLine.isEmptyOrWhitespace || compact && !STATE.CONTEXT.allowSpace && nextLineWillBeDeleted) {
              logger_1.PushDebugInfo({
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
          if (line2.get().length > 0 && pass) {
            logger_1.PushDebugInfo({
              title: "EMPTY LINE: WHITESPACE",
              lineNumber: STATE.currentLine,
              oldLineText: STATE.lines[STATE.currentLine],
              newLineText: "NEWLINE",
              debug: STATE.CONFIG.debug
            });
            this.addNewLine(STATE);
          } else if (pass) {
            logger_1.PushDebugInfo({
              title: "EMPTY LINE",
              lineNumber: STATE.currentLine,
              oldLineText: STATE.lines[STATE.currentLine],
              newLineText: "NEWLINE",
              debug: STATE.CONFIG.debug
            });
            this.addNewLine(STATE);
          }
        };
        SassFormatter3.isBlockHeader = function(line2, STATE) {
          return !STATE.LOCAL_CONTEXT.isInterpolatedProp && !STATE.LOCAL_CONTEXT.isAtExtend && !STATE.LOCAL_CONTEXT.isImport && (STATE.LOCAL_CONTEXT.isAdjacentSelector || STATE.LOCAL_CONTEXT.isReset || STATE.LOCAL_CONTEXT.isAnd || STATE.LOCAL_CONTEXT.isHtmlTag && !/^[\t ]*style[\t ]*:/.test(line2.get()) || STATE.LOCAL_CONTEXT.isInclude || STATE.LOCAL_CONTEXT.isNestPropHead || regex_1.isPseudo(line2.get()) || regex_1.isSelectorOperator(line2.get()) || regex_1.isStar(line2.get()) || regex_1.isBracketSelector(line2.get()) || regex_1.isCssSelector(line2.get()));
        };
        SassFormatter3.isProperty = function(STATE) {
          return STATE.LOCAL_CONTEXT.isImport || STATE.LOCAL_CONTEXT.isAtExtend || STATE.LOCAL_CONTEXT.isVariable || STATE.LOCAL_CONTEXT.isInterpolatedProp || STATE.LOCAL_CONTEXT.isProp || STATE.LOCAL_CONTEXT.isAtKeyframesPoint;
        };
        SassFormatter3.addNewLine = function(STATE) {
          if (!STATE.CONTEXT.isFirstLine) {
            STATE.RESULT += STATE.LINE_ENDING;
          } else {
            STATE.CONTEXT.isFirstLine = false;
          }
        };
        return SassFormatter3;
      })()
    );
    exports.SassFormatter = SassFormatter2;
  }
});

// node_modules/@astrojs/compiler/dist/chunk-W5DTLHV4.js
import g from "crypto";
import _ from "fs";
import { TextDecoder as b, TextEncoder as v } from "util";
globalThis.fs || Object.defineProperty(globalThis, "fs", { value: _ });
globalThis.process || Object.defineProperties(globalThis, "process", { value: process });
globalThis.crypto || Object.defineProperty(globalThis, "crypto", { value: g.webcrypto ? g.webcrypto : { getRandomValues(m2) {
  return g.randomFillSync(m2);
} } });
globalThis.performance || Object.defineProperty(globalThis, "performance", { value: { now() {
  let [m2, o] = process.hrtime();
  return m2 * 1e3 + o / 1e6;
} } });
var y = new v("utf-8");
var w = new b("utf-8");
var d = class {
  constructor() {
    this.argv = ["js"], this.env = {}, this.exit = (t) => {
      t !== 0 && console.warn("exit code:", t);
    }, this._exitPromise = new Promise((t) => {
      this._resolveExitPromise = t;
    }), this._pendingEvent = null, this._scheduledTimeouts = /* @__PURE__ */ new Map(), this._nextCallbackTimeoutID = 1;
    let o = (t, e) => {
      this.mem.setUint32(t + 0, e, true), this.mem.setUint32(t + 4, Math.floor(e / 4294967296), true);
    }, n2 = (t) => {
      let e = this.mem.getUint32(t + 0, true), s2 = this.mem.getInt32(t + 4, true);
      return e + s2 * 4294967296;
    }, r = (t) => {
      let e = this.mem.getFloat64(t, true);
      if (e === 0) return;
      if (!isNaN(e)) return e;
      let s2 = this.mem.getUint32(t, true);
      return this._values[s2];
    }, l = (t, e) => {
      if (typeof e == "number" && e !== 0) {
        if (isNaN(e)) {
          this.mem.setUint32(t + 4, 2146959360, true), this.mem.setUint32(t, 0, true);
          return;
        }
        this.mem.setFloat64(t, e, true);
        return;
      }
      if (e === void 0) {
        this.mem.setFloat64(t, 0, true);
        return;
      }
      let i2 = this._ids.get(e);
      i2 === void 0 && (i2 = this._idPool.pop(), i2 === void 0 && (i2 = this._values.length), this._values[i2] = e, this._goRefCounts[i2] = 0, this._ids.set(e, i2)), this._goRefCounts[i2]++;
      let a2 = 0;
      switch (typeof e) {
        case "object":
          e !== null && (a2 = 1);
          break;
        case "string":
          a2 = 2;
          break;
        case "symbol":
          a2 = 3;
          break;
        case "function":
          a2 = 4;
          break;
      }
      this.mem.setUint32(t + 4, 2146959360 | a2, true), this.mem.setUint32(t, i2, true);
    }, c2 = (t) => {
      let e = n2(t + 0), s2 = n2(t + 8);
      return new Uint8Array(this._inst.exports.mem.buffer, e, s2);
    }, f3 = (t) => {
      let e = n2(t + 0), s2 = n2(t + 8), i2 = new Array(s2);
      for (let a2 = 0; a2 < s2; a2++) i2[a2] = r(e + a2 * 8);
      return i2;
    }, u = (t) => {
      let e = n2(t + 0), s2 = n2(t + 8);
      return w.decode(new DataView(this._inst.exports.mem.buffer, e, s2));
    }, h = Date.now() - performance.now();
    this.importObject = { gojs: { "runtime.wasmExit": (t) => {
      t >>>= 0;
      let e = this.mem.getInt32(t + 8, true);
      this.exited = true, delete this._inst, delete this._values, delete this._goRefCounts, delete this._ids, delete this._idPool, this.exit(e);
    }, "runtime.wasmWrite": (t) => {
      t >>>= 0;
      let e = n2(t + 8), s2 = n2(t + 16), i2 = this.mem.getInt32(t + 24, true);
      _.writeSync(e, new Uint8Array(this._inst.exports.mem.buffer, s2, i2));
    }, "runtime.resetMemoryDataView": (t) => {
      t >>>= 0, this.mem = new DataView(this._inst.exports.mem.buffer);
    }, "runtime.nanotime1": (t) => {
      t >>>= 0, o(t + 8, (h + performance.now()) * 1e6);
    }, "runtime.walltime": (t) => {
      t >>>= 0;
      let e = (/* @__PURE__ */ new Date()).getTime();
      o(t + 8, e / 1e3), this.mem.setInt32(t + 16, e % 1e3 * 1e6, true);
    }, "runtime.scheduleTimeoutEvent": (t) => {
      t >>>= 0;
      let e = this._nextCallbackTimeoutID;
      this._nextCallbackTimeoutID++, this._scheduledTimeouts.set(e, setTimeout(() => {
        for (this._resume(); this._scheduledTimeouts.has(e); ) console.warn("scheduleTimeoutEvent: missed timeout event"), this._resume();
      }, n2(t + 8) + 1)), this.mem.setInt32(t + 16, e, true);
    }, "runtime.clearTimeoutEvent": (t) => {
      t >>>= 0;
      let e = this.mem.getInt32(t + 8, true);
      clearTimeout(this._scheduledTimeouts.get(e)), this._scheduledTimeouts.delete(e);
    }, "runtime.getRandomData": (t) => {
      t >>>= 0, globalThis.crypto.getRandomValues(c2(t + 8));
    }, "syscall/js.finalizeRef": (t) => {
      t >>>= 0;
      let e = this.mem.getUint32(t + 8, true);
      if (this._goRefCounts[e]--, this._goRefCounts[e] === 0) {
        let s2 = this._values[e];
        this._values[e] = null, this._ids.delete(s2), this._idPool.push(e);
      }
    }, "syscall/js.stringVal": (t) => {
      t >>>= 0, l(t + 24, u(t + 8));
    }, "syscall/js.valueGet": (t) => {
      t >>>= 0;
      let e = Reflect.get(r(t + 8), u(t + 16));
      t = this._inst.exports.getsp() >>> 0, l(t + 32, e);
    }, "syscall/js.valueSet": (t) => {
      t >>>= 0, Reflect.set(r(t + 8), u(t + 16), r(t + 32));
    }, "syscall/js.valueDelete": (t) => {
      t >>>= 0, Reflect.deleteProperty(r(t + 8), u(t + 16));
    }, "syscall/js.valueIndex": (t) => {
      t >>>= 0, l(t + 24, Reflect.get(r(t + 8), n2(t + 16)));
    }, "syscall/js.valueSetIndex": (t) => {
      t >>>= 0, Reflect.set(r(t + 8), n2(t + 16), r(t + 24));
    }, "syscall/js.valueCall": (t) => {
      t >>>= 0;
      try {
        let e = r(t + 8), s2 = Reflect.get(e, u(t + 16)), i2 = f3(t + 32), a2 = Reflect.apply(s2, e, i2);
        t = this._inst.exports.getsp() >>> 0, l(t + 56, a2), this.mem.setUint8(t + 64, 1);
      } catch (e) {
        t = this._inst.exports.getsp() >>> 0, l(t + 56, e), this.mem.setUint8(t + 64, 0);
      }
    }, "syscall/js.valueInvoke": (t) => {
      t >>>= 0;
      try {
        let e = r(t + 8), s2 = f3(t + 16), i2 = Reflect.apply(e, void 0, s2);
        t = this._inst.exports.getsp() >>> 0, l(t + 40, i2), this.mem.setUint8(t + 48, 1);
      } catch (e) {
        t = this._inst.exports.getsp() >>> 0, l(t + 40, e), this.mem.setUint8(t + 48, 0);
      }
    }, "syscall/js.valueNew": (t) => {
      t >>>= 0;
      try {
        let e = r(t + 8), s2 = f3(t + 16), i2 = Reflect.construct(e, s2);
        t = this._inst.exports.getsp() >>> 0, l(t + 40, i2), this.mem.setUint8(t + 48, 1);
      } catch (e) {
        t = this._inst.exports.getsp() >>> 0, l(t + 40, e), this.mem.setUint8(t + 48, 0);
      }
    }, "syscall/js.valueLength": (t) => {
      t >>>= 0, o(t + 16, Number.parseInt(r(t + 8).length));
    }, "syscall/js.valuePrepareString": (t) => {
      t >>>= 0;
      let e = y.encode(String(r(t + 8)));
      l(t + 16, e), o(t + 24, e.length);
    }, "syscall/js.valueLoadString": (t) => {
      t >>>= 0;
      let e = r(t + 8);
      c2(t + 16).set(e);
    }, "syscall/js.valueInstanceOf": (t) => {
      t >>>= 0, this.mem.setUint8(t + 24, r(t + 8) instanceof r(t + 16) ? 1 : 0);
    }, "syscall/js.copyBytesToGo": (t) => {
      t >>>= 0;
      let e = c2(t + 8), s2 = r(t + 32);
      if (!(s2 instanceof Uint8Array || s2 instanceof Uint8ClampedArray)) {
        this.mem.setUint8(t + 48, 0);
        return;
      }
      let i2 = s2.subarray(0, e.length);
      e.set(i2), o(t + 40, i2.length), this.mem.setUint8(t + 48, 1);
    }, "syscall/js.copyBytesToJS": (t) => {
      t >>>= 0;
      let e = r(t + 8), s2 = c2(t + 16);
      if (!(e instanceof Uint8Array || e instanceof Uint8ClampedArray)) {
        this.mem.setUint8(t + 48, 0);
        return;
      }
      let i2 = s2.subarray(0, e.length);
      e.set(i2), o(t + 40, i2.length), this.mem.setUint8(t + 48, 1);
    }, debug: (t) => {
      console.log(t);
    } } };
  }
  async run(o) {
    if (!(o instanceof WebAssembly.Instance)) throw new Error("Go.run: WebAssembly.Instance expected");
    this._inst = o, this.mem = new DataView(this._inst.exports.mem.buffer), this._values = [Number.NaN, 0, null, true, false, globalThis, this], this._goRefCounts = new Array(this._values.length).fill(Number.POSITIVE_INFINITY), this._ids = /* @__PURE__ */ new Map([[0, 1], [null, 2], [true, 3], [false, 4], [globalThis, 5], [this, 6]]), this._idPool = [], this.exited = false;
    let n2 = 4096, r = (h) => {
      let t = n2, e = y.encode(`${h}\0`);
      return new Uint8Array(this.mem.buffer, n2, e.length).set(e), n2 += e.length, n2 % 8 !== 0 && (n2 += 8 - n2 % 8), t;
    }, l = this.argv.length, c2 = [];
    this.argv.forEach((h) => {
      c2.push(r(h));
    }), c2.push(0), Object.keys(this.env).sort().forEach((h) => {
      c2.push(r(`${h}=${this.env[h]}`));
    }), c2.push(0);
    let u = n2;
    c2.forEach((h) => {
      this.mem.setUint32(n2, h, true), this.mem.setUint32(n2 + 4, 0, true), n2 += 8;
    }), this._inst.exports.run(l, u), this.exited && this._resolveExitPromise(), await this._exitPromise;
  }
  _resume() {
    if (this.exited) throw new Error("Go program has already exited");
    this._inst.exports.resume(), this.exited && this._resolveExitPromise();
  }
  _makeFuncWrapper(o) {
    let n2 = this;
    return function() {
      let r = { id: o, this: this, args: arguments };
      return n2._pendingEvent = r, n2._resume(), r.result;
    };
  }
};

// node_modules/@astrojs/compiler/dist/node/sync.js
import { readFileSync as p } from "fs";
import { fileURLToPath as m } from "url";
function i() {
  return s || (s = f()), s;
}
var s;
var w2 = (e, t) => i().parse(e, t);
function f() {
  let e = new d(), t = v2(m(new URL("../astro.wasm", import.meta.url)), e.importObject);
  e.run(t);
  let o = globalThis["@astrojs/compiler"];
  return { transform: (n2, a2) => {
    try {
      return o.transform(n2, a2 || {});
    } catch (r) {
      throw s = void 0, r;
    }
  }, parse: (n2, a2) => {
    try {
      let r = o.parse(n2, a2 || {});
      return { ...r, ast: JSON.parse(r.ast) };
    } catch (r) {
      throw s = void 0, r;
    }
  }, convertToTSX: (n2, a2) => {
    try {
      let r = o.convertToTSX(n2, a2 || {});
      return { ...r, map: JSON.parse(r.map) };
    } catch (r) {
      throw s = void 0, r;
    }
  } };
}
function v2(e, t) {
  let o = p(e);
  return new WebAssembly.Instance(new WebAssembly.Module(o), t);
}

// node_modules/prettier-plugin-astro/dist/index.js
init_babel();

// node_modules/@astrojs/compiler/dist/node/utils.js
function n(o) {
  return (t) => t.type === o;
}
var a = { parent(o) {
  return Array.isArray(o.children);
}, literal(o) {
  return typeof o.value == "string";
}, tag(o) {
  return o.type === "element" || o.type === "custom-element" || o.type === "component" || o.type === "fragment";
}, whitespace(o) {
  return o.type === "text" && o.value.trim().length === 0;
}, root: n("root"), element: n("element"), customElement: n("custom-element"), component: n("component"), fragment: n("fragment"), expression: n("expression"), text: n("text"), doctype: n("doctype"), comment: n("comment"), frontmatter: n("frontmatter") };
function c(o) {
  let t = "";
  for (let e of o.attributes) switch (t += " ", e.kind) {
    case "empty": {
      t += `${e.name}`;
      break;
    }
    case "expression": {
      t += `${e.name}={${e.value}}`;
      break;
    }
    case "quoted": {
      t += `${e.name}=${e.raw}`;
      break;
    }
    case "template-literal": {
      t += `${e.name}=\`${e.value}\``;
      break;
    }
    case "shorthand": {
      t += `{${e.name}}`;
      break;
    }
    case "spread": {
      t += `{...${e.name}}`;
      break;
    }
  }
  return t;
}
function f2(o, t = { selfClose: true }) {
  let e = "";
  function s2(r) {
    if (a.root(r)) for (let i2 of r.children) s2(i2);
    else if (a.frontmatter(r)) e += `---${r.value}---

`;
    else if (a.comment(r)) e += `<!--${r.value}-->`;
    else if (a.expression(r)) {
      e += "{";
      for (let i2 of r.children) s2(i2);
      e += "}";
    } else if (a.literal(r)) e += r.value;
    else if (a.tag(r)) if (e += `<${r.name}`, e += c(r), r.children.length === 0 && t.selfClose) e += " />";
    else {
      e += ">";
      for (let i2 of r.children) s2(i2);
      e += `</${r.name}>`;
    }
  }
  return s2(o), e;
}

// node_modules/prettier-plugin-astro/dist/index.js
init_doc();
var import_sass_formatter = __toESM(require_dist2(), 1);
import { Buffer } from "node:buffer";
var options = {
  astroAllowShorthand: {
    category: "Astro",
    type: "boolean",
    default: false,
    description: "Enable/disable attribute shorthand if attribute name and expression are the same"
  },
  astroSkipFrontmatter: {
    category: "Astro",
    type: "boolean",
    default: false,
    description: "Skips the formatting of the frontmatter."
  }
};
var selfClosingTags = [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "command",
  "embed",
  "frame",
  "hr",
  "image",
  "img",
  "input",
  "isindex",
  "keygen",
  "link",
  "menuitem",
  "meta",
  "nextid",
  "param",
  "slot",
  "source",
  "track",
  "wbr"
];
var blockElements = [
  "address",
  "article",
  "aside",
  "blockquote",
  "details",
  "dialog",
  "dd",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "header",
  "hgroup",
  "hr",
  "li",
  "main",
  "nav",
  "ol",
  "p",
  "pre",
  "section",
  "table",
  "ul",
  "title",
  "html"
];
var formattableAttributes = [];
var openingBracketReplace = "_Pé";
var closingBracketReplace = "èP_";
var atSignReplace = "ΩP_";
var dotReplace = "ωP_";
var interrogationReplace = "ΔP_";
function isInlineElement(path, opts, node) {
  return node && isTagLikeNode(node) && !isBlockElement(node, opts) && !isPreTagContent(path);
}
function isBlockElement(node, opts) {
  return node && node.type === "element" && opts.htmlWhitespaceSensitivity !== "strict" && (opts.htmlWhitespaceSensitivity === "ignore" || blockElements.includes(node.name));
}
function isIgnoreDirective(node) {
  return node.type === "comment" && node.value.trim() === "prettier-ignore";
}
function printRaw(node, stripLeadingAndTrailingNewline = false) {
  if (!isNodeWithChildren(node)) {
    return "";
  }
  if (node.children.length === 0) {
    return "";
  }
  let raw = node.children.reduce((prev, curr) => prev + f2(curr), "");
  if (!stripLeadingAndTrailingNewline) {
    return raw;
  }
  if (startsWithLinebreak(raw)) {
    raw = raw.substring(raw.indexOf("\n") + 1);
  }
  if (endsWithLinebreak(raw)) {
    raw = raw.substring(0, raw.lastIndexOf("\n"));
    if (raw.charAt(raw.length - 1) === "\r") {
      raw = raw.substring(0, raw.length - 1);
    }
  }
  return raw;
}
function isNodeWithChildren(node) {
  return node && "children" in node && Array.isArray(node.children);
}
var isEmptyTextNode = (node) => {
  return !!node && node.type === "text" && getUnencodedText(node).trim() === "";
};
function getUnencodedText(node) {
  return node.value;
}
function isTextNodeStartingWithLinebreak(node, nrLines = 1) {
  return startsWithLinebreak(getUnencodedText(node), nrLines);
}
function startsWithLinebreak(text, nrLines = 1) {
  return new RegExp(`^([\\t\\f\\r ]*\\n){${nrLines}}`).test(text);
}
function endsWithLinebreak(text, nrLines = 1) {
  return new RegExp(`(\\n[\\t\\f\\r ]*){${nrLines}}$`).test(text);
}
function isTextNodeStartingWithWhitespace(node) {
  return isTextNode(node) && /^\s/.test(getUnencodedText(node));
}
function endsWithWhitespace(text) {
  return /\s$/.test(text);
}
function isTextNodeEndingWithWhitespace(node) {
  return isTextNode(node) && endsWithWhitespace(getUnencodedText(node));
}
function hasSetDirectives(node) {
  const attributes = Array.from(node.attributes, (attr) => attr.name);
  return attributes.some((attr) => ["set:html", "set:text"].includes(attr));
}
function shouldHugStart(node, opts) {
  if (isBlockElement(node, opts)) {
    return false;
  }
  if (!isNodeWithChildren(node)) {
    return false;
  }
  const children = node.children;
  if (children.length === 0) {
    return true;
  }
  const firstChild = children[0];
  return !isTextNodeStartingWithWhitespace(firstChild);
}
function shouldHugEnd(node, opts) {
  if (isBlockElement(node, opts)) {
    return false;
  }
  if (!isNodeWithChildren(node)) {
    return false;
  }
  const children = node.children;
  if (children.length === 0) {
    return true;
  }
  const lastChild = children[children.length - 1];
  if (isExpressionNode(lastChild))
    return true;
  if (isTagLikeNode(lastChild))
    return true;
  return !isTextNodeEndingWithWhitespace(lastChild);
}
function canOmitSoftlineBeforeClosingTag(path, opts) {
  return isLastChildWithinParentBlockElement(path, opts);
}
function getChildren(node) {
  return isNodeWithChildren(node) ? node.children : [];
}
function isLastChildWithinParentBlockElement(path, opts) {
  const parent = path.getParentNode();
  if (!parent || !isBlockElement(parent, opts)) {
    return false;
  }
  const children = getChildren(parent);
  const lastChild = children[children.length - 1];
  return lastChild === path.getNode();
}
function trimTextNodeLeft(node) {
  node.value = node.value && node.value.trimStart();
}
function trimTextNodeRight(node) {
  node.value = node.value && node.value.trimEnd();
}
function printClassNames(value) {
  const lines = value.trim().split(/[\r\n]+/);
  const formattedLines = lines.map((line2) => {
    const spaces = line2.match(/^\s+/);
    return (spaces ? spaces[0] : "") + line2.trim().split(/\s+/).join(" ");
  });
  return formattedLines.join("\n");
}
function manualDedent(input) {
  let minTabSize = Infinity;
  let result = input;
  result = result.replace(/\r\n/g, "\n");
  let char = "";
  for (const line2 of result.split("\n")) {
    if (!line2)
      continue;
    if (line2[0] && /^[^\s]/.test(line2[0])) {
      minTabSize = 0;
      break;
    }
    const match = line2.match(/^(\s+)\S+/);
    if (match) {
      if (match[1] && !char)
        char = match[1][0];
      if (match[1].length < minTabSize)
        minTabSize = match[1].length;
    }
  }
  if (minTabSize > 0 && Number.isFinite(minTabSize)) {
    result = result.replace(new RegExp(`^${new Array(minTabSize + 1).join(char)}`, "gm"), "");
  }
  return {
    tabSize: minTabSize === Infinity ? 0 : minTabSize,
    char,
    result
  };
}
function isTextNode(node) {
  return node.type === "text";
}
function isExpressionNode(node) {
  return node.type === "expression";
}
function isTagLikeNode(node) {
  return node.type === "element" || node.type === "component" || node.type === "custom-element" || node.type === "fragment";
}
function getSiblings(path) {
  const parent = path.getParentNode();
  if (!parent)
    return [];
  return getChildren(parent);
}
function getNextNode(path) {
  const node = path.getNode();
  if (node) {
    const siblings = getSiblings(path);
    if (node.position?.start === siblings[siblings.length - 1].position?.start)
      return null;
    for (let i2 = 0; i2 < siblings.length; i2++) {
      const sibling = siblings[i2];
      if (sibling.position?.start === node.position?.start && i2 !== siblings.length - 1) {
        return siblings[i2 + 1];
      }
    }
  }
  return null;
}
var isPreTagContent = (path) => {
  if (!path || !path.stack || !Array.isArray(path.stack))
    return false;
  return path.stack.some((node) => node.type === "element" && node.name.toLowerCase() === "pre" || node.type === "attribute" && !formattableAttributes.includes(node.name));
};
function getPreferredQuote(rawContent, preferredQuote) {
  const double = { quote: '"', regex: /"/g, escaped: "&quot;" };
  const single = { quote: "'", regex: /'/g, escaped: "&apos;" };
  const preferred = preferredQuote === "'" ? single : double;
  const alternate = preferred === single ? double : single;
  let result = preferred;
  if (rawContent.includes(preferred.quote) || rawContent.includes(alternate.quote)) {
    const numPreferredQuotes = (rawContent.match(preferred.regex) || []).length;
    const numAlternateQuotes = (rawContent.match(alternate.regex) || []).length;
    result = numPreferredQuotes > numAlternateQuotes ? alternate : preferred;
  }
  return result;
}
function inferParserByTypeAttribute(type) {
  if (!type) {
    return "babel-ts";
  }
  switch (type) {
    case "module":
    case "text/javascript":
    case "text/babel":
    case "application/javascript":
      return "babel";
    case "application/x-typescript":
      return "babel-ts";
    case "text/markdown":
      return "markdown";
    case "text/html":
      return "html";
    case "text/x-handlebars-template":
      return "glimmer";
    default:
      if (type.endsWith("json") || type.endsWith("importmap") || type === "speculationrules") {
        return "json";
      }
      return "babel-ts";
  }
}
var { builders: { breakParent, dedent, fill, group: group$1, indent: indent$1, join: join$1, line: line$1, softline: softline$1, hardline: hardline$1, literalline }, utils: { stripTrailingHardline: stripTrailingHardline$1 } } = public_exports;
var ignoreNext = false;
function print(path, opts, print2) {
  const node = path.node;
  if (!node) {
    return "";
  }
  if (ignoreNext && !isEmptyTextNode(node)) {
    ignoreNext = false;
    return [
      opts.originalText.slice(opts.locStart(node), opts.locEnd(node)).split("\n").map((lineContent, i2) => i2 == 0 ? [lineContent] : [literalline, lineContent]).flat()
    ];
  }
  if (typeof node === "string") {
    return node;
  }
  switch (node.type) {
    case "root": {
      return [stripTrailingHardline$1(path.map(print2, "children")), hardline$1];
    }
    case "text": {
      const rawText = getUnencodedText(node);
      if (isEmptyTextNode(node)) {
        const hasWhiteSpace = rawText.trim().length < getUnencodedText(node).length;
        const hasOneOrMoreNewlines = /\n/.test(getUnencodedText(node));
        const hasTwoOrMoreNewlines = /\n\r?\s*\n\r?/.test(getUnencodedText(node));
        if (hasTwoOrMoreNewlines) {
          return [hardline$1, hardline$1];
        }
        if (hasOneOrMoreNewlines) {
          return hardline$1;
        }
        if (hasWhiteSpace) {
          return line$1;
        }
        return "";
      }
      return fill(splitTextToDocs(node));
    }
    case "component":
    case "fragment":
    case "custom-element":
    case "element": {
      let isEmpty;
      if (!node.children) {
        isEmpty = true;
      } else {
        isEmpty = node.children.every((child) => isEmptyTextNode(child));
      }
      const isSelfClosingTag = isEmpty && (node.type === "component" || selfClosingTags.includes(node.name) || hasSetDirectives(node));
      const isSingleLinePerAttribute = opts.singleAttributePerLine && node.attributes.length > 1;
      const attributeLine = isSingleLinePerAttribute ? breakParent : "";
      const attributes = join$1(attributeLine, path.map(print2, "attributes"));
      if (isSelfClosingTag) {
        return group$1(["<", node.name, indent$1(attributes), line$1, `/>`]);
      }
      if (node.children) {
        const children = node.children;
        const firstChild = children[0];
        const lastChild = children[children.length - 1];
        let noHugSeparatorStart = softline$1;
        let noHugSeparatorEnd = softline$1;
        const hugStart = shouldHugStart(node, opts);
        const hugEnd = shouldHugEnd(node, opts);
        let body;
        if (isEmpty) {
          body = isInlineElement(path, opts, node) && node.children.length && isTextNodeStartingWithWhitespace(node.children[0]) && !isPreTagContent(path) ? () => line$1 : () => softline$1;
        } else if (isPreTagContent(path)) {
          body = () => printRaw(node);
        } else if (isInlineElement(path, opts, node) && !isPreTagContent(path)) {
          body = () => path.map(print2, "children");
        } else {
          body = () => path.map(print2, "children");
        }
        const openingTag = [
          "<",
          node.name,
          indent$1(group$1([
            attributes,
            hugStart ? "" : !isPreTagContent(path) && !opts.bracketSameLine ? dedent(softline$1) : ""
          ]))
        ];
        if (hugStart && hugEnd) {
          const huggedContent = [
            isSingleLinePerAttribute ? hardline$1 : softline$1,
            group$1([">", body(), `</${node.name}`])
          ];
          const omitSoftlineBeforeClosingTag = isEmpty || canOmitSoftlineBeforeClosingTag(path, opts);
          return group$1([
            ...openingTag,
            isEmpty ? group$1(huggedContent) : group$1(indent$1(huggedContent)),
            omitSoftlineBeforeClosingTag ? "" : softline$1,
            ">"
          ]);
        }
        if (isPreTagContent(path)) {
          noHugSeparatorStart = "";
          noHugSeparatorEnd = "";
        } else {
          let didSetEndSeparator = false;
          if (!hugStart && firstChild && isTextNode(firstChild)) {
            if (isTextNodeStartingWithLinebreak(firstChild) && firstChild !== lastChild && (!isInlineElement(path, opts, node) || isTextNodeEndingWithWhitespace(lastChild))) {
              noHugSeparatorStart = hardline$1;
              noHugSeparatorEnd = hardline$1;
              didSetEndSeparator = true;
            } else if (isInlineElement(path, opts, node)) {
              noHugSeparatorStart = line$1;
            }
            trimTextNodeLeft(firstChild);
          }
          if (!hugEnd && lastChild && isTextNode(lastChild)) {
            if (isInlineElement(path, opts, node) && !didSetEndSeparator) {
              noHugSeparatorEnd = line$1;
            }
            trimTextNodeRight(lastChild);
          }
        }
        if (hugStart) {
          return group$1([
            ...openingTag,
            indent$1([softline$1, group$1([">", body()])]),
            noHugSeparatorEnd,
            `</${node.name}>`
          ]);
        }
        if (hugEnd) {
          return group$1([
            ...openingTag,
            ">",
            indent$1([noHugSeparatorStart, group$1([body(), `</${node.name}`])]),
            canOmitSoftlineBeforeClosingTag(path, opts) ? "" : softline$1,
            ">"
          ]);
        }
        if (isEmpty) {
          return group$1([...openingTag, ">", body(), `</${node.name}>`]);
        }
        return group$1([
          ...openingTag,
          ">",
          indent$1([noHugSeparatorStart, body()]),
          noHugSeparatorEnd,
          `</${node.name}>`
        ]);
      }
      return "";
    }
    case "attribute": {
      const name = node.name.trim();
      switch (node.kind) {
        case "empty":
          return [line$1, name];
        case "expression":
          return "";
        case "quoted":
          let value = node.value;
          if (node.name === "class") {
            value = printClassNames(value);
          }
          const unescapedValue = value.replace(/&apos;/g, "'").replace(/&quot;/g, '"');
          const { escaped, quote, regex } = getPreferredQuote(unescapedValue, opts.jsxSingleQuote ? "'" : '"');
          const result = unescapedValue.replace(regex, escaped);
          return [line$1, name, "=", quote, result, quote];
        case "shorthand":
          return [line$1, "{", name, "}"];
        case "spread":
          return [line$1, "{...", name, "}"];
        case "template-literal":
          return [line$1, name, "=", "`", node.value, "`"];
      }
      return "";
    }
    case "doctype": {
      return ["<!doctype html>", hardline$1];
    }
    case "comment":
      if (isIgnoreDirective(node)) {
        ignoreNext = true;
      }
      const nextNode = getNextNode(path);
      let trailingLine = "";
      if (nextNode && isTagLikeNode(nextNode)) {
        trailingLine = hardline$1;
      }
      return ["<!--", getUnencodedText(node), "-->", trailingLine];
    default: {
      throw new Error(`Unhandled node type "${node.type}"!`);
    }
  }
}
function splitTextToDocs(node) {
  const text = getUnencodedText(node);
  const textLines = text.split(/[\t\n\f\r ]+/);
  let docs = join$1(line$1, textLines).filter((doc) => doc !== "");
  if (startsWithLinebreak(text)) {
    docs[0] = hardline$1;
  }
  if (startsWithLinebreak(text, 2)) {
    docs = [hardline$1, ...docs];
  }
  if (endsWithLinebreak(text)) {
    docs[docs.length - 1] = hardline$1;
  }
  if (endsWithLinebreak(text, 2)) {
    docs = [...docs, hardline$1];
  }
  return docs;
}
var { builders: { group, indent, join, line, softline, hardline, lineSuffixBoundary }, utils: { stripTrailingHardline, mapDoc } } = public_exports;
var supportedStyleLangValues = ["css", "scss", "sass", "less"];
var embed = ((path, options2) => {
  const parserOption = options2;
  return async (textToDoc, print2) => {
    const node = path.node;
    if (!node)
      return void 0;
    if (node.type === "expression") {
      const jsxNode = makeNodeJSXCompatible(node);
      const textContent = printRaw(jsxNode);
      let content;
      content = await wrapParserTryCatch(textToDoc, textContent, {
        ...options2,
        parser: "astroExpressionParser"
      });
      content = stripTrailingHardline(content);
      const strings = [];
      mapDoc(content, (doc) => {
        if (typeof doc === "string") {
          strings.push(doc);
        }
      });
      if (strings.every((value) => value.startsWith("//"))) {
        return group(["{", content, softline, lineSuffixBoundary, "}"]);
      }
      const astroDoc = mapDoc(content, (doc) => {
        if (typeof doc === "string") {
          doc = doc.replaceAll(openingBracketReplace, "{");
          doc = doc.replaceAll(closingBracketReplace, "}");
          doc = doc.replaceAll(atSignReplace, "@");
          doc = doc.replaceAll(dotReplace, ".");
          doc = doc.replaceAll(interrogationReplace, "?");
        }
        return doc;
      });
      return group(["{", indent([softline, astroDoc]), softline, lineSuffixBoundary, "}"]);
    }
    if (node.type === "attribute" && node.kind === "expression") {
      const value = node.value.trim();
      const name = node.name.trim();
      const attrNodeValue = await wrapParserTryCatch(textToDoc, value, {
        ...options2,
        parser: "astroExpressionParser"
      });
      if (name === value && options2.astroAllowShorthand) {
        return [line, "{", attrNodeValue, "}"];
      }
      return [line, name, "=", "{", attrNodeValue, "}"];
    }
    if (node.type === "attribute" && node.kind === "spread") {
      const spreadContent = await wrapParserTryCatch(textToDoc, node.name, {
        ...options2,
        parser: "astroExpressionParser"
      });
      return [line, "{...", spreadContent, "}"];
    }
    if (node.type === "frontmatter") {
      if (options2.astroSkipFrontmatter) {
        return [group(["---", node.value, "---", hardline]), hardline];
      }
      const frontmatterContent = await wrapParserTryCatch(textToDoc, node.value, {
        ...options2,
        parser: "babel-ts"
      });
      return [group(["---", hardline, frontmatterContent, hardline, "---", hardline]), hardline];
    }
    if (node.type === "element" && node.name === "script" && node.children.length) {
      const typeAttribute = node.attributes.find((attr) => attr.name === "type")?.value;
      let parser = "babel-ts";
      if (typeAttribute) {
        parser = inferParserByTypeAttribute(typeAttribute);
      }
      const scriptContent = printRaw(node);
      let formattedScript = await wrapParserTryCatch(textToDoc, scriptContent, {
        ...options2,
        parser
      });
      formattedScript = stripTrailingHardline(formattedScript);
      const isEmpty = /^\s*$/.test(scriptContent);
      const attributes = path.map(print2, "attributes");
      const openingTag = group(["<script", indent(group(attributes)), softline, ">"]);
      return [
        openingTag,
        indent([isEmpty ? "" : hardline, formattedScript]),
        isEmpty ? "" : hardline,
        "</script>"
      ];
    }
    if (node.type === "element" && node.name === "style") {
      const content = printRaw(node);
      let parserLang = "css";
      if (node.attributes) {
        const langAttribute = node.attributes.filter((x) => x.name === "lang");
        if (langAttribute.length) {
          const styleLang = langAttribute[0].value.toLowerCase();
          parserLang = supportedStyleLangValues.includes(styleLang) ? styleLang : void 0;
        }
      }
      return await embedStyle(parserLang, content, path, print2, textToDoc, parserOption);
    }
    return void 0;
  };
});
async function wrapParserTryCatch(cb, text, options2) {
  try {
    return await cb(text, options2);
  } catch (e) {
    process.env.PRETTIER_DEBUG = "true";
    throw e;
  }
}
function makeNodeJSXCompatible(node) {
  const newNode = { ...node };
  const childBundle = [];
  let childBundleIndex = 0;
  if (isNodeWithChildren(newNode)) {
    newNode.children = newNode.children.reduce((result, child, index) => {
      const previousChildren = newNode.children[index - 1];
      const nextChildren = newNode.children[index + 1];
      if (isTagLikeNode(child)) {
        child.attributes = child.attributes.map(makeAttributeJSXCompatible);
        if (!childBundle[childBundleIndex]) {
          childBundle[childBundleIndex] = [];
        }
        if (isNodeWithChildren(child)) {
          child = makeNodeJSXCompatible(child);
        }
        if ((!previousChildren || isTextNode(previousChildren)) && nextChildren && isTagLikeNode(nextChildren)) {
          childBundle[childBundleIndex].push(child);
          return result;
        }
        if (previousChildren && isTagLikeNode(previousChildren) && nextChildren && isTagLikeNode(nextChildren)) {
          childBundle[childBundleIndex].push(child);
          return result;
        }
        if ((!nextChildren || isTextNode(nextChildren)) && childBundle[childBundleIndex].length > 0) {
          childBundle[childBundleIndex].push(child);
          const parentNode = {
            type: "fragment",
            name: "",
            attributes: [],
            children: childBundle[childBundleIndex]
          };
          childBundleIndex += 1;
          result.push(parentNode);
          return result;
        }
      } else {
        childBundleIndex += 1;
      }
      result.push(child);
      return result;
    }, []);
  }
  return newNode;
  function makeAttributeJSXCompatible(attr) {
    if (attr.kind === "shorthand") {
      attr.kind = "empty";
      attr.name = openingBracketReplace + attr.name + closingBracketReplace;
    }
    if (attr.kind !== "spread") {
      if (attr.name.includes("@")) {
        attr.name = attr.name.replaceAll("@", atSignReplace);
      }
      if (attr.name.includes(".")) {
        attr.name = attr.name.replaceAll(".", dotReplace);
      }
      if (attr.name.includes("?")) {
        attr.name = attr.name.replaceAll("?", interrogationReplace);
      }
    }
    return attr;
  }
}
async function embedStyle(lang, content, path, print2, textToDoc, options2) {
  const isEmpty = /^\s*$/.test(content);
  switch (lang) {
    case "less":
    case "css":
    case "scss": {
      let formattedStyles = await wrapParserTryCatch(textToDoc, content, {
        ...options2,
        parser: lang
      });
      formattedStyles = stripTrailingHardline(formattedStyles);
      const attributes = path.map(print2, "attributes");
      const openingTag = group(["<style", indent(group(attributes)), softline, ">"]);
      return [
        openingTag,
        indent([isEmpty ? "" : hardline, formattedStyles]),
        isEmpty ? "" : hardline,
        "</style>"
      ];
    }
    case "sass": {
      const lineEnding = options2?.endOfLine?.toUpperCase() === "CRLF" ? "CRLF" : "LF";
      const sassOptions = {
        tabSize: options2.tabWidth,
        insertSpaces: !options2.useTabs,
        lineEnding
      };
      const { result: raw } = manualDedent(content);
      const formattedSassIndented = import_sass_formatter.SassFormatter.Format(raw, sassOptions).trim();
      const formattedSass = join(hardline, formattedSassIndented.split("\n"));
      const attributes = path.map(print2, "attributes");
      const openingTag = group(["<style", indent(group(attributes)), softline, ">"]);
      return [
        openingTag,
        indent([isEmpty ? "" : hardline, formattedSass]),
        isEmpty ? "" : hardline,
        "</style>"
      ];
    }
    case void 0: {
      const node = path.getNode();
      if (node) {
        return Buffer.from(options2.originalText).subarray(options2.locStart(node), options2.locEnd(node)).toString();
      }
      return void 0;
    }
  }
}
var babelParser = Oa["babel-ts"];
var languages = [
  {
    name: "astro",
    parsers: ["astro"],
    extensions: [".astro"],
    vscodeLanguageIds: ["astro"]
  }
];
var parsers = {
  astro: {
    parse: (source) => w2(source, { position: true }).ast,
    astFormat: "astro",
    locStart: (node) => node.position.start.offset,
    locEnd: (node) => node.position.end.offset
  },
  astroExpressionParser: {
    ...babelParser,
    preprocess(text) {
      return `<>{${text}
}</>`;
    },
    parse(text, opts) {
      const ast = babelParser.parse(text, opts);
      return {
        ...ast,
        program: ast.program.body[0].expression.children[0].expression
      };
    }
  }
};
var printers = {
  astro: {
    print,
    embed
  }
};
var defaultOptions = {
  tabWidth: 2
};
export {
  defaultOptions,
  languages,
  options,
  parsers,
  printers
};
