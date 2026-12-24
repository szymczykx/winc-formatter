import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  __commonJS
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/s.color/lib/HandleGet.js
var require_HandleGet = __commonJS({
  "node_modules/s.color/lib/HandleGet.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function HandleGetHex(type, color, options) {
      var isLong = color.b > 1 || color.g > 1 || color.r > 1;
      var alpha = Math.round(color.a > 1 ? color.a : color.a * 255).toString(16);
      var red = Math.round(isLong ? color.r : color.r * 255).toString(16);
      var green = Math.round(isLong ? color.g : color.g * 255).toString(16);
      var blue = Math.round(isLong ? color.b : color.b * 255).toString(16);
      if (options && options.UpperCaseHex) {
        alpha = alpha.toUpperCase();
        red = red.toUpperCase();
        green = green.toUpperCase();
        blue = blue.toUpperCase();
      }
      switch (type) {
        case "hex":
          return "#" + (red.length === 1 ? "0" + red : red).concat(green.length === 1 ? "0" + green : green).concat(blue.length === 1 ? "0" + blue : blue).concat(alpha.length === 1 ? "0" + alpha : alpha);
        case "hex-short":
          return "#" + red.substring(0, 1).concat(green.substring(0, 1)).concat(blue.substring(0, 1)).concat(alpha.substring(0, 1));
        case "hex-without-alpha":
          return "#" + (red.length === 1 ? "0" + red : red).concat(green.length === 1 ? "0" + green : green).concat(blue.length === 1 ? "0" + blue : blue);
        case "hex-without-alpha-short":
          return "#" + red.substring(0, 1).concat(green.substring(0, 1)).concat(blue.substring(0, 1));
      }
    }
    exports.HandleGetHex = HandleGetHex;
  }
});

// node_modules/s.color/lib/regex.js
var require_regex = __commonJS({
  "node_modules/s.color/lib/regex.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function isValidHex(text) {
      return /^#[a-fA-F\d]{3,4}$|^#[a-fA-F\d]{6}$|^#[a-fA-F\d]{8}$/.test(text);
    }
    exports.isValidHex = isValidHex;
    function isValidRGB(text) {
      return /rgba?\([\d. ]+[, ][\d. ]+[, ][\d. ]+([, ][\d. ]+)?\)/.test(text);
    }
    exports.isValidRGB = isValidRGB;
  }
});

// node_modules/s.color/lib/validators.js
var require_validators = __commonJS({
  "node_modules/s.color/lib/validators.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var regex_1 = require_regex();
    function isValidStringColor(input) {
      if (regex_1.isValidHex(input) || regex_1.isValidRGB(input)) {
        return input;
      } else {
        console.warn("[S.Color] Invalid String Input:", input);
        return null;
      }
    }
    exports.isValidStringColor = isValidStringColor;
  }
});

// node_modules/s.color/lib/ColorTypes.js
var require_ColorTypes = __commonJS({
  "node_modules/s.color/lib/ColorTypes.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var validators_1 = require_validators();
    var RGBColor = (
      /** @class */
      /* @__PURE__ */ (function() {
        function RGBColor2(r, g, b, a) {
          this.r = r;
          this.g = g;
          this.b = b;
          this.a = a !== void 0 ? a : 1;
        }
        return RGBColor2;
      })()
    );
    exports.RGBColor = RGBColor;
    var HSVColor = (
      /** @class */
      /* @__PURE__ */ (function() {
        function HSVColor2(h, s, v, a) {
          this.h = h;
          this.s = s;
          this.v = v;
          this.a = a !== void 0 ? a : 1;
        }
        return HSVColor2;
      })()
    );
    exports.HSVColor = HSVColor;
    var StringColor = (
      /** @class */
      /* @__PURE__ */ (function() {
        function StringColor2(color) {
          var newColor = validators_1.isValidStringColor(color);
          this.color = newColor !== null ? newColor : "#0000";
        }
        return StringColor2;
      })()
    );
    exports.StringColor = StringColor;
  }
});

