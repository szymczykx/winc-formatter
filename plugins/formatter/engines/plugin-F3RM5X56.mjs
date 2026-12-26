import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  require_babel
} from "./chunk-IDJHGHJT.mjs";
import {
  require_prettier
} from "./chunk-G4TE56TF.mjs";
import {
  require_doc
} from "./chunk-GBKEEOLI.mjs";
import {
  __commonJS
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/template-format-core/dist/html/raw-regions.js
var require_raw_regions = __commonJS({
  "node_modules/template-format-core/dist/html/raw-regions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createHtmlBoundaryScanner = createHtmlBoundaryScanner;
    exports.discoverProtectedRegions = discoverProtectedRegions;
    var protectedTags = /* @__PURE__ */ new Set([
      "script",
      "style",
      "textarea",
      "title",
      "pre",
      "xmp",
      "iframe",
      "noembed",
      "noframes",
      "noscript",
      "plaintext",
      "svg",
      "math"
    ]);
    var space = /[\t\n\f\r ]/;
    function createHtmlBoundaryScanner(source, templateSpans = []) {
      let previous = 0;
      for (const span of templateSpans) {
        if (!Number.isInteger(span.start) || !Number.isInteger(span.end) || span.start < previous || span.end <= span.start || span.end > source.length) {
          throw new TypeError("Invalid template source span");
        }
        previous = span.end;
      }
      function templateEnd(position) {
        let low = 0, high = templateSpans.length;
        while (low < high) {
          const middle = low + high >>> 1;
          if (templateSpans[middle].end <= position)
            low = middle + 1;
          else
            high = middle;
        }
        const span = templateSpans[low];
        return span && span.start <= position ? span.end : position;
      }
      function tagEnd(position) {
        let quote;
        let state = "beforeName";
        for (let index = position; index < source.length; index += 1) {
          const end = templateEnd(index);
          if (end > index) {
            if (!quote && state === "beforeValue")
              state = "unquoted";
            index = end - 1;
            continue;
          }
          const char = source[index];
          if (quote) {
            if (char === quote) {
              quote = void 0;
              state = "afterValue";
            }
          } else if (char === ">") {
            return { end: index + 1, selfClosing: state === "selfClosing" };
          } else {
            switch (state) {
              case "beforeValue":
                if (space.test(char))
                  break;
                if (char === '"' || char === "'")
                  quote = char;
                else
                  state = "unquoted";
                break;
              case "unquoted":
                if (space.test(char))
                  state = "beforeName";
                break;
              case "name":
              case "afterName":
                if (char === "=")
                  state = "beforeValue";
                else if (char === "/")
                  state = "selfClosing";
                else if (space.test(char))
                  state = "afterName";
                else
                  state = "name";
                break;
              case "beforeName":
              case "afterValue":
              case "selfClosing":
                state = char === "/" ? "selfClosing" : space.test(char) ? "beforeName" : "name";
                break;
            }
          }
        }
        return void 0;
      }
      function rawClose(tag, start) {
        tag = tag.toLowerCase();
        if (!protectedTags.has(tag))
          return void 0;
        const candidates = new RegExp(`<!--|-->|</?${tag}(?=[\\t\\n\\f\\r />])`, "gi");
        candidates.lastIndex = start;
        let state = "data";
        let escaped = false;
        for (let match; match = candidates.exec(source); ) {
          const token = match[0].toLowerCase();
          if (tag === "script") {
            if (token === "<!--" && state === "data") {
              state = "escaped";
              escaped = true;
            } else if (token === "-->" && state !== "data")
              state = "data";
            else if (token === "<script" && state === "escaped")
              state = "double";
            else if (token === "</script" && state === "double") {
              state = "escaped";
              continue;
            }
            if (token === "<!--")
              candidates.lastIndex = match.index + 2;
          }
          if (token === `</${tag}`) {
            const close = tagEnd(match.index + token.length);
            if (!close)
              return void 0;
            return { start: match.index, end: close.end, escaped };
          }
        }
        return void 0;
      }
      function commentEnd(start) {
        const close = /--!?>|(?<=<!--)>|(?<=<!---)>/g;
        close.lastIndex = start + 4;
        const match = close.exec(source);
        return match ? match.index + match[0].length : void 0;
      }
      function declarationEnd(start) {
        const terminator = source.startsWith("<?", start) ? "?>" : ">";
        const close = source.indexOf(terminator, start + 2);
        return close < 0 ? void 0 : close + terminator.length;
      }
      function isDeclaration(start) {
        return source.startsWith("<!", start) || /^<\?[A-Za-z][\w:.-]*(?=[\t\n\f\r ]|\?>)/.test(source.slice(start));
      }
      function containerClose(tag, position) {
        let depth = 1;
        while (position < source.length) {
          const start = source.indexOf("<", position);
          if (start === -1)
            return void 0;
          const end = templateEnd(start);
          if (end > start) {
            position = end;
            continue;
          }
          if (source.startsWith("<!--", start)) {
            position = commentEnd(start) ?? source.length;
            continue;
          }
          if (source.startsWith("<![CDATA[", start)) {
            const close = source.indexOf("]]>", start + 9);
            position = close < 0 ? source.length : close + 3;
            continue;
          }
          if (isDeclaration(start)) {
            position = declarationEnd(start) ?? source.length;
            continue;
          }
          const name = source.slice(start).match(/^<\/?([A-Za-z][^\t\n\f\r />]*)/);
          if (!name) {
            position = start + 1;
            continue;
          }
          const nested = name[1].toLowerCase();
          const boundary = tagEnd(start + name[0].length);
          if (!boundary)
            return void 0;
          position = boundary.end;
          if (nested === tag) {
            if (source[start + 1] === "/") {
              if (--depth === 0)
                return { start, end: position, escaped: false };
            } else if (tag === "pre" || !boundary.selfClosing)
              depth += 1;
          } else if (source[start + 1] !== "/" && protectedTags.has(nested) && !["pre", "svg", "math"].includes(nested)) {
            position = rawClose(nested, position)?.end ?? source.length;
          }
        }
        return void 0;
      }
      return { templateEnd, tagEnd, rawClose, commentEnd, declarationEnd, isDeclaration, containerClose };
    }
    function discoverProtectedRegions(source, templateSpans) {
      const regions = [];
      const { templateEnd, tagEnd, rawClose, commentEnd, declarationEnd, isDeclaration, containerClose } = createHtmlBoundaryScanner(source, templateSpans);
      let position = 0;
      while (position < source.length) {
        const start = source.indexOf("<", position);
        if (start === -1)
          break;
        const end = templateEnd(start);
        if (end > start) {
          position = end;
          continue;
        }
        if (source.startsWith("<!--", start)) {
          const end2 = commentEnd(start);
          position = end2 ?? source.length;
          regions.push({ start, end: position, terminal: end2 === void 0 });
          continue;
        }
        if (isDeclaration(start)) {
          position = declarationEnd(start) ?? source.length;
          continue;
        }
        const name = source.slice(start).match(/^<\/?([A-Za-z][^\t\n\f\r />]*)/);
        if (!name) {
          position = start + 1;
          continue;
        }
        const tag = name[1].toLowerCase();
        const opening = tagEnd(start + name[0].length);
        const openEnd = opening?.end ?? source.length;
        position = openEnd;
        if (source[start + 1] === "/" || !protectedTags.has(tag))
          continue;
        const attrsText = source.slice(start + name[0].length, openEnd - 1);
        const close = (tag === "svg" || tag === "math") && opening?.selfClosing ? { start: openEnd, end: openEnd, escaped: false } : tag === "plaintext" ? void 0 : ["pre", "svg", "math"].includes(tag) ? containerClose(tag, openEnd) : rawClose(tag, openEnd);
        position = close?.end ?? source.length;
        regions.push({
          start,
          end: position,
          tag,
          openEnd,
          closeStart: close?.start,
          attrsText,
          terminal: !close,
          embeddable: (tag === "script" || tag === "style") && Boolean(close) && !close?.escaped && !opening?.selfClosing && new RegExp(`^</${tag}[\\t\\n\\f\\r ]*>$`, "i").test(source.slice(close?.start, close?.end))
        });
      }
      for (let index = 0; index + 1 < regions.length; index += 1) {
        const current = regions[index];
        const next = regions[index + 1];
        if (/^<!--\s*prettier-ignore\s*-->$/.test(source.slice(current.start, current.end)) && !source.slice(current.end, next.start).trim())
          next.embeddable = false;
      }
      return regions;
    }
  }
});

// node_modules/template-format-core/dist/source.js
var require_source = __commonJS({
  "node_modules/template-format-core/dist/source.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.normalizeInput = normalizeInput;
    exports.locStart = locStart;
    exports.locEnd = locEnd;
    exports.withRange = withRange;
    exports.withOptionalRange = withOptionalRange;
    function normalizeInput(text) {
      return text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
    }
    function locStart(node) {
      const range = node?.range;
      return Array.isArray(range) ? range[0] : 0;
    }
    function locEnd(node) {
      const range = node?.range;
      return Array.isArray(range) ? range[1] : 0;
    }
    function withRange(node, start, end) {
      Object.defineProperty(node, "range", {
        value: [start, end],
        enumerable: false,
        configurable: true
      });
      return node;
    }
    function withOptionalRange(node, start, end) {
      return typeof start === "number" && typeof end === "number" ? withRange(node, start, end) : node;
    }
  }
});

// node_modules/template-format-core/dist/html/tags.js
var require_tags = __commonJS({
  "node_modules/template-format-core/dist/html/tags.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.inlineContentElements = exports.trimmableRawTextElements = exports.whitespaceSensitiveRawTextElements = exports.rawTextElements = exports.voidElements = void 0;
    exports.voidElements = /* @__PURE__ */ new Set([
      "area",
      "base",
      "br",
      "col",
      "embed",
      "hr",
      "img",
      "input",
      "keygen",
      "link",
      "meta",
      "param",
      "source",
      "track",
      "wbr"
    ]);
    exports.rawTextElements = /* @__PURE__ */ new Set(["script", "style", "textarea", "pre"]);
    exports.whitespaceSensitiveRawTextElements = /* @__PURE__ */ new Set(["textarea", "pre"]);
    exports.trimmableRawTextElements = /* @__PURE__ */ new Set(["script", "style"]);
    exports.inlineContentElements = /* @__PURE__ */ new Set([
      "a",
      "abbr",
      "b",
      "bdi",
      "bdo",
      "button",
      "cite",
      "code",
      "em",
      "i",
      "label",
      "p",
      "small",
      "span",
      "strong",
      "sub",
      "sup",
      "time"
    ]);
  }
});

// node_modules/template-format-core/dist/text/whitespace.js
var require_whitespace = __commonJS({
  "node_modules/template-format-core/dist/text/whitespace.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.whitespace = void 0;
    exports.trimHtmlWhitespace = trimHtmlWhitespace;
    exports.normalizeInlineText = normalizeInlineText;
    exports.trimSurroundingBlankLines = trimSurroundingBlankLines;
    exports.stripCommonIndent = stripCommonIndent;
    exports.whitespace = /\s/;
    function trimHtmlWhitespace(value) {
      let start = 0;
      let end = value.length;
      while (start < end && "	\n\f\r ".includes(value[start]))
        start += 1;
      while (end > start && "	\n\f\r ".includes(value[end - 1]))
        end -= 1;
      return value.slice(start, end);
    }
    function normalizeInlineText(value) {
      return value.replace(/[\t\n\f\r ]+/g, " ").replace(/^ | $/g, "");
    }
    function trimSurroundingBlankLines(lines) {
      const trimmedLines = lines.slice();
      while (trimmedLines.length > 0 && trimmedLines[0].trim() === "") {
        trimmedLines.shift();
      }
      while (trimmedLines.length > 0 && trimmedLines[trimmedLines.length - 1].trim() === "") {
        trimmedLines.pop();
      }
      return trimmedLines;
    }
    function stripCommonIndent(lines, startIndex = 0) {
      const indentLines = lines.slice(startIndex).filter((line) => line.trim().length > 0);
      const commonIndent = indentLines.reduce((min, line) => {
        const indentLength = (line.match(/^[ \t]*/) || [""])[0].length;
        return Math.min(min, indentLength);
      }, Number.MAX_SAFE_INTEGER);
      const normalizedIndent = Number.isFinite(commonIndent) ? commonIndent : 0;
      return lines.map((line, index) => {
        if (index < startIndex || line.trim() === "") {
          return line.replace(/[ \t]+$/, "");
        }
        const indentLength = (line.match(/^[ \t]*/) || [""])[0].length;
        return line.slice(Math.min(indentLength, normalizedIndent)).replace(/[ \t]+$/, "");
      });
    }
  }
});

