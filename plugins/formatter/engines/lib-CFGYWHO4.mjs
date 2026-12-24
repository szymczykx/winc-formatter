import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  require_doc
} from "./chunk-GBKEEOLI.mjs";
import {
  __commonJS
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/prettier-plugin-jinja-template/lib/jinja.js
var require_jinja = __commonJS({
  "node_modules/prettier-plugin-jinja-template/lib/jinja.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Placeholder = void 0;
    exports.Placeholder = {
      startToken: "#~",
      endToken: "~#"
    };
  }
});

// node_modules/prettier-plugin-jinja-template/lib/regex.js
var require_regex = __commonJS({
  "node_modules/prettier-plugin-jinja-template/lib/regex.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = /(?<node>\{\{(?<startDelimiterEx>(?:[\-+])?)\s*(?<expression>(?:(?=((?:'[^']*'|"[^"]*")|(?:[\s\S])))\4)*?)\s*(?<endDelimiterEx>(?:[\-+])?)\}\}|\{%(?<startDelimiter>(?:[\-+])?)\s*(?<statement>(?<keyword>\w+)(?:(?=((?:'[^']*'|"[^"]*")|(?:[\s\S])))\9)*?)\s*(?<endDelimiter>(?:[\-+])?)%\}|(?<ignoreBlock>(?:<!--\s*prettier-ignore-start\s*-->|\{#\s*prettier-ignore-start\s*#\})(?:(?:[\s\S])*?)(?:<!--\s*prettier-ignore-end\s*-->|\{#\s*prettier-ignore-end\s*#\}))|(?<comment>\{#(?:(?:[\s\S])*?)#\})|(?<htmlComment><!--(?:(?:[\s\S])*?)-->\s*)|(?<scriptBlock><script(?:(?:[\s\S])*?)>(?:(?:[\s\S])*?)<\/script>\s*)|(?<styleBlock><style(?:(?:[\s\S])*?)>(?:(?:[\s\S])*?)<\/style>\s*))/u;
  }
});

// node_modules/prettier-plugin-jinja-template/lib/parser.js
var require_parser = __commonJS({
  "node_modules/prettier-plugin-jinja-template/lib/parser.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parse = void 0;
    var jinja_1 = require_jinja();
    var regex_1 = __importDefault(require_regex());
    var NOT_FOUND = -1;
    var parse = (text) => {
      const statementStack = [];
      const root = {
        id: "0",
        type: "root",
        content: text,
        preNewLines: 0,
        originalText: text,
        index: 0,
        length: 0,
        nodes: {}
      };
      const generatePlaceholder = placeholderGenerator(text);
      let match;
      let i = 0;
      while ((match = root.content.slice(i).match(regex_1.default)) !== null) {
        if (!match.groups || match.index === void 0) {
          continue;
        }
        const matchLength = match[0].length;
        if (match.groups.scriptBlock || match.groups.styleBlock || match.groups.htmlComment) {
          i += match.index + matchLength;
          continue;
        }
        const matchText = match.groups.node;
        const expression = match.groups.expression;
        const statement = match.groups.statement;
        const ignoreBlock = match.groups.ignoreBlock;
        const comment = match.groups.comment;
        if (!matchText && !expression && !statement && !ignoreBlock && !comment) {
          continue;
        }
        const placeholder = generatePlaceholder();
        const emptyLinesBetween = root.content.slice(i, i + match.index).match(/^\s+$/) || [""];
        const preNewLines = emptyLinesBetween.length ? emptyLinesBetween[0].split("\n").length - 1 : 0;
        const node = {
          id: placeholder,
          preNewLines,
          originalText: matchText,
          index: match.index + i,
          length: matchText.length,
          nodes: root.nodes
        };
        if (comment != void 0 || ignoreBlock != void 0) {
          root.content = replaceAt(root.content, placeholder, match.index + i, matchLength);
          root.nodes[node.id] = {
            ...node,
            type: comment ? "comment" : "ignore",
            content: comment || ignoreBlock
          };
          i += match.index + placeholder.length;
        }
        if (expression != void 0) {
          const delimiter = {
            start: match.groups.startDelimiterEx,
            end: match.groups.endDelimiterEx
          };
          root.content = replaceAt(root.content, placeholder, match.index + i, matchLength);
          root.nodes[node.id] = {
            ...node,
            type: "expression",
            content: expression,
            delimiter
          };
          i += match.index + placeholder.length;
        }
        if (statement != void 0) {
          const keyword = match.groups.keyword;
          const delimiter = {
            start: match.groups.startDelimiter,
            end: match.groups.endDelimiter
          };
          if (keyword.startsWith("end")) {
            let start;
            while (!start) {
              start = statementStack.pop();
              if (!start) {
                throw new Error(`No opening statement found for closing statement "{% ${statement} %}".`);
              }
              if (keyword.replace(/end_?/, "") !== start.keyword) {
                root.content = replaceAt(root.content, start.id, start.index, start.length);
                i += start.id.length - start.length;
                start = void 0;
                continue;
              }
            }
            const end = {
              ...node,
              index: match.index + i,
              type: "statement",
              content: statement,
              keyword,
              delimiter
            };
            root.nodes[end.id] = end;
            const originalText = root.content.slice(start.index, end.index + end.length);
            const block = {
              id: generatePlaceholder(),
              type: "block",
              start,
              end,
              content: originalText.slice(start.length, originalText.length - end.length),
              preNewLines: start.preNewLines,
              containsNewLines: originalText.search("\n") !== NOT_FOUND,
              originalText,
              index: start.index,
              length: end.index + end.length - start.index,
              nodes: root.nodes
            };
            root.nodes[block.id] = block;
            root.content = replaceAt(root.content, block.id, start.index, originalText.length);
            i += match.index + block.id.length + end.length - originalText.length;
          } else {
            root.nodes[node.id] = {
              ...node,
              type: "statement",
              content: statement,
              keyword,
              delimiter
            };
            statementStack.push(root.nodes[placeholder]);
            i += match.index + matchLength;
          }
        }
      }
      for (const stmt of statementStack) {
        root.content = root.content.replace(stmt.originalText, stmt.id);
      }
      return root;
    };
    exports.parse = parse;
    var placeholderGenerator = (text) => {
      let id = 0;
      return () => {
        while (true) {
          id++;
          const placeholder = jinja_1.Placeholder.startToken + id + jinja_1.Placeholder.endToken;
          if (!text.includes(placeholder)) {
            return placeholder;
          }
        }
      };
    };
    var replaceAt = (str, replacement, start, length) => {
      return str.slice(0, start) + replacement + str.slice(start + length);
    };
  }
});

// node_modules/prettier-plugin-jinja-template/lib/printer.js
var require_printer = __commonJS({
  "node_modules/prettier-plugin-jinja-template/lib/printer.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.surroundingBlock = exports.findPlaceholders = exports.embed = exports.print = exports.getVisitorKeys = void 0;
    var doc_1 = require_doc();
    var jinja_1 = require_jinja();
    var NOT_FOUND = -1;
    process.env.PRETTIER_DEBUG = "true";
    var getVisitorKeys = (ast) => {
      if ("type" in ast) {
        return ast.type === "root" ? ["nodes"] : [];
      }
      return Object.values(ast).filter((node) => {
        return node.type === "block";
      }).map((e) => e.id);
    };
    exports.getVisitorKeys = getVisitorKeys;
    var print = (path) => {
      const node = path.getNode();
      if (!node) {
        return [];
      }
      switch (node.type) {
        case "expression":
          return printExpression(node);
        case "statement":
          return printStatement(node);
        case "comment":
          return printCommentBlock(node);
        case "ignore":
          return printIgnoreBlock(node);
      }
      return node.originalText;
    };
    exports.print = print;
    var printExpression = (node) => {
      const multiline = node.content.includes("\n");
      const expression = doc_1.builders.group(doc_1.builders.join(" ", [
        ["{{", node.delimiter.start],
        multiline ? doc_1.builders.indent(getMultilineGroup(node.content)) : node.content,
        multiline ? [doc_1.builders.hardline, node.delimiter.end, "}}"] : [node.delimiter.end, "}}"]
      ]), {
        shouldBreak: node.preNewLines > 0
      });
      return node.preNewLines > 1 ? doc_1.builders.group([doc_1.builders.trim, doc_1.builders.hardline, expression]) : expression;
    };
    var printStatement = (node) => {
      const multiline = node.content.includes("\n");
      const statemnt = doc_1.builders.group(doc_1.builders.join(" ", [
        ["{%", node.delimiter.start],
        multiline ? doc_1.builders.indent(getMultilineGroup(node.content)) : node.content,
        multiline ? [doc_1.builders.hardline, node.delimiter.end, "%}"] : [node.delimiter.end, "%}"]
      ]), { shouldBreak: node.preNewLines > 0 });
      if (["else", "elif"].includes(node.keyword) && (0, exports.surroundingBlock)(node)?.containsNewLines) {
        return [doc_1.builders.dedent(doc_1.builders.hardline), statemnt, doc_1.builders.hardline];
      }
      if (node.keyword === "set" && node.preNewLines > 1) {
        return doc_1.builders.group([doc_1.builders.trim, doc_1.builders.hardline, statemnt]);
      }
      return statemnt;
    };
    var printCommentBlock = (node) => {
      const comment = doc_1.builders.group(node.content, {
        shouldBreak: node.preNewLines > 0
      });
      return node.preNewLines > 1 ? doc_1.builders.group([doc_1.builders.trim, doc_1.builders.hardline, comment]) : comment;
    };
    var printIgnoreBlock = (node) => {
      return node.content;
    };
    var embed = () => {
      return async (textToDoc, print2, path, options) => {
        const node = path.getNode();
        if (!node || !["root", "block"].includes(node.type)) {
          return void 0;
        }
        const mapped = await Promise.all(splitAtElse(node).map(async (content) => {
          let doc;
          if (content in node.nodes) {
            doc = content;
          } else {
            doc = await textToDoc(content, {
              ...options,
              parser: "html"
            });
          }
          let ignoreDoc = false;
          return doc_1.utils.mapDoc(doc, (currentDoc) => {
            if (typeof currentDoc !== "string") {
              return currentDoc;
            }
            if (currentDoc === "<!-- prettier-ignore -->") {
              ignoreDoc = true;
              return currentDoc;
            }
            const idxs = (0, exports.findPlaceholders)(currentDoc).filter(([start, end]) => currentDoc.slice(start, end + 1) in node.nodes);
            if (!idxs.length) {
              ignoreDoc = false;
              return currentDoc;
            }
            const res = [];
            let lastEnd = 0;
            for (const [start, end] of idxs) {
              if (lastEnd < start) {
                res.push(currentDoc.slice(lastEnd, start));
              }
              const p = currentDoc.slice(start, end + 1);
              if (ignoreDoc) {
                res.push(node.nodes[p].originalText);
              } else {
                res.push(path.call(print2, "nodes", p));
              }
              lastEnd = end + 1;
            }
            if (lastEnd > 0 && currentDoc.length > lastEnd) {
              res.push(currentDoc.slice(lastEnd));
            }
            ignoreDoc = false;
            return res;
          });
        }));
        if (node.type === "block") {
          const block = buildBlock(path, print2, node, mapped);
          return node.preNewLines > 1 ? doc_1.builders.group([doc_1.builders.trim, doc_1.builders.hardline, block]) : block;
        }
        return [...mapped, doc_1.builders.hardline];
      };
    };
    exports.embed = embed;
    var getMultilineGroup = (content) => {
      const lines = content.split("\n");
      const minIndent = Math.min(...lines.slice(1).filter((line) => line.trim()).map((line) => line.search(/\S/)));
      return doc_1.builders.group(lines.map((line, i) => [
        doc_1.builders.hardline,
        i === 0 ? line.trim() : line.trim() ? line.slice(minIndent).trimEnd() : ""
      ]));
    };
    var splitAtElse = (node) => {
      const elseNodes = Object.values(node.nodes).filter((n) => n.type === "statement" && ["else", "elif"].includes(n.keyword) && node.content.search(n.id) !== NOT_FOUND);
      if (!elseNodes.length) {
        return [node.content];
      }
      const re = new RegExp(`(${elseNodes.map((e) => e.id).join(")|(")})`);
      return node.content.split(re).filter(Boolean);
    };
    var findPlaceholders = (text) => {
      const res = [];
      let i = 0;
      while (true) {
        const start = text.slice(i).search(jinja_1.Placeholder.startToken);
        if (start === NOT_FOUND)
          break;
        const end = text.slice(start + i + jinja_1.Placeholder.startToken.length).search(jinja_1.Placeholder.endToken);
        if (end === NOT_FOUND)
          break;
        res.push([start + i, end + start + i + jinja_1.Placeholder.startToken.length + 1]);
        i += start + jinja_1.Placeholder.startToken.length;
      }
      return res;
    };
    exports.findPlaceholders = findPlaceholders;
    var surroundingBlock = (node) => {
      return Object.values(node.nodes).find((n) => n.type === "block" && n.content.search(node.id) !== NOT_FOUND);
    };
    exports.surroundingBlock = surroundingBlock;
    var buildBlock = (path, print2, block, mapped) => {
      if (block.content.match(/^\s*$/)) {
        return doc_1.builders.fill([
          path.call(print2, "nodes", block.start.id),
          doc_1.builders.softline,
          path.call(print2, "nodes", block.end.id)
        ]);
      }
      if (block.containsNewLines) {
        return doc_1.builders.group([
          path.call(print2, "nodes", block.start.id),
          doc_1.builders.indent([doc_1.builders.softline, mapped]),
          doc_1.builders.hardline,
          path.call(print2, "nodes", block.end.id)
        ]);
      }
      return doc_1.builders.group([
        path.call(print2, "nodes", block.start.id),
        mapped,
        path.call(print2, "nodes", block.end.id)
      ]);
    };
  }
});

// node_modules/prettier-plugin-jinja-template/lib/index.js
var require_lib = __commonJS({
  "node_modules/prettier-plugin-jinja-template/lib/index.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.printers = exports.parsers = exports.languages = void 0;
    var parser_1 = require_parser();
    var printer_1 = require_printer();
    var PLUGIN_KEY = "jinja-template";
    exports.languages = [
      {
        name: "JinjaTemplate",
        parsers: [PLUGIN_KEY],
        extensions: [".jinja", ".jinja2", ".j2", ".html"],
        vscodeLanguageIds: ["jinja"]
      }
    ];
    exports.parsers = {
      [PLUGIN_KEY]: {
        astFormat: PLUGIN_KEY,
        parse: parser_1.parse,
        locStart: (node) => node.index,
        locEnd: (node) => node.index + node.length
      }
    };
    exports.printers = {
      [PLUGIN_KEY]: {
        print: printer_1.print,
        embed: printer_1.embed,
        getVisitorKeys: printer_1.getVisitorKeys
      }
    };
  }
});
export default require_lib();