// node_modules/s.color/lib/HandleSet.js
var require_HandleSet = __commonJS({
  "node_modules/s.color/lib/HandleSet.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var validators_1 = require_validators();
    var ColorTypes_1 = require_ColorTypes();
    function ConvertString(input, return255, alpha255) {
      if (validators_1.isValidStringColor(input)) {
        if (input.startsWith("#")) {
          return HandleConvertHexString(input, return255, alpha255);
        } else if (input.startsWith("rgb")) {
          return HandleConvertRgbString(input, return255);
        }
      }
    }
    exports.ConvertString = ConvertString;
    function HandleConvertHexString(text, return255, alpha255) {
      var color = { red: 0, green: 0, blue: 0, alpha: 0 };
      var raw = text.replace("#", "");
      var length = raw.length;
      var modulo = length % 3;
      color.red = length > 4 ? parseInt(raw.substring(0, 2), 16) : parseInt(raw.substring(0, 1).concat(raw.substring(0, 1)), 16);
      color.green = length > 4 ? parseInt(raw.substring(2, 4), 16) : parseInt(raw.substring(1, 2).concat(raw.substring(1, 2)), 16);
      color.blue = length > 4 ? parseInt(raw.substring(4, 6), 16) : parseInt(raw.substring(2, 3).concat(raw.substring(2, 3)), 16);
      if (modulo) {
        color.alpha = length > 4 ? parseInt(raw.substring(length - modulo, length), 16) : parseInt(raw.substring(length - modulo, length).concat(raw.substring(length - modulo, length)), 16);
        color.alpha = alpha255 ? color.alpha : color.alpha / 255;
      } else {
        color.alpha = 1;
      }
      return new ColorTypes_1.RGBColor(return255 ? color.red : color.red / 255, return255 ? color.green : color.green / 255, return255 ? color.blue : color.blue / 255, color.alpha);
    }
    exports.HandleConvertHexString = HandleConvertHexString;
    function HandleConvertRgbString(text, return255) {
      var split = text.split(/,|\b /g);
      return new ColorTypes_1.RGBColor(parseInt(split[0].replace(/\D/g, "")) / (return255 ? 1 : 255), parseInt(split[1].replace(/\D/g, "")) / (return255 ? 1 : 255), parseInt(split[2].replace(/\D/g, "")) / (return255 ? 1 : 255), split[3] ? parseFloat(split[3].replace(/[^\.\d]/g, "")) : 1);
    }
  }
});

