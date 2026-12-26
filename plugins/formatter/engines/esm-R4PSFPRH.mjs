import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  init_prettier,
  public_exports
} from "./chunk-N76ZAJQB.mjs";
import {
  doc_exports
} from "./chunk-36WKHJIO.mjs";
import "./chunk-W5BUCSEZ.mjs";

// node_modules/prettier-plugin-nginx/dist/esm/language.js
var CONFIG_UNDER_NGINX = /(?:^|[\\/])nginx[\\/].*\.(?:conf|template)$/i;
var SITE_UNDER_NGINX = /(?:^|[\\/])nginx[\\/](?:.*[\\/])?(?:sites-available|sites-enabled|conf\.d|snippets)[\\/](?![^\\/]*\.(?:pem|crt|cer|key|csr|der|p12|pfx|sh|py|pl|rb|bak|orig|old|tmp|swp|log|txt)$)[^\\/.][^\\/]*$/i;
var languages = [
  {
    name: "nginx",
    parsers: ["nginx"],
    extensions: [".nginx", ".nginxconf", ".vhost"],
    filenames: [
      "nginx.conf",
      "mime.types",
      "fastcgi_params",
      "fastcgi.conf",
      "scgi_params",
      "uwsgi_params",
      "proxy_params",
      "koi-utf",
      "koi-win",
      "win-utf"
    ],
    aliases: ["nginx configuration file"],
    linguistLanguageId: 248,
    tmScope: "source.nginx",
    aceMode: "nginx",
    codemirrorMode: "nginx",
    codemirrorMimeType: "text/x-nginx-conf",
    vscodeLanguageIds: ["nginx"],
    isSupported: ({ filepath }) => CONFIG_UNDER_NGINX.test(filepath) || SITE_UNDER_NGINX.test(filepath)
  }
];

// node_modules/prettier-plugin-nginx/dist/esm/options.js
var options = {
  alignDirectives: {
    type: "boolean",
    category: "NGINX",
    default: true,
    description: "Align directive parameters within a block to the same column."
  },
  alignUniversally: {
    type: "boolean",
    category: "NGINX",
    default: false,
    description: "Align all directive parameters within a file to the same column. Requires alignDirectives."
  },
  wrapParameters: {
    type: "boolean",
    category: "NGINX",
    default: true,
    description: "Wrap parameters to new lines to fit print width."
  },
  continuationIndent: {
    type: "int",
    category: "NGINX",
    default: 2,
    range: { start: 0, end: Number.POSITIVE_INFINITY, step: 1 },
    description: "Additional indentation for wrapped lines."
  }
};
var defaultOptions = {
  tabWidth: 4
};

// node_modules/prettier-plugin-nginx/dist/esm/ast.js
var isBlockDirective = (statement) => statement.type === "directive" && statement.block !== null;
var isLuaBlockDirective = (name) => name.endsWith("_by_lua_block");

// node_modules/prettier-plugin-nginx/dist/esm/errors.js
var NginxSyntaxError = class extends SyntaxError {
  loc;
  constructor(message, position) {
    super(`${message} (${position.line}:${position.column})`);
    this.name = "NginxSyntaxError";
    this.loc = { start: position };
  }
};
var positionAt = (text, offset) => {
  let line2 = 1;
  let lineStart = 0;
  for (let i = 0; i < offset && i < text.length; i++) {
    if (text[i] === "\n") {
      line2++;
      lineStart = i + 1;
    }
  }
  return { line: line2, column: offset - lineStart + 1 };
};

