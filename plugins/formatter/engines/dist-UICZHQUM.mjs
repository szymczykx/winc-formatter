import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  require_prettier
} from "./chunk-4LAULEOQ.mjs";
import "./chunk-GBKEEOLI.mjs";
import {
  __commonJS
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/@shopify/liquid-html-parser/dist/types.js
var require_types = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.nonTraversableProperties = exports.LoopNamedTags = exports.LiquidNodeTypes = exports.HtmlNodeTypes = exports.Comparators = exports.RawTags = exports.NamedTags = exports.NodeTypes = void 0;
    var NodeTypes;
    (function(NodeTypes2) {
      NodeTypes2["Document"] = "Document";
      NodeTypes2["LiquidRawTag"] = "LiquidRawTag";
      NodeTypes2["LiquidTag"] = "LiquidTag";
      NodeTypes2["LiquidBranch"] = "LiquidBranch";
      NodeTypes2["LiquidVariableOutput"] = "LiquidVariableOutput";
      NodeTypes2["HtmlSelfClosingElement"] = "HtmlSelfClosingElement";
      NodeTypes2["HtmlVoidElement"] = "HtmlVoidElement";
      NodeTypes2["HtmlDoctype"] = "HtmlDoctype";
      NodeTypes2["HtmlComment"] = "HtmlComment";
      NodeTypes2["HtmlElement"] = "HtmlElement";
      NodeTypes2["HtmlDanglingMarkerClose"] = "HtmlDanglingMarkerClose";
      NodeTypes2["HtmlRawNode"] = "HtmlRawNode";
      NodeTypes2["AttrSingleQuoted"] = "AttrSingleQuoted";
      NodeTypes2["AttrDoubleQuoted"] = "AttrDoubleQuoted";
      NodeTypes2["AttrUnquoted"] = "AttrUnquoted";
      NodeTypes2["AttrEmpty"] = "AttrEmpty";
      NodeTypes2["TextNode"] = "TextNode";
      NodeTypes2["YAMLFrontmatter"] = "YAMLFrontmatter";
      NodeTypes2["LiquidVariable"] = "LiquidVariable";
      NodeTypes2["LiquidFilter"] = "LiquidFilter";
      NodeTypes2["NamedArgument"] = "NamedArgument";
      NodeTypes2["LiquidLiteral"] = "LiquidLiteral";
      NodeTypes2["BooleanExpression"] = "BooleanExpression";
      NodeTypes2["String"] = "String";
      NodeTypes2["Number"] = "Number";
      NodeTypes2["Range"] = "Range";
      NodeTypes2["VariableLookup"] = "VariableLookup";
      NodeTypes2["Comparison"] = "Comparison";
      NodeTypes2["LogicalExpression"] = "LogicalExpression";
      NodeTypes2["AssignMarkup"] = "AssignMarkup";
      NodeTypes2["BlockMarkup"] = "BlockMarkup";
      NodeTypes2["ContentForMarkup"] = "ContentForMarkup";
      NodeTypes2["CycleMarkup"] = "CycleMarkup";
      NodeTypes2["ForMarkup"] = "ForMarkup";
      NodeTypes2["PaginateMarkup"] = "PaginateMarkup";
      NodeTypes2["RawMarkup"] = "RawMarkup";
      NodeTypes2["RenderMarkup"] = "RenderMarkup";
      NodeTypes2["SectionMarkup"] = "SectionMarkup";
      NodeTypes2["RenderVariableExpression"] = "RenderVariableExpression";
      NodeTypes2["RenderAliasExpression"] = "RenderAliasExpression";
      NodeTypes2["LiquidDocDescriptionNode"] = "LiquidDocDescriptionNode";
      NodeTypes2["LiquidDocParamNode"] = "LiquidDocParamNode";
      NodeTypes2["LiquidDocExampleNode"] = "LiquidDocExampleNode";
      NodeTypes2["LiquidDocPromptNode"] = "LiquidDocPromptNode";
      NodeTypes2["LiquidErrorNode"] = "LiquidErrorNode";
    })(NodeTypes || (exports.NodeTypes = NodeTypes = {}));
    var NamedTags;
    (function(NamedTags2) {
      NamedTags2["assign"] = "assign";
      NamedTags2["block"] = "block";
      NamedTags2["capture"] = "capture";
      NamedTags2["case"] = "case";
      NamedTags2["content_for"] = "content_for";
      NamedTags2["cycle"] = "cycle";
      NamedTags2["decrement"] = "decrement";
      NamedTags2["echo"] = "echo";
      NamedTags2["elsif"] = "elsif";
      NamedTags2["for"] = "for";
      NamedTags2["form"] = "form";
      NamedTags2["if"] = "if";
      NamedTags2["ifchanged"] = "ifchanged";
      NamedTags2["include"] = "include";
      NamedTags2["increment"] = "increment";
      NamedTags2["layout"] = "layout";
      NamedTags2["liquid"] = "liquid";
      NamedTags2["paginate"] = "paginate";
      NamedTags2["partial"] = "partial";
      NamedTags2["render"] = "render";
      NamedTags2["section"] = "section";
      NamedTags2["sections"] = "sections";
      NamedTags2["tablerow"] = "tablerow";
      NamedTags2["unless"] = "unless";
      NamedTags2["when"] = "when";
    })(NamedTags || (exports.NamedTags = NamedTags = {}));
    var RawTags;
    (function(RawTags2) {
      RawTags2["comment"] = "comment";
      RawTags2["doc"] = "doc";
      RawTags2["javascript"] = "javascript";
      RawTags2["raw"] = "raw";
      RawTags2["schema"] = "schema";
      RawTags2["style"] = "style";
      RawTags2["stylesheet"] = "stylesheet";
    })(RawTags || (exports.RawTags = RawTags = {}));
    var Comparators;
    (function(Comparators2) {
      Comparators2["CONTAINS"] = "contains";
      Comparators2["EQUAL"] = "==";
      Comparators2["GREATER_THAN"] = ">";
      Comparators2["GREATER_THAN_OR_EQUAL"] = ">=";
      Comparators2["LESS_THAN"] = "<";
      Comparators2["LESS_THAN_OR_EQUAL"] = "<=";
      Comparators2["NOT_EQUAL"] = "!=";
      Comparators2["NOT_EQUAL_ALT"] = "<>";
    })(Comparators || (exports.Comparators = Comparators = {}));
    exports.HtmlNodeTypes = [
      NodeTypes.HtmlElement,
      NodeTypes.HtmlDanglingMarkerClose,
      NodeTypes.HtmlRawNode,
      NodeTypes.HtmlVoidElement,
      NodeTypes.HtmlSelfClosingElement
    ];
    exports.LiquidNodeTypes = [
      NodeTypes.LiquidTag,
      NodeTypes.LiquidVariableOutput,
      NodeTypes.LiquidBranch,
      NodeTypes.LiquidRawTag
    ];
    exports.LoopNamedTags = [NamedTags.for, NamedTags.tablerow];
    exports.nonTraversableProperties = /* @__PURE__ */ new Set([
      "parentNode",
      "prev",
      "next",
      "firstChild",
      "lastChild"
    ]);
  }
});

// node_modules/@shopify/liquid-html-parser/dist/utils.js
var require_utils = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.assertNever = assertNever;
    exports.locStart = locStart;
    exports.locEnd = locEnd;
    exports.deepGet = deepGet;
    exports.dropLast = dropLast;
    function assertNever(x) {
      throw new Error(`Unexpected object: ${x.type}`);
    }
    function locStart(node) {
      return node.position.start;
    }
    function locEnd(node) {
      return node.position.end;
    }
    function deepGet(path, obj) {
      return path.reduce((curr, k) => {
        if (curr && curr[k] !== void 0)
          return curr[k];
        return void 0;
      }, obj);
    }
    function dropLast(n, xs) {
      const result = [...xs];
      for (let i = 0; i < n; i++) {
        result.pop();
      }
      return result;
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tag-definitions.js
var require_tag_definitions = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tag-definitions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TagKind = void 0;
    exports.isStructuralEndTag = isStructuralEndTag;
    var TagKind;
    (function(TagKind2) {
      TagKind2["Block"] = "block";
      TagKind2["Tag"] = "tag";
      TagKind2["Raw"] = "raw";
    })(TagKind || (exports.TagKind = TagKind = {}));
    function isStructuralEndTag(_innerName, def) {
      return def !== void 0;
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/raw-body.js
var require_raw_body = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/raw-body.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RawBodyEndCache = void 0;
    exports.rawBodyRuleLookup = rawBodyRuleLookup;
    exports.liquidTagTokenName = liquidTagTokenName;
    exports.findRawBodyEnd = findRawBodyEnd;
    exports.findRawLineBodyEnd = findRawLineBodyEnd;
    var tag_definitions_1 = require_tag_definitions();
    var RUBY_WHITESPACE = "[ \\t\\n\\v\\f\\r]";
    var FULL_TOKEN = new RegExp(`^\\{%-?${RUBY_WHITESPACE}*(#|\\w+)${RUBY_WHITESPACE}*[\\s\\S]*?-?%\\}$`);
    var TRAILING_TAG_NAME = new RegExp(`\\{%-?${RUBY_WHITESPACE}*(\\w+)`, "y");
    var LIQUID_TAG_NAME = /^(#|\w+)/;
    var RUBY_LINE_INDENT = /^[ \t\v\f\r]*$/;
    var TAG_OR_VARIABLE_START = /\{[{%]/g;
    function rawBodyRuleLookup(tagForName) {
      return (name) => {
        const def = tagForName(name);
        return def?.kind === tag_definitions_1.TagKind.Raw ? def.body : void 0;
      };
    }
    function liquidTagTokenName(token) {
      return FULL_TOKEN.exec(token)?.[1];
    }
    var RawBodyEndCache = class {
      source;
      lastIndexes = /* @__PURE__ */ new Map();
      known = /* @__PURE__ */ new Map();
      constructor(source) {
        this.source = source;
      }
      /** Whether `source` has no `name` at or after `from`. */
      absentFrom(name, from) {
        let index = this.lastIndexes.get(name);
        if (index === void 0) {
          index = this.source.lastIndexOf(name);
          this.lastIndexes.set(name, index);
        }
        return index < from;
      }
      /**
       * The ends that searches for bodies of `tagName` under `rule` found, by where
       * a search from that position starts.
       */
      knownEnds(tagName, rule) {
        let entry = this.known.get(tagName);
        if (entry?.rule !== rule) {
          entry = { rule, ends: /* @__PURE__ */ new Map() };
          this.known.set(tagName, entry);
        }
        return entry.ends;
      }
    };
    exports.RawBodyEndCache = RawBodyEndCache;
    function findRawBodyEnd(source, bodyStart, tagName, rule, ruleFor, cache) {
      const endName = `end${tagName}`;
      if (cache?.absentFrom(endName, bodyStart))
        return null;
      const knownEnds = cache?.knownEnds(tagName, rule);
      const known = knownEnds?.get(bodyStart);
      if (known !== void 0)
        return known;
      const nests = rule.sameName === "nests";
      const open = [];
      const read = [];
      const finish = (end) => {
        if (knownEnds) {
          for (const start of open)
            knownEnds.set(start, null);
          for (const start of read)
            knownEnds.set(start, end);
        }
        return end;
      };
      let tokenStart = bodyStart;
      let depth = 1;
      while (tokenStart < source.length) {
        if (knownEnds && !nests) {
          const earlier = knownEnds.get(tokenStart);
          if (earlier !== void 0)
            return finish(earlier);
          read.push(tokenStart);
        }
        TAG_OR_VARIABLE_START.lastIndex = tokenStart;
        if (source[tokenStart] !== "{" || source[tokenStart + 1] !== "%" && source[tokenStart + 1] !== "{") {
          const next = TAG_OR_VARIABLE_START.exec(source);
          if (!next)
            return finish(null);
          tokenStart = next.index;
        }
        const tokenEnd = source[tokenStart + 1] === "%" ? tagTokenEnd(source, tokenStart + 2) : variableTokenEnd(source, tokenStart + 2);
        const token = source.slice(tokenStart, tokenEnd);
        const tag = tokenTag(token, rule.delimiter);
        if (tag?.[1] === endName) {
          depth -= 1;
          const tagStart = tokenStart + tag.index;
          const end = {
            tagStart,
            tagEnd: tokenEnd,
            wsStart: source[tagStart + 2] === "-" ? "-" : "",
            wsEnd: token[token.length - 3] === "-" ? "-" : ""
          };
          if (depth === 0)
            return finish(end);
          const nested = open.pop();
          if (knownEnds && nested !== void 0)
            knownEnds.set(nested, end);
        } else if (tag?.[1] === tagName) {
          if (rule.sameName === "rejected")
            return finish(null);
          if (nests) {
            depth += 1;
            if (knownEnds)
              open.push(tokenEnd);
          }
        } else if (tag && rule.opaque.includes(tag[1])) {
          const innerRule = ruleFor(tag[1]);
          if (innerRule) {
            const innerEnd = findRawBodyEnd(source, tokenEnd, tag[1], innerRule, ruleFor, cache);
            if (!innerEnd)
              return finish(null);
            tokenStart = innerEnd.tagEnd;
            continue;
          }
        }
        tokenStart = tokenEnd;
      }
      return finish(null);
    }
    function findRawLineBodyEnd(source, lines, from, tagName, rule, ruleFor) {
      if (!rule.closesInLiquidTag)
        return null;
      const endName = `end${tagName}`;
      let depth = 1;
      for (let index = from; index < lines.length; index++) {
        const name = lineTagName(source, lines[index]);
        if (name === endName) {
          depth -= 1;
          if (depth === 0)
            return index;
        } else if (name === tagName) {
          if (rule.sameName === "rejected")
            return null;
          if (rule.sameName === "nests")
            depth += 1;
        } else if (name !== void 0 && rule.opaque.includes(name)) {
          const innerRule = ruleFor(name);
          if (innerRule) {
            const innerEnd = findRawLineBodyEnd(source, lines, index + 1, name, innerRule, ruleFor);
            if (innerEnd === null)
              return null;
            index = innerEnd;
          }
        }
      }
      return null;
    }
    function tokenTag(token, delimiter) {
      if (!token.endsWith("%}"))
        return void 0;
      if (delimiter === "leading") {
        return FULL_TOKEN.exec(token) ?? void 0;
      }
      for (let offset = token.lastIndexOf("{%", token.length - 3); offset !== -1; offset = token.lastIndexOf("{%", offset - 1)) {
        TRAILING_TAG_NAME.lastIndex = offset;
        const match = TRAILING_TAG_NAME.exec(token);
        if (match)
          return match;
        if (offset === 0)
          break;
      }
      return void 0;
    }
    function lineTagName(source, line) {
      const lineStart = source.lastIndexOf("\n", line.nameOffset - 1) + 1;
      if (!RUBY_LINE_INDENT.test(source.slice(lineStart, line.nameOffset)))
        return void 0;
      return LIQUID_TAG_NAME.exec(line.tagName)?.[1];
    }
    function tagTokenEnd(source, afterOpen) {
      const close = source.indexOf("%}", afterOpen);
      return close === -1 ? afterOpen : close + 2;
    }
    function variableTokenEnd(source, afterOpen) {
      let position = afterOpen;
      let current = source[position++];
      let next = current;
      while (next !== void 0) {
        while (current !== void 0 && current !== "}" && current !== "{") {
          current = source[position++];
        }
        if (current === void 0 || position >= source.length)
          return source.length;
        next = source[position++];
        if (current === "}")
          return next === "}" ? position : position - 1;
        if (current === "{" && next === "%")
          return tagTokenEnd(source, position);
        current = next;
      }
      return source.length;
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/if.js
var require_if = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/if.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.unlessTag = exports.ifTag = void 0;
    exports.elsifBranchParse = elsifBranchParse;
    var tag_definitions_1 = require_tag_definitions();
    function parseConditionalExpression(_name, markup, _parser) {
      return markup.conditionalExpression();
    }
    exports.ifTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: ["elsif", "else"],
      parse: parseConditionalExpression
    };
    exports.unlessTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: ["elsif", "else"],
      parse: parseConditionalExpression
    };
    function elsifBranchParse(_name, markup) {
      return markup.conditionalExpression();
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/markup/tokenizer.js
var require_tokenizer = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/markup/tokenizer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MarkupTokenType = void 0;
    exports.tokenizeMarkup = tokenizeMarkup;
    var MarkupTokenType;
    (function(MarkupTokenType2) {
      MarkupTokenType2["Id"] = "Id";
      MarkupTokenType2["String"] = "String";
      MarkupTokenType2["Number"] = "Number";
      MarkupTokenType2["Dot"] = "Dot";
      MarkupTokenType2["DotDot"] = "DotDot";
      MarkupTokenType2["Pipe"] = "Pipe";
      MarkupTokenType2["Colon"] = "Colon";
      MarkupTokenType2["Comma"] = "Comma";
      MarkupTokenType2["OpenRound"] = "OpenRound";
      MarkupTokenType2["CloseRound"] = "CloseRound";
      MarkupTokenType2["OpenSquare"] = "OpenSquare";
      MarkupTokenType2["CloseSquare"] = "CloseSquare";
      MarkupTokenType2["Dash"] = "Dash";
      MarkupTokenType2["Comparison"] = "Comparison";
      MarkupTokenType2["Equality"] = "Equality";
      MarkupTokenType2["Logical"] = "Logical";
      MarkupTokenType2["EndOfString"] = "EndOfString";
    })(MarkupTokenType || (exports.MarkupTokenType = MarkupTokenType = {}));
    var ID_RE = /[a-zA-Z_][\w-]*\??/y;
    var NUMBER_RE = /\d[\d_]*(\.\d[\d_]*)?/y;
    var WHITESPACE_RE = /\s+/y;
    var SINGLE_STRING_RE = /'[^']*'/y;
    var DOUBLE_STRING_RE = /"[^"]*"/y;
    function isDigit(c) {
      return c >= 48 && c <= 57;
    }
    function mayBeWhitespace(c) {
      return c <= 32 || c >= 160;
    }
    function tokenizeMarkup(markup, startOffset = 0) {
      const tokens = [];
      let pos = 0;
      let lastTokenType;
      while (pos < markup.length) {
        if (mayBeWhitespace(markup.charCodeAt(pos))) {
          WHITESPACE_RE.lastIndex = pos;
          if (WHITESPACE_RE.test(markup)) {
            pos = WHITESPACE_RE.lastIndex;
            continue;
          }
        }
        const ch = markup[pos];
        const next = pos + 1 < markup.length ? markup[pos + 1] : "";
        if (ch === "'" || ch === '"') {
          const re = ch === "'" ? SINGLE_STRING_RE : DOUBLE_STRING_RE;
          re.lastIndex = pos;
          if (re.test(markup)) {
            const value = markup.slice(pos, re.lastIndex);
            tokens.push({
              type: MarkupTokenType.String,
              value,
              start: pos + startOffset,
              end: re.lastIndex + startOffset
            });
            lastTokenType = MarkupTokenType.String;
            pos = re.lastIndex;
            continue;
          }
        }
        if (ch === "-" && isDigit(markup.charCodeAt(pos + 1))) {
          NUMBER_RE.lastIndex = pos + 1;
          if (NUMBER_RE.test(markup)) {
            const value = markup.slice(pos, NUMBER_RE.lastIndex);
            tokens.push({
              type: MarkupTokenType.Number,
              value,
              start: pos + startOffset,
              end: NUMBER_RE.lastIndex + startOffset
            });
            lastTokenType = MarkupTokenType.Number;
            pos = NUMBER_RE.lastIndex;
            continue;
          }
        }
        if (isDigit(markup.charCodeAt(pos))) {
          NUMBER_RE.lastIndex = pos;
          if (NUMBER_RE.test(markup)) {
            const matchEnd = NUMBER_RE.lastIndex;
            const value = markup.slice(pos, matchEnd);
            tokens.push({
              type: MarkupTokenType.Number,
              value,
              start: pos + startOffset,
              end: matchEnd + startOffset
            });
            lastTokenType = MarkupTokenType.Number;
            pos = matchEnd;
            continue;
          }
        }
        ID_RE.lastIndex = pos;
        if (ID_RE.test(markup)) {
          const value = markup.slice(pos, ID_RE.lastIndex);
          let type = MarkupTokenType.Id;
          if (lastTokenType !== MarkupTokenType.Dot) {
            if (value === "contains")
              type = MarkupTokenType.Comparison;
            else if (value === "and" || value === "or")
              type = MarkupTokenType.Logical;
          }
          tokens.push({ type, value, start: pos + startOffset, end: ID_RE.lastIndex + startOffset });
          lastTokenType = type;
          pos = ID_RE.lastIndex;
          continue;
        }
        if (next !== "") {
          const two = ch + next;
          if (two === "==" || two === "!=" || two === "<>") {
            tokens.push({
              type: MarkupTokenType.Equality,
              value: two,
              start: pos + startOffset,
              end: pos + 2 + startOffset
            });
            lastTokenType = MarkupTokenType.Equality;
            pos += 2;
            continue;
          }
          if (two === ">=" || two === "<=") {
            tokens.push({
              type: MarkupTokenType.Comparison,
              value: two,
              start: pos + startOffset,
              end: pos + 2 + startOffset
            });
            lastTokenType = MarkupTokenType.Comparison;
            pos += 2;
            continue;
          }
          if (two === "..") {
            tokens.push({
              type: MarkupTokenType.DotDot,
              value: "..",
              start: pos + startOffset,
              end: pos + 2 + startOffset
            });
            lastTokenType = MarkupTokenType.DotDot;
            pos += 2;
            continue;
          }
        }
        const singleCharToken = singleChar(ch);
        if (singleCharToken !== void 0) {
          tokens.push({
            type: singleCharToken,
            value: ch,
            start: pos + startOffset,
            end: pos + 1 + startOffset
          });
          lastTokenType = singleCharToken;
          pos += 1;
          continue;
        }
        pos += 1;
      }
      tokens.push({
        type: MarkupTokenType.EndOfString,
        value: "",
        start: markup.length + startOffset,
        end: markup.length + startOffset
      });
      return tokens;
    }
    function singleChar(ch) {
      switch (ch) {
        case ".":
          return MarkupTokenType.Dot;
        case "|":
          return MarkupTokenType.Pipe;
        case ":":
          return MarkupTokenType.Colon;
        case ",":
          return MarkupTokenType.Comma;
        case "(":
          return MarkupTokenType.OpenRound;
        case ")":
          return MarkupTokenType.CloseRound;
        case "[":
          return MarkupTokenType.OpenSquare;
        case "]":
          return MarkupTokenType.CloseSquare;
        case "-":
          return MarkupTokenType.Dash;
        case ">":
          return MarkupTokenType.Comparison;
        case "<":
          return MarkupTokenType.Comparison;
        case "=":
          return MarkupTokenType.Equality;
        default:
          return void 0;
      }
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/case.js
var require_case = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/case.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.caseTag = void 0;
    exports.whenBranchParse = whenBranchParse;
    var tokenizer_1 = require_tokenizer();
    var tag_definitions_1 = require_tag_definitions();
    var types_1 = require_types();
    exports.caseTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: ["when", "else"],
      parse(_name, markup, _parser) {
        return markup.valueExpression();
      }
    };
    function whenBranchParse(_name, markup) {
      const values = [markup.valueExpression()];
      while (true) {
        if (markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma)) {
          if (markup.isLax() && !markup.atValueStart())
            break;
          values.push(markup.valueExpression());
          continue;
        }
        const token = markup.peek();
        if (token.type === tokenizer_1.MarkupTokenType.Logical && token.value === "or") {
          markup.consume(tokenizer_1.MarkupTokenType.Logical);
          if (markup.isLax() && !markup.atValueStart())
            break;
          values.push(markup.valueExpression());
          continue;
        }
        break;
      }
      const trailingColon = markup.peek();
      const lastValue = values[values.length - 1];
      if (trailingColon.type === tokenizer_1.MarkupTokenType.Colon && markup.look(tokenizer_1.MarkupTokenType.EndOfString, 1) && lastValue.type === types_1.NodeTypes.String && lastValue.position.end === trailingColon.start) {
        markup.consume(tokenizer_1.MarkupTokenType.Colon);
      }
      if (markup.isLax() && !markup.isAtEnd()) {
        markup.discardTrailing();
      }
      return values;
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/for.js
var require_for = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/for.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.tablerowTag = exports.forTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    function parseForMarkup(_name, markup, _parser) {
      const nameToken = markup.consume(tokenizer_1.MarkupTokenType.Id);
      if (!markup.id("in")) {
        throw new Error("Expected 'in'");
      }
      const collection = markup.valueExpression();
      const reversed = markup.id("reversed");
      const args = [];
      while (!markup.isAtEnd()) {
        markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma);
        if (markup.isLax()) {
          try {
            args.push(markup.namedArgument());
          } catch {
            break;
          }
        } else {
          args.push(markup.namedArgument());
        }
      }
      return {
        type: types_1.NodeTypes.ForMarkup,
        variableName: nameToken.value,
        collection,
        reversed,
        args,
        position: { start: nameToken.start, end: markup.peek().start },
        source: collection.source
      };
    }
    exports.forTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: ["else"],
      parse: parseForMarkup
    };
    exports.tablerowTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: ["else"],
      parse: parseForMarkup
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/assign.js
var require_assign = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/assign.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.assignTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    exports.assignTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        const start = markup.peek().start;
        let name;
        if (markup.isLax()) {
          const raw = markup.consumeRawUntil(tokenizer_1.MarkupTokenType.Equality);
          const runs = raw.match(/[\w\-.[\]()]+/g);
          name = runs ? runs[runs.length - 1] : "";
          if (name.length === 0) {
            throw new Error("Expected an assignment target before '=' in assign tag");
          }
        } else {
          name = markup.consume(tokenizer_1.MarkupTokenType.Id).value;
        }
        const eqToken = markup.consume(tokenizer_1.MarkupTokenType.Equality);
        if (eqToken.value !== "=") {
          throw new Error("Expected '=' in assign tag");
        }
        const value = markup.liquidVariable();
        return {
          type: types_1.NodeTypes.AssignMarkup,
          name,
          value,
          position: { start, end: markup.peek().start },
          source: value.source
        };
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/echo.js
var require_echo = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/echo.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.echoTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.echoTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        return markup.liquidVariable();
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/render.js
var require_render = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/render.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.includeTag = exports.renderTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    function looksLikeNamedArgument(markup) {
      return markup.look(tokenizer_1.MarkupTokenType.Id) && markup.look(tokenizer_1.MarkupTokenType.Colon, 1);
    }
    function parseRenderMarkup(_name, markup, _parser, allowAnyTemplateName = false) {
      const snippet = markup.valueExpression();
      if (!allowAnyTemplateName && snippet.type !== types_1.NodeTypes.String && snippet.type !== types_1.NodeTypes.VariableLookup) {
        throw new Error(`Expected string or variable lookup for snippet, got ${snippet.type}`);
      }
      let variable = null;
      let alias = null;
      let kind = null;
      const kwStart = markup.peek().start;
      if (markup.id("for")) {
        kind = "for";
      } else if (markup.id("with")) {
        kind = "with";
      }
      if (kind !== null) {
        const name = markup.valueExpression();
        variable = {
          type: types_1.NodeTypes.RenderVariableExpression,
          kind,
          name,
          position: { start: kwStart, end: name.position.end },
          source: name.source
        };
      }
      const asStart = markup.peek().start;
      if (markup.id("as")) {
        const aliasToken = markup.consume(tokenizer_1.MarkupTokenType.Id);
        alias = {
          type: types_1.NodeTypes.RenderAliasExpression,
          value: aliasToken.value,
          position: { start: asStart, end: aliasToken.end },
          source: snippet.source
        };
      }
      const args = [];
      markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma);
      while (looksLikeNamedArgument(markup)) {
        args.push(markup.namedArgument());
        markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma);
      }
      const end = markup.peek().start;
      return {
        type: types_1.NodeTypes.RenderMarkup,
        snippet,
        variable,
        alias,
        args,
        position: { start: snippet.position.start, end },
        source: snippet.source
      };
    }
    exports.renderTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse: parseRenderMarkup
    };
    exports.includeTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse: (name, markup, parser) => parseRenderMarkup(name, markup, parser, true)
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/cycle.js
var require_cycle = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/cycle.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.cycleTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    exports.cycleTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        const first = markup.valueExpression();
        let groupName = null;
        const args = [];
        if (markup.consumeOptional(tokenizer_1.MarkupTokenType.Colon)) {
          groupName = first;
          args.push(markup.valueExpression());
        } else {
          args.push(first);
        }
        while (markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma)) {
          if (markup.isLax() && markup.isAtEnd())
            break;
          args.push(markup.valueExpression());
        }
        return {
          type: types_1.NodeTypes.CycleMarkup,
          groupName,
          args,
          position: { start: first.position.start, end: markup.peek().start },
          source: first.source
        };
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/section.js
var require_section = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/section.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sectionTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    exports.sectionTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        const name = markup.valueExpression();
        if (name.type !== types_1.NodeTypes.String) {
          throw new Error(`Expected string for section name, got ${name.type}`);
        }
        const args = [];
        if (markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma)) {
          args.push(...markup.blockNamedArguments());
        }
        return {
          type: types_1.NodeTypes.SectionMarkup,
          name,
          args,
          position: { start: name.position.start, end: markup.peek().start },
          source: name.source
        };
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/content-for.js
var require_content_for = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/content-for.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.contentForTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    exports.contentForTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        const contentForType = markup.valueExpression();
        if (contentForType.type !== types_1.NodeTypes.String) {
          throw new Error(`Expected string for content_for type, got ${contentForType.type}`);
        }
        const args = [];
        markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma);
        while (markup.look(tokenizer_1.MarkupTokenType.Id)) {
          try {
            args.push(markup.namedArgument());
          } catch {
            break;
          }
          markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma);
        }
        return {
          type: types_1.NodeTypes.ContentForMarkup,
          contentForType,
          args,
          position: { start: contentForType.position.start, end: markup.peek().start },
          source: contentForType.source
        };
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/block.js
var require_block = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/block.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.blockTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    var BLOCK_TYPE_REGEX = /^_?[a-zA-Z0-9][\w-]*$/;
    var APP_BLOCK_TYPE_REGEX = /^shopify:\/\/apps\/[A-Za-z0-9][A-Za-z0-9_-]*\/blocks\/[A-Za-z0-9][A-Za-z0-9_-]*\/[0-9A-Fa-f]{8}(?:-[0-9A-Fa-f]{4}){3}-[0-9A-Fa-f]{12}$/;
    exports.blockTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: [],
      parse(_name, markup, _parser) {
        if (markup.isAtEnd()) {
          throw new Error("in 'block' - missing block type");
        }
        const name = markup.valueExpression();
        if (name.type !== types_1.NodeTypes.String) {
          throw new Error("in 'block' - file name must be a string literal");
        }
        if (!BLOCK_TYPE_REGEX.test(name.value) && !APP_BLOCK_TYPE_REGEX.test(name.value)) {
          throw new Error(`in 'block' - '${name.value}' is not a valid block type`);
        }
        let args = [];
        if (markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma) && !markup.isAtEnd()) {
          args = markup.blockNamedArguments();
        }
        if (!markup.isAtEnd()) {
          const token = markup.peek();
          throw new Error(`Unexpected token in 'block' tag: ${token.value}`);
        }
        return {
          type: types_1.NodeTypes.BlockMarkup,
          name,
          args,
          position: { start: name.position.start, end: markup.peek().start },
          source: name.source
        };
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/paginate.js
var require_paginate = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/paginate.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.paginateTag = void 0;
    var tokenizer_1 = require_tokenizer();
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    exports.paginateTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: [],
      parse(_name, markup, _parser) {
        const collection = markup.valueExpression();
        if (!markup.id("by")) {
          throw new Error("Expected 'by' in paginate tag");
        }
        const pageSize = markup.valueExpression();
        const args = [];
        if (markup.consumeOptional(tokenizer_1.MarkupTokenType.Comma)) {
          args.push(...markup.namedArguments());
        } else if (markup.isTolerant() && markup.peek().type === tokenizer_1.MarkupTokenType.Id) {
          args.push(...markup.namedArguments());
        }
        return {
          type: types_1.NodeTypes.PaginateMarkup,
          collection,
          pageSize,
          args,
          position: { start: collection.position.start, end: markup.peek().start },
          source: collection.source
        };
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/form.js
var require_form = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/form.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.formTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: [],
      parse(_name, markup, _parser) {
        return markup.arguments();
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/increment.js
var require_increment = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/increment.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.incrementTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.incrementTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        return markup.variableLookup();
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/decrement.js
var require_decrement = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/decrement.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.decrementTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.decrementTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        return markup.variableLookup();
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/capture.js
var require_capture = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/capture.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.captureTag = void 0;
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    var CAPTURE_NAME = /((?:\(?[\w\-.[\]]\)?)+)/;
    exports.captureTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: [],
      parse(_name, markup, _parser) {
        if (markup.isLax()) {
          const { source, bodyStart, bodyEnd } = markup.bodyContext();
          const match = CAPTURE_NAME.exec(source.slice(bodyStart, bodyEnd));
          if (match) {
            return {
              type: types_1.NodeTypes.VariableLookup,
              name: match[1],
              lookups: [],
              position: { start: bodyStart, end: bodyEnd },
              source
            };
          }
        }
        return markup.variableLookup();
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/layout.js
var require_layout = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/layout.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.layoutTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.layoutTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        return markup.valueExpression();
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/sections.js
var require_sections = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/sections.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sectionsTag = void 0;
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    exports.sectionsTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markup, _parser) {
        const expr = markup.valueExpression();
        if (expr.type !== types_1.NodeTypes.String) {
          throw new Error(`Expected string for sections name, got ${expr.type}`);
        }
        return expr;
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/partial.js
var require_partial = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/partial.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.partialTag = void 0;
    var types_1 = require_types();
    var tag_definitions_1 = require_tag_definitions();
    exports.partialTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: [],
      parse(_name, markup, _parser) {
        const expr = markup.valueExpression();
        if (expr.type !== types_1.NodeTypes.String) {
          throw new Error(`Expected string for partial name, got ${expr.type}`);
        }
        return expr;
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/ifchanged.js
var require_ifchanged = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/ifchanged.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ifchangedTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.ifchangedTag = {
      kind: tag_definitions_1.TagKind.Block,
      branches: [],
      parse(_name, _markup, _parser) {
        return null;
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/break.js
var require_break = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/break.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.breakTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.breakTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(name, markup, _parser) {
        if (!markup.isAtEnd()) {
          throw new Error(`'${name}' tag does not accept markup`);
        }
        return "";
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/continue.js
var require_continue = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/continue.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.continueTag = void 0;
    var tag_definitions_1 = require_tag_definitions();
    exports.continueTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(name, markup, _parser) {
        if (!markup.isAtEnd()) {
          throw new Error(`'${name}' tag does not accept markup`);
        }
        return "";
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/raw.js
var require_raw = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/raw.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.stylesheetRaw = exports.styleRaw = exports.schemaRaw = exports.javascriptRaw = exports.rawRaw = exports.docRaw = exports.commentRaw = void 0;
    var tag_definitions_1 = require_tag_definitions();
    var LIQUID_RAW_BODY = {
      delimiter: "trailing",
      sameName: "ignored",
      opaque: [],
      closesInLiquidTag: false
    };
    var LIQUID_DOC_BODY = { ...LIQUID_RAW_BODY, sameName: "rejected" };
    var LIQUID_COMMENT_BODY = {
      delimiter: "leading",
      sameName: "nests",
      opaque: ["raw"],
      closesInLiquidTag: true
    };
    var LIQUID_BLOCK_BODY = {
      delimiter: "leading",
      sameName: "nests",
      opaque: ["comment", "doc", "javascript", "raw", "schema", "stylesheet"],
      closesInLiquidTag: true
    };
    function parseNoMarkup(name, markup, _parser) {
      if (!markup.isAtEnd()) {
        throw new Error(`'${name}' tag does not accept markup`);
      }
    }
    exports.commentRaw = {
      kind: tag_definitions_1.TagKind.Raw,
      body: LIQUID_COMMENT_BODY,
      parseLiquidInBody: false,
      parse: parseNoMarkup
    };
    exports.docRaw = {
      kind: tag_definitions_1.TagKind.Raw,
      body: LIQUID_DOC_BODY,
      parse: parseNoMarkup
    };
    exports.rawRaw = {
      kind: tag_definitions_1.TagKind.Raw,
      body: LIQUID_RAW_BODY,
      parseLiquidInBody: false,
      parse: parseNoMarkup
    };
    exports.javascriptRaw = {
      kind: tag_definitions_1.TagKind.Raw,
      body: LIQUID_RAW_BODY,
      parseLiquidInBody: false,
      parse: parseNoMarkup
    };
    exports.schemaRaw = {
      kind: tag_definitions_1.TagKind.Raw,
      body: LIQUID_RAW_BODY,
      parseLiquidInBody: false,
      parse: parseNoMarkup
    };
    exports.styleRaw = {
      kind: tag_definitions_1.TagKind.Raw,
      body: LIQUID_BLOCK_BODY,
      parseLiquidInBody: true,
      parse: parseNoMarkup
    };
    exports.stylesheetRaw = {
      kind: tag_definitions_1.TagKind.Raw,
      body: LIQUID_RAW_BODY,
      parseLiquidInBody: false,
      parse: parseNoMarkup
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/factories.js
var require_factories = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/factories.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.makeDocumentNode = makeDocumentNode;
    exports.extractLiquidTagName = extractLiquidTagName;
    exports.envelopeFromTokens = envelopeFromTokens;
    exports.makeLiquidTagBaseCase = makeLiquidTagBaseCase;
    exports.makeLiquidTagNamed = makeLiquidTagNamed;
    exports.makeLiquidBranchUnnamed = makeLiquidBranchUnnamed;
    exports.makeLiquidBranchNamed = makeLiquidBranchNamed;
    exports.makeLiquidRawTag = makeLiquidRawTag;
    exports.makeLiquidVariableOutput = makeLiquidVariableOutput;
    exports.makeTextNode = makeTextNode;
    exports.makeRawMarkup = makeRawMarkup;
    exports.makeYamlFrontmatter = makeYamlFrontmatter;
    exports.makeHtmlElement = makeHtmlElement;
    exports.makeHtmlVoidElement = makeHtmlVoidElement;
    exports.makeHtmlSelfClosingElement = makeHtmlSelfClosingElement;
    exports.makeHtmlRawNode = makeHtmlRawNode;
    exports.makeHtmlComment = makeHtmlComment;
    exports.makeHtmlDoctype = makeHtmlDoctype;
    exports.makeAttrDoubleQuoted = makeAttrDoubleQuoted;
    exports.makeAttrSingleQuoted = makeAttrSingleQuoted;
    exports.makeAttrUnquoted = makeAttrUnquoted;
    exports.makeAttrEmpty = makeAttrEmpty;
    exports.makeHtmlDanglingMarkerClose = makeHtmlDanglingMarkerClose;
    var types_1 = require_types();
    function makeDocumentNode(children, source) {
      return {
        type: types_1.NodeTypes.Document,
        children,
        name: "#document",
        _source: source,
        position: { start: 0, end: source.length },
        source
      };
    }
    var NON_RAW_TAG_NAMES = /* @__PURE__ */ new Set([
      "assign",
      "block",
      "break",
      "capture",
      "case",
      "content_for",
      "continue",
      "cycle",
      "decrement",
      "echo",
      "else",
      "elsif",
      "endblock",
      "endcapture",
      "endcase",
      "endcomment",
      "enddoc",
      "endfor",
      "endform",
      "endif",
      "endifchanged",
      "endjavascript",
      "endpaginate",
      "endpartial",
      "endraw",
      "endschema",
      "endstyle",
      "endstylesheet",
      "endtablerow",
      "endunless",
      "for",
      "form",
      "if",
      "ifchanged",
      "include",
      "increment",
      "layout",
      "liquid",
      "paginate",
      "partial",
      "render",
      "section",
      "sections",
      "tablerow",
      "unless",
      "when"
    ]);
    function extractLiquidTagName(trimmed) {
      const firstWhitespace = trimmed.search(/\s/);
      const word = firstWhitespace === -1 ? trimmed.trim() : trimmed.slice(0, firstWhitespace);
      if (trimmed.includes("{%"))
        return word;
      let idLen = 0;
      while (idLen < word.length) {
        const code = word.charCodeAt(idLen);
        const isAsciiWord = code >= 65 && code <= 90 || code >= 97 && code <= 122 || code >= 48 && code <= 57 || code === 95;
        if (!isAsciiWord)
          break;
        idLen++;
      }
      if (idLen > 0 && idLen < word.length && word.charCodeAt(idLen) < 128) {
        const prefix = word.slice(0, idLen);
        if (NON_RAW_TAG_NAMES.has(prefix))
          return prefix;
      }
      return word;
    }
    function envelopeFromTokens(openToken, closeToken, source) {
      const inner = source.slice(openToken.end, closeToken.start);
      const trimmed = inner.trimStart();
      const leadingSpaces = inner.length - trimmed.length;
      const tagName = extractLiquidTagName(trimmed);
      const tagNameStartInInner = leadingSpaces;
      const afterTagName = tagNameStartInInner + tagName.length;
      const markupString = inner.slice(afterTagName);
      let markupOffsetInInner = afterTagName;
      while (markupOffsetInInner < inner.length && (inner[markupOffsetInInner] === " " || inner[markupOffsetInInner] === "	")) {
        markupOffsetInInner++;
      }
      const markupOffset = openToken.end + markupOffsetInInner;
      const whitespaceStart = openToken.end - openToken.start > 2 ? "-" : "";
      const whitespaceEnd = closeToken.end - closeToken.start > 2 ? "-" : "";
      return {
        tagName,
        markupString,
        markupOffset,
        markupEnd: closeToken.start,
        whitespaceStart,
        whitespaceEnd,
        blockStartPosition: { start: openToken.start, end: closeToken.end },
        source
      };
    }
    function makeLiquidTagBaseCase(envelope, children, blockEndPosition, delimiterWhitespace, reason, preserveMarkup = false) {
      const posEnd = blockEndPosition ? blockEndPosition.end : envelope.blockStartPosition.end;
      return {
        type: types_1.NodeTypes.LiquidTag,
        name: envelope.tagName,
        markup: preserveMarkup ? envelope.markupString : envelope.markupString.trim(),
        children,
        whitespaceStart: envelope.whitespaceStart,
        whitespaceEnd: envelope.whitespaceEnd,
        delimiterWhitespaceStart: delimiterWhitespace?.start,
        delimiterWhitespaceEnd: delimiterWhitespace?.end,
        blockStartPosition: envelope.blockStartPosition,
        blockEndPosition,
        markupPosition: { start: envelope.markupOffset, end: envelope.markupEnd },
        position: { start: envelope.blockStartPosition.start, end: posEnd },
        source: envelope.source,
        reason
      };
    }
    function makeLiquidTagNamed(envelope, markup, children, blockEndPosition, delimiterWhitespace) {
      const posEnd = blockEndPosition ? blockEndPosition.end : envelope.blockStartPosition.end;
      return {
        type: types_1.NodeTypes.LiquidTag,
        name: envelope.tagName,
        markup,
        children,
        whitespaceStart: envelope.whitespaceStart,
        whitespaceEnd: envelope.whitespaceEnd,
        delimiterWhitespaceStart: delimiterWhitespace?.start,
        delimiterWhitespaceEnd: delimiterWhitespace?.end,
        blockStartPosition: envelope.blockStartPosition,
        blockEndPosition,
        markupPosition: { start: envelope.markupOffset, end: envelope.markupEnd },
        position: { start: envelope.blockStartPosition.start, end: posEnd },
        source: envelope.source
      };
    }
    function makeLiquidBranchUnnamed(bodyStart, source) {
      return {
        type: types_1.NodeTypes.LiquidBranch,
        name: null,
        markup: "",
        children: [],
        whitespaceStart: "",
        whitespaceEnd: "",
        markupPosition: { start: bodyStart, end: bodyStart },
        blockStartPosition: { start: bodyStart, end: bodyStart },
        blockEndPosition: { start: -1, end: -1 },
        position: { start: bodyStart, end: bodyStart },
        source
      };
    }
    function makeLiquidBranchNamed(envelope, markup) {
      return {
        type: types_1.NodeTypes.LiquidBranch,
        name: envelope.tagName,
        markup,
        children: [],
        whitespaceStart: envelope.whitespaceStart,
        whitespaceEnd: envelope.whitespaceEnd,
        markupPosition: { start: envelope.markupOffset, end: envelope.markupEnd },
        blockStartPosition: envelope.blockStartPosition,
        blockEndPosition: { start: -1, end: -1 },
        position: {
          start: envelope.blockStartPosition.start,
          end: envelope.blockStartPosition.end
        },
        source: envelope.source
      };
    }
    function makeLiquidRawTag(envelope, body, blockEndPosition, delimiterWhitespace) {
      let markupEnd = envelope.markupEnd;
      while (markupEnd > envelope.markupOffset && (envelope.source[markupEnd - 1] === " " || envelope.source[markupEnd - 1] === "	")) {
        markupEnd--;
      }
      return {
        type: types_1.NodeTypes.LiquidRawTag,
        name: envelope.tagName,
        markup: envelope.markupString.trim(),
        markupPosition: { start: envelope.markupOffset, end: markupEnd },
        body,
        whitespaceStart: envelope.whitespaceStart,
        whitespaceEnd: envelope.whitespaceEnd,
        delimiterWhitespaceStart: delimiterWhitespace.start,
        delimiterWhitespaceEnd: delimiterWhitespace.end,
        blockStartPosition: envelope.blockStartPosition,
        blockEndPosition,
        position: { start: envelope.blockStartPosition.start, end: blockEndPosition.end },
        source: envelope.source
      };
    }
    function makeLiquidVariableOutput(openToken, closeToken, markup, source) {
      return {
        type: types_1.NodeTypes.LiquidVariableOutput,
        markup,
        whitespaceStart: openToken.end - openToken.start > 2 ? "-" : "",
        whitespaceEnd: closeToken.end - closeToken.start > 2 ? "-" : "",
        markupPosition: { start: openToken.end, end: closeToken.start },
        position: { start: openToken.start, end: closeToken.end },
        source
      };
    }
    function makeTextNode(value, start, end, source) {
      return {
        type: types_1.NodeTypes.TextNode,
        value,
        position: { start, end },
        source
      };
    }
    function makeRawMarkup(kind, value, nodes, start, end, source) {
      return {
        type: types_1.NodeTypes.RawMarkup,
        kind,
        value,
        nodes,
        position: { start, end },
        source
      };
    }
    function makeYamlFrontmatter(body, start, end, source) {
      return {
        type: types_1.NodeTypes.YAMLFrontmatter,
        body,
        position: { start, end },
        source
      };
    }
    function makeHtmlElement(name, attributes, children, blockStartPosition, blockEndPosition, source) {
      return {
        type: types_1.NodeTypes.HtmlElement,
        name,
        attributes,
        children,
        blockStartPosition,
        blockEndPosition,
        position: { start: blockStartPosition.start, end: blockEndPosition.end },
        source
      };
    }
    function makeHtmlVoidElement(name, attributes, blockStartPosition, source) {
      return {
        type: types_1.NodeTypes.HtmlVoidElement,
        name,
        attributes,
        blockStartPosition,
        position: blockStartPosition,
        source
      };
    }
    function makeHtmlSelfClosingElement(name, attributes, blockStartPosition, source) {
      return {
        type: types_1.NodeTypes.HtmlSelfClosingElement,
        name,
        attributes,
        blockStartPosition,
        position: blockStartPosition,
        source
      };
    }
    function makeHtmlRawNode(name, attributes, body, blockStartPosition, blockEndPosition, source) {
      return {
        type: types_1.NodeTypes.HtmlRawNode,
        name,
        attributes,
        body,
        blockStartPosition,
        blockEndPosition,
        position: { start: blockStartPosition.start, end: blockEndPosition.end },
        source
      };
    }
    function makeHtmlComment(children, blockStartPosition, blockEndPosition, source) {
      return {
        type: types_1.NodeTypes.HtmlComment,
        body: source.slice(blockStartPosition.end, blockEndPosition.start).trim(),
        children,
        blockStartPosition,
        blockEndPosition,
        position: { start: blockStartPosition.start, end: blockEndPosition.end },
        source
      };
    }
    function makeHtmlDoctype(legacyDoctypeString, start, end, source) {
      return {
        type: types_1.NodeTypes.HtmlDoctype,
        legacyDoctypeString,
        position: { start, end },
        source
      };
    }
    function makeAttrDoubleQuoted(name, value, attributePosition, start, end, source) {
      return {
        type: types_1.NodeTypes.AttrDoubleQuoted,
        name,
        value,
        attributePosition,
        position: { start, end },
        source
      };
    }
    function makeAttrSingleQuoted(name, value, attributePosition, start, end, source) {
      return {
        type: types_1.NodeTypes.AttrSingleQuoted,
        name,
        value,
        attributePosition,
        position: { start, end },
        source
      };
    }
    function makeAttrUnquoted(name, value, attributePosition, start, end, source) {
      return {
        type: types_1.NodeTypes.AttrUnquoted,
        name,
        value,
        attributePosition,
        position: { start, end },
        source
      };
    }
    function makeAttrEmpty(name, start, end, source) {
      return {
        type: types_1.NodeTypes.AttrEmpty,
        name,
        position: { start, end },
        source
      };
    }
    function makeHtmlDanglingMarkerClose(name, start, end, source) {
      return {
        type: types_1.NodeTypes.HtmlDanglingMarkerClose,
        name,
        blockStartPosition: { start, end },
        position: { start, end },
        source
      };
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/liquid.js
var require_liquid = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/liquid.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.liquidTag = void 0;
    var factories_1 = require_factories();
    var tag_definitions_1 = require_tag_definitions();
    function isContinuationLine(prevTrimmed, currentRaw) {
      if (!prevTrimmed.endsWith(","))
        return false;
      return /^\w+\s*:/.test(currentRaw.trimStart());
    }
    function parseLines(body, bodyStart) {
      const lines = [];
      const rawLines = body.split("\n");
      const joined = [];
      let offset = 0;
      for (let i = 0; i < rawLines.length; i++) {
        const rawLine = rawLines[i];
        const lineStart = bodyStart + offset;
        if (joined.length > 0) {
          const prev = joined[joined.length - 1];
          const prevTrimmed = prev.raw.trimEnd();
          if (isContinuationLine(prevTrimmed, rawLine)) {
            prev.raw += "\n" + rawLine;
            offset += rawLine.length + 1;
            continue;
          }
        }
        joined.push({ raw: rawLine, startIndex: lineStart });
        offset += rawLine.length + 1;
      }
      for (const { raw, startIndex } of joined) {
        const trimmed = raw.trimStart();
        const leadingWs = raw.length - trimmed.length;
        if (trimmed.length > 0) {
          const lastNewline = raw.lastIndexOf("\n");
          const lastRawLine = lastNewline === -1 ? raw : raw.slice(lastNewline + 1);
          const lineEnd = lastNewline === -1 ? startIndex + raw.trimEnd().length : startIndex + lastNewline + 1 + lastRawLine.trimEnd().length;
          let tagName;
          let markup;
          let markupOffset;
          let nameOffset;
          const firstNewline = trimmed.indexOf("\n");
          const firstLineTrimmed = firstNewline === -1 ? trimmed : trimmed.slice(0, firstNewline);
          if (firstLineTrimmed.startsWith("#")) {
            tagName = "#";
            markup = trimmed.slice(1).replace(/^[ \t]/, "");
            nameOffset = startIndex + leadingWs;
            markupOffset = startIndex + leadingWs + 1 + (trimmed.length - 1 - markup.length);
          } else {
            tagName = (0, factories_1.extractLiquidTagName)(firstLineTrimmed);
            if (tagName.length === firstLineTrimmed.length && trimmed.length === firstLineTrimmed.length) {
              markup = "";
              nameOffset = startIndex + leadingWs;
              markupOffset = startIndex + leadingWs + tagName.length;
            } else {
              const rest = trimmed.slice(tagName.length);
              markup = rest.trimStart();
              nameOffset = startIndex + leadingWs;
              markupOffset = startIndex + leadingWs + tagName.length + (rest.length - markup.length);
            }
          }
          lines.push({
            tagName,
            markup,
            markupOffset,
            nameOffset,
            lineEnd
          });
        }
      }
      return lines;
    }
    exports.liquidTag = {
      kind: tag_definitions_1.TagKind.Tag,
      parse(_name, markupParser, parser) {
        const { source, bodyStart, bodyEnd } = markupParser.bodyContext();
        const body = source.slice(bodyStart, bodyEnd);
        const lines = parseLines(body, bodyStart);
        const ctx = { lines, index: 0 };
        const statements = [];
        while (ctx.index < ctx.lines.length) {
          const line = ctx.lines[ctx.index];
          ctx.index++;
          statements.push(parser.parseLiquidStatement(line.tagName, line.markup, line.markupOffset, ctx));
        }
        return statements;
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tags/index.js
var require_tags = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tags/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.builtinTags = void 0;
    var if_1 = require_if();
    var case_1 = require_case();
    var for_1 = require_for();
    var assign_1 = require_assign();
    var echo_1 = require_echo();
    var render_1 = require_render();
    var cycle_1 = require_cycle();
    var section_1 = require_section();
    var content_for_1 = require_content_for();
    var block_1 = require_block();
    var paginate_1 = require_paginate();
    var form_1 = require_form();
    var increment_1 = require_increment();
    var decrement_1 = require_decrement();
    var capture_1 = require_capture();
    var layout_1 = require_layout();
    var sections_1 = require_sections();
    var partial_1 = require_partial();
    var ifchanged_1 = require_ifchanged();
    var break_1 = require_break();
    var continue_1 = require_continue();
    var raw_1 = require_raw();
    var liquid_1 = require_liquid();
    exports.builtinTags = {
      assign: assign_1.assignTag,
      block: block_1.blockTag,
      break: break_1.breakTag,
      capture: capture_1.captureTag,
      case: case_1.caseTag,
      content_for: content_for_1.contentForTag,
      continue: continue_1.continueTag,
      cycle: cycle_1.cycleTag,
      decrement: decrement_1.decrementTag,
      echo: echo_1.echoTag,
      for: for_1.forTag,
      form: form_1.formTag,
      if: if_1.ifTag,
      ifchanged: ifchanged_1.ifchangedTag,
      include: render_1.includeTag,
      increment: increment_1.incrementTag,
      layout: layout_1.layoutTag,
      liquid: liquid_1.liquidTag,
      paginate: paginate_1.paginateTag,
      partial: partial_1.partialTag,
      render: render_1.renderTag,
      section: section_1.sectionTag,
      sections: sections_1.sectionsTag,
      tablerow: for_1.tablerowTag,
      unless: if_1.unlessTag,
      comment: raw_1.commentRaw,
      doc: raw_1.docRaw,
      javascript: raw_1.javascriptRaw,
      raw: raw_1.rawRaw,
      schema: raw_1.schemaRaw,
      style: raw_1.styleRaw,
      stylesheet: raw_1.stylesheetRaw
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/environment.js
var require_environment = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/environment.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Environment = exports.isStructuralEndTag = exports.TagKind = void 0;
    var tag_definitions_1 = require_tag_definitions();
    Object.defineProperty(exports, "TagKind", { enumerable: true, get: function() {
      return tag_definitions_1.TagKind;
    } });
    Object.defineProperty(exports, "isStructuralEndTag", { enumerable: true, get: function() {
      return tag_definitions_1.isStructuralEndTag;
    } });
    var tag_definitions_2 = require_tag_definitions();
    var index_1 = require_tags();
    var Environment = class _Environment {
      builtins;
      custom;
      registryVersion = 0;
      rawTagStates;
      static _default;
      constructor(builtins = {}) {
        this.builtins = new Map(Object.entries(builtins));
        this.custom = /* @__PURE__ */ new Map();
      }
      tagForName(name) {
        return this.custom.get(name) ?? this.builtins.get(name);
      }
      registerTag(name, definition) {
        const rawState = definition.kind === tag_definitions_2.TagKind.Raw ? JSON.stringify([
          Boolean(definition.parseLiquidInBody),
          definition.body.delimiter,
          definition.body.sameName,
          definition.body.closesInLiquidTag,
          definition.body.opaque
        ]) : void 0;
        if (this.custom.get(name) === definition && this.rawTagStates?.get(name) === rawState)
          return;
        this.custom.set(name, definition);
        if (rawState !== void 0)
          (this.rawTagStates ??= /* @__PURE__ */ new Map()).set(name, rawState);
        else
          this.rawTagStates?.delete(name);
        this.registryVersion++;
      }
      get tagRegistryVersion() {
        return this.registryVersion;
      }
      /** Custom parsers and resolvers can change the registry while parsing. */
      usesBuiltinTags() {
        return this === _Environment._default && this.custom.size === 0 && this.tagForName === _Environment.prototype.tagForName;
      }
      static default() {
        if (!_Environment._default) {
          _Environment._default = new _Environment(index_1.builtinTags);
        }
        return _Environment._default;
      }
      /** Reset singleton — for testing only */
      static resetDefault() {
        _Environment._default = void 0;
      }
    };
    exports.Environment = Environment;
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/tokenizer.js
var require_tokenizer2 = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/tokenizer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TokenType = void 0;
    exports.tokenize = tokenize;
    exports.tokenizeWithoutFastPath = tokenizeWithoutFastPath;
    var utils_1 = require_utils();
    var raw_body_1 = require_raw_body();
    var environment_1 = require_environment();
    var BUILTIN_RAW_OPEN = /\{%-?\s*(raw|comment|doc|schema|javascript|stylesheet|style)(?=\s|-?%})/g;
    var TEMPLATE_MARKUP = /\{[{%]|<|-->/g;
    var LIQUID_MARKUP = /\{[{%]/g;
    var DOUBLE_QUOTED_MARKUP = /["{]/g;
    var SINGLE_QUOTED_MARKUP = /['{]/g;
    var TokenType;
    (function(TokenType2) {
      TokenType2["Text"] = "Text";
      TokenType2["LiquidTagOpen"] = "LiquidTagOpen";
      TokenType2["LiquidTagClose"] = "LiquidTagClose";
      TokenType2["LiquidVariableOutputOpen"] = "LiquidVariableOutputOpen";
      TokenType2["LiquidVariableOutputClose"] = "LiquidVariableOutputClose";
      TokenType2["HtmlTagOpen"] = "HtmlTagOpen";
      TokenType2["HtmlCloseTagOpen"] = "HtmlCloseTagOpen";
      TokenType2["HtmlTagClose"] = "HtmlTagClose";
      TokenType2["HtmlSelfClose"] = "HtmlSelfClose";
      TokenType2["HtmlCommentOpen"] = "HtmlCommentOpen";
      TokenType2["HtmlCommentClose"] = "HtmlCommentClose";
      TokenType2["HtmlDoctypeOpen"] = "HtmlDoctypeOpen";
      TokenType2["HtmlEquals"] = "HtmlEquals";
      TokenType2["HtmlQuoteOpen"] = "HtmlQuoteOpen";
      TokenType2["HtmlQuoteClose"] = "HtmlQuoteClose";
      TokenType2["YamlFrontmatter"] = "YamlFrontmatter";
      TokenType2["EndOfInput"] = "EndOfInput";
    })(TokenType || (exports.TokenType = TokenType = {}));
    function tokenize(source, options = {}) {
      if (options.builtinRawTags && options.rawBodyEnds)
        options.rawBodyEnds = void 0;
      if (!source.length)
        return [{ type: TokenType.EndOfInput, start: 0, end: 0 }];
      if (source[0] === "<" && source[1] !== "!")
        return tokenizeWith(source, options, nextTextCandidate);
      const isTag = source[1] === "%";
      if (!options.insideHtmlComment && !options.insideQuotedAttribute && !options.insideHtmlTag && source[0] === "{" && (source[1] === "{" || isTag)) {
        const openEnd = source[2] === "-" ? 3 : 2;
        const close = source.indexOf(isTag ? "%}" : "}}", openEnd);
        if ((close === -1 || close + 2 === source.length) && (!isTag || !options.rawBodyRule && (!options.rawTags || options.builtinRawTags) || close === -1)) {
          const closeStart = close === -1 ? source.length : close > openEnd && source[close - 1] === "-" ? close - 1 : close;
          const tokens = [
            {
              type: isTag ? TokenType.LiquidTagOpen : TokenType.LiquidVariableOutputOpen,
              start: 0,
              end: openEnd
            }
          ];
          if (closeStart > openEnd)
            tokens.push({ type: TokenType.Text, start: openEnd, end: closeStart });
          if (close !== -1)
            tokens.push({
              type: isTag ? TokenType.LiquidTagClose : TokenType.LiquidVariableOutputClose,
              start: closeStart,
              end: close + 2
            });
          tokens.push({ type: TokenType.EndOfInput, start: source.length, end: source.length });
          return tokens;
        }
        return tokenizeLiquidPrefix(source, options, close);
      }
      if (!options.rawText && !options.insideHtmlComment && !options.insideQuotedAttribute && !options.insideHtmlTag && source.startsWith("<!--") && source[4] !== ">" && !source.startsWith("->", 4) && source.indexOf("-->", 4) === source.length - 3 && source.indexOf("--!>", 4) === -1 && source.indexOf("<", 4) === -1 && source.indexOf("{", 4) === -1) {
        const end = source.length - 3;
        const tokens = [{ type: TokenType.HtmlCommentOpen, start: 0, end: 4 }];
        if (end > 4)
          tokens.push({ type: TokenType.Text, start: 4, end });
        tokens.push({ type: TokenType.HtmlCommentClose, start: end, end: source.length });
        tokens.push({ type: TokenType.EndOfInput, start: source.length, end: source.length });
        return tokens;
      }
      if (!options.insideHtmlComment && !options.insideQuotedAttribute && !options.insideHtmlTag && source[0] !== "{" && source[0] !== "<" && source[0] !== "-") {
        const markup = options.rawText ? LIQUID_MARKUP : TEMPLATE_MARKUP;
        markup.lastIndex = 0;
        const first = markup.exec(source);
        if (!first)
          return [
            { type: TokenType.Text, start: 0, end: source.length },
            { type: TokenType.EndOfInput, start: source.length, end: source.length }
          ];
        return tokenizeWith(source, options, nextTextCandidate, [{ type: TokenType.Text, start: 0, end: first.index }], first.index);
      }
      return tokenizeWith(source, options, nextTextCandidate);
    }
    function tokenizeWithoutFastPath(source, options = {}) {
      return tokenizeWith(source, options, (_source, from) => from);
    }
    function tokenizeLiquidPrefix(source, options, firstClose) {
      const tokens = [];
      let pos = 0;
      let nextRawOpen = -1;
      let nextRawName = "";
      let open = 0;
      while (pos < source.length) {
        const isTag = source[open + 1] === "%";
        pos = open + (source[open + 2] === "-" ? 3 : 2);
        const close = open === 0 ? firstClose : source.indexOf(isTag ? "%}" : "}}", pos);
        let rawEnd;
        if (isTag && options.rawTags && options.builtinRawTags) {
          if (nextRawOpen < open) {
            BUILTIN_RAW_OPEN.lastIndex = open;
            const raw = BUILTIN_RAW_OPEN.exec(source);
            nextRawOpen = raw?.index ?? Infinity;
            nextRawName = raw?.[1] ?? "";
          }
          if (nextRawOpen === open) {
            const definition = options.rawTags.tagForName(nextRawName);
            if (definition?.kind === environment_1.TagKind.Raw && !definition.parseLiquidInBody && close !== -1) {
              rawEnd = (0, raw_body_1.findRawBodyEnd)(source, close + 2, nextRawName, definition.body, (name) => {
                const inner = options.rawTags.tagForName(name);
                return inner?.kind === environment_1.TagKind.Raw ? inner.body : void 0;
              }) ?? void 0;
            }
            if (!rawEnd)
              return tokenizeWith(source, options, nextTextCandidate, tokens, open);
            nextRawOpen = rawEnd.tagEnd - 1;
          }
        }
        tokens.push({
          type: isTag ? TokenType.LiquidTagOpen : TokenType.LiquidVariableOutputOpen,
          start: open,
          end: pos
        });
        const textEnd = close === -1 ? source.length : close > pos && source[close - 1] === "-" ? close - 1 : close;
        if (pos < textEnd)
          tokens.push({ type: TokenType.Text, start: pos, end: textEnd });
        if (close === -1)
          break;
        const closeToken = {
          type: isTag ? TokenType.LiquidTagClose : TokenType.LiquidVariableOutputClose,
          start: textEnd,
          end: close + 2
        };
        tokens.push(closeToken);
        if (isTag && (options.rawBodyRule || options.rawTags && !options.builtinRawTags)) {
          let name;
          if (options.rawBodyRule)
            name = (0, raw_body_1.liquidTagTokenName)(source.slice(open, close + 2));
          else {
            const text = source.slice(open + (source[open + 2] === "-" ? 3 : 2), textEnd).trim();
            const space = text.search(/\s/);
            name = space === -1 ? text : text.slice(0, space);
          }
          const definition = name === void 0 ? void 0 : options.rawTags?.tagForName(name);
          const rule = name === void 0 ? void 0 : options.rawBodyRule?.(name) ?? (definition?.kind === environment_1.TagKind.Raw ? definition.body : void 0);
          if (rule)
            return tokenizeWith(source, options, nextTextCandidate, tokens, close + 2, {
              start: open,
              name,
              rule,
              definition
            });
        }
        if (rawEnd)
          (options.rawBodyEnds ??= [])[tokens.length - 1] = rawEnd;
        pos = rawEnd?.tagEnd ?? close + 2;
        if (pos === source.length)
          break;
        if (source[pos] === "{" && (source[pos + 1] === "{" || source[pos + 1] === "%")) {
          open = pos;
          continue;
        }
        TEMPLATE_MARKUP.lastIndex = pos;
        const match = TEMPLATE_MARKUP.exec(source);
        open = match?.index ?? source.length;
        if (pos < open)
          tokens.push({ type: TokenType.Text, start: pos, end: open });
        if (!match)
          break;
        if (match[0] !== "{{" && match[0] !== "{%")
          return tokenizeWith(source, options, nextTextCandidate, tokens, open);
      }
      tokens.push({ type: TokenType.EndOfInput, start: source.length, end: source.length });
      return tokens;
    }
    function tokenizeWith(source, options, nextCandidate, tokens = [], initialPos = 0, initialRawTag) {
      const modeStack = [];
      let mode = Mode.Default;
      let pos = initialPos;
      let textStart = -1;
      if (initialPos > 0 && tokens[tokens.length - 1]?.type === TokenType.Text) {
        textStart = tokens.pop().start;
      }
      let lexicalSource = source;
      let unresolvedRawTags;
      let literalBodyEnd = -1;
      let nextRawOpen = -1;
      let nextRawName = "";
      let rawBodies;
      let textIsSpace = false;
      let quoteChar = "";
      let commentBodyStart = -1;
      let liquidTagStart = -1;
      let insideDoctype = false;
      let inSvg = 0;
      let pendingElement;
      let rawTextTag = "";
      if (options.insideHtmlComment) {
        mode = Mode.HtmlComment;
      } else if (options.insideQuotedAttribute) {
        quoteChar = options.insideQuotedAttribute;
        modeStack.push(Mode.HtmlTag);
        mode = Mode.QuotedValue;
      } else if (options.insideHtmlTag) {
        mode = Mode.HtmlTag;
      } else if (options.rawText) {
        mode = Mode.RawText;
      }
      function ch(offset) {
        const i = pos + offset;
        return i < lexicalSource.length ? source[i] : "";
      }
      function match(s) {
        return lexicalSource.startsWith(s, pos);
      }
      function flushText() {
        if (textStart !== -1) {
          tokens.push({ type: TokenType.Text, start: textStart, end: pos });
          textStart = -1;
        }
      }
      function emit(type, length) {
        flushText();
        tokens.push({ type, start: pos, end: pos + length });
        pos += length;
      }
      function pushMode(next) {
        modeStack.push(mode);
        mode = next;
      }
      function popMode() {
        mode = modeStack.length > 0 ? modeStack.pop() : Mode.Default;
      }
      function startText() {
        if (textStart === -1)
          textStart = pos;
      }
      if (pos === 0 && !options.skipFrontmatter && (match("---\n") || match("---\r\n"))) {
        const searchStart = source.indexOf("\n", 0) + 1;
        const closeIdx = source.indexOf("\n---", searchStart);
        if (closeIdx !== -1) {
          let end = closeIdx + 4;
          if (end < source.length && source[end] === "\r")
            end++;
          if (end < source.length && source[end] === "\n")
            end++;
          tokens.push({ type: TokenType.YamlFrontmatter, start: 0, end });
          pos = end;
        }
      }
      function scanLiquidOpen() {
        const next = lexicalSource[pos + 1];
        if (next === "{") {
          emit(TokenType.LiquidVariableOutputOpen, lexicalSource[pos + 2] === "-" ? 3 : 2);
          pushMode(Mode.LiquidVariableOutput);
          return true;
        }
        if (next === "%") {
          liquidTagStart = pos;
          emit(TokenType.LiquidTagOpen, lexicalSource[pos + 2] === "-" ? 3 : 2);
          pushMode(Mode.LiquidTag);
          return true;
        }
        return false;
      }
      function skipRawBody(known) {
        if (!options.rawTags && !options.rawBodyRule || insideDoctype && options.parseHtml !== false || pos <= literalBodyEnd)
          return;
        let name;
        if (known) {
          name = known.name;
        } else if (options.builtinRawTags) {
          if (nextRawOpen < liquidTagStart) {
            BUILTIN_RAW_OPEN.lastIndex = liquidTagStart;
            const match2 = BUILTIN_RAW_OPEN.exec(source);
            nextRawOpen = match2?.index ?? Infinity;
            nextRawName = match2?.[1] ?? "";
          }
          if (nextRawOpen !== liquidTagStart)
            return;
          nextRawOpen = liquidTagStart + 1;
          name = nextRawName;
        } else if (options.rawTags) {
          const close = tokens[tokens.length - 1];
          const text = source.slice(liquidTagStart + (source[liquidTagStart + 2] === "-" ? 3 : 2), close.start).trim();
          const space = text.search(/\s/);
          name = space === -1 ? text : text.slice(0, space);
        } else {
          name = (0, raw_body_1.liquidTagTokenName)(source.slice(liquidTagStart, pos));
        }
        if (name === void 0)
          return;
        const definition = known?.definition ?? options.rawTags?.tagForName(name);
        const rule = known?.rule ?? options.rawBodyRule?.(name) ?? (definition?.kind === environment_1.TagKind.Raw ? definition.body : void 0);
        if (!rule)
          return;
        const ruleFor = options.rawBodyRule ?? ((name2) => {
          const inner = options.rawTags?.tagForName(name2);
          return inner?.kind === environment_1.TagKind.Raw ? inner.body : void 0;
        });
        if (unresolvedRawTags?.get(name)?.has(lexicalSource.length))
          return;
        const end = (0, raw_body_1.findRawBodyEnd)(lexicalSource, pos, name, rule, ruleFor);
        if (!end) {
          unresolvedRawTags ??= /* @__PURE__ */ new Map();
          const bounds = unresolvedRawTags.get(name) ?? /* @__PURE__ */ new Set();
          bounds.add(lexicalSource.length);
          unresolvedRawTags.set(name, bounds);
          return;
        }
        if (options.builtinRawTags) {
          (options.rawBodyEnds ??= [])[tokens.length - 1] = end;
          if (definition?.kind === environment_1.TagKind.Raw && !definition.parseLiquidInBody) {
            pos = end.tagEnd;
            return;
          }
        }
        LIQUID_MARKUP.lastIndex = pos;
        const first = LIQUID_MARKUP.exec(source);
        if (!first || first.index + 2 > end.tagStart) {
          if (pos < end.tagStart)
            emit(TokenType.Text, end.tagStart - pos);
          return;
        }
        const bodySource = source.slice(0, end.tagStart);
        const openEnd = first.index + (bodySource[first.index + 2] === "-" ? 3 : 2);
        if (first[0] === "{{" && bodySource.indexOf("}}", openEnd) === -1) {
          if (pos < first.index)
            emit(TokenType.Text, first.index - pos);
          emit(TokenType.LiquidVariableOutputOpen, openEnd - first.index);
          if (pos < end.tagStart)
            emit(TokenType.Text, end.tagStart - pos);
          return;
        }
        (rawBodies ??= []).push({ end, mode, depth: modeStack.length, quote: quoteChar, rawTextTag });
        if (definition?.kind === environment_1.TagKind.Raw && !definition.parseLiquidInBody)
          literalBodyEnd = end.tagStart;
        lexicalSource = bodySource;
        mode = Mode.RawText;
        rawTextTag = "";
      }
      function resumeRawBody() {
        if (!rawBodies)
          return false;
        while (pos >= lexicalSource.length) {
          const body = rawBodies.pop();
          if (!body)
            return false;
          flushText();
          mode = body.mode;
          modeStack.length = body.depth;
          quoteChar = body.quote;
          rawTextTag = body.rawTextTag;
          const parent = rawBodies[rawBodies.length - 1];
          lexicalSource = parent ? source.slice(0, parent.end.tagStart) : source;
        }
        return true;
      }
      function elementNameAt(at) {
        const match2 = /^(svg|script|style)(?=[\s/>]|$)/i.exec(source.slice(at, at + 7));
        if (match2)
          return match2[1].toLowerCase();
        return /^svg\{/i.test(source.slice(at, at + 4)) ? "svg" : void 0;
      }
      function closesSvg(at) {
        return /^<\/svg\s*>/i.test(source.slice(at, at + 64));
      }
      function closesRawText(at) {
        if (rawTextTag === "")
          return false;
        const name = source.slice(at + 2, at + 2 + rawTextTag.length);
        if (name.toLowerCase() !== rawTextTag)
          return false;
        let i = at + 2 + rawTextTag.length;
        while (i < source.length && /\s/.test(source[i]))
          i++;
        return source[i] === ">";
      }
      function openPendingElement() {
        const element = pendingElement;
        pendingElement = void 0;
        if (element === "svg") {
          inSvg++;
        } else if (element !== void 0 && !inSvg && mode === Mode.Default) {
          rawTextTag = element;
          pushMode(Mode.RawText);
        }
      }
      if (initialRawTag) {
        liquidTagStart = initialRawTag.start;
        skipRawBody(initialRawTag);
      }
      while (pos < lexicalSource.length || resumeRawBody()) {
        switch (mode) {
          case Mode.LiquidTag: {
            if (match("-%}")) {
              emit(TokenType.LiquidTagClose, 3);
              popMode();
              skipRawBody();
            } else if (match("%}")) {
              emit(TokenType.LiquidTagClose, 2);
              popMode();
              skipRawBody();
            } else {
              startText();
              pos = nextCandidate(lexicalSource, pos + 1, mode, quoteChar, textIsSpace);
            }
            break;
          }
          case Mode.LiquidVariableOutput: {
            if (match("-}}")) {
              emit(TokenType.LiquidVariableOutputClose, 3);
              popMode();
            } else if (match("}}")) {
              emit(TokenType.LiquidVariableOutputClose, 2);
              popMode();
            } else {
              startText();
              pos = nextCandidate(lexicalSource, pos + 1, mode, quoteChar, textIsSpace);
            }
            break;
          }
          case Mode.Default: {
            const code = lexicalSource.charCodeAt(pos);
            if (code === CHAR_OPEN_BRACE && scanLiquidOpen())
              continue;
            if (code === CHAR_LESS_THAN && match("<!--") && inSvg) {
              emit(TokenType.HtmlCommentOpen, 4);
              continue;
            }
            if (code === CHAR_DASH && match("-->") && inSvg) {
              emit(TokenType.HtmlCommentClose, 3);
              continue;
            }
            if (code === CHAR_LESS_THAN && match("<!--")) {
              emit(TokenType.HtmlCommentOpen, 4);
              pushMode(Mode.HtmlComment);
              commentBodyStart = pos;
              continue;
            }
            if (code === CHAR_LESS_THAN && match("<!")) {
              insideDoctype = true;
              emit(TokenType.HtmlDoctypeOpen, 2);
              pushMode(Mode.HtmlTag);
              continue;
            }
            if (code === CHAR_LESS_THAN && match("</")) {
              if (isTagNameStart(source.charCodeAt(pos + 2))) {
                if (inSvg && closesSvg(pos))
                  inSvg--;
                emit(TokenType.HtmlCloseTagOpen, 2);
                pushMode(Mode.HtmlTag);
                continue;
              }
            }
            if (code === CHAR_LESS_THAN) {
              if (isTagNameStart(source.charCodeAt(pos + 1))) {
                pendingElement = elementNameAt(pos + 1);
                emit(TokenType.HtmlTagOpen, 1);
                pushMode(Mode.HtmlTag);
                continue;
              }
            }
            startText();
            pos = nextCandidate(lexicalSource, pos + 1, mode, quoteChar, textIsSpace);
            break;
          }
          case Mode.HtmlTag: {
            const code = lexicalSource.charCodeAt(pos);
            if (code === CHAR_OPEN_BRACE && scanLiquidOpen())
              continue;
            if (code === CHAR_SLASH && match("/>")) {
              emit(TokenType.HtmlSelfClose, 2);
              popMode();
              pendingElement = void 0;
              continue;
            }
            if (code === CHAR_GREATER_THAN) {
              emit(TokenType.HtmlTagClose, 1);
              popMode();
              insideDoctype = false;
              openPendingElement();
              continue;
            }
            if (code === CHAR_EQUALS) {
              emit(TokenType.HtmlEquals, 1);
              continue;
            }
            if (code === CHAR_DOUBLE_QUOTE || code === CHAR_SINGLE_QUOTE || isSmartQuote(code)) {
              quoteChar = ch(0);
              emit(TokenType.HtmlQuoteOpen, 1);
              pushMode(Mode.QuotedValue);
              continue;
            }
            const isSpace = isWhitespace(code);
            if (textStart !== -1 && isSpace !== textIsSpace)
              flushText();
            if (textStart === -1)
              textIsSpace = isSpace;
            startText();
            pos = nextCandidate(lexicalSource, pos + 1, mode, quoteChar, textIsSpace);
            break;
          }
          case Mode.QuotedValue: {
            const code = lexicalSource.charCodeAt(pos);
            if (code === CHAR_OPEN_BRACE && scanLiquidOpen())
              continue;
            if (code === quoteChar.charCodeAt(0) || code === closingQuoteFor(quoteChar).charCodeAt(0)) {
              emit(TokenType.HtmlQuoteClose, 1);
              popMode();
              continue;
            }
            startText();
            pos = nextCandidate(lexicalSource, pos + 1, mode, quoteChar, textIsSpace);
            break;
          }
          case Mode.HtmlComment: {
            const code = lexicalSource.charCodeAt(pos);
            if (code === CHAR_OPEN_BRACE && scanLiquidOpen())
              continue;
            if (pos === commentBodyStart) {
              if (code === CHAR_GREATER_THAN) {
                emit(TokenType.HtmlCommentClose, 1);
                popMode();
                continue;
              }
              if (code === CHAR_DASH && match("->")) {
                emit(TokenType.HtmlCommentClose, 2);
                popMode();
                continue;
              }
            }
            if (code === CHAR_DASH && match("-->")) {
              emit(TokenType.HtmlCommentClose, 3);
              popMode();
              continue;
            }
            if (code === CHAR_DASH && match("--!>")) {
              emit(TokenType.HtmlCommentClose, 4);
              popMode();
              continue;
            }
            startText();
            pos = nextCandidate(lexicalSource, pos + 1, mode, quoteChar, textIsSpace);
            break;
          }
          case Mode.RawText: {
            const code = lexicalSource.charCodeAt(pos);
            if (code === CHAR_OPEN_BRACE && scanLiquidOpen())
              continue;
            if (code === CHAR_LESS_THAN && match("</") && closesRawText(pos)) {
              popMode();
              rawTextTag = "";
              emit(TokenType.HtmlCloseTagOpen, 2);
              pushMode(Mode.HtmlTag);
              continue;
            }
            startText();
            pos = nextCandidate(lexicalSource, pos + 1, mode, quoteChar, textIsSpace);
            break;
          }
          default:
            (0, utils_1.assertNever)(mode);
        }
      }
      flushText();
      tokens.push({ type: TokenType.EndOfInput, start: source.length, end: source.length });
      return tokens;
    }
    function nextTextCandidate(source, from, mode, quoteChar, textIsSpace) {
      switch (mode) {
        case Mode.Default:
          return nextDefaultCandidate(source, from);
        case Mode.HtmlTag:
          return nextHtmlTagCandidate(source, from, textIsSpace);
        case Mode.QuotedValue:
          return nextQuotedValueCandidate(source, from, quoteChar);
        case Mode.LiquidTag:
          return nextLiquidCloseCandidate(source, from, "%}");
        case Mode.LiquidVariableOutput:
          return nextLiquidCloseCandidate(source, from, "}}");
        case Mode.RawText:
          return nextRawTextCandidate(source, from);
        case Mode.HtmlComment:
          return nextHtmlCommentCandidate(source, from);
        default:
          return (0, utils_1.assertNever)(mode);
      }
    }
    var CHAR_DOUBLE_QUOTE = 34;
    var CHAR_SINGLE_QUOTE = 39;
    var CHAR_DASH = 45;
    var CHAR_SLASH = 47;
    var CHAR_LESS_THAN = 60;
    var CHAR_EQUALS = 61;
    var CHAR_GREATER_THAN = 62;
    var CHAR_OPEN_BRACE = 123;
    function nextDefaultCandidate(source, from) {
      for (let i = from; i < source.length; i++) {
        const c = source.charCodeAt(i);
        if (c === CHAR_OPEN_BRACE || c === CHAR_LESS_THAN || c === CHAR_DASH)
          return i;
      }
      return source.length;
    }
    function nextHtmlCommentCandidate(source, from) {
      for (let i = from; i < source.length; i++) {
        const c = source.charCodeAt(i);
        if (c === CHAR_OPEN_BRACE || c === CHAR_DASH)
          return i;
      }
      return source.length;
    }
    function nextHtmlTagCandidate(source, from, textIsSpace) {
      for (let i = from; i < source.length; i++) {
        const c = source.charCodeAt(i);
        if (c === CHAR_OPEN_BRACE || c === CHAR_SLASH || c === CHAR_GREATER_THAN || c === CHAR_EQUALS || c === CHAR_DOUBLE_QUOTE || c === CHAR_SINGLE_QUOTE || isSmartQuote(c) || isWhitespace(c) !== textIsSpace) {
          return i;
        }
      }
      return source.length;
    }
    function nextQuotedValueCandidate(source, from, quoteChar) {
      const quote = quoteChar.charCodeAt(0);
      const partner = closingQuoteFor(quoteChar).charCodeAt(0);
      const prefixEnd = Math.min(from + 16, source.length);
      for (let i = from; i < prefixEnd; i++) {
        const c = source.charCodeAt(i);
        if (c === CHAR_OPEN_BRACE || c === quote || c === partner)
          return i;
      }
      if (prefixEnd === source.length)
        return prefixEnd;
      const markup = quoteChar === '"' ? DOUBLE_QUOTED_MARKUP : quoteChar === "'" ? SINGLE_QUOTED_MARKUP : void 0;
      if (markup) {
        markup.lastIndex = prefixEnd;
        return markup.exec(source)?.index ?? source.length;
      }
      for (let i = prefixEnd; i < source.length; i++) {
        const c = source.charCodeAt(i);
        if (c === CHAR_OPEN_BRACE || c === quote || c === partner)
          return i;
      }
      return source.length;
    }
    function nextRawTextCandidate(source, from) {
      for (let i = from; i < source.length; i++) {
        const c = source.charCodeAt(i);
        if (c === CHAR_OPEN_BRACE || c === CHAR_LESS_THAN)
          return i;
      }
      return source.length;
    }
    function nextLiquidCloseCandidate(source, from, close) {
      const i = source.indexOf(close, from);
      if (i === -1)
        return source.length;
      return i > from && source.charCodeAt(i - 1) === CHAR_DASH ? i - 1 : i;
    }
    function isTagNameStart(c) {
      return c >= 97 && c <= 122 || c >= 65 && c <= 90 || c === CHAR_OPEN_BRACE;
    }
    function isWhitespace(c) {
      if (c < 160)
        return c === 32 || c >= 9 && c <= 13;
      return c === 160 || c === 5760 || c >= 8192 && c <= 8202 || c === 8232 || c === 8233 || c === 8239 || c === 8287 || c === 12288 || c === 65279;
    }
    var Mode;
    (function(Mode2) {
      Mode2["Default"] = "Default";
      Mode2["HtmlTag"] = "HtmlTag";
      Mode2["QuotedValue"] = "QuotedValue";
      Mode2["LiquidTag"] = "LiquidTag";
      Mode2["LiquidVariableOutput"] = "LiquidVariableOutput";
      Mode2["RawText"] = "RawText";
      Mode2["HtmlComment"] = "HtmlComment";
    })(Mode || (Mode = {}));
    function isSmartQuote(code) {
      return code === 8216 || code === 8217 || code === 8220 || code === 8221;
    }
    function closingQuoteFor(open) {
      switch (open) {
        case "“":
          return "”";
        case "”":
          return "“";
        case "‘":
          return "’";
        case "’":
          return "‘";
        default:
          return open;
      }
    }
  }
});

// node_modules/isarray/index.js
var require_isarray = __commonJS({
  "node_modules/isarray/index.js"(exports, module) {
    var toString = {}.toString;
    module.exports = Array.isArray || function(arr) {
      return toString.call(arr) == "[object Array]";
    };
  }
});

// node_modules/isobject/index.js
var require_isobject = __commonJS({
  "node_modules/isobject/index.js"(exports, module) {
    "use strict";
    var isArray = require_isarray();
    module.exports = function isObject(val) {
      return val != null && typeof val === "object" && isArray(val) === false;
    };
  }
});

// node_modules/line-column/lib/line-column.js
var require_line_column = __commonJS({
  "node_modules/line-column/lib/line-column.js"(exports, module) {
    "use strict";
    var isArray = require_isarray();
    var isObject = require_isobject();
    var slice = Array.prototype.slice;
    module.exports = LineColumnFinder;
    function LineColumnFinder(str, options) {
      if (!(this instanceof LineColumnFinder)) {
        if (typeof options === "number") {
          return new LineColumnFinder(str).fromIndex(options);
        }
        return new LineColumnFinder(str, options);
      }
      this.str = str || "";
      this.lineToIndex = buildLineToIndex(this.str);
      options = options || {};
      this.origin = typeof options.origin === "undefined" ? 1 : options.origin;
    }
    LineColumnFinder.prototype.fromIndex = function(index) {
      if (index < 0 || index >= this.str.length || isNaN(index)) {
        return null;
      }
      var line = findLowerIndexInRangeArray(index, this.lineToIndex);
      return {
        line: line + this.origin,
        col: index - this.lineToIndex[line] + this.origin
      };
    };
    LineColumnFinder.prototype.toIndex = function(line, column) {
      if (typeof column === "undefined") {
        if (isArray(line) && line.length >= 2) {
          return this.toIndex(line[0], line[1]);
        }
        if (isObject(line) && "line" in line && ("col" in line || "column" in line)) {
          return this.toIndex(line.line, "col" in line ? line.col : line.column);
        }
        return -1;
      }
      if (isNaN(line) || isNaN(column)) {
        return -1;
      }
      line -= this.origin;
      column -= this.origin;
      if (line >= 0 && column >= 0 && line < this.lineToIndex.length) {
        var lineIndex = this.lineToIndex[line];
        var nextIndex = line === this.lineToIndex.length - 1 ? this.str.length : this.lineToIndex[line + 1];
        if (column < nextIndex - lineIndex) {
          return lineIndex + column;
        }
      }
      return -1;
    };
    function buildLineToIndex(str) {
      var lines = str.split("\n"), lineToIndex = new Array(lines.length), index = 0;
      for (var i = 0, l = lines.length; i < l; i++) {
        lineToIndex[i] = index;
        index += lines[i].length + /* "\n".length */
        1;
      }
      return lineToIndex;
    }
    function findLowerIndexInRangeArray(value, arr) {
      if (value >= arr[arr.length - 1]) {
        return arr.length - 1;
      }
      var min = 0, max = arr.length - 2, mid;
      while (min < max) {
        mid = min + (max - min >> 1);
        if (value < arr[mid]) {
          max = mid - 1;
        } else if (value >= arr[mid + 1]) {
          min = mid + 1;
        } else {
          min = mid;
          break;
        }
      }
      return min;
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/errors.js
var require_errors = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/errors.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LiquidHTMLASTParsingError = void 0;
    var line_column_1 = __importDefault(require_line_column());
    var LiquidHTMLASTParsingError = class extends SyntaxError {
      loc;
      /** Set when the error is about a node that was never closed, null otherwise. */
      unclosed;
      constructor(message, source, startIndex, endIndex, unclosed) {
        super(message);
        this.name = "LiquidHTMLParsingError";
        this.unclosed = unclosed ?? null;
        const lc = (0, line_column_1.default)(source);
        const lastIndex = Math.max(0, source.length - 1);
        const start = lc.fromIndex(Math.min(Math.max(startIndex, 0), lastIndex));
        const end = lc.fromIndex(Math.min(Math.max(endIndex, 0), lastIndex));
        this.loc = {
          start: {
            line: start?.line ?? 1,
            column: start?.col ?? 1
          },
          end: {
            line: end?.line ?? 1,
            column: end?.col ?? 1
          }
        };
      }
    };
    exports.LiquidHTMLASTParsingError = LiquidHTMLASTParsingError;
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/base.js
var require_base = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/base.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ParserBase = void 0;
    var tokenizer_1 = require_tokenizer2();
    var errors_1 = require_errors();
    var environment_1 = require_environment();
    var ParserBase = class {
      tokenizeOptions;
      tokens;
      source;
      p;
      rawBodyEnds;
      constructor(tokens, source, tokenizeOptions, rawBodyEnds) {
        this.tokenizeOptions = tokenizeOptions;
        this.tokens = tokens;
        this.source = source;
        this.p = 0;
        if (rawBodyEnds)
          this.rawBodyEnds = rawBodyEnds;
        if (tokenizeOptions?.rawTags) {
          this.rawTagVersion = tokenizeOptions.rawTags.tagRegistryVersion;
          this.inspectedRawBodyEnd = 0;
          this.rawTagValidUntil = source.length;
        }
      }
      consume(type) {
        const token = this.tokens[this.p];
        if (token.type !== type) {
          throw new errors_1.LiquidHTMLASTParsingError(`Expected ${type} but got ${token.type}`, this.source, token.start, token.end);
        }
        this.p++;
        return token;
      }
      accept(type) {
        if (this.tokens[this.p].type === type) {
          return this.tokens[this.p++];
        }
        return null;
      }
      check(type, ahead = 0) {
        const index = this.p + ahead;
        return index < this.tokens.length && this.tokens[index].type === type;
      }
      peek() {
        return this.tokens[this.p];
      }
      advance() {
        return this.tokens[this.p++];
      }
      isAtEnd() {
        return this.tokens[this.p].type === tokenizer_1.TokenType.EndOfInput;
      }
      getSource() {
        return this.source;
      }
      tokenAt(index) {
        return this.tokens[index];
      }
      isTolerant() {
        return false;
      }
      hasToken(index) {
        return index < this.tokens.length;
      }
      tokenCount() {
        return this.tokens.length;
      }
      /**
       * The token array the parser reads. Raw-boundary recovery and raw-text
       * retokenization replace this array and never change it in place, so a result
       * read from the array stays true while the parser reads the same array.
       */
      tokenList() {
        return this.tokens;
      }
      getPosition() {
        return this.p;
      }
      rawBodyEndFor(closeToken) {
        if (this.tokens[this.p - 1] === closeToken)
          return this.rawBodyEnds?.[this.p - 1];
        return void 0;
      }
      setPosition(index) {
        this.p = index;
      }
      /**
       * Move the cursor to the first token whose `start` is at or after
       * `sourceOffset`. Unlike a cached token index, a source offset is stable
       * across raw-boundary recovery (which renumbers token slots but preserves
       * offsets), and it is robust against a body parse that over-advances the
       * cursor past `sourceOffset` (e.g. a `{% if %}` block inside an HTML raw body
       * that consumes the element's close tag as text while seeking `{% endif %}`).
       * Callers that know a token boundary by offset should re-seek here rather than
       * trusting wherever a nested parse left the cursor.
       * Binary search avoids rescanning tokens after each independent raw body.
       */
      seekToSourceOffset(sourceOffset) {
        if (this.tokens[this.p]?.start === sourceOffset && this.tokens[this.p - 1]?.start !== sourceOffset)
          return;
        if (this.tokens[this.p + 3]?.start === sourceOffset && this.tokens[this.p + 2].start < sourceOffset) {
          this.p += 3;
          return;
        }
        let low = 0;
        let high = this.tokens.length;
        while (low < high) {
          const middle = low + (high - low >>> 1);
          if (this.tokens[middle].start < sourceOffset)
            low = middle + 1;
          else
            high = middle;
        }
        this.p = low;
      }
      /** Repair only when a parser callback changed the registry since tokenization. */
      ensureRawBoundary(bodyStart, bodyEnd) {
        if (!this.tokenizeOptions?.rawTags)
          return;
        this.inspectedRawBodyEnd = Math.max(bodyEnd, this.inspectedRawBodyEnd);
        if (this.rawTagVersion === this.tokenizeOptions.rawTags.tagRegistryVersion && bodyStart < this.rawTagValidUntil && bodyEnd <= this.rawTagValidUntil)
          return;
        this.rawTagValidUntil = this.recoverRawBoundaries(bodyStart, bodyEnd);
        this.rawTagVersion = this.tokenizeOptions.rawTags.tagRegistryVersion;
      }
      /**
       * Re-tokenize the `<script>`/`<style>` body from `bodyStart` to `bodyEnd` as
       * raw text, with the close tag `bodyEnd`..`closeEnd` and the rest of the
       * source as a normal document.
       *
       * The body is tokenized on its own, so no Liquid mode in it can run past the
       * close tag. After the close tag the existing tokens are kept when the old
       * stream already resumed a normal document there, which is the case when its
       * `HtmlTagClose` ends exactly at `closeEnd`: a tag mode only pops back to the
       * document. Otherwise the rest of the source is tokenized again.
       *
       * This renumbers every token slot after `bodyStart`.
       * Callers must recompute any token index they cached, or re-seek by source
       * offset. Leaves the cursor at the first body token.
       */
      retokenizeRawText(bodyStart, bodyEnd, closeEnd) {
        this.rawBodyEnds = void 0;
        const prefix = this.tokens.filter((token) => token.end <= bodyStart);
        const body = this.tokenizeSlice(bodyStart, bodyEnd, { rawText: true });
        const closeIndex = this.tokens.findIndex((token) => token.type === tokenizer_1.TokenType.HtmlTagClose && token.end === closeEnd);
        const resumes = closeIndex !== -1 && this.tokens[closeIndex + 1]?.start === closeEnd;
        const suffix = resumes ? [...this.tokenizeSlice(bodyEnd, closeEnd), ...this.tokens.slice(closeIndex + 1)] : this.tokenizeSlice(bodyEnd, this.source.length, {}, true);
        this.tokens = [...prefix, ...body, ...suffix];
        this.p = prefix.length;
      }
      // Tokens for `source[start, end)`, with offsets in the whole source. Drops the
      // slice's EndOfInput unless `withEnd` is set.
      tokenizeSlice(start, end, options = {}, withEnd = false) {
        const tokens = (0, tokenizer_1.tokenize)(this.source.slice(start, end), {
          ...this.tokenizeOptions ?? { rawTags: environment_1.Environment.default(), parseHtml: true },
          ...options,
          skipFrontmatter: true
        });
        if (!withEnd)
          tokens.pop();
        for (const token of tokens) {
          token.start += start;
          token.end += start;
        }
        return tokens;
      }
      recoverRawBoundaries(sourceOffset, bodyEnd) {
        this.rawBodyEnds = void 0;
        this.seekToSourceOffset(sourceOffset);
        const prefix = this.tokens.slice(0, this.p);
        let opener = prefix.length - 1;
        const openerType = prefix[opener]?.type === tokenizer_1.TokenType.HtmlTagClose ? tokenizer_1.TokenType.HtmlTagOpen : tokenizer_1.TokenType.LiquidTagOpen;
        while (opener > 0 && prefix[opener].type !== openerType)
          opener--;
        const kept = prefix.slice(0, opener);
        let insideHtmlTag = false;
        let insideHtmlComment = false;
        let insideQuotedAttribute;
        for (const token of kept) {
          if (token.type === tokenizer_1.TokenType.HtmlCommentOpen)
            insideHtmlComment = true;
          else if (token.type === tokenizer_1.TokenType.HtmlCommentClose)
            insideHtmlComment = false;
          if (token.type === tokenizer_1.TokenType.HtmlTagOpen || token.type === tokenizer_1.TokenType.HtmlCloseTagOpen || token.type === tokenizer_1.TokenType.HtmlDoctypeOpen)
            insideHtmlTag = true;
          else if (token.type === tokenizer_1.TokenType.HtmlTagClose || token.type === tokenizer_1.TokenType.HtmlSelfClose)
            insideHtmlTag = false;
          else if (token.type === tokenizer_1.TokenType.HtmlQuoteOpen)
            insideQuotedAttribute = this.source[token.start];
          else if (token.type === tokenizer_1.TokenType.HtmlQuoteClose)
            insideQuotedAttribute = void 0;
        }
        const rawText = this.rawTextBound !== void 0;
        const bound = Math.min(this.rawTextBound ?? this.source.length, this.inspectedRawBodyEnd > bodyEnd ? this.inspectedRawBodyEnd : this.source.length);
        const start = prefix[opener]?.start ?? sourceOffset;
        this.tokens = kept.concat(this.tokenizeSlice(start, bound, {
          insideHtmlTag: !rawText && insideHtmlTag,
          insideQuotedAttribute: rawText ? void 0 : insideQuotedAttribute,
          rawText,
          insideHtmlComment: !rawText && insideHtmlComment
        }, bound === this.source.length), bound === this.source.length ? [] : this.tokens.filter((token) => token.start >= bound));
        this.seekToSourceOffset(sourceOffset);
        return bound;
      }
    };
    exports.ParserBase = ParserBase;
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/tree-builder.js
var require_tree_builder = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/tree-builder.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ChildFilterMode = void 0;
    exports.filterChildren = filterChildren;
    exports.mergeAdjacentTextNodes = mergeAdjacentTextNodes;
    exports.mergeAdjacentTextNodesTrimmed = mergeAdjacentTextNodesTrimmed;
    exports.mergeAdjacentTextNodesStripEdges = mergeAdjacentTextNodesStripEdges;
    exports.compoundNamesMatch = compoundNamesMatch;
    var types_1 = require_types();
    var factories_1 = require_factories();
    var utils_1 = require_utils();
    var ChildFilterMode;
    (function(ChildFilterMode2) {
      ChildFilterMode2[ChildFilterMode2["Syntactic"] = 0] = "Syntactic";
      ChildFilterMode2[ChildFilterMode2["Preserve"] = 1] = "Preserve";
      ChildFilterMode2[ChildFilterMode2["StripEdges"] = 2] = "StripEdges";
    })(ChildFilterMode || (exports.ChildFilterMode = ChildFilterMode = {}));
    function filterChildren(mode, children, source) {
      switch (mode) {
        case ChildFilterMode.Syntactic:
          return mergeAdjacentTextNodesTrimmed(children, source);
        case ChildFilterMode.Preserve:
          return mergeAdjacentTextNodes(children, source);
        case ChildFilterMode.StripEdges:
          return mergeAdjacentTextNodesStripEdges(children, source);
        default:
          (0, utils_1.assertNever)(mode);
      }
    }
    function isTextNode(node) {
      return node.type === types_1.NodeTypes.TextNode;
    }
    function isLiquidVariableOutput(node) {
      return node.type === types_1.NodeTypes.LiquidVariableOutput;
    }
    function mergeAdjacentTextNodes(nodes, source) {
      if (nodes.length <= 1)
        return nodes;
      const result = [];
      let runStart = -1;
      for (let i = 0; i <= nodes.length; i++) {
        const node = nodes[i];
        const inRun = runStart !== -1;
        const isText = node !== void 0 && isTextNode(node);
        if (isText && !inRun) {
          runStart = i;
          continue;
        }
        if (!isText && inRun) {
          const runEnd = i - 1;
          if (runStart === runEnd) {
            result.push(nodes[runStart]);
          } else {
            const first = nodes[runStart];
            const last = nodes[runEnd];
            result.push((0, factories_1.makeTextNode)(source.slice(first.position.start, last.position.end), first.position.start, last.position.end, source));
          }
          runStart = -1;
        }
        if (node !== void 0 && !isText) {
          result.push(node);
        }
      }
      return result;
    }
    function mergeAdjacentTextNodesTrimmed(nodes, source) {
      const merged = mergeAdjacentTextNodes(nodes, source);
      if (merged.length === 0)
        return merged;
      const result = [];
      for (let i = 0; i < merged.length; i++) {
        const node = merged[i];
        if (!isTextNode(node)) {
          result.push(node);
          continue;
        }
        let value = node.value;
        let start = node.position.start;
        let end = node.position.end;
        const prev = merged[i - 1];
        if (!prev || !isTextNode(prev)) {
          const trimmed = value.trimStart();
          const trimLen = value.length - trimmed.length;
          value = trimmed;
          start += trimLen;
        }
        const next = merged[i + 1];
        if (!next || !isTextNode(next)) {
          const trimmed = value.trimEnd();
          const trimLen = value.length - trimmed.length;
          value = trimmed;
          end -= trimLen;
        }
        if (value.length > 0) {
          result.push((0, factories_1.makeTextNode)(value, start, end, source));
        }
      }
      return result;
    }
    function mergeAdjacentTextNodesStripEdges(nodes, source) {
      const merged = mergeAdjacentTextNodes(nodes, source);
      let start = 0;
      let end = merged.length;
      while (start < end && isWhitespaceOnlyTextNode(merged[start]))
        start++;
      while (end > start && isWhitespaceOnlyTextNode(merged[end - 1]))
        end--;
      if (start === 0 && end === merged.length)
        return merged;
      return merged.slice(start, end);
    }
    function isWhitespaceOnlyTextNode(node) {
      return isTextNode(node) && /^\s+$/.test(node.value);
    }
    function compoundNamesMatch(a, b) {
      if (isWhollyLiquidTagName(a) && isWhollyLiquidTagName(b))
        return true;
      if (a.length !== b.length)
        return false;
      for (let i = 0; i < a.length; i++) {
        const nodeA = a[i];
        const nodeB = b[i];
        if (nodeA.type !== nodeB.type)
          return false;
        if (isTextNode(nodeA) && isTextNode(nodeB)) {
          if (nodeA.value !== nodeB.value)
            return false;
          continue;
        }
        if (isLiquidVariableOutput(nodeA) && isLiquidVariableOutput(nodeB)) {
          const markupA = typeof nodeA.markup === "string" ? nodeA.markup : nodeA.markup.rawSource;
          const markupB = typeof nodeB.markup === "string" ? nodeB.markup : nodeB.markup.rawSource;
          if (markupA !== markupB)
            return false;
          continue;
        }
        if (nodeA.type === nodeB.type && "source" in nodeA && "source" in nodeB) {
          const srcA = nodeA.source.slice(nodeA.position.start, nodeA.position.end);
          const srcB = nodeB.source.slice(nodeB.position.start, nodeB.position.end);
          if (srcA !== srcB)
            return false;
          continue;
        }
        return false;
      }
      return true;
    }
    function isWhollyLiquidTagName(segments) {
      return segments.length === 1 && (segments[0].type === types_1.NodeTypes.LiquidTag || segments[0].type === types_1.NodeTypes.LiquidRawTag);
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/markup/expression-adapter.js
var require_expression_adapter = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/markup/expression-adapter.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.COMPARISON_OPERATORS = exports.EQUALITY_OPERATORS = exports.LOGICAL_OPERATORS = exports.ComparisonOperator = exports.EqualityOperator = exports.LogicalOperator = void 0;
    exports.isBinaryExpression = isBinaryExpression;
    exports.adaptConditional = adaptConditional;
    exports.adaptComplex = adaptComplex;
    var types_1 = require_types();
    var utils_1 = require_utils();
    var LogicalOperator;
    (function(LogicalOperator2) {
      LogicalOperator2["And"] = "and";
      LogicalOperator2["Or"] = "or";
    })(LogicalOperator || (exports.LogicalOperator = LogicalOperator = {}));
    var EqualityOperator;
    (function(EqualityOperator2) {
      EqualityOperator2["Equal"] = "==";
      EqualityOperator2["NotEqual"] = "!=";
      EqualityOperator2["NotEqualAlt"] = "<>";
    })(EqualityOperator || (exports.EqualityOperator = EqualityOperator = {}));
    var ComparisonOperator;
    (function(ComparisonOperator2) {
      ComparisonOperator2["LessThan"] = "<";
      ComparisonOperator2["GreaterThan"] = ">";
      ComparisonOperator2["LessThanOrEqual"] = "<=";
      ComparisonOperator2["GreaterThanOrEqual"] = ">=";
      ComparisonOperator2["Contains"] = "contains";
    })(ComparisonOperator || (exports.ComparisonOperator = ComparisonOperator = {}));
    exports.LOGICAL_OPERATORS = new Set(Object.values(LogicalOperator));
    exports.EQUALITY_OPERATORS = new Set(Object.values(EqualityOperator));
    exports.COMPARISON_OPERATORS = new Set(Object.values(ComparisonOperator));
    function isBinaryExpression(node) {
      return "kind" in node;
    }
    function toRelation(op) {
      switch (op) {
        case LogicalOperator.And:
          return "and";
        case LogicalOperator.Or:
          return "or";
        default:
          return (0, utils_1.assertNever)(op);
      }
    }
    function toComparators(op) {
      switch (op) {
        case EqualityOperator.Equal:
          return types_1.Comparators.EQUAL;
        case EqualityOperator.NotEqual:
          return types_1.Comparators.NOT_EQUAL;
        case EqualityOperator.NotEqualAlt:
          return types_1.Comparators.NOT_EQUAL_ALT;
        case ComparisonOperator.LessThan:
          return types_1.Comparators.LESS_THAN;
        case ComparisonOperator.GreaterThan:
          return types_1.Comparators.GREATER_THAN;
        case ComparisonOperator.LessThanOrEqual:
          return types_1.Comparators.LESS_THAN_OR_EQUAL;
        case ComparisonOperator.GreaterThanOrEqual:
          return types_1.Comparators.GREATER_THAN_OR_EQUAL;
        case ComparisonOperator.Contains:
          return types_1.Comparators.CONTAINS;
        default:
          return op;
      }
    }
    function adaptConditional(node) {
      if (!isBinaryExpression(node)) {
        return node;
      }
      switch (node.kind) {
        case "logical": {
          const right = adaptConditional(node.right);
          if (right.type === types_1.NodeTypes.LogicalExpression) {
            right.position = { ...right.position, start: node.opStart };
          }
          return {
            type: types_1.NodeTypes.LogicalExpression,
            relation: toRelation(node.op),
            left: adaptConditional(node.left),
            right,
            position: node.position,
            source: node.source
          };
        }
        case "comparison":
          return {
            type: types_1.NodeTypes.Comparison,
            comparator: toComparators(node.op),
            left: node.left,
            right: node.right,
            position: node.position,
            source: node.source
          };
        default:
          return (0, utils_1.assertNever)(node);
      }
    }
    function adaptComplex(node) {
      if (!isBinaryExpression(node)) {
        return node;
      }
      return {
        type: types_1.NodeTypes.BooleanExpression,
        condition: adaptConditional(node),
        position: node.position,
        source: node.source
      };
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/markup/parser.js
var require_parser = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/markup/parser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MarkupParser = void 0;
    var errors_1 = require_errors();
    var ast_1 = require_ast();
    var expression_adapter_1 = require_expression_adapter();
    var types_1 = require_types();
    var tokenizer_1 = require_tokenizer();
    var MarkupParser = class _MarkupParser {
      /**
       * Ruby's `VariableSegment = /[\w\-]/`; `VariableParser` scans `[\w-]+\??`
       * runs. Used by lax lookup recovery to read a glued segment (digits, leading
       * dashes) directly from source rather than relying on token types. Sticky so
       * it can be anchored with `lastIndex`.
       */
      static WORD_SEGMENT_RE = /[\w-]+\??/y;
      tokens;
      source;
      p;
      markupStart;
      markupEnd;
      /**
       * When true, the parser performs Ruby-style lax recovery instead of throwing
       * on malformed markup. Defaults to false. This flag is NEVER set by the
       * document-layer parsers (so `toLiquidHtmlAST` and `theme-check` always parse
       * strictly); it is enabled exclusively by the render-tree's lax-recovery path
       * (`liquid-render-tree`) when it must reproduce Ruby's lax rendering of an
       * already-failed (string-markup) `{{ }}` or tag. See
       * `liquid-render-tree/src/lax-recover.ts`.
       */
      lax;
      /**
       * Tolerant recovery axis, DISJOINT from `lax`. Enabled exclusively by the
       * tolerant document parser (`TolerantDocumentParser`) so the formatter can
       * build a best-effort tag/markup node instead of discarding markup. It never
       * affects strict parsing (`toLiquidHtmlAST` / `theme-check`) and it does NOT
       * change lax (Ruby-render-parity) behavior.
       */
      tolerant;
      /**
       * True while parsing a condition (`if`/`unless`/`elsif`). In lax mode this
       * permits stripping meaningless grouping parens (`(false || true)`), which is
       * Ruby condition behavior. It must stay false in value contexts (`{{ }}`,
       * assign RHS) where a leading paren instead denotes a meaningless-paren
       * lookup that resolves to nil (`('X' | downcase)` → nil).
       */
      inCondition;
      constructor(tokens, source, markupStart, markupEnd) {
        this.tokens = tokens;
        this.source = source;
        this.p = 0;
        this.markupStart = markupStart ?? tokens[0]?.start ?? 0;
        this.markupEnd = markupEnd ?? this.computeLastTokenEnd();
        this.lax = false;
        this.tolerant = false;
        this.inCondition = false;
      }
      /** Enables lax recovery for subsequent parse calls. Returns `this` for
       *  chaining. Only the render-tree lax-recovery path calls this. */
      enableLax() {
        this.lax = true;
        return this;
      }
      /** True when lax recovery is enabled. Tag parse callbacks consult this to add
       *  tag-specific recovery (e.g. numeric assign names) without affecting strict
       *  parsing. */
      isLax() {
        return this.lax;
      }
      /** Enables tolerant recovery for subsequent parse calls. Returns `this` for
       *  chaining. Only the tolerant document parser calls this. Disjoint from
       *  lax — enabling one does not enable the other. */
      enableTolerant() {
        this.tolerant = true;
        return this;
      }
      /** True when tolerant recovery is enabled. Tag/markup parse callbacks consult
       *  this to build a best-effort node instead of discarding markup, without
       *  affecting strict or lax parsing. */
      isTolerant() {
        return this.tolerant;
      }
      /** Returns the raw source text from the current token up to (but excluding)
       *  the token whose type is `stop` (or end of markup), trimmed. Advances the
       *  cursor past everything consumed. Used by lax recovery to capture an
       *  invalid identifier (e.g. `123foo`) as a literal name. */
      consumeRawUntil(stop) {
        const start = this.peek().start;
        let end = start;
        while (!this.isAtEnd() && this.peek().type !== stop) {
          end = this.peek().end;
          this.p += 1;
        }
        return this.source.slice(start, end).trim();
      }
      /** Advances past every remaining token so isAtEnd() reports true. Used by lax
       *  recovery to "silently eat" residual garbage after a value has been parsed. */
      discardRemaining() {
        while (!this.isAtEnd()) {
          this.p += 1;
        }
      }
      /** Public lax-only entry point to `discardRemaining()`. Tag parse callbacks
       *  (e.g. `whenBranchParse`) call this to drop a residual trailing element
       *  after a complete value, mirroring Ruby's lax fragment drop. No-op unless
       *  lax recovery is enabled, so strict parsing is unaffected (DD-7). */
      discardTrailing() {
        if (!this.lax)
          return;
        this.discardRemaining();
      }
      /** Lax helper: true when the current token can begin a value expression.
       *  Public so tag branch parsers (e.g. `whenBranchParse`) can peek whether a
       *  value follows a separator before consuming, to mirror Ruby dropping a
       *  trailing separator with no following value. */
      atValueStart() {
        switch (this.peek().type) {
          case tokenizer_1.MarkupTokenType.String:
          case tokenizer_1.MarkupTokenType.Number:
          case tokenizer_1.MarkupTokenType.Id:
          case tokenizer_1.MarkupTokenType.OpenSquare:
          case tokenizer_1.MarkupTokenType.OpenRound:
            return true;
          case tokenizer_1.MarkupTokenType.Dash:
            return this.lax;
          default:
            return false;
        }
      }
      /** Lax helper: true when the current token can begin a filter argument
       *  (a value or a named-argument key). */
      atArgumentStart() {
        switch (this.peek().type) {
          case tokenizer_1.MarkupTokenType.String:
          case tokenizer_1.MarkupTokenType.Number:
          case tokenizer_1.MarkupTokenType.Id:
          case tokenizer_1.MarkupTokenType.OpenSquare:
          case tokenizer_1.MarkupTokenType.OpenRound:
            return true;
          default:
            return false;
        }
      }
      /** Lax helper: true when an upcoming `[` directly continues a variable lookup
       *  (`foo[0]`, `foo [0]`) rather than being a separate fragment split off by a
       *  dropped unknown operator (`foo ! [0]`). The tokenizer silently drops the
       *  operator characters it cannot tokenize (`!`, `~`, …), so a `[` the token
       *  stream places right after an identifier may actually be separated from it
       *  in the source by such an operator. Ruby's lax `if.rb` splits on that
       *  operator run and captures the bracket as its own (opaque) right fragment,
       *  so it must NOT be chained as bracket access — otherwise `foo ! [` parses as
       *  the lookup `foo[…]` and throws on the unterminated bracket instead of
       *  short-circuiting (`{% if false and foo ! [ %}…{% else %}NO{% endif %}` →
       *  `NO` in Ruby). A whitespace-only gap (`foo [0]`) is a genuine lookup in
       *  Ruby and stays chained. Strict mode never drops operator characters, so the
       *  token adjacency the strict grammar relies on is authoritative there. */
      openSquareContinuesLookup(prevEnd, openSquare) {
        if (!this.lax)
          return true;
        return !/\S/.test(this.source.slice(prevEnd, openSquare.start));
      }
      /** Lax helper: advance the cursor to the next `|` separator (leaving it
       *  unconsumed) or to end-of-markup. Used by `filters()` to resync the filter
       *  chain after a malformed filter argument. */
      skipToNextPipe() {
        while (!this.isAtEnd() && !this.look(tokenizer_1.MarkupTokenType.Pipe)) {
          this.p += 1;
        }
      }
      consume(type) {
        const token = this.tokens[this.p];
        if (token.type !== type) {
          throw new errors_1.LiquidHTMLASTParsingError(`Expected ${type} but found ${token.type} (${token.value})`, this.source, token.start, token.end);
        }
        this.p += 1;
        return token;
      }
      consumeOptional(type) {
        const token = this.tokens[this.p];
        if (token.type !== type)
          return null;
        this.p += 1;
        return token;
      }
      look(type, ahead = 0) {
        const index = this.p + ahead;
        if (index < 0 || index >= this.tokens.length)
          return false;
        return this.tokens[index].type === type;
      }
      peek() {
        return this.tokens[this.p];
      }
      id(keyword) {
        const token = this.tokens[this.p];
        if (token.type !== tokenizer_1.MarkupTokenType.Id || token.value !== keyword)
          return false;
        this.p += 1;
        return true;
      }
      isAtEnd() {
        return this.tokens[this.p].type === tokenizer_1.MarkupTokenType.EndOfString;
      }
      /** Returns the start position of the EndOfString sentinel token.
       *  This is the markup boundary — the position just past the last meaningful
       *  content, including any trailing whitespace before the closing delimiter. */
      eosStart() {
        return this.tokens[this.tokens.length - 1].start;
      }
      /** Returns the document source and byte range of the full markup string.
       *  Advances the parser to end-of-string so isAtEnd() returns true. */
      bodyContext() {
        while (!this.isAtEnd()) {
          this.p++;
        }
        return { source: this.source, bodyStart: this.markupStart, bodyEnd: this.markupEnd };
      }
      /** Returns the source text from the current token position to end of markup, trimmed. */
      remainingSource() {
        const current = this.tokens[this.p];
        if (current.type === tokenizer_1.MarkupTokenType.EndOfString)
          return "";
        const endToken = this.tokens[this.tokens.length - 1];
        return this.source.slice(current.start, endToken.start).trim();
      }
      // valueExpression := string | number | literal | variableLookup | range
      valueExpression() {
        const token = this.peek();
        switch (token.type) {
          case tokenizer_1.MarkupTokenType.String: {
            this.p += 1;
            return {
              type: types_1.NodeTypes.String,
              single: token.value[0] === "'",
              value: token.value.slice(1, -1),
              position: { start: token.start, end: token.end },
              source: this.source
            };
          }
          case tokenizer_1.MarkupTokenType.Number: {
            if (this.lax) {
              const next = this.tokens[this.p + 1];
              if (next && next.type === tokenizer_1.MarkupTokenType.Id && next.start === token.end) {
                this.p += 2;
                return {
                  type: types_1.NodeTypes.VariableLookup,
                  name: this.source.slice(token.start, next.end),
                  lookups: [],
                  position: { start: token.start, end: next.end },
                  source: this.source
                };
              }
              if (this.laxLookupSeparatorFollows(token.end)) {
                return this.variableLookup();
              }
            }
            this.p += 1;
            return {
              type: types_1.NodeTypes.Number,
              value: token.value,
              position: { start: token.start, end: token.end },
              source: this.source
            };
          }
          case tokenizer_1.MarkupTokenType.Id: {
            const next = this.tokens[this.p + 1];
            const followedByBracketLookup = next?.type === tokenizer_1.MarkupTokenType.OpenSquare && this.openSquareContinuesLookup(token.end, next);
            if (isLiteralKeyword(token.value) && !this.look(tokenizer_1.MarkupTokenType.Dot, 1) && !followedByBracketLookup && // Lax: a literal keyword glued to a contiguous symbolic-operator-then-
            // word run (`true=>bar`) is not a literal in Ruby — `LITERALS` keys
            // are exact strings, so `Expression.parse("true=>bar")` misses the
            // `true` key and falls to `VariableLookup.parse` → `true["bar"]`
            // (`expression.rb:40-46`). Defer to `variableLookup()` so the lax
            // separator fold runs and the `=>bar` suffix becomes a `.lookup`,
            // matching Ruby. The literal fast-path stays for a bare literal with
            // no contiguous separator. Strict parsing never sets `lax` (DD-7).
            !(this.lax && this.laxLookupSeparatorFollows(token.end))) {
              this.p += 1;
              return {
                type: types_1.NodeTypes.LiquidLiteral,
                keyword: token.value,
                value: ast_1.LiquidLiteralValues[token.value],
                position: { start: token.start, end: token.end },
                source: this.source
              };
            }
            return this.variableLookup();
          }
          case tokenizer_1.MarkupTokenType.OpenSquare:
            return this.variableLookup();
          case tokenizer_1.MarkupTokenType.Dot:
            if (this.lax) {
              const next = this.tokens[this.p + 1];
              if (next && next.type === tokenizer_1.MarkupTokenType.Number && next.start === token.end) {
                let segment = next.value.split(".")[0];
                let end = next.end;
                let consumed = 2;
                if (!next.value.includes(".")) {
                  let after = this.tokens[this.p + consumed];
                  while (after && after.start === end && !after.value.includes(".") && (after.type === tokenizer_1.MarkupTokenType.Id || after.type === tokenizer_1.MarkupTokenType.Dash || after.type === tokenizer_1.MarkupTokenType.Number)) {
                    segment += after.value;
                    end = after.end;
                    consumed += 1;
                    after = this.tokens[this.p + consumed];
                  }
                }
                this.p += consumed;
                return {
                  type: types_1.NodeTypes.VariableLookup,
                  name: segment,
                  lookups: [],
                  position: { start: token.start, end },
                  source: this.source
                };
              }
            }
            throw new errors_1.LiquidHTMLASTParsingError(`Expected expression but found ${token.type} (${token.value})`, this.source, token.start, token.end);
          case tokenizer_1.MarkupTokenType.OpenRound: {
            const openToken = this.consume(tokenizer_1.MarkupTokenType.OpenRound);
            if (this.lax && !this.parenContainsRange()) {
              const raw = this.consumeRawUntil(tokenizer_1.MarkupTokenType.CloseRound);
              this.consumeOptional(tokenizer_1.MarkupTokenType.CloseRound);
              this.discardRemaining();
              return {
                type: types_1.NodeTypes.VariableLookup,
                name: raw,
                lookups: [],
                position: { start: openToken.start, end: this.eosStart() },
                source: this.source
              };
            }
            const start = this.valueExpression();
            this.consume(tokenizer_1.MarkupTokenType.DotDot);
            if (this.lax) {
              while (this.look(tokenizer_1.MarkupTokenType.Dot) || this.look(tokenizer_1.MarkupTokenType.DotDot)) {
                this.p += 1;
              }
            }
            const end = this.valueExpression();
            const closeToken = this.lax ? this.consumeOptional(tokenizer_1.MarkupTokenType.CloseRound) : this.consume(tokenizer_1.MarkupTokenType.CloseRound);
            const rangeEnd = closeToken ? closeToken.end : end.position.end;
            return {
              type: types_1.NodeTypes.Range,
              start,
              end,
              position: { start: openToken.start, end: rangeEnd },
              source: this.source
            };
          }
          case tokenizer_1.MarkupTokenType.Dash:
            if (this.lax) {
              this.p += 1;
              return {
                type: types_1.NodeTypes.VariableLookup,
                name: "-",
                lookups: [],
                position: { start: token.start, end: token.end },
                source: this.source
              };
            }
            throw new errors_1.LiquidHTMLASTParsingError(`Expected expression but found ${token.type} (${token.value})`, this.source, token.start, token.end);
          default:
            throw new errors_1.LiquidHTMLASTParsingError(`Expected expression but found ${token.type} (${token.value})`, this.source, token.start, token.end);
        }
      }
      /** Lax helper: scan from the current position (just past an OpenRound) to the
       *  matching CloseRound and report whether a `..` range separator appears at
       *  the same paren depth. Distinguishes a real range `(1..5)` from meaningless
       *  parens `('X' | downcase)`. Does not advance the cursor. */
      parenContainsRange() {
        let depth = 0;
        for (let i = this.p; i < this.tokens.length; i++) {
          const t = this.tokens[i];
          if (t.type === tokenizer_1.MarkupTokenType.EndOfString)
            break;
          if (t.type === tokenizer_1.MarkupTokenType.OpenRound)
            depth += 1;
          else if (t.type === tokenizer_1.MarkupTokenType.CloseRound) {
            if (depth === 0)
              break;
            depth -= 1;
          } else if (t.type === tokenizer_1.MarkupTokenType.DotDot && depth === 0) {
            return true;
          }
        }
        return false;
      }
      // variableLookup := (id | "[" valueExpression "]") ("." id | "[" valueExpression "]")*
      variableLookup() {
        let name;
        let startPos;
        const current = this.peek();
        if (current.type === tokenizer_1.MarkupTokenType.Id) {
          const token = this.consume(tokenizer_1.MarkupTokenType.Id);
          name = token.value;
          startPos = token.start;
        } else if (current.type === tokenizer_1.MarkupTokenType.OpenSquare) {
          name = null;
          startPos = current.start;
        } else if (this.lax && current.type === tokenizer_1.MarkupTokenType.Number && this.laxLookupSeparatorFollows(current.end)) {
          this.p += 1;
          name = current.value;
          startPos = current.start;
        } else {
          throw new errors_1.LiquidHTMLASTParsingError(`Expected identifier or [ but found ${current.type} (${current.value})`, this.source, current.start, current.end);
        }
        const lookups = [];
        const lookupModes = [];
        let endPos = name !== null ? this.tokens[this.p - 1].end : startPos;
        let laxSegment = null;
        while (!this.isAtEnd()) {
          if (this.consumeOptional(tokenizer_1.MarkupTokenType.Dot)) {
            const prop = this.consume(tokenizer_1.MarkupTokenType.Id);
            lookups.push({
              type: types_1.NodeTypes.String,
              value: prop.value,
              position: { start: prop.start, end: prop.end },
              source: this.source
            });
            lookupModes.push("bareword");
            endPos = prop.end;
          } else if (this.look(tokenizer_1.MarkupTokenType.OpenSquare) && this.openSquareContinuesLookup(endPos, this.peek())) {
            this.consume(tokenizer_1.MarkupTokenType.OpenSquare);
            const inner = this.valueExpression();
            const close = this.lax ? this.consumeOptional(tokenizer_1.MarkupTokenType.CloseSquare) : this.consume(tokenizer_1.MarkupTokenType.CloseSquare);
            lookups.push(inner);
            lookupModes.push("subscript");
            endPos = close ? close.end : inner.position.end;
            if (this.lax && !close && !this.look(tokenizer_1.MarkupTokenType.Dot) && !this.look(tokenizer_1.MarkupTokenType.OpenSquare)) {
              break;
            }
          } else if (this.lax && !this.inCondition && (laxSegment = this.tryConsumeLaxLookupSeparator(endPos))) {
            lookups.push({
              type: types_1.NodeTypes.String,
              value: laxSegment.value,
              position: { start: laxSegment.start, end: laxSegment.end },
              source: this.source
            });
            lookupModes.push("bareword");
            endPos = laxSegment.end;
          } else {
            break;
          }
        }
        if (this.lax && name === null && lookups.length === 1 && lookups[0].type === types_1.NodeTypes.VariableLookup && lookups[0].name === null && lookups[0].lookups.length === 1) {
          const innerMode = lookups[0].lookupModes?.[0];
          return {
            type: types_1.NodeTypes.VariableLookup,
            name: null,
            lookups: [lookups[0].lookups[0]],
            lookupModes: innerMode ? [innerMode] : ["subscript"],
            position: { start: startPos, end: endPos },
            source: this.source
          };
        }
        return {
          type: types_1.NodeTypes.VariableLookup,
          name,
          lookups,
          lookupModes,
          position: { start: startPos, end: endPos },
          source: this.source
        };
      }
      /**
       * Lax helper for `variableLookup()`. Mirrors Ruby's `VariableParser` scanning
       * `[\w\-]+` runs out of a single space-free `QuotedFragment`, silently
       * skipping interleaved non-word punctuation (e.g. `foo=>bar` → lookups
       * `foo`/`bar`). Returns the recovered segment (value + source range, advancing
       * the cursor past every token the run covers) iff, starting at `prevEnd`, a
       * CONTIGUOUS run of non-word punctuation (`=`/`>`/`<`/`!`) is immediately
       * followed by a CONTIGUOUS `[\w-]+` segment — all with NO whitespace gap (a
       * whitespace gap ends the QuotedFragment, so the trailing word is a separate
       * fragment and is dropped). Otherwise returns null.
       *
       * The segment is read directly from `this.source` rather than from a single
       * trailing token, because Ruby's `VariableSegment = [\w\-]` treats digits and
       * `-` as word characters: `foo=>123` → `foo["123"]` and `foo=>-bar` →
       * `foo["-bar"]`. The JS tokenizer instead splits those into `Number` and
       * leading-`Dash` tokens, so matching token types alone would drop the numeric
       * segment and strip the leading dash. Scanning the raw `[\w-]+\??` run keeps
       * full Ruby parity. Tokens that are real value/list/filter separators (`.`
       * `[` `,` `|` `:` `..` `or`/`and`, spaced operators) are never crossed.
       * Lax-only; never reached by strict parsing (DD-7), so the strict AST is
       * unchanged.
       */
      tryConsumeLaxLookupSeparator(prevEnd) {
        let i = this.p;
        let expectedStart = prevEnd;
        while (i < this.tokens.length) {
          const tok = this.tokens[i];
          if (tok.type === tokenizer_1.MarkupTokenType.EndOfString)
            return null;
          if (tok.start !== expectedStart)
            return null;
          const isSymbolicOperator = (tok.type === tokenizer_1.MarkupTokenType.Equality || tok.type === tokenizer_1.MarkupTokenType.Comparison) && /^[=<>!]+$/.test(tok.value);
          if (!isSymbolicOperator) {
            break;
          }
          expectedStart = tok.end;
          i += 1;
        }
        if (i === this.p)
          return null;
        _MarkupParser.WORD_SEGMENT_RE.lastIndex = expectedStart;
        const match = _MarkupParser.WORD_SEGMENT_RE.exec(this.source);
        if (!match || match.index !== expectedStart)
          return null;
        const value = match[0];
        const end = expectedStart + value.length;
        let j = i;
        while (j < this.tokens.length && this.tokens[j].type !== tokenizer_1.MarkupTokenType.EndOfString && this.tokens[j].start >= expectedStart && this.tokens[j].end <= end) {
          j += 1;
        }
        this.p = j;
        return { value, start: expectedStart, end };
      }
      /**
       * Lax look-ahead for `valueExpression()`: reports whether, starting
       * immediately after `prevEnd` (the end of a just-peeked literal/number base),
       * a contiguous symbolic-operator run (`=`/`>`/`<`/`!`) follows with no
       * whitespace gap. In a CONDITION the run must also be followed by a contiguous
       * `[\w-]+` segment (the shape `tryConsumeLaxLookupSeparator` would absorb); in
       * a VALUE context the operator run alone suffices (see below). Does NOT advance
       * the cursor.
       *
       * Used to decide whether a literal keyword (`true=>bar`) or a bare number
       * (`1=>bar`) should be routed through `variableLookup()` so the contiguous
       * `=>bar` suffix folds into a lookup base (`true["bar"]` / `1["bar"]`),
       * matching Ruby's `Expression.parse` falling through to `VariableLookup.parse`
       * (`expression.rb:40-46`) instead of returning the bare literal/number. Without
       * this, `valueExpression()` returns the literal directly without ever entering
       * `variableLookup()`, so the lax fold never runs and the suffix is dropped by
       * `discardTrailing()`. The same routing also covers a DANGLING operator run
       * with no trailing word (`true=>`, `1<`) in a value context, which Ruby still
       * resolves to a `VariableLookup` with empty lookups (→ nil). Lax-only; never
       * reached by strict parsing (DD-7).
       */
      laxLookupSeparatorFollows(prevEnd) {
        const startIndex = this.p + 1;
        let i = startIndex;
        let expectedStart = prevEnd;
        while (i < this.tokens.length) {
          const tok = this.tokens[i];
          if (tok.type === tokenizer_1.MarkupTokenType.EndOfString)
            break;
          if (tok.start !== expectedStart)
            break;
          const isSymbolicOperator = (tok.type === tokenizer_1.MarkupTokenType.Equality || tok.type === tokenizer_1.MarkupTokenType.Comparison) && /^[=<>!]+$/.test(tok.value);
          if (!isSymbolicOperator)
            break;
          expectedStart = tok.end;
          i += 1;
        }
        if (i === startIndex)
          return false;
        if (!this.inCondition)
          return true;
        _MarkupParser.WORD_SEGMENT_RE.lastIndex = expectedStart;
        const match = _MarkupParser.WORD_SEGMENT_RE.exec(this.source);
        return !!match && match.index === expectedStart;
      }
      // comparison := valueExpression (comparisonOp valueExpression)?
      comparison() {
        if (this.lax && this.inCondition)
          this.skipLaxConditionParens();
        const left = this.valueExpression();
        const token = this.peek();
        if (this.lax && this.inCondition && token.type !== tokenizer_1.MarkupTokenType.Logical) {
          const opRun = this.laxConditionOperatorRun(left.position.end);
          if (opRun && !isComparisonOp(opRun.value)) {
            return this.unknownOperatorComparison(left, opRun);
          }
          if (opRun && isComparisonOp(opRun.value) && token.type !== tokenizer_1.MarkupTokenType.Comparison && token.type !== tokenizer_1.MarkupTokenType.Equality) {
            return this.mergedOperatorComparison(left, opRun);
          }
        }
        if (token.type !== tokenizer_1.MarkupTokenType.Comparison && token.type !== tokenizer_1.MarkupTokenType.Equality) {
          if (this.lax)
            this.consumeOptional(tokenizer_1.MarkupTokenType.CloseRound);
          return left;
        }
        if (!isComparisonOp(token.value)) {
          if (this.lax)
            return left;
          throw new errors_1.LiquidHTMLASTParsingError(`Unknown operator ${token.value}`, this.source, token.start, token.end);
        }
        this.p += 1;
        if (this.lax && !this.atValueStart()) {
          return left;
        }
        const right = this.valueExpression();
        if (this.lax)
          this.consumeOptional(tokenizer_1.MarkupTokenType.CloseRound);
        return {
          kind: "comparison",
          left,
          op: token.value,
          right,
          position: { start: left.position.start, end: right.position.end },
          source: this.source
        };
      }
      /** Lax-condition helper: the unknown operator Ruby would capture from the raw
       *  source — the contiguous `[=!<>a-z_]+` run starting at the first operator
       *  character after the left operand (skipping intervening whitespace). Returns
       *  `null` when the next non-space character is outside that class (no
       *  operator: the bare left operand stands — `true && false`, `true TRUE`).
       *  Mirrors `if.rb`'s lax `Syntax` operator group; the run is captured verbatim
       *  so `condition.rb` raises `Unknown operator <run>` for multi-token garbage
       *  (`=!`, `===`, `<foo`) the tokenizer would otherwise split or truncate. */
      laxConditionOperatorRun(afterLeft) {
        let start = afterLeft;
        while (start < this.markupEnd && /\s/.test(this.source[start]))
          start += 1;
        const match = /^[=!<>a-z_]+/.exec(this.source.slice(start, this.markupEnd));
        if (!match)
          return null;
        return { value: match[0], start, end: start + match[0].length };
      }
      /** Lax-condition helper: build a comparison node carrying an unknown operator
       *  (`=`, `=!`, a bare word like `true`, …) so the engine can raise `Unknown
       *  operator <op>` at evaluate time (mirrors Ruby `condition.rb`, where the
       *  operator is captured during lax parse but only rejected when interpreted).
       *  Every token covered by the raw operator run is consumed — a multi-token
       *  garbage operator (`<foo` = a Comparison token + an Id token) advances past
       *  all of them — then the following value (if any) becomes the right operand,
       *  otherwise the left operand is reused as a placeholder. Only called under
       *  `lax && inCondition`. */
      unknownOperatorComparison(left, op) {
        while (this.peek().type !== tokenizer_1.MarkupTokenType.EndOfString && this.peek().start < op.end) {
          this.p += 1;
        }
        let right = left;
        if (this.atValueStart()) {
          const savedP = this.p;
          try {
            right = this.valueExpression();
          } catch {
            this.p = savedP;
            while (this.peek().type !== tokenizer_1.MarkupTokenType.EndOfString && this.peek().type !== tokenizer_1.MarkupTokenType.Logical) {
              this.p += 1;
            }
            right = left;
          }
        }
        this.consumeOptional(tokenizer_1.MarkupTokenType.CloseRound);
        return {
          kind: "comparison",
          left,
          // The operator is outside the known enum; it is preserved verbatim so the
          // engine raises `Unknown operator <op>`. Cast to satisfy the typed union.
          op: op.value,
          right,
          position: { start: left.position.start, end: right.position.end },
          source: this.source
        };
      }
      /** Lax-condition helper: build a comparison from a KNOWN operator that the
       *  tokenizer fused with the following characters into one Id token
       *  (`arr contains0` → a single `contains0` Id, no separate `contains`
       *  Comparison token). The operator was recovered from the raw source by
       *  `laxConditionOperatorRun`; its right operand was swallowed into the merged
       *  token, so it is recovered by re-tokenizing the source slice past the run
       *  (`0`) and parsing one value from it — mirroring Ruby `if.rb`'s lax
       *  `Syntax` `(QuotedFragment)\s*([=!<>a-z_]+)?\s*(QuotedFragment)?`, which
       *  captures `arr` / `contains` / `0` and evaluates `arr contains 0` normally.
       *  When nothing follows the run, Ruby's group-3 `QuotedFragment` is empty, so
       *  the right operand resolves to nil (NOT the left operand) — a null-named
       *  VariableLookup placeholder. Only called under
       *  `lax && inCondition` for a run where `isComparisonOp(op.value)` is true. */
      mergedOperatorComparison(left, op) {
        while (this.peek().type !== tokenizer_1.MarkupTokenType.EndOfString && this.peek().start < op.end) {
          this.p += 1;
        }
        const rest = this.source.slice(op.end, this.markupEnd);
        const restParser = new _MarkupParser((0, tokenizer_1.tokenizeMarkup)(rest, op.end), this.source, op.end, this.markupEnd).enableLax();
        let right = {
          type: types_1.NodeTypes.VariableLookup,
          name: null,
          lookups: [],
          position: { start: op.end, end: op.end },
          source: this.source
        };
        if (restParser.atValueStart()) {
          right = restParser.valueExpression();
        }
        while (this.peek().type !== tokenizer_1.MarkupTokenType.EndOfString && this.peek().start < right.position.end) {
          this.p += 1;
        }
        this.consumeOptional(tokenizer_1.MarkupTokenType.CloseRound);
        return {
          kind: "comparison",
          left,
          op: op.value,
          right,
          position: { start: left.position.start, end: right.position.end },
          source: this.source
        };
      }
      /** Lax helper: skip leading OpenRound tokens that do not introduce a range.
       *  Meaningless parens in conditions (`(false || true)`) are stripped by
       *  Ruby's lax condition parser. */
      skipLaxConditionParens() {
        while (this.look(tokenizer_1.MarkupTokenType.OpenRound) && !this.parenAtCursorContainsRange()) {
          this.p += 1;
        }
      }
      /** Lax helper: like parenContainsRange but assumes the cursor is ON the
       *  OpenRound; scans its body for a depth-0 `..`. */
      parenAtCursorContainsRange() {
        let depth = 0;
        for (let i = this.p; i < this.tokens.length; i++) {
          const t = this.tokens[i];
          if (t.type === tokenizer_1.MarkupTokenType.EndOfString)
            break;
          if (t.type === tokenizer_1.MarkupTokenType.OpenRound)
            depth += 1;
          else if (t.type === tokenizer_1.MarkupTokenType.CloseRound) {
            depth -= 1;
            if (depth === 0)
              break;
          } else if (t.type === tokenizer_1.MarkupTokenType.DotDot && depth === 1) {
            return true;
          }
        }
        return false;
      }
      // logical := comparison (("and" | "or") logical)?
      logicalExpr() {
        const left = this.comparison();
        const token = this.peek();
        if (token.type !== tokenizer_1.MarkupTokenType.Logical) {
          return left;
        }
        if (!isLogicalOp(token.value)) {
          if (this.lax)
            return left;
          throw new errors_1.LiquidHTMLASTParsingError(`Unknown logical operator: ${token.value}`, this.source, token.start, token.end);
        }
        const opStart = token.start;
        this.p += 1;
        const right = this.logicalExpr();
        return {
          kind: "logical",
          left,
          op: token.value,
          right,
          opStart,
          position: { start: left.position.start, end: right.position.end },
          source: this.source
        };
      }
      // conditionalExpression := logical
      conditionalExpression() {
        const savedInCondition = this.inCondition;
        this.inCondition = true;
        let result;
        try {
          result = (0, expression_adapter_1.adaptConditional)(this.logicalExpr());
        } finally {
          this.inCondition = savedInCondition;
        }
        if (this.lax)
          this.discardRemaining();
        if (result.type === types_1.NodeTypes.LogicalExpression) {
          extendLogicalEnd(result, this.eosStart());
        }
        return result;
      }
      // expression := logical
      expression() {
        return (0, expression_adapter_1.adaptComplex)(this.logicalExpr());
      }
      // liquidVariable := expression filter*
      liquidVariable() {
        const expr = this.expression();
        const filterList = this.filters(expr.position.end);
        if (this.lax) {
          this.discardRemaining();
        }
        const tokenEnd = filterList.length > 0 ? filterList[filterList.length - 1].position.end : expr.position.end;
        const start = expr.position.start;
        const eosToken = this.tokens[this.tokens.length - 1];
        const end = eosToken.start;
        return {
          type: types_1.NodeTypes.LiquidVariable,
          expression: expr,
          filters: filterList,
          rawSource: this.source.slice(start, tokenEnd),
          position: { start, end },
          source: this.source
        };
      }
      // filters := ("|" filter)*
      filters(previousEnd = 0) {
        const result = [];
        while (this.consumeOptional(tokenizer_1.MarkupTokenType.Pipe)) {
          if ((this.lax || this.tolerant) && !this.look(tokenizer_1.MarkupTokenType.Id)) {
            this.skipToNextPipe();
            continue;
          }
          const filterNode = this.filter(previousEnd);
          result.push(filterNode);
          previousEnd = filterNode.position.end;
          if (this.lax && !this.isAtEnd() && !this.look(tokenizer_1.MarkupTokenType.Pipe)) {
            this.skipToNextPipe();
          }
        }
        return result;
      }
      // filter := id (":" arguments?)?
      filter(previousEnd) {
        const nameToken = this.consume(tokenizer_1.MarkupTokenType.Id);
        let args = [];
        let end = nameToken.end;
        const colon = this.consumeOptional(tokenizer_1.MarkupTokenType.Colon);
        if (colon) {
          end = colon.end;
          const atFilterBoundary = this.isAtEnd() || this.look(tokenizer_1.MarkupTokenType.Pipe);
          const hasOnlyWhitespaceBeforeBoundary = !/\S/.test(this.source.slice(colon.end, this.peek().start));
          const emptyArguments = atFilterBoundary && hasOnlyWhitespaceBeforeBoundary;
          if (!emptyArguments && (!(this.lax || this.tolerant) || this.atArgumentStart())) {
            args = this.arguments();
          }
          if (args.length > 0) {
            end = args[args.length - 1].position.end;
          }
        }
        return {
          type: types_1.NodeTypes.LiquidFilter,
          name: nameToken.value,
          args,
          position: { start: previousEnd, end },
          source: this.source
        };
      }
      // argument := namedArgument | valueExpression
      argument() {
        if (this.look(tokenizer_1.MarkupTokenType.Id) && this.lookaheadForNamedArgument()) {
          return this.namedArgument();
        }
        return this.valueExpression();
      }
      // Checks if the tokens starting at current position form a named argument key
      // Pattern: Id (Dot Id)* Colon
      lookaheadForNamedArgument() {
        let ahead = 1;
        while (this.look(tokenizer_1.MarkupTokenType.Dot, ahead) && this.look(tokenizer_1.MarkupTokenType.Id, ahead + 1)) {
          ahead += 2;
        }
        return this.look(tokenizer_1.MarkupTokenType.Colon, ahead);
      }
      // namedArgument := id ("." id)* ":" valueExpression
      namedArgument() {
        const nameToken = this.consume(tokenizer_1.MarkupTokenType.Id);
        let name = nameToken.value;
        while (this.consumeOptional(tokenizer_1.MarkupTokenType.Dot)) {
          const segment = this.consume(tokenizer_1.MarkupTokenType.Id);
          name += "." + segment.value;
        }
        this.consume(tokenizer_1.MarkupTokenType.Colon);
        const value = this.valueExpression();
        return {
          type: types_1.NodeTypes.NamedArgument,
          name,
          value,
          position: { start: nameToken.start, end: value.position.end },
          source: this.source
        };
      }
      // arguments := argument ("," argument)*
      arguments() {
        const args = [];
        args.push(this.argument());
        while (this.consumeOptional(tokenizer_1.MarkupTokenType.Comma)) {
          if ((this.lax || this.tolerant) && !this.atArgumentStart()) {
            break;
          }
          args.push(this.argument());
        }
        return args;
      }
      // namedArguments := namedArgument ("," namedArgument)* ","?
      namedArguments() {
        const args = [];
        args.push(this.namedArgument());
        while (this.consumeOptional(tokenizer_1.MarkupTokenType.Comma)) {
          if (!this.look(tokenizer_1.MarkupTokenType.Id))
            break;
          args.push(this.namedArgument());
        }
        return args;
      }
      /*
       * blockNamedArguments := blockNamedArgument ("," blockNamedArgument)* ","?
       *
       * Returns a single flat list of named arguments in source order. Block and
       * section tags use this path because both accept scalar values and
       * single-level array literals.
       */
      blockNamedArguments() {
        const args = [];
        this.pushBlockNamedArgument(args);
        while (this.consumeOptional(tokenizer_1.MarkupTokenType.Comma)) {
          if (!this.look(tokenizer_1.MarkupTokenType.Id))
            break;
          this.pushBlockNamedArgument(args);
        }
        return args;
      }
      /*
       * Parses one block named argument and appends it to the unified list.
       * The block-specific argument type keeps filtered and array values out of
       * the shared LiquidNamedArgument contract used by other tags.
       */
      pushBlockNamedArgument(args) {
        const nameToken = this.consume(tokenizer_1.MarkupTokenType.Id);
        let name = nameToken.value;
        while (this.consumeOptional(tokenizer_1.MarkupTokenType.Dot)) {
          const segment = this.consume(tokenizer_1.MarkupTokenType.Id);
          name += "." + segment.value;
        }
        this.consume(tokenizer_1.MarkupTokenType.Colon);
        const value = this.blockValueExpression();
        const position = { start: nameToken.start, end: value.position.end };
        args.push({
          type: types_1.NodeTypes.NamedArgument,
          name,
          value,
          position,
          source: this.source
        });
      }
      /*
       * Parses a block or section argument value: a leading `[` opens an array
       * literal, and everything else delegates to the shared `valueExpression()`.
       */
      blockValueExpression() {
        if (this.look(tokenizer_1.MarkupTokenType.OpenSquare)) {
          return this.blockArrayLiteral();
        }
        return this.valueExpression();
      }
      /*
       * Rejects a nested array element to match Ruby's "no nested arrays" rule.
       */
      assertNotNestedArray() {
        if (this.look(tokenizer_1.MarkupTokenType.OpenSquare)) {
          const token = this.peek();
          throw new errors_1.LiquidHTMLASTParsingError("nested arrays are not supported in block array literal", this.source, token.start, token.end);
        }
      }
      /*
       * Parses a single-level array literal; nested arrays are rejected and
       * elements are parsed by the shared `valueExpression()`.
       */
      blockArrayLiteral() {
        const openToken = this.consume(tokenizer_1.MarkupTokenType.OpenSquare);
        const elements = [];
        while (!this.look(tokenizer_1.MarkupTokenType.CloseSquare)) {
          this.assertNotNestedArray();
          elements.push(this.valueExpression());
          if (!this.look(tokenizer_1.MarkupTokenType.CloseSquare)) {
            this.consume(tokenizer_1.MarkupTokenType.Comma);
          }
        }
        const closeToken = this.consume(tokenizer_1.MarkupTokenType.CloseSquare);
        return {
          type: "BlockArrayLiteral",
          elements,
          position: { start: openToken.start, end: closeToken.end },
          source: this.source
        };
      }
      computeLastTokenEnd() {
        for (let i = this.tokens.length - 1; i >= 0; i--) {
          if (this.tokens[i].type !== tokenizer_1.MarkupTokenType.EndOfString) {
            return this.tokens[i].end;
          }
        }
        return this.tokens[0]?.start ?? 0;
      }
    };
    exports.MarkupParser = MarkupParser;
    function extendLogicalEnd(node, end) {
      if (node.type !== types_1.NodeTypes.LogicalExpression)
        return;
      node.position = { ...node.position, end };
      extendLogicalEnd(node.right, end);
    }
    function isComparisonOp(s) {
      return expression_adapter_1.EQUALITY_OPERATORS.has(s) || expression_adapter_1.COMPARISON_OPERATORS.has(s);
    }
    function isLogicalOp(s) {
      return expression_adapter_1.LOGICAL_OPERATORS.has(s);
    }
    function isLiteralKeyword(s) {
      switch (s) {
        case "nil":
        case "null":
        case "true":
        case "false":
        case "blank":
        case "empty":
          return true;
        default:
          return false;
      }
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/liquid-variable-output.js
var require_liquid_variable_output = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/liquid-variable-output.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseLiquidVariableOutput = parseLiquidVariableOutput;
    var tokenizer_1 = require_tokenizer2();
    var factories_1 = require_factories();
    var parser_1 = require_parser();
    var tokenizer_2 = require_tokenizer();
    function parseLiquidVariableOutput(parser) {
      const openToken = parser.consume(tokenizer_1.TokenType.LiquidVariableOutputOpen);
      parser.accept(tokenizer_1.TokenType.Text);
      const closeToken = parser.consume(tokenizer_1.TokenType.LiquidVariableOutputClose);
      const source = parser.getSource();
      const rawMarkup = source.slice(openToken.end, closeToken.start);
      try {
        const tokens = (0, tokenizer_2.tokenizeMarkup)(rawMarkup, openToken.end);
        const markupParser = new parser_1.MarkupParser(tokens, source);
        if (parser.isTolerant())
          markupParser.enableTolerant();
        const liquidVariable = markupParser.liquidVariable();
        if (!markupParser.isAtEnd()) {
          return (0, factories_1.makeLiquidVariableOutput)(openToken, closeToken, rawMarkup.trim(), source);
        }
        return (0, factories_1.makeLiquidVariableOutput)(openToken, closeToken, liquidVariable, source);
      } catch {
        return (0, factories_1.makeLiquidVariableOutput)(openToken, closeToken, rawMarkup.trim(), source);
      }
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/liquid-blocks.js
var require_liquid_blocks = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/liquid-blocks.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseBlockTag = parseBlockTag;
    exports.parseBlockBody = parseBlockBody;
    exports.parseBranchedBody = parseBranchedBody;
    exports.finalizeBranch = finalizeBranch;
    exports.parseBranchMarkup = parseBranchMarkup;
    exports.peekTagName = peekTagName;
    exports.isBlockTerminator = isBlockTerminator;
    exports.consumeEndTag = consumeEndTag;
    exports.isBranchName = isBranchName;
    var tokenizer_1 = require_tokenizer2();
    var factories_1 = require_factories();
    var tree_builder_1 = require_tree_builder();
    var environment_1 = require_environment();
    var errors_1 = require_errors();
    var types_1 = require_types();
    var utils_1 = require_utils();
    var parser_1 = require_parser();
    var tokenizer_2 = require_tokenizer();
    var if_1 = require_if();
    var case_1 = require_case();
    function parseBlockTag(parser, def, envelope, closeToken) {
      let markup;
      let markupParsed = false;
      let reason;
      try {
        const markupStringStart = closeToken.start - envelope.markupString.length;
        const tokens = (0, tokenizer_2.tokenizeMarkup)(envelope.markupString, markupStringStart);
        const markupParser = new parser_1.MarkupParser(tokens, parser.getSource());
        if (parser.isTolerant())
          markupParser.enableTolerant();
        markup = def.parse(envelope.tagName, markupParser, parser);
        if (!markupParser.isAtEnd()) {
          markup = void 0;
          reason = "unexpected tokens after markup";
        } else {
          markupParsed = true;
        }
      } catch (e) {
        markup = void 0;
        reason = e instanceof Error ? e.message : "unknown error";
      }
      const savedAllowUnclosed = parser.blockAllowUnclosedHtml;
      parser.blockAllowUnclosedHtml = CONDITIONAL_TAGS.has(envelope.tagName);
      try {
        if (def.branches.length === 0) {
          const { children, endPosition: endPosition2, endWhitespace: endWhitespace2 } = parseBlockBody(parser, envelope);
          if (markupParsed) {
            return (0, factories_1.makeLiquidTagNamed)(envelope, markup, children, endPosition2, endWhitespace2);
          }
          return (0, factories_1.makeLiquidTagBaseCase)(envelope, children, endPosition2, endWhitespace2, reason);
        }
        const { branches, endPosition, endWhitespace } = parseBranchedBody(parser, envelope, def);
        if (markupParsed) {
          return (0, factories_1.makeLiquidTagNamed)(envelope, markup, branches, endPosition, endWhitespace);
        }
        return (0, factories_1.makeLiquidTagBaseCase)(envelope, branches, endPosition, endWhitespace, reason);
      } finally {
        parser.blockAllowUnclosedHtml = savedAllowUnclosed;
      }
    }
    function parseBlockBody(parser, envelope) {
      const parentName = envelope.tagName;
      const children = [];
      while (!parser.isAtEnd()) {
        if (parser.check(tokenizer_1.TokenType.LiquidTagOpen)) {
          const tagName = parser.peekTagName();
          if (tagName === `end${parentName}`) {
            const end = parser.consumeEndTag();
            const merged = (0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, children, parser.getSource());
            return { children: merged, endPosition: end.position, endWhitespace: end.whitespace };
          }
          if (tagName && tagName.startsWith("end")) {
            const innerName = tagName.slice(3);
            if ((0, environment_1.isStructuralEndTag)(innerName, parser.blockEnv.tagForName(innerName))) {
              throw new errors_1.LiquidHTMLASTParsingError(`Attempting to close LiquidTag '${innerName}' before LiquidTag '${parentName}' was closed`, parser.getSource(), envelope.blockStartPosition.start, envelope.blockStartPosition.end, unclosedTag(envelope));
            }
          }
          if (tagName && (tagName === "else" || tagName === "elsif" || tagName === "when")) {
            throw new errors_1.LiquidHTMLASTParsingError(`Attempting to open LiquidBranch '${tagName}' before LiquidTag '${parentName}' was closed`, parser.getSource(), envelope.blockStartPosition.start, envelope.blockStartPosition.end, unclosedTag(envelope));
          }
        }
        const progressStart = parser.getPosition();
        if (parser.blockInAttributeContext && !parser.blockInAttributeValueContext) {
          children.push(...parser.parseBranchAttributes());
        } else {
          children.push(parser.parseNodeInScope(children));
        }
        if (parser.getPosition() === progressStart) {
          if (!parser.blockAllowUnclosedDocumentNode) {
            throwUnexpectedBlockTag(parser, parentName);
          }
          if (parser.check(tokenizer_1.TokenType.LiquidTagOpen)) {
            children.push(parser.parseLiquidTag());
            continue;
          }
          break;
        }
      }
      {
        const merged = (0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, children, parser.getSource());
        const endPos = parser.peek().start;
        const blockEndPosition = { start: endPos, end: endPos };
        if (parser.blockAllowUnclosedDocumentNode) {
          return {
            children: merged,
            endPosition: blockEndPosition,
            endWhitespace: { start: "", end: "" }
          };
        }
        throw new errors_1.LiquidHTMLASTParsingError(`Attempting to end parsing before LiquidTag '${parentName}' was closed`, parser.getSource(), envelope.blockStartPosition.start, envelope.blockStartPosition.end, unclosedTag(envelope));
      }
    }
    function parseBranchedBody(parser, envelope, def) {
      const parentName = envelope.tagName;
      const bodyStart = envelope.blockStartPosition.end;
      const branches = [];
      let currentBranch = (0, factories_1.makeLiquidBranchUnnamed)(bodyStart, parser.getSource());
      let currentChildren = [];
      const childFilterMode = parser.blockInAttributeValueContext ? tree_builder_1.ChildFilterMode.Preserve : tree_builder_1.ChildFilterMode.Syntactic;
      while (!parser.isAtEnd()) {
        if (parser.check(tokenizer_1.TokenType.LiquidTagOpen)) {
          const tagName = parser.peekTagName();
          if (tagName === `end${parentName}`) {
            finalizeBranch(currentBranch, currentChildren, parser.peek().start, parser.getSource(), childFilterMode);
            branches.push(currentBranch);
            const end = parser.consumeEndTag();
            return { branches, endPosition: end.position, endWhitespace: end.whitespace };
          }
          if (isBranchName(tagName) && def.branches.includes(tagName)) {
            finalizeBranch(currentBranch, currentChildren, parser.peek().start, parser.getSource(), childFilterMode);
            branches.push(currentBranch);
            const openToken = parser.consume(tokenizer_1.TokenType.LiquidTagOpen);
            parser.accept(tokenizer_1.TokenType.Text);
            const closeToken = parser.consume(tokenizer_1.TokenType.LiquidTagClose);
            const branchEnvelope = (0, factories_1.envelopeFromTokens)(openToken, closeToken, parser.getSource());
            const branchMarkup = parseBranchMarkup(parser, tagName, branchEnvelope);
            currentBranch = (0, factories_1.makeLiquidBranchNamed)(branchEnvelope, branchMarkup);
            currentChildren = [];
            continue;
          }
          if (tagName && tagName.startsWith("end")) {
            const innerName = tagName.slice(3);
            if ((0, environment_1.isStructuralEndTag)(innerName, parser.blockEnv.tagForName(innerName))) {
              throw new errors_1.LiquidHTMLASTParsingError(`Attempting to close LiquidTag '${innerName}' before LiquidTag '${parentName}' was closed`, parser.getSource(), envelope.blockStartPosition.start, envelope.blockStartPosition.end, unclosedTag(envelope));
            }
          }
        }
        const progressStart = parser.getPosition();
        if (parser.blockInAttributeContext && !parser.blockInAttributeValueContext) {
          currentChildren.push(...parser.parseBranchAttributes());
        } else {
          currentChildren.push(parser.parseNodeInScope(currentChildren));
        }
        if (parser.getPosition() === progressStart) {
          if (!parser.blockAllowUnclosedDocumentNode) {
            throwUnexpectedBlockTag(parser, parentName);
          }
          if (parser.check(tokenizer_1.TokenType.LiquidTagOpen)) {
            currentChildren.push(parser.parseLiquidTag());
            continue;
          }
          break;
        }
      }
      {
        const endPos = parser.peek().start;
        finalizeBranch(currentBranch, currentChildren, endPos, parser.getSource(), childFilterMode);
        branches.push(currentBranch);
        const blockEndPosition = { start: endPos, end: endPos };
        if (parser.blockAllowUnclosedDocumentNode) {
          return {
            branches,
            endPosition: blockEndPosition,
            endWhitespace: { start: "", end: "" }
          };
        }
        throw new errors_1.LiquidHTMLASTParsingError(`Attempting to end parsing before LiquidTag '${parentName}' was closed`, parser.getSource(), envelope.blockStartPosition.start, envelope.blockStartPosition.end, unclosedTag(envelope));
      }
    }
    function finalizeBranch(branch, children, endPos, source, mode = tree_builder_1.ChildFilterMode.StripEdges) {
      const allMerged = (0, tree_builder_1.mergeAdjacentTextNodes)(children, source);
      branch.children = (0, tree_builder_1.filterChildren)(mode, children, source);
      branch.blockEndPosition = { start: endPos, end: endPos };
      branch.position.end = endPos;
      if (allMerged.length > 0) {
        const lastChildEnd = allMerged[allMerged.length - 1].position.end;
        if (lastChildEnd > endPos) {
          branch.position.end = lastChildEnd;
        }
      }
    }
    function parseBranchMarkup(parser, branchName, envelope) {
      const closeTokenWidth = envelope.whitespaceEnd === "-" ? 3 : 2;
      const closeTokenStart = envelope.blockStartPosition.end - closeTokenWidth;
      const markupStringStart = closeTokenStart - envelope.markupString.length;
      switch (branchName) {
        case "elsif": {
          try {
            const tokens = (0, tokenizer_2.tokenizeMarkup)(envelope.markupString, markupStringStart);
            const markupParser = new parser_1.MarkupParser(tokens, parser.getSource());
            if (parser.isTolerant())
              markupParser.enableTolerant();
            const result = (0, if_1.elsifBranchParse)(branchName, markupParser);
            if (!markupParser.isAtEnd())
              return envelope.markupString.trim();
            return result;
          } catch {
            return envelope.markupString.trim();
          }
        }
        case "when": {
          try {
            const tokens = (0, tokenizer_2.tokenizeMarkup)(envelope.markupString, markupStringStart);
            const markupParser = new parser_1.MarkupParser(tokens, parser.getSource());
            if (parser.isTolerant())
              markupParser.enableTolerant();
            const result = (0, case_1.whenBranchParse)(branchName, markupParser);
            if (!markupParser.isAtEnd())
              return envelope.markupString.trim();
            return result;
          } catch {
            return envelope.markupString.trim();
          }
        }
        case "else":
          return "";
        default:
          return (0, utils_1.assertNever)(branchName);
      }
    }
    function peekTagName(parser) {
      if (!parser.check(tokenizer_1.TokenType.LiquidTagOpen))
        return null;
      const inner = parser.check(tokenizer_1.TokenType.Text, 1) ? parser.getSource().slice(parser.tokenAt(parser.getPosition() + 1).start, parser.tokenAt(parser.getPosition() + 1).end) : "";
      const trimmed = inner.trimStart();
      return (0, factories_1.extractLiquidTagName)(trimmed);
    }
    function isBlockTerminator(parser) {
      if (!parser.check(tokenizer_1.TokenType.LiquidTagOpen))
        return false;
      const tagName = peekTagName(parser);
      if (!tagName)
        return false;
      return tagName.startsWith("end") || tagName === "elsif" || tagName === "else" || tagName === "when";
    }
    function unclosedTag(envelope) {
      return {
        type: types_1.NodeTypes.LiquidTag,
        name: envelope.tagName,
        blockStartPosition: envelope.blockStartPosition
      };
    }
    function throwUnexpectedBlockTag(parser, parentName) {
      const tok = parser.peek();
      const tagName = peekTagName(parser);
      throw new errors_1.LiquidHTMLASTParsingError(`Unexpected Liquid tag '${tagName ?? tok.type}' inside LiquidTag '${parentName}'`, parser.getSource(), tok.start, tok.end);
    }
    function consumeEndTag(parser) {
      const openToken = parser.consume(tokenizer_1.TokenType.LiquidTagOpen);
      parser.accept(tokenizer_1.TokenType.Text);
      const closeToken = parser.consume(tokenizer_1.TokenType.LiquidTagClose);
      const wsStart = openToken.end - openToken.start > 2 ? "-" : "";
      const wsEnd = closeToken.end - closeToken.start > 2 ? "-" : "";
      return {
        position: { start: openToken.start, end: closeToken.end },
        whitespace: { start: wsStart, end: wsEnd }
      };
    }
    function isBranchName(value) {
      return value === "elsif" || value === "else" || value === "when";
    }
    var CONDITIONAL_TAGS = /* @__PURE__ */ new Set(["if", "unless", "case"]);
  }
});

// node_modules/@shopify/liquid-html-parser/dist/liquid-doc/tokenizer.js
var require_tokenizer3 = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/liquid-doc/tokenizer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ParamTokenType = exports.LiquidDocTokenType = void 0;
    exports.tokenizeLiquidDoc = tokenizeLiquidDoc;
    exports.tokenizeParamContent = tokenizeParamContent;
    var LiquidDocTokenType;
    (function(LiquidDocTokenType2) {
      LiquidDocTokenType2["Annotation"] = "Annotation";
      LiquidDocTokenType2["TextLine"] = "TextLine";
      LiquidDocTokenType2["Newline"] = "Newline";
      LiquidDocTokenType2["EndOfInput"] = "EndOfInput";
    })(LiquidDocTokenType || (exports.LiquidDocTokenType = LiquidDocTokenType = {}));
    var ParamTokenType;
    (function(ParamTokenType2) {
      ParamTokenType2["Type"] = "Type";
      ParamTokenType2["OptionalName"] = "OptionalName";
      ParamTokenType2["Word"] = "Word";
      ParamTokenType2["Dash"] = "Dash";
      ParamTokenType2["Text"] = "Text";
      ParamTokenType2["EndOfInput"] = "EndOfInput";
    })(ParamTokenType || (exports.ParamTokenType = ParamTokenType = {}));
    function tokenizeLiquidDoc(body, startOffset) {
      const tokens = [];
      let pos = 0;
      let afterAnnotation = false;
      while (pos < body.length) {
        NEWLINE_RE.lastIndex = pos;
        if (NEWLINE_RE.test(body)) {
          const end = NEWLINE_RE.lastIndex;
          tokens.push({
            type: LiquidDocTokenType.Newline,
            value: body.slice(pos, end),
            start: pos + startOffset,
            end: end + startOffset
          });
          pos = end;
          afterAnnotation = false;
          continue;
        }
        WHITESPACE_RE.lastIndex = pos;
        const afterWs = WHITESPACE_RE.test(body) ? WHITESPACE_RE.lastIndex : pos;
        ANNOTATION_RE.lastIndex = afterWs;
        if (ANNOTATION_RE.test(body)) {
          const end = ANNOTATION_RE.lastIndex;
          tokens.push({
            type: LiquidDocTokenType.Annotation,
            value: body.slice(afterWs + 1, end),
            // strip the '@'
            start: afterWs + startOffset,
            end: end + startOffset
          });
          pos = end;
          afterAnnotation = true;
          WHITESPACE_RE.lastIndex = pos;
          if (WHITESPACE_RE.test(body)) {
            pos = WHITESPACE_RE.lastIndex;
          }
          continue;
        }
        const lineEnd = body.indexOf("\n", pos);
        const sliceEnd = lineEnd === -1 ? body.length : lineEnd;
        let effectiveEnd = sliceEnd;
        if (!afterAnnotation) {
          const lineText = body.slice(pos, sliceEnd);
          MIDLINE_ANNOTATION_RE.lastIndex = 0;
          const midMatch = MIDLINE_ANNOTATION_RE.exec(lineText);
          if (midMatch) {
            effectiveEnd = pos + midMatch.index + 1;
          }
        }
        const value = body.slice(pos, effectiveEnd);
        if (value.length > 0) {
          tokens.push({
            type: LiquidDocTokenType.TextLine,
            value,
            start: pos + startOffset,
            end: effectiveEnd + startOffset
          });
        }
        pos = effectiveEnd;
        afterAnnotation = false;
      }
      tokens.push({
        type: LiquidDocTokenType.EndOfInput,
        value: "",
        start: body.length + startOffset,
        end: body.length + startOffset
      });
      return tokens;
    }
    function tokenizeParamContent(text, startOffset) {
      const tokens = [];
      let pos = 0;
      while (pos < text.length) {
        PARAM_WHITESPACE_RE.lastIndex = pos;
        if (PARAM_WHITESPACE_RE.test(text)) {
          pos = PARAM_WHITESPACE_RE.lastIndex;
          continue;
        }
        const typeEnd = readTypeEnd(text, pos);
        if (typeEnd !== void 0) {
          tokens.push({
            type: ParamTokenType.Type,
            value: text.slice(pos + 1, typeEnd - 1),
            start: pos + startOffset,
            end: typeEnd + startOffset
          });
          pos = typeEnd;
          continue;
        }
        OPTIONAL_NAME_RE.lastIndex = pos;
        if (OPTIONAL_NAME_RE.test(text)) {
          const end = OPTIONAL_NAME_RE.lastIndex;
          tokens.push({
            type: ParamTokenType.OptionalName,
            value: text.slice(pos + 1, end - 1),
            start: pos + startOffset,
            end: end + startOffset
          });
          pos = end;
          continue;
        }
        if (text[pos] === "-" && (pos + 1 >= text.length || text[pos + 1] === " " || text[pos + 1] === "	")) {
          tokens.push({
            type: ParamTokenType.Dash,
            value: "-",
            start: pos + startOffset,
            end: pos + 1 + startOffset
          });
          pos += 1;
          continue;
        }
        WORD_RE.lastIndex = pos;
        if (WORD_RE.test(text)) {
          const end = WORD_RE.lastIndex;
          tokens.push({
            type: ParamTokenType.Word,
            value: text.slice(pos, end),
            start: pos + startOffset,
            end: end + startOffset
          });
          pos = end;
          continue;
        }
        const remaining = text.slice(pos);
        tokens.push({
          type: ParamTokenType.Text,
          value: remaining,
          start: pos + startOffset,
          end: text.length + startOffset
        });
        pos = text.length;
      }
      tokens.push({
        type: ParamTokenType.EndOfInput,
        value: "",
        start: text.length + startOffset,
        end: text.length + startOffset
      });
      return tokens;
    }
    function readTypeEnd(text, start) {
      if (text[start] !== "{")
        return void 0;
      for (let pos = start + 1; pos < text.length; pos++) {
        const ch = text[pos];
        if (ch === "'" || ch === '"') {
          const closeQuote = text.indexOf(ch, pos + 1);
          if (closeQuote === -1) {
            const typeEnd = text.indexOf("}", pos + 1);
            return typeEnd === -1 ? void 0 : typeEnd + 1;
          }
          pos = closeQuote;
          continue;
        }
        if (ch === "}")
          return pos + 1;
      }
      return void 0;
    }
    var ANNOTATION_RE = /@(\w+)/y;
    var WHITESPACE_RE = /[ \t]+/y;
    var NEWLINE_RE = /\r?\n/y;
    var MIDLINE_ANNOTATION_RE = /.@\w+/g;
    var OPTIONAL_NAME_RE = /\[([^\]]*)\]/y;
    var WORD_RE = /[\w][\w-]*/y;
    var PARAM_WHITESPACE_RE = /[ \t]+/y;
  }
});

// node_modules/@shopify/liquid-html-parser/dist/liquid-doc/factories.js
var require_factories2 = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/liquid-doc/factories.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.makeTextNode = makeTextNode;
    exports.makeLiquidDocParamNode = makeLiquidDocParamNode;
    exports.makeLiquidDocDescriptionNode = makeLiquidDocDescriptionNode;
    exports.makeLiquidDocExampleNode = makeLiquidDocExampleNode;
    exports.makeLiquidDocPromptNode = makeLiquidDocPromptNode;
    var types_1 = require_types();
    function makeTextNode(value, start, end, source) {
      return {
        type: types_1.NodeTypes.TextNode,
        value,
        position: { start, end },
        source
      };
    }
    function makeLiquidDocParamNode(paramName, paramType, paramDescription, required, start, end, source) {
      return {
        type: types_1.NodeTypes.LiquidDocParamNode,
        name: "param",
        paramName,
        paramType,
        paramDescription,
        required,
        position: { start, end },
        source
      };
    }
    function makeLiquidDocDescriptionNode(content, isImplicit, isInline, start, end, source) {
      return {
        type: types_1.NodeTypes.LiquidDocDescriptionNode,
        name: "description",
        content,
        isImplicit,
        isInline,
        position: { start, end },
        source
      };
    }
    function makeLiquidDocExampleNode(content, isInline, start, end, source) {
      return {
        type: types_1.NodeTypes.LiquidDocExampleNode,
        name: "example",
        content,
        isInline,
        position: { start, end },
        source
      };
    }
    function makeLiquidDocPromptNode(content, start, end, source) {
      return {
        type: types_1.NodeTypes.LiquidDocPromptNode,
        name: "prompt",
        content,
        position: { start, end },
        source
      };
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/liquid-doc/parser.js
var require_parser2 = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/liquid-doc/parser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LiquidDocParser = void 0;
    exports.parseLiquidDoc = parseLiquidDoc;
    var tokenizer_1 = require_tokenizer3();
    var tokenizer_2 = require_tokenizer3();
    var factories_1 = require_factories2();
    var utils_1 = require_utils();
    function parseLiquidDoc(body, startOffset, source) {
      const tokens = (0, tokenizer_2.tokenizeLiquidDoc)(body, startOffset);
      const parser = new LiquidDocParser(tokens, source);
      return parser.parse();
    }
    var LiquidDocParser = class {
      tokens;
      source;
      p;
      constructor(tokens, source) {
        this.tokens = tokens;
        this.source = source;
        this.p = 0;
      }
      /**
       * Parse the full LiquidDoc body into a list of nodes.
       */
      // liquidDoc := implicitDescription? annotation*
      parse() {
        const nodes = [];
        this.skipBlankLines();
        if (this.check(tokenizer_1.LiquidDocTokenType.TextLine)) {
          nodes.push(this.parseImplicitDescription());
        }
        this.skipBlankLines();
        while (!this.isAtEnd()) {
          if (this.check(tokenizer_1.LiquidDocTokenType.Newline)) {
            this.skipNewlines();
            continue;
          }
          if (this.check(tokenizer_1.LiquidDocTokenType.Annotation)) {
            nodes.push(this.parseAnnotation());
            continue;
          }
          if (this.check(tokenizer_1.LiquidDocTokenType.TextLine) && this.peek().value.trim() === "") {
            this.advance();
            continue;
          }
          if (this.check(tokenizer_1.LiquidDocTokenType.TextLine)) {
            const { value, startPos, endPos } = this.collectContentLines({
              trimTrailingNewlines: true
            });
            if (value.trim().length > 0) {
              nodes.push((0, factories_1.makeTextNode)(value, startPos, endPos, this.source));
            }
            continue;
          }
          const tok = this.advance();
          nodes.push((0, factories_1.makeTextNode)(tok.value, tok.start, tok.end, this.source));
        }
        return nodes;
      }
      // implicitDescription := textLine+
      parseImplicitDescription() {
        const { value, startPos, endPos } = this.collectContentLines();
        const content = (0, factories_1.makeTextNode)(value, startPos, endPos, this.source);
        return (0, factories_1.makeLiquidDocDescriptionNode)(content, true, true, startPos, endPos, this.source);
      }
      // annotation := "@" annotationName content
      parseAnnotation() {
        const annotationToken = this.consume(tokenizer_1.LiquidDocTokenType.Annotation);
        const name = annotationToken.value;
        if (name !== LiquidDocAnnotation.Description && name.startsWith(LiquidDocAnnotation.Description)) {
          return this.parseGluedDescription(annotationToken);
        }
        if (!isKnownAnnotation(name)) {
          return this.parseUnsupportedAnnotation(annotationToken);
        }
        switch (name) {
          case LiquidDocAnnotation.Param:
            return this.parseParam(annotationToken);
          case LiquidDocAnnotation.Description:
            return this.parseDescription(annotationToken);
          case LiquidDocAnnotation.Example:
            return this.parseExample(annotationToken);
          case LiquidDocAnnotation.Prompt:
            return this.parsePrompt(annotationToken);
          default:
            (0, utils_1.assertNever)(name);
        }
      }
      /**
       * Parse @param using the level-2 param tokenizer.
       *
       * The first TextLine after `@param` is re-tokenized into {type}, [name], -, word, text.
       * Subsequent lines (collected via collectContentLines) are appended to the description.
       */
      // param := "@param" ("{" type "}")? ("[" name "]" | name) ("-" description)?
      parseParam(annotationToken) {
        const start = annotationToken.start;
        const inlineToken = this.accept(tokenizer_1.LiquidDocTokenType.TextLine);
        if (!inlineToken) {
          const emptyName = (0, factories_1.makeTextNode)("", annotationToken.end, annotationToken.end, this.source);
          return (0, factories_1.makeLiquidDocParamNode)(emptyName, null, null, true, start, annotationToken.end, this.source);
        }
        const walker = new ParamTokenWalker((0, tokenizer_2.tokenizeParamContent)(inlineToken.value, inlineToken.start));
        let paramType = null;
        const typeToken = walker.accept(tokenizer_1.ParamTokenType.Type);
        if (typeToken) {
          paramType = (0, factories_1.makeTextNode)(typeToken.value, typeToken.start + 1, typeToken.end - 1, this.source);
        }
        let paramName;
        let required;
        const optNameToken = walker.accept(tokenizer_1.ParamTokenType.OptionalName);
        if (optNameToken) {
          required = false;
          paramName = (0, factories_1.makeTextNode)(optNameToken.value, optNameToken.start + 1, optNameToken.end - 1, this.source);
        } else {
          required = true;
          const wordToken = walker.accept(tokenizer_1.ParamTokenType.Word);
          if (wordToken) {
            paramName = (0, factories_1.makeTextNode)(wordToken.value, wordToken.start, wordToken.end, this.source);
          } else {
            paramName = (0, factories_1.makeTextNode)("", annotationToken.end, annotationToken.end, this.source);
          }
        }
        let paramDescription = null;
        const dashToken = walker.accept(tokenizer_1.ParamTokenType.Dash);
        let inlineDescStart = -1;
        let inlineDescEnd = -1;
        while (!walker.isAtEnd()) {
          const t = walker.advance();
          if (inlineDescStart === -1)
            inlineDescStart = t.start;
          inlineDescEnd = t.end;
        }
        const inlineDesc = inlineDescStart !== -1 ? this.source.slice(inlineDescStart, inlineDescEnd) : "";
        const { value: continuation, startPos: _contStart, endPos: contEnd } = this.collectContentLines({ stopAtParagraphBreak: true, trimTrailingNewlines: true });
        const hasContinuation = continuation.trim().length > 0;
        if (inlineDesc || hasContinuation) {
          const fullDesc = hasContinuation ? inlineDesc + continuation : inlineDesc;
          const descStart = inlineDescStart !== -1 ? inlineDescStart : dashToken ? dashToken.end + 1 : annotationToken.end;
          const descEnd = hasContinuation ? contEnd : inlineDescEnd;
          paramDescription = (0, factories_1.makeTextNode)(fullDesc, descStart, descEnd, this.source);
        }
        const end = paramDescription?.position.end ?? inlineToken.end;
        return (0, factories_1.makeLiquidDocParamNode)(paramName, paramType, paramDescription, required, start, end, this.source);
      }
      // description := "@description" content
      parseDescription(annotationToken) {
        const start = annotationToken.start;
        const inlineToken = this.accept(tokenizer_1.LiquidDocTokenType.TextLine);
        const isInline = inlineToken !== null;
        if (isInline) {
          const { value: rest, endPos: endPos2 } = this.collectContentLines();
          const hasCont = rest.trim().length > 0;
          const fullContent = hasCont ? inlineToken.value + rest : inlineToken.value;
          const end = hasCont ? endPos2 : inlineToken.end;
          const content2 = (0, factories_1.makeTextNode)(fullContent, inlineToken.start, end, this.source);
          return (0, factories_1.makeLiquidDocDescriptionNode)(content2, false, true, start, end, this.source);
        }
        this.skipBlankLines();
        const { value, startPos, endPos } = this.collectContentLines();
        const contentStart = value ? startPos : annotationToken.end;
        const content = (0, factories_1.makeTextNode)(value || "", contentStart, value ? endPos : contentStart, this.source);
        return (0, factories_1.makeLiquidDocDescriptionNode)(content, false, false, start, value ? endPos : contentStart, this.source);
      }
      // gluedDescription := "@description" gluedContent  (no separating space)
      //
      // The glued suffix and any same-line text that follows are one inline
      // description. Content is read straight from source (not by concatenating
      // token values) so the original spacing between the suffix and the trailing
      // text is preserved — the suffix's own token boundary is mid-word.
      parseGluedDescription(annotationToken) {
        const start = annotationToken.start;
        const contentStart = start + 1 + LiquidDocAnnotation.Description.length;
        const inlineToken = this.accept(tokenizer_1.LiquidDocTokenType.TextLine);
        const { value: rest, endPos } = this.collectContentLines();
        const hasRest = rest.trim().length > 0;
        let end;
        if (hasRest)
          end = endPos;
        else if (inlineToken)
          end = inlineToken.end;
        else
          end = annotationToken.end;
        const content = (0, factories_1.makeTextNode)(this.source.slice(contentStart, end), contentStart, end, this.source);
        return (0, factories_1.makeLiquidDocDescriptionNode)(content, false, true, start, end, this.source);
      }
      // example := "@example" content
      parseExample(annotationToken) {
        const start = annotationToken.start;
        const inlineToken = this.accept(tokenizer_1.LiquidDocTokenType.TextLine);
        const isInline = inlineToken !== null;
        if (isInline) {
          const { value: rest, endPos: endPos2 } = this.collectContentLines();
          const hasCont = rest.trim().length > 0;
          const fullContent = hasCont ? inlineToken.value + rest : inlineToken.value;
          const end = hasCont ? endPos2 : inlineToken.end;
          const content2 = (0, factories_1.makeTextNode)(fullContent, inlineToken.start, end, this.source);
          return (0, factories_1.makeLiquidDocExampleNode)(content2, true, start, end, this.source);
        }
        this.skipBlankLines();
        const { value, startPos, endPos } = this.collectContentLines();
        const contentStart = value ? startPos : annotationToken.end;
        const content = (0, factories_1.makeTextNode)(value || "", contentStart, value ? endPos : contentStart, this.source);
        return (0, factories_1.makeLiquidDocExampleNode)(content, false, start, value ? endPos : contentStart, this.source);
      }
      // prompt := "@prompt" content
      parsePrompt(annotationToken) {
        const start = annotationToken.start;
        const { value, startPos, endPos } = this.collectContentLines();
        const contentStart = value ? startPos : annotationToken.end;
        const content = (0, factories_1.makeTextNode)(value || "", contentStart, value ? endPos : contentStart, this.source);
        return (0, factories_1.makeLiquidDocPromptNode)(content, start, value ? endPos : contentStart, this.source);
      }
      // unsupportedAnnotation := "@" name content
      parseUnsupportedAnnotation(annotationToken) {
        const start = annotationToken.start;
        const inlineToken = this.accept(tokenizer_1.LiquidDocTokenType.TextLine);
        if (inlineToken) {
          const fullValue2 = this.source.slice(start, inlineToken.end);
          return (0, factories_1.makeTextNode)(fullValue2, start, inlineToken.end, this.source);
        }
        const fullValue = "@" + annotationToken.value;
        return (0, factories_1.makeTextNode)(fullValue, start, annotationToken.end, this.source);
      }
      peek() {
        return this.tokens[this.p];
      }
      consume(type) {
        const token = this.peek();
        if (token.type !== type) {
          throw new Error(`Expected ${type} but found ${token.type} (${JSON.stringify(token.value)})`);
        }
        this.advance();
        return token;
      }
      accept(type) {
        if (this.peek().type !== type)
          return null;
        return this.advance();
      }
      check(type) {
        return this.tokens[this.p].type === type;
      }
      isAtEnd() {
        return this.check(tokenizer_1.LiquidDocTokenType.EndOfInput);
      }
      /** Consume the current token unconditionally and advance. */
      advance() {
        return this.tokens[this.p++];
      }
      skipNewlines() {
        let skipped = false;
        while (this.check(tokenizer_1.LiquidDocTokenType.Newline)) {
          this.advance();
          skipped = true;
        }
        return skipped;
      }
      /** Skip newlines and whitespace-only text lines (e.g. indentation with no content). */
      skipBlankLines() {
        while (!this.isAtEnd()) {
          if (this.check(tokenizer_1.LiquidDocTokenType.Newline)) {
            this.advance();
            continue;
          }
          if (this.check(tokenizer_1.LiquidDocTokenType.TextLine) && this.peek().value.trim() === "") {
            this.advance();
            continue;
          }
          break;
        }
      }
      /**
       * Collect text lines and newlines until the next @annotation or end of input.
       * Returns the concatenated content and end position.
       *
       * Options:
       * - stopAtParagraphBreak: stop at blank line + non-annotation text (for @param)
       * - trimTrailingNewlines: strip trailing \n from value (for @param + free text)
       */
      collectContentLines(opts = {}) {
        const { stopAtParagraphBreak = false, trimTrailingNewlines = false } = opts;
        let value = "";
        let startPos = this.tokens[this.p]?.start ?? this.tokens[this.p - 1].end;
        let endPos = startPos;
        while (!this.isAtEnd()) {
          const current = this.peek();
          if (this.check(tokenizer_1.LiquidDocTokenType.Annotation))
            break;
          if (this.check(tokenizer_1.LiquidDocTokenType.Newline)) {
            let lookAhead = this.p + 1;
            while (lookAhead < this.tokens.length) {
              const la = this.tokens[lookAhead];
              if (la.type === tokenizer_1.LiquidDocTokenType.Newline) {
                lookAhead++;
                continue;
              }
              if (la.type === tokenizer_1.LiquidDocTokenType.TextLine && la.value.trim() === "") {
                lookAhead++;
                continue;
              }
              break;
            }
            const newlineCount = lookAhead - this.p;
            if (stopAtParagraphBreak && newlineCount >= 2 && lookAhead < this.tokens.length && this.tokens[lookAhead].type === tokenizer_1.LiquidDocTokenType.TextLine && this.tokens[lookAhead].value.trim() !== "") {
              break;
            }
            if (lookAhead < this.tokens.length && this.tokens[lookAhead].type === tokenizer_1.LiquidDocTokenType.Annotation) {
              while (this.p < lookAhead && (this.check(tokenizer_1.LiquidDocTokenType.Newline) || this.check(tokenizer_1.LiquidDocTokenType.TextLine) && this.peek().value.trim() === "")) {
                if (!trimTrailingNewlines) {
                  if (this.check(tokenizer_1.LiquidDocTokenType.Newline))
                    value += "\n";
                  endPos = this.peek().end;
                }
                this.advance();
              }
              break;
            }
            if (lookAhead >= this.tokens.length || this.tokens[lookAhead].type === tokenizer_1.LiquidDocTokenType.EndOfInput) {
              while (!this.isAtEnd() && (this.check(tokenizer_1.LiquidDocTokenType.Newline) || this.check(tokenizer_1.LiquidDocTokenType.TextLine) && this.peek().value.trim() === "")) {
                if (!trimTrailingNewlines) {
                  if (this.check(tokenizer_1.LiquidDocTokenType.Newline))
                    value += "\n";
                  endPos = this.peek().end;
                }
                this.advance();
              }
              break;
            }
            while (this.p < lookAhead) {
              if (this.check(tokenizer_1.LiquidDocTokenType.Newline))
                value += "\n";
              this.advance();
            }
            continue;
          }
          if (this.check(tokenizer_1.LiquidDocTokenType.TextLine) && current.value.trim() === "") {
            this.advance();
            continue;
          }
          if (value === "") {
            const leadingWs = current.value.length - current.value.trimStart().length;
            startPos = current.start + leadingWs;
          }
          const trimmedLine = value === "" ? current.value.trimStart() : current.value;
          value += trimmedLine;
          endPos = current.end;
          this.advance();
        }
        return { value, startPos, endPos };
      }
    };
    exports.LiquidDocParser = LiquidDocParser;
    var LiquidDocAnnotation;
    (function(LiquidDocAnnotation2) {
      LiquidDocAnnotation2["Param"] = "param";
      LiquidDocAnnotation2["Description"] = "description";
      LiquidDocAnnotation2["Example"] = "example";
      LiquidDocAnnotation2["Prompt"] = "prompt";
    })(LiquidDocAnnotation || (LiquidDocAnnotation = {}));
    function isKnownAnnotation(value) {
      return value === LiquidDocAnnotation.Param || value === LiquidDocAnnotation.Description || value === LiquidDocAnnotation.Example || value === LiquidDocAnnotation.Prompt;
    }
    var ParamTokenWalker = class {
      tokens;
      p = 0;
      constructor(tokens) {
        this.tokens = tokens;
      }
      accept(type) {
        if (this.tokens[this.p].type !== type)
          return null;
        return this.tokens[this.p++];
      }
      check(type) {
        return this.tokens[this.p].type === type;
      }
      isAtEnd() {
        return this.check(tokenizer_1.ParamTokenType.EndOfInput);
      }
      /** Current token (for reading value/position without consuming). */
      current() {
        return this.tokens[this.p];
      }
      /** Consume the current token unconditionally and advance. */
      advance() {
        return this.tokens[this.p++];
      }
    };
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/liquid-raw.js
var require_liquid_raw = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/liquid-raw.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseRawTag = parseRawTag;
    exports.parseLiquidInRange = parseLiquidInRange;
    exports.parseRawTagBody = parseRawTagBody;
    exports.rawMarkupKindForTag = rawMarkupKindForTag;
    var tokenizer_1 = require_tokenizer2();
    var factories_1 = require_factories();
    var tree_builder_1 = require_tree_builder();
    var ast_1 = require_ast();
    var raw_body_1 = require_raw_body();
    var errors_1 = require_errors();
    var types_1 = require_types();
    var parser_1 = require_parser2();
    function parseRawTag(parser, def, envelope, closeToken) {
      const tagName = envelope.tagName;
      const endTag = parser.rawBodyEndFor(closeToken) ?? (0, raw_body_1.findRawBodyEnd)(parser.getSource(), closeToken.end, tagName, def.body, (0, raw_body_1.rawBodyRuleLookup)((name) => parser.tagForName(name)), parser.rawBodyEndCache());
      if (!endTag) {
        throw new errors_1.LiquidHTMLASTParsingError(`Attempting to end parsing before LiquidRawTag '${tagName}' was closed`, parser.getSource(), envelope.blockStartPosition.start, envelope.blockStartPosition.end, {
          type: types_1.NodeTypes.LiquidRawTag,
          name: tagName,
          blockStartPosition: envelope.blockStartPosition
        });
      }
      const bodyStart = closeToken.end;
      const bodyEnd = endTag.tagStart;
      const bodyString = parser.getSource().slice(bodyStart, bodyEnd);
      parser.ensureRawBoundary(bodyStart, bodyEnd);
      const bodyNodes = parseRawTagBody(parser, def, tagName, bodyStart, bodyEnd);
      const body = (0, factories_1.makeRawMarkup)(rawMarkupKindForTag(tagName, bodyString), bodyString, bodyNodes, bodyStart, bodyEnd, parser.getSource());
      parser.seekToSourceOffset(endTag.tagEnd);
      const endPosition = { start: endTag.tagStart, end: endTag.tagEnd };
      return (0, factories_1.makeLiquidRawTag)(envelope, body, endPosition, {
        start: endTag.wsStart,
        end: endTag.wsEnd
      });
    }
    function parseLiquidInRange(parser, _bodyStart, bodyEnd) {
      const nodes = [];
      const source = parser.getSource();
      const savedParseHtml = parser.rawParseHtml;
      parser.rawParseHtml = false;
      let i = parser.getPosition();
      while (parser.hasToken(i) && parser.tokenAt(i).start < bodyEnd) {
        const token = parser.tokenAt(i);
        if (token.type === tokenizer_1.TokenType.LiquidVariableOutputOpen || token.type === tokenizer_1.TokenType.LiquidTagOpen) {
          const closeType = token.type === tokenizer_1.TokenType.LiquidVariableOutputOpen ? tokenizer_1.TokenType.LiquidVariableOutputClose : tokenizer_1.TokenType.LiquidTagClose;
          let j = i + 1;
          while (parser.hasToken(j) && parser.tokenAt(j).type !== closeType)
            j++;
          const closesWithinBody = parser.hasToken(j) && parser.tokenAt(j).end <= bodyEnd;
          if (!closesWithinBody) {
            nodes.push((0, factories_1.makeTextNode)(source.slice(token.start, bodyEnd), token.start, bodyEnd, source));
            while (parser.hasToken(i) && parser.tokenAt(i).start < bodyEnd)
              i++;
            break;
          }
          parser.setPosition(i);
          nodes.push(token.type === tokenizer_1.TokenType.LiquidVariableOutputOpen ? parser.parseLiquidVariableOutput() : parser.parseLiquidTag());
          i = parser.getPosition();
          continue;
        }
        nodes.push((0, factories_1.makeTextNode)(source.slice(token.start, token.end), token.start, token.end, source));
        i++;
      }
      parser.rawParseHtml = savedParseHtml;
      parser.setPosition(i);
      return (0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, nodes, source);
    }
    function parseRawTagBody(parser, def, tagName, bodyStart, bodyEnd) {
      if (tagName === "doc") {
        const bodyString = parser.getSource().slice(bodyStart, bodyEnd);
        return (0, parser_1.parseLiquidDoc)(bodyString, bodyStart, parser.getSource());
      }
      if (def.parseLiquidInBody === true) {
        return parseLiquidInRange(parser, bodyStart, bodyEnd);
      }
      if (bodyStart >= bodyEnd)
        return [];
      const source = parser.getSource();
      const bodyText = source.slice(bodyStart, bodyEnd);
      const textNode = (0, factories_1.makeTextNode)(bodyText, bodyStart, bodyEnd, source);
      return (0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, [textNode], source);
    }
    function rawMarkupKindForTag(tagName, bodySource = "") {
      switch (tagName) {
        case "javascript":
          return ast_1.RawMarkupKinds.javascript;
        case "stylesheet":
          return /\{[{%]/.test(bodySource) ? ast_1.RawMarkupKinds.text : ast_1.RawMarkupKinds.css;
        case "style":
          return /\{[{%]/.test(bodySource) ? ast_1.RawMarkupKinds.text : ast_1.RawMarkupKinds.css;
        case "schema":
          return ast_1.RawMarkupKinds.json;
        case "raw":
        case "comment":
        case "doc":
          return ast_1.RawMarkupKinds.text;
        default:
          return ast_1.RawMarkupKinds.text;
      }
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/liquid-tags.js
var require_liquid_tags = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/liquid-tags.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseLiquidTag = parseLiquidTag;
    var tokenizer_1 = require_tokenizer2();
    var factories_1 = require_factories();
    var environment_1 = require_environment();
    var errors_1 = require_errors();
    var utils_1 = require_utils();
    var parser_1 = require_parser();
    var tokenizer_2 = require_tokenizer();
    var liquid_blocks_1 = require_liquid_blocks();
    var liquid_raw_1 = require_liquid_raw();
    function parseLiquidTag(parser) {
      const openToken = parser.consume(tokenizer_1.TokenType.LiquidTagOpen);
      parser.accept(tokenizer_1.TokenType.Text);
      const closeToken = parser.consume(tokenizer_1.TokenType.LiquidTagClose);
      const envelope = (0, factories_1.envelopeFromTokens)(openToken, closeToken, parser.getSource());
      if (envelope.tagName.startsWith("#")) {
        const commentMarkup = envelope.tagName.slice(1) + envelope.markupString;
        const commentMarkupOffset = envelope.markupEnd - commentMarkup.length;
        return (0, factories_1.makeLiquidTagBaseCase)({
          ...envelope,
          tagName: "#",
          markupString: commentMarkup,
          markupOffset: commentMarkupOffset
        });
      }
      if (envelope.tagName.startsWith("end")) {
        const innerName = envelope.tagName.slice(3);
        const innerDef = parser.tagForName(innerName);
        if ((0, environment_1.isStructuralEndTag)(innerName, innerDef)) {
          throw new errors_1.LiquidHTMLASTParsingError(`Attempting to close LiquidTag '${innerName}' before it was opened without a matching '${innerName}'`, parser.getSource(), openToken.start, closeToken.end);
        }
      }
      const def = parser.tagForName(envelope.tagName);
      if (!def) {
        return (0, factories_1.makeLiquidTagBaseCase)(envelope);
      }
      switch (def.kind) {
        case environment_1.TagKind.Tag:
          return parseStandaloneTag(parser, def, envelope, closeToken);
        case environment_1.TagKind.Block:
          return (0, liquid_blocks_1.parseBlockTag)(parser, def, envelope, closeToken);
        case environment_1.TagKind.Raw:
          return (0, liquid_raw_1.parseRawTag)(parser, def, envelope, closeToken);
        default:
          return (0, utils_1.assertNever)(def);
      }
    }
    function parseStandaloneTag(parser, def, envelope, closeToken) {
      let reason;
      try {
        const markupStringStart = closeToken.start - envelope.markupString.length;
        const markupStringEnd = markupStringStart + envelope.markupString.length;
        const tokens = (0, tokenizer_2.tokenizeMarkup)(envelope.markupString, markupStringStart);
        const markupParser = new parser_1.MarkupParser(tokens, parser.getSource(), markupStringStart, markupStringEnd);
        if (parser.isTolerant())
          markupParser.enableTolerant();
        const markup = def.parse(envelope.tagName, markupParser, parser);
        if (!markupParser.isAtEnd()) {
          return (0, factories_1.makeLiquidTagBaseCase)(envelope, void 0, void 0, void 0, "unexpected tokens after markup");
        }
        return (0, factories_1.makeLiquidTagNamed)(envelope, markup);
      } catch (e) {
        reason = e instanceof Error ? e.message : "unknown error";
        return (0, factories_1.makeLiquidTagBaseCase)(envelope, void 0, void 0, void 0, reason);
      }
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/grammar.js
var require_grammar = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/grammar.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.HTML_RAW_TAGS = exports.VOID_ELEMENTS = exports.RAW_TAGS = exports.BLOCKS = exports.TAGS_WITHOUT_MARKUP = void 0;
    exports.TAGS_WITHOUT_MARKUP = [
      "style",
      "schema",
      "javascript",
      "else",
      "break",
      "continue",
      "comment",
      "raw",
      "doc"
    ];
    exports.BLOCKS = [
      "if",
      "unless",
      "for",
      "case",
      "tablerow",
      "capture",
      "form",
      "paginate",
      "block",
      "ifchanged",
      "partial"
    ];
    exports.RAW_TAGS = ["raw", "javascript", "schema", "stylesheet", "style", "comment", "doc"];
    exports.VOID_ELEMENTS = [
      "area",
      "base",
      "br",
      "col",
      "command",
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
    ];
    exports.HTML_RAW_TAGS = ["script", "style", "svg"];
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/branch-opened-elements.js
var require_branch_opened_elements = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/branch-opened-elements.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.closesInnermostBranchOpenedElement = closesInnermostBranchOpenedElement;
    var types_1 = require_types();
    function closesInnermostBranchOpenedElement(scope, name) {
      let state = scopeStates.get(scope);
      if (state === void 0) {
        state = { read: 0, stack: EMPTY };
        scopeStates.set(scope, state);
      }
      while (state.read < scope.length) {
        state.stack = applyNode(state.stack, scope[state.read]);
        state.read += 1;
      }
      return state.stack.length > 0 && state.stack[state.stack.length - 1] === name.toLowerCase();
    }
    var EMPTY = [];
    var scopeStates = /* @__PURE__ */ new WeakMap();
    var CONDITIONAL_TAGS = /* @__PURE__ */ new Set(["if", "unless", "case"]);
    var UNNAMED = "";
    function applyNodes(stack, nodes) {
      let current = stack;
      for (const node of nodes)
        current = applyNode(current, node);
      return current;
    }
    function applyNode(stack, node) {
      switch (node.type) {
        case types_1.NodeTypes.HtmlElement: {
          const end = node.blockEndPosition;
          if (end.start !== end.end)
            return stack;
          return applyNodes([...stack, plainName(node.name) ?? UNNAMED], node.children);
        }
        case types_1.NodeTypes.HtmlDanglingMarkerClose: {
          const name = plainName(node.name);
          const top = stack[stack.length - 1];
          return name !== null && top === name ? stack.slice(0, -1) : stack;
        }
        case types_1.NodeTypes.LiquidTag:
          return applyBlock(stack, node);
        default:
          return stack;
      }
    }
    function applyBlock(stack, node) {
      if (!Array.isArray(node.children) || node.children.length === 0)
        return stack;
      const paths = [];
      const branched = node.children.every((child) => child.type === types_1.NodeTypes.LiquidBranch);
      if (CONDITIONAL_TAGS.has(node.name) && branched) {
        let hasElse = false;
        for (const branch of node.children) {
          if (branch.type !== types_1.NodeTypes.LiquidBranch)
            continue;
          if (node.name === "case" && branch.name === null)
            continue;
          if (branch.name === "else")
            hasElse = true;
          paths.push(applyNodes(stack, branch.children));
        }
        if (!hasElse)
          paths.push(stack);
      } else {
        const body = branched ? node.children.flatMap((child) => child.type === types_1.NodeTypes.LiquidBranch ? child.children : []) : node.children;
        paths.push(applyNodes(stack, body), stack);
      }
      return commonPrefix(paths);
    }
    function commonPrefix(paths) {
      const [first, ...rest] = paths;
      if (first === void 0)
        return EMPTY;
      let length = first.length;
      for (const path of rest) {
        length = Math.min(length, path.length);
        for (let i = 0; i < length; i++) {
          if (path[i] !== first[i]) {
            length = i;
            break;
          }
        }
      }
      return length === first.length ? first : first.slice(0, length);
    }
    function plainName(segments) {
      if (segments.length !== 1)
        return null;
      const segment = segments[0];
      return segment.type === types_1.NodeTypes.TextNode ? segment.value.toLowerCase() : null;
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/html.js
var require_html = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/html.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseHtmlElement = parseHtmlElement;
    exports.parseHtmlRawBody = parseHtmlRawBody;
    exports.parseHtmlComment = parseHtmlComment;
    exports.parseHtmlDoctype = parseHtmlDoctype;
    exports.parseOrphanedHtmlCloseTag = parseOrphanedHtmlCloseTag;
    exports.closesBranchOpenedElement = closesBranchOpenedElement;
    exports.parseHtmlDanglingMarkerClose = parseHtmlDanglingMarkerClose;
    exports.parseBranchAttributesImpl = parseBranchAttributesImpl;
    exports.parseCompoundName = parseCompoundName;
    exports.parseAttributes = parseAttributes;
    exports.parseQuotedAttributeValue = parseQuotedAttributeValue;
    exports.parseUnquotedAttributeValue = parseUnquotedAttributeValue;
    exports.extractPlainName = extractPlainName;
    exports.peekHtmlCloseTagMatches = peekHtmlCloseTagMatches;
    exports.scanForHtmlCloseTag = scanForHtmlCloseTag;
    exports.rawMarkupKindForHtmlTag = rawMarkupKindForHtmlTag;
    var tokenizer_1 = require_tokenizer2();
    var factories_1 = require_factories();
    var tree_builder_1 = require_tree_builder();
    var types_1 = require_types();
    var ast_1 = require_ast();
    var grammar_1 = require_grammar();
    var errors_1 = require_errors();
    var branch_opened_elements_1 = require_branch_opened_elements();
    var raw_body_1 = require_raw_body();
    function parseHtmlElement(parser) {
      const source = parser.getSource();
      const openTagStart = parser.peek().start;
      parser.consume(tokenizer_1.TokenType.HtmlTagOpen);
      const name = parseCompoundName(parser);
      const attributes = parseAttributes(parser);
      if (parser.accept(tokenizer_1.TokenType.HtmlSelfClose)) {
        const openTagEnd2 = parser.tokenAt(parser.getPosition() - 1).end;
        const blockStartPosition2 = { start: openTagStart, end: openTagEnd2 };
        return (0, factories_1.makeHtmlSelfClosingElement)(name, attributes, blockStartPosition2, source);
      }
      parser.consume(tokenizer_1.TokenType.HtmlTagClose);
      const openTagEnd = parser.tokenAt(parser.getPosition() - 1).end;
      const blockStartPosition = { start: openTagStart, end: openTagEnd };
      const plainName = extractPlainName(name);
      if (plainName !== null && grammar_1.VOID_ELEMENTS.includes(plainName.toLowerCase())) {
        return (0, factories_1.makeHtmlVoidElement)(plainName, attributes, blockStartPosition, source);
      }
      if (plainName !== null && grammar_1.HTML_RAW_TAGS.includes(plainName.toLowerCase())) {
        return parseHtmlRawBody(parser, plainName, attributes, blockStartPosition);
      }
      const unclosed = {
        type: types_1.NodeTypes.HtmlElement,
        name: compoundNameSource(source, name),
        blockStartPosition
      };
      const children = [];
      while (!parser.isAtEnd()) {
        if (parser.check(tokenizer_1.TokenType.HtmlCloseTagOpen)) {
          if (closesBranchOpenedElement(parser, children)) {
            children.push(parseHtmlDanglingMarkerClose(parser));
            continue;
          }
          break;
        }
        if (parser.isBlockTerminator()) {
          if (!parser.htmlAllowUnclosedHtml) {
            const tagName = parser.peekTagName();
            throw new errors_1.LiquidHTMLASTParsingError(`Attempting to close LiquidTag '${tagName}' before HtmlElement '${plainName || "compound"}' was closed`, source, openTagStart, openTagEnd, unclosed);
          }
          break;
        }
        children.push(parser.parseNode());
      }
      if (parser.isAtEnd() || parser.htmlAllowUnclosedHtml && parser.isBlockTerminator()) {
        if (!parser.htmlAllowUnclosedHtml) {
          throw new errors_1.LiquidHTMLASTParsingError(`Attempting to end parsing before HtmlElement '${plainName || "compound"}' was closed`, source, openTagStart, openTagEnd, unclosed);
        }
        const endPos = children.length > 0 ? children[children.length - 1].position.end : openTagEnd;
        const blockEndPosition2 = { start: endPos, end: endPos };
        const merged2 = (0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, children, source);
        return (0, factories_1.makeHtmlElement)(name, attributes, merged2, blockStartPosition, blockEndPosition2, source);
      }
      const closeStart = parser.peek().start;
      parser.consume(tokenizer_1.TokenType.HtmlCloseTagOpen);
      const closeName = parseCompoundName(parser);
      while (parser.check(tokenizer_1.TokenType.Text)) {
        const text = source.slice(parser.tokenAt(parser.getPosition()).start, parser.tokenAt(parser.getPosition()).end);
        if (/^\s*$/.test(text)) {
          parser.advance();
        } else {
          break;
        }
      }
      parser.consume(tokenizer_1.TokenType.HtmlTagClose);
      const closeEnd = parser.tokenAt(parser.getPosition() - 1).end;
      if (!(0, tree_builder_1.compoundNamesMatch)(name, closeName)) {
        const closePlainName = extractPlainName(closeName);
        throw new errors_1.LiquidHTMLASTParsingError(`Attempting to close HtmlElement '${closePlainName || "compound"}' before HtmlElement '${plainName || "compound"}' was closed`, source, closeStart, closeEnd, unclosed);
      }
      const blockEndPosition = { start: closeStart, end: closeEnd };
      const merged = (0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, children, source);
      return (0, factories_1.makeHtmlElement)(name, attributes, merged, blockStartPosition, blockEndPosition, source);
    }
    function parseHtmlRawBody(parser, plainName, attributes, blockStartPosition) {
      const source = parser.getSource();
      const bodyStart = blockStartPosition.end;
      const custom = !parser.htmlUsesBuiltinTags;
      if (custom)
        parser.ensureRawBoundary(bodyStart, bodyStart);
      const closeIdx = scanForHtmlCloseTag(parser, plainName);
      const rawText = (custom || closeIdx === -1) && (RAW_TEXT_ELEMENTS.has(plainName.toLowerCase()) || custom && closeIdx === -1 && plainName.toLowerCase() === "svg") ? findRawTextClose(source, bodyStart, plainName, (0, raw_body_1.rawBodyRuleLookup)((name) => parser.tagForName(name))) : null;
      if (rawText && (closeIdx === -1 || parser.tokenAt(closeIdx).start !== rawText.start)) {
        parser.retokenizeRawText(bodyStart, rawText.start, rawText.end);
      } else if (!rawText && closeIdx === -1) {
        throw new errors_1.LiquidHTMLASTParsingError(`Attempting to end parsing before HtmlRawNode '${plainName}' was closed`, source, blockStartPosition.start, blockStartPosition.end, { type: types_1.NodeTypes.HtmlRawNode, name: plainName, blockStartPosition });
      }
      const bodyEnd = rawText ? rawText.start : parser.tokenAt(closeIdx).start;
      const bodyString = source.slice(bodyStart, bodyEnd);
      const previousBound = parser.rawTextBound;
      if (custom)
        parser.rawTextBound = bodyEnd;
      const bodyNodes = parser.parseLiquidInRange(bodyStart, bodyEnd);
      if (custom)
        parser.rawTextBound = previousBound;
      const kind = rawMarkupKindForHtmlTag(plainName, attributes, bodyString);
      const body = (0, factories_1.makeRawMarkup)(kind, bodyString, bodyNodes, bodyStart, bodyEnd, source);
      parser.seekToSourceOffset(bodyEnd);
      const closeStart = parser.peek().start;
      parser.consume(tokenizer_1.TokenType.HtmlCloseTagOpen);
      while (parser.check(tokenizer_1.TokenType.Text))
        parser.advance();
      const closeEnd = parser.consume(tokenizer_1.TokenType.HtmlTagClose).end;
      const blockEndPosition = { start: closeStart, end: closeEnd };
      return (0, factories_1.makeHtmlRawNode)(plainName, attributes, body, blockStartPosition, blockEndPosition, source);
    }
    function parseHtmlComment(parser) {
      if (parser.htmlOpaqueComments)
        return parseOpaqueHtmlComment(parser);
      const source = parser.getSource();
      const start = parser.peek().start;
      let blockStartPosition = { start, end: start };
      if (parser.check(tokenizer_1.TokenType.HtmlCommentOpen)) {
        const openToken = parser.consume(tokenizer_1.TokenType.HtmlCommentOpen);
        blockStartPosition = { start: openToken.start, end: openToken.end };
        parser.htmlOpenComment = blockStartPosition;
      }
      const children = [];
      let blockEndPosition = null;
      const savedParseHtml = parser.htmlParseHtml;
      parser.htmlParseHtml = false;
      try {
        while (parser.htmlOpenComment !== null) {
          if (parser.isAtEnd()) {
            parser.htmlOpenComment = null;
            break;
          }
          if (parser.check(tokenizer_1.TokenType.HtmlCommentClose)) {
            const closeToken = parser.consume(tokenizer_1.TokenType.HtmlCommentClose);
            blockEndPosition = { start: closeToken.start, end: closeToken.end };
            parser.htmlOpenComment = null;
            break;
          }
          if (parser.isBlockTerminator())
            break;
          children.push(parser.parseNode());
        }
      } finally {
        parser.htmlParseHtml = savedParseHtml;
      }
      const end = parser.peek().start;
      return (0, factories_1.makeHtmlComment)((0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, children, source), blockStartPosition, blockEndPosition ?? { start: end, end }, source);
    }
    function parseOpaqueHtmlComment(parser) {
      const source = parser.getSource();
      const openToken = parser.consume(tokenizer_1.TokenType.HtmlCommentOpen);
      while (!parser.isAtEnd() && !parser.check(tokenizer_1.TokenType.HtmlCommentClose))
        parser.advance();
      if (parser.isAtEnd())
        throw unclosedHtmlCommentError(source, openToken);
      const closeToken = parser.consume(tokenizer_1.TokenType.HtmlCommentClose);
      return (0, factories_1.makeHtmlComment)([], { start: openToken.start, end: openToken.end }, { start: closeToken.start, end: closeToken.end }, source);
    }
    function unclosedHtmlCommentError(source, openComment) {
      return new errors_1.LiquidHTMLASTParsingError(`Attempting to end parsing before HtmlComment '<!--' was closed`, source, openComment.start, openComment.end, { type: types_1.NodeTypes.HtmlComment, name: "<!--", blockStartPosition: openComment });
    }
    function parseHtmlDoctype(parser) {
      const source = parser.getSource();
      const openToken = parser.consume(tokenizer_1.TokenType.HtmlDoctypeOpen);
      while (!parser.isAtEnd() && !parser.check(tokenizer_1.TokenType.HtmlTagClose)) {
        parser.advance();
      }
      const closeToken = parser.consume(tokenizer_1.TokenType.HtmlTagClose);
      const body = source.slice(openToken.end, closeToken.start).trim();
      const match = body.match(/^doctype\s+html\s*(.*)/i);
      const legacyDoctypeString = match ? match[1].length > 0 ? match[1] : null : body;
      return (0, factories_1.makeHtmlDoctype)(legacyDoctypeString, openToken.start, closeToken.end, source);
    }
    function parseOrphanedHtmlCloseTag(parser) {
      const source = parser.getSource();
      const closeStart = parser.peek().start;
      parser.consume(tokenizer_1.TokenType.HtmlCloseTagOpen);
      const closeName = parseCompoundName(parser);
      while (parser.check(tokenizer_1.TokenType.Text)) {
        const text = source.slice(parser.tokenAt(parser.getPosition()).start, parser.tokenAt(parser.getPosition()).end);
        if (/^\s*$/.test(text)) {
          parser.advance();
        } else {
          break;
        }
      }
      const closeEnd = parser.consume(tokenizer_1.TokenType.HtmlTagClose).end;
      const plainCloseName = extractPlainName(closeName);
      throw new errors_1.LiquidHTMLASTParsingError(`Attempting to close HtmlElement '${plainCloseName || "compound"}' before it was opened`, source, closeStart, closeEnd);
    }
    function closesBranchOpenedElement(parser, scopeChildren) {
      if (!parser.htmlPairDanglingCloseTags)
        return false;
      const nameStart = parser.peek().end;
      const match = /^([A-Za-z][^\s/>{}]*)\s*>/.exec(parser.getSource().slice(nameStart, nameStart + 256));
      if (!match)
        return false;
      return (0, branch_opened_elements_1.closesInnermostBranchOpenedElement)(scopeChildren, match[1]);
    }
    function parseHtmlDanglingMarkerClose(parser) {
      const source = parser.getSource();
      const start = parser.peek().start;
      parser.consume(tokenizer_1.TokenType.HtmlCloseTagOpen);
      const name = parseCompoundName(parser);
      while (parser.check(tokenizer_1.TokenType.Text)) {
        const text = source.slice(parser.tokenAt(parser.getPosition()).start, parser.tokenAt(parser.getPosition()).end);
        if (/^\s*$/.test(text)) {
          parser.advance();
        } else {
          break;
        }
      }
      parser.consume(tokenizer_1.TokenType.HtmlTagClose);
      const end = parser.tokenAt(parser.getPosition() - 1).end;
      return (0, factories_1.makeHtmlDanglingMarkerClose)(name, start, end, source);
    }
    function parseBranchAttributesImpl(parser) {
      const attrs = [];
      while (!parser.isAtEnd()) {
        skipSpace(parser);
        if (parser.isAtEnd())
          break;
        if (parser.check(tokenizer_1.TokenType.HtmlTagClose) || parser.check(tokenizer_1.TokenType.HtmlSelfClose))
          break;
        if (parser.isBlockTerminator())
          break;
        if (parser.check(tokenizer_1.TokenType.LiquidTagOpen)) {
          const saved = parser.htmlInAttributeContext;
          parser.htmlInAttributeContext = true;
          attrs.push(parser.parseLiquidTag());
          parser.htmlInAttributeContext = saved;
          continue;
        }
        if (parser.check(tokenizer_1.TokenType.LiquidVariableOutputOpen)) {
          attrs.push(parser.parseLiquidVariableOutput());
          continue;
        }
        const attrStart = parser.peek().start;
        const name = parseCompoundName(parser);
        if (name.length === 0) {
          parser.advance();
          continue;
        }
        attrs.push(parseAttributeAfterName(parser, name, attrStart));
      }
      return attrs;
    }
    function parseCompoundName(parser) {
      const segments = [];
      let hasText = false;
      let hasOutput = false;
      let lookahead;
      while (!parser.isAtEnd()) {
        if (parser.check(tokenizer_1.TokenType.LiquidVariableOutputOpen)) {
          segments.push(parser.parseLiquidVariableOutput());
          hasOutput = true;
          continue;
        }
        if (!parser.htmlInAttributeContext && parser.check(tokenizer_1.TokenType.LiquidTagOpen) && !hasOutput && !liquidTagStartsAttributeList(parser, hasText, lookahead ??= emptyBodyLookahead())) {
          segments.push(parser.parseLiquidTag());
          continue;
        }
        const segment = consumeTextSegment(parser);
        if (segment !== null) {
          segments.push(segment);
          hasText = true;
          continue;
        }
        break;
      }
      return segments;
    }
    function parseAttributes(parser) {
      const savedAttrContext = parser.htmlInAttributeContext;
      parser.htmlInAttributeContext = true;
      try {
        return parseAttributeList(parser);
      } finally {
        parser.htmlInAttributeContext = savedAttrContext;
      }
    }
    function parseAttributeList(parser) {
      const attrs = [];
      while (!parser.isAtEnd()) {
        skipSpace(parser);
        if (parser.isAtEnd())
          break;
        if (parser.check(tokenizer_1.TokenType.HtmlTagClose) || parser.check(tokenizer_1.TokenType.HtmlSelfClose))
          break;
        if (parser.check(tokenizer_1.TokenType.LiquidTagOpen)) {
          const saved = parser.htmlInAttributeContext;
          parser.htmlInAttributeContext = true;
          attrs.push(parser.parseLiquidTag());
          parser.htmlInAttributeContext = saved;
          continue;
        }
        if (parser.check(tokenizer_1.TokenType.LiquidVariableOutputOpen)) {
          attrs.push(parser.parseLiquidVariableOutput());
          continue;
        }
        const attrStart = parser.peek().start;
        const name = parseCompoundName(parser);
        if (name.length === 0) {
          parser.advance();
          continue;
        }
        attrs.push(parseAttributeAfterName(parser, name, attrStart));
      }
      return attrs;
    }
    function parseAttributeAfterName(parser, name, attrStart) {
      const source = parser.getSource();
      skipSpace(parser);
      if (!parser.accept(tokenizer_1.TokenType.HtmlEquals)) {
        const lastSegment = name[name.length - 1];
        return (0, factories_1.makeAttrEmpty)(name, attrStart, lastSegment.position.end, source);
      }
      skipSpace(parser);
      const quoteToken = parser.accept(tokenizer_1.TokenType.HtmlQuoteOpen);
      if (!quoteToken) {
        const { value: value2, end: valueEnd } = parseUnquotedAttributeValue(parser);
        const attributePosition2 = {
          start: value2.length > 0 ? value2[0].position.start : parser.peek().start,
          end: valueEnd
        };
        return (0, factories_1.makeAttrUnquoted)(name, value2, attributePosition2, attrStart, valueEnd, source);
      }
      const quoteChar = source[quoteToken.start];
      const valueStart = quoteToken.end;
      const value = parseQuotedAttributeValue(parser);
      const closeQuote = parser.consume(tokenizer_1.TokenType.HtmlQuoteClose);
      const attributePosition = { start: valueStart, end: closeQuote.start };
      return quoteChar === '"' || quoteChar === "“" || quoteChar === "”" ? (0, factories_1.makeAttrDoubleQuoted)(name, value, attributePosition, attrStart, closeQuote.end, source) : (0, factories_1.makeAttrSingleQuoted)(name, value, attributePosition, attrStart, closeQuote.end, source);
    }
    function skipSpace(parser) {
      while (parser.check(tokenizer_1.TokenType.Text) && isSpaceToken(parser, parser.peek()))
        parser.advance();
    }
    function isSpaceToken(parser, token) {
      return /^\s/.test(parser.getSource().slice(token.start, token.start + 1));
    }
    function parseQuotedAttributeValue(parser) {
      const values = [];
      const source = parser.getSource();
      while (!parser.isAtEnd() && !parser.check(tokenizer_1.TokenType.HtmlQuoteClose)) {
        if (parser.check(tokenizer_1.TokenType.LiquidVariableOutputOpen)) {
          values.push(parser.parseLiquidVariableOutput());
        } else if (parser.check(tokenizer_1.TokenType.LiquidTagOpen)) {
          const tagName = parser.peekTagName();
          if (tagName && (BRANCH_KEYWORDS.has(tagName) || tagName.startsWith("end"))) {
            const token = parser.peek();
            throw new errors_1.LiquidHTMLASTParsingError(`Unexpected Liquid tag '${tagName}' inside quoted attribute value`, source, token.start, token.end);
          }
          const saved = parser.htmlInAttributeValueContext;
          parser.htmlInAttributeValueContext = true;
          values.push(parser.parseLiquidTag());
          parser.htmlInAttributeValueContext = saved;
        } else if (parser.check(tokenizer_1.TokenType.Text)) {
          const token = parser.advance();
          values.push((0, factories_1.makeTextNode)(source.slice(token.start, token.end), token.start, token.end, source));
        } else {
          break;
        }
      }
      return values;
    }
    function parseUnquotedAttributeValue(parser) {
      const values = [];
      let end = parser.peek().start;
      while (!parser.isAtEnd()) {
        if (parser.check(tokenizer_1.TokenType.HtmlTagClose) || parser.check(tokenizer_1.TokenType.HtmlSelfClose))
          break;
        const segment = consumeTextSegment(parser);
        if (segment) {
          values.push(segment);
          end = segment.position.end;
          continue;
        }
        if (parser.check(tokenizer_1.TokenType.LiquidVariableOutputOpen)) {
          const drop = parser.parseLiquidVariableOutput();
          values.push(drop);
          end = drop.position.end;
          continue;
        }
        break;
      }
      return { value: values, end };
    }
    function consumeTextSegment(parser) {
      if (!parser.check(tokenizer_1.TokenType.Text))
        return null;
      const token = parser.peek();
      if (isSpaceToken(parser, token))
        return null;
      parser.advance();
      const source = parser.getSource();
      return (0, factories_1.makeTextNode)(source.slice(token.start, token.end), token.start, token.end, source);
    }
    function liquidTagStartsAttributeList(parser, nameHasText, lookahead) {
      if (!nameHasText)
        return false;
      const tagName = parser.peekTagName();
      if (tagName === null || !grammar_1.BLOCKS.includes(tagName))
        return false;
      return liquidTagBodyStartsWithWhitespace(parser, lookahead);
    }
    function emptyBodyLookahead() {
      return { tokens: [], from: 0, to: 0, startsWithWhitespace: false };
    }
    function isLeftTrimmingOpen(tok) {
      return tok !== void 0 && (tok.type === tokenizer_1.TokenType.LiquidVariableOutputOpen || tok.type === tokenizer_1.TokenType.LiquidTagOpen) && tok.end - tok.start === 3;
    }
    function liquidTagBodyStartsWithWhitespace(parser, last) {
      const tokens = parser.tokenList();
      const from = parser.getPosition();
      if (last.tokens === tokens && last.from <= from && from < last.to) {
        return last.startsWithWhitespace;
      }
      const source = parser.getSource();
      let inTag = false;
      let trimNext = false;
      for (let i = from; i < tokens.length; i++) {
        const tok = tokens[i];
        switch (tok.type) {
          case tokenizer_1.TokenType.LiquidTagOpen:
            inTag = true;
            break;
          case tokenizer_1.TokenType.LiquidTagClose:
            inTag = false;
            trimNext = tok.end - tok.start === 3;
            break;
          case tokenizer_1.TokenType.Text:
            if (!inTag) {
              let text = source.slice(tok.start, tok.end);
              if (trimNext)
                text = text.replace(/^\s+/, "");
              trimNext = false;
              if (text.length === 0)
                break;
              if (/^\s+$/.test(text) && isLeftTrimmingOpen(tokens[i + 1]))
                break;
              return rememberLookahead(last, tokens, from, i, /^\s/.test(text));
            }
            break;
          case tokenizer_1.TokenType.LiquidVariableOutputOpen:
            if (!inTag)
              return rememberLookahead(last, tokens, from, i, false);
            break;
          case tokenizer_1.TokenType.HtmlTagClose:
          case tokenizer_1.TokenType.HtmlSelfClose:
          case tokenizer_1.TokenType.EndOfInput:
            if (!inTag)
              return rememberLookahead(last, tokens, from, i, false);
            break;
        }
      }
      return rememberLookahead(last, tokens, from, tokens.length, false);
    }
    function rememberLookahead(last, tokens, from, to, startsWithWhitespace) {
      last.tokens = tokens;
      last.from = from;
      last.to = to;
      last.startsWithWhitespace = startsWithWhitespace;
      return startsWithWhitespace;
    }
    function compoundNameSource(source, name) {
      if (name.length === 0)
        return "";
      return source.slice(name[0].position.start, name[name.length - 1].position.end);
    }
    function extractPlainName(name) {
      if (name.length === 1 && name[0].type === types_1.NodeTypes.TextNode) {
        return name[0].value;
      }
      return null;
    }
    function peekHtmlCloseTagMatches(parser, openName) {
      if (!parser.check(tokenizer_1.TokenType.HtmlCloseTagOpen))
        return false;
      const saved = parser.getPosition();
      parser.advance();
      const closeName = parseCompoundName(parser);
      parser.setPosition(saved);
      return (0, tree_builder_1.compoundNamesMatch)(openName, closeName);
    }
    function scanForHtmlCloseTag(parser, tagName) {
      const lowerName = tagName.toLowerCase();
      const source = parser.getSource();
      const pos = parser.getPosition();
      let depth = 0;
      for (let i = pos; parser.hasToken(i); i++) {
        const token = parser.tokenAt(i);
        if (token.type === tokenizer_1.TokenType.HtmlTagOpen) {
          const textIdx = i + 1;
          if (!parser.hasToken(textIdx))
            continue;
          if (parser.tokenAt(textIdx).type !== tokenizer_1.TokenType.Text)
            continue;
          const trimmed = source.slice(parser.tokenAt(textIdx).start, parser.tokenAt(textIdx).end).trimStart();
          const firstWs = trimmed.search(/\s/);
          const name = firstWs === -1 ? trimmed.trim() : trimmed.slice(0, firstWs);
          if (name.toLowerCase() === lowerName)
            depth++;
          continue;
        }
        if (token.type !== tokenizer_1.TokenType.HtmlCloseTagOpen)
          continue;
        let end = i + 1;
        while (parser.hasToken(end) && parser.tokenAt(end).type === tokenizer_1.TokenType.Text)
          end++;
        if (end === i + 1)
          continue;
        const text = source.slice(token.end, parser.tokenAt(end - 1).end);
        if (text.trim().toLowerCase() === lowerName) {
          if (depth === 0)
            return i;
          depth--;
        }
      }
      return -1;
    }
    var RAW_TEXT_ELEMENTS = /* @__PURE__ */ new Set(["script", "style"]);
    var CLOSE_TAG_END = /\s*>/y;
    function findRawTextClose(source, from, tagName, rawBodyRuleFor) {
      const lowerName = tagName.toLowerCase();
      let i = from;
      while (i < source.length) {
        const liquidCloser = source.startsWith("{{", i) ? "}}" : source.startsWith("{%", i) ? "%}" : null;
        if (liquidCloser) {
          const close = source.indexOf(liquidCloser, i + 2);
          if (close === -1)
            return null;
          const tokenEnd = close + 2;
          const name = liquidCloser === "%}" ? (0, raw_body_1.liquidTagTokenName)(source.slice(i, tokenEnd)) : void 0;
          const rule = name ? rawBodyRuleFor(name) : void 0;
          if (name && rule) {
            const bodyEnd = (0, raw_body_1.findRawBodyEnd)(source, tokenEnd, name, rule, rawBodyRuleFor);
            if (!bodyEnd)
              return null;
            i = bodyEnd.tagEnd;
          } else {
            i = tokenEnd;
          }
          continue;
        }
        if (source.startsWith("</", i) && source.slice(i + 2, i + 2 + lowerName.length).toLowerCase() === lowerName) {
          CLOSE_TAG_END.lastIndex = i + 2 + lowerName.length;
          if (CLOSE_TAG_END.test(source))
            return { start: i, end: CLOSE_TAG_END.lastIndex };
        }
        i++;
      }
      return null;
    }
    function rawMarkupKindForHtmlTag(tagName, attributes = [], bodySource = "") {
      switch (tagName.toLowerCase()) {
        case "script":
          return scriptKindFromAttributes(attributes);
        case "style":
          return /\{[{%]/.test(bodySource) ? ast_1.RawMarkupKinds.text : ast_1.RawMarkupKinds.css;
        default:
          return ast_1.RawMarkupKinds.text;
      }
    }
    function scriptKindFromAttributes(attributes) {
      const typeValue = extractPlainAttributeValue(attributes, "type");
      if (typeValue === null)
        return ast_1.RawMarkupKinds.javascript;
      if (typeValue === "text/html")
        return ast_1.RawMarkupKinds.html;
      if (typeValue === "text/markdown")
        return ast_1.RawMarkupKinds.markdown;
      if (typeValue.endsWith("json") || typeValue.endsWith("importmap") || typeValue === "speculationrules") {
        return ast_1.RawMarkupKinds.json;
      }
      return ast_1.RawMarkupKinds.javascript;
    }
    function extractPlainAttributeValue(attributes, targetName) {
      for (const attr of attributes) {
        if (!("name" in attr) || !("value" in attr))
          continue;
        const attrNode = attr;
        const name = extractPlainName(attrNode.name);
        if (name === null || name.toLowerCase() !== targetName)
          continue;
        const values = attrNode.value;
        if (values.length === 1 && values[0].type === types_1.NodeTypes.TextNode) {
          return values[0].value;
        }
        return null;
      }
      return null;
    }
    var BRANCH_KEYWORDS = /* @__PURE__ */ new Set(["else", "elsif", "when"]);
  }
});

// node_modules/@shopify/liquid-html-parser/dist/shared.js
var require_shared = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/shared.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.envelopeFromLine = envelopeFromLine;
    function envelopeFromLine(line, source) {
      return {
        tagName: line.tagName,
        markupString: line.markup,
        markupOffset: line.markupOffset,
        markupEnd: line.markupOffset + line.markup.length,
        whitespaceStart: "",
        whitespaceEnd: "",
        blockStartPosition: { start: line.nameOffset, end: line.lineEnd },
        source
      };
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/liquid-lines.js
var require_liquid_lines = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/liquid-lines.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseLiquidStatement = parseLiquidStatement;
    exports.parseLineBlockTag = parseLineBlockTag;
    exports.parseLineRawTag = parseLineRawTag;
    exports.parseLineBlockBody = parseLineBlockBody;
    exports.parseLineBranchedBody = parseLineBranchedBody;
    exports.parseLineBranchMarkup = parseLineBranchMarkup;
    var factories_1 = require_factories();
    var ast_1 = require_ast();
    var environment_1 = require_environment();
    var errors_1 = require_errors();
    var utils_1 = require_utils();
    var parser_1 = require_parser();
    var tokenizer_1 = require_tokenizer();
    var if_1 = require_if();
    var case_1 = require_case();
    var shared_1 = require_shared();
    var liquid_blocks_1 = require_liquid_blocks();
    var tree_builder_1 = require_tree_builder();
    var liquid_raw_1 = require_liquid_raw();
    var raw_body_1 = require_raw_body();
    function parseLiquidStatement(parser, tagName, markupString, markupOffset, ctx) {
      const line = ctx.lines[ctx.index - 1];
      const envelope = (0, shared_1.envelopeFromLine)(line, parser.getSource());
      if (tagName === "#") {
        return (0, factories_1.makeLiquidTagBaseCase)(envelope, void 0, void 0, void 0, void 0, true);
      }
      if (tagName.startsWith("end")) {
        throw new errors_1.LiquidHTMLASTParsingError(`Unexpected end tag '${tagName}' in {% liquid %} block`, parser.getSource(), line.nameOffset, line.lineEnd);
      }
      const def = parser.lineEnv.tagForName(tagName);
      if (!def) {
        return (0, factories_1.makeLiquidTagBaseCase)(envelope);
      }
      switch (def.kind) {
        case environment_1.TagKind.Tag: {
          let reason;
          try {
            const tokens = (0, tokenizer_1.tokenizeMarkup)(markupString, markupOffset);
            const markupParser = new parser_1.MarkupParser(tokens, parser.getSource(), markupOffset, envelope.markupEnd);
            if (parser.isTolerant())
              markupParser.enableTolerant();
            const markup = def.parse(tagName, markupParser, parser);
            if (!markupParser.isAtEnd()) {
              return (0, factories_1.makeLiquidTagBaseCase)(envelope, void 0, void 0, void 0, "unexpected tokens after markup");
            }
            return (0, factories_1.makeLiquidTagNamed)(envelope, markup);
          } catch (e) {
            reason = e instanceof Error ? e.message : "unknown error";
            return (0, factories_1.makeLiquidTagBaseCase)(envelope, void 0, void 0, void 0, reason);
          }
        }
        case environment_1.TagKind.Block:
          return parseLineBlockTag(parser, def, envelope, markupString, markupOffset, ctx);
        case environment_1.TagKind.Raw:
          return parseLineRawTag(parser, def, envelope, ctx);
        default:
          return (0, utils_1.assertNever)(def);
      }
    }
    function parseLineBlockTag(parser, def, envelope, markupString, markupOffset, ctx) {
      let markup;
      let markupParsed = false;
      let reason;
      try {
        const tokens = (0, tokenizer_1.tokenizeMarkup)(markupString, markupOffset);
        const markupParser = new parser_1.MarkupParser(tokens, parser.getSource());
        if (parser.isTolerant())
          markupParser.enableTolerant();
        markup = def.parse(envelope.tagName, markupParser, parser);
        if (!markupParser.isAtEnd()) {
          markup = void 0;
          reason = "unexpected tokens after markup";
        } else {
          markupParsed = true;
        }
      } catch (e) {
        markup = void 0;
        reason = e instanceof Error ? e.message : "unknown error";
      }
      if (def.branches.length === 0) {
        const { children, endPosition: endPosition2 } = parseLineBlockBody(parser, envelope.tagName, ctx);
        if (markupParsed) {
          return (0, factories_1.makeLiquidTagNamed)(envelope, markup, children, endPosition2, { start: "", end: "" });
        }
        return (0, factories_1.makeLiquidTagBaseCase)(envelope, children, endPosition2, { start: "", end: "" }, reason);
      }
      const { branches, endPosition } = parseLineBranchedBody(parser, envelope.tagName, def, ctx);
      if (markupParsed) {
        return (0, factories_1.makeLiquidTagNamed)(envelope, markup, branches, endPosition, { start: "", end: "" });
      }
      return (0, factories_1.makeLiquidTagBaseCase)(envelope, branches, endPosition, { start: "", end: "" }, reason);
    }
    function parseLineRawTag(parser, def, envelope, ctx) {
      const tagName = envelope.tagName;
      const endTagName = `end${tagName}`;
      const positionStartOffset = ctx.index > 0 && ctx.index <= ctx.lines.length ? ctx.lines[ctx.index - 1].lineEnd : envelope.blockStartPosition.end;
      const bodyContentStart = ctx.index > 0 && ctx.index <= ctx.lines.length ? ctx.lines[ctx.index - 1].lineEnd + 1 : envelope.blockStartPosition.end;
      const endLineIndex = (0, raw_body_1.findRawLineBodyEnd)(parser.getSource(), ctx.lines, ctx.index, tagName, def.body, (name) => {
        const inner = parser.lineEnv.tagForName(name);
        return inner?.kind === environment_1.TagKind.Raw ? inner.body : void 0;
      }) ?? -1;
      if (endLineIndex === -1) {
        throw new errors_1.LiquidHTMLASTParsingError(`Unclosed raw tag '${tagName}' in {% liquid %} block`, parser.getSource(), envelope.blockStartPosition.start, envelope.blockStartPosition.end);
      }
      const endLine = ctx.lines[endLineIndex];
      const bodyEndOffset = endLine.nameOffset;
      const source = parser.getSource();
      const bodyString = source.slice(bodyContentStart, bodyEndOffset);
      const parsesLiquid = def.parseLiquidInBody === true;
      const bodyNodes = parsesLiquid ? parseLineRawBodyStatements(parser, ctx, endLineIndex) : bodyContentStart < bodyEndOffset ? (0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, [(0, factories_1.makeTextNode)(bodyString, bodyContentStart, bodyEndOffset, source)], source) : [];
      const body = (0, factories_1.makeRawMarkup)(parsesLiquid ? ast_1.RawMarkupKinds.text : (0, liquid_raw_1.rawMarkupKindForTag)(tagName, bodyString), bodyString, bodyNodes, positionStartOffset, bodyEndOffset, source);
      const endPosition = {
        start: endLine.nameOffset,
        end: endLine.nameOffset + endTagName.length
      };
      ctx.index = endLineIndex + 1;
      return (0, factories_1.makeLiquidRawTag)(envelope, body, endPosition, { start: "", end: "" });
    }
    function parseLineRawBodyStatements(parser, ctx, endLineIndex) {
      const bodyCtx = {
        lines: ctx.lines.slice(0, endLineIndex),
        index: ctx.index
      };
      const statements = [];
      while (bodyCtx.index < bodyCtx.lines.length) {
        const line = bodyCtx.lines[bodyCtx.index];
        bodyCtx.index++;
        statements.push(parseLiquidStatement(parser, line.tagName, line.markup, line.markupOffset, bodyCtx));
      }
      return statements;
    }
    function parseLineBlockBody(parser, parentName, ctx) {
      const children = [];
      while (ctx.index < ctx.lines.length) {
        const line = ctx.lines[ctx.index];
        if (line.tagName === `end${parentName}`) {
          ctx.index++;
          const endPosition = { start: line.nameOffset, end: line.nameOffset + line.tagName.length };
          return { children, endPosition };
        }
        ctx.index++;
        children.push(parseLiquidStatement(parser, line.tagName, line.markup, line.markupOffset, ctx));
      }
      if (parser.lineAllowUnclosedDocumentNode) {
        const end = ctx.lines.length > 0 ? ctx.lines[ctx.lines.length - 1].lineEnd : 0;
        return { children, endPosition: { start: end, end } };
      }
      throw new errors_1.LiquidHTMLASTParsingError(`Unclosed block tag '${parentName}' in {% liquid %} block`, parser.getSource(), 0, 0);
    }
    function parseLineBranchedBody(parser, parentName, def, ctx) {
      const branches = [];
      const bodyStart = ctx.index > 0 ? ctx.lines[ctx.index - 1].lineEnd : 0;
      let currentBranch = (0, factories_1.makeLiquidBranchUnnamed)(bodyStart, parser.getSource());
      let currentChildren = [];
      while (ctx.index < ctx.lines.length) {
        const line = ctx.lines[ctx.index];
        if (line.tagName === `end${parentName}`) {
          (0, liquid_blocks_1.finalizeBranch)(currentBranch, currentChildren, line.nameOffset, parser.getSource(), parser.lineParseHtml ? tree_builder_1.ChildFilterMode.StripEdges : tree_builder_1.ChildFilterMode.Syntactic);
          branches.push(currentBranch);
          ctx.index++;
          const endPosition = { start: line.nameOffset, end: line.nameOffset + line.tagName.length };
          return { branches, endPosition };
        }
        if ((0, liquid_blocks_1.isBranchName)(line.tagName) && def.branches.includes(line.tagName)) {
          (0, liquid_blocks_1.finalizeBranch)(currentBranch, currentChildren, line.nameOffset, parser.getSource(), parser.lineParseHtml ? tree_builder_1.ChildFilterMode.StripEdges : tree_builder_1.ChildFilterMode.Syntactic);
          branches.push(currentBranch);
          const branchEnvelope = (0, shared_1.envelopeFromLine)(line, parser.getSource());
          const branchMarkup = parseLineBranchMarkup(line.tagName, branchEnvelope, parser.getSource(), parser.isTolerant());
          currentBranch = (0, factories_1.makeLiquidBranchNamed)(branchEnvelope, branchMarkup);
          currentChildren = [];
          ctx.index++;
          continue;
        }
        ctx.index++;
        currentChildren.push(parseLiquidStatement(parser, line.tagName, line.markup, line.markupOffset, ctx));
      }
      if (parser.lineAllowUnclosedDocumentNode) {
        const end = ctx.lines.length > 0 ? ctx.lines[ctx.lines.length - 1].lineEnd : 0;
        (0, liquid_blocks_1.finalizeBranch)(currentBranch, currentChildren, end, parser.getSource(), parser.lineParseHtml ? tree_builder_1.ChildFilterMode.StripEdges : tree_builder_1.ChildFilterMode.Syntactic);
        branches.push(currentBranch);
        return { branches, endPosition: { start: end, end } };
      }
      throw new errors_1.LiquidHTMLASTParsingError(`Unclosed block tag '${parentName}' in {% liquid %} block`, parser.getSource(), 0, 0);
    }
    function parseLineBranchMarkup(branchName, envelope, source, tolerant = false) {
      switch (branchName) {
        case "elsif": {
          try {
            const tokens = (0, tokenizer_1.tokenizeMarkup)(envelope.markupString, envelope.markupOffset);
            const markupParser = new parser_1.MarkupParser(tokens, source);
            if (tolerant)
              markupParser.enableTolerant();
            const result = (0, if_1.elsifBranchParse)(branchName, markupParser);
            if (!markupParser.isAtEnd())
              return envelope.markupString.trim();
            return result;
          } catch {
            return envelope.markupString.trim();
          }
        }
        case "when": {
          try {
            const tokens = (0, tokenizer_1.tokenizeMarkup)(envelope.markupString, envelope.markupOffset);
            const markupParser = new parser_1.MarkupParser(tokens, source);
            if (tolerant)
              markupParser.enableTolerant();
            const result = (0, case_1.whenBranchParse)(branchName, markupParser);
            if (!markupParser.isAtEnd())
              return envelope.markupString.trim();
            return result;
          } catch {
            return envelope.markupString.trim();
          }
        }
        case "else":
          return "";
        default:
          return (0, utils_1.assertNever)(branchName);
      }
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/node-dispatch.js
var require_node_dispatch = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/node-dispatch.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseNode = parseNode;
    exports.parseYamlFrontmatter = parseYamlFrontmatter;
    exports.advanceAsText = advanceAsText;
    var tokenizer_1 = require_tokenizer2();
    var factories_1 = require_factories();
    var errors_1 = require_errors();
    var utils_1 = require_utils();
    function parseNode(p) {
      if (p.dispatchParseHtml && p.dispatchOpenHtmlComment !== null && !p.isBlockTerminator()) {
        return p.parseHtmlComment();
      }
      const token = p.peek();
      switch (token.type) {
        case tokenizer_1.TokenType.Text: {
          p.advance();
          return (0, factories_1.makeTextNode)(p.getSource().slice(token.start, token.end), token.start, token.end, p.getSource());
        }
        case tokenizer_1.TokenType.YamlFrontmatter:
          return parseYamlFrontmatter(p);
        case tokenizer_1.TokenType.EndOfInput:
          throw new errors_1.LiquidHTMLASTParsingError("Unexpected end of input in parseNode", p.getSource(), token.start, token.end);
        case tokenizer_1.TokenType.LiquidVariableOutputOpen:
          return p.parseLiquidVariableOutput();
        case tokenizer_1.TokenType.LiquidTagOpen:
          return p.parseLiquidTag();
        case tokenizer_1.TokenType.LiquidTagClose:
        case tokenizer_1.TokenType.LiquidVariableOutputClose:
          return advanceAsText(p);
        case tokenizer_1.TokenType.HtmlTagOpen:
          if (p.dispatchParseHtml)
            return p.parseHtmlElement();
          return advanceAsText(p);
        case tokenizer_1.TokenType.HtmlCloseTagOpen:
          if (p.dispatchParseHtml && p.dispatchAllowUnclosedHtml)
            return p.parseHtmlDanglingMarkerClose();
          if (p.dispatchParseHtml)
            return p.parseOrphanedHtmlCloseTag();
          return advanceAsText(p);
        case tokenizer_1.TokenType.HtmlCommentOpen:
          if (p.dispatchParseHtml)
            return p.parseHtmlComment();
          if (p.dispatchOpenHtmlComment === null) {
            p.dispatchOpenHtmlComment = { start: token.start, end: token.end };
          }
          return advanceAsText(p);
        case tokenizer_1.TokenType.HtmlDoctypeOpen:
          if (p.dispatchParseHtml)
            return p.parseHtmlDoctype();
          return advanceAsText(p);
        case tokenizer_1.TokenType.HtmlCommentClose:
          p.dispatchOpenHtmlComment = null;
          return advanceAsText(p);
        case tokenizer_1.TokenType.HtmlTagClose:
        case tokenizer_1.TokenType.HtmlSelfClose:
        case tokenizer_1.TokenType.HtmlEquals:
        case tokenizer_1.TokenType.HtmlQuoteOpen:
        case tokenizer_1.TokenType.HtmlQuoteClose:
          return advanceAsText(p);
        default:
          return (0, utils_1.assertNever)(token.type);
      }
    }
    function parseYamlFrontmatter(p) {
      const token = p.advance();
      const source = p.getSource();
      const raw = source.slice(token.start, token.end);
      const firstNewline = raw.indexOf("\n");
      const lastDashes = raw.lastIndexOf("---");
      const body = firstNewline !== -1 && lastDashes > firstNewline ? raw.slice(firstNewline + 1, lastDashes) : "";
      return (0, factories_1.makeYamlFrontmatter)(body, token.start, token.end, source);
    }
    function advanceAsText(p) {
      const token = p.advance();
      const source = p.getSource();
      return (0, factories_1.makeTextNode)(source.slice(token.start, token.end), token.start, token.end, source);
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/parser.js
var require_parser3 = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/parser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.finalizeBranch = exports.DocumentParser = void 0;
    var tokenizer_1 = require_tokenizer2();
    var base_1 = require_base();
    var factories_1 = require_factories();
    var tree_builder_1 = require_tree_builder();
    require_environment();
    var raw_body_1 = require_raw_body();
    var liquid_variable_output_1 = require_liquid_variable_output();
    var liquid_blocks_1 = require_liquid_blocks();
    var liquid_raw_1 = require_liquid_raw();
    var liquid_tags_1 = require_liquid_tags();
    var html_1 = require_html();
    var liquid_lines_1 = require_liquid_lines();
    var node_dispatch_1 = require_node_dispatch();
    var DocumentParser = class extends base_1.ParserBase {
      env;
      _parseHtml;
      _allowUnclosedHtml;
      _allowUnclosedDocumentNode;
      _pairDanglingCloseTags = false;
      _inAttributeContext = false;
      _inAttributeValueContext = false;
      _openHtmlComment = null;
      _opaqueHtmlComments;
      constructor(tokens, source, env, parseHtml, allowUnclosedDocumentNode = false, opaqueHtmlComments = false, rawBodyEnds) {
        super(tokens, source, env.usesBuiltinTags() ? void 0 : { rawTags: env, parseHtml }, rawBodyEnds);
        this.env = env;
        this._parseHtml = parseHtml;
        this._allowUnclosedHtml = allowUnclosedDocumentNode;
        this._allowUnclosedDocumentNode = allowUnclosedDocumentNode;
        this._opaqueHtmlComments = opaqueHtmlComments;
      }
      get rawParseHtml() {
        return this._parseHtml;
      }
      set rawParseHtml(v) {
        this._parseHtml = v;
      }
      get blockEnv() {
        return this.env;
      }
      get blockParseHtml() {
        return this._parseHtml;
      }
      get blockAllowUnclosedHtml() {
        return this._allowUnclosedHtml;
      }
      set blockAllowUnclosedHtml(v) {
        this._allowUnclosedHtml = v;
      }
      get blockAllowUnclosedDocumentNode() {
        return this._allowUnclosedDocumentNode;
      }
      get blockInAttributeContext() {
        return this._inAttributeContext;
      }
      get blockInAttributeValueContext() {
        return this._inAttributeValueContext;
      }
      set blockInAttributeValueContext(v) {
        this._inAttributeValueContext = v;
      }
      get htmlParseHtml() {
        return this._parseHtml;
      }
      set htmlParseHtml(v) {
        this._parseHtml = v;
      }
      get htmlOpenComment() {
        return this._openHtmlComment;
      }
      set htmlOpenComment(v) {
        this._openHtmlComment = v;
      }
      get htmlOpaqueComments() {
        return this._opaqueHtmlComments;
      }
      get htmlUsesBuiltinTags() {
        return this.env.usesBuiltinTags();
      }
      get htmlAllowUnclosedHtml() {
        return this._allowUnclosedHtml;
      }
      set htmlAllowUnclosedHtml(v) {
        this._allowUnclosedHtml = v;
      }
      get htmlPairDanglingCloseTags() {
        return this._pairDanglingCloseTags;
      }
      /** See `ASTBuildOptions.pairDanglingCloseTags`. Set before `parseDocument`. */
      set pairDanglingCloseTags(v) {
        this._pairDanglingCloseTags = v;
      }
      get htmlInAttributeContext() {
        return this._inAttributeContext;
      }
      set htmlInAttributeContext(v) {
        this._inAttributeContext = v;
      }
      get htmlInAttributeValueContext() {
        return this._inAttributeValueContext;
      }
      set htmlInAttributeValueContext(v) {
        this._inAttributeValueContext = v;
      }
      get lineEnv() {
        return this.env;
      }
      get lineParseHtml() {
        return this._parseHtml;
      }
      get lineAllowUnclosedDocumentNode() {
        return this._allowUnclosedDocumentNode;
      }
      get dispatchParseHtml() {
        return this._parseHtml;
      }
      get dispatchAllowUnclosedHtml() {
        return this._allowUnclosedHtml;
      }
      get dispatchOpenHtmlComment() {
        return this._openHtmlComment;
      }
      set dispatchOpenHtmlComment(v) {
        this._openHtmlComment = v;
      }
      tagForName(name) {
        return this.env.tagForName(name);
      }
      _rawBodyEndCache;
      _rawBodyEndCacheVersion = 0;
      rawBodyEndCache() {
        const version = this.env.tagRegistryVersion;
        if (!this._rawBodyEndCache || this._rawBodyEndCacheVersion !== version) {
          this._rawBodyEndCache = new raw_body_1.RawBodyEndCache(this.getSource());
          this._rawBodyEndCacheVersion = version;
        }
        return this._rawBodyEndCache;
      }
      // document := yamlFrontmatter? node*
      parseDocument() {
        const children = [];
        if (this.check(tokenizer_1.TokenType.YamlFrontmatter))
          children.push((0, node_dispatch_1.parseNode)(this));
        while (!this.isAtEnd())
          children.push(this.parseNodeInScope(children));
        this._openHtmlComment = null;
        return (0, factories_1.makeDocumentNode)((0, tree_builder_1.filterChildren)(tree_builder_1.ChildFilterMode.Syntactic, children, this.source), this.source);
      }
      parseNode() {
        return (0, node_dispatch_1.parseNode)(this);
      }
      /**
       * `parseNode` for a node whose earlier siblings are `scope`. Under
       * `pairDanglingCloseTags`, a close tag ending an element those siblings left
       * open in a conditional's branches is a dangling marker, not an orphan.
       */
      parseNodeInScope(scope) {
        if (this.check(tokenizer_1.TokenType.HtmlCloseTagOpen) && (0, html_1.closesBranchOpenedElement)(this, scope)) {
          return this.parseHtmlDanglingMarkerClose();
        }
        return this.parseNode();
      }
      parseLiquidTag() {
        return (0, liquid_tags_1.parseLiquidTag)(this);
      }
      parseLiquidVariableOutput() {
        return (0, liquid_variable_output_1.parseLiquidVariableOutput)(this);
      }
      peekTagName() {
        return (0, liquid_blocks_1.peekTagName)(this);
      }
      isBlockTerminator() {
        return (0, liquid_blocks_1.isBlockTerminator)(this);
      }
      consumeEndTag() {
        return (0, liquid_blocks_1.consumeEndTag)(this);
      }
      parseLiquidInRange(bodyStart, bodyEnd) {
        return (0, liquid_raw_1.parseLiquidInRange)(this, bodyStart, bodyEnd);
      }
      parseBranchAttributes() {
        return (0, html_1.parseBranchAttributesImpl)(this);
      }
      parseLiquidStatement(tagName, markupString, markupOffset, ctx) {
        return (0, liquid_lines_1.parseLiquidStatement)(this, tagName, markupString, markupOffset, ctx);
      }
      parseHtmlElement() {
        return (0, html_1.parseHtmlElement)(this);
      }
      parseHtmlComment() {
        return (0, html_1.parseHtmlComment)(this);
      }
      parseHtmlDoctype() {
        return (0, html_1.parseHtmlDoctype)(this);
      }
      parseOrphanedHtmlCloseTag() {
        return (0, html_1.parseOrphanedHtmlCloseTag)(this);
      }
      parseHtmlDanglingMarkerClose() {
        return (0, html_1.parseHtmlDanglingMarkerClose)(this);
      }
    };
    exports.DocumentParser = DocumentParser;
    var liquid_blocks_2 = require_liquid_blocks();
    Object.defineProperty(exports, "finalizeBranch", { enumerable: true, get: function() {
      return liquid_blocks_2.finalizeBranch;
    } });
  }
});

// node_modules/@shopify/liquid-html-parser/dist/ast.js
var require_ast = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/ast.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RawMarkupKinds = exports.LiquidLiteralValues = void 0;
    exports.isBranchedTag = isBranchedTag;
    exports.toLiquidAST = toLiquidAST;
    exports.toLiquidHtmlAST = toLiquidHtmlAST;
    exports.walk = walk;
    exports.isLiquidHtmlNode = isLiquidHtmlNode;
    var types_1 = require_types();
    var parser_1 = require_parser3();
    var tokenizer_1 = require_tokenizer2();
    var environment_1 = require_environment();
    exports.LiquidLiteralValues = {
      nil: null,
      null: null,
      true: true,
      false: false,
      blank: "",
      empty: ""
    };
    var RawMarkupKinds;
    (function(RawMarkupKinds2) {
      RawMarkupKinds2["css"] = "css";
      RawMarkupKinds2["html"] = "html";
      RawMarkupKinds2["javascript"] = "javascript";
      RawMarkupKinds2["json"] = "json";
      RawMarkupKinds2["markdown"] = "markdown";
      RawMarkupKinds2["typescript"] = "typescript";
      RawMarkupKinds2["text"] = "text";
    })(RawMarkupKinds || (exports.RawMarkupKinds = RawMarkupKinds = {}));
    function isBranchedTag(node) {
      return node.type === types_1.NodeTypes.LiquidTag && ["if", "for", "unless", "case"].includes(node.name);
    }
    function toLiquidAST(source, options = {
      allowUnclosedDocumentNode: true,
      mode: "tolerant"
    }) {
      const env = options.environment ?? environment_1.Environment.default();
      const tokenizeOptions = {
        rawTags: env,
        builtinRawTags: env.usesBuiltinTags(),
        parseHtml: false
      };
      const tokens = (0, tokenizer_1.tokenize)(source, tokenizeOptions);
      const parser = new parser_1.DocumentParser(tokens, source, env, false, options.allowUnclosedDocumentNode, false, tokenizeOptions.rawBodyEnds);
      return parser.parseDocument();
    }
    function toLiquidHtmlAST(source, options = {
      allowUnclosedDocumentNode: false,
      mode: "tolerant"
    }) {
      const env = options.environment ?? environment_1.Environment.default();
      const tokenizeOptions = {
        rawTags: env,
        builtinRawTags: env.usesBuiltinTags(),
        parseHtml: true
      };
      const tokens = (0, tokenizer_1.tokenize)(source, tokenizeOptions);
      const parser = new parser_1.DocumentParser(tokens, source, env, true, options.allowUnclosedDocumentNode, options.opaqueHtmlComments, tokenizeOptions.rawBodyEnds);
      parser.pairDanglingCloseTags = options.pairDanglingCloseTags ?? false;
      return parser.parseDocument();
    }
    function walk(ast, fn, parentNode) {
      for (const key of Object.keys(ast)) {
        if (types_1.nonTraversableProperties.has(key)) {
          continue;
        }
        const value = ast[key];
        if (Array.isArray(value)) {
          value.filter(isLiquidHtmlNode).forEach((node) => walk(node, fn, ast));
        } else if (isLiquidHtmlNode(value)) {
          walk(value, fn, ast);
        }
      }
      fn(ast, parentNode);
    }
    function isLiquidHtmlNode(value) {
      return value !== null && typeof value === "object" && "type" in value && types_1.NodeTypes.hasOwnProperty(value.type);
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/document/tolerant-parser.js
var require_tolerant_parser = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/document/tolerant-parser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TolerantDocumentParser = exports.RESYNC_TOKENS = void 0;
    exports.isResyncToken = isResyncToken;
    exports.tokenTypeName = tokenTypeName;
    exports.makeLiquidErrorNode = makeLiquidErrorNode;
    var parser_1 = require_parser3();
    var tokenizer_1 = require_tokenizer2();
    var types_1 = require_types();
    var errors_1 = require_errors();
    exports.RESYNC_TOKENS = /* @__PURE__ */ new Set([
      tokenizer_1.TokenType.LiquidTagOpen,
      tokenizer_1.TokenType.LiquidVariableOutputOpen,
      tokenizer_1.TokenType.HtmlTagOpen,
      tokenizer_1.TokenType.HtmlCloseTagOpen,
      tokenizer_1.TokenType.HtmlCommentOpen,
      tokenizer_1.TokenType.HtmlDoctypeOpen,
      tokenizer_1.TokenType.EndOfInput
    ]);
    function isResyncToken(type) {
      return exports.RESYNC_TOKENS.has(type);
    }
    function tokenTypeName(type) {
      return type;
    }
    function makeLiquidErrorNode(start, end, source, message, found) {
      return {
        type: types_1.NodeTypes.LiquidErrorNode,
        position: { start, end },
        source,
        message,
        found
      };
    }
    var TolerantDocumentParser = class extends parser_1.DocumentParser {
      /**
       * Marks this parse as tolerant so the markup-construction sites enable the
       * markup parser's tolerant recovery axis. Disjoint from lax.
       */
      isTolerant() {
        return true;
      }
      /*
       * Wraps the polymorphic node parse. On a LiquidHTMLASTParsingError it emits a
       * LiquidErrorNode covering the skipped region and resynchronizes onto the next
       * construct-open boundary, so parsing continues and one document can surface
       * several errors interleaved with the constructs it did recover. A forced
       * >=1-token advance before the resync scan makes every recovery strictly
       * advance the cursor, which guarantees the parseDocument loop terminates.
       * Foreign (non-parse) errors are rethrown untouched.
       */
      parseNode() {
        const startTok = this.peek();
        const startPos = this.getPosition();
        try {
          return super.parseNode();
        } catch (e) {
          if (!(e instanceof errors_1.LiquidHTMLASTParsingError))
            throw e;
          const source = this.getSource();
          const found = tokenTypeName(this.peek().type);
          if (this.getPosition() <= startPos)
            this.advance();
          while (!this.isAtEnd() && !this.isResyncPoint())
            this.advance();
          const end = this.peek().start;
          return makeLiquidErrorNode(startTok.start, end, source, e.message, found);
        }
      }
      isResyncPoint() {
        const type = this.peek().type;
        return isResyncToken(type) || type === tokenizer_1.TokenType.HtmlCommentClose && this.htmlOpenComment !== null;
      }
    };
    exports.TolerantDocumentParser = TolerantDocumentParser;
  }
});

// node_modules/@shopify/liquid-html-parser/dist/tolerant.js
var require_tolerant = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/tolerant.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.toTolerantLiquidAST = toTolerantLiquidAST;
    exports.toTolerantLiquidHtmlAST = toTolerantLiquidHtmlAST;
    exports.findErrorNodeAtOffset = findErrorNodeAtOffset;
    var ast_1 = require_ast();
    var tolerant_parser_1 = require_tolerant_parser();
    var tokenizer_1 = require_tokenizer2();
    var environment_1 = require_environment();
    var types_1 = require_types();
    function toTolerantLiquidAST(source, options = {
      allowUnclosedDocumentNode: true,
      mode: "tolerant"
    }) {
      const env = options.environment ?? environment_1.Environment.default();
      const tokenizeOptions = {
        rawTags: env,
        builtinRawTags: env.usesBuiltinTags(),
        parseHtml: false
      };
      const tokens = (0, tokenizer_1.tokenize)(source, tokenizeOptions);
      const parser = new tolerant_parser_1.TolerantDocumentParser(tokens, source, env, false, options.allowUnclosedDocumentNode, false, tokenizeOptions.rawBodyEnds);
      return parser.parseDocument();
    }
    function toTolerantLiquidHtmlAST(source, options = {
      allowUnclosedDocumentNode: true,
      mode: "tolerant"
    }) {
      const env = options.environment ?? environment_1.Environment.default();
      const tokenizeOptions = {
        rawTags: env,
        builtinRawTags: env.usesBuiltinTags(),
        parseHtml: true
      };
      const tokens = (0, tokenizer_1.tokenize)(source, tokenizeOptions);
      const parser = new tolerant_parser_1.TolerantDocumentParser(tokens, source, env, true, options.allowUnclosedDocumentNode, options.opaqueHtmlComments, tokenizeOptions.rawBodyEnds);
      return parser.parseDocument();
    }
    function findErrorNodeAtOffset(ast, offset) {
      const parentOf = /* @__PURE__ */ new Map();
      const candidates = [];
      (0, ast_1.walk)(ast, (node, parent) => {
        parentOf.set(node, parent);
        if (node.type === types_1.NodeTypes.LiquidErrorNode && offset >= node.position.start && offset <= node.position.end) {
          candidates.push(node);
        }
      });
      if (candidates.length === 0) {
        return null;
      }
      const ancestorsOf = (node) => {
        const chain = [];
        let cursor = parentOf.get(node);
        while (cursor !== void 0) {
          chain.push(cursor);
          cursor = parentOf.get(cursor);
        }
        return chain.reverse();
      };
      let best = candidates[0];
      let bestDepth = ancestorsOf(best).length;
      for (let i = 1; i < candidates.length; i++) {
        const depth = ancestorsOf(candidates[i]).length;
        if (depth > bestDepth) {
          best = candidates[i];
          bestDepth = depth;
        }
      }
      return { node: best, ancestors: ancestorsOf(best) };
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/conditional-comment.js
var require_conditional_comment = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/conditional-comment.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getConditionalComment = void 0;
    var commentRegex = /(<!--\[if[^\]]*]>)((.|\n)*)(<!\[endif\]-->)$/;
    var getConditionalComment = (comment) => {
      const matches = comment.match(commentRegex);
      if (matches) {
        return {
          startTag: matches[1],
          body: matches[2].trim(),
          endTag: matches[4]
        };
      }
    };
    exports.getConditionalComment = getConditionalComment;
  }
});

// node_modules/@shopify/liquid-html-parser/dist/lax-recover.js
var require_lax_recover = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/lax-recover.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LaxTagRecoveryError = void 0;
    exports.laxRecoverVariable = laxRecoverVariable;
    exports.laxRecoverTagMarkup = laxRecoverTagMarkup;
    exports.laxRecoverWhenValues = laxRecoverWhenValues;
    var parser_1 = require_parser();
    var tokenizer_1 = require_tokenizer();
    var index_1 = require_tags();
    var case_1 = require_case();
    var tag_definitions_1 = require_tag_definitions();
    var noopParser = {
      parseLiquidStatement(_tagName, _markupString, _startOffset, _ctx) {
        throw new Error("lax-recover: nested statement parsing is not supported during recovery");
      }
    };
    function laxRecoverVariable(rawMarkup, source, offset) {
      try {
        const tokens = (0, tokenizer_1.tokenizeMarkup)(rawMarkup, offset);
        const parser = new parser_1.MarkupParser(tokens, source, offset, offset + rawMarkup.length).enableLax();
        const variable = parser.liquidVariable();
        return variable;
      } catch {
        return void 0;
      }
    }
    function laxRecoverTagMarkup(tagName, markupString, source, offset, markupEnd) {
      const def = index_1.builtinTags[tagName];
      if (!def || def.kind !== tag_definitions_1.TagKind.Tag && def.kind !== tag_definitions_1.TagKind.Block) {
        throw new LaxTagRecoveryError(`Unknown tag '${tagName}'`);
      }
      if ((tagName === "increment" || tagName === "decrement") && markupString.trim() === "") {
        return void 0;
      }
      const tokens = (0, tokenizer_1.tokenizeMarkup)(markupString, offset);
      const parser = new parser_1.MarkupParser(tokens, source, offset, markupEnd).enableLax();
      return def.parse(tagName, parser, noopParser);
    }
    var LaxTagRecoveryError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "LaxTagRecoveryError";
      }
    };
    exports.LaxTagRecoveryError = LaxTagRecoveryError;
    function laxRecoverWhenValues(markupString, source, offset, markupEnd) {
      try {
        const tokens = (0, tokenizer_1.tokenizeMarkup)(markupString, offset);
        const parser = new parser_1.MarkupParser(tokens, source, offset, markupEnd).enableLax();
        return (0, case_1.whenBranchParse)("when", parser);
      } catch {
        return void 0;
      }
    }
  }
});

// node_modules/@shopify/liquid-html-parser/dist/index.js
var require_dist = __commonJS({
  "node_modules/@shopify/liquid-html-parser/dist/index.js"(exports) {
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
    exports.LaxTagRecoveryError = exports.laxRecoverWhenValues = exports.laxRecoverTagMarkup = exports.laxRecoverVariable = exports.builtinTags = exports.MarkupParser = exports.MarkupTokenType = exports.tokenizeMarkup = exports.TokenType = exports.tokenize = exports.getConditionalComment = exports.BLOCKS = exports.VOID_ELEMENTS = exports.RAW_TAGS = exports.TAGS_WITHOUT_MARKUP = exports.toTolerantLiquidHtmlAST = exports.toTolerantLiquidAST = exports.findErrorNodeAtOffset = void 0;
    __exportStar(require_ast(), exports);
    __exportStar(require_types(), exports);
    __exportStar(require_errors(), exports);
    var tolerant_1 = require_tolerant();
    Object.defineProperty(exports, "findErrorNodeAtOffset", { enumerable: true, get: function() {
      return tolerant_1.findErrorNodeAtOffset;
    } });
    Object.defineProperty(exports, "toTolerantLiquidAST", { enumerable: true, get: function() {
      return tolerant_1.toTolerantLiquidAST;
    } });
    Object.defineProperty(exports, "toTolerantLiquidHtmlAST", { enumerable: true, get: function() {
      return tolerant_1.toTolerantLiquidHtmlAST;
    } });
    var grammar_1 = require_grammar();
    Object.defineProperty(exports, "TAGS_WITHOUT_MARKUP", { enumerable: true, get: function() {
      return grammar_1.TAGS_WITHOUT_MARKUP;
    } });
    Object.defineProperty(exports, "RAW_TAGS", { enumerable: true, get: function() {
      return grammar_1.RAW_TAGS;
    } });
    Object.defineProperty(exports, "VOID_ELEMENTS", { enumerable: true, get: function() {
      return grammar_1.VOID_ELEMENTS;
    } });
    Object.defineProperty(exports, "BLOCKS", { enumerable: true, get: function() {
      return grammar_1.BLOCKS;
    } });
    var conditional_comment_1 = require_conditional_comment();
    Object.defineProperty(exports, "getConditionalComment", { enumerable: true, get: function() {
      return conditional_comment_1.getConditionalComment;
    } });
    var tokenizer_1 = require_tokenizer2();
    Object.defineProperty(exports, "tokenize", { enumerable: true, get: function() {
      return tokenizer_1.tokenize;
    } });
    Object.defineProperty(exports, "TokenType", { enumerable: true, get: function() {
      return tokenizer_1.TokenType;
    } });
    var tokenizer_2 = require_tokenizer();
    Object.defineProperty(exports, "tokenizeMarkup", { enumerable: true, get: function() {
      return tokenizer_2.tokenizeMarkup;
    } });
    Object.defineProperty(exports, "MarkupTokenType", { enumerable: true, get: function() {
      return tokenizer_2.MarkupTokenType;
    } });
    var parser_1 = require_parser();
    Object.defineProperty(exports, "MarkupParser", { enumerable: true, get: function() {
      return parser_1.MarkupParser;
    } });
    var index_1 = require_tags();
    Object.defineProperty(exports, "builtinTags", { enumerable: true, get: function() {
      return index_1.builtinTags;
    } });
    var lax_recover_1 = require_lax_recover();
    Object.defineProperty(exports, "laxRecoverVariable", { enumerable: true, get: function() {
      return lax_recover_1.laxRecoverVariable;
    } });
    Object.defineProperty(exports, "laxRecoverTagMarkup", { enumerable: true, get: function() {
      return lax_recover_1.laxRecoverTagMarkup;
    } });
    Object.defineProperty(exports, "laxRecoverWhenValues", { enumerable: true, get: function() {
      return lax_recover_1.laxRecoverWhenValues;
    } });
    Object.defineProperty(exports, "LaxTagRecoveryError", { enumerable: true, get: function() {
      return lax_recover_1.LaxTagRecoveryError;
    } });
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/utils.js
var require_utils2 = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.assertNever = assertNever;
    exports.locStart = locStart;
    exports.locEnd = locEnd;
    exports.deepGet = deepGet;
    exports.dropLast = dropLast;
    function assertNever(x) {
      throw new Error(`Unexpected object: ${x.type}`);
    }
    function locStart(node) {
      if (typeof node === "string")
        return -1;
      return node.position.start;
    }
    function locEnd(node) {
      if (typeof node === "string")
        return -1;
      return node.position.end;
    }
    function deepGet(path, obj) {
      return path.reduce((curr, k) => {
        if (curr && curr[k] !== void 0)
          return curr[k];
        return void 0;
      }, obj);
    }
    function dropLast(n, xs) {
      const result = [...xs];
      for (let i = 0; i < n; i++) {
        result.pop();
      }
      return result;
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/parser.js
var require_parser4 = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/parser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parsers = exports.liquidHtmlParser = exports.liquidHtmlLanguageName = exports.liquidHtmlAstFormat = void 0;
    exports.parse = parse;
    var liquid_html_parser_1 = require_dist();
    var utils_1 = require_utils2();
    function parse(text) {
      const ast = (0, liquid_html_parser_1.toTolerantLiquidHtmlAST)(text, { mode: "tolerant", allowUnclosedDocumentNode: false });
      (0, liquid_html_parser_1.walk)(ast, (node) => {
        if (node.type === liquid_html_parser_1.NodeTypes.LiquidErrorNode) {
          throw new liquid_html_parser_1.LiquidHTMLASTParsingError(node.message, text, node.position.start, node.position.end);
        }
      });
      return ast;
    }
    exports.liquidHtmlAstFormat = "liquid-html-ast";
    exports.liquidHtmlLanguageName = "liquid-html";
    exports.liquidHtmlParser = {
      parse,
      astFormat: exports.liquidHtmlAstFormat,
      locStart: utils_1.locStart,
      locEnd: utils_1.locEnd
    };
    exports.parsers = {
      [exports.liquidHtmlLanguageName]: exports.liquidHtmlParser
    };
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/types.js
var require_types2 = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/types.js"(exports) {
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
    exports.nonTraversableProperties = void 0;
    exports.isLiquidHtmlNode = isLiquidHtmlNode;
    var AST = __importStar(require_dist());
    function isLiquidHtmlNode(value) {
      return value !== null && typeof value === "object" && "type" in value && AST.NodeTypes.hasOwnProperty(value.type);
    }
    exports.nonTraversableProperties = /* @__PURE__ */ new Set([
      "parentNode",
      "prev",
      "next",
      "firstChild",
      "lastChild"
    ]);
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/embed.js
var require_embed = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/embed.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.embed3 = exports.embed2 = exports.ParserMap = void 0;
    var prettier_1 = require_prettier();
    var liquid_html_parser_1 = require_dist();
    var { builders: { dedentToRoot, indent, hardline } } = prettier_1.doc;
    exports.ParserMap = {
      [liquid_html_parser_1.RawMarkupKinds.css]: "css",
      [liquid_html_parser_1.RawMarkupKinds.html]: null,
      [liquid_html_parser_1.RawMarkupKinds.javascript]: "babel",
      [liquid_html_parser_1.RawMarkupKinds.json]: "json",
      [liquid_html_parser_1.RawMarkupKinds.markdown]: "markdown",
      [liquid_html_parser_1.RawMarkupKinds.typescript]: "typescript",
      [liquid_html_parser_1.RawMarkupKinds.text]: null
    };
    var embed2 = (path, _print, textToDoc, options) => {
      const node = path.getValue();
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.RawMarkup: {
          const parser = exports.ParserMap[node.kind];
          if (parser && node.value.trim() !== "") {
            const body = prettier_1.doc.utils.stripTrailingHardline(textToDoc(node.value, {
              ...options,
              singleQuote: options.embeddedSingleQuote,
              parser,
              __embeddedInHtml: true
            }));
            if (shouldIndentBody(node, options)) {
              return [indent([hardline, body]), hardline];
            } else {
              return [dedentToRoot([hardline, body]), hardline];
            }
          }
        }
        default:
          return null;
      }
    };
    exports.embed2 = embed2;
    var embed3 = (path, options) => {
      return (textToDoc) => {
        const node = path.node;
        switch (node.type) {
          case liquid_html_parser_1.NodeTypes.RawMarkup: {
            const parser = exports.ParserMap[node.kind];
            if (parser && node.value.trim() !== "") {
              return textToDoc(node.value, {
                ...options,
                singleQuote: options.embeddedSingleQuote,
                parser,
                __embeddedInHtml: true
              }).then((document) => {
                const body = prettier_1.doc.utils.stripTrailingHardline(document);
                if (shouldIndentBody(node, options)) {
                  return [indent([hardline, body]), hardline];
                } else {
                  return [dedentToRoot([hardline, body]), hardline];
                }
              });
            }
          }
          default:
            return void 0;
        }
      };
    };
    exports.embed3 = embed3;
    function shouldIndentBody(node, options) {
      const parentNode = node.parentNode;
      const shouldNotIndentBody = parentNode && parentNode.type === liquid_html_parser_1.NodeTypes.LiquidRawTag && parentNode.name === "schema" && !options.indentSchema;
      return node.kind !== liquid_html_parser_1.RawMarkupKinds.markdown && !shouldNotIndentBody;
    }
  }
});

// node_modules/html-styles/index.json
var require_html_styles = __commonJS({
  "node_modules/html-styles/index.json"(exports, module) {
    module.exports = [
      {
        selectorText: "[hidden], area, base, basefont, datalist, head, link, meta,\nnoembed, noframes, param, rp, script, source, style, template, track, title",
        type: "CSSStyleRule",
        style: {
          display: "none"
        }
      },
      {
        selectorText: "embed[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "inline",
          height: "0",
          width: "0"
        }
      },
      {
        selectorText: "input[type=hidden i]",
        type: "CSSStyleRule",
        style: {
          display: "none"
        }
      },
      {
        selectorText: "html, body",
        type: "CSSStyleRule",
        style: {
          display: "block"
        }
      },
      {
        selectorText: "address, blockquote, center, div, figure, figcaption, footer, form, header, hr,\nlegend, listing, main, p, plaintext, pre, xmp",
        type: "CSSStyleRule",
        style: {
          display: "block"
        }
      },
      {
        selectorText: "blockquote, figure, listing, p, plaintext, pre, xmp",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1em",
          "margin-block-end": "1em"
        }
      },
      {
        selectorText: "blockquote, figure",
        type: "CSSStyleRule",
        style: {
          "margin-inline-start": "40px",
          "margin-inline-end": "40px"
        }
      },
      {
        selectorText: "address",
        type: "CSSStyleRule",
        style: {
          "font-style": "italic"
        }
      },
      {
        selectorText: "listing, plaintext, pre, xmp",
        type: "CSSStyleRule",
        style: {
          "font-family": "monospace",
          "white-space": "pre"
        }
      },
      {
        selectorText: "dialog:not([open])",
        type: "CSSStyleRule",
        style: {
          display: "none"
        }
      },
      {
        selectorText: "dialog",
        type: "CSSStyleRule",
        style: {
          position: "absolute",
          left: "0",
          right: "0",
          width: "fit-content",
          height: "fit-content",
          margin: "auto",
          border: "solid",
          padding: "1em",
          background: "white",
          color: "black"
        }
      },
      {
        selectorText: "dialog::backdrop",
        type: "CSSStyleRule",
        style: {
          background: "rgba(0,0,0,0.1)"
        }
      },
      {
        selectorText: "slot",
        type: "CSSStyleRule",
        style: {
          display: "contents"
        }
      },
      {
        selectorText: "pre[wrap]",
        type: "CSSStyleRule",
        style: {
          "white-space": "pre-wrap"
        }
      },
      {
        selectorText: "form",
        type: "CSSStyleRule",
        style: {
          "margin-block-end": "1em"
        }
      },
      {
        selectorText: "cite, dfn, em, i, var",
        type: "CSSStyleRule",
        style: {
          "font-style": "italic"
        }
      },
      {
        selectorText: "b, strong",
        type: "CSSStyleRule",
        style: {
          "font-weight": "bolder"
        }
      },
      {
        selectorText: "code, kbd, samp, tt",
        type: "CSSStyleRule",
        style: {
          "font-family": "monospace"
        }
      },
      {
        selectorText: "big",
        type: "CSSStyleRule",
        style: {
          "font-size": "larger"
        }
      },
      {
        selectorText: "small",
        type: "CSSStyleRule",
        style: {
          "font-size": "smaller"
        }
      },
      {
        selectorText: "sub",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "sub"
        }
      },
      {
        selectorText: "sup",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "super"
        }
      },
      {
        selectorText: "sub, sup",
        type: "CSSStyleRule",
        style: {
          "line-height": "normal",
          "font-size": "smaller"
        }
      },
      {
        selectorText: "ruby",
        type: "CSSStyleRule",
        style: {
          display: "ruby"
        }
      },
      {
        selectorText: "rt",
        type: "CSSStyleRule",
        style: {
          display: "ruby-text"
        }
      },
      {
        selectorText: ":link",
        type: "CSSStyleRule",
        style: {
          color: "#0000EE"
        }
      },
      {
        selectorText: ":visited",
        type: "CSSStyleRule",
        style: {
          color: "#551A8B"
        }
      },
      {
        selectorText: ":link:active, :visited:active",
        type: "CSSStyleRule",
        style: {
          color: "#FF0000"
        }
      },
      {
        selectorText: ":link, :visited",
        type: "CSSStyleRule",
        style: {
          "text-decoration": "underline",
          cursor: "pointer"
        }
      },
      {
        selectorText: "a:link[rel~=help], a:visited[rel~=help],\narea:link[rel~=help], area:visited[rel~=help]",
        type: "CSSStyleRule",
        style: {
          cursor: "help"
        }
      },
      {
        selectorText: ":focus",
        type: "CSSStyleRule",
        style: {
          outline: "auto"
        }
      },
      {
        selectorText: "mark",
        type: "CSSStyleRule",
        style: {
          background: "yellow",
          color: "black"
        }
      },
      {
        selectorText: "abbr[title], acronym[title]",
        type: "CSSStyleRule",
        style: {
          "text-decoration": "dotted underline"
        }
      },
      {
        selectorText: "ins, u",
        type: "CSSStyleRule",
        style: {
          "text-decoration": "underline"
        }
      },
      {
        selectorText: "del, s, strike",
        type: "CSSStyleRule",
        style: {
          "text-decoration": "line-through"
        }
      },
      {
        selectorText: "blink",
        type: "CSSStyleRule",
        style: {
          "text-decoration": "blink"
        }
      },
      {
        selectorText: "q::before",
        type: "CSSStyleRule",
        style: {
          content: "open-quote"
        }
      },
      {
        selectorText: "q::after",
        type: "CSSStyleRule",
        style: {
          content: "close-quote"
        }
      },
      {
        selectorText: "br",
        type: "CSSStyleRule",
        style: {
          "display-outside": "newline"
        }
      },
      {
        selectorText: "nobr",
        type: "CSSStyleRule",
        style: {
          "white-space": "nowrap"
        }
      },
      {
        selectorText: "wbr",
        type: "CSSStyleRule",
        style: {
          "display-outside": "break-opportunity"
        }
      },
      {
        selectorText: "nobr wbr",
        type: "CSSStyleRule",
        style: {
          "white-space": "normal"
        }
      },
      {
        selectorText: "br[clear=left i]",
        type: "CSSStyleRule",
        style: {
          clear: "left"
        }
      },
      {
        selectorText: "br[clear=right i]",
        type: "CSSStyleRule",
        style: {
          clear: "right"
        }
      },
      {
        selectorText: "br[clear=all i], br[clear=both i]",
        type: "CSSStyleRule",
        style: {
          clear: "both"
        }
      },
      {
        selectorText: "[dir]:dir(ltr), bdi:dir(ltr), input[type=tel i]:dir(ltr)",
        type: "CSSStyleRule",
        style: {
          direction: "ltr"
        }
      },
      {
        selectorText: "[dir]:dir(rtl), bdi:dir(rtl)",
        type: "CSSStyleRule",
        style: {
          direction: "rtl"
        }
      },
      {
        selectorText: "address, blockquote, center, div, figure, figcaption, footer, form, header, hr,\nlegend, listing, main, p, plaintext, pre, summary, xmp, article, aside, h1, h2,\nh3, h4, h5, h6, hgroup, nav, section, table, caption, colgroup, col, thead,\ntbody, tfoot, tr, td, th, dir, dd, dl, dt, ol, ul, li, bdi, output,\n[dir=ltr i], [dir=rtl i], [dir=auto i]",
        type: "CSSStyleRule",
        style: {
          "unicode-bidi": "isolate"
        }
      },
      {
        selectorText: "bdo, bdo[dir]",
        type: "CSSStyleRule",
        style: {
          "unicode-bidi": "isolate-override"
        }
      },
      {
        selectorText: "input[dir=auto i][type=search i], input[dir=auto i][type=tel i], input[dir=auto i][type=url i], input[dir=auto i][type=email i], textarea[dir=auto i], pre[dir=auto i]",
        type: "CSSStyleRule",
        style: {
          "unicode-bidi": "plaintext"
        }
      },
      {
        selectorText: "address, blockquote, center, div, figure, figcaption, footer, form, header, hr,\nlegend, listing, main, p, plaintext, pre, summary, xmp, article, aside, h1, h2,\nh3, h4, h5, h6, hgroup, nav, section, table, caption, colgroup, col, thead,\ntbody, tfoot, tr, td, th, dir, dd, dl, dt, ol, ul, li, [dir=ltr i],\n[dir=rtl i], [dir=auto i], *|*",
        type: "CSSStyleRule",
        style: {
          "unicode-bidi": "bidi-override"
        }
      },
      {
        selectorText: "input:not([type=submit i]):not([type=reset i]):not([type=button i]),\ntextarea",
        type: "CSSStyleRule",
        style: {
          "unicode-bidi": "normal"
        }
      },
      {
        selectorText: "article, aside, h1, h2, h3, h4, h5, h6, hgroup, nav, section",
        type: "CSSStyleRule",
        style: {
          display: "block"
        }
      },
      {
        selectorText: "h1",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "0.67em",
          "margin-block-end": "0.67em",
          "font-size": "2.00em",
          "font-weight": "bold"
        }
      },
      {
        selectorText: "h2",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "0.83em",
          "margin-block-end": "0.83em",
          "font-size": "1.50em",
          "font-weight": "bold"
        }
      },
      {
        selectorText: "h3",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.00em",
          "margin-block-end": "1.00em",
          "font-size": "1.17em",
          "font-weight": "bold"
        }
      },
      {
        selectorText: "h4",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.33em",
          "margin-block-end": "1.33em",
          "font-size": "1.00em",
          "font-weight": "bold"
        }
      },
      {
        selectorText: "h5",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.67em",
          "margin-block-end": "1.67em",
          "font-size": "0.83em",
          "font-weight": "bold"
        }
      },
      {
        selectorText: "h6",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "2.33em",
          "margin-block-end": "2.33em",
          "font-size": "0.67em",
          "font-weight": "bold"
        }
      },
      {
        selectorText: "x h1",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "0.83em",
          "margin-block-end": "0.83em",
          "font-size": "1.50em"
        }
      },
      {
        selectorText: "x x h1",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.00em",
          "margin-block-end": "1.00em",
          "font-size": "1.17em"
        }
      },
      {
        selectorText: "x x x h1",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.33em",
          "margin-block-end": "1.33em",
          "font-size": "1.00em"
        }
      },
      {
        selectorText: "x x x x h1",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.67em",
          "margin-block-end": "1.67em",
          "font-size": "0.83em"
        }
      },
      {
        selectorText: "x x x x x h1",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "2.33em",
          "margin-block-end": "2.33em",
          "font-size": "0.67em"
        }
      },
      {
        selectorText: "x hgroup > h1 ~ h2",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.00em",
          "margin-block-end": "1.00em",
          "font-size": "1.17em"
        }
      },
      {
        selectorText: "x x hgroup > h1 ~ h2",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.33em",
          "margin-block-end": "1.33em",
          "font-size": "1.00em"
        }
      },
      {
        selectorText: "x x x hgroup > h1 ~ h2",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.67em",
          "margin-block-end": "1.67em",
          "font-size": "0.83em"
        }
      },
      {
        selectorText: "x x x x hgroup > h1 ~ h2",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "2.33em",
          "margin-block-end": "2.33em",
          "font-size": "0.67em"
        }
      },
      {
        selectorText: "x hgroup > h1 ~ h3",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.33em",
          "margin-block-end": "1.33em",
          "font-size": "1.00em"
        }
      },
      {
        selectorText: "x x hgroup > h1 ~ h3",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.67em",
          "margin-block-end": "1.67em",
          "font-size": "0.83em"
        }
      },
      {
        selectorText: "x x x hgroup > h1 ~ h3",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "2.33em",
          "margin-block-end": "2.33em",
          "font-size": "0.67em"
        }
      },
      {
        selectorText: "x hgroup > h1 ~ h4",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1.67em",
          "margin-block-end": "1.67em",
          "font-size": "0.83em"
        }
      },
      {
        selectorText: "x x hgroup > h1 ~ h4",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "2.33em",
          "margin-block-end": "2.33em",
          "font-size": "0.67em"
        }
      },
      {
        selectorText: "x hgroup > h1 ~ h5",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "2.33em",
          "margin-block-end": "2.33em",
          "font-size": "0.67em"
        }
      },
      {
        selectorText: "dir, dd, dl, dt, ol, ul",
        type: "CSSStyleRule",
        style: {
          display: "block"
        }
      },
      {
        selectorText: "li",
        type: "CSSStyleRule",
        style: {
          display: "list-item"
        }
      },
      {
        selectorText: "dir, dl, ol, ul",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "1em",
          "margin-block-end": "1em"
        }
      },
      {
        selectorText: "dir dir, dl dir, ol dir, ul dir, dir dl, dl dl, ol dl, ul dl, dir ol, dl ol, ol ol, ul ol, dir ul, dl ul, ol ul, ul ul",
        type: "CSSStyleRule",
        style: {
          "margin-block-start": "0",
          "margin-block-end": "0"
        }
      },
      {
        selectorText: "dd",
        type: "CSSStyleRule",
        style: {
          "margin-inline-start": "40px"
        }
      },
      {
        selectorText: "dir, ol, ul",
        type: "CSSStyleRule",
        style: {
          "padding-inline-start": "40px"
        }
      },
      {
        selectorText: "ol",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "decimal"
        }
      },
      {
        selectorText: "dir, ul",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "disc"
        }
      },
      {
        selectorText: "dir dir, ol dir, ul dir, dir ul, ol ul, ul ul",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "circle"
        }
      },
      {
        selectorText: "dir dir dir, ol dir dir, ul dir dir, dir ol dir, ol ol dir, ul ol dir, dir ul dir, ol ul dir, ul ul dir, dir dir ul, ol dir ul, ul dir ul, dir ol ul, ol ol ul, ul ol ul, dir ul ul, ol ul ul, ul ul ul",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "square"
        }
      },
      {
        selectorText: 'ol[type="1"], li[type="1"]',
        type: "CSSStyleRule",
        style: {
          "list-style-type": "decimal"
        }
      },
      {
        selectorText: "ol[type=a], li[type=a]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "lower-alpha"
        }
      },
      {
        selectorText: "ol[type=A], li[type=A]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "upper-alpha"
        }
      },
      {
        selectorText: "ol[type=i], li[type=i]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "lower-roman"
        }
      },
      {
        selectorText: "ol[type=I], li[type=I]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "upper-roman"
        }
      },
      {
        selectorText: "ul[type=none i], li[type=none i]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "none"
        }
      },
      {
        selectorText: "ul[type=disc i], li[type=disc i]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "disc"
        }
      },
      {
        selectorText: "ul[type=circle i], li[type=circle i]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "circle"
        }
      },
      {
        selectorText: "ul[type=square i], li[type=square i]",
        type: "CSSStyleRule",
        style: {
          "list-style-type": "square"
        }
      },
      {
        selectorText: "table",
        type: "CSSStyleRule",
        style: {
          display: "table"
        }
      },
      {
        selectorText: "caption",
        type: "CSSStyleRule",
        style: {
          display: "table-caption"
        }
      },
      {
        selectorText: "colgroup, colgroup[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "table-column-group"
        }
      },
      {
        selectorText: "col, col[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "table-column"
        }
      },
      {
        selectorText: "thead, thead[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "table-header-group"
        }
      },
      {
        selectorText: "tbody, tbody[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "table-row-group"
        }
      },
      {
        selectorText: "tfoot, tfoot[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "table-footer-group"
        }
      },
      {
        selectorText: "tr, tr[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "table-row"
        }
      },
      {
        selectorText: "td, th, td[hidden], th[hidden]",
        type: "CSSStyleRule",
        style: {
          display: "table-cell"
        }
      },
      {
        selectorText: "colgroup[hidden], col[hidden], thead[hidden], tbody[hidden],\ntfoot[hidden], tr[hidden], td[hidden], th[hidden]",
        type: "CSSStyleRule",
        style: {
          visibility: "collapse"
        }
      },
      {
        selectorText: "table",
        type: "CSSStyleRule",
        style: {
          "box-sizing": "border-box",
          "border-spacing": "2px",
          "border-collapse": "separate",
          "text-indent": "initial"
        }
      },
      {
        selectorText: "td, th",
        type: "CSSStyleRule",
        style: {
          padding: "1px"
        }
      },
      {
        selectorText: "th",
        type: "CSSStyleRule",
        style: {
          "font-weight": "bold"
        }
      },
      {
        selectorText: "caption",
        type: "CSSStyleRule",
        style: {
          "text-align": "center"
        }
      },
      {
        selectorText: "thead, tbody, tfoot, table > tr",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "middle"
        }
      },
      {
        selectorText: "tr, td, th",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "inherit"
        }
      },
      {
        selectorText: "table, td, th",
        type: "CSSStyleRule",
        style: {
          "border-color": "gray"
        }
      },
      {
        selectorText: "thead, tbody, tfoot, tr",
        type: "CSSStyleRule",
        style: {
          "border-color": "inherit"
        }
      },
      {
        selectorText: "table[rules=none i], table[rules=groups i], table[rules=rows i],\ntable[rules=cols i], table[rules=all i], table[frame=void i],\ntable[frame=above i], table[frame=below i], table[frame=hsides i],\ntable[frame=lhs i], table[frame=rhs i], table[frame=vsides i],\ntable[frame=box i], table[frame=border i],\ntable[rules=none i] > tr > td, table[rules=none i] > tr > th,\ntable[rules=groups i] > tr > td, table[rules=groups i] > tr > th,\ntable[rules=rows i] > tr > td, table[rules=rows i] > tr > th,\ntable[rules=cols i] > tr > td, table[rules=cols i] > tr > th,\ntable[rules=all i] > tr > td, table[rules=all i] > tr > th,\ntable[rules=none i] > thead > tr > td, table[rules=none i] > thead > tr > th,\ntable[rules=groups i] > thead > tr > td, table[rules=groups i] > thead > tr > th,\ntable[rules=rows i] > thead > tr > td, table[rules=rows i] > thead > tr > th,\ntable[rules=cols i] > thead > tr > td, table[rules=cols i] > thead > tr > th,\ntable[rules=all i] > thead > tr > td, table[rules=all i] > thead > tr > th,\ntable[rules=none i] > tbody > tr > td, table[rules=none i] > tbody > tr > th,\ntable[rules=groups i] > tbody > tr > td, table[rules=groups i] > tbody > tr > th,\ntable[rules=rows i] > tbody > tr > td, table[rules=rows i] > tbody > tr > th,\ntable[rules=cols i] > tbody > tr > td, table[rules=cols i] > tbody > tr > th,\ntable[rules=all i] > tbody > tr > td, table[rules=all i] > tbody > tr > th,\ntable[rules=none i] > tfoot > tr > td, table[rules=none i] > tfoot > tr > th,\ntable[rules=groups i] > tfoot > tr > td, table[rules=groups i] > tfoot > tr > th,\ntable[rules=rows i] > tfoot > tr > td, table[rules=rows i] > tfoot > tr > th,\ntable[rules=cols i] > tfoot > tr > td, table[rules=cols i] > tfoot > tr > th,\ntable[rules=all i] > tfoot > tr > td, table[rules=all i] > tfoot > tr > th",
        type: "CSSStyleRule",
        style: {
          "border-color": "black"
        }
      },
      {
        selectorText: "table[align=left i]",
        type: "CSSStyleRule",
        style: {
          float: "left"
        }
      },
      {
        selectorText: "table[align=right i]",
        type: "CSSStyleRule",
        style: {
          float: "right"
        }
      },
      {
        selectorText: "table[align=center i]",
        type: "CSSStyleRule",
        style: {
          "margin-inline-start": "auto",
          "margin-inline-end": "auto"
        }
      },
      {
        selectorText: "thead[align=absmiddle i], tbody[align=absmiddle i], tfoot[align=absmiddle i],\ntr[align=absmiddle i], td[align=absmiddle i], th[align=absmiddle i]",
        type: "CSSStyleRule",
        style: {
          "text-align": "center"
        }
      },
      {
        selectorText: "caption[align=bottom i]",
        type: "CSSStyleRule",
        style: {
          "caption-side": "bottom"
        }
      },
      {
        selectorText: "p[align=left i], h1[align=left i], h2[align=left i], h3[align=left i],\nh4[align=left i], h5[align=left i], h6[align=left i]",
        type: "CSSStyleRule",
        style: {
          "text-align": "left"
        }
      },
      {
        selectorText: "p[align=right i], h1[align=right i], h2[align=right i], h3[align=right i],\nh4[align=right i], h5[align=right i], h6[align=right i]",
        type: "CSSStyleRule",
        style: {
          "text-align": "right"
        }
      },
      {
        selectorText: "p[align=center i], h1[align=center i], h2[align=center i], h3[align=center i],\nh4[align=center i], h5[align=center i], h6[align=center i]",
        type: "CSSStyleRule",
        style: {
          "text-align": "center"
        }
      },
      {
        selectorText: "p[align=justify i], h1[align=justify i], h2[align=justify i], h3[align=justify i],\nh4[align=justify i], h5[align=justify i], h6[align=justify i]",
        type: "CSSStyleRule",
        style: {
          "text-align": "justify"
        }
      },
      {
        selectorText: "thead[valign=top i], tbody[valign=top i], tfoot[valign=top i],\ntr[valign=top i], td[valign=top i], th[valign=top i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "top"
        }
      },
      {
        selectorText: "thead[valign=middle i], tbody[valign=middle i], tfoot[valign=middle i],\ntr[valign=middle i], td[valign=middle i], th[valign=middle i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "middle"
        }
      },
      {
        selectorText: "thead[valign=bottom i], tbody[valign=bottom i], tfoot[valign=bottom i],\ntr[valign=bottom i], td[valign=bottom i], th[valign=bottom i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "bottom"
        }
      },
      {
        selectorText: "thead[valign=baseline i], tbody[valign=baseline i], tfoot[valign=baseline i],\ntr[valign=baseline i], td[valign=baseline i], th[valign=baseline i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "baseline"
        }
      },
      {
        selectorText: "td[nowrap], th[nowrap]",
        type: "CSSStyleRule",
        style: {
          "white-space": "nowrap"
        }
      },
      {
        selectorText: "table[rules=none i], table[rules=groups i], table[rules=rows i],\ntable[rules=cols i], table[rules=all i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "hidden",
          "border-collapse": "collapse"
        }
      },
      {
        selectorText: "table[border]",
        type: "CSSStyleRule",
        style: {
          "border-style": "outset"
        }
      },
      {
        selectorText: "table[frame=void i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "hidden"
        }
      },
      {
        selectorText: "table[frame=above i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "outset hidden hidden hidden"
        }
      },
      {
        selectorText: "table[frame=below i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "hidden hidden outset hidden"
        }
      },
      {
        selectorText: "table[frame=hsides i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "outset hidden outset hidden"
        }
      },
      {
        selectorText: "table[frame=lhs i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "hidden hidden hidden outset"
        }
      },
      {
        selectorText: "table[frame=rhs i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "hidden outset hidden hidden"
        }
      },
      {
        selectorText: "table[frame=vsides i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "hidden outset"
        }
      },
      {
        selectorText: "table[frame=box i], table[frame=border i]",
        type: "CSSStyleRule",
        style: {
          "border-style": "outset"
        }
      },
      {
        selectorText: "table[border] > tr > td, table[border] > tr > th,\ntable[border] > thead > tr > td, table[border] > thead > tr > th,\ntable[border] > tbody > tr > td, table[border] > tbody > tr > th,\ntable[border] > tfoot > tr > td, table[border] > tfoot > tr > th",
        type: "CSSStyleRule",
        style: {
          "border-width": "1px",
          "border-style": "inset"
        }
      },
      {
        selectorText: "table[rules=none i] > tr > td, table[rules=none i] > tr > th,\ntable[rules=none i] > thead > tr > td, table[rules=none i] > thead > tr > th,\ntable[rules=none i] > tbody > tr > td, table[rules=none i] > tbody > tr > th,\ntable[rules=none i] > tfoot > tr > td, table[rules=none i] > tfoot > tr > th,\ntable[rules=groups i] > tr > td, table[rules=groups i] > tr > th,\ntable[rules=groups i] > thead > tr > td, table[rules=groups i] > thead > tr > th,\ntable[rules=groups i] > tbody > tr > td, table[rules=groups i] > tbody > tr > th,\ntable[rules=groups i] > tfoot > tr > td, table[rules=groups i] > tfoot > tr > th,\ntable[rules=rows i] > tr > td, table[rules=rows i] > tr > th,\ntable[rules=rows i] > thead > tr > td, table[rules=rows i] > thead > tr > th,\ntable[rules=rows i] > tbody > tr > td, table[rules=rows i] > tbody > tr > th,\ntable[rules=rows i] > tfoot > tr > td, table[rules=rows i] > tfoot > tr > th",
        type: "CSSStyleRule",
        style: {
          "border-width": "1px",
          "border-style": "none"
        }
      },
      {
        selectorText: "table[rules=cols i] > tr > td, table[rules=cols i] > tr > th,\ntable[rules=cols i] > thead > tr > td, table[rules=cols i] > thead > tr > th,\ntable[rules=cols i] > tbody > tr > td, table[rules=cols i] > tbody > tr > th,\ntable[rules=cols i] > tfoot > tr > td, table[rules=cols i] > tfoot > tr > th",
        type: "CSSStyleRule",
        style: {
          "border-width": "1px",
          "block-start-style": "none",
          "border-inline-end-style": "solid",
          "border-block-end-style": "none",
          "border-inline-start-style": "solid"
        }
      },
      {
        selectorText: "table[rules=all i] > tr > td, table[rules=all i] > tr > th,\ntable[rules=all i] > thead > tr > td, table[rules=all i] > thead > tr > th,\ntable[rules=all i] > tbody > tr > td, table[rules=all i] > tbody > tr > th,\ntable[rules=all i] > tfoot > tr > td, table[rules=all i] > tfoot > tr > th",
        type: "CSSStyleRule",
        style: {
          "border-width": "1px",
          "border-style": "solid"
        }
      },
      {
        selectorText: "table[rules=groups i] > colgroup",
        type: "CSSStyleRule",
        style: {
          "border-inline-start-width": "1px",
          "border-inline-start-style": "solid",
          "border-inline-end-width": "1px",
          "border-inline-end-style": "solid"
        }
      },
      {
        selectorText: "table[rules=groups i] > thead,\ntable[rules=groups i] > tbody,\ntable[rules=groups i] > tfoot",
        type: "CSSStyleRule",
        style: {
          "border-block-start-width": "1px",
          "border-block-start-style": "solid",
          "border-block-end-width": "1px",
          "border-block-end-style": "solid"
        }
      },
      {
        selectorText: "table[rules=rows i] > tr, table[rules=rows i] > thead > tr,\ntable[rules=rows i] > tbody > tr, table[rules=rows i] > tfoot > tr",
        type: "CSSStyleRule",
        style: {
          "border-block-start-width": "1px",
          "border-block-start-style": "solid",
          "border-block-end-width": "1px",
          "border-block-end-style": "solid"
        }
      },
      {
        selectorText: "table",
        type: "CSSStyleRule",
        style: {
          "font-weight": "initial",
          "font-style": "initial",
          "font-variant": "initial",
          "font-size": "initial",
          "line-height": "initial",
          "white-space": "initial",
          "text-align": "initial"
        }
      },
      {
        selectorText: "table > form, thead > form, tbody > form, tfoot > form, tr > form",
        type: "CSSStyleRule",
        style: {
          display: "none"
        }
      },
      {
        selectorText: "input, select, option, optgroup, button, textarea",
        type: "CSSStyleRule",
        style: {
          "text-indent": "initial"
        }
      },
      {
        selectorText: "input[type=radio i], input[type=checkbox i], input[type=reset i], input[type=button i], input[type=submit i], input[type=search i], select, button",
        type: "CSSStyleRule",
        style: {
          "box-sizing": "border-box"
        }
      },
      {
        selectorText: "textarea",
        type: "CSSStyleRule",
        style: {
          "white-space": "pre-wrap"
        }
      },
      {
        selectorText: "input:not([type=image i]), textarea",
        type: "CSSStyleRule",
        style: {
          "box-sizing": "border-box"
        }
      },
      {
        selectorText: "hr",
        type: "CSSStyleRule",
        style: {
          color: "gray",
          "border-style": "inset",
          "border-width": "1px",
          "margin-block-start": "0.5em",
          "margin-inline-end": "auto",
          "margin-block-end": "0.5em",
          "margin-inline-start": "auto"
        }
      },
      {
        selectorText: "hr[align=left i]",
        type: "CSSStyleRule",
        style: {
          "margin-left": "0",
          "margin-right": "auto"
        }
      },
      {
        selectorText: "hr[align=right i]",
        type: "CSSStyleRule",
        style: {
          "margin-left": "auto",
          "margin-right": "0"
        }
      },
      {
        selectorText: "hr[align=center i]",
        type: "CSSStyleRule",
        style: {
          "margin-left": "auto",
          "margin-right": "auto"
        }
      },
      {
        selectorText: "hr[color], hr[noshade]",
        type: "CSSStyleRule",
        style: {
          "border-style": "solid"
        }
      },
      {
        selectorText: "fieldset",
        type: "CSSStyleRule",
        style: {
          display: "block",
          "margin-inline-start": "2px",
          "margin-inline-end": "2px",
          border: "groove 2px ThreeDFace",
          "padding-block-start": "0.35em",
          "padding-inline-end": "0.625em",
          "padding-block-end": "0.75em",
          "padding-inline-start": "0.625em",
          "min-width": "min-content"
        }
      },
      {
        selectorText: "legend",
        type: "CSSStyleRule",
        style: {
          "padding-inline-start": "2px",
          "padding-inline-end": "2px"
        }
      },
      {
        selectorText: "iframe",
        type: "CSSStyleRule",
        style: {
          border: "2px inset"
        }
      },
      {
        selectorText: "video",
        type: "CSSStyleRule",
        style: {
          "object-fit": "contain"
        }
      },
      {
        selectorText: "img[align=left i]",
        type: "CSSStyleRule",
        style: {
          "margin-right": "3px"
        }
      },
      {
        selectorText: "img[align=right i]",
        type: "CSSStyleRule",
        style: {
          "margin-left": "3px"
        }
      },
      {
        selectorText: 'iframe[frameborder="0"], iframe[frameborder=no i]',
        type: "CSSStyleRule",
        style: {
          border: "none"
        }
      },
      {
        selectorText: "applet[align=left i], embed[align=left i], iframe[align=left i],\nimg[align=left i], input[type=image i][align=left i], object[align=left i]",
        type: "CSSStyleRule",
        style: {
          float: "left"
        }
      },
      {
        selectorText: "applet[align=right i], embed[align=right i], iframe[align=right i],\nimg[align=right i], input[type=image i][align=right i], object[align=right i]",
        type: "CSSStyleRule",
        style: {
          float: "right"
        }
      },
      {
        selectorText: "applet[align=top i], embed[align=top i], iframe[align=top i],\nimg[align=top i], input[type=image i][align=top i], object[align=top i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "top"
        }
      },
      {
        selectorText: "applet[align=baseline i], embed[align=baseline i], iframe[align=baseline i],\nimg[align=baseline i], input[type=image i][align=baseline i], object[align=baseline i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "baseline"
        }
      },
      {
        selectorText: "applet[align=texttop i], embed[align=texttop i], iframe[align=texttop i],\nimg[align=texttop i], input[type=image i][align=texttop i], object[align=texttop i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "text-top"
        }
      },
      {
        selectorText: "applet[align=absmiddle i], embed[align=absmiddle i], iframe[align=absmiddle i],\nimg[align=absmiddle i], input[type=image i][align=absmiddle i], object[align=absmiddle i],\napplet[align=abscenter i], embed[align=abscenter i], iframe[align=abscenter i],\nimg[align=abscenter i], input[type=image i][align=abscenter i], object[align=abscenter i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "middle"
        }
      },
      {
        selectorText: "applet[align=bottom i], embed[align=bottom i], iframe[align=bottom i],\nimg[align=bottom i], input[type=image i][align=bottom i],\nobject[align=bottom i]",
        type: "CSSStyleRule",
        style: {
          "vertical-align": "bottom"
        }
      },
      {
        selectorText: "textarea",
        type: "CSSStyleRule",
        style: {
          "white-space": "pre-wrap"
        }
      }
    ];
  }
});

// node_modules/html-styles/index.js
var require_html_styles2 = __commonJS({
  "node_modules/html-styles/index.js"(exports, module) {
    module.exports = require_html_styles();
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/constants.evaluate.js
var require_constants_evaluate = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/constants.evaluate.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CSS_WHITE_SPACE_LIQUID_TAGS = exports.CSS_WHITE_SPACE_DEFAULT = exports.CSS_WHITE_SPACE_TAGS = exports.CSS_DISPLAY_DEFAULT = exports.CSS_DISPLAY_LIQUID_DEFAULT = exports.CSS_DISPLAY_LIQUID_TAGS = exports.CSS_DISPLAY_TAGS = void 0;
    var htmlStyles = require_html_styles2();
    var getCssStyleTags = (property) => Object.fromEntries(htmlStyles.filter((htmlStyle) => htmlStyle.style[property]).flatMap((htmlStyle) => htmlStyle.selectorText.split(",").map((selector) => selector.trim()).filter((selector) => /^[\dA-Za-z]+$/.test(selector)).map((tagName) => [tagName, htmlStyle.style[property]])));
    exports.CSS_DISPLAY_TAGS = {
      ...getCssStyleTags("display"),
      // TODO: send PR to upstream
      button: "inline-block",
      // special cases for some css display=none elements
      template: "inline",
      source: "block",
      track: "block",
      script: "block",
      param: "block",
      // `noscript` is inline
      // noscript: "inline",
      // there's no css display for these elements but they behave these ways
      details: "block",
      summary: "block",
      dialog: "block",
      meter: "inline-block",
      progress: "inline-block",
      object: "inline-block",
      video: "inline-block",
      audio: "inline-block",
      select: "inline-block",
      option: "block",
      optgroup: "block"
    };
    exports.CSS_DISPLAY_LIQUID_TAGS = {
      // control flow tags
      if: "inline",
      unless: "inline",
      else: "inline",
      elsif: "inline",
      case: "inline",
      when: "inline",
      // iteration tags,
      for: "inline",
      cycle: "inline",
      tablerow: "block",
      break: "none",
      continue: "none",
      // theme tags
      comment: "none",
      echo: "inline",
      form: "block",
      layout: "none",
      liquid: "inline",
      paginate: "inline",
      raw: "inline",
      render: "inline",
      include: "inline",
      section: "block",
      style: "none",
      // variable tags
      assign: "none",
      capture: "inline",
      increment: "inline",
      decrement: "inline"
    };
    exports.CSS_DISPLAY_LIQUID_DEFAULT = "inline";
    exports.CSS_DISPLAY_DEFAULT = "inline";
    exports.CSS_WHITE_SPACE_TAGS = getCssStyleTags("white-space");
    exports.CSS_WHITE_SPACE_DEFAULT = "normal";
    exports.CSS_WHITE_SPACE_LIQUID_TAGS = {
      capture: "pre",
      raw: "pre"
    };
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-css-properties.js
var require_augment_with_css_properties = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-css-properties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.augmentWithCSSProperties = void 0;
    var liquid_html_parser_1 = require_dist();
    var constants_evaluate_1 = require_constants_evaluate();
    var utils_1 = require_utils2();
    function getCssDisplayFromComment(body) {
      return body.match(/^\s*display:\s*([a-z]+)\s*$/)?.[1];
    }
    function getCssWhitespaceFromComment(body) {
      return body.match(/^\s*white-?space:\s*([a-z]+)\s*$/)?.[1];
    }
    function getCssDisplay(node, options) {
      if (node.prev && node.prev.type === liquid_html_parser_1.NodeTypes.HtmlComment) {
        const cssDisplay = getCssDisplayFromComment(node.prev.body);
        if (cssDisplay) {
          return cssDisplay;
        }
      }
      if (node.prev && node.prev.type === liquid_html_parser_1.NodeTypes.LiquidTag && node.prev.name === "#") {
        const cssDisplay = getCssDisplayFromComment(node.prev.markup);
        if (cssDisplay) {
          return cssDisplay;
        }
      }
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.HtmlElement:
        case liquid_html_parser_1.NodeTypes.HtmlDanglingMarkerClose:
        case liquid_html_parser_1.NodeTypes.HtmlSelfClosingElement: {
          switch (options.htmlWhitespaceSensitivity) {
            case "strict":
              return "inline";
            case "ignore":
              return "block";
            default: {
              return node.name.length === 1 && node.name[0].type === liquid_html_parser_1.NodeTypes.TextNode && constants_evaluate_1.CSS_DISPLAY_TAGS[node.name[0].value] || constants_evaluate_1.CSS_DISPLAY_DEFAULT;
            }
          }
        }
        case liquid_html_parser_1.NodeTypes.HtmlVoidElement:
        case liquid_html_parser_1.NodeTypes.HtmlRawNode: {
          switch (options.htmlWhitespaceSensitivity) {
            case "strict":
              return "inline";
            case "ignore":
              return "block";
            default: {
              return constants_evaluate_1.CSS_DISPLAY_TAGS[node.name] || constants_evaluate_1.CSS_DISPLAY_DEFAULT;
            }
          }
        }
        case liquid_html_parser_1.NodeTypes.RawMarkup:
        case liquid_html_parser_1.NodeTypes.TextNode:
          return "inline";
        case liquid_html_parser_1.NodeTypes.LiquidTag:
        case liquid_html_parser_1.NodeTypes.LiquidRawTag:
          switch (options.htmlWhitespaceSensitivity) {
            case "strict":
              return "inline";
            case "ignore":
              return "block";
            default: {
              return constants_evaluate_1.CSS_DISPLAY_LIQUID_TAGS[node.name] || constants_evaluate_1.CSS_DISPLAY_LIQUID_DEFAULT;
            }
          }
        case liquid_html_parser_1.NodeTypes.LiquidBranch:
        case liquid_html_parser_1.NodeTypes.LiquidVariableOutput:
          return "inline";
        case liquid_html_parser_1.NodeTypes.AttrDoubleQuoted:
        case liquid_html_parser_1.NodeTypes.AttrSingleQuoted:
        case liquid_html_parser_1.NodeTypes.AttrUnquoted:
        case liquid_html_parser_1.NodeTypes.AttrEmpty:
          return "inline";
        case liquid_html_parser_1.NodeTypes.HtmlDoctype:
        case liquid_html_parser_1.NodeTypes.HtmlComment:
          return "block";
        case liquid_html_parser_1.NodeTypes.Document:
          return "block";
        case liquid_html_parser_1.NodeTypes.YAMLFrontmatter:
          return "block";
        case liquid_html_parser_1.NodeTypes.LiquidVariable:
        case liquid_html_parser_1.NodeTypes.LiquidFilter:
        case liquid_html_parser_1.NodeTypes.NamedArgument:
        case liquid_html_parser_1.NodeTypes.LiquidLiteral:
        case liquid_html_parser_1.NodeTypes.BooleanExpression:
        case liquid_html_parser_1.NodeTypes.String:
        case liquid_html_parser_1.NodeTypes.Number:
        case liquid_html_parser_1.NodeTypes.Range:
        case liquid_html_parser_1.NodeTypes.VariableLookup:
        case liquid_html_parser_1.NodeTypes.AssignMarkup:
        case liquid_html_parser_1.NodeTypes.BlockMarkup:
        case liquid_html_parser_1.NodeTypes.SectionMarkup:
        case liquid_html_parser_1.NodeTypes.CycleMarkup:
        case liquid_html_parser_1.NodeTypes.ContentForMarkup:
        case liquid_html_parser_1.NodeTypes.ForMarkup:
        case liquid_html_parser_1.NodeTypes.PaginateMarkup:
        case liquid_html_parser_1.NodeTypes.RenderMarkup:
        case liquid_html_parser_1.NodeTypes.RenderVariableExpression:
        case liquid_html_parser_1.NodeTypes.RenderAliasExpression:
        case liquid_html_parser_1.NodeTypes.LogicalExpression:
        case liquid_html_parser_1.NodeTypes.Comparison:
        case liquid_html_parser_1.NodeTypes.LiquidDocParamNode:
        case liquid_html_parser_1.NodeTypes.LiquidDocExampleNode:
        case liquid_html_parser_1.NodeTypes.LiquidDocDescriptionNode:
        case liquid_html_parser_1.NodeTypes.LiquidDocPromptNode:
        case liquid_html_parser_1.NodeTypes.LiquidErrorNode:
          return "should not be relevant";
        default:
          return (0, utils_1.assertNever)(node);
      }
    }
    function getNodeCssStyleWhiteSpace(node, options) {
      if (node.prev && node.prev.type === liquid_html_parser_1.NodeTypes.HtmlComment) {
        const whitespace = getCssWhitespaceFromComment(node.prev.body);
        if (whitespace) {
          return whitespace;
        }
      }
      if (node.prev && node.prev.type === liquid_html_parser_1.NodeTypes.LiquidTag && node.prev.name === "#") {
        const whitespace = getCssWhitespaceFromComment(node.prev.markup);
        if (whitespace) {
          return whitespace;
        }
      }
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.HtmlElement:
        case liquid_html_parser_1.NodeTypes.HtmlDanglingMarkerClose:
        case liquid_html_parser_1.NodeTypes.HtmlSelfClosingElement: {
          return node.name.length === 1 && node.name[0].type === liquid_html_parser_1.NodeTypes.TextNode && constants_evaluate_1.CSS_WHITE_SPACE_TAGS[node.name[0].value] || constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
        }
        case liquid_html_parser_1.NodeTypes.HtmlVoidElement:
        case liquid_html_parser_1.NodeTypes.HtmlRawNode: {
          return constants_evaluate_1.CSS_WHITE_SPACE_TAGS[node.name] || constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
        }
        case liquid_html_parser_1.NodeTypes.TextNode:
          return constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
        case liquid_html_parser_1.NodeTypes.RawMarkup:
        case liquid_html_parser_1.NodeTypes.YAMLFrontmatter:
        case liquid_html_parser_1.NodeTypes.LiquidRawTag:
          return "pre";
        case liquid_html_parser_1.NodeTypes.LiquidTag:
          switch (node.name) {
            case "capture": {
              switch (options.captureWhitespaceSensitivity) {
                case "strict":
                  return "pre";
                case "ignore":
                  return "normal";
                default: {
                  throw (0, utils_1.assertNever)(options.captureWhitespaceSensitivity);
                }
              }
            }
            default: {
              return constants_evaluate_1.CSS_WHITE_SPACE_LIQUID_TAGS[node.name] || constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
            }
          }
        case liquid_html_parser_1.NodeTypes.LiquidBranch:
        case liquid_html_parser_1.NodeTypes.LiquidVariableOutput:
          return constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
        case liquid_html_parser_1.NodeTypes.AttrDoubleQuoted:
        case liquid_html_parser_1.NodeTypes.AttrSingleQuoted:
        case liquid_html_parser_1.NodeTypes.AttrUnquoted:
        case liquid_html_parser_1.NodeTypes.AttrEmpty:
          return constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
        case liquid_html_parser_1.NodeTypes.HtmlDoctype:
        case liquid_html_parser_1.NodeTypes.HtmlComment:
          return constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
        case liquid_html_parser_1.NodeTypes.Document:
          return constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
        case liquid_html_parser_1.NodeTypes.LiquidVariable:
        case liquid_html_parser_1.NodeTypes.LiquidFilter:
        case liquid_html_parser_1.NodeTypes.NamedArgument:
        case liquid_html_parser_1.NodeTypes.LiquidLiteral:
        case liquid_html_parser_1.NodeTypes.BooleanExpression:
        case liquid_html_parser_1.NodeTypes.String:
        case liquid_html_parser_1.NodeTypes.Number:
        case liquid_html_parser_1.NodeTypes.Range:
        case liquid_html_parser_1.NodeTypes.VariableLookup:
        case liquid_html_parser_1.NodeTypes.AssignMarkup:
        case liquid_html_parser_1.NodeTypes.BlockMarkup:
        case liquid_html_parser_1.NodeTypes.SectionMarkup:
        case liquid_html_parser_1.NodeTypes.CycleMarkup:
        case liquid_html_parser_1.NodeTypes.ContentForMarkup:
        case liquid_html_parser_1.NodeTypes.ForMarkup:
        case liquid_html_parser_1.NodeTypes.PaginateMarkup:
        case liquid_html_parser_1.NodeTypes.RenderMarkup:
        case liquid_html_parser_1.NodeTypes.RenderVariableExpression:
        case liquid_html_parser_1.NodeTypes.RenderAliasExpression:
        case liquid_html_parser_1.NodeTypes.LogicalExpression:
        case liquid_html_parser_1.NodeTypes.Comparison:
        case liquid_html_parser_1.NodeTypes.LiquidDocParamNode:
        case liquid_html_parser_1.NodeTypes.LiquidDocExampleNode:
        case liquid_html_parser_1.NodeTypes.LiquidDocDescriptionNode:
        case liquid_html_parser_1.NodeTypes.LiquidDocPromptNode:
        case liquid_html_parser_1.NodeTypes.LiquidErrorNode:
          return "should not be relevant";
        default:
          return (0, utils_1.assertNever)(node);
      }
    }
    var augmentWithCSSProperties = (options, node) => {
      const augmentations = {
        cssDisplay: getCssDisplay(node, options),
        cssWhitespace: getNodeCssStyleWhiteSpace(node, options)
      };
      Object.assign(node, augmentations);
    };
    exports.augmentWithCSSProperties = augmentWithCSSProperties;
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-parent.js
var require_augment_with_parent = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-parent.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.augmentWithParent = void 0;
    var augmentWithParent = (_options, node, parentNode) => {
      const augmentations = {
        parentNode
      };
      Object.assign(node, augmentations);
      Object.defineProperty(node, "_rawSource", {
        get() {
          return this.source.slice(this.position.start, this.position.end);
        }
      });
    };
    exports.augmentWithParent = augmentWithParent;
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-siblings.js
var require_augment_with_siblings = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-siblings.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.augmentWithSiblings = void 0;
    exports.prev = prev;
    exports.next = next;
    var types_1 = require_types2();
    function prev(node) {
      if (!node.parentNode)
        return;
      const collection = parentCollection(node);
      return collection[collection.indexOf(node) - 1];
    }
    function next(node) {
      if (!node.parentNode)
        return;
      const collection = parentCollection(node);
      return collection[collection.indexOf(node) + 1];
    }
    function parentCollection(node) {
      if (!node.parentNode) {
        return [];
      }
      for (const key of Object.keys(node.parentNode)) {
        const parentValue = node.parentNode[key];
        if (Array.isArray(parentValue)) {
          if (parentValue.indexOf(node) !== -1) {
            return parentValue;
          }
        }
        if ((0, types_1.isLiquidHtmlNode)(parentValue) && parentValue === node) {
          return [];
        }
      }
      throw new Error("Could not find parent collection of node");
    }
    var augmentWithSiblings = (_options, node) => {
      const augmentations = {
        next: next(node),
        prev: prev(node)
      };
      Object.assign(node, augmentations);
    };
    exports.augmentWithSiblings = augmentWithSiblings;
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/array.js
var require_array = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/array.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.last = last;
    exports.first = first;
    exports.intersperse = intersperse;
    exports.isEmpty = isEmpty;
    function last(x) {
      return x[x.length - 1];
    }
    function first(x) {
      return x[0];
    }
    function intersperse(array, delim) {
      return array.flatMap((val) => [delim, val]).slice(1);
    }
    function isEmpty(col) {
      return col.length === 0;
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/string.js
var require_string = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/string.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.trimEnd = exports.trim = void 0;
    exports.isWhitespace = isWhitespace;
    exports.bodyLines = bodyLines;
    exports.markupLines = markupLines;
    exports.reindent = reindent;
    exports.originallyHadLineBreaks = originallyHadLineBreaks;
    exports.hasLineBreakInRange = hasLineBreakInRange;
    exports.hasMoreThanOneNewLineBetweenNodes = hasMoreThanOneNewLineBetweenNodes;
    function isWhitespace(source, loc) {
      if (loc < 0 || loc >= source.length)
        return false;
      return !!source[loc].match(/\s/);
    }
    var trim = (x) => x.trim();
    exports.trim = trim;
    var trimEnd = (x) => x.trimEnd();
    exports.trimEnd = trimEnd;
    function bodyLines(str) {
      return str.replace(/^(?: |\t)*(\r?\n)*|\s*$/g, "").split(/\r?\n/);
    }
    function markupLines(markup) {
      return markup.trim().split("\n");
    }
    function reindent(lines, skipFirst = false) {
      const minIndentLevel = lines.filter((_, i) => skipFirst ? i > 0 : true).filter((line) => line.trim().length > 0).map((line) => line.match(/^\s*/)[0].length).reduce((a, b) => Math.min(a, b), Infinity);
      if (minIndentLevel === Infinity) {
        return lines;
      }
      const indentStrip = new RegExp("^" + "\\s".repeat(minIndentLevel));
      return lines.map((line) => line.replace(indentStrip, "")).map(exports.trimEnd);
    }
    function originallyHadLineBreaks(path, { locStart, locEnd }) {
      const node = path.getValue();
      return hasLineBreakInRange(node.source, locStart(node), locEnd(node));
    }
    function hasLineBreakInRange(source, locStart, locEnd) {
      const indexOfNewLine = source.indexOf("\n", locStart);
      return 0 <= indexOfNewLine && indexOfNewLine < locEnd;
    }
    function hasMoreThanOneNewLineBetweenNodes(source, prev, next) {
      if (!prev || !next)
        return false;
      const between = source.slice(prev.position.end, next.position.start);
      const count = between.match(/\n/g)?.length || 0;
      return count > 1;
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/node.js
var require_node = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/node.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isScriptLikeTag = isScriptLikeTag;
    exports.isPreLikeNode = isPreLikeNode;
    exports.hasNoCloseMarker = hasNoCloseMarker;
    exports.hasNoChildren = hasNoChildren;
    exports.isHtmlDanglingMarkerOpen = isHtmlDanglingMarkerOpen;
    exports.isHtmlDanglingMarkerClose = isHtmlDanglingMarkerClose;
    exports.isHtmlComment = isHtmlComment;
    exports.isSelfClosing = isSelfClosing;
    exports.isVoidElement = isVoidElement;
    exports.isHtmlElement = isHtmlElement;
    exports.isTextLikeNode = isTextLikeNode;
    exports.isLiquidNode = isLiquidNode;
    exports.isMultilineLiquidTag = isMultilineLiquidTag;
    exports.isHtmlNode = isHtmlNode;
    exports.isAttributeNode = isAttributeNode;
    exports.hasNonTextChild = hasNonTextChild;
    exports.shouldPreserveContent = shouldPreserveContent;
    exports.isPrettierIgnoreHtmlNode = isPrettierIgnoreHtmlNode;
    exports.isPrettierIgnoreLiquidNode = isPrettierIgnoreLiquidNode;
    exports.isPrettierIgnoreNode = isPrettierIgnoreNode;
    exports.hasPrettierIgnore = hasPrettierIgnore;
    exports.isPrettierIgnoreAttributeNode = isPrettierIgnoreAttributeNode;
    exports.forceNextEmptyLine = forceNextEmptyLine;
    exports.forceBreakContent = forceBreakContent;
    exports.forceBreakChildren = forceBreakChildren;
    exports.preferHardlineAsSurroundingSpaces = preferHardlineAsSurroundingSpaces;
    exports.preferHardlineAsLeadingSpaces = preferHardlineAsLeadingSpaces;
    exports.preferHardlineAsTrailingSpaces = preferHardlineAsTrailingSpaces;
    exports.hasMeaningfulLackOfLeadingWhitespace = hasMeaningfulLackOfLeadingWhitespace;
    exports.hasMeaningfulLackOfTrailingWhitespace = hasMeaningfulLackOfTrailingWhitespace;
    exports.hasMeaningfulLackOfDanglingWhitespace = hasMeaningfulLackOfDanglingWhitespace;
    exports.getLastDescendant = getLastDescendant;
    var liquid_html_parser_1 = require_dist();
    var array_1 = require_array();
    function isScriptLikeTag(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlRawNode;
    }
    function isPreLikeNode(node) {
      return node.cssWhitespace.startsWith("pre");
    }
    function hasNoCloseMarker(node) {
      return hasNoChildren(node) || isHtmlDanglingMarkerOpen(node);
    }
    function hasNoChildren(node) {
      return isSelfClosing(node) || isVoidElement(node) || isHtmlComment(node) || isHtmlDanglingMarkerClose(node);
    }
    function isHtmlDanglingMarkerOpen(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlElement && node.blockEndPosition.start === node.blockEndPosition.end;
    }
    function isHtmlDanglingMarkerClose(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlDanglingMarkerClose;
    }
    function isHtmlComment(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlComment;
    }
    function isSelfClosing(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlSelfClosingElement;
    }
    function isVoidElement(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlVoidElement;
    }
    function isHtmlElement(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlElement;
    }
    function isTextLikeNode(node) {
      return !!node && node.type === liquid_html_parser_1.NodeTypes.TextNode;
    }
    function isLiquidNode(node) {
      return !!node && liquid_html_parser_1.LiquidNodeTypes.includes(node.type);
    }
    function isMultilineLiquidTag(node) {
      return !!node && node.type === liquid_html_parser_1.NodeTypes.LiquidTag && !!node.children && !(0, array_1.isEmpty)(node.children);
    }
    function isHtmlNode(node) {
      return !!node && liquid_html_parser_1.HtmlNodeTypes.includes(node.type);
    }
    function isAttributeNode(node) {
      return isHtmlNode(node.parentNode) && "attributes" in node.parentNode && node.parentNode.attributes.indexOf(node) !== -1;
    }
    function hasNonTextChild(node) {
      return node.children && node.children.some((child) => child.type !== liquid_html_parser_1.NodeTypes.TextNode);
    }
    function shouldPreserveContent(node) {
      if (isPreLikeNode(node)) {
        return true;
      }
      return false;
    }
    function isPrettierIgnoreHtmlNode(node) {
      return !!node && node.type === liquid_html_parser_1.NodeTypes.HtmlComment && /^\s*prettier-ignore(?=\s|$)/m.test(node.body);
    }
    function isPrettierIgnoreLiquidNode(node) {
      return !!node && node.type === liquid_html_parser_1.NodeTypes.LiquidTag && node.name === "#" && /^\s*prettier-ignore(?=\s|$)/m.test(node.markup);
    }
    function isPrettierIgnoreNode(node) {
      return isPrettierIgnoreLiquidNode(node) || isPrettierIgnoreHtmlNode(node);
    }
    function hasPrettierIgnore(node) {
      return isPrettierIgnoreNode(node) || isPrettierIgnoreNode(node.prev);
    }
    function getPrettierIgnoreAttributeCommentData(value) {
      const match = value.trim().match(/prettier-ignore-attribute(?:s?)(?:\s+(.+))?$/s);
      if (!match) {
        return false;
      }
      if (!match[1]) {
        return true;
      }
      return true;
    }
    function isPrettierIgnoreAttributeNode(node) {
      if (!node)
        return false;
      if (node.type === liquid_html_parser_1.NodeTypes.HtmlComment) {
        return getPrettierIgnoreAttributeCommentData(node.body);
      }
      if (node.type === liquid_html_parser_1.NodeTypes.LiquidTag && node.name === "#") {
        return getPrettierIgnoreAttributeCommentData(node.markup);
      }
      return false;
    }
    function forceNextEmptyLine(node) {
      if (!node)
        return false;
      if (!node.next)
        return false;
      const source = node.source;
      let tmp;
      tmp = source.indexOf("\n", node.position.end);
      if (tmp === -1)
        return false;
      tmp = source.indexOf("\n", tmp + 1);
      if (tmp === -1)
        return false;
      return tmp < node.next.position.start;
    }
    function forceBreakContent(node) {
      return forceBreakChildren(node) || node.type === liquid_html_parser_1.NodeTypes.HtmlElement && node.children.length > 0 && (isTagNameIncluded(["body", "script", "style"], node.name) || node.children.some((child) => hasNonTextChild(child))) || node.firstChild && node.firstChild === node.lastChild && node.firstChild.type !== liquid_html_parser_1.NodeTypes.TextNode && hasLeadingLineBreak(node.firstChild) && (!node.lastChild.isTrailingWhitespaceSensitive || hasTrailingLineBreak(node.lastChild));
    }
    function forceBreakChildren(node) {
      return node.type === liquid_html_parser_1.NodeTypes.HtmlElement && node.children.length > 0 && (isTagNameIncluded(["html", "head", "ul", "ol", "select"], node.name) || node.cssDisplay.startsWith("table") && node.cssDisplay !== "table-cell");
    }
    function preferHardlineAsSurroundingSpaces(node) {
      switch (node.type) {
        // case 'ieConditionalComment':
        case liquid_html_parser_1.NodeTypes.HtmlComment:
          return true;
        case liquid_html_parser_1.NodeTypes.HtmlElement:
          return isTagNameIncluded(["script", "select"], node.name);
        case liquid_html_parser_1.NodeTypes.LiquidTag:
          if (node.prev && isTextLikeNode(node.prev) || node.next && isTextLikeNode(node.next)) {
            return false;
          }
          return node.children && node.children.length > 0;
      }
      return false;
    }
    function preferHardlineAsLeadingSpaces(node) {
      return preferHardlineAsSurroundingSpaces(node) || isLiquidNode(node) && node.prev && isLiquidNode(node.prev) || node.prev && preferHardlineAsTrailingSpaces(node.prev) || hasSurroundingLineBreak(node);
    }
    function preferHardlineAsTrailingSpaces(node) {
      return preferHardlineAsSurroundingSpaces(node) || isLiquidNode(node) && node.next && (isLiquidNode(node.next) || isHtmlNode(node.next)) || node.type === liquid_html_parser_1.NodeTypes.HtmlElement && isTagNameIncluded(["br"], node.name) || hasSurroundingLineBreak(node);
    }
    function hasMeaningfulLackOfLeadingWhitespace(node) {
      return node.isLeadingWhitespaceSensitive && !node.hasLeadingWhitespace;
    }
    function hasMeaningfulLackOfTrailingWhitespace(node) {
      return node.isTrailingWhitespaceSensitive && !node.hasTrailingWhitespace;
    }
    function hasMeaningfulLackOfDanglingWhitespace(node) {
      return node.isDanglingWhitespaceSensitive && !node.hasDanglingWhitespace;
    }
    function hasSurroundingLineBreak(node) {
      return hasLeadingLineBreak(node) && hasTrailingLineBreak(node);
    }
    function hasLeadingLineBreak(node) {
      if (node.type === liquid_html_parser_1.NodeTypes.Document)
        return false;
      return node.hasLeadingWhitespace && hasLineBreakInRange(node.source, node.prev ? node.prev.position.end : node.parentNode.blockStartPosition ? node.parentNode.blockStartPosition.end : node.parentNode.position.start, node.position.start);
    }
    function hasTrailingLineBreak(node) {
      if (node.type === liquid_html_parser_1.NodeTypes.Document)
        return false;
      return node.hasTrailingWhitespace && hasLineBreakInRange(node.source, node.position.end, node.next ? node.next.position.start : node.parentNode.blockEndPosition ? node.parentNode.blockEndPosition.start : node.parentNode.position.end);
    }
    function hasLineBreakInRange(source, start, end) {
      const index = source.indexOf("\n", start);
      return index !== -1 && index < end;
    }
    function getLastDescendant(node) {
      return node.lastChild ? getLastDescendant(node.lastChild) : node;
    }
    function isTagNameIncluded(collection, name) {
      if (name.length !== 1 || name[0].type !== liquid_html_parser_1.NodeTypes.TextNode)
        return false;
      return collection.includes(name[0].value);
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/index.js
var require_utils3 = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/utils/index.js"(exports) {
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
    exports.FORCE_BREAK_GROUP_ID = exports.FORCE_FLAT_GROUP_ID = void 0;
    exports.getSource = getSource;
    exports.isDeeplyNested = isDeeplyNested;
    exports.getWhitespaceTrim = getWhitespaceTrim;
    exports.ifBreakChain = ifBreakChain;
    exports.isNonEmptyArray = isNonEmptyArray;
    var prettier_1 = require_prettier();
    var liquid_html_parser_1 = require_dist();
    var array_1 = require_array();
    __exportStar(require_array(), exports);
    __exportStar(require_string(), exports);
    __exportStar(require_node(), exports);
    var { builders } = prettier_1.doc;
    var { ifBreak } = builders;
    function getSource(path) {
      return path.getValue().source;
    }
    function isDeeplyNested(node) {
      if (!node.children)
        return false;
      if ((0, liquid_html_parser_1.isBranchedTag)(node)) {
        return !!node.children.find((child) => isDeeplyNested(child));
      }
      return !!node.children.find((child) => !(0, array_1.isEmpty)(child.children || []));
    }
    function getWhitespaceTrim(currWhitespaceTrim, needsWhitespaceStrippingOnBreak, groupIds) {
      return ifBreakChain(needsWhitespaceStrippingOnBreak ? "-" : currWhitespaceTrim, currWhitespaceTrim, Array.isArray(groupIds) ? groupIds : [groupIds]);
    }
    exports.FORCE_FLAT_GROUP_ID = /* @__PURE__ */ Symbol("force-no-break");
    exports.FORCE_BREAK_GROUP_ID = /* @__PURE__ */ Symbol("force-break");
    function ifBreakChain(breaksContent, flatContent, groupIds) {
      if (groupIds.includes(exports.FORCE_BREAK_GROUP_ID))
        return breaksContent;
      if (groupIds.includes(exports.FORCE_FLAT_GROUP_ID))
        return flatContent;
      return groupIds.reduce((currFlatContent, groupId) => ifBreak(breaksContent, currFlatContent, { groupId }), flatContent);
    }
    function isNonEmptyArray(object) {
      return Array.isArray(object) && object.length > 0;
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-whitespace-helpers.js
var require_augment_with_whitespace_helpers = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-whitespace-helpers.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.augmentWithWhitespaceHelpers = void 0;
    exports.isHtmlNode = isHtmlNode;
    exports.isLiquidNode = isLiquidNode;
    exports.isParentNode = isParentNode;
    exports.isTrimmingOuterRight = isTrimmingOuterRight;
    exports.isTrimmingOuterLeft = isTrimmingOuterLeft;
    exports.isTrimmingInnerLeft = isTrimmingInnerLeft;
    exports.isTrimmingInnerRight = isTrimmingInnerRight;
    var liquid_html_parser_1 = require_dist();
    var constants_evaluate_1 = require_constants_evaluate();
    var utils_1 = require_utils3();
    var augmentWithWhitespaceHelpers = (_options, node) => {
      if (node.cssDisplay === "should not be relevant") {
        return;
      }
      const augmentations = {
        isDanglingWhitespaceSensitive: isDanglingWhitespaceSensitiveNode(node),
        isIndentationSensitive: isIndentationSensitiveNode(node),
        isWhitespaceSensitive: isWhitespaceSensitiveNode(node),
        // If either isn't sensitive, then this one isn't
        isLeadingWhitespaceSensitive: isLeadingWhitespaceSensitiveNode(node) && (!node.prev || isTrailingWhitespaceSensitiveNode(node.prev)),
        // If either isn't sensitive, then this one isn't
        isTrailingWhitespaceSensitive: isTrailingWhitespaceSensitiveNode(node) && (!node.next || isLeadingWhitespaceSensitiveNode(node.next)),
        hasLeadingWhitespace: hasLeadingWhitespace(node),
        hasTrailingWhitespace: hasTrailingWhitespace(node),
        hasDanglingWhitespace: hasDanglingWhitespace(node)
      };
      Object.assign(node, augmentations);
    };
    exports.augmentWithWhitespaceHelpers = augmentWithWhitespaceHelpers;
    function isDanglingWhitespaceSensitiveNode(node) {
      return isDanglingSpaceSensitiveCssDisplay(node.cssDisplay) && !(0, utils_1.isScriptLikeTag)(node) && !isTrimmingInnerLeft(node) && !isTrimmingInnerRight(node);
    }
    function isWhitespaceSensitiveNode(node) {
      return (
        // isScriptLikeTag(node) ||
        isIndentationSensitiveNode(node)
      );
    }
    function isIndentationSensitiveNode(node) {
      return getNodeCssStyleWhiteSpace(node).startsWith("pre");
    }
    function isLeadingWhitespaceSensitiveNode(node) {
      if (!node) {
        return false;
      }
      if (node.type === liquid_html_parser_1.NodeTypes.LiquidBranch) {
        const isDefaultBranch = node.name === null;
        const hasNoChildren = !!node.firstChild;
        const isParentInnerRightSensitive = isInnerLeftSpaceSensitiveCssDisplay(node.parentNode.cssDisplay);
        const isFirstChildLeadingSensitive = isLeadingWhitespaceSensitiveNode(node.firstChild);
        if (isDefaultBranch) {
          return isParentInnerRightSensitive && (!hasNoChildren || isFirstChildLeadingSensitive);
        }
        return isParentInnerRightSensitive;
      }
      if (node.parentNode && (0, utils_1.isAttributeNode)(node.parentNode) && node.type === liquid_html_parser_1.NodeTypes.LiquidVariableOutput) {
        return true;
      }
      if (isTrimmingOuterLeft(node)) {
        return false;
      }
      if (node.prev && isTrimmingOuterRight(node.prev)) {
        return false;
      }
      if (!node.parentNode || node.parentNode.cssDisplay === "none") {
        return false;
      }
      if ((0, utils_1.isPreLikeNode)(node.parentNode)) {
        return true;
      }
      if ((0, utils_1.isScriptLikeTag)(node)) {
        return false;
      }
      if (!node.prev && (node.parentNode.type === liquid_html_parser_1.NodeTypes.Document || (0, utils_1.isPreLikeNode)(node) || (0, utils_1.isScriptLikeTag)(node.parentNode) || !isInnerLeftSpaceSensitiveCssDisplay(node.parentNode.cssDisplay) || isTrimmingInnerLeft(node.parentNode))) {
        return false;
      }
      if (node.prev && !isOuterRightWhitespaceSensitiveCssDisplay(node.prev.cssDisplay)) {
        return false;
      }
      if (!isOuterLeftWhitespaceSensitiveCssDisplay(node.cssDisplay)) {
        return false;
      }
      return true;
    }
    function isTrailingWhitespaceSensitiveNode(node) {
      if (!node) {
        return false;
      }
      if (node.type === liquid_html_parser_1.NodeTypes.LiquidBranch) {
        const isLastBranch = node.parentNode && node.parentNode.lastChild === node;
        const hasNoLastChild = !node.lastChild;
        const lastChild = node.lastChild;
        const isLastChildTrailingSensitive = !!lastChild && isTrailingWhitespaceSensitiveNode(lastChild);
        if (isLastBranch) {
          const isParentInnerRightSensitive = isInnerRightWhitespaceSensitiveCssDisplay(node.parentNode.cssDisplay);
          return isParentInnerRightSensitive && (hasNoLastChild || isLastChildTrailingSensitive);
        }
        return hasNoLastChild || isLastChildTrailingSensitive;
      }
      if (isHtmlElementWithoutCloseTag(node)) {
        if (!node.lastChild) {
          return isInnerLeftSpaceSensitiveCssDisplay(node.cssDisplay);
        }
        return createsInlineFormattingContext(node.cssDisplay) && isTrailingWhitespaceSensitiveNode(node.lastChild);
      }
      if (isTrimmingOuterRight(node)) {
        return false;
      }
      if (node.parentNode && (0, utils_1.isAttributeNode)(node.parentNode) && node.type === liquid_html_parser_1.NodeTypes.LiquidVariableOutput) {
        return true;
      }
      if (node.next && isTrimmingOuterLeft(node.next)) {
        return false;
      }
      if (!node.parentNode || node.parentNode.cssDisplay === "none") {
        return false;
      }
      if ((0, utils_1.isPreLikeNode)(node.parentNode)) {
        return true;
      }
      if ((0, utils_1.isScriptLikeTag)(node)) {
        return false;
      }
      if (isHtmlNode(node) && typeof node.name === "string" && node.name === "br") {
        return false;
      }
      if (!node.next && (node.parentNode.type === liquid_html_parser_1.NodeTypes.Document || (0, utils_1.isPreLikeNode)(node) || (0, utils_1.isScriptLikeTag)(node.parentNode) || !isHtmlElementWithoutCloseTag(node.parentNode) && !isInnerRightWhitespaceSensitiveCssDisplay(node.parentNode.cssDisplay) || isTrimmingInnerRight(node.parentNode) || (0, utils_1.isAttributeNode)(node))) {
        return false;
      }
      if (node.next && !isOuterLeftWhitespaceSensitiveCssDisplay(node.next.cssDisplay)) {
        return false;
      }
      if (!isOuterRightWhitespaceSensitiveCssDisplay(node.cssDisplay)) {
        return false;
      }
      return true;
    }
    function hasDanglingWhitespace(node) {
      if (!isParentNode(node)) {
        return false;
      } else if (node.type === liquid_html_parser_1.NodeTypes.Document) {
        return node.children.length === 0 && node.source.length > 0;
      } else if (!node.children) {
        return false;
      } else if (node.type === liquid_html_parser_1.NodeTypes.LiquidTag && (0, liquid_html_parser_1.isBranchedTag)(node) && node.children.length === 1) {
        return hasDanglingWhitespace(node.firstChild);
      } else if (node.children.length > 0) {
        return false;
      }
      return (0, utils_1.isWhitespace)(node.source, node.blockStartPosition.end);
    }
    function hasLeadingWhitespace(node) {
      if (node.type === liquid_html_parser_1.NodeTypes.LiquidBranch && !node.prev) {
        return node.firstChild ? hasLeadingWhitespace(node.firstChild) : hasDanglingWhitespace(node);
      }
      return (0, utils_1.isWhitespace)(node.source, node.position.start - 1);
    }
    function hasTrailingWhitespace(node) {
      if (node.type === liquid_html_parser_1.NodeTypes.LiquidBranch || isHtmlElementWithoutCloseTag(node)) {
        return node.lastChild ? hasTrailingWhitespace(node.lastChild) : hasDanglingWhitespace(node);
      }
      return (0, utils_1.isWhitespace)(node.source, node.position.end);
    }
    function isHtmlNode(node) {
      return liquid_html_parser_1.HtmlNodeTypes.includes(node.type);
    }
    function isLiquidNode(node) {
      return !!node && liquid_html_parser_1.LiquidNodeTypes.includes(node.type);
    }
    function isParentNode(node) {
      return "children" in node;
    }
    function isTrimmingOuterRight(node) {
      if (!node)
        return false;
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.LiquidRawTag:
        case liquid_html_parser_1.NodeTypes.LiquidTag:
          return (node.delimiterWhitespaceEnd ?? node.whitespaceEnd) === "-";
        case liquid_html_parser_1.NodeTypes.LiquidBranch:
          return false;
        case liquid_html_parser_1.NodeTypes.LiquidVariableOutput:
          return node.whitespaceEnd === "-";
        default:
          return false;
      }
    }
    function isTrimmingOuterLeft(node) {
      if (!node)
        return false;
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.LiquidRawTag:
        case liquid_html_parser_1.NodeTypes.LiquidTag:
        // {%- if a %}{% endif %}, {%- assign x = 1 %}
        case liquid_html_parser_1.NodeTypes.LiquidBranch:
        // {%- else %}
        case liquid_html_parser_1.NodeTypes.LiquidVariableOutput:
          return node.whitespaceStart === "-";
        default:
          return false;
      }
    }
    function isTrimmingInnerLeft(node) {
      if (!node)
        return false;
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.LiquidRawTag:
        case liquid_html_parser_1.NodeTypes.LiquidTag:
          if (node.delimiterWhitespaceEnd === void 0)
            return false;
          return node.whitespaceEnd === "-";
        case liquid_html_parser_1.NodeTypes.LiquidBranch:
          if (!node.parentNode || node.parentNode.type !== liquid_html_parser_1.NodeTypes.LiquidTag) {
            return false;
          }
          if (!node.prev) {
            return isTrimmingInnerLeft(node.parentNode);
          }
          return node.whitespaceEnd === "-";
        case liquid_html_parser_1.NodeTypes.LiquidVariableOutput:
        default:
          return false;
      }
    }
    function isTrimmingInnerRight(node) {
      if (!node)
        return false;
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.LiquidRawTag:
        case liquid_html_parser_1.NodeTypes.LiquidTag:
          if (node.delimiterWhitespaceStart === void 0)
            return false;
          return node.delimiterWhitespaceStart === "-";
        case liquid_html_parser_1.NodeTypes.LiquidBranch:
          if (!node.parentNode || node.parentNode.type !== liquid_html_parser_1.NodeTypes.LiquidTag) {
            return false;
          }
          if (!node.next) {
            return isTrimmingInnerRight(node.parentNode);
          }
          return isTrimmingOuterLeft(node.next);
        case liquid_html_parser_1.NodeTypes.LiquidVariableOutput:
        default:
          return false;
      }
    }
    function createsInlineFormattingContext(cssDisplay) {
      return isBlockLikeCssDisplay(cssDisplay) || cssDisplay === "inline" || cssDisplay === "inline-block";
    }
    function isBlockLikeCssDisplay(cssDisplay) {
      return cssDisplay === "block" || cssDisplay === "list-item" || cssDisplay.startsWith("table");
    }
    function isInnerLeftSpaceSensitiveCssDisplay(cssDisplay) {
      return !isBlockLikeCssDisplay(cssDisplay) && cssDisplay !== "inline-block";
    }
    function isInnerRightWhitespaceSensitiveCssDisplay(cssDisplay) {
      return !isBlockLikeCssDisplay(cssDisplay) && cssDisplay !== "inline-block";
    }
    function isOuterLeftWhitespaceSensitiveCssDisplay(cssDisplay) {
      return !isBlockLikeCssDisplay(cssDisplay);
    }
    function isOuterRightWhitespaceSensitiveCssDisplay(cssDisplay) {
      return !isBlockLikeCssDisplay(cssDisplay);
    }
    function isDanglingSpaceSensitiveCssDisplay(cssDisplay) {
      return !isBlockLikeCssDisplay(cssDisplay) && cssDisplay !== "inline-block";
    }
    function getNodeCssStyleWhiteSpace(node) {
      return isHtmlNode(node) && typeof node.name === "string" && constants_evaluate_1.CSS_WHITE_SPACE_TAGS[node.name] || isLiquidNode(node) && "name" in node && typeof node.name === "string" && constants_evaluate_1.CSS_WHITE_SPACE_LIQUID_TAGS[node.name] || constants_evaluate_1.CSS_WHITE_SPACE_DEFAULT;
    }
    function isHtmlElementWithoutCloseTag(node) {
      return !!node && node.type === liquid_html_parser_1.NodeTypes.HtmlElement && node.blockEndPosition.start === node.blockEndPosition.end;
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-family.js
var require_augment_with_family = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/augment-with-family.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.augmentWithFamily = void 0;
    var augmentWithFamily = (_options, node) => {
      const children = node.children || [];
      const augmentations = {
        firstChild: children[0],
        lastChild: children[children.length - 1]
      };
      Object.assign(node, augmentations);
    };
    exports.augmentWithFamily = augmentWithFamily;
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/index.js
var require_preprocess = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/preprocess/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AUGMENTATION_PIPELINE = void 0;
    var augment_with_css_properties_1 = require_augment_with_css_properties();
    var augment_with_parent_1 = require_augment_with_parent();
    var augment_with_siblings_1 = require_augment_with_siblings();
    var augment_with_whitespace_helpers_1 = require_augment_with_whitespace_helpers();
    var augment_with_family_1 = require_augment_with_family();
    exports.AUGMENTATION_PIPELINE = [
      augment_with_parent_1.augmentWithParent,
      augment_with_siblings_1.augmentWithSiblings,
      augment_with_family_1.augmentWithFamily,
      augment_with_css_properties_1.augmentWithCSSProperties,
      augment_with_whitespace_helpers_1.augmentWithWhitespaceHelpers
    ];
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/print-preprocess.js
var require_print_preprocess = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/print-preprocess.js"(exports) {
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
    exports.preprocess = preprocess;
    var AST = __importStar(require_dist());
    var preprocess_1 = require_preprocess();
    function preprocess(ast, options) {
      const augmentationPipeline = preprocess_1.AUGMENTATION_PIPELINE.map((fn) => fn.bind(null, options));
      for (const augmentation of augmentationPipeline) {
        AST.walk(ast, augmentation);
      }
      return ast;
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/tag.js
var require_tag = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/tag.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.needsToBorrowPrevClosingTagEndMarker = needsToBorrowPrevClosingTagEndMarker;
    exports.needsToBorrowLastChildClosingTagEndMarker = needsToBorrowLastChildClosingTagEndMarker;
    exports.needsToBorrowParentClosingTagStartMarker = needsToBorrowParentClosingTagStartMarker;
    exports.needsToBorrowNextOpeningTagStartMarker = needsToBorrowNextOpeningTagStartMarker;
    exports.needsToBorrowParentOpeningTagEndMarker = needsToBorrowParentOpeningTagEndMarker;
    exports.printOpeningTag = printOpeningTag;
    exports.printOpeningTagStart = printOpeningTagStart;
    exports.printOpeningTagPrefix = printOpeningTagPrefix;
    exports.printOpeningTagStartMarker = printOpeningTagStartMarker;
    exports.printClosingTag = printClosingTag;
    exports.printClosingTagStart = printClosingTagStart;
    exports.printClosingTagEnd = printClosingTagEnd;
    exports.printClosingTagSuffix = printClosingTagSuffix;
    exports.printClosingTagStartMarker = printClosingTagStartMarker;
    exports.printClosingTagEndMarker = printClosingTagEndMarker;
    exports.printOpeningTagEndMarker = printOpeningTagEndMarker;
    exports.getNodeContent = getNodeContent;
    var liquid_html_parser_1 = require_dist();
    var prettier_1 = require_prettier();
    var utils_1 = require_utils3();
    var { builders: { breakParent, indent, join, line, softline, hardline } } = prettier_1.doc;
    var { replaceEndOfLine } = prettier_1.doc.utils;
    function shouldNotPrintClosingTag(node, _options) {
      return !(0, utils_1.hasNoCloseMarker)(node) && // has close marker
      !node.blockEndPosition && // does not have blockEndPosition
      ((0, utils_1.hasPrettierIgnore)(node) || (0, utils_1.shouldPreserveContent)(node.parentNode));
    }
    function needsToBorrowPrevClosingTagEndMarker(node) {
      return !(0, utils_1.isLiquidNode)(node) && node.prev && // node.prev.type !== 'docType' &&
      (0, utils_1.isHtmlNode)(node.prev) && (0, utils_1.hasMeaningfulLackOfLeadingWhitespace)(node);
    }
    function needsToBorrowLastChildClosingTagEndMarker(node) {
      return (0, utils_1.isHtmlNode)(node) && node.lastChild && (0, utils_1.hasMeaningfulLackOfTrailingWhitespace)(node.lastChild) && (0, utils_1.isHtmlNode)((0, utils_1.getLastDescendant)(node.lastChild)) && !(0, utils_1.isPreLikeNode)(node);
    }
    function needsToBorrowParentClosingTagStartMarker(node) {
      return (0, utils_1.isHtmlNode)(node.parentNode) && !node.next && (0, utils_1.hasMeaningfulLackOfTrailingWhitespace)(node) && !(0, utils_1.isLiquidNode)(node) && ((0, utils_1.isTextLikeNode)((0, utils_1.getLastDescendant)(node)) || (0, utils_1.isLiquidNode)((0, utils_1.getLastDescendant)(node)));
    }
    function needsToBorrowNextOpeningTagStartMarker(node) {
      return node.next && (0, utils_1.isHtmlNode)(node.next) && (0, utils_1.isTextLikeNode)(node) && (0, utils_1.hasMeaningfulLackOfTrailingWhitespace)(node);
    }
    function needsToBorrowParentOpeningTagEndMarker(node) {
      return (0, utils_1.isHtmlNode)(node.parentNode) && !node.prev && (0, utils_1.hasMeaningfulLackOfLeadingWhitespace)(node) && !(0, utils_1.isLiquidNode)(node);
    }
    function printAttributes(path, options, print, attrGroupId) {
      const node = path.getValue();
      if ((0, utils_1.isHtmlComment)(node))
        return "";
      if (node.type === liquid_html_parser_1.NodeTypes.HtmlDanglingMarkerClose)
        return "";
      if (node.attributes.length === 0) {
        return (0, utils_1.isSelfClosing)(node) ? (
          /**
           *     <br />
           *        ^
           */
          " "
        ) : "";
      }
      const prettierIgnoreAttributes = (0, utils_1.isPrettierIgnoreAttributeNode)(node.prev);
      const printedAttributes = path.map((attr) => {
        const attrNode = attr.getValue();
        let extraNewline = "";
        if (attrNode.prev && (0, utils_1.hasMoreThanOneNewLineBetweenNodes)(attrNode.source, attrNode.prev, attrNode)) {
          extraNewline = hardline;
        }
        const printed = print(attr, { trailingSpaceGroupId: attrGroupId });
        return [extraNewline, printed];
      }, "attributes");
      const forceBreakAttrContent = node.source.slice(node.blockStartPosition.start, (0, utils_1.last)(node.attributes).position.end).includes("\n");
      const isSingleLineLinkTagException = options.singleLineLinkTags && typeof node.name === "string" && node.name === "link";
      const shouldNotBreakAttributes = ((0, utils_1.isHtmlElement)(node) && node.children.length > 0 || (0, utils_1.isVoidElement)(node) || (0, utils_1.isSelfClosing)(node)) && !forceBreakAttrContent && node.attributes.length === 1 && !(0, utils_1.isLiquidNode)(node.attributes[0]);
      const forceNotToBreakAttrContent = isSingleLineLinkTagException || shouldNotBreakAttributes;
      const whitespaceBetweenAttributes = forceNotToBreakAttrContent ? " " : options.singleAttributePerLine && node.attributes.length > 1 ? hardline : line;
      const attributes = prettierIgnoreAttributes ? replaceEndOfLine(node.source.slice((0, utils_1.first)(node.attributes).position.start, (0, utils_1.last)(node.attributes).position.end)) : join(whitespaceBetweenAttributes, printedAttributes);
      let trailingInnerWhitespace;
      if (
        /**
         *     123<a
         *       attr
         *           ~
         *       >456
         */
        node.firstChild && needsToBorrowParentOpeningTagEndMarker(node.firstChild) || /**
         *     <span
         *       >123<meta
         *                ~
         *     /></span>
         */
        (0, utils_1.hasNoCloseMarker)(node) && needsToBorrowLastChildClosingTagEndMarker(node.parentNode) || forceNotToBreakAttrContent
      ) {
        trailingInnerWhitespace = (0, utils_1.isSelfClosing)(node) ? " " : "";
      } else {
        trailingInnerWhitespace = options.bracketSameLine ? (0, utils_1.isSelfClosing)(node) ? " " : "" : (0, utils_1.isSelfClosing)(node) ? line : softline;
      }
      return [
        indent([
          forceNotToBreakAttrContent ? " " : line,
          forceBreakAttrContent ? breakParent : "",
          attributes
        ]),
        trailingInnerWhitespace
      ];
    }
    function printOpeningTag(path, options, print, attrGroupId) {
      const node = path.getValue();
      return [
        printOpeningTagStart(node, options),
        printAttributes(path, options, print, attrGroupId),
        (0, utils_1.hasNoChildren)(node) ? "" : printOpeningTagEnd(node)
      ];
    }
    function printOpeningTagStart(node, options) {
      return node.prev && needsToBorrowNextOpeningTagStartMarker(node.prev) ? "" : [printOpeningTagPrefix(node, options), printOpeningTagStartMarker(node)];
    }
    function printOpeningTagPrefix(node, options) {
      return needsToBorrowParentOpeningTagEndMarker(node) ? printOpeningTagEndMarker(node.parentNode) : needsToBorrowPrevClosingTagEndMarker(node) ? printClosingTagEndMarker(node.prev, options) : "";
    }
    function printOpeningTagEnd(node) {
      return node.firstChild && needsToBorrowParentOpeningTagEndMarker(node.firstChild) ? "" : printOpeningTagEndMarker(node);
    }
    function printOpeningTagStartMarker(node) {
      if (!node)
        return "";
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.HtmlComment:
          return "<!--";
        case liquid_html_parser_1.NodeTypes.HtmlElement:
        case liquid_html_parser_1.NodeTypes.HtmlSelfClosingElement:
          return `<${getCompoundName(node)}`;
        case liquid_html_parser_1.NodeTypes.HtmlDanglingMarkerClose:
          return `</${getCompoundName(node)}`;
        case liquid_html_parser_1.NodeTypes.HtmlVoidElement:
        case liquid_html_parser_1.NodeTypes.HtmlRawNode:
          return `<${node.name}`;
        default:
          return "";
      }
    }
    function printClosingTag(node, options) {
      return [
        (0, utils_1.hasNoCloseMarker)(node) ? "" : printClosingTagStart(node, options),
        printClosingTagEnd(node, options)
      ];
    }
    function printClosingTagStart(node, options) {
      return node.lastChild && needsToBorrowParentClosingTagStartMarker(node.lastChild) ? "" : [printClosingTagPrefix(node, options), printClosingTagStartMarker(node, options)];
    }
    function printClosingTagEnd(node, options) {
      return (node.next ? needsToBorrowPrevClosingTagEndMarker(node.next) : needsToBorrowLastChildClosingTagEndMarker(node.parentNode)) ? "" : [printClosingTagEndMarker(node, options), printClosingTagSuffix(node, options)];
    }
    function printClosingTagPrefix(node, options) {
      return needsToBorrowLastChildClosingTagEndMarker(node) ? printClosingTagEndMarker(node.lastChild, options) : "";
    }
    function printClosingTagSuffix(node, options) {
      return needsToBorrowParentClosingTagStartMarker(node) ? printClosingTagStartMarker(node.parentNode, options) : needsToBorrowNextOpeningTagStartMarker(node) ? printOpeningTagStartMarker(node.next) : "";
    }
    function printClosingTagStartMarker(node, options) {
      if (!node)
        return "";
      if (shouldNotPrintClosingTag(node, options)) {
        return "";
      }
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.HtmlElement:
          return `</${getCompoundName(node)}`;
        case liquid_html_parser_1.NodeTypes.HtmlRawNode:
          return `</${node.name}`;
        default:
          return "";
      }
    }
    function printClosingTagEndMarker(node, options) {
      if (!node)
        return "";
      if (shouldNotPrintClosingTag(node, options) || (0, utils_1.isHtmlDanglingMarkerOpen)(node)) {
        return "";
      }
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.HtmlSelfClosingElement: {
          return "/>";
        }
        default:
          return ">";
      }
    }
    function printOpeningTagEndMarker(node) {
      if (!node)
        return "";
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.HtmlComment:
          return "-->";
        case liquid_html_parser_1.NodeTypes.HtmlSelfClosingElement:
        case liquid_html_parser_1.NodeTypes.HtmlVoidElement:
          return "";
        // the `>` is printed by the printClosingTagEndMarker for self closing things
        case liquid_html_parser_1.NodeTypes.HtmlElement:
        case liquid_html_parser_1.NodeTypes.HtmlDanglingMarkerClose:
        // TODO why is this one not with the other group?
        case liquid_html_parser_1.NodeTypes.HtmlRawNode:
          return ">";
        default:
          return ">";
      }
    }
    function getNodeContent(node, options) {
      let start = node.blockStartPosition.end;
      if (node.firstChild && needsToBorrowParentOpeningTagEndMarker(node.firstChild)) {
        start -= printOpeningTagEndMarker(node).length;
      }
      let end = node.blockEndPosition.start;
      if (node.lastChild && needsToBorrowParentClosingTagStartMarker(node.lastChild)) {
        end += printClosingTagStartMarker(node, options).length;
      } else if (node.lastChild && needsToBorrowLastChildClosingTagEndMarker(node)) {
        end -= printClosingTagEndMarker(node.lastChild, options).length;
      }
      return options.originalText.slice(start, end);
    }
    function getCompoundName(node) {
      return node.name.map((part) => {
        if (part.type === liquid_html_parser_1.NodeTypes.TextNode) {
          return part.value;
        }
        if (part.type === liquid_html_parser_1.NodeTypes.LiquidVariableOutput) {
          return typeof part.markup === "string" ? `{{ ${part.markup.trim()} }}` : `{{ ${part.markup.rawSource} }}`;
        }
        return part.source.slice(part.position.start, part.position.end);
      }).join("");
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/children.js
var require_children = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/children.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.printChildren = printChildren;
    var liquid_html_parser_1 = require_dist();
    var prettier_1 = require_prettier();
    var utils_1 = require_utils2();
    var utils_2 = require_utils3();
    var tag_1 = require_tag();
    var { builders: { breakParent, group, ifBreak, line, softline, hardline } } = prettier_1.doc;
    var { replaceEndOfLine } = prettier_1.doc.utils;
    function printChild(childPath, options, print, args) {
      const child = childPath.getValue();
      if ((0, utils_2.hasPrettierIgnore)(child)) {
        const isPrevBorrowingOpeningMarker = child.prev && (0, tag_1.needsToBorrowNextOpeningTagStartMarker)(child.prev);
        const bodyStartOffset = isPrevBorrowingOpeningMarker ? (0, tag_1.printOpeningTagStartMarker)(child).length : 0;
        const bodyStart = (0, utils_1.locStart)(child) + bodyStartOffset;
        const isNextBorrowingClosingMarker = child.next && (0, tag_1.needsToBorrowPrevClosingTagEndMarker)(child.next);
        const bodyEndOffset = isNextBorrowingClosingMarker ? (0, tag_1.printClosingTagEndMarker)(child, options).length : 0;
        const bodyEnd = (0, utils_1.locEnd)(child) - bodyEndOffset;
        let rawContent = options.originalText.slice(bodyStart, bodyEnd);
        if (child.type === liquid_html_parser_1.NodeTypes.HtmlElement && isNextBorrowingClosingMarker) {
          rawContent = rawContent.trimEnd();
        }
        return [
          (0, tag_1.printOpeningTagPrefix)(child, options),
          ...replaceEndOfLine(rawContent),
          (0, tag_1.printClosingTagSuffix)(child, options)
        ];
      }
      return print(childPath, args);
    }
    function printBetweenLine(prevNode, nextNode) {
      if (!prevNode || !nextNode)
        return "";
      const spaceBetweenLinesIsHandledSomewhereElse = (0, tag_1.needsToBorrowNextOpeningTagStartMarker)(prevNode) && ((0, utils_2.hasPrettierIgnore)(nextNode) || /**
       *     123<a
       *          ~
       *       ><b>
       */
      nextNode.firstChild || /**
       *     123<!--
       *            ~
       *     -->
       */
      (0, utils_2.hasNoChildren)(nextNode) || /**
       *     123<span
       *             ~
       *       attr
       */
      nextNode.type === liquid_html_parser_1.NodeTypes.HtmlElement && nextNode.attributes.length > 0) || /**
       *     <img
       *       src="long"
       *                 ~
       *     />123
       */
      prevNode.type === liquid_html_parser_1.NodeTypes.HtmlElement && (0, utils_2.hasNoCloseMarker)(prevNode) && (0, tag_1.needsToBorrowPrevClosingTagEndMarker)(nextNode);
      if (spaceBetweenLinesIsHandledSomewhereElse) {
        return "";
      }
      const shouldUseHardline = !nextNode.isLeadingWhitespaceSensitive || (0, utils_2.preferHardlineAsLeadingSpaces)(nextNode) || /**
       *       Want to write us a letter? Use our<a
       *         ><b><a>mailing address</a></b></a
       *                                          ~
       *       >.
       */
      (0, tag_1.needsToBorrowPrevClosingTagEndMarker)(nextNode) && prevNode.lastChild && (0, tag_1.needsToBorrowParentClosingTagStartMarker)(prevNode.lastChild) && prevNode.lastChild.lastChild && (0, tag_1.needsToBorrowParentClosingTagStartMarker)(prevNode.lastChild.lastChild);
      if (shouldUseHardline) {
        return hardline;
      }
      return nextNode.hasLeadingWhitespace ? line : softline;
    }
    function printChildren(path, options, print, args) {
      const node = path.getValue();
      if (!node.children) {
        throw new Error("attempting to use printChildren on something without children");
      }
      if ((0, utils_2.forceBreakChildren)(node)) {
        return [
          breakParent,
          ...path.map((childPath) => {
            const childNode = childPath.getValue();
            const prevBetweenLine = printBetweenLine(childNode.prev, childNode);
            return [
              !prevBetweenLine ? "" : [prevBetweenLine, (0, utils_2.forceNextEmptyLine)(childNode.prev) ? hardline : ""],
              printChild(childPath, options, print, {
                ...args,
                leadingSpaceGroupId: utils_2.FORCE_BREAK_GROUP_ID,
                trailingSpaceGroupId: utils_2.FORCE_BREAK_GROUP_ID
              })
            ];
          }, "children")
        ];
      }
      const leadingSpaceGroupIds = node.children.map((_, i) => /* @__PURE__ */ Symbol(`leading-${i}`));
      const trailingSpaceGroupIds = node.children.map((_, i) => /* @__PURE__ */ Symbol(`trailing-${i}`));
      const whitespaceBetweenNode = path.map((childPath, childIndex) => {
        const childNode = childPath.getValue();
        const leadingHardlines = [];
        const leadingWhitespace = [];
        const leadingDependentWhitespace = [];
        const trailingWhitespace = [];
        const trailingHardlines = [];
        const prevBetweenLine = printBetweenLine(childNode.prev, childNode);
        const nextBetweenLine = printBetweenLine(childNode, childNode.next);
        if ((0, utils_2.isTextLikeNode)(childNode)) {
          return {
            leadingHardlines,
            leadingWhitespace,
            leadingDependentWhitespace,
            trailingWhitespace,
            trailingHardlines
          };
        }
        if (prevBetweenLine) {
          if ((0, utils_2.forceNextEmptyLine)(childNode.prev)) {
            leadingHardlines.push(hardline, hardline);
          } else if (prevBetweenLine === hardline) {
            leadingHardlines.push(hardline);
          } else {
            if ((0, utils_2.isTextLikeNode)(childNode.prev)) {
              if ((0, utils_2.isLiquidNode)(childNode) && prevBetweenLine === softline) {
                leadingDependentWhitespace.push(prevBetweenLine);
              } else {
                leadingWhitespace.push(prevBetweenLine);
              }
            } else {
              leadingWhitespace.push(ifBreak("", softline, {
                groupId: trailingSpaceGroupIds[childIndex - 1]
              }));
            }
          }
        }
        if (nextBetweenLine) {
          if ((0, utils_2.forceNextEmptyLine)(childNode)) {
            if ((0, utils_2.isTextLikeNode)(childNode.next)) {
              trailingHardlines.push(hardline, hardline);
            }
          } else if (nextBetweenLine === hardline) {
            if ((0, utils_2.isTextLikeNode)(childNode.next)) {
              trailingHardlines.push(hardline);
            }
          } else {
            trailingWhitespace.push(nextBetweenLine);
          }
        }
        return {
          leadingHardlines,
          leadingWhitespace,
          leadingDependentWhitespace,
          trailingWhitespace,
          trailingHardlines
        };
      }, "children");
      return path.map((childPath, childIndex) => {
        const { leadingHardlines, leadingWhitespace, leadingDependentWhitespace, trailingWhitespace, trailingHardlines } = whitespaceBetweenNode[childIndex];
        return [
          ...leadingHardlines,
          // independent
          group([
            ...leadingWhitespace,
            // breaks first
            group([
              ...leadingDependentWhitespace,
              // breaks with trailing
              printChild(childPath, options, print, {
                ...args,
                leadingSpaceGroupId: leadingSpaceGroupId(whitespaceBetweenNode, childIndex),
                trailingSpaceGroupId: trailingSpaceGroupId(whitespaceBetweenNode, childIndex)
              }),
              ...trailingWhitespace
              // breaks second, if content breaks
            ], {
              id: trailingSpaceGroupIds[childIndex]
            })
          ], {
            id: leadingSpaceGroupIds[childIndex]
          }),
          ...trailingHardlines
          // independent
        ];
      }, "children");
      function leadingSpaceGroupId(whitespaceBetweenNode2, index) {
        if (index === 0) {
          return args.leadingSpaceGroupId;
        }
        const prev = whitespaceBetweenNode2[index - 1];
        const curr = whitespaceBetweenNode2[index];
        const groupIds = [];
        if (!(0, utils_2.isEmpty)(prev.trailingHardlines) || !(0, utils_2.isEmpty)(curr.leadingHardlines)) {
          return utils_2.FORCE_BREAK_GROUP_ID;
        }
        if (!(0, utils_2.isEmpty)(prev.trailingWhitespace)) {
          groupIds.push(trailingSpaceGroupIds[index - 1]);
        }
        if (!(0, utils_2.isEmpty)(curr.leadingWhitespace)) {
          groupIds.push(leadingSpaceGroupIds[index]);
        }
        if (!(0, utils_2.isEmpty)(curr.leadingDependentWhitespace)) {
          groupIds.push(trailingSpaceGroupIds[index]);
        }
        if ((0, utils_2.isEmpty)(groupIds)) {
          groupIds.push(utils_2.FORCE_FLAT_GROUP_ID);
        }
        return groupIds;
      }
      function trailingSpaceGroupId(whitespaceBetweenNode2, index) {
        if (index === whitespaceBetweenNode2.length - 1) {
          return args.trailingSpaceGroupId;
        }
        const curr = whitespaceBetweenNode2[index];
        const next = whitespaceBetweenNode2[index + 1];
        const groupIds = [];
        if (!(0, utils_2.isEmpty)(curr.trailingHardlines) || !(0, utils_2.isEmpty)(next.leadingHardlines)) {
          return utils_2.FORCE_BREAK_GROUP_ID;
        }
        if (!(0, utils_2.isEmpty)(curr.trailingWhitespace)) {
          groupIds.push(trailingSpaceGroupIds[index]);
        }
        if ((0, utils_2.isEmpty)(groupIds)) {
          groupIds.push(utils_2.FORCE_FLAT_GROUP_ID);
        }
        return groupIds;
      }
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/element.js
var require_element = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/element.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.printRawElement = printRawElement;
    exports.printElement = printElement;
    var prettier_1 = require_prettier();
    var liquid_html_parser_1 = require_dist();
    var utils_1 = require_utils3();
    var tag_1 = require_tag();
    var children_1 = require_children();
    var { builders: { breakParent, dedentToRoot, group, indent, hardline, line, softline } } = prettier_1.doc;
    var { replaceEndOfLine } = prettier_1.doc.utils;
    function printRawElement(path, options, print, _args) {
      const node = path.getValue();
      const attrGroupId = /* @__PURE__ */ Symbol("element-attr-group-id");
      let body = [];
      const hasEmptyBody = node.body.value.trim() === "";
      if (!hasEmptyBody) {
        body = [path.call((p) => print(p), "body")];
      }
      return group([
        (0, tag_1.printOpeningTagPrefix)(node, options),
        group((0, tag_1.printOpeningTag)(path, options, print, attrGroupId), {
          id: attrGroupId
        }),
        ...body,
        ...(0, tag_1.printClosingTag)(node, options),
        (0, tag_1.printClosingTagSuffix)(node, options)
      ]);
    }
    function printElement(path, options, print, args) {
      const node = path.getValue();
      const attrGroupId = /* @__PURE__ */ Symbol("element-attr-group-id");
      const elementGroupId = /* @__PURE__ */ Symbol("element-group-id");
      if (node.type === liquid_html_parser_1.NodeTypes.HtmlRawNode) {
        return printRawElement(path, options, print, args);
      }
      if ((0, utils_1.hasNoChildren)(node)) {
        return [
          group((0, tag_1.printOpeningTag)(path, options, print, attrGroupId), {
            id: attrGroupId
          }),
          ...(0, tag_1.printClosingTag)(node, options),
          (0, tag_1.printClosingTagSuffix)(node, options)
        ];
      }
      if ((0, utils_1.shouldPreserveContent)(node)) {
        return [
          group((0, tag_1.printOpeningTag)(path, options, print, attrGroupId), {
            id: attrGroupId
          }),
          ...replaceEndOfLine((0, tag_1.getNodeContent)(node, options)),
          ...(0, tag_1.printClosingTag)(node, options),
          (0, tag_1.printClosingTagSuffix)(node, options)
        ];
      }
      const printTag = (doc) => group([
        group((0, tag_1.printOpeningTag)(path, options, print, attrGroupId), {
          id: attrGroupId
        }),
        doc,
        (0, tag_1.printClosingTag)(node, options)
      ], { id: elementGroupId });
      const printLineBeforeChildren = () => {
        if (node.firstChild.hasLeadingWhitespace && node.firstChild.isLeadingWhitespaceSensitive) {
          return line;
        }
        if (node.firstChild.type === liquid_html_parser_1.NodeTypes.TextNode && node.isWhitespaceSensitive && node.isIndentationSensitive) {
          return dedentToRoot(softline);
        }
        return softline;
      };
      const printLineAfterChildren = () => {
        if (node.blockEndPosition.start === node.blockEndPosition.end) {
          return "";
        }
        const needsToBorrow = node.next ? (0, tag_1.needsToBorrowPrevClosingTagEndMarker)(node.next) : (0, tag_1.needsToBorrowLastChildClosingTagEndMarker)(node.parentNode);
        if (needsToBorrow) {
          if (node.lastChild.hasTrailingWhitespace && node.lastChild.isTrailingWhitespaceSensitive) {
            return " ";
          }
          return "";
        }
        if (node.lastChild.hasTrailingWhitespace && node.lastChild.isTrailingWhitespaceSensitive) {
          return line;
        }
        return softline;
      };
      if (node.children.length === 0) {
        return printTag(node.hasDanglingWhitespace && node.isDanglingWhitespaceSensitive && node.blockEndPosition.end !== node.blockEndPosition.start ? line : "");
      }
      return printTag([
        (0, utils_1.forceBreakContent)(node) ? breakParent : "",
        indent([
          printLineBeforeChildren(),
          (0, children_1.printChildren)(path, options, print, {
            leadingSpaceGroupId: elementGroupId,
            trailingSpaceGroupId: elementGroupId
          })
        ]),
        printLineAfterChildren()
      ]);
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/liquid.js
var require_liquid2 = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/print/liquid.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.printLiquidVariableOutput = printLiquidVariableOutput;
    exports.printLiquidBlockStart = printLiquidBlockStart;
    exports.printLiquidBlockEnd = printLiquidBlockEnd;
    exports.printLiquidTag = printLiquidTag;
    exports.printLiquidRawTag = printLiquidRawTag;
    exports.printLiquidDoc = printLiquidDoc;
    exports.printLiquidDocParam = printLiquidDocParam;
    exports.printLiquidDocExample = printLiquidDocExample;
    exports.printLiquidDocDescription = printLiquidDocDescription;
    exports.printLiquidDocPrompt = printLiquidDocPrompt;
    exports.printLiquidBranch = printLiquidBranch;
    var liquid_html_parser_1 = require_dist();
    var prettier_1 = require_prettier();
    var utils_1 = require_utils2();
    var utils_2 = require_utils3();
    var children_1 = require_children();
    var LIQUID_TAGS_THAT_ALWAYS_BREAK = ["for", "case"];
    var { builders, utils } = prettier_1.doc;
    var { group, hardline, ifBreak, indent, join, line, softline, literalline } = builders;
    var { replaceEndOfLine } = prettier_1.doc.utils;
    function printLiquidVariableOutput(path, _options, print, { leadingSpaceGroupId, trailingSpaceGroupId }) {
      const node = path.getValue();
      const whitespaceStart = (0, utils_2.getWhitespaceTrim)(node.whitespaceStart, (0, utils_2.hasMeaningfulLackOfLeadingWhitespace)(node), leadingSpaceGroupId);
      const whitespaceEnd = (0, utils_2.getWhitespaceTrim)(node.whitespaceEnd, (0, utils_2.hasMeaningfulLackOfTrailingWhitespace)(node), trailingSpaceGroupId);
      if (typeof node.markup !== "string") {
        const whitespace = node.markup.filters.length > 0 ? line : " ";
        return group([
          "{{",
          whitespaceStart,
          indent([whitespace, path.call((p) => print(p), "markup")]),
          whitespace,
          whitespaceEnd,
          "}}"
        ]);
      }
      const lines = (0, utils_2.markupLines)(node.markup);
      if (lines.length > 1) {
        return group([
          "{{",
          whitespaceStart,
          indent([hardline, join(hardline, lines.map(utils_2.trim))]),
          hardline,
          whitespaceEnd,
          "}}"
        ]);
      }
      return group(["{{", whitespaceStart, " ", node.markup, " ", whitespaceEnd, "}}"]);
    }
    function printNamedLiquidBlockStart(path, _options, print, args, whitespaceStart, whitespaceEnd) {
      const node = path.getValue();
      const { isLiquidStatement } = args;
      const { wrapper, prefix, suffix } = (() => {
        if (isLiquidStatement) {
          return {
            wrapper: utils.removeLines,
            prefix: "",
            suffix: () => ""
          };
        } else {
          return {
            wrapper: group,
            prefix: ["{%", whitespaceStart, " "],
            suffix: (trailingWhitespace) => [trailingWhitespace, whitespaceEnd, "%}"]
          };
        }
      })();
      const tag = (trailingWhitespace) => wrapper([
        ...prefix,
        node.name,
        " ",
        indent(path.call((p) => print(p, args), "markup")),
        ...suffix(trailingWhitespace)
      ]);
      const tagWithArrayMarkup = (whitespace) => wrapper([
        ...prefix,
        node.name,
        " ",
        indent([
          join([",", line], path.map((p) => print(p, args), "markup"))
        ]),
        ...suffix(whitespace)
      ]);
      switch (node.name) {
        case liquid_html_parser_1.NamedTags.echo: {
          const trailingWhitespace = node.markup.filters.length > 0 ? line : " ";
          return tag(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.assign: {
          const trailingWhitespace = node.markup.value.filters.length > 0 ? line : " ";
          return tag(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.cycle: {
          const whitespace = node.markup.args.length > 1 ? line : " ";
          return wrapper([
            ...prefix,
            node.name,
            // We want to break after the groupName
            node.markup.groupName ? " " : "",
            indent(path.call((p) => print(p, args), "markup")),
            ...suffix(whitespace)
          ]);
        }
        case liquid_html_parser_1.NamedTags.content_for: {
          const markup = node.markup;
          const trailingWhitespace = markup.args.length > 0 ? line : " ";
          return tag(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.include:
        case liquid_html_parser_1.NamedTags.render: {
          const markup = node.markup;
          const trailingWhitespace = markup.args.length > 0 || markup.variable && markup.alias ? line : " ";
          return tag(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.capture:
        case liquid_html_parser_1.NamedTags.increment:
        case liquid_html_parser_1.NamedTags.decrement:
        case liquid_html_parser_1.NamedTags.layout:
        case liquid_html_parser_1.NamedTags.section:
        case liquid_html_parser_1.NamedTags.partial: {
          return tag(" ");
        }
        case liquid_html_parser_1.NamedTags.block: {
          const trailingWhitespace = node.markup.args.length > 0 ? line : " ";
          return tag(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.sections: {
          return tag(" ");
        }
        /*
         * `ifchanged` has no markup (`markup: null`), so we print just the
         * tag name — there is nothing to render between the name and `%}`.
         */
        case liquid_html_parser_1.NamedTags.ifchanged: {
          return wrapper([...prefix, node.name, ...suffix(" ")]);
        }
        case liquid_html_parser_1.NamedTags.form: {
          const trailingWhitespace = node.markup.length > 1 ? line : " ";
          return tagWithArrayMarkup(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.tablerow:
        case liquid_html_parser_1.NamedTags.for: {
          const trailingWhitespace = node.markup.reversed || node.markup.args.length > 0 ? line : " ";
          return tag(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.paginate: {
          return tag(line);
        }
        case liquid_html_parser_1.NamedTags.if:
        case liquid_html_parser_1.NamedTags.elsif:
        case liquid_html_parser_1.NamedTags.unless: {
          const trailingWhitespace = [liquid_html_parser_1.NodeTypes.Comparison, liquid_html_parser_1.NodeTypes.LogicalExpression].includes(node.markup.type) ? line : " ";
          return tag(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.case: {
          return tag(" ");
        }
        case liquid_html_parser_1.NamedTags.when: {
          const trailingWhitespace = node.markup.length > 1 ? line : " ";
          return tagWithArrayMarkup(trailingWhitespace);
        }
        case liquid_html_parser_1.NamedTags.liquid: {
          return group([
            ...prefix,
            node.name,
            indent([
              hardline,
              join(hardline, path.map((p) => {
                const curr = p.getValue();
                return [
                  getSpaceBetweenLines(curr.prev, curr),
                  print(p, { ...args, isLiquidStatement: true })
                ];
              }, "markup"))
            ]),
            ...suffix(hardline)
          ]);
        }
        default: {
          return (0, utils_1.assertNever)(node);
        }
      }
    }
    function printLiquidStatement(path, _options, _print, _args) {
      const node = path.getValue();
      const shouldSkipLeadingSpace = node.markup.trim() === "" || node.name === "#" && node.markup.startsWith("#");
      return prettier_1.doc.utils.removeLines([node.name, shouldSkipLeadingSpace ? "" : " ", node.markup]);
    }
    function printLiquidBlockStart(path, options, print, args = {}) {
      const node = path.getValue();
      const { leadingSpaceGroupId, trailingSpaceGroupId } = args;
      if (!node.name)
        return "";
      const whitespaceStart = (0, utils_2.getWhitespaceTrim)(node.whitespaceStart, needsBlockStartLeadingWhitespaceStrippingOnBreak(node), leadingSpaceGroupId);
      const whitespaceEnd = (0, utils_2.getWhitespaceTrim)(node.whitespaceEnd, needsBlockStartTrailingWhitespaceStrippingOnBreak(node), trailingSpaceGroupId);
      if (typeof node.markup !== "string") {
        return printNamedLiquidBlockStart(path, options, print, args, whitespaceStart, whitespaceEnd);
      }
      if (args.isLiquidStatement) {
        return printLiquidStatement(path, options, print, args);
      }
      const lines = (0, utils_2.markupLines)(node.markup);
      if (node.name === "liquid") {
        return group([
          "{%",
          whitespaceStart,
          " ",
          node.name,
          indent([hardline, join(hardline, (0, utils_2.reindent)(lines, true))]),
          hardline,
          whitespaceEnd,
          "%}"
        ]);
      }
      if (lines.length > 1) {
        return group([
          "{%",
          whitespaceStart,
          indent([hardline, node.name, " ", join(hardline, lines.map(utils_2.trim))]),
          hardline,
          whitespaceEnd,
          "%}"
        ]);
      }
      const markup = node.markup;
      const printedMarkup = markup && !liquid_html_parser_1.TAGS_WITHOUT_MARKUP.includes(node.name) ? ` ${markup}` : "";
      return group(["{%", whitespaceStart, " ", node.name, printedMarkup, " ", whitespaceEnd, "%}"]);
    }
    function printLiquidBlockEnd(path, _options, _print, args = {}) {
      const node = path.getValue();
      const { isLiquidStatement, leadingSpaceGroupId, trailingSpaceGroupId } = args;
      if (!node.children || !node.blockEndPosition)
        return "";
      if (isLiquidStatement) {
        return ["end", node.name];
      }
      const whitespaceStart = (0, utils_2.getWhitespaceTrim)(node.delimiterWhitespaceStart ?? "", needsBlockEndLeadingWhitespaceStrippingOnBreak(node), leadingSpaceGroupId);
      const whitespaceEnd = (0, utils_2.getWhitespaceTrim)(node.delimiterWhitespaceEnd ?? "", (0, utils_2.hasMeaningfulLackOfTrailingWhitespace)(node), trailingSpaceGroupId);
      return group(["{%", whitespaceStart, ` end${node.name} `, whitespaceEnd, "%}"]);
    }
    function getNodeContent(node) {
      if (!node.children || !node.blockEndPosition)
        return "";
      return node.source.slice(node.blockStartPosition.end, node.blockEndPosition.start);
    }
    function printLiquidTag(path, options, print, args) {
      const { leadingSpaceGroupId, trailingSpaceGroupId } = args;
      const node = path.getValue();
      if (!node.children || !node.blockEndPosition) {
        return printLiquidBlockStart(path, options, print, args);
      }
      if (!args.isLiquidStatement && (0, utils_2.shouldPreserveContent)(node)) {
        return [
          printLiquidBlockStart(path, options, print, {
            ...args,
            leadingSpaceGroupId,
            trailingSpaceGroupId: utils_2.FORCE_FLAT_GROUP_ID
          }),
          ...replaceEndOfLine(getNodeContent(node)),
          printLiquidBlockEnd(path, options, print, {
            ...args,
            leadingSpaceGroupId: utils_2.FORCE_FLAT_GROUP_ID,
            trailingSpaceGroupId
          })
        ];
      }
      const tagGroupId = /* @__PURE__ */ Symbol("tag-group");
      const innerWhitespaceGroupId = (0, utils_2.isEmpty)(node.children) ? utils_2.FORCE_FLAT_GROUP_ID : tagGroupId;
      const blockStart = printLiquidBlockStart(path, options, print, {
        ...args,
        leadingSpaceGroupId,
        trailingSpaceGroupId: innerWhitespaceGroupId
      });
      const blockEnd = printLiquidBlockEnd(path, options, print, {
        ...args,
        leadingSpaceGroupId: innerWhitespaceGroupId,
        trailingSpaceGroupId
      });
      let body = [];
      if ((0, liquid_html_parser_1.isBranchedTag)(node) || node.name === "tablerow") {
        body = cleanDoc(path.map((p) => print(p, {
          ...args,
          leadingSpaceGroupId: tagGroupId,
          trailingSpaceGroupId: tagGroupId
        }), "children"));
        if (node.name === "case")
          body = indent(body);
      } else if (node.children.length > 0) {
        body = indent([
          innerLeadingWhitespace(node),
          (0, children_1.printChildren)(path, options, print, {
            ...args,
            leadingSpaceGroupId: tagGroupId,
            trailingSpaceGroupId: tagGroupId
          })
        ]);
      }
      return group([blockStart, body, innerTrailingWhitespace(node, args), blockEnd], {
        id: tagGroupId,
        shouldBreak: LIQUID_TAGS_THAT_ALWAYS_BREAK.includes(node.name) || (0, utils_2.originallyHadLineBreaks)(path, options) || (0, utils_2.isAttributeNode)(node) || (0, utils_2.isDeeplyNested)(node)
      });
    }
    function printLiquidRawTag(path, options, print, { isLiquidStatement }) {
      let body = [];
      const node = path.getValue();
      const hasEmptyBody = node.body.value.trim() === "";
      const shouldPrintAsIs = node.isIndentationSensitive || !(0, utils_2.hasLineBreakInRange)(node.source, node.body.position.start, node.body.position.end);
      const blockStart = isLiquidStatement ? [node.name] : group([
        "{%",
        node.whitespaceStart,
        " ",
        node.name,
        " ",
        /*
         * Argument-less raw tags such as `style` keep no markup. When one
         * carries stray arguments, e.g. `{% style what %}`, we strip them
         * instead of printing the invalid text; other raw tags keep their
         * markup as before.
         */
        node.markup && !liquid_html_parser_1.TAGS_WITHOUT_MARKUP.includes(node.name) ? `${node.markup} ` : "",
        node.whitespaceEnd,
        "%}"
      ]);
      const blockEnd = isLiquidStatement ? ["end", node.name] : ["{%", node.whitespaceStart, " ", "end", node.name, " ", node.whitespaceEnd, "%}"];
      if (shouldPrintAsIs) {
        body = [node.source.slice(node.blockStartPosition.end, node.blockEndPosition.start)];
      } else if (hasEmptyBody) {
        body = [hardline];
      } else {
        body = [path.call((p) => print(p), "body")];
      }
      return [blockStart, ...body, blockEnd];
    }
    function printLiquidDoc(path, _options, print, _args) {
      const nodes = path.map((p) => print(p), "nodes");
      if (nodes.length === 0)
        return [];
      const lines = [nodes[0]];
      for (let i = 1; i < nodes.length; i++) {
        lines.push(hardline);
        if (nodes[i - 1][0] !== nodes[i][0]) {
          lines.push(hardline);
        }
        lines.push(nodes[i]);
      }
      return [indent([hardline, lines]), hardline];
    }
    function printLiquidDocParam(path, options, _print, _args) {
      const node = path.getValue();
      if (node.paramName.value === "") {
        const raw = node.source.slice(node.position.start, node.position.end);
        return ["@param", raw.slice("@param".length)];
      }
      const parts = ["@param"];
      if (node.paramType?.value) {
        parts.push(" ", `{${node.paramType.value.trim()}}`);
      }
      if (node.required) {
        parts.push(" ", node.paramName.value.trim());
      } else {
        parts.push(" ", `[${node.paramName.value.trim()}]`);
      }
      if (node.paramDescription?.value) {
        const normalizedDescription = node.paramDescription.value.replace(/\s+/g, " ").trim();
        if (options.liquidDocParamDash) {
          parts.push(" - ", normalizedDescription);
        } else {
          parts.push(" ", normalizedDescription);
        }
      }
      return parts;
    }
    function printLiquidDocExample(path, options, _print, _args) {
      const node = path.getValue();
      const parts = ["@example"];
      const content = node.content.value;
      if (content.trimEnd().includes("\n") || !node.isInline) {
        parts.push(hardline);
      } else {
        parts.push(" ");
      }
      parts.push(content.trim());
      return parts;
    }
    function printLiquidDocDescription(path, options, _print, _args) {
      const node = path.getValue();
      const parts = [];
      const content = node.content.value;
      if (node.isImplicit) {
        parts.push(content.trim());
        return parts;
      }
      parts.push("@description");
      if (content.trimEnd().includes("\n") || !node.isInline) {
        parts.push(hardline);
      } else {
        parts.push(" ");
      }
      parts.push(content.trim());
      return parts;
    }
    function printLiquidDocPrompt(path, options, _print, _args) {
      const node = path.getValue();
      return ["@prompt", node.content.value.trimEnd()];
    }
    function innerLeadingWhitespace(node) {
      if (!node.firstChild) {
        if (node.isDanglingWhitespaceSensitive && node.hasDanglingWhitespace) {
          return line;
        } else {
          return "";
        }
      }
      if (node.firstChild.hasLeadingWhitespace && node.firstChild.isLeadingWhitespaceSensitive) {
        return line;
      }
      return softline;
    }
    function innerTrailingWhitespace(node, args) {
      if (!args.isLiquidStatement && (0, utils_2.shouldPreserveContent)(node) || node.type === liquid_html_parser_1.NodeTypes.LiquidBranch || !node.blockEndPosition || !node.lastChild) {
        return "";
      }
      if (node.lastChild.hasTrailingWhitespace && node.lastChild.isTrailingWhitespaceSensitive) {
        return line;
      }
      return softline;
    }
    function printLiquidDefaultBranch(path, options, print, args) {
      const branch = path.getValue();
      const parentNode = path.getParentNode();
      const shouldCollapseSpace = (0, utils_2.isEmpty)(branch.children) && parentNode.children.length === 1;
      if (shouldCollapseSpace)
        return "";
      const isBranchEmptyWithoutSpace = (0, utils_2.isEmpty)(branch.children) && !branch.hasDanglingWhitespace;
      if (isBranchEmptyWithoutSpace)
        return "";
      if (branch.hasDanglingWhitespace) {
        return ifBreak("", " ");
      }
      const shouldAddTrailingNewline = branch.next && branch.children.length > 0 && branch.source.slice((0, utils_2.last)(branch.children).position.end, branch.next.position.start).replace(/ |\t/g, "").length >= 2;
      return indent([
        innerLeadingWhitespace(parentNode),
        (0, children_1.printChildren)(path, options, print, args),
        shouldAddTrailingNewline ? literalline : ""
      ]);
    }
    function printLiquidBranch(path, options, print, args) {
      const branch = path.getValue();
      const isDefaultBranch = !branch.name;
      if (isDefaultBranch) {
        return printLiquidDefaultBranch(path, options, print, args);
      }
      const leftSibling = branch.prev;
      const shouldCollapseSpace = leftSibling && (0, utils_2.isEmpty)(leftSibling.children);
      const outerLeadingWhitespace = branch.hasLeadingWhitespace && !shouldCollapseSpace ? line : softline;
      const shouldAddTrailingNewline = branch.next && branch.children.length > 0 && branch.source.slice((0, utils_2.last)(branch.children).position.end, branch.next.position.start).replace(/ |\t/g, "").length >= 2;
      return [
        outerLeadingWhitespace,
        printLiquidBlockStart(path, options, print, args),
        indent([
          innerLeadingWhitespace(branch),
          (0, children_1.printChildren)(path, options, print, args),
          shouldAddTrailingNewline ? literalline : ""
        ])
      ];
    }
    function needsBlockStartLeadingWhitespaceStrippingOnBreak(node) {
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.LiquidTag: {
          return !(0, utils_2.isAttributeNode)(node) && (0, utils_2.hasMeaningfulLackOfLeadingWhitespace)(node);
        }
        case liquid_html_parser_1.NodeTypes.LiquidBranch: {
          return !(0, utils_2.isAttributeNode)(node.parentNode) && (0, utils_2.hasMeaningfulLackOfLeadingWhitespace)(node);
        }
        default: {
          return (0, utils_1.assertNever)(node);
        }
      }
    }
    function needsBlockStartTrailingWhitespaceStrippingOnBreak(node) {
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.LiquidTag: {
          if ((0, liquid_html_parser_1.isBranchedTag)(node)) {
            return needsBlockStartLeadingWhitespaceStrippingOnBreak(node.firstChild);
          }
          if (!node.children) {
            return (0, utils_2.hasMeaningfulLackOfTrailingWhitespace)(node);
          }
          return (0, utils_2.isEmpty)(node.children) ? (0, utils_2.hasMeaningfulLackOfDanglingWhitespace)(node) : (0, utils_2.hasMeaningfulLackOfLeadingWhitespace)(node.firstChild);
        }
        case liquid_html_parser_1.NodeTypes.LiquidBranch: {
          if ((0, utils_2.isAttributeNode)(node.parentNode)) {
            return false;
          }
          return node.firstChild ? (0, utils_2.hasMeaningfulLackOfLeadingWhitespace)(node.firstChild) : (0, utils_2.hasMeaningfulLackOfDanglingWhitespace)(node);
        }
        default: {
          return (0, utils_1.assertNever)(node);
        }
      }
    }
    function needsBlockEndLeadingWhitespaceStrippingOnBreak(node) {
      if (!node.children) {
        throw new Error("Should only call needsBlockEndLeadingWhitespaceStrippingOnBreak for tags that have closing tags");
      } else if ((0, utils_2.isAttributeNode)(node)) {
        return false;
      } else if ((0, liquid_html_parser_1.isBranchedTag)(node)) {
        return (0, utils_2.hasMeaningfulLackOfTrailingWhitespace)(node.lastChild);
      } else if ((0, utils_2.isEmpty)(node.children)) {
        return (0, utils_2.hasMeaningfulLackOfDanglingWhitespace)(node);
      } else {
        return (0, utils_2.hasMeaningfulLackOfTrailingWhitespace)(node.lastChild);
      }
    }
    function cleanDoc(doc) {
      return doc.filter((x) => x !== "");
    }
    function getSpaceBetweenLines(prev, curr) {
      if (!prev)
        return "";
      const source = curr.source;
      const whitespaceBetweenNodes = source.slice(prev.position.end, curr.position.start);
      const hasMoreThanOneNewLine = (whitespaceBetweenNodes.match(/\n/g) || []).length > 1;
      return hasMoreThanOneNewLine ? hardline : "";
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/printer-liquid-html.js
var require_printer_liquid_html = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/printer-liquid-html.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.printerLiquidHtml3 = exports.printerLiquidHtml2 = void 0;
    var liquid_html_parser_1 = require_dist();
    var prettier_1 = require_prettier();
    var types_1 = require_types2();
    var utils_1 = require_utils2();
    var embed_1 = require_embed();
    var print_preprocess_1 = require_print_preprocess();
    var children_1 = require_children();
    var element_1 = require_element();
    var liquid_1 = require_liquid2();
    var tag_1 = require_tag();
    var utils_2 = require_utils3();
    var { builders, utils } = prettier_1.doc;
    var { fill, group, hardline, dedentToRoot, ifBreak, indent, join, line, softline } = builders;
    var { replaceEndOfLine } = utils;
    var oppositeQuotes = {
      '"': "'",
      "'": '"'
    };
    function printAttributeName(path, _options, print) {
      const node = path.getValue();
      node.name;
      return join("", path.map((part) => {
        const value = part.getValue();
        if (typeof value === "string") {
          return value;
        } else {
          return utils.removeLines(print(part));
        }
      }, "name"));
    }
    function printAttribute(path, options, print) {
      const node = path.getValue();
      const attrGroupId = /* @__PURE__ */ Symbol("attr-group-id");
      const value = formatAttributeValueQuotes(node, options);
      const preferredQuote = options.singleQuote ? `'` : `"`;
      const attributeValueContainsQuote = !!node.value.find((valueNode) => (0, utils_2.isTextLikeNode)(valueNode) && valueNode.value.includes(preferredQuote));
      const quote = attributeValueContainsQuote ? oppositeQuotes[preferredQuote] : preferredQuote;
      const valueStartsOnItsOwnLine = /^[ \t]*\r?\n/.test(value);
      const lines = (0, utils_2.reindent)((0, utils_2.bodyLines)(value), !valueStartsOnItsOwnLine);
      return [
        printAttributeName(path, options, print),
        "=",
        quote,
        (0, utils_2.hasLineBreakInRange)(node.source, node.attributePosition.start, node.attributePosition.end) ? group([indent([softline, join(hardline, lines)]), softline], {
          id: attrGroupId
        }) : value,
        quote
      ];
    }
    function formatAttributeValueQuotes(node, options) {
      let value = node.source.slice(node.attributePosition.start, node.attributePosition.end);
      const replacements = /* @__PURE__ */ new Map();
      for (const valueNode of node.value) {
        if ((0, utils_2.isTextLikeNode)(valueNode))
          continue;
        (0, liquid_html_parser_1.walk)(valueNode, (child) => {
          if (child.type !== liquid_html_parser_1.NodeTypes.String || typeof child.single !== "boolean") {
            return;
          }
          const stringNode = child;
          const start = stringNode.position.start - node.attributePosition.start;
          const end = stringNode.position.end - node.attributePosition.start;
          if (start < 0 || end > value.length || end - start < 2)
            return;
          const rawString = value.slice(start, end);
          const originalQuote = stringNode.single ? "'" : '"';
          if (rawString[0] !== originalQuote || rawString[rawString.length - 1] !== originalQuote) {
            return;
          }
          replacements.set(start, { end, quote: getLiquidStringQuote(stringNode.value, options) });
        });
      }
      for (const [start, replacement] of [...replacements.entries()].sort(([a], [b]) => b - a)) {
        const { end, quote } = replacement;
        value = `${value.slice(0, start)}${quote}${value.slice(start + 1, end - 1)}${quote}${value.slice(end)}`;
      }
      return value;
    }
    function getLiquidStringQuote(value, options) {
      const preferredQuote = options.liquidSingleQuote ? "'" : '"';
      return value.includes(preferredQuote) ? oppositeQuotes[preferredQuote] : preferredQuote;
    }
    function isYamlFrontMatter(node) {
      return node.parentNode && node.parentNode.type === liquid_html_parser_1.NodeTypes.Document && !node.prev && /^---\r?\n/.test(node.value);
    }
    function printTextNode(path, options, _print) {
      const node = path.getValue();
      if (isYamlFrontMatter(node))
        return node.value;
      if (node.value.match(/^\s*$/))
        return "";
      const text = node.value;
      if ((0, utils_2.isPreLikeNode)(node)) {
        return [
          (0, tag_1.printOpeningTagPrefix)(node, options),
          replaceEndOfLine(text),
          (0, tag_1.printClosingTagSuffix)(node, options)
        ];
      }
      const paragraphs = text.split(/(\r?\n){2,}/).filter(Boolean).map((curr) => {
        let doc = [];
        const words = curr.trim().split(/\s+/g);
        let isFirst = true;
        for (let j = 0; j < words.length; j++) {
          const word = words[j];
          if (isFirst) {
            isFirst = false;
          } else {
            doc.push(line);
          }
          doc.push(word);
        }
        return fill(doc);
      });
      return [
        (0, tag_1.printOpeningTagPrefix)(node, options),
        join(hardline, paragraphs),
        (0, tag_1.printClosingTagSuffix)(node, options)
      ];
    }
    function printNode(path, options, print, args = {}) {
      const node = path.getValue();
      if (node.type === "BlockArrayLiteral") {
        return [
          "[",
          join([",", line], path.map((p) => print(p), "elements")),
          "]"
        ];
      }
      switch (node.type) {
        case liquid_html_parser_1.NodeTypes.Document: {
          return [(0, children_1.printChildren)(path, options, print, args), hardline];
        }
        case liquid_html_parser_1.NodeTypes.HtmlElement: {
          return (0, element_1.printElement)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.HtmlDanglingMarkerClose: {
          return (0, element_1.printElement)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.HtmlVoidElement: {
          return (0, element_1.printElement)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.HtmlSelfClosingElement: {
          return (0, element_1.printElement)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.HtmlRawNode: {
          return (0, element_1.printElement)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.RawMarkup: {
          if (node.parentNode?.type === liquid_html_parser_1.NodeTypes.LiquidRawTag && node.parentNode.name === "doc") {
            return (0, liquid_1.printLiquidDoc)(path, options, print, args);
          }
          const isRawMarkupIdentationSensitive = () => {
            switch (node.kind) {
              case liquid_html_parser_1.RawMarkupKinds.typescript:
              case liquid_html_parser_1.RawMarkupKinds.javascript: {
                return node.value.includes("`");
              }
              default: {
                return false;
              }
            }
          };
          if (isRawMarkupIdentationSensitive()) {
            return [node.value.trimEnd(), hardline];
          }
          const parentNode = node.parentNode;
          const shouldNotIndentBody = parentNode && parentNode.type === liquid_html_parser_1.NodeTypes.LiquidRawTag && parentNode.name === "schema" && !options.indentSchema;
          const shouldIndentBody = node.kind !== liquid_html_parser_1.RawMarkupKinds.markdown && !shouldNotIndentBody;
          const lines = (0, utils_2.bodyLines)(node.value);
          const rawFirstLineIsntIndented = !!node.value.split(/\r?\n/)[0]?.match(/\S/);
          const shouldSkipFirstLine = rawFirstLineIsntIndented;
          const body = lines.length > 0 && lines.find((line2) => line2.trim() !== "") ? join(hardline, (0, utils_2.reindent)(lines, shouldSkipFirstLine)) : softline;
          if (shouldIndentBody) {
            return [indent([hardline, body]), hardline];
          } else {
            return [dedentToRoot([hardline, body]), hardline];
          }
        }
        case liquid_html_parser_1.NodeTypes.LiquidVariableOutput: {
          return (0, liquid_1.printLiquidVariableOutput)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.LiquidRawTag: {
          return (0, liquid_1.printLiquidRawTag)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.LiquidTag: {
          return (0, liquid_1.printLiquidTag)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.LiquidBranch: {
          return (0, liquid_1.printLiquidBranch)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.AttrEmpty: {
          return printAttributeName(path, options, print);
        }
        case liquid_html_parser_1.NodeTypes.AttrUnquoted:
        case liquid_html_parser_1.NodeTypes.AttrSingleQuoted:
        case liquid_html_parser_1.NodeTypes.AttrDoubleQuoted: {
          return printAttribute(path, options, print);
        }
        case liquid_html_parser_1.NodeTypes.HtmlDoctype: {
          if (!node.legacyDoctypeString)
            return "<!doctype html>";
          return node.source.slice(node.position.start, node.position.end);
        }
        case liquid_html_parser_1.NodeTypes.HtmlComment: {
          const { blockStartPosition: open, blockEndPosition: close } = node;
          if (open.start === open.end || close.start === close.end) {
            let text = node.source.slice(node.position.start, node.position.end);
            if (open.start === open.end)
              text = text.trimStart();
            if (close.start === close.end)
              text = text.trimEnd();
            return text;
          }
          const conditionalComment = (0, liquid_html_parser_1.getConditionalComment)(node.source.slice(node.position.start, node.position.end));
          if (conditionalComment) {
            const { startTag, body, endTag } = conditionalComment;
            return [
              startTag,
              group([indent([line, join(hardline, (0, utils_2.reindent)((0, utils_2.bodyLines)(body), true))]), line]),
              endTag
            ];
          }
          if (node.body.includes("prettier-ignore") || node.body.startsWith("display:") || node.body.startsWith("white-space:")) {
            return node.source.slice(node.position.start, node.position.end);
          }
          return [
            "<!--",
            group([indent([line, join(hardline, (0, utils_2.reindent)((0, utils_2.bodyLines)(node.body), true))]), line]),
            "-->"
          ];
        }
        case liquid_html_parser_1.NodeTypes.AssignMarkup: {
          return [node.name, " = ", path.call((p) => print(p), "value")];
        }
        case liquid_html_parser_1.NodeTypes.CycleMarkup: {
          const doc = [];
          if (node.groupName) {
            doc.push(path.call((p) => print(p), "groupName"), ":");
          }
          const whitespace = node.args.length > 1 ? line : " ";
          doc.push(whitespace, join([",", whitespace], path.map((p) => print(p), "args")));
          return doc;
        }
        case liquid_html_parser_1.NodeTypes.ForMarkup: {
          const doc = [node.variableName, " in ", path.call((p) => print(p), "collection")];
          if (node.reversed) {
            doc.push(line, "reversed");
          }
          if (node.args.length > 0) {
            doc.push([
              line,
              join(line, path.map((p) => print(p), "args"))
            ]);
          }
          return doc;
        }
        case liquid_html_parser_1.NodeTypes.PaginateMarkup: {
          const doc = [
            path.call((p) => print(p), "collection"),
            line,
            "by ",
            path.call((p) => print(p), "pageSize")
          ];
          if (node.args.length > 0) {
            doc.push([
              ",",
              line,
              join([",", line], path.map((p) => print(p), "args"))
            ]);
          }
          return doc;
        }
        case liquid_html_parser_1.NodeTypes.ContentForMarkup: {
          const contentForType = path.call((p) => print(p), "contentForType");
          const doc = [contentForType];
          if (node.args.length > 0) {
            doc.push(",", line, join([",", line], path.map((p) => print(p), "args")));
          }
          return doc;
        }
        case liquid_html_parser_1.NodeTypes.BlockMarkup: {
          const name = path.call((p) => print(p), "name");
          if (node.args.length === 0)
            return name;
          return [
            name,
            ",",
            line,
            join([",", line], path.map((p) => print(p), "args")),
            ifBreak(",")
          ];
        }
        case liquid_html_parser_1.NodeTypes.SectionMarkup: {
          const doc = [path.call((p) => print(p), "name")];
          if (node.args.length > 0) {
            doc.push(",", line, join([",", line], path.map((p) => print(p), "args")));
          }
          return doc;
        }
        case liquid_html_parser_1.NodeTypes.RenderMarkup: {
          const snippet = path.call((p) => print(p), "snippet");
          const doc = [snippet];
          if (node.variable) {
            const whitespace = node.alias?.value ? line : " ";
            doc.push(whitespace, path.call((p) => print(p), "variable"));
          }
          if (node.alias?.value) {
            doc.push(" ", "as", " ", node.alias.value);
          }
          if (node.args.length > 0) {
            doc.push(",", line, join([",", line], path.map((p) => print(p), "args")));
          }
          return doc;
        }
        case liquid_html_parser_1.NodeTypes.RenderVariableExpression: {
          return [node.kind, " ", path.call((p) => print(p), "name")];
        }
        case liquid_html_parser_1.NodeTypes.RenderAliasExpression: {
          return node.value;
        }
        case liquid_html_parser_1.NodeTypes.LogicalExpression: {
          return [
            path.call((p) => print(p), "left"),
            line,
            node.relation,
            " ",
            path.call((p) => print(p), "right")
          ];
        }
        case liquid_html_parser_1.NodeTypes.Comparison: {
          return group([
            path.call((p) => print(p), "left"),
            indent([line, node.comparator, " ", path.call((p) => print(p), "right")])
          ]);
        }
        case liquid_html_parser_1.NodeTypes.LiquidVariable: {
          const name = path.call((p) => print(p), "expression");
          let filters = "";
          if (node.filters.length > 0) {
            filters = [
              line,
              join(line, path.map((p) => print(p), "filters"))
            ];
          }
          return [name, filters];
        }
        case liquid_html_parser_1.NodeTypes.LiquidFilter: {
          let args2 = [];
          if (node.args.length > 0) {
            const printed = path.map((p) => print(p), "args");
            const shouldPrintFirstArgumentSameLine = node.args[0].type !== liquid_html_parser_1.NodeTypes.NamedArgument;
            if (shouldPrintFirstArgumentSameLine) {
              const [firstDoc, ...rest] = printed;
              const restDoc = (0, utils_2.isEmpty)(rest) ? "" : indent([",", line, join([",", line], rest)]);
              args2 = [": ", firstDoc, restDoc];
            } else {
              args2 = [":", indent([line, join([",", line], printed)])];
            }
          }
          return group(["| ", node.name, ...args2]);
        }
        case liquid_html_parser_1.NodeTypes.NamedArgument: {
          return [node.name, ": ", path.call((p) => print(p), "value")];
        }
        case liquid_html_parser_1.NodeTypes.TextNode: {
          return printTextNode(path, options, print);
        }
        case liquid_html_parser_1.NodeTypes.YAMLFrontmatter: {
          return ["---", hardline, node.body, "---"];
        }
        case liquid_html_parser_1.NodeTypes.BooleanExpression: {
          return path.call((p) => print(p), "condition");
        }
        case liquid_html_parser_1.NodeTypes.String: {
          const quote = getLiquidStringQuote(node.value, options);
          return [quote, node.value, quote];
        }
        case liquid_html_parser_1.NodeTypes.Number: {
          if (args.truncate) {
            return node.value.replace(/\.\d+$/, "");
          } else {
            return node.value;
          }
        }
        case liquid_html_parser_1.NodeTypes.Range: {
          return [
            "(",
            path.call((p) => print(p, { truncate: true }), "start"),
            "..",
            path.call((p) => print(p, { truncate: true }), "end"),
            ")"
          ];
        }
        case liquid_html_parser_1.NodeTypes.LiquidLiteral: {
          if (node.keyword === "nil") {
            return "null";
          }
          return node.keyword;
        }
        case liquid_html_parser_1.NodeTypes.VariableLookup: {
          const doc = [];
          if (node.name) {
            doc.push(node.name);
          }
          const lookups = path.map((lookupPath, index) => {
            const lookup = lookupPath.getValue();
            switch (lookup.type) {
              case liquid_html_parser_1.NodeTypes.String: {
                const value = lookup.value;
                const isGlobalStringLookup = index === 0 && !node.name;
                if (!isGlobalStringLookup && /^\D/.test(value) && /^[a-z0-9_]+\??$/i.test(value)) {
                  return [".", value];
                }
                return ["[", print(lookupPath), "]"];
              }
              default: {
                return ["[", print(lookupPath), "]"];
              }
            }
          }, "lookups");
          return [...doc, ...lookups];
        }
        case liquid_html_parser_1.NodeTypes.LiquidDocParamNode: {
          return (0, liquid_1.printLiquidDocParam)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.LiquidDocExampleNode: {
          return (0, liquid_1.printLiquidDocExample)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.LiquidDocDescriptionNode: {
          return (0, liquid_1.printLiquidDocDescription)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.LiquidDocPromptNode: {
          return (0, liquid_1.printLiquidDocPrompt)(path, options, print, args);
        }
        case liquid_html_parser_1.NodeTypes.LiquidErrorNode: {
          return node.source.slice(node.position.start, node.position.end);
        }
        default: {
          return (0, utils_1.assertNever)(node);
        }
      }
    }
    exports.printerLiquidHtml2 = {
      print: printNode,
      embed: embed_1.embed2,
      preprocess: print_preprocess_1.preprocess,
      getVisitorKeys(node, nonTraversableKeys) {
        return Object.keys(node).filter((key) => !nonTraversableKeys.has(key) && !types_1.nonTraversableProperties.has(key) && hasOrIsNode(node, key));
      }
    };
    exports.printerLiquidHtml3 = {
      print: printNode,
      embed: embed_1.embed3,
      preprocess: print_preprocess_1.preprocess,
      getVisitorKeys(node, nonTraversableKeys) {
        return Object.keys(node).filter((key) => !nonTraversableKeys.has(key) && !types_1.nonTraversableProperties.has(key) && hasOrIsNode(node, key));
      }
    };
    function hasOrIsNode(node, key) {
      const v = node[key];
      return Array.isArray(v) || v !== null && typeof v === "object" && "type" in v && typeof v.type === "string";
    }
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/printer/index.js
var require_printer = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/printer/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.printers3 = exports.printers2 = void 0;
    var printer_liquid_html_1 = require_printer_liquid_html();
    var parser_1 = require_parser4();
    exports.printers2 = {
      [parser_1.liquidHtmlAstFormat]: printer_liquid_html_1.printerLiquidHtml2
    };
    exports.printers3 = {
      [parser_1.liquidHtmlAstFormat]: printer_liquid_html_1.printerLiquidHtml3
    };
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/plugin.js
var require_plugin = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/plugin.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.plugin3 = exports.plugin2 = void 0;
    var prettier_1 = require_prettier();
    var parser_1 = require_parser4();
    var printer_1 = require_printer();
    var languages = [
      {
        name: "LiquidHTML",
        parsers: [parser_1.liquidHtmlLanguageName],
        extensions: [".liquid"],
        vscodeLanguageIds: ["liquid", "Liquid"]
      }
    ];
    var options = {
      captureWhitespaceSensitivity: {
        type: "choice",
        description: "Specify the global whitespace sensitivity for the capture Liquid tag.",
        choices: [
          {
            value: "strict",
            description: "Whitespace inside {% capture var %} tags is considered significant."
          },
          {
            value: "ignore",
            description: "Whitespace inside {% capture var %} tags is considered insignificant."
          }
        ],
        category: "LIQUID",
        default: "strict",
        since: "1.5.0"
      },
      liquidSingleQuote: {
        type: "boolean",
        category: "LIQUID",
        default: true,
        description: "Use single quotes instead of double quotes in Liquid tags and objects.",
        since: "0.2.0"
      },
      embeddedSingleQuote: {
        type: "boolean",
        category: "LIQUID",
        default: true,
        description: "Use single quotes instead of double quotes in embedded languages (JavaScript, CSS, TypeScript inside <script>, <style> or Liquid equivalent).",
        since: "0.4.0"
      },
      singleLineLinkTags: {
        type: "boolean",
        category: "HTML",
        default: false,
        description: "Always print link tags on a single line to remove clutter",
        since: "0.1.0"
      },
      indentSchema: {
        type: "boolean",
        category: "LIQUID",
        default: false,
        description: "Indent the contents of the {% schema %} tag",
        since: "0.1.0"
      },
      liquidDocParamDash: {
        type: "boolean",
        category: "LIQUID",
        default: true,
        description: "Append a dash (-) to separate descriptions in {% doc %} @param annotations",
        since: "1.6.4"
      }
    };
    var defaultOptions = {
      printWidth: 120
    };
    exports.plugin2 = {
      languages,
      parsers: parser_1.parsers,
      printers: printer_1.printers2,
      options,
      defaultOptions
    };
    exports.plugin3 = {
      languages,
      parsers: parser_1.parsers,
      printers: printer_1.printers3,
      options,
      defaultOptions
    };
    var prettierMajor = prettier_1.version.split(".")[0];
    exports.default = prettierMajor === "2" ? exports.plugin2 : exports.plugin3;
  }
});

// node_modules/@shopify/prettier-plugin-liquid/dist/index.js
var require_dist2 = __commonJS({
  "node_modules/@shopify/prettier-plugin-liquid/dist/index.js"(exports, module) {
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var plugin_1 = __importDefault(require_plugin());
    module.exports = plugin_1.default;
  }
});
export default require_dist2();
/*! Bundled license information:

isobject/index.js:
  (*!
   * isobject <https://github.com/jonschlinkert/isobject>
   *
   * Copyright (c) 2014-2015, Jon Schlinkert.
   * Licensed under the MIT License.
   *)

line-column/lib/line-column.js:
  (**
   * line-column - Convert efficiently index to/from line-column in a string
   * @module  lineColumn
   * @license MIT
   *)
*/