// node_modules/s.color/lib/utils.js
var require_utils = __commonJS({
  "node_modules/s.color/lib/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var ColorConverters_1 = require_ColorConverters();
    var ColorTypes_1 = require_ColorTypes();
    function GetReadableTextColor(color) {
      if (typeof color === "string") {
        var rgb = ColorConverters_1.StringToRGB(color);
        return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3 > 0.5 ? "#000" : "#fff";
      } else if (color instanceof ColorTypes_1.StringColor) {
        var rgb = ColorConverters_1.StringToRGB(color.color);
        return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3 > 0.5 ? "#000" : "#fff";
      } else if (color instanceof ColorTypes_1.RGBColor) {
        var isLong = color.b > 1 || color.g > 1 || color.r > 1;
        var v = isLong ? 255 : 1;
        return (color.r * 299 + color.g * 587 + color.b * 114) / 1e3 > 0.5 ? new ColorTypes_1.RGBColor(0, 0, 0) : new ColorTypes_1.RGBColor(v, v, v);
      } else if (color instanceof ColorTypes_1.HSVColor) {
        var rgb = ColorConverters_1.HSVToRGB(color);
        return (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1e3 > 0.5 ? new ColorTypes_1.HSVColor(0, 0, 0) : new ColorTypes_1.HSVColor(0, 0, color.s > 1 || color.v > 1 ? 100 : 1);
      }
    }
    exports.GetReadableTextColor = GetReadableTextColor;
    function ShiftHue(hsv, value) {
      if (value > 360)
        value = value % 360;
      else if (value < 0)
        value = -(Math.abs(value) % 360);
      hsv.h = hsv.h + value <= 360 ? hsv.h + value : hsv.h + value - 360;
      return hsv;
    }
    exports.ShiftHue = ShiftHue;
    function convertCssColorToHex(color) {
      if (cssColors[color.toLowerCase()] !== void 0)
        return cssColors[color.toLowerCase()];
      return color;
    }
    exports.convertCssColorToHex = convertCssColorToHex;
    var cssColors = {
      aliceblue: "#f0f8ff",
      antiquewhite: "#faebd7",
      aqua: "#00ffff",
      aquamarine: "#7fffd4",
      azure: "#f0ffff",
      beige: "#f5f5dc",
      bisque: "#ffe4c4",
      black: "#000000",
      blanchedalmond: "#ffebcd",
      blue: "#0000ff",
      blueviolet: "#8a2be2",
      brown: "#a52a2a",
      burlywood: "#deb887",
      cadetblue: "#5f9ea0",
      chartreuse: "#7fff00",
      chocolate: "#d2691e",
      coral: "#ff7f50",
      cornflowerblue: "#6495ed",
      cornsilk: "#fff8dc",
      crimson: "#dc143c",
      cyan: "#00ffff",
      darkblue: "#00008b",
      darkcyan: "#008b8b",
      darkgoldenrod: "#b8860b",
      darkgray: "#a9a9a9",
      darkgreen: "#006400",
      darkkhaki: "#bdb76b",
      darkmagenta: "#8b008b",
      darkolivegreen: "#556b2f",
      darkorange: "#ff8c00",
      darkorchid: "#9932cc",
      darkred: "#8b0000",
      darksalmon: "#e9967a",
      darkseagreen: "#8fbc8f",
      darkslateblue: "#483d8b",
      darkslategray: "#2f4f4f",
      darkturquoise: "#00ced1",
      darkviolet: "#9400d3",
      deeppink: "#ff1493",
      deepskyblue: "#00bfff",
      dimgray: "#696969",
      dodgerblue: "#1e90ff",
      firebrick: "#b22222",
      floralwhite: "#fffaf0",
      forestgreen: "#228b22",
      fuchsia: "#ff00ff",
      gainsboro: "#dcdcdc",
      ghostwhite: "#f8f8ff",
      gold: "#ffd700",
      goldenrod: "#daa520",
      gray: "#808080",
      green: "#008000",
      greenyellow: "#adff2f",
      honeydew: "#f0fff0",
      hotpink: "#ff69b4",
      indianred: "#cd5c5c",
      indigo: "#4b0082",
      ivory: "#fffff0",
      khaki: "#f0e68c",
      lavender: "#e6e6fa",
      lavenderblush: "#fff0f5",
      lawngreen: "#7cfc00",
      lemonchiffon: "#fffacd",
      lightblue: "#add8e6",
      lightcoral: "#f08080",
      lightcyan: "#e0ffff",
      lightgoldenrodyellow: "#fafad2",
      lightgrey: "#d3d3d3",
      lightgreen: "#90ee90",
      lightpink: "#ffb6c1",
      lightsalmon: "#ffa07a",
      lightseagreen: "#20b2aa",
      lightskyblue: "#87cefa",
      lightslategray: "#778899",
      lightsteelblue: "#b0c4de",
      lightyellow: "#ffffe0",
      lime: "#00ff00",
      limegreen: "#32cd32",
      linen: "#faf0e6",
      magenta: "#ff00ff",
      maroon: "#800000",
      mediumaquamarine: "#66cdaa",
      mediumblue: "#0000cd",
      mediumorchid: "#ba55d3",
      mediumpurple: "#9370d8",
      mediumseagreen: "#3cb371",
      mediumslateblue: "#7b68ee",
      mediumspringgreen: "#00fa9a",
      mediumturquoise: "#48d1cc",
      mediumvioletred: "#c71585",
      midnightblue: "#191970",
      mintcream: "#f5fffa",
      mistyrose: "#ffe4e1",
      moccasin: "#ffe4b5",
      navajowhite: "#ffdead",
      navy: "#000080",
      oldlace: "#fdf5e6",
      olive: "#808000",
      olivedrab: "#6b8e23",
      orange: "#ffa500",
      orangered: "#ff4500",
      orchid: "#da70d6",
      palegoldenrod: "#eee8aa",
      palegreen: "#98fb98",
      paleturquoise: "#afeeee",
      palevioletred: "#d87093",
      papayawhip: "#ffefd5",
      peachpuff: "#ffdab9",
      peru: "#cd853f",
      pink: "#ffc0cb",
      plum: "#dda0dd",
      powderblue: "#b0e0e6",
      purple: "#800080",
      rebeccapurple: "#663399",
      red: "#ff0000",
      rosybrown: "#bc8f8f",
      royalblue: "#4169e1",
      saddlebrown: "#8b4513",
      salmon: "#fa8072",
      sandybrown: "#f4a460",
      seagreen: "#2e8b57",
      seashell: "#fff5ee",
      sienna: "#a0522d",
      silver: "#c0c0c0",
      skyblue: "#87ceeb",
      slateblue: "#6a5acd",
      slategray: "#708090",
      snow: "#fffafa",
      springgreen: "#00ff7f",
      steelblue: "#4682b4",
      tan: "#d2b48c",
      teal: "#008080",
      thistle: "#d8bfd8",
      tomato: "#ff6347",
      turquoise: "#40e0d0",
      violet: "#ee82ee",
      wheat: "#f5deb3",
      white: "#ffffff",
      whitesmoke: "#f5f5f5",
      yellow: "#ffff00",
      yellowgreen: "#9acd32"
    };
  }
});