// node_modules/prettier-plugin-nginx/dist/esm/lua.js
var scanLuaBlock = (text, start) => {
  const longBrackets = [];
  let depth = 1;
  let pos = start;
  while (pos < text.length) {
    const c = text[pos];
    if (c === "{") {
      depth++;
      pos++;
    } else if (c === "}") {
      depth--;
      if (depth === 0) {
        return { end: pos, longBrackets };
      }
      pos++;
    } else if (c === "[" || c === "-" && text[pos + 1] === "-") {
      const bracket = c === "[" ? pos : pos + 2;
      const level = longBracketLevel(text, bracket);
      if (level === null) {
        pos = c === "[" ? pos + 1 : lineEnd(text, pos);
      } else {
        const end = longBracketEnd(text, bracket, level);
        if (end === null) {
          return null;
        }
        longBrackets.push({ start: bracket, end });
        pos = end;
      }
    } else if (c === '"' || c === "'") {
      pos = shortStringEnd(text, pos, c) ?? pos + 1;
    } else {
      pos++;
    }
  }
  return null;
};
var lineEnd = (text, pos) => {
  const newline = text.indexOf("\n", pos);
  return newline === -1 ? text.length : newline;
};
var shortStringEnd = (text, pos, quote) => {
  pos++;
  while (pos < text.length) {
    const c = text[pos];
    if (c === "\n") {
      return null;
    }
    if (c === "\\") {
      if (text[pos + 1] === "\n") {
        return null;
      }
      pos += 2;
    } else if (c === quote) {
      return pos + 1;
    } else {
      pos++;
    }
  }
  return null;
};
var longBracketLevel = (text, pos) => {
  if (text[pos] !== "[") {
    return null;
  }
  let level = 0;
  while (text[pos + 1 + level] === "=") {
    level++;
  }
  return text[pos + 1 + level] === "[" ? level : null;
};
var longBracketEnd = (text, pos, level) => {
  const close = `]${"=".repeat(level)}]`;
  const end = text.indexOf(close, pos + level + 2);
  return end === -1 ? null : end + close.length;
};
var dedent = (source, longBrackets = []) => {
  let span = 0;
  const inside = (offset2) => {
    while (span < longBrackets.length && longBrackets[span].end <= offset2) {
      span++;
    }
    return span < longBrackets.length && longBrackets[span].start < offset2;
  };
  const lines = [];
  let offset = 0;
  for (const raw of source.split("\n")) {
    const literal = inside(offset);
    const trimmed = inside(offset + raw.length) ? raw : raw.trimEnd();
    lines.push({ text: offset === 0 ? trimmed.trimStart() : trimmed, literal });
    offset += raw.length + 1;
  }
  const inline = lines[0].text !== "";
  const first = lines.findIndex((line2) => line2.text !== "");
  const last = lines.findLastIndex((line2) => line2.text !== "");
  const kept = first === -1 ? [] : lines.slice(first, last + 1);
  const fixed = (line2, index) => line2.text === "" || line2.literal || inline && index === 0;
  const measured = kept.filter((line2, index) => !fixed(line2, index));
  const common = measured.slice(1).reduce(commonIndent, measured[0] === void 0 ? "" : leadingWhitespace(measured[0].text));
  return kept.map((line2, index) => fixed(line2, index) ? line2 : { ...line2, text: line2.text.slice(common.length) });
};
var leadingWhitespace = (line2) => /^[ \t]*/.exec(line2)[0];
var commonIndent = (indentation, line2) => {
  const own = leadingWhitespace(line2.text);
  let length = 0;
  while (length < indentation.length && indentation[length] === own[length]) {
    length++;
  }
  return indentation.slice(0, length);
};