// node_modules/template-format-core/dist/template/expression.js
var require_expression = __commonJS({
  "node_modules/template-format-core/dist/template/expression.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseTemplateExpression = parseTemplateExpression;
    exports.normalizeTemplateExpression = normalizeTemplateExpression;
    exports.tokenizeTemplateExpression = tokenizeTemplateExpression;
    exports.isTemplateExpressionQuoteStart = isTemplateExpressionQuoteStart;
    exports.splitTemplateParams = splitTemplateParams;
    exports.formatTemplateHashPair = formatTemplateHashPair;
    var whitespace_1 = require_whitespace();
    function parseTemplateExpression(content) {
      const normalized = normalizeTemplateExpression(content);
      const { expression, blockParams } = extractBlockParams(normalized);
      const tokens = tokenizeTemplateExpression(expression);
      const path = tokens.shift() || "";
      const { params, hash } = splitTemplateParams(tokens);
      const parsed = {
        path,
        params,
        hash
      };
      if (blockParams.length > 0) {
        parsed.blockParams = blockParams;
      }
      return parsed;
    }
    function normalizeTemplateExpression(content) {
      const joined = tokenizeTemplateExpression(content.trim()).join(" ");
      let result = "";
      let quote = null;
      let bracketDepth = 0;
      for (let index = 0; index < joined.length; index += 1) {
        const char = joined[index];
        if (quote) {
          result += char;
          if (char === "\\" && index + 1 < joined.length)
            result += joined[++index];
          else if (char === quote)
            quote = null;
          continue;
        }
        if ((char === '"' || char === "'" || char === "`") && isTemplateExpressionQuoteStart(joined, index)) {
          quote = char;
        }
        if (char === "[")
          bracketDepth += 1;
        if (char === "]")
          bracketDepth = Math.max(0, bracketDepth - 1);
        if (bracketDepth === 0 && char === ")")
          result = result.trimEnd();
        result += char;
        if (bracketDepth === 0 && char === "(") {
          while (index + 1 < joined.length && whitespace_1.whitespace.test(joined[index + 1]))
            index += 1;
        }
      }
      return result;
    }
    function tokenizeTemplateExpression(content) {
      const tokens = [];
      let current = "";
      let quote = null;
      let parenDepth = 0;
      let bracketDepth = 0;
      let braceDepth = 0;
      for (let i = 0; i < content.length; i += 1) {
        const char = content[i];
        if (quote) {
          current += char;
          if (char === "\\" && i + 1 < content.length) {
            i += 1;
            current += content[i];
            continue;
          }
          if (char === quote) {
            quote = null;
          }
          continue;
        }
        if ((char === '"' || char === "'" || char === "`") && isTemplateExpressionQuoteStart(content, i)) {
          current += char;
          quote = char;
          continue;
        }
        if (char === "(") {
          parenDepth += 1;
          current += char;
          continue;
        }
        if (char === ")") {
          parenDepth = Math.max(parenDepth - 1, 0);
          current += char;
          continue;
        }
        if (char === "[") {
          bracketDepth += 1;
          current += char;
          continue;
        }
        if (char === "]") {
          bracketDepth = Math.max(bracketDepth - 1, 0);
          current += char;
          continue;
        }
        if (char === "{") {
          braceDepth += 1;
          current += char;
          continue;
        }
        if (char === "}") {
          braceDepth = Math.max(braceDepth - 1, 0);
          current += char;
          continue;
        }
        if (whitespace_1.whitespace.test(char) && parenDepth === 0 && bracketDepth === 0 && braceDepth === 0) {
          if (current) {
            tokens.push(current);
            current = "";
          }
          continue;
        }
        current += char;
      }
      if (current) {
        tokens.push(current);
      }
      return tokens;
    }
    function isTemplateExpressionQuoteStart(text, position, expressionStart = 0) {
      if (position <= expressionStart) {
        return true;
      }
      const previous = text[position - 1];
      return !previous || whitespace_1.whitespace.test(previous) || /[([{=,:~|+*/%!?<>.&-]/.test(previous);
    }
    function splitTemplateParams(tokens) {
      const params = [];
      const hash = [];
      for (let index = 0; index < tokens.length; index += 1) {
        const token = tokens[index];
        const eqIndex = token.indexOf("=");
        const key = eqIndex > 0 ? token.slice(0, eqIndex) : "";
        if (eqIndex > 0 && isHashKey(key)) {
          let value = token.slice(eqIndex + 1);
          if (value === "" && index + 1 < tokens.length) {
            value = tokens[index + 1];
            index += 1;
          }
          hash.push({ key, value });
          continue;
        }
        if (isHashKey(token) && tokens[index + 1] === "=" && index + 2 < tokens.length) {
          hash.push({ key: token, value: tokens[index + 2] });
          index += 2;
          continue;
        }
        params.push(token);
      }
      return { params, hash };
    }
    function formatTemplateHashPair(pair) {
      return `${pair.key}=${pair.value}`;
    }
    function extractBlockParams(content) {
      const tokens = tokenizeTemplateExpression(content);
      const index = tokens.lastIndexOf("as");
      if (index > 0) {
        const match = /^\|([^|]*)\|$/.exec(tokens.slice(index + 1).join(" "));
        if (match) {
          return { expression: tokens.slice(0, index).join(" "), blockParams: match[1].split(/\s+/).filter(Boolean) };
        }
      }
      return { expression: content, blockParams: [] };
    }
    function isHashKey(value) {
      return /^[A-Za-z_@][A-Za-z0-9_@.:-]*$/.test(value);
    }
  }
});

// node_modules/template-format-core/dist/template/dialect.js
var require_dialect = __commonJS({
  "node_modules/template-format-core/dist/template/dialect.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/template-format-core/dist/embedding/placeholders.js
var require_placeholders = __commonJS({
  "node_modules/template-format-core/dist/embedding/placeholders.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createPlaceholderPlan = createPlaceholderPlan;
    function createPlaceholderPlan(text, tokens) {
      let previous = 0;
      for (const token of tokens) {
        if (!Number.isInteger(token.start) || !Number.isInteger(token.end) || token.start < previous || token.end <= token.start || token.end > text.length)
          return null;
        previous = token.end;
      }
      const reserved = (text + tokens.map(({ replacement }) => replacement).join("")).toLowerCase();
      const usedSalts = new Set([...reserved.matchAll(/m(\d+)_/g)].map((match) => match[1]));
      let salt = 0;
      while (usedSalts.has(String(salt))) {
        salt += 1;
      }
      const restore = /* @__PURE__ */ new Map();
      const parts = [];
      let position = 0;
      for (const [index, token] of tokens.entries()) {
        const replacement = token.replacement;
        const prefix = `m${salt}_${index.toString(36)}-`;
        const placeholder = `${prefix}${"x".repeat(Math.max(replacement.length - prefix.length - 1, 0))}z`;
        parts.push(text.slice(position, token.start), placeholder);
        restore.set(placeholder, replacement);
        position = token.end;
      }
      parts.push(text.slice(position));
      return { text: parts.join(""), restore };
    }
  }
});

// node_modules/template-format-core/dist/html/embedded-language.js
var require_embedded_language = __commonJS({
  "node_modules/template-format-core/dist/html/embedded-language.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.normalizeAttributeValue = normalizeAttributeValue;
    exports.resolveEmbeddedLanguage = resolveEmbeddedLanguage;
    exports.parseRawTextAttributes = parseRawTextAttributes;
    var whitespace_1 = require_whitespace();
    var JS_SCRIPT_TYPES = /* @__PURE__ */ new Set(["", "text/javascript", "application/javascript", "module", "text/babel", "application/ecmascript"]);
    function normalizeAttributeValue(value) {
      return (0, whitespace_1.trimHtmlWhitespace)(value).toLowerCase();
    }
    function resolveEmbeddedLanguage(tag, attrsText) {
      const attributes = typeof attrsText === "string" ? parseRawTextAttributes(attrsText) : attrsText;
      if (!attributes) {
        return null;
      }
      if (["type", "lang", "language", "data-type"].some((name) => attributes.get(name) === null))
        return null;
      const rawType = attributes.get("type") ?? void 0;
      const language = attributes.get("language") ?? "";
      const type = rawType === void 0 && tag === "script" && language !== "" ? `text/${language.toLowerCase()}` : normalizeAttributeValue(rawType ?? "");
      const lang = normalizeAttributeValue(attributes.get("lang") ?? "");
      if (rawType !== void 0 && rawType !== "" && type === "")
        return null;
      if (tag === "style") {
        return (!type || type === "text/css") && (!lang || lang === "css") ? { parser: "css" } : null;
      }
      if (attributes.has("src") || lang && !["js", "javascript"].includes(lang)) {
        return null;
      }
      if (!JS_SCRIPT_TYPES.has(type))
        return null;
      return { parser: "babel", sourceType: type === "module" || type === "text/babel" && attributes.get("data-type") === "module" ? "module" : "script" };
    }
    function parseRawTextAttributes(text) {
      const attributes = /* @__PURE__ */ new Map();
      let position = 0;
      while (position < text.length) {
        const whitespace = text.slice(position).match(/^[\t\n\f\r ]+/);
        if (!whitespace) {
          return null;
        }
        position += whitespace[0].length;
        if (position === text.length) {
          break;
        }
        const nameMatch = text.slice(position).match(/^[^\t\n\f\r =/<>"'`]+/);
        if (!nameMatch) {
          return null;
        }
        const name = nameMatch[0].toLowerCase();
        position += nameMatch[0].length;
        const afterName = position;
        position += text.slice(position).match(/^[\t\n\f\r ]*/)?.[0].length ?? 0;
        let value = "";
        if (text[position] === "=") {
          position += 1;
          position += text.slice(position).match(/^[\t\n\f\r ]*/)?.[0].length ?? 0;
          const quote = text[position];
          if (quote === '"' || quote === "'") {
            const end = text.indexOf(quote, position + 1);
            if (end === -1) {
              return null;
            }
            value = text.slice(position + 1, end);
            position = end + 1;
          } else {
            const valueMatch = text.slice(position).match(/^[^\t\n\f\r <>"'`=]+/);
            if (!valueMatch) {
              return null;
            }
            value = valueMatch[0];
            position += value.length;
          }
        } else {
          position = afterName;
        }
        if (!attributes.has(name)) {
          attributes.set(name, value);
        }
      }
      return attributes;
    }
  }
});

// node_modules/template-format-core/dist/index.js
var require_dist = __commonJS({
  "node_modules/template-format-core/dist/index.js"(exports) {
    "use strict";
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
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_source(), exports);
    __exportStar(require_tags(), exports);
    __exportStar(require_whitespace(), exports);
    __exportStar(require_expression(), exports);
    __exportStar(require_dialect(), exports);
    __exportStar(require_placeholders(), exports);
    __exportStar(require_embedded_language(), exports);
    __exportStar(require_raw_regions(), exports);
  }
});

// node_modules/prettier-plugin-nunjucks/dist/dialects/nunjucks/tokens.js
var require_tokens = __commonJS({
  "node_modules/prettier-plugin-nunjucks/dist/dialects/nunjucks/tokens.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.nunjucksDialect = void 0;
    var template_format_core_1 = require_dist();
    var blockStarters = /* @__PURE__ */ new Set([
      "if",
      "for",
      "asyncEach",
      "asyncAll",
      "block",
      "macro",
      "set",
      "filter",
      "call"
    ]);
    var rawBlockNames = /* @__PURE__ */ new Set(["raw", "verbatim"]);
    var endBlockAliases = /* @__PURE__ */ new Map([
      ["endeach", "asyncEach"],
      ["endall", "asyncAll"]
    ]);
    exports.nunjucksDialect = {
      name: "nunjucks",
      openDelimiter: "{{",
      closeDelimiter: "}}",
      parseToken: parseNunjucksToken,
      findNextOpen: findNextNunjucksOpen,
      isEscapedOpen: isEscapedNunjucksOpen,
      isDynamicElementStart: isDynamicNunjucksElementStart,
      consumeRawBlock: consumeNunjucksRawBlock,
      getBlockExpression: getNunjucksBlockExpression,
      getBlockPrefix: getNunjucksBlockPrefix,
      getTagDelimiters: getNunjucksTagDelimiters,
      getPrintedBlockPrefix: getPrintedNunjucksBlockPrefix,
      getPartialPrefix: getNunjucksPartialPrefix,
      getDecoratorPrefix: getNunjucksDecoratorPrefix,
      getElseKeyword: getNunjucksElseKeyword,
      getBlockClosePrefix: getNunjucksBlockClosePrefix,
      getLineCommentTag: getNunjucksLineCommentTag,
      getBlockCommentTag: getNunjucksBlockCommentTag,
      getBlockCommentMarkers: getNunjucksBlockCommentMarkers,
      shouldPreserveTokenVerbatim: shouldPreserveNunjucksTokenVerbatim,
      shouldPreserveUnclosedBlockRemainder: shouldPreserveUnclosedNunjucksBlockRemainder
    };
    function parseNunjucksToken(text, position) {
      if (text.startsWith("{{", position)) {
        return parseDelimitedNunjucksToken(text, position, "{{", "}}", "variable");
      }
      if (text.startsWith("{#", position)) {
        return parseDelimitedNunjucksToken(text, position, "{#", "#}", "comment");
      }
      if (text.startsWith("{%", position)) {
        return parseDelimitedNunjucksToken(text, position, "{%", "%}", "statement");
      }
      return {
        kind: "mustache",
        content: text[position] ?? "",
        rawContent: text[position] ?? "",
        rawInner: text[position] ?? "",
        start: position,
        end: Math.min(position + 1, text.length),
        triple: false,
        trimOpen: false,
        trimClose: false
      };
    }
    function parseDelimitedNunjucksToken(text, position, open, close, tagKind) {
      const contentStart = position + open.length;
      const closeIdx = findNunjucksClose(text, contentStart, close);
      const end = closeIdx >= 0 ? closeIdx + close.length : text.length;
      const rawContent = text.slice(contentStart, closeIdx >= 0 ? closeIdx : void 0);
      const rawInner = rawContent.trim();
      const trimOpen = rawContent.startsWith("-");
      const trimClose = rawContent.endsWith("-");
      const inner = rawContent.slice(trimOpen ? 1 : 0, trimClose ? -1 : void 0).trim();
      const baseToken = {
        rawContent,
        rawInner,
        start: position,
        end,
        // Internal marker: statement tags print with {% %}; variables print with {{ }}.
        triple: tagKind === "statement",
        trimOpen,
        trimClose
      };
      if (tagKind === "comment") {
        return { kind: "comment", content: inner, name: void 0, ...baseToken };
      }
      if (tagKind === "variable") {
        return { kind: "mustache", content: inner, name: void 0, ...baseToken };
      }
      const statementName = readStatementName(inner);
      if (statementName === "else") {
        return { kind: "else", content: "else", name: "else", branchKeyword: "else", ...baseToken };
      }
      if (statementName === "elif" || statementName === "elseif") {
        return {
          kind: "else",
          content: inner,
          name: statementName,
          specialForm: "elseIf",
          branchKeyword: statementName,
          ...baseToken
        };
      }
      const endName = readEndBlockName(statementName);
      if (endName) {
        return { kind: "blockEnd", content: inner, name: endName, ...baseToken };
      }
      if (blockStarters.has(statementName)) {
        return { kind: "blockStart", content: inner, name: statementName, ...baseToken };
      }
      return { kind: "mustache", content: inner, name: statementName || void 0, ...baseToken };
    }
    function findNunjucksClose(text, position, closeDelimiter) {
      let quote = null;
      let escaped = false;
      for (let index = position; index < text.length; index += 1) {
        const char = text[index];
        if (quote) {
          if (escaped) {
            escaped = false;
            continue;
          }
          if (char === "\\") {
            escaped = true;
            continue;
          }
          if (char === quote) {
            quote = null;
          }
          continue;
        }
        if ((char === '"' || char === "'" || char === "`") && (0, template_format_core_1.isTemplateExpressionQuoteStart)(text, index, position)) {
          quote = char;
          continue;
        }
        if (text.startsWith(closeDelimiter, index)) {
          return index;
        }
      }
      return -1;
    }
    function readStatementName(inner) {
      return inner.trim().split(/\s+/)[0] ?? "";
    }
    function readEndBlockName(statementName) {
      if (endBlockAliases.has(statementName)) {
        return endBlockAliases.get(statementName) ?? null;
      }
      if (!statementName.startsWith("end") || statementName.length <= 3) {
        return null;
      }
      return statementName.slice(3);
    }
    function isEscapedNunjucksOpen(text, position) {
      if (!text.startsWith("{{", position) && !text.startsWith("{%", position) && !text.startsWith("{#", position)) {
        return false;
      }
      let slashCount = 0;
      for (let index = position - 1; index >= 0 && text[index] === "\\"; index -= 1) {
        slashCount += 1;
      }
      return slashCount % 2 === 1;
    }
    function findNextNunjucksOpen(text, position) {
      let searchPos = position;
      while (searchPos < text.length) {
        const candidates = ["{{", "{%", "{#"].map((open) => text.indexOf(open, searchPos)).filter((index) => index !== -1).sort((left, right) => left - right);
        if (candidates.length === 0) {
          return -1;
        }
        const candidate = candidates[0];
        if (!isEscapedNunjucksOpen(text, candidate)) {
          return candidate;
        }
        searchPos = candidate + 2;
      }
      return -1;
    }
    function isDynamicNunjucksElementStart(text, position) {
      return text.startsWith("<{{", position) || text.startsWith("</{{", position);
    }
    function consumeNunjucksRawBlock(text, position) {
      if (!text.startsWith("{%", position)) {
        return null;
      }
      const token = parseNunjucksToken(text, position);
      const name = readStatementName(token.content);
      if (!rawBlockNames.has(name)) {
        return null;
      }
      const closePattern = new RegExp("\\{%\\s*-?\\s*end" + name + "\\s*-?\\s*%\\}");
      const closeMatch = closePattern.exec(text.slice(token.end));
      if (!closeMatch) {
        return text.length;
      }
      return token.end + closeMatch.index + closeMatch[0].length;
    }
    function getNunjucksBlockExpression(token) {
      return token.content.trim();
    }
    function getNunjucksBlockPrefix(_token) {
      return "#";
    }
    function getNunjucksTagDelimiters(statement) {
      return statement ? { open: "{%", close: "%}" } : { open: "{{", close: "}}" };
    }
    function getPrintedNunjucksBlockPrefix(_prefix) {
      return "";
    }
    function getNunjucksPartialPrefix() {
      return "";
    }
    function getNunjucksDecoratorPrefix() {
      return "";
    }
    function getNunjucksElseKeyword() {
      return "else";
    }
    function getNunjucksBlockClosePrefix(path) {
      if (path === "asyncEach") {
        return "endeach";
      }
      if (path === "asyncAll") {
        return "endall";
      }
      return "end" + path;
    }
    function getNunjucksLineCommentTag(value) {
      return "{# " + value + " #}";
    }
    function getNunjucksBlockCommentTag(value) {
      return "{# " + value + " #}";
    }
    function getNunjucksBlockCommentMarkers() {
      return {
        blockOpen: "{#",
        blockClose: "#}",
        inlineOpen: "{# ",
        inlineClose: " #}",
        emptyBlock: "{##}",
        emptyInline: "{#  #}"
      };
    }
    function shouldPreserveNunjucksTokenVerbatim(_token) {
      return false;
    }
    function shouldPreserveUnclosedNunjucksBlockRemainder(token) {
      return rawBlockNames.has(readStatementName(token.content));
    }
  }
});

// node_modules/prettier-plugin-nunjucks/dist/front-matter.js
var require_front_matter = __commonJS({
  "node_modules/prettier-plugin-nunjucks/dist/front-matter.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseFrontMatter = parseFrontMatter;
    var delimiterLength = 3;
    function parseFrontMatter(text) {
      const start = text.startsWith("\uFEFF") ? 1 : 0;
      const startDelimiter = text.slice(start, start + delimiterLength);
      if (startDelimiter !== "---" && startDelimiter !== "+++") {
        return;
      }
      const firstLineBreakIndex = text.indexOf("\n", start + delimiterLength);
      if (firstLineBreakIndex === -1) {
        return;
      }
      const explicitLanguage = text.slice(start + delimiterLength, firstLineBreakIndex).trim();
      const language = explicitLanguage || (startDelimiter === "+++" ? "toml" : "yaml");
      const closingDelimiter = findClosingDelimiter(text, firstLineBreakIndex + 1, getAllowedEndDelimiters(startDelimiter, language));
      if (!closingDelimiter) {
        return;
      }
      const raw = text.slice(0, closingDelimiter.endIndex);
      return {
        node: {
          type: "FrontmatterNode",
          raw,
          value: text.slice(firstLineBreakIndex + 1, closingDelimiter.startIndex),
          language,
          explicitLanguage: explicitLanguage || null,
          startDelimiter,
          endDelimiter: closingDelimiter.delimiter
        },
        endIndex: closingDelimiter.endIndex
      };
    }
    function getAllowedEndDelimiters(startDelimiter, language) {
      const delimiters = /* @__PURE__ */ new Set([startDelimiter]);
      const normalizedLanguage = language.toLowerCase();
      if (startDelimiter === "---" && (normalizedLanguage === "yaml" || normalizedLanguage === "yml")) {
        delimiters.add("...");
      }
      return delimiters;
    }
    function findClosingDelimiter(text, startIndex, allowedDelimiters) {
      let lineStart = startIndex;
      while (lineStart <= text.length) {
        const nextLineBreak = text.indexOf("\n", lineStart);
        const lineEnd = nextLineBreak === -1 ? text.length : nextLineBreak;
        const line = text.slice(lineStart, lineEnd);
        const match = line.match(/^(---|\+\+\+|\.\.\.)[\t ]*\r?$/);
        const delimiter = match?.[1];
        if (delimiter && allowedDelimiters.has(delimiter)) {
          return {
            delimiter,
            startIndex: lineStart,
            endIndex: lineEnd
          };
        }
        if (nextLineBreak === -1) {
          return;
        }
        lineStart = nextLineBreak + 1;
      }
      return;
    }
  }
});

// node_modules/prettier-plugin-nunjucks/dist/parser.js
var require_parser = __commonJS({
  "node_modules/prettier-plugin-nunjucks/dist/parser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.locStart = exports.locEnd = void 0;
    exports.parse = parse;
    var raw_regions_1 = require_raw_regions();
    var template_format_core_1 = require_dist();
    var template_format_core_2 = require_dist();
    Object.defineProperty(exports, "locEnd", { enumerable: true, get: function() {
      return template_format_core_2.locEnd;
    } });
    Object.defineProperty(exports, "locStart", { enumerable: true, get: function() {
      return template_format_core_2.locStart;
    } });
    var template_format_core_3 = require_dist();
    var template_format_core_4 = require_dist();
    var tokens_1 = require_tokens();
    var front_matter_1 = require_front_matter();
    var templateDialect = tokens_1.nunjucksDialect;
    var emptyCustomTagConfig = {
      blockTags: /* @__PURE__ */ new Set(),
      inlineTags: /* @__PURE__ */ new Set(),
      forkTags: /* @__PURE__ */ new Set()
    };
    var activeCustomTagConfig = emptyCustomTagConfig;
    function parse(text, options = {}) {
      const previousCustomTagConfig = activeCustomTagConfig;
      activeCustomTagConfig = buildCustomTagConfig(options);
      try {
        const normalizedText = (0, template_format_core_2.normalizeInput)(text);
        const preservedNodes = [];
        const frontMatter = (0, front_matter_1.parseFrontMatter)(normalizedText);
        const startPosition = frontMatter?.endIndex ?? 0;
        if (frontMatter) {
          preservedNodes.push(createFrontmatterNode(frontMatter.node, 0, frontMatter.endIndex));
        }
        const { nodes } = parseChildren(normalizedText, startPosition, null, null);
        return (0, template_format_core_2.withRange)({ type: "Program", body: [...preservedNodes, ...nodes] }, 0, normalizedText.length);
      } finally {
        activeCustomTagConfig = previousCustomTagConfig;
      }
    }
    function buildCustomTagConfig(options) {
      return {
        blockTags: new Set(normalizeTagOption(options.blockTags)),
        inlineTags: new Set(normalizeTagOption(options.inlineTags)),
        forkTags: new Set(normalizeTagOption(options.forkTags))
      };
    }
    function normalizeTagOption(value) {
      if (!Array.isArray(value)) {
        return [];
      }
      return value.filter((item) => typeof item === "string" && item.trim().length > 0).map((item) => item.trim());
    }
    function startsTemplateTag(text, position) {
      return findNextHandlebarsOpen(text, position) === position;
    }
    function parseMustacheToken(text, position) {
      return applyCustomTagOptions(templateDialect.parseToken(text, position));
    }
    function applyCustomTagOptions(token) {
      const name = token.name;
      if (token.kind !== "mustache" || !token.triple || !name) {
        return token;
      }
      if (activeCustomTagConfig.inlineTags.has(name)) {
        return { ...token, kind: "mustache", specialForm: void 0 };
      }
      if (activeCustomTagConfig.forkTags.has(name)) {
        return {
          ...token,
          kind: "else",
          specialForm: "elseIf",
          branchKeyword: name
        };
      }
      if (activeCustomTagConfig.blockTags.has(name)) {
        return { ...token, kind: "blockStart" };
      }
      return token;
    }
    function findNextHandlebarsOpen(text, position) {
      return templateDialect.findNextOpen(text, position);
    }
    function isDynamicTagStart(text, position) {
      return templateDialect.isDynamicElementStart(text, position);
    }
    function consumeRawBlock(text, position) {
      return templateDialect.consumeRawBlock(text, position);
    }
    function parseChildren(text, position, endTag, endBlock, rangeOffset = 0) {
      const nodes = [];
      let pos = position;
      if (endTag && template_format_core_1.rawTextElements.has(endTag.toLowerCase())) {
        const closeStart = findRawTextClose(text, pos, endTag);
        const contentEnd = closeStart >= 0 ? closeStart : text.length;
        const rawContent = text.slice(pos, contentEnd);
        if (rawContent.length > 0) {
          nodes.push((0, template_format_core_2.withRange)({
            type: "TextNode",
            value: rawContent,
            verbatim: true,
            preserveWhitespace: template_format_core_1.whitespaceSensitiveRawTextElements.has(endTag.toLowerCase())
          }, rangeOffset + pos, rangeOffset + contentEnd));
        }
        const closeIdx = closeStart >= 0 ? ((0, raw_regions_1.createHtmlBoundaryScanner)(text).tagEnd(closeStart + 2 + endTag.length)?.end ?? text.length + 1) - 1 : -1;
        const nextPos = closeIdx >= 0 ? closeIdx + 1 : contentEnd;
        return { nodes, position: nextPos, endReason: closeStart >= 0 ? "tagClose" : null, closeStart: contentEnd };
      }
      while (pos < text.length) {
        const rawBlockEnd = consumeRawBlock(text, pos);
        if (rawBlockEnd !== null) {
          nodes.push(createUnmatchedNode(text, pos, rawBlockEnd));
          pos = rawBlockEnd;
          continue;
        }
        const dynamicElementEnd = consumeDynamicElement(text, pos);
        if (dynamicElementEnd !== null) {
          nodes.push(createUnmatchedNode(text, pos, dynamicElementEnd));
          pos = dynamicElementEnd;
          continue;
        }
        if (endTag && text.startsWith(`</${endTag}`, pos)) {
          const closeStart = pos;
          const closeIdx = text.indexOf(">", pos);
          pos = closeIdx >= 0 ? closeIdx + 1 : text.length;
          return { nodes, position: pos, endReason: "tagClose", closeStart };
        }
        if (startsTemplateTag(text, pos)) {
          const token = parseMustacheToken(text, pos);
          if (shouldPreserveMustacheVerbatim(token) && !(endBlock && token.kind === "else")) {
            const preserveEnd = token.kind === "blockStart" ? consumeUnsupportedBlock(text, pos, token) : token.end;
            nodes.push(createUnmatchedNode(text, pos, preserveEnd));
            pos = preserveEnd;
            continue;
          }
          if (token.kind === "comment") {
            const ignoreDirective = getPrettierIgnoreDirective(token.rawContent);
            if (ignoreDirective === "start") {
              const ignoreStart = pos;
              const ignoreEnd = findPrettierIgnoreEnd(text, token.end);
              const finalIgnoredEnd = ignoreEnd ?? text.length;
              nodes.push(createUnmatchedNode(text, ignoreStart, finalIgnoredEnd));
              pos = finalIgnoredEnd;
              continue;
            }
            if (ignoreDirective === "next" || ignoreDirective === "attribute") {
              const ignoreStart = pos;
              const afterComment = token.end;
              const ignoredEnd = consumeNextNode(text, afterComment);
              const finalIgnoredEnd = ignoredEnd > afterComment ? ignoredEnd : text.length;
              nodes.push(createUnmatchedNode(text, ignoreStart, finalIgnoredEnd));
              pos = finalIgnoredEnd;
              continue;
            }
          }
          if (endBlock && token.kind === "blockEnd" && token.name === endBlock) {
            return { nodes, position: token.end, endReason: "blockEnd", endToken: token };
          }
          if (endBlock && token.kind === "else") {
            return { nodes, position: token.end, endReason: "else", endToken: token };
          }
          if (token.kind === "blockStart") {
            if (!hasMatchingBlockEnd(text, token, pos)) {
              if (token.triple && !shouldPreserveUnclosedBlockRemainder(token)) {
                nodes.push(createMustache(token.content, token.triple, token.trimOpen, token.trimClose, rangeOffset + pos, rangeOffset + token.end));
                pos = token.end;
                continue;
              }
              const preserveEnd = shouldPreserveUnclosedBlockRemainder(token) ? text.length : token.end;
              nodes.push(createUnmatchedNode(text, pos, preserveEnd));
              pos = preserveEnd;
              continue;
            }
            const { node, next, closed } = parseBlock(text, token, rangeOffset);
            if (!closed) {
              nodes.push(createUnmatchedNode(text, pos, next));
              pos = next;
              continue;
            }
            nodes.push(node);
            pos = next;
            continue;
          }
          if (token.kind === "blockEnd") {
            nodes.push((0, template_format_core_2.withRange)({ type: "TextNode", value: text.slice(pos, token.end) }, rangeOffset + pos, rangeOffset + token.end));
            pos = token.end;
            continue;
          }
          if (token.kind === "partial") {
            nodes.push(createPartial(token.content, token.trimOpen, token.trimClose, rangeOffset + pos, rangeOffset + token.end));
            pos = token.end;
            continue;
          }
          if (token.specialForm === "decorator") {
            nodes.push(createDecorator(token.content.slice(1).trim(), token.trimOpen, token.trimClose, rangeOffset + pos, rangeOffset + token.end));
            pos = token.end;
            continue;
          }
          if (token.kind === "comment") {
            nodes.push(createComment(token.rawContent, rangeOffset + pos, rangeOffset + token.end, token.trimOpen, token.trimClose));
            pos = token.end;
            continue;
          }
          nodes.push(createMustache(token.content, token.triple, token.trimOpen, token.trimClose, rangeOffset + pos, rangeOffset + token.end));
          pos = token.end;
          continue;
        }
        if (text[pos] === "<") {
          if (text.startsWith("<!", pos) && !text.startsWith("<!--", pos)) {
            const closeIdx = text.indexOf(">", pos + 2);
            const end = closeIdx >= 0 ? closeIdx + 1 : text.length;
            const isCdata = text.startsWith("<![CDATA[", pos);
            nodes.push((0, template_format_core_2.withRange)({ type: "TextNode", value: text.slice(pos, end), verbatim: true, ...isCdata ? { preserveWhitespace: true } : {} }, rangeOffset + pos, rangeOffset + end));
            pos = end;
            continue;
          }
          if (!isTagStart(text, pos)) {
            const nextMarkup2 = findNextMarkup(text, pos + 1);
            nodes.push((0, template_format_core_2.withRange)({ type: "TextNode", value: text.slice(pos, nextMarkup2) }, rangeOffset + pos, rangeOffset + nextMarkup2));
            pos = nextMarkup2;
            continue;
          }
          if (text.startsWith("<!--", pos)) {
            const closeIdx = text.indexOf("-->", pos + 4);
            const end = closeIdx >= 0 ? closeIdx + 3 : text.length;
            nodes.push((0, template_format_core_2.withRange)({ type: "TextNode", value: text.slice(pos, end), verbatim: true }, rangeOffset + pos, rangeOffset + end));
            pos = end;
            continue;
          }
          const tagResult = parseTag(text, pos);
          if (tagResult.kind === "close") {
            if (endTag && tagResult.tag === endTag) {
              const closeStart2 = pos;
              pos = tagResult.end;
              return { nodes, position: pos, endReason: "tagClose", closeStart: closeStart2 };
            }
            nodes.push((0, template_format_core_2.withRange)({ type: "TextNode", value: text.slice(pos, tagResult.end), verbatim: true }, rangeOffset + pos, rangeOffset + tagResult.end));
            pos = tagResult.end;
            continue;
          }
          if (tagResult.kind === "selfClosing") {
            const invalidVoidCloseEnd = consumeInvalidVoidElementClose(text, tagResult.end, tagResult.tag);
            if (invalidVoidCloseEnd !== null) {
              nodes.push(createUnmatchedNode(text, pos, invalidVoidCloseEnd));
              pos = invalidVoidCloseEnd;
              continue;
            }
            nodes.push((0, template_format_core_2.withRange)({
              type: "ElementNode",
              tag: tagResult.tag,
              attributes: tagResult.attributes,
              children: [],
              selfClosing: true
            }, rangeOffset + pos, rangeOffset + tagResult.end));
            pos = tagResult.end;
            continue;
          }
          const blockBoundary = endBlock ? findCurrentBlockBoundary(text, tagResult.end, endBlock) : -1;
          if (!hasMatchingTagEnd(text, tagResult.tag, tagResult.end, blockBoundary)) {
            nodes.push(createUnmatchedNode(text, pos, tagResult.end));
            pos = tagResult.end;
            continue;
          }
          const { nodes: children, position: newPos, endReason: childEndReason, closeStart } = parseChildren(text, tagResult.end, tagResult.tag, null, rangeOffset);
          if (childEndReason !== "tagClose") {
            nodes.push(createUnmatchedNode(text, pos, newPos));
            pos = newPos;
            continue;
          }
          nodes.push((0, template_format_core_2.withRange)({
            type: "ElementNode",
            tag: tagResult.tag,
            attributes: tagResult.attributes,
            children,
            selfClosing: false
          }, rangeOffset + pos, rangeOffset + newPos));
          Object.defineProperty(nodes[nodes.length - 1], "contentRange", {
            value: [rangeOffset + tagResult.end, rangeOffset + (closeStart ?? newPos)],
            enumerable: false
          });
          if (["script", "style"].includes(tagResult.tag.toLowerCase()) && children.length === 1 && children[0].type === "TextNode") {
            const bodyEnd = children[0].range[1] - rangeOffset;
            Object.defineProperty(nodes[nodes.length - 1], "rawText", {
              value: { closing: text.slice(bodyEnd, newPos) },
              enumerable: false
            });
          }
          pos = newPos;
          continue;
        }
        const nextMarkup = findNextMarkup(text, pos);
        const rawValue = text.slice(pos, nextMarkup);
        const trimmed = (0, template_format_core_4.trimHtmlWhitespace)(rawValue);
        if (trimmed.length > 0) {
          const node = {
            type: "TextNode",
            value: trimmed
          };
          const leadingWhitespace = rawValue.slice(0, rawValue.indexOf(trimmed));
          const trailingWhitespace = rawValue.slice(leadingWhitespace.length + trimmed.length);
          if (leadingWhitespace) {
            node.leadingWhitespace = leadingWhitespace;
          }
          if (trailingWhitespace) {
            node.trailingWhitespace = trailingWhitespace;
          }
          nodes.push((0, template_format_core_2.withRange)(node, rangeOffset + pos, rangeOffset + nextMarkup));
        } else {
          const newlineCount = (rawValue.match(/\n/g) || []).length;
          const blankLines = Math.max(newlineCount - 1, 0);
          if (blankLines > 0) {
            nodes.push((0, template_format_core_2.withRange)({ type: "TextNode", value: "", blankLines }, rangeOffset + pos, rangeOffset + nextMarkup));
          }
        }
        pos = nextMarkup;
      }
      return { nodes, position: pos, endReason: null };
    }
    function hasMatchingBlockEnd(text, token, start) {
      if (!token.name) {
        return false;
      }
      let depth = 0;
      let pos = start + 1;
      while (pos < text.length) {
        const next = findNextHandlebarsOpen(text, pos);
        if (next === -1) {
          return false;
        }
        const candidate = parseMustacheToken(text, next);
        if (candidate.kind === "blockStart" && candidate.name === token.name) {
          depth += 1;
        } else if (candidate.kind === "blockEnd" && candidate.name === token.name) {
          if (depth === 0) {
            return true;
          }
          depth -= 1;
        }
        pos = candidate.end > next ? candidate.end : next + 2;
      }
      return false;
    }
    function parseBlock(text, token, rangeOffset = 0) {
      const openInfo = parseExpression(getBlockExpression(token));
      const blockPrefix = getBlockPrefix(token);
      const { nodes: program, position: afterProgram, endReason, endToken } = parseChildren(text, token.end, null, openInfo.path, rangeOffset);
      const buildProgram = (nodes, start, end) => {
        const program2 = (0, template_format_core_2.withRange)({ type: "Program", body: trimEdgeWhitespace(nodes) }, rangeOffset + start, rangeOffset + end);
        const raw = text.slice(start, end);
        if (raw && (0, template_format_core_4.trimHtmlWhitespace)(raw) === "") {
          Object.defineProperty(program2, "rawWhitespace", { value: raw, enumerable: false });
        }
        return program2;
      };
      const programBody = buildProgram(program, token.end, endToken?.start ?? afterProgram);
      let inverseBody = (0, template_format_core_2.withRange)({ type: "Program", body: [] }, rangeOffset + afterProgram, rangeOffset + afterProgram);
      const inverseChain = [];
      let finalPos = afterProgram;
      let closeToken = endReason === "blockEnd" ? endToken : void 0;
      let inverseTrimOpen = false;
      let inverseTrimClose = false;
      if (endReason === "else" && endToken) {
        let currentElseToken = endToken;
        let currentPosition = afterProgram;
        while (currentElseToken?.specialForm === "elseIf") {
          const branchKeyword = currentElseToken.branchKeyword ?? "elif";
          const branchExpressionSource = currentElseToken.content.replace(new RegExp("^" + escapeRegExp(branchKeyword) + "(?:\\s+|$)"), "");
          const branchInfo = parseExpression(branchExpressionSource);
          const { type: _branchType, ...branchExpression } = branchInfo;
          const { nodes: branchNodes, position: afterBranch, endReason: branchEndReason, endToken: branchEndToken } = parseChildren(text, currentPosition, null, openInfo.path, rangeOffset);
          inverseChain.push((0, template_format_core_2.withRange)({
            type: "ElseBranch",
            program: buildProgram(branchNodes, currentElseToken.end, branchEndToken?.start ?? afterBranch),
            trimOpen: currentElseToken.trimOpen,
            trimClose: currentElseToken.trimClose,
            branchKeyword,
            ...branchExpression
          }, rangeOffset + currentElseToken.start, rangeOffset + afterBranch));
          finalPos = afterBranch;
          closeToken = branchEndReason === "blockEnd" ? branchEndToken : void 0;
          if (branchEndReason === "else" && branchEndToken) {
            currentElseToken = branchEndToken;
            currentPosition = afterBranch;
            continue;
          }
          currentElseToken = void 0;
        }
        if (currentElseToken) {
          inverseTrimOpen = currentElseToken.trimOpen;
          inverseTrimClose = currentElseToken.trimClose;
          const { nodes: inverseNodes, position: afterInverse, endReason: inverseEndReason, endToken: inverseEndToken } = parseChildren(text, currentPosition, null, openInfo.path, rangeOffset);
          inverseBody = buildProgram(inverseNodes, currentElseToken.end, inverseEndToken?.start ?? afterInverse);
          finalPos = afterInverse;
          closeToken = inverseEndReason === "blockEnd" ? inverseEndToken : void 0;
        }
      }
      const { type: _ignored, ...expression } = openInfo;
      const node = (0, template_format_core_2.withRange)({
        type: "BlockStatement",
        program: programBody,
        ...inverseChain.length > 0 ? { inverseChain } : {},
        inverse: inverseBody,
        ...inverseTrimOpen ? { inverseTrimOpen } : {},
        ...inverseTrimClose ? { inverseTrimClose } : {},
        rawOpen: token.content,
        blockPrefix,
        trimOpen: token.trimOpen,
        trimClose: token.trimClose,
        closeTrimOpen: closeToken?.trimOpen,
        closeTrimClose: closeToken?.trimClose,
        ...expression
      }, rangeOffset + token.start, rangeOffset + finalPos);
      return { node, next: finalPos, closed: Boolean(closeToken) };
    }
    function getBlockExpression(token) {
      return templateDialect.getBlockExpression(token);
    }
    function getBlockPrefix(token) {
      return templateDialect.getBlockPrefix(token);
    }
    function escapeRegExp(value) {
      return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    function shouldPreserveUnclosedBlockRemainder(token) {
      return templateDialect.shouldPreserveUnclosedBlockRemainder(token);
    }
    function hasMatchingTagEnd(text, tag, start, limit = -1) {
      return findMatchingTagClose(text, tag, start, limit) !== null;
    }
    function trimEdgeWhitespace(nodes) {
      let start = 0;
      let end = nodes.length;
      while (start < end && isWhitespaceOnlyText(nodes[start])) {
        start += 1;
      }
      while (end > start && isWhitespaceOnlyText(nodes[end - 1])) {
        end -= 1;
      }
      return nodes.slice(start, end);
    }
    function isWhitespaceOnlyText(node) {
      return node.type === "TextNode" && node.value === "";
    }
    function getPrettierIgnoreDirective(rawContent) {
      const normalized = rawContent.toLowerCase();
      if (normalized.includes("prettier-ignore-start")) {
        return "start";
      }
      if (normalized.includes("prettier-ignore-end")) {
        return "end";
      }
      if (normalized.includes("prettier-ignore-attribute")) {
        return "attribute";
      }
      if (normalized.includes("prettier-ignore")) {
        return "next";
      }
      return null;
    }
    function findPrettierIgnoreEnd(text, position) {
      let pos = position;
      while (pos < text.length) {
        const next = findNextHandlebarsOpen(text, pos);
        if (next === -1) {
          return null;
        }
        const token = parseMustacheToken(text, next);
        const directive = getPrettierIgnoreDirective(token.rawContent);
        if (token.kind === "comment" && directive === "end") {
          return token.end;
        }
        pos = token.end > next ? token.end : next + 2;
      }
      return null;
    }
    function consumeNextNode(text, position) {
      if (position >= text.length) {
        return position;
      }
      if (startsTemplateTag(text, position)) {
        const token = parseMustacheToken(text, position);
        if (token.kind === "blockStart") {
          const { next } = parseBlock(text, token);
          return next;
        }
        return token.end;
      }
      if (text[position] === "<") {
        const tagResult = parseTag(text, position);
        if (tagResult.kind === "open") {
          const { position: afterChildren } = parseChildren(text, tagResult.end, tagResult.tag, null);
          return afterChildren;
        }
        return tagResult.end;
      }
      const nextMarkup = findNextMarkup(text, position);
      if (nextMarkup <= position) {
        return nextMarkup;
      }
      if (nextMarkup >= text.length) {
        return text.length;
      }
      return consumeNextNode(text, nextMarkup);
    }
    function createUnmatchedNode(text, start, end) {
      return (0, template_format_core_2.withRange)({ type: "UnmatchedNode", raw: text.slice(start, end) }, start, end);
    }
    function createFrontmatterNode(node, start, end) {
      return (0, template_format_core_2.withRange)(node, start, end);
    }
    function parseTag(text, position) {
      let pos = position + 1;
      if (text[pos] === "/") {
        pos += 1;
        const { value: tag2, next: next2 } = readName(text, pos);
        const closeIdx = text.indexOf(">", next2);
        return { kind: "close", tag: tag2, end: closeIdx >= 0 ? closeIdx + 1 : text.length };
      }
      const { value: tag, next } = readName(text, pos);
      pos = next;
      const attributes = [];
      while (pos < text.length) {
        skipWhitespace(text, () => pos++, () => pos);
        const dynamicAttribute = parseDynamicAttribute(text, pos);
        if (dynamicAttribute) {
          attributes.push(dynamicAttribute.attribute);
          pos = dynamicAttribute.position;
          continue;
        }
        if (startsTemplateTag(text, pos)) {
          const token = parseMustacheToken(text, pos);
          if (token.kind === "comment") {
            attributes.push({
              type: "AttributeBlock",
              block: createComment(token.rawContent, pos, token.end, token.trimOpen, token.trimClose)
            });
            pos = token.end;
            continue;
          }
          if (token.kind === "partial") {
            attributes.push({
              type: "AttributeBlock",
              block: createPartial(token.content, token.trimOpen, token.trimClose, pos, token.end)
            });
            pos = token.end;
            continue;
          }
          if (token.specialForm === "decorator") {
            attributes.push({
              type: "AttributeBlock",
              block: createDecorator(token.content.slice(1).trim(), token.trimOpen, token.trimClose, pos, token.end)
            });
            pos = token.end;
            continue;
          }
          if (token.kind === "mustache") {
            attributes.push({
              type: "AttributeBlock",
              block: createMustache(token.content, token.triple, token.trimOpen, token.trimClose, pos, token.end)
            });
            pos = token.end;
            continue;
          }
          if (token.kind === "blockStart") {
            if (!hasMatchingBlockEnd(text, token, pos)) {
              attributes.push({
                type: "AttributeBlock",
                block: createMustache(token.content, token.triple, token.trimOpen, token.trimClose, pos, token.end)
              });
              pos = token.end;
              continue;
            }
            const { node, next: next2 } = parseBlock(text, token);
            attributes.push({
              type: "AttributeBlock",
              block: node
            });
            pos = next2;
            continue;
          }
          attributes.push({
            type: "AttributeBlock",
            block: createMustache(token.content, token.triple, token.trimOpen, token.trimClose, pos, token.end)
          });
          pos = token.end;
          continue;
        }
        if (text[pos] === "/" && text[pos + 1] === ">") {
          pos += 2;
          const normalizedAttributes2 = normalizeTagAttributes(attributes);
          return { kind: "selfClosing", tag, attributes: normalizedAttributes2, end: pos };
        }
        if (text[pos] === ">") {
          pos += 1;
          const kind2 = template_format_core_1.voidElements.has(tag.toLowerCase()) ? "selfClosing" : "open";
          const normalizedAttributes2 = normalizeTagAttributes(attributes);
          return { kind: kind2, tag, attributes: normalizedAttributes2, end: pos };
        }
        const beforeAttr = pos;
        const attr = parseAttribute(text, pos);
        if (!attr) {
          pos = beforeAttr + 1;
          continue;
        }
        attributes.push(attr.attribute);
        pos = attr.position;
        if (pos <= beforeAttr) {
          pos = beforeAttr + 1;
        }
      }
      const kind = template_format_core_1.voidElements.has(tag.toLowerCase()) ? "selfClosing" : "open";
      const normalizedAttributes = normalizeTagAttributes(attributes);
      return { kind, tag, attributes: normalizedAttributes, end: pos };
    }
    function consumeInvalidVoidElementClose(text, position, tag) {
      if (!template_format_core_1.voidElements.has(tag.toLowerCase())) {
        return null;
      }
      const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const match = text.slice(position).match(new RegExp(`^[\\t\\n\\f\\r ]*</\\s*${escapedTag}\\s*>`, "i"));
      return match ? position + match[0].length : null;
    }
    function isTagStart(text, position) {
      if (text[position] !== "<") {
        return false;
      }
      const next = text[position + 1];
      return /[A-Za-z!/]/.test(next ?? "") || next === "/";
    }
    function parseAttribute(text, position) {
      let pos = position;
      skipWhitespace(text, () => pos++, () => pos);
      const attrStart = pos;
      const { value: name, next } = readName(text, pos);
      pos = next;
      if (!name) {
        return null;
      }
      skipWhitespace(text, () => pos++, () => pos);
      if (text[pos] !== "=") {
        return { attribute: createAttribute(name, null), position: pos };
      }
      pos += 1;
      skipWhitespace(text, () => pos++, () => pos);
      let rawValue = "";
      let valueStart = pos;
      if (text[pos] === '"' || text[pos] === "'") {
        const quote = text[pos];
        pos += 1;
        valueStart = pos;
        const quoted = readQuotedAttributeValue(text, pos, quote);
        rawValue = quoted.value;
        pos = quoted.position;
      } else {
        const start = pos;
        valueStart = start;
        while (pos < text.length && text[pos] !== ">") {
          if (startsTemplateTag(text, pos)) {
            const token = parseMustacheToken(text, pos);
            pos = token.end;
            continue;
          }
          if (isSelfClosingSlash(text, pos)) {
            break;
          }
          if (template_format_core_4.whitespace.test(text[pos])) {
            break;
          }
          pos += 1;
        }
        rawValue = text.slice(start, pos);
      }
      if (shouldPreserveRawAttribute(name, rawValue)) {
        return { attribute: createRawAttribute(text.slice(attrStart, pos)), position: pos };
      }
      return { attribute: createAttribute(name, rawValue, valueStart), position: pos };
    }
    function shouldPreserveRawAttribute(name, rawValue) {
      return rawValue.includes("\n") && (name.startsWith("data-for-") || rawValue.includes("&quot;"));
    }
    function parseDynamicAttribute(text, position) {
      let pos = position;
      skipWhitespace(text, () => pos++, () => pos);
      const start = pos;
      let hasDynamicPart = false;
      let hasStaticPart = false;
      while (pos < text.length) {
        if (startsTemplateTag(text, pos)) {
          const token = parseMustacheToken(text, pos);
          if (token.kind !== "mustache") {
            return null;
          }
          hasDynamicPart = true;
          pos = token.end;
          continue;
        }
        if (/[A-Za-z0-9_:-]/.test(text[pos])) {
          hasStaticPart = true;
          pos += 1;
          continue;
        }
        break;
      }
      if (!hasDynamicPart || !hasStaticPart) {
        return null;
      }
      const nameEnd = pos;
      let afterName = pos;
      while (afterName < text.length && template_format_core_4.whitespace.test(text[afterName])) {
        afterName += 1;
      }
      if (text[afterName] !== "=") {
        return {
          attribute: createRawAttribute(text.slice(start, nameEnd)),
          position: nameEnd
        };
      }
      pos = afterName + 1;
      while (pos < text.length && template_format_core_4.whitespace.test(text[pos])) {
        pos += 1;
      }
      if (text[pos] === '"' || text[pos] === "'") {
        const quote = text[pos];
        pos += 1;
        pos = readQuotedAttributeValue(text, pos, quote).position;
      } else {
        while (pos < text.length && !template_format_core_4.whitespace.test(text[pos]) && text[pos] !== ">") {
          if (isSelfClosingSlash(text, pos)) {
            break;
          }
          if (startsTemplateTag(text, pos)) {
            const token = parseMustacheToken(text, pos);
            pos = token.end;
            continue;
          }
          pos += 1;
        }
      }
      return {
        attribute: createRawAttribute(text.slice(start, pos)),
        position: pos
      };
    }
    function createAttribute(name, rawValue, valueStart) {
      if (rawValue == null) {
        return {
          type: "Attribute",
          name,
          value: null
        };
      }
      const parts = parseAttributeValueParts(rawValue, valueStart ?? 0);
      return {
        type: "Attribute",
        name,
        value: (0, template_format_core_2.withOptionalRange)({
          type: "AttributeValue",
          parts
        }, valueStart, typeof valueStart === "number" ? valueStart + rawValue.length : void 0)
      };
    }
    function createRawAttribute(raw) {
      return {
        type: "RawAttribute",
        raw
      };
    }
    function normalizeTagAttributes(attributes) {
      const normalized = [];
      for (let index = 0; index < attributes.length; index += 1) {
        const current = attributes[index];
        const next = attributes[index + 1];
        if (current?.type === "Attribute" && current.value == null && current.name.endsWith("-") && next?.type === "AttributeBlock" && next.block.type === "MustacheStatement") {
          normalized.push(createRawAttribute(`${current.name}${stringifyMustacheForAttribute(next.block)}`));
          index += 1;
          continue;
        }
        normalized.push(current);
      }
      return normalized;
    }
    function stringifyMustacheForAttribute(node) {
      const pieces = [];
      if (node.path) {
        pieces.push(node.path);
      }
      if (node.params.length > 0) {
        pieces.push(...node.params);
      }
      if (node.hash.length > 0) {
        pieces.push(...node.hash.map((pair) => `${pair.key}=${pair.value}`));
      }
      if (node.blockParams && node.blockParams.length > 0) {
        pieces.push("as", `|${node.blockParams.join(" ")}|`);
      }
      const content = pieces.join(" ");
      const { open, close } = templateDialect.getTagDelimiters(node.triple);
      const trimOpen = node.trimOpen ? "~" : "";
      const trimClose = node.trimClose ? "~" : "";
      const isSimpleValue = node.params.length === 0 && node.hash.length === 0 && (!node.blockParams || node.blockParams.length === 0);
      const openPadding = content.length > 0 && isSimpleValue ? " " : "";
      const closePadding = content.length > 0 && isSimpleValue ? " " : node.trimClose && /\s/.test(content) ? " " : "";
      return `${open}${trimOpen}${openPadding}${content}${closePadding}${trimClose}${close}`;
    }
    function parseAttributeValueParts(value, rangeOffset = 0) {
      const parts = [];
      let pos = 0;
      while (pos < value.length) {
        if (startsTemplateTag(value, pos)) {
          const token = parseMustacheToken(value, pos);
          if (token.kind === "comment") {
            parts.push(createComment(token.rawContent, rangeOffset + pos, rangeOffset + token.end, token.trimOpen, token.trimClose));
            pos = token.end;
            continue;
          }
          if (token.kind === "partial") {
            parts.push(createPartial(token.content, token.trimOpen, token.trimClose, rangeOffset + pos, rangeOffset + token.end));
            pos = token.end;
            continue;
          }
          if (token.specialForm === "decorator") {
            parts.push(createDecorator(token.content.slice(1).trim(), token.trimOpen, token.trimClose, rangeOffset + pos, rangeOffset + token.end));
            pos = token.end;
            continue;
          }
          if (token.kind === "mustache") {
            parts.push(createMustache(token.content, token.triple, token.trimOpen, token.trimClose, rangeOffset + pos, rangeOffset + token.end));
            pos = token.end;
            continue;
          }
          if (token.kind === "blockStart") {
            if (!hasMatchingBlockEnd(value, token, pos)) {
              parts.push((0, template_format_core_2.withRange)({ type: "TextNode", value: value.slice(pos, token.end) }, rangeOffset + pos, rangeOffset + token.end));
              pos = token.end;
              continue;
            }
            const { node, next: next2 } = parseBlock(value, token, rangeOffset);
            parts.push(node);
            pos = next2;
            continue;
          }
          parts.push((0, template_format_core_2.withRange)({ type: "TextNode", value: value.slice(pos, token.end) }, rangeOffset + pos, rangeOffset + token.end));
          pos = token.end;
          continue;
        }
        const next = findNextHandlebarsOpen(value, pos);
        const end = next === -1 ? value.length : next;
        const rawText = value.slice(pos, end);
        if (rawText.length > 0) {
          parts.push((0, template_format_core_2.withRange)({ type: "TextNode", value: rawText }, rangeOffset + pos, rangeOffset + end));
        }
        pos = end;
      }
      return parts;
    }
    function readQuotedAttributeValue(text, position, quote) {
      let pos = position;
      while (pos < text.length) {
        if (startsTemplateTag(text, pos)) {
          const token = parseMustacheToken(text, pos);
          pos = token.end > pos ? token.end : pos + 2;
          continue;
        }
        if (text[pos] === quote) {
          return { value: text.slice(position, pos), position: pos + 1 };
        }
        pos += 1;
      }
      return { value: text.slice(position), position: text.length };
    }
    function skipWhitespace(text, advance, getPos) {
      while (getPos() < text.length && template_format_core_4.whitespace.test(text[getPos()])) {
        advance();
      }
    }
    function readName(text, position) {
      let pos = position;
      while (pos < text.length && /[A-Za-z0-9_:-]/.test(text[pos])) {
        pos += 1;
      }
      return { value: text.slice(position, pos), next: pos };
    }
    function isSelfClosingSlash(text, position) {
      return text[position] === "/" && text[position + 1] === ">";
    }
    function findNextMarkup(text, position) {
      let next = text.length;
      let searchPos = position;
      while (searchPos < text.length) {
        const candidate = text.indexOf("<", searchPos);
        if (candidate === -1) {
          break;
        }
        if (isDynamicTagStart(text, candidate)) {
          next = candidate;
          break;
        }
        if (isTagStart(text, candidate)) {
          next = candidate;
          break;
        }
        searchPos = candidate + 1;
      }
      const hb = findNextHandlebarsOpen(text, position);
      if (hb !== -1 && hb < next) {
        next = hb;
      }
      return next;
    }
    function findCurrentBlockBoundary(text, position, endBlock) {
      let depth = 0;
      let pos = position;
      while (pos < text.length) {
        const next = findNextHandlebarsOpen(text, pos);
        if (next === -1) {
          return -1;
        }
        const token = parseMustacheToken(text, next);
        if (token.kind === "blockStart" && shouldPreserveMustacheVerbatim(token)) {
          pos = consumeUnsupportedBlock(text, next, token);
          continue;
        }
        if (token.kind === "blockStart") {
          depth += 1;
        } else if (token.kind === "blockEnd") {
          if (depth === 0 && token.name === endBlock) {
            return next;
          }
          if (depth > 0) {
            depth -= 1;
          }
        } else if (token.kind === "else" && depth === 0) {
          return next;
        }
        pos = token.end > next ? token.end : next + 2;
      }
      return -1;
    }
    function findMatchingTagClose(text, tag, position, limit = -1) {
      if (template_format_core_1.rawTextElements.has(tag.toLowerCase())) {
        const closeStart = findRawTextClose(text, position, tag);
        if (closeStart === -1 || limit >= 0 && closeStart >= limit) {
          return null;
        }
        return closeStart;
      }
      let depth = 0;
      let pos = position;
      while (pos < text.length) {
        const next = text.indexOf("<", pos);
        if (next === -1 || limit >= 0 && next >= limit) {
          return null;
        }
        if (text.startsWith("<!--", next)) {
          const closeIdx = text.indexOf("-->", next + 4);
          pos = closeIdx >= 0 ? closeIdx + 3 : text.length;
          continue;
        }
        if (text.startsWith("<!", next) && !text.startsWith("<!--", next)) {
          const closeIdx = text.indexOf(">", next + 2);
          pos = closeIdx >= 0 ? closeIdx + 1 : text.length;
          continue;
        }
        const dynamicEnd = consumeDynamicElement(text, next);
        if (dynamicEnd !== null) {
          pos = dynamicEnd;
          continue;
        }
        if (!isTagStart(text, next)) {
          pos = next + 1;
          continue;
        }
        const tagResult = parseTag(text, next);
        if (tagResult.kind === "close") {
          if (tagResult.tag === tag) {
            if (depth === 0) {
              return next;
            }
            depth -= 1;
          }
          pos = tagResult.end;
          continue;
        }
        if (tagResult.kind === "open" && template_format_core_1.rawTextElements.has(tagResult.tag.toLowerCase())) {
          const closeStart = findRawTextClose(text, tagResult.end, tagResult.tag);
          const closeIdx = closeStart >= 0 ? ((0, raw_regions_1.createHtmlBoundaryScanner)(text).tagEnd(closeStart + 2 + tagResult.tag.length)?.end ?? text.length + 1) - 1 : -1;
          pos = closeIdx >= 0 ? closeIdx + 1 : text.length;
          continue;
        }
        if (tagResult.kind === "open" && tagResult.tag === tag) {
          depth += 1;
        }
        pos = tagResult.end;
      }
      return null;
    }
    function shouldPreserveMustacheVerbatim(token) {
      return templateDialect.shouldPreserveTokenVerbatim(token);
    }
    function consumeUnsupportedBlock(text, position, openToken) {
      if (!openToken.name) {
        return openToken.end;
      }
      let depth = 1;
      let pos = openToken.end;
      while (pos < text.length) {
        const next = findNextHandlebarsOpen(text, pos);
        if (next === -1) {
          return text.length;
        }
        const token = parseMustacheToken(text, next);
        if (token.kind === "blockStart" && token.name === openToken.name) {
          depth += 1;
        } else if (token.kind === "blockEnd" && token.name === openToken.name) {
          depth -= 1;
          if (depth === 0) {
            return token.end;
          }
        }
        pos = token.end > next ? token.end : next + 2;
      }
      return text.length;
    }
    function findRawTextClose(text, position, tag) {
      return (0, raw_regions_1.createHtmlBoundaryScanner)(text).rawClose(tag, position)?.start ?? -1;
    }
    function consumeTagLikeChunk(text, position) {
      let quote = null;
      let escaped = false;
      for (let index = position + 1; index < text.length; index += 1) {
        const char = text[index];
        if (quote) {
          if (escaped) {
            escaped = false;
            continue;
          }
          if (char === "\\") {
            escaped = true;
            continue;
          }
          if (char === quote) {
            quote = null;
          }
          continue;
        }
        if (char === '"' || char === "'" || char === "`") {
          quote = char;
          continue;
        }
        if (char === ">") {
          return index + 1;
        }
      }
      return text.length;
    }
    function consumeDynamicElement(text, position) {
      if (!isDynamicTagStart(text, position)) {
        return null;
      }
      const dynamicOpen = `<${templateDialect.openDelimiter}`;
      const dynamicClose = `</${templateDialect.openDelimiter}`;
      if (text.startsWith(dynamicClose, position)) {
        return consumeTagLikeChunk(text, position);
      }
      const openEnd = consumeTagLikeChunk(text, position);
      let depth = 0;
      let pos = openEnd;
      while (pos < text.length) {
        const nextOpen = text.indexOf(dynamicOpen, pos);
        const nextClose = text.indexOf(dynamicClose, pos);
        const candidates = [nextOpen, nextClose].filter((value) => value !== -1);
        const next = candidates.length > 0 ? Math.min(...candidates) : -1;
        if (next === -1) {
          return openEnd;
        }
        if (next === nextClose) {
          if (depth === 0) {
            return consumeTagLikeChunk(text, nextClose);
          }
          depth -= 1;
          pos = consumeTagLikeChunk(text, nextClose);
          continue;
        }
        depth += 1;
        pos = consumeTagLikeChunk(text, nextOpen);
      }
      return openEnd;
    }
    function parseExpression(content) {
      const expression = (0, template_format_core_3.parseTemplateExpression)(content);
      return {
        type: "MustacheStatement",
        triple: false,
        rawExpression: (0, template_format_core_3.normalizeTemplateExpression)(content),
        ...expression
      };
    }
    function createMustache(content, triple, trimOpen = false, trimClose = false, start, end) {
      const expression = (0, template_format_core_3.parseTemplateExpression)(content);
      const node = {
        type: "MustacheStatement",
        triple,
        rawExpression: (0, template_format_core_3.normalizeTemplateExpression)(content),
        ...expression
      };
      if (trimOpen) {
        node.trimOpen = true;
      }
      if (trimClose) {
        node.trimClose = true;
      }
      return (0, template_format_core_2.withOptionalRange)(node, start, end);
    }
    function createPartial(content, trimOpen = false, trimClose = false, start, end) {
      const expression = (0, template_format_core_3.parseTemplateExpression)(content);
      const node = {
        type: "PartialStatement",
        rawExpression: (0, template_format_core_3.normalizeTemplateExpression)(content),
        ...expression
      };
      if (trimOpen) {
        node.trimOpen = true;
      }
      if (trimClose) {
        node.trimClose = true;
      }
      return (0, template_format_core_2.withOptionalRange)(node, start, end);
    }
    function createDecorator(content, trimOpen = false, trimClose = false, start, end) {
      const expression = (0, template_format_core_3.parseTemplateExpression)(content);
      const node = {
        type: "DecoratorStatement",
        rawExpression: (0, template_format_core_3.normalizeTemplateExpression)(content),
        ...expression
      };
      if (trimOpen) {
        node.trimOpen = true;
      }
      if (trimClose) {
        node.trimClose = true;
      }
      return (0, template_format_core_2.withOptionalRange)(node, start, end);
    }
    function createComment(content, start, end, trimOpen = false, trimClose = false) {
      if (trimOpen)
        content = content.slice(1);
      if (trimClose)
        content = content.slice(0, -1);
      const isBlockStyle = /^\s*!-{2}/.test(content);
      const withoutOpen = content.replace(/^[\t ]*!-{0,2}/, "");
      const withoutClosing = withoutOpen.replace(/-{2}\s*$/, "");
      const inline = !withoutClosing.startsWith("\n");
      let value = inline ? withoutClosing.replace(/^\s*/, "") : withoutClosing;
      value = value.replace(/[ \t]+$/gm, "");
      const isMultiline = /\n/.test(content);
      return (0, template_format_core_2.withOptionalRange)({
        type: "CommentStatement",
        ...trimOpen ? { trimOpen } : {},
        ...trimClose ? { trimClose } : {},
        value,
        multiline: isMultiline,
        block: isBlockStyle || isMultiline,
        inline
      }, start, end);
    }
  }
});

// node_modules/template-format-core/dist/prettier/placeholder-doc.js
var require_placeholder_doc = __commonJS({
  "node_modules/template-format-core/dist/prettier/placeholder-doc.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.restorePlaceholderDoc = restorePlaceholderDoc;
    function restorePlaceholderDoc(value, replacements) {
      if (!replacements.size)
        return value;
      const markers = [...replacements.keys()];
      const prefix = markers[0].match(/^m\d+_/)?.[0];
      if (!prefix || markers.some((marker) => !marker.startsWith(prefix)))
        return null;
      const pattern = new RegExp(markers.map((marker) => marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
      const edgeLength = prefix.length - 1;
      const cache = /* @__PURE__ */ new WeakMap();
      const active = /* @__PURE__ */ new Set();
      const allHeads = /* @__PURE__ */ new Set();
      const allTails = /* @__PURE__ */ new Set();
      let hasLineSuffix = false;
      const edges = (text) => ({
        heads: /* @__PURE__ */ new Set([text.slice(0, edgeLength)]),
        tails: /* @__PURE__ */ new Set([text.slice(-edgeLength)])
      });
      const empty = () => ({ doc: "", markers: [], ...edges("") });
      const sameMarkers = (a, b) => a.length === b.length && a.every((marker, index) => marker === b[index]);
      function concatenate(left, right) {
        for (const tail of left.tails) {
          for (const head of right.heads) {
            if ((tail + head).includes(prefix))
              throw new Error("Split placeholder prefix");
          }
        }
        const heads = /* @__PURE__ */ new Set();
        const tails = /* @__PURE__ */ new Set();
        for (const head of left.heads) {
          if (head.length === edgeLength)
            heads.add(head);
          else
            for (const next of right.heads)
              heads.add((head + next).slice(0, edgeLength));
        }
        for (const tail of right.tails) {
          if (tail.length === edgeLength)
            tails.add(tail);
          else
            for (const previous of left.tails)
              tails.add((previous + tail).slice(-edgeLength));
        }
        if (heads.size > 128 || tails.size > 128)
          throw new Error("Too many literal edges");
        left.heads = heads;
        left.tails = tails;
        left.markers.push(...right.markers);
      }
      function alternatives(branches) {
        const result = { ...branches[0], heads: /* @__PURE__ */ new Set(), tails: /* @__PURE__ */ new Set() };
        for (const branch of branches) {
          if (!sameMarkers(result.markers, branch.markers))
            throw new Error("Layout-dependent placeholders");
          for (const head of branch.heads)
            result.heads.add(head);
          for (const tail of branch.tails)
            result.tails.add(tail);
        }
        return result;
      }
      function visit(part) {
        if (typeof part === "string") {
          const found = [];
          const restored = part.replace(pattern, (marker) => {
            found.push(marker);
            return replacements.get(marker);
          });
          if (restored.includes(prefix))
            throw new Error("Incomplete or unknown placeholder");
          const result2 = { doc: restored, markers: found, ...edges(part) };
          rememberEdges(result2);
          return result2;
        }
        const known = cache.get(part);
        if (known)
          return known;
        if (active.has(part))
          throw new Error("Cyclic Doc");
        active.add(part);
        let result;
        if (Array.isArray(part)) {
          result = empty();
          const docs = [];
          for (const child of part) {
            const checked = visit(child);
            concatenate(result, checked);
            docs.push(checked.doc);
          }
          result.doc = docs;
        } else {
          switch (part.type) {
            case "group": {
              const contents = visit(part.contents);
              const states = part.expandedStates?.map(visit);
              result = alternatives([contents, ...states ?? []]);
              result.doc = { ...part, contents: contents.doc, ...states ? { expandedStates: states.map((state) => state.doc) } : {} };
              break;
            }
            case "if-break": {
              const broken = visit(part.breakContents);
              const flat = visit(part.flatContents);
              result = alternatives([broken, flat]);
              result.doc = { ...part, breakContents: broken.doc, flatContents: flat.doc };
              break;
            }
            case "fill": {
              const contents = visit(part.parts);
              result = { ...contents, doc: { ...part, parts: contents.doc } };
              break;
            }
            case "align":
              if (typeof part.n === "string" && /\S/.test(part.n))
                throw new Error("Text-producing alignment");
            // fall through
            case "indent":
            case "indent-if-break":
            case "label":
            case "line-suffix": {
              if (part.type === "line-suffix")
                hasLineSuffix = true;
              const contents = visit(part.contents);
              result = { ...contents, doc: { ...part, contents: contents.doc } };
              break;
            }
            case "line":
              result = { doc: part, markers: [], ...edges("\n") };
              if (part.soft && !part.hard) {
                result.heads.add("");
                result.tails.add("");
              }
              break;
            case "break-parent":
            case "cursor":
            case "line-suffix-boundary":
              result = { ...empty(), doc: part };
              break;
            default:
              throw new Error("Unsupported Doc command");
          }
        }
        active.delete(part);
        rememberEdges(result);
        cache.set(part, result);
        return result;
      }
      function rememberEdges(checked) {
        for (const head of checked.heads)
          allHeads.add(head);
        for (const tail of checked.tails)
          allTails.add(tail);
      }
      try {
        const checked = visit(value);
        if (hasLineSuffix) {
          for (let split = 1; split < prefix.length; split += 1) {
            if ([...allTails].some((tail) => tail.endsWith(prefix.slice(0, split))) && [...allHeads].some((head) => head.startsWith(prefix.slice(split))))
              return null;
          }
        }
        const unique = new Set(checked.markers);
        return checked.markers.length === markers.length && unique.size === markers.length && markers.every((marker) => unique.has(marker)) ? checked.doc : null;
      } catch {
        return null;
      }
    }
  }
});

// node_modules/template-format-core/dist/prettier/embedded.js
var require_embedded = __commonJS({
  "node_modules/template-format-core/dist/prettier/embedded.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatEmbeddedDoc = formatEmbeddedDoc;
    exports.sourceToDoc = sourceToDoc;
    var prettier_1 = require_prettier();
    var babel_1 = require_babel();
    var placeholder_doc_1 = require_placeholder_doc();
    function placeholdersAreStrings(ast, placeholders, expectedQuote) {
      const remaining = new Set(placeholders.keys());
      const pattern = new RegExp([...placeholders.keys()].map((marker) => marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
      const visited = /* @__PURE__ */ new Set();
      function visit(value) {
        if (typeof value !== "object" || value === null || visited.has(value)) {
          return;
        }
        visited.add(value);
        const node = value;
        const extra = node.extra;
        if (node.type === "StringLiteral" && typeof node.value === "string" && typeof extra?.raw === "string" && !extra.raw.includes("\\") && (!expectedQuote || extra.raw[0] === expectedQuote)) {
          for (const match of node.value.matchAll(pattern))
            remaining.delete(match[0]);
        }
        for (const child of Object.values(node)) {
          visit(child);
        }
      }
      visit(ast);
      return remaining.size === 0;
    }
    async function formatEmbeddedDoc(text, restore, language, options, textToDoc, policy = {}) {
      try {
        const { parser } = language;
        const embeddedOptions = {
          parser,
          __embeddedInHtml: true,
          ...language.parser === "babel" ? { __babelSourceType: language.sourceType } : {}
        };
        if (parser === "css" && restore.size > 0 && text.includes("\\")) {
          return null;
        }
        if (parser === "babel" && restore.size > 0) {
          const ast = await babel_1.parsers.babel.parse(text, {
            ...options,
            ...embeddedOptions,
            originalText: text,
            locStart: babel_1.parsers.babel.locStart,
            locEnd: babel_1.parsers.babel.locEnd
          });
          if (!placeholdersAreStrings(ast, restore, policy.preserveTemplateQuoteStyle ? options.singleQuote ? "'" : '"' : void 0)) {
            return null;
          }
        }
        const bodyDoc = await textToDoc(text, embeddedOptions);
        return (0, placeholder_doc_1.restorePlaceholderDoc)(bodyDoc, restore);
      } catch {
        return null;
      }
    }
    function sourceToDoc(text) {
      return prettier_1.doc.builders.join(prettier_1.doc.builders.literalline, text.split("\n"));
    }
  }
});

// node_modules/template-format-core/dist/prettier/source-sequence.js
var require_source_sequence = __commonJS({
  "node_modules/template-format-core/dist/prettier/source-sequence.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sourceSequenceToDoc = sourceSequenceToDoc;
    var prettier_1 = require_prettier();
    var embedded_1 = require_embedded();
    function sourceSequenceToDoc(source, range, items, mode, maxEmptyLines = 1) {
      let position = range[0];
      let lineStart = position === 0 ? 0 : source.lastIndexOf("\n", position - 1) + 1;
      const parts = [];
      const append = (value) => {
        const chunks = mode === "html" && typeof value === "object" && value !== null && !Array.isArray(value) && value.type === "fill" ? value.parts : [value];
        if (parts.length === 0)
          parts.push(...chunks);
        else {
          parts[parts.length - 1] = [parts[parts.length - 1], chunks[0] ?? ""];
          parts.push(...chunks.slice(1));
        }
      };
      const gap = (end) => {
        const text = source.slice(position, end);
        const lastLine = text.lastIndexOf("\n");
        if (lastLine >= 0)
          lineStart = position + lastLine + 1;
        if (mode === "html" && /^[\t\n\f\r ]+$/.test(text)) {
          if (parts.length === 0)
            parts.push("");
          const blankLines = Math.min(Math.max(0, text.split("\n").length - 2), maxEmptyLines);
          const separator = blankLines > 0 ? Array.from({ length: blankLines + 1 }, () => prettier_1.doc.builders.hardline) : prettier_1.doc.builders.line;
          parts.push(separator, "");
        } else if (text)
          append((0, embedded_1.sourceToDoc)(text));
        position = end;
      };
      if (!range.every(Number.isInteger) || position < 0 || range[1] < position || range[1] > source.length || !Number.isInteger(maxEmptyLines) || maxEmptyLines < 0) {
        throw new TypeError("Invalid source sequence range");
      }
      for (const item of items) {
        if (!item.range.every(Number.isInteger) || item.range[0] < position || item.range[1] < item.range[0] || item.range[1] > range[1]) {
          throw new TypeError("Invalid source sequence item");
        }
        gap(item.range[0]);
        let contents = item.doc;
        if (mode === "literal") {
          const prefix = source.slice(lineStart, item.range[0]);
          if (/^[\t ]*$/.test(prefix)) {
            contents = prettier_1.doc.builders.dedentToRoot(prettier_1.doc.builders.align(prefix, contents));
          }
        }
        append(contents);
        const lastLine = source.slice(item.range[0], item.range[1]).lastIndexOf("\n");
        if (lastLine >= 0)
          lineStart = item.range[0] + lastLine + 1;
        position = item.range[1];
      }
      gap(range[1]);
      return mode === "html" ? prettier_1.doc.builders.fill(parts) : parts;
    }
  }
});

// node_modules/template-format-core/dist/prettier/index.js
var require_prettier2 = __commonJS({
  "node_modules/template-format-core/dist/prettier/index.js"(exports) {
    "use strict";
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
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    __exportStar(require_embedded(), exports);
    __exportStar(require_placeholder_doc(), exports);
    __exportStar(require_source_sequence(), exports);
  }
});

// node_modules/prettier-plugin-nunjucks/dist/printer.js
var require_printer = __commonJS({
  "node_modules/prettier-plugin-nunjucks/dist/printer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.printer = void 0;
    var template_format_core_1 = require_dist();
    var prettier_1 = require_prettier2();
    var doc_1 = require_doc();
    var template_format_core_2 = require_dist();
    var template_format_core_3 = require_dist();
    var tokens_1 = require_tokens();
    var { hardline, join, group, fill, indent, align, line, softline, ifBreak, lineSuffix, lineSuffixBoundary } = doc_1.builders;
    var { willBreak } = doc_1.utils;
    var concat = doc_1.builders.concat;
    var templateDialect = tokens_1.nunjucksDialect;
    function docHasHardline(doc) {
      if (typeof doc === "string") {
        return doc.includes("\n");
      }
      if (typeof doc === "number" || doc === null || doc === void 0) {
        return false;
      }
      if (doc === hardline) {
        return true;
      }
      if (Array.isArray(doc)) {
        return doc.some(docHasHardline);
      }
      if (typeof doc === "object" && "contents" in doc) {
        return docHasHardline(doc.contents);
      }
      if (typeof doc === "object" && "parts" in doc) {
        return docHasHardline(doc.parts);
      }
      return false;
    }
    function docBreaks(doc) {
      if (Array.isArray(doc)) {
        return doc.some(docBreaks);
      }
      if (typeof doc === "object" && doc !== null && "contents" in doc) {
        return docBreaks(doc.contents);
      }
      if (typeof doc === "object" && doc !== null && "parts" in doc) {
        return docBreaks(doc.parts);
      }
      return docHasHardline(doc) || willBreak(doc);
    }
    function getTrimOpen(node) {
      return node.trimOpen ? "-" : "";
    }
    function getTrimClose(node) {
      return node.trimClose ? "-" : "";
    }
    function getTemplateTagDelimiters(triple = false) {
      return templateDialect.getTagDelimiters(triple);
    }
    function buildTemplateTag(content, trimOpen = "", trimClose = "", triple = true) {
      const { open, close } = getTemplateTagDelimiters(triple);
      const openPadding = content.length > 0 ? " " : "";
      const closePadding = content.length > 0 ? " " : "";
      return `${open}${trimOpen}${openPadding}${content}${closePadding}${trimClose}${close}`;
    }
    function getMustacheOpenPadding(_node, content) {
      return content.length > 0 ? " " : "";
    }
    function getMustacheClosePadding(_node, content) {
      return content.length > 0 ? " " : "";
    }
    function getTrimClosePadding(_node, content) {
      return content.length > 0 ? " " : "";
    }
    function shouldKeepParamInline(param) {
      return param.includes("\n") || /^\(parseJSON\s+['"`]/.test(param.trim());
    }
    function getBlockPrefix(node) {
      return node.blockPrefix ?? "#";
    }
    function hasInlineBoundaryWhitespace(value) {
      return typeof value === "string" && /\s/.test(value);
    }
    function isPunctuationOnlyTextNode(node) {
      return node?.type === "TextNode" && /^[.,:;!?+"'«»+]+$/.test(node.value);
    }
    function isPlainAttribute(attr) {
      return attr.type === "Attribute";
    }
    function isRawAttribute(attr) {
      return attr.type === "RawAttribute";
    }
    function getMaxEmptyLines(options) {
      const rawValue = options.maxEmptyLines;
      if (typeof rawValue === "number" && rawValue >= 0) {
        return rawValue;
      }
      return 1;
    }
    exports.printer = {
      getVisitorKeys(node, nonTraversableKeys) {
        return getHandlebarsVisitorKeys(node, nonTraversableKeys);
      },
      hasPrettierIgnore(path) {
        const node = path.getValue();
        return node?.type === "CommentStatement" && hasCommentDirective(node, "prettier-ignore");
      },
      canAttachComment(node) {
        return node.type !== "CommentStatement" && node.type !== "UnmatchedNode" && node.type !== "FrontmatterNode";
      },
      isBlockComment(node) {
        return node.type === "CommentStatement" && (node.block || node.multiline);
      },
      willPrintOwnComments(path) {
        return path.getValue()?.type === "CommentStatement";
      },
      printComment(path, options) {
        return printCommentStatement(path.getValue(), options);
      },
      getCommentChildNodes(node) {
        return getCommentChildNodes(node);
      },
      embed(path, options) {
        const node = path.getValue();
        const parent = path.getParentNode();
        if (node.type !== "TextNode" || parent?.type !== "ElementNode")
          return null;
        const language = getEmbeddedLanguage(parent, node, options);
        if (!language)
          return null;
        const prepared = prepareEmbeddedSource(node.value);
        if (!prepared)
          return null;
        return async (textToDoc) => {
          const contents = await (0, prettier_1.formatEmbeddedDoc)(prepared.text, prepared.restore, language, options, textToDoc, { preserveTemplateQuoteStyle: true });
          return contents === null ? (0, prettier_1.sourceToDoc)(node.value) : [indent([hardline, contents]), hardline];
        };
      },
      print(path, options, print) {
        const node = path.getValue();
        switch (node.type) {
          case "Program":
            return printProgram(path, options, print);
          case "ElementNode":
            return printElement(path, options, print);
          case "TextNode":
            if (node.verbatim) {
              const parent = path.getParentNode();
              if (parent?.type === "ElementNode" && ["script", "style"].includes(parent.tag.toLowerCase())) {
                return (0, prettier_1.sourceToDoc)(node.value);
              }
              if (node.preserveWhitespace)
                return node.value;
              return formatVerbatimText(node.value);
            }
            if (node.blankLines) {
              const maxEmptyLines = getMaxEmptyLines(options);
              const allowedBlankLines = Math.min(node.blankLines, maxEmptyLines);
              const extraHardlines = allowedBlankLines - 1;
              return extraHardlines > 0 ? concat(new Array(extraHardlines).fill(hardline)) : "";
            }
            return fill(join(line, (0, template_format_core_3.normalizeInlineText)(node.value).split(" ")));
          case "FrontmatterNode":
            return node.raw;
          case "MustacheStatement":
            return printMustache(node, options);
          case "DecoratorStatement":
            return printDecorator(node, options);
          case "BlockStatement":
            return printBlock(path, options, print);
          case "PartialStatement":
            return printPartial(node, options);
          case "CommentStatement":
            return printCommentStatement(node, options);
          case "UnmatchedNode":
            return node.raw;
          default:
            return "";
        }
      }
    };
    function getHandlebarsVisitorKeys(node, nonTraversableKeys) {
      const type = node?.type;
      return getNodeVisitorKeys(type).filter((key) => !nonTraversableKeys.has(key));
    }
    function getNodeVisitorKeys(type) {
      switch (type) {
        case "Program":
          return ["body"];
        case "ElementNode":
          return ["attributes", "children"];
        case "Attribute":
          return ["value"];
        case "AttributeValue":
          return ["parts"];
        case "AttributeBlock":
          return ["block"];
        case "BlockStatement":
          return ["program", "inverseChain", "inverse"];
        case "ElseBranch":
          return ["program"];
        default:
          return [];
      }
    }
    function getCommentChildNodes(node) {
      switch (node.type) {
        case "Program":
          return node.body;
        case "ElementNode": {
          const element = node;
          const attributeNodes = element.attributes.flatMap((attr) => {
            if (attr.type === "AttributeBlock") {
              return [attr.block];
            }
            if (attr.type === "Attribute" && attr.value) {
              return attr.value.parts;
            }
            return [];
          });
          return [...attributeNodes, ...element.children];
        }
        case "BlockStatement": {
          const block = node;
          return [
            ...block.program.body,
            ...(block.inverseChain ?? []).flatMap((branch) => branch.program.body),
            ...block.inverse.body
          ];
        }
        default:
          return [];
      }
    }
    function hasCommentDirective(node, directive) {
      return node.value.toLowerCase().includes(directive);
    }
    function printCommentStatement(node, options) {
      if (node.trimOpen || node.trimClose)
        return (0, prettier_1.sourceToDoc)(stringifyComment(node));
      if (node.multiline) {
        return formatMultilineComment(node.value, options, node.inline);
      }
      if (!node.block && node.value.startsWith("<")) {
        return templateDialect.getLineCommentTag(node.value);
      }
      if (node.block) {
        const trimmedValue = typeof node.value === "string" ? node.value.replace(/[ \t]+$/gm, "") : node.value;
        return templateDialect.getBlockCommentTag(trimmedValue);
      }
      return templateDialect.getLineCommentTag(node.value);
    }
    function formatVerbatimText(content) {
      const withoutLeadingNewline = content.startsWith("\n") ? content.slice(1) : content;
      const withoutTrailingNewline = withoutLeadingNewline.endsWith("\n") ? withoutLeadingNewline.slice(0, -1) : withoutLeadingNewline;
      if (withoutTrailingNewline.trimStart().startsWith("<!--")) {
        return withoutTrailingNewline;
      }
      const lines = withoutTrailingNewline.split("\n");
      const commonIndent = lines.reduce((min, line2) => {
        if (line2.trim() === "")
          return min;
        const indentLength = (line2.match(/^[ \t]*/) || [""])[0].length;
        return Math.min(min, indentLength);
      }, Number.MAX_SAFE_INTEGER);
      const normalizedIndent = Number.isFinite(commonIndent) ? commonIndent : 0;
      let normalizedLines = lines.map((line2) => {
        const indentLength = (line2.match(/^[ \t]*/) || [""])[0].length;
        return line2.slice(Math.min(indentLength, normalizedIndent));
      });
      while (normalizedLines.length > 0 && normalizedLines[0].trim() === "") {
        normalizedLines = normalizedLines.slice(1);
      }
      while (normalizedLines.length > 0 && normalizedLines[normalizedLines.length - 1].trim() === "") {
        normalizedLines = normalizedLines.slice(0, -1);
      }
      if (normalizedLines.length === 0) {
        return "";
      }
      const docs = [];
      normalizedLines.forEach((lineText, index) => {
        const trailingWhitespaceMatch = lineText.match(/(\s+)$/);
        const trailingWhitespace = trailingWhitespaceMatch?.[1] ?? "";
        const contentWithoutTrailing = trailingWhitespace ? lineText.slice(0, -trailingWhitespace.length) : lineText;
        docs.push(contentWithoutTrailing);
        if (trailingWhitespace) {
          docs.push(lineSuffix(trailingWhitespace));
          docs.push(lineSuffixBoundary);
        }
        if (index < normalizedLines.length - 1) {
          docs.push(hardline);
        }
      });
      return concat(docs);
    }
    function isSingleRawTextChild(element, child) {
      return ["script", "style"].includes(element.tag.toLowerCase()) && element.children.length === 1 && element.children[0] === child && child.verbatim === true;
    }
    function getEmbeddedLanguage(element, child, options) {
      if (options.embeddedLanguageFormatting === "off" || !isSingleRawTextChild(element, child) || !child.value.trim())
        return null;
      const attributes = /* @__PURE__ */ new Map();
      for (const attribute of element.attributes) {
        if (attribute.type !== "Attribute" || templateDialect.findNextOpen(attribute.name, 0) !== -1)
          return null;
        const name = attribute.name.toLowerCase();
        if (!attributes.has(name))
          attributes.set(name, !attribute.value ? "" : attribute.value.parts.every((part) => part.type === "TextNode") ? attribute.value.parts.map((part) => part.value).join("") : null);
      }
      const tag = element.tag.toLowerCase();
      if (element.rawText && !new RegExp(`^</${tag}[\\t\\n\\f\\r ]*>$`, "i").test(element.rawText.closing))
        return null;
      if (tag === "script" && /<!--/.test(child.value))
        return null;
      if (tag === "style" && /\/\*[\s\S]*?\n[\s\S]*?\*\//.test(child.value))
        return null;
      if (tag === "style" && shouldPreserveLargeMinifiedCss(child.value))
        return null;
      return (0, template_format_core_1.resolveEmbeddedLanguage)(tag, attributes);
    }
    function prepareEmbeddedSource(content) {
      const spans = [];
      let position = 0;
      while (position < content.length) {
        const start = templateDialect.findNextOpen(content, position);
        if (start === -1)
          break;
        const token = templateDialect.parseToken(content, start);
        const raw = content.slice(start, token.end);
        if (token.kind !== "mustache" || token.triple || token.trimOpen || token.trimClose || token.end <= start || !raw.endsWith(templateDialect.closeDelimiter) || /["'\\`\r\n]/.test(raw) || content[start - 1] === "\\")
          return null;
        spans.push({ start, end: token.end, replacement: raw });
        position = token.end;
      }
      return (0, template_format_core_1.createPlaceholderPlan)(content, spans);
    }
    function shouldPreserveLargeMinifiedCss(content) {
      return content.length >= 2e4 && content.split("\n").some((line2) => line2.length > 1e3);
    }
    function isTextFlowChild(node, options) {
      if (node.type === "ElementNode")
        return options?.htmlWhitespaceSensitivity === "strict" || isInlineContentTag(node.tag) && node.tag.toLowerCase() !== "p";
      if (node.type === "BlockStatement") {
        return [node.program, ...(node.inverseChain ?? []).map((branch) => branch.program), node.inverse].every((program) => program.body.every((child) => isTextFlowChild(child, options)));
      }
      return node.type === "TextNode" || node.type === "MustacheStatement" || node.type === "PartialStatement" || node.type === "DecoratorStatement" || node.type === "CommentStatement";
    }
    function printSourceChildren(nodes, docs, range, options, mode) {
      const source = options.originalText;
      const items = nodes.flatMap((node, index) => {
        if (!node.range)
          return [];
        let [start, end] = node.range;
        let contents = docs[index];
        if (node.type === "TextNode") {
          if (mode === "literal" || node.verbatim)
            contents = (0, prettier_1.sourceToDoc)(source.slice(start, end));
          else {
            if (!node.value)
              return [];
            start += node.leadingWhitespace?.length ?? 0;
            end -= node.trailingWhitespace?.length ?? 0;
          }
        }
        return [{ range: [start, end], doc: contents }];
      });
      return (0, prettier_1.sourceSequenceToDoc)(source, range, items, mode, getMaxEmptyLines(options));
    }
    function printFlowElement(node, children, open, close, options) {
      let [start, end] = node.contentRange;
      const inline = options.htmlWhitespaceSensitivity === "strict" || isInlineContentTag(node.tag) && node.tag.toLowerCase() !== "p";
      if (!inline) {
        const body = options.originalText.slice(start, end);
        const first = body.search(/[^\t\n\f\r ]/);
        start += first < 0 ? body.length : first;
        end = start + (0, template_format_core_3.trimHtmlWhitespace)(body).length;
      }
      if (start === end && node.children.length === 0)
        return [open, close];
      const contents = printSourceChildren(node.children, children, [start, end], options, "html");
      return inline ? group([open, indent(contents), close]) : group([open, indent([softline, contents]), softline, close]);
    }
    function stringifyComment(node) {
      let tag = node.block || node.multiline ? templateDialect.getBlockCommentTag(node.value) : templateDialect.getLineCommentTag(node.value);
      const marker = "-";
      if (node.trimOpen)
        tag = tag.slice(0, 2) + marker + tag.slice(2);
      if (node.trimClose)
        tag = tag.slice(0, -2) + marker + tag.slice(-2);
      return tag;
    }
    function printProgram(path, options, print) {
      const program = path.getValue();
      if (program.range && program.body.every((child) => isTextFlowChild(child, options))) {
        const children = path.map(print, "body");
        const contents = printSourceChildren(program.body, children, program.range, options, "literal");
        return [contents, options.originalText.slice(...program.range).endsWith("\n") ? "" : hardline];
      }
      const parts = [];
      const nodes = [];
      const standaloneIndents = /* @__PURE__ */ new Map();
      const isRootProgram = !path.getParentNode();
      let rootFragmentDepth = 0;
      path.each((childPath) => {
        const childNode = childPath.getValue();
        if (childNode.type === "TextNode" && childNode.blankLines && getMaxEmptyLines(options) === 0) {
          return;
        }
        const closingTagName = getHtmlClosingTagName(childNode);
        if (closingTagName && closingTagName !== "html") {
          rootFragmentDepth = Math.max(rootFragmentDepth - 1, 0);
        }
        let doc = print(childPath);
        if (doc === null) {
          return;
        }
        if (isRootProgram && rootFragmentDepth > 0) {
          doc = applyRootFragmentIndent(doc, rootFragmentDepth, options);
        } else if (isRootProgram && shouldPreserveRootClosingTagIndent(childNode)) {
          const standaloneIndent = getOriginalStandaloneIndent(childNode, options);
          if (standaloneIndent) {
            standaloneIndents.set(childNode, standaloneIndent);
          }
        } else if (isRootProgram && shouldPreserveRootHandlebarsIndent(childNode)) {
          const standaloneIndent = getOriginalStandaloneIndent(childNode, options);
          if (standaloneIndent && !docBreaks(doc)) {
            standaloneIndents.set(childNode, standaloneIndent);
          }
        }
        nodes.push(childNode);
        parts.push(doc);
        const openingTagName = getHtmlOpeningTagName(childNode);
        if (openingTagName && openingTagName !== "html" && !template_format_core_2.voidElements.has(openingTagName) && (rootFragmentDepth > 0 || openingTagName === "head" || openingTagName === "body")) {
          rootFragmentDepth += 1;
        }
      }, "body");
      if (parts.length === 0) {
        return "";
      }
      while (parts.length > 0 && parts[0] === "" && nodes[0]?.type === "TextNode" && nodes[0].blankLines) {
        parts.shift();
        nodes.shift();
      }
      while (parts.length > 0 && parts[parts.length - 1] === "" && nodes[nodes.length - 1]?.type === "TextNode" && nodes[nodes.length - 1].blankLines) {
        parts.pop();
        nodes.pop();
      }
      if (parts.length === 0) {
        return "";
      }
      const lastNode = nodes[nodes.length - 1];
      const lastPart = parts[parts.length - 1];
      if (lastNode?.type === "UnmatchedNode" && typeof lastPart === "string") {
        parts[parts.length - 1] = lastPart.replace(/\n+$/, "");
      }
      if (canPrintInlineTextProgram(nodes, options)) {
        return concat([joinInlineChildren(nodes, parts, options), hardline]);
      }
      const standaloneParts = parts.map((doc, index) => {
        const originalIndent = standaloneIndents.get(nodes[index]);
        return originalIndent ? concat([originalIndent, doc]) : doc;
      });
      return concat([join(hardline, standaloneParts), hardline]);
    }
    function getOriginalStandaloneIndent(node, options) {
      const range = node.range;
      const originalText = options.originalText;
      if (!range || !originalText) {
        return "";
      }
      const nodeText = originalText.slice(range[0], range[1]);
      const nodeSpansMultipleLines = /[\r\n]/.test(nodeText);
      if (nodeSpansMultipleLines && node.type !== "ElementNode") {
        return "";
      }
      const lineStart = originalText.lastIndexOf("\n", range[0] - 1) + 1;
      const before = originalText.slice(lineStart, range[0]);
      if (!/^[ \t]+$/.test(before)) {
        return "";
      }
      if (!nodeSpansMultipleLines) {
        const nextLineBreak = originalText.indexOf("\n", range[1]);
        const lineEnd = nextLineBreak === -1 ? originalText.length : nextLineBreak;
        const after = originalText.slice(range[1], lineEnd);
        if (!/^[ \t\r]*$/.test(after)) {
          return "";
        }
      }
      return before;
    }
    function applyRootFragmentIndent(doc, depth, options) {
      const prefix = getIndentUnit(options).repeat(depth);
      return prefix ? concat([prefix, align(prefix, doc)]) : doc;
    }
    function shouldPreserveRootClosingTagIndent(node) {
      return Boolean(getHtmlClosingTagName(node));
    }
    function shouldPreserveRootHandlebarsIndent(node) {
      return node.type === "MustacheStatement" || node.type === "PartialStatement" || node.type === "DecoratorStatement" || node.type === "BlockStatement";
    }
    function getUnmatchedRaw(node) {
      return node.type === "UnmatchedNode" ? (node.raw ?? "").trim() : "";
    }
    function getTextValue(node) {
      return node.type === "TextNode" ? (node.value ?? "").trim() : "";
    }
    function getHtmlOpeningTagName(node) {
      const raw = getUnmatchedRaw(node);
      const match = raw.match(/^<([A-Za-z][\w:-]*)(?:\s|>|\/>)/u);
      return match ? match[1].toLowerCase() : null;
    }
    function getHtmlClosingTagName(node) {
      const value = getUnmatchedRaw(node) || getTextValue(node);
      const match = value.match(/^<\/([A-Za-z][\w:-]*)\s*>$/u);
      return match ? match[1].toLowerCase() : null;
    }
    function hasLineBreak(value) {
      return typeof value === "string" && /[\r\n]/.test(value);
    }
    function sortAttributes(attributes, options) {
      const sorted = [];
      let buffer = [];
      const flush = () => {
        if (buffer.length === 0)
          return;
        sorted.push(...sortPlainAttributes(buffer, options));
        buffer = [];
      };
      attributes.forEach((attr) => {
        if (!isPlainAttribute(attr)) {
          flush();
          sorted.push(attr);
          return;
        }
        buffer.push(attr);
      });
      flush();
      return sorted;
    }
    function sortPlainAttributes(attributes, options) {
      const plainAttributes = attributes.filter(isPlainAttribute);
      const others = plainAttributes.filter((attr) => attr.name !== "id" && attr.name !== "class");
      const idAttr = plainAttributes.find((attr) => attr.name === "id");
      const classAttr = plainAttributes.find((attr) => attr.name === "class");
      const ordered = [];
      if (idAttr)
        ordered.push(idAttr);
      if (classAttr)
        ordered.push(classAttr);
      const preferredDataOrder = options.dataAttributeOrder;
      const dataOrder = Array.isArray(preferredDataOrder) ? preferredDataOrder : [];
      if (dataOrder.length === 0) {
        return ordered.concat(others);
      }
      const orderMap = new Map(dataOrder.map((name, index) => [name, index]));
      const nonDataAttrs = others.filter((attr) => !attr.name.startsWith("data-"));
      const dataAttrs = others.filter((attr) => attr.name.startsWith("data-"));
      const sortedData = dataAttrs.slice().sort((a, b) => {
        const aRank = orderMap.has(a.name) ? orderMap.get(a.name) : Number.MAX_SAFE_INTEGER;
        const bRank = orderMap.has(b.name) ? orderMap.get(b.name) : Number.MAX_SAFE_INTEGER;
        if (aRank !== bRank)
          return aRank - bRank;
        return attributes.indexOf(a) - attributes.indexOf(b);
      });
      return ordered.concat(nonDataAttrs).concat(sortedData);
    }
    function getPrintWidth(options) {
      return typeof options.printWidth === "number" && options.printWidth > 0 ? options.printWidth : 80;
    }
    function getIndentWidth(options) {
      return typeof options.tabWidth === "number" && Number.isFinite(options.tabWidth) && options.tabWidth > 0 ? options.tabWidth : 2;
    }
    function getIndentUnit(options) {
      const useTabs = options.useTabs === true;
      const tabWidth = getIndentWidth(options);
      return useTabs ? "	" : " ".repeat(tabWidth);
    }
    function splitMultilineExpression(content) {
      if (!content.includes("\n")) {
        return null;
      }
      const lines = (0, template_format_core_3.trimSurroundingBlankLines)(content.replace(/[ \t]+$/gm, "").split("\n"));
      if (lines.length <= 1) {
        return null;
      }
      return (0, template_format_core_3.stripCommonIndent)(lines, 1);
    }
    function isStructuralCloseLine(line2) {
      const trimmed = line2.trim();
      return trimmed.length > 0 && /^[\]})'"`]+$/.test(trimmed);
    }
    function formatMultilineParamRest(rest, options) {
      if (rest.length === 0) {
        return [];
      }
      const lastLine = rest[rest.length - 1];
      const hasTrailingCloseLine = isStructuralCloseLine(lastLine);
      const bodyLines = hasTrailingCloseLine ? rest.slice(0, -1) : rest;
      const indentUnit = getIndentUnit(options);
      const normalizedBodyLines = (0, template_format_core_3.stripCommonIndent)(bodyLines).map((line2) => line2.trim() === "" ? "" : `${indentUnit}${line2}`);
      const normalizedCloseLine = hasTrailingCloseLine ? lastLine.trim() : null;
      return normalizedCloseLine ? [...normalizedBodyLines, normalizedCloseLine] : normalizedBodyLines;
    }
    function getEstimatedIndentLength(path, options) {
      let depth = 0;
      for (let ancestorDepth = 0; ; ancestorDepth += 1) {
        const ancestor = path.getParentNode(ancestorDepth);
        if (!ancestor) {
          break;
        }
        if (ancestor.type === "ElementNode" || ancestor.type === "BlockStatement") {
          depth += 1;
        }
      }
      return depth * getIndentWidth(options);
    }
    function buildAttributeDocs(attributes, options) {
      const docs = [];
      attributes.forEach((attr) => {
        docs.push(printAttribute(attr, options));
      });
      return docs;
    }
    function shouldBreakAttribute(attr) {
      if (isRawAttribute(attr)) {
        return /\n/.test(attr.raw);
      }
      if (!isPlainAttribute(attr)) {
        return true;
      }
      if (!attr.value) {
        return false;
      }
      if (attr.value.parts.some((part) => part.type === "BlockStatement" || part.type === "CommentStatement")) {
        return true;
      }
      const hasNewlineText = attr.value.parts.some((part) => part.type === "TextNode" && /\n/.test(part.value));
      if (hasNewlineText) {
        return true;
      }
      return false;
    }
    function printElement(path, options, print) {
      const node = path.getValue();
      const sortedAttributes = sortAttributes(node.attributes, options);
      const attrsDocs = buildAttributeDocs(sortedAttributes, options);
      const breakAttrs = sortedAttributes.some((attr) => shouldBreakAttribute(attr)) || attrsDocs.some(docHasHardline);
      const parentNode = path.getParentNode();
      const grandParentNode = path.getParentNode(1);
      const ancestors = [
        parentNode,
        grandParentNode
      ];
      const currentIndentLength = getEstimatedIndentLength(path, options);
      const openTag = concat(["<", node.tag]);
      let attributesDoc = "";
      if (sortedAttributes.length > 0) {
        if (breakAttrs) {
          attributesDoc = concat([
            indent(concat([hardline, join(hardline, attrsDocs)])),
            hardline
          ]);
        } else {
          attributesDoc = concat([indent(concat([line, join(line, attrsDocs)])), softline]);
        }
      }
      const closing = node.selfClosing ? ifBreak("/>", " />") : ">";
      const tagGroupId = /* @__PURE__ */ Symbol("tag");
      const openDoc = group(concat([openTag, attributesDoc, closing]), { id: tagGroupId });
      if (node.selfClosing) {
        return openDoc;
      }
      const childrenDocs = [];
      path.each((childPath) => {
        childrenDocs.push(print(childPath));
      }, "children");
      const closeDoc = node.rawText ? (0, prettier_1.sourceToDoc)(node.rawText.closing) : concat(["</", node.tag, ">"]);
      if (shouldPreserveRawTextElement(node)) {
        return concat([openDoc, node.children[0].value, closeDoc]);
      }
      if (node.contentRange && !["script", "style", "pre", "textarea"].includes(node.tag.toLowerCase()) && node.children.every((child) => isTextFlowChild(child, options))) {
        return printFlowElement(node, childrenDocs, openDoc, closeDoc, options);
      }
      const singleChild = node.children.length === 1 ? node.children[0] : null;
      if (singleChild?.type === "TextNode" && isSingleRawTextChild(node, singleChild) && childrenDocs.length === 1) {
        return [openDoc, childrenDocs[0], closeDoc];
      }
      const singleChildIsMustache = singleChild?.type === "MustacheStatement";
      const mustacheInsideBlock = singleChildIsMustache && ancestors.some((ancestor) => ancestor?.type === "BlockStatement");
      const openTagFitsInline = !breakAttrs && currentIndentLength + getInlineOpenTagLength(node, sortedAttributes, options) <= getPrintWidth(options);
      const simpleInlineChildren = node.children.length > 0 && node.children.every((child) => child.type === "TextNode" && !child.verbatim && !child.blankLines || child.type === "MustacheStatement");
      const singleChildCanInline = node.children.length === 1 && childrenDocs.length === 1 && singleChild?.type !== "ElementNode" && singleChild?.type !== "PartialStatement" && !docBreaks(childrenDocs[0]) && !mustacheInsideBlock && openTagFitsInline && currentIndentLength + getSingleInlineElementLength(node, sortedAttributes, singleChild, options) <= getPrintWidth(options);
      if (singleChildCanInline) {
        return concat([openDoc, childrenDocs[0], closeDoc]);
      }
      const singleTextLikeChildCanUseInlineTag = node.children.length === 1 && childrenDocs.length === 1 && singleChild?.type !== "ElementNode" && !docBreaks(childrenDocs[0]) && !mustacheInsideBlock && openTagFitsInline;
      if (singleTextLikeChildCanUseInlineTag) {
        return concat([openDoc, indent(concat([hardline, childrenDocs[0]])), hardline, closeDoc]);
      }
      const canPrintSimpleTextFlow = simpleInlineChildren && !childrenDocs.some(docBreaks) && !mustacheInsideBlock;
      const canInlineSimpleChildren = canPrintSimpleTextFlow && openTagFitsInline && currentIndentLength + getSimpleInlineElementLength(node, sortedAttributes, options) <= getPrintWidth(options);
      if (canInlineSimpleChildren) {
        return concat([openDoc, joinInlineChildren(node.children, childrenDocs, options), closeDoc]);
      }
      if (canPrintSimpleTextFlow) {
        const contents = joinInlineChildren(node.children, childrenDocs, options);
        if (isInlineContentTag(node.tag) && node.tag.toLowerCase() !== "p") {
          const last = contents.parts.length - 1;
          contents.parts[last] = concat([contents.parts[last], closeDoc]);
          return concat([openDoc, indent(contents)]);
        }
        return concat([openDoc, indent(concat([hardline, contents])), hardline, closeDoc]);
      }
      const canInlineMixedChildren = isInlineContentTag(node.tag) && node.children.length > 0 && node.children.every(isInlineContentChild) && !childrenDocs.some(docBreaks) && !mustacheInsideBlock && openTagFitsInline && currentIndentLength + getSimpleInlineElementLength(node, sortedAttributes, options) <= getPrintWidth(options);
      if (canInlineMixedChildren) {
        return concat([openDoc, joinInlineChildren(node.children, childrenDocs, options), closeDoc]);
      }
      const inner = childrenDocs.length > 0 ? concat([indent(concat([hardline, joinExpandedChildren(node.children, childrenDocs)])), hardline]) : "";
      const expandedDoc = concat([openDoc, inner, closeDoc]);
      return expandedDoc;
    }
    function printAttribute(attr, options) {
      if (isRawAttribute(attr)) {
        return attr.raw;
      }
      if (!isPlainAttribute(attr)) {
        if (attr.block.type === "BlockStatement") {
          return printAttributeBlock(attr.block, options);
        }
        if (attr.block.type === "CommentStatement") {
          return printCommentStatement(attr.block, options);
        }
        return stringifyNode(attr.block);
      }
      if (typeof attr.value === "undefined" || attr.value === null) {
        return attr.name;
      }
      const valueString = stringifyAttributeValue(attr.value);
      const quote = chooseAttributeQuote(valueString, options);
      if (attr.name === "class" && shouldKeepClassAttributeSingleLine(options)) {
        const compactValue = stringifyCompactClassValue(attr.value, options);
        const compactQuote = chooseAttributeQuote(compactValue, options);
        return concat([attr.name, "=", compactQuote, escapeAttributeValue(compactValue, compactQuote), compactQuote]);
      }
      if (attr.name === "class" && hasHandlebarsBlock(valueString)) {
        if (classValueHasGluedBlock(attr.value)) {
          const compactValue = stringifyCompactClassValue(attr.value);
          const compactQuote = chooseAttributeQuote(compactValue, options);
          return concat([attr.name, "=", compactQuote, escapeAttributeValue(compactValue, compactQuote), compactQuote]);
        }
        const classLines = formatClassValue(valueString, options);
        return concat([
          "class=",
          quote,
          indent(concat([hardline, join(hardline, classLines)])),
          hardline,
          quote
        ]);
      }
      if (attr.name === "class" && shouldExpandStaticClassValue(valueString, options)) {
        const classLines = formatStaticClassValue(valueString);
        return concat([
          "class=",
          quote,
          indent(concat([hardline, join(hardline, classLines)])),
          hardline,
          quote
        ]);
      }
      if (attr.name === "class" && hasHandlebarsBlock(valueString)) {
        const lines = formatHandlebarsBlockValue(valueString, options);
        return concat([
          attr.name,
          "=",
          quote,
          indent(concat([hardline, join(hardline, lines)])),
          hardline,
          quote
        ]);
      }
      if (valueString.includes("\n")) {
        const lines = formatMultilineAttributeValue(valueString);
        return concat([
          attr.name,
          "=",
          quote,
          indent(concat([hardline, join(hardline, lines)])),
          hardline,
          quote
        ]);
      }
      return concat([attr.name, "=", quote, escapeAttributeValue(valueString, quote), quote]);
    }
    function shouldKeepClassAttributeSingleLine(options) {
      return options?.classAttributeLayout === "single-line";
    }
    function printAttributeBlock(block, options) {
      const open = printBlockOpen(block, options);
      const bodyLines = formatAttributeBlockBody(stringifyNode(block.program));
      const body = bodyLines.length > 0 ? concat([indent(concat([hardline, join(hardline, bodyLines)])), hardline]) : hardline;
      const inverseParts = [];
      (block.inverseChain ?? []).forEach((branch) => {
        const branchLines = formatAttributeBlockBody(stringifyNode(branch.program));
        const branchBody = branchLines.length > 0 ? concat([indent(concat([hardline, join(hardline, branchLines)])), hardline]) : hardline;
        inverseParts.push(concat([printElseBranchOpen(branch, options), branchBody]));
      });
      if (block.inverse.body.length > 0 || block.inverse.rawWhitespace !== void 0) {
        const inverseLines = formatAttributeBlockBody(stringifyNode(block.inverse));
        const elseTag = buildTemplateTag(templateDialect.getElseKeyword());
        inverseParts.push(concat([elseTag, indent(concat([hardline, join(hardline, inverseLines)])), hardline]));
      }
      const inverse = inverseParts.length > 0 ? concat(inverseParts) : "";
      const close = printBlockClose(block);
      return concat([open, body, inverse, close]);
    }
    function stringifyAttributeValue(value) {
      return value.parts.map((part) => stringifyNode(part)).join("");
    }
    function getLastClassToken(value) {
      return value.match(/\S+\s*$/)?.[0].trim() ?? "";
    }
    function classTokenEndsWithContinuation(token) {
      return /[-_:]$/.test(token);
    }
    function blockProgramToCompactClassValue(program, options) {
      if (program.rawWhitespace !== void 0)
        return " ";
      const parts = [];
      let previousNode = null;
      program.body.forEach((child) => {
        const node = child;
        const value = stringifyCompactClassNode(node, options);
        if (!value) {
          return;
        }
        if (previousNode && shouldInsertCompactClassSeparator(previousNode, node)) {
          parts.push(" ");
        }
        parts.push(value);
        previousNode = node;
      });
      const keepBoundarySpaces = shouldKeepClassAttributeSingleLine(options);
      const leadingSpace = keepBoundarySpaces && programStartsWithClassSeparator(program, options) ? " " : "";
      const trailingSpace = keepBoundarySpaces && programEndsWithClassSeparator(program, options) ? " " : "";
      return `${leadingSpace}${parts.join("")}${trailingSpace}`;
    }
    function stringifyCompactClassNode(node, options) {
      switch (node.type) {
        case "TextNode":
          return (0, template_format_core_3.normalizeInlineText)(node.value);
        case "MustacheStatement":
          return stringifyMustache(node);
        case "DecoratorStatement":
          return stringifyDecorator(node);
        case "PartialStatement": {
          const partial = node;
          return buildTemplateTag(`${templateDialect.getPartialPrefix()}${buildExpression(partial)}`, getTrimOpen(partial), getTrimClose(partial));
        }
        case "BlockStatement":
          return stringifyCompactClassBlock(node, options);
        case "CommentStatement":
          return stringifyNode(node);
        default:
          return stringifyNode(node);
      }
    }
    function shouldInsertCompactClassSeparator(left, right) {
      if (left.type === "TextNode") {
        const trailingWhitespace = left.trailingWhitespace;
        if (trailingWhitespace && !hasLineBreak(trailingWhitespace)) {
          return true;
        }
      }
      if (right.type === "TextNode") {
        const leadingWhitespace = right.leadingWhitespace;
        if (leadingWhitespace && !hasLineBreak(leadingWhitespace)) {
          return true;
        }
      }
      return false;
    }
    function stringifyCompactClassBlock(block, options) {
      const prefix = getBlockPrefix(block);
      const printedPrefix = getPrintedBlockPrefix(prefix);
      const expression = buildExpression(block);
      const open = buildTemplateTag(`${printedPrefix}${expression}`, getTrimOpen(block), getTrimClose(block));
      const program = blockProgramToCompactClassValue(block.program, options);
      const inverseChain = (block.inverseChain ?? []).map((branch) => {
        const branchExpression = buildExpression(branch);
        const openBranch = buildTemplateTag(buildBranchTagContent(branch.branchKeyword ?? templateDialect.getElseKeyword(), branchExpression), getTrimOpen(branch), getTrimClose(branch));
        return `${openBranch}${blockProgramToCompactClassValue(branch.program, options)}`;
      }).join("");
      const inverse = block.inverse.body.length > 0 || block.inverse.rawWhitespace !== void 0 ? `${buildTemplateTag(templateDialect.getElseKeyword(), block.inverseTrimOpen ? "-" : "", block.inverseTrimClose ? "-" : "")}${blockProgramToCompactClassValue(block.inverse, options)}` : "";
      const close = buildTemplateTag(templateDialect.getBlockClosePrefix(block.path), block.closeTrimOpen ? "-" : "", block.closeTrimClose ? "-" : "");
      return `${open}${program}${inverseChain}${inverse}${close}`;
    }
    function getClassBlockPrograms(block) {
      return [
        block.program,
        ...(block.inverseChain ?? []).map((branch) => branch.program),
        block.inverse
      ];
    }
    function getFirstRenderableProgramNode(program) {
      return program.body.find((node) => stringifyCompactClassNode(node).length > 0);
    }
    function getLastRenderableProgramNode(program) {
      return program.body.slice().reverse().find((node) => stringifyCompactClassNode(node).length > 0);
    }
    function hasRenderableProgramContent(program) {
      return Boolean(getFirstRenderableProgramNode(program));
    }
    function programStartsWithClassSeparator(program, options) {
      const first = getFirstRenderableProgramNode(program);
      return Boolean(first && (first.type === "TextNode" && Boolean(first.leadingWhitespace) || hasOriginalWhitespaceBetween(program, first, options)));
    }
    function programEndsWithClassSeparator(program, options) {
      const last = getLastRenderableProgramNode(program);
      return Boolean(last && (last.type === "TextNode" && Boolean(last.trailingWhitespace) || hasOriginalWhitespaceBeforeProgramBoundary(program, last, options)));
    }
    function hasOriginalWhitespaceBetween(program, first, options) {
      const programRange = program.range;
      const firstRange = first.range;
      const originalText = options?.originalText;
      return Boolean(originalText && programRange && firstRange && /\s/.test(originalText.slice(programRange[0], firstRange[0])));
    }
    function hasOriginalWhitespaceBeforeProgramBoundary(program, last, options) {
      const programRange = program.range;
      const lastRange = last.range;
      const originalText = options?.originalText;
      if (!originalText || !programRange || !lastRange) {
        return false;
      }
      const boundaryStart = templateDialect.findNextOpen(originalText, lastRange[1]);
      return boundaryStart >= lastRange[1] && boundaryStart <= programRange[1] && /\s/.test(originalText.slice(lastRange[1], boundaryStart));
    }
    function blockStartsWithClassSeparator(block) {
      const programs = getClassBlockPrograms(block).filter(hasRenderableProgramContent);
      return programs.length > 0 && programs.every((program) => programStartsWithClassSeparator(program));
    }
    function blockEndsWithClassSeparator(block) {
      const programs = getClassBlockPrograms(block).filter(hasRenderableProgramContent);
      return programs.length > 0 && programs.every((program) => programEndsWithClassSeparator(program));
    }
    function shouldGlueTextToFollowingClassBlock(text, block) {
      if (blockStartsWithClassSeparator(block)) {
        return false;
      }
      return !/\s$/.test(text) || classTokenEndsWithContinuation(getLastClassToken(text));
    }
    function shouldGlueClassBlockToFollowingText(block, text) {
      if (blockEndsWithClassSeparator(block)) {
        return false;
      }
      return !/^\s/.test(text);
    }
    function programHasGluedClassBlock(program) {
      const body = program.body;
      return body.some((node, index) => {
        if (node.type !== "BlockStatement") {
          return false;
        }
        const previous = body[index - 1];
        const next = body[index + 1];
        const block = node;
        const isGluedToSibling = previous?.type === "TextNode" && shouldGlueTextToFollowingClassBlock(previous.value, block) || next?.type === "TextNode" && shouldGlueClassBlockToFollowingText(block, next.value);
        return isGluedToSibling || classBlockHasNestedGluedBlock(block);
      });
    }
    function classBlockHasNestedGluedBlock(block) {
      return getClassBlockPrograms(block).some(programHasGluedClassBlock);
    }
    function classValueHasGluedBlock(value) {
      return value.parts.some((part, index, parts) => {
        if (part.type !== "BlockStatement") {
          return false;
        }
        const previous = parts[index - 1];
        const next = parts[index + 1];
        return previous?.type === "TextNode" && shouldGlueTextToFollowingClassBlock(previous.value, part) || next?.type === "TextNode" && shouldGlueClassBlockToFollowingText(part, next.value) || classBlockHasNestedGluedBlock(part);
      });
    }
    function stringifyCompactClassValue(value, options) {
      const pieces = [];
      value.parts.forEach((part, index, parts) => {
        const previous = parts[index - 1];
        const next = parts[index + 1];
        if (part.type === "TextNode") {
          let text = part.value.replace(/\s+/g, " ");
          if (index === 0) {
            text = text.trimStart();
          }
          if (index === parts.length - 1) {
            text = text.trimEnd();
          }
          if (next?.type === "BlockStatement" && shouldGlueTextToFollowingClassBlock(part.value, next)) {
            text = text.trimEnd();
          }
          if (previous?.type === "BlockStatement" && shouldGlueClassBlockToFollowingText(previous, part.value)) {
            text = text.trimStart();
          }
          pieces.push(text);
          return;
        }
        if (part.type === "BlockStatement") {
          pieces.push(stringifyCompactClassBlock(part, options));
          return;
        }
        pieces.push(stringifyCompactClassNode(part, options));
      });
      return pieces.join("").trim();
    }
    function stringifyAttribute(attr, options) {
      if (isRawAttribute(attr)) {
        return attr.raw;
      }
      if (!isPlainAttribute(attr)) {
        return stringifyNode(attr.block);
      }
      if (!attr.value) {
        return attr.name;
      }
      const value = stringifyAttributeValue(attr.value);
      const quote = chooseAttributeQuote(value, options);
      return `${attr.name}=${quote}${escapeAttributeValue(value, quote)}${quote}`;
    }
    function getInlineOpenTagLength(node, attributes, options) {
      const attrs = attributes.map((attr) => stringifyAttribute(attr, options)).join(" ");
      const open = attrs ? `<${node.tag} ${attrs}` : `<${node.tag}`;
      const close = node.selfClosing ? " />" : ">";
      return `${open}${close}`.length;
    }
    function stringifyInlineChild(node, options) {
      switch (node.type) {
        case "TextNode":
          return (0, template_format_core_3.normalizeInlineText)(node.value);
        case "MustacheStatement":
          return stringifyMustache(node);
        case "ElementNode": {
          const element = node;
          const sortOptions = options ?? {};
          const sortedAttributes = sortAttributes(element.attributes, sortOptions);
          if (isInlineContentTag(element.tag) && element.children.length > 0 && element.children.every(isInlineContentChild) && !sortedAttributes.some(shouldBreakAttribute)) {
            return stringifySimpleInlineElement(element, sortedAttributes, sortOptions);
          }
          return stringifyNode(node, options);
        }
        default:
          return stringifyNode(node, options);
      }
    }
    function shouldInsertInlineSeparator(left, right, options) {
      if (left.type === "TextNode" && hasInlineBoundaryWhitespace(left.trailingWhitespace)) {
        return true;
      }
      if (right.type === "TextNode" && hasInlineBoundaryWhitespace(right.leadingWhitespace)) {
        return true;
      }
      if (isPunctuationOnlyTextNode(left) || isPunctuationOnlyTextNode(right)) {
        return false;
      }
      if (left.type === "TextNode" || right.type === "TextNode") {
        return false;
      }
      const originalText = options?.originalText;
      if (originalText !== void 0 && left.range && right.range) {
        return hasInlineBoundaryWhitespace(originalText.slice(left.range[1], right.range[0]));
      }
      return true;
    }
    function shouldAttachExpandedChild(left, right) {
      return Boolean(left) && (isPunctuationOnlyTextNode(left) || isPunctuationOnlyTextNode(right));
    }
    function joinInlineChildren(nodes, docs, options) {
      const parts = [];
      docs.forEach((doc, index) => {
        const childParts = typeof doc === "object" && doc !== null && !Array.isArray(doc) && doc.type === "fill" ? doc.parts : [doc];
        if (index === 0) {
          parts.push(...childParts);
        } else if (shouldInsertInlineSeparator(nodes[index - 1], nodes[index], options)) {
          parts.push(line, ...childParts);
        } else {
          const last = parts.pop() ?? "";
          parts.push(concat([last, childParts[0] ?? ""]), ...childParts.slice(1));
        }
      });
      return fill(parts);
    }
    function joinExpandedChildren(nodes, docs) {
      const parts = [];
      docs.forEach((doc, index) => {
        if (index > 0 && !shouldAttachExpandedChild(nodes[index - 1], nodes[index])) {
          parts.push(hardline);
        }
        parts.push(doc);
      });
      return concat(parts);
    }
    function printBlockBody(program, docs, options) {
      const children = program.body;
      if (program.range && children.every((child) => isTextFlowChild(child, options))) {
        return printSourceChildren(children, docs, program.range, options, "literal");
      }
      if (docs.length === 0) {
        return hardline;
      }
      if (canPrintInlineTextProgram(children, options)) {
        return concat([indent(concat([hardline, joinInlineChildren(children, docs, options)])), hardline]);
      }
      return concat([indent(concat([hardline, join(hardline, docs)])), hardline]);
    }
    function canPrintInlineTextProgram(nodes, options) {
      return nodes.some((node) => node.type === "TextNode") && nodes.every((node) => isInlineTextProgramChild(node, options));
    }
    function isInlineTextProgramChild(node, options) {
      if (node.type === "MustacheStatement" || node.type === "PartialStatement" || node.type === "DecoratorStatement") {
        return true;
      }
      if (node.type === "CommentStatement") {
        const comment = node;
        return !comment.block && !comment.multiline;
      }
      if (node.type === "BlockStatement") {
        return canInlineBlock(node, options, "Program");
      }
      if (node.type !== "TextNode") {
        return false;
      }
      const text = node;
      return !text.verbatim && !text.blankLines;
    }
    function stringifyInlineChildren(nodes, options) {
      return nodes.reduce((result, child, index) => {
        const separator = index > 0 && shouldInsertInlineSeparator(nodes[index - 1], child, options) ? " " : "";
        return `${result}${separator}${stringifyInlineChild(child, options)}`;
      }, "");
    }
    function stringifySimpleInlineElement(node, attributes, options) {
      const attrs = attributes.map((attr) => stringifyAttribute(attr, options)).join(" ");
      const open = attrs ? `<${node.tag} ${attrs}>` : `<${node.tag}>`;
      return `${open}${stringifyInlineChildren(node.children, options)}</${node.tag}>`;
    }
    function shouldPreserveRawTextElement(node) {
      return template_format_core_2.whitespaceSensitiveRawTextElements.has(node.tag.toLowerCase()) && node.children.length === 1 && node.children[0].type === "TextNode" && node.children[0].preserveWhitespace === true;
    }
    function getSingleInlineElementLength(node, attributes, child, options) {
      return getInlineOpenTagLength(node, attributes, options) + stringifyInlineChild(child, options).length + `</${node.tag}>`.length;
    }
    function getSimpleInlineElementLength(node, attributes, options) {
      const childrenLength = stringifyInlineChildren(node.children, options).length;
      return getInlineOpenTagLength(node, attributes, options) + childrenLength + `</${node.tag}>`.length;
    }
    function isInlineContentTag(tag) {
      return template_format_core_2.inlineContentElements.has(tag.toLowerCase());
    }
    function isInlineContentChild(node) {
      if (node.type === "TextNode" && !node.verbatim && !node.blankLines || node.type === "MustacheStatement") {
        return true;
      }
      return node.type === "ElementNode" && isInlineContentTag(node.tag);
    }
    function isSimpleInlineBlockNode(node, options, parentType) {
      switch (node.type) {
        case "TextNode":
          return !node.verbatim && !node.blankLines;
        case "MustacheStatement":
        case "PartialStatement":
          return true;
        case "BlockStatement":
          return canInlineBlock(node, options, parentType);
        default:
          return false;
      }
    }
    function canInlineBlock(node, options, parentType) {
      const blockPrefix = getBlockPrefix(node);
      if (blockPrefix !== "#" && blockPrefix !== "^" && blockPrefix !== "#*" && blockPrefix !== "$") {
        return false;
      }
      if (hasOriginalLineBreak(node, options)) {
        return false;
      }
      const programChildren = node.program.body;
      const inverseChildren = node.inverse.body;
      const inverseChainChildren = (node.inverseChain ?? []).flatMap((branch) => branch.program.body);
      const allChildren = [...programChildren, ...inverseChainChildren, ...inverseChildren];
      if (allChildren.length === 0) {
        return false;
      }
      if (parentType === "ElementNode") {
        return false;
      }
      if (parentType && parentType !== "Program" && parentType !== "BlockStatement") {
        return false;
      }
      if (!allChildren.every((child) => isSimpleInlineBlockNode(child, options, "BlockStatement"))) {
        return false;
      }
      return stringifyNode(node, options).length <= getPrintWidth(options);
    }
    function hasOriginalLineBreak(node, options) {
      const range = node.range;
      const originalText = options.originalText;
      return Boolean(range && originalText && /[\r\n]/.test(originalText.slice(range[0], range[1])));
    }
    function stringifyNode(node, options) {
      switch (node.type) {
        case "TextNode":
          return node.value;
        case "MustacheStatement": {
          const mustache = node;
          return stringifyMustache(mustache);
        }
        case "DecoratorStatement": {
          return stringifyDecorator(node);
        }
        case "PartialStatement": {
          const partial = node;
          return buildTemplateTag(`${templateDialect.getPartialPrefix()}${buildExpression(partial)}`, getTrimOpen(partial), getTrimClose(partial));
        }
        case "CommentStatement": {
          const comment = node;
          return stringifyComment(comment);
        }
        case "BlockStatement": {
          const block = node;
          const prefix = getBlockPrefix(block);
          const printedPrefix = getPrintedBlockPrefix(prefix);
          const expression = buildExpression(block);
          const open = buildTemplateTag(`${printedPrefix}${expression}`, getTrimOpen(block), getTrimClose(block));
          const program = block.program.rawWhitespace ?? stringifyInlineChildren(block.program.body, options);
          const inverseChain = (block.inverseChain ?? []).map((branch) => {
            const branchExpression = buildExpression(branch);
            const openBranch = buildTemplateTag(buildBranchTagContent(branch.branchKeyword ?? templateDialect.getElseKeyword(), branchExpression), getTrimOpen(branch), getTrimClose(branch));
            return `${openBranch}${stringifyInlineChildren(branch.program.body, options)}`;
          }).join("");
          const inverse = block.inverse.body.length > 0 || block.inverse.rawWhitespace !== void 0 ? `${buildTemplateTag(templateDialect.getElseKeyword(), block.inverseTrimOpen ? "-" : "", block.inverseTrimClose ? "-" : "")}${block.inverse.rawWhitespace ?? stringifyInlineChildren(block.inverse.body, options)}` : "";
          const close = buildTemplateTag(templateDialect.getBlockClosePrefix(block.path), block.closeTrimOpen ? "-" : "", block.closeTrimClose ? "-" : "");
          return `${open}${program}${inverseChain}${inverse}${close}`;
        }
        case "ElementNode": {
          const element = node;
          const attrs = element.attributes.map((attr) => stringifyAttribute(attr)).join(" ");
          const open = attrs ? `<${element.tag} ${attrs}${element.selfClosing ? " />" : ">"}` : `<${element.tag}${element.selfClosing ? " />" : ">"}`;
          if (element.selfClosing) {
            return open;
          }
          const children = element.children.map((child) => stringifyNode(child, options)).join("");
          return `${open}${children}</${element.tag}>`;
        }
        case "Program":
          return node.rawWhitespace ?? node.body.map((child) => stringifyNode(child, options)).join("");
        case "UnmatchedNode":
          return node.raw;
        default:
          return "";
      }
    }
    function formatClassValue(value, options) {
      const tokens = tokenizeClass(value);
      const lines = [];
      let depth = 0;
      tokens.forEach((token) => {
        if (/^\{%[-\s]*(end|endeach|endall)/.test(token)) {
          depth = Math.max(depth - 1, 0);
          lines.push(indentWithDepth(token, depth, options));
          return;
        }
        if (/^\{%[-\s]*(if|for|asyncEach|asyncAll|block|macro|set|filter|call)\b/.test(token)) {
          lines.push(indentWithDepth(token, depth, options));
          depth += 1;
          return;
        }
        if (/^\{%[-\s]*(else|elif|elseif)\b/.test(token)) {
          depth = Math.max(depth - 1, 0);
          lines.push(indentWithDepth(token, depth, options));
          depth += 1;
          return;
        }
        lines.push(indentWithDepth(token, depth, options));
      });
      return lines;
    }
    function indentWithDepth(content, depth, options) {
      const prefix = depth > 0 ? getIndentUnit(options).repeat(depth) : "";
      return concat([prefix, content]);
    }
    function tokenizeClass(value) {
      const tokens = [];
      const mustacheRegex = /({{[\s\S]*?}}|{%[\s\S]*?%})/g;
      let lastIndex = 0;
      let match;
      while ((match = mustacheRegex.exec(value)) !== null) {
        const before = value.slice(lastIndex, match.index);
        before.split(/\s+/).filter(Boolean).forEach((word) => tokens.push(word));
        tokens.push(match[0].trim());
        lastIndex = match.index + match[0].length;
      }
      const remaining = value.slice(lastIndex);
      remaining.split(/\s+/).filter(Boolean).forEach((word) => tokens.push(word));
      return mergeClassTokenFragments(tokens);
    }
    function isSimpleMustacheToken(token) {
      return token.startsWith("{{") && !token.startsWith("{{#") && !token.startsWith("{{/") && !token.startsWith("{{else");
    }
    function shouldGlueClassTokens(left, right) {
      return isSimpleMustacheToken(right) && /[-_:]$/.test(left) || isSimpleMustacheToken(left) && /^[-_:]/.test(right);
    }
    function mergeClassTokenFragments(tokens) {
      const merged = [];
      tokens.forEach((token) => {
        const previous = merged[merged.length - 1];
        if (previous && shouldGlueClassTokens(previous, token)) {
          merged[merged.length - 1] = `${previous}${token}`;
          return;
        }
        merged.push(token);
      });
      return merged;
    }
    function formatStaticClassValue(value) {
      return value.split(/\s+/).filter(Boolean).map((token) => token);
    }
    function chooseAttributeQuote(value, options) {
      const preferSingleQuote = options?.singleQuote === true;
      if (preferSingleQuote && !value.includes("'")) {
        return "'";
      }
      if (value.includes('"') && !value.includes("'")) {
        return "'";
      }
      return '"';
    }
    function escapeAttributeValue(value, quote) {
      if (quote === '"') {
        return value.replace(/"/g, "&quot;");
      }
      return value.replace(/'/g, "&#39;");
    }
    function shouldExpandStaticClassValue(value, options) {
      const tokens = value.split(/\s+/).filter(Boolean);
      if (tokens.length < 2) {
        return false;
      }
      return `class="${value.trim()}"`.length > getPrintWidth(options);
    }
    function stringifyMustache(node) {
      const { open, close } = getTemplateTagDelimiters(node.triple);
      const content = buildExpression(node);
      return `${open}${getTrimOpen(node)}${getMustacheOpenPadding(node, content)}${content}${getMustacheClosePadding(node, content)}${getTrimClose(node)}${close}`;
    }
    function stringifyDecorator(node) {
      const content = buildExpression(node);
      return buildTemplateTag(`${templateDialect.getDecoratorPrefix()}${content}${getTrimClosePadding(node, content)}`, getTrimOpen(node), getTrimClose(node));
    }
    function shouldPrintCallableMultiline(node, content, options, allowHashWrap) {
      const expressionPartCount = node.hash.length + node.params.length;
      const canWrapPlainParams = !node.params.some(shouldKeepParamInline);
      return expressionPartCount > 1 && (allowHashWrap && node.hash.length > 0 || canWrapPlainParams && content.length > getPrintWidth(options));
    }
    function buildCallableParamsDocs(node) {
      const paramsDocs = [];
      node.params.forEach((param) => paramsDocs.push(param));
      node.hash.forEach((pair) => paramsDocs.push(formatHash(pair)));
      return paramsDocs;
    }
    function printCallableStatement(node, config) {
      if (config.multiline) {
        return group(concat([
          config.open,
          getTrimOpen(node),
          config.multilineHead,
          indent(concat([hardline, join(hardline, buildCallableParamsDocs(node))])),
          hardline,
          getTrimClose(node),
          config.close
        ]));
      }
      if (docHasHardline(config.inlineContent)) {
        return group(concat([
          config.open,
          getTrimOpen(node),
          indent(concat([hardline, config.inlineContent])),
          hardline,
          getTrimClose(node),
          config.close
        ]));
      }
      return concat([
        config.open,
        getTrimOpen(node),
        config.openPadding ?? "",
        config.inlineContent,
        config.closePadding,
        getTrimClose(node),
        config.close
      ]);
    }
    function printMustache(node, options) {
      const content = buildExpression(node, options);
      const inlineContent = expressionToDoc(content);
      const { open, close } = getTemplateTagDelimiters(node.triple);
      if (node.triple && content.includes("\n")) {
        return printMultilineStatementTag(node, content, open, close);
      }
      if (!node.triple && content.includes("\n")) {
        return printInlineMultilineMustache(node, content, open, close);
      }
      return printCallableStatement(node, {
        open,
        close,
        inlineContent,
        multilineHead: node.path,
        openPadding: getMustacheOpenPadding(node, content),
        closePadding: getMustacheClosePadding(node, content),
        multiline: !node.triple && !content.includes("\n") && shouldPrintCallableMultiline(node, content, options, true)
      });
    }
    function printMultilineStatementTag(node, content, open, close) {
      const lines = splitMultilineExpression(content) ?? content.split("\n");
      const [firstLine, ...restLines] = lines;
      return group(concat([
        open,
        getTrimOpen(node),
        getMustacheOpenPadding(node, content),
        firstLine,
        indent(concat([hardline, join(hardline, restLines)])),
        hardline,
        getTrimClose(node),
        close
      ]));
    }
    function printInlineMultilineMustache(node, content, open, close) {
      return group(concat([
        open,
        getTrimOpen(node),
        getMustacheOpenPadding(node, content),
        join(hardline, content.split("\n")),
        getMustacheClosePadding(node, content),
        getTrimClose(node),
        close
      ]));
    }
    function printDecorator(node, options) {
      const content = buildExpression(node);
      const { open, close } = getTemplateTagDelimiters(false);
      const decoratorPrefix = templateDialect.getDecoratorPrefix();
      return printCallableStatement(node, {
        open,
        close,
        inlineContent: `${decoratorPrefix}${content}`,
        multilineHead: `${decoratorPrefix}${node.path}`,
        closePadding: getTrimClosePadding(node, content),
        multiline: shouldPrintCallableMultiline(node, content, options, false)
      });
    }
    function printBlock(path, options, print) {
      const node = path.getValue();
      const open = printBlockOpen(node, options);
      const bodyDocs = [];
      path.call((programPath) => {
        programPath.each((childPath) => {
          const childNode = childPath.getValue();
          if (childNode.type === "TextNode" && childNode.blankLines && getMaxEmptyLines(options) === 0) {
            return;
          }
          const doc = print(childPath);
          if (doc === null) {
            return;
          }
          bodyDocs.push(doc);
        }, "body");
      }, "program");
      const body = printBlockBody(node.program, bodyDocs, options);
      const inverseParts = [];
      (node.inverseChain ?? []).forEach((branch, index) => {
        const branchDocs = [];
        path.call((branchProgramPath) => {
          branchProgramPath.each((childPath) => {
            const childNode = childPath.getValue();
            if (childNode.type === "TextNode" && childNode.blankLines && getMaxEmptyLines(options) === 0) {
              return;
            }
            const doc = print(childPath);
            if (doc === null) {
              return;
            }
            branchDocs.push(doc);
          }, "body");
        }, "inverseChain", index, "program");
        const branchBody = printBlockBody(branch.program, branchDocs, options);
        inverseParts.push(concat([printElseBranchOpen(branch, options), branchBody]));
      });
      if (node.inverse.body.length > 0 || node.inverse.range && node.inverse.range[1] > node.inverse.range[0]) {
        const inverseDocs = [];
        path.call((inversePath) => {
          inversePath.each((childPath) => {
            const childNode = childPath.getValue();
            if (childNode.type === "TextNode" && childNode.blankLines && getMaxEmptyLines(options) === 0) {
              return;
            }
            const doc = print(childPath);
            if (doc === null) {
              return;
            }
            inverseDocs.push(doc);
          }, "body");
        }, "inverse");
        inverseParts.push(concat([printFinalElseOpen(node), printBlockBody(node.inverse, inverseDocs, options)]));
      }
      const inverse = inverseParts.length > 0 ? concat(inverseParts) : "";
      const close = printBlockClose(node);
      return concat([open, body, inverse, close]);
    }
    function printBlockOpen(node, options) {
      const expression = buildExpression(node, options);
      const prefix = getBlockPrefix(node);
      const printedPrefix = getPrintedBlockPrefix(prefix);
      return printExpressionTag(printedPrefix, expression, node);
    }
    function getPrintedBlockPrefix(prefix) {
      return templateDialect.getPrintedBlockPrefix(prefix);
    }
    function printExpressionTag(head, expression, node) {
      const { open, close } = getTemplateTagDelimiters(true);
      const multilineExpression = splitMultilineExpression(expression);
      const openPadding = head.length > 0 || expression.length > 0 ? " " : "";
      if (multilineExpression) {
        return concat([
          open,
          getTrimOpen(node),
          openPadding,
          head,
          multilineExpression[0],
          indent(concat([hardline, join(hardline, multilineExpression.slice(1))])),
          hardline,
          getTrimClose(node),
          close
        ]);
      }
      return concat([
        open,
        getTrimOpen(node),
        openPadding,
        head,
        expression,
        getTrimClosePadding(node, expression),
        getTrimClose(node),
        close
      ]);
    }
    function printFinalElseOpen(node) {
      return buildTemplateTag(templateDialect.getElseKeyword(), node.inverseTrimOpen ? "-" : "", node.inverseTrimClose ? "-" : "");
    }
    function buildBranchTagContent(keyword, expression) {
      return expression.length > 0 ? `${keyword} ${expression}` : keyword;
    }
    function printElseBranchOpen(node, options) {
      const expression = buildExpression(node, options);
      const keyword = node.branchKeyword ?? "elif";
      return printExpressionTag(`${keyword} `, expression, node);
    }
    function printBlockClose(node) {
      return buildTemplateTag(templateDialect.getBlockClosePrefix(node.path), node.closeTrimOpen ? "-" : "", node.closeTrimClose ? "-" : "");
    }
    function printPartial(node, options) {
      const name = node.path;
      const { open: tagOpen, close: tagClose } = getTemplateTagDelimiters(false);
      const open = concat([tagOpen, getTrimOpen(node), templateDialect.getPartialPrefix()]);
      const close = concat([getTrimClose(node), tagClose]);
      if (node.params.length === 0 && node.hash.length === 0) {
        return concat([open, name, close]);
      }
      const paramsDocs = [];
      node.params.forEach((param) => paramsDocs.push(formatPartialParam(param, options)));
      node.hash.forEach((pair) => paramsDocs.push(formatPartialParam(formatHash(pair), options)));
      return group(concat([
        open,
        name,
        indent(concat([hardline, join(hardline, paramsDocs)])),
        hardline,
        close
      ]));
    }
    function formatPartialParam(param, options) {
      if (!param.includes("\n")) {
        return param;
      }
      const lines = (0, template_format_core_3.trimSurroundingBlankLines)(param.split("\n"));
      if (lines.length === 0) {
        return "";
      }
      const [firstLine, ...rest] = lines;
      if (rest.length === 0) {
        return firstLine;
      }
      const normalizedRest = formatMultilineParamRest(rest, options);
      return concat([firstLine, hardline, join(hardline, normalizedRest)]);
    }
    function formatMultilineComment(content, options, inlineMarkers = false) {
      const hasStandaloneCloseMarker = inlineMarkers && /\n[ \t]*$/.test(content);
      const lines = (0, template_format_core_3.trimSurroundingBlankLines)(content.replace(/[ \t]+$/gm, "").split("\n"));
      const shouldInlineMarkup = !inlineMarkers && shouldFormatCommentAsInlineMarkup(lines);
      const markers = templateDialect.getBlockCommentMarkers();
      if (lines.length === 0) {
        return inlineMarkers ? markers.emptyInline : markers.emptyBlock;
      }
      if (inlineMarkers || shouldInlineMarkup) {
        const strippedLines = inlineMarkers ? (0, template_format_core_3.stripCommonIndent)(lines, 1) : (0, template_format_core_3.stripCommonIndent)(lines);
        const [firstLine, ...restLines] = strippedLines;
        const first = firstLine.trimStart();
        if (restLines.length === 0) {
          return hasStandaloneCloseMarker ? concat([markers.inlineOpen, first, hardline, markers.blockClose]) : concat([markers.inlineOpen, first, markers.inlineClose]);
        }
        const normalizedRest = normalizeInlineCommentLines(restLines, options).map((line2) => {
          if (!hasStandaloneCloseMarker || line2.trim() === "") {
            return line2;
          }
          return `${getIndentUnit(options)}${line2}`;
        });
        const lastLine = normalizedRest[normalizedRest.length - 1];
        const leadingLines = normalizedRest.slice(0, -1);
        if (hasStandaloneCloseMarker) {
          return concat([
            markers.inlineOpen,
            first,
            hardline,
            leadingLines.length > 0 ? concat([join(hardline, leadingLines), hardline]) : "",
            lastLine,
            hardline,
            markers.blockClose
          ]);
        }
        return concat([
          markers.inlineOpen,
          first,
          hardline,
          leadingLines.length > 0 ? concat([join(hardline, leadingLines), hardline]) : "",
          lastLine,
          markers.inlineClose
        ]);
      }
      const normalizedLines = (0, template_format_core_3.stripCommonIndent)(lines).map((line2) => {
        if (line2.trim() === "") {
          return "";
        }
        return `${getIndentUnit(options)}${line2}`;
      });
      const body = join(hardline, normalizedLines);
      return concat([
        markers.blockOpen,
        hardline,
        body,
        hardline,
        markers.blockClose
      ]);
    }
    function shouldFormatCommentAsInlineMarkup(lines) {
      const nonEmptyLines = lines.filter((line2) => line2.trim() !== "");
      if (nonEmptyLines.length < 2) {
        return false;
      }
      const firstLine = nonEmptyLines[0].trim();
      const lastLine = nonEmptyLines[nonEmptyLines.length - 1].trim();
      return /^<[\w:-]+$/.test(firstLine) && (/\/>$/.test(lastLine) || /^<\/[\w:-]+>$/.test(lastLine));
    }
    function normalizeInlineCommentLines(lines, options) {
      const indentUnit = getIndentUnit(options);
      const nonEmptyLines = lines.filter((line2) => line2.trim() !== "");
      if (nonEmptyLines.length === 0) {
        return lines.map(() => "");
      }
      const baseIndent = nonEmptyLines.reduce((min, line2) => {
        const indentLength = (line2.match(/^[ \t]*/) || [""])[0].length;
        return Math.min(min, indentLength);
      }, Number.MAX_SAFE_INTEGER);
      const relativeIndentLengths = Array.from(new Set(nonEmptyLines.map((line2) => {
        const indentLength = (line2.match(/^[ \t]*/) || [""])[0].length;
        return Math.max(indentLength - baseIndent, 0);
      }))).sort((a, b) => a - b);
      const indentRank = new Map(relativeIndentLengths.map((length, index) => [length, index]));
      return lines.map((line2) => {
        if (line2.trim() === "") {
          return "";
        }
        const indentLength = (line2.match(/^[ \t]*/) || [""])[0].length;
        const relativeIndent = Math.max(indentLength - baseIndent, 0);
        const level = indentRank.get(relativeIndent) ?? 0;
        const content = line2.slice(indentLength).replace(/[ \t]+$/, "");
        return `${indentUnit.repeat(level)}${content}`;
      });
    }
    function buildExpression(node, options) {
      if (node.rawExpression) {
        return options ? formatNunjucksRawExpression(node.rawExpression, options) : node.rawExpression;
      }
      const pieces = [];
      if (node.path) {
        pieces.push(node.path);
      }
      if (node.params.length > 0) {
        pieces.push(...node.params);
      }
      if (node.hash.length > 0) {
        pieces.push(...node.hash.map((pair) => formatHash(pair)));
      }
      if (node.blockParams && node.blockParams.length > 0) {
        pieces.push("as", `|${node.blockParams.join(" ")}|`);
      }
      return pieces.join(" ");
    }
    function formatHash(pair) {
      return `${pair.key}=${pair.value}`;
    }
    function expressionToDoc(expression) {
      if (!expression.includes("\n")) {
        return expression;
      }
      return join(hardline, expression.split("\n"));
    }
    function shouldFormatNunjucksRawExpression(expression, options) {
      const trimmed = expression.trim();
      if (shouldFormatLogicalChainExpression(trimmed, options)) {
        return true;
      }
      if (!/[{\[(]/.test(trimmed)) {
        return false;
      }
      return /[\r\n]/.test(trimmed) || trimmed.length > getPrintWidth(options);
    }
    function getNextNonWhitespace(value, start) {
      for (let index = start; index < value.length; index += 1) {
        const char = value[index];
        if (!/\s/.test(char)) {
          return char;
        }
      }
      return "";
    }
    function shouldInsertExpressionSpace(current, next) {
      if (!current || /\s$/.test(current)) {
        return false;
      }
      return !/[,:;)}\]]/.test(next) && !/[({\[]$/.test(current);
    }
    function formatNunjucksRawExpression(expression, options) {
      if (!shouldFormatNunjucksRawExpression(expression, options)) {
        return expression;
      }
      const source = expression.trim();
      const logicalChain = formatLogicalChainExpression(source, options);
      if (logicalChain) {
        return logicalChain;
      }
      const indentUnit = getIndentUnit(options);
      const lines = [];
      const stack = [];
      let current = "";
      let level = 0;
      let currentIndentLevel = 0;
      let quote = null;
      let escaped = false;
      const pushLine = () => {
        const trimmed = current.trim();
        if (trimmed) {
          lines.push(`${indentUnit.repeat(currentIndentLevel)}${trimmed}`);
        }
        current = "";
        currentIndentLevel = level;
      };
      for (let index = 0; index < source.length; index += 1) {
        const char = source[index];
        if (quote) {
          if (char === "\r" || char === "\n") {
            current += "\n" + indentUnit.repeat(level);
            if (char === "\r" && source[index + 1] === "\n") {
              index += 1;
            }
            while (index + 1 < source.length && /[ \t]/.test(source[index + 1])) {
              index += 1;
            }
            escaped = false;
            continue;
          }
          current += char;
          if (escaped) {
            escaped = false;
            continue;
          }
          if (char === "\\") {
            escaped = true;
            continue;
          }
          if (char === quote) {
            quote = null;
          }
          continue;
        }
        if (char === '"' || char === "'" || char === "`") {
          quote = char;
          current += char;
          continue;
        }
        if (/\s/.test(char)) {
          const next = getNextNonWhitespace(source, index + 1);
          if (next && shouldInsertExpressionSpace(current, next)) {
            current += " ";
          }
          continue;
        }
        if (char === "{" || char === "[" || char === "(") {
          const next = getNextNonWhitespace(source, index + 1);
          const matchingClose = char === "{" ? "}" : char === "[" ? "]" : ")";
          const keepNextCollectionWithCall = char === "(" && (next === "{" || next === "[");
          const openerIndent = keepNextCollectionWithCall ? 0 : 1;
          current = /:\s$/.test(current) ? current + char : current.trimEnd() + char;
          stack.push({ opener: char, indent: openerIndent });
          level += openerIndent;
          if (next && next !== matchingClose && !keepNextCollectionWithCall) {
            pushLine();
          }
          continue;
        }
        if (char === "}" || char === "]" || char === ")") {
          const frame = stack.pop();
          const compactTransparentCallClose = char === ")" && frame?.opener === "(" && frame.indent === 0 && /^[}\]]$/.test(current.trim());
          if (current.trim() && !compactTransparentCallClose) {
            pushLine();
          }
          level = Math.max(level - (frame?.indent ?? 1), 0);
          currentIndentLevel = level;
          current = compactTransparentCallClose ? `${current.trim()}${char}` : char;
          continue;
        }
        if (char === ",") {
          current = current.trimEnd() + ",";
          pushLine();
          continue;
        }
        if (char === ":") {
          current = current.trimEnd() + ": ";
          continue;
        }
        current += char;
      }
      if (current.trim()) {
        pushLine();
      }
      return lines.join("\n");
    }
    function shouldFormatLogicalChainExpression(expression, options) {
      return expression.length > getPrintWidth(options) && /\s(?:and|or)\s/.test(expression) && !/[{}[\]()]/.test(expression) && splitLogicalChainExpression(expression).length > 1;
    }
    function formatLogicalChainExpression(expression, options) {
      if (!shouldFormatLogicalChainExpression(expression, options)) {
        return null;
      }
      return splitLogicalChainExpression(expression).join("\n");
    }
    function splitLogicalChainExpression(expression) {
      const parts = [];
      let current = "";
      let quote = null;
      let escaped = false;
      for (let index = 0; index < expression.length; index += 1) {
        const char = expression[index];
        if (quote) {
          current += char;
          if (escaped) {
            escaped = false;
            continue;
          }
          if (char === "\\") {
            escaped = true;
            continue;
          }
          if (char === quote) {
            quote = null;
          }
          continue;
        }
        if (char === '"' || char === "'" || char === "`") {
          quote = char;
          current += char;
          continue;
        }
        const logicalOperator = readLogicalOperatorAt(expression, index);
        if (logicalOperator && current.trim().length > 0) {
          parts.push(current.trimEnd());
          current = logicalOperator;
          index += logicalOperator.length - 1;
          while (index + 1 < expression.length && /\s/.test(expression[index + 1])) {
            index += 1;
          }
          current += " ";
          continue;
        }
        current += char;
      }
      if (current.trim().length > 0) {
        parts.push(current.trim());
      }
      return parts;
    }
    function readLogicalOperatorAt(expression, index) {
      const previous = index === 0 ? "" : expression[index - 1];
      if (previous && !/\s/.test(previous)) {
        return null;
      }
      if (expression.startsWith("and", index) && /\s/.test(expression[index + 3] ?? "")) {
        return "and";
      }
      if (expression.startsWith("or", index) && /\s/.test(expression[index + 2] ?? "")) {
        return "or";
      }
      return null;
    }
    function formatMultilineAttributeValue(value) {
      const lines = value.split("\n");
      while (lines.length > 0 && lines[0].trim() === "") {
        lines.shift();
      }
      while (lines.length > 0 && lines[lines.length - 1].trim() === "") {
        lines.pop();
      }
      const commonIndent = lines.reduce((min, line2) => {
        if (line2.trim() === "")
          return min;
        const indentLength = (line2.match(/^[ \t]*/) || [""])[0].length;
        return Math.min(min, indentLength);
      }, Number.MAX_SAFE_INTEGER);
      const normalizedIndent = Number.isFinite(commonIndent) ? commonIndent : 0;
      return lines.map((line2) => {
        const indentLength = (line2.match(/^[ \t]*/) || [""])[0].length;
        const trimmedLine = line2.slice(Math.min(indentLength, normalizedIndent));
        return trimmedLine.replace(/[ \t]+$/, "");
      });
    }
    function hasHandlebarsBlock(value) {
      return /\{%[-\s]*(if|for|asyncEach|asyncAll|block|macro|set|filter|call)\b/.test(value) && /\{%[-\s]*(end[a-zA-Z]*|else|elif|elseif)\b/.test(value);
    }
    function formatHandlebarsBlockValue(value, options) {
      const tokens = [];
      const mustacheRegex = /({{[\s\S]*?}}|{%[\s\S]*?%})/g;
      let lastIndex = 0;
      let match;
      while ((match = mustacheRegex.exec(value)) !== null) {
        const before = value.slice(lastIndex, match.index).trim();
        if (before) {
          tokens.push(before);
        }
        tokens.push(match[0].trim());
        lastIndex = match.index + match[0].length;
      }
      const remaining = value.slice(lastIndex).trim();
      if (remaining) {
        tokens.push(remaining);
      }
      const lines = [];
      let depth = 0;
      tokens.forEach((token) => {
        const isClosing = /^\{%[-\s]*(end|endeach|endall)/.test(token);
        const isElse = /^\{%[-\s]*(else|elif|elseif)\b/.test(token);
        const isBlockOpen = /^\{%[-\s]*(if|for|asyncEach|asyncAll|block|macro|set|filter|call)\b/.test(token);
        if (isClosing || isElse) {
          depth = Math.max(depth - 1, 0);
        }
        lines.push(indentWithDepth(token, depth, options));
        if (isBlockOpen || isElse) {
          depth += 1;
        }
      });
      return lines;
    }
    function formatAttributeBlockBody(value) {
      return value.split("\n").map((line2) => line2.replace(/[ \t]+$/, "")).filter((line2, index, lines) => {
        if (line2.trim() !== "") {
          return true;
        }
        return index > 0 && index < lines.length - 1;
      }).map((line2) => line2.trim()).filter((line2) => line2.length > 0);
    }
  }
});

// node_modules/prettier-plugin-nunjucks/dist/plugin.js
var require_plugin = __commonJS({
  "node_modules/prettier-plugin-nunjucks/dist/plugin.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.defaultOptions = exports.options = exports.printers = exports.parsers = exports.languages = void 0;
    var parser_1 = require_parser();
    var printer_1 = require_printer();
    exports.languages = [
      {
        name: "Nunjucks",
        parsers: ["nunjucks"],
        extensions: [".njk", ".nunjucks", ".nunj"],
        aliases: ["nunjucks", "njk", "nunj"],
        vscodeLanguageIds: ["nunjucks"]
      }
    ];
    exports.parsers = {
      nunjucks: {
        parse: parser_1.parse,
        astFormat: "nunjucks-ast",
        locStart: parser_1.locStart,
        locEnd: parser_1.locEnd
      }
    };
    exports.printers = {
      "nunjucks-ast": printer_1.printer
    };
    exports.options = {
      blockTags: {
        since: "0.1.2",
        category: "Nunjucks",
        type: "string",
        array: true,
        default: [{ value: [] }],
        description: "Additional Nunjucks statement tags that should be parsed as block tags."
      },
      inlineTags: {
        since: "0.1.2",
        category: "Nunjucks",
        type: "string",
        array: true,
        default: [{ value: [] }],
        description: "Nunjucks statement tags that should stay inline even when known as block tags."
      },
      forkTags: {
        since: "0.1.2",
        category: "Nunjucks",
        type: "string",
        array: true,
        default: [{ value: [] }],
        description: "Additional Nunjucks statement tags that should be parsed as branch/fork tags inside custom blocks."
      },
      classAttributeLayout: {
        since: "0.2.0",
        category: "HTML",
        type: "choice",
        default: "auto",
        description: "Control whether class attribute values may use multiple lines.",
        choices: [
          {
            value: "auto",
            description: "Wrap long and conditional class attributes using the default formatting rules."
          },
          {
            value: "single-line",
            description: "Keep class attribute values on a single physical line."
          }
        ]
      }
    };
    exports.defaultOptions = {};
  }
});
export default require_plugin();