// node_modules/s.color/lib/ColorConverters.js
var require_ColorConverters = __commonJS({
  "node_modules/s.color/lib/ColorConverters.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var ColorTypes_1 = require_ColorTypes();
    var HandleSet_1 = require_HandleSet();
    var validators_1 = require_validators();
    var HandleGet_1 = require_HandleGet();
    var utils_1 = require_utils();
    function RGBToHSV(color, is255) {
      var isLong = is255 ? true : color.b > 1 || color.g > 1 || color.r > 1;
      if (isLong) {
        color = { a: color.a, b: color.b / 255, g: color.g / 255, r: color.r / 255 };
      }
      var cMax = Math.max(color.r, color.g, color.b);
      var cMin = Math.min(color.r, color.g, color.b);
      var diff = cMax - cMin;
      var hue = cMax === 1 && cMin === 1 ? 0 : cMax === 0 && cMin === 0 ? 0 : cMax === color.r ? (60 * ((color.g - color.b) / diff) + 360) % 360 : cMax === color.g ? (60 * ((color.b - color.r) / diff) + 120) % 360 : cMax === color.b ? (60 * ((color.r - color.g) / diff) + 240) % 360 : 0;
      var saturation;
      if (cMax === 0) {
        saturation = 0;
      } else {
        saturation = diff / cMax * 100;
      }
      return new ColorTypes_1.HSVColor(hue ? hue : 0, saturation, cMax * 100, color.a);
    }
    exports.RGBToHSV = RGBToHSV;
    function HSVToRGB(hsv, is100) {
      var isLong = is100 ? true : hsv.s > 1 || hsv.v > 1;
      if (isLong) {
        hsv = { a: hsv.a, h: hsv.h, s: hsv.s / 100, v: hsv.v / 100 };
      }
      var f = function(n, k) {
        if (k === void 0) {
          k = (n + hsv.h / 60) % 6;
        }
        return hsv.v - hsv.v * hsv.s * Math.max(Math.min(k, 4 - k, 1), 0);
      };
      if (isLong) {
        return new ColorTypes_1.RGBColor(f(5) * 255, f(3) * 255, f(1) * 255, hsv.a);
      } else {
        return new ColorTypes_1.RGBColor(f(5), f(3), f(1), hsv.a);
      }
    }
    exports.HSVToRGB = HSVToRGB;
    function StringToRGB(input, return255, alpha255) {
      input = utils_1.convertCssColorToHex(input);
      if (validators_1.isValidStringColor(input)) {
        return HandleSet_1.ConvertString(input, return255, alpha255);
      }
      return null;
    }
    exports.StringToRGB = StringToRGB;
    function StringToHVS(input, return255, alpha255) {
      input = utils_1.convertCssColorToHex(input);
      if (validators_1.isValidStringColor(input)) {
        return RGBToHSV(HandleSet_1.ConvertString(input, return255, alpha255));
      }
      return null;
    }
    exports.StringToHVS = StringToHVS;
    function HSVToHEX(hsv, options) {
      if (hsv.s > 1 || hsv.v > 1 || options && options.isLong) {
        hsv.s = hsv.s / 100;
        hsv.v = hsv.v / 100;
      }
      var f = function(n, k) {
        if (k === void 0) {
          k = (n + hsv.h / 60) % 6;
        }
        return hsv.v - hsv.v * hsv.s * Math.max(Math.min(k, 4 - k, 1), 0);
      };
      return HandleGet_1.HandleGetHex(options && options.type ? options.type : "hex", {
        r: f(5),
        g: f(3),
        b: f(1),
        a: hsv.a
      });
    }
    exports.HSVToHEX = HSVToHEX;
    function RGBToHEX(color, type) {
      return HandleGet_1.HandleGetHex(type ? type : "hex", {
        r: color.r,
        g: color.g,
        b: color.b,
        a: color.a
      });
    }
    exports.RGBToHEX = RGBToHEX;
  }
});

