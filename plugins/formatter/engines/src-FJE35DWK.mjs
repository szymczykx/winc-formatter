import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  init_prettier,
  public_exports
} from "./chunk-N76ZAJQB.mjs";
import {
  doc_exports
} from "./chunk-36WKHJIO.mjs";
import {
  __commonJS,
  __toESM
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/php-parser/src/lexer/attribute.js
var require_attribute = __commonJS({
  "node_modules/php-parser/src/lexer/attribute.js"(exports, module) {
    "use strict";
    module.exports = {
      attributeIndex: 0,
      attributeListDepth: {},
      matchST_ATTRIBUTE() {
        const ch = this.input();
        if (this.is_WHITESPACE()) {
          do {
            this.input();
          } while (this.is_WHITESPACE());
          this.unput(1);
          return null;
        }
        switch (ch) {
          case "]":
            if (this.attributeListDepth[this.attributeIndex] === 0) {
              delete this.attributeListDepth[this.attributeIndex];
              this.attributeIndex--;
              this.popState();
            } else {
              this.attributeListDepth[this.attributeIndex]--;
            }
            return "]";
          case "(":
          case ")":
          case ":":
          case "=":
          case ";":
          case "|":
          case "&":
          case "^":
          case "-":
          case "+":
          case "*":
          case "%":
          case "~":
          case "<":
          case ">":
          case "!":
          case ".":
          case "{":
          case "}":
          case "$":
            return this.consume_TOKEN();
          case "[":
            this.attributeListDepth[this.attributeIndex]++;
            return "[";
          case ",":
            return ",";
          case '"':
            return this.ST_DOUBLE_QUOTES();
          case "'":
            return this.T_CONSTANT_ENCAPSED_STRING();
          case "/":
            if (this._input[this.offset] === "/") {
              return this.T_COMMENT();
            } else if (this._input[this.offset] === "*") {
              this.input();
              return this.T_DOC_COMMENT();
            } else {
              return this.consume_TOKEN();
            }
        }
        if (this.is_LABEL_START() || ch === "\\") {
          while (this.offset < this.size) {
            const ch2 = this.input();
            if (!(this.is_LABEL() || ch2 === "\\")) {
              if (ch2) this.unput(1);
              break;
            }
          }
          return this.T_STRING();
        } else if (this.is_NUM()) {
          return this.consume_NUM();
        }
        throw new Error(
          `Bad terminal sequence "${ch}" at line ${this.yylineno} (offset ${this.offset})`
        );
      }
    };
  }
});

// node_modules/php-parser/src/lexer/comments.js
var require_comments = __commonJS({
  "node_modules/php-parser/src/lexer/comments.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Reads a single line comment
       */
      T_COMMENT() {
        while (this.offset < this.size) {
          const ch = this.input();
          if (ch === "\n" || ch === "\r") {
            return this.tok.T_COMMENT;
          } else if (ch === "?" && !this.aspTagMode && this._input[this.offset] === ">") {
            this.unput(1);
            return this.tok.T_COMMENT;
          } else if (ch === "%" && this.aspTagMode && this._input[this.offset] === ">") {
            this.unput(1);
            return this.tok.T_COMMENT;
          }
        }
        return this.tok.T_COMMENT;
      },
      /*
       * Behaviour : https://github.com/php/php-src/blob/master/Zend/zend_language_scanner.l#L1927
       */
      T_DOC_COMMENT() {
        let ch = this.input();
        let token = this.tok.T_COMMENT;
        if (ch === "*") {
          ch = this.input();
          if (this.is_WHITESPACE()) {
            token = this.tok.T_DOC_COMMENT;
          }
          if (ch === "/") {
            return token;
          } else {
            this.unput(1);
          }
        }
        while (this.offset < this.size) {
          ch = this.input();
          if (ch === "*" && this._input[this.offset] === "/") {
            this.input();
            break;
          }
        }
        return token;
      }
    };
  }
});

// node_modules/php-parser/src/lexer/initial.js
var require_initial = __commonJS({
  "node_modules/php-parser/src/lexer/initial.js"(exports, module) {
    "use strict";
    module.exports = {
      nextINITIAL() {
        if (this.conditionStack.length > 1 && this.conditionStack[this.conditionStack.length - 1] === "INITIAL") {
          this.popState();
        } else {
          this.begin("ST_IN_SCRIPTING");
        }
        return this;
      },
      matchINITIAL() {
        while (this.offset < this.size) {
          let ch = this.input();
          if (ch == "<") {
            ch = this.ahead(1);
            if (ch == "?") {
              if (this.tryMatch("?=")) {
                this.unput(1).appendToken(this.tok.T_OPEN_TAG_WITH_ECHO, 3).nextINITIAL();
                break;
              } else if (this.tryMatchCaseless("?php")) {
                ch = this._input[this.offset + 4];
                if (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
                  this.unput(1).appendToken(this.tok.T_OPEN_TAG, 6).nextINITIAL();
                  break;
                }
              }
              if (this.short_tags) {
                this.unput(1).appendToken(this.tok.T_OPEN_TAG, 2).nextINITIAL();
                break;
              }
            } else if (this.asp_tags && ch == "%") {
              if (this.tryMatch("%=")) {
                this.aspTagMode = true;
                this.unput(1).appendToken(this.tok.T_OPEN_TAG_WITH_ECHO, 3).nextINITIAL();
                break;
              } else {
                this.aspTagMode = true;
                this.unput(1).appendToken(this.tok.T_OPEN_TAG, 2).nextINITIAL();
                break;
              }
            }
          }
        }
        if (this.yytext.length > 0) {
          return this.tok.T_INLINE_HTML;
        } else {
          return false;
        }
      }
    };
  }
});

// node_modules/php-parser/src/lexer/numbers.js
var require_numbers = __commonJS({
  "node_modules/php-parser/src/lexer/numbers.js"(exports, module) {
    "use strict";
    var MAX_LENGTH_OF_LONG = 10;
    var long_min_digits = "2147483648";
    if (process.arch == "x64") {
      MAX_LENGTH_OF_LONG = 19;
      long_min_digits = "9223372036854775808";
    }
    module.exports = {
      consume_NUM() {
        let ch = this.yytext[0];
        let hasPoint = ch === ".";
        if (ch === "0") {
          ch = this.input();
          if (ch === "x" || ch === "X") {
            ch = this.input();
            if (ch !== "_" && this.is_HEX()) {
              return this.consume_HNUM();
            } else {
              this.unput(ch ? 2 : 1);
            }
          } else if (ch === "b" || ch === "B") {
            ch = this.input();
            if (ch !== "_" && ch === "0" || ch === "1") {
              return this.consume_BNUM();
            } else {
              this.unput(ch ? 2 : 1);
            }
          } else if (ch === "o" || ch === "O") {
            ch = this.input();
            if (ch !== "_" && this.is_OCTAL()) {
              return this.consume_ONUM();
            } else {
              this.unput(ch ? 2 : 1);
            }
          } else if (!this.is_NUM()) {
            if (ch) this.unput(1);
          }
        }
        while (this.offset < this.size) {
          const prev = ch;
          ch = this.input();
          if (ch === "_") {
            if (prev === "_") {
              this.unput(2);
              break;
            }
            if (prev === ".") {
              this.unput(1);
              break;
            }
            if (prev === "e" || prev === "E") {
              this.unput(2);
              break;
            }
          } else if (ch === ".") {
            if (hasPoint) {
              this.unput(1);
              break;
            }
            if (prev === "_") {
              this.unput(2);
              break;
            }
            hasPoint = true;
            continue;
          } else if (ch === "e" || ch === "E") {
            if (prev === "_") {
              this.unput(1);
              break;
            }
            let undo = 2;
            ch = this.input();
            if (ch === "+" || ch === "-") {
              undo = 3;
              ch = this.input();
            }
            if (this.is_NUM_START()) {
              this.consume_LNUM();
              return this.tok.T_DNUMBER;
            }
            this.unput(ch ? undo : undo - 1);
            break;
          }
          if (!this.is_NUM()) {
            if (ch) this.unput(1);
            break;
          }
        }
        if (hasPoint) {
          return this.tok.T_DNUMBER;
        } else if (this.yytext.length < MAX_LENGTH_OF_LONG - 1) {
          return this.tok.T_LNUMBER;
        } else {
          if (this.yytext.length < MAX_LENGTH_OF_LONG || this.yytext.length == MAX_LENGTH_OF_LONG && this.yytext < long_min_digits) {
            return this.tok.T_LNUMBER;
          }
          return this.tok.T_DNUMBER;
        }
      },
      // read hexa
      consume_HNUM() {
        while (this.offset < this.size) {
          const ch = this.input();
          if (!this.is_HEX()) {
            if (ch) this.unput(1);
            break;
          }
        }
        return this.tok.T_LNUMBER;
      },
      // read a generic number
      consume_LNUM() {
        while (this.offset < this.size) {
          const ch = this.input();
          if (!this.is_NUM()) {
            if (ch) this.unput(1);
            break;
          }
        }
        return this.tok.T_LNUMBER;
      },
      // read binary
      consume_BNUM() {
        let ch;
        while (this.offset < this.size) {
          ch = this.input();
          if (ch !== "0" && ch !== "1" && ch !== "_") {
            if (ch) this.unput(1);
            break;
          }
        }
        return this.tok.T_LNUMBER;
      },
      // read an octal number
      consume_ONUM() {
        while (this.offset < this.size) {
          const ch = this.input();
          if (!this.is_OCTAL()) {
            if (ch) this.unput(1);
            break;
          }
        }
        return this.tok.T_LNUMBER;
      }
    };
  }
});

// node_modules/php-parser/src/lexer/property.js
var require_property = __commonJS({
  "node_modules/php-parser/src/lexer/property.js"(exports, module) {
    "use strict";
    module.exports = {
      matchST_LOOKING_FOR_PROPERTY() {
        let ch = this.input();
        if (ch === "-") {
          ch = this.input();
          if (ch === ">") {
            return this.tok.T_OBJECT_OPERATOR;
          }
          if (ch) this.unput(1);
        } else if (this.is_WHITESPACE()) {
          return this.tok.T_WHITESPACE;
        } else if (this.is_LABEL_START()) {
          this.consume_LABEL();
          this.popState();
          return this.tok.T_STRING;
        }
        this.popState();
        if (ch) this.unput(1);
        return false;
      },
      matchST_LOOKING_FOR_VARNAME() {
        let ch = this.input();
        this.popState();
        this.begin("ST_IN_SCRIPTING");
        if (this.is_LABEL_START()) {
          this.consume_LABEL();
          ch = this.input();
          if (ch === "[" || ch === "}") {
            this.unput(1);
            return this.tok.T_STRING_VARNAME;
          } else {
            this.unput(this.yytext.length);
          }
        } else {
          if (ch) this.unput(1);
        }
        return false;
      },
      matchST_VAR_OFFSET() {
        const ch = this.input();
        if (this.is_NUM_START()) {
          this.consume_NUM();
          return this.tok.T_NUM_STRING;
        } else if (ch === "]") {
          this.popState();
          return "]";
        } else if (ch === "$") {
          this.input();
          if (this.is_LABEL_START()) {
            this.consume_LABEL();
            return this.tok.T_VARIABLE;
          } else {
            throw new Error("Unexpected terminal");
          }
        } else if (this.is_LABEL_START()) {
          this.consume_LABEL();
          return this.tok.T_STRING;
        } else if (this.is_WHITESPACE() || ch === "\\" || ch === "'" || ch === "#") {
          return this.tok.T_ENCAPSED_AND_WHITESPACE;
        } else if (ch === "[" || ch === "{" || ch === "}" || ch === '"' || ch === "`" || this.is_TOKEN()) {
          return ch;
        } else {
          throw new Error("Unexpected terminal");
        }
      }
    };
  }
});

// node_modules/php-parser/src/lexer/scripting.js
var require_scripting = __commonJS({
  "node_modules/php-parser/src/lexer/scripting.js"(exports, module) {
    "use strict";
    module.exports = {
      matchST_IN_SCRIPTING() {
        let ch = this.input();
        switch (ch) {
          case " ":
          case "	":
          case "\n":
          case "\r":
          case "\r\n":
            return this.T_WHITESPACE();
          case "#":
            if (this.version >= 800 && this._input[this.offset] === "[") {
              this.input();
              this.attributeListDepth[++this.attributeIndex] = 0;
              this.begin("ST_ATTRIBUTE");
              return this.tok.T_ATTRIBUTE;
            }
            return this.T_COMMENT();
          case "/":
            if (this._input[this.offset] === "/") {
              return this.T_COMMENT();
            } else if (this._input[this.offset] === "*") {
              this.input();
              return this.T_DOC_COMMENT();
            }
            return this.consume_TOKEN();
          case "'":
            return this.T_CONSTANT_ENCAPSED_STRING();
          case '"':
            return this.ST_DOUBLE_QUOTES();
          case "`":
            this.begin("ST_BACKQUOTE");
            return "`";
          case "?":
            if (!this.aspTagMode && this.tryMatch(">")) {
              this.input();
              const nextCH = this._input[this.offset];
              if (nextCH === "\n" || nextCH === "\r") this.input();
              if (this.conditionStack.length > 1) {
                this.begin("INITIAL");
              }
              return this.tok.T_CLOSE_TAG;
            }
            return this.consume_TOKEN();
          case "%":
            if (this.aspTagMode && this._input[this.offset] === ">") {
              this.input();
              ch = this._input[this.offset];
              if (ch === "\n" || ch === "\r") {
                this.input();
              }
              this.aspTagMode = false;
              if (this.conditionStack.length > 1) {
                this.begin("INITIAL");
              }
              return this.tok.T_CLOSE_TAG;
            }
            return this.consume_TOKEN();
          case "{":
            this.begin("ST_IN_SCRIPTING");
            return "{";
          case "}":
            if (this.conditionStack.length > 2) {
              this.popState();
            }
            return "}";
          default:
            if (ch === ".") {
              ch = this.input();
              if (this.is_NUM_START()) {
                return this.consume_NUM();
              } else {
                if (ch) this.unput(1);
              }
            }
            if (this.is_NUM_START()) {
              return this.consume_NUM();
            } else if (this.is_LABEL_START()) {
              return this.consume_LABEL().T_STRING();
            } else if (this.is_TOKEN()) {
              return this.consume_TOKEN();
            }
        }
        throw new Error(
          'Bad terminal sequence "' + ch + '" at line ' + this.yylineno + " (offset " + this.offset + ")"
        );
      },
      T_WHITESPACE() {
        while (this.offset < this.size) {
          const ch = this.input();
          if (ch === " " || ch === "	" || ch === "\n" || ch === "\r") {
            continue;
          }
          if (ch) this.unput(1);
          break;
        }
        return this.tok.T_WHITESPACE;
      }
    };
  }
});

// node_modules/php-parser/src/lexer/strings.js
var require_strings = __commonJS({
  "node_modules/php-parser/src/lexer/strings.js"(exports, module) {
    "use strict";
    var newline = ["\n", "\r"];
    var valid_after_heredoc = ["\n", "\r", ";"];
    var valid_after_heredoc_73 = valid_after_heredoc.concat([
      "	",
      " ",
      ",",
      "]",
      ")",
      "/",
      "=",
      "!",
      "."
    ]);
    module.exports = {
      T_CONSTANT_ENCAPSED_STRING() {
        let ch;
        while (this.offset < this.size) {
          ch = this.input();
          if (ch == "\\") {
            this.input();
          } else if (ch == "'") {
            break;
          }
        }
        return this.tok.T_CONSTANT_ENCAPSED_STRING;
      },
      // check if matching a HEREDOC state
      is_HEREDOC() {
        const revert = this.offset;
        if (this._input[this.offset - 1] === "<" && this._input[this.offset] === "<" && this._input[this.offset + 1] === "<") {
          this.offset += 3;
          if (this.is_TABSPACE()) {
            while (this.offset < this.size) {
              this.offset++;
              if (!this.is_TABSPACE()) {
                break;
              }
            }
          }
          let tChar = this._input[this.offset - 1];
          if (tChar === "'" || tChar === '"') {
            this.offset++;
          } else {
            tChar = null;
          }
          if (this.is_LABEL_START()) {
            let yyoffset = this.offset - 1;
            while (this.offset < this.size) {
              this.offset++;
              if (!this.is_LABEL()) {
                break;
              }
            }
            const yylabel = this._input.substring(yyoffset, this.offset - 1);
            if (!tChar || tChar === this._input[this.offset - 1]) {
              if (tChar) this.offset++;
              if (newline.includes(this._input[this.offset - 1])) {
                this.heredoc_label.label = yylabel;
                this.heredoc_label.length = yylabel.length;
                this.heredoc_label.finished = false;
                yyoffset = this.offset - revert;
                this.offset = revert;
                this.consume(yyoffset);
                if (tChar === "'") {
                  this.begin("ST_NOWDOC");
                } else {
                  this.begin("ST_HEREDOC");
                }
                this.prematch_ENDOFDOC();
                return this.tok.T_START_HEREDOC;
              }
            }
          }
        }
        this.offset = revert;
        return false;
      },
      ST_DOUBLE_QUOTES() {
        let ch;
        while (this.offset < this.size) {
          ch = this.input();
          if (ch == "\\") {
            this.input();
          } else if (ch == '"') {
            break;
          } else if (ch == "$") {
            ch = this.input();
            if (ch == "{" || this.is_LABEL_START()) {
              this.unput(2);
              break;
            }
            if (ch) this.unput(1);
          } else if (ch == "{") {
            ch = this.input();
            if (ch == "$") {
              this.unput(2);
              break;
            }
            if (ch) this.unput(1);
          }
        }
        if (ch == '"') {
          return this.tok.T_CONSTANT_ENCAPSED_STRING;
        } else {
          let prefix = 1;
          if (this.yytext[0] === "b" || this.yytext[0] === "B") {
            prefix = 2;
          }
          if (this.yytext.length > 2) {
            this.appendToken(
              this.tok.T_ENCAPSED_AND_WHITESPACE,
              this.yytext.length - prefix
            );
          }
          this.unput(this.yytext.length - prefix);
          this.begin("ST_DOUBLE_QUOTES");
          return this.yytext;
        }
      },
      // check if its a DOC end sequence
      isDOC_MATCH(offset, consumeLeadingSpaces) {
        const prev_ch = this._input[offset - 2];
        if (!newline.includes(prev_ch)) {
          return false;
        }
        let indentation_uses_spaces = false;
        let indentation_uses_tabs = false;
        let indentation = 0;
        let leading_ch = this._input[offset - 1];
        if (this.version >= 703) {
          while (leading_ch === "	" || leading_ch === " ") {
            if (leading_ch === " ") {
              indentation_uses_spaces = true;
            } else if (leading_ch === "	") {
              indentation_uses_tabs = true;
            }
            leading_ch = this._input[offset + indentation];
            indentation++;
          }
          offset = offset + indentation;
          if (newline.includes(this._input[offset - 1])) {
            return false;
          }
        }
        if (this._input.substring(
          offset - 1,
          offset - 1 + this.heredoc_label.length
        ) === this.heredoc_label.label) {
          const ch = this._input[offset - 1 + this.heredoc_label.length];
          if ((this.version >= 703 ? valid_after_heredoc_73 : valid_after_heredoc).includes(ch)) {
            if (consumeLeadingSpaces) {
              this.consume(indentation);
              if (indentation_uses_spaces && indentation_uses_tabs) {
                throw new Error(
                  "Parse error:  mixing spaces and tabs in ending marker at line " + this.yylineno + " (offset " + this.offset + ")"
                );
              }
            } else {
              this.heredoc_label.indentation = indentation;
              this.heredoc_label.indentation_uses_spaces = indentation_uses_spaces;
              this.heredoc_label.first_encaps_node = true;
            }
            return true;
          }
        }
        return false;
      },
      /*
       * Prematch the end of HEREDOC/NOWDOC end tag to preset the
       * context of this.heredoc_label
       */
      prematch_ENDOFDOC() {
        this.heredoc_label.indentation_uses_spaces = false;
        this.heredoc_label.indentation = 0;
        this.heredoc_label.first_encaps_node = true;
        let offset = this.offset + 1;
        while (offset < this._input.length) {
          if (this.isDOC_MATCH(offset, false)) {
            return;
          }
          if (!newline.includes(this._input[offset - 1])) {
            while (!newline.includes(this._input[offset++]) && offset < this._input.length) {
            }
          }
          offset++;
        }
      },
      matchST_NOWDOC() {
        if (this.isDOC_MATCH(this.offset, true)) {
          this.consume(this.heredoc_label.length);
          this.popState();
          return this.tok.T_END_HEREDOC;
        }
        let ch = this._input[this.offset - 1];
        while (this.offset < this.size) {
          if (newline.includes(ch)) {
            ch = this.input();
            if (this.isDOC_MATCH(this.offset, true)) {
              this.unput(1).popState();
              this.appendToken(this.tok.T_END_HEREDOC, this.heredoc_label.length);
              return this.tok.T_ENCAPSED_AND_WHITESPACE;
            }
          } else {
            ch = this.input();
          }
        }
        return this.tok.T_ENCAPSED_AND_WHITESPACE;
      },
      matchST_HEREDOC() {
        let ch = this.input();
        if (this.isDOC_MATCH(this.offset, true)) {
          this.consume(this.heredoc_label.length - 1);
          this.popState();
          return this.tok.T_END_HEREDOC;
        }
        while (this.offset < this.size) {
          if (ch === "\\") {
            ch = this.input();
            if (!newline.includes(ch)) {
              ch = this.input();
            }
          }
          if (newline.includes(ch)) {
            ch = this.input();
            if (this.isDOC_MATCH(this.offset, true)) {
              this.unput(1).popState();
              this.appendToken(this.tok.T_END_HEREDOC, this.heredoc_label.length);
              return this.tok.T_ENCAPSED_AND_WHITESPACE;
            }
          } else if (ch === "$") {
            ch = this.input();
            if (ch === "{") {
              this.begin("ST_LOOKING_FOR_VARNAME");
              if (this.yytext.length > 2) {
                this.appendToken(this.tok.T_DOLLAR_OPEN_CURLY_BRACES, 2);
                this.unput(2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                return this.tok.T_DOLLAR_OPEN_CURLY_BRACES;
              }
            } else if (this.is_LABEL_START()) {
              const yyoffset = this.offset;
              const next = this.consume_VARIABLE();
              if (this.yytext.length > this.offset - yyoffset + 2) {
                this.appendToken(next, this.offset - yyoffset + 2);
                this.unput(this.offset - yyoffset + 2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                return next;
              }
            }
          } else if (ch === "{") {
            ch = this.input();
            if (ch === "$") {
              this.begin("ST_IN_SCRIPTING");
              if (this.yytext.length > 2) {
                this.appendToken(this.tok.T_CURLY_OPEN, 1);
                this.unput(2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                this.unput(1);
                return this.tok.T_CURLY_OPEN;
              }
            }
          } else {
            ch = this.input();
          }
        }
        return this.tok.T_ENCAPSED_AND_WHITESPACE;
      },
      consume_VARIABLE() {
        this.consume_LABEL();
        const ch = this.input();
        if (ch == "[") {
          this.unput(1);
          this.begin("ST_VAR_OFFSET");
          return this.tok.T_VARIABLE;
        } else if (ch === "-") {
          if (this.input() === ">") {
            this.input();
            if (this.is_LABEL_START()) {
              this.begin("ST_LOOKING_FOR_PROPERTY");
            }
            this.unput(3);
            return this.tok.T_VARIABLE;
          } else {
            this.unput(2);
          }
        } else {
          if (ch) this.unput(1);
        }
        return this.tok.T_VARIABLE;
      },
      // HANDLES BACKQUOTES
      matchST_BACKQUOTE() {
        let ch = this.input();
        if (ch === "$") {
          ch = this.input();
          if (ch === "{") {
            this.begin("ST_LOOKING_FOR_VARNAME");
            return this.tok.T_DOLLAR_OPEN_CURLY_BRACES;
          } else if (this.is_LABEL_START()) {
            const tok = this.consume_VARIABLE();
            return tok;
          }
        } else if (ch === "{") {
          if (this._input[this.offset] === "$") {
            this.begin("ST_IN_SCRIPTING");
            return this.tok.T_CURLY_OPEN;
          }
        } else if (ch === "`") {
          this.popState();
          return "`";
        }
        while (this.offset < this.size) {
          if (ch === "\\") {
            this.input();
          } else if (ch === "`") {
            this.unput(1);
            this.popState();
            this.appendToken("`", 1);
            break;
          } else if (ch === "$") {
            ch = this.input();
            if (ch === "{") {
              this.begin("ST_LOOKING_FOR_VARNAME");
              if (this.yytext.length > 2) {
                this.appendToken(this.tok.T_DOLLAR_OPEN_CURLY_BRACES, 2);
                this.unput(2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                return this.tok.T_DOLLAR_OPEN_CURLY_BRACES;
              }
            } else if (this.is_LABEL_START()) {
              const yyoffset = this.offset;
              const next = this.consume_VARIABLE();
              if (this.yytext.length > this.offset - yyoffset + 2) {
                this.appendToken(next, this.offset - yyoffset + 2);
                this.unput(this.offset - yyoffset + 2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                return next;
              }
            }
            continue;
          } else if (ch === "{") {
            ch = this.input();
            if (ch === "$") {
              this.begin("ST_IN_SCRIPTING");
              if (this.yytext.length > 2) {
                this.appendToken(this.tok.T_CURLY_OPEN, 1);
                this.unput(2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                this.unput(1);
                return this.tok.T_CURLY_OPEN;
              }
            }
            continue;
          }
          ch = this.input();
        }
        return this.tok.T_ENCAPSED_AND_WHITESPACE;
      },
      matchST_DOUBLE_QUOTES() {
        let ch = this.input();
        if (ch === "$") {
          ch = this.input();
          if (ch === "{") {
            this.begin("ST_LOOKING_FOR_VARNAME");
            return this.tok.T_DOLLAR_OPEN_CURLY_BRACES;
          } else if (this.is_LABEL_START()) {
            const tok = this.consume_VARIABLE();
            return tok;
          }
        } else if (ch === "{") {
          if (this._input[this.offset] === "$") {
            this.begin("ST_IN_SCRIPTING");
            return this.tok.T_CURLY_OPEN;
          }
        } else if (ch === '"') {
          this.popState();
          return '"';
        }
        while (this.offset < this.size) {
          if (ch === "\\") {
            this.input();
          } else if (ch === '"') {
            this.unput(1);
            this.popState();
            this.appendToken('"', 1);
            break;
          } else if (ch === "$") {
            ch = this.input();
            if (ch === "{") {
              this.begin("ST_LOOKING_FOR_VARNAME");
              if (this.yytext.length > 2) {
                this.appendToken(this.tok.T_DOLLAR_OPEN_CURLY_BRACES, 2);
                this.unput(2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                return this.tok.T_DOLLAR_OPEN_CURLY_BRACES;
              }
            } else if (this.is_LABEL_START()) {
              const yyoffset = this.offset;
              const next = this.consume_VARIABLE();
              if (this.yytext.length > this.offset - yyoffset + 2) {
                this.appendToken(next, this.offset - yyoffset + 2);
                this.unput(this.offset - yyoffset + 2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                return next;
              }
            }
            if (ch) this.unput(1);
          } else if (ch === "{") {
            ch = this.input();
            if (ch === "$") {
              this.begin("ST_IN_SCRIPTING");
              if (this.yytext.length > 2) {
                this.appendToken(this.tok.T_CURLY_OPEN, 1);
                this.unput(2);
                return this.tok.T_ENCAPSED_AND_WHITESPACE;
              } else {
                this.unput(1);
                return this.tok.T_CURLY_OPEN;
              }
            }
            if (ch) this.unput(1);
          }
          ch = this.input();
        }
        return this.tok.T_ENCAPSED_AND_WHITESPACE;
      }
    };
  }
});

// node_modules/php-parser/src/lexer/tokens.js
var require_tokens = __commonJS({
  "node_modules/php-parser/src/lexer/tokens.js"(exports, module) {
    "use strict";
    module.exports = {
      T_STRING() {
        const token = this.yytext.toLowerCase();
        let id = this.keywords[token];
        if (typeof id !== "number") {
          if (token === "yield") {
            if (this.version >= 700 && this.tryMatch(" from")) {
              this.consume(5);
              id = this.tok.T_YIELD_FROM;
            } else {
              id = this.tok.T_YIELD;
            }
          } else {
            id = this.tok.T_STRING;
            if (token === "b" || token === "B") {
              const ch = this.input();
              if (ch === '"') {
                return this.ST_DOUBLE_QUOTES();
              } else if (ch === "'") {
                return this.T_CONSTANT_ENCAPSED_STRING();
              } else if (ch) {
                this.unput(1);
              }
            }
          }
        }
        if (id === this.tok.T_ENUM) {
          if (this.version < 801) {
            return this.tok.T_STRING;
          }
          const initial = this.offset;
          let ch = this.input();
          while (ch == " ") {
            ch = this.input();
          }
          let isEnum = false;
          if (this.is_LABEL_START()) {
            while (this.is_LABEL()) {
              ch += this.input();
            }
            const label = ch.slice(0, -1).toLowerCase();
            isEnum = label !== "extends" && label !== "implements";
          }
          this.unput(this.offset - initial);
          return isEnum ? this.tok.T_ENUM : this.tok.T_STRING;
        }
        if (this.offset < this.size && id !== this.tok.T_YIELD_FROM) {
          let ch = this.input();
          if (ch === "\\") {
            id = token === "namespace" ? this.tok.T_NAME_RELATIVE : this.tok.T_NAME_QUALIFIED;
            do {
              if (this._input[this.offset] === "{") {
                this.input();
                break;
              }
              this.consume_LABEL();
              ch = this.input();
            } while (ch === "\\");
          }
          if (ch) {
            this.unput(1);
          }
        }
        return id;
      },
      // reads a custom token
      consume_TOKEN() {
        const ch = this._input[this.offset - 1];
        const fn = this.tokenTerminals[ch];
        if (fn) {
          return fn.apply(this, []);
        } else {
          return this.yytext;
        }
      },
      // list of special char tokens
      tokenTerminals: {
        $() {
          this.offset++;
          if (this.is_LABEL_START()) {
            this.offset--;
            this.consume_LABEL();
            return this.tok.T_VARIABLE;
          } else {
            this.offset--;
            return "$";
          }
        },
        "-"() {
          const nchar = this._input[this.offset];
          if (nchar === ">") {
            this.begin("ST_LOOKING_FOR_PROPERTY").input();
            return this.tok.T_OBJECT_OPERATOR;
          } else if (nchar === "-") {
            this.input();
            return this.tok.T_DEC;
          } else if (nchar === "=") {
            this.input();
            return this.tok.T_MINUS_EQUAL;
          }
          return "-";
        },
        "\\"() {
          if (this.offset < this.size) {
            this.input();
            if (this.is_LABEL_START()) {
              let ch;
              do {
                if (this._input[this.offset] === "{") {
                  this.input();
                  break;
                }
                this.consume_LABEL();
                ch = this.input();
              } while (ch === "\\");
              this.unput(1);
              return this.tok.T_NAME_FULLY_QUALIFIED;
            } else {
              this.unput(1);
            }
          }
          return this.tok.T_NS_SEPARATOR;
        },
        "/"() {
          if (this._input[this.offset] === "=") {
            this.input();
            return this.tok.T_DIV_EQUAL;
          }
          return "/";
        },
        ":"() {
          if (this._input[this.offset] === ":") {
            this.input();
            return this.tok.T_DOUBLE_COLON;
          } else {
            return ":";
          }
        },
        "("() {
          const initial = this.offset;
          this.input();
          if (this.is_TABSPACE()) {
            this.consume_TABSPACE().input();
          }
          if (this.is_LABEL_START()) {
            const yylen = this.yytext.length;
            this.consume_LABEL();
            const castToken = this.yytext.substring(yylen - 1).toLowerCase();
            const castId = this.castKeywords[castToken];
            if (typeof castId === "number") {
              this.input();
              if (this.is_TABSPACE()) {
                this.consume_TABSPACE().input();
              }
              if (this._input[this.offset - 1] === ")") {
                return castId;
              }
            }
          }
          this.unput(this.offset - initial);
          return "(";
        },
        "="() {
          const nchar = this._input[this.offset];
          if (nchar === ">") {
            this.input();
            return this.tok.T_DOUBLE_ARROW;
          } else if (nchar === "=") {
            if (this._input[this.offset + 1] === "=") {
              this.consume(2);
              return this.tok.T_IS_IDENTICAL;
            } else {
              this.input();
              return this.tok.T_IS_EQUAL;
            }
          }
          return "=";
        },
        "+"() {
          const nchar = this._input[this.offset];
          if (nchar === "+") {
            this.input();
            return this.tok.T_INC;
          } else if (nchar === "=") {
            this.input();
            return this.tok.T_PLUS_EQUAL;
          }
          return "+";
        },
        "!"() {
          if (this._input[this.offset] === "=") {
            if (this._input[this.offset + 1] === "=") {
              this.consume(2);
              return this.tok.T_IS_NOT_IDENTICAL;
            } else {
              this.input();
              return this.tok.T_IS_NOT_EQUAL;
            }
          }
          return "!";
        },
        "?"() {
          if (this.version >= 700 && this._input[this.offset] === "?") {
            if (this.version >= 704 && this._input[this.offset + 1] === "=") {
              this.consume(2);
              return this.tok.T_COALESCE_EQUAL;
            } else {
              this.input();
              return this.tok.T_COALESCE;
            }
          }
          if (this.version >= 800 && this._input[this.offset] === "-" && this._input[this.offset + 1] === ">") {
            this.consume(1);
            this.begin("ST_LOOKING_FOR_PROPERTY").input();
            return this.tok.T_NULLSAFE_OBJECT_OPERATOR;
          }
          return "?";
        },
        "<"() {
          let nchar = this._input[this.offset];
          if (nchar === "<") {
            nchar = this._input[this.offset + 1];
            if (nchar === "=") {
              this.consume(2);
              return this.tok.T_SL_EQUAL;
            } else if (nchar === "<") {
              if (this.is_HEREDOC()) {
                return this.tok.T_START_HEREDOC;
              }
            }
            this.input();
            return this.tok.T_SL;
          } else if (nchar === "=") {
            this.input();
            if (this.version >= 700 && this._input[this.offset] === ">") {
              this.input();
              return this.tok.T_SPACESHIP;
            } else {
              return this.tok.T_IS_SMALLER_OR_EQUAL;
            }
          } else if (nchar === ">") {
            this.input();
            return this.tok.T_IS_NOT_EQUAL;
          }
          return "<";
        },
        ">"() {
          let nchar = this._input[this.offset];
          if (nchar === "=") {
            this.input();
            return this.tok.T_IS_GREATER_OR_EQUAL;
          } else if (nchar === ">") {
            nchar = this._input[this.offset + 1];
            if (nchar === "=") {
              this.consume(2);
              return this.tok.T_SR_EQUAL;
            } else {
              this.input();
              return this.tok.T_SR;
            }
          }
          return ">";
        },
        "*"() {
          const nchar = this._input[this.offset];
          if (nchar === "=") {
            this.input();
            return this.tok.T_MUL_EQUAL;
          } else if (nchar === "*") {
            this.input();
            if (this._input[this.offset] === "=") {
              this.input();
              return this.tok.T_POW_EQUAL;
            } else {
              return this.tok.T_POW;
            }
          }
          return "*";
        },
        "."() {
          const nchar = this._input[this.offset];
          if (nchar === "=") {
            this.input();
            return this.tok.T_CONCAT_EQUAL;
          } else if (nchar === "." && this._input[this.offset + 1] === ".") {
            this.consume(2);
            return this.tok.T_ELLIPSIS;
          }
          return ".";
        },
        "%"() {
          if (this._input[this.offset] === "=") {
            this.input();
            return this.tok.T_MOD_EQUAL;
          }
          return "%";
        },
        "&"() {
          const nchar = this._input[this.offset];
          if (nchar === "=") {
            this.input();
            return this.tok.T_AND_EQUAL;
          } else if (nchar === "&") {
            this.input();
            return this.tok.T_BOOLEAN_AND;
          }
          return "&";
        },
        "|"() {
          const nchar = this._input[this.offset];
          if (nchar === "=") {
            this.input();
            return this.tok.T_OR_EQUAL;
          } else if (nchar === "|") {
            this.input();
            return this.tok.T_BOOLEAN_OR;
          } else if (nchar === ">") {
            this.input();
            return this.tok.T_PIPE;
          }
          return "|";
        },
        "^"() {
          if (this._input[this.offset] === "=") {
            this.input();
            return this.tok.T_XOR_EQUAL;
          }
          return "^";
        }
      }
    };
  }
});

// node_modules/php-parser/src/lexer/utils.js
var require_utils = __commonJS({
  "node_modules/php-parser/src/lexer/utils.js"(exports, module) {
    "use strict";
    var tokens = ";:,.\\[]()|^&+-/*=%!~$<>?@";
    module.exports = {
      // check if the char can be a numeric
      is_NUM() {
        const ch = this._input.charCodeAt(this.offset - 1);
        return ch > 47 && ch < 58 || ch === 95;
      },
      // check if the char can be a numeric
      is_NUM_START() {
        const ch = this._input.charCodeAt(this.offset - 1);
        return ch > 47 && ch < 58;
      },
      // check if current char can be a label
      is_LABEL() {
        const ch = this._input.charCodeAt(this.offset - 1);
        return ch > 96 && ch < 123 || ch > 64 && ch < 91 || ch === 95 || ch > 47 && ch < 58 || ch > 126;
      },
      // check if current char can be a label
      is_LABEL_START() {
        const ch = this._input.charCodeAt(this.offset - 1);
        if (ch > 64 && ch < 91) return true;
        if (ch > 96 && ch < 123) return true;
        if (ch === 95) return true;
        if (ch > 126) return true;
        return false;
      },
      // reads each char of the label
      consume_LABEL() {
        while (this.offset < this.size) {
          const ch = this.input();
          if (!this.is_LABEL()) {
            if (ch) this.unput(1);
            break;
          }
        }
        return this;
      },
      // check if current char is a token char
      is_TOKEN() {
        const ch = this._input[this.offset - 1];
        return tokens.indexOf(ch) !== -1;
      },
      // check if current char is a whitespace
      is_WHITESPACE() {
        const ch = this._input[this.offset - 1];
        return ch === " " || ch === "	" || ch === "\n" || ch === "\r";
      },
      // check if current char is a whitespace (without newlines)
      is_TABSPACE() {
        const ch = this._input[this.offset - 1];
        return ch === " " || ch === "	";
      },
      // consume all whitespaces (excluding newlines)
      consume_TABSPACE() {
        while (this.offset < this.size) {
          const ch = this.input();
          if (!this.is_TABSPACE()) {
            if (ch) this.unput(1);
            break;
          }
        }
        return this;
      },
      // check if current char can be a hexadecimal number
      is_HEX() {
        const ch = this._input.charCodeAt(this.offset - 1);
        if (ch > 47 && ch < 58) return true;
        if (ch > 64 && ch < 71) return true;
        if (ch > 96 && ch < 103) return true;
        if (ch === 95) return true;
        return false;
      },
      // check if current char can be an octal number
      is_OCTAL() {
        const ch = this._input.charCodeAt(this.offset - 1);
        if (ch > 47 && ch < 56) return true;
        if (ch === 95) return true;
        return false;
      }
    };
  }
});

// node_modules/php-parser/src/lexer.js
var require_lexer = __commonJS({
  "node_modules/php-parser/src/lexer.js"(exports, module) {
    "use strict";
    var Lexer = function(engine2) {
      this.engine = engine2;
      this.tok = this.engine.tokens.names;
      this.EOF = 1;
      this.debug = false;
      this.all_tokens = true;
      this.comment_tokens = false;
      this.mode_eval = false;
      this.asp_tags = false;
      this.short_tags = false;
      this.version = 803;
      this.yyprevcol = 0;
      this.keywords = {
        __class__: this.tok.T_CLASS_C,
        __trait__: this.tok.T_TRAIT_C,
        __function__: this.tok.T_FUNC_C,
        __method__: this.tok.T_METHOD_C,
        __line__: this.tok.T_LINE,
        __file__: this.tok.T_FILE,
        __dir__: this.tok.T_DIR,
        __namespace__: this.tok.T_NS_C,
        exit: this.tok.T_EXIT,
        die: this.tok.T_EXIT,
        function: this.tok.T_FUNCTION,
        const: this.tok.T_CONST,
        return: this.tok.T_RETURN,
        try: this.tok.T_TRY,
        catch: this.tok.T_CATCH,
        finally: this.tok.T_FINALLY,
        throw: this.tok.T_THROW,
        if: this.tok.T_IF,
        elseif: this.tok.T_ELSEIF,
        endif: this.tok.T_ENDIF,
        else: this.tok.T_ELSE,
        while: this.tok.T_WHILE,
        endwhile: this.tok.T_ENDWHILE,
        do: this.tok.T_DO,
        for: this.tok.T_FOR,
        endfor: this.tok.T_ENDFOR,
        foreach: this.tok.T_FOREACH,
        endforeach: this.tok.T_ENDFOREACH,
        declare: this.tok.T_DECLARE,
        enddeclare: this.tok.T_ENDDECLARE,
        instanceof: this.tok.T_INSTANCEOF,
        as: this.tok.T_AS,
        switch: this.tok.T_SWITCH,
        endswitch: this.tok.T_ENDSWITCH,
        case: this.tok.T_CASE,
        default: this.tok.T_DEFAULT,
        break: this.tok.T_BREAK,
        continue: this.tok.T_CONTINUE,
        goto: this.tok.T_GOTO,
        echo: this.tok.T_ECHO,
        print: this.tok.T_PRINT,
        class: this.tok.T_CLASS,
        interface: this.tok.T_INTERFACE,
        trait: this.tok.T_TRAIT,
        enum: this.tok.T_ENUM,
        extends: this.tok.T_EXTENDS,
        implements: this.tok.T_IMPLEMENTS,
        new: this.tok.T_NEW,
        clone: this.tok.T_CLONE,
        var: this.tok.T_VAR,
        eval: this.tok.T_EVAL,
        include: this.tok.T_INCLUDE,
        include_once: this.tok.T_INCLUDE_ONCE,
        require: this.tok.T_REQUIRE,
        require_once: this.tok.T_REQUIRE_ONCE,
        namespace: this.tok.T_NAMESPACE,
        use: this.tok.T_USE,
        insteadof: this.tok.T_INSTEADOF,
        global: this.tok.T_GLOBAL,
        isset: this.tok.T_ISSET,
        empty: this.tok.T_EMPTY,
        __halt_compiler: this.tok.T_HALT_COMPILER,
        static: this.tok.T_STATIC,
        abstract: this.tok.T_ABSTRACT,
        final: this.tok.T_FINAL,
        private: this.tok.T_PRIVATE,
        protected: this.tok.T_PROTECTED,
        public: this.tok.T_PUBLIC,
        unset: this.tok.T_UNSET,
        list: this.tok.T_LIST,
        array: this.tok.T_ARRAY,
        callable: this.tok.T_CALLABLE,
        or: this.tok.T_LOGICAL_OR,
        and: this.tok.T_LOGICAL_AND,
        xor: this.tok.T_LOGICAL_XOR,
        match: this.tok.T_MATCH,
        readonly: this.tok.T_READ_ONLY
      };
      this.castKeywords = {
        int: this.tok.T_INT_CAST,
        integer: this.tok.T_INT_CAST,
        real: this.tok.T_DOUBLE_CAST,
        double: this.tok.T_DOUBLE_CAST,
        float: this.tok.T_DOUBLE_CAST,
        string: this.tok.T_STRING_CAST,
        binary: this.tok.T_STRING_CAST,
        array: this.tok.T_ARRAY_CAST,
        object: this.tok.T_OBJECT_CAST,
        bool: this.tok.T_BOOL_CAST,
        boolean: this.tok.T_BOOL_CAST,
        unset: this.tok.T_UNSET_CAST
      };
    };
    Lexer.prototype.setInput = function(input) {
      this._input = input;
      this.size = input.length;
      this.yylineno = 1;
      this.offset = 0;
      this.yyprevcol = 0;
      this.yytext = "";
      this.yylloc = {
        first_offset: 0,
        first_line: 1,
        first_column: 0,
        prev_offset: 0,
        prev_line: 1,
        prev_column: 0,
        last_line: 1,
        last_column: 0
      };
      this.tokens = [];
      if (this.version > 703) {
        this.keywords.fn = this.tok.T_FN;
      } else {
        delete this.keywords.fn;
      }
      this.done = this.offset >= this.size;
      if (!this.all_tokens && this.mode_eval) {
        this.conditionStack = ["INITIAL"];
        this.begin("ST_IN_SCRIPTING");
      } else {
        this.conditionStack = [];
        this.begin("INITIAL");
      }
      this.heredoc_label = {
        label: "",
        length: 0,
        indentation: 0,
        indentation_uses_spaces: false,
        finished: false,
        /*
         * this used for parser to detemine the if current node segment is first encaps node.
         * if ture, the indentation will remove from the begining. and if false, the prev node
         * might be a variable '}' ,and the leading spaces should not be removed util meet the
         * first \n
         */
        first_encaps_node: false,
        // for backward compatible
        /* istanbul ignore next */
        toString() {
          this.label;
        }
      };
      return this;
    };
    Lexer.prototype.input = function() {
      const ch = this._input[this.offset];
      if (!ch) return "";
      this.yytext += ch;
      this.offset++;
      if (ch === "\r" && this._input[this.offset] === "\n") {
        this.yytext += "\n";
        this.offset++;
      }
      if (ch === "\n" || ch === "\r") {
        this.yylloc.last_line = ++this.yylineno;
        this.yyprevcol = this.yylloc.last_column;
        this.yylloc.last_column = 0;
      } else {
        this.yylloc.last_column++;
      }
      return ch;
    };
    Lexer.prototype.unput = function(size) {
      if (size === 1) {
        this.offset--;
        if (this._input[this.offset] === "\n" && this._input[this.offset - 1] === "\r") {
          this.offset--;
          size++;
        }
        if (this._input[this.offset] === "\r" || this._input[this.offset] === "\n") {
          this.yylloc.last_line--;
          this.yylineno--;
          this.yylloc.last_column = this.yyprevcol;
        } else {
          this.yylloc.last_column--;
        }
        this.yytext = this.yytext.substring(0, this.yytext.length - size);
      } else if (size > 0) {
        this.offset -= size;
        if (size < this.yytext.length) {
          this.yytext = this.yytext.substring(0, this.yytext.length - size);
          this.yylloc.last_line = this.yylloc.first_line;
          this.yylloc.last_column = this.yyprevcol = this.yylloc.first_column;
          for (let i = 0; i < this.yytext.length; i++) {
            let c = this.yytext[i];
            if (c === "\r") {
              c = this.yytext[++i];
              this.yyprevcol = this.yylloc.last_column;
              this.yylloc.last_line++;
              this.yylloc.last_column = 0;
              if (c !== "\n") {
                if (c === "\r") {
                  this.yylloc.last_line++;
                } else {
                  this.yylloc.last_column++;
                }
              }
            } else if (c === "\n") {
              this.yyprevcol = this.yylloc.last_column;
              this.yylloc.last_line++;
              this.yylloc.last_column = 0;
            } else {
              this.yylloc.last_column++;
            }
          }
          this.yylineno = this.yylloc.last_line;
        } else {
          this.yytext = "";
          this.yylloc.last_line = this.yylineno = this.yylloc.first_line;
          this.yylloc.last_column = this.yylloc.first_column;
        }
      }
      return this;
    };
    Lexer.prototype.tryMatch = function(text) {
      return text === this.ahead(text.length);
    };
    Lexer.prototype.tryMatchCaseless = function(text) {
      return text === this.ahead(text.length).toLowerCase();
    };
    Lexer.prototype.ahead = function(size) {
      let text = this._input.substring(this.offset, this.offset + size);
      if (text[text.length - 1] === "\r" && this._input[this.offset + size + 1] === "\n") {
        text += "\n";
      }
      return text;
    };
    Lexer.prototype.consume = function(size) {
      for (let i = 0; i < size; i++) {
        const ch = this._input[this.offset];
        if (!ch) break;
        this.yytext += ch;
        this.offset++;
        if (ch === "\r" && this._input[this.offset] === "\n") {
          this.yytext += "\n";
          this.offset++;
          i++;
        }
        if (ch === "\n" || ch === "\r") {
          this.yylloc.last_line = ++this.yylineno;
          this.yyprevcol = this.yylloc.last_column;
          this.yylloc.last_column = 0;
        } else {
          this.yylloc.last_column++;
        }
      }
      return this;
    };
    Lexer.prototype.getState = function() {
      return {
        yytext: this.yytext,
        offset: this.offset,
        yylineno: this.yylineno,
        yyprevcol: this.yyprevcol,
        yylloc: {
          first_offset: this.yylloc.first_offset,
          first_line: this.yylloc.first_line,
          first_column: this.yylloc.first_column,
          last_line: this.yylloc.last_line,
          last_column: this.yylloc.last_column
        },
        heredoc_label: this.heredoc_label
      };
    };
    Lexer.prototype.setState = function(state) {
      this.yytext = state.yytext;
      this.offset = state.offset;
      this.yylineno = state.yylineno;
      this.yyprevcol = state.yyprevcol;
      this.yylloc = state.yylloc;
      if (state.heredoc_label) {
        this.heredoc_label = state.heredoc_label;
      }
      return this;
    };
    Lexer.prototype.appendToken = function(value, ahead) {
      this.tokens.push([value, ahead]);
      return this;
    };
    Lexer.prototype.lex = function() {
      this.yylloc.prev_offset = this.offset;
      this.yylloc.prev_line = this.yylloc.last_line;
      this.yylloc.prev_column = this.yylloc.last_column;
      let token = this.next() || this.lex();
      if (!this.all_tokens) {
        while (token === this.tok.T_WHITESPACE || // ignore white space
        !this.comment_tokens && (token === this.tok.T_COMMENT || // ignore single lines comments
        token === this.tok.T_DOC_COMMENT) || // ignore doc comments
        // ignore open tags
        token === this.tok.T_OPEN_TAG) {
          token = this.next() || this.lex();
        }
        if (token == this.tok.T_OPEN_TAG_WITH_ECHO) {
          return this.tok.T_ECHO;
        } else if (token === this.tok.T_CLOSE_TAG) {
          return ";";
        }
      }
      if (!this.yylloc.prev_offset) {
        this.yylloc.prev_offset = this.yylloc.first_offset;
        this.yylloc.prev_line = this.yylloc.first_line;
        this.yylloc.prev_column = this.yylloc.first_column;
      }
      return token;
    };
    Lexer.prototype.begin = function(condition) {
      this.conditionStack.push(condition);
      this.curCondition = condition;
      this.stateCb = this["match" + condition];
      if (typeof this.stateCb !== "function") {
        throw new Error('Undefined condition state "' + condition + '"');
      }
      return this;
    };
    Lexer.prototype.popState = function() {
      const n = this.conditionStack.length - 1;
      const condition = n > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      this.curCondition = this.conditionStack[this.conditionStack.length - 1];
      this.stateCb = this["match" + this.curCondition];
      if (typeof this.stateCb !== "function") {
        throw new Error('Undefined condition state "' + this.curCondition + '"');
      }
      return condition;
    };
    Lexer.prototype.next = function() {
      let token;
      if (!this._input) {
        this.done = true;
      }
      this.yylloc.first_offset = this.offset;
      this.yylloc.first_line = this.yylloc.last_line;
      this.yylloc.first_column = this.yylloc.last_column;
      this.yytext = "";
      if (this.done) {
        this.yylloc.prev_offset = this.yylloc.first_offset;
        this.yylloc.prev_line = this.yylloc.first_line;
        this.yylloc.prev_column = this.yylloc.first_column;
        return this.EOF;
      }
      if (this.tokens.length > 0) {
        token = this.tokens.shift();
        if (typeof token[1] === "object") {
          this.setState(token[1]);
        } else {
          this.consume(token[1]);
        }
        token = token[0];
      } else {
        token = this.stateCb.apply(this, []);
      }
      if (this.offset >= this.size && this.tokens.length === 0) {
        this.done = true;
      }
      if (this.debug) {
        let tName = token;
        if (typeof tName === "number") {
          tName = this.engine.tokens.values[tName];
        } else {
          tName = '"' + tName + '"';
        }
        const e = new Error(
          tName + "	from " + this.yylloc.first_line + "," + this.yylloc.first_column + "	 - to " + this.yylloc.last_line + "," + this.yylloc.last_column + '	"' + this.yytext + '"'
        );
        console.error(e.stack);
      }
      return token;
    };
    [
      require_attribute(),
      require_comments(),
      require_initial(),
      require_numbers(),
      require_property(),
      require_scripting(),
      require_strings(),
      require_tokens(),
      require_utils()
    ].forEach(function(ext) {
      for (const k in ext) {
        Lexer.prototype[k] = ext[k];
      }
    });
    module.exports = Lexer;
  }
});

// node_modules/php-parser/src/ast/position.js
var require_position = __commonJS({
  "node_modules/php-parser/src/ast/position.js"(exports, module) {
    "use strict";
    var Position = function(line2, column, offset) {
      this.line = line2;
      this.column = column;
      this.offset = offset;
    };
    module.exports = Position;
  }
});

// node_modules/php-parser/src/parser/array.js
var require_array = __commonJS({
  "node_modules/php-parser/src/parser/array.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Parse an array
       * ```ebnf
       * array ::= T_ARRAY '(' array_pair_list ')' |
       *   '[' array_pair_list ']'
       * ```
       */
      read_array() {
        let expect;
        let shortForm = false;
        const result = this.node("array");
        if (this.token === this.tok.T_ARRAY) {
          this.next().expect("(");
          expect = ")";
        } else {
          shortForm = true;
          expect = "]";
        }
        let items = [];
        if (this.next().token !== expect) {
          items = this.read_array_pair_list(shortForm);
        }
        this.expect(expect);
        this.next();
        return result(shortForm, items);
      },
      /*
       * Reads an array of items
       * ```ebnf
       * array_pair_list ::= array_pair (',' array_pair?)*
       * ```
       */
      read_array_pair_list(shortForm) {
        const self = this;
        return this.read_list(
          function() {
            return self.read_array_pair(shortForm);
          },
          ",",
          true
        );
      },
      /*
       * Reads an entry
       * array_pair:
       *  expr T_DOUBLE_ARROW expr
       *  | expr
       *  | expr T_DOUBLE_ARROW '&' variable
       *  | '&' variable
       *  | expr T_DOUBLE_ARROW T_LIST '(' array_pair_list ')'
       *  | T_LIST '(' array_pair_list ')'
       */
      read_array_pair(shortForm) {
        if (!shortForm && this.token === ")" || shortForm && this.token === "]") {
          return;
        }
        if (this.token === ",") {
          return this.node("noop")();
        }
        const entry = this.node("entry");
        let key = null;
        let value;
        let byRef = false;
        let unpack = false;
        if (this.token === "&") {
          this.next();
          byRef = true;
          value = this.read_variable(true, false);
        } else if (this.token === this.tok.T_ELLIPSIS && this.version >= 704) {
          this.next();
          if (this.token === "&") {
            this.error();
          }
          unpack = true;
          value = this.read_expr();
        } else {
          const expr = this.read_expr();
          if (this.token === this.tok.T_DOUBLE_ARROW) {
            this.next();
            key = expr;
            if (this.token === "&") {
              this.next();
              byRef = true;
              value = this.read_variable(true, false);
            } else {
              value = this.read_expr();
            }
          } else {
            value = expr;
          }
        }
        return entry(key, value, byRef, unpack);
      }
    };
  }
});

// node_modules/php-parser/src/parser/class.js
var require_class = __commonJS({
  "node_modules/php-parser/src/parser/class.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * reading a class
       * ```ebnf
       * class ::= class_scope? T_CLASS T_STRING (T_EXTENDS NAMESPACE_NAME)? (T_IMPLEMENTS (NAMESPACE_NAME ',')* NAMESPACE_NAME)? '{' CLASS_BODY '}'
       * ```
       */
      read_class_declaration_statement(attrs) {
        const result = this.node("class");
        const flag = this.read_class_modifiers();
        if (this.token !== this.tok.T_CLASS) {
          this.error(this.tok.T_CLASS);
          this.next();
          return null;
        }
        this.next().expect(this.tok.T_STRING);
        let propName = this.node("identifier");
        const name = this.text();
        this.next();
        propName = propName(name);
        const propExtends = this.read_extends_from();
        const propImplements = this.read_implements_list();
        this.expect("{");
        const body = this.next().read_class_body(true, false);
        const node = result(propName, propExtends, propImplements, body, flag);
        if (attrs) node.attrGroups = attrs;
        return node;
      },
      read_class_modifiers() {
        const modifier = this.read_class_modifier({
          readonly: 0,
          final_or_abstract: 0
        });
        return [0, 0, modifier.final_or_abstract, modifier.readonly];
      },
      read_class_modifier(memo) {
        if (this.token === this.tok.T_READ_ONLY) {
          this.next();
          memo.readonly = 1;
          memo = this.read_class_modifier(memo);
        } else if (memo.final_or_abstract === 0 && this.token === this.tok.T_ABSTRACT) {
          this.next();
          memo.final_or_abstract = 1;
          memo = this.read_class_modifier(memo);
        } else if (memo.final_or_abstract === 0 && this.token === this.tok.T_FINAL) {
          this.next();
          memo.final_or_abstract = 2;
          memo = this.read_class_modifier(memo);
        }
        return memo;
      },
      /*
       * Reads a class body
       * ```ebnf
       *   class_body ::= (member_flags? (T_VAR | T_STRING | T_FUNCTION))*
       * ```
       */
      read_class_body(allow_variables, allow_enum_cases) {
        let result = [];
        let attrs = [];
        while (this.token !== this.EOF && this.token !== "}") {
          if (this.token === this.tok.T_COMMENT) {
            result.push(this.read_comment());
            continue;
          }
          if (this.token === this.tok.T_DOC_COMMENT) {
            result.push(this.read_doc_comment());
            continue;
          }
          if (this.token === this.tok.T_USE) {
            result = result.concat(this.read_trait_use_statement());
            continue;
          }
          const locStart2 = this.position();
          if (this.token === this.tok.T_ATTRIBUTE) {
            attrs = this.read_attr_list();
          }
          if (allow_enum_cases && this.token === this.tok.T_CASE) {
            const enumcase = this.read_enum_case(attrs);
            attrs = [];
            if (this.expect(";")) {
              this.next();
            }
            result = result.concat(enumcase);
            continue;
          }
          const flags = this.read_member_flags(false);
          if (this.token === this.tok.T_CONST) {
            if (flags[0][1] !== -1) {
              this.raiseError("Cannot use asymmetric visibility on constants");
            }
            const constants = this.read_constant_list(flags, attrs, locStart2);
            if (this.expect(";")) {
              this.next();
            }
            result = result.concat(constants);
            continue;
          }
          if (allow_variables && this.token === this.tok.T_VAR) {
            this.next().expect(this.tok.T_VARIABLE);
            flags[0][0] = null;
            flags[1] = 0;
          }
          if (this.token === this.tok.T_FUNCTION) {
            result.push(this.read_function(false, flags, attrs, locStart2));
            attrs = [];
          } else if (allow_variables && (this.token === this.tok.T_VARIABLE || this.version >= 801 && this.token === this.tok.T_READ_ONLY || // support https://wiki.php.net/rfc/typed_properties_v2
          this.version >= 704 && (this.token === "?" || this.token === this.tok.T_ARRAY || this.token === this.tok.T_CALLABLE || this.token === this.tok.T_NAMESPACE || this.token === this.tok.T_NAME_FULLY_QUALIFIED || this.token === this.tok.T_NAME_QUALIFIED || this.token === this.tok.T_NAME_RELATIVE || this.token === this.tok.T_NS_SEPARATOR || this.token === this.tok.T_STRING))) {
            const variables = this.read_variable_list(flags, attrs, locStart2);
            attrs = [];
            result = result.concat(variables);
          } else {
            this.error([
              this.tok.T_CONST,
              ...allow_variables ? [this.tok.T_VARIABLE] : [],
              ...allow_enum_cases ? [this.tok.T_CASE] : [],
              this.tok.T_FUNCTION
            ]);
            this.next();
          }
        }
        this.expect("}");
        this.next();
        return result;
      },
      /*
       * Reads variable list
       * ```ebnf
       *  variable_list ::= (variable_declaration ',')* variable_declaration
       * ```
       */
      read_variable_list(flags, attrs, locStart2) {
        let property_statement = this.node("propertystatement");
        const properties = this.read_list(
          /*
           * Reads a variable declaration
           *
           * ```ebnf
           *  variable_declaration ::= T_VARIABLE '=' scalar
           * ```
           */
          function read_variable_declaration() {
            const result = this.node("property");
            let readonly = flags[3] === 1;
            if (!readonly && this.token === this.tok.T_READ_ONLY) {
              readonly = true;
              this.next();
            }
            const [nullable, type] = this.read_optional_type();
            this.expect(this.tok.T_VARIABLE);
            let propName = this.node("identifier");
            const name = this.text().substring(1);
            this.next();
            propName = propName(name);
            let value = null;
            let property_hooks = [];
            this.expect([",", ";", "=", "{"]);
            if (this.token === "=") {
              value = this.next().read_expr();
            }
            if (this.token === "{") {
              property_hooks = this.read_property_hooks();
            } else {
              this.expect([";", ","]);
            }
            return result(
              propName,
              value,
              readonly,
              nullable,
              type,
              attrs || [],
              property_hooks
            );
          },
          ","
        );
        property_statement = property_statement(null, properties, flags);
        if (locStart2 && property_statement.loc) {
          property_statement.loc.start = locStart2;
          if (property_statement.loc.source) {
            property_statement.loc.source = this.lexer._input.substr(
              property_statement.loc.start.offset,
              property_statement.loc.end.offset - property_statement.loc.start.offset
            );
          }
        }
        if (this.token === ";") {
          this.next();
        }
        return property_statement;
      },
      /*
       * Reads property hooks
       */
      read_property_hooks() {
        if (this.version < 804) {
          this.raiseError("Parse Error: Property hooks require PHP 8.4+");
        }
        this.expect("{");
        this.next();
        const hooks = [];
        while (this.token !== this.EOF && this.token !== "}") {
          hooks.push(this.read_property_hook());
        }
        this.expect("}");
        this.next();
        return hooks;
      },
      read_property_hook() {
        const property_hooks = this.node("propertyhook");
        let attrs = [];
        if (this.token === this.tok.T_ATTRIBUTE) {
          attrs = this.read_attr_list();
        }
        const is_final = this.token === this.tok.T_FINAL;
        if (is_final) this.next();
        const is_reference = this.token === "&";
        if (is_reference) this.next();
        const method_name = this.text();
        if (method_name !== "get" && method_name !== "set") {
          this.raiseError(
            "Parse Error: Property hooks must be either 'get' or 'set'"
          );
        }
        this.next();
        let parameter = null;
        let body = null;
        this.expect([this.tok.T_DOUBLE_ARROW, "{", "(", ";"]);
        if (this.token === ";") {
          this.next();
          return property_hooks(
            method_name,
            is_final,
            is_reference,
            parameter,
            body,
            attrs
          );
        }
        if (this.token === "(") {
          this.next();
          parameter = this.read_parameter(false);
          this.expect(")");
          this.next();
        }
        if (this.token === this.tok.T_DOUBLE_ARROW) {
          this.next();
          body = this.read_expr();
          this.next();
        } else if (this.token === "{") {
          body = this.read_code_block();
        }
        return property_hooks(
          method_name,
          is_final,
          is_reference,
          parameter,
          body,
          attrs
        );
      },
      /*
       * Reads constant list
       * ```ebnf
       *  constant_list ::= T_CONST [type] (constant_declaration ',')* constant_declaration
       * ```
       */
      read_constant_list(flags, attrs, locStart2) {
        const result = this.node("classconstant");
        if (this.expect(this.tok.T_CONST)) {
          this.next();
        }
        if (flags[1] === 1 || flags[2] === 1 || flags[3] === 1) {
          this.error();
        }
        if (flags[2] === 2 && this.version < 801) {
          this.raiseError("Final class constants are not allowed before PHP 8.1");
        }
        const [nullable, type] = this.version >= 803 ? this.read_optional_type() : [false, null];
        const items = this.read_list(
          /*
           * Reads a constant declaration
           *
           * ```ebnf
           *  constant_declaration ::= (T_STRING | IDENTIFIER) '=' expr
           * ```
           * @return {Constant} [:link:](AST.md#constant)
           */
          function read_constant_declaration() {
            const result2 = this.node("constant");
            let constName = null;
            let value = null;
            if (this.token === this.tok.T_STRING || this.version >= 700 && this.is("IDENTIFIER")) {
              constName = this.node("identifier");
              const name = this.text();
              this.next();
              constName = constName(name);
            } else {
              this.expect("IDENTIFIER");
            }
            if (this.expect("=")) {
              value = this.next().read_expr();
            }
            return result2(constName, value);
          },
          ","
        );
        const node = result(null, items, flags, nullable, type, attrs || []);
        if (locStart2 && node.loc) {
          node.loc.start = locStart2;
          if (node.loc.source) {
            node.loc.source = this.lexer._input.substr(
              node.loc.start.offset,
              node.loc.end.offset - node.loc.start.offset
            );
          }
        }
        return node;
      },
      /*
       * Read member flags
       * @return array
       *  1st index : [get, set] visibility tuple
       *    get/set: -1 => no visibility, 0 => public, 1 => protected, 2 => private
       *  2nd index : 0 => instance member, 1 => static member
       *  3rd index : 0 => normal, 1 => abstract member, 2 => final member
       *  4th index : 0 => no readonly, 1 => readonly
       */
      read_member_flags(asInterface) {
        const result = [[-1, -1], 0, 0, 0];
        const seen = /* @__PURE__ */ new Set();
        while (this.is("T_MEMBER_FLAGS")) {
          let idx = -1, val = -1;
          switch (this.token) {
            case this.tok.T_PUBLIC:
            case this.tok.T_PROTECTED:
            case this.tok.T_PRIVATE: {
              idx = 0;
              val = this.token === this.tok.T_PUBLIC ? 0 : this.token === this.tok.T_PROTECTED ? 1 : 2;
              if (asInterface && val === 2) {
                this.expect([this.tok.T_PUBLIC, this.tok.T_PROTECTED]);
                val = -1;
              }
              this.next();
              if (this.version >= 804 && this.token === "(") {
                if (result[0][0] === -1) {
                  result[0][0] = 0;
                }
                this.next();
                if (this.token !== this.tok.T_STRING || this.text() !== "set") {
                  this.error("set");
                } else {
                  this.next();
                }
                if (this.expect(")")) {
                  this.next();
                }
                if (seen.has("set")) {
                  this.error();
                } else if (val !== -1) {
                  seen.add("set");
                  result[0][1] = val;
                }
                continue;
              }
              if (seen.has(idx)) {
                this.error();
              } else if (val !== -1) {
                seen.add(idx);
                result[0][0] = val;
              }
              continue;
            }
            case this.tok.T_STATIC:
              idx = 1;
              val = 1;
              break;
            case this.tok.T_ABSTRACT:
              idx = 2;
              val = 1;
              break;
            case this.tok.T_FINAL:
              idx = 2;
              val = 2;
              break;
            case this.tok.T_READ_ONLY:
              idx = 3;
              val = 1;
              break;
          }
          if (asInterface && idx === 2 && val === 1) {
            this.error();
            val = -1;
          }
          if (seen.has(idx)) {
            this.error();
          } else if (val !== -1) {
            seen.add(idx);
            result[idx] = val;
          }
          this.next();
        }
        return result;
      },
      /*
       * optional_type:
       *	  /- empty -/	{ $$ = NULL; }
       *   |	type_expr	{ $$ = $1; }
       * ;
       *
       * type_expr:
       *		type		{ $$ = $1; }
       *	|	'?' type	{ $$ = $2; $$->attr |= ZEND_TYPE_NULLABLE; }
       *	|	union_type	{ $$ = $1; }
       * ;
       *
       * type:
       * 		T_ARRAY		{ $$ = zend_ast_create_ex(ZEND_AST_TYPE, IS_ARRAY); }
       * 	|	T_CALLABLE	{ $$ = zend_ast_create_ex(ZEND_AST_TYPE, IS_CALLABLE); }
       * 	|	name		{ $$ = $1; }
       * ;
       *
       * union_type:
       * 		type '|' type       { $$ = zend_ast_create_list(2, ZEND_AST_TYPE_UNION, $1, $3); }
       * 	|	union_type '|' type { $$ = zend_ast_list_add($1, $3); }
       * ;
       */
      read_optional_type() {
        const nullable = this.token === "?";
        if (nullable) {
          this.next();
        }
        if (this.peekSkipComments() === "=") {
          return [false, null];
        }
        let type = this.read_types();
        if (nullable && !type) {
          this.raiseError(
            "Expecting a type definition combined with nullable operator"
          );
        }
        if (!nullable && !type) {
          return [false, null];
        }
        if (this.token === "|") {
          type = [type];
          do {
            this.next();
            const variant = this.read_type();
            if (!variant) {
              this.raiseError("Expecting a type definition");
              break;
            }
            type.push(variant);
          } while (this.token === "|");
        }
        return [nullable, type];
      },
      peekSkipComments() {
        const lexerState = this.lexer.getState();
        let nextToken;
        do {
          nextToken = this.lexer.lex();
        } while (nextToken === this.tok.T_COMMENT || nextToken === this.tok.T_WHITESPACE);
        this.lexer.setState(lexerState);
        return nextToken;
      },
      /*
       * reading an interface
       * ```ebnf
       * interface ::= T_INTERFACE T_STRING (T_EXTENDS (NAMESPACE_NAME ',')* NAMESPACE_NAME)? '{' INTERFACE_BODY '}'
       * ```
       */
      read_interface_declaration_statement(attrs) {
        const result = this.node("interface");
        if (this.token !== this.tok.T_INTERFACE) {
          this.error(this.tok.T_INTERFACE);
          this.next();
          return null;
        }
        this.next().expect(this.tok.T_STRING);
        let propName = this.node("identifier");
        const name = this.text();
        this.next();
        propName = propName(name);
        const propExtends = this.read_interface_extends_list();
        this.expect("{");
        const body = this.next().read_interface_body();
        return result(propName, propExtends, body, attrs || []);
      },
      /*
       * Reads an interface body
       * ```ebnf
       *   interface_body ::= (member_flags? (T_CONST | T_FUNCTION))*
       * ```
       */
      read_interface_body() {
        let result = [];
        let attrs;
        while (this.token !== this.EOF && this.token !== "}") {
          if (this.token === this.tok.T_COMMENT) {
            result.push(this.read_comment());
            continue;
          }
          if (this.token === this.tok.T_DOC_COMMENT) {
            result.push(this.read_doc_comment());
            continue;
          }
          const locStart2 = this.position();
          attrs = [];
          if (this.token === this.tok.T_ATTRIBUTE) {
            attrs = this.read_attr_list();
          }
          const flags = this.read_member_flags(true);
          if (this.token === this.tok.T_CONST) {
            if (flags[0][1] !== -1) {
              this.raiseError("Cannot use asymmetric visibility on constants");
            }
            const constants = this.read_constant_list(flags, attrs, locStart2);
            if (this.expect(";")) {
              this.next();
            }
            result = result.concat(constants);
          } else if (this.token === this.tok.T_FUNCTION) {
            const method = this.read_function_declaration(
              2,
              flags,
              attrs,
              locStart2
            );
            method.parseFlags(flags);
            result.push(method);
            if (this.expect(";")) {
              this.next();
            }
          } else if (this.token === this.tok.T_STRING) {
            result.push(this.read_variable_list(flags, attrs, locStart2));
          } else {
            this.error([this.tok.T_CONST, this.tok.T_FUNCTION, this.tok.T_STRING]);
            this.next();
          }
        }
        if (this.expect("}")) {
          this.next();
        }
        return result;
      },
      /*
       * reading a trait
       * ```ebnf
       * trait ::= T_TRAIT T_STRING (T_EXTENDS (NAMESPACE_NAME ',')* NAMESPACE_NAME)? '{' FUNCTION* '}'
       * ```
       */
      read_trait_declaration_statement(attrs) {
        const result = this.node("trait");
        if (this.token !== this.tok.T_TRAIT) {
          this.error(this.tok.T_TRAIT);
          this.next();
          return null;
        }
        this.next().expect(this.tok.T_STRING);
        let propName = this.node("identifier");
        const name = this.text();
        this.next();
        propName = propName(name);
        this.expect("{");
        const body = this.next().read_class_body(true, false);
        const node = result(propName, body);
        if (attrs) node.attrGroups = attrs;
        return node;
      },
      /*
       * reading a use statement
       * ```ebnf
       * trait_use_statement ::= namespace_name (',' namespace_name)* ('{' trait_use_alias '}')?
       * ```
       */
      read_trait_use_statement() {
        const node = this.node("traituse");
        this.expect(this.tok.T_USE) && this.next();
        const traits = [this.read_namespace_name()];
        let adaptations = null;
        while (this.token === ",") {
          traits.push(this.next().read_namespace_name());
        }
        if (this.token === "{") {
          adaptations = [];
          while (this.next().token !== this.EOF) {
            if (this.token === "}") break;
            adaptations.push(this.read_trait_use_alias());
            this.expect(";");
          }
          if (this.expect("}")) {
            this.next();
          }
        } else {
          if (this.expect(";")) {
            this.next();
          }
        }
        return node(traits, adaptations);
      },
      /*
       * Reading trait alias
       * ```ebnf
       * trait_use_alias ::= namespace_name ( T_DOUBLE_COLON T_STRING )? (T_INSTEADOF namespace_name) | (T_AS member_flags? T_STRING)
       * ```
       * name list : https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L303
       * trait adaptation : https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L742
       */
      read_trait_use_alias() {
        const node = this.node();
        let trait = null;
        let method;
        if (this.is("IDENTIFIER")) {
          method = this.node("identifier");
          const methodName = this.text();
          this.next();
          method = method(methodName);
        } else {
          method = this.read_namespace_name();
          if (this.token === this.tok.T_DOUBLE_COLON) {
            this.next();
            if (this.token === this.tok.T_STRING || this.version >= 700 && this.is("IDENTIFIER")) {
              trait = method;
              method = this.node("identifier");
              const methodName = this.text();
              this.next();
              method = method(methodName);
            } else {
              this.expect(this.tok.T_STRING);
            }
          } else {
            method = method.name;
          }
        }
        if (this.token === this.tok.T_INSTEADOF) {
          return node(
            "traitprecedence",
            trait,
            method,
            this.next().read_name_list()
          );
        } else if (this.token === this.tok.T_AS) {
          let flags = null;
          let alias = null;
          if (this.next().is("T_MEMBER_FLAGS")) {
            flags = this.read_member_flags();
          }
          if (this.token === this.tok.T_STRING || this.version >= 700 && this.is("IDENTIFIER")) {
            alias = this.node("identifier");
            const name = this.text();
            this.next();
            alias = alias(name);
          } else if (flags === null) {
            this.expect(this.tok.T_STRING);
          }
          return node("traitalias", trait, method, alias, flags);
        }
        this.expect([this.tok.T_AS, this.tok.T_INSTEADOF]);
        return node("traitalias", trait, method, null, null);
      }
    };
  }
});

// node_modules/php-parser/src/parser/comment.js
var require_comment = __commonJS({
  "node_modules/php-parser/src/parser/comment.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       *  Comments with // or # or / * ... * /
       */
      read_comment() {
        const text = this.text();
        let result = this.ast.prepare(
          text.substring(0, 2) === "/*" ? "commentblock" : "commentline",
          null,
          this
        );
        const offset = this.lexer.yylloc.first_offset;
        const prev = this.prev;
        this.prev = [
          this.lexer.yylloc.last_line,
          this.lexer.yylloc.last_column,
          this.lexer.offset
        ];
        this.lex();
        result = result(text);
        result.offset = offset;
        this.prev = prev;
        return result;
      },
      /*
       * Comments with / ** ... * /
       */
      read_doc_comment() {
        let result = this.ast.prepare("commentblock", null, this);
        const offset = this.lexer.yylloc.first_offset;
        const text = this.text();
        const prev = this.prev;
        this.prev = [
          this.lexer.yylloc.last_line,
          this.lexer.yylloc.last_column,
          this.lexer.offset
        ];
        this.lex();
        result = result(text);
        result.offset = offset;
        this.prev = prev;
        return result;
      }
    };
  }
});

// node_modules/php-parser/src/parser/expr.js
var require_expr = __commonJS({
  "node_modules/php-parser/src/parser/expr.js"(exports, module) {
    "use strict";
    module.exports = {
      read_expr(expr) {
        const result = this.node();
        if (this.token === "@") {
          if (!expr) {
            expr = this.next().read_expr();
          }
          return result("silent", expr);
        }
        if (!expr) {
          expr = this.read_expr_item();
        }
        if (this.token === "|") {
          return result("bin", "|", expr, this.next().read_expr());
        }
        if (this.token === "&") {
          return result("bin", "&", expr, this.next().read_expr());
        }
        if (this.token === "^") {
          return result("bin", "^", expr, this.next().read_expr());
        }
        if (this.token === ".") {
          return result("bin", ".", expr, this.next().read_expr());
        }
        if (this.token === "+") {
          return result("bin", "+", expr, this.next().read_expr());
        }
        if (this.token === "-") {
          return result("bin", "-", expr, this.next().read_expr());
        }
        if (this.token === "*") {
          return result("bin", "*", expr, this.next().read_expr());
        }
        if (this.token === "/") {
          return result("bin", "/", expr, this.next().read_expr());
        }
        if (this.token === "%") {
          return result("bin", "%", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_POW) {
          return result("bin", "**", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_SL) {
          return result("bin", "<<", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_SR) {
          return result("bin", ">>", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_BOOLEAN_OR) {
          return result("bin", "||", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_LOGICAL_OR) {
          return result("bin", "or", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_BOOLEAN_AND) {
          return result("bin", "&&", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_LOGICAL_AND) {
          return result("bin", "and", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_LOGICAL_XOR) {
          return result("bin", "xor", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_IS_IDENTICAL) {
          return result("bin", "===", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_IS_NOT_IDENTICAL) {
          return result("bin", "!==", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_IS_EQUAL) {
          return result("bin", "==", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_IS_NOT_EQUAL) {
          return result("bin", "!=", expr, this.next().read_expr());
        }
        if (this.token === "<") {
          return result("bin", "<", expr, this.next().read_expr());
        }
        if (this.token === ">") {
          return result("bin", ">", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_IS_SMALLER_OR_EQUAL) {
          return result("bin", "<=", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_IS_GREATER_OR_EQUAL) {
          return result("bin", ">=", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_SPACESHIP) {
          return result("bin", "<=>", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_INSTANCEOF) {
          expr = result(
            "bin",
            "instanceof",
            expr,
            this.next().read_class_name_reference()
          );
          if (this.token !== ";" && this.token !== this.tok.T_INLINE_HTML && this.token !== this.EOF) {
            expr = this.read_expr(expr);
          }
        }
        if (this.token === this.tok.T_NULLSAFE_OBJECT_OPERATOR) {
          expr = result("nullsafepropertylookup", expr, this.read_what());
          expr = this.recursive_variable_chain_scan(expr, false, true);
        }
        if (this.token === this.tok.T_COALESCE) {
          return result("bin", "??", expr, this.next().read_expr());
        }
        if (this.token === this.tok.T_PIPE) {
          if (this.version < 805) {
            this.raiseError("PHP 8.5+ is required to use pipe operator");
          }
          const right = this.next().read_expr();
          if (right.kind === "arrowfunc" && !right.parenthesizedExpression) {
            this.raiseError(
              "Arrow functions in a pipe chain must be wrapped in parentheses"
            );
          }
          return result("bin", "|>", expr, right);
        }
        if (this.token === "?") {
          let trueArg = null;
          if (this.next().token !== ":") {
            trueArg = this.read_expr();
          }
          this.expect(":") && this.next();
          return result("retif", expr, trueArg, this.read_expr());
        } else {
          result.destroy(expr);
        }
        return expr;
      },
      /*
       * Reads a cast expression
       */
      read_expr_cast(type) {
        return this.node("cast")(type, this.text(), this.next().read_expr());
      },
      /*
       * Read a isset variable
       */
      read_isset_variable() {
        return this.read_expr();
      },
      /*
       * Reads isset variables
       */
      read_isset_variables() {
        return this.read_function_list(this.read_isset_variable, ",");
      },
      /*
       * Reads internal PHP functions
       */
      read_internal_functions_in_yacc() {
        let result = null;
        switch (this.token) {
          case this.tok.T_ISSET:
            {
              result = this.node("isset");
              if (this.next().expect("(")) {
                this.next();
              }
              const variables = this.read_isset_variables();
              if (this.expect(")")) {
                this.next();
              }
              result = result(variables);
            }
            break;
          case this.tok.T_EMPTY:
            {
              result = this.node("empty");
              if (this.next().expect("(")) {
                this.next();
              }
              const expression = this.read_expr();
              if (this.expect(")")) {
                this.next();
              }
              result = result(expression);
            }
            break;
          case this.tok.T_INCLUDE:
            result = this.node("include")(false, false, this.next().read_expr());
            break;
          case this.tok.T_INCLUDE_ONCE:
            result = this.node("include")(true, false, this.next().read_expr());
            break;
          case this.tok.T_EVAL:
            {
              result = this.node("eval");
              if (this.next().expect("(")) {
                this.next();
              }
              const expr = this.read_expr();
              if (this.expect(")")) {
                this.next();
              }
              result = result(expr);
            }
            break;
          case this.tok.T_REQUIRE:
            result = this.node("include")(false, true, this.next().read_expr());
            break;
          case this.tok.T_REQUIRE_ONCE:
            result = this.node("include")(true, true, this.next().read_expr());
            break;
        }
        return result;
      },
      /*
       * Reads optional expression
       */
      read_optional_expr(stopToken) {
        if (this.token !== stopToken) {
          return this.read_expr();
        }
        return null;
      },
      /*
       * Reads exit expression
       */
      read_exit_expr() {
        let expression = null;
        if (this.token === "(") {
          this.next();
          expression = this.read_optional_expr(")");
          this.expect(")") && this.next();
        }
        return expression;
      },
      /*
       * ```ebnf
       * Reads an expression
       *  expr ::= @todo
       * ```
       */
      read_expr_item() {
        let result, expr, attrs = [];
        if (this.token === "+") {
          return this.node("unary")("+", this.next().read_expr());
        }
        if (this.token === "-") {
          return this.node("unary")("-", this.next().read_expr());
        }
        if (this.token === "!") {
          return this.node("unary")("!", this.next().read_expr());
        }
        if (this.token === "~") {
          return this.node("unary")("~", this.next().read_expr());
        }
        if (this.token === "(") {
          expr = this.next().read_expr();
          expr.parenthesizedExpression = true;
          this.expect(")") && this.next();
          return this.handleDereferencable(expr);
        }
        if (this.token === "`") {
          return this.read_encapsed_string("`");
        }
        if (this.token === this.tok.T_LIST) {
          let assign = null;
          const isInner = this.innerList;
          result = this.node("list");
          if (!isInner) {
            assign = this.node("assign");
          }
          if (this.next().expect("(")) {
            this.next();
          }
          if (!this.innerList) this.innerList = true;
          const assignList = this.read_array_pair_list(false);
          if (this.expect(")")) {
            this.next();
          }
          let hasItem = false;
          for (let i = 0; i < assignList.length; i++) {
            if (assignList[i] !== null && assignList[i].kind !== "noop") {
              hasItem = true;
              break;
            }
          }
          if (!hasItem) {
            this.raiseError(
              "Fatal Error :  Cannot use empty list on line " + this.lexer.yylloc.first_line
            );
          }
          if (!isInner) {
            this.innerList = false;
            if (this.expect("=")) {
              return assign(
                result(assignList, false),
                this.next().read_expr(),
                "="
              );
            } else {
              return result(assignList, false);
            }
          } else {
            return result(assignList, false);
          }
        }
        if (this.token === this.tok.T_ATTRIBUTE) {
          attrs = this.read_attr_list();
        }
        if (this.token === this.tok.T_CLONE) {
          const node = this.node("clone");
          this.next();
          if (this.version >= 805 && this.token === "(") {
            this.next();
            let what2 = this.read_variable(false, false);
            what2 = this.handleDereferencable(what2);
            let properties = null;
            if (this.token === ",") {
              properties = this.next().read_expr();
            }
            this.expect(")") && this.next();
            return node(what2, properties);
          }
          let what = this.read_variable(false, false);
          what = this.handleDereferencable(what);
          return node(what, null);
        }
        switch (this.token) {
          case this.tok.T_INC:
            return this.node("pre")("+", this.next().read_variable(false, false));
          case this.tok.T_DEC:
            return this.node("pre")("-", this.next().read_variable(false, false));
          case this.tok.T_NEW:
            expr = this.read_new_expr();
            if (this.token === this.tok.T_OBJECT_OPERATOR && this.version < 804) {
              this.raiseError(
                "New without parenthesis is not allowed before PHP 8.4"
              );
            }
            return this.handleDereferencable(expr);
          case this.tok.T_ISSET:
          case this.tok.T_EMPTY:
          case this.tok.T_INCLUDE:
          case this.tok.T_INCLUDE_ONCE:
          case this.tok.T_EVAL:
          case this.tok.T_REQUIRE:
          case this.tok.T_REQUIRE_ONCE:
            return this.read_internal_functions_in_yacc();
          case this.tok.T_MATCH:
            return this.read_match_expression();
          case this.tok.T_INT_CAST:
            return this.read_expr_cast("int");
          case this.tok.T_DOUBLE_CAST:
            return this.read_expr_cast("float");
          case this.tok.T_STRING_CAST:
            return this.read_expr_cast(
              this.text().indexOf("binary") !== -1 ? "binary" : "string"
            );
          case this.tok.T_ARRAY_CAST:
            return this.read_expr_cast("array");
          case this.tok.T_OBJECT_CAST:
            return this.read_expr_cast("object");
          case this.tok.T_BOOL_CAST:
            return this.read_expr_cast("bool");
          case this.tok.T_UNSET_CAST:
            return this.read_expr_cast("unset");
          case this.tok.T_THROW: {
            if (this.version < 800) {
              this.raiseError("PHP 8+ is required to use throw as an expression");
            }
            const result2 = this.node("throw");
            const expr2 = this.next().read_expr();
            return result2(expr2);
          }
          case this.tok.T_EXIT: {
            const useDie = this.lexer.yytext.toLowerCase() === "die";
            result = this.node("exit");
            this.next();
            const expression = this.read_exit_expr();
            return result(expression, useDie);
          }
          case this.tok.T_PRINT:
            return this.node("print")(this.next().read_expr());
          // T_YIELD (expr (T_DOUBLE_ARROW expr)?)?
          case this.tok.T_YIELD: {
            let value = null;
            let key = null;
            result = this.node("yield");
            if (this.next().is("EXPR")) {
              value = this.read_expr();
              if (this.token === this.tok.T_DOUBLE_ARROW) {
                key = value;
                value = this.next().read_expr();
              }
            }
            return result(value, key);
          }
          // T_YIELD_FROM expr
          case this.tok.T_YIELD_FROM:
            result = this.node("yieldfrom");
            expr = this.next().read_expr();
            return result(expr);
          case this.tok.T_FN:
          case this.tok.T_FUNCTION:
            return this.read_inline_function(void 0, attrs);
          case this.tok.T_STATIC: {
            const backup = [this.token, this.lexer.getState()];
            this.next();
            if (this.token === this.tok.T_FUNCTION || this.version >= 704 && this.token === this.tok.T_FN) {
              return this.read_inline_function([0, 1, 0], attrs);
            } else {
              this.lexer.tokens.push(backup);
              this.next();
            }
          }
        }
        if (this.is("VARIABLE")) {
          result = this.node();
          expr = this.read_variable(false, false);
          const isConst = expr.kind === "identifier" || expr.kind === "staticlookup" && expr.offset.kind === "identifier";
          switch (this.token) {
            case "=": {
              if (isConst) this.error("VARIABLE");
              if (this.next().token == "&") {
                return this.read_assignref(result, expr);
              }
              return result("assign", expr, this.read_expr(), "=");
            }
            // operations :
            case this.tok.T_PLUS_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "+=");
            case this.tok.T_MINUS_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "-=");
            case this.tok.T_MUL_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "*=");
            case this.tok.T_POW_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "**=");
            case this.tok.T_DIV_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "/=");
            case this.tok.T_CONCAT_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), ".=");
            case this.tok.T_MOD_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "%=");
            case this.tok.T_AND_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "&=");
            case this.tok.T_OR_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "|=");
            case this.tok.T_XOR_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "^=");
            case this.tok.T_SL_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "<<=");
            case this.tok.T_SR_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), ">>=");
            case this.tok.T_COALESCE_EQUAL:
              if (isConst) this.error("VARIABLE");
              return result("assign", expr, this.next().read_expr(), "??=");
            case this.tok.T_INC:
              if (isConst) this.error("VARIABLE");
              this.next();
              return result("post", "+", expr);
            case this.tok.T_DEC:
              if (isConst) this.error("VARIABLE");
              this.next();
              return result("post", "-", expr);
            default:
              result.destroy(expr);
          }
        } else if (this.is("SCALAR")) {
          result = this.node();
          expr = this.read_scalar();
          if (expr.kind === "array" && expr.shortForm && this.token === "=") {
            const list = this.convertToList(expr);
            if (expr.loc) list.loc = expr.loc;
            const right = this.next().read_expr();
            return result("assign", list, right, "=");
          } else {
            result.destroy(expr);
          }
          return this.handleDereferencable(expr);
        } else {
          this.error("EXPR");
          this.next();
        }
        return expr;
      },
      /*
       * Recursively convert nested array to nested list.
       */
      convertToList(array) {
        const convertedItems = array.items.map((entry) => {
          if (entry.value && entry.value.kind === "array" && entry.value.shortForm) {
            entry.value = this.convertToList(entry.value);
          }
          return entry;
        });
        const node = this.node("list")(convertedItems, true);
        if (array.loc) node.loc = array.loc;
        if (array.leadingComments) node.leadingComments = array.leadingComments;
        if (array.trailingComments) node.trailingComments = array.trailingComments;
        return node;
      },
      /*
       * Reads assignment
       * @param {*} left
       */
      read_assignref(result, left) {
        this.next();
        let right;
        if (this.token === this.tok.T_NEW) {
          if (this.version >= 700) {
            this.error();
          }
          right = this.read_new_expr();
        } else if (this.token === "(") {
          right = this.next().read_expr();
          this.expect(")") && this.next();
          right = this.recursive_variable_chain_scan(right, false, false);
        } else {
          right = this.read_variable(false, false);
        }
        return result("assignref", left, right);
      },
      /*
       *
       * inline_function:
       * 		function returns_ref backup_doc_comment '(' parameter_list ')' lexical_vars return_type
       * 		backup_fn_flags '{' inner_statement_list '}' backup_fn_flags
       * 			{ $$ = zend_ast_create_decl(ZEND_AST_CLOSURE, $2 | $13, $1, $3,
       * 				  zend_string_init("{closure}", sizeof("{closure}") - 1, 0),
       * 				  $5, $7, $11, $8); CG(extra_fn_flags) = $9; }
       * 	|	fn returns_ref '(' parameter_list ')' return_type backup_doc_comment T_DOUBLE_ARROW backup_fn_flags backup_lex_pos expr backup_fn_flags
       * 			{ $$ = zend_ast_create_decl(ZEND_AST_ARROW_FUNC, $2 | $12, $1, $7,
       * 				  zend_string_init("{closure}", sizeof("{closure}") - 1, 0), $4, NULL,
       * 				  zend_ast_create(ZEND_AST_RETURN, $11), $6);
       * 				  ((zend_ast_decl *) $$)->lex_pos = $10;
       * 				  CG(extra_fn_flags) = $9; }   *
       */
      read_inline_function(flags, attrs) {
        if (this.token === this.tok.T_FUNCTION) {
          const result2 = this.read_function(true, flags, attrs);
          result2.attrGroups = attrs;
          return result2;
        }
        if (this.version < 704) {
          this.raiseError("Arrow Functions are not allowed");
        }
        const node = this.node("arrowfunc");
        if (this.expect(this.tok.T_FN)) this.next();
        const isRef = this.is_reference();
        if (this.expect("(")) this.next();
        const params = this.read_parameter_list();
        if (this.expect(")")) this.next();
        let nullable = false;
        let returnType = null;
        if (this.token === ":") {
          if (this.next().token === "?") {
            nullable = true;
            this.next();
          }
          returnType = this.read_types();
        }
        if (this.expect(this.tok.T_DOUBLE_ARROW)) this.next();
        const body = this.read_expr();
        const result = node(
          params,
          isRef,
          body,
          returnType,
          nullable,
          flags ? true : false
        );
        result.attrGroups = attrs;
        return result;
      },
      read_match_expression() {
        const node = this.node("match");
        this.expect(this.tok.T_MATCH) && this.next();
        if (this.version < 800) {
          this.raiseError("Match statements are not allowed before PHP 8");
        }
        if (this.expect("(")) this.next();
        const cond = this.read_expr();
        if (this.expect(")")) this.next();
        if (this.expect("{")) this.next();
        const arms = this.read_match_arms();
        if (this.expect("}")) this.next();
        return node(cond, arms);
      },
      read_match_arms() {
        return this.read_list(() => this.read_match_arm(), ",", true);
      },
      read_match_arm() {
        if (this.token === "}") {
          return;
        }
        return this.node("matcharm")(this.read_match_arm_conds(), this.read_expr());
      },
      read_match_arm_conds() {
        let conds = [];
        if (this.token === this.tok.T_DEFAULT) {
          conds = null;
          this.next();
        } else {
          conds.push(this.read_expr());
          while (this.token === ",") {
            this.next();
            if (this.token === this.tok.T_DOUBLE_ARROW) {
              this.next();
              return conds;
            }
            conds.push(this.read_expr());
          }
        }
        if (this.expect(this.tok.T_DOUBLE_ARROW)) {
          this.next();
        }
        return conds;
      },
      read_attribute() {
        const node = this.node("attribute");
        const name = this.text();
        let args = [];
        this.next();
        if (this.token === "(") {
          args = this.read_argument_list();
        }
        return node(name, args);
      },
      read_attr_list() {
        const list = [];
        if (this.token === this.tok.T_ATTRIBUTE) {
          do {
            const node = this.node("attrgroup");
            this.next();
            const attrs = [this.read_attribute()];
            while (this.token === ",") {
              this.next();
              if (this.token !== "]") attrs.push(this.read_attribute());
            }
            this.expect("]");
            this.next();
            list.push(node(attrs));
          } while (this.token === this.tok.T_ATTRIBUTE);
        }
        return list;
      },
      /*
       * ```ebnf
       *    new_expr ::= T_NEW (namespace_name function_argument_list) | (T_CLASS ... class declaration)
       * ```
       * https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L850
       */
      read_new_expr() {
        const result = this.node("new");
        this.expect(this.tok.T_NEW) && this.next();
        let args = [];
        if (this.token === "(") {
          this.next();
          const newExp = this.read_expr();
          this.expect(")");
          this.next();
          if (this.token === "(") {
            args = this.read_argument_list();
          }
          return result(newExp, args);
        }
        const attrs = this.read_attr_list();
        const isReadonly = this.token === this.tok.T_READ_ONLY;
        if (isReadonly) {
          if (this.version < 803) {
            this.raiseError(
              "Anonymous readonly classes are not allowed before PHP 8.3"
            );
          }
          this.next();
        }
        if (this.token === this.tok.T_CLASS) {
          const what = this.node("class");
          if (this.next().token === "(") {
            args = this.read_argument_list();
          }
          const propExtends = this.read_extends_from();
          const propImplements = this.read_implements_list();
          let body = null;
          if (this.expect("{")) {
            body = this.next().read_class_body(true, false);
          }
          const whatNode = what(null, propExtends, propImplements, body, [
            0,
            0,
            0,
            isReadonly ? 1 : 0
          ]);
          whatNode.attrGroups = attrs;
          return result(whatNode, args);
        }
        let name = this.read_new_class_name();
        while (this.token === "[") {
          const offsetNode = this.node("offsetlookup");
          const offset = this.next().read_encaps_var_offset();
          this.expect("]") && this.next();
          name = offsetNode(name, offset);
        }
        if (this.token === "(") {
          args = this.read_argument_list();
        }
        return result(name, args);
      },
      /*
       * Reads a class name
       * ```ebnf
       * read_new_class_name ::= namespace_name | variable
       * ```
       */
      read_new_class_name() {
        if (this.token === this.tok.T_NS_SEPARATOR || this.token === this.tok.T_NAME_RELATIVE || this.token === this.tok.T_NAME_QUALIFIED || this.token === this.tok.T_NAME_FULLY_QUALIFIED || this.token === this.tok.T_STRING || this.token === this.tok.T_NAMESPACE) {
          let result = this.read_namespace_name(true);
          if (this.token === this.tok.T_DOUBLE_COLON) {
            result = this.read_static_getter(result);
            return this.recursive_variable_chain_scan(result, true, false);
          }
          return result;
        } else if (this.is("VARIABLE")) {
          return this.read_variable(true, false);
        } else {
          this.expect([this.tok.T_STRING, "VARIABLE"]);
        }
      },
      handleDereferencable(expr) {
        while (this.token !== this.EOF) {
          if (this.token === this.tok.T_OBJECT_OPERATOR || this.token === this.tok.T_DOUBLE_COLON || this.token === this.tok.T_NULLSAFE_OBJECT_OPERATOR) {
            expr = this.recursive_variable_chain_scan(expr, false, false, true);
          } else if (this.token === this.tok.T_CURLY_OPEN || this.token === "[") {
            expr = this.read_dereferencable(expr);
          } else if (this.token === "(") {
            expr = this.node("call")(expr, this.read_argument_list());
          } else {
            return expr;
          }
        }
        return expr;
      }
    };
  }
});

// node_modules/php-parser/src/parser/enum.js
var require_enum = __commonJS({
  "node_modules/php-parser/src/parser/enum.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * reading an enum
       * ```ebnf
       * enum ::= enum_scope? T_ENUM T_STRING (':' NAMESPACE_NAME)? (T_IMPLEMENTS (NAMESPACE_NAME ',')* NAMESPACE_NAME)? '{' ENUM_BODY '}'
       * ```
       */
      read_enum_declaration_statement(attrs) {
        const result = this.node("enum");
        if (!this.expect(this.tok.T_ENUM)) {
          return null;
        }
        this.next().expect(this.tok.T_STRING);
        let propName = this.node("identifier");
        const name = this.text();
        this.next();
        propName = propName(name);
        const valueType = this.read_enum_value_type();
        const propImplements = this.read_implements_list();
        this.expect("{");
        const body = this.next().read_class_body(false, true);
        const node = result(propName, valueType, propImplements, body);
        if (attrs) node.attrGroups = attrs;
        return node;
      },
      read_enum_value_type() {
        if (this.token === ":") {
          return this.next().read_namespace_name();
        }
        return null;
      },
      read_enum_case(attrs) {
        this.expect(this.tok.T_CASE);
        const result = this.node("enumcase");
        let caseName = this.node("identifier");
        const name = this.next().text();
        this.next();
        caseName = caseName(name);
        const value = this.token === "=" ? this.next().read_expr() : null;
        this.expect(";");
        const node = result(caseName, value);
        if (attrs && attrs.length > 0) node.attrGroups = attrs;
        return node;
      }
    };
  }
});

// node_modules/php-parser/src/parser/function.js
var require_function = __commonJS({
  "node_modules/php-parser/src/parser/function.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * checks if current token is a reference keyword
       */
      is_reference() {
        if (this.token === "&") {
          this.next();
          return true;
        }
        return false;
      },
      /*
       * checks if current token is a variadic keyword
       */
      is_variadic() {
        if (this.token === this.tok.T_ELLIPSIS) {
          this.next();
          return true;
        }
        return false;
      },
      /*
       * reading a function
       * ```ebnf
       * function ::= function_declaration code_block
       * ```
       */
      read_function(closure, flag, attrs, locStart2) {
        const result = this.read_function_declaration(
          closure ? 1 : flag ? 2 : 0,
          flag && flag[1] === 1,
          attrs || [],
          locStart2
        );
        if (flag && flag[2] == 1) {
          result.parseFlags(flag);
          if (this.expect(";")) {
            this.next();
          }
        } else {
          if (this.expect("{")) {
            result.body = this.read_code_block(false);
            if (result.loc && result.body.loc) {
              result.loc.end = result.body.loc.end;
            }
          }
          if (!closure && flag) {
            result.parseFlags(flag);
          }
        }
        return result;
      },
      /*
       * reads a function declaration (without his body)
       * ```ebnf
       * function_declaration ::= T_FUNCTION '&'?  T_STRING '(' parameter_list ')'
       * ```
       */
      read_function_declaration(type, isStatic, attrs, locStart2) {
        let nodeName = "function";
        if (type === 1) {
          nodeName = "closure";
        } else if (type === 2) {
          nodeName = "method";
        }
        const result = this.node(nodeName);
        if (this.expect(this.tok.T_FUNCTION)) {
          this.next();
        }
        const isRef = this.is_reference();
        let name = false, use = [], returnType = null, nullable = false;
        if (type !== 1) {
          const nameNode = this.node("identifier");
          if (type === 2) {
            if (this.version >= 700) {
              if (this.token === this.tok.T_STRING || this.is("IDENTIFIER")) {
                name = this.text();
                this.next();
              } else if (this.version < 704) {
                this.error("IDENTIFIER");
              }
            } else if (this.token === this.tok.T_STRING) {
              name = this.text();
              this.next();
            } else {
              this.error("IDENTIFIER");
            }
          } else {
            if (this.version >= 700) {
              if (this.token === this.tok.T_STRING) {
                name = this.text();
                this.next();
              } else if (this.version >= 704) {
                if (!this.expect("(")) {
                  this.next();
                }
              } else {
                this.error(this.tok.T_STRING);
                this.next();
              }
            } else {
              if (this.expect(this.tok.T_STRING)) {
                name = this.text();
              }
              this.next();
            }
          }
          name = nameNode(name);
        }
        if (this.expect("(")) this.next();
        const params = this.read_parameter_list(name.name === "__construct");
        if (this.expect(")")) this.next();
        if (type === 1) {
          use = this.read_lexical_vars();
        }
        if (this.token === ":") {
          if (this.next().token === "?") {
            nullable = true;
            this.next();
          }
          returnType = this.read_types();
        }
        const apply_attrgroup_location = (node) => {
          node.attrGroups = attrs || [];
          if (locStart2 && node.loc) {
            node.loc.start = locStart2;
            if (node.loc.source) {
              node.loc.source = this.lexer._input.substr(
                node.loc.start.offset,
                node.loc.end.offset - node.loc.start.offset
              );
            }
          }
          return node;
        };
        if (type === 1) {
          return apply_attrgroup_location(
            result(params, isRef, use, returnType, nullable, isStatic)
          );
        }
        return apply_attrgroup_location(
          result(name, params, isRef, returnType, nullable)
        );
      },
      read_lexical_vars() {
        let result = [];
        if (this.token === this.tok.T_USE) {
          this.next();
          this.expect("(") && this.next();
          result = this.read_lexical_var_list();
          this.expect(")") && this.next();
        }
        return result;
      },
      read_list_with_dangling_comma(item) {
        const result = [];
        while (this.token != this.EOF) {
          result.push(item());
          if (this.token == ",") {
            this.next();
            if (this.version >= 800 && this.token === ")") {
              return result;
            }
          } else if (this.token == ")") {
            break;
          } else {
            this.error([",", ")"]);
            break;
          }
        }
        return result;
      },
      read_lexical_var_list() {
        return this.read_list_with_dangling_comma(this.read_lexical_var.bind(this));
      },
      /*
       * ```ebnf
       * lexical_var ::= '&'? T_VARIABLE
       * ```
       */
      read_lexical_var() {
        if (this.token === "&") {
          return this.read_byref(this.read_lexical_var.bind(this));
        }
        const result = this.node("variable");
        this.expect(this.tok.T_VARIABLE);
        const name = this.text().substring(1);
        this.next();
        return result(name, false);
      },
      /*
       * reads a list of parameters
       * ```ebnf
       *  parameter_list ::= (parameter ',')* parameter?
       * ```
       */
      read_parameter_list(is_class_constructor) {
        if (this.token !== ")") {
          let wasVariadic = false;
          return this.read_list_with_dangling_comma(
            function() {
              const parameter = this.read_parameter(is_class_constructor);
              if (parameter) {
                if (wasVariadic) {
                  this.raiseError(
                    "Unexpected parameter after a variadic parameter"
                  );
                }
                if (parameter.variadic) {
                  wasVariadic = true;
                }
              }
              return parameter;
            }.bind(this),
            ","
          );
        }
        return [];
      },
      /*
       * ```ebnf
       *  parameter ::= type? '&'? T_ELLIPSIS? T_VARIABLE ('=' expr)?
       * ```
       * @see https://github.com/php/php-src/blob/493524454d66adde84e00d249d607ecd540de99f/Zend/zend_language_parser.y#L640
       */
      read_parameter(is_class_constructor) {
        const node = this.node("parameter");
        let parameterName = null;
        let value = null;
        let nullable = false;
        let readonly = false;
        let attrs = [];
        if (this.token === this.tok.T_ATTRIBUTE) attrs = this.read_attr_list();
        if (this.version >= 801 && this.token === this.tok.T_READ_ONLY) {
          if (is_class_constructor) {
            this.next();
            readonly = true;
          } else {
            this.raiseError(
              "readonly properties can be used only on class constructor"
            );
          }
        }
        const [flags, flagsSet] = this.read_promoted();
        if (!readonly && this.version >= 801 && this.token === this.tok.T_READ_ONLY) {
          if (is_class_constructor) {
            this.next();
            readonly = true;
          } else {
            this.raiseError(
              "readonly properties can be used only on class constructor"
            );
          }
        }
        if (this.token === "?") {
          this.next();
          nullable = true;
        }
        const types = this.read_types();
        if (nullable && !types) {
          this.raiseError(
            "Expecting a type definition combined with nullable operator"
          );
        }
        const isRef = this.is_reference();
        const isVariadic = this.is_variadic();
        if (this.expect(this.tok.T_VARIABLE)) {
          parameterName = this.node("identifier");
          const name = this.text().substring(1);
          this.next();
          parameterName = parameterName(name);
        }
        if (this.token == "=") {
          value = this.next().read_expr();
        }
        let hooks = [];
        if (this.version >= 804 && flags && this.token === "{") {
          hooks = this.read_property_hooks();
        }
        const result = node(
          parameterName,
          types,
          value,
          isRef,
          isVariadic,
          readonly,
          nullable,
          flags,
          hooks,
          flagsSet
        );
        if (attrs) result.attrGroups = attrs;
        return result;
      },
      read_types() {
        const MODE_UNSET = "unset";
        const MODE_UNION = "union";
        const MODE_INTERSECTION = "intersection";
        const types = [];
        let mode = MODE_UNSET;
        const node = this.node();
        const type = this.read_type();
        if (!type) {
          node.destroy();
          return null;
        }
        types.push(type);
        while (this.token === "|" || this.version >= 801 && this.token === "&") {
          const nextToken = this.peek();
          if (nextToken === this.tok.T_ELLIPSIS || nextToken === this.tok.T_VARIABLE) {
            break;
          }
          if (mode === MODE_UNSET) {
            mode = this.token === "|" ? MODE_UNION : MODE_INTERSECTION;
          } else {
            if (mode === MODE_UNION && this.token !== "|" || mode === MODE_INTERSECTION && this.token !== "&") {
              this.raiseError(
                'Unexpect token "' + this.token + '", "|" and "&" can not be mixed'
              );
            }
          }
          this.next();
          types.push(this.read_type());
        }
        if (types.length === 1) {
          node.destroy();
          return types[0];
        } else {
          return mode === MODE_INTERSECTION ? node("intersectiontype", types) : node("uniontype", types);
        }
      },
      read_promoted() {
        const MODIFIER_PUBLIC = 1;
        const MODIFIER_PROTECTED = 2;
        const MODIFIER_PRIVATE = 4;
        let firstModifier;
        if (this.token === this.tok.T_PUBLIC) {
          this.next();
          firstModifier = MODIFIER_PUBLIC;
        } else if (this.token === this.tok.T_PROTECTED) {
          this.next();
          firstModifier = MODIFIER_PROTECTED;
        } else if (this.token === this.tok.T_PRIVATE) {
          this.next();
          firstModifier = MODIFIER_PRIVATE;
        } else {
          return [0, 0];
        }
        if (this.version >= 804) {
          if (this.token === "(") {
            this.next();
            if (this.token !== this.tok.T_STRING || this.text() !== "set") {
              this.error("set");
            } else {
              this.next();
            }
            if (this.expect(")")) {
              this.next();
            }
            return [0, firstModifier];
          }
          let setModifier = 0;
          if (this.token === this.tok.T_PUBLIC) {
            this.next();
            setModifier = MODIFIER_PUBLIC;
          } else if (this.token === this.tok.T_PROTECTED) {
            this.next();
            setModifier = MODIFIER_PROTECTED;
          } else if (this.token === this.tok.T_PRIVATE) {
            this.next();
            setModifier = MODIFIER_PRIVATE;
          }
          if (setModifier > 0) {
            if (this.expect("(")) {
              this.next();
            }
            if (this.token !== this.tok.T_STRING || this.text() !== "set") {
              this.error("set");
            } else {
              this.next();
            }
            if (this.expect(")")) {
              this.next();
            }
            return [firstModifier, setModifier];
          }
        }
        return [firstModifier, 0];
      },
      /*
       * Reads a list of arguments
       * ```ebnf
       *  function_argument_list ::= '(' (argument_list (',' argument_list)*)? ')'
       * ```
       */
      read_argument_list() {
        let result = [];
        this.expect("(") && this.next();
        if (this.version >= 801 && this.token === this.tok.T_ELLIPSIS && this.peek() === ")") {
          const variadicNode = this.node("variadicplaceholder");
          this.next();
          result.push(variadicNode());
        } else if (this.token !== ")") {
          result = this.read_non_empty_argument_list();
        }
        this.expect(")") && this.next();
        return result;
      },
      /*
       * Reads non empty argument list
       */
      read_non_empty_argument_list() {
        let wasVariadic = false;
        return this.read_function_list(
          function() {
            const argument = this.read_argument();
            if (argument) {
              const isVariadic = argument.kind === "variadic";
              if (wasVariadic && !isVariadic) {
                this.raiseError(
                  "Unexpected non-variadic argument after a variadic argument"
                );
              }
              if (isVariadic) {
                wasVariadic = true;
              }
            }
            return argument;
          }.bind(this),
          ","
        );
      },
      /*
       * ```ebnf
       *    argument_list ::= T_STRING ':' expr | T_ELLIPSIS? expr
       * ```
       */
      read_argument() {
        if (this.token === this.tok.T_ELLIPSIS) {
          return this.node("variadic")(this.next().read_expr());
        }
        if (this.token === this.tok.T_STRING || Object.values(this.lexer.keywords).includes(this.token)) {
          const nextToken = this.peek();
          if (nextToken === ":") {
            if (this.version < 800) {
              this.raiseError("PHP 8+ is required to use named arguments");
            }
            return this.node("namedargument")(
              this.text(),
              this.next().next().read_expr()
            );
          }
        }
        return this.read_expr();
      },
      /*
       * read type hinting
       * ```ebnf
       *  type ::= T_ARRAY | T_CALLABLE | namespace_name
       * ```
       */
      read_type() {
        const result = this.node();
        if (this.token === this.tok.T_ARRAY || this.token === this.tok.T_CALLABLE) {
          const type = this.text();
          this.next();
          return result("typereference", type.toLowerCase(), type);
        } else if (this.token === this.tok.T_NAME_RELATIVE || this.token === this.tok.T_NAME_QUALIFIED || this.token === this.tok.T_NAME_FULLY_QUALIFIED || this.token === this.tok.T_STRING || this.token === this.tok.T_STATIC) {
          const type = this.text();
          const backup = [this.token, this.lexer.getState()];
          this.next();
          if (this.token !== this.tok.T_NS_SEPARATOR && this.ast.typereference.types.indexOf(type.toLowerCase()) > -1) {
            return result("typereference", type.toLowerCase(), type);
          } else {
            this.lexer.tokens.push(backup);
            this.next();
            result.destroy();
            return this.read_namespace_name();
          }
        } else if (this.version >= 802 && this.token === "(") {
          this.next();
          const innerTypes = [];
          innerTypes.push(this.read_type());
          while (this.token === "&") {
            const nextToken = this.peek();
            if (nextToken === this.tok.T_ELLIPSIS || nextToken === this.tok.T_VARIABLE) {
              break;
            }
            this.next();
            innerTypes.push(this.read_type());
          }
          this.expect(")") && this.next();
          return result("intersectiontype", innerTypes);
        }
        result.destroy();
        return null;
      }
    };
  }
});

// node_modules/php-parser/src/parser/if.js
var require_if = __commonJS({
  "node_modules/php-parser/src/parser/if.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Reads an IF statement
       *
       * ```ebnf
       *  if ::= T_IF '(' expr ')' ':' ...
       * ```
       */
      read_if() {
        const result = this.node("if");
        const test = this.next().read_if_expr();
        let body;
        let alternate = null;
        let shortForm = false;
        if (this.token === ":") {
          shortForm = true;
          body = this.node("block");
          this.next();
          const items = [];
          while (this.token !== this.EOF && this.token !== this.tok.T_ENDIF) {
            if (this.token === this.tok.T_ELSEIF) {
              alternate = this.read_elseif_short();
              break;
            } else if (this.token === this.tok.T_ELSE) {
              alternate = this.read_else_short();
              break;
            }
            items.push(this.read_inner_statement());
          }
          if (items.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
            items.push(this.node("noop")());
          }
          body = body(null, items);
          this.expect(this.tok.T_ENDIF) && this.next();
          this.expectEndOfStatement();
        } else {
          body = this.read_statement();
          if (this.token === this.tok.T_ELSEIF) {
            alternate = this.read_if();
          } else if (this.token === this.tok.T_ELSE) {
            alternate = this.next().read_statement();
          }
        }
        return result(test, body, alternate, shortForm);
      },
      /*
       * reads an if expression : '(' expr ')'
       */
      read_if_expr() {
        this.expect("(") && this.next();
        const result = this.read_expr();
        this.expect(")") && this.next();
        return result;
      },
      /*
       * reads an elseif (expr): statements
       */
      read_elseif_short() {
        let alternate = null;
        const result = this.node("if");
        const test = this.next().read_if_expr();
        const body = this.node("block");
        if (this.expect(":")) this.next();
        const items = [];
        while (this.token != this.EOF && this.token !== this.tok.T_ENDIF) {
          if (this.token === this.tok.T_ELSEIF) {
            alternate = this.read_elseif_short();
            break;
          } else if (this.token === this.tok.T_ELSE) {
            alternate = this.read_else_short();
            break;
          }
          items.push(this.read_inner_statement());
        }
        if (items.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
          items.push(this.node("noop")());
        }
        return result(test, body(null, items), alternate, true);
      },
      /*
       *
       */
      read_else_short() {
        this.next();
        const body = this.node("block");
        if (this.expect(":")) this.next();
        const items = [];
        while (this.token != this.EOF && this.token !== this.tok.T_ENDIF) {
          items.push(this.read_inner_statement());
        }
        if (items.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
          items.push(this.node("noop")());
        }
        return body(null, items);
      }
    };
  }
});

// node_modules/php-parser/src/parser/loops.js
var require_loops = __commonJS({
  "node_modules/php-parser/src/parser/loops.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Reads a while statement
       * ```ebnf
       * while ::= T_WHILE (statement | ':' inner_statement_list T_ENDWHILE ';')
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L587
       * @return {While}
       */
      read_while() {
        const result = this.node("while");
        this.expect(this.tok.T_WHILE) && this.next();
        let body;
        let shortForm = false;
        if (this.expect("(")) this.next();
        const test = this.read_expr();
        if (this.expect(")")) this.next();
        if (this.token === ":") {
          shortForm = true;
          body = this.read_short_form(this.tok.T_ENDWHILE);
        } else {
          body = this.read_statement();
        }
        return result(test, body, shortForm);
      },
      /*
       * Reads a do / while loop
       * ```ebnf
       * do ::= T_DO statement T_WHILE '(' expr ')' ';'
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L423
       * @return {Do}
       */
      read_do() {
        const result = this.node("do");
        this.expect(this.tok.T_DO) && this.next();
        let test = null;
        const body = this.read_statement();
        if (this.expect(this.tok.T_WHILE)) {
          if (this.next().expect("(")) this.next();
          test = this.read_expr();
          if (this.expect(")")) this.next();
          if (this.expect(";")) this.next();
        }
        return result(test, body);
      },
      /*
       * Read a for incremental loop
       * ```ebnf
       * for ::= T_FOR '(' for_exprs ';' for_exprs ';' for_exprs ')' for_statement
       * for_statement ::= statement | ':' inner_statement_list T_ENDFOR ';'
       * for_exprs ::= expr? (',' expr)*
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L425
       * @return {For}
       */
      read_for() {
        const result = this.node("for");
        this.expect(this.tok.T_FOR) && this.next();
        let init = [];
        let test = [];
        let increment = [];
        let body;
        let shortForm = false;
        if (this.expect("(")) this.next();
        if (this.token !== ";") {
          init = this.read_list(this.read_expr, ",");
          if (this.expect(";")) this.next();
        } else {
          this.next();
        }
        if (this.token !== ";") {
          test = this.read_list(this.read_expr, ",");
          if (this.expect(";")) this.next();
        } else {
          this.next();
        }
        if (this.token !== ")") {
          increment = this.read_list(this.read_expr, ",");
          if (this.expect(")")) this.next();
        } else {
          this.next();
        }
        if (this.token === ":") {
          shortForm = true;
          body = this.read_short_form(this.tok.T_ENDFOR);
        } else {
          body = this.read_statement();
        }
        return result(init, test, increment, body, shortForm);
      },
      /*
       * Reads a foreach loop
       * ```ebnf
       * foreach ::= '(' expr T_AS foreach_variable (T_DOUBLE_ARROW foreach_variable)? ')' statement
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L438
       * @return {Foreach}
       */
      read_foreach() {
        const result = this.node("foreach");
        this.expect(this.tok.T_FOREACH) && this.next();
        let key = null;
        let value = null;
        let body;
        let shortForm = false;
        if (this.expect("(")) this.next();
        const source = this.read_expr();
        if (this.expect(this.tok.T_AS)) {
          this.next();
          value = this.read_foreach_variable();
          if (this.token === this.tok.T_DOUBLE_ARROW) {
            key = value;
            value = this.next().read_foreach_variable();
          }
        }
        if (key && key.kind === "list") {
          this.raiseError("Fatal Error : Cannot use list as key element");
        }
        if (this.expect(")")) this.next();
        if (this.token === ":") {
          shortForm = true;
          body = this.read_short_form(this.tok.T_ENDFOREACH);
        } else {
          body = this.read_statement();
        }
        return result(source, key, value, body, shortForm);
      },
      /*
       * Reads a foreach variable statement
       * ```ebnf
       * foreach_variable =
       *    variable |
       *    '&' variable |
       *    T_LIST '(' assignment_list ')' |
       *    '[' assignment_list ']'
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L544
       * @return {Expression}
       */
      read_foreach_variable() {
        if (this.token === this.tok.T_LIST || this.token === "[") {
          const isShort = this.token === "[";
          const result = this.node("list");
          this.next();
          if (!isShort && this.expect("(")) this.next();
          const assignList = this.read_array_pair_list(isShort);
          if (this.expect(isShort ? "]" : ")")) this.next();
          return result(assignList, isShort);
        } else {
          return this.read_variable(false, false);
        }
      }
    };
  }
});

// node_modules/php-parser/src/parser/main.js
var require_main = __commonJS({
  "node_modules/php-parser/src/parser/main.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * ```ebnf
       * start ::= (namespace | top_statement)*
       * ```
       */
      read_start() {
        if (this.token == this.tok.T_NAMESPACE) {
          return this.read_namespace();
        } else {
          return this.read_top_statement();
        }
      }
    };
  }
});

// node_modules/php-parser/src/parser/namespace.js
var require_namespace = __commonJS({
  "node_modules/php-parser/src/parser/namespace.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Reads a namespace declaration block
       * ```ebnf
       * namespace ::= T_NAMESPACE namespace_name? '{'
       *    top_statements
       * '}'
       * | T_NAMESPACE namespace_name ';' top_statements
       * ```
       * @see http://php.net/manual/en/language.namespaces.php
       * @return {Namespace}
       */
      read_namespace() {
        const result = this.node("namespace");
        let body;
        this.expect(this.tok.T_NAMESPACE) && this.next();
        let name;
        if (this.token === "{") {
          name = {
            name: [""]
          };
        } else {
          name = this.read_namespace_name();
        }
        this.currentNamespace = name;
        if (this.token === ";") {
          this.currentNamespace = name;
          body = this.next().read_top_statements(true);
          return result(name.name, body, false);
        } else if (this.token === "{") {
          this.currentNamespace = name;
          body = this.next().read_top_statements();
          this.expect("}") && this.next();
          if (body.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
            body.push(this.node("noop")());
          }
          return result(name.name, body, true);
        } else {
          this.error(["{", ";"]);
          this.currentNamespace = name;
          body = this.read_top_statements();
          this.expect(this.EOF);
          return result(name, body, false);
        }
      },
      /*
       * Reads a namespace name
       * ```ebnf
       *  namespace_name ::= T_NS_SEPARATOR? (T_STRING T_NS_SEPARATOR)* T_STRING
       * ```
       * @see http://php.net/manual/en/language.namespaces.rules.php
       * @return {Reference}
       */
      read_namespace_name(resolveReference) {
        const result = this.node();
        let resolution;
        let name = this.text();
        switch (this.token) {
          case this.tok.T_NAME_RELATIVE:
            resolution = this.ast.name.RELATIVE_NAME;
            name = name.replace(/^namespace\\/, "");
            break;
          case this.tok.T_NAME_QUALIFIED:
            resolution = this.ast.name.QUALIFIED_NAME;
            break;
          case this.tok.T_NAME_FULLY_QUALIFIED:
            resolution = this.ast.name.FULL_QUALIFIED_NAME;
            break;
          default:
            resolution = this.ast.name.UNQUALIFIED_NAME;
            if (!this.expect(this.tok.T_STRING)) {
              return result("name", "", this.ast.name.FULL_QUALIFIED_NAME);
            }
        }
        this.next();
        if (resolveReference || this.token !== "(") {
          if (name.toLowerCase() === "parent") {
            return result("parentreference", name);
          } else if (name.toLowerCase() === "self") {
            return result("selfreference", name);
          }
        }
        return result("name", name, resolution);
      },
      /*
       * Reads a use statement
       * ```ebnf
       * use_statement ::= T_USE
       *   use_type? use_declarations |
       *   use_type use_statement '{' use_declarations '}' |
       *   use_statement '{' use_declarations(=>typed) '}'
       * ';'
       * ```
       * @see http://php.net/manual/en/language.namespaces.importing.php
       * @return {UseGroup}
       */
      read_use_statement() {
        let result = this.node("usegroup");
        let items = [];
        let name = null;
        this.expect(this.tok.T_USE) && this.next();
        const type = this.read_use_type();
        items.push(this.read_use_declaration(false));
        if (this.token === ",") {
          items = items.concat(this.next().read_use_declarations(false));
        } else if (this.token === "{") {
          name = items[0].name;
          items = this.next().read_use_declarations(type === null);
          this.expect("}") && this.next();
        }
        result = result(name, type, items);
        this.expect(";") && this.next();
        return result;
      },
      /*
       *
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L1045
       */
      read_class_name_reference() {
        return this.read_variable(true, false);
      },
      /*
       * Reads a use declaration
       * ```ebnf
       * use_declaration ::= use_type? namespace_name use_alias
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L380
       * @return {UseItem}
       */
      read_use_declaration(typed) {
        const result = this.node("useitem");
        let type = null;
        if (typed) type = this.read_use_type();
        const name = this.read_namespace_name();
        const alias = this.read_use_alias();
        return result(name.name, alias, type);
      },
      /*
       * Reads a list of use declarations
       * ```ebnf
       * use_declarations ::= use_declaration (',' use_declaration)*
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L380
       * @return {UseItem[]}
       */
      read_use_declarations(typed) {
        const result = [this.read_use_declaration(typed)];
        while (this.token === ",") {
          this.next();
          if (typed) {
            if (this.token !== this.tok.T_NAME_RELATIVE && this.token !== this.tok.T_NAME_QUALIFIED && this.token !== this.tok.T_NAME_FULLY_QUALIFIED && this.token !== this.tok.T_FUNCTION && this.token !== this.tok.T_CONST && this.token !== this.tok.T_STRING) {
              break;
            }
          } else if (this.token !== this.tok.T_NAME_RELATIVE && this.token !== this.tok.T_NAME_QUALIFIED && this.token !== this.tok.T_NAME_FULLY_QUALIFIED && this.token !== this.tok.T_STRING && this.token !== this.tok.T_NS_SEPARATOR) {
            break;
          }
          result.push(this.read_use_declaration(typed));
        }
        return result;
      },
      /*
       * Reads a use statement
       * ```ebnf
       * use_alias ::= (T_AS T_STRING)?
       * ```
       * @return {String|null}
       */
      read_use_alias() {
        let result = null;
        if (this.token === this.tok.T_AS) {
          if (this.next().expect(this.tok.T_STRING)) {
            const aliasName = this.node("identifier");
            const name = this.text();
            this.next();
            result = aliasName(name);
          }
        }
        return result;
      },
      /*
       * Reads the namespace type declaration
       * ```ebnf
       * use_type ::= (T_FUNCTION | T_CONST)?
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L335
       * @return {String|null} Possible values : function, const
       */
      read_use_type() {
        if (this.token === this.tok.T_FUNCTION) {
          this.next();
          return this.ast.useitem.TYPE_FUNCTION;
        } else if (this.token === this.tok.T_CONST) {
          this.next();
          return this.ast.useitem.TYPE_CONST;
        }
        return null;
      }
    };
  }
});

// node_modules/php-parser/src/parser/scalar.js
var require_scalar = __commonJS({
  "node_modules/php-parser/src/parser/scalar.js"(exports, module) {
    "use strict";
    var specialChar = {
      "\\": "\\",
      $: "$",
      n: "\n",
      r: "\r",
      t: "	",
      f: String.fromCharCode(12),
      v: String.fromCharCode(11),
      e: String.fromCharCode(27)
    };
    module.exports = {
      /*
       * Unescape special chars
       */
      resolve_special_chars(text, doubleQuote) {
        if (!doubleQuote) {
          return text.replace(/\\\\/g, "\\").replace(/\\'/g, "'");
        }
        return text.replace(/\\"/g, '"').replace(
          /\\([\\$nrtfve]|[xX][0-9a-fA-F]{1,2}|[0-7]{1,3}|u{([0-9a-fA-F]+)})/g,
          ($match, p1, p2) => {
            if (specialChar[p1]) {
              return specialChar[p1];
            } else if ("x" === p1[0] || "X" === p1[0]) {
              return String.fromCodePoint(parseInt(p1.substr(1), 16));
            } else if ("u" === p1[0]) {
              return String.fromCodePoint(parseInt(p2, 16));
            } else {
              return String.fromCodePoint(parseInt(p1, 8));
            }
          }
        );
      },
      /*
       * Remove all leading spaces each line for heredoc text if there is a indentation
       * @param {string} text
       * @param {number} indentation
       * @param {boolean} indentation_uses_spaces
       * @param {boolean} first_encaps_node if it is behind a variable, the first N spaces should not be removed
       */
      remove_heredoc_leading_whitespace_chars(text, indentation, indentation_uses_spaces, first_encaps_node) {
        if (indentation === 0) {
          return text;
        }
        this.check_heredoc_indentation_level(
          text,
          indentation,
          indentation_uses_spaces,
          first_encaps_node
        );
        const matchedChar = indentation_uses_spaces ? " " : "	";
        const removementRegExp = new RegExp(
          `\\n${matchedChar}{${indentation}}`,
          "g"
        );
        const removementFirstEncapsNodeRegExp = new RegExp(
          `^${matchedChar}{${indentation}}`
        );
        if (first_encaps_node) {
          text = text.replace(removementFirstEncapsNodeRegExp, "");
        }
        return text.replace(removementRegExp, "\n");
      },
      /*
       * Check indentation level of heredoc in text, if mismatch, raiseError
       * @param {string} text
       * @param {number} indentation
       * @param {boolean} indentation_uses_spaces
       * @param {boolean} first_encaps_node if it is behind a variable, the first N spaces should not be removed
       */
      check_heredoc_indentation_level(text, indentation, indentation_uses_spaces, first_encaps_node) {
        const textSize = text.length;
        let offset = 0;
        let leadingWhitespaceCharCount = 0;
        let inCountingState = true;
        const chToCheck = indentation_uses_spaces ? " " : "	";
        let inCheckState = false;
        if (!first_encaps_node) {
          offset = text.indexOf("\n");
          if (offset === -1) {
            return;
          }
          offset++;
        }
        while (offset < textSize) {
          if (inCountingState) {
            if (text[offset] === chToCheck) {
              leadingWhitespaceCharCount++;
            } else {
              inCheckState = true;
            }
          }
          if (text[offset] !== "\n" && inCheckState && leadingWhitespaceCharCount < indentation) {
            this.raiseError(
              `Invalid body indentation level (expecting an indentation at least ${indentation})`
            );
          } else {
            inCheckState = false;
          }
          if (text[offset] === "\n") {
            inCountingState = true;
            leadingWhitespaceCharCount = 0;
          }
          offset++;
        }
      },
      /*
       * Reads dereferencable scalar
       */
      read_dereferencable_scalar() {
        let result = null;
        switch (this.token) {
          case this.tok.T_CONSTANT_ENCAPSED_STRING:
            {
              let value = this.node("string");
              const text = this.text();
              let offset = 0;
              if (text[0] === "b" || text[0] === "B") {
                offset = 1;
              }
              const isDoubleQuote = text[offset] === '"';
              this.next();
              const textValue = this.resolve_special_chars(
                text.substring(offset + 1, text.length - 1),
                isDoubleQuote
              );
              value = value(
                isDoubleQuote,
                textValue,
                offset === 1,
                // unicode flag
                text
              );
              if (this.token === this.tok.T_DOUBLE_COLON) {
                result = this.read_static_getter(value);
              } else {
                result = value;
              }
            }
            break;
          case this.tok.T_ARRAY:
            result = this.read_array();
            break;
          case "[":
            result = this.read_array();
            break;
        }
        return result;
      },
      /*
       * ```ebnf
       *  scalar ::= T_MAGIC_CONST
       *       | T_LNUMBER | T_DNUMBER
       *       | T_START_HEREDOC T_ENCAPSED_AND_WHITESPACE? T_END_HEREDOC
       *       | '"' encaps_list '"'
       *       | T_START_HEREDOC encaps_list T_END_HEREDOC
       *       | namespace_name (T_DOUBLE_COLON T_STRING)?
       * ```
       */
      read_scalar() {
        if (this.is("T_MAGIC_CONST")) {
          return this.get_magic_constant();
        } else {
          let value, node;
          switch (this.token) {
            // NUMERIC
            case this.tok.T_LNUMBER:
            // long
            case this.tok.T_DNUMBER: {
              const result = this.node("number");
              value = this.text();
              this.next();
              return result(value, null);
            }
            case this.tok.T_START_HEREDOC:
              if (this.lexer.curCondition === "ST_NOWDOC") {
                const start = this.lexer.yylloc.first_offset;
                node = this.node("nowdoc");
                value = this.next().text();
                if (this.lexer.heredoc_label.indentation > 0) {
                  value = value.substring(
                    0,
                    value.length - this.lexer.heredoc_label.indentation
                  );
                }
                const lastCh = value[value.length - 1];
                if (lastCh === "\n") {
                  if (value[value.length - 2] === "\r") {
                    value = value.substring(0, value.length - 2);
                  } else {
                    value = value.substring(0, value.length - 1);
                  }
                } else if (lastCh === "\r") {
                  value = value.substring(0, value.length - 1);
                }
                this.expect(this.tok.T_ENCAPSED_AND_WHITESPACE) && this.next();
                this.expect(this.tok.T_END_HEREDOC) && this.next();
                const raw = this.lexer._input.substring(
                  start,
                  this.lexer.yylloc.first_offset
                );
                node = node(
                  this.remove_heredoc_leading_whitespace_chars(
                    value,
                    this.lexer.heredoc_label.indentation,
                    this.lexer.heredoc_label.indentation_uses_spaces,
                    this.lexer.heredoc_label.first_encaps_node
                  ),
                  raw,
                  this.lexer.heredoc_label.label
                );
                this.lexer.heredoc_label.finished = true;
                return node;
              } else {
                return this.read_encapsed_string(this.tok.T_END_HEREDOC);
              }
            case '"':
              return this.read_encapsed_string('"');
            case 'b"':
            case 'B"': {
              return this.read_encapsed_string('"', true);
            }
            // TEXTS
            case this.tok.T_CONSTANT_ENCAPSED_STRING:
            case this.tok.T_ARRAY:
            // array parser
            case "[":
              return this.read_dereferencable_scalar();
            default: {
              const err = this.error("SCALAR");
              this.next();
              return err;
            }
          }
        }
      },
      /*
       * Handles the dereferencing
       */
      read_dereferencable(expr) {
        let result, offset;
        const node = this.node("offsetlookup");
        if (this.token === "[") {
          offset = this.next().read_expr();
          if (this.expect("]")) this.next();
          result = node(expr, offset);
        } else if (this.token === this.tok.T_DOLLAR_OPEN_CURLY_BRACES) {
          offset = this.read_encapsed_string_item(false);
          result = node(expr, offset);
        }
        return result;
      },
      /*
       * Reads and extracts an encapsed item
       * ```ebnf
       * encapsed_string_item ::= T_ENCAPSED_AND_WHITESPACE
       *  | T_DOLLAR_OPEN_CURLY_BRACES expr '}'
       *  | T_DOLLAR_OPEN_CURLY_BRACES T_STRING_VARNAME '}'
       *  | T_DOLLAR_OPEN_CURLY_BRACES T_STRING_VARNAME '[' expr ']' '}'
       *  | T_CURLY_OPEN variable '}'
       *  | variable
       *  | variable '[' expr ']'
       *  | variable T_OBJECT_OPERATOR T_STRING
       * ```
       * @return {String|Variable|Expr|Lookup}
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L1219
       */
      read_encapsed_string_item(isDoubleQuote) {
        const encapsedPart = this.node("encapsedpart");
        let syntax = null;
        let curly = false;
        let result = this.node(), offset, node, name;
        if (this.token === this.tok.T_ENCAPSED_AND_WHITESPACE) {
          const text = this.text();
          this.next();
          result = result(
            "string",
            false,
            this.version >= 703 && !this.lexer.heredoc_label.finished ? this.resolve_special_chars(
              this.remove_heredoc_leading_whitespace_chars(
                text,
                this.lexer.heredoc_label.indentation,
                this.lexer.heredoc_label.indentation_uses_spaces,
                this.lexer.heredoc_label.first_encaps_node
              ),
              isDoubleQuote
            ) : this.resolve_special_chars(text, isDoubleQuote),
            false,
            text
          );
        } else if (this.token === this.tok.T_DOLLAR_OPEN_CURLY_BRACES) {
          syntax = "simple";
          curly = true;
          if (this.next().token === this.tok.T_STRING_VARNAME) {
            name = this.node("variable");
            const varName = this.text();
            this.next();
            result.destroy();
            if (this.token === "[") {
              name = name(varName, false);
              node = this.node("offsetlookup");
              offset = this.next().read_expr();
              this.expect("]") && this.next();
              result = node(name, offset);
            } else {
              result = name(varName, false);
            }
          } else {
            result = result("variable", this.read_expr(), false);
          }
          this.expect("}") && this.next();
        } else if (this.token === this.tok.T_CURLY_OPEN) {
          syntax = "complex";
          result.destroy();
          result = this.next().read_variable(false, false);
          this.expect("}") && this.next();
        } else if (this.token === this.tok.T_VARIABLE) {
          syntax = "simple";
          result.destroy();
          result = this.read_simple_variable();
          if (this.token === "[") {
            node = this.node("offsetlookup");
            offset = this.next().read_encaps_var_offset();
            this.expect("]") && this.next();
            result = node(result, offset);
          }
          if (this.token === this.tok.T_OBJECT_OPERATOR) {
            node = this.node("propertylookup");
            this.next().expect(this.tok.T_STRING);
            const what = this.node("identifier");
            name = this.text();
            this.next();
            result = node(result, what(name));
          }
        } else {
          this.expect(this.tok.T_ENCAPSED_AND_WHITESPACE);
          const value = this.text();
          this.next();
          result.destroy();
          result = result("string", false, value, false, value);
        }
        this.lexer.heredoc_label.first_encaps_node = false;
        return encapsedPart(result, syntax, curly);
      },
      /*
       * Reads an encapsed string
       */
      read_encapsed_string(expect, isBinary = false) {
        const labelStart = this.lexer.yylloc.first_offset;
        let node = this.node("encapsed");
        this.next();
        const start = this.lexer.yylloc.prev_offset - (isBinary ? 1 : 0);
        const value = [];
        let type;
        if (expect === "`") {
          type = this.ast.encapsed.TYPE_SHELL;
        } else if (expect === '"') {
          type = this.ast.encapsed.TYPE_STRING;
        } else {
          type = this.ast.encapsed.TYPE_HEREDOC;
        }
        while (this.token !== expect && this.token !== this.EOF) {
          value.push(this.read_encapsed_string_item(true));
        }
        if (type === this.ast.encapsed.TYPE_HEREDOC && value.length > 0 && value[value.length - 1].kind === "encapsedpart" && value[value.length - 1].expression.kind === "string") {
          const node2 = value[value.length - 1].expression;
          const lastCh = node2.value[node2.value.length - 1];
          if (lastCh === "\n") {
            if (node2.value[node2.value.length - 2] === "\r") {
              node2.value = node2.value.substring(0, node2.value.length - 2);
            } else {
              node2.value = node2.value.substring(0, node2.value.length - 1);
            }
          } else if (lastCh === "\r") {
            node2.value = node2.value.substring(0, node2.value.length - 1);
          }
        }
        this.expect(expect) && this.next();
        const raw = this.lexer._input.substring(
          type === "heredoc" ? labelStart : start - 1,
          this.lexer.yylloc.first_offset
        );
        node = node(value, raw, type);
        if (expect === this.tok.T_END_HEREDOC) {
          node.label = this.lexer.heredoc_label.label;
          this.lexer.heredoc_label.finished = true;
        }
        return node;
      },
      /*
       * Constant token
       */
      get_magic_constant() {
        const result = this.node("magic");
        const name = this.text();
        this.next();
        return result(name.toUpperCase(), name);
      }
    };
  }
});

// node_modules/php-parser/src/parser/statement.js
var require_statement = __commonJS({
  "node_modules/php-parser/src/parser/statement.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * reading a list of top statements (helper for top_statement*)
       * ```ebnf
       *  top_statements ::= top_statement*
       * ```
       */
      read_top_statements(stopAtNamespace) {
        let result = [];
        while (this.token !== this.EOF && this.token !== "}") {
          if (stopAtNamespace && this.token === this.tok.T_NAMESPACE) break;
          const statement = this.read_top_statement();
          if (statement) {
            if (Array.isArray(statement)) {
              result = result.concat(statement);
            } else {
              result.push(statement);
            }
          }
        }
        return result;
      },
      /*
       * reading a top statement
       * ```ebnf
       *  top_statement ::=
       *       namespace | function | class
       *       | interface | trait
       *       | use_statements | const_list
       *       | statement
       * ```
       */
      read_top_statement() {
        let attrs = [];
        if (this.token === this.tok.T_ATTRIBUTE) {
          attrs = this.read_attr_list();
        }
        switch (this.token) {
          case this.tok.T_FUNCTION:
            return this.read_function(false, false, attrs);
          // optional flags
          case this.tok.T_ABSTRACT:
          case this.tok.T_FINAL:
          case this.tok.T_READ_ONLY:
          case this.tok.T_CLASS:
            return this.read_class_declaration_statement(attrs);
          case this.tok.T_INTERFACE:
            return this.read_interface_declaration_statement(attrs);
          case this.tok.T_TRAIT:
            return this.read_trait_declaration_statement(attrs);
          case this.tok.T_ENUM:
            return this.read_enum_declaration_statement(attrs);
          case this.tok.T_USE:
            return this.read_use_statement();
          case this.tok.T_CONST: {
            const result = this.node("constantstatement");
            const items = this.next().read_const_list();
            this.expectEndOfStatement();
            return result(null, items);
          }
          case this.tok.T_NAMESPACE:
            return this.read_namespace();
          case this.tok.T_HALT_COMPILER: {
            const result = this.node("halt");
            if (this.next().expect("(")) this.next();
            if (this.expect(")")) this.next();
            this.expect(";");
            this.lexer.done = true;
            return result(this.lexer._input.substring(this.lexer.offset));
          }
          default:
            return this.read_statement();
        }
      },
      /*
       * reads a list of simple inner statements (helper for inner_statement*)
       * ```ebnf
       *  inner_statements ::= inner_statement*
       * ```
       */
      read_inner_statements() {
        let result = [];
        while (this.token != this.EOF && this.token !== "}") {
          const statement = this.read_inner_statement();
          if (statement) {
            if (Array.isArray(statement)) {
              result = result.concat(statement);
            } else {
              result.push(statement);
            }
          }
        }
        return result;
      },
      /*
       * Reads a list of constants declaration
       * ```ebnf
       *   const_list ::= T_CONST T_STRING '=' expr (',' T_STRING '=' expr)* ';'
       * ```
       */
      read_const_list() {
        return this.read_list(
          function() {
            this.expect(this.tok.T_STRING);
            const result = this.node("constant");
            let constName = this.node("identifier");
            const name = this.text();
            this.next();
            constName = constName(name);
            if (this.expect("=")) {
              return result(constName, this.next().read_expr());
            } else {
              return result(constName, null);
            }
          },
          ",",
          false
        );
      },
      /*
       * Reads a list of constants declaration
       * ```ebnf
       *   declare_list ::= IDENTIFIER '=' expr (',' IDENTIFIER '=' expr)*
       * ```
       * @retrurn {Array}
       */
      read_declare_list() {
        const result = [];
        while (this.token != this.EOF && this.token !== ")") {
          this.expect(this.tok.T_STRING);
          const directive = this.node("declaredirective");
          let key = this.node("identifier");
          const name = this.text();
          this.next();
          key = key(name);
          let value = null;
          if (this.expect("=")) {
            value = this.next().read_expr();
          }
          result.push(directive(key, value));
          if (this.token !== ",") break;
          this.next();
        }
        return result;
      },
      /*
       * reads a simple inner statement
       * ```ebnf
       *  inner_statement ::= '{' inner_statements '}' | token
       * ```
       */
      read_inner_statement() {
        let attrs = [];
        if (this.token === this.tok.T_ATTRIBUTE) {
          attrs = this.read_attr_list();
        }
        switch (this.token) {
          case this.tok.T_FUNCTION: {
            const result = this.read_function(false, false);
            result.attrGroups = attrs;
            return result;
          }
          // optional flags
          case this.tok.T_ABSTRACT:
          case this.tok.T_FINAL:
          case this.tok.T_CLASS:
            return this.read_class_declaration_statement();
          case this.tok.T_INTERFACE:
            return this.read_interface_declaration_statement();
          case this.tok.T_TRAIT:
            return this.read_trait_declaration_statement(attrs);
          case this.tok.T_ENUM:
            return this.read_enum_declaration_statement(attrs);
          case this.tok.T_HALT_COMPILER: {
            this.raiseError(
              "__HALT_COMPILER() can only be used from the outermost scope"
            );
            let node = this.node("halt");
            this.next().expect("(") && this.next();
            this.expect(")") && this.next();
            node = node(this.lexer._input.substring(this.lexer.offset));
            this.expect(";") && this.next();
            return node;
          }
          default:
            return this.read_statement();
        }
      },
      /*
       * Reads statements
       */
      read_statement() {
        switch (this.token) {
          case "{":
            return this.read_code_block(false);
          case this.tok.T_IF:
            return this.read_if();
          case this.tok.T_SWITCH:
            return this.read_switch();
          case this.tok.T_FOR:
            return this.read_for();
          case this.tok.T_FOREACH:
            return this.read_foreach();
          case this.tok.T_WHILE:
            return this.read_while();
          case this.tok.T_DO:
            return this.read_do();
          case this.tok.T_COMMENT:
            return this.read_comment();
          case this.tok.T_DOC_COMMENT:
            return this.read_doc_comment();
          case this.tok.T_RETURN: {
            const result = this.node("return");
            this.next();
            const expr = this.read_optional_expr(";");
            this.expectEndOfStatement();
            return result(expr);
          }
          // https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L429
          case this.tok.T_BREAK:
          case this.tok.T_CONTINUE: {
            const result = this.node(
              this.token === this.tok.T_CONTINUE ? "continue" : "break"
            );
            this.next();
            const level = this.read_optional_expr(";");
            this.expectEndOfStatement();
            return result(level);
          }
          case this.tok.T_GLOBAL: {
            const result = this.node("global");
            const items = this.next().read_list(this.read_simple_variable, ",");
            this.expectEndOfStatement();
            return result(items);
          }
          case this.tok.T_STATIC: {
            const current = [this.token, this.lexer.getState()];
            const result = this.node();
            if (this.next().token === this.tok.T_DOUBLE_COLON) {
              this.lexer.tokens.push(current);
              const expr = this.next().read_expr();
              this.expectEndOfStatement(expr);
              return result("expressionstatement", expr);
            }
            if (this.token === this.tok.T_FUNCTION) {
              return this.read_function(true, [0, 1, 0]);
            }
            const items = this.read_variable_declarations();
            this.expectEndOfStatement();
            return result("static", items);
          }
          case this.tok.T_ECHO: {
            const result = this.node("echo");
            const text = this.text();
            const shortForm = text === "<?=" || text === "<%=";
            const expressions = this.next().read_function_list(this.read_expr, ",");
            this.expectEndOfStatement();
            return result(expressions, shortForm);
          }
          case this.tok.T_INLINE_HTML: {
            const value = this.text();
            let prevChar = this.lexer.yylloc.first_offset > 0 ? this.lexer._input[this.lexer.yylloc.first_offset - 1] : null;
            const fixFirstLine = prevChar === "\r" || prevChar === "\n";
            if (fixFirstLine) {
              if (prevChar === "\n" && this.lexer.yylloc.first_offset > 1 && this.lexer._input[this.lexer.yylloc.first_offset - 2] === "\r") {
                prevChar = "\r\n";
              }
            }
            const result = this.node("inline");
            this.next();
            return result(value, fixFirstLine ? prevChar + value : value);
          }
          case this.tok.T_UNSET: {
            const result = this.node("unset");
            this.next().expect("(") && this.next();
            const variables = this.read_function_list(this.read_variable, ",");
            this.expect(")") && this.next();
            this.expect(";") && this.next();
            return result(variables);
          }
          case this.tok.T_DECLARE: {
            const result = this.node("declare");
            const body = [];
            let mode;
            this.next().expect("(") && this.next();
            const directives = this.read_declare_list();
            this.expect(")") && this.next();
            if (this.token === ":") {
              this.next();
              while (this.token != this.EOF && this.token !== this.tok.T_ENDDECLARE) {
                body.push(this.read_top_statement());
              }
              if (body.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
                body.push(this.node("noop")());
              }
              this.expect(this.tok.T_ENDDECLARE) && this.next();
              this.expectEndOfStatement();
              mode = this.ast.declare.MODE_SHORT;
            } else if (this.token === "{") {
              this.next();
              while (this.token != this.EOF && this.token !== "}") {
                body.push(this.read_top_statement());
              }
              if (body.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
                body.push(this.node("noop")());
              }
              this.expect("}") && this.next();
              mode = this.ast.declare.MODE_BLOCK;
            } else {
              this.expect(";") && this.next();
              mode = this.ast.declare.MODE_NONE;
            }
            return result(directives, body, mode);
          }
          case this.tok.T_TRY:
            return this.read_try();
          case this.tok.T_THROW: {
            const result = this.node("throw");
            const expr = this.next().read_expr();
            this.expectEndOfStatement();
            return result(expr);
          }
          // ignore this (extra ponctuation)
          case ";": {
            this.next();
            return null;
          }
          case this.tok.T_STRING: {
            const result = this.node();
            const current = [this.token, this.lexer.getState()];
            const labelNameText = this.text();
            let labelName = this.node("identifier");
            if (this.next().token === ":") {
              labelName = labelName(labelNameText);
              this.next();
              return result("label", labelName);
            } else {
              labelName.destroy();
            }
            result.destroy();
            this.lexer.tokens.push(current);
            const statement = this.node("expressionstatement");
            const expr = this.next().read_expr();
            this.expectEndOfStatement(expr);
            return statement(expr);
          }
          case this.tok.T_GOTO: {
            const result = this.node("goto");
            let labelName = null;
            if (this.next().expect(this.tok.T_STRING)) {
              labelName = this.node("identifier");
              const name = this.text();
              this.next();
              labelName = labelName(name);
              this.expectEndOfStatement();
            }
            return result(labelName);
          }
          default: {
            const statement = this.node("expressionstatement");
            const expr = this.read_expr();
            this.expectEndOfStatement(expr);
            return statement(expr);
          }
        }
      },
      /*
       * ```ebnf
       *  code_block ::= '{' (inner_statements | top_statements) '}'
       * ```
       */
      read_code_block(top) {
        const result = this.node("block");
        this.expect("{") && this.next();
        const body = top ? this.read_top_statements() : this.read_inner_statements();
        if (body.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
          body.push(this.node("noop")());
        }
        this.expect("}") && this.next();
        return result(null, body);
      }
    };
  }
});

// node_modules/php-parser/src/parser/switch.js
var require_switch = __commonJS({
  "node_modules/php-parser/src/parser/switch.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Reads a switch statement
       * ```ebnf
       *  switch ::= T_SWITCH '(' expr ')' switch_case_list
       * ```
       * @return {Switch}
       * @see http://php.net/manual/en/control-structures.switch.php
       */
      read_switch() {
        const result = this.node("switch");
        this.expect(this.tok.T_SWITCH) && this.next();
        this.expect("(") && this.next();
        const test = this.read_expr();
        this.expect(")") && this.next();
        const shortForm = this.token === ":";
        const body = this.read_switch_case_list();
        return result(test, body, shortForm);
      },
      /*
       * ```ebnf
       *  switch_case_list ::= '{' ';'? case_list* '}' | ':' ';'? case_list* T_ENDSWITCH ';'
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L566
       */
      read_switch_case_list() {
        let expect = null;
        const result = this.node("block");
        const items = [];
        if (this.token === "{") {
          expect = "}";
        } else if (this.token === ":") {
          expect = this.tok.T_ENDSWITCH;
        } else {
          this.expect(["{", ":"]);
        }
        this.next();
        if (this.token === ";") {
          this.next();
        }
        while (this.token !== this.EOF && this.token !== expect) {
          items.push(this.read_case_list(expect));
        }
        if (items.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
          items.push(this.node("noop")());
        }
        this.expect(expect) && this.next();
        if (expect === this.tok.T_ENDSWITCH) {
          this.expectEndOfStatement();
        }
        return result(null, items);
      },
      /*
       * ```ebnf
       *   case_list ::= ((T_CASE expr) | T_DEFAULT) (':' | ';') inner_statement*
       * ```
       */
      read_case_list(stopToken) {
        const result = this.node("case");
        let test = null;
        if (this.token === this.tok.T_CASE) {
          test = this.next().read_expr();
        } else if (this.token === this.tok.T_DEFAULT) {
          this.next();
        } else {
          this.expect([this.tok.T_CASE, this.tok.T_DEFAULT]);
        }
        this.expect([":", ";"]) && this.next();
        const body = this.node("block");
        const items = [];
        while (this.token !== this.EOF && this.token !== stopToken && this.token !== this.tok.T_CASE && this.token !== this.tok.T_DEFAULT) {
          items.push(this.read_inner_statement());
        }
        return result(test, body(null, items));
      }
    };
  }
});

// node_modules/php-parser/src/parser/try.js
var require_try = __commonJS({
  "node_modules/php-parser/src/parser/try.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * ```ebnf
       *  try ::= T_TRY '{' inner_statement* '}'
       *          (
       *              T_CATCH '(' namespace_name (variable)? ')' '{'  inner_statement* '}'
       *          )*
       *          (T_FINALLY '{' inner_statement* '}')?
       * ```
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L448
       * @return {Try}
       */
      read_try() {
        this.expect(this.tok.T_TRY);
        const result = this.node("try");
        let always = null;
        const catches = [];
        const body = this.next().read_statement();
        while (this.token === this.tok.T_CATCH) {
          const item = this.node("catch");
          this.next().expect("(") && this.next();
          const what = this.read_list(this.read_namespace_name, "|", false);
          let variable = null;
          if (this.version < 800 || this.token === this.tok.T_VARIABLE) {
            variable = this.read_variable(true, false);
          }
          this.expect(")");
          catches.push(item(this.next().read_statement(), what, variable));
        }
        if (this.token === this.tok.T_FINALLY) {
          always = this.next().read_statement();
        }
        return result(body, catches, always);
      }
    };
  }
});

// node_modules/php-parser/src/parser/utils.js
var require_utils2 = __commonJS({
  "node_modules/php-parser/src/parser/utils.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Reads a short form of tokens
       * @param {Number} token - The ending token
       * @return {Block}
       */
      read_short_form(token) {
        const body = this.node("block");
        const items = [];
        if (this.expect(":")) this.next();
        while (this.token != this.EOF && this.token !== token) {
          items.push(this.read_inner_statement());
        }
        if (items.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
          items.push(this.node("noop")());
        }
        if (this.expect(token)) this.next();
        this.expectEndOfStatement();
        return body(null, items);
      },
      /*
       * https://wiki.php.net/rfc/trailing-comma-function-calls
       * @param {*} item
       * @param {*} separator
       */
      read_function_list(item, separator) {
        const result = [];
        do {
          if (this.token == separator && this.version >= 703 && result.length > 0) {
            result.push(this.node("noop")());
            break;
          }
          result.push(item.apply(this, []));
          if (this.token != separator) {
            break;
          }
          if (this.next().token == ")" && this.version >= 703) {
            break;
          }
        } while (this.token != this.EOF);
        return result;
      },
      /*
       * Helper : reads a list of tokens / sample : T_STRING ',' T_STRING ...
       * ```ebnf
       * list ::= separator? ( item separator )* item
       * ```
       */
      read_list(item, separator, preserveFirstSeparator) {
        const result = [];
        if (this.token == separator) {
          if (preserveFirstSeparator) {
            result.push(typeof item === "function" ? this.node("noop")() : null);
            this.next();
          } else {
            this.error();
            return result;
          }
        }
        if (typeof item === "function") {
          do {
            const itemResult = item.apply(this, []);
            if (itemResult) {
              result.push(itemResult);
            }
            if (this.token != separator) {
              break;
            }
          } while (this.next().token != this.EOF);
        } else {
          if (this.expect(item)) {
            result.push(this.text());
          } else {
            return [];
          }
          while (this.next().token != this.EOF) {
            if (this.token != separator) break;
            if (this.next().token != item) break;
            result.push(this.text());
          }
        }
        return result;
      },
      /*
       * Reads a list of names separated by a comma
       *
       * ```ebnf
       * name_list ::= namespace (',' namespace)*
       * ```
       *
       * Sample code :
       * ```php
       * <?php class foo extends bar, baz { }
       * ```
       *
       * @see https://github.com/php/php-src/blob/master/Zend/zend_language_parser.y#L726
       * @return {Reference[]}
       */
      read_name_list() {
        return this.read_list(this.read_namespace_name, ",", false);
      },
      /*
       * Reads the byref token and assign it to the specified node
       * @param {*} cb
       */
      read_byref(cb) {
        let byref = this.node("byref");
        this.next();
        byref = byref(null);
        const result = cb();
        if (result) {
          this.ast.swapLocations(result, byref, result, this);
          result.byref = true;
        }
        return result;
      },
      /*
       * Reads a list of variables declarations
       *
       * ```ebnf
       * variable_declaration ::= T_VARIABLE ('=' expr)?*
       * variable_declarations ::= variable_declaration (',' variable_declaration)*
       * ```
       *
       * Sample code :
       * ```php
       * <?php static $a = 'hello', $b = 'world';
       * ```
       * @return {StaticVariable[]} Returns an array composed by a list of variables, or
       * assign values
       */
      read_variable_declarations() {
        return this.read_list(function() {
          const node = this.node("staticvariable");
          let variable = this.node("variable");
          if (this.expect(this.tok.T_VARIABLE)) {
            const name = this.text().substring(1);
            this.next();
            variable = variable(name, false);
          } else {
            variable = variable("#ERR", false);
          }
          if (this.token === "=") {
            return node(variable, this.next().read_expr());
          } else {
            return variable;
          }
        }, ",");
      },
      /*
       * Reads class extends
       */
      read_extends_from() {
        if (this.token === this.tok.T_EXTENDS) {
          return this.next().read_namespace_name();
        }
        return null;
      },
      /*
       * Reads interface extends list
       */
      read_interface_extends_list() {
        if (this.token === this.tok.T_EXTENDS) {
          return this.next().read_name_list();
        }
        return null;
      },
      /*
       * Reads implements list
       */
      read_implements_list() {
        if (this.token === this.tok.T_IMPLEMENTS) {
          return this.next().read_name_list();
        }
        return null;
      }
    };
  }
});

// node_modules/php-parser/src/parser/variable.js
var require_variable = __commonJS({
  "node_modules/php-parser/src/parser/variable.js"(exports, module) {
    "use strict";
    module.exports = {
      /*
       * Reads a variable
       *
       * ```ebnf
       *   variable ::= &? ...complex @todo
       * ```
       *
       * Some samples of parsed code :
       * ```php
       *  &$var                      // simple var
       *  $var                      // simple var
       *  classname::CONST_NAME     // dynamic class name with const retrieval
       *  foo()                     // function call
       *  $var->func()->property    // chained calls
       * ```
       */
      read_variable(read_only, encapsed) {
        let result;
        if (this.token === "&") {
          return this.read_byref(
            this.read_variable.bind(this, read_only, encapsed)
          );
        }
        if (this.is([this.tok.T_VARIABLE, "$"])) {
          result = this.read_reference_variable(encapsed);
        } else if (this.is([
          this.tok.T_NS_SEPARATOR,
          this.tok.T_STRING,
          this.tok.T_NAME_RELATIVE,
          this.tok.T_NAME_QUALIFIED,
          this.tok.T_NAME_FULLY_QUALIFIED,
          this.tok.T_NAMESPACE
        ])) {
          result = this.node();
          const name = this.read_namespace_name();
          if (this.token != this.tok.T_DOUBLE_COLON && this.token != "(" && ["parentreference", "selfreference"].indexOf(name.kind) === -1) {
            const literal = name.name.toLowerCase();
            if (literal === "true") {
              result = name.destroy(result("boolean", true, name.name));
            } else if (literal === "false") {
              result = name.destroy(result("boolean", false, name.name));
            } else if (literal === "null") {
              result = name.destroy(result("nullkeyword", name.name));
            } else {
              result.destroy(name);
              result = name;
            }
          } else {
            result.destroy(name);
            result = name;
          }
        } else if (this.token === this.tok.T_STATIC) {
          result = this.node("staticreference");
          const raw = this.text();
          this.next();
          result = result(raw);
        } else {
          this.expect("VARIABLE");
        }
        if (this.token === this.tok.T_DOUBLE_COLON) {
          result = this.read_static_getter(result, encapsed);
        }
        return this.recursive_variable_chain_scan(result, read_only, encapsed);
      },
      // resolves a static call
      read_static_getter(what, encapsed) {
        const result = this.node("staticlookup");
        let offset, name;
        if (this.next().is([this.tok.T_VARIABLE, "$"])) {
          offset = this.read_reference_variable(encapsed);
        } else if (this.token === this.tok.T_STRING || this.token === this.tok.T_CLASS || this.version >= 700 && this.is("IDENTIFIER")) {
          offset = this.node("identifier");
          name = this.text();
          this.next();
          offset = offset(name);
        } else if (this.token === "{") {
          offset = this.node("literal");
          name = this.next().read_expr();
          this.expect("}") && this.next();
          offset = offset("literal", name, null);
        } else {
          this.error([this.tok.T_VARIABLE, this.tok.T_STRING]);
          offset = this.node("identifier");
          name = this.text();
          this.next();
          offset = offset(name);
        }
        return result(what, offset);
      },
      read_what(is_static_lookup = false) {
        let what;
        let name;
        switch (this.next().token) {
          case this.tok.T_STRING:
            what = this.node("identifier");
            name = this.text();
            this.next();
            what = what(name);
            if (is_static_lookup && this.token === this.tok.T_OBJECT_OPERATOR) {
              this.error();
            }
            break;
          case this.tok.T_VARIABLE:
            what = this.node("variable");
            name = this.text().substring(1);
            this.next();
            what = what(name, false);
            break;
          case this.tok.T_CLASS:
            if (!is_static_lookup) {
              this.error();
            }
            what = this.node("identifier");
            name = this.text();
            this.next();
            what = what(name, false);
            break;
          case "$":
            what = this.node();
            this.next().expect(["$", "{", this.tok.T_VARIABLE]);
            if (this.token === "{") {
              name = this.next().read_expr();
              this.expect("}") && this.next();
              what = what("variable", name, true);
            } else {
              name = this.read_expr();
              what = what("variable", name, false);
            }
            break;
          case "{":
            what = this.node("encapsedpart");
            name = this.next().read_expr();
            this.expect("}") && this.next();
            what = what(name, "complex", false);
            break;
          default:
            this.error([this.tok.T_STRING, this.tok.T_VARIABLE, "$", "{"]);
            what = this.node("identifier");
            name = this.text();
            this.next();
            what = what(name);
            break;
        }
        return what;
      },
      recursive_variable_chain_scan(result, read_only, encapsed) {
        let node, offset;
        recursive_scan_loop: while (this.token != this.EOF) {
          switch (this.token) {
            case "(":
              if (read_only) {
                return result;
              } else {
                result = this.node("call")(result, this.read_argument_list());
              }
              break;
            case "[":
            case "{": {
              const backet = this.token;
              const isSquareBracket = backet === "[";
              node = this.node("offsetlookup");
              this.next();
              offset = false;
              if (encapsed) {
                offset = this.read_encaps_var_offset();
                this.expect(isSquareBracket ? "]" : "}") && this.next();
              } else {
                const isCallableVariable = isSquareBracket ? this.token !== "]" : this.token !== "}";
                if (isCallableVariable) {
                  offset = this.read_expr();
                  this.expect(isSquareBracket ? "]" : "}") && this.next();
                } else {
                  this.next();
                }
              }
              result = node(result, offset);
              break;
            }
            case this.tok.T_DOUBLE_COLON:
              node = this.node("staticlookup");
              result = node(result, this.read_what(true));
              break;
            case this.tok.T_OBJECT_OPERATOR: {
              node = this.node("propertylookup");
              result = node(result, this.read_what());
              break;
            }
            case this.tok.T_NULLSAFE_OBJECT_OPERATOR: {
              node = this.node("nullsafepropertylookup");
              result = node(result, this.read_what());
              break;
            }
            default:
              break recursive_scan_loop;
          }
        }
        return result;
      },
      /*
       * https://github.com/php/php-src/blob/493524454d66adde84e00d249d607ecd540de99f/Zend/zend_language_parser.y#L1231
       */
      read_encaps_var_offset() {
        let offset = this.node();
        if (this.token === this.tok.T_STRING) {
          const text = this.text();
          this.next();
          offset = offset("identifier", text);
        } else if (this.token === this.tok.T_NUM_STRING) {
          const num = this.text();
          this.next();
          offset = offset("number", num, null);
        } else if (this.token === "-") {
          this.next();
          const num = -1 * this.text();
          this.expect(this.tok.T_NUM_STRING) && this.next();
          offset = offset("number", num, null);
        } else if (this.token === this.tok.T_VARIABLE) {
          const name = this.text().substring(1);
          this.next();
          offset = offset("variable", name, false);
        } else {
          this.expect([
            this.tok.T_STRING,
            this.tok.T_NUM_STRING,
            "-",
            this.tok.T_VARIABLE
          ]);
          const text = this.text();
          this.next();
          offset = offset("identifier", text);
        }
        return offset;
      },
      /*
       * ```ebnf
       *  reference_variable ::=  simple_variable ('[' OFFSET ']')* | '{' EXPR '}'
       * ```
       * <code>
       *  $foo[123];      // foo is an array ==> gets its entry
       *  $foo{1};        // foo is a string ==> get the 2nd char offset
       *  ${'foo'}[123];  // get the dynamic var $foo
       *  $foo[123]{1};   // gets the 2nd char from the 123 array entry
       * </code>
       */
      read_reference_variable(encapsed) {
        let result = this.read_simple_variable();
        let offset;
        while (this.token != this.EOF) {
          const node = this.node();
          if (this.token == "{" && !encapsed) {
            offset = this.next().read_expr();
            this.expect("}") && this.next();
            result = node("offsetlookup", result, offset);
          } else {
            node.destroy();
            break;
          }
        }
        return result;
      },
      /*
       * ```ebnf
       *  simple_variable ::= T_VARIABLE | '$' '{' expr '}' | '$' simple_variable
       * ```
       */
      read_simple_variable() {
        let result = this.node("variable");
        let name;
        if (this.expect([this.tok.T_VARIABLE, "$"]) && this.token === this.tok.T_VARIABLE) {
          name = this.text().substring(1);
          this.next();
          result = result(name, false);
        } else {
          if (this.token === "$") this.next();
          switch (this.token) {
            case "{": {
              const expr = this.next().read_expr();
              this.expect("}") && this.next();
              result = result(expr, true);
              break;
            }
            case "$":
              result = result(this.read_simple_variable(), false);
              break;
            case this.tok.T_VARIABLE: {
              name = this.text().substring(1);
              const node = this.node("variable");
              this.next();
              result = result(node(name, false), false);
              break;
            }
            default:
              this.error(["{", "$", this.tok.T_VARIABLE]);
              name = this.text();
              this.next();
              result = result(name, false);
          }
        }
        return result;
      }
    };
  }
});

// node_modules/php-parser/src/parser.js
var require_parser = __commonJS({
  "node_modules/php-parser/src/parser.js"(exports, module) {
    "use strict";
    var Position = require_position();
    function isNumber(n) {
      return n != "." && n != "," && !isNaN(parseFloat(n)) && isFinite(n);
    }
    var Parser = function(lexer, ast) {
      this.lexer = lexer;
      this.ast = ast;
      this.tok = lexer.tok;
      this.EOF = lexer.EOF;
      this.token = null;
      this.prev = null;
      this.debug = false;
      this.version = 803;
      this.extractDoc = false;
      this.extractTokens = false;
      this.suppressErrors = false;
      const mapIt = function(item) {
        return [item, null];
      };
      this.entries = {
        // reserved_non_modifiers
        IDENTIFIER: new Map(
          [
            this.tok.T_ABSTRACT,
            this.tok.T_ARRAY,
            this.tok.T_AS,
            this.tok.T_BREAK,
            this.tok.T_CALLABLE,
            this.tok.T_CASE,
            this.tok.T_CATCH,
            this.tok.T_CLASS,
            this.tok.T_CLASS_C,
            this.tok.T_CLONE,
            this.tok.T_CONST,
            this.tok.T_CONTINUE,
            this.tok.T_DECLARE,
            this.tok.T_DEFAULT,
            this.tok.T_DIR,
            this.tok.T_DO,
            this.tok.T_ECHO,
            this.tok.T_ELSE,
            this.tok.T_ELSEIF,
            this.tok.T_EMPTY,
            this.tok.T_ENDDECLARE,
            this.tok.T_ENDFOR,
            this.tok.T_ENDFOREACH,
            this.tok.T_ENDIF,
            this.tok.T_ENDSWITCH,
            this.tok.T_ENDWHILE,
            this.tok.T_ENUM,
            this.tok.T_EVAL,
            this.tok.T_EXIT,
            this.tok.T_EXTENDS,
            this.tok.T_FILE,
            this.tok.T_FINAL,
            this.tok.T_FINALLY,
            this.tok.T_FN,
            this.tok.T_FOR,
            this.tok.T_FOREACH,
            this.tok.T_FUNC_C,
            this.tok.T_FUNCTION,
            this.tok.T_GLOBAL,
            this.tok.T_GOTO,
            this.tok.T_IF,
            this.tok.T_IMPLEMENTS,
            this.tok.T_INCLUDE,
            this.tok.T_INCLUDE_ONCE,
            this.tok.T_INSTANCEOF,
            this.tok.T_INSTEADOF,
            this.tok.T_INTERFACE,
            this.tok.T_ISSET,
            this.tok.T_LINE,
            this.tok.T_LIST,
            this.tok.T_LOGICAL_AND,
            this.tok.T_LOGICAL_OR,
            this.tok.T_LOGICAL_XOR,
            this.tok.T_MATCH,
            this.tok.T_METHOD_C,
            this.tok.T_NAMESPACE,
            this.tok.T_NEW,
            this.tok.T_NS_C,
            this.tok.T_PRINT,
            this.tok.T_PRIVATE,
            this.tok.T_PROTECTED,
            this.tok.T_PUBLIC,
            this.tok.T_READ_ONLY,
            this.tok.T_REQUIRE,
            this.tok.T_REQUIRE_ONCE,
            this.tok.T_RETURN,
            this.tok.T_STATIC,
            this.tok.T_SWITCH,
            this.tok.T_THROW,
            this.tok.T_TRAIT,
            this.tok.T_TRY,
            this.tok.T_UNSET,
            this.tok.T_USE,
            this.tok.T_VAR,
            this.tok.T_WHILE,
            this.tok.T_YIELD
          ].map(mapIt)
        ),
        VARIABLE: new Map(
          [
            this.tok.T_VARIABLE,
            "$",
            "&",
            this.tok.T_STRING,
            this.tok.T_NAME_RELATIVE,
            this.tok.T_NAME_QUALIFIED,
            this.tok.T_NAME_FULLY_QUALIFIED,
            this.tok.T_NAMESPACE,
            this.tok.T_STATIC
          ].map(mapIt)
        ),
        SCALAR: new Map(
          [
            this.tok.T_CONSTANT_ENCAPSED_STRING,
            this.tok.T_START_HEREDOC,
            this.tok.T_LNUMBER,
            this.tok.T_DNUMBER,
            this.tok.T_ARRAY,
            "[",
            this.tok.T_CLASS_C,
            this.tok.T_TRAIT_C,
            this.tok.T_FUNC_C,
            this.tok.T_METHOD_C,
            this.tok.T_LINE,
            this.tok.T_FILE,
            this.tok.T_DIR,
            this.tok.T_NS_C,
            '"',
            'b"',
            'B"',
            "-",
            this.tok.T_NS_SEPARATOR
          ].map(mapIt)
        ),
        T_MAGIC_CONST: new Map(
          [
            this.tok.T_CLASS_C,
            this.tok.T_TRAIT_C,
            this.tok.T_FUNC_C,
            this.tok.T_METHOD_C,
            this.tok.T_LINE,
            this.tok.T_FILE,
            this.tok.T_DIR,
            this.tok.T_NS_C
          ].map(mapIt)
        ),
        T_MEMBER_FLAGS: new Map(
          [
            this.tok.T_PUBLIC,
            this.tok.T_PRIVATE,
            this.tok.T_PROTECTED,
            this.tok.T_STATIC,
            this.tok.T_ABSTRACT,
            this.tok.T_FINAL,
            this.tok.T_READ_ONLY
          ].map(mapIt)
        ),
        EOS: new Map([";", this.EOF, this.tok.T_INLINE_HTML].map(mapIt)),
        EXPR: new Map(
          [
            "@",
            "-",
            "+",
            "!",
            "~",
            "(",
            "`",
            this.tok.T_LIST,
            this.tok.T_CLONE,
            this.tok.T_INC,
            this.tok.T_DEC,
            this.tok.T_NEW,
            this.tok.T_ISSET,
            this.tok.T_EMPTY,
            this.tok.T_MATCH,
            this.tok.T_INCLUDE,
            this.tok.T_INCLUDE_ONCE,
            this.tok.T_REQUIRE,
            this.tok.T_REQUIRE_ONCE,
            this.tok.T_EVAL,
            this.tok.T_INT_CAST,
            this.tok.T_DOUBLE_CAST,
            this.tok.T_STRING_CAST,
            this.tok.T_ARRAY_CAST,
            this.tok.T_OBJECT_CAST,
            this.tok.T_BOOL_CAST,
            this.tok.T_UNSET_CAST,
            this.tok.T_EXIT,
            this.tok.T_PRINT,
            this.tok.T_YIELD,
            this.tok.T_STATIC,
            this.tok.T_FUNCTION,
            this.tok.T_FN,
            // using VARIABLES :
            this.tok.T_VARIABLE,
            "$",
            this.tok.T_NS_SEPARATOR,
            this.tok.T_STRING,
            this.tok.T_NAME_RELATIVE,
            this.tok.T_NAME_QUALIFIED,
            this.tok.T_NAME_FULLY_QUALIFIED,
            // using SCALAR :
            this.tok.T_STRING,
            // @see variable.js line 45 > conflict with variable = shift/reduce :)
            this.tok.T_CONSTANT_ENCAPSED_STRING,
            this.tok.T_START_HEREDOC,
            this.tok.T_LNUMBER,
            this.tok.T_DNUMBER,
            this.tok.T_ARRAY,
            "[",
            this.tok.T_CLASS_C,
            this.tok.T_TRAIT_C,
            this.tok.T_FUNC_C,
            this.tok.T_METHOD_C,
            this.tok.T_LINE,
            this.tok.T_FILE,
            this.tok.T_DIR,
            this.tok.T_NS_C,
            '"',
            'b"',
            'B"',
            "-",
            this.tok.T_NS_SEPARATOR
          ].map(mapIt)
        )
      };
    };
    Parser.prototype.getTokenName = function(token) {
      if (!isNumber(token)) {
        return "'" + token + "'";
      } else {
        if (token == this.EOF) return "the end of file (EOF)";
        return this.lexer.engine.tokens.values[token];
      }
    };
    Parser.prototype.parse = function(code, filename) {
      this._errors = [];
      this.filename = filename || "eval";
      this.currentNamespace = [""];
      if (this.extractDoc) {
        this._docs = [];
      } else {
        this._docs = null;
      }
      if (this.extractTokens) {
        this._tokens = [];
      } else {
        this._tokens = null;
      }
      this._docIndex = 0;
      this._lastNode = null;
      this.lexer.setInput(code);
      this.lexer.all_tokens = this.extractTokens;
      this.lexer.comment_tokens = this.extractDoc;
      this.length = this.lexer._input.length;
      this.innerList = false;
      this.innerListForm = false;
      const program = this.node("program");
      const childs = [];
      this.next();
      while (this.token != this.EOF) {
        childs.push(this.read_start());
      }
      if (childs.length === 0 && this.extractDoc && this._docs.length > this._docIndex) {
        childs.push(this.node("noop")());
      }
      this.prev = [
        this.lexer.yylloc.last_line,
        this.lexer.yylloc.last_column,
        this.lexer.offset
      ];
      const result = program(childs, this._errors, this._docs, this._tokens);
      if (this.debug) {
        const errors = this.ast.checkNodes();
        if (errors.length > 0) {
          errors.forEach(function(error) {
            if (error.position) {
              console.log(
                "Node at line " + error.position.line + ", column " + error.position.column
              );
            }
            console.log(error.stack.join("\n"));
          });
          throw new Error("Some nodes are not closed");
        }
      }
      return result;
    };
    Parser.prototype.raiseError = function(message, msgExpect, expect, token) {
      message += " on line " + this.lexer.yylloc.first_line;
      if (!this.suppressErrors) {
        const err = new SyntaxError(
          message,
          this.filename,
          this.lexer.yylloc.first_line
        );
        err.lineNumber = this.lexer.yylloc.first_line;
        err.fileName = this.filename;
        err.columnNumber = this.lexer.yylloc.first_column;
        throw err;
      }
      const savedPrev = this.prev;
      this.prev = [
        this.lexer.yylloc.last_line,
        this.lexer.yylloc.last_column,
        this.lexer.offset
      ];
      const node = this.ast.prepare("error", null, this)(
        message,
        token,
        this.lexer.yylloc.first_line,
        expect
      );
      this.prev = savedPrev;
      this._errors.push(node);
      return node;
    };
    Parser.prototype.error = function(expect) {
      let msg = "Parse Error : syntax error";
      let token = this.getTokenName(this.token);
      let msgExpect = "";
      if (this.token !== this.EOF) {
        if (isNumber(this.token)) {
          let symbol = this.text();
          if (symbol.length > 10) {
            symbol = symbol.substring(0, 7) + "...";
          }
          token = "'" + symbol + "' (" + token + ")";
        }
        msg += ", unexpected " + token;
      }
      if (expect && !Array.isArray(expect)) {
        if (isNumber(expect) || expect.length === 1) {
          msgExpect = ", expecting " + this.getTokenName(expect);
        }
        msg += msgExpect;
      }
      return this.raiseError(msg, msgExpect, expect, token);
    };
    Parser.prototype.position = function() {
      return new Position(
        this.lexer.yylloc.first_line,
        this.lexer.yylloc.first_column,
        this.lexer.yylloc.first_offset
      );
    };
    Parser.prototype.node = function(name) {
      if (this.extractDoc) {
        let docs = null;
        if (this._docIndex < this._docs.length) {
          docs = this._docs.slice(this._docIndex);
          this._docIndex = this._docs.length;
          if (this.debug) {
            console.log(new Error("Append docs on " + name));
            console.log(docs);
          }
        }
        const node = this.ast.prepare(name, docs, this);
        node.postBuild = function(self) {
          if (this._docIndex < this._docs.length) {
            if (this._lastNode) {
              const offset = this.prev[2];
              let max = this._docIndex;
              for (; max < this._docs.length; max++) {
                if (this._docs[max].offset > offset) {
                  break;
                }
              }
              if (max > this._docIndex) {
                this._lastNode.setTrailingComments(
                  this._docs.slice(this._docIndex, max)
                );
                this._docIndex = max;
              }
            } else if (this.token === this.EOF) {
              self.setTrailingComments(this._docs.slice(this._docIndex));
              this._docIndex = this._docs.length;
            }
          }
          this._lastNode = self;
        }.bind(this);
        return node;
      }
      return this.ast.prepare(name, null, this);
    };
    Parser.prototype.expectEndOfStatement = function(node) {
      if (this.token === ";") {
        if (node && this.lexer.yytext === ";") {
          node.includeToken(this);
        }
      } else if (this.token !== this.tok.T_INLINE_HTML && this.token !== this.EOF) {
        this.error(";");
        return false;
      }
      this.next();
      return true;
    };
    var ignoreStack = ["parser.next", "parser.node", "parser.showlog"];
    Parser.prototype.showlog = function() {
      const stack = new Error().stack.split("\n");
      let line2;
      for (let offset = 2; offset < stack.length; offset++) {
        line2 = stack[offset].trim();
        let found = false;
        for (let i = 0; i < ignoreStack.length; i++) {
          if (line2.substring(3, 3 + ignoreStack[i].length) === ignoreStack[i]) {
            found = true;
            break;
          }
        }
        if (!found) {
          break;
        }
      }
      console.log(
        "Line " + this.lexer.yylloc.first_line + " : " + this.getTokenName(this.token) + ">" + this.lexer.yytext + "< @-->" + line2
      );
      return this;
    };
    Parser.prototype.expect = function(token) {
      if (Array.isArray(token)) {
        if (token.indexOf(this.token) === -1) {
          this.error(token);
          return false;
        }
      } else if (this.token != token) {
        this.error(token);
        return false;
      }
      return true;
    };
    Parser.prototype.text = function() {
      return this.lexer.yytext;
    };
    Parser.prototype.next = function() {
      if (this.token !== ";" || this.lexer.yytext === ";") {
        this.prev = [
          this.lexer.yylloc.last_line,
          this.lexer.yylloc.last_column,
          this.lexer.offset
        ];
      }
      this.lex();
      if (this.debug) {
        this.showlog();
      }
      if (this.extractDoc) {
        while (this.token === this.tok.T_COMMENT || this.token === this.tok.T_DOC_COMMENT) {
          if (this.token === this.tok.T_COMMENT) {
            this._docs.push(this.read_comment());
          } else {
            this._docs.push(this.read_doc_comment());
          }
        }
      }
      return this;
    };
    Parser.prototype.peek = function() {
      const lexerState = this.lexer.getState();
      const nextToken = this.lexer.lex();
      this.lexer.setState(lexerState);
      return nextToken;
    };
    Parser.prototype.lex = function() {
      if (this.extractTokens) {
        do {
          this.token = this.lexer.lex() || /* istanbul ignore next */
          this.EOF;
          if (this.token === this.EOF) return this;
          let entry = this.lexer.yytext;
          if (Object.prototype.hasOwnProperty.call(
            this.lexer.engine.tokens.values,
            this.token
          )) {
            entry = [
              this.lexer.engine.tokens.values[this.token],
              entry,
              this.lexer.yylloc.first_line,
              this.lexer.yylloc.first_offset,
              this.lexer.offset
            ];
          } else {
            entry = [
              null,
              entry,
              this.lexer.yylloc.first_line,
              this.lexer.yylloc.first_offset,
              this.lexer.offset
            ];
          }
          this._tokens.push(entry);
          if (this.token === this.tok.T_CLOSE_TAG) {
            this.token = ";";
            return this;
          } else if (this.token === this.tok.T_OPEN_TAG_WITH_ECHO) {
            this.token = this.tok.T_ECHO;
            return this;
          }
        } while (this.token === this.tok.T_WHITESPACE || // ignore white space
        !this.extractDoc && (this.token === this.tok.T_COMMENT || // ignore single lines comments
        this.token === this.tok.T_DOC_COMMENT) || // ignore doc comments
        // ignore open tags
        this.token === this.tok.T_OPEN_TAG);
      } else {
        this.token = this.lexer.lex() || /* istanbul ignore next */
        this.EOF;
      }
      return this;
    };
    Parser.prototype.is = function(type) {
      if (Array.isArray(type)) {
        return type.indexOf(this.token) !== -1;
      }
      return this.entries[type].has(this.token);
    };
    [
      require_array(),
      require_class(),
      require_comment(),
      require_expr(),
      require_enum(),
      require_function(),
      require_if(),
      require_loops(),
      require_main(),
      require_namespace(),
      require_scalar(),
      require_statement(),
      require_switch(),
      require_try(),
      require_utils2(),
      require_variable()
    ].forEach(function(ext) {
      for (const k in ext) {
        if (Object.prototype.hasOwnProperty.call(Parser.prototype, k)) {
          throw new Error("Function " + k + " is already defined - collision");
        }
        Parser.prototype[k] = ext[k];
      }
    });
    module.exports = Parser;
  }
});

// node_modules/php-parser/src/tokens.js
var require_tokens2 = __commonJS({
  "node_modules/php-parser/src/tokens.js"(exports, module) {
    "use strict";
    var TokenNames = {
      T_HALT_COMPILER: 101,
      T_USE: 102,
      T_ENCAPSED_AND_WHITESPACE: 103,
      T_OBJECT_OPERATOR: 104,
      T_STRING: 105,
      T_DOLLAR_OPEN_CURLY_BRACES: 106,
      T_STRING_VARNAME: 107,
      T_CURLY_OPEN: 108,
      T_NUM_STRING: 109,
      T_ISSET: 110,
      T_EMPTY: 111,
      T_INCLUDE: 112,
      T_INCLUDE_ONCE: 113,
      T_EVAL: 114,
      T_REQUIRE: 115,
      T_REQUIRE_ONCE: 116,
      T_NAMESPACE: 117,
      T_NS_SEPARATOR: 118,
      T_AS: 119,
      T_IF: 120,
      T_ENDIF: 121,
      T_WHILE: 122,
      T_DO: 123,
      T_FOR: 124,
      T_SWITCH: 125,
      T_BREAK: 126,
      T_CONTINUE: 127,
      T_RETURN: 128,
      T_GLOBAL: 129,
      T_STATIC: 130,
      T_ECHO: 131,
      T_INLINE_HTML: 132,
      T_UNSET: 133,
      T_FOREACH: 134,
      T_DECLARE: 135,
      T_TRY: 136,
      T_THROW: 137,
      T_GOTO: 138,
      T_FINALLY: 139,
      T_CATCH: 140,
      T_ENDDECLARE: 141,
      T_LIST: 142,
      T_CLONE: 143,
      T_PLUS_EQUAL: 144,
      T_MINUS_EQUAL: 145,
      T_MUL_EQUAL: 146,
      T_DIV_EQUAL: 147,
      T_CONCAT_EQUAL: 148,
      T_MOD_EQUAL: 149,
      T_AND_EQUAL: 150,
      T_OR_EQUAL: 151,
      T_XOR_EQUAL: 152,
      T_SL_EQUAL: 153,
      T_SR_EQUAL: 154,
      T_INC: 155,
      T_DEC: 156,
      T_BOOLEAN_OR: 157,
      T_BOOLEAN_AND: 158,
      T_LOGICAL_OR: 159,
      T_LOGICAL_AND: 160,
      T_LOGICAL_XOR: 161,
      T_SL: 162,
      T_SR: 163,
      T_IS_IDENTICAL: 164,
      T_IS_NOT_IDENTICAL: 165,
      T_IS_EQUAL: 166,
      T_IS_NOT_EQUAL: 167,
      T_IS_SMALLER_OR_EQUAL: 168,
      T_IS_GREATER_OR_EQUAL: 169,
      T_INSTANCEOF: 170,
      T_INT_CAST: 171,
      T_DOUBLE_CAST: 172,
      T_STRING_CAST: 173,
      T_ARRAY_CAST: 174,
      T_OBJECT_CAST: 175,
      T_BOOL_CAST: 176,
      T_UNSET_CAST: 177,
      T_EXIT: 178,
      T_PRINT: 179,
      T_YIELD: 180,
      T_YIELD_FROM: 181,
      T_FUNCTION: 182,
      T_DOUBLE_ARROW: 183,
      T_DOUBLE_COLON: 184,
      T_ARRAY: 185,
      T_CALLABLE: 186,
      T_CLASS: 187,
      T_ABSTRACT: 188,
      T_TRAIT: 189,
      T_FINAL: 190,
      T_EXTENDS: 191,
      T_INTERFACE: 192,
      T_IMPLEMENTS: 193,
      T_VAR: 194,
      T_PUBLIC: 195,
      T_PROTECTED: 196,
      T_PRIVATE: 197,
      T_CONST: 198,
      T_NEW: 199,
      T_INSTEADOF: 200,
      T_ELSEIF: 201,
      T_ELSE: 202,
      T_ENDSWITCH: 203,
      T_CASE: 204,
      T_DEFAULT: 205,
      T_ENDFOR: 206,
      T_ENDFOREACH: 207,
      T_ENDWHILE: 208,
      T_CONSTANT_ENCAPSED_STRING: 209,
      T_LNUMBER: 210,
      T_DNUMBER: 211,
      T_LINE: 212,
      T_FILE: 213,
      T_DIR: 214,
      T_TRAIT_C: 215,
      T_METHOD_C: 216,
      T_FUNC_C: 217,
      T_NS_C: 218,
      T_START_HEREDOC: 219,
      T_END_HEREDOC: 220,
      T_CLASS_C: 221,
      T_VARIABLE: 222,
      T_OPEN_TAG: 223,
      T_OPEN_TAG_WITH_ECHO: 224,
      T_CLOSE_TAG: 225,
      T_WHITESPACE: 226,
      T_COMMENT: 227,
      T_DOC_COMMENT: 228,
      T_ELLIPSIS: 229,
      T_COALESCE: 230,
      T_POW: 231,
      T_POW_EQUAL: 232,
      T_SPACESHIP: 233,
      T_COALESCE_EQUAL: 234,
      T_FN: 235,
      T_NULLSAFE_OBJECT_OPERATOR: 236,
      T_MATCH: 237,
      T_ATTRIBUTE: 238,
      T_ENUM: 239,
      T_READ_ONLY: 240,
      T_NAME_RELATIVE: 241,
      T_NAME_QUALIFIED: 242,
      T_NAME_FULLY_QUALIFIED: 243,
      T_PIPE: 244
    };
    var tokens = {
      values: Object.entries(TokenNames).reduce(
        (result, [key, value]) => ({ ...result, [value]: key }),
        {}
      ),
      names: TokenNames
    };
    module.exports = Object.freeze(tokens);
  }
});

// node_modules/php-parser/src/ast/location.js
var require_location = __commonJS({
  "node_modules/php-parser/src/ast/location.js"(exports, module) {
    "use strict";
    var Location = function(source, start, end) {
      this.source = source;
      this.start = start;
      this.end = end;
    };
    module.exports = Location;
  }
});

// node_modules/php-parser/src/ast/node.js
var require_node = __commonJS({
  "node_modules/php-parser/src/ast/node.js"(exports, module) {
    "use strict";
    var Node = function Node2(kind, docs, location) {
      this.kind = kind;
      if (docs) {
        this.leadingComments = docs;
      }
      if (location) {
        this.loc = location;
      }
    };
    Node.prototype.setTrailingComments = function(docs) {
      this.trailingComments = docs;
    };
    Node.prototype.destroy = function(node) {
      if (!node) {
        throw new Error(
          "Node already initialized, you must swap with another node"
        );
      }
      if (this.leadingComments) {
        if (node.leadingComments) {
          node.leadingComments = Array.concat(
            this.leadingComments,
            node.leadingComments
          );
        } else {
          node.leadingComments = this.leadingComments;
        }
      }
      if (this.trailingComments) {
        if (node.trailingComments) {
          node.trailingComments = Array.concat(
            this.trailingComments,
            node.trailingComments
          );
        } else {
          node.trailingComments = this.trailingComments;
        }
      }
      return node;
    };
    Node.prototype.includeToken = function(parser) {
      if (this.loc) {
        if (this.loc.end) {
          this.loc.end.line = parser.lexer.yylloc.last_line;
          this.loc.end.column = parser.lexer.yylloc.last_column;
          this.loc.end.offset = parser.lexer.offset;
        }
        if (parser.ast.withSource) {
          this.loc.source = parser.lexer._input.substring(
            this.loc.start.offset,
            parser.lexer.offset
          );
        }
      }
      return this;
    };
    Node.extends = function(type, constructor) {
      constructor.prototype = Object.create(this.prototype);
      constructor.extends = this.extends;
      constructor.prototype.constructor = constructor;
      constructor.kind = type;
      return constructor;
    };
    module.exports = Node;
  }
});

// node_modules/php-parser/src/ast/expression.js
var require_expression = __commonJS({
  "node_modules/php-parser/src/ast/expression.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "expression";
    module.exports = Node.extends(KIND, function Expression(kind, docs, location) {
      Node.apply(this, [kind || KIND, docs, location]);
    });
  }
});

// node_modules/php-parser/src/ast/array.js
var require_array2 = __commonJS({
  "node_modules/php-parser/src/ast/array.js"(exports, module) {
    "use strict";
    var Expr = require_expression();
    var KIND = "array";
    module.exports = Expr.extends(
      KIND,
      function Array2(shortForm, items, docs, location) {
        Expr.apply(this, [KIND, docs, location]);
        this.items = items;
        this.shortForm = shortForm;
      }
    );
  }
});

// node_modules/php-parser/src/ast/arrowfunc.js
var require_arrowfunc = __commonJS({
  "node_modules/php-parser/src/ast/arrowfunc.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "arrowfunc";
    module.exports = Expression.extends(
      KIND,
      function Closure(args, byref, body, type, nullable, isStatic, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.arguments = args;
        this.byref = byref;
        this.body = body;
        this.type = type;
        this.nullable = nullable;
        this.isStatic = isStatic || false;
      }
    );
  }
});

// node_modules/php-parser/src/ast/assign.js
var require_assign = __commonJS({
  "node_modules/php-parser/src/ast/assign.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "assign";
    module.exports = Expression.extends(
      KIND,
      function Assign(left, right, operator, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.left = left;
        this.right = right;
        this.operator = operator;
      }
    );
  }
});

// node_modules/php-parser/src/ast/assignref.js
var require_assignref = __commonJS({
  "node_modules/php-parser/src/ast/assignref.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "assignref";
    module.exports = Expression.extends(
      KIND,
      function AssignRef(left, right, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.left = left;
        this.right = right;
      }
    );
  }
});

// node_modules/php-parser/src/ast/attribute.js
var require_attribute2 = __commonJS({
  "node_modules/php-parser/src/ast/attribute.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "attribute";
    module.exports = Node.extends(
      KIND,
      function Attribute(name, args, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.name = name;
        this.args = args;
      }
    );
  }
});

// node_modules/php-parser/src/ast/attrgroup.js
var require_attrgroup = __commonJS({
  "node_modules/php-parser/src/ast/attrgroup.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "attrgroup";
    module.exports = Node.extends(KIND, function AttrGroup(attrs, docs, location) {
      Node.apply(this, [KIND, docs, location]);
      this.attrs = attrs || [];
    });
  }
});

// node_modules/php-parser/src/ast/operation.js
var require_operation = __commonJS({
  "node_modules/php-parser/src/ast/operation.js"(exports, module) {
    "use strict";
    var Expr = require_expression();
    var KIND = "operation";
    module.exports = Expr.extends(KIND, function Operation(kind, docs, location) {
      Expr.apply(this, [kind || KIND, docs, location]);
    });
  }
});

// node_modules/php-parser/src/ast/bin.js
var require_bin = __commonJS({
  "node_modules/php-parser/src/ast/bin.js"(exports, module) {
    "use strict";
    var Operation = require_operation();
    var KIND = "bin";
    module.exports = Operation.extends(
      KIND,
      function Bin(type, left, right, docs, location) {
        Operation.apply(this, [KIND, docs, location]);
        this.type = type;
        this.left = left;
        this.right = right;
      }
    );
  }
});

// node_modules/php-parser/src/ast/statement.js
var require_statement2 = __commonJS({
  "node_modules/php-parser/src/ast/statement.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "statement";
    module.exports = Node.extends(KIND, function Statement(kind, docs, location) {
      Node.apply(this, [kind || KIND, docs, location]);
    });
  }
});

// node_modules/php-parser/src/ast/block.js
var require_block = __commonJS({
  "node_modules/php-parser/src/ast/block.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "block";
    module.exports = Statement.extends(
      KIND,
      function Block(kind, children, docs, location) {
        Statement.apply(this, [kind || KIND, docs, location]);
        this.children = children.filter(Boolean);
      }
    );
  }
});

// node_modules/php-parser/src/ast/literal.js
var require_literal = __commonJS({
  "node_modules/php-parser/src/ast/literal.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "literal";
    module.exports = Expression.extends(
      KIND,
      function Literal(kind, value, raw, docs, location) {
        Expression.apply(this, [kind || KIND, docs, location]);
        this.value = value;
        if (raw) {
          this.raw = raw;
        }
      }
    );
  }
});

// node_modules/php-parser/src/ast/boolean.js
var require_boolean = __commonJS({
  "node_modules/php-parser/src/ast/boolean.js"(exports, module) {
    "use strict";
    var Literal = require_literal();
    var KIND = "boolean";
    module.exports = Literal.extends(
      KIND,
      function Boolean2(value, raw, docs, location) {
        Literal.apply(this, [KIND, value, raw, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/break.js
var require_break = __commonJS({
  "node_modules/php-parser/src/ast/break.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "break";
    module.exports = Statement.extends(KIND, function Break(level, docs, location) {
      Statement.apply(this, [KIND, docs, location]);
      this.level = level;
    });
  }
});

// node_modules/php-parser/src/ast/byref.js
var require_byref = __commonJS({
  "node_modules/php-parser/src/ast/byref.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "byref";
    module.exports = Expression.extends(KIND, function ByRef(what, docs, location) {
      Expression.apply(this, [KIND, docs, location]);
      this.what = what;
    });
  }
});

// node_modules/php-parser/src/ast/call.js
var require_call = __commonJS({
  "node_modules/php-parser/src/ast/call.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "call";
    module.exports = Expression.extends(
      KIND,
      function Call(what, args, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.what = what;
        this.arguments = args;
      }
    );
  }
});

// node_modules/php-parser/src/ast/case.js
var require_case = __commonJS({
  "node_modules/php-parser/src/ast/case.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "case";
    module.exports = Statement.extends(
      KIND,
      function Case(test, body, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.test = test;
        this.body = body;
      }
    );
  }
});

// node_modules/php-parser/src/ast/cast.js
var require_cast = __commonJS({
  "node_modules/php-parser/src/ast/cast.js"(exports, module) {
    "use strict";
    var Operation = require_operation();
    var KIND = "cast";
    module.exports = Operation.extends(
      KIND,
      function Cast(type, raw, expr, docs, location) {
        Operation.apply(this, [KIND, docs, location]);
        this.type = type;
        this.raw = raw;
        this.expr = expr;
      }
    );
  }
});

// node_modules/php-parser/src/ast/catch.js
var require_catch = __commonJS({
  "node_modules/php-parser/src/ast/catch.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "catch";
    module.exports = Statement.extends(
      KIND,
      function Catch(body, what, variable, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.body = body;
        this.what = what;
        this.variable = variable;
      }
    );
  }
});

// node_modules/php-parser/src/ast/declaration.js
var require_declaration = __commonJS({
  "node_modules/php-parser/src/ast/declaration.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "declaration";
    var IS_UNDEFINED = "";
    var IS_PUBLIC = "public";
    var IS_PROTECTED = "protected";
    var IS_PRIVATE = "private";
    var VISIBILITY_MAP = [IS_PUBLIC, IS_PROTECTED, IS_PRIVATE];
    var Declaration = Statement.extends(
      KIND,
      function Declaration2(kind, name, docs, location) {
        Statement.apply(this, [kind || KIND, docs, location]);
        this.name = name;
      }
    );
    Declaration.prototype.parseFlags = function(flags) {
      this.isAbstract = flags[2] === 1;
      this.isFinal = flags[2] === 2;
      this.isReadonly = flags[3] === 1;
      if (this.kind !== "class") {
        const [getVis, setVis] = flags[0];
        if (getVis === -1) {
          this.visibility = IS_UNDEFINED;
        } else if (getVis === null) {
          this.visibility = null;
        } else {
          this.visibility = VISIBILITY_MAP[getVis];
        }
        this.isStatic = flags[1] === 1;
        this.visibilitySet = setVis !== -1 ? VISIBILITY_MAP[setVis] : null;
      }
    };
    module.exports = Declaration;
  }
});

// node_modules/php-parser/src/ast/class.js
var require_class2 = __commonJS({
  "node_modules/php-parser/src/ast/class.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "class";
    module.exports = Declaration.extends(
      KIND,
      function Class(name, ext, impl, body, flags, docs, location) {
        Declaration.apply(this, [KIND, name, docs, location]);
        this.isAnonymous = name ? false : true;
        this.extends = ext;
        this.implements = impl;
        this.body = body;
        this.attrGroups = [];
        this.parseFlags(flags);
      }
    );
  }
});

// node_modules/php-parser/src/ast/constantstatement.js
var require_constantstatement = __commonJS({
  "node_modules/php-parser/src/ast/constantstatement.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "constantstatement";
    module.exports = Statement.extends(
      KIND,
      function ConstantStatement(kind, constants, docs, location) {
        Statement.apply(this, [kind || KIND, docs, location]);
        this.constants = constants;
      }
    );
  }
});

// node_modules/php-parser/src/ast/classconstant.js
var require_classconstant = __commonJS({
  "node_modules/php-parser/src/ast/classconstant.js"(exports, module) {
    "use strict";
    var ConstantStatement = require_constantstatement();
    var KIND = "classconstant";
    var IS_UNDEFINED = "";
    var IS_PUBLIC = "public";
    var IS_PROTECTED = "protected";
    var IS_PRIVATE = "private";
    var ClassConstant = ConstantStatement.extends(
      KIND,
      function ClassConstant2(kind, constants, flags, nullable, type, attrGroups, docs, location) {
        ConstantStatement.apply(this, [kind || KIND, constants, docs, location]);
        this.parseFlags(flags);
        this.nullable = nullable;
        this.type = type;
        this.attrGroups = attrGroups;
      }
    );
    ClassConstant.prototype.parseFlags = function(flags) {
      const getVis = flags[0][0];
      if (getVis === -1) {
        this.visibility = IS_UNDEFINED;
      } else if (getVis === null) {
        this.visibility = null;
      } else if (getVis === 0) {
        this.visibility = IS_PUBLIC;
      } else if (getVis === 1) {
        this.visibility = IS_PROTECTED;
      } else if (getVis === 2) {
        this.visibility = IS_PRIVATE;
      }
      this.final = flags[2] === 2;
    };
    module.exports = ClassConstant;
  }
});

// node_modules/php-parser/src/ast/clone.js
var require_clone = __commonJS({
  "node_modules/php-parser/src/ast/clone.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "clone";
    module.exports = Expression.extends(
      KIND,
      function Clone(what, properties, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.what = what;
        if (properties) {
          this.properties = properties;
        }
      }
    );
  }
});

// node_modules/php-parser/src/ast/closure.js
var require_closure = __commonJS({
  "node_modules/php-parser/src/ast/closure.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "closure";
    module.exports = Expression.extends(
      KIND,
      function Closure(args, byref, uses, type, nullable, isStatic, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.uses = uses;
        this.arguments = args;
        this.byref = byref;
        this.type = type;
        this.nullable = nullable;
        this.isStatic = isStatic || false;
        this.body = null;
        this.attrGroups = [];
      }
    );
  }
});

// node_modules/php-parser/src/ast/comment.js
var require_comment2 = __commonJS({
  "node_modules/php-parser/src/ast/comment.js"(exports, module) {
    "use strict";
    var Node = require_node();
    module.exports = Node.extends(
      "comment",
      function Comment(kind, value, docs, location) {
        Node.apply(this, [kind, docs, location]);
        this.value = value;
      }
    );
  }
});

// node_modules/php-parser/src/ast/commentblock.js
var require_commentblock = __commonJS({
  "node_modules/php-parser/src/ast/commentblock.js"(exports, module) {
    "use strict";
    var Comment = require_comment2();
    var KIND = "commentblock";
    module.exports = Comment.extends(
      KIND,
      function CommentBlock(value, docs, location) {
        Comment.apply(this, [KIND, value, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/commentline.js
var require_commentline = __commonJS({
  "node_modules/php-parser/src/ast/commentline.js"(exports, module) {
    "use strict";
    var Comment = require_comment2();
    var KIND = "commentline";
    module.exports = Comment.extends(
      KIND,
      function CommentLine(value, docs, location) {
        Comment.apply(this, [KIND, value, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/constant.js
var require_constant = __commonJS({
  "node_modules/php-parser/src/ast/constant.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "constant";
    module.exports = Node.extends(
      KIND,
      function Constant(name, value, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.name = name;
        this.value = value;
      }
    );
  }
});

// node_modules/php-parser/src/ast/continue.js
var require_continue = __commonJS({
  "node_modules/php-parser/src/ast/continue.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "continue";
    module.exports = Statement.extends(
      KIND,
      function Continue(level, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.level = level;
      }
    );
  }
});

// node_modules/php-parser/src/ast/declare.js
var require_declare = __commonJS({
  "node_modules/php-parser/src/ast/declare.js"(exports, module) {
    "use strict";
    var Block = require_block();
    var KIND = "declare";
    var Declare = Block.extends(
      KIND,
      function Declare2(directives, body, mode, docs, location) {
        Block.apply(this, [KIND, body, docs, location]);
        this.directives = directives;
        this.mode = mode;
      }
    );
    Declare.MODE_SHORT = "short";
    Declare.MODE_BLOCK = "block";
    Declare.MODE_NONE = "none";
    module.exports = Declare;
  }
});

// node_modules/php-parser/src/ast/declaredirective.js
var require_declaredirective = __commonJS({
  "node_modules/php-parser/src/ast/declaredirective.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "declaredirective";
    module.exports = Node.extends(
      KIND,
      function DeclareDirective(key, value, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.key = key;
        this.value = value;
      }
    );
  }
});

// node_modules/php-parser/src/ast/do.js
var require_do = __commonJS({
  "node_modules/php-parser/src/ast/do.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "do";
    module.exports = Statement.extends(
      KIND,
      function Do(test, body, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.test = test;
        this.body = body;
      }
    );
  }
});

// node_modules/php-parser/src/ast/echo.js
var require_echo = __commonJS({
  "node_modules/php-parser/src/ast/echo.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "echo";
    module.exports = Statement.extends(
      KIND,
      function Echo(expressions, shortForm, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.shortForm = shortForm;
        this.expressions = expressions;
      }
    );
  }
});

// node_modules/php-parser/src/ast/empty.js
var require_empty = __commonJS({
  "node_modules/php-parser/src/ast/empty.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "empty";
    module.exports = Expression.extends(
      KIND,
      function Empty(expression, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.expression = expression;
      }
    );
  }
});

// node_modules/php-parser/src/ast/encapsed.js
var require_encapsed = __commonJS({
  "node_modules/php-parser/src/ast/encapsed.js"(exports, module) {
    "use strict";
    var Literal = require_literal();
    var KIND = "encapsed";
    var Encapsed = Literal.extends(
      KIND,
      function Encapsed2(value, raw, type, docs, location) {
        Literal.apply(this, [KIND, value, raw, docs, location]);
        this.type = type;
      }
    );
    Encapsed.TYPE_STRING = "string";
    Encapsed.TYPE_SHELL = "shell";
    Encapsed.TYPE_HEREDOC = "heredoc";
    Encapsed.TYPE_OFFSET = "offset";
    module.exports = Encapsed;
  }
});

// node_modules/php-parser/src/ast/encapsedpart.js
var require_encapsedpart = __commonJS({
  "node_modules/php-parser/src/ast/encapsedpart.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "encapsedpart";
    module.exports = Expression.extends(
      KIND,
      function EncapsedPart(expression, syntax, curly, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.expression = expression;
        this.syntax = syntax;
        this.curly = curly;
      }
    );
  }
});

// node_modules/php-parser/src/ast/entry.js
var require_entry = __commonJS({
  "node_modules/php-parser/src/ast/entry.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "entry";
    module.exports = Expression.extends(
      KIND,
      function Entry(key, value, byRef, unpack, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.key = key;
        this.value = value;
        this.byRef = byRef;
        this.unpack = unpack;
      }
    );
  }
});

// node_modules/php-parser/src/ast/enum.js
var require_enum2 = __commonJS({
  "node_modules/php-parser/src/ast/enum.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "enum";
    module.exports = Declaration.extends(
      KIND,
      function Enum(name, valueType, impl, body, docs, location) {
        Declaration.apply(this, [KIND, name, docs, location]);
        this.valueType = valueType;
        this.implements = impl;
        this.body = body;
        this.attrGroups = [];
      }
    );
  }
});

// node_modules/php-parser/src/ast/enumcase.js
var require_enumcase = __commonJS({
  "node_modules/php-parser/src/ast/enumcase.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "enumcase";
    module.exports = Node.extends(
      KIND,
      function EnumCase(name, value, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.name = name;
        this.value = value;
      }
    );
  }
});

// node_modules/php-parser/src/ast/error.js
var require_error = __commonJS({
  "node_modules/php-parser/src/ast/error.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "error";
    module.exports = Node.extends(
      KIND,
      function Error2(message, token, line2, expected, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.message = message;
        this.token = token;
        this.line = line2;
        this.expected = expected;
      }
    );
  }
});

// node_modules/php-parser/src/ast/eval.js
var require_eval = __commonJS({
  "node_modules/php-parser/src/ast/eval.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "eval";
    module.exports = Expression.extends(
      KIND,
      function Eval(source, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.source = source;
      }
    );
  }
});

// node_modules/php-parser/src/ast/exit.js
var require_exit = __commonJS({
  "node_modules/php-parser/src/ast/exit.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "exit";
    module.exports = Expression.extends(
      KIND,
      function Exit(expression, useDie, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.expression = expression;
        this.useDie = useDie;
      }
    );
  }
});

// node_modules/php-parser/src/ast/expressionstatement.js
var require_expressionstatement = __commonJS({
  "node_modules/php-parser/src/ast/expressionstatement.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "expressionstatement";
    module.exports = Statement.extends(
      KIND,
      function ExpressionStatement(expr, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.expression = expr;
      }
    );
  }
});

// node_modules/php-parser/src/ast/for.js
var require_for = __commonJS({
  "node_modules/php-parser/src/ast/for.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "for";
    module.exports = Statement.extends(
      KIND,
      function For(init, test, increment, body, shortForm, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.init = init;
        this.test = test;
        this.increment = increment;
        this.shortForm = shortForm;
        this.body = body;
      }
    );
  }
});

// node_modules/php-parser/src/ast/foreach.js
var require_foreach = __commonJS({
  "node_modules/php-parser/src/ast/foreach.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "foreach";
    module.exports = Statement.extends(
      KIND,
      function Foreach(source, key, value, body, shortForm, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.source = source;
        this.key = key;
        this.value = value;
        this.shortForm = shortForm;
        this.body = body;
      }
    );
  }
});

// node_modules/php-parser/src/ast/function.js
var require_function2 = __commonJS({
  "node_modules/php-parser/src/ast/function.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "function";
    module.exports = Declaration.extends(
      KIND,
      function _Function(name, args, byref, type, nullable, docs, location) {
        Declaration.apply(this, [KIND, name, docs, location]);
        this.arguments = args;
        this.byref = byref;
        this.type = type;
        this.nullable = nullable;
        this.body = null;
        this.attrGroups = [];
      }
    );
  }
});

// node_modules/php-parser/src/ast/global.js
var require_global = __commonJS({
  "node_modules/php-parser/src/ast/global.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "global";
    module.exports = Statement.extends(
      KIND,
      function Global(items, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.items = items;
      }
    );
  }
});

// node_modules/php-parser/src/ast/goto.js
var require_goto = __commonJS({
  "node_modules/php-parser/src/ast/goto.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "goto";
    module.exports = Statement.extends(KIND, function Goto(label, docs, location) {
      Statement.apply(this, [KIND, docs, location]);
      this.label = label;
    });
  }
});

// node_modules/php-parser/src/ast/halt.js
var require_halt = __commonJS({
  "node_modules/php-parser/src/ast/halt.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "halt";
    module.exports = Statement.extends(KIND, function Halt(after, docs, location) {
      Statement.apply(this, [KIND, docs, location]);
      this.after = after;
    });
  }
});

// node_modules/php-parser/src/ast/identifier.js
var require_identifier = __commonJS({
  "node_modules/php-parser/src/ast/identifier.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "identifier";
    var Identifier = Node.extends(
      KIND,
      function Identifier2(name, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.name = name;
      }
    );
    module.exports = Identifier;
  }
});

// node_modules/php-parser/src/ast/if.js
var require_if2 = __commonJS({
  "node_modules/php-parser/src/ast/if.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "if";
    module.exports = Statement.extends(
      KIND,
      function If(test, body, alternate, shortForm, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.test = test;
        this.body = body;
        this.alternate = alternate;
        this.shortForm = shortForm;
      }
    );
  }
});

// node_modules/php-parser/src/ast/include.js
var require_include = __commonJS({
  "node_modules/php-parser/src/ast/include.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "include";
    module.exports = Expression.extends(
      KIND,
      function Include(once, require2, target, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.once = once;
        this.require = require2;
        this.target = target;
      }
    );
  }
});

// node_modules/php-parser/src/ast/inline.js
var require_inline = __commonJS({
  "node_modules/php-parser/src/ast/inline.js"(exports, module) {
    "use strict";
    var Literal = require_literal();
    var KIND = "inline";
    module.exports = Literal.extends(
      KIND,
      function Inline(value, raw, docs, location) {
        Literal.apply(this, [KIND, value, raw, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/interface.js
var require_interface = __commonJS({
  "node_modules/php-parser/src/ast/interface.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "interface";
    module.exports = Declaration.extends(
      KIND,
      function Interface(name, ext, body, attrGroups, docs, location) {
        Declaration.apply(this, [KIND, name, docs, location]);
        this.extends = ext;
        this.body = body;
        this.attrGroups = attrGroups;
      }
    );
  }
});

// node_modules/php-parser/src/ast/intersectiontype.js
var require_intersectiontype = __commonJS({
  "node_modules/php-parser/src/ast/intersectiontype.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "intersectiontype";
    module.exports = Declaration.extends(
      KIND,
      function IntersectionType(types, docs, location) {
        Declaration.apply(this, [KIND, null, docs, location]);
        this.types = types;
      }
    );
  }
});

// node_modules/php-parser/src/ast/isset.js
var require_isset = __commonJS({
  "node_modules/php-parser/src/ast/isset.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "isset";
    module.exports = Expression.extends(
      KIND,
      function Isset(variables, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.variables = variables;
      }
    );
  }
});

// node_modules/php-parser/src/ast/label.js
var require_label = __commonJS({
  "node_modules/php-parser/src/ast/label.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "label";
    module.exports = Statement.extends(KIND, function Label(name, docs, location) {
      Statement.apply(this, [KIND, docs, location]);
      this.name = name;
    });
  }
});

// node_modules/php-parser/src/ast/list.js
var require_list = __commonJS({
  "node_modules/php-parser/src/ast/list.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "list";
    module.exports = Expression.extends(
      KIND,
      function List(items, shortForm, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.items = items;
        this.shortForm = shortForm;
      }
    );
  }
});

// node_modules/php-parser/src/ast/lookup.js
var require_lookup = __commonJS({
  "node_modules/php-parser/src/ast/lookup.js"(exports, module) {
    "use strict";
    var Expr = require_expression();
    var KIND = "lookup";
    module.exports = Expr.extends(
      KIND,
      function Lookup(kind, what, offset, docs, location) {
        Expr.apply(this, [kind || KIND, docs, location]);
        this.what = what;
        this.offset = offset;
      }
    );
  }
});

// node_modules/php-parser/src/ast/magic.js
var require_magic = __commonJS({
  "node_modules/php-parser/src/ast/magic.js"(exports, module) {
    "use strict";
    var Literal = require_literal();
    var KIND = "magic";
    module.exports = Literal.extends(
      KIND,
      function Magic(value, raw, docs, location) {
        Literal.apply(this, [KIND, value, raw, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/match.js
var require_match = __commonJS({
  "node_modules/php-parser/src/ast/match.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "match";
    module.exports = Expression.extends(
      KIND,
      function Match(cond, arms, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.cond = cond;
        this.arms = arms;
      }
    );
  }
});

// node_modules/php-parser/src/ast/matcharm.js
var require_matcharm = __commonJS({
  "node_modules/php-parser/src/ast/matcharm.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "matcharm";
    module.exports = Expression.extends(
      KIND,
      function MatchArm(conds, body, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.conds = conds;
        this.body = body;
      }
    );
  }
});

// node_modules/php-parser/src/ast/method.js
var require_method = __commonJS({
  "node_modules/php-parser/src/ast/method.js"(exports, module) {
    "use strict";
    var Function_ = require_function2();
    var KIND = "method";
    module.exports = Function_.extends(KIND, function Method() {
      Function_.apply(this, arguments);
      this.kind = KIND;
    });
  }
});

// node_modules/php-parser/src/ast/reference.js
var require_reference = __commonJS({
  "node_modules/php-parser/src/ast/reference.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "reference";
    var Reference = Node.extends(KIND, function Reference2(kind, docs, location) {
      Node.apply(this, [kind || KIND, docs, location]);
    });
    module.exports = Reference;
  }
});

// node_modules/php-parser/src/ast/name.js
var require_name = __commonJS({
  "node_modules/php-parser/src/ast/name.js"(exports, module) {
    "use strict";
    var Reference = require_reference();
    var KIND = "name";
    var Name = Reference.extends(
      KIND,
      function Name2(name, resolution, docs, location) {
        Reference.apply(this, [KIND, docs, location]);
        this.name = name.replace(/\\$/, "");
        this.resolution = resolution;
      }
    );
    Name.UNQUALIFIED_NAME = "uqn";
    Name.QUALIFIED_NAME = "qn";
    Name.FULL_QUALIFIED_NAME = "fqn";
    Name.RELATIVE_NAME = "rn";
    module.exports = Name;
  }
});

// node_modules/php-parser/src/ast/namespace.js
var require_namespace2 = __commonJS({
  "node_modules/php-parser/src/ast/namespace.js"(exports, module) {
    "use strict";
    var Block = require_block();
    var KIND = "namespace";
    module.exports = Block.extends(
      KIND,
      function Namespace(name, children, withBrackets, docs, location) {
        Block.apply(this, [KIND, children, docs, location]);
        this.name = name;
        this.withBrackets = withBrackets || false;
      }
    );
  }
});

// node_modules/php-parser/src/ast/namedargument.js
var require_namedargument = __commonJS({
  "node_modules/php-parser/src/ast/namedargument.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "namedargument";
    module.exports = Expression.extends(
      KIND,
      function namedargument(name, value, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.name = name;
        this.value = value;
      }
    );
  }
});

// node_modules/php-parser/src/ast/new.js
var require_new = __commonJS({
  "node_modules/php-parser/src/ast/new.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "new";
    module.exports = Expression.extends(
      KIND,
      function New(what, args, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.what = what;
        this.arguments = args;
      }
    );
  }
});

// node_modules/php-parser/src/ast/noop.js
var require_noop = __commonJS({
  "node_modules/php-parser/src/ast/noop.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "noop";
    module.exports = Node.extends(KIND, function Noop(docs, location) {
      Node.apply(this, [KIND, docs, location]);
    });
  }
});

// node_modules/php-parser/src/ast/nowdoc.js
var require_nowdoc = __commonJS({
  "node_modules/php-parser/src/ast/nowdoc.js"(exports, module) {
    "use strict";
    var Literal = require_literal();
    var KIND = "nowdoc";
    module.exports = Literal.extends(
      KIND,
      function Nowdoc(value, raw, label, docs, location) {
        Literal.apply(this, [KIND, value, raw, docs, location]);
        this.label = label;
      }
    );
  }
});

// node_modules/php-parser/src/ast/nullkeyword.js
var require_nullkeyword = __commonJS({
  "node_modules/php-parser/src/ast/nullkeyword.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "nullkeyword";
    module.exports = Node.extends(KIND, function NullKeyword(raw, docs, location) {
      Node.apply(this, [KIND, docs, location]);
      this.raw = raw;
    });
  }
});

// node_modules/php-parser/src/ast/nullsafepropertylookup.js
var require_nullsafepropertylookup = __commonJS({
  "node_modules/php-parser/src/ast/nullsafepropertylookup.js"(exports, module) {
    "use strict";
    var Lookup = require_lookup();
    var KIND = "nullsafepropertylookup";
    module.exports = Lookup.extends(
      KIND,
      function NullSafePropertyLookup(what, offset, docs, location) {
        Lookup.apply(this, [KIND, what, offset, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/number.js
var require_number = __commonJS({
  "node_modules/php-parser/src/ast/number.js"(exports, module) {
    "use strict";
    var Literal = require_literal();
    var KIND = "number";
    module.exports = Literal.extends(
      KIND,
      function Number(value, raw, docs, location) {
        Literal.apply(this, [KIND, value, raw, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/offsetlookup.js
var require_offsetlookup = __commonJS({
  "node_modules/php-parser/src/ast/offsetlookup.js"(exports, module) {
    "use strict";
    var Lookup = require_lookup();
    var KIND = "offsetlookup";
    module.exports = Lookup.extends(
      KIND,
      function OffsetLookup(what, offset, docs, location) {
        Lookup.apply(this, [KIND, what, offset, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/parameter.js
var require_parameter = __commonJS({
  "node_modules/php-parser/src/ast/parameter.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "parameter";
    module.exports = Declaration.extends(
      KIND,
      function Parameter(name, type, value, isRef, isVariadic, readonly, nullable, flags, hooks, flagsSet, docs, location) {
        Declaration.apply(this, [KIND, name, docs, location]);
        this.value = value;
        this.type = type;
        this.byref = isRef;
        this.variadic = isVariadic;
        this.readonly = readonly;
        this.nullable = nullable;
        this.flags = flags || 0;
        this.hooks = hooks || [];
        this.flagsSet = flagsSet || 0;
        this.attrGroups = [];
      }
    );
  }
});

// node_modules/php-parser/src/ast/parentreference.js
var require_parentreference = __commonJS({
  "node_modules/php-parser/src/ast/parentreference.js"(exports, module) {
    "use strict";
    var Reference = require_reference();
    var KIND = "parentreference";
    var ParentReference = Reference.extends(
      KIND,
      function ParentReference2(raw, docs, location) {
        Reference.apply(this, [KIND, docs, location]);
        this.raw = raw;
      }
    );
    module.exports = ParentReference;
  }
});

// node_modules/php-parser/src/ast/post.js
var require_post = __commonJS({
  "node_modules/php-parser/src/ast/post.js"(exports, module) {
    "use strict";
    var Operation = require_operation();
    var KIND = "post";
    module.exports = Operation.extends(
      KIND,
      function Post(type, what, docs, location) {
        Operation.apply(this, [KIND, docs, location]);
        this.type = type;
        this.what = what;
      }
    );
  }
});

// node_modules/php-parser/src/ast/pre.js
var require_pre = __commonJS({
  "node_modules/php-parser/src/ast/pre.js"(exports, module) {
    "use strict";
    var Operation = require_operation();
    var KIND = "pre";
    module.exports = Operation.extends(
      KIND,
      function Pre(type, what, docs, location) {
        Operation.apply(this, [KIND, docs, location]);
        this.type = type;
        this.what = what;
      }
    );
  }
});

// node_modules/php-parser/src/ast/print.js
var require_print = __commonJS({
  "node_modules/php-parser/src/ast/print.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "print";
    module.exports = Expression.extends(
      KIND,
      function Print(expression, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.expression = expression;
      }
    );
  }
});

// node_modules/php-parser/src/ast/program.js
var require_program = __commonJS({
  "node_modules/php-parser/src/ast/program.js"(exports, module) {
    "use strict";
    var Block = require_block();
    var KIND = "program";
    module.exports = Block.extends(
      KIND,
      function Program(children, errors, comments, tokens, docs, location) {
        Block.apply(this, [KIND, children, docs, location]);
        this.errors = errors;
        if (comments) {
          this.comments = comments;
        }
        if (tokens) {
          this.tokens = tokens;
        }
      }
    );
  }
});

// node_modules/php-parser/src/ast/property.js
var require_property2 = __commonJS({
  "node_modules/php-parser/src/ast/property.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "property";
    module.exports = Statement.extends(
      KIND,
      function Property(name, value, readonly, nullable, type, attrGroups, hooks, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.name = name;
        this.value = value;
        this.readonly = readonly;
        this.nullable = nullable;
        this.type = type;
        this.attrGroups = attrGroups;
        this.hooks = hooks || [];
      }
    );
  }
});

// node_modules/php-parser/src/ast/propertyhook.js
var require_propertyhook = __commonJS({
  "node_modules/php-parser/src/ast/propertyhook.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "propertyhook";
    module.exports = Node.extends(
      KIND,
      function PropertyHook(name, isFinal, byref, parameter, body, attrGroups, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.name = name;
        this.isFinal = isFinal;
        this.byref = byref;
        this.parameter = parameter;
        this.body = body;
        this.attrGroups = attrGroups || [];
      }
    );
  }
});

// node_modules/php-parser/src/ast/propertylookup.js
var require_propertylookup = __commonJS({
  "node_modules/php-parser/src/ast/propertylookup.js"(exports, module) {
    "use strict";
    var Lookup = require_lookup();
    var KIND = "propertylookup";
    module.exports = Lookup.extends(
      KIND,
      function PropertyLookup(what, offset, docs, location) {
        Lookup.apply(this, [KIND, what, offset, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/propertystatement.js
var require_propertystatement = __commonJS({
  "node_modules/php-parser/src/ast/propertystatement.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "propertystatement";
    var IS_UNDEFINED = "";
    var IS_PUBLIC = "public";
    var IS_PROTECTED = "protected";
    var IS_PRIVATE = "private";
    var VISIBILITY_MAP = [IS_PUBLIC, IS_PROTECTED, IS_PRIVATE];
    var PropertyStatement = Statement.extends(
      KIND,
      function PropertyStatement2(kind, properties, flags, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.properties = properties;
        this.parseFlags(flags);
      }
    );
    PropertyStatement.prototype.parseFlags = function(flags) {
      const [getVis, setVis] = flags[0];
      if (getVis === -1) {
        this.visibility = IS_UNDEFINED;
      } else if (getVis === null) {
        this.visibility = null;
      } else {
        this.visibility = VISIBILITY_MAP[getVis];
      }
      this.isStatic = flags[1] === 1;
      this.isAbstract = flags[2] === 1;
      this.isFinal = flags[2] === 2;
      this.visibilitySet = setVis !== -1 ? VISIBILITY_MAP[setVis] : null;
    };
    module.exports = PropertyStatement;
  }
});

// node_modules/php-parser/src/ast/retif.js
var require_retif = __commonJS({
  "node_modules/php-parser/src/ast/retif.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "retif";
    module.exports = Expression.extends(
      KIND,
      function RetIf(test, trueExpr, falseExpr, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.test = test;
        this.trueExpr = trueExpr;
        this.falseExpr = falseExpr;
      }
    );
  }
});

// node_modules/php-parser/src/ast/return.js
var require_return = __commonJS({
  "node_modules/php-parser/src/ast/return.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "return";
    module.exports = Statement.extends(KIND, function Return(expr, docs, location) {
      Statement.apply(this, [KIND, docs, location]);
      this.expr = expr;
    });
  }
});

// node_modules/php-parser/src/ast/selfreference.js
var require_selfreference = __commonJS({
  "node_modules/php-parser/src/ast/selfreference.js"(exports, module) {
    "use strict";
    var Reference = require_reference();
    var KIND = "selfreference";
    var SelfReference = Reference.extends(
      KIND,
      function SelfReference2(raw, docs, location) {
        Reference.apply(this, [KIND, docs, location]);
        this.raw = raw;
      }
    );
    module.exports = SelfReference;
  }
});

// node_modules/php-parser/src/ast/silent.js
var require_silent = __commonJS({
  "node_modules/php-parser/src/ast/silent.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "silent";
    module.exports = Expression.extends(
      KIND,
      function Silent(expr, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.expr = expr;
      }
    );
  }
});

// node_modules/php-parser/src/ast/static.js
var require_static = __commonJS({
  "node_modules/php-parser/src/ast/static.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "static";
    module.exports = Statement.extends(
      KIND,
      function Static(variables, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.variables = variables;
      }
    );
  }
});

// node_modules/php-parser/src/ast/staticvariable.js
var require_staticvariable = __commonJS({
  "node_modules/php-parser/src/ast/staticvariable.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "staticvariable";
    module.exports = Node.extends(
      KIND,
      function StaticVariable(variable, defaultValue, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.variable = variable;
        this.defaultValue = defaultValue;
      }
    );
  }
});

// node_modules/php-parser/src/ast/staticlookup.js
var require_staticlookup = __commonJS({
  "node_modules/php-parser/src/ast/staticlookup.js"(exports, module) {
    "use strict";
    var Lookup = require_lookup();
    var KIND = "staticlookup";
    module.exports = Lookup.extends(
      KIND,
      function StaticLookup(what, offset, docs, location) {
        Lookup.apply(this, [KIND, what, offset, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/staticreference.js
var require_staticreference = __commonJS({
  "node_modules/php-parser/src/ast/staticreference.js"(exports, module) {
    "use strict";
    var Reference = require_reference();
    var KIND = "staticreference";
    var StaticReference = Reference.extends(
      KIND,
      function StaticReference2(raw, docs, location) {
        Reference.apply(this, [KIND, docs, location]);
        this.raw = raw;
      }
    );
    module.exports = StaticReference;
  }
});

// node_modules/php-parser/src/ast/string.js
var require_string = __commonJS({
  "node_modules/php-parser/src/ast/string.js"(exports, module) {
    "use strict";
    var Literal = require_literal();
    var KIND = "string";
    module.exports = Literal.extends(
      KIND,
      function String2(isDoubleQuote, value, unicode, raw, docs, location) {
        Literal.apply(this, [KIND, value, raw, docs, location]);
        this.unicode = unicode;
        this.isDoubleQuote = isDoubleQuote;
      }
    );
  }
});

// node_modules/php-parser/src/ast/switch.js
var require_switch2 = __commonJS({
  "node_modules/php-parser/src/ast/switch.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "switch";
    module.exports = Statement.extends(
      KIND,
      function Switch(test, body, shortForm, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.test = test;
        this.body = body;
        this.shortForm = shortForm;
      }
    );
  }
});

// node_modules/php-parser/src/ast/throw.js
var require_throw = __commonJS({
  "node_modules/php-parser/src/ast/throw.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "throw";
    module.exports = Statement.extends(KIND, function Throw(what, docs, location) {
      Statement.apply(this, [KIND, docs, location]);
      this.what = what;
    });
  }
});

// node_modules/php-parser/src/ast/trait.js
var require_trait = __commonJS({
  "node_modules/php-parser/src/ast/trait.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "trait";
    module.exports = Declaration.extends(
      KIND,
      function Trait(name, body, docs, location) {
        Declaration.apply(this, [KIND, name, docs, location]);
        this.body = body;
      }
    );
  }
});

// node_modules/php-parser/src/ast/traitalias.js
var require_traitalias = __commonJS({
  "node_modules/php-parser/src/ast/traitalias.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "traitalias";
    var IS_UNDEFINED = "";
    var IS_PUBLIC = "public";
    var IS_PROTECTED = "protected";
    var IS_PRIVATE = "private";
    module.exports = Node.extends(
      KIND,
      function TraitAlias(trait, method, as, flags, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.trait = trait;
        this.method = method;
        this.as = as;
        this.visibility = IS_UNDEFINED;
        if (flags) {
          const getVis = flags[0][0];
          if (getVis === 0) {
            this.visibility = IS_PUBLIC;
          } else if (getVis === 1) {
            this.visibility = IS_PROTECTED;
          } else if (getVis === 2) {
            this.visibility = IS_PRIVATE;
          }
        }
      }
    );
  }
});

// node_modules/php-parser/src/ast/traitprecedence.js
var require_traitprecedence = __commonJS({
  "node_modules/php-parser/src/ast/traitprecedence.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "traitprecedence";
    module.exports = Node.extends(
      KIND,
      function TraitPrecedence(trait, method, instead, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.trait = trait;
        this.method = method;
        this.instead = instead;
      }
    );
  }
});

// node_modules/php-parser/src/ast/traituse.js
var require_traituse = __commonJS({
  "node_modules/php-parser/src/ast/traituse.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "traituse";
    module.exports = Node.extends(
      KIND,
      function TraitUse(traits, adaptations, docs, location) {
        Node.apply(this, [KIND, docs, location]);
        this.traits = traits;
        this.adaptations = adaptations;
      }
    );
  }
});

// node_modules/php-parser/src/ast/try.js
var require_try2 = __commonJS({
  "node_modules/php-parser/src/ast/try.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "try";
    module.exports = Statement.extends(
      KIND,
      function Try(body, catches, always, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.body = body;
        this.catches = catches;
        this.always = always;
      }
    );
  }
});

// node_modules/php-parser/src/ast/typereference.js
var require_typereference = __commonJS({
  "node_modules/php-parser/src/ast/typereference.js"(exports, module) {
    "use strict";
    var Reference = require_reference();
    var KIND = "typereference";
    var TypeReference = Reference.extends(
      KIND,
      function TypeReference2(name, raw, docs, location) {
        Reference.apply(this, [KIND, docs, location]);
        this.name = name;
        this.raw = raw;
      }
    );
    TypeReference.types = [
      "int",
      "float",
      "string",
      "bool",
      "object",
      "array",
      "callable",
      "iterable",
      "void",
      "static",
      "null",
      "never",
      "mixed",
      "true",
      "false"
    ];
    module.exports = TypeReference;
  }
});

// node_modules/php-parser/src/ast/unary.js
var require_unary = __commonJS({
  "node_modules/php-parser/src/ast/unary.js"(exports, module) {
    "use strict";
    var Operation = require_operation();
    var KIND = "unary";
    module.exports = Operation.extends(
      KIND,
      function Unary(type, what, docs, location) {
        Operation.apply(this, [KIND, docs, location]);
        this.type = type;
        this.what = what;
      }
    );
  }
});

// node_modules/php-parser/src/ast/uniontype.js
var require_uniontype = __commonJS({
  "node_modules/php-parser/src/ast/uniontype.js"(exports, module) {
    "use strict";
    var Declaration = require_declaration();
    var KIND = "uniontype";
    module.exports = Declaration.extends(
      KIND,
      function UnionType(types, docs, location) {
        Declaration.apply(this, [KIND, null, docs, location]);
        this.types = types;
      }
    );
  }
});

// node_modules/php-parser/src/ast/unset.js
var require_unset = __commonJS({
  "node_modules/php-parser/src/ast/unset.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "unset";
    module.exports = Statement.extends(
      KIND,
      function Unset(variables, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.variables = variables;
      }
    );
  }
});

// node_modules/php-parser/src/ast/usegroup.js
var require_usegroup = __commonJS({
  "node_modules/php-parser/src/ast/usegroup.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "usegroup";
    module.exports = Statement.extends(
      KIND,
      function UseGroup(name, type, items, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.name = name;
        this.type = type;
        this.items = items;
      }
    );
  }
});

// node_modules/php-parser/src/ast/useitem.js
var require_useitem = __commonJS({
  "node_modules/php-parser/src/ast/useitem.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "useitem";
    var UseItem = Statement.extends(
      KIND,
      function UseItem2(name, alias, type, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.name = name;
        this.alias = alias;
        this.type = type;
      }
    );
    UseItem.TYPE_CONST = "const";
    UseItem.TYPE_FUNCTION = "function";
    module.exports = UseItem;
  }
});

// node_modules/php-parser/src/ast/variable.js
var require_variable2 = __commonJS({
  "node_modules/php-parser/src/ast/variable.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "variable";
    module.exports = Expression.extends(
      KIND,
      function Variable(name, curly, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.name = name;
        this.curly = curly || false;
      }
    );
  }
});

// node_modules/php-parser/src/ast/variadic.js
var require_variadic = __commonJS({
  "node_modules/php-parser/src/ast/variadic.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "variadic";
    module.exports = Expression.extends(
      KIND,
      function variadic(what, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.what = what;
      }
    );
  }
});

// node_modules/php-parser/src/ast/variadicplaceholder.js
var require_variadicplaceholder = __commonJS({
  "node_modules/php-parser/src/ast/variadicplaceholder.js"(exports, module) {
    "use strict";
    var Node = require_node();
    var KIND = "variadicplaceholder";
    module.exports = Node.extends(
      KIND,
      function VariadicPlaceholder(docs, location) {
        Node.apply(this, [KIND, docs, location]);
      }
    );
  }
});

// node_modules/php-parser/src/ast/while.js
var require_while = __commonJS({
  "node_modules/php-parser/src/ast/while.js"(exports, module) {
    "use strict";
    var Statement = require_statement2();
    var KIND = "while";
    module.exports = Statement.extends(
      KIND,
      function While(test, body, shortForm, docs, location) {
        Statement.apply(this, [KIND, docs, location]);
        this.test = test;
        this.body = body;
        this.shortForm = shortForm;
      }
    );
  }
});

// node_modules/php-parser/src/ast/yield.js
var require_yield = __commonJS({
  "node_modules/php-parser/src/ast/yield.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "yield";
    module.exports = Expression.extends(
      KIND,
      function Yield(value, key, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.value = value;
        this.key = key;
      }
    );
  }
});

// node_modules/php-parser/src/ast/yieldfrom.js
var require_yieldfrom = __commonJS({
  "node_modules/php-parser/src/ast/yieldfrom.js"(exports, module) {
    "use strict";
    var Expression = require_expression();
    var KIND = "yieldfrom";
    module.exports = Expression.extends(
      KIND,
      function YieldFrom(value, docs, location) {
        Expression.apply(this, [KIND, docs, location]);
        this.value = value;
      }
    );
  }
});

// node_modules/php-parser/src/ast.js
var require_ast = __commonJS({
  "node_modules/php-parser/src/ast.js"(exports, module) {
    "use strict";
    var Location = require_location();
    var Position = require_position();
    var AST = function(withPositions, withSource) {
      this.withPositions = withPositions;
      this.withSource = withSource;
    };
    AST.precedence = {};
    [
      ["or"],
      ["xor"],
      ["and"],
      ["="],
      ["?"],
      ["??"],
      ["||"],
      ["&&"],
      ["|"],
      ["^"],
      ["&"],
      [
        "==",
        "!=",
        "===",
        "!==",
        /* '<>', */
        "<=>"
      ],
      ["<", "<=", ">", ">="],
      ["<<", ">>"],
      ["+", "-", "."],
      ["*", "/", "%"],
      ["!"],
      ["instanceof"],
      ["u-", "u+", "u~"],
      ["cast", "silent"],
      ["**"]
      // TODO: [ (array)
      // TODO: new
    ].forEach(function(list, index) {
      list.forEach(function(operator) {
        AST.precedence[operator] = index + 1;
      });
    });
    AST.prototype.isRightAssociative = function(operator) {
      return operator === "**" || operator === "??";
    };
    AST.prototype.swapLocations = function(target, first, last, parser) {
      if (this.withPositions) {
        if (!target || !target.loc || !first || !first.loc || !last || !last.loc) {
          return;
        }
        target.loc.start = first.loc.start;
        target.loc.end = last.loc.end;
        if (this.withSource) {
          target.loc.source = parser.lexer._input.substring(
            target.loc.start.offset,
            target.loc.end.offset
          );
        }
      }
    };
    AST.prototype.resolveLocations = function(target, first, last, parser) {
      if (this.withPositions) {
        if (!target || !target.loc || !first || !first.loc || !last || !last.loc) {
          return;
        }
        if (target.loc.start.offset > first.loc.start.offset) {
          target.loc.start = first.loc.start;
        }
        if (target.loc.end.offset < last.loc.end.offset) {
          target.loc.end = last.loc.end;
        }
        if (this.withSource) {
          target.loc.source = parser.lexer._input.substring(
            target.loc.start.offset,
            target.loc.end.offset
          );
        }
      }
    };
    AST.prototype.resolvePrecedence = function(result, parser) {
      let buffer, lLevel, rLevel;
      if (result.kind === "call") {
        this.resolveLocations(result, result.what, result, parser);
      } else if (result.kind === "propertylookup" || result.kind === "nullsafepropertylookup" || result.kind === "staticlookup" || result.kind === "offsetlookup" && result.offset) {
        this.resolveLocations(result, result.what, result.offset, parser);
      } else if (result.kind === "bin") {
        if (result.right && !result.right.parenthesizedExpression) {
          if (result.right.kind === "bin") {
            lLevel = AST.precedence[result.type];
            rLevel = AST.precedence[result.right.type];
            if (lLevel && rLevel && rLevel <= lLevel && (result.type !== result.right.type || !this.isRightAssociative(result.type))) {
              buffer = result.right;
              result.right = result.right.left;
              this.swapLocations(result, result.left, result.right, parser);
              buffer.left = this.resolvePrecedence(result, parser);
              this.swapLocations(buffer, buffer.left, buffer.right, parser);
              result = buffer;
            }
          } else if (result.right.kind === "retif") {
            lLevel = AST.precedence[result.type];
            rLevel = AST.precedence["?"];
            if (lLevel && rLevel && rLevel <= lLevel) {
              buffer = result.right;
              result.right = result.right.test;
              this.swapLocations(result, result.left, result.right, parser);
              buffer.test = this.resolvePrecedence(result, parser);
              this.swapLocations(buffer, buffer.test, buffer.falseExpr, parser);
              result = buffer;
            }
          }
        }
      } else if ((result.kind === "silent" || result.kind === "cast") && result.expr && !result.expr.parenthesizedExpression) {
        if (result.expr.kind === "bin") {
          buffer = result.expr;
          result.expr = result.expr.left;
          this.swapLocations(result, result, result.expr, parser);
          buffer.left = this.resolvePrecedence(result, parser);
          this.swapLocations(buffer, buffer.left, buffer.right, parser);
          result = buffer;
        } else if (result.expr.kind === "retif") {
          buffer = result.expr;
          result.expr = result.expr.test;
          this.swapLocations(result, result, result.expr, parser);
          buffer.test = this.resolvePrecedence(result, parser);
          this.swapLocations(buffer, buffer.test, buffer.falseExpr, parser);
          result = buffer;
        }
      } else if (result.kind === "unary") {
        if (result.what && !result.what.parenthesizedExpression) {
          if (result.what.kind === "bin") {
            lLevel = AST.precedence["u" + result.type] || AST.precedence[result.type];
            rLevel = AST.precedence[result.what.type];
            if (lLevel && rLevel && rLevel < lLevel) {
              buffer = result.what;
              result.what = result.what.left;
              this.swapLocations(result, result, result.what, parser);
              buffer.left = this.resolvePrecedence(result, parser);
              this.swapLocations(buffer, buffer.left, buffer.right, parser);
              result = buffer;
            }
          } else if (result.what.kind === "retif") {
            buffer = result.what;
            result.what = result.what.test;
            this.swapLocations(result, result, result.what, parser);
            buffer.test = this.resolvePrecedence(result, parser);
            this.swapLocations(buffer, buffer.test, buffer.falseExpr, parser);
            result = buffer;
          }
        }
      } else if (result.kind === "retif") {
        if (result.falseExpr && result.falseExpr.kind === "retif" && !result.falseExpr.parenthesizedExpression) {
          buffer = result.falseExpr;
          result.falseExpr = buffer.test;
          this.swapLocations(result, result.test, result.falseExpr, parser);
          buffer.test = this.resolvePrecedence(result, parser);
          this.swapLocations(buffer, buffer.test, buffer.falseExpr, parser);
          result = buffer;
        }
      } else if (result.kind === "assign") {
        if (result.right && result.right.kind === "bin" && !result.right.parenthesizedExpression) {
          lLevel = AST.precedence["="];
          rLevel = AST.precedence[result.right.type];
          if (lLevel && rLevel && rLevel < lLevel) {
            buffer = result.right;
            result.right = result.right.left;
            buffer.left = result;
            this.swapLocations(buffer, buffer.left, result.right, parser);
            result = buffer;
          }
        }
      } else if (result.kind === "expressionstatement") {
        this.swapLocations(result, result.expression, result, parser);
      }
      return result;
    };
    AST.prototype.prepare = function(kind, docs, parser) {
      let start = null;
      if (this.withPositions || this.withSource) {
        start = parser.position();
      }
      const self = this;
      const result = function() {
        const args = Array.prototype.slice.call(arguments);
        args.push(docs);
        if (self.withPositions || self.withSource) {
          let nodeStart = start;
          let nodeEnd = new Position(
            parser.prev[0],
            parser.prev[1],
            parser.prev[2]
          );
          if (nodeStart.offset > nodeEnd.offset) {
            const tmp = nodeStart;
            nodeStart = nodeEnd;
            nodeEnd = tmp;
          }
          let src = null;
          if (self.withSource) {
            src = parser.lexer._input.substring(nodeStart.offset, nodeEnd.offset);
          }
          const location = new Location(src, nodeStart, nodeEnd);
          args.push(location);
        }
        if (!kind) {
          kind = args.shift();
        }
        const node = self[kind];
        if (typeof node !== "function") {
          throw new Error('Undefined node "' + kind + '"');
        }
        const astNode = Object.create(node.prototype);
        node.apply(astNode, args);
        result.instance = astNode;
        if (result.trailingComments) {
          astNode.trailingComments = result.trailingComments;
        }
        if (typeof result.postBuild === "function") {
          result.postBuild(astNode);
        }
        if (parser.debug) {
          delete self.stack[result.stackUid];
        }
        return self.resolvePrecedence(astNode, parser);
      };
      if (parser.debug) {
        if (!this.stack) {
          this.stack = {};
          this.stackUid = 1;
        }
        this.stack[++this.stackUid] = {
          position: start,
          stack: new Error().stack.split("\n").slice(3, 5)
        };
        result.stackUid = this.stackUid;
      }
      result.setTrailingComments = function(docs2) {
        if (result.instance) {
          result.instance.setTrailingComments(docs2);
        } else {
          result.trailingComments = docs2;
        }
      };
      result.destroy = function(target) {
        if (docs) {
          if (target) {
            if (!target.leadingComments) {
              target.leadingComments = docs;
            } else {
              target.leadingComments = docs.concat(target.leadingComments);
            }
          } else {
            parser._docIndex = parser._docs.length - docs.length;
          }
        }
        if (parser.debug) {
          delete self.stack[result.stackUid];
        }
      };
      return result;
    };
    AST.prototype.checkNodes = function() {
      const errors = [];
      for (const k in this.stack) {
        if (Object.prototype.hasOwnProperty.call(this.stack, k)) {
          this.stack[k].key = k;
          errors.push(this.stack[k]);
        }
      }
      this.stack = {};
      return errors;
    };
    [
      require_array2(),
      require_arrowfunc(),
      require_assign(),
      require_assignref(),
      require_attribute2(),
      require_attrgroup(),
      require_bin(),
      require_block(),
      require_boolean(),
      require_break(),
      require_byref(),
      require_call(),
      require_case(),
      require_cast(),
      require_catch(),
      require_class2(),
      require_classconstant(),
      require_clone(),
      require_closure(),
      require_comment2(),
      require_commentblock(),
      require_commentline(),
      require_constant(),
      require_constantstatement(),
      require_continue(),
      require_declaration(),
      require_declare(),
      require_declaredirective(),
      require_do(),
      require_echo(),
      require_empty(),
      require_encapsed(),
      require_encapsedpart(),
      require_entry(),
      require_enum2(),
      require_enumcase(),
      require_error(),
      require_eval(),
      require_exit(),
      require_expression(),
      require_expressionstatement(),
      require_for(),
      require_foreach(),
      require_function2(),
      require_global(),
      require_goto(),
      require_halt(),
      require_identifier(),
      require_if2(),
      require_include(),
      require_inline(),
      require_interface(),
      require_intersectiontype(),
      require_isset(),
      require_label(),
      require_list(),
      require_literal(),
      require_lookup(),
      require_magic(),
      require_match(),
      require_matcharm(),
      require_method(),
      require_name(),
      require_namespace2(),
      require_namedargument(),
      require_new(),
      require_node(),
      require_noop(),
      require_nowdoc(),
      require_nullkeyword(),
      require_nullsafepropertylookup(),
      require_number(),
      require_offsetlookup(),
      require_operation(),
      require_parameter(),
      require_parentreference(),
      require_post(),
      require_pre(),
      require_print(),
      require_program(),
      require_property2(),
      require_propertyhook(),
      require_propertylookup(),
      require_propertystatement(),
      require_reference(),
      require_retif(),
      require_return(),
      require_selfreference(),
      require_silent(),
      require_statement2(),
      require_static(),
      require_staticvariable(),
      require_staticlookup(),
      require_staticreference(),
      require_string(),
      require_switch2(),
      require_throw(),
      require_trait(),
      require_traitalias(),
      require_traitprecedence(),
      require_traituse(),
      require_try2(),
      require_typereference(),
      require_unary(),
      require_uniontype(),
      require_unset(),
      require_usegroup(),
      require_useitem(),
      require_variable2(),
      require_variadic(),
      require_variadicplaceholder(),
      require_while(),
      require_yield(),
      require_yieldfrom()
    ].forEach(function(ctor) {
      AST.prototype[ctor.kind] = ctor;
    });
    module.exports = AST;
  }
});

// node_modules/php-parser/src/index.js
var require_src = __commonJS({
  "node_modules/php-parser/src/index.js"(exports, module) {
    "use strict";
    var lexer = require_lexer();
    var parser = require_parser();
    var tokens = require_tokens2();
    var AST = require_ast();
    function combine(src, to) {
      const keys = Object.keys(src);
      let i = keys.length;
      while (i--) {
        const k = keys[i];
        if (k === "__proto__" || k === "constructor" || k === "prototype") {
          continue;
        }
        const val = src[k];
        if (val === null) {
          delete to[k];
        } else if (typeof val === "function") {
          to[k] = val.bind(to);
        } else if (Array.isArray(val)) {
          to[k] = Array.isArray(to[k]) ? to[k].concat(val) : val;
        } else if (typeof val === "object") {
          to[k] = typeof to[k] === "object" ? combine(val, to[k]) : val;
        } else {
          to[k] = val;
        }
      }
      return to;
    }
    var Engine = function(options) {
      if (typeof this === "function") {
        return new this(options);
      }
      this.tokens = tokens;
      this.lexer = new lexer(this);
      this.ast = new AST();
      this.parser = new parser(this.lexer, this.ast);
      if (options && typeof options === "object") {
        if (options.parser) {
          if (!options.lexer) {
            options.lexer = {};
          }
          if (options.parser.version) {
            if (typeof options.parser.version === "string") {
              let version = options.parser.version.split(".");
              version = parseInt(version[0]) * 100 + parseInt(version[1]);
              if (isNaN(version)) {
                throw new Error("Bad version number : " + options.parser.version);
              } else {
                options.parser.version = version;
              }
            } else if (typeof options.parser.version !== "number") {
              throw new Error("Expecting a number for version");
            }
            if (options.parser.version < 500 || options.parser.version > 900) {
              throw new Error("Can only handle versions between 5.x to 8.x");
            }
          }
        }
        combine(options, this);
        this.lexer.version = this.parser.version;
      }
    };
    var getStringBuffer = function(buffer) {
      return typeof buffer.write === "function" ? buffer.toString() : buffer;
    };
    Engine.create = function(options) {
      return new Engine(options);
    };
    Engine.parseEval = function(buffer, options) {
      const self = new Engine(options);
      return self.parseEval(buffer);
    };
    Engine.prototype.parseEval = function(buffer) {
      this.lexer.mode_eval = true;
      this.lexer.all_tokens = false;
      buffer = getStringBuffer(buffer);
      return this.parser.parse(buffer, "eval");
    };
    Engine.parseCode = function(buffer, filename, options) {
      if (typeof filename === "object" && !options) {
        options = filename;
        filename = "unknown";
      }
      const self = new Engine(options);
      return self.parseCode(buffer, filename);
    };
    Engine.prototype.parseCode = function(buffer, filename) {
      this.lexer.mode_eval = false;
      this.lexer.all_tokens = false;
      buffer = getStringBuffer(buffer);
      return this.parser.parse(buffer, filename);
    };
    Engine.tokenGetAll = function(buffer, options) {
      const self = new Engine(options);
      return self.tokenGetAll(buffer);
    };
    Engine.prototype.tokenGetAll = function(buffer) {
      this.lexer.mode_eval = false;
      this.lexer.all_tokens = true;
      buffer = getStringBuffer(buffer);
      const EOF = this.lexer.EOF;
      const names = this.tokens.values;
      this.lexer.setInput(buffer);
      let token = this.lexer.lex() || EOF;
      const result = [];
      while (token != EOF) {
        let entry = this.lexer.yytext;
        if (Object.prototype.hasOwnProperty.call(names, token)) {
          entry = [names[token], entry, this.lexer.yylloc.first_line];
        }
        result.push(entry);
        token = this.lexer.lex() || EOF;
      }
      return result;
    };
    module.exports = Engine;
    module.exports.tokens = tokens;
    module.exports.lexer = lexer;
    module.exports.AST = AST;
    module.exports.parser = parser;
    module.exports.combine = combine;
    module.exports.Engine = Engine;
    module.exports.default = Engine;
  }
});

// node_modules/@prettier/plugin-php/src/index.mjs
init_prettier();

// node_modules/linguist-languages/data/PHP.js
var PHP_default = {
  name: "PHP",
  type: "programming",
  aceMode: "php",
  extensions: [
    ".php",
    ".aw",
    ".ctp",
    ".fcgi",
    ".inc",
    ".php3",
    ".php4",
    ".php5",
    ".phps",
    ".phpt"
  ],
  filenames: [".php", ".php_cs", ".php_cs.dist", "Phakefile"],
  languageId: 272,
  tmScope: "text.html.php",
  aliases: ["inc"],
  codemirrorMode: "php",
  codemirrorMimeType: "application/x-httpd-php",
  color: "#4F5D95",
  interpreters: ["php"]
};

// node_modules/linguist-languages/data/HTML_2b_PHP.js
var HTML_2b_PHP_default = {
  name: "HTML+PHP",
  type: "markup",
  aceMode: "php",
  extensions: [".phtml"],
  languageId: 151,
  tmScope: "text.html.php",
  codemirrorMode: "php",
  codemirrorMimeType: "application/x-httpd-php",
  color: "#4f5d95",
  group: "HTML"
};

// node_modules/@prettier/plugin-php/src/parser.mjs
var import_php_parser = __toESM(require_src(), 1);

// node_modules/@prettier/plugin-php/src/options.mjs
import fs from "fs";
import path from "path";
var CATEGORY_PHP = "PHP";
var SUPPORTED_PHP_VERSIONS = [
  5,
  5.1,
  5.2,
  5.3,
  5.4,
  5.5,
  5.6,
  7,
  7.1,
  7.2,
  7.3,
  7.4,
  8,
  8.1,
  8.2,
  8.3,
  8.4,
  8.5
];
var LATEST_SUPPORTED_PHP_VERSION = Math.max(...SUPPORTED_PHP_VERSIONS);
var getComposerError = "";
function getComposerPhpVersion() {
  const currentDir = process.cwd();
  let composerPath = null;
  const directComposerPath = path.join(currentDir, "composer.json");
  if (fs.existsSync(directComposerPath)) {
    composerPath = directComposerPath;
  }
  if (!composerPath) {
    let searchDir = path.dirname(currentDir);
    while (searchDir !== path.parse(searchDir).root) {
      const potentialComposerPath = path.join(searchDir, "composer.json");
      if (fs.existsSync(potentialComposerPath)) {
        composerPath = potentialComposerPath;
        break;
      }
      searchDir = path.dirname(searchDir);
    }
  }
  if (composerPath) {
    try {
      const fileContent = fs.readFileSync(composerPath, "utf8");
      const composerJson = JSON.parse(fileContent);
      if (composerJson.require && composerJson.require.php) {
        const wildcardMatch = composerJson.require.php.match(
          /^(?:[^0-9]*)?([0-9]+)\.\*/
        );
        if (wildcardMatch) {
          return parseFloat(`${wildcardMatch[1]}.0`);
        }
        const versionMatch = composerJson.require.php.match(
          /^(?:[^0-9]*)?([0-9]+)\.([0-9]+)/
        );
        if (versionMatch) {
          return parseFloat(`${versionMatch[1]}.${versionMatch[2]}`);
        } else {
          getComposerError = `Could not decode PHP version (${composerJson.require.php}})`;
          return null;
        }
      }
    } catch (e) {
      getComposerError = `Error reading composer.json: ${e.message}`;
    }
  } else {
    getComposerError = "Could not find composer.json";
  }
  return null;
}
function resolvePhpVersion(options) {
  if (!options) {
    return;
  }
  if (options.phpVersion === "auto") {
    options.phpVersion = getComposerPhpVersion() ?? LATEST_SUPPORTED_PHP_VERSION;
  } else if (options.phpVersion === "composer") {
    const v = getComposerPhpVersion();
    if (v === null) {
      throw new Error(
        `Could not determine PHP version from composer; ${getComposerError}`
      );
    }
    options.phpVersion = v;
  } else {
    options.phpVersion = parseFloat(options.phpVersion);
  }
}
var options_default = {
  phpVersion: {
    since: "0.13.0",
    category: CATEGORY_PHP,
    type: "choice",
    default: "auto",
    description: "Minimum target PHP version.",
    choices: [
      ...SUPPORTED_PHP_VERSIONS.map((v) => ({ value: v.toFixed(1) })),
      {
        value: "composer",
        description: "Use the PHP version defined in composer.json"
      },
      {
        value: "auto",
        description: `Try composer.json, else latest PHP Version (${LATEST_SUPPORTED_PHP_VERSION})`
      }
    ]
  },
  trailingCommaPHP: {
    since: "0.0.0",
    category: CATEGORY_PHP,
    type: "boolean",
    default: true,
    description: "Print trailing commas wherever possible when multi-line."
  },
  braceStyle: {
    since: "0.10.0",
    category: CATEGORY_PHP,
    type: "choice",
    default: "per-cs",
    description: "Print one space or newline for code blocks (classes and functions).",
    choices: [
      { value: "psr-2", description: "(deprecated) Use per-cs" },
      { value: "per-cs", description: "Use the PER Coding Style brace style." },
      { value: "1tbs", description: "Use 1tbs brace style." }
    ]
  },
  singleQuote: {
    since: "0.0.0",
    category: CATEGORY_PHP,
    type: "boolean",
    default: false,
    description: "Use single quotes instead of double quotes."
  }
};

// node_modules/@prettier/plugin-php/src/parser.mjs
function parse(text, opts) {
  const inMarkdown = opts && opts.parentParser === "markdown";
  if (!text && inMarkdown) {
    return "";
  }
  resolvePhpVersion(opts);
  text = text.replace(/\?>\n<\?/g, "?>\n___PSEUDO_INLINE_PLACEHOLDER___<?");
  const parser = new import_php_parser.default({
    parser: {
      extractDoc: true,
      version: `${LATEST_SUPPORTED_PHP_VERSION}`
    },
    ast: {
      withPositions: true,
      withSource: true
    }
  });
  const hasOpenPHPTag = text.indexOf("<?php") !== -1;
  const parseAsEval = inMarkdown && !hasOpenPHPTag;
  let ast;
  try {
    ast = parseAsEval ? parser.parseEval(text) : parser.parseCode(text);
  } catch (err) {
    if (err instanceof SyntaxError && "lineNumber" in err) {
      err.loc = {
        start: {
          line: err.lineNumber,
          column: err.columnNumber
        }
      };
      delete err.lineNumber;
      delete err.columnNumber;
    }
    throw err;
  }
  ast.extra = {
    parseAsEval
  };
  ast.comments.forEach((comment) => {
    if (comment.value[comment.value.length - 1] === "\n") {
      comment.value = comment.value.slice(0, -1);
      comment.loc.end.offset = comment.loc.end.offset - 1;
    }
  });
  return ast;
}
var parser_default = parse;

// node_modules/@prettier/plugin-php/src/printer.mjs
init_prettier();

// node_modules/@prettier/plugin-php/src/comments.mjs
init_prettier();

// node_modules/@prettier/plugin-php/src/util.mjs
init_prettier();

// node_modules/@prettier/plugin-php/src/loc.mjs
var loc = (prop) => (node) => node.loc?.[prop]?.offset;
var locStart = loc("start");
var locEnd = loc("end");

// node_modules/@prettier/plugin-php/src/util.mjs
var { hasNewline, skipEverythingButNewLine, skipNewline } = public_exports;
function printNumber(rawNumber) {
  return rawNumber.toLowerCase().replace(/^([+-]?[\d.]+e)(?:\+|(-))?0*(\d)/, "$1$2$3").replace(/^([+-]?[\d.]+)e[+-]?0+$/, "$1").replace(/^([+-])?\./, "$10.").replace(/(\.\d+?)0+(?=e|$)/, "$1").replace(/\.(?=e)/, "");
}
var PRECEDENCE = new Map(
  [
    ["or"],
    ["xor"],
    ["and"],
    [
      "=",
      "+=",
      "-=",
      "*=",
      "**=",
      "/=",
      ".=",
      "%=",
      "&=",
      "|=",
      "^=",
      "<<=",
      ">>="
    ],
    ["|>"],
    ["??"],
    ["||"],
    ["&&"],
    ["|"],
    ["^"],
    ["&"],
    ["==", "===", "!=", "!==", "<>", "<=>"],
    ["<", ">", "<=", ">="],
    [">>", "<<"],
    ["+", "-", "."],
    ["*", "/", "%"],
    ["!"],
    ["instanceof"],
    ["++", "--", "~"],
    ["**"]
  ].flatMap(
    (operators, index) => operators.map((operator) => [operator, index])
  )
);
function getPrecedence(operator) {
  return PRECEDENCE.get(operator);
}
var equalityOperators = ["==", "!=", "===", "!==", "<>", "<=>"];
var multiplicativeOperators = ["*", "/", "%"];
var bitshiftOperators = [">>", "<<"];
function isBitwiseOperator(operator) {
  return bitshiftOperators.includes(operator) || operator === "|" || operator === "^" || operator === "&";
}
function shouldFlatten(parentOp, nodeOp) {
  if (getPrecedence(nodeOp) !== getPrecedence(parentOp)) {
    return false;
  }
  if (parentOp === "**") {
    return false;
  }
  if (equalityOperators.includes(parentOp) && equalityOperators.includes(nodeOp)) {
    return false;
  }
  if (nodeOp === "%" && multiplicativeOperators.includes(parentOp) || parentOp === "%" && multiplicativeOperators.includes(nodeOp)) {
    return false;
  }
  if (nodeOp !== parentOp && multiplicativeOperators.includes(nodeOp) && multiplicativeOperators.includes(parentOp)) {
    return false;
  }
  if (bitshiftOperators.includes(parentOp) && bitshiftOperators.includes(nodeOp)) {
    return false;
  }
  return true;
}
function nodeHasStatement(node) {
  return [
    "block",
    "program",
    "namespace",
    "class",
    "enum",
    "interface",
    "trait",
    "traituse",
    "declare"
  ].includes(node.kind);
}
function getBodyFirstChild({ body }) {
  if (!body) {
    return null;
  }
  if (body.kind === "block") {
    body = body.children;
  }
  return body[0];
}
function getNodeListProperty(node) {
  const body = node.children || node.body || node.adaptations;
  return Array.isArray(body) ? body : null;
}
function getLast(arr) {
  if (arr.length > 0) {
    return arr[arr.length - 1];
  }
  return null;
}
function getPenultimate(arr) {
  if (arr.length > 1) {
    return arr[arr.length - 2];
  }
  return null;
}
function isFirstChildrenInlineNode(path2) {
  const { node } = path2;
  if (node.kind === "program") {
    const children = getNodeListProperty(node);
    if (!children || children.length === 0) {
      return false;
    }
    return children[0].kind === "inline";
  }
  if (node.kind === "switch") {
    if (!node.body) {
      return false;
    }
    const children = getNodeListProperty(node.body);
    if (children.length === 0) {
      return false;
    }
    const [firstCase] = children;
    if (!firstCase.body) {
      return false;
    }
    const firstCaseChildren = getNodeListProperty(firstCase.body);
    if (firstCaseChildren.length === 0) {
      return false;
    }
    return firstCaseChildren[0].kind === "inline";
  }
  const firstChild = getBodyFirstChild(node);
  if (!firstChild) {
    return false;
  }
  return firstChild.kind === "inline";
}
function isDocNode(node) {
  return node.kind === "nowdoc" || node.kind === "encapsed" && node.type === "heredoc";
}
function docShouldHaveTrailingNewline(path2, recurse = 0) {
  const node = path2.getNode(recurse);
  const parent = path2.getNode(recurse + 1);
  const parentParent = path2.getNode(recurse + 2);
  if (!parent) {
    return false;
  }
  if (parentParent && ["call", "new", "echo"].includes(parentParent.kind) && !["call", "array"].includes(parent.kind) || parent.kind === "parameter") {
    const lastIndex = parentParent.arguments.length - 1;
    const index = parentParent.arguments.indexOf(parent);
    return index !== lastIndex;
  }
  if (parentParent && parentParent.kind === "for") {
    const initIndex = parentParent.init.indexOf(parent);
    if (initIndex !== -1) {
      return initIndex !== parentParent.init.length - 1;
    }
    const testIndex = parentParent.test.indexOf(parent);
    if (testIndex !== -1) {
      return testIndex !== parentParent.test.length - 1;
    }
    const incrementIndex = parentParent.increment.indexOf(parent);
    if (incrementIndex !== -1) {
      return incrementIndex !== parentParent.increment.length - 1;
    }
  }
  if (parent.kind === "bin") {
    return parent.left === node || docShouldHaveTrailingNewline(path2, recurse + 1);
  }
  if (parent.kind === "case" && parent.test === node) {
    return true;
  }
  if (parent.kind === "staticvariable") {
    const lastIndex = parentParent.variables.length - 1;
    const index = parentParent.variables.indexOf(parent);
    return index !== lastIndex;
  }
  if (parent.kind === "entry") {
    if (parent.key === node) {
      return true;
    }
    const lastIndex = parentParent.items.length - 1;
    const index = parentParent.items.indexOf(parent);
    return index !== lastIndex;
  }
  if (["call", "new"].includes(parent.kind)) {
    const lastIndex = parent.arguments.length - 1;
    const index = parent.arguments.indexOf(node);
    return index !== lastIndex;
  }
  if (parent.kind === "echo") {
    const lastIndex = parent.expressions.length - 1;
    const index = parent.expressions.indexOf(node);
    return index !== lastIndex;
  }
  if (parent.kind === "array") {
    const lastIndex = parent.items.length - 1;
    const index = parent.items.indexOf(node);
    return index !== lastIndex;
  }
  if (parent.kind === "retif") {
    return docShouldHaveTrailingNewline(path2, recurse + 1);
  }
  return false;
}
function lineShouldEndWithSemicolon(path2) {
  const { node, parent: parentNode } = path2;
  if (!parentNode) {
    return false;
  }
  if (["for", "foreach", "while", "do", "if", "switch"].includes(
    parentNode.kind
  ) && node.kind !== "block" && node.kind !== "if" && (parentNode.body === node || parentNode.alternate === node)) {
    return true;
  }
  if (!nodeHasStatement(parentNode)) {
    return false;
  }
  if (node.kind === "echo" && node.shortForm) {
    return false;
  }
  if (node.kind === "traituse") {
    return !node.adaptations;
  }
  if (node.kind === "method" && node.isAbstract) {
    return true;
  }
  if (node.kind === "propertystatement" && node.properties.some((property) => property.hooks?.length > 0)) {
    return false;
  }
  if (node.kind === "method") {
    const { parent } = path2;
    if (parent && parent.kind === "interface") {
      return true;
    }
  }
  if (node.kind === "expressionstatement") {
    const expr = node.expression;
    const isPipeChain = expr.kind === "bin" && expr.type === "|>" || expr.kind === "assign" && expr.right.kind === "bin" && expr.right.type === "|>";
    if (isPipeChain) {
      return false;
    }
  }
  return [
    "expressionstatement",
    "do",
    "usegroup",
    "classconstant",
    "propertystatement",
    "traitprecedence",
    "traitalias",
    "goto",
    "constantstatement",
    "enumcase",
    "global",
    "static",
    "echo",
    "unset",
    "return",
    "break",
    "continue",
    "throw"
  ].includes(node.kind);
}
function fileShouldEndWithHardline(path2) {
  const { node } = path2;
  const isProgramNode = node.kind === "program";
  const lastNode = node.children && getLast(node.children);
  if (!isProgramNode) {
    return false;
  }
  if (lastNode && ["halt", "inline"].includes(lastNode.kind)) {
    return false;
  }
  if (lastNode && (lastNode.kind === "declare" || lastNode.kind === "namespace")) {
    const lastNestedNode = lastNode.children.length > 0 && getLast(lastNode.children);
    if (lastNestedNode && ["halt", "inline"].includes(lastNestedNode.kind)) {
      return false;
    }
  }
  return true;
}
function maybeStripLeadingSlashFromUse(name) {
  const nameWithoutLeadingSlash = name.replace(/^\\/, "");
  if (nameWithoutLeadingSlash.indexOf("\\") !== -1) {
    return nameWithoutLeadingSlash;
  }
  return name;
}
function hasDanglingComments(node) {
  return node.comments && node.comments.some((comment) => !comment.leading && !comment.trailing);
}
function isLookupNode(node) {
  return node.kind === "propertylookup" || node.kind === "nullsafepropertylookup" || node.kind === "staticlookup" || node.kind === "offsetlookup";
}
function shouldPrintHardLineAfterStartInControlStructure(path2) {
  const { node } = path2;
  if (["try", "catch"].includes(node.kind)) {
    return false;
  }
  return isFirstChildrenInlineNode(path2);
}
function shouldPrintHardLineBeforeEndInControlStructure(path2) {
  const { node } = path2;
  if (["try", "catch"].includes(node.kind)) {
    return true;
  }
  if (node.kind === "switch") {
    const children = getNodeListProperty(node.body);
    if (children.length === 0) {
      return true;
    }
    const lastCase = getLast(children);
    if (!lastCase.body) {
      return true;
    }
    const childrenInCase = getNodeListProperty(lastCase.body);
    if (childrenInCase.length === 0) {
      return true;
    }
    return childrenInCase[0].kind !== "inline";
  }
  return !isFirstChildrenInlineNode(path2);
}
function getAlignment(text) {
  const lines = text.split("\n");
  const lastLine = lines.pop();
  return lastLine.length - lastLine.trimLeft().length + 1;
}
function isProgramLikeNode(node) {
  return ["program", "declare", "namespace"].includes(node.kind);
}
function isReferenceLikeNode(node) {
  return [
    "name",
    "parentreference",
    "selfreference",
    "staticreference"
  ].includes(node.kind);
}
function getNodeKindIncludingLogical(node) {
  if (node.kind === "bin" && ["||", "&&"].includes(node.type)) {
    return "logical";
  }
  return node.kind;
}
function useDoubleQuote(node, options) {
  if (node.isDoubleQuote === options.singleQuote) {
    const rawValue = node.raw.slice(node.raw[0] === "b" ? 2 : 1, -1);
    const isComplex = rawValue.match(
      /\\([$nrtfve]|[xX][0-9a-fA-F]{1,2}|[0-7]{1,3}|u{([0-9a-fA-F]+)})|\r?\n|'|"|\$/
    );
    return node.isDoubleQuote ? isComplex : !isComplex;
  }
  return node.isDoubleQuote;
}
function hasEmptyBody(path2, name = "body") {
  const { node } = path2;
  return node[name] && node[name].children && node[name].children.length === 0 && (!node[name].comments || node[name].comments.length === 0);
}
function isNextLineEmptyAfterNamespace(text, node) {
  let idx = locStart(node);
  idx = skipEverythingButNewLine(text, idx);
  idx = skipNewline(text, idx);
  return hasNewline(text, idx);
}
function shouldPrintHardlineBeforeTrailingComma(lastElem) {
  if (lastElem.kind === "nowdoc" || lastElem.kind === "encapsed" && lastElem.type === "heredoc") {
    return true;
  }
  if (lastElem.kind === "entry" && (lastElem.value.kind === "nowdoc" || lastElem.value.kind === "encapsed" && lastElem.value.type === "heredoc")) {
    return true;
  }
  return false;
}
function getAncestorCounter(path2, typeOrTypes) {
  const types = [].concat(typeOrTypes);
  let counter = -1;
  let ancestorNode;
  while (ancestorNode = path2.getParentNode(++counter)) {
    if (types.indexOf(ancestorNode.kind) !== -1) {
      return counter;
    }
  }
  return -1;
}
function getAncestorNode(path2, typeOrTypes) {
  const counter = getAncestorCounter(path2, typeOrTypes);
  return counter === -1 ? null : path2.getParentNode(counter);
}
var magicMethods = [
  "__construct",
  "__destruct",
  "__call",
  "__callStatic",
  "__get",
  "__set",
  "__isset",
  "__unset",
  "__sleep",
  "__wakeup",
  "__toString",
  "__invoke",
  "__set_state",
  "__clone",
  "__debugInfo"
];
var magicMethodsMap = new Map(
  magicMethods.map((name) => [name.toLowerCase(), name])
);
function normalizeMagicMethodName(name) {
  const loweredName = name.toLowerCase();
  if (magicMethodsMap.has(loweredName)) {
    return magicMethodsMap.get(loweredName);
  }
  return name;
}
function createTypeCheckFunction(kindsArray) {
  const kinds = new Set(kindsArray);
  return (node) => kinds.has(node?.kind);
}
var isSingleWordType = createTypeCheckFunction([
  "variadicplaceholder",
  "namedargument",
  "nullkeyword",
  "identifier",
  "parameter",
  "variable",
  "variadic",
  "boolean",
  "literal",
  "number",
  "string",
  "clone",
  "cast"
]);
var isArrayExpression = createTypeCheckFunction(["array"]);
var isCallLikeExpression = createTypeCheckFunction([
  "nullsafepropertylookup",
  "propertylookup",
  "staticlookup",
  "offsetlookup",
  "call",
  "new"
]);
var isArrowFuncExpression = createTypeCheckFunction(["arrowfunc"]);
function getChainParts(node, prev = []) {
  const parts = prev;
  if (isCallLikeExpression(node)) {
    parts.push(node);
  }
  if (!node.what) {
    return parts;
  }
  return getChainParts(node.what, parts);
}
function isSimpleCallArgument(node, depth = 2) {
  if (depth <= 0) {
    return false;
  }
  const isChildSimple = (child) => isSimpleCallArgument(child, depth - 1);
  if (isSingleWordType(node)) {
    return true;
  }
  if (isArrayExpression(node)) {
    return node.items.every((x) => x === null || isChildSimple(x));
  }
  if (isCallLikeExpression(node)) {
    const parts = getChainParts(node);
    parts.shift();
    return parts.length <= depth && parts.every(
      (node2) => isLookupNode(node2) ? isChildSimple(node2.offset) : node2.arguments.every(isChildSimple)
    );
  }
  if (isArrowFuncExpression(node)) {
    return node.arguments.length <= depth && node.arguments.every(isChildSimple);
  }
  return false;
}
function memoize(fn) {
  const cache = /* @__PURE__ */ new Map();
  return (key) => {
    if (!cache.has(key)) {
      cache.set(key, fn(key));
    }
    return cache.get(key);
  };
}

// node_modules/@prettier/plugin-php/src/comments.mjs
var {
  addLeadingComment,
  addDanglingComment,
  addTrailingComment,
  skipNewline: skipNewline2,
  hasNewline: hasNewline2,
  hasNewlineInRange,
  getNextNonSpaceNonCommentCharacterIndex,
  isNextLineEmpty,
  isPreviousLineEmpty
} = public_exports;
var { join, indent, hardline, cursor, lineSuffix, breakParent } = doc_exports.builders;
function handleOwnLineComment(comment, text, options) {
  const { precedingNode, enclosingNode, followingNode } = comment;
  return handleLastFunctionArgComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleMemberExpressionComments(enclosingNode, followingNode, comment) || handleIfStatementComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleWhileComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleTryComments(enclosingNode, followingNode, comment) || handleClassMemberStatementComments(enclosingNode, followingNode, comment) || handleClassComments(enclosingNode, followingNode, comment) || handleFunctionParameter(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment
  ) || handleFunction(text, enclosingNode, followingNode, comment, options) || handleForComments(enclosingNode, precedingNode, followingNode, comment) || handleInlineComments(
    enclosingNode,
    precedingNode,
    followingNode,
    comment
  ) || handleDeclareComments(enclosingNode, precedingNode, followingNode, comment);
}
function handleEndOfLineComment(comment, text, options) {
  const { precedingNode, enclosingNode, followingNode } = comment;
  return handleArrayComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleReturnComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleLastFunctionArgComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleRetifComments(
    enclosingNode,
    precedingNode,
    followingNode,
    comment,
    text,
    options
  ) || handleIfStatementComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleWhileComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleTryComments(enclosingNode, followingNode, comment) || handleClassComments(enclosingNode, followingNode, comment) || handleFunctionParameter(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment
  ) || handleFunction(text, enclosingNode, followingNode, comment, options) || handleEntryComments(enclosingNode, comment) || handleCallComments(precedingNode, enclosingNode, comment) || handleAssignComments(enclosingNode, followingNode, comment) || handleInlineComments(
    enclosingNode,
    precedingNode,
    followingNode,
    comment
  ) || handleNamespaceComments(
    enclosingNode,
    precedingNode,
    followingNode,
    comment
  ) || handleDeclareComments(
    enclosingNode,
    precedingNode,
    followingNode,
    comment
  ) || handleGoto(enclosingNode, comment);
}
function handleRemainingComment(comment, text, options) {
  const { precedingNode, enclosingNode, followingNode } = comment;
  return handleIfStatementComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleWhileComments(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment,
    options
  ) || handleCommentInEmptyParens(text, enclosingNode, comment, options) || handleClassComments(enclosingNode, followingNode, comment) || handleTraitUseComments(enclosingNode, followingNode, comment) || handleFunctionParameter(
    text,
    precedingNode,
    enclosingNode,
    followingNode,
    comment
  ) || handleFunction(text, enclosingNode, followingNode, comment, options) || handleGoto(enclosingNode, comment) || handleHalt(precedingNode, enclosingNode, followingNode, comment) || handleBreakAndContinueStatementComments(enclosingNode, comment) || handleClassMemberStatementComments(enclosingNode, followingNode, comment) || handleInlineComments(
    enclosingNode,
    precedingNode,
    followingNode,
    comment
  ) || handleNamespaceComments(
    enclosingNode,
    precedingNode,
    followingNode,
    comment
  );
}
function addBlockStatementFirstComment(node, comment) {
  const { children } = node;
  if (children.length === 0) {
    addDanglingComment(node, comment);
  } else {
    addLeadingComment(children[0], comment);
  }
}
function addBlockOrNotComment(node, comment) {
  if (node.kind === "block") {
    addBlockStatementFirstComment(node, comment);
  } else {
    addLeadingComment(node, comment);
  }
}
function handleArrayComments(text, precedingNode, enclosingNode, followingNode, comment) {
  if (!precedingNode && !followingNode && enclosingNode && enclosingNode.kind === "array") {
    addTrailingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleReturnComments(text, precedingNode, enclosingNode, followingNode, comment) {
  if (enclosingNode && enclosingNode.kind === "return" && !enclosingNode.expr) {
    addTrailingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleLastFunctionArgComments(text, precedingNode, enclosingNode, followingNode, comment) {
  const nextCharIndex = getNextNonSpaceNonCommentCharacterIndex(
    text,
    locEnd(comment)
  );
  const nextCharacter = text.charAt(nextCharIndex);
  if (precedingNode && precedingNode.kind === "identifier" && enclosingNode && (enclosingNode.kind === "function" || enclosingNode.kind === "method") && nextCharacter === ")") {
    addTrailingComment(enclosingNode, comment);
    return true;
  }
  if (enclosingNode && (enclosingNode.kind === "function" || enclosingNode.kind === "method") && followingNode && followingNode.kind === "block") {
    addBlockStatementFirstComment(followingNode, comment);
    return true;
  }
  return false;
}
function handleMemberExpressionComments(enclosingNode, followingNode, comment) {
  if (enclosingNode && isLookupNode(enclosingNode) && followingNode && ["identifier", "variable", "encapsed"].includes(followingNode.kind)) {
    addLeadingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleIfStatementComments(text, precedingNode, enclosingNode, followingNode, comment) {
  if (!enclosingNode || enclosingNode.kind !== "if" || !followingNode) {
    return false;
  }
  const nextCharIndex = getNextNonSpaceNonCommentCharacterIndex(
    text,
    locEnd(comment)
  );
  const nextCharacter = text.charAt(nextCharIndex);
  if (nextCharacter === ")") {
    addTrailingComment(precedingNode, comment);
    return true;
  }
  if (precedingNode === enclosingNode.body && followingNode === enclosingNode.alternate) {
    addDanglingComment(enclosingNode, comment);
    return true;
  }
  if (followingNode.kind === "if") {
    addBlockOrNotComment(followingNode.body, comment);
    return true;
  }
  if (enclosingNode.body === followingNode) {
    addLeadingComment(followingNode, comment);
    return true;
  }
  return false;
}
function handleRetifComments(enclosingNode, precedingNode, followingNode, comment, text) {
  const isSameLineAsPrecedingNode = precedingNode && !hasNewlineInRange(text, locEnd(precedingNode), locStart(comment));
  if ((!precedingNode || !isSameLineAsPrecedingNode) && enclosingNode && enclosingNode.kind === "retif" && followingNode) {
    addLeadingComment(followingNode, comment);
    return true;
  }
  return false;
}
function handleForComments(enclosingNode, precedingNode, followingNode, comment) {
  if (!followingNode && enclosingNode && (enclosingNode.kind === "for" || enclosingNode.kind === "foreach")) {
    if (enclosingNode.body && enclosingNode.body.kind !== "block") {
      addLeadingComment(followingNode, comment);
    } else {
      addLeadingComment(enclosingNode, comment);
    }
    return true;
  }
  return false;
}
function handleTraitUseComments(enclosingNode, followingNode, comment) {
  if (enclosingNode && enclosingNode.kind === "traituse" && enclosingNode.adaptations && !enclosingNode.adaptations.length) {
    addDanglingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleClassMemberStatementComments(enclosingNode, followingNode, comment) {
  if (enclosingNode && enclosingNode.kind === "propertystatement" && enclosingNode.properties?.includes(followingNode)) {
    addLeadingComment(enclosingNode, comment);
    return true;
  }
  if (enclosingNode && enclosingNode.kind === "classconstant" && enclosingNode.constants?.includes(followingNode)) {
    addLeadingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleClassComments(enclosingNode, followingNode, comment) {
  if (enclosingNode && ["class", "interface", "trait"].includes(enclosingNode.kind)) {
    if (enclosingNode.__parent_new_arguments?.includes(followingNode)) {
      return false;
    }
    if (followingNode && enclosingNode.extends) {
      if (!Array.isArray(enclosingNode.extends)) {
        if (followingNode === enclosingNode.extends) {
          addDanglingComment(followingNode, comment);
          return true;
        }
      } else {
        if (enclosingNode.extends.some((extendsNode) => {
          if (followingNode && followingNode === extendsNode) {
            addDanglingComment(followingNode, comment);
            return true;
          }
        })) {
          return true;
        }
      }
    }
    if (followingNode && enclosingNode.implements) {
      if (enclosingNode.implements.some((implementsNode) => {
        if (followingNode && followingNode === implementsNode) {
          addDanglingComment(followingNode, comment);
          return true;
        }
      })) {
        return true;
      }
    }
    if (!(enclosingNode.body && enclosingNode.body.length > 0)) {
      addDanglingComment(enclosingNode, comment);
      return true;
    }
  }
  if (followingNode && followingNode.kind === "class" && followingNode.isAnonymous && followingNode.leadingComments && comment.kind === "commentblock") {
    return true;
  }
  return false;
}
function handleFunction(text, enclosingNode, followingNode, comment) {
  if (enclosingNode && (enclosingNode.kind === "function" || enclosingNode.kind === "method")) {
    let argumentsLocEnd = 0;
    for (let i = 0; i < enclosingNode.arguments.length; i++) {
      argumentsLocEnd = locEnd(enclosingNode.arguments[i]) > argumentsLocEnd ? locEnd(enclosingNode.arguments[i]) : argumentsLocEnd;
    }
    const commentIsBetweenArgumentsAndBody = enclosingNode.body && locStart(comment) > argumentsLocEnd && locEnd(comment) < locStart(enclosingNode.body);
    const nextCharIndex = getNextNonSpaceNonCommentCharacterIndex(
      text,
      locEnd(comment)
    );
    if (enclosingNode.type && commentIsBetweenArgumentsAndBody && text.charAt(nextCharIndex) !== ")") {
      if (locEnd(comment) < locStart(enclosingNode.type)) {
        addDanglingComment(enclosingNode.type, comment);
        return true;
      }
      addTrailingComment(enclosingNode.type, comment);
      return true;
    }
  }
  return false;
}
function handleFunctionParameter(text, precedingNode, enclosingNode, followingNode, comment) {
  if (!enclosingNode || !["function", "method", "parameter"].includes(enclosingNode.kind)) {
    return false;
  }
  if (precedingNode?.kind === "typereference" && followingNode?.kind === "identifier") {
    addTrailingComment(precedingNode, comment);
    return true;
  }
  return false;
}
function handleBreakAndContinueStatementComments(enclosingNode, comment) {
  if (enclosingNode && (enclosingNode.kind === "continue" || enclosingNode.kind === "break") && !enclosingNode.label) {
    addTrailingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleGoto(enclosingNode, comment) {
  if (enclosingNode && ["label", "goto"].includes(enclosingNode.kind)) {
    addTrailingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleHalt(precedingNode, enclosingNode, followingNode, comment) {
  if (enclosingNode && enclosingNode.kind === "halt") {
    addDanglingComment(enclosingNode, comment);
    return true;
  }
  if (precedingNode && precedingNode.kind === "halt") {
    addDanglingComment(precedingNode, comment);
    return true;
  }
  return false;
}
function handleCommentInEmptyParens(text, enclosingNode, comment) {
  const nextCharIndex = getNextNonSpaceNonCommentCharacterIndex(
    text,
    locEnd(comment)
  );
  if (text.charAt(nextCharIndex) !== ")") {
    return false;
  }
  if (enclosingNode && (enclosingNode.kind === "function" || enclosingNode.kind === "closure" || enclosingNode.kind === "method" || enclosingNode.kind === "call" || enclosingNode.kind === "new") && enclosingNode.arguments.length === 0) {
    addDanglingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleInlineComments(enclosingNode, precedingNode, followingNode, comment) {
  if (followingNode && followingNode.kind === "inline") {
    if (!followingNode.leadingComments) {
      followingNode.leadingComments = [];
    }
    if (!followingNode.leadingComments.includes(comment)) {
      followingNode.leadingComments.push(comment);
    }
    return true;
  } else if (!enclosingNode && !followingNode && precedingNode && precedingNode.kind === "inline") {
    addDanglingComment(precedingNode, comment);
    return true;
  }
  return false;
}
function handleEntryComments(enclosingNode, comment) {
  if (enclosingNode && enclosingNode.kind === "entry") {
    addLeadingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleAssignComments(enclosingNode, followingNode, comment) {
  if (enclosingNode && enclosingNode.kind === "assign" && followingNode) {
    const equalSignOffset = enclosingNode.loc.start.offset + enclosingNode.loc.source.indexOf("=");
    if (comment.loc.start.offset > equalSignOffset) {
      addLeadingComment(followingNode, comment);
      return true;
    }
  }
  return false;
}
function handleTryComments(enclosingNode, followingNode, comment) {
  if (!enclosingNode || enclosingNode.kind !== "try" || !followingNode) {
    return false;
  }
  if (followingNode.kind === "block") {
    addBlockStatementFirstComment(followingNode, comment);
    return true;
  }
  if (followingNode.kind === "try") {
    addBlockOrNotComment(followingNode.always, comment);
    return true;
  }
  if (followingNode.kind === "catch") {
    addBlockOrNotComment(followingNode.body, comment);
    return true;
  }
  return false;
}
function handleCallComments(precedingNode, enclosingNode, comment) {
  if (enclosingNode && enclosingNode.kind === "call" && precedingNode && enclosingNode.what === precedingNode && enclosingNode.arguments.length > 0) {
    addLeadingComment(enclosingNode.arguments[0], comment);
    return true;
  }
  return false;
}
function handleNamespaceComments(enclosingNode, precedingNode, followingNode, comment) {
  if (!followingNode && !precedingNode && enclosingNode && enclosingNode.kind === "namespace" && !enclosingNode.withBrackets) {
    addTrailingComment(enclosingNode, comment);
    return true;
  } else if (!precedingNode && enclosingNode && enclosingNode.kind === "namespace" && !enclosingNode.withBrackets) {
    addDanglingComment(enclosingNode, comment);
    return true;
  }
  return false;
}
function handleDeclareComments(enclosingNode, precedingNode, followingNode, comment) {
  if (!enclosingNode || enclosingNode.kind !== "declare") {
    return false;
  }
  if (precedingNode && precedingNode.kind === "noop") {
    return false;
  }
  if (!followingNode || enclosingNode.directives[0] === followingNode) {
    if (enclosingNode.mode === "none") {
      addTrailingComment(enclosingNode, comment);
    } else {
      addDanglingComment(enclosingNode, comment);
    }
    return true;
  }
  if (followingNode && precedingNode) {
    addLeadingComment(followingNode, comment);
    return true;
  }
  return false;
}
function handleWhileComments(text, precedingNode, enclosingNode, followingNode, comment) {
  if (!enclosingNode || enclosingNode.kind !== "while" || !followingNode) {
    return false;
  }
  const nextCharIndex = getNextNonSpaceNonCommentCharacterIndex(
    text,
    locEnd(comment)
  );
  const nextCharacter = text.charAt(nextCharIndex);
  if (nextCharacter === ")") {
    addTrailingComment(precedingNode, comment);
    return true;
  }
  if (followingNode.kind === "block") {
    addBlockStatementFirstComment(followingNode, comment);
    return true;
  }
  return false;
}
function printComment(path2, options) {
  const comment = path2.node;
  comment.printed = true;
  return options.printer.printComment(path2, options);
}
function printDanglingComments(path2, options, sameIndent, filter) {
  const parts = [];
  const node = path2.getValue();
  if (!node || !node.comments) {
    return "";
  }
  path2.each(() => {
    const comment = path2.node;
    if (comment && !comment.leading && !comment.trailing && (!filter || filter(comment))) {
      parts.push(printComment(path2, options));
    }
  }, "comments");
  if (parts.length === 0) {
    return "";
  }
  if (sameIndent) {
    return join(hardline, parts);
  }
  return indent([hardline, join(hardline, parts)]);
}
function hasLeadingComment(node) {
  return node.comments && node.comments.some((comment) => comment.leading);
}
function hasTrailingComment(node) {
  return node.comments && node.comments.some((comment) => comment.trailing);
}
function hasLeadingOwnLineComment(text, node) {
  return node.comments && node.comments.some(
    (comment) => comment.leading && hasNewline2(text, locEnd(comment))
  );
}
function printComments(comments, options) {
  const parts = [];
  comments.forEach((comment, index, comments2) => {
    comment.printed = true;
    const isLastComment = comments2.length === index + 1;
    parts.push(comment.value);
    if (!isLastComment) {
      parts.push(hardline);
    }
    if (isNextLineEmpty(options.originalText, locEnd(comment)) && !isLastComment) {
      parts.push(hardline);
    }
  });
  return parts;
}
function isBlockComment(comment) {
  return comment.kind === "commentblock";
}
function getCommentChildNodes(node) {
  if (node.kind === "new" && node.what.kind === "class") {
    node.what.__parent_new_arguments = [...node.arguments];
    return [node.what];
  }
  if (node.attrGroups && node.attrGroups.length > 0) {
    if (node.kind === "method" || node.kind === "function") {
      return [
        ...node.attrGroups,
        ...node.name && typeof node.name === "object" ? [node.name] : [],
        ...node.arguments,
        ...node.type ? [node.type] : [],
        ...node.body ? [node.body] : []
      ];
    }
    if (node.kind === "classconstant") {
      return [...node.attrGroups, ...node.constants];
    }
    if (node.kind === "enumcase") {
      return node.attrGroups;
    }
  }
}
function canAttachComment(node) {
  return node.kind && node.kind !== "commentblock" && node.kind !== "commentline";
}
function prependCursorPlaceholder(path2, options, printed) {
  const { node } = path2;
  if (node && node === options.cursorNode) {
    return [cursor, printed, cursor];
  }
  return printed;
}
function printLeadingComment(path2, print, options) {
  const contents = printComment(path2, options);
  if (!contents) {
    return "";
  }
  const comment = path2.node;
  const isBlock = options.printer.isBlockComment && options.printer.isBlockComment(comment);
  if (isBlock) {
    return [
      contents,
      hasNewline2(options.originalText, locEnd(comment)) ? hardline : " "
    ];
  }
  return [contents, hardline];
}
function printTrailingComment(path2, print, options) {
  const contents = printComment(path2, options);
  if (!contents) {
    return "";
  }
  const comment = path2.node;
  const isBlock = options.printer.isBlockComment && options.printer.isBlockComment(comment);
  if (hasNewline2(options.originalText, locStart(comment), {
    backwards: true
  })) {
    const isLineBeforeEmpty = isPreviousLineEmpty(
      options.originalText,
      locStart(comment)
    );
    return lineSuffix([hardline, isLineBeforeEmpty ? hardline : "", contents]);
  } else if (isBlock) {
    return [" ", contents];
  }
  return [lineSuffix([" ", contents]), !isBlock ? breakParent : ""];
}
function printAllComments(path2, print, options, needsSemi) {
  const { node } = path2;
  const printed = print(path2);
  const comments = node && node.comments;
  if (!comments || comments.length === 0) {
    return prependCursorPlaceholder(path2, options, printed);
  }
  const leadingParts = [];
  const trailingParts = [needsSemi ? ";" : "", printed];
  path2.each(({ node: comment }) => {
    const { leading, trailing } = comment;
    if (leading) {
      const contents = printLeadingComment(path2, print, options);
      if (!contents) {
        return;
      }
      leadingParts.push(contents);
      const text = options.originalText;
      if (hasNewline2(text, skipNewline2(text, locEnd(comment)))) {
        leadingParts.push(hardline);
      }
    } else if (trailing) {
      trailingParts.push(printTrailingComment(path2, print, options));
    }
  }, "comments");
  return prependCursorPlaceholder(
    path2,
    options,
    leadingParts.concat(trailingParts)
  );
}

// node_modules/@prettier/plugin-php/src/needs-parens.mjs
function needsParens(path2, options) {
  const { parent } = path2;
  if (!parent) {
    return false;
  }
  const { key, node } = path2;
  if ([
    //  No need parens for top level children of this nodes
    "program",
    "expressionstatement",
    "namespace",
    "declare",
    "block",
    // No need parens
    "include",
    "print",
    "return",
    "echo"
  ].includes(parent.kind)) {
    return false;
  }
  switch (node.kind) {
    case "pre":
    case "post":
      if (parent.kind === "unary") {
        return node.kind === "pre" && (node.type === "+" && parent.type === "+" || node.type === "-" && parent.type === "-");
      }
    // else fallthrough
    case "unary":
      switch (parent.kind) {
        case "unary":
          return node.type === parent.type && (node.type === "+" || node.type === "-");
        case "propertylookup":
        case "nullsafepropertylookup":
        case "staticlookup":
        case "offsetlookup":
        case "call":
          return key === "what";
        case "bin":
          return parent.type === "**" && key === "left";
        default:
          return false;
      }
    case "bin": {
      switch (parent.kind) {
        case "assign":
        case "retif":
          return ["and", "xor", "or"].includes(node.type);
        case "silent":
        case "cast":
          return node.parenthesizedExpression;
        case "pre":
        case "post":
        case "unary":
          return true;
        case "call":
        case "propertylookup":
        case "nullsafepropertylookup":
        case "staticlookup":
        case "offsetlookup":
          return key === "what";
        case "bin": {
          const po = parent.type;
          const pp = getPrecedence(po);
          const no = node.type;
          const np = getPrecedence(no);
          if (pp > np) {
            return true;
          }
          if (po === "||" && no === "&&") {
            return true;
          }
          if (pp === np && key === "right") {
            return true;
          }
          if (pp === np && !shouldFlatten(po, no)) {
            return true;
          }
          if (pp < np && no === "%") {
            return po === "+" || po === "-";
          }
          if (isBitwiseOperator(po)) {
            return true;
          }
          return false;
        }
        default:
          return false;
      }
    }
    case "propertylookup":
    case "nullsafepropertylookup":
    case "staticlookup": {
      switch (parent.kind) {
        case "call":
          return key === "what" && node.parenthesizedExpression;
        default:
          return false;
      }
    }
    case "clone":
    case "new": {
      const requiresParens = node.kind === "clone" || node.kind === "new" && options.phpVersion < 8.4;
      switch (parent.kind) {
        case "propertylookup":
        case "nullsafepropertylookup":
        case "staticlookup":
        case "offsetlookup":
        case "call":
          return key === "what" && requiresParens;
        default:
          return false;
      }
    }
    case "yield":
    case "yieldfrom": {
      switch (parent.kind) {
        case "propertylookup":
        case "nullsafepropertylookup":
        case "staticlookup":
        case "offsetlookup":
        case "call":
          return key === "what";
        case "retif":
          return key === "test";
        case "assign":
          return node.kind === "yield" && !!(node.key || node.value);
        default:
          return node.kind === "yieldfrom" || !!(node.key || node.value);
      }
    }
    case "assign": {
      if (parent.kind === "for" && (parent.init.includes(node) || parent.increment.includes(node))) {
        return false;
      } else if (parent.kind === "assign") {
        return false;
      } else if (parent.kind === "staticvariable") {
        return false;
      } else if (["if", "do", "while", "foreach", "switch"].includes(parent.kind)) {
        return false;
      } else if (parent.kind === "silent") {
        return false;
      } else if (parent.kind === "call") {
        return false;
      }
      return true;
    }
    case "retif":
      switch (parent.kind) {
        case "cast":
          return true;
        case "unary":
        case "bin":
        case "retif":
          if (key === "test" && !parent.trueExpr) {
            return !!node.trueExpr;
          }
          return true;
        case "propertylookup":
        case "nullsafepropertylookup":
        case "staticlookup":
        case "offsetlookup":
        case "call":
          return key === "what";
        default:
          return false;
      }
    case "closure":
      switch (parent.kind) {
        case "call":
          return key === "what";
        // https://github.com/prettier/plugin-php/issues/1675
        case "propertylookup":
        case "nullsafepropertylookup":
          return true;
        default:
          return false;
      }
    case "silent":
    case "cast":
      return node.parenthesizedExpression;
    // else fallthrough
    case "string":
    case "array":
      switch (parent.kind) {
        case "propertylookup":
        case "nullsafepropertylookup":
        case "staticlookup":
        case "offsetlookup":
        case "call":
          if (["string", "array"].includes(node.kind) && parent.kind === "offsetlookup") {
            return false;
          }
          return key === "what";
        default:
          return false;
      }
    case "print":
    case "include":
      return parent.kind === "bin";
  }
  return false;
}
var needs_parens_default = needsParens;

// node_modules/@prettier/plugin-php/src/printer.mjs
var {
  breakParent: breakParent2,
  join: join2,
  line,
  lineSuffix: lineSuffix2,
  group,
  conditionalGroup,
  indent: indent2,
  dedent,
  ifBreak,
  hardline: hardline2,
  hardlineWithoutBreakParent,
  softline,
  literalline,
  align,
  dedentToRoot
} = doc_exports.builders;
var { willBreak } = doc_exports.utils;
var {
  isNextLineEmptyAfterIndex,
  hasNewline: hasNewline3,
  hasNewlineInRange: hasNewlineInRange2,
  getNextNonSpaceNonCommentCharacterIndex: getNextNonSpaceNonCommentCharacterIndex2,
  isNextLineEmpty: isNextLineEmpty2,
  isPreviousLineEmpty: isPreviousLineEmpty2
} = public_exports;
function shouldPrintComma(options, requiredVersion) {
  if (!options.trailingCommaPHP) {
    return false;
  }
  return options.phpVersion >= requiredVersion;
}
function shouldPrintHardlineForOpenBrace(options) {
  switch (options.braceStyle) {
    case "1tbs":
      return false;
    case "psr-2":
    case "per-cs":
    default:
      return true;
  }
}
function genericPrint(path2, options, print) {
  const { node } = path2;
  if (typeof node === "string") {
    return node;
  }
  const printedWithoutParens = printNode(path2, options, print);
  const parts = [];
  const needsParens2 = needs_parens_default(path2, options);
  if (needsParens2) {
    parts.unshift("(");
  }
  parts.push(printedWithoutParens);
  if (needsParens2) {
    parts.push(")");
  }
  if (lineShouldEndWithSemicolon(path2)) {
    parts.push(";");
  }
  if (fileShouldEndWithHardline(path2)) {
    parts.push(hardline2);
  }
  return parts;
}
function printPropertyLookup(path2, options, print, nullsafe = false) {
  return [nullsafe ? "?" : "", "->", print("offset")];
}
function printNullsafePropertyLookup(path2, options, print) {
  return printPropertyLookup(path2, options, print, true);
}
function printStaticLookup(path2, options, print) {
  const { node } = path2;
  const needCurly = !["variable", "identifier"].includes(node.offset.kind);
  return ["::", needCurly ? "{" : "", print("offset"), needCurly ? "}" : ""];
}
function printOffsetLookup(path2, options, print) {
  const { node } = path2;
  const shouldInline = node.offset && node.offset.kind === "number" || getAncestorNode(path2, "encapsed");
  return [
    "[",
    node.offset ? group([
      indent2([shouldInline ? "" : softline, print("offset")]),
      shouldInline ? "" : softline
    ]) : "",
    "]"
  ];
}
function printMemberChain(path2, options, print) {
  const printedNodes = [];
  function shouldInsertEmptyLineAfter(node2) {
    const { originalText } = options;
    const nextCharIndex = getNextNonSpaceNonCommentCharacterIndex2(
      originalText,
      locEnd(node2)
    );
    const nextChar = originalText.charAt(nextCharIndex);
    if (nextChar === ")") {
      return isNextLineEmptyAfterIndex(
        originalText,
        nextCharIndex + 1,
        options
      );
    }
    return isNextLineEmpty2(originalText, locEnd(node2));
  }
  function traverse(path3) {
    const { node: node2 } = path3;
    if (node2.kind === "call" && (isLookupNode(node2.what) || node2.what.kind === "call")) {
      printedNodes.unshift({
        node: node2,
        printed: [
          printAllComments(
            path3,
            () => printArgumentsList(path3, options, print),
            options
          ),
          shouldInsertEmptyLineAfter(node2) ? hardline2 : ""
        ]
      });
      path3.call((what) => traverse(what), "what");
    } else if (isLookupNode(node2)) {
      let printedMemberish = null;
      if (node2.kind === "propertylookup") {
        printedMemberish = printPropertyLookup(path3, options, print);
      } else if (node2.kind === "nullsafepropertylookup") {
        printedMemberish = printNullsafePropertyLookup(path3, options, print);
      } else if (node2.kind === "staticlookup") {
        printedMemberish = printStaticLookup(path3, options, print);
      } else {
        printedMemberish = printOffsetLookup(path3, options, print);
      }
      printedNodes.unshift({
        node: node2,
        needsParens: needs_parens_default(path3, options),
        printed: printAllComments(path3, () => printedMemberish, options)
      });
      path3.call((what) => traverse(what), "what");
    } else {
      printedNodes.unshift({
        node: node2,
        printed: print()
      });
    }
  }
  const { node } = path2;
  printedNodes.unshift({
    node,
    printed: printArgumentsList(path2, options, print)
  });
  path2.call((what) => traverse(what), "what");
  for (let i2 = 0; i2 < printedNodes.length; ++i2) {
    if (printedNodes[i2].node.kind === "call" && printedNodes[i2 - 1] && ["propertylookup", "nullsafepropertylookup", "staticlookup"].includes(
      printedNodes[i2 - 1].node.kind
    ) && printedNodes[i2 - 1].needsParens) {
      printedNodes[0].printed = ["(", printedNodes[0].printed];
      printedNodes[i2 - 1].printed = [printedNodes[i2 - 1].printed, ")"];
    }
  }
  const groups = [];
  let currentGroup = [printedNodes[0]];
  let i = 1;
  for (; i < printedNodes.length; ++i) {
    if (printedNodes[i].node.kind === "call" || isLookupNode(printedNodes[i].node) && printedNodes[i].node.offset && printedNodes[i].node.offset.kind === "number") {
      currentGroup.push(printedNodes[i]);
    } else {
      break;
    }
  }
  if (printedNodes[0].node.kind !== "call") {
    for (; i + 1 < printedNodes.length; ++i) {
      if (isLookupNode(printedNodes[i].node) && isLookupNode(printedNodes[i + 1].node)) {
        currentGroup.push(printedNodes[i]);
      } else {
        break;
      }
    }
  }
  groups.push(currentGroup);
  currentGroup = [];
  let hasSeenCallExpression = false;
  for (; i < printedNodes.length; ++i) {
    if (hasSeenCallExpression && isLookupNode(printedNodes[i].node)) {
      if (printedNodes[i].node.kind === "offsetlookup" && printedNodes[i].node.offset && printedNodes[i].node.offset.kind === "number") {
        currentGroup.push(printedNodes[i]);
        continue;
      }
      groups.push(currentGroup);
      currentGroup = [];
      hasSeenCallExpression = false;
    }
    if (printedNodes[i].node.kind === "call") {
      hasSeenCallExpression = true;
    }
    currentGroup.push(printedNodes[i]);
    if (printedNodes[i].node.comments && hasTrailingComment(printedNodes[i].node)) {
      groups.push(currentGroup);
      currentGroup = [];
      hasSeenCallExpression = false;
    }
  }
  if (currentGroup.length > 0) {
    groups.push(currentGroup);
  }
  function shouldNotWrap(groups2) {
    const hasComputed = groups2[1].length && groups2[1][0].node.kind === "offsetlookup";
    if (groups2[0].length === 1) {
      const firstNode = groups2[0][0].node;
      return firstNode.kind === "variable" && (firstNode.name === "this" || isExpressionStatement && isShort(firstNode.name)) || isReferenceLikeNode(firstNode);
    }
    function isShort(name) {
      return name.length < options.tabWidth;
    }
    const lastNode = getLast(groups2[0]).node;
    return isLookupNode(lastNode) && (lastNode.offset.kind === "identifier" || lastNode.offset.kind === "variable") && hasComputed;
  }
  const isExpressionStatement = path2.parent.kind === "expressionstatement";
  const shouldMerge = groups.length >= 2 && !groups[1][0].node.comments && shouldNotWrap(groups);
  function printGroup(printedGroup) {
    const result = [];
    for (let i2 = 0; i2 < printedGroup.length; i2++) {
      if (printedGroup[i2 + 1] && printedGroup[i2 + 1].needsParens) {
        result.push(
          "(",
          printedGroup[i2].printed,
          printedGroup[i2 + 1].printed,
          ")"
        );
        i2++;
      } else {
        result.push(printedGroup[i2].printed);
      }
    }
    return result;
  }
  function printIndentedGroup(groups2) {
    if (groups2.length === 0) {
      return "";
    }
    return indent2(group([hardline2, join2(hardline2, groups2.map(printGroup))]));
  }
  const printedGroups = groups.map(printGroup);
  const oneLine = printedGroups;
  const cutoff = shouldMerge ? 3 : 2;
  const flatGroups = groups.slice(0, cutoff).flat();
  const hasComment = flatGroups.slice(1, -1).some((node2) => hasLeadingComment(node2.node)) || flatGroups.slice(0, -1).some((node2) => hasTrailingComment(node2.node)) || groups[cutoff] && hasLeadingComment(groups[cutoff][0].node);
  const hasEncapsedAncestor = getAncestorNode(path2, "encapsed");
  if (groups.length <= cutoff && !hasComment || hasEncapsedAncestor) {
    return group(oneLine);
  }
  const lastNodeBeforeIndent = getLast(
    shouldMerge ? groups.slice(1, 2)[0] : groups[0]
  ).node;
  const shouldHaveEmptyLineBeforeIndent = lastNodeBeforeIndent.kind !== "call" && shouldInsertEmptyLineAfter(lastNodeBeforeIndent);
  const expanded = [
    printGroup(groups[0]),
    shouldMerge ? groups.slice(1, 2).map(printGroup) : "",
    shouldHaveEmptyLineBeforeIndent ? hardline2 : "",
    printIndentedGroup(groups.slice(shouldMerge ? 2 : 1))
  ];
  const callExpressions = printedNodes.filter(
    (tuple) => tuple.node.kind === "call"
  );
  if (hasComment || callExpressions.length > 2 && callExpressions.some(
    (exp) => !exp.node.arguments.every((arg) => isSimpleCallArgument(arg))
  ) || printedGroups.slice(0, -1).some(willBreak)) {
    return group(expanded);
  }
  return [
    // We only need to check `oneLine` because if `expanded` is chosen
    // that means that the parent group has already been broken
    // naturally
    willBreak(oneLine) || shouldHaveEmptyLineBeforeIndent ? breakParent2 : "",
    conditionalGroup([oneLine, expanded])
  ];
}
function couldGroupArg(arg) {
  return arg.kind === "array" && (arg.items.length > 0 || arg.comments) || arg.kind === "function" || arg.kind === "method" || arg.kind === "closure";
}
function shouldGroupLastArg(args) {
  const lastArg = getLast(args);
  const penultimateArg = getPenultimate(args);
  return !hasLeadingComment(lastArg) && !hasTrailingComment(lastArg) && couldGroupArg(lastArg) && // If the last two arguments are of the same type,
  // disable last element expansion.
  (!penultimateArg || penultimateArg.kind !== lastArg.kind);
}
function shouldGroupFirstArg(args) {
  if (args.length !== 2) {
    return false;
  }
  const [firstArg, secondArg] = args;
  return (!firstArg.comments || !firstArg.comments.length) && (firstArg.kind === "function" || firstArg.kind === "method" || firstArg.kind === "closure") && secondArg.kind !== "retif" && !couldGroupArg(secondArg);
}
function printArgumentsList(path2, options, print, argumentsKey = "arguments") {
  const args = path2.node[argumentsKey];
  if (args.length === 0) {
    return [
      "(",
      printDanglingComments(
        path2,
        options,
        /* sameIndent */
        true
      ),
      ")"
    ];
  }
  let anyArgEmptyLine = false;
  let hasEmptyLineFollowingFirstArg = false;
  const printedArguments = path2.map(({ node: arg, isLast, isFirst }) => {
    const parts = [print()];
    if (isLast) {
    } else if (isNextLineEmpty2(options.originalText, locEnd(arg))) {
      if (isFirst) {
        hasEmptyLineFollowingFirstArg = true;
      }
      anyArgEmptyLine = true;
      parts.push(",", hardline2, hardline2);
    } else {
      parts.push(",", line);
    }
    return parts;
  }, argumentsKey);
  const { node } = path2;
  const lastArg = getLast(args);
  const maybeTrailingComma = shouldPrintComma(options, 7.3) && ["call", "new", "unset", "isset"].includes(node.kind) || shouldPrintComma(options, 8) && ["function", "closure", "method", "arrowfunc", "attribute"].includes(
    node.kind
  ) ? indent2([
    lastArg && shouldPrintHardlineBeforeTrailingComma(lastArg) ? hardline2 : "",
    ","
  ]) : "";
  function allArgsBrokenOut() {
    return group(
      ["(", indent2([line, ...printedArguments]), maybeTrailingComma, line, ")"],
      { shouldBreak: true }
    );
  }
  const shouldGroupFirst = shouldGroupFirstArg(args);
  const shouldGroupLast = shouldGroupLastArg(args);
  if (shouldGroupFirst || shouldGroupLast) {
    const shouldBreak = (shouldGroupFirst ? printedArguments.slice(1).some(willBreak) : printedArguments.slice(0, -1).some(willBreak)) || anyArgEmptyLine;
    let printedExpanded;
    path2.each(({ isLast, isFirst }) => {
      if (shouldGroupFirst && isFirst) {
        printedExpanded = [
          print([], { expandFirstArg: true }),
          printedArguments.length > 1 ? "," : "",
          hasEmptyLineFollowingFirstArg ? hardline2 : line,
          hasEmptyLineFollowingFirstArg ? hardline2 : "",
          printedArguments.slice(1)
        ];
      }
      if (shouldGroupLast && isLast) {
        printedExpanded = [
          ...printedArguments.slice(0, -1),
          print([], { expandLastArg: true })
        ];
      }
    }, argumentsKey);
    const somePrintedArgumentsWillBreak = printedArguments.some(willBreak);
    const simpleConcat = ["(", ...printedExpanded, ")"];
    return [
      somePrintedArgumentsWillBreak ? breakParent2 : "",
      conditionalGroup(
        [
          !somePrintedArgumentsWillBreak ? simpleConcat : ifBreak(allArgsBrokenOut(), simpleConcat),
          shouldGroupFirst ? [
            "(",
            group(printedExpanded[0], { shouldBreak: true }),
            ...printedExpanded.slice(1),
            ")"
          ] : [
            "(",
            ...printedArguments.slice(0, -1),
            group(getLast(printedExpanded), {
              shouldBreak: true
            }),
            ")"
          ],
          group(
            [
              "(",
              indent2([line, ...printedArguments]),
              ifBreak(maybeTrailingComma),
              line,
              ")"
            ],
            { shouldBreak: true }
          )
        ],
        { shouldBreak }
      )
    ];
  }
  return group(
    [
      "(",
      indent2([softline, ...printedArguments]),
      ifBreak(maybeTrailingComma),
      softline,
      ")"
    ],
    {
      shouldBreak: printedArguments.some(willBreak) || anyArgEmptyLine
    }
  );
}
function shouldInlineRetifFalseExpression(node) {
  return node.kind === "array" && node.items.length !== 0;
}
function shouldInlineLogicalExpression(node) {
  return node.right.kind === "array" && node.right.items.length !== 0;
}
function printPipeChain(path2, print, trailingSemicolon = false) {
  const elements = [];
  function collect() {
    const { node } = path2;
    if (node.kind === "bin" && node.type === "|>") {
      elements.push(path2.call(print, "left"));
      path2.call(collect, "right");
    } else {
      elements.push(print());
    }
  }
  collect();
  const [first, ...rest] = elements;
  const semicolon = trailingSemicolon ? ifBreak([hardlineWithoutBreakParent, ";"], ";") : "";
  return group([
    first,
    indent2(rest.flatMap((el) => [line, "|> ", el])),
    semicolon
  ]);
}
function printBinaryExpression(path2, print, options, isNested, isInsideParenthesis) {
  let parts = [];
  const { node } = path2;
  if (node.kind === "bin") {
    if (shouldFlatten(node.type, node.left.type)) {
      parts = parts.concat(
        path2.call(
          () => printBinaryExpression(
            path2,
            print,
            options,
            /* isNested */
            true,
            isInsideParenthesis
          ),
          "left"
        )
      );
    } else {
      parts.push(print("left"));
    }
    const shouldInline = shouldInlineLogicalExpression(node);
    const right = shouldInline ? [node.type, " ", print("right")] : [node.type, line, print("right")];
    const { parent } = path2;
    const shouldGroup = !(isInsideParenthesis && ["||", "&&"].includes(node.type)) && getNodeKindIncludingLogical(parent) !== getNodeKindIncludingLogical(node) && getNodeKindIncludingLogical(node.left) !== getNodeKindIncludingLogical(node) && getNodeKindIncludingLogical(node.right) !== getNodeKindIncludingLogical(node);
    const shouldNotHaveWhitespace = isDocNode(node.left) || node.left.kind === "bin" && isDocNode(node.left.right);
    parts.push(
      shouldNotHaveWhitespace ? "" : " ",
      shouldGroup ? group(right) : right
    );
    if (isNested && node.comments) {
      parts = printAllComments(path2, () => parts, options);
    }
  } else {
    parts.push(print());
  }
  return parts;
}
function printLookupNodes(path2, options, print) {
  const { node } = path2;
  switch (node.kind) {
    case "propertylookup":
      return printPropertyLookup(path2, options, print);
    case "nullsafepropertylookup":
      return printNullsafePropertyLookup(path2, options, print);
    case "staticlookup":
      return printStaticLookup(path2, options, print);
    case "offsetlookup":
      return printOffsetLookup(path2, options, print);
    /* c8 ignore next 2 */
    default:
      throw new Error(`Have not implemented lookup kind ${node.kind} yet.`);
  }
}
function getEncapsedQuotes(node, { opening = true } = {}) {
  if (node.type === "heredoc") {
    return opening ? `<<<${node.label}` : node.label;
  }
  const quotes = {
    string: '"',
    shell: "`"
  };
  if (quotes[node.type]) {
    return quotes[node.type];
  }
  throw new Error(`Unimplemented encapsed type ${node.type}`);
}
function printArrayItems(path2, options, print) {
  const printedElements = [];
  let separatorParts = [];
  path2.each(({ node }) => {
    printedElements.push(separatorParts);
    printedElements.push(group(print()));
    separatorParts = [",", line];
    if (node && isNextLineEmpty2(options.originalText, locEnd(node))) {
      separatorParts.push(softline);
    }
  }, "items");
  return printedElements;
}
function wrapPartsIntoGroups(parts, indexes) {
  if (indexes.length === 0) {
    return parts;
  }
  let lastEnd = 0;
  return indexes.reduce((accumulator, index) => {
    const { start, end, alignment, before, after } = index;
    const printedPartsForGrouping = [
      before || "",
      ...parts.slice(start, end),
      after || ""
    ];
    const newArray = accumulator.concat(
      parts.slice(lastEnd, start),
      alignment ? dedentToRoot(
        group(
          align(new Array(alignment).join(" "), printedPartsForGrouping)
        )
      ) : group(printedPartsForGrouping),
      end === parts.length - 1 ? parts.slice(end) : ""
    );
    lastEnd = end;
    return newArray;
  }, []);
}
function printLines(path2, options, print, childrenAttribute = "children") {
  const { node, parent: parentNode } = path2;
  let lastInlineIndex = -1;
  const parts = [];
  const groupIndexes = [];
  path2.map(() => {
    const {
      node: childNode,
      next: nextNode,
      isFirst: isFirstNode,
      isLast: isLastNode,
      index
    } = path2;
    const isInlineNode = childNode.kind === "inline";
    const printedPath = print();
    const canPrintBlankLine = !isLastNode && !isInlineNode && (nextNode && nextNode.kind === "case" ? !isFirstChildrenInlineNode(path2) : nextNode && nextNode.kind !== "inline");
    let printed = [
      printedPath,
      canPrintBlankLine ? hardline2 : "",
      canPrintBlankLine && isNextLineEmpty2(options.originalText, locEnd(childNode)) ? hardline2 : ""
    ];
    const isBlockNestedNode = node.kind === "block" && parentNode && ["function", "closure", "method", "try", "catch"].includes(
      parentNode.kind
    );
    let beforeCloseTagInlineNode = isBlockNestedNode && isFirstNode ? "" : " ";
    if (isInlineNode || !isInlineNode && isLastNode && lastInlineIndex >= 0) {
      const prevLastInlineIndex = lastInlineIndex;
      if (isInlineNode) {
        lastInlineIndex = index;
      }
      const shouldCreateGroup = isInlineNode && !isFirstNode || !isInlineNode && isLastNode;
      if (shouldCreateGroup) {
        const start = (isInlineNode ? prevLastInlineIndex : lastInlineIndex) + 1;
        const end = isLastNode && !isInlineNode ? index + 1 : index;
        const prevInlineNode = path2.siblings[isInlineNode ? prevLastInlineIndex : lastInlineIndex];
        const alignment = prevInlineNode ? getAlignment(prevInlineNode.raw) : "";
        const shouldBreak = end - start > 1;
        const before = shouldBreak ? isBlockNestedNode && !prevInlineNode || isProgramLikeNode(node) && start === 0 ? "" : hardline2 : "";
        const after = shouldBreak && childNode.kind !== "halt" ? isBlockNestedNode && isLastNode ? "" : hardline2 : "";
        if (shouldBreak) {
          beforeCloseTagInlineNode = "";
        }
        groupIndexes.push({ start, end, alignment, before, after });
      }
    }
    if (isInlineNode) {
      const openTag = nextNode && nextNode.kind === "echo" && nextNode.shortForm ? "<?=" : "<?php";
      const beforeInline = childNode.leadingComments && childNode.leadingComments.length ? [
        isFirstNode && node.kind !== "namespace" && !isBlockNestedNode ? "<?php" : "",
        node.kind === "namespace" || !isBlockNestedNode ? hardline2 : "",
        printComments(childNode.leadingComments, options),
        hardline2,
        "?>"
      ] : isProgramLikeNode(node) && isFirstNode && node.kind !== "namespace" ? "" : [beforeCloseTagInlineNode, "?>"];
      const nextV = path2.getNode(index + 1);
      const skipLastComment = nextV && nextV.children && nextV.children.length;
      const afterInline = childNode.comments && childNode.comments.length ? [
        openTag,
        hardline2,
        skipLastComment ? printComments(childNode.comments, options) : "",
        hardline2
      ] : isProgramLikeNode(node) && isLastNode ? "" : [openTag, " "];
      printed = [beforeInline, printed, afterInline];
    }
    parts.push(printed);
  }, childrenAttribute);
  const wrappedParts = wrapPartsIntoGroups(parts, groupIndexes);
  if (node.kind === "program" && !node.extra.parseAsEval) {
    const parts2 = [];
    const [firstNode] = node.children;
    const hasStartTag = !firstNode || firstNode.kind !== "inline";
    if (hasStartTag) {
      const between = options.originalText.trim().match(/^<\?(php|=)(\s+)?\S/);
      const afterOpenTag = [
        between && between[2] && between[2].includes("\n") ? [hardline2, between[2].split("\n").length > 2 ? hardline2 : ""] : " ",
        node.comments ? printComments(node.comments, options) : ""
      ];
      const shortEcho = firstNode && firstNode.kind === "echo" && firstNode.shortForm;
      parts2.push([shortEcho ? "<?=" : "<?php", afterOpenTag]);
    }
    parts2.push(wrappedParts);
    const hasEndTag = /\?>\n?$/.test(options.originalText);
    if (hasEndTag) {
      const lastNode = getLast(node.children);
      const beforeCloseTag = lastNode ? [
        hasNewlineInRange2(
          options.originalText.trimEnd(),
          locEnd(lastNode),
          locEnd(node)
        ) ? !(lastNode.kind === "inline" && lastNode.comments && lastNode.comments.length) ? hardline2 : "" : " ",
        isNextLineEmpty2(options.originalText, locEnd(lastNode)) ? hardline2 : ""
      ] : node.comments ? hardline2 : "";
      parts2.push(lineSuffix2([beforeCloseTag, "?>"]));
    }
    return parts2;
  }
  return wrappedParts;
}
function printStatements(path2, options, print, childrenAttribute) {
  return path2.map(({ node, isLast }) => {
    const parts = [];
    parts.push(print());
    if (!isLast) {
      parts.push(hardline2);
      if (isNextLineEmpty2(options.originalText, locEnd(node))) {
        parts.push(hardline2);
      }
    }
    return parts;
  }, childrenAttribute);
}
function printClassPart(path2, options, print, part = "extends", beforePart = " ", afterPart = " ") {
  const value = path2.node[part];
  const printedBeforePart = hasDanglingComments(value) ? [
    hardline2,
    path2.call(() => printDanglingComments(path2, options, true), part),
    hardline2
  ] : beforePart;
  const printedPartItems = Array.isArray(value) ? group(
    join2(
      ",",
      path2.map(({ node }) => {
        const printedPart = print();
        return hasDanglingComments(node) ? [
          hardline2,
          printDanglingComments(path2, options, true),
          hardline2,
          printedPart
        ] : [afterPart, printedPart];
      }, part)
    )
  ) : [afterPart, print(part)];
  return indent2([
    printedBeforePart,
    part,
    willBreak(printedBeforePart) ? indent2(printedPartItems) : printedPartItems
  ]);
}
function printAttrs(path2, options, print, { inline = false } = {}) {
  const allAttrs = [];
  if (!path2.node.attrGroups) {
    return [];
  }
  path2.each((attrGroupPath) => {
    if (!inline && allAttrs.length > 0) {
      allAttrs.push(hardline2);
    }
    allAttrs.push(
      printAllComments(
        attrGroupPath,
        () => printAttrGroup(attrGroupPath, options, print, { inline }),
        options
      )
    );
  }, "attrGroups");
  if (allAttrs.length === 0) {
    return [];
  }
  return [...allAttrs, inline ? "" : hardline2];
}
function printAttrGroup(path2, options, print, { inline = false } = {}) {
  const printedAttrs = path2.map(({ node: attrNode }) => {
    const attrStmt = [attrNode.name];
    if (attrNode.args.length > 0) {
      attrStmt.push(printArgumentsList(path2, options, print, "args"));
    }
    return group(attrStmt);
  }, "attrs");
  const separator = inline ? ifBreak(softline, " ") : "";
  if (printedAttrs.length === 1) {
    return group(["#[", printedAttrs[0], "]", separator]);
  }
  const printedOneBlock = ["#[", join2(", ", printedAttrs), "]", separator];
  const printedOneBlockEach = group(
    [
      join2(
        inline ? line : hardline2,
        printedAttrs.map((attr) => ["#[", attr, "]"])
      ),
      inline ? line : ""
    ],
    { shouldBreak: true }
  );
  return conditionalGroup([printedOneBlock, printedOneBlockEach]);
}
function printClass(path2, options, print) {
  const { node } = path2;
  const isAnonymousClass = node.kind === "class" && node.isAnonymous;
  const attrs = printAttrs(path2, options, print, { inline: isAnonymousClass });
  const declaration = isAnonymousClass ? [] : [...attrs];
  if (node.isFinal) {
    declaration.push("final ");
  }
  if (node.isAbstract) {
    declaration.push("abstract ");
  }
  if (node.isReadonly && !isAnonymousClass) {
    declaration.push("readonly ");
  }
  declaration.push(isAnonymousClass ? "" : node.kind);
  if (node.name) {
    declaration.push(" ", print("name"));
  }
  if (node.kind === "enum" && node.valueType) {
    declaration.push(": ", print("valueType"));
  }
  if (node.extends && node.implements) {
    declaration.push(
      conditionalGroup(
        [
          [
            printClassPart(path2, options, print, "extends"),
            printClassPart(path2, options, print, "implements")
          ],
          [
            printClassPart(path2, options, print, "extends"),
            printClassPart(path2, options, print, "implements", " ", hardline2)
          ],
          [
            printClassPart(path2, options, print, "extends", hardline2, " "),
            printClassPart(
              path2,
              options,
              print,
              "implements",
              hardline2,
              node.implements.length > 1 ? hardline2 : " "
            )
          ]
        ],
        {
          shouldBreak: hasDanglingComments(node.extends)
        }
      )
    );
  } else {
    if (node.extends) {
      declaration.push(
        conditionalGroup([
          printClassPart(path2, options, print, "extends"),
          printClassPart(path2, options, print, "extends", " ", hardline2),
          printClassPart(
            path2,
            options,
            print,
            "extends",
            hardline2,
            node.extends.length > 1 ? hardline2 : " "
          )
        ])
      );
    }
    if (node.implements) {
      declaration.push(
        conditionalGroup([
          printClassPart(path2, options, print, "implements"),
          printClassPart(path2, options, print, "implements", " ", hardline2),
          printClassPart(
            path2,
            options,
            print,
            "implements",
            hardline2,
            node.implements.length > 1 ? hardline2 : " "
          )
        ])
      );
    }
  }
  const hasEmptyClassBody = node.body && node.body.length === 0 && !hasDanglingComments(node);
  const printedDeclaration = group([
    group(declaration),
    shouldPrintHardlineForOpenBrace(options) && !hasEmptyClassBody ? isAnonymousClass ? line : hardline2 : " "
  ]);
  const printedBody = [
    "{",
    indent2([
      hasEmptyClassBody ? "" : hardline2,
      printStatements(path2, options, print, "body")
    ]),
    printDanglingComments(path2, options, true),
    hasEmptyClassBody ? "" : hardline2,
    "}"
  ];
  return [printedDeclaration, printedBody];
}
function printFunction(path2, options, print) {
  const { node } = path2;
  const declAttrs = printAttrs(path2, options, print, {
    inline: node.kind === "closure"
  });
  const declaration = [];
  if (node.isFinal) {
    declaration.push("final ");
  }
  if (node.isAbstract) {
    declaration.push("abstract ");
  }
  if (node.visibility) {
    declaration.push(node.visibility, " ");
  }
  if (node.isStatic) {
    declaration.push("static ");
  }
  declaration.push("function ");
  if (node.byref) {
    declaration.push("&");
  }
  if (node.name) {
    declaration.push(print("name"));
  }
  declaration.push(printArgumentsList(path2, options, print));
  if (node.uses && node.uses.length > 0) {
    declaration.push(
      group([" use ", printArgumentsList(path2, options, print, "uses")])
    );
  }
  if (node.type) {
    declaration.push([
      ": ",
      hasDanglingComments(node.type) ? [
        path2.call(() => printDanglingComments(path2, options, true), "type"),
        " "
      ] : "",
      node.nullable ? "?" : "",
      print("type")
    ]);
  }
  const printedDeclaration = declaration;
  if (!node.body) {
    return [...declAttrs, printedDeclaration];
  }
  const printedBody = [
    "{",
    indent2([hasEmptyBody(path2) ? "" : hardline2, print("body")]),
    hasEmptyBody(path2) ? "" : hardline2,
    "}"
  ];
  const isClosure = node.kind === "closure";
  if (isClosure) {
    return [...declAttrs, printedDeclaration, " ", printedBody];
  }
  if (node.arguments.length === 0) {
    return [
      ...declAttrs,
      printedDeclaration,
      shouldPrintHardlineForOpenBrace(options) && !hasEmptyBody(path2) ? hardline2 : " ",
      printedBody
    ];
  }
  const willBreakDeclaration = declaration.some(willBreak);
  if (willBreakDeclaration) {
    return [...declAttrs, printedDeclaration, " ", printedBody];
  }
  return [
    ...declAttrs,
    conditionalGroup([
      [
        printedDeclaration,
        shouldPrintHardlineForOpenBrace(options) && !hasEmptyBody(path2) ? hardline2 : " ",
        printedBody
      ],
      [printedDeclaration, " ", printedBody]
    ])
  ];
}
function printPropertyHooks(path2, options, print) {
  const { node } = path2;
  if (!node.hooks || node.hooks.length === 0) {
    return "";
  }
  if (node.hooks.every((hook) => !hook.body)) {
    return [" { ", join2(" ", path2.map(print, "hooks")), " }"];
  }
  const printedHooks = path2.map(({ node: hook, isLast }) => {
    const parts = [print()];
    if (!isLast) {
      parts.push(hardline2);
      if (isNextLineEmpty2(options.originalText, locEnd(hook))) {
        parts.push(hardline2);
      }
    }
    return parts;
  }, "hooks");
  return [" {", indent2([hardline2, ...printedHooks]), hardline2, "}"];
}
function printBodyControlStructure(path2, options, print, bodyProperty = "body") {
  const { node } = path2;
  if (!node[bodyProperty]) {
    return ";";
  }
  const printedBody = print(bodyProperty);
  return [
    node.shortForm ? ":" : " {",
    indent2(
      node[bodyProperty].kind !== "block" || node[bodyProperty].children && node[bodyProperty].children.length > 0 || node[bodyProperty].comments && node[bodyProperty].comments.length > 0 ? [
        shouldPrintHardLineAfterStartInControlStructure(path2) ? node.kind === "switch" ? " " : "" : hardline2,
        printedBody
      ] : ""
    ),
    node.kind === "if" && bodyProperty === "body" ? "" : [
      shouldPrintHardLineBeforeEndInControlStructure(path2) ? hardline2 : "",
      node.shortForm ? ["end", node.kind, ";"] : "}"
    ]
  ];
}
function printAssignment(leftNode, printedLeft, operator, rightNode, printedRight, hasRef, options) {
  if (!rightNode) {
    return printedLeft;
  }
  const printed = printAssignmentRight(
    leftNode,
    rightNode,
    printedRight,
    hasRef,
    options
  );
  return group([printedLeft, operator, printed]);
}
function isLookupNodeChain(node) {
  if (!isLookupNode(node)) {
    return false;
  }
  if (node.what.kind === "variable" || isReferenceLikeNode(node.what)) {
    return true;
  }
  return isLookupNodeChain(node.what);
}
function printAssignmentRight(leftNode, rightNode, printedRight, hasRef, options) {
  const ref = hasRef ? "&" : "";
  if (hasLeadingOwnLineComment(options.originalText, rightNode)) {
    return indent2([hardline2, ref, printedRight]);
  }
  const pureRightNode = rightNode.kind === "cast" ? rightNode.expr : rightNode;
  const canBreak = pureRightNode.kind === "bin" && pureRightNode.type !== "|>" && !shouldInlineLogicalExpression(pureRightNode) || pureRightNode.kind === "retif" && (!pureRightNode.trueExpr && !shouldInlineRetifFalseExpression(pureRightNode.falseExpr) || pureRightNode.test.kind === "bin" && !shouldInlineLogicalExpression(pureRightNode.test)) || (leftNode.kind === "variable" || leftNode.kind === "string" || isLookupNode(leftNode)) && (pureRightNode.kind === "string" && !stringHasNewLines(pureRightNode) || isLookupNodeChain(pureRightNode));
  if (canBreak) {
    return group(indent2([line, ref, printedRight]));
  }
  return [" ", ref, printedRight];
}
function needsHardlineAfterDanglingComment(node) {
  if (!node.comments) {
    return false;
  }
  const lastDanglingComment = getLast(
    node.comments.filter((comment) => !comment.leading && !comment.trailing)
  );
  return lastDanglingComment && !isBlockComment(lastDanglingComment);
}
function stringHasNewLines(node) {
  return node.raw.includes("\n");
}
function isStringOnItsOwnLine(node, text) {
  return (node.kind === "string" || node.kind === "encapsed" && (node.type === "string" || node.type === "shell")) && stringHasNewLines(node) && !hasNewline3(text, locStart(node), { backwards: true });
}
function printComposedTypes(path2, print, glue) {
  return group(
    path2.map(({ isFirst }) => isFirst ? [print()] : [glue, print()], "types")
  );
}
function printNode(path2, options, print) {
  const { node } = path2;
  switch (node.kind) {
    case "program": {
      return group([
        printLines(path2, options, print),
        printDanglingComments(
          path2,
          options,
          /* sameIndent */
          true,
          (c) => !c.printed
        )
      ]);
    }
    case "expressionstatement":
      return print("expression");
    case "block":
      return [
        printLines(path2, options, print),
        printDanglingComments(path2, options, true)
      ];
    case "declare": {
      const printDeclareArguments = (path3) => {
        return join2(", ", path3.map(print, "directives"));
      };
      if (["block", "short"].includes(node.mode)) {
        return [
          "declare(",
          printDeclareArguments(path2),
          ")",
          node.mode === "block" ? " {" : ":",
          node.children.length > 0 ? indent2([hardline2, printLines(path2, options, print)]) : "",
          printDanglingComments(path2, options),
          hardline2,
          node.mode === "block" ? "}" : "enddeclare;"
        ];
      }
      return [
        "declare(",
        printDeclareArguments(path2),
        ")",
        path2.next?.kind === "inline" ? "" : ";"
      ];
    }
    case "declaredirective":
      return [print("key"), "=", print("value")];
    case "namespace":
      return [
        "namespace ",
        node.name && typeof node.name === "string" ? [node.name, node.withBrackets ? " " : ""] : "",
        node.withBrackets ? "{" : ";",
        hasDanglingComments(node) ? [" ", printDanglingComments(path2, options, true)] : "",
        node.children.length > 0 ? node.withBrackets ? indent2([hardline2, printLines(path2, options, print)]) : [
          node.children[0].kind === "inline" ? "" : [
            hardline2,
            isNextLineEmptyAfterNamespace(options.originalText, node) ? hardline2 : ""
          ],
          printLines(path2, options, print)
        ] : "",
        node.withBrackets ? [hardline2, "}"] : ""
      ];
    case "usegroup":
      return group([
        "use ",
        node.type ? [node.type, " "] : "",
        indent2([
          node.name ? [maybeStripLeadingSlashFromUse(node.name), "\\{", softline] : "",
          join2([",", line], path2.map(print, "items"))
        ]),
        node.name ? [ifBreak(shouldPrintComma(options, 7.2) ? "," : ""), softline, "}"] : ""
      ]);
    case "useitem":
      return [
        node.type ? [node.type, " "] : "",
        maybeStripLeadingSlashFromUse(node.name),
        hasDanglingComments(node) ? [" ", printDanglingComments(path2, options, true)] : "",
        node.alias ? [" as ", print("alias")] : ""
      ];
    case "class":
    case "enum":
    case "interface":
    case "trait":
      return printClass(path2, options, print);
    case "traitprecedence":
      return [
        print("trait"),
        "::",
        print("method"),
        " insteadof ",
        join2(", ", path2.map(print, "instead"))
      ];
    case "traitalias":
      return [
        node.trait ? [print("trait"), "::"] : "",
        node.method ? print("method") : "",
        " as ",
        join2(" ", [
          ...node.visibility ? [node.visibility] : [],
          ...node.as ? [print("as")] : []
        ])
      ];
    case "traituse":
      return group([
        "use ",
        indent2(group(join2([",", line], path2.map(print, "traits")))),
        node.adaptations ? [
          " {",
          node.adaptations.length > 0 ? [
            indent2([
              hardline2,
              printStatements(path2, options, print, "adaptations")
            ]),
            hardline2
          ] : hasDanglingComments(node) ? [line, printDanglingComments(path2, options, true), line] : "",
          "}"
        ] : ""
      ]);
    case "function":
    case "closure":
    case "method":
      return printFunction(path2, options, print);
    case "arrowfunc":
      return [
        node.parenthesizedExpression ? "(" : "",
        ...printAttrs(path2, options, print, { inline: true }),
        node.isStatic ? "static " : "",
        "fn",
        printArgumentsList(path2, options, print),
        node.type ? [": ", node.nullable ? "?" : "", print("type")] : "",
        " => ",
        print("body"),
        node.parenthesizedExpression ? ")" : ""
      ];
    case "parameter": {
      const visibilities = { 1: "public", 2: "protected", 4: "private" };
      const promoted = [
        node.flags ? [visibilities[node.flags], " "] : "",
        node.flagsSet ? [visibilities[node.flagsSet], "(set) "] : ""
      ];
      const name = [
        ...printAttrs(path2, options, print, { inline: true }),
        promoted,
        node.readonly ? "readonly " : "",
        node.nullable ? "?" : "",
        node.type ? [print("type"), " "] : "",
        node.byref ? "&" : "",
        node.variadic ? "..." : "",
        "$",
        print("name")
      ];
      const hooks = printPropertyHooks(path2, options, print);
      if (node.value) {
        return group([
          name,
          // see handleFunctionParameter() in ./comments.mjs - since there's
          // no node to attach comments that fall in between the parameter name
          // and value, we store them as dangling comments
          hasDanglingComments(node) ? " " : "",
          printDanglingComments(path2, options, true),
          " =",
          printAssignmentRight(
            node.name,
            node.value,
            print("value"),
            false,
            options
          ),
          hooks
        ]);
      }
      return [name, hooks];
    }
    case "variadic":
      return ["...", print("what")];
    case "property":
      return group([
        node.readonly ? "readonly " : "",
        node.type ? [node.nullable ? "?" : "", print("type"), " "] : "",
        "$",
        print("name"),
        node.value ? [
          " =",
          printAssignmentRight(
            node.name,
            node.value,
            print("value"),
            false,
            options
          )
        ] : "",
        printPropertyHooks(path2, options, print)
      ]);
    case "propertyhook": {
      const declaration = [
        ...printAttrs(path2, options, print, { inline: true }),
        node.isFinal ? "final " : "",
        node.byref ? "&" : "",
        node.name,
        node.parameter ? ["(", print("parameter"), ")"] : ""
      ];
      if (!node.body) {
        return [...declaration, ";"];
      }
      if (node.body.kind !== "block") {
        return group([
          ...declaration,
          " =>",
          printAssignmentRight(node, node.body, print("body"), false, options),
          ";"
        ]);
      }
      return [
        ...declaration,
        " {",
        indent2([hasEmptyBody(path2) ? "" : hardline2, print("body")]),
        hasEmptyBody(path2) ? "" : hardline2,
        "}"
      ];
    }
    case "propertystatement": {
      const attrs = [];
      path2.each(() => {
        attrs.push(...printAttrs(path2, options, print));
      }, "properties");
      const printed = path2.map(print, "properties");
      const hasValue = node.properties.some((property) => property.value);
      let firstProperty;
      if (printed.length === 1 && !node.properties[0].comments) {
        [firstProperty] = printed;
      } else if (printed.length > 0) {
        firstProperty = indent2(printed[0]);
      }
      const hasVisibility = node.visibility || node.visibility === null;
      return group([
        ...attrs,
        node.isAbstract ? "abstract " : "",
        node.isFinal ? "final " : "",
        hasVisibility ? [node.visibility === null ? "var" : node.visibility, ""] : "",
        // asymmetric visibility: `public private(set)`
        node.visibilitySet ? [hasVisibility ? " " : "", node.visibilitySet, "(set)"] : "",
        node.isStatic ? [hasVisibility || node.visibilitySet ? " " : "", "static"] : "",
        firstProperty ? [" ", firstProperty] : "",
        indent2(
          printed.slice(1).map((p) => [",", hasValue ? hardline2 : line, p])
        )
      ]);
    }
    case "if": {
      const parts = [];
      const body = printBodyControlStructure(path2, options, print, "body");
      const opening = group([
        "if (",
        group([indent2([softline, print("test")]), softline]),
        ")",
        body
      ]);
      parts.push(
        opening,
        isFirstChildrenInlineNode(path2) || !node.body ? "" : hardline2
      );
      if (node.alternate) {
        parts.push(node.shortForm ? "" : "} ");
        const commentOnOwnLine = hasTrailingComment(node.body) && node.body.comments.some(
          (comment) => comment.trailing && !isBlockComment(comment)
        ) || needsHardlineAfterDanglingComment(node);
        const elseOnSameLine = !commentOnOwnLine;
        parts.push(elseOnSameLine ? "" : hardline2);
        if (hasDanglingComments(node)) {
          parts.push(
            isNextLineEmpty2(options.originalText, locEnd(node.body)) ? hardline2 : "",
            printDanglingComments(path2, options, true),
            commentOnOwnLine ? hardline2 : " "
          );
        }
        parts.push(
          "else",
          group(
            node.alternate.kind === "if" ? print("alternate") : printBodyControlStructure(path2, options, print, "alternate")
          )
        );
      } else {
        parts.push(node.body ? node.shortForm ? "endif;" : "}" : "");
      }
      return parts;
    }
    case "do":
      return [
        "do",
        printBodyControlStructure(path2, options, print, "body"),
        " while (",
        group([indent2([softline, print("test")]), softline]),
        ")"
      ];
    case "while":
    case "switch":
      return group([
        node.kind,
        " (",
        group([indent2([softline, print("test")]), softline]),
        ")",
        printBodyControlStructure(path2, options, print, "body")
      ]);
    case "for": {
      const body = printBodyControlStructure(path2, options, print, "body");
      const dangling = printDanglingComments(
        path2,
        options,
        /* sameLine */
        true
      );
      const printedComments = dangling ? [dangling, softline] : "";
      if (!node.init.length && !node.test.length && !node.increment.length) {
        return [printedComments, group(["for (;;)", body])];
      }
      return [
        printedComments,
        group([
          "for (",
          group([
            indent2([
              softline,
              group(join2([",", line], path2.map(print, "init"))),
              ";",
              line,
              group(join2([",", line], path2.map(print, "test"))),
              ";",
              line,
              group(join2([",", line], path2.map(print, "increment")))
            ]),
            softline
          ]),
          ")",
          body
        ])
      ];
    }
    case "foreach": {
      const body = printBodyControlStructure(path2, options, print, "body");
      const dangling = printDanglingComments(
        path2,
        options,
        /* sameLine */
        true
      );
      const printedComments = dangling ? [dangling, softline] : "";
      return [
        printedComments,
        group([
          "foreach (",
          group([
            indent2([
              softline,
              print("source"),
              line,
              "as ",
              group(
                node.key ? indent2(join2([" =>", line], [print("key"), print("value")])) : print("value")
              )
            ]),
            softline
          ]),
          ")",
          body
        ])
      ];
    }
    case "try": {
      const parts = [];
      parts.push(
        "try",
        printBodyControlStructure(path2, options, print, "body")
      );
      if (node.catches) {
        parts.push(path2.map(print, "catches"));
      }
      if (node.always) {
        parts.push(
          " finally",
          printBodyControlStructure(path2, options, print, "always")
        );
      }
      return parts;
    }
    case "catch": {
      return [
        " catch",
        node.what ? [
          " (",
          join2(" | ", path2.map(print, "what")),
          node.variable ? [" ", print("variable")] : "",
          ")"
        ] : "",
        printBodyControlStructure(path2, options, print, "body")
      ];
    }
    case "case":
      return [
        node.test ? [
          "case ",
          node.test.comments ? indent2(print("test")) : print("test"),
          ":"
        ] : "default:",
        node.body ? node.body.children && node.body.children.length ? indent2([
          isFirstChildrenInlineNode(path2) ? "" : hardline2,
          print("body")
        ]) : "" : ""
      ];
    case "break":
    case "continue":
      if (node.level) {
        if (node.level.kind === "number" && node.level.value !== "1") {
          return [`${node.kind} `, print("level")];
        }
        return node.kind;
      }
      return node.kind;
    case "call": {
      if (node.arguments.length === 1 && isStringOnItsOwnLine(node.arguments[0], options.originalText)) {
        return [
          print("what"),
          "(",
          join2(", ", path2.map(print, "arguments")),
          ")"
        ];
      }
      if (isLookupNode(node.what)) {
        return printMemberChain(path2, options, print);
      }
      return [print("what"), printArgumentsList(path2, options, print)];
    }
    case "new": {
      const isAnonymousClassNode = node.what && node.what.kind === "class" && node.what.isAnonymous;
      if (!isAnonymousClassNode && node.arguments.length === 1 && isStringOnItsOwnLine(node.arguments[0], options.originalText)) {
        return [
          "new ",
          ...path2.call(printAttrs, "what"),
          print("what"),
          "(",
          join2(", ", path2.map(print, "arguments")),
          ")"
        ];
      }
      const parts = [];
      parts.push("new ");
      if (isAnonymousClassNode) {
        parts.push(
          node.what.leadingComments && node.what.leadingComments[0].kind === "commentblock" ? [printComments(node.what.leadingComments, options), " "] : "",
          ...path2.call(
            () => printAttrs(path2, options, print, { inline: true }),
            "what"
          ),
          node.what.isReadonly ? "readonly class" : "class",
          node.arguments.length > 0 ? [" ", printArgumentsList(path2, options, print)] : "",
          group(print("what"))
        );
      } else {
        const isExpression = ["call", "offsetlookup"].includes(node.what.kind);
        const printed = [
          isExpression ? "(" : "",
          print("what"),
          isExpression ? ")" : "",
          printArgumentsList(path2, options, print)
        ];
        parts.push(hasLeadingComment(node.what) ? indent2(printed) : printed);
      }
      return parts;
    }
    case "clone": {
      if (!node.properties) {
        return [
          "clone ",
          node.what.comments ? indent2(print("what")) : print("what")
        ];
      }
      const printedWhat = print("what");
      const printedProperties = print("properties");
      const printedArguments = [printedWhat, ",", line, printedProperties];
      const allArgsBrokenOut = () => group(["clone(", indent2([line, ...printedArguments]), line, ")"], {
        shouldBreak: true
      });
      if (!shouldGroupLastArg([node.what, node.properties])) {
        return group(
          ["clone(", indent2([softline, ...printedArguments]), softline, ")"],
          {
            shouldBreak: willBreak(printedWhat) || willBreak(printedProperties)
          }
        );
      }
      const somePrintedArgumentsWillBreak = willBreak(printedWhat) || willBreak(printedProperties);
      const simpleConcat = [
        "clone(",
        printedWhat,
        ", ",
        printedProperties,
        ")"
      ];
      return [
        somePrintedArgumentsWillBreak ? breakParent2 : "",
        conditionalGroup(
          [
            somePrintedArgumentsWillBreak ? ifBreak(allArgsBrokenOut(), simpleConcat) : simpleConcat,
            [
              "clone(",
              printedWhat,
              ", ",
              group(printedProperties, { shouldBreak: true }),
              ")"
            ],
            allArgsBrokenOut()
          ],
          { shouldBreak: willBreak(printedWhat) }
        )
      ];
    }
    case "propertylookup":
    case "nullsafepropertylookup":
    case "staticlookup":
    case "offsetlookup": {
      const { parent } = path2;
      let firstNonMemberParent;
      let i = 0;
      do {
        firstNonMemberParent = path2.getParentNode(i);
        i++;
      } while (firstNonMemberParent && isLookupNode(firstNonMemberParent));
      const hasEncapsedAncestor = getAncestorNode(path2, "encapsed");
      const shouldInline = hasEncapsedAncestor || firstNonMemberParent && (firstNonMemberParent.kind === "new" || firstNonMemberParent.kind === "assign" && firstNonMemberParent.left.kind !== "variable") || node.kind === "offsetlookup" || (isReferenceLikeNode(node.what) || node.what.kind === "variable") && ["identifier", "variable", "encapsedpart"].includes(
        node.offset.kind
      ) && parent && !isLookupNode(parent);
      return [
        print("what"),
        shouldInline ? printLookupNodes(path2, options, print) : group(indent2([softline, printLookupNodes(path2, options, print)]))
      ];
    }
    case "exit":
      return group([
        node.useDie ? "die" : "exit",
        "(",
        node.expression ? isStringOnItsOwnLine(node.expression, options.originalText) ? print("expression") : [indent2([softline, print("expression")]), softline] : printDanglingComments(path2, options),
        ")"
      ]);
    case "global":
      return group([
        "global ",
        indent2(join2([",", line], path2.map(print, "items")))
      ]);
    case "include":
      return [
        node.require ? "require" : "include",
        node.once ? "_once" : "",
        " ",
        node.target.comments ? indent2(print("target")) : print("target")
      ];
    case "label":
      return [print("name"), ":"];
    case "goto":
      return ["goto ", print("label")];
    case "throw":
      return [
        "throw ",
        node.what.comments ? indent2(print("what")) : print("what")
      ];
    case "silent":
      return ["@", print("expr")];
    case "halt":
      return [
        hasDanglingComments(node) ? [
          printDanglingComments(
            path2,
            options,
            /* sameIndent */
            true
          ),
          hardline2
        ] : "",
        "__halt_compiler();",
        node.after
      ];
    case "eval":
      return group([
        "eval(",
        isStringOnItsOwnLine(node.source, options.originalText) ? print("source") : [indent2([softline, print("source")]), softline],
        ")"
      ]);
    case "echo": {
      const printedArguments = path2.map(print, "expressions");
      let firstVariable;
      if (printedArguments.length === 1 && !node.expressions[0].comments) {
        [firstVariable] = printedArguments;
      } else if (printedArguments.length > 0) {
        firstVariable = isDocNode(node.expressions[0]) || node.expressions[0].comments ? indent2(printedArguments[0]) : dedent(printedArguments[0]);
      }
      return group([
        node.shortForm ? "" : "echo ",
        firstVariable ? firstVariable : "",
        indent2(printedArguments.slice(1).map((p) => [",", line, p]))
      ]);
    }
    case "print": {
      return [
        "print ",
        node.expression.comments ? indent2(print("expression")) : print("expression")
      ];
    }
    case "return": {
      const parts = [];
      parts.push("return");
      if (node.expr) {
        const printedExpr = print("expr");
        parts.push(" ", node.expr.comments ? indent2(printedExpr) : printedExpr);
      }
      if (hasDanglingComments(node)) {
        parts.push(
          " ",
          printDanglingComments(
            path2,
            options,
            /* sameIndent */
            true
          )
        );
      }
      return parts;
    }
    case "isset":
    case "unset":
      return group([
        node.kind,
        printArgumentsList(path2, options, print, "variables")
      ]);
    case "empty":
      return group([
        "empty(",
        indent2([softline, print("expression")]),
        softline,
        ")"
      ]);
    case "variable": {
      const { parent, grandparent: parentParent } = path2;
      const ampersand = parent.kind === "assign" ? "" : node.byref ? "&" : "";
      const dollar = parent.kind === "encapsedpart" && parent.syntax === "simple" && parent.curly || parentParent && parent.kind === "offsetlookup" && // Only the base variable of the lookup follows the `${` printed
      // by the encapsedpart; a variable in the offset position is a
      // nested variable and keeps its own `$`.
      parent.what === node && parentParent.kind === "encapsedpart" && parentParent.syntax === "simple" && parentParent.curly ? "" : "$";
      const openCurly = node.curly ? "{" : "";
      const closeCurly = node.curly ? "}" : "";
      return [ampersand, dollar, openCurly, print("name"), closeCurly];
    }
    case "constantstatement":
    case "classconstant": {
      const attrs = printAttrs(path2, options, print);
      const printed = path2.map(print, "constants");
      let firstVariable;
      if (printed.length === 1 && !node.constants[0].comments) {
        [firstVariable] = printed;
      } else if (printed.length > 0) {
        firstVariable = indent2(printed[0]);
      }
      return group([
        ...attrs,
        node.final ? "final " : "",
        node.visibility ? [node.visibility, " "] : "",
        "const",
        node.type ? [node.nullable ? " ?" : " ", print("type")] : "",
        firstVariable ? [" ", firstVariable] : "",
        indent2(printed.slice(1).map((p) => [",", hardline2, p]))
      ]);
    }
    case "constant":
      return printAssignment(
        node.name,
        print("name"),
        " =",
        node.value,
        print("value"),
        false,
        options
      );
    case "static": {
      const printed = path2.map(print, "variables");
      const hasValue = node.variables.some((item) => item.defaultValue);
      let firstVariable;
      if (printed.length === 1 && !node.variables[0].comments) {
        [firstVariable] = printed;
      } else if (printed.length > 0) {
        firstVariable = indent2(printed[0]);
      }
      return group([
        "static",
        firstVariable ? [" ", firstVariable] : "",
        indent2(
          printed.slice(1).map((p) => [",", hasValue ? hardline2 : line, p])
        )
      ]);
    }
    case "staticvariable": {
      return printAssignment(
        node.variable,
        print("variable"),
        " =",
        node.defaultValue,
        print("defaultValue"),
        false,
        options
      );
    }
    case "list":
    case "array": {
      const useShortForm = node.kind === "array" && options.phpVersion >= 5.4 || node.kind === "list" && (node.shortForm || options.phpVersion >= 7.1);
      const open = useShortForm ? "[" : [node.kind, "("];
      const close = useShortForm ? "]" : ")";
      if (node.items.length === 0) {
        if (!hasDanglingComments(node)) {
          return [open, close];
        }
        return group([
          open,
          printDanglingComments(path2, options),
          softline,
          close
        ]);
      }
      const lastElem = getLast(node.items);
      const needsForcedTrailingComma = lastElem && lastElem.kind === "noop";
      const [firstProperty] = node.items.filter((node2) => node2.kind !== "noop").sort((a, b) => locStart(a) - locStart(b));
      const isAssociative = !!(firstProperty && firstProperty.key);
      const shouldBreak = isAssociative && firstProperty && hasNewlineInRange2(
        options.originalText,
        locStart(node),
        locStart(firstProperty)
      );
      return group(
        [
          open,
          indent2([softline, printArrayItems(path2, options, print)]),
          needsForcedTrailingComma ? "," : "",
          ifBreak(
            !needsForcedTrailingComma && shouldPrintComma(options, 5) ? [
              lastElem && shouldPrintHardlineBeforeTrailingComma(lastElem) ? hardline2 : "",
              ","
            ] : ""
          ),
          printDanglingComments(path2, options, true),
          softline,
          close
        ],
        { shouldBreak }
      );
    }
    case "entry": {
      const ref = node.byRef ? "&" : "";
      const unpack = node.unpack ? "..." : "";
      return node.key ? printAssignment(
        node.key,
        print("key"),
        " =>",
        node.value,
        print("value"),
        ref,
        options
      ) : [ref, unpack, print("value")];
    }
    case "yield": {
      const printedKeyAndValue = [
        node.key ? [print("key"), " => "] : "",
        print("value")
      ];
      return [
        "yield",
        node.key || node.value ? " " : "",
        node.value && node.value.comments ? indent2(printedKeyAndValue) : printedKeyAndValue
      ];
    }
    case "yieldfrom":
      return [
        "yield from ",
        node.value.comments ? indent2(print("value")) : print("value")
      ];
    case "unary":
      return [node.type, print("what")];
    case "pre":
      return [node.type + node.type, print("what")];
    case "post":
      return [print("what"), node.type + node.type];
    case "cast":
      return [
        "(",
        node.type,
        ") ",
        node.expr.comments ? indent2(print("expr")) : print("expr")
      ];
    case "assignref":
    case "assign": {
      const hasRef = node.kind === "assignref";
      return printAssignment(
        node.left,
        print("left"),
        [" ", hasRef ? "=" : node.operator],
        node.right,
        print("right"),
        hasRef,
        options
      );
    }
    case "bin": {
      if (node.type === "|>") {
        const { parent: parent2, grandparent } = path2;
        const isStatementLevel = parent2.kind === "expressionstatement" || parent2.kind === "assign" && grandparent && grandparent.kind === "expressionstatement";
        return printPipeChain(path2, print, isStatementLevel);
      }
      const { parent, grandparent: parentParent } = path2;
      const isInsideParenthesis = node !== parent.body && (parent.kind === "if" || parent.kind === "while" || parent.kind === "switch" || parent.kind === "do");
      const parts = printBinaryExpression(
        path2,
        print,
        options,
        /* isNested */
        false,
        isInsideParenthesis
      );
      if (isInsideParenthesis) {
        return parts;
      }
      if (parent.kind === "unary" || isLookupNode(parent) && parent.kind !== "offsetlookup") {
        return group([indent2([softline, ...parts]), softline]);
      }
      const shouldNotIndent = node !== parent.body && parent.kind === "for" || parent.kind === "retif" && parentParent && parentParent.kind !== "return";
      const shouldIndentIfInlining = [
        "assign",
        "property",
        "constant",
        "staticvariable",
        "entry"
      ].includes(parent.kind);
      const samePrecedenceSubExpression = node.left.kind === "bin" && shouldFlatten(node.type, node.left.type);
      if (shouldNotIndent || shouldInlineLogicalExpression(node) && !samePrecedenceSubExpression || !shouldInlineLogicalExpression(node) && shouldIndentIfInlining) {
        return group(parts);
      }
      const rest = parts.slice(1);
      return group([
        // Don't include the initial expression in the indentation
        // level. The first item is guaranteed to be the first
        // left-most expression.
        parts.length > 0 ? parts[0] : "",
        indent2(rest)
      ]);
    }
    case "retif": {
      const parts = [];
      const { parent } = path2;
      let currentParent;
      let i = 0;
      do {
        currentParent = path2.getParentNode(i);
        i++;
      } while (currentParent && currentParent.kind === "retif");
      const firstNonRetifParent = currentParent || parent;
      const printedFalseExpr = node.falseExpr.kind === "bin" ? indent2(print("falseExpr")) : print("falseExpr");
      const part = [
        node.trueExpr ? line : " ",
        "?",
        node.trueExpr ? [
          " ",
          node.trueExpr.kind === "bin" ? indent2(print("trueExpr")) : print("trueExpr"),
          line
        ] : "",
        ":",
        node.trueExpr ? [" ", printedFalseExpr] : [
          shouldInlineRetifFalseExpression(node.falseExpr) ? " " : line,
          printedFalseExpr
        ]
      ];
      parts.push(part);
      const maybeGroup = (doc) => parent === firstNonRetifParent ? group(doc) : doc;
      const parentParent = path2.grandparent;
      const pureParent = parent.kind === "cast" && parentParent ? parentParent : parent;
      const breakLookupNodes = [
        "propertylookup",
        "nullsafepropertylookup",
        "staticlookup"
      ];
      const breakClosingParens = breakLookupNodes.includes(pureParent.kind);
      const printedTest = print("test");
      if (!node.trueExpr) {
        const printed = [
          printedTest,
          pureParent.kind === "bin" || ["print", "echo", "return", "include"].includes(
            firstNonRetifParent.kind
          ) ? indent2(parts) : parts
        ];
        if (pureParent.kind === "call" && pureParent.what === node || pureParent.kind === "unary" || isLookupNode(pureParent) && pureParent.kind !== "offsetlookup") {
          return group([indent2([softline, printed]), softline]);
        }
        return maybeGroup(printed);
      }
      return maybeGroup([
        node.test.kind === "retif" ? indent2(printedTest) : printedTest,
        indent2(parts),
        breakClosingParens ? softline : ""
      ]);
    }
    case "boolean":
      return node.value ? "true" : "false";
    case "number":
      return printNumber(node.value);
    case "string": {
      const { parent } = path2;
      if (parent.kind === "encapsedpart") {
        const parentParent = path2.grandparent;
        let closingTagIndentation = 0;
        const flexible = options.phpVersion >= 7.3;
        let linebreak = literalline;
        if (parentParent.type === "heredoc") {
          linebreak = flexible ? hardline2 : literalline;
          const lines = parentParent.raw.split("\n");
          closingTagIndentation = lines[lines.length - 1].search(/\S/);
          if (closingTagIndentation === -1) {
            closingTagIndentation = lines[lines.length - 2].search(/\S/);
          }
        }
        return join2(
          linebreak,
          node.raw.split("\n").map(
            (s, i) => i > 0 || node.loc.start.column === 0 ? s.substring(closingTagIndentation) : s
          )
        );
      }
      const quote = useDoubleQuote(node, options) ? '"' : "'";
      let stringValue = node.raw;
      if (node.raw[0] === "b") {
        stringValue = stringValue.slice(1);
      }
      if (['"', "'"].includes(stringValue[0])) {
        stringValue = stringValue.substr(1);
      }
      if (['"', "'"].includes(stringValue[stringValue.length - 1])) {
        stringValue = stringValue.substr(0, stringValue.length - 1);
      }
      return [
        node.raw[0] === "b" ? "b" : "",
        quote,
        join2(literalline, stringValue.split("\n")),
        quote
      ];
    }
    case "intersectiontype": {
      return printComposedTypes(path2, print, "&");
    }
    case "uniontype": {
      return printComposedTypes(path2, print, "|");
    }
    case "encapsedpart": {
      const open = node.syntax === "simple" && node.curly || node.syntax === "complex" ? [node.curly ? "$" : "", "{"] : "";
      const close = node.syntax === "simple" && node.curly || node.syntax === "complex" ? "}" : "";
      return [open, print("expression"), close];
    }
    case "encapsed":
      switch (node.type) {
        case "string":
        case "shell":
        case "heredoc": {
          const flexible = options.phpVersion >= 7.3;
          const linebreak = flexible ? hardline2 : literalline;
          return [
            getEncapsedQuotes(node),
            // Respect `indent` for `heredoc` nodes
            node.type === "heredoc" ? linebreak : "",
            ...path2.map(print, "value"),
            getEncapsedQuotes(node, { opening: false }),
            node.type === "heredoc" && docShouldHaveTrailingNewline(path2) ? hardline2 : ""
          ];
        }
        /* c8 ignore next 2 */
        default:
          throw new Error(`Have not implemented kind ${node.type} yet.`);
      }
    case "inline":
      return join2(
        literalline,
        node.raw.replace("___PSEUDO_INLINE_PLACEHOLDER___", "").split("\n")
      );
    case "magic":
      return node.value;
    case "nowdoc": {
      const flexible = options.phpVersion >= 7.3;
      const linebreak = flexible ? hardline2 : literalline;
      return [
        "<<<'",
        node.label,
        "'",
        linebreak,
        join2(linebreak, node.value.split("\n")),
        linebreak,
        node.label,
        docShouldHaveTrailingNewline(path2) ? hardline2 : ""
      ];
    }
    case "name":
      return [node.resolution === "rn" ? "namespace\\" : "", node.name];
    case "literal":
      return print("value");
    case "parentreference":
      return "parent";
    case "selfreference":
      return "self";
    case "staticreference":
      return "static";
    case "typereference":
      return node.name;
    case "nullkeyword":
      return "null";
    case "identifier": {
      const { parent } = path2;
      if (parent.kind === "method") {
        node.name = normalizeMagicMethodName(node.name);
      }
      return print("name");
    }
    case "match": {
      const arms = path2.map(() => {
        const armNode = path2.node;
        const maybeLeadingComment = hasLeadingComment(armNode) ? [printComments(armNode.leadingComments, options), hardline2] : [];
        const maybeTrailingComma = !path2.isLast || options.trailingCommaPHP ? "," : "";
        const maybeTrailingComment = hasTrailingComment(armNode) ? [
          " ",
          printComments(
            armNode.comments.filter((c) => c.trailing),
            options
          )
        ] : [];
        const conds = armNode.conds === null ? "default" : path2.map(
          ({ isFirst }) => [",", line, print()].slice(isFirst ? 2 : 0),
          "conds"
        );
        const body = print("body");
        const maybeEmptyLineBetweenArms = !path2.isFirst && isPreviousLineEmpty2(options.originalText, locStart(armNode)) ? hardline2 : "";
        return [
          "",
          hardline2,
          maybeEmptyLineBetweenArms,
          ...maybeLeadingComment,
          group([
            group([conds, indent2(line)]),
            "=> ",
            body,
            maybeTrailingComma,
            ...maybeTrailingComment
          ])
        ].slice(!path2.isFirst ? 0 : 1);
      }, "arms");
      return group([
        "match (",
        group([indent2([softline, print("cond")]), softline]),
        ") {",
        group(indent2([...arms])),
        " ",
        softline,
        "}"
      ]);
    }
    case "noop":
      return node.comments ? printComments(node.comments, options) : "";
    case "namedargument":
      return [node.name, ": ", print("value")];
    case "enumcase":
      return group([
        ...printAttrs(path2, options, print),
        "case ",
        print("name"),
        node.value ? [
          " =",
          printAssignmentRight(
            node.name,
            node.value,
            print("value"),
            false,
            options
          )
        ] : ""
      ]);
    case "variadicplaceholder":
      return "...";
    /* c8 ignore next 3 */
    case "error":
    default:
      throw new Error(`Have not implemented kind '${node.kind}' yet.`);
  }
}
var printer_default = genericPrint;

// node_modules/@prettier/plugin-php/src/clean.mjs
var ignoredProperties = /* @__PURE__ */ new Set([
  "loc",
  "range",
  "raw",
  "comments",
  "leadingComments",
  "trailingComments",
  "parenthesizedExpression",
  "parent",
  "prev",
  "start",
  "end",
  "tokens",
  "errors",
  "extra"
]);
function clean(node, newObj) {
  if (node.kind === "string") {
    delete newObj.isDoubleQuote;
  }
  if (["array", "list"].includes(node.kind)) {
    delete newObj.shortForm;
  }
  if (node.kind === "inline") {
    if (node.value.includes("___PSEUDO_INLINE_PLACEHOLDER___")) {
      return null;
    }
    newObj.value = newObj.value.replace(/\n/g, "");
  }
  if ((node.kind === "continue" || node.kind === "break") && node.level) {
    const { level } = newObj;
    if (level.kind === "number") {
      newObj.level = level.value === "1" ? null : level;
    }
  }
  if (node.kind === "block") {
    if (node.children.length === 1 && node.children[0].kind === "block") {
      while (newObj.children[0].kind === "block") {
        newObj.children = newObj.children[0].children;
      }
    }
  }
  if (node.kind === "number") {
    newObj.value = printNumber(node.value);
  }
  const statements = ["foreach", "for", "if", "while", "do"];
  if (statements.includes(node.kind)) {
    if (node.body && node.body.kind !== "block") {
      newObj.body = {
        kind: "block",
        children: [newObj.body]
      };
    } else {
      newObj.body = newObj.body ? newObj.body : null;
    }
    if (node.alternate && node.alternate.kind !== "block") {
      newObj.alternate = {
        kind: "block",
        children: [newObj.alternate]
      };
    } else {
      newObj.alternate = newObj.alternate ? newObj.alternate : null;
    }
  }
  if (node.kind === "usegroup" && typeof node.name === "string") {
    newObj.name = newObj.name.replace(/^\\/, "");
  }
  if (node.kind === "useitem") {
    newObj.name = newObj.name.replace(/^\\/, "");
  }
  if (node.kind === "method" && node.name.kind === "identifier") {
    newObj.name.name = normalizeMagicMethodName(newObj.name.name);
  }
  if (Array.isArray(node.attrGroups) && node.attrGroups.length > 1) {
    newObj.attrGroups = [
      {
        ...newObj.attrGroups[0],
        attrs: newObj.attrGroups.flatMap((attrGroup) => attrGroup.attrs)
      }
    ];
  }
  if (node.kind === "noop") {
    return null;
  }
}
clean.ignoredProperties = ignoredProperties;
var clean_default = clean;

// node_modules/@prettier/plugin-php/src/pragma.mjs
var reHasPragma = /@prettier|@format/;
var getPageLevelDocBlock = memoize((text) => {
  const parsed = parser_default(text);
  const [firstChild] = parsed.children;
  const [firstDocBlock] = parsed.comments.filter(
    (el) => el.kind === "commentblock"
  );
  if (firstChild && firstDocBlock && firstDocBlock.loc.start.line < firstChild.loc.start.line) {
    return firstDocBlock;
  }
});
function hasPragma(text) {
  if (!reHasPragma.test(text)) {
    return false;
  }
  const pageLevelDocBlock = getPageLevelDocBlock(text);
  if (pageLevelDocBlock) {
    const { value } = pageLevelDocBlock;
    return reHasPragma.test(value);
  }
  return false;
}
function injectPragma(docblock) {
  let lines = docblock.split("\n");
  if (lines.length === 1) {
    const [, line2] = /\/*\*\*(.*)\*\//.exec(lines[0]);
    lines = ["/**", ` * ${line2.trim()}`, " */"];
  }
  const pragmaIndex = lines.findIndex((line2) => /@\S/.test(line2)) || 1;
  lines.splice(pragmaIndex, 0, " * @format");
  return lines.join("\n");
}
function insertPragma(text) {
  const pageLevelDocBlock = getPageLevelDocBlock(text);
  if (pageLevelDocBlock) {
    const {
      start: { offset: startOffset },
      end: { offset: endOffset }
    } = pageLevelDocBlock.loc;
    const before = text.substring(0, startOffset);
    const after2 = text.substring(endOffset);
    return `${before}${injectPragma(pageLevelDocBlock.value, text)}${after2}`;
  }
  const openTag = "<?php";
  if (!text.startsWith(openTag)) {
    return text;
  }
  const splitAt = openTag.length;
  const phpTag = text.substring(0, splitAt);
  const after = text.substring(splitAt);
  return `${phpTag}
/** 
 * @format 
 */
${after}`;
}

// node_modules/@prettier/plugin-php/src/index.mjs
var { join: join3, hardline: hardline3 } = doc_exports.builders;
function createLanguage(linguistData, { extend, override }) {
  const language = {};
  for (const key in linguistData) {
    const newKey = key === "languageId" ? "linguistLanguageId" : key;
    language[newKey] = linguistData[key];
  }
  if (extend) {
    for (const key in extend) {
      language[key] = (language[key] || []).concat(extend[key]);
    }
  }
  for (const key in override) {
    language[key] = override[key];
  }
  return language;
}
var languages = [
  createLanguage(PHP_default, {
    override: {
      parsers: ["php"],
      vscodeLanguageIds: ["php"]
    }
  }),
  createLanguage(HTML_2b_PHP_default, {
    override: {
      parsers: ["php"],
      vscodeLanguageIds: ["php"]
    }
  })
];
var parsers = {
  php: {
    parse: parser_default,
    astFormat: "php",
    locStart,
    locEnd,
    hasPragma
  }
};
var ignoredKeys = /* @__PURE__ */ new Set([
  "kind",
  "loc",
  "errors",
  "extra",
  "comments",
  "leadingComments",
  "enclosingNode",
  "precedingNode",
  "followingNode"
]);
function getVisitorKeys(node, nonTraversableKeys) {
  return Object.keys(node).filter(
    (key) => !nonTraversableKeys.has(key) && !ignoredKeys.has(key)
  );
}
var printers = {
  php: {
    print: printer_default,
    getVisitorKeys,
    insertPragma,
    massageAstNode: clean_default,
    getCommentChildNodes,
    canAttachComment,
    isBlockComment,
    handleComments: {
      ownLine: handleOwnLineComment,
      endOfLine: handleEndOfLineComment,
      remaining: handleRemainingComment
    },
    willPrintOwnComments(path2) {
      const { node } = path2;
      return node && node.kind === "noop";
    },
    printComment(path2) {
      const comment = path2.node;
      switch (comment.kind) {
        case "commentblock": {
          if (!comment.value.includes("\n")) {
            return comment.value;
          }
          const lines = comment.value.split("\n");
          if (lines.slice(1, lines.length - 1).every((line2) => line2.trim()[0] === "*")) {
            return join3(
              hardline3,
              lines.map(
                (line2, index) => (index > 0 ? " " : "") + (index < lines.length - 1 ? line2.trim() : line2.trimLeft())
              )
            );
          }
          return comment.value;
        }
        case "commentline": {
          return comment.value.trimRight();
        }
        /* c8 ignore next 2 */
        default:
          throw new Error(`Not a comment: ${JSON.stringify(comment)}`);
      }
    },
    hasPrettierIgnore(path2) {
      const isSimpleIgnore = (comment) => comment.value.includes("prettier-ignore") && !comment.value.includes("prettier-ignore-start") && !comment.value.includes("prettier-ignore-end");
      const { node, parent: parentNode } = path2;
      return node && node.kind !== "classconstant" && node.comments && node.comments.length > 0 && node.comments.some(isSimpleIgnore) || // For proper formatting, the classconstant ignore formatting should
      // run on the "constant" child
      node && node.kind === "constant" && parentNode && parentNode.kind === "classconstant" && parentNode.comments && parentNode.comments.length > 0 && parentNode.comments.some(isSimpleIgnore);
    }
  }
};
var defaultOptions = {
  tabWidth: 4
};
export {
  defaultOptions,
  languages,
  options_default as options,
  parsers,
  printers
};