// node_modules/prettier-plugin-nginx/dist/esm/lexer.js
var wordValue = (text) => {
  const quoted = text.startsWith('"') || text.startsWith("'");
  const inner = quoted ? text.slice(1, -1) : text;
  return inner.replace(/\\(.)/gs, (escape, c) => c === "t" ? "	" : c === "r" ? "\r" : c === "n" ? "\n" : `"'\\`.includes(c) ? c : escape);
};
var isSpace = (c) => c === " " || c === "	" || c === "\n" || c === "\r";
var endsWord = (c) => c === void 0 || isSpace(c) || c === ";" || c === "{";
var Lexer = class {
  #text;
  #pos = 0;
  constructor(text) {
    this.#text = text;
  }
  error(message, offset) {
    return new NginxSyntaxError(message, positionAt(this.#text, offset));
  }
  next() {
    this.#skipWhitespace();
    const start = this.#pos;
    const c = this.#text[start];
    switch (c) {
      case void 0:
        return { type: "eof", start, end: start };
      case "#":
        return this.#comment(start);
      case ";":
        this.#pos++;
        return { type: "semicolon", start, end: this.#pos };
      case "{":
        this.#pos++;
        return { type: "openBrace", start, end: this.#pos };
      case "}":
        this.#pos++;
        return { type: "closeBrace", start, end: this.#pos };
      case '"':
      case "'":
        return this.#quoted(start, c);
      default:
        return this.#bare(start);
    }
  }
  // Call right after consuming the opening brace; consumes through the matching one.
  luaBlock() {
    const start = this.#pos;
    const scan = scanLuaBlock(this.#text, start);
    if (scan === null) {
      throw this.error('unexpected end of file, expecting "}" closing the Lua block', start - 1);
    }
    this.#pos = scan.end + 1;
    const longBrackets = scan.longBrackets.map((span) => ({
      start: span.start - start,
      end: span.end - start
    }));
    return { source: this.#text.slice(start, scan.end), longBrackets, end: this.#pos };
  }
  #skipWhitespace() {
    while (isSpace(this.#text[this.#pos])) {
      this.#pos++;
    }
  }
  #comment(start) {
    let end = this.#text.indexOf("\n", start);
    if (end === -1) {
      end = this.#text.length;
    }
    this.#pos = end;
    return {
      type: "comment",
      text: this.#text.slice(start, end).replace(/[ \t\r]+$/, ""),
      start,
      end
    };
  }
  #quoted(start, quote) {
    let pos = start + 1;
    for (; ; ) {
      const c = this.#text[pos];
      if (c === void 0) {
        throw this.error("unterminated quoted string", start);
      }
      pos++;
      if (c === "\\") {
        pos++;
      } else if (c === quote) {
        break;
      }
    }
    const after = this.#text[pos];
    if (!endsWord(after) && after !== ")") {
      throw this.error(`unexpected "${after}" after quoted string`, pos);
    }
    this.#pos = pos;
    return { type: "word", text: this.#text.slice(start, pos), start, end: pos };
  }
  #bare(start) {
    let pos = start;
    let variable = false;
    for (; ; ) {
      const c = this.#text[pos];
      if (c === "\\") {
        pos += 2;
        variable = false;
      } else if (c === "$") {
        pos++;
        variable = true;
      } else if (c === "{" && variable) {
        pos++;
      } else if (endsWord(c)) {
        break;
      } else {
        pos++;
        variable = false;
      }
    }
    this.#pos = Math.min(pos, this.#text.length);
    return { type: "word", text: this.#text.slice(start, this.#pos), start, end: this.#pos };
  }
};

// node_modules/prettier-plugin-nginx/dist/esm/parser.js
var parse = (text, options2) => {
  if (options2?.endOfLine === "cr") {
    throw new Error('endOfLine "cr" cannot be used: nginx ends comments only at a line feed');
  }
  return new Parser(text).config();
};
var popComments = (args) => {
  let text = null;
  while (args[args.length - 1]?.type === "comment") {
    text = joinComments(args.pop().text, text);
  }
  return text;
};
var joinComments = (first, second) => first === null ? second : second === null ? first : `${first} ${second}`;
var Parser = class {
  #text;
  #lexer;
  #lookahead = null;
  constructor(text) {
    this.#text = text;
    this.#lexer = new Lexer(text);
  }
  config() {
    const body = this.#statements("eof", 0);
    return { type: "config", body, start: 0, end: this.#text.length };
  }
  #peek() {
    this.#lookahead ??= this.#lexer.next();
    return this.#lookahead;
  }
  #advance() {
    const token = this.#peek();
    this.#lookahead = null;
    return token;
  }
  #statements(closer, previousEnd, openedAt = 0) {
    const body = [];
    for (; ; ) {
      const token = this.#peek();
      if (token.type === closer) {
        return body;
      }
      const blankLineBefore = this.#hasBlankLine(previousEnd, token.start);
      switch (token.type) {
        case "comment":
          this.#advance();
          body.push({
            type: "comment",
            text: token.text,
            blankLineBefore,
            start: token.start,
            end: token.end
          });
          break;
        case "word":
          this.#advance();
          body.push(this.#directive({ type: "word", text: token.text, start: token.start, end: token.end }, blankLineBefore));
          break;
        case "eof":
          throw this.#lexer.error('unexpected end of file, expecting "}"', openedAt);
        case "closeBrace":
          throw this.#lexer.error('unexpected "}"', token.start);
        case "semicolon":
          throw this.#lexer.error('unexpected ";"', token.start);
        case "openBrace":
          throw this.#lexer.error('unexpected "{"', token.start);
      }
      previousEnd = body[body.length - 1].end;
    }
  }
  #directive(name, blankLineBefore) {
    const args = [];
    let block = null;
    let trailingComment = null;
    let end;
    for (; ; ) {
      const token = this.#peek();
      if (token.type === "word") {
        this.#advance();
        args.push({ type: "word", text: token.text, start: token.start, end: token.end });
      } else if (token.type === "comment") {
        this.#advance();
        args.push({
          type: "comment",
          text: token.text,
          blankLineBefore: false,
          start: token.start,
          end: token.end
        });
      } else if (token.type === "semicolon") {
        this.#advance();
        trailingComment = popComments(args);
        end = token.end;
        break;
      } else if (token.type === "openBrace") {
        this.#advance();
        const hoisted = popComments(args);
        if (isLuaBlockDirective(name.text)) {
          block = this.#luaBlock(token);
          trailingComment = hoisted;
        } else {
          block = this.#block(token, hoisted);
        }
        end = block.end;
        break;
      } else if (token.type === "closeBrace") {
        throw this.#lexer.error('unexpected "}"', token.start);
      } else {
        throw this.#lexer.error('unexpected end of file, expecting ";" or "}"', name.start);
      }
    }
    const next = this.#peek();
    if (next.type === "comment" && this.#sameLine(end, next.start)) {
      this.#advance();
      trailingComment = joinComments(trailingComment, next.text);
      end = next.end;
    }
    return {
      type: "directive",
      name,
      args,
      block,
      trailingComment,
      blankLineBefore,
      start: name.start,
      end
    };
  }
  #block(open, hoistedComment) {
    let openingComment = hoistedComment;
    let previousEnd = open.end;
    const next = this.#peek();
    if (next.type === "comment" && this.#sameLine(open.end, next.start)) {
      this.#advance();
      openingComment = joinComments(openingComment, next.text);
      previousEnd = next.end;
    }
    const body = this.#statements("closeBrace", previousEnd, open.start);
    const close = this.#advance();
    return { type: "block", openingComment, body, start: open.start, end: close.end };
  }
  #luaBlock(open) {
    const raw = this.#lexer.luaBlock();
    return {
      type: "lua",
      source: raw.source,
      longBrackets: raw.longBrackets,
      start: open.start,
      end: raw.end
    };
  }
  #sameLine(from, to) {
    return !this.#text.slice(from, to).includes("\n");
  }
  #hasBlankLine(from, to) {
    const between = this.#text.slice(from, to);
    return between.indexOf("\n") !== between.lastIndexOf("\n");
  }
};