// node_modules/s.color/lib/index.js
var require_lib = __commonJS({
  "node_modules/s.color/lib/index.js"(exports) {
    "use strict";
    function __export(m) {
      for (var p in m) if (!exports.hasOwnProperty(p)) exports[p] = m[p];
    }
    Object.defineProperty(exports, "__esModule", { value: true });
    var HandleGet_1 = require_HandleGet();
    var HandleSet_1 = require_HandleSet();
    var ColorTypes_1 = require_ColorTypes();
    var ColorConverters_1 = require_ColorConverters();
    __export(require_ColorTypes());
    __export(require_ColorConverters());
    __export(require_regex());
    __export(require_validators());
    __export(require_utils());
    var Color = (
      /** @class */
      (function() {
        function Color2(input) {
          this.Set(input);
        }
        Color2.prototype.Get = function(type, options) {
          if (type !== void 0) {
            if (type.startsWith("hex")) {
              return HandleGet_1.HandleGetHex(type, this.color, options);
            } else {
              switch (type) {
                case "rgb":
                  return "rgb(" + Math.round(this.color.r * 255) + ", " + Math.round(this.color.g * 255) + ", " + Math.round(this.color.b * 255) + ")";
                case "rgba":
                  return "rgba(" + Math.round(this.color.r * 255) + ", " + Math.round(this.color.g * 255) + ", " + Math.round(this.color.b * 255) + ", " + this.color.a.toFixed(2).toString() + ")";
                case "object":
                  return this.color;
                case "hsv":
                  return ColorConverters_1.RGBToHSV(this.color);
              }
            }
          } else {
            return this.color;
          }
        };
        Color2.prototype.Set = function(input) {
          if (typeof input === "object") {
            this.color = new ColorTypes_1.RGBColor(input.r === void 0 ? 1 : input.r > 1 ? input.r / 255 : input.r, input.g === void 0 ? 1 : input.g > 1 ? input.g / 255 : input.g, input.b === void 0 ? 1 : input.b > 1 ? input.b / 255 : input.b, input.a === void 0 ? 1 : input.a > 1 ? input.a / 255 : input.a);
          } else if (typeof input === "string") {
            var tempColor = HandleSet_1.ConvertString(input);
            this.color = tempColor === null ? this.color : tempColor;
          } else {
            this.color = new ColorTypes_1.RGBColor(0, 0, 0, 0);
          }
        };
        return Color2;
      })()
    );
    exports.default = Color;
  }
});

// node_modules/suf-log/dist/utils.js
var require_utils2 = __commonJS({
  "node_modules/suf-log/dist/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.addReset = exports.getColumn = exports.pad = exports.removeNodeStyles = exports.maxTableColumnLength = exports.ANSICodes = exports.stringColorToAnsiColor = exports.SetLoggerEnvironment = exports.defaultLogTableOptions = exports.isBrowser = void 0;
    var s_color_1 = require_lib();
    exports.isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined";
    exports.defaultLogTableOptions = { padding: 0, spacing: 1 };
    function SetLoggerEnvironment(env) {
      exports.isBrowser = env === "browser";
    }
    exports.SetLoggerEnvironment = SetLoggerEnvironment;
    function stringColorToAnsiColor(type, color) {
      if (!color) {
        return void 0;
      }
      var _a = s_color_1.StringToRGB(color, true), r = _a.r, g = _a.g, b = _a.b;
      return ANSICodes(type) + ";2;" + r + ";" + g + ";" + b + ";";
    }
    exports.stringColorToAnsiColor = stringColorToAnsiColor;
    function ANSICodes(type) {
      switch (type) {
        case "reset":
          return "0";
        case "bold":
          return "1";
        case "color":
          return "38";
        case "background":
          return "48";
      }
    }
    exports.ANSICodes = ANSICodes;
    function maxTableColumnLength(column) {
      var max = 0;
      for (var i = 0; i < column.length; i++) {
        var field = column[i];
        if (field) {
          var length_1 = removeNodeStyles(typeof field === "object" ? field.message : field).length;
          max = length_1 > max ? length_1 : max;
        }
      }
      return max;
    }
    exports.maxTableColumnLength = maxTableColumnLength;
    function removeNodeStyles(item) {
      return item.toString().replace(/[\033\x1b\u001b]\[.*?m/g, "");
    }
    exports.removeNodeStyles = removeNodeStyles;
    function pad(text, start, end) {
      var space = function(amount) {
        return " ".repeat(amount);
      };
      return "" + space(start) + text + space(end);
    }
    exports.pad = pad;
    function getColumn(matrix, col) {
      return matrix.map(function(row) {
        return row[col];
      });
    }
    exports.getColumn = getColumn;
    function addReset(input) {
      return input + "\x1B[0m";
    }
    exports.addReset = addReset;
  }
});

// node_modules/suf-log/dist/transformStyles.js
var require_transformStyles = __commonJS({
  "node_modules/suf-log/dist/transformStyles.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.transformToBrowserStyle = exports.transformToNodeStyle = void 0;
    var utils_1 = require_utils2();
    function transformToNodeStyle(style) {
      if (typeof style === "string") {
        return "\x1B[" + handleUndefined(utils_1.stringColorToAnsiColor("color", style)).replace(/;$/, "") + "m";
      } else {
        var codes = "" + addBoldStyle(style) + handleUndefined(utils_1.stringColorToAnsiColor("color", style.color)) + handleUndefined(utils_1.stringColorToAnsiColor("background", style.background));
        return "\x1B[" + codes.replace(/;$/, "") + "m";
      }
    }
    exports.transformToNodeStyle = transformToNodeStyle;
    function addBoldStyle(style) {
      return style["font-weight"] === "bold" ? utils_1.ANSICodes("bold") + ";" : "";
    }
    function handleUndefined(input) {
      return input ? input : "";
    }
    function transformToBrowserStyle(style) {
      if (style == void 0)
        return "";
      if (typeof style === "string") {
        return "color: " + style + ";";
      }
      var out = "";
      if (!("display" in style)) {
        out += "display: inline-block; ";
      }
      for (var key in style) {
        if (Object.prototype.hasOwnProperty.call(style, key)) {
          out += key + ": " + style[key] + "; ";
        }
      }
      return out;
    }
    exports.transformToBrowserStyle = transformToBrowserStyle;
  }
});

// node_modules/suf-log/dist/styler.js
var require_styler = __commonJS({
  "node_modules/suf-log/dist/styler.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.styler = void 0;
    var transformStyles_1 = require_transformStyles();
    var utils_1 = require_utils2();
    function styler(input, style) {
      if (utils_1.isBrowser) {
        return "%c" + input;
      }
      if (style) {
        return utils_1.addReset("" + transformStyles_1.transformToNodeStyle(style) + input);
      }
      return input;
    }
    exports.styler = styler;
  }
});