// node_modules/prettier-plugin-nginx/dist/esm/pragma.js
var firstLine = (text) => /^.*/.exec(text.trimStart())[0];
var hasPragma = (text) => /^#\s*@(?:prettier|format)\s*$/.test(firstLine(text));
var hasIgnorePragma = (text) => /^#\s*@(?:noprettier|noformat)\s*$/.test(firstLine(text));
var insertPragma = (text) => `# @format

${text}`;

// node_modules/prettier-plugin-nginx/dist/esm/printer.js
init_prettier();
var { align, fill, hardline, indent, join, line, literalline } = doc_exports.builders;
var { replaceEndOfLine } = doc_exports.utils;
var { getStringWidth } = public_exports;
var PRETTIER_IGNORE = /^#\s*prettier-ignore\s*$/;
var printer = {
  print(path, options2, print) {
    const node = path.node;
    switch (node.type) {
      case "config":
        return [printStatements(path, print), hardline];
      case "directive":
        return printDirective(path, options2, print);
      case "block":
        return printBlock(path, print);
      case "lua":
        return printLuaBody(dedent(node.source, node.longBrackets));
      case "comment":
      case "word":
        return replaceEndOfLine(node.text);
    }
  },
  embed(path) {
    const node = path.node;
    if (node.type !== "lua" || node.source.trim() === "") {
      return null;
    }
    return async (textToDoc) => {
      const body = await textToDoc(node.source, { parser: "lua" });
      return [indent([hardline, body]), hardline];
    };
  },
  hasPrettierIgnore(path) {
    const { parent, index } = path;
    return (parent?.type === "config" || parent?.type === "block") && index !== null && isIgnored(parent.body, index);
  },
  getVisitorKeys(node) {
    switch (node.type) {
      case "config":
      case "block":
        return ["body"];
      case "directive":
        return ["block"];
      default:
        return [];
    }
  },
  // Words are not visited, so they are cleaned here and compared by the value
  // nginx gives them.
  massageAstNode: Object.assign((original, cloned) => {
    if (original.type === "directive") {
      cloned["name"] = { type: "word", text: wordValue(original.name.text) };
      cloned["args"] = original.args.map((arg) => ({
        type: arg.type,
        text: arg.type === "word" ? wordValue(arg.text) : arg.text
      }));
    }
    if (original.type === "lua") {
      delete cloned["source"];
      delete cloned["longBrackets"];
    }
    if (original.type === "directive" && original.name.text === "if") {
      const condition = conditionWords(original.args.map((arg) => arg.type === "word" ? wordValue(arg.text) : null));
      if (condition !== null) {
        cloned["args"] = ["(", ...condition, ")"].map((text) => ({ type: "word", text }));
      }
    }
  }, { ignoredProperties: /* @__PURE__ */ new Set(["start", "end", "blankLineBefore"]) }),
  insertPragma
};
var printStatements = (path, print) => {
  const statements = path.node.body;
  const parts = [];
  path.each((statementPath) => {
    const index = statementPath.index ?? 0;
    if (index > 0) {
      parts.push(hardline);
      if (needsBlankLine(statements, index)) {
        parts.push(hardline);
      }
    }
    parts.push(print(statementPath));
  }, "body");
  return parts;
};
var needsBlankLine = (statements, index) => {
  const statement = statements[index];
  const previous = statements[index - 1];
  if (statement.blankLineBefore) {
    return true;
  }
  if (previous.type === "comment") {
    return false;
  }
  const next = attachedDirective(statements, index);
  if (next === null) {
    return false;
  }
  return isBlockDirective(previous) || isBlockDirective(next);
};
var attachedDirective = (statements, index) => {
  for (let i = index; i < statements.length; i++) {
    const statement = statements[i];
    if (i > index && statement.blankLineBefore) {
      return null;
    }
    if (statement.type === "directive") {
      return statement;
    }
  }
  return null;
};
var printDirective = (path, options2, print) => {
  const node = path.node;
  const parts = [replaceEndOfLine(node.name.text)];
  const terminator = node.block === null ? ";" : " {";
  const condition = node.name.text === "if" ? conditionWords(node.args.map((arg) => arg.type === "word" ? arg.text : null)) : null;
  if (condition !== null) {
    const detached = node.args[0]?.text === "(" && /^["']/.test(condition[0] ?? "");
    const open = detached ? " ( " : " (";
    const close = detached && !escapesNext(condition[condition.length - 1] ?? "") ? " )" : ")";
    parts.push(open, join(" ", condition), close, terminator);
  } else if (node.args.length > 0) {
    parts.push(" ".repeat(padding(path, options2)), printArgs(node.args, options2, terminator));
  } else {
    parts.push(terminator);
  }
  if (node.block !== null) {
    parts.push(print("block"), "}");
  }
  if (node.trailingComment !== null) {
    parts.push(" ", node.trailingComment);
  }
  return parts;
};
var conditionWords = (words) => {
  const first = words[0];
  const last = words[words.length - 1];
  if (first === void 0 || first === null || last === null || !first.startsWith("(") || !last.endsWith(")") || words.includes(null)) {
    return null;
  }
  const stripped = [...words];
  stripped[0] = first.slice(1);
  stripped[stripped.length - 1] = stripped[stripped.length - 1].slice(0, -1);
  return stripped.slice(stripped[0] === "" ? 1 : 0, stripped[stripped.length - 1] === "" ? -1 : stripped.length);
};
var escapesNext = (text) => /(?:^|[^\\])(?:\\\\)*\\$/.test(text);
var escapesTrailingSpace = (text) => /[ \t]$/.test(text) && escapesNext(text.slice(0, -1));
var printArgs = (args, options2, terminator) => {
  const parts = [];
  args.forEach((arg, index) => {
    if (index > 0) {
      const previous = args[index - 1];
      parts.push(previous.type === "comment" ? hardline : options2.wrapParameters && !escapesTrailingSpace(previous.text) ? line : " ");
    }
    const text = replaceEndOfLine(arg.text);
    parts.push(index === args.length - 1 ? [text, terminator] : text);
  });
  return align(options2.continuationIndent, fill(parts));
};
var printBlock = (path, print) => {
  const node = path.node;
  const parts = [];
  if (node.openingComment !== null) {
    parts.push(" ", node.openingComment);
  }
  if (node.body.length > 0) {
    parts.push(indent([hardline, printStatements(path, print)]), hardline);
  } else if (node.openingComment !== null) {
    parts.push(hardline);
  }
  return parts;
};
var printLuaBody = (lines) => {
  if (lines.length === 0) {
    return " ";
  }
  const parts = [];
  lines.forEach((line2, index) => {
    if (index > 0) {
      parts.push(line2.literal ? literalline : hardline);
    }
    parts.push(line2.text);
  });
  return [indent([hardline, parts]), hardline];
};
var padding = (path, options2) => {
  const node = path.node;
  if (!options2.alignDirectives || node.block !== null) {
    return 1;
  }
  const depth = path.ancestors.filter((ancestor) => ancestor.type === "block").length;
  const column = nameColumn(node, depth, options2);
  if (column === null) {
    return 1;
  }
  const width = options2.alignUniversally ? widestName(path.root, 0, options2, true) : widestName(path.parent, depth, options2, false);
  return width - column + 1;
};
var nameColumn = (directive, depth, options2) => {
  if (directive.block !== null || directive.args.length === 0 || directive.name.text.includes("\n")) {
    return null;
  }
  const column = depth * options2.tabWidth + getStringWidth(directive.name.text);
  return column <= options2.printWidth / 2 ? column : null;
};
var isIgnored = (statements, index) => {
  for (let i = index - 1; i >= 0; i--) {
    const previous = statements[i];
    if (previous.type !== "comment") {
      return false;
    }
    if (PRETTIER_IGNORE.test(previous.text)) {
      return true;
    }
  }
  return false;
};
var widths = /* @__PURE__ */ new WeakMap();
var widestName = (container, depth, options2, recurse) => {
  let cache = widths.get(options2);
  if (cache === void 0) {
    cache = /* @__PURE__ */ new WeakMap();
    widths.set(options2, cache);
  }
  let width = cache.get(container);
  if (width === void 0) {
    width = 0;
    for (const [index, statement] of container.body.entries()) {
      if (statement.type !== "directive" || isIgnored(container.body, index)) {
        continue;
      }
      const column = nameColumn(statement, depth, options2);
      if (column !== null) {
        width = Math.max(width, column);
      } else if (recurse && statement.block?.type === "block") {
        width = Math.max(width, widestName(statement.block, depth + 1, options2, recurse));
      }
    }
    cache.set(container, width);
  }
  return width;
};

// node_modules/prettier-plugin-nginx/dist/esm/index.js
var parsers = {
  nginx: {
    astFormat: "nginx",
    parse,
    locStart: (node) => node.start,
    locEnd: (node) => node.end,
    hasPragma,
    hasIgnorePragma
  }
};
var printers = { nginx: printer };
var plugin = { languages, parsers, printers, options, defaultOptions };
var esm_default = plugin;
export {
  esm_default as default,
  defaultOptions,
  languages,
  options,
  parsers,
  printers
};