// node_modules/suf-log/dist/loggers.js
var require_loggers = __commonJS({
  "node_modules/suf-log/dist/loggers.js"(exports) {
    "use strict";
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
            t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    var __spreadArrays = exports && exports.__spreadArrays || function() {
      for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
      for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
          r[k] = a[j];
      return r;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LogSingle = exports.LogS = exports.LogTable = exports.Log = void 0;
    var utils_1 = require_utils2();
    var _1 = require_dist();
    var transformStyles_1 = require_transformStyles();
    function Log() {
      var messages = [];
      for (var _i = 0; _i < arguments.length; _i++) {
        messages[_i] = arguments[_i];
      }
      var output = "";
      var browserStyles = [];
      for (var i = 0; i < messages.length; i++) {
        var msg = messages[i];
        if (typeof msg === "object") {
          if (utils_1.isBrowser) {
            var style = transformStyles_1.transformToBrowserStyle(msg.style);
            if (style)
              browserStyles.push(style);
          }
          output += _1.styler(msg.message, msg.style);
        } else {
          output += msg;
        }
        if (i < messages.length - 1) {
          output += " ";
        }
      }
      console.log.apply(console, __spreadArrays([output], browserStyles));
    }
    exports.Log = Log;
    function LogTable(table, options) {
      if (options === void 0) {
        options = utils_1.defaultLogTableOptions;
      }
      if (table[0] === void 0)
        return;
      var _a = __assign(__assign({}, utils_1.defaultLogTableOptions), options), padding = _a.padding, spacing = _a.spacing;
      var output = "";
      var maxLengths = [];
      for (var i = 0; i < table[0].length; i++) {
        var column = utils_1.getColumn(table, i);
        maxLengths.push(utils_1.maxTableColumnLength(column));
      }
      for (var i = 0; i < table.length; i++) {
        var row = table[i];
        for (var j = 0; j < row.length; j++) {
          var field = row[j];
          var text = "";
          var style = void 0;
          if (typeof field === "object") {
            style = field.style;
            text = field.message;
          } else {
            text = field.toString();
          }
          var startPadding = j === 0 ? padding : 0;
          var endPadding = maxLengths[j] + (j === row.length - 1 ? padding : spacing);
          var textLength = utils_1.removeNodeStyles(text).length;
          var paddedText = utils_1.pad(text, startPadding, endPadding - textLength);
          if (style) {
            output += _1.styler(paddedText, style);
          } else {
            output += paddedText;
          }
        }
        output += "\n";
      }
      console.log(output.replace(/\n$/, ""));
    }
    exports.LogTable = LogTable;
    function LogS(styles) {
      var messages = [];
      for (var _i = 1; _i < arguments.length; _i++) {
        messages[_i - 1] = arguments[_i];
      }
      var browserStyles = [];
      var output = "";
      for (var i = 0; i < messages.length; i++) {
        var msg = messages[i];
        if (utils_1.isBrowser) {
          var style = transformStyles_1.transformToBrowserStyle(styles[i]);
          if (style)
            browserStyles.push(style);
        }
        output += _1.styler(msg, styles[i]);
        if (i < messages.length - 1) {
          output += " ";
        }
      }
      console.log.apply(console, __spreadArrays([output], browserStyles));
    }
    exports.LogS = LogS;
    function LogSingle(message, style) {
      var output = _1.styler(message, style);
      if (utils_1.isBrowser) {
        console.log(output, transformStyles_1.transformToBrowserStyle(style) || "");
        return;
      }
      console.log(output);
    }
    exports.LogSingle = LogSingle;
  }
});

// node_modules/suf-log/dist/interfaces.js
var require_interfaces = __commonJS({
  "node_modules/suf-log/dist/interfaces.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/suf-log/dist/index.js
var require_dist = __commonJS({
  "node_modules/suf-log/dist/index.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      Object.defineProperty(o, k2, { enumerable: true, get: function() {
        return m[k];
      } });
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !exports2.hasOwnProperty(p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var utils_1 = require_utils2();
    Object.defineProperty(exports, "SetEnvironment", { enumerable: true, get: function() {
      return utils_1.SetLoggerEnvironment;
    } });
    Object.defineProperty(exports, "ANSICodes", { enumerable: true, get: function() {
      return utils_1.ANSICodes;
    } });
    Object.defineProperty(exports, "removeNodeStyles", { enumerable: true, get: function() {
      return utils_1.removeNodeStyles;
    } });
    var styler_1 = require_styler();
    Object.defineProperty(exports, "styler", { enumerable: true, get: function() {
      return styler_1.styler;
    } });
    __exportStar(require_loggers(), exports);
    __exportStar(require_interfaces(), exports);
    __exportStar(require_transformStyles(), exports);
  }
});

export {
  require_dist
};
