import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  __esm
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/prettier/plugins/meriyah.mjs
function Vt(t3) {
  return t3 <= 127 ? di[t3] > 0 : Je(t3);
}
function Et(t3) {
  return t3 <= 127 ? Ue[t3] > 0 : ci(t3) || t3 === 8204 || t3 === 8205;
}
function k(t3) {
  return t3.column++, t3.currentChar = t3.source.charCodeAt(++t3.index);
}
function oe(t3) {
  let e = t3.currentChar;
  if ((e & 64512) !== 55296) return 0;
  let i = t3.source.charCodeAt(t3.index + 1);
  return (i & 64512) !== 56320 ? 0 : 65536 + ((e & 1023) << 10) + (i & 1023);
}
function le(t3, e) {
  t3.currentChar = t3.source.charCodeAt(++t3.index), t3.flags |= 1, (e & 4) === 0 && (t3.column = 0, t3.line++);
}
function ft(t3) {
  t3.flags |= 1, t3.currentChar = t3.source.charCodeAt(++t3.index), t3.column = 0, t3.line++;
}
function si(t3) {
  return t3 === 160 || t3 === 65279 || t3 === 133 || t3 === 5760 || t3 >= 8192 && t3 <= 8203 || t3 === 8239 || t3 === 8287 || t3 === 12288 || t3 === 8201 || t3 === 65519;
}
function K(t3) {
  return t3 < 65 ? t3 - 48 : t3 - 65 + 10 & 15;
}
function mi(t3) {
  switch (t3) {
    case 134283266:
      return "NumericLiteral";
    case 134283267:
      return "StringLiteral";
    case 86021:
    case 86022:
      return "BooleanLiteral";
    case 86023:
      return "NullLiteral";
    case 65540:
      return "RegularExpression";
    case 67174408:
    case 67174409:
    case 132:
      return "TemplateLiteral";
    default:
      return (t3 & 143360) === 143360 ? "Identifier" : (t3 & 4096) === 4096 ? "Keyword" : "Punctuator";
  }
}
function gi(t3) {
  let { source: e } = t3;
  t3.currentChar === 35 && e.charCodeAt(t3.index + 1) === 33 && (k(t3), k(t3), ue(t3, e, 0, 4, t3.tokenStart));
}
function re(t3, e, i, n, o, l) {
  return n & 2 && t3.report(0), ue(t3, e, i, o, l);
}
function ue(t3, e, i, n, o) {
  let { index: l } = t3;
  for (t3.tokenIndex = t3.index, t3.tokenLine = t3.line, t3.tokenColumn = t3.column; t3.index < t3.end; ) {
    if (r[t3.currentChar] & 8) {
      let u = t3.currentChar === 13;
      ft(t3), u && t3.index < t3.end && t3.currentChar === 10 && (t3.currentChar = e.charCodeAt(++t3.index));
      break;
    } else if ((t3.currentChar ^ 8232) <= 1) {
      ft(t3);
      break;
    }
    k(t3), t3.tokenIndex = t3.index, t3.tokenLine = t3.line, t3.tokenColumn = t3.column;
  }
  if (t3.options.onComment) {
    let u = { start: { line: o.line, column: o.column }, end: { line: t3.tokenLine, column: t3.tokenColumn } };
    t3.options.onComment(Xe[n & 255], e.slice(l, t3.tokenIndex), o.index, t3.tokenIndex, u);
  }
  return i | 1;
}
function ai(t3, e, i) {
  let { index: n } = t3;
  for (; t3.index < t3.end; ) if (t3.currentChar < 43) {
    let o = false;
    for (; t3.currentChar === 42; ) if (o || (i &= -5, o = true), k(t3) === 47) {
      if (k(t3), t3.options.onComment) {
        let l = { start: { line: t3.tokenLine, column: t3.tokenColumn }, end: { line: t3.line, column: t3.column } };
        t3.options.onComment(Xe[1], e.slice(n, t3.index - 2), n - 2, t3.index, l);
      }
      return t3.tokenIndex = t3.index, t3.tokenLine = t3.line, t3.tokenColumn = t3.column, i;
    }
    if (o) continue;
    r[t3.currentChar] & 8 ? t3.currentChar === 13 ? (i |= 5, ft(t3)) : (le(t3, i), i = i & -5 | 1) : k(t3);
  } else (t3.currentChar ^ 8232) <= 1 ? (i = i & -5 | 1, ft(t3)) : (i &= -5, k(t3));
  t3.report(18);
}
function Me(t3, e, i) {
  for (; Ue[k(t3)]; ) ;
  if (t3.tokenValue = t3.source.slice(t3.tokenIndex, t3.index), t3.currentChar === 92 || t3.currentChar > 126) return ce(t3, e, 0, i);
  let n = t3.index - t3.tokenIndex;
  return n < qe || n > We ? 208897 : fe.get(t3.tokenValue) ?? 208897;
}
function hi(t3, e) {
  let i = Ke(t3);
  return Vt(i) || t3.report(5), t3.tokenValue = String.fromCodePoint(i), ce(t3, e, 1, r[i] & 4);
}
function ce(t3, e, i, n) {
  let o = t3.index;
  for (; t3.index < t3.end; ) if (t3.currentChar === 92) {
    t3.tokenValue += t3.source.slice(o, t3.index), i = 1;
    let u = Ke(t3);
    Et(u) || t3.report(5), n = n && r[u] & 4, t3.tokenValue += String.fromCodePoint(u), o = t3.index;
  } else {
    let u = oe(t3);
    if (u > 0) Et(u) || t3.report(20, String.fromCodePoint(u)), t3.currentChar = u, t3.index++, t3.column++;
    else if (!Et(t3.currentChar)) break;
    k(t3);
  }
  t3.index <= t3.end && (t3.tokenValue += t3.source.slice(o, t3.index));
  let { length: l } = t3.tokenValue;
  if (n && l >= qe && l <= We) {
    let u = fe.get(t3.tokenValue);
    return u === void 0 ? 208897 | (i ? -2147483648 : 0) : i ? u === 209006 ? (e & 2050) === 0 ? u | -2147483648 : -2147483527 : e & 1 ? u === 36970 || (u & 36864) === 36864 ? -2147483526 : (u & 20480) === 20480 ? e & 262144 && (e & 8) === 0 ? u | -2147483648 : -2147483527 : -2147274629 : e & 262144 && (e & 8) === 0 && (u & 20480) === 20480 ? u | -2147483648 : u === 241771 ? e & 262144 ? -2147274629 : e & 1024 ? -2147483527 : u | -2147483648 : u === 209005 ? -2147274629 : (u & 36864) === 36864 ? u | 12288 | -2147483648 : -2147483527 : u;
  }
  return 208897 | (i ? -2147483648 : 0);
}
function Ti(t3) {
  let e = k(t3);
  if (e === 92) return 131;
  let i = oe(t3);
  return i && (e = i), Vt(e) || t3.report(96), 131;
}
function Ke(t3) {
  return t3.source.charCodeAt(t3.index + 1) !== 117 && t3.report(5), t3.currentChar = t3.source.charCodeAt(t3.index += 2), t3.column += 2, yi(t3);
}
function yi(t3) {
  let e = 0, i = t3.currentChar;
  if (i === 123) {
    let u = t3.index - 2;
    for (; r[k(t3)] & 64; ) if (e = e << 4 | K(t3.currentChar), e > 1114111) throw new P({ index: u, line: t3.line, column: t3.column }, t3.currentLocation, 104);
    if (t3.currentChar !== 125) throw new P({ index: u, line: t3.line, column: t3.column }, t3.currentLocation, 7);
    return k(t3), e;
  }
  (r[i] & 64) === 0 && t3.report(7);
  let n = t3.source.charCodeAt(t3.index + 1);
  (r[n] & 64) === 0 && t3.report(7);
  let o = t3.source.charCodeAt(t3.index + 2);
  (r[o] & 64) === 0 && t3.report(7);
  let l = t3.source.charCodeAt(t3.index + 3);
  return (r[l] & 64) === 0 && t3.report(7), e = K(i) << 12 | K(n) << 8 | K(o) << 4 | K(l), t3.currentChar = t3.source.charCodeAt(t3.index += 4), t3.column += 4, e;
}
function Re(t3, e, i) {
  let n = t3.currentChar, o = 0, l = 9, u = i & 64 ? 0 : 1, f = 0, c = 0;
  if (i & 64) o = "." + Ot(t3, n), n = t3.currentChar, n === 110 && t3.report(12);
  else {
    if (n === 48) if (n = k(t3), (n | 32) === 120) {
      for (i = 136, n = k(t3); r[n] & 4160; ) {
        if (n === 95) {
          c || t3.report(154), c = 0, n = k(t3);
          continue;
        }
        c = 1, o = o * 16 + K(n), f++, n = k(t3);
      }
      (f === 0 || !c) && t3.report(f === 0 ? 21 : 155);
    } else if ((n | 32) === 111) {
      for (i = 132, n = k(t3); r[n] & 4128; ) {
        if (n === 95) {
          c || t3.report(154), c = 0, n = k(t3);
          continue;
        }
        c = 1, o = o * 8 + (n - 48), f++, n = k(t3);
      }
      (f === 0 || !c) && t3.report(f === 0 ? 0 : 155);
    } else if ((n | 32) === 98) {
      for (i = 130, n = k(t3); r[n] & 4224; ) {
        if (n === 95) {
          c || t3.report(154), c = 0, n = k(t3);
          continue;
        }
        c = 1, o = o * 2 + (n - 48), f++, n = k(t3);
      }
      (f === 0 || !c) && t3.report(f === 0 ? 0 : 155);
    } else if (r[n] & 32) for (e & 1 && t3.report(1), i = 1; r[n] & 16; ) {
      if (r[n] & 512) {
        i = 32, u = 0;
        break;
      }
      o = o * 8 + (n - 48), n = k(t3);
    }
    else r[n] & 512 ? (e & 1 && t3.report(1), t3.flags |= 64, i = 32) : n === 95 && t3.report(0);
    if (i & 48) {
      if (u) {
        for (; l >= 0 && r[n] & 4112; ) {
          if (n === 95) {
            if (n = k(t3), n === 95 || i & 32) throw new P(t3.currentLocation, { index: t3.index + 1, line: t3.line, column: t3.column }, 154);
            c = 1;
            continue;
          }
          c = 0, o = 10 * o + (n - 48), n = k(t3), --l;
        }
        if (c) throw new P(t3.currentLocation, { index: t3.index + 1, line: t3.line, column: t3.column }, 155);
        if (l >= 0 && !Vt(n) && n !== 46) return t3.tokenValue = o, t3.options.raw && (t3.tokenRaw = t3.source.slice(t3.tokenIndex, t3.index)), 134283266;
      }
      o += Ot(t3, n), n = t3.currentChar, n === 46 && (k(t3) === 95 && t3.report(0), i = 64, o += "." + Ot(t3, t3.currentChar), n = t3.currentChar);
    }
  }
  let m = t3.index, s = 0;
  if (n === 110 && i & 128) s = 1, n = k(t3);
  else if ((n | 32) === 101) {
    n = k(t3), r[n] & 256 && (n = k(t3));
    let { index: d } = t3;
    (r[n] & 16) === 0 && t3.report(11), o += t3.source.substring(m, d) + Ot(t3, n), n = t3.currentChar;
  }
  return (t3.index < t3.end && r[n] & 16 || Vt(n)) && t3.report(13), s ? (t3.tokenRaw = t3.source.slice(t3.tokenIndex, t3.index), t3.tokenValue = BigInt(Y(0, t3.tokenRaw.slice(0, -1), "_", "")), 134283389) : (t3.tokenValue = i & 15 ? o : i & 32 ? parseFloat(t3.source.substring(t3.tokenIndex, t3.index)) : +o, t3.options.raw && (t3.tokenRaw = t3.source.slice(t3.tokenIndex, t3.index)), 134283266);
}
function Ot(t3, e) {
  let i = 0, n = t3.index, o = "";
  for (; r[e] & 4112; ) {
    if (e === 95) {
      let { index: l } = t3;
      if (e = k(t3), e === 95) throw new P(t3.currentLocation, { index: t3.index + 1, line: t3.line, column: t3.column }, 154);
      i = 1, o += t3.source.substring(n, l), n = t3.index;
      continue;
    }
    i = 0, e = k(t3);
  }
  if (i) throw new P(t3.currentLocation, { index: t3.index + 1, line: t3.line, column: t3.column }, 155);
  return o + t3.source.substring(n, t3.index);
}
function bi(t3) {
  let e = t3.index, i = tt.Empty;
  t: for (; ; ) {
    let m = t3.currentChar;
    if (k(t3), i & tt.Escape) i &= ~tt.Escape;
    else switch (m) {
      case 47:
        if (i) break;
        break t;
      case 92:
        i |= tt.Escape;
        break;
      case 91:
        i |= tt.Class;
        break;
      case 93:
        i &= tt.Escape;
        break;
    }
    if ((m === 13 || m === 10 || m === 8232 || m === 8233) && t3.report(34), t3.index >= t3.source.length) return t3.report(34);
  }
  let n = t3.index - 1, o = F.Empty, l = t3.currentChar, { index: u } = t3;
  for (; Et(l); ) {
    switch (l) {
      case 103:
        o & F.Global && t3.report(36, "g"), o |= F.Global;
        break;
      case 105:
        o & F.IgnoreCase && t3.report(36, "i"), o |= F.IgnoreCase;
        break;
      case 109:
        o & F.Multiline && t3.report(36, "m"), o |= F.Multiline;
        break;
      case 117:
        o & F.Unicode && t3.report(36, "u"), o & F.UnicodeSets && t3.report(36, "vu"), o |= F.Unicode;
        break;
      case 118:
        o & F.Unicode && t3.report(36, "uv"), o & F.UnicodeSets && t3.report(36, "v"), o |= F.UnicodeSets;
        break;
      case 121:
        o & F.Sticky && t3.report(36, "y"), o |= F.Sticky;
        break;
      case 115:
        o & F.DotAll && t3.report(36, "s"), o |= F.DotAll;
        break;
      case 100:
        o & F.Indices && t3.report(36, "d"), o |= F.Indices;
        break;
      default:
        t3.report(35);
    }
    l = k(t3);
  }
  let f = t3.source.slice(u, t3.index), c = t3.source.slice(e, n);
  return t3.tokenRegExp = { pattern: c, flags: f }, t3.options.raw && (t3.tokenRaw = t3.source.slice(t3.tokenIndex, t3.index)), t3.tokenValue = Ei(t3, c, f), 65540;
}
function Ei(t3, e, i) {
  try {
    return new RegExp(e, i);
  } catch {
    if (!t3.options.validateRegex) return null;
    t3.report(34);
  }
}
function Ci(t3, e, i) {
  let { index: n } = t3, o = "", l = k(t3), u = t3.index;
  for (; (r[l] & 8) === 0; ) {
    if (l === i) return o += t3.source.slice(u, t3.index), k(t3), t3.options.raw && (t3.tokenRaw = t3.source.slice(n, t3.index)), t3.tokenValue = o, 134283267;
    if ((l & 8) === 8 && l === 92) {
      if (o += t3.source.slice(u, t3.index), l = k(t3), l < 127 || l === 8232 || l === 8233) {
        let f = He(t3, e, l);
        f >= 0 ? o += String.fromCodePoint(f) : Ye(t3, f, 0);
      } else o += String.fromCodePoint(l);
      u = t3.index + 1;
    } else (l === 8232 || l === 8233) && (t3.column = -1, t3.line++);
    t3.index >= t3.end && t3.report(16), l = k(t3);
  }
  t3.report(16);
}
function He(t3, e, i, n = 0) {
  switch (i) {
    case 98:
      return 8;
    case 102:
      return 12;
    case 114:
      return 13;
    case 110:
      return 10;
    case 116:
      return 9;
    case 118:
      return 11;
    case 13:
      if (t3.index < t3.end) {
        let o = t3.source.charCodeAt(t3.index + 1);
        o === 10 && (t3.index = t3.index + 1, t3.currentChar = o);
      }
    case 10:
    case 8232:
    case 8233:
      return t3.column = -1, t3.line++, -1;
    case 48:
    case 49:
    case 50:
    case 51: {
      let o = i - 48, l = t3.index + 1, u = t3.column + 1;
      if (l < t3.end) {
        let f = t3.source.charCodeAt(l);
        if ((r[f] & 32) === 0) {
          if (o !== 0 || r[f] & 512) {
            if (e & 1 || n) return -2;
            t3.flags |= 64;
          }
        } else {
          if (e & 1 || n) return -2;
          if (t3.currentChar = f, o = o << 3 | f - 48, l++, u++, l < t3.end) {
            let c = t3.source.charCodeAt(l);
            r[c] & 32 && (t3.currentChar = c, o = o << 3 | c - 48, l++, u++);
          }
          t3.flags |= 64;
        }
        t3.index = l - 1, t3.column = u - 1;
      }
      return o;
    }
    case 52:
    case 53:
    case 54:
    case 55: {
      if (n || e & 1) return -2;
      let o = i - 48, l = t3.index + 1, u = t3.column + 1;
      if (l < t3.end) {
        let f = t3.source.charCodeAt(l);
        r[f] & 32 && (o = o << 3 | f - 48, t3.currentChar = f, t3.index = l, t3.column = u);
      }
      return t3.flags |= 64, o;
    }
    case 120: {
      let o = k(t3);
      if ((r[o] & 64) === 0) return -4;
      let l = K(o), u = k(t3);
      if ((r[u] & 64) === 0) return -4;
      let f = K(u);
      return l << 4 | f;
    }
    case 117: {
      let o = k(t3);
      if (t3.currentChar === 123) {
        let l = 0, u = 0;
        for (; (r[k(t3)] & 64) !== 0; ) {
          if (l = l << 4 | K(t3.currentChar), l > 1114111) return -5;
          u++;
        }
        return u === 0 || t3.currentChar < 1 || t3.currentChar !== 125 ? -4 : l;
      } else {
        if ((r[o] & 64) === 0) return -4;
        let l = t3.source.charCodeAt(t3.index + 1);
        if ((r[l] & 64) === 0) return -4;
        let u = t3.source.charCodeAt(t3.index + 2);
        if ((r[u] & 64) === 0) return -4;
        let f = t3.source.charCodeAt(t3.index + 3);
        return (r[f] & 64) === 0 ? -4 : (t3.index += 3, t3.column += 3, t3.currentChar = t3.source.charCodeAt(t3.index), K(o) << 12 | K(l) << 8 | K(u) << 4 | K(f));
      }
    }
    case 56:
    case 57:
      if (n || e & 1) return -3;
      t3.flags |= 4096;
    default:
      return i;
  }
}
function Ye(t3, e, i) {
  switch (e) {
    case -1:
      return;
    case -2:
      t3.report(i ? 2 : 1);
    case -3:
      t3.report(i ? 3 : 14);
    case -4:
      t3.report(7);
    case -5:
      t3.report(104);
  }
}
function ze(t3, e) {
  let { index: i } = t3, n = 67174409, o = "", l = false, u = k(t3);
  for (; u !== 96; ) {
    if (u === 36 && t3.source.charCodeAt(t3.index + 1) === 123) {
      k(t3), n = 67174408;
      break;
    } else if (u === 92) if (u = k(t3), u === 13 && (l = true), u > 126 && u !== 8232 && u !== 8233) o += String.fromCodePoint(u);
    else {
      let { index: c, line: m, column: s } = t3, d = He(t3, e | 1, u, 1);
      if (d >= 0) o += String.fromCodePoint(d);
      else if (d !== -1 && e & 64) {
        t3.index = c, t3.line = m, t3.column = s, o = null, u = wi(t3, u, () => {
          l = true;
        }), u < 0 && (n = 67174408);
        break;
      } else Ye(t3, d, 1);
    }
    else t3.index < t3.end && (u === 13 && (l = true), u === 13 && t3.source.charCodeAt(t3.index + 1) === 10 && (t3.currentChar = t3.source.charCodeAt(++t3.index)), u === 13 && (u = 10), ((u & 83) < 3 && u === 10 || (u ^ 8232) <= 1) && (t3.column = -1, t3.line++), o += String.fromCodePoint(u));
    t3.index >= t3.end && t3.report(17), u = k(t3);
  }
  k(t3), t3.tokenValue = o;
  let f = t3.source.slice(i + 1, t3.index - (n === 67174409 ? 1 : 2));
  return t3.tokenRaw = l ? Y(0, f, /\r\n?/g, `
`) : f, n;
}
function wi(t3, e, i) {
  for (; e !== 96; ) {
    switch (e) {
      case 13:
        i();
        break;
      case 36: {
        let n = t3.index + 1;
        if (n < t3.end && t3.source.charCodeAt(n) === 123) return t3.index = n, t3.column++, -e;
        break;
      }
      case 10:
      case 8232:
      case 8233:
        t3.column = -1, t3.line++;
    }
    t3.index >= t3.end && t3.report(17), e = k(t3);
  }
  return e;
}
function Si(t3, e) {
  return t3.index >= t3.end && t3.report(0), t3.index--, t3.column--, ze(t3, e);
}
function h(t3, e) {
  t3.flags = (t3.flags | 1) ^ 1, t3.startIndex = t3.index, t3.startColumn = t3.column, t3.startLine = t3.line, t3.setToken($e(t3, e, 0));
}
function $e(t3, e, i) {
  let n = t3.index === 0, { source: o } = t3;
  for (; t3.index < t3.end; ) {
    t3.tokenIndex = t3.index, t3.tokenColumn = t3.column, t3.tokenLine = t3.line;
    let l = t3.currentChar;
    if (l <= 126) {
      let u = Ai[l];
      switch (u) {
        case 67174411:
        case 16:
        case 2162700:
        case 1074790415:
        case 69271571:
        case 20:
        case 21:
        case 1074790417:
        case 18:
        case 16842799:
        case 133:
        case 129:
          return k(t3), u;
        case 208897:
          return Me(t3, e, 0);
        case 4096:
          return Me(t3, e, 1);
        case 134283266:
          return Re(t3, e, 144);
        case 134283267:
          return Ci(t3, e, l);
        case 132:
          return ze(t3, e);
        case 137:
          return hi(t3, e);
        case 131:
          return Ti(t3);
        case 128:
          k(t3);
          break;
        case 130:
          i |= 5, ft(t3);
          break;
        case 136:
          le(t3, i), i = i & -5 | 1;
          break;
        case 8456256: {
          let f = k(t3);
          if (t3.index < t3.end) {
            if (f === 60) return t3.index < t3.end && k(t3) === 61 ? (k(t3), 4194332) : 8390978;
            if (f === 61) return k(t3), 8390718;
            if (f === 33) {
              let c = t3.index + 1;
              if (t3.options.webcompat && !(e & 2) && c + 1 < t3.end && o.charCodeAt(c) === 45 && o.charCodeAt(c + 1) == 45) {
                t3.column += 3, t3.currentChar = o.charCodeAt(t3.index += 3), i = re(t3, o, i, e, 2, t3.tokenStart);
                continue;
              }
              return 8456256;
            }
          }
          return 8456256;
        }
        case 1077936155: {
          k(t3);
          let f = t3.currentChar;
          return f === 61 ? k(t3) === 61 ? (k(t3), 8390458) : 8390460 : f === 62 ? (k(t3), 10) : 1077936155;
        }
        case 16842798:
          return k(t3) !== 61 ? 16842798 : k(t3) !== 61 ? 8390461 : (k(t3), 8390459);
        case 8391477:
          return k(t3) !== 61 ? 8391477 : (k(t3), 4194340);
        case 8391476: {
          if (k(t3), t3.index >= t3.end) return 8391476;
          let f = t3.currentChar;
          return f === 61 ? (k(t3), 4194338) : f !== 42 ? 8391476 : k(t3) !== 61 ? 8391735 : (k(t3), 4194335);
        }
        case 8389959:
          return k(t3) !== 61 ? 8389959 : (k(t3), 4194341);
        case 25233968: {
          k(t3);
          let f = t3.currentChar;
          return f === 43 ? (k(t3), 33619993) : f === 61 ? (k(t3), 4194336) : 25233968;
        }
        case 25233969: {
          k(t3);
          let f = t3.currentChar;
          if (f === 45) {
            if (k(t3), t3.currentChar === 62 && (i & 1 || n || t3.getToken() === 1048576 && t3.line > 1)) {
              t3.options.webcompat || t3.report(114), k(t3), i = re(t3, o, i, e, 3, t3.tokenStart);
              continue;
            }
            return 33619994;
          }
          return f === 61 ? (k(t3), 4194337) : 25233969;
        }
        case 8457014: {
          if (k(t3), t3.index < t3.end) {
            let f = t3.currentChar;
            if (f === 47) {
              k(t3), i = ue(t3, o, i, 0, t3.tokenStart);
              continue;
            }
            if (f === 42) {
              k(t3), i = ai(t3, o, i);
              continue;
            }
            if (e & 32) return bi(t3);
            if (f === 61) return k(t3), 4259875;
          }
          return 8457014;
        }
        case 67108877: {
          let f = k(t3);
          if (f >= 48 && f <= 57) return Re(t3, e, 80);
          if (f === 46) {
            let c = t3.index + 1;
            if (c < t3.end && o.charCodeAt(c) === 46) return t3.column += 2, t3.currentChar = o.charCodeAt(t3.index += 2), 14;
          }
          return 67108877;
        }
        case 8389702: {
          k(t3);
          let f = t3.currentChar;
          return f === 124 ? (k(t3), t3.currentChar === 61 ? (k(t3), 4718632) : 8913465) : f === 61 ? (k(t3), 4194342) : 8389702;
        }
        case 8390721: {
          if (k(t3), e & 1048576) return 8390721;
          let f = t3.currentChar;
          if (f === 61) return k(t3), 8390719;
          if (f !== 62) return 8390721;
          if (k(t3), t3.index < t3.end) {
            let c = t3.currentChar;
            if (c === 62) return k(t3) === 61 ? (k(t3), 4194334) : 8390980;
            if (c === 61) return k(t3), 4194333;
          }
          return 8390979;
        }
        case 8390213: {
          k(t3);
          let f = t3.currentChar;
          return f === 38 ? (k(t3), t3.currentChar === 61 ? (k(t3), 4718633) : 8913720) : f === 61 ? (k(t3), 4194343) : 8390213;
        }
        case 22: {
          let f = k(t3);
          if (f === 63) return k(t3), t3.currentChar === 61 ? (k(t3), 4718634) : 276824446;
          if (f === 46) {
            let c = t3.index + 1;
            if (c < t3.end && (f = o.charCodeAt(c), !(f >= 48 && f <= 57))) return k(t3), 67108991;
          }
          return 22;
        }
      }
    } else {
      if ((l ^ 8232) <= 1) {
        i = i & -5 | 1, ft(t3);
        continue;
      }
      let u = oe(t3);
      if (u > 0 && (l = u), Je(l)) return t3.tokenValue = "", ce(t3, e, 0, 0);
      if (si(l)) {
        k(t3);
        continue;
      }
      t3.report(20, String.fromCodePoint(l));
    }
  }
  return 1048576;
}
function j(t3, e) {
  (t3.flags & 1) === 0 && (t3.getToken() & 1048576) !== 1048576 && t3.report(30, B[t3.getToken() & 255]), L(t3, e, 1074790417) || t3.options.onInsertedSemicolon?.(t3.startIndex);
}
function Qe(t3, e, i, n) {
  return e - i < 13 && n === "use strict" && ((t3.getToken() & 1048576) === 1048576 || t3.flags & 1) ? 1 : 0;
}
function de(t3, e, i) {
  return t3.getToken() !== i ? 0 : (h(t3, e), 1);
}
function L(t3, e, i) {
  return t3.getToken() !== i ? false : (h(t3, e), true);
}
function b(t3, e, i) {
  t3.getToken() !== i && t3.report(25, B[i & 255]), h(t3, e);
}
function Z(t3, e) {
  let i = e;
  switch (e.type) {
    case "ArrayExpression": {
      i.type = "ArrayPattern";
      let { elements: n } = e;
      for (let o = 0, l = n.length; o < l; ++o) {
        let u = n[o];
        u && Z(t3, u);
      }
      return;
    }
    case "ObjectExpression": {
      i.type = "ObjectPattern";
      let { properties: n } = e;
      for (let o = 0, l = n.length; o < l; ++o) Z(t3, n[o]);
      return;
    }
    case "AssignmentExpression":
      i.type = "AssignmentPattern", e.operator !== "=" && t3.report(71), delete i.operator, Z(t3, e.left);
      return;
    case "Property":
      Z(t3, e.value);
      return;
    case "SpreadElement":
      i.type = "RestElement", Z(t3, e.argument);
  }
}
function st(t3, e, i, n, o) {
  e & 1 && ((n & 36864) === 36864 && t3.report(120), !o && (n & 537079808) === 537079808 && t3.report(121)), ((n & 20480) === 20480 || n === -2147483527) && t3.report(102), i & 24 && (n & 255) === 73 && t3.report(100), e & 2050 && n === 209006 && t3.report(112), e & 1025 && n === 241771 && t3.report(97, "yield");
}
function Ze(t3, e, i) {
  e & 1 && ((i & 36864) === 36864 && t3.report(120), (i & 537079808) === 537079808 && t3.report(121), i === -2147483526 && t3.report(95), i === -2147483527 && t3.report(95)), (i & 20480) === 20480 && t3.report(102), e & 2050 && (i & 2147483647) === 209006 && t3.report(112), e & 1025 && (i & 2147483647) === 241771 && t3.report(97, "yield");
}
function ve(t3, e, i) {
  return (i & 255) === 110 && (e & 2050 && t3.report(112), (t3.destructible & 128) === 0 && (t3.firstAwaitLocation ?? (t3.firstAwaitLocation = { start: t3.tokenStart, end: t3.currentLocation })), t3.destructible |= 128), i === 241771 && e & 1024 && t3.report(97, "yield"), (i & 20480) === 20480 || (i & 36864) === 36864 || i == -2147483526;
}
function Ii(t3) {
  return t3.type === "MemberExpression" && t3.property.type === "PrivateIdentifier";
}
function Ge(t3, e, i, n) {
  let o = 0;
  for (; e; ) {
    if (e.names?.has(i)) return n && !o && t3.report(139, i), 1;
    o = e.loop ? 1 : 0, e = e.parent;
  }
  return 0;
}
function Ni(t3, e, i) {
  let n = e;
  for (; n; ) n.names?.has(i) && t3.report(138, i), n = n.parent;
  (e.names ?? (e.names = /* @__PURE__ */ new Set())).add(i);
}
function Ct(t3) {
  switch (t3.type) {
    case "JSXIdentifier":
      return t3.name;
    case "JSXNamespacedName":
      return Ct(t3.namespace) + ":" + t3.name.name;
    case "JSXMemberExpression":
      return Ct(t3.object) + "." + Ct(t3.property);
  }
}
function gt(t3, e) {
  if (t3 & 1025) {
    if (t3 & 2 && e === 209006 || t3 & 1024 && e === 241771) return false;
    if (t3 & 1) return (e & 12288) === 12288;
  }
  return (e & 12288) === 12288 || (e & 36864) === 36864;
}
function Ut(t3, e, i) {
  (i & 537079808) === 537079808 && (e & 1 && t3.report(121), t3.flags |= 512), e & 1 && (i & 255) === 73 && t3.report(99), gt(e, i) || t3.report(0);
}
function Di(t3, e) {
  return t3.startIndex = t3.tokenIndex = t3.index, t3.startColumn = t3.tokenColumn = t3.column, t3.startLine = t3.tokenLine = t3.line, t3.setToken(r[t3.currentChar] & 8192 ? Li(t3) : $e(t3, e, 0)), t3.getToken();
}
function Li(t3) {
  let e = t3.currentChar, i = k(t3), n = t3.index;
  for (; i !== e; ) t3.index >= t3.end && t3.report(16), i === 13 ? (t3.source.charCodeAt(t3.index + 1) === 10 && k(t3), t3.column = -1, t3.line++) : (i === 10 || i === 8232 || i === 8233) && (t3.column = -1, t3.line++), i = k(t3);
  return i !== e && t3.report(16), t3.tokenValue = t3.source.slice(n, t3.index), k(t3), t3.options.raw && (t3.tokenRaw = t3.source.slice(t3.tokenIndex, t3.index)), 134283267;
}
function at(t3) {
  if (t3.startIndex = t3.tokenIndex = t3.index, t3.startColumn = t3.tokenColumn = t3.column, t3.startLine = t3.tokenLine = t3.line, t3.index >= t3.end) {
    t3.setToken(1048576);
    return;
  }
  if (t3.currentChar === 60) {
    k(t3), t3.setToken(8456256);
    return;
  }
  if (t3.currentChar === 123) {
    k(t3), t3.setToken(2162700);
    return;
  }
  t3.currentChar === 125 && t3.report(180), t3.currentChar === 62 && t3.report(181);
  let e = 0, i = false;
  for (; t3.index < t3.end; ) {
    let l = t3.source.charCodeAt(t3.index);
    if (l === 13 ? (e |= 5, i = true, ft(t3)) : l === 10 ? (le(t3, e), e = e & -5 | 1) : l === 8232 || l === 8233 ? (t3.flags |= 1, t3.currentChar = t3.source.charCodeAt(++t3.index), t3.column = 0, t3.line++, e = e & -5 | 1) : k(t3), r[t3.currentChar] & 16384) break;
  }
  t3.tokenIndex === t3.index && t3.report(0);
  let n = t3.source.slice(t3.tokenIndex, t3.index), o = i ? Y(0, n, `\r
`, `
`) : n;
  t3.options.raw && (t3.tokenRaw = o), t3.tokenValue = o, t3.setToken(138);
}
function vt(t3) {
  if (t3.getToken() & 143360) {
    let { index: e } = t3, i = t3.currentChar;
    for (; r[i] & 32770; ) i = k(t3);
    t3.tokenValue += t3.source.slice(e, t3.index), t3.setToken(208897, true);
  }
  return t3.getToken();
}
function Oi(t3) {
  if (t3) return t3 === true ? { start: true, end: true, range: true } : { start: t3.start ?? false, end: t3.end ?? false, range: t3.range ?? false };
}
function Bi(t3) {
  let { features: e, next: i, ranges: n, module: o, sourceType: l, globalReturn: u, ...f } = { validateRegex: true, features: 0, ...t3 };
  return i && (e |= Pi), n = Oi(n), o && !l && (l = "module"), u && (!l || l === "script") && (l = "commonjs"), { ...f, ranges: n, features: e, sourceType: l };
}
function It(t3, e, i, n, o) {
  let l = t3.createScope().createChildScope(512);
  return l.addBlockName(e, i, 1, n, o), l;
}
function ri(t3, e) {
  return function(i, n, o, l, u) {
    let f = { type: i, value: n }, { ranges: c } = e;
    c && (c.start && (f.start = o), c.end && (f.end = l), c.range && (f.range = [o, l])), e.loc && (f.loc = u), t3.push(f);
  };
}
function Mi(t3, e) {
  return function(i, n, o, l) {
    let u = { token: i }, { ranges: f } = e;
    f && (f.start && (u.start = n), f.end && (u.end = o), f.range && (u.range = [n, o])), e.loc && (u.loc = l), t3.push(u);
  };
}
function Ri(t3, e = {}, i = 0) {
  let n = new pt(t3, e);
  n.options.sourceType === "module" && (i |= 3), n.options.sourceType === "commonjs" && (i |= 69632), n.options.impliedStrict && (i |= 1), gi(n);
  let o = n.createScopeIfLexical(), l, u = "script";
  if (i & 2) {
    if (u = "module", l = Fi(n, i | 8, o), o) for (let f of n.exportedBindings) o.hasVariable(f) || n.report(150, f);
  } else l = Vi(n, i | 8, o);
  return n.finishNode({ type: "Program", sourceType: u, body: l }, { index: 0, line: 1, column: 0 }, n.currentLocation);
}
function Vi(t3, e, i) {
  h(t3, e | 32 | 262144);
  let n = [];
  for (; t3.getToken() === 134283267; ) {
    let { index: o, tokenValue: l, tokenStart: u, tokenIndex: f } = t3, c = t3.getToken(), m = _(t3, e);
    if (Qe(t3, o, f, l)) {
      if (e |= 1, t3.flags & 64) throw new P(t3.tokenStart, t3.currentLocation, 9);
      if (t3.flags & 4096) throw new P(t3.tokenStart, t3.currentLocation, 15);
    }
    n.push(ge(t3, e, m, c, u));
  }
  for (; t3.getToken() !== 1048576; ) n.push(Nt(t3, e, i, void 0, {}, 4));
  return n;
}
function Fi(t3, e, i) {
  h(t3, e | 32);
  let n = [];
  for (; t3.getToken() === 134283267; ) {
    let { tokenStart: o } = t3, l = t3.getToken();
    n.push(ge(t3, e, _(t3, e), l, o));
  }
  for (; t3.getToken() !== 1048576; ) n.push(_i(t3, e, i));
  return n;
}
function _i(t3, e, i) {
  t3.getToken() === 133 && Object.assign(t3.leadingDecorators, { start: t3.tokenStart, decorators: Wt(t3, e, void 0) });
  let n;
  switch (t3.getToken()) {
    case 20564:
      n = lo(t3, e, i);
      break;
    case 86106:
      t3.leadingDecorators.decorators.length && t3.report(172), n = io(t3, e, i);
      break;
    default:
      n = Nt(t3, e, i, void 0, {}, 4);
  }
  return n;
}
function Nt(t3, e, i, n, o, l = 2) {
  let u = t3.tokenStart;
  switch (t3.leadingDecorators.decorators.length && t3.getToken() !== 86094 && t3.report(172), t3.getToken()) {
    case 86104:
      return it(t3, e, i, n, 1, 0, 0, u, l);
    case 133:
      t3.features & 1 || t3.report(30, "@");
    case 86094:
      return ie(t3, e, i, n, 0);
    case 86090:
      return At(t3, e, i, n, 16);
    case 241737:
      return xi(t3, e, i, n, o, l);
    case 209013:
      return to(t3, e, i, n, o, l);
    case 209006:
      return (e & 2048 || e & 2 && e & 8) && pi(t3) ? eo(t3, e, i, n, o, l) : mt(t3, e, i, n, o, 1, l);
    case 20564:
      t3.report(103, "export");
    case 86106:
      switch (h(t3, e), t3.getToken()) {
        case 67174411:
          return en(t3, e, n, u);
        case 67108877:
          return tn(t3, e, u);
        default:
          t3.report(103, "import");
      }
    case 209005:
      return xe(t3, e, i, n, o, 1, 1, l);
    default:
      return mt(t3, e, i, n, o, 1, l);
  }
}
function mt(t3, e, i, n, o, l, u = 0) {
  switch (t3.getToken()) {
    case 86088:
      return pe(t3, e, i, n);
    case 20572:
      return Ui(t3, e, n);
    case 20569:
      return qi(t3, e, i, n, o);
    case 20567:
      return no(t3, e, i, n, o);
    case 20562:
      return Gi(t3, e, i, n, o);
    case 20578:
      return Ki(t3, e, i, n, o);
    case 86110:
      return Wi(t3, e, i, n, o);
    case 1074790417:
      return Xi(t3, e);
    case 2162700:
      return St(t3, e, i?.createChildScope(), n, o, t3.tokenStart);
    case 86112:
      return ji(t3, e, n);
    case 20555:
      return Yi(t3, e, o);
    case 20559:
      return Hi(t3, e, o);
    case 20577:
      return Qi(t3, e, i, n, o);
    case 20579:
      return zi(t3, e, i, n, o);
    case 20560:
      return $i(t3, e);
    case 209005:
      return xe(t3, e, i, n, o, 0, l, u);
    case 20557:
      t3.report(164);
    case 20566:
      t3.report(165);
    case 86104:
      t3.report(e & 1 ? 76 : t3.options.webcompat ? 77 : 78);
    case 86094:
      t3.report(79);
    default:
      return Ji(t3, e, i, n, o, l, u);
  }
}
function Ji(t3, e, i, n, o, l, u) {
  let { tokenValue: f, tokenStart: c } = t3, m = t3.getToken(), s;
  return m === 241737 ? (s = O(t3, e), e & 1 && t3.report(85), t3.getToken() === 69271571 && t3.report(84)) : s = H(t3, e, n, 2, 0, 1, 0, 1, t3.tokenStart, 1, 1), se(t3, e, i, n, o, l, s, m, f, c, u);
}
function se(t3, e, i, n, o, l, u, f, c, m, s) {
  if (f & 143360 && t3.getToken() === 21) return me(t3, e, i, n, o, c, u, f, l, m, s);
  let d = M(t3, e, n, u, 0, 0, m);
  return d = V(t3, e, n, 0, 0, m, d), t3.getToken() === 18 && (d = x(t3, e, n, 0, m, d)), ct(t3, e, d, m);
}
function St(t3, e, i, n, o, l = t3.tokenStart, u = "BlockStatement") {
  let f = [];
  for (b(t3, e | 32, 2162700); t3.getToken() !== 1074790415; ) f.push(Nt(t3, e, i, n, { parent: o }));
  return b(t3, e | 32, 1074790415), t3.finishNode({ type: u, body: f }, l);
}
function Ui(t3, e, i) {
  (e & 4096) === 0 && t3.report(92);
  let n = t3.tokenStart;
  h(t3, e | 32);
  let o = t3.flags & 1 || t3.getToken() & 1048576 ? null : q(t3, e, i, 0, 1, t3.tokenStart);
  return j(t3, e | 32), t3.finishNode({ type: "ReturnStatement", argument: o }, n);
}
function ct(t3, e, i, n) {
  return j(t3, e | 32), t3.finishNode({ type: "ExpressionStatement", expression: i }, n);
}
function me(t3, e, i, n, o, l, u, f, c, m, s) {
  st(t3, e, 0, f, 1), Ni(t3, o, l), h(t3, e | 32);
  let d = c && (e & 1) === 0 && t3.options.webcompat && t3.getToken() === 86104 ? it(t3, e, i?.createChildScope(), n, 0, 0, 0, t3.tokenStart, s) : mt(t3, e, i, n, o, c, s);
  return t3.finishNode({ type: "LabeledStatement", label: u, body: d }, m);
}
function xe(t3, e, i, n, o, l, u, f) {
  let { tokenValue: c, tokenStart: m } = t3, s = t3.getToken(), d = O(t3, e);
  if (t3.getToken() === 21) return me(t3, e, i, n, o, c, d, s, u, m, f);
  let a = t3.flags & 1;
  if (!a) {
    if (t3.getToken() === 86104) return l || t3.report(125), it(t3, e, i, n, 1, 0, 1, m, f);
    if (gt(e, t3.getToken())) return d = cn(t3, e, n, 1, m), t3.getToken() === 18 && (d = x(t3, e, n, 0, m, d)), ct(t3, e, d, m);
  }
  return t3.getToken() === 67174411 ? d = ye(t3, e, n, d, 1, 1, a, m) : t3.getToken() === 10 ? (Ut(t3, e, s), (s & 36864) === 36864 && (t3.flags |= 256), d = Dt(t3, e | 2048, n, t3.tokenValue, d, 0, 1, 0, m)) : t3.assignable = 1, d = M(t3, e, n, d, 0, 0, m), d = V(t3, e, n, 0, 0, m, d), t3.assignable = 1, t3.getToken() === 18 && (d = x(t3, e, n, 0, m, d)), ct(t3, e, d, m);
}
function ge(t3, e, i, n, o) {
  let l = t3.startIndex;
  n !== 1074790417 && (t3.assignable = 2, i = M(t3, e, void 0, i, 0, 0, o), t3.getToken() !== 1074790417 && (i = V(t3, e, void 0, 0, 0, o, i), t3.getToken() === 18 && (i = x(t3, e, void 0, 0, o, i))), j(t3, e | 32));
  let u = { type: "ExpressionStatement", expression: i };
  return i.type === "Literal" && typeof i.value == "string" && (u.directive = t3.source.slice(o.index + 1, l - 1)), t3.finishNode(u, o);
}
function Xi(t3, e) {
  let i = t3.tokenStart;
  return h(t3, e | 32), t3.finishNode({ type: "EmptyStatement" }, i);
}
function ji(t3, e, i) {
  let n = t3.tokenStart;
  h(t3, e | 32), t3.flags & 1 && t3.report(90);
  let o = q(t3, e, i, 0, 1, t3.tokenStart);
  return j(t3, e | 32), t3.finishNode({ type: "ThrowStatement", argument: o }, n);
}
function qi(t3, e, i, n, o) {
  let l = t3.tokenStart;
  h(t3, e), b(t3, e | 32, 67174411), t3.assignable = 1;
  let u = q(t3, e, n, 0, 1, t3.tokenStart);
  b(t3, e | 32, 16);
  let f = Ve(t3, e, i, n, o), c = null;
  return t3.getToken() === 20563 && (h(t3, e | 32), c = Ve(t3, e, i, n, o)), t3.finishNode({ type: "IfStatement", test: u, consequent: f, alternate: c }, l);
}
function Ve(t3, e, i, n, o) {
  let { tokenStart: l } = t3;
  return e & 1 || !t3.options.webcompat || t3.getToken() !== 86104 ? mt(t3, e, i, n, { parent: o }, 0) : it(t3, e, i?.createChildScope(), n, 0, 0, 0, l);
}
function Wi(t3, e, i, n, o) {
  let l = t3.tokenStart;
  h(t3, e), b(t3, e | 32, 67174411);
  let u = q(t3, e, n, 0, 1, t3.tokenStart);
  b(t3, e, 16), b(t3, e, 2162700);
  let f = [], c = 0;
  for (i = i?.createChildScope(8); t3.getToken() !== 1074790415; ) {
    let { tokenStart: m } = t3, s = null, d = [];
    for (L(t3, e | 32, 20556) ? s = q(t3, e, n, 0, 1, t3.tokenStart) : (b(t3, e | 32, 20561), c && t3.report(89), c = 1), b(t3, e | 32, 21); t3.getToken() !== 20556 && t3.getToken() !== 1074790415 && t3.getToken() !== 20561; ) {
      let a = Nt(t3, e | 4, i, n, { parent: o });
      a.type === "VariableDeclaration" && (a.kind === "using" || a.kind === "await using") && t3.report(30, a.kind), d.push(a);
    }
    f.push(t3.finishNode({ type: "SwitchCase", test: s, consequent: d }, m));
  }
  return b(t3, e | 32, 1074790415), t3.finishNode({ type: "SwitchStatement", discriminant: u, cases: f }, l);
}
function Ki(t3, e, i, n, o) {
  let l = t3.tokenStart;
  h(t3, e), b(t3, e | 32, 67174411);
  let u = q(t3, e, n, 0, 1, t3.tokenStart);
  b(t3, e | 32, 16);
  let f = wt(t3, e, i, n, o);
  return t3.finishNode({ type: "WhileStatement", test: u, body: f }, l);
}
function wt(t3, e, i, n, o) {
  return mt(t3, (e | 131072) ^ 131072 | 128, i, n, { loop: 1, parent: o }, 0);
}
function Hi(t3, e, i) {
  (e & 128) === 0 && t3.report(68);
  let n = t3.tokenStart;
  h(t3, e);
  let o = null;
  if ((t3.flags & 1) === 0 && t3.getToken() & 143360) {
    let { tokenValue: l } = t3;
    Ge(t3, i, l, 1) || t3.report(140, l), o = O(t3, e | 32);
  }
  return j(t3, e | 32), t3.finishNode({ type: "ContinueStatement", label: o }, n);
}
function Yi(t3, e, i) {
  let n = t3.tokenStart;
  h(t3, e | 32);
  let o = null;
  if ((t3.flags & 1) === 0 && t3.getToken() & 143360) {
    let { tokenValue: l } = t3;
    Ge(t3, i, l, 0) || t3.report(140, l), o = O(t3, e | 32);
  } else (e & 132) === 0 && t3.report(69);
  return j(t3, e | 32), t3.finishNode({ type: "BreakStatement", label: o }, n);
}
function zi(t3, e, i, n, o) {
  let l = t3.tokenStart;
  h(t3, e), e & 1 && t3.report(91), b(t3, e | 32, 67174411);
  let u = q(t3, e, n, 0, 1, t3.tokenStart);
  b(t3, e | 32, 16);
  let f = mt(t3, e, i, n, o, 0, 2);
  return t3.finishNode({ type: "WithStatement", object: u, body: f }, l);
}
function $i(t3, e) {
  let i = t3.tokenStart;
  return h(t3, e | 32), j(t3, e | 32), t3.finishNode({ type: "DebuggerStatement" }, i);
}
function Qi(t3, e, i, n, o) {
  let l = t3.tokenStart;
  h(t3, e | 32);
  let u = i?.createChildScope(16), f = St(t3, e, u, n, { parent: o }), { tokenStart: c } = t3, m = L(t3, e | 32, 20557) ? Zi(t3, e, i, n, o, c) : null, s = null;
  if (t3.getToken() === 20566) {
    h(t3, e | 32);
    let d = i?.createChildScope(4);
    s = St(t3, e, d, n, { parent: o });
  }
  return !m && !s && t3.report(88), t3.finishNode({ type: "TryStatement", block: f, handler: m, finalizer: s }, l);
}
function Zi(t3, e, i, n, o, l) {
  let u = null;
  L(t3, e, 67174411) && (i = i?.createChildScope(4), u = mn(t3, e, i, n, (t3.getToken() & 2097152) === 2097152 ? 256 : 512), t3.getToken() === 18 ? t3.report(86) : t3.getToken() === 1077936155 && t3.report(87), b(t3, e | 32, 16));
  let f = i?.createChildScope(32), c = St(t3, e, f, n, { parent: o });
  return t3.finishNode({ type: "CatchClause", param: u, body: c }, l);
}
function vi(t3, e, i, n, o) {
  i = i?.createChildScope();
  let l = 38532;
  return e = (e | l) ^ l | 256 | 2048 | 524288 | 65536, St(t3, e, i, n, {}, o, "StaticBlock");
}
function Gi(t3, e, i, n, o) {
  let l = t3.tokenStart;
  h(t3, e | 32);
  let u = wt(t3, e, i, n, o);
  b(t3, e, 20578), b(t3, e | 32, 67174411);
  let f = q(t3, e, n, 0, 1, t3.tokenStart);
  return b(t3, e | 32, 16), L(t3, e | 32, 1074790417), t3.finishNode({ type: "DoWhileStatement", body: u, test: f }, l);
}
function xi(t3, e, i, n, o, l) {
  let { tokenValue: u, tokenStart: f, currentLocation: c } = t3, m = t3.getToken(), s = O(t3, e);
  if (t3.getToken() & 2240512 && (t3.getToken() & 20480) !== 20480) {
    let d = et(t3, e, i, n, 8);
    return j(t3, e | 32), t3.finishNode({ type: "VariableDeclaration", kind: "let", declarations: d }, f);
  }
  if (t3.assignable = 1, e & 1 && t3.report(85), t3.getToken() === 21) return me(t3, e, i, n, o, u, s, m, 1, f, l);
  if (t3.getToken() === 10) {
    let d;
    t3.options.lexical && (d = It(t3, e, u, f, c)), t3.flags = (t3.flags | 128) ^ 128, s = ht(t3, e, d, n, [s], 0, f);
  } else s = M(t3, e, n, s, 0, 0, f), s = V(t3, e, n, 0, 0, f, s);
  return t3.getToken() === 18 && (s = x(t3, e, n, 0, f, s)), ct(t3, e, s, f);
}
function pi(t3) {
  let { index: e, source: i } = t3, n = e;
  for (; n < t3.end; ) {
    let l = i.charCodeAt(n);
    if (l === 10 || l === 13 || l === 8232 || l === 8233) return false;
    if (/\s/u.test(i[n])) {
      n++;
      continue;
    }
    if (l === 47 && i.charCodeAt(n + 1) === 42) {
      for (n += 2; n < t3.end; ) {
        let u = i.charCodeAt(n);
        if (u === 10 || u === 13 || u === 8232 || u === 8233) return false;
        if (u === 42 && i.charCodeAt(n + 1) === 47) {
          n += 2;
          break;
        }
        n++;
      }
      continue;
    }
    break;
  }
  if (i.slice(n, n + 5) !== "using") return false;
  let o = i.codePointAt(n + 5);
  return o === void 0 || o !== 92 && !Et(o);
}
function Ft(t3) {
  return (t3 & 143360) === 143360 && (t3 & 20480) !== 20480;
}
function to(t3, e, i, n, o, l) {
  let { tokenStart: u, tokenValue: f, currentLocation: c } = t3, m = t3.getToken(), s = O(t3, e);
  if ((t3.flags & 1) === 0 && Ft(t3.getToken())) return l & 4 && e & 8 && (e & 2) === 0 && (e & 4096) === 0 && t3.report(30, B[t3.getToken() & 255]), At(t3, e, i, n, 16, l, "using", u, 1);
  if (t3.assignable = 1, t3.getToken() === 10) {
    let d;
    t3.options.lexical && (d = It(t3, e, f, u, c)), t3.flags = (t3.flags | 128) ^ 128;
    let a = ht(t3, e, d, n, [s], 0, u);
    return ct(t3, e, a, u);
  }
  return se(t3, e, i, n, o, 1, s, m, f, u, l);
}
function eo(t3, e, i, n, o, l) {
  let u = t3.tokenStart;
  e & 524288 && t3.report(179), h(t3, e | 32);
  let f;
  if ((t3.flags & 1) === 0 && t3.getToken() === 209013) {
    let m = t3.tokenStart, s = O(t3, e);
    if ((t3.flags & 1) === 0 && Ft(t3.getToken())) return At(t3, e, i, n, 16, l, "await using", u, 1);
    f = M(t3, e, n, s, 0, 0, m);
  } else f = W(t3, e, n, 0, 0, 1);
  t3.getToken() === 8391735 && t3.report(33), t3.assignable = 2;
  let c = t3.finishNode({ type: "AwaitExpression", argument: f }, u);
  return se(t3, e, i, n, o, 0, c, 1048576, "", u, l);
}
function At(t3, e, i, n, o, l = 0, u, f = t3.tokenStart, c = 0) {
  let m = f;
  c || h(t3, e);
  let s = et(t3, e, i, n, o, l, u);
  return j(t3, e | 32), t3.finishNode({ type: "VariableDeclaration", kind: u ?? (o & 8 ? "let" : "const"), declarations: s }, m);
}
function pe(t3, e, i, n, o = 0) {
  let l = t3.tokenStart;
  h(t3, e);
  let u = et(t3, e, i, n, 4, o);
  return j(t3, e | 32), t3.finishNode({ type: "VariableDeclaration", kind: "var", declarations: u }, l);
}
function et(t3, e, i, n, o, l = 0, u) {
  let f = 1, c = te(t3, e, i, n, o, l, u), m = [c], s = u && t3.options.lexical ? /* @__PURE__ */ new Set([c.id.name]) : void 0;
  for (; L(t3, e, 18); ) {
    f++;
    let d = te(t3, e, i, n, o, l, u);
    if (s) {
      let { name: a } = d.id;
      s.has(a) && t3.report(147, a), s.add(a);
    }
    m.push(d);
  }
  return f > 1 && l & 32 && t3.getToken() & 262144 && t3.report(61, B[t3.getToken() & 255]), m;
}
function te(t3, e, i, n, o, l, u) {
  let { tokenStart: f } = t3, c = t3.getToken(), m = null;
  u && (c & 2097152) === 2097152 && t3.report(50);
  let s = mn(t3, e, i, n, o, l);
  if (t3.getToken() === 1077936155) {
    if (h(t3, e | 32), m = R(t3, e, n, 1, 0, t3.tokenStart, l), l & 32 && (t3.getToken() === 471156 || t3.getToken() === 8673330 && (c & 2097152 || (o & 4) === 0 || e & 1 || !t3.options.webcompat))) throw new P(f, t3.currentLocation, 60, t3.getToken() === 471156 ? "of" : "in");
  } else (o & 16 || (c & 2097152) > 0) && (t3.getToken() & 262144) !== 262144 && t3.report(59, u ?? (o & 16 ? "const" : "destructuring"));
  return t3.finishNode({ type: "VariableDeclarator", id: s, init: m }, f);
}
function no(t3, e, i, n, o) {
  let l = t3.tokenStart;
  h(t3, e), e & 524288 && t3.getToken() === 209006 && t3.report(179);
  let u = ((e & 2048) > 0 || (e & 2) > 0 && (e & 8) > 0) && L(t3, e, 209006);
  b(t3, e | 32, 67174411), i = i?.createChildScope(1);
  let f = null, c = null, m = 0, s = null, d = t3.getToken() === 86088 || t3.getToken() === 241737 || t3.getToken() === 86090 || t3.getToken() === 209013, a, T = false, E, { tokenStart: C } = t3, N = t3.getToken();
  if (d) if (N === 241737) s = O(t3, e), t3.getToken() & 2240512 && (t3.getToken() & 20480) !== 20480 ? (s = t3.finishNode({ type: "VariableDeclaration", kind: "let", declarations: et(t3, e | 131072, i, n, 8, 32) }, C), t3.assignable = 1) : e & 1 ? t3.report(67) : (d = false, t3.assignable = 1, s = M(t3, e, n, s, 0, 0, C), t3.getToken() === 471156 && t3.report(117));
  else if (N === 209013) {
    let S = O(t3, e);
    if ((t3.flags & 1) !== 0 || !Ft(t3.getToken())) d = false, t3.assignable = 1, s = M(t3, e, n, S, 0, 0, C);
    else if (t3.getToken() === 471156) {
      let D = t3.tokenStart, y = t3.currentLocation, A = t3.getToken(), v = t3.tokenValue, ot = O(t3, e);
      if (t3.getToken() !== 1077936155 && t3.getToken() !== 8673330 && t3.getToken() !== 1074790417 && t3.getToken() !== 18) d = false, T = true, t3.assignable = 1, s = S;
      else {
        a = "using", st(t3, e, 16, A, 0), i?.addBlockName(e, v, 16, D, y, 32);
        let G = null;
        if (t3.getToken() === 1077936155) {
          if (h(t3, e | 32), G = R(t3, e | 131072, n, 1, 0, t3.tokenStart), (t3.getToken() & 262144) === 262144) throw new P(D, t3.currentLocation, 60, t3.getToken() === 471156 ? "of" : "in");
        } else t3.getToken() !== 8673330 && t3.report(59, a);
        let X = [t3.finishNode({ type: "VariableDeclarator", id: ot, init: G }, D)], $t = t3.options.lexical ? /* @__PURE__ */ new Set([v]) : void 0;
        for (; L(t3, e | 131072, 18); ) {
          let Le = te(t3, e | 131072, i, n, 16, 32, a);
          if ($t) {
            let { name: Qt } = Le.id;
            $t.has(Qt) && t3.report(147, Qt), $t.add(Qt);
          }
          X.push(Le);
        }
        X.length > 1 && t3.getToken() & 262144 && t3.report(61, B[t3.getToken() & 255]), s = t3.finishNode({ type: "VariableDeclaration", kind: a, declarations: X }, C), t3.assignable = 1;
      }
    } else a = "using", s = t3.finishNode({ type: "VariableDeclaration", kind: a, declarations: et(t3, e | 131072, i, n, 16, 32, a) }, C), t3.assignable = 1;
  } else h(t3, e), s = t3.finishNode(N === 86088 ? { type: "VariableDeclaration", kind: "var", declarations: et(t3, e | 131072, i, n, 4, 32) } : { type: "VariableDeclaration", kind: "const", declarations: et(t3, e | 131072, i, n, 16, 32) }, C), t3.assignable = 1;
  else if (N === 209006 && (e & 2048 || e & 2 && e & 8)) {
    e & 524288 && t3.report(179), h(t3, e | 32);
    let S;
    if ((t3.flags & 1) === 0 && t3.getToken() === 209013) {
      let D = t3.tokenStart, y = O(t3, e);
      (t3.flags & 1) === 0 && Ft(t3.getToken()) ? (a = "await using", d = true, s = t3.finishNode({ type: "VariableDeclaration", kind: a, declarations: et(t3, e | 131072, i, n, 16, 32, a) }, C), t3.assignable = 1) : S = M(t3, e, n, y, 0, 0, D);
    } else S = W(t3, e, n, 0, 0, 1);
    d || (t3.getToken() === 8391735 && t3.report(33), t3.assignable = 2, s = t3.finishNode({ type: "AwaitExpression", argument: S }, C));
  } else if (u && N === 209005) {
    let S = O(t3, e);
    t3.assignable = 1, s = M(t3, e | 131072, n, S, 0, 0, C);
  } else if (N === 1074790417) u && t3.report(82);
  else if ((N & 2097152) === 2097152) {
    let S = t3.tokenStart;
    s = N === 2162700 ? $(t3, e, void 0, n, 1, 0, 0, 2, 32) : z(t3, e, void 0, n, 1, 0, 0, 2, 32), m = t3.destructible, m & 64 && t3.report(63), t3.assignable = m & 16 ? 2 : 1, s = M(t3, e | 131072, n, s, 0, 0, S);
  } else s = W(t3, e | 131072, n, 1, 0, 1);
  if (T || (t3.getToken() & 262144) === 262144) {
    if (T || t3.getToken() === 471156) {
      t3.assignable & 2 && t3.report(80, u ? "await" : "of"), Z(t3, s), T || h(t3, e | 32), E = R(t3, e, n, 1, 0, t3.tokenStart), b(t3, e | 32, 16);
      let D = wt(t3, e, i, n, o);
      return t3.finishNode({ type: "ForOfStatement", left: s, right: E, body: D, await: u }, l);
    }
    a && t3.report(30, "in"), t3.assignable & 2 && t3.report(80, "in"), Z(t3, s), h(t3, e | 32), u && t3.report(82), E = q(t3, e, n, 0, 1, t3.tokenStart), b(t3, e | 32, 16);
    let S = wt(t3, e, i, n, o);
    return t3.finishNode({ type: "ForInStatement", body: S, left: s, right: E }, l);
  }
  u && t3.report(82), d || (m & 8 && t3.getToken() !== 1077936155 && t3.report(80, "loop"), s = V(t3, e | 131072, n, 0, 0, C, s)), t3.getToken() === 18 && (s = x(t3, e, n, 0, C, s)), b(t3, e | 32, 1074790417), t3.getToken() !== 1074790417 && (f = q(t3, e, n, 0, 1, t3.tokenStart)), b(t3, e | 32, 1074790417), t3.getToken() !== 16 && (c = q(t3, e, n, 0, 1, t3.tokenStart)), b(t3, e | 32, 16);
  let w = wt(t3, e, i, n, o);
  return t3.finishNode({ type: "ForStatement", init: s, test: f, update: c, body: w }, l);
}
function ee(t3, e, i) {
  return gt(e, t3.getToken()) || t3.report(120), (t3.getToken() & 537079808) === 537079808 && t3.report(121), i?.addBlockName(e, t3.tokenValue, 8, t3.tokenStart, t3.currentLocation), O(t3, e);
}
function io(t3, e, i) {
  let n = t3.tokenStart;
  h(t3, e);
  let o, l = false, u = null, { tokenStart: f } = t3, c = [];
  if (t3.getToken() === 134283267) o = _(t3, e);
  else {
    if (t3.getToken() & 143360) {
      let d = t3.getToken(), { tokenValue: a, tokenStart: T, currentLocation: E } = t3, C = t3.features & 2 && (d & -2147483648) === 0 && a == "defer", N = t3.features & 4 && (d & -2147483648) === 0 && a == "source";
      if (C || N) {
        let w = O(t3, e);
        if (a === "defer") t3.getToken() === 8391476 ? (u = "defer", c = [Zt(t3, e, i)]) : t3.getToken() === 209011 || t3.getToken() === 18 ? (i?.addBlockName(e, a, 8, T, E), c = [t3.finishNode({ type: "ImportDefaultSpecifier", local: w }, f)]) : t3.report(108);
        else if (t3.getToken() === 209011) {
          let S = t3.getToken(), D = t3.tokenStart, y = t3.currentLocation, A = O(t3, e);
          t3.getToken() === 209011 ? (st(t3, e, 16, S, 0), i?.addBlockName(e, A.name, 8, D, y), u = "source", c = [t3.finishNode({ type: "ImportDefaultSpecifier", local: A }, D)]) : (i?.addBlockName(e, a, 8, T, E), c = [t3.finishNode({ type: "ImportDefaultSpecifier", local: w }, f)], t3.getToken() !== 134283267 && t3.report(105, "Import"), o = _(t3, e), l = true);
        } else if (t3.getToken() & 143360) {
          u = "source";
          let S = t3.tokenStart, D = ee(t3, e, i);
          c = [t3.finishNode({ type: "ImportDefaultSpecifier", local: D }, S)];
        } else t3.getToken() === 18 ? (i?.addBlockName(e, a, 8, T, E), c = [t3.finishNode({ type: "ImportDefaultSpecifier", local: w }, f)]) : t3.report(109);
      } else {
        let w = ee(t3, e, i);
        c = [t3.finishNode({ type: "ImportDefaultSpecifier", local: w }, f)];
      }
      if (u === null && !l && L(t3, e, 18)) switch (t3.getToken()) {
        case 8391476:
          c.push(Zt(t3, e, i));
          break;
        case 2162700:
          Fe(t3, e, i, c);
          break;
        default:
          t3.report(107);
      }
    } else switch (t3.getToken()) {
      case 8391476:
        c = [Zt(t3, e, i)];
        break;
      case 2162700:
        Fe(t3, e, i, c);
        break;
      case 67174411:
        return en(t3, e, void 0, n);
      case 67108877:
        return tn(t3, e, n);
      default:
        t3.report(30, B[t3.getToken() & 255]);
    }
    l || (o = oo(t3, e));
  }
  let m = ne(t3, e), s = { type: "ImportDeclaration", specifiers: c, source: o, attributes: m, ...t3.features & 2 || t3.features & 4 ? { phase: u } : null };
  return j(t3, e | 32), t3.finishNode(s, n);
}
function Zt(t3, e, i) {
  let { tokenStart: n } = t3;
  if (h(t3, e), b(t3, e, 77932), (t3.getToken() & 134217728) === 134217728) throw new P(n, t3.currentLocation, 30, B[t3.getToken() & 255]);
  return t3.finishNode({ type: "ImportNamespaceSpecifier", local: ee(t3, e, i) }, n);
}
function oo(t3, e) {
  return b(t3, e, 209011), t3.getToken() !== 134283267 && t3.report(105, "Import"), _(t3, e);
}
function Fe(t3, e, i, n) {
  for (h(t3, e); t3.getToken() & 143360 || t3.getToken() === 134283267; ) {
    let { tokenValue: o, tokenStart: l, currentLocation: u } = t3, f = l, c = t3.getToken(), m = rt(t3, e), s;
    L(t3, e, 77932) ? ((t3.getToken() & 134217728) === 134217728 || t3.getToken() === 18 ? t3.report(106) : st(t3, e, 16, t3.getToken(), 0), o = t3.tokenValue, l = t3.tokenStart, u = t3.currentLocation, s = O(t3, e)) : m.type === "Identifier" ? (st(t3, e, 16, c, 0), s = t3.cloneIdentifier(m)) : t3.report(25, B[108]), i?.addBlockName(e, o, 8, l, u), n.push(t3.finishNode({ type: "ImportSpecifier", local: s, imported: m }, f)), t3.getToken() !== 1074790415 && b(t3, e, 18);
  }
  return b(t3, e, 1074790415), n;
}
function tn(t3, e, i) {
  let n = nn(t3, e, t3.finishNode({ type: "Identifier", name: "import" }, i), i);
  return n = M(t3, e, void 0, n, 0, 0, i), n = V(t3, e, void 0, 0, 0, i, n), t3.getToken() === 18 && (n = x(t3, e, void 0, 0, i, n)), ct(t3, e, n, i);
}
function en(t3, e, i, n) {
  let o = ae(t3, e, i, 0, n);
  return t3.assignable = 2, o = M(t3, e, i, o, 0, 0, n), o = V(t3, e, i, 0, 0, n, o), t3.getToken() === 18 && (o = x(t3, e, i, 0, n, o)), ct(t3, e, o, n);
}
function lo(t3, e, i) {
  let n = t3.leadingDecorators.decorators.length ? t3.leadingDecorators.start : t3.tokenStart;
  h(t3, e | 32);
  let o = L(t3, e | 32, 20561);
  t3.leadingDecorators.decorators.length && t3.getToken() !== 86094 && t3.report(172);
  let l = [], u = null, f = null, c = [];
  if (o) {
    switch (t3.getToken()) {
      case 86104: {
        u = it(t3, e, i, void 0, 1, 1, 0, t3.tokenStart, 4);
        break;
      }
      case 133:
        t3.features & 1 || t3.report(30, "@");
      case 86094:
        u = ie(t3, e, i, void 0, 1);
        break;
      case 209005: {
        let { tokenStart: s } = t3;
        u = O(t3, e);
        let { flags: d } = t3;
        if ((d & 1) === 0 && t3.getToken() === 86104) {
          u = it(t3, e, i, void 0, 1, 1, 1, s, 4);
          break;
        }
        t3.getToken() === 10 ? u = Dt(t3, e & -9, void 0, "async", u, 0, 1, 0, s) : (d & 1) === 0 && t3.getToken() === 67174411 ? (u = ye(t3, e, void 0, u, 1, 1, d, s), u = M(t3, e, void 0, u, 0, 0, s), u = V(t3, e, void 0, 0, 0, s, u)) : (d & 1) === 0 && t3.getToken() & 143360 ? (i && (i = It(t3, e, t3.tokenValue, t3.tokenStart, t3.currentLocation)), u = O(t3, e), u = ht(t3, e, i, void 0, [u], 1, s)) : (u = M(t3, e, void 0, u, 0, 0, s), u = V(t3, e, void 0, 0, 0, s, u)), j(t3, e | 32);
        break;
      }
      default:
        u = R(t3, e, void 0, 1, 0, t3.tokenStart), j(t3, e | 32);
    }
    return i && t3.declareUnboundVariable("default"), t3.finishNode({ type: "ExportDefaultDeclaration", declaration: u }, n);
  }
  switch (t3.getToken()) {
    case 8391476: {
      h(t3, e);
      let s = null;
      L(t3, e, 77932) && (i && t3.declareUnboundVariable(t3.tokenValue), s = rt(t3, e)), b(t3, e, 209011), t3.getToken() !== 134283267 && t3.report(105, "Export"), f = _(t3, e);
      let a = ne(t3, e), T = { type: "ExportAllDeclaration", source: f, exported: s, attributes: a };
      return j(t3, e | 32), t3.finishNode(T, n);
    }
    case 2162700: {
      h(t3, e);
      let s = [], d = [], a = 0;
      for (; t3.getToken() & 143360 || t3.getToken() === 134283267; ) {
        let { tokenStart: T, tokenValue: E } = t3, C = rt(t3, e);
        C.type === "Literal" && (a = 1);
        let N;
        t3.getToken() === 77932 ? (h(t3, e), (t3.getToken() & 143360) === 0 && t3.getToken() !== 134283267 && t3.report(106), i && (s.push(t3.tokenValue), d.push(E)), N = rt(t3, e)) : (i && (s.push(t3.tokenValue), d.push(t3.tokenValue)), N = C.type === "Literal" ? t3.cloneStringLiteral(C) : t3.cloneIdentifier(C)), l.push(t3.finishNode({ type: "ExportSpecifier", local: C, exported: N }, T)), t3.getToken() !== 1074790415 && b(t3, e, 18);
      }
      b(t3, e, 1074790415), L(t3, e, 209011) ? (t3.getToken() !== 134283267 && t3.report(105, "Export"), f = _(t3, e), c = ne(t3, e), i && s.forEach((T) => t3.declareUnboundVariable(T))) : (a && t3.report(174), i && (s.forEach((T) => t3.declareUnboundVariable(T)), d.forEach((T) => t3.addBindingToExports(T)))), j(t3, e | 32);
      break;
    }
    case 133:
      t3.features & 1 || t3.report(30, "@");
    case 86094:
      u = ie(t3, e, i, void 0, 2);
      break;
    case 86104:
      u = it(t3, e, i, void 0, 1, 2, 0, t3.tokenStart, 4);
      break;
    case 241737:
      u = At(t3, e, i, void 0, 8, 64);
      break;
    case 86090:
      u = At(t3, e, i, void 0, 16, 64);
      break;
    case 86088:
      u = pe(t3, e, i, void 0, 64);
      break;
    case 209005: {
      let { tokenStart: s } = t3;
      if (h(t3, e), (t3.flags & 1) === 0 && t3.getToken() === 86104) {
        u = it(t3, e, i, void 0, 1, 2, 1, s, 4);
        break;
      }
    }
    default:
      t3.report(30, B[t3.getToken() & 255]);
  }
  let m = { type: "ExportNamedDeclaration", declaration: u, specifiers: l, source: f, attributes: c };
  return t3.finishNode(m, n);
}
function R(t3, e, i, n, o, l, u = 0) {
  let f = H(t3, e, i, 2, 0, n, o, 1, l, u, e & 131072 ? 0 : 1);
  return f = M(t3, e, i, f, o, 0, l), V(t3, e, i, o, 0, l, f);
}
function x(t3, e, i, n, o, l) {
  let u = [l];
  for (; L(t3, e | 32, 18); ) u.push(R(t3, e, i, 1, n, t3.tokenStart));
  return t3.finishNode({ type: "SequenceExpression", expressions: u }, o);
}
function q(t3, e, i, n, o, l) {
  let u = R(t3, e, i, o, n, l);
  return t3.getToken() === 18 ? x(t3, e, i, n, l, u) : u;
}
function V(t3, e, i, n, o, l, u) {
  let f = t3.getToken();
  if ((f & 4194304) === 4194304) {
    t3.assignable & 2 && t3.report(26), (f & 524288) === 524288 && t3.assignable & 4 && t3.report(26), (!o && f === 1077936155 && u.type === "ArrayExpression" || u.type === "ObjectExpression") && Z(t3, u), h(t3, e | 32);
    let c = R(t3, e, i, 1, n, t3.tokenStart);
    return t3.assignable = 2, t3.finishNode(o ? { type: "AssignmentPattern", left: u, right: c } : { type: "AssignmentExpression", left: u, operator: B[f & 255], right: c }, l);
  }
  return (f & 8388608) === 8388608 && (u = nt(t3, e, i, n, l, 4, f, u)), L(t3, e | 32, 22) && (u = ut(t3, e, i, u, l)), u;
}
function Bt(t3, e, i, n, o, l, u) {
  let f = t3.getToken();
  h(t3, e | 32);
  let c = R(t3, e, i, 1, n, t3.tokenStart);
  return u = t3.finishNode(o ? { type: "AssignmentPattern", left: u, right: c } : { type: "AssignmentExpression", left: u, operator: B[f & 255], right: c }, l), t3.assignable = 2, u;
}
function ut(t3, e, i, n, o) {
  let l = R(t3, (e | 131072) ^ 131072, i, 1, 0, t3.tokenStart);
  b(t3, e | 32, 21), t3.assignable = 1;
  let u = R(t3, e, i, 1, 0, t3.tokenStart);
  return t3.assignable = 2, t3.finishNode({ type: "ConditionalExpression", test: n, consequent: l, alternate: u }, o);
}
function nt(t3, e, i, n, o, l, u, f) {
  if ((t3.flags & 16384) === 16384) return t3.flags = (t3.flags | 16384) ^ 16384, f;
  let c = -((e & 131072) > 0) & 8673330, m, s;
  for (t3.assignable = 2; t3.getToken() & 8388608 && (m = t3.getToken(), s = m & 3840, (m & 524288 && u & 268435456 || u & 524288 && m & 268435456) && t3.report(167), !(s + ((m === 8391735) << 8) - ((c === m) << 12) <= l)); ) h(t3, e | 32), f = t3.finishNode({ type: m & 524288 || m & 268435456 ? "LogicalExpression" : "BinaryExpression", left: f, right: nt(t3, e, i, n, t3.tokenStart, s, m, W(t3, e, i, 0, n, 1, (e & 131072) === 0 && 2048 > s ? 1 : 0)), operator: B[m & 255] }, o);
  return t3.getToken() === 1077936155 && t3.report(26), f;
}
function uo(t3, e, i, n, o) {
  n || t3.report(0);
  let { tokenStart: l } = t3, u = t3.getToken();
  h(t3, e | 32);
  let f = W(t3, e, i, 0, o, 1);
  return t3.getToken() === 8391735 && t3.report(33), e & 1 && u === 16863276 && (f.type === "Identifier" ? t3.report(123) : Ii(f) && t3.report(129)), t3.assignable = 2, t3.finishNode({ type: "UnaryExpression", operator: B[u & 255], argument: f, prefix: true }, l);
}
function fo(t3, e, i, n, o, l, u, f) {
  let c = t3.getToken(), m = O(t3, e), { flags: s } = t3;
  if ((s & 1) === 0) {
    if (t3.getToken() === 86104) return ln(t3, e, i, 1, n, f);
    if (gt(e, t3.getToken())) return o || t3.report(0), (t3.getToken() & 36864) === 36864 && (t3.flags |= 256), cn(t3, e, i, l, f);
  }
  return !u && t3.getToken() === 67174411 ? ye(t3, e, i, m, l, 1, s, f) : t3.getToken() === 10 ? (Ut(t3, e, c), u && t3.report(51), (c & 36864) === 36864 && (t3.flags |= 256), Dt(t3, e, i, t3.tokenValue, m, u, l, 0, f)) : (t3.assignable = 1, m);
}
function co(t3, e, i, n, o, l) {
  if (n && ((t3.destructible & 256) === 0 && (t3.firstYieldLocation ?? (t3.firstYieldLocation = { start: l, end: t3.currentLocation })), t3.destructible |= 256), e & 1024) {
    if (h(t3, e | 32), e & 8192) throw new P(l, t3.startPosition, 32);
    o || t3.report(26), t3.getToken() === 22 && t3.report(126);
    let u = null, f = false;
    return (t3.flags & 1) === 0 ? (f = L(t3, e | 32, 8391476), (t3.getToken() & 77824 || f) && (u = R(t3, e, i, 1, 0, t3.tokenStart))) : t3.getToken() === 8391476 && t3.report(30, B[t3.getToken() & 255]), t3.getToken() & 75497472 && (u === null && (t3.flags & 1) === 0 && t3.report(30, B[t3.getToken() & 255]), t3.flags |= 16384), t3.assignable = 2, t3.finishNode({ type: "YieldExpression", argument: u, delegate: f }, l);
  }
  return e & 1 && t3.report(97, "yield"), Te(t3, e, i, 0, o);
}
function so(t3, e, i, n, o, l, u) {
  o && ((t3.destructible & 128) === 0 && (t3.firstAwaitLocation ?? (t3.firstAwaitLocation = { start: u, end: t3.currentLocation })), t3.destructible |= 128), e & 524288 && t3.report(179);
  let f = (t3.getToken() & -2147483648) !== 0, c = !f && e & 2050 ? 1 : 0, m = Te(t3, e, i, c, l);
  if (f || m.type === "ArrowFunctionExpression" || (t3.getToken() & 65536) === 0 && (t3.getToken() & 36864) !== 36864) {
    if (e & 2048) throw new P(u, t3.startPosition, 178);
    if (e & 2) throw new P(u, t3.startPosition, 112);
    if (e & 8192 && e & 2048) throw new P(u, t3.startPosition, 112);
    return m;
  }
  if (e & 8192 && (e & 2050 || t3.getToken() & 143360)) throw new P(u, t3.startPosition, 31);
  if (e & 2048 || e & 2 && e & 8) {
    if (n) throw new P(u, t3.startPosition, 0);
    let d = W(t3, e, i, 0, 0, 1);
    return t3.getToken() === 8391735 && t3.report(33), t3.assignable = 2, t3.finishNode({ type: "AwaitExpression", argument: d }, u);
  }
  if (e & 2) throw new P(u, t3.startPosition, 98);
  return m;
}
function Xt(t3, e, i, n, o, l, u = 0) {
  let { tokenStart: f } = t3;
  t3.flags &= -4161, b(t3, e | 32, 2162700);
  let c = [];
  if (t3.getToken() !== 1074790415) {
    for (; t3.getToken() === 134283267; ) {
      let { index: m, tokenStart: s, tokenIndex: d, tokenValue: a } = t3, T = t3.getToken(), E = _(t3, e);
      if (Qe(t3, m, d, a)) {
        if (e |= 1, t3.flags & 128) throw new P(s, t3.currentLocation, 66);
        if (t3.flags & 64) throw new P(s, t3.currentLocation, 9);
        if (t3.flags & 4096) throw new P(s, t3.currentLocation, 15);
        l?.reportScopeError();
      }
      c.push(ge(t3, e, E, T, s));
    }
    if (e & 1 && (o && ((o & 537079808) === 537079808 && t3.report(121), (o & 36864) === 36864 && t3.report(40)), t3.flags & 512 && t3.report(121), t3.flags & 256)) {
      if (t3.strictReservedRange) throw new P(t3.strictReservedRange[0], t3.strictReservedRange[1], 120);
      t3.report(120);
    }
  }
  for (t3.flags = (t3.flags | 512 | 256 | 64 | 4096) ^ 4928, t3.destructible = (t3.destructible | 256) ^ 256; t3.getToken() !== 1074790415; ) c.push(Nt(t3, e, i, n, {}, 4));
  return b(t3, u & 24 ? e | 32 : e, 1074790415), t3.flags &= -4289, t3.getToken() === 1077936155 && t3.report(26), t3.finishNode({ type: "BlockStatement", body: c }, f);
}
function mo(t3, e) {
  let { tokenStart: i } = t3;
  switch (h(t3, e), t3.getToken()) {
    case 67108991:
      t3.report(169);
    case 67174411: {
      (e & 512) === 0 && t3.report(28), t3.assignable = 2;
      break;
    }
    case 69271571:
    case 67108877: {
      (e & 256) === 0 && t3.report(29), t3.assignable = 1;
      break;
    }
    default:
      t3.report(30, "super");
  }
  return t3.finishNode({ type: "Super" }, i);
}
function W(t3, e, i, n, o, l, u = 0) {
  let f = t3.tokenStart, c = H(t3, e, i, 2, 0, n, o, l, f, 0, u);
  return M(t3, e, i, c, o, 0, f);
}
function go(t3, e, i, n) {
  (t3.assignable & 2 || i.type === "ArrayExpression" || i.type === "ObjectExpression") && t3.report(55);
  let o = t3.getToken();
  return h(t3, e), t3.assignable = 2, t3.finishNode({ type: "UpdateExpression", argument: i, operator: B[o & 255], prefix: false }, n);
}
function M(t3, e, i, n, o, l, u) {
  if ((t3.getToken() & 33619968) === 33619968 && (t3.flags & 1) === 0) n = go(t3, e, n, u);
  else if ((t3.getToken() & 67108864) === 67108864) {
    if ((t3.flags & 16384) === 16384) return t3.flags = (t3.flags | 16384) ^ 16384, n;
    switch (e = (e | 131072) ^ 131072, t3.getToken()) {
      case 67108877: {
        h(t3, (e | 262144 | 8) ^ 8), e & 16 && t3.getToken() === 131 && t3.tokenValue === "super" && t3.report(175), t3.assignable = (t3.flags & 2048) === 2048 ? 2 : 1;
        let f = jt(t3, e | 64, i, 1);
        n = t3.finishNode({ type: "MemberExpression", object: n, computed: false, property: f, optional: false }, u);
        break;
      }
      case 69271571: {
        if ((t3.flags & 8192) === 8192) return t3.flags = (t3.flags | 8192) ^ 8192, n;
        let f = false;
        (t3.flags & 2048) === 2048 && (f = true, t3.flags = (t3.flags | 2048) ^ 2048), h(t3, e | 32);
        let { tokenStart: c } = t3, m = q(t3, e, i, o, 1, c);
        b(t3, e, 20), t3.assignable = f ? 2 : 1, n = t3.finishNode({ type: "MemberExpression", object: n, computed: true, property: m, optional: false }, u), f && (t3.flags |= 2048);
        break;
      }
      case 67174411: {
        if ((t3.flags & 1024) === 1024) return t3.flags = (t3.flags | 1024) ^ 1024, n;
        let f = false;
        (t3.flags & 2048) === 2048 && (f = true, t3.flags = (t3.flags | 2048) ^ 2048);
        let c = qt(t3, e, i, o);
        !f && !(e & 1) && t3.options.webcompat ? t3.assignable = 4 : t3.assignable = 2, n = t3.finishNode({ type: "CallExpression", callee: n, arguments: c, optional: false }, u), f && (t3.flags |= 2048);
        break;
      }
      case 67108991: {
        h(t3, (e | 262144 | 8) ^ 8), t3.flags |= 2048, t3.assignable = 2, n = ao(t3, e, i, n, u);
        break;
      }
      default:
        (t3.flags & 2048) === 2048 && t3.report(168), t3.assignable = 2, n = t3.finishNode({ type: "TaggedTemplateExpression", tag: n, quasi: t3.getToken() === 67174408 ? he(t3, e | 64, i) : ke(t3, e) }, u);
    }
    n = M(t3, e, i, n, 0, 1, u);
  }
  return l === 0 && (t3.flags & 2048) === 2048 && (t3.flags = (t3.flags | 2048) ^ 2048, n = t3.finishNode({ type: "ChainExpression", expression: n }, u)), n;
}
function ao(t3, e, i, n, o) {
  let l = false, u;
  if ((t3.getToken() === 69271571 || t3.getToken() === 67174411) && (t3.flags & 2048) === 2048 && (l = true, t3.flags = (t3.flags | 2048) ^ 2048), t3.getToken() === 69271571) {
    h(t3, e | 32);
    let { tokenStart: f } = t3, c = q(t3, e, i, 0, 1, f);
    b(t3, e, 20), t3.assignable = 2, u = t3.finishNode({ type: "MemberExpression", object: n, computed: true, optional: true, property: c }, o);
  } else if (t3.getToken() === 67174411) {
    let f = qt(t3, e, i, 0);
    t3.assignable = 2, u = t3.finishNode({ type: "CallExpression", callee: n, arguments: f, optional: true }, o);
  } else {
    let f = jt(t3, e, i, 1);
    t3.assignable = 2, u = t3.finishNode({ type: "MemberExpression", object: n, computed: false, optional: true, property: f }, o);
  }
  return l && (t3.flags |= 2048), u;
}
function jt(t3, e, i, n = 0) {
  return (t3.getToken() & 143360) === 0 && t3.getToken() !== -2147483527 && t3.getToken() !== -2147483526 && (t3.getToken() !== 131 || !n) && t3.report(162), t3.getToken() === 131 ? Jt(t3, e, i, 0) : O(t3, e);
}
function ko(t3, e, i, n, o, l) {
  n && t3.report(56), o || t3.report(0);
  let u = t3.getToken();
  h(t3, e | 32);
  let f = W(t3, e, i, 0, 0, 1);
  return t3.assignable & 2 && t3.report(55), t3.assignable = 2, t3.finishNode({ type: "UpdateExpression", argument: f, operator: B[u & 255], prefix: true }, l);
}
function H(t3, e, i, n, o, l, u, f, c, m = 0, s = 0) {
  if ((t3.getToken() & 143360) === 143360) {
    switch (t3.getToken()) {
      case 209006:
      case -2147274642:
        return so(t3, e, i, o, u, l, c);
      case 241771:
        return co(t3, e, i, u, l, c);
      case 209005:
        return fo(t3, e, i, u, f, l, o, c);
    }
    let { tokenValue: d } = t3, a = t3.getToken(), T = O(t3, e | 64);
    if (t3.getToken() === 10) return f || t3.report(0), Ut(t3, e, a), (a & 36864) === 36864 && (t3.flags |= 256), Dt(t3, e, i, d, T, o, l, 0, c, m);
    if (e & 16 && !(e & 32768) && !(e & 8192) && t3.tokenValue === "arguments" && !(m & 1 && t3.getToken() === 21)) throw new P(c, t3.startPosition, 132);
    return (a & 255) === 73 && (e & 1 && t3.report(115), n & 24 && t3.report(100)), t3.assignable = e & 1 && (a & 537079808) === 537079808 ? 2 : 1, T;
  }
  if ((t3.getToken() & 134217728) === 134217728) return _(t3, e);
  switch (t3.getToken()) {
    case 33619993:
    case 33619994:
      return ko(t3, e, i, o, f, c);
    case 16863276:
    case 16842798:
    case 16842799:
    case 25233968:
    case 25233969:
    case 16863275:
    case 16863277:
      return uo(t3, e, i, f, u);
    case 86104:
      return ln(t3, e, i, 0, u, c);
    case 2162700:
      return So(t3, e, i, l ? 0 : 1, u);
    case 69271571:
      return wo(t3, e, i, l ? 0 : 1, u);
    case 67174411:
      return Io(t3, e, i, l, 1, c, m);
    case 86021:
    case 86022:
    case 86023:
      return Eo(t3, e);
    case 86111:
      return Co(t3, e);
    case 65540:
      return Lo(t3, e);
    case 133:
      t3.features & 1 || t3.report(30, "@");
    case 86094:
      return Po(t3, e, i, u, c);
    case 86109:
      return mo(t3, e);
    case 67174409:
      return ke(t3, e);
    case 67174408:
      return he(t3, e, i);
    case 86107:
      return No(t3, e, i, u);
    case 134283389:
      return on(t3, e);
    case 131: {
      s || t3.report(30, "PrivateField");
      let { tokenStart: d } = t3, a = Jt(t3, e, i, 0);
      if (t3.getToken() !== 8673330) throw new P(d, t3.startPosition, 151);
      return a;
    }
    case 86106:
      return ho(t3, e, i, o, u, c);
    case 8456256:
      if (t3.options.jsx) return Kt(t3, e, i, 0, t3.tokenStart);
    default:
      if (gt(e, t3.getToken())) return Te(t3, e, i, 0, l);
      t3.report(30, B[t3.getToken() & 255]);
  }
}
function ho(t3, e, i, n, o, l) {
  let u = O(t3, e);
  return t3.getToken() === 67108877 ? nn(t3, e, u, l, i, o, n) : (n && t3.report(144), u = ae(t3, e, i, o, l), t3.assignable = 2, M(t3, e, i, u, o, 0, l));
}
function nn(t3, e, i, n, o, l = 0, u = 0) {
  let f = t3.tokenStart, c = t3.currentLocation;
  h(t3, e);
  let m = t3.getToken(), s = t3.features & 2 && (m & -2147483648) === 0 && t3.tokenValue === "defer", d = t3.features & 4 && (m & -2147483648) === 0 && t3.tokenValue === "source";
  if (s || d) {
    u && t3.report(144), h(t3, e);
    let a = ae(t3, e, o, l, n, t3.tokenValue);
    return t3.assignable = 2, a;
  }
  if ((e & 2) === 0) throw new P(f, c, 171);
  return m !== 209031 && t3.tokenValue !== "meta" ? t3.report(176) : m & -2147483648 && t3.report(177), t3.assignable = 2, t3.finishNode({ type: "MetaProperty", meta: i, property: O(t3, e) }, n);
}
function ae(t3, e, i, n, o, l = null) {
  b(t3, e | 32, 67174411), t3.getToken() === 14 && t3.report(145);
  let u = R(t3, e, i, 1, n, t3.tokenStart), f = null;
  if (t3.getToken() === 18) {
    if (b(t3, e, 18), t3.getToken() !== 16) {
      let m = (e | 131072) ^ 131072;
      f = R(t3, m, i, 1, n, t3.tokenStart);
    }
    L(t3, e, 18);
  }
  let c = { type: "ImportExpression", source: u, options: f, ...t3.features & 2 || t3.features & 4 ? { phase: l } : null };
  return b(t3, e, 16), t3.finishNode(c, o);
}
function ne(t3, e) {
  if (!L(t3, e, 20579)) return [];
  b(t3, e, 2162700);
  let i = [], n = /* @__PURE__ */ new Set();
  for (; t3.getToken() !== 1074790415; ) {
    let o = t3.tokenStart, l = yo(t3, e);
    b(t3, e, 21);
    let u = To(t3, e), f = l.type === "Literal" ? l.value : l.name;
    n.has(f) && t3.report(147, f), n.add(f), i.push(t3.finishNode({ type: "ImportAttribute", key: l, value: u }, o)), t3.getToken() !== 1074790415 && b(t3, e, 18);
  }
  return b(t3, e, 1074790415), i;
}
function To(t3, e) {
  if (t3.getToken() === 134283267) return _(t3, e);
  t3.report(30, B[t3.getToken() & 255]);
}
function yo(t3, e) {
  if (t3.getToken() === 134283267) return _(t3, e);
  if (t3.getToken() & 143360) return O(t3, e);
  t3.report(30, B[t3.getToken() & 255]);
}
function rt(t3, e) {
  if (t3.getToken() === 134283267) {
    let i = t3.tokenValue;
    return Oe(0, i) || t3.report(173), _(t3, e);
  } else {
    if (t3.getToken() & 143360) return O(t3, e);
    t3.report(30, B[t3.getToken() & 255]);
  }
}
function on(t3, e) {
  let { tokenRaw: i, tokenValue: n, tokenStart: o } = t3;
  h(t3, e), t3.assignable = 2;
  let l = { type: "Literal", value: n, bigint: String(n) };
  return t3.options.raw && (l.raw = i), t3.finishNode(l, o);
}
function ke(t3, e) {
  t3.assignable = 2;
  let { tokenValue: i, tokenRaw: n, tokenStart: o } = t3;
  b(t3, e, 67174409);
  let l = [Mt(t3, i, n, o, true)];
  return t3.finishNode({ type: "TemplateLiteral", expressions: [], quasis: l }, o);
}
function he(t3, e, i) {
  e = (e | 131072) ^ 131072;
  let { tokenValue: n, tokenRaw: o, tokenStart: l } = t3;
  b(t3, e & -65 | 32, 67174408);
  let u = [Mt(t3, n, o, l, false)], f = [q(t3, e & -65, i, 0, 1, t3.tokenStart)];
  for (t3.getToken() !== 1074790415 && t3.report(83); t3.setToken(Si(t3, e), true) !== 67174409; ) {
    let { tokenValue: c, tokenRaw: m, tokenStart: s } = t3;
    b(t3, e & -65 | 32, 67174408), u.push(Mt(t3, c, m, s, false)), f.push(q(t3, e, i, 0, 1, t3.tokenStart)), t3.getToken() !== 1074790415 && t3.report(83);
  }
  {
    let { tokenValue: c, tokenRaw: m, tokenStart: s } = t3;
    b(t3, e, 67174409), u.push(Mt(t3, c, m, s, true));
  }
  return t3.assignable = 2, t3.finishNode({ type: "TemplateLiteral", expressions: f, quasis: u }, l);
}
function Mt(t3, e, i, n, o) {
  let l = t3.finishNode({ type: "TemplateElement", value: { cooked: e, raw: i }, tail: o }, n), u = o ? 1 : 2, { ranges: f } = t3.options;
  return f && (f.start && (l.start += 1), f.end && (l.end -= u), f.range && (l.range[0] += 1, l.range[1] -= u)), t3.options.loc && (l.loc.start.column += 1, l.loc.end.column -= u), l;
}
function bo(t3, e, i) {
  let n = t3.tokenStart;
  e = (e | 131072) ^ 131072, b(t3, e | 32, 14);
  let o = R(t3, e, i, 1, 0, t3.tokenStart);
  return t3.assignable = 1, t3.finishNode({ type: "SpreadElement", argument: o }, n);
}
function qt(t3, e, i, n) {
  h(t3, e | 32);
  let o = [];
  if (t3.getToken() === 16) return h(t3, e | 64), o;
  for (; t3.getToken() !== 16 && (t3.getToken() === 14 ? o.push(bo(t3, e, i)) : o.push(R(t3, e, i, 1, n, t3.tokenStart)), !(t3.getToken() !== 18 || (h(t3, e | 32), t3.getToken() === 16))); ) ;
  return b(t3, e | 64, 16), o;
}
function O(t3, e, i = 0) {
  let { tokenValue: n, tokenStart: o } = t3;
  return h(t3, e | (i ? 32 : 0)), t3.finishNode({ type: "Identifier", name: n }, o);
}
function _(t3, e) {
  let { tokenValue: i, tokenRaw: n, tokenStart: o } = t3;
  if (t3.getToken() === 134283389) return on(t3, e);
  let l = { type: "Literal", value: i };
  return t3.options.raw && (l.raw = n), h(t3, e), t3.assignable = 2, t3.finishNode(l, o);
}
function Eo(t3, e) {
  let i = t3.tokenStart, n = B[t3.getToken() & 255], l = { type: "Literal", value: t3.getToken() === 86023 ? null : n === "true" };
  return t3.options.raw && (l.raw = n), h(t3, e), t3.assignable = 2, t3.finishNode(l, i);
}
function Co(t3, e) {
  let { tokenStart: i } = t3;
  return h(t3, e), t3.assignable = 2, t3.finishNode({ type: "ThisExpression" }, i);
}
function it(t3, e, i, n, o, l, u, f, c = 0) {
  h(t3, e | 32);
  let m = o ? de(t3, e, 8391476) : 0, s = null, d, a = i ? t3.createScope() : void 0;
  if (t3.getToken() === 67174411) (l & 1) === 0 && t3.report(39, "Function");
  else {
    let N = c & 4 && ((e & 8) === 0 || (e & 2) === 0) ? 4 : 64 | (u ? 1024 : 0) | (m ? 1024 : 0);
    Ze(t3, e, t3.getToken()), i && (i.addVarOrBlock(e, t3.tokenValue, N, t3.tokenStart, t3.currentLocation, c), a = a?.createChildScope(128), l && l & 2 && t3.declareUnboundVariable(t3.tokenValue)), d = t3.getToken(), t3.getToken() & 143360 ? s = O(t3, e) : t3.report(30, B[t3.getToken() & 255]);
  }
  e = (e | 28416) ^ 28416 | 65536 | (u ? 2048 : 0) | (m ? 1024 : 0) | (m ? 0 : 262144), a = a?.createChildScope(256);
  let T = fn(t3, (e | 8192) & -524289, a, n, 0, 1), E = 524428, C = Xt(t3, (e | E) ^ E | 32768 | 4096, a?.createChildScope(64), n, d, a, 8);
  return t3.finishNode({ type: "FunctionDeclaration", id: s, params: T, body: C, async: u === 1, generator: m === 1 }, f);
}
function ln(t3, e, i, n, o, l) {
  h(t3, e | 32);
  let u = de(t3, e, 8391476), f = (n ? 2048 : 0) | (u ? 1024 : 0), c = null, m, s = t3.createScopeIfLexical(), d = 552704;
  t3.getToken() & 143360 && (Ze(t3, (e | d) ^ d | f, t3.getToken()), s = s?.createChildScope(128), m = t3.getToken(), c = O(t3, e)), e = (e | d) ^ d | 65536 | f | (u ? 0 : 262144), s = s?.createChildScope(256);
  let a = fn(t3, (e | 8192) & -524289, s, i, o, 1), T = Xt(t3, e & -131229 | 32768 | 4096, s?.createChildScope(64), i, m, s);
  return t3.assignable = 2, t3.finishNode({ type: "FunctionExpression", id: c, params: a, body: T, async: n === 1, generator: u === 1 }, l);
}
function wo(t3, e, i, n, o) {
  let l = z(t3, e, void 0, i, n, o, 0, 2);
  return t3.destructible & 64 && t3.report(63), t3.destructible & 8 && t3.report(62), l.type === "ArrayExpression" && (t3.assignable = 2), l;
}
function z(t3, e, i, n, o, l, u, f, c = 0) {
  let { tokenStart: m } = t3;
  h(t3, e | 32);
  let s = [], d = 0;
  for (e = (e | 131072) ^ 131072; t3.getToken() !== 20; ) if (L(t3, e | 32, 18)) s.push(null);
  else {
    let T, { tokenStart: E, tokenValue: C, currentLocation: N } = t3, w = t3.getToken();
    if (w & 143360) if (T = H(t3, e, n, f, 0, 1, l, 1, E), t3.getToken() === 1077936155) {
      t3.assignable & 2 && t3.report(26), h(t3, e | 32), i?.addVarOrBlock(e, C, f, E, N, c);
      let S = R(t3, e, n, 1, l, t3.tokenStart);
      T = t3.finishNode(u ? { type: "AssignmentPattern", left: T, right: S } : { type: "AssignmentExpression", operator: "=", left: T, right: S }, E), d |= (t3.destructible & 256 ? 256 : 0) | (t3.destructible & 128 ? 128 : 0);
    } else t3.getToken() === 18 || t3.getToken() === 20 ? (t3.assignable & 2 ? d |= 16 : i?.addVarOrBlock(e, C, f, E, N, c), d |= (t3.destructible & 256 ? 256 : 0) | (t3.destructible & 128 ? 128 : 0)) : (d |= f & 1 ? 32 : (f & 2) === 0 ? 16 : 0, T = M(t3, e, n, T, l, 0, E), t3.getToken() !== 18 && t3.getToken() !== 20 ? (t3.getToken() !== 1077936155 && (d |= 16), T = V(t3, e, n, l, u, E, T)) : t3.getToken() !== 1077936155 && (d |= t3.assignable & 1 ? 32 : 16));
    else w & 2097152 ? (T = t3.getToken() === 2162700 ? $(t3, e, i, n, 0, l, u, f, c) : z(t3, e, i, n, 0, l, u, f, c), d |= t3.destructible, t3.assignable = t3.destructible & 16 ? 2 : 1, t3.getToken() === 18 || t3.getToken() === 20 ? t3.assignable & 2 && (d |= 16) : t3.destructible & 8 ? t3.report(71) : (T = M(t3, e, n, T, l, 0, E), d = t3.assignable & 2 ? 16 : 0, t3.getToken() !== 18 && t3.getToken() !== 20 ? T = V(t3, e, n, l, u, E, T) : t3.getToken() !== 1077936155 && (d |= t3.assignable & 1 ? 32 : 16))) : w === 14 ? (T = kt(t3, e, i, n, 20, f, 0, l, u, c), d |= t3.destructible, t3.getToken() !== 18 && t3.getToken() !== 20 && t3.report(30, B[t3.getToken() & 255])) : (T = W(t3, e, n, 1, 0, 1, e & 131072 ? 0 : 1), t3.getToken() !== 18 && t3.getToken() !== 20 ? (t3.getToken() !== 1077936155 && (d |= 16), T = V(t3, e, n, l, u, E, T), (f & 3) === 0 && w === 67174411 && (d |= 16)) : t3.assignable & 2 ? d |= 16 : w === 67174411 && (d |= t3.assignable & 1 && f & 3 ? 32 : 16));
    if (s.push(T), L(t3, e | 32, 18)) {
      if (t3.getToken() === 20) break;
    } else break;
  }
  b(t3, e, 20);
  let a = t3.finishNode({ type: u ? "ArrayPattern" : "ArrayExpression", elements: s }, m);
  return !o && t3.getToken() & 4194304 ? un(t3, e, n, d, l, u, m, a) : (t3.destructible = d, a);
}
function un(t3, e, i, n, o, l, u, f) {
  t3.getToken() !== 1077936155 && t3.report(26), h(t3, e | 32), n & 16 && t3.report(26), l || Z(t3, f);
  let { tokenStart: c } = t3, m = R(t3, e, i, 1, o, c);
  return t3.destructible = (n | 64 | 8) ^ 72 | (t3.destructible & 128 ? 128 : 0) | (t3.destructible & 256 ? 256 : 0), t3.finishNode(l ? { type: "AssignmentPattern", left: f, right: m } : { type: "AssignmentExpression", left: f, operator: "=", right: m }, u);
}
function kt(t3, e, i, n, o, l, u, f, c, m = 0) {
  let { tokenStart: s } = t3;
  h(t3, e | 32);
  let d = null, a = 0, { tokenValue: T, tokenStart: E, currentLocation: C } = t3, N = t3.getToken();
  if (N & 143360) t3.assignable = 1, d = H(t3, e, n, l, 0, 1, f, 1, E), N = t3.getToken(), d = M(t3, e, n, d, f, 0, E), t3.getToken() !== 18 && t3.getToken() !== o && (t3.assignable & 2 && t3.getToken() === 1077936155 && t3.report(71), a |= 16, d = V(t3, e, n, f, c, E, d)), t3.assignable & 2 ? a |= 16 : N === o || N === 18 ? i?.addVarOrBlock(e, T, l, E, C, m) : a |= 32, a |= t3.destructible & 128 ? 128 : 0;
  else if (N === o) t3.report(41);
  else if (N & 2097152) d = t3.getToken() === 2162700 ? $(t3, e, i, n, 1, f, c, l, m) : z(t3, e, i, n, 1, f, c, l, m), N = t3.getToken(), N !== 1077936155 && N !== o && N !== 18 ? (t3.destructible & 8 && t3.report(71), d = M(t3, e, n, d, f, 0, E), a |= t3.assignable & 1 ? 0 : 16, (t3.getToken() & 4194304) === 4194304 ? (t3.getToken() !== 1077936155 && (a |= 16), d = V(t3, e, n, f, c, E, d)) : ((t3.getToken() & 8388608) === 8388608 && (d = nt(t3, e, n, 1, E, 4, N, d)), L(t3, e | 32, 22) && (d = ut(t3, e, n, d, E)), a |= t3.assignable & 1 ? 32 : 16)) : a |= o === 1074790415 && N !== 1077936155 ? 16 : t3.destructible;
  else {
    a |= 32, d = W(t3, e, n, 1, f, 1, e & 131072 ? 0 : 1);
    let w = t3.getToken();
    return w === 1077936155 ? (t3.assignable & 2 && t3.report(26), d = V(t3, e, n, f, c, E, d), a |= 16) : (w === 18 ? a |= 16 : w !== o && (d = V(t3, e, n, f, c, E, d)), a |= t3.assignable & 1 ? 32 : 16), t3.destructible = a, t3.getToken() !== o && t3.getToken() !== 18 && t3.report(163), t3.finishNode({ type: c ? "RestElement" : "SpreadElement", argument: d }, s);
  }
  if (t3.getToken() !== o) if (l & 1 && (a |= u ? 16 : 32), L(t3, e | 32, 1077936155)) {
    a & 16 && t3.report(26), Z(t3, d);
    let w = R(t3, e, n, 1, f, t3.tokenStart);
    d = t3.finishNode(c ? { type: "AssignmentPattern", left: d, right: w } : { type: "AssignmentExpression", left: d, operator: "=", right: w }, E), a = 16;
  } else a |= 16;
  return t3.destructible = a, t3.finishNode({ type: c ? "RestElement" : "SpreadElement", argument: d }, s);
}
function Q(t3, e, i, n, o, l) {
  let u = 11264 | ((n & 64) === 0 ? 16896 : 0);
  e = (e | u) ^ u | (n & 8 ? 1024 : 0) | (n & 16 ? 2048 : 0) | (n & 64 ? 16384 : 0) | 256 | 32768 | 65536;
  let f = t3.createScopeIfLexical(256), c = Ao(t3, (e | 8192) & -524289, f, i, n, 1, o);
  f = f?.createChildScope(64);
  let m = Xt(t3, e & -655501 | 32768 | 4096, f, i, void 0, f?.parent);
  return t3.finishNode({ type: "FunctionExpression", params: c, body: m, async: (n & 16) > 0, generator: (n & 8) > 0, id: null }, l);
}
function So(t3, e, i, n, o) {
  let l = $(t3, e, void 0, i, n, o, 0, 2);
  return t3.destructible & 64 && t3.report(63), t3.destructible & 8 && t3.report(62), l.type === "ObjectExpression" && (t3.assignable = 2), l;
}
function $(t3, e, i, n, o, l, u, f, c = 0) {
  let { tokenStart: m } = t3;
  h(t3, e);
  let s = [], d = 0, a = 0;
  for (e = (e | 131072) ^ 131072; t3.getToken() !== 1074790415; ) {
    let { tokenValue: E, tokenStart: C, currentLocation: N } = t3, w = t3.getToken();
    if (w === 14) s.push(kt(t3, e, i, n, 1074790415, f, 0, l, u, c));
    else {
      let S = 0, D = null, y;
      if (t3.getToken() & 143360 || t3.getToken() === -2147483527 || t3.getToken() === -2147483526) if (t3.getToken() === -2147483526 && (d |= 16), D = O(t3, e), t3.getToken() === 18 || t3.getToken() === 1074790415 || t3.getToken() === 1077936155) {
        if (S |= 4, e & 16 && !(e & 32768) && !(e & 8192) && E === "arguments") throw new P(C, N, 132);
        if (e & 1 && (w & 537079808) === 537079808 ? d |= 16 : st(t3, e, f, w, 0), i?.addVarOrBlock(e, E, f, C, N, c), L(t3, e | 32, 1077936155)) {
          d |= 8;
          let A = R(t3, e, n, 1, l, t3.tokenStart);
          d |= (t3.destructible & 256 ? 256 : 0) | (t3.destructible & 128 ? 128 : 0), y = t3.finishNode({ type: "AssignmentPattern", left: t3.cloneIdentifier(D), right: A }, C);
        } else d |= ((w & 255) === 110 ? 128 : 0) | (w === -2147483527 ? 16 : 0), y = t3.cloneIdentifier(D);
      } else if (L(t3, e | 32, 21)) {
        let { tokenStart: A, currentLocation: v } = t3;
        if (E === "__proto__" && a++, t3.getToken() & 143360) {
          let ot = t3.getToken(), G = t3.tokenValue;
          y = H(t3, e, n, f, 0, 1, l, 1, A);
          let X = t3.getToken();
          y = M(t3, e, n, y, l, 0, A), t3.getToken() === 18 || t3.getToken() === 1074790415 ? X === 1077936155 || X === 1074790415 || X === 18 ? (d |= t3.destructible & 128 ? 128 : 0, t3.assignable & 2 ? d |= 16 : (ot & 143360) === 143360 && i?.addVarOrBlock(e, G, f, A, v, c)) : d |= t3.assignable & 1 ? 32 : 16 : (t3.getToken() & 4194304) === 4194304 ? (t3.assignable & 2 ? d |= 16 : X !== 1077936155 ? d |= 32 : i?.addVarOrBlock(e, G, f, A, v, c), y = V(t3, e, n, l, u, A, y)) : (d |= 16, (t3.getToken() & 8388608) === 8388608 && (y = nt(t3, e, n, 1, A, 4, X, y)), L(t3, e | 32, 22) && (y = ut(t3, e, n, y, A)));
        } else (t3.getToken() & 2097152) === 2097152 ? (y = t3.getToken() === 69271571 ? z(t3, e, i, n, 0, l, u, f, c) : $(t3, e, i, n, 0, l, u, f, c), d = t3.destructible, t3.assignable = d & 16 ? 2 : 1, t3.getToken() === 18 || t3.getToken() === 1074790415 ? t3.assignable & 2 && (d |= 16) : t3.destructible & 8 ? t3.report(71) : (y = M(t3, e, n, y, l, 0, A), d = t3.assignable & 2 ? 16 : 0, (t3.getToken() & 4194304) === 4194304 ? y = Bt(t3, e, n, l, u, A, y) : ((t3.getToken() & 8388608) === 8388608 && (y = nt(t3, e, n, 1, A, 4, w, y)), L(t3, e | 32, 22) && (y = ut(t3, e, n, y, A)), d |= t3.assignable & 1 ? 32 : 16))) : (y = W(t3, e, n, 1, l, 1, e & 131072 ? 0 : 1), d |= t3.assignable & 1 ? 32 : 16, t3.getToken() === 18 || t3.getToken() === 1074790415 ? t3.assignable & 2 && (d |= 16) : (y = M(t3, e, n, y, l, 0, A), d = t3.assignable & 2 ? 16 : 0, t3.getToken() !== 18 && w !== 1074790415 && (t3.getToken() !== 1077936155 && (d |= 16), y = V(t3, e, n, l, u, A, y))));
      } else t3.getToken() === 69271571 ? (d |= 16, w === 209005 && (S |= 16), S |= (w === 209008 ? 256 : w === 209009 ? 512 : 1) | 2, D = dt(t3, e, n, l), d |= t3.assignable, y = Q(t3, e, n, S, l, t3.tokenStart)) : t3.getToken() & 143360 ? (d |= 16, w === -2147483527 && t3.report(95), w === 209005 ? (t3.flags & 1 && t3.report(134), S |= 17) : w === 209008 ? S |= 256 : w === 209009 ? S |= 512 : t3.report(0), D = O(t3, e), y = Q(t3, e, n, S, l, t3.tokenStart)) : t3.getToken() === 67174411 ? (d |= 16, S |= 1, y = Q(t3, e, n, S, l, t3.tokenStart)) : t3.getToken() === 8391476 ? (d |= 16, w === 209008 ? t3.report(42) : w === 209009 ? t3.report(43) : w !== 209005 && t3.report(30, B[52]), h(t3, e), S |= 9 | (w === 209005 ? 16 : 0), t3.getToken() & 143360 ? D = O(t3, e) : (t3.getToken() & 134217728) === 134217728 ? D = _(t3, e) : t3.getToken() === 69271571 ? (S |= 2, D = dt(t3, e, n, l), d |= t3.assignable) : t3.report(30, B[t3.getToken() & 255]), y = Q(t3, e, n, S, l, t3.tokenStart)) : (t3.getToken() & 134217728) === 134217728 ? (w === 209005 && (S |= 16), S |= w === 209008 ? 256 : w === 209009 ? 512 : 1, d |= 16, D = _(t3, e), y = Q(t3, e, n, S, l, t3.tokenStart)) : t3.report(135);
      else if ((t3.getToken() & 134217728) === 134217728) if (D = _(t3, e), t3.getToken() === 21) {
        b(t3, e | 32, 21);
        let { tokenStart: A } = t3;
        if (E === "__proto__" && a++, t3.getToken() & 143360) {
          y = H(t3, e, n, f, 0, 1, l, 1, A);
          let { tokenValue: v, tokenStart: ot, currentLocation: G } = t3, X = t3.getToken();
          y = M(t3, e, n, y, l, 0, A), t3.getToken() === 18 || t3.getToken() === 1074790415 ? X === 1077936155 || X === 1074790415 || X === 18 ? t3.assignable & 2 ? d |= 16 : i?.addVarOrBlock(e, v, f, ot, G, c) : d |= t3.assignable & 1 ? 32 : 16 : t3.getToken() === 1077936155 ? (t3.assignable & 2 && (d |= 16), y = V(t3, e, n, l, u, A, y)) : (d |= 16, y = V(t3, e, n, l, u, A, y));
        } else (t3.getToken() & 2097152) === 2097152 ? (y = t3.getToken() === 69271571 ? z(t3, e, i, n, 0, l, u, f, c) : $(t3, e, i, n, 0, l, u, f, c), d = t3.destructible, t3.assignable = d & 16 ? 2 : 1, t3.getToken() === 18 || t3.getToken() === 1074790415 ? t3.assignable & 2 && (d |= 16) : (t3.destructible & 8) !== 8 && (y = M(t3, e, n, y, l, 0, A), d = t3.assignable & 2 ? 16 : 0, (t3.getToken() & 4194304) === 4194304 ? y = Bt(t3, e, n, l, u, A, y) : ((t3.getToken() & 8388608) === 8388608 && (y = nt(t3, e, n, 1, A, 4, w, y)), L(t3, e | 32, 22) && (y = ut(t3, e, n, y, A)), d |= t3.assignable & 1 ? 32 : 16))) : (y = W(t3, e, n, 1, 0, 1, e & 131072 ? 0 : 1), d |= t3.assignable & 1 ? 32 : 16, t3.getToken() === 18 || t3.getToken() === 1074790415 ? t3.assignable & 2 && (d |= 16) : (y = M(t3, e, n, y, l, 0, A), d = t3.assignable & 1 ? 0 : 16, t3.getToken() !== 18 && t3.getToken() !== 1074790415 && (t3.getToken() !== 1077936155 && (d |= 16), y = V(t3, e, n, l, u, A, y))));
      } else t3.getToken() === 67174411 ? (S |= 1, y = Q(t3, e, n, S, l, t3.tokenStart), d = 16) : t3.report(136);
      else if (t3.getToken() === 69271571) if (D = dt(t3, e, n, l), d |= t3.destructible & 256 ? 256 : 0, S |= 2, t3.getToken() === 21) {
        h(t3, e | 32);
        let { tokenStart: A, tokenValue: v, currentLocation: ot } = t3, G = t3.getToken();
        if (t3.getToken() & 143360) {
          y = H(t3, e, n, f, 0, 1, l, 1, A);
          let X = t3.getToken();
          y = M(t3, e, n, y, l, 0, A), (t3.getToken() & 4194304) === 4194304 ? (d |= t3.assignable & 1 ? X === 1077936155 ? 0 : 32 : 16, y = Bt(t3, e, n, l, u, A, y)) : t3.getToken() === 18 || t3.getToken() === 1074790415 ? X === 1077936155 || X === 1074790415 || X === 18 ? t3.assignable & 2 ? d |= 16 : (G & 143360) === 143360 && i?.addVarOrBlock(e, v, f, A, ot, c) : d |= t3.assignable & 1 ? 32 : 16 : (d |= 16, y = V(t3, e, n, l, u, A, y));
        } else (t3.getToken() & 2097152) === 2097152 ? (y = t3.getToken() === 69271571 ? z(t3, e, i, n, 0, l, u, f, c) : $(t3, e, i, n, 0, l, u, f, c), d = t3.destructible, t3.assignable = d & 16 ? 2 : 1, t3.getToken() === 18 || t3.getToken() === 1074790415 ? t3.assignable & 2 && (d |= 16) : d & 8 ? t3.report(62) : (y = M(t3, e, n, y, l, 0, A), d = t3.assignable & 2 ? d | 16 : 0, (t3.getToken() & 4194304) === 4194304 ? (t3.getToken() !== 1077936155 && (d |= 16), y = Bt(t3, e, n, l, u, A, y)) : ((t3.getToken() & 8388608) === 8388608 && (y = nt(t3, e, n, 1, A, 4, w, y)), L(t3, e | 32, 22) && (y = ut(t3, e, n, y, A)), d |= t3.assignable & 1 ? 32 : 16))) : (y = W(t3, e, n, 1, 0, 1, e & 131072 ? 0 : 1), d |= t3.assignable & 1 ? 32 : 16, t3.getToken() === 18 || t3.getToken() === 1074790415 ? t3.assignable & 2 && (d |= 16) : (y = M(t3, e, n, y, l, 0, A), d = t3.assignable & 1 ? 0 : 16, t3.getToken() !== 18 && t3.getToken() !== 1074790415 && (t3.getToken() !== 1077936155 && (d |= 16), y = V(t3, e, n, l, u, A, y))));
      } else t3.getToken() === 67174411 ? (S |= 1, y = Q(t3, e, n, S, l, t3.tokenStart), d = 16) : t3.report(44);
      else if (w === 8391476) if (b(t3, e | 32, 8391476), S |= 8, t3.getToken() & 143360) {
        let A = t3.getToken();
        if (D = O(t3, e), S |= 1, t3.getToken() === 67174411) d |= 16, y = Q(t3, e, n, S, l, t3.tokenStart);
        else throw new P(t3.tokenStart, t3.currentLocation, A === 209005 ? 46 : A === 209008 || t3.getToken() === 209009 ? 45 : 47, B[A & 255]);
      } else (t3.getToken() & 134217728) === 134217728 ? (d |= 16, D = _(t3, e), S |= 1, y = Q(t3, e, n, S, l, t3.tokenStart)) : t3.getToken() === 69271571 ? (d |= 16, S |= 3, D = dt(t3, e, n, l), y = Q(t3, e, n, S, l, t3.tokenStart)) : t3.report(128);
      else t3.report(30, B[w & 255]);
      d |= t3.destructible & 128 ? 128 : 0, t3.destructible = d, s.push(t3.finishNode({ type: "Property", key: D, value: y, kind: S & 768 ? S & 512 ? "set" : "get" : "init", computed: (S & 2) > 0, method: (S & 1) > 0, shorthand: (S & 4) > 0 }, C));
    }
    if (d |= t3.destructible, t3.getToken() !== 18) break;
    h(t3, e);
  }
  b(t3, e, 1074790415), a > 1 && (d |= 64);
  let T = t3.finishNode({ type: u ? "ObjectPattern" : "ObjectExpression", properties: s }, m);
  return !o && t3.getToken() & 4194304 ? un(t3, e, n, d, l, u, m, T) : (t3.destructible = d, T);
}
function Ao(t3, e, i, n, o, l, u) {
  b(t3, e, 67174411);
  let f = [];
  if (t3.flags = (t3.flags | 128) ^ 128, t3.strictReservedRange = null, t3.firstAwaitLocation = null, t3.firstYieldLocation = null, t3.getToken() === 16) return o & 512 && t3.report(37, "Setter", "one", ""), h(t3, e), f;
  o & 256 && t3.report(37, "Getter", "no", "s"), o & 512 && t3.getToken() === 14 && t3.report(38), e = (e | 131072) ^ 131072;
  let c = 0, m = 0;
  for (; t3.getToken() !== 18; ) {
    let s = null, { tokenStart: d } = t3;
    if (t3.getToken() & 143360 ? ((e & 1) === 0 && ((t3.getToken() & 36864) === 36864 && (t3.flags |= 256, t3.strictReservedRange ?? (t3.strictReservedRange = [d, t3.currentLocation])), (t3.getToken() & 537079808) === 537079808 && (t3.flags |= 512)), s = be(t3, e, i, l)) : (t3.getToken() === 2162700 ? s = $(t3, e, i, n, 1, u, 1, l) : t3.getToken() === 69271571 ? s = z(t3, e, i, n, 1, u, 1, l) : t3.getToken() === 14 && (s = kt(t3, e, i, n, 16, l, 0, u, 1)), m = 1, t3.destructible & 48 && t3.report(50)), t3.getToken() === 1077936155) {
      h(t3, e | 32), m = 1;
      let a = R(t3, e, n, 1, 0, t3.tokenStart);
      s = t3.finishNode({ type: "AssignmentPattern", left: s, right: a }, d);
    }
    if (c++, f.push(s), !L(t3, e, 18) || t3.getToken() === 16) break;
  }
  return o & 512 && c !== 1 && t3.report(37, "Setter", "one", ""), i?.reportScopeError(), m && (t3.flags |= 128), b(t3, e, 16), f;
}
function dt(t3, e, i, n) {
  h(t3, e | 32);
  let o = R(t3, (e | 131072) ^ 131072, i, 1, n, t3.tokenStart);
  return b(t3, e, 20), o;
}
function Io(t3, e, i, n, o, l, u) {
  t3.flags = (t3.flags | 128) ^ 128;
  let f = t3.tokenStart;
  h(t3, e | 32 | 262144);
  let c = t3.createScopeIfLexical()?.createChildScope(512);
  if (e = (e | 131072) ^ 131072, L(t3, e, 16)) return _t(t3, e, c, i, [], n, 0, l, u);
  let m = 0, s = t3.destructible & 384;
  t3.destructible &= -385;
  let d = t3.firstAwaitLocation;
  t3.firstAwaitLocation = null;
  let a = t3.firstYieldLocation;
  t3.firstYieldLocation = null;
  let T, E = [], C = 0, N = 0, w = 0, S = t3.tokenStart;
  for (t3.assignable = 1; t3.getToken() !== 16; ) {
    let { tokenStart: D, currentLocation: y } = t3, A = t3.getToken();
    if (A & 143360) c?.addBlockName(e, t3.tokenValue, 1, D, y), (A & 537079808) === 537079808 ? N = 1 : (A & 36864) === 36864 && (w = 1), T = H(t3, e, i, o, 0, 1, 1, 1, D, 0), t3.getToken() === 16 || t3.getToken() === 18 ? t3.assignable & 2 && (m |= 16, N = 1) : (t3.getToken() === 1077936155 ? N = 1 : m |= 16, T = M(t3, e, i, T, 1, 0, D), t3.getToken() !== 16 && t3.getToken() !== 18 && (T = V(t3, e, i, 1, 0, D, T)));
    else if ((A & 2097152) === 2097152) T = A === 2162700 ? $(t3, e | 262144, c, i, 0, 1, 0, o) : z(t3, e | 262144, c, i, 0, 1, 0, o), m |= t3.destructible, N = 1, t3.assignable = 2, t3.getToken() !== 16 && t3.getToken() !== 18 && (m & 8 && t3.report(124), T = M(t3, e, i, T, 0, 0, D), m |= 16, t3.getToken() !== 16 && t3.getToken() !== 18 && (T = V(t3, e, i, 0, 0, D, T)));
    else if (A === 14) {
      T = kt(t3, e, c, i, 16, o, 0, 1, 0), t3.destructible & 16 && t3.report(74), N = 1, C && (t3.getToken() === 16 || t3.getToken() === 18) && E.push(T), m |= 8;
      break;
    } else {
      if (m |= 16, T = R(t3, e, i, 1, 1, D), C && (t3.getToken() === 16 || t3.getToken() === 18) && E.push(T), t3.getToken() === 18 && (C || (C = 1, E = [T])), C) {
        for (; L(t3, e | 32, 18); ) E.push(R(t3, e, i, 1, 1, t3.tokenStart));
        t3.assignable = 2, T = t3.finishNode({ type: "SequenceExpression", expressions: E }, S);
      }
      return b(t3, e | 64, 16), t3.destructible = m | s, d && (t3.firstAwaitLocation = d), a && (t3.firstYieldLocation = a), t3.options.preserveParens ? t3.finishNode({ type: "ParenthesizedExpression", expression: T }, f) : T;
    }
    if (C && (t3.getToken() === 16 || t3.getToken() === 18) && E.push(T), !L(t3, e | 32, 18)) break;
    if (C || (C = 1, E = [T]), t3.getToken() === 16) {
      m |= 8;
      break;
    }
  }
  if (C && (t3.assignable = 2, T = t3.finishNode({ type: "SequenceExpression", expressions: E }, S)), b(t3, e | 64, 16), m & 16 && m & 8 && t3.report(153), m |= (t3.destructible & 256 ? 256 : 0) | (t3.destructible & 128 ? 128 : 0), t3.getToken() === 10) {
    if (m & 48 && t3.report(49), e & 2050 && m & 128) {
      let D = t3.firstAwaitLocation;
      if (D) throw new P(D.start, D.end, 31);
      t3.report(31);
    }
    if (e & 1025 && m & 256) {
      let D = t3.firstYieldLocation;
      if (D) throw new P(D.start, D.end, 32);
      t3.report(32);
    }
    return N && (t3.flags |= 128), w && (t3.flags |= 256), t3.destructible |= s, d && (t3.firstAwaitLocation = d), a && (t3.firstYieldLocation = a), _t(t3, e, c, i, C ? E : [T], n, 0, l, u);
  }
  return m & 64 && t3.report(63), m & 8 && t3.report(146), t3.destructible = (t3.destructible | 256) ^ 256 | m | s, d && (t3.firstAwaitLocation = d), a && (t3.firstYieldLocation = a), t3.options.preserveParens ? t3.finishNode({ type: "ParenthesizedExpression", expression: T }, f) : T;
}
function Te(t3, e, i, n = 0, o = 1) {
  let { tokenValue: l, tokenStart: u, currentLocation: f } = t3, c = 0, m = 0;
  (t3.getToken() & 537079808) === 537079808 ? c = 1 : (t3.getToken() & 36864) === 36864 && (m = 1);
  let s = O(t3, e, n);
  if (t3.assignable = 1, t3.getToken() === 10) {
    o || t3.report(57);
    let d = t3.options.lexical ? It(t3, e, l, u, f) : void 0;
    return c && (t3.flags |= 128), m && (t3.flags |= 256), ht(t3, e, d, i, [s], 0, u);
  }
  return s;
}
function Dt(t3, e, i, n, o, l, u, f, c, m = 0) {
  u || t3.report(57), l && t3.report(51), t3.flags &= -129;
  let s = t3.options.lexical ? It(t3, e, n, c, t3.currentLocation) : void 0;
  return ht(t3, e, s, i, [o], f, c, m);
}
function _t(t3, e, i, n, o, l, u, f, c = 0) {
  l || t3.report(57);
  for (let m = 0; m < o.length; ++m) Z(t3, o[m]);
  return ht(t3, e, i, n, o, u, f, c);
}
function ht(t3, e, i, n, o, l, u, f = 0) {
  t3.flags & 1 && t3.report(48), b(t3, e | 32, 10);
  let c = 535560;
  e = (e | c) ^ c | (l ? 2048 : 0);
  let m = t3.getToken() !== 2162700, s;
  if (i?.reportScopeError(), m) t3.flags = (t3.flags | 512 | 256 | 64 | 4096) ^ 4928, s = R(t3, e, n, 1, 0, t3.tokenStart);
  else {
    i = i?.createChildScope(64);
    let d = 131212;
    switch (s = Xt(t3, (e | d) ^ d | 4096, i, n, void 0, void 0, 16), t3.getToken()) {
      case 69271571:
        (t3.flags & 1) === 0 && t3.report(118), t3.flags |= 8192;
        break;
      case 67108877:
      case 67108991:
      case 67174409:
      case 67174408:
      case 22:
        t3.report(119);
      case 67174411:
        (t3.flags & 1) === 0 && t3.report(118), t3.flags |= 1024;
        break;
    }
    (t3.getToken() & 8388608) === 8388608 && (t3.flags & 1) === 0 && (t3.getToken() !== 8673330 || f !== 32) && t3.report(30, B[t3.getToken() & 255]), (t3.getToken() & 33619968) === 33619968 && t3.report(127);
  }
  return t3.assignable = 2, t3.finishNode({ type: "ArrowFunctionExpression", params: o, body: s, async: l === 1, expression: m, generator: false }, u);
}
function fn(t3, e, i, n, o, l) {
  b(t3, e, 67174411), t3.flags = (t3.flags | 128) ^ 128, t3.strictReservedRange = null, t3.firstAwaitLocation = null, t3.firstYieldLocation = null;
  let u = [];
  if (L(t3, e, 16)) return u;
  e = (e | 131072) ^ 131072;
  let f = 0;
  for (; t3.getToken() !== 18; ) {
    let c, { tokenStart: m } = t3, s = t3.getToken();
    if (s & 143360 ? ((e & 1) === 0 && ((s & 36864) === 36864 && (t3.flags |= 256, t3.strictReservedRange ?? (t3.strictReservedRange = [m, t3.currentLocation])), (s & 537079808) === 537079808 && (t3.flags |= 512)), c = be(t3, e, i, l | 1)) : (s === 2162700 ? c = $(t3, e, i, n, 1, o, 1, l) : s === 69271571 ? c = z(t3, e, i, n, 1, o, 1, l) : s === 14 ? c = kt(t3, e, i, n, 16, l, 0, o, 1) : t3.report(30, B[s & 255]), f = 1, t3.destructible & 48 && t3.report(50)), t3.getToken() === 1077936155) {
      h(t3, e | 32), f = 1;
      let d = R(t3, e, n, 1, o, t3.tokenStart);
      c = t3.finishNode({ type: "AssignmentPattern", left: c, right: d }, m);
    }
    if (u.push(c), !L(t3, e, 18) || t3.getToken() === 16) break;
  }
  return f && (t3.flags |= 128), (f || e & 1) && i?.reportScopeError(), b(t3, e, 16), u;
}
function Rt(t3, e, i, n, o, l) {
  let u = t3.getToken();
  if (u & 67108864) {
    if (u === 67108877) {
      h(t3, e | 262144), t3.assignable = 1;
      let f = jt(t3, e, i, 1);
      return Rt(t3, e, i, t3.finishNode({ type: "MemberExpression", object: n, computed: false, property: f, optional: false }, l), 0, l);
    } else if (u === 69271571) {
      h(t3, e | 32);
      let { tokenStart: f } = t3, c = q(t3, e, i, o, 1, f);
      return b(t3, e, 20), t3.assignable = 1, Rt(t3, e, i, t3.finishNode({ type: "MemberExpression", object: n, computed: true, property: c, optional: false }, l), 0, l);
    } else if (u === 67174408 || u === 67174409) return t3.assignable = 2, Rt(t3, e, i, t3.finishNode({ type: "TaggedTemplateExpression", tag: n, quasi: t3.getToken() === 67174408 ? he(t3, e | 64, i) : ke(t3, e | 64) }, l), 0, l);
  }
  return n;
}
function No(t3, e, i, n) {
  let { tokenStart: o } = t3, l = O(t3, e | 32), { tokenStart: u } = t3;
  if (L(t3, e, 67108877)) {
    if (e & 65536 && t3.getToken() === 209030) return t3.assignable = 2, Do(t3, e, l, o);
    t3.report(94);
  }
  t3.assignable = 2, (t3.getToken() & 16842752) === 16842752 && t3.report(65, B[t3.getToken() & 255]);
  let f = H(t3, e, i, 2, 1, 0, n, 1, u);
  e = (e | 131072) ^ 131072;
  let c = Rt(t3, e, i, f, n, u);
  return t3.getToken() === 67108991 && t3.report(170), t3.assignable = 2, t3.finishNode({ type: "NewExpression", callee: c, arguments: t3.getToken() === 67174411 ? qt(t3, e, i, n) : [] }, o);
}
function Do(t3, e, i, n) {
  let o = O(t3, e);
  return t3.finishNode({ type: "MetaProperty", meta: i, property: o }, n);
}
function cn(t3, e, i, n, o) {
  return (t3.getToken() & 255) === 110 && t3.report(31), e & 1025 && t3.getToken() === 241771 && t3.report(32), Ut(t3, e, t3.getToken()), (t3.getToken() & 36864) === 36864 && (t3.flags |= 256), Dt(t3, e & -524289 | 2048, i, t3.tokenValue, O(t3, e), 0, n, 1, o);
}
function ye(t3, e, i, n, o, l, u, f) {
  h(t3, e | 32);
  let c = t3.createScopeIfLexical()?.createChildScope(512), m = t3.firstAwaitLocation;
  t3.firstAwaitLocation = null;
  let s = t3.firstYieldLocation;
  if (t3.firstYieldLocation = null, e = (e | 131072) ^ 131072, L(t3, e, 16)) return t3.getToken() === 10 ? (u & 1 && t3.report(48), _t(t3, e, c, i, [], o, 1, f)) : (!(e & 1) && t3.options.webcompat ? t3.assignable = 4 : t3.assignable = 2, m && (t3.firstAwaitLocation = m), s && (t3.firstYieldLocation = s), t3.finishNode({ type: "CallExpression", callee: n, arguments: [], optional: false }, f));
  let d = 0, a, T = 0;
  t3.destructible = (t3.destructible | 256 | 128) ^ 384;
  let E = [];
  for (; t3.getToken() !== 16; ) {
    let { tokenStart: C, currentLocation: N } = t3, w = t3.getToken();
    if (w & 143360) c?.addBlockName(e, t3.tokenValue, l, C, N), (w & 537079808) === 537079808 ? t3.flags |= 512 : (w & 36864) === 36864 && (t3.flags |= 256), a = H(t3, e, i, l, 0, 1, 1, 1, C), t3.getToken() === 16 || t3.getToken() === 18 ? t3.assignable & 2 && (d |= 16, T = 1) : (t3.getToken() === 1077936155 ? T = 1 : d |= 16, a = M(t3, e, i, a, 1, 0, C), t3.getToken() !== 16 && t3.getToken() !== 18 && (a = V(t3, e, i, 1, 0, C, a)));
    else if (w & 2097152) a = w === 2162700 ? $(t3, e, c, i, 0, 1, 0, l) : z(t3, e, c, i, 0, 1, 0, l), d |= t3.destructible, T = 1, t3.getToken() !== 16 && t3.getToken() !== 18 && (d & 8 && t3.report(124), a = M(t3, e, i, a, 0, 0, C), d |= 16, (t3.getToken() & 8388608) === 8388608 && (a = nt(t3, e, i, 1, f, 4, w, a)), L(t3, e | 32, 22) && (a = ut(t3, e, i, a, f)));
    else if (w === 14) a = kt(t3, e, c, i, 16, l, 1, 1, 0), d |= (t3.getToken() === 16 ? 0 : 16) | t3.destructible, T = 1;
    else {
      for (a = R(t3, e, i, 1, 0, C), d = 0, E.push(a); L(t3, e | 32, 18); ) E.push(R(t3, e, i, 1, 0, C));
      return d |= t3.assignable, b(t3, e, 16), t3.destructible = d | 16, !(e & 1) && t3.options.webcompat ? t3.assignable = 4 : t3.assignable = 2, m && (t3.firstAwaitLocation = m), s && (t3.firstYieldLocation = s), t3.finishNode({ type: "CallExpression", callee: n, arguments: E, optional: false }, f);
    }
    if (E.push(a), !L(t3, e | 32, 18)) break;
  }
  if (b(t3, e, 16), d |= (t3.destructible & 256 ? 256 : 0) | (t3.destructible & 128 ? 128 : 0), t3.getToken() === 10) {
    if (d & 48 && t3.report(27), (t3.flags & 1 || u & 1) && t3.report(48), d & 128) {
      let C = t3.firstAwaitLocation;
      if (C) throw new P(C.start, C.end, 31);
      t3.report(31);
    }
    if (e & 1025 && d & 256) {
      let C = t3.firstYieldLocation;
      if (C) throw new P(C.start, C.end, 32);
      t3.report(32);
    }
    return T && (t3.flags |= 128), _t(t3, e | 2048, c, i, E, o, 1, f);
  }
  return d & 64 && t3.report(63), d & 8 && t3.report(62), !(e & 1) && t3.options.webcompat ? t3.assignable = 4 : t3.assignable = 2, m && (t3.firstAwaitLocation = m), s && (t3.firstYieldLocation = s), t3.finishNode({ type: "CallExpression", callee: n, arguments: E, optional: false }, f);
}
function Lo(t3, e) {
  let { tokenRaw: i, tokenRegExp: n, tokenValue: o, tokenStart: l } = t3;
  h(t3, e), t3.assignable = 2;
  let u = { type: "Literal", value: o, regex: n };
  return t3.options.raw && (u.raw = i), t3.finishNode(u, l);
}
function ie(t3, e, i, n, o) {
  let l, u;
  t3.leadingDecorators.decorators.length ? (l = t3.leadingDecorators.start, u = [...t3.leadingDecorators.decorators], t3.leadingDecorators.decorators.length = 0) : (l = t3.tokenStart, u = Wt(t3, e, n)), e = (e | 16384 | 1) ^ 16384, b(t3, e, 86094);
  let f = null, c = null, { tokenValue: m, tokenStart: s, currentLocation: d } = t3;
  t3.getToken() & 4096 && t3.getToken() !== 20565 ? (ve(t3, e, t3.getToken()) && t3.report(120), (t3.getToken() & 537079808) === 537079808 && t3.report(121), i && (i.addBlockName(e, m, 32, s, d), o && o & 2 && t3.declareUnboundVariable(m)), f = O(t3, e)) : (o & 1) === 0 && t3.report(39, "Class");
  let a = e;
  L(t3, e | 32, 20565) ? (c = W(t3, e, n, 0, 0, 0), a |= 512) : a = (a | 512) ^ 512;
  let T = dn(t3, a, e, i, n, 2, 0, 8);
  return t3.finishNode({ type: "ClassDeclaration", id: f, superClass: c, body: T, ...t3.features & 1 ? { decorators: u } : null }, l);
}
function Po(t3, e, i, n, o) {
  let l = null, u = null, f = Wt(t3, e, i);
  e = (e | 1 | 16384) ^ 16384, b(t3, e, 86094), t3.getToken() & 4096 && t3.getToken() !== 20565 && (ve(t3, e, t3.getToken()) && t3.report(120), (t3.getToken() & 537079808) === 537079808 && t3.report(121), l = O(t3, e));
  let c = e;
  L(t3, e | 32, 20565) ? (u = W(t3, e, i, 0, n, 0), c |= 512) : c = (c | 512) ^ 512;
  let m = dn(t3, c, e, void 0, i, 2, n);
  return t3.assignable = 2, t3.finishNode({ type: "ClassExpression", id: l, superClass: u, body: m, ...t3.features & 1 ? { decorators: f } : null }, o);
}
function Wt(t3, e, i) {
  let n = [];
  if (t3.features & 1) for (; t3.getToken() === 133; ) n.push(Oo(t3, e, i));
  return n;
}
function Oo(t3, e, i) {
  let n = t3.tokenStart;
  h(t3, e | 32);
  let o = t3.tokenStart, l;
  if (t3.getToken() === 67174411) l = H(t3, e, i, 2, 0, 1, 0, 1, n);
  else {
    let u = t3.getToken();
    ((u & 143360) !== 143360 && !gt(e, u) || e & 1 && (u & 36864) === 36864) && t3.report(30, B[u & 255]), u === 209006 && e & 2050 && t3.report(112), u === 241771 && e & 1024 && t3.report(97, "yield");
    let f = O(t3, e | 64);
    for (; t3.getToken() === 67108877; ) {
      h(t3, (e | 262144 | 8) ^ 8);
      let c = jt(t3, e | 64, i, 1);
      f = t3.finishNode({ type: "MemberExpression", object: f, computed: false, property: c, optional: false }, o);
    }
    if (l = f, t3.getToken() === 67174411) {
      let c = qt(t3, e, i, 0);
      l = t3.finishNode({ type: "CallExpression", callee: f, arguments: c, optional: false }, o);
    }
  }
  return t3.finishNode({ type: "Decorator", expression: l }, n);
}
function dn(t3, e, i, n, o, l, u, f = 0) {
  let { tokenStart: c } = t3, m = t3.createPrivateScopeIfLexical(o);
  b(t3, e | 32, 2162700);
  let s = 655360;
  e = (e | s) ^ s;
  let d = t3.flags & 32;
  t3.flags = (t3.flags | 32) ^ 32;
  let a = [];
  for (; t3.getToken() !== 1074790415; ) {
    let T = t3.tokenStart, E = Wt(t3, e, m);
    if (E.length > 0 && t3.tokenValue === "constructor" && t3.report(111), t3.getToken() === 1074790415 && t3.report(110), L(t3, e, 1074790417)) {
      E.length > 0 && t3.report(122);
      continue;
    }
    a.push(sn(t3, e, n, m, i, l, E, 0, u, E.length > 0 ? T : t3.tokenStart));
  }
  return b(t3, f & 8 ? e | 32 : e, 1074790415), m?.validatePrivateIdentifierRefs(), t3.flags = t3.flags & -33 | d, t3.finishNode({ type: "ClassBody", body: a }, c);
}
function sn(t3, e, i, n, o, l, u, f, c, m) {
  let s = f ? 32 : 0, d = null, a = t3.getToken();
  if (a & 176128 || a === -2147483527) switch (d = O(t3, e), a) {
    case 36970:
      if (!f && t3.getToken() !== 67174411 && (t3.getToken() & 1048576) !== 1048576 && t3.getToken() !== 1077936155) return sn(t3, e, i, n, o, l, u, 1, c, m);
      break;
    case 209005:
      if (t3.getToken() !== 67174411 && (t3.flags & 1) === 0) {
        if ((t3.getToken() & 1073741824) === 1073741824) return lt(t3, e, n, d, s, u, m);
        s |= 16 | (de(t3, e, 8391476) ? 8 : 0);
      }
      break;
    case 209008:
      if (t3.getToken() !== 67174411) {
        if (t3.getToken() === 8391476 && t3.flags & 1 || (t3.getToken() & 1073741824) === 1073741824) return lt(t3, e, n, d, s, u, m);
        s |= 256;
      }
      break;
    case 209009:
      if (t3.getToken() !== 67174411) {
        if (t3.getToken() === 8391476 && t3.flags & 1 || (t3.getToken() & 1073741824) === 1073741824) return lt(t3, e, n, d, s, u, m);
        s |= 512;
      }
      break;
    case 209010:
      if (t3.getToken() !== 67174411 && (t3.flags & 1) === 0) {
        if ((t3.getToken() & 1073741824) === 1073741824) return lt(t3, e, n, d, s, u, m);
        t3.features & 1 && (s |= 1024);
      }
      break;
  }
  else if (a === 69271571) s |= 2, d = dt(t3, o, n, c);
  else if ((a & 134217728) === 134217728) d = _(t3, e);
  else if (a === 8391476) s |= 8, h(t3, e);
  else if (t3.getToken() === 131) s |= 8192, d = Jt(t3, e | 16, n, 768);
  else if ((t3.getToken() & 1073741824) === 1073741824) s |= 128;
  else {
    if (f && a === 2162700) return vi(t3, e | 16, i, n, m);
    a === -2147483526 ? d = O(t3, e) : t3.report(30, B[t3.getToken() & 255]);
  }
  if (s & 1816 && (t3.getToken() & 143360 || t3.getToken() === -2147483527 || t3.getToken() === -2147483526 ? d = O(t3, e) : (t3.getToken() & 134217728) === 134217728 ? d = _(t3, e) : t3.getToken() === 69271571 ? (s |= 2, d = dt(t3, o, n, 0)) : t3.getToken() === 131 ? (s |= 8192, d = Jt(t3, e, n, s)) : t3.report(137)), (s & 2) === 0 && (t3.tokenValue === "constructor" ? ((t3.getToken() & 1073741824) === 1073741824 ? t3.report(131) : (s & 32) === 0 && t3.getToken() === 67174411 && (s & 920 ? t3.report(53, "accessor") : (e & 512) === 0 && (t3.flags & 32 ? t3.report(54) : t3.flags |= 32)), s |= 64) : (s & 8192) === 0 && s & 32 && t3.tokenValue === "prototype" && t3.report(52)), s & 1024 || t3.getToken() !== 67174411 && (s & 768) === 0) return lt(t3, e, n, d, s, u, m);
  let T = Q(t3, e | 16, n, s, c, t3.tokenStart);
  return t3.finishNode({ type: "MethodDefinition", kind: (s & 32) === 0 && s & 64 ? "constructor" : s & 256 ? "get" : s & 512 ? "set" : "method", static: (s & 32) > 0, computed: (s & 2) > 0, key: d, value: T, ...t3.features & 1 ? { decorators: u } : null }, m);
}
function Jt(t3, e, i, n) {
  let { tokenStart: o } = t3;
  h(t3, e);
  let { tokenValue: l } = t3;
  return l === "constructor" && t3.report(130), t3.options.lexical && (i || t3.report(4, l), n ? i.addPrivateIdentifier(l, n) : i.addPrivateIdentifierRef(l)), h(t3, e), t3.finishNode({ type: "PrivateIdentifier", name: l }, o);
}
function lt(t3, e, i, n, o, l, u) {
  let f = null;
  if (o & 8 && t3.report(0), t3.getToken() === 1077936155) {
    h(t3, e | 32);
    let { tokenStart: c } = t3;
    t3.getToken() === 537079928 && t3.report(121);
    let m = 44040 | ((o & 64) === 0 ? 16896 : 0);
    e = (e | m) ^ m | (o & 8 ? 1024 : 0) | (o & 16 ? 2048 : 0) | (o & 64 ? 16384 : 0) | 256 | 65536, f = H(t3, e | 16, i, 2, 0, 1, 0, 1, c, 0, 1), ((t3.getToken() & 1073741824) !== 1073741824 || (t3.getToken() & 4194304) === 4194304) && (f = M(t3, e | 16, i, f, 0, 0, c), f = V(t3, e | 16, i, 0, 0, c, f));
  }
  return j(t3, e), t3.finishNode({ type: o & 1024 ? "AccessorProperty" : "PropertyDefinition", key: n, value: f, static: (o & 32) > 0, computed: (o & 2) > 0, ...t3.features & 1 ? { decorators: l } : null }, u);
}
function mn(t3, e, i, n, o, l = 0) {
  if (t3.getToken() & 143360 || (e & 1) === 0 && t3.getToken() === -2147483526) return be(t3, e, i, o, l);
  (t3.getToken() & 2097152) !== 2097152 && t3.report(30, B[t3.getToken() & 255]);
  let u = t3.getToken() === 69271571 ? z(t3, e, i, n, 1, 0, 1, o, l) : $(t3, e, i, n, 1, 0, 1, o, l);
  return t3.destructible & 16 && t3.report(50), t3.destructible & 32 && t3.report(50), u;
}
function be(t3, e, i, n, o = 0) {
  let l = t3.getToken();
  e & 1 && ((l & 537079808) === 537079808 ? t3.report(121) : ((l & 36864) === 36864 || l === -2147483526) && t3.report(120)), (l & 20480) === 20480 && t3.report(102), l === 241771 && (e & 1024 && t3.report(32), e & 2 && t3.report(113)), (l & 255) === 73 && n & 24 && t3.report(100), l === 209006 && (e & 2048 && t3.report(178), e & 2 && t3.report(112));
  let { tokenValue: u, tokenStart: f, currentLocation: c } = t3;
  return h(t3, e), i?.addVarOrBlock(e, u, n, f, c, o), t3.finishNode({ type: "Identifier", name: u }, f);
}
function Kt(t3, e, i, n, o) {
  if (n || b(t3, e, 8456256), t3.getToken() === 8390721) {
    let c = Bo(t3, o), [m, s] = Vo(t3, e, i, n);
    return t3.finishNode({ type: "JSXFragment", openingFragment: c, children: m, closingFragment: s }, o);
  }
  t3.getToken() === 8457014 && t3.report(30, B[t3.getToken() & 255]);
  let l = null, u = [], f = Jo(t3, e, i, n, o);
  if (!f.selfClosing) {
    [u, l] = Ro(t3, e, i, n);
    let c = Ct(l.name);
    Ct(f.name) !== c && t3.report(157, c);
  }
  return t3.finishNode({ type: "JSXElement", children: u, openingElement: f, closingElement: l }, o);
}
function Bo(t3, e) {
  return at(t3), t3.finishNode({ type: "JSXOpeningFragment" }, e);
}
function ro(t3, e, i, n) {
  b(t3, e, 8457014);
  let o = an(t3, e);
  return t3.getToken() !== 8390721 && t3.report(25, B[65]), i ? at(t3) : h(t3, e), t3.finishNode({ type: "JSXClosingElement", name: o }, n);
}
function Mo(t3, e, i, n) {
  return b(t3, e, 8457014), t3.getToken() !== 8390721 && t3.report(25, B[65]), i ? at(t3) : h(t3, e), t3.finishNode({ type: "JSXClosingFragment" }, n);
}
function Ro(t3, e, i, n) {
  let o = [];
  for (; ; ) {
    let l = Fo(t3, e, i, n);
    if (l.type === "JSXClosingElement") return [o, l];
    o.push(l);
  }
}
function Vo(t3, e, i, n) {
  let o = [];
  for (; ; ) {
    let l = _o(t3, e, i, n);
    if (l.type === "JSXClosingFragment") return [o, l];
    o.push(l);
  }
}
function Fo(t3, e, i, n) {
  if (t3.getToken() === 138) return gn(t3);
  if (t3.getToken() === 2162700) return Ee(t3, e, i, 1, 0);
  if (t3.getToken() === 8456256) {
    let { tokenStart: o } = t3;
    return h(t3, e), t3.getToken() === 8457014 ? ro(t3, e, n, o) : Kt(t3, e, i, 1, o);
  }
  t3.report(0);
}
function _o(t3, e, i, n) {
  if (t3.getToken() === 138) return gn(t3);
  if (t3.getToken() === 2162700) return Ee(t3, e, i, 1, 0);
  if (t3.getToken() === 8456256) {
    let { tokenStart: o } = t3;
    return h(t3, e), t3.getToken() === 8457014 ? Mo(t3, e, n, o) : Kt(t3, e, i, 1, o);
  }
  t3.report(0);
}
function gn(t3) {
  let e = t3.tokenStart;
  at(t3);
  let i = { type: "JSXText", value: t3.tokenValue };
  return t3.options.raw && (i.raw = t3.tokenRaw), t3.finishNode(i, e);
}
function Jo(t3, e, i, n, o) {
  (t3.getToken() & 143360) !== 143360 && (t3.getToken() & 4096) !== 4096 && t3.report(0);
  let l = an(t3, e), u = Xo(t3, e, i), f = t3.getToken() === 8457014;
  return f && b(t3, e | 1048576, 8457014), t3.getToken() !== 8390721 && t3.report(25, B[65]), n || !f ? at(t3) : h(t3, e), t3.finishNode({ type: "JSXOpeningElement", name: l, attributes: u, selfClosing: f }, o);
}
function an(t3, e) {
  let { tokenStart: i } = t3;
  vt(t3);
  let n = Ht(t3, e);
  if (t3.getToken() === 21) return kn(t3, e, n, i);
  for (; L(t3, e, 67108877); ) vt(t3), n = Uo(t3, e, n, i);
  return n;
}
function Uo(t3, e, i, n) {
  let o = Ht(t3, e);
  return t3.finishNode({ type: "JSXMemberExpression", object: i, property: o }, n);
}
function Xo(t3, e, i) {
  let n = [];
  for (; t3.getToken() !== 8457014 && t3.getToken() !== 8390721 && t3.getToken() !== 1048576; ) n.push(qo(t3, e, i));
  return n;
}
function jo(t3, e, i) {
  let n = t3.tokenStart;
  h(t3, e), b(t3, e, 14);
  let o = R(t3, e, i, 1, 0, t3.tokenStart);
  return b(t3, e, 1074790415), t3.finishNode({ type: "JSXSpreadAttribute", argument: o }, n);
}
function qo(t3, e, i) {
  let { tokenStart: n } = t3;
  if (t3.getToken() === 2162700) return jo(t3, e, i);
  vt(t3);
  let o = null, l = Ht(t3, e);
  if (t3.getToken() === 21 && (l = kn(t3, e, l, n)), t3.getToken() === 1077936155) switch (Di(t3, e)) {
    case 134283267:
      o = _(t3, e);
      break;
    case 8456256:
      o = Kt(t3, e, i, 0, t3.tokenStart);
      break;
    case 2162700:
      o = Ee(t3, e, i, 0, 1);
      break;
    default:
      t3.report(156);
  }
  return t3.finishNode({ type: "JSXAttribute", value: o, name: l }, n);
}
function kn(t3, e, i, n) {
  b(t3, e, 21);
  let o = Ht(t3, e);
  return t3.finishNode({ type: "JSXNamespacedName", namespace: i, name: o }, n);
}
function Ee(t3, e, i, n, o) {
  let { tokenStart: l } = t3;
  h(t3, e | 32);
  let { tokenStart: u } = t3;
  if (t3.getToken() === 14) return Wo(t3, e, i, l);
  let f;
  return t3.getToken() === 1074790415 ? (o && t3.report(159), f = Ko(t3, { index: t3.startIndex, line: t3.startLine, column: t3.startColumn })) : f = R(t3, e, i, 1, 0, u), t3.getToken() !== 1074790415 && t3.report(25, B[15]), n ? at(t3) : h(t3, e), t3.finishNode({ type: "JSXExpressionContainer", expression: f }, l);
}
function Wo(t3, e, i, n) {
  b(t3, e, 14);
  let o = R(t3, e, i, 1, 0, t3.tokenStart);
  return b(t3, e, 1074790415), t3.finishNode({ type: "JSXSpreadChild", expression: o }, n);
}
function Ko(t3, e) {
  return t3.finishNode({ type: "JSXEmptyExpression" }, e, t3.tokenStart);
}
function Ht(t3, e) {
  let i = t3.tokenStart;
  t3.getToken() & 143360 || t3.report(30, B[t3.getToken() & 255]);
  let { tokenValue: n } = t3;
  return h(t3, e | 1048576), t3.finishNode({ type: "JSXIdentifier", name: n }, i);
}
function hn(t3, e) {
  return Ri(t3, e);
}
function Ho(t3, e) {
  let i = new SyntaxError(t3 + " (" + e.loc.start.line + ":" + e.loc.start.column + ")");
  return Object.assign(i, e);
}
function yn(t3) {
  let e = [];
  for (let i of t3) try {
    return i();
  } catch (n) {
    e.push(n);
  }
  throw Object.assign(new Error("All combinations failed"), { errors: e });
}
function $o(t3) {
  return this[t3 < 0 ? this.length + t3 : t3];
}
function I(t3) {
  let e = new Set(t3);
  return (i) => e.has(i?.type);
}
function Tt(t3) {
  return t3.range?.[1] ?? t3.end;
}
function J(t3) {
  let e = t3.range?.[0] ?? t3.start, i = (t3.declaration?.decorators ?? t3.decorators)?.[0];
  return i ? Math.min(J(i), e) : e;
}
function U(t3) {
  let { type: e } = t3;
  return e === "IfStatement" ? U(t3.alternate ?? t3.consequent) : e === "ForInStatement" || e === "ForOfStatement" || e === "ForStatement" || e === "LabeledStatement" || e === "WithStatement" || e === "WhileStatement" ? U(t3.body) : e1.get(e)?.(t3) ?? Tt(t3);
}
function bt(t3, e, i) {
  if (!t3.has(e)) {
    let n = i(e);
    t3.set(e, n);
  }
  return t3.get(e);
}
function Nn(t3) {
  return bt(n1, t3, (e) => yt(e) && e.value[0] === "*" && /@(?:type|satisfies)\b/.test(e.value));
}
function i1(t3) {
  return Y(0, t3, /[^\n]/g, " ");
}
function o1(t3, e) {
  if (e.length === 0) return t3;
  let i = "", n = 0;
  for (let o of e) {
    let l = J(o), u = U(o);
    i += t3.slice(n, l) + Dn(t3.slice(l, u)), n = u;
  }
  return i + t3.slice(n);
}
function Ln(t3) {
  let e = t3[Yt];
  return bt(l1, e, (i) => o1(t3.originalText, i));
}
function u1(t3) {
  if (!yt(t3)) return [];
  if (!t3.value.includes(`
`)) return [];
  let e = [];
  for (let i of `*${t3.value}*`.split(`
`)) {
    if (i = i.trimStart(), !i.startsWith("*")) return [];
    e.push(i);
  }
  return e;
}
function f1(t3) {
  return bt(Pn, t3, u1);
}
function On(t3) {
  Pn.delete(t3);
}
function Se(t3) {
  return f1(t3).length > 0;
}
function Bn(t3) {
  if (t3.length < 2) return;
  let e;
  for (let i = t3.length - 1; i >= 0; i--) {
    let n = t3[i];
    if (e && U(n) === J(e) && Se(n) && Se(e) && (t3.splice(i + 1, 1), n.value += "*//*" + e.value, n.range = [J(n), U(e)], On(n)), !In(n) && !yt(n)) throw new TypeError(`Unknown comment type: "${n.type}".`);
    e = n;
  }
}
function c1(t3) {
  return t3 !== null && typeof t3 == "object";
}
function Pt(t3) {
  if (Lt !== null && typeof Lt.property) {
    let e = Lt;
    return Lt = Pt.prototype = null, e;
  }
  return Lt = Pt.prototype = t3 ?? /* @__PURE__ */ Object.create(null), new Pt();
}
function Ae(t3) {
  return Pt(t3);
}
function s1(t3, e = "type") {
  Ae(t3);
  function i(n) {
    let o = n[e], l = t3[o];
    if (!Array.isArray(l)) throw Object.assign(new Error(`Missing visitor keys for '${o}'.`), { node: n });
    return l;
  }
  return i;
}
function zt(t3, e) {
  if (!rn(t3)) return t3;
  if (Array.isArray(t3)) {
    for (let n = 0; n < t3.length; n++) t3[n] = zt(t3[n], e);
    return t3;
  }
  if (e.onEnter) {
    let n = e.onEnter(t3) ?? t3;
    if (n !== t3) return zt(n, e);
    t3 = n;
  }
  let i = Vn(t3);
  for (let n = 0; n < i.length; n++) t3[i[n]] = zt(t3[i[n]], e);
  return e.onLeave && (t3 = e.onLeave(t3) || t3), t3;
}
function g1(t3, e) {
  let { text: i, astType: n } = e, { comments: o } = t3;
  Bn(o);
  let l = t3.type === "File" ? t3.program : t3;
  l.interpreter && (o.unshift(l.interpreter), delete l.interpreter), t3.hashbang && ((n === "oxc-ts" || n === "yuku-js" || n === "yuku-ts") && o.unshift(t3.hashbang), delete t3.hashbang);
  let u;
  return t3 = Fn(t3, { onEnter(f) {
    a1(f, o, i);
    let { type: c } = f;
    switch (c) {
      case "ParenthesizedExpression": {
        let { expression: m } = f, s = J(f);
        if (m.type === "TypeCastExpression") return m.range = [s, U(f)], m;
        let d = false;
        if (n !== "oxc-ts") {
          if (!u) {
            u = [];
            for (let T of o) Nn(T) && u.push(U(T));
          }
          let a = bn(0, u, (T) => T <= s);
          d = a && i.slice(a, s).trim().length === 0;
        }
        return d ? void 0 : (m.extra = { ...m.extra, parenthesized: true }, m);
      }
      case "TemplateLiteral":
        if (f.expressions.length !== f.quasis.length - 1) throw new Error("Malformed template literal.");
        break;
      case "TemplateElement":
        if (n === "flow" || n === "espree" || n === "typescript" || n === "oxc-ts" || n === "yuku-ts") {
          let m = J(f) + 1, s = U(f) - (f.tail ? 1 : 2);
          f.range = [m, s];
        }
        break;
      case "TSParenthesizedType":
        return f.typeAnnotation;
      case "TSUnionType":
      case "TSIntersectionType":
        if (f.types.length === 1) return f.types[0];
        break;
      case "TupleTypeAnnotation":
        f.types && !f.elementTypes && (f.elementTypes = f.types, delete f.types);
        break;
      case "TypeParameter":
        n !== "flow" && f.bound?.type === "TypeAnnotation" && (f.bound = f.bound.typeAnnotation);
        break;
      case "GenericTypeAnnotation":
      case "ClassImplements":
      case "InterfaceExtends":
        n !== "flow" && f.typeParameters && !f.typeArguments && (f.typeArguments = f.typeParameters, delete f.typeParameters);
        break;
      case "DeclareVariable":
        n !== "flow" && !Array.isArray(f.declarations) && (f.kind ?? (f.kind = "var"), f.declarations = [{ type: "VariableDeclarator", id: f.id, range: [J(f.id), U(f.id)] }], delete f.id);
        break;
    }
  }, onLeave(f) {
    switch (f.type) {
      case "LogicalExpression":
        if (_n(f)) return Ie(f);
        break;
    }
  } }), t3;
}
function _n(t3) {
  return t3.type === "LogicalExpression" && t3.right.type === "LogicalExpression" && t3.operator === t3.right.operator;
}
function Ie(t3) {
  return _n(t3) ? Ie({ type: "LogicalExpression", operator: t3.operator, left: Ie({ type: "LogicalExpression", operator: t3.operator, left: t3.left, right: t3.right.left, range: [J(t3.left), U(t3.right.left)] }), right: t3.right.right, range: [J(t3), U(t3)] }) : t3;
}
function a1(t3, e, i) {
  if (!we(t3)) return;
  let n = Tt(t3);
  if (i[n - 1] !== ";") {
    t3.__contentEnd = n;
    return;
  }
  let o = Ln({ [Yt]: e, originalText: i });
  n -= 1;
  let l = o.slice(J(t3), n), u = l.trimEnd();
  t3.__contentEnd = n - (l.length - u.length);
}
function jn(t3) {
  let e = t3.match(y1);
  return e ? e[0].trimStart() : "";
}
function qn(t3) {
  t3 = Y(0, t3.replace(T1, "").replace(h1, ""), C1, "$1");
  let i = "";
  for (; i !== t3; ) i = t3, t3 = Y(0, t3, E1, `
$1 $2
`);
  t3 = t3.replace(Un, "").trimEnd();
  let n = /* @__PURE__ */ Object.create(null), o = Y(0, t3, Xn, "").replace(Un, "").trimEnd(), l;
  for (; l = Xn.exec(t3); ) {
    let u = Y(0, l[2], b1, "");
    if (typeof n[l[1]] == "string" || Array.isArray(n[l[1]])) {
      let f = n[l[1]];
      n[l[1]] = [...w1, ...Array.isArray(f) ? f : [f], u];
    } else n[l[1]] = u;
  }
  return { comments: o, pragmas: n };
}
function S1(t3) {
  if (!t3.startsWith("#!")) return "";
  let e = t3.indexOf(`
`);
  return e === -1 ? t3 : t3.slice(0, e);
}
function Yn(t3) {
  let e = Hn(t3);
  e && (t3 = t3.slice(e.length + 1));
  let i = jn(t3), { pragmas: n, comments: o } = qn(i);
  return { shebang: e, text: t3, pragmas: n, comments: o };
}
function zn(t3) {
  let { pragmas: e } = Yn(t3);
  return Kn.some((i) => Ne(e, i));
}
function $n(t3) {
  let { pragmas: e } = Yn(t3);
  return Wn.some((i) => Ne(e, i));
}
function A1(t3) {
  return t3 = typeof t3 == "function" ? { parse: t3 } : t3, { astFormat: "estree", hasPragma: zn, hasIgnorePragma: $n, locStart: J, locEnd: U, ...t3 };
}
function xn(t3) {
  if (typeof t3 == "string") {
    if (/\.(?:mjs|mts)$/i.test(t3)) return Zn;
    if (/\.(?:cjs|cts)$/i.test(t3)) return vn;
  }
}
function N1(t3, e) {
  let i = [], n = hn(t3, { ...I1, sourceType: e, onComment: i });
  return n.comments = i, n;
}
function D1(t3) {
  let { description: e, loc: i } = t3;
  return i ? Tn(e, { loc: { start: { line: i.start.line, column: i.start.column + 1 }, end: { line: i.end.line, column: i.end.column + 1 } }, cause: t3 }) : t3;
}
function L1(t3, e) {
  let i = xn(e?.filepath), n = (i ? [i] : Gn).map((l) => () => N1(t3, l)), o;
  try {
    o = yn(n);
  } catch ({ errors: [l] }) {
    throw D1(l);
  }
  return Jn(o, { text: t3, astType: "meriyah" });
}
var ti, Pe, pn, De, p, ei, ni, Y, ii, oi, li, Oe, Be, ui, fi, _e, ci, Je, r, di, Ue, Xe, ki, P, B, fe, je, qe, We, tt, F, Ai, Pi, Gt, xt, pt, J1, Tn, Yo, zo, bn, Yt, Qo, En, Q1, Zo, Cn, G1, x1, p1, t2, e2, n2, i2, o2, l2, u2, f2, c2, wn, d2, s2, m2, Ce, g2, a2, k2, h2, T2, y2, b2, E2, C2, w2, S2, A2, I2, N2, D2, L2, P2, O2, B2, r2, M2, R2, V2, F2, vo, Go, xo, Sn, po, An, t1, e1, we, yt, In, n1, Dn, l1, Pn, rn, Lt, d1, Mn, g, Rn, m1, Vn, Fn, _0, Jn, k1, Ne, h1, T1, y1, b1, Un, E1, Xn, C1, w1, Wn, Kn, Hn, Qn, Zn, vn, Gn, I1, P1;
var init_meriyah = __esm({
  "node_modules/prettier/plugins/meriyah.mjs"() {
    ti = Object.defineProperty;
    Pe = (t3, e) => {
      for (var i in e) ti(t3, i, { get: e[i], enumerable: true });
    };
    pn = {};
    Pe(pn, { parsers: () => De });
    De = {};
    Pe(De, { meriyah: () => P1 });
    p = (t3, e) => (i, n, ...o) => i | 1 && n == null ? void 0 : (e.call(n) ?? n[t3]).apply(n, o);
    ei = String.prototype.replaceAll ?? function(t3, e) {
      return t3.global ? this.replace(t3, e) : this.split(t3).join(e);
    };
    ni = p("replaceAll", function() {
      if (typeof this == "string") return ei;
    });
    Y = ni;
    ii = /[\uD800-\uDFFF]/u;
    oi = String.prototype.isWellFormed ?? function() {
      return !ii.test(this);
    };
    li = p("isWellFormed", function() {
      if (typeof this == "string") return oi;
    });
    Oe = li;
    Be = globalThis.structuredClone ?? ((t3) => ({ ...t3, range: [...t3.range] }));
    ui = "7.4.2";
    fi = { version: ui };
    _e = ((t3, e) => {
      let i = new Uint32Array(69632), n = 0, o = 0;
      for (; n < 2661; ) {
        let l = t3[n++];
        if (l < 0) o -= l;
        else {
          let u = t3[n++];
          l & 2 && (u = e[u]), l & 1 ? i.fill(u, o, o += t3[n++]) : i[o++] = u;
        }
      }
      return i;
    })([-1, 2, 23, 2, 24, 2, 5, -1, 0, 77595648, 3, 42, 2, 3, 0, 14, 2, 60, 2, 61, 3, 0, 3, 0, 3168796671, 0, 4294956992, 2, 1, 2, 0, 2, 39, 3, 0, 4, 0, 4294966523, 3, 0, 4, 2, 15, 2, 62, 2, 0, 0, 4294842879, 0, 3221225471, 0, 4294902710, 2, 63, 0, 134152192, 3, 0, 2, 0, 4294951935, 3, 0, 2, 0, 2683305983, 0, 2684354047, 2, 16, 2, 0, 0, 4294961151, 3, 0, 2, 2, 17, 2, 0, 0, 608174079, 2, 0, 2, 56, 2, 7, 2, 6, 0, 4286643967, 3, 0, 2, 2, 1, 3, 0, 3, 0, 4294901711, 2, 38, 0, 4089839103, 0, 2961209759, 0, 1342439375, 0, 4294543342, 0, 3547201023, 0, 1577204103, 0, 4194240, 0, 4294688750, 2, 2, 0, 80831, 0, 4261478351, 0, 4294549486, 2, 2, 0, 2969057695, 0, 196559, 0, 3594373100, 0, 3288319768, 0, 8469959, 0, 65472, 2, 3, 0, 4093640191, 0, 929054175, 0, 65487, 0, 4294828015, 0, 4092591615, 0, 1885355487, 0, 982991, 2, 3, 2, 0, 0, 2163244511, 0, 4227923919, 0, 4236247022, 2, 68, 0, 4284449919, 0, 851904, 2, 4, 2, 12, 0, 67076095, -1, 2, 69, 0, 1073741743, 0, 4093607775, -1, 0, 50331649, 0, 3265266687, 2, 32, 0, 4294844415, 0, 4278190047, 2, 18, 2, 139, -1, 3, 0, 2, 2, 28, 2, 0, 2, 10, 2, 0, 2, 14, 2, 20, 3, 0, 10, 2, 71, 2, 0, 2, 72, 2, 73, 2, 74, 2, 0, 2, 75, 2, 0, 2, 11, 0, 261632, 2, 22, 3, 0, 2, 2, 13, 2, 4, 3, 0, 18, 2, 76, 2, 5, 3, 0, 2, 2, 77, 0, 2151677951, 2, 26, 2, 9, 0, 909311, 3, 0, 2, 0, 814743551, 2, 64, 0, 67090432, 3, 0, 2, 2, 40, 2, 0, 2, 6, 2, 0, 2, 29, 2, 8, 0, 268374015, 2, 109, 2, 48, 2, 0, 2, 78, 0, 134153215, -1, 2, 7, 2, 0, 2, 8, 0, 2684354559, 0, 67044351, 0, 3221160064, 2, 0, 2, 27, 3, 0, 2, 2, 50, 0, 1046528, 3, 0, 3, 2, 9, 2, 0, 2, 127, 0, 4294960127, 2, 10, 2, 6, 2, 11, 0, 4294377472, 2, 12, 3, 0, 16, 2, 13, 2, 0, 2, 80, 2, 10, 2, 0, 2, 81, 2, 82, 2, 83, 0, 12288, 2, 51, 0, 1048577, 2, 84, 2, 85, -1, 0, 536805376, 0, 131042, 2, 86, 2, 87, 2, 88, 2, 0, 2, 33, -83, 3, 0, 7, 0, 1046559, 2, 0, 2, 14, 2, 0, 0, 2147516671, 2, 19, 3, 89, 2, 2, 0, -16, 2, 90, 0, 524222462, 2, 4, 2, 0, 0, 4269801471, 2, 4, 3, 0, 2, 2, 25, 2, 15, 3, 0, 2, 2, 57, 2, 0, -1, 2, 16, -16, 3, 0, 206, -2, 3, 0, 692, 2, 70, -1, 2, 16, 2, 10, 3, 0, 8, 2, 92, 2, 133, 2, 0, 0, 3220242431, 3, 0, 3, 2, 17, 2, 93, 2, 94, 3, 0, 2, 2, 95, 2, 0, 2, 10, 2, 96, 2, 0, 0, 4351, 2, 0, 2, 9, 3, 0, 2, 0, 67043391, 0, 3909091327, 2, 0, 2, 21, 2, 9, 2, 18, 3, 0, 2, 0, 67076097, 2, 8, 2, 0, 2, 19, 0, 67059711, 0, 4236247039, 3, 0, 2, 0, 939524103, 0, 8191999, 2, 100, 2, 101, 2, 20, 2, 102, 3, 0, 3, 0, 67057663, 3, 0, 349, 2, 47, 2, 103, 2, 7, -264, 3, 0, 11, 2, 21, 3, 0, 2, 2, 31, -1, 0, 3774349439, 2, 104, 2, 105, 3, 0, 2, 2, 17, 2, 106, 3, 0, 10, 2, 10, 2, 16, 2, 0, 2, 44, 2, 0, 2, 30, 2, 107, 2, 22, 0, 1638399, 0, 57344, 2, 108, 3, 0, 3, 2, 18, 2, 23, 2, 24, 2, 5, 2, 25, 2, 0, 2, 8, 2, 110, -1, 2, 111, 2, 112, 2, 113, -1, 3, 0, 3, 2, 12, -2, 2, 0, 2, 26, -3, 0, 536870912, -4, 2, 18, 2, 0, 2, 27, 0, 1, 2, 0, 2, 55, 2, 6, 2, 12, 2, 10, 2, 0, 2, 114, -1, 3, 0, 4, 2, 10, 2, 28, 2, 115, 2, 7, 2, 0, 2, 116, 2, 0, 2, 117, 2, 118, 2, 119, 2, 0, 2, 9, 3, 0, 9, 2, 19, 2, 29, 2, 30, 2, 120, 2, 46, -2, 2, 121, 2, 122, 2, 29, 2, 19, 2, 8, -2, 2, 123, 2, 29, 3, 31, 2, -1, 2, 0, 2, 37, -2, 0, 4277137519, 0, 2269118463, -1, 3, 18, 2, -1, 2, 32, 2, 36, 2, 0, 3, 29, 2, 2, 34, 2, 17, -3, 3, 0, 2, 2, 33, -1, 2, 0, 2, 34, 2, 0, 2, 34, 2, 0, 2, 45, 2, 0, 0, 4294950463, 2, 35, -7, 2, 0, 0, 203775, 0, 4261476604, 2, 53, 2, 18, 2, 41, 2, 27, 2, 16, 2, 35, 2, 16, 2, 124, 2, 19, 3, 0, 2, 2, 36, 0, 2151677888, 2, 0, 2, 12, 0, 4294901764, 2, 149, 2, 0, 2, 52, 0, 4294902e3, 0, 5242879, 3, 0, 2, 0, 402644511, -1, 2, 128, 2, 37, 0, 3, -1, 2, 129, 2, 130, 2, 0, 0, 67045375, 2, 38, 0, 4226678271, 0, 3766565279, 0, 2039759, 2, 132, 2, 39, 0, 1046437, 0, 6, 3, 0, 2, 0, 3288270847, 0, 3, 3, 0, 2, 0, 67043519, -5, 2, 0, 0, 4282384383, 0, 1056964609, -1, 3, 0, 2, 0, 67043345, -1, 2, 0, 2, 40, 2, 28, 2, 79, 2, 11, 2, 58, 2, 36, -5, 2, 0, 2, 12, -3, 3, 0, 2, 0, 2147484671, 2, 134, 0, 4190109695, 2, 49, -2, 2, 135, 0, 4244635647, 0, 27, 2, 0, 2, 8, 2, 41, 2, 0, 2, 65, 2, 16, 2, 0, 2, 40, 2, 136, -2, 2, 30, -2, 2, 0, 2, 43, 2, 54, 2, 42, 2, 43, 2, 137, 2, 44, 0, 8388351, -2, 2, 138, 0, 3028287487, 2, 45, 2, 140, 0, 33259519, 2, 28, 2, 7, 2, 125, -7, 2, 19, 2, 46, 0, 3355443199, 0, 134152199, -2, 2, 66, -2, 3, 0, 28, 2, 31, -3, 3, 0, 3, 2, 141, 3, 0, 6, 2, 47, 3, 0, 9, 2, 36, -71, 2, 16, 3, 0, 2, 2, 27, 3, 0, 33, 2, 22, 2, 29, 3, 0, 124, 2, 12, 3, 0, 18, 2, 36, -213, 2, 0, 2, 31, -54, 3, 0, 17, 2, 40, 2, 8, 2, 28, 2, 0, 2, 8, 2, 28, 2, 48, 2, 0, 2, 19, 2, 49, 2, 142, 2, 22, -13, 2, 0, 2, 50, -6, 3, 0, 2, -1, 2, 143, 2, 9, -1, 3, 0, 2, 0, 4294936575, 2, 0, 0, 4294934783, -2, 0, 8323099, 3, 0, 230, 2, 12, 2, 51, 2, 0, 0, 1, -2, 3, 0, 3, 2, 34, 3, 0, 28, 2, 17, 2, 0, 2, 34, -240, 2, 144, 3, 0, 9, 2, 145, 2, 146, 2, 147, 3, 0, 11, 2, 7, -72, 3, 0, 3, 2, 148, 0, 1677656575, -130, 2, 23, -16, 2, 0, 2, 21, 2, 36, -14, 0, 384, -1, 0, 4161266656, 0, 4071, 0, 15360, -4, 0, 2550595612, -1, 0, 3, -11, 3, 0, 2, 2, 52, 2, 0, 2, 150, 2, 151, 2, 59, 2, 0, 2, 152, 2, 153, 2, 154, 3, 0, 10, 2, 155, 2, 156, 2, 20, 3, 52, 2, 3, 53, 2, 3, 54, 2, 0, 4294954999, 2, 0, -16, 2, 0, 2, 91, 2, 0, 0, 2105343, 0, 4160749584, 0, 65534, -34, 3, 0, 4, 2, 158, -1, 2, 55, 2, 0, 0, 4194303871, 0, 4294903771, 2, 0, 2, 56, 2, 99, -3, 2, 0, 0, 1073684479, 0, 17407, -9, 2, 16, 2, 57, 2, 0, 2, 31, -14, 2, 16, 2, 31, -6, 2, 16, 2, 12, -6, 2, 8, 0, 3225419775, -7, 2, 159, 3, 0, 6, 0, 8323103, -1, 3, 0, 2, 2, 58, -37, 2, 59, 2, 160, 2, 161, 2, 162, 2, 163, 2, 164, -105, 2, 23, -32, 3, 0, 1335, -1, 3, 0, 136, 2, 8, 3, 0, 180, 2, 21, 3, 0, 233, 2, 165, 3, 0, 18, 2, 10, -77, 3, 0, 16, 2, 10, -47, 3, 0, 154, 2, 6, 3, 0, 264, 2, 31, -1244, 3, 0, 354, -20518, 3, 0, 7, 2, 22, -6130, 3, 5, 2, -1, 0, 69207040, 3, 42, 2, 3, 0, 14, 2, 60, 2, 61, -3, 0, 3168731136, 0, 4294956864, 2, 1, 2, 0, 2, 39, 3, 0, 4, 0, 4294966275, 3, 0, 4, 2, 15, 2, 62, 2, 0, 0, 6655, -1, 2, 16, 2, 63, -1, 2, 0, 0, 2047, 0, 4294885376, 3, 0, 2, 0, 3145727, 0, 2617294944, 0, 4294770688, 2, 22, 2, 55, 3, 0, 2, 0, 131135, 2, 97, 0, 70256639, 0, 71303167, 0, 272, 2, 40, 2, 6, 0, 65279, 2, 0, 2, 64, -1, 2, 98, 2, 65, 0, 4278255616, 0, 4294836227, 0, 4294549473, 0, 600178175, 0, 2952806400, 0, 268632067, 0, 4294543328, 0, 57540095, 0, 1577058304, 0, 1835008, 0, 4294688736, 2, 67, 2, 66, 0, 33554435, 2, 131, 2, 67, 0, 2952790016, 0, 131075, 0, 3594373096, 0, 67094296, 2, 66, -1, 0, 4294828e3, 0, 603979263, 0, 922746880, 0, 3, 0, 4294828001, 0, 602930687, 0, 1879048192, 0, 393219, 0, 4294828016, 0, 671088639, 0, 2154840064, 0, 4227858435, 0, 4236247008, 2, 68, 2, 36, -1, 2, 4, 0, 917503, 2, 36, -1, 2, 69, 0, 537788335, 0, 4026531935, -1, 0, 1, -1, 2, 32, 2, 70, 0, 7936, -3, 2, 0, 0, 2147485695, 0, 1010761728, 0, 4292984930, 0, 16387, 2, 0, 2, 14, 2, 20, 3, 0, 10, 2, 71, 2, 0, 2, 72, 2, 73, 2, 74, 2, 0, 2, 75, 2, 0, 2, 12, -1, 2, 22, 3, 0, 2, 2, 13, 2, 4, 3, 0, 18, 2, 76, 2, 5, 3, 0, 2, 2, 77, 0, 2147745791, 3, 17, 2, 0, 122879, 2, 0, 2, 9, 0, 276824064, -2, 3, 0, 2, 2, 40, 2, 0, 0, 4294903295, 2, 0, 2, 29, 2, 8, -1, 2, 16, 2, 48, 2, 0, 2, 78, 2, 64, -1, 2, 19, 2, 0, 2, 26, -2, 0, 128, -2, 2, 25, 2, 9, 0, 8160, -1, 2, 126, 0, 4227907585, 2, 0, 2, 35, 2, 0, 2, 79, 0, 4227915776, 2, 10, 2, 6, 2, 11, -1, 0, 74440192, 3, 0, 6, -2, 3, 0, 8, 2, 13, 2, 0, 2, 80, 2, 10, 2, 0, 2, 81, 2, 82, 2, 83, -3, 2, 84, 2, 85, -3, 2, 86, 2, 87, 2, 88, 2, 0, 2, 33, -83, 3, 0, 7, 0, 817183, 2, 0, 2, 14, 2, 0, 0, 33023, 2, 19, 3, 89, 2, -17, 2, 90, 0, 524157950, 2, 4, 2, 0, 2, 91, 2, 4, 2, 0, 2, 20, 2, 25, 2, 15, 3, 0, 2, 2, 57, 2, 0, -1, 2, 16, -16, 3, 0, 206, -2, 3, 0, 692, 2, 70, -1, 2, 16, 2, 10, 3, 0, 8, 2, 92, 0, 3072, 2, 0, 0, 2147516415, 2, 10, 3, 0, 2, 2, 22, 2, 93, 2, 94, 3, 0, 2, 2, 95, 2, 0, 2, 10, 2, 96, 0, 4294965179, 0, 7, 2, 0, 2, 9, 2, 94, 2, 9, -1, 0, 1761345536, 2, 97, 0, 4294901823, 2, 36, 2, 18, 2, 98, 2, 34, 2, 99, 0, 2080440287, 2, 0, 2, 33, 2, 157, 0, 3296722943, 2, 0, 0, 1046675455, 0, 939524101, 0, 1837055, 2, 100, 2, 101, 2, 20, 2, 102, 3, 0, 3, 0, 7, 3, 0, 349, 2, 47, 2, 103, 2, 7, -264, 3, 0, 11, 2, 21, 3, 0, 2, 2, 31, -1, 0, 2700607615, 2, 104, 2, 105, 3, 0, 2, 2, 17, 2, 106, 3, 0, 10, 2, 10, 2, 16, 2, 0, 2, 44, 2, 0, 2, 30, 2, 107, -3, 2, 108, 3, 0, 3, 2, 18, -1, 3, 5, 2, 2, 109, 2, 0, 2, 8, 2, 110, -1, 2, 111, 2, 112, 2, 113, -1, 3, 0, 3, 2, 12, -2, 2, 0, 2, 26, -8, 2, 18, 2, 0, 2, 27, -1, 2, 0, 2, 55, 2, 6, 2, 29, 2, 10, 2, 0, 2, 114, -1, 3, 0, 4, 2, 10, 2, 16, 2, 115, 2, 7, 2, 0, 2, 116, 2, 0, 2, 117, 2, 118, 2, 119, 2, 0, 2, 9, 3, 0, 9, 2, 19, 2, 29, 2, 30, 2, 120, 2, 46, -2, 2, 121, 2, 122, 2, 29, 2, 19, 2, 8, -2, 2, 123, 2, 29, 3, 31, 2, -1, 2, 0, 2, 37, -2, 0, 4277075969, 2, 29, -1, 3, 18, 2, -1, 2, 32, 2, 124, 2, 0, 3, 29, 2, 2, 34, 2, 17, -3, 3, 0, 2, 2, 33, -1, 2, 0, 2, 34, 2, 0, 2, 34, 2, 0, 2, 79, 2, 97, 0, 4294934591, 2, 35, -7, 2, 0, 2, 125, 0, 4261413116, 2, 57, 2, 18, 2, 41, 2, 35, 2, 16, 0, 3, 2, 16, 2, 124, 2, 19, 2, 126, 2, 127, -1, 0, 2490368, 2, 126, 2, 22, 2, 16, 2, 33, 2, 126, 2, 36, 0, 4294901904, 0, 4718591, 2, 126, 2, 34, 0, 335544350, -1, 2, 128, 0, 2147487743, 0, 1, -1, 2, 129, 2, 130, 2, 8, -1, 2, 131, 2, 67, 0, 3758161920, 0, 3, 2, 132, 0, 12582911, 0, 655360, -1, 2, 0, 2, 26, 0, 2147485568, 0, 3, 2, 0, 2, 22, 0, 176, -5, 2, 0, 2, 57, 0, 251658240, -1, 2, 0, 2, 22, 0, 16, -1, 2, 0, 0, 16779263, -2, 2, 12, -1, 2, 36, -5, 2, 0, 2, 133, -3, 3, 0, 2, 2, 51, 2, 134, 0, 2147549183, 0, 2, -2, 2, 135, 2, 27, 0, 10, 0, 4294965249, 0, 67633151, 0, 4026597376, 2, 0, 0, 536871935, 2, 16, 2, 0, 2, 40, 2, 136, -5, 2, 0, 0, 1, 2, 54, 2, 57, 0, 1, 2, 137, 2, 22, -3, 2, 138, 2, 27, 2, 139, 2, 140, 0, 16778239, 2, 16, 2, 7, 0, 131072, -7, 2, 34, 0, 4294836212, 2, 9, -3, 2, 66, -2, 3, 0, 28, 2, 31, -3, 3, 0, 3, 2, 141, 3, 0, 6, 2, 47, 3, 0, 9, 2, 36, -71, 2, 16, 3, 0, 2, 2, 27, 3, 0, 33, 2, 22, 0, 126, 3, 0, 124, 2, 12, 3, 0, 18, 2, 36, -213, 2, 10, -55, 3, 0, 17, 2, 40, 2, 8, 2, 16, 2, 0, 2, 8, 2, 16, 2, 56, 2, 0, 2, 22, 2, 79, 2, 142, 2, 22, -13, 2, 0, 2, 70, -6, 3, 0, 2, -1, 2, 143, 2, 9, -1, 3, 0, 2, 0, 67583, -1, 2, 106, -2, 0, 8126475, 3, 0, 230, 2, 12, 2, 51, 2, 0, 0, 1, -2, 3, 0, 3, 2, 34, 3, 0, 28, 2, 17, 2, 0, 2, 34, -240, 2, 144, 3, 0, 9, 2, 145, 2, 146, 2, 147, 3, 0, 11, 2, 7, -72, 3, 0, 3, 2, 148, 2, 149, -187, 3, 0, 2, 2, 52, 2, 0, 2, 150, 2, 151, 2, 59, 2, 0, 2, 152, 2, 153, 2, 154, 3, 0, 10, 2, 155, 2, 156, 2, 20, 3, 52, 2, 3, 53, 2, 3, 54, 2, 2, 157, -57, 3, 0, 4, 2, 158, -1, 2, 55, 2, 0, -1, 2, 16, 2, 0, 2, 56, -4, 2, 0, 0, 1065361407, 0, 16384, -9, 2, 16, 2, 56, 2, 0, 2, 133, -14, 2, 16, 2, 133, -6, 2, 16, 0, 81919, -6, 2, 8, 0, 3223273399, -7, 2, 159, 3, 0, 6, 2, 124, -1, 3, 0, 2, 0, 2063, -37, 2, 59, 2, 160, 2, 161, 2, 162, 2, 163, 2, 164, -138, 3, 0, 1335, -1, 3, 0, 136, 2, 8, 3, 0, 180, 2, 21, 3, 0, 233, 2, 165, 3, 0, 18, 2, 10, -77, 3, 0, 16, 2, 10, -47, 3, 0, 154, 2, 6, 3, 0, 264, 2, 31, -1244, 3, 0, 354, -26654], [4294967295, 4294967291, 4092460543, 4294828031, 4294967294, 134217726, 4294903807, 268435455, 2147483647, 1048575, 1073741823, 3892314111, 134217727, 1061158911, 4294910143, 4294901759, 4294901760, 262143, 536870911, 8388607, 4160749567, 4294918143, 65535, 67043328, 2281701374, 4294967264, 2097151, 131071, 4294902783, 4194303, 255, 67108863, 4294967039, 511, 524287, 63, 127, 3238002687, 4294549487, 4290772991, 33554431, 4294901888, 4286578687, 67043329, 4294770687, 67043583, 4294836223, 4294901775, 2047999, 67043343, 67051519, 2147483648, 4292870143, 4294934527, 4294966783, 4294959104, 16383, 32767, 67047423, 4294967279, 262083, 20511, 58720255, 493567, 1023, 603979775, 65536, 602799615, 805044223, 4294965206, 8191, 1031749119, 4294917631, 2134769663, 4286578493, 4282253311, 4294942719, 33540095, 4294905855, 15, 2868854591, 1608515583, 265232348, 534519807, 2147614720, 4294934528, 1060109444, 4093640016, 17376, 2139062143, 224, 4169138175, 4294909951, 4286578688, 4294967292, 4294965759, 4294836228, 4294966272, 4294967280, 32768, 8289918, 4294934399, 4294915071, 4294965375, 1602223615, 4294967259, 4294443008, 268369920, 4292804608, 4294967232, 486341884, 4294963199, 3087007615, 1073692671, 4128527, 4279238655, 4294902015, 4160684047, 4290246655, 469499899, 4294967231, 4294966591, 2445279231, 3670015, 31, 197631, 4294967288, 16777215, 4294705151, 3221208447, 4294902271, 4294549472, 4294921215, 4095, 4285526655, 4294966527, 1024, 4294705152, 4294966143, 64, 4294966719, 4292935679, 3774873592, 4194303999, 1877934080, 262655, 2555904, 4294902256, 536807423, 67043839, 3758096383, 3959414372, 3755993023, 2080374783, 4294835295, 4294967167, 4160749565, 4087, 8323075, 2147446655, 184024726, 2862017156, 1593309078, 268434431, 268434414, 4294901761]);
    ci = (t3) => (_e[(t3 >>> 5) + 0] >>> t3 & 31 & 1) !== 0;
    Je = (t3) => (_e[(t3 >>> 5) + 34816] >>> t3 & 31 & 1) !== 0;
    r = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1032, 0, 0, 2056, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8192, 0, 3, 0, 0, 8192, 0, 0, 0, 256, 0, 33024, 0, 0, 242, 242, 114, 114, 114, 114, 114, 114, 594, 594, 0, 0, 16384, 0, 16384, 0, 0, 67, 67, 67, 67, 67, 67, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 0, 1, 0, 0, 4099, 0, 71, 71, 71, 71, 71, 71, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 16384, 0, 16384, 0, 0];
    di = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
    Ue = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
    Xe = ["SingleLine", "MultiLine", "HTMLOpen", "HTMLClose", "HashbangComment"];
    ki = { 0: "Unexpected token", 30: "Unexpected token: '%0'", 1: "Octal escape sequences are not allowed in strict mode", 2: "Octal escape sequences are not allowed in template strings", 3: "\\8 and \\9 are not allowed in template strings", 4: "Private identifier #%0 is not defined", 5: "Illegal Unicode escape sequence", 6: "Invalid code point %0", 7: "Invalid hexadecimal escape sequence", 9: "Octal literals are not allowed in strict mode", 8: "Decimal integer literals with a leading zero are forbidden in strict mode", 10: "Expected number in radix %0", 153: "Invalid left-hand side assignment to a destructible right-hand side", 11: "Non-number found after exponent indicator", 12: "Invalid BigIntLiteral", 13: "No identifiers allowed directly after numeric literal", 14: "Escapes \\8 or \\9 are not syntactically valid escapes", 15: "Escapes \\8 or \\9 are not allowed in strict mode", 16: "Unterminated string literal", 17: "Unterminated template literal", 18: "Multiline comment was not closed properly", 19: "The identifier contained dynamic unicode escape that was not closed", 20: "Illegal character '%0'", 21: "Missing hexadecimal digits", 22: "Invalid implicit octal", 23: "Invalid line break in string literal", 24: "Only unicode escapes are legal in identifier names", 25: "Expected '%0'", 26: "Invalid left-hand side in assignment", 27: "Invalid left-hand side in async arrow", 28: 'Calls to super must be in the "constructor" method of a class expression or class declaration that has a superclass', 29: "Member access on super must be in a method", 31: "Await expression not allowed in formal parameter", 32: "Yield expression not allowed in formal parameter", 95: "Unexpected token: 'escaped keyword'", 33: "Unary expressions as the left operand of an exponentiation expression must be disambiguated with parentheses", 125: "Async functions can only be declared at the top level or inside a block", 34: "Unterminated regular expression", 35: "Unexpected regular expression flag", 36: "Duplicate regular expression flag '%0'", 37: "%0 functions must have exactly %1 argument%2", 38: "Setter function argument must not be a rest parameter", 39: "%0 declaration must have a name in this context", 40: "Function name may not contain any reserved words or be eval or arguments in strict mode", 41: "The rest operator is missing an argument", 42: "A getter cannot be a generator", 43: "A setter cannot be a generator", 44: "A computed property name must be followed by a colon or paren", 136: "Object literal keys that are strings or numbers must be a method or have a colon", 46: "Found `* async x(){}` but this should be `async * x(){}`", 45: "Getters and setters can not be generators", 47: "'%0' can not be generator method", 48: "No line break is allowed after '=>'", 49: "The left-hand side of the arrow can only be destructed through assignment", 50: "The binding declaration is not destructible", 51: "Async arrow can not be followed by new expression", 52: "Classes may not have a static property named 'prototype'", 53: "Class constructor may not be a %0", 54: "Duplicate constructor method in class", 55: "Invalid increment/decrement operand", 56: "Invalid use of `new` keyword on an increment/decrement expression", 57: "`=>` is an invalid assignment target", 58: "Rest element may not have a trailing comma", 59: "Missing initializer in %0 declaration", 60: "'for-%0' loop head declarations can not have an initializer", 61: "Invalid left-hand side in for-%0 loop: Must have a single binding", 62: "Invalid shorthand property initializer", 63: "Property name __proto__ appears more than once in object literal", 64: "Let is disallowed as a lexically bound name", 65: "Invalid use of '%0' inside new expression", 66: "Illegal 'use strict' directive in function with non-simple parameter list", 67: 'Identifier "let" disallowed as left-hand side expression in strict mode', 68: "Illegal continue statement", 69: "Illegal break statement", 70: "Cannot have `let[...]` as a var name in strict mode", 71: "Invalid destructuring assignment target", 72: "Rest parameter may not have a default initializer", 73: "The rest argument must the be last parameter", 74: "Invalid rest argument", 76: "In strict mode code, functions can only be declared at top level or inside a block", 77: "In non-strict mode code, functions can only be declared at top level, inside a block, or as the body of an if statement", 78: "Without web compatibility enabled functions can not be declared at top level, inside a block, or as the body of an if statement", 79: "Class declaration can't appear in single-statement context", 80: "Invalid left-hand side in for-%0", 81: "Invalid assignment in for-%0", 82: "for await (... of ...) is only valid in async functions and async generators", 83: "The first token after the template expression should be a continuation of the template", 85: "`let` declaration not allowed here and `let` cannot be a regular var name in strict mode", 84: "`let \n [` is a restricted production at the start of a statement", 86: "Catch clause requires exactly one parameter, not more (and no trailing comma)", 87: "Catch clause parameter does not support default values", 88: "Missing catch or finally after try", 89: "More than one default clause in switch statement", 90: "Illegal newline after throw", 91: "Strict mode code may not include a with statement", 92: "Illegal return statement", 93: "The left hand side of the for-header binding declaration is not destructible", 94: "new.target only allowed within functions or static blocks", 96: "'#' not followed by identifier", 102: "Invalid keyword", 101: "Can not use 'let' as a class name", 100: "'A lexical declaration can't define a 'let' binding", 99: "Can not use `let` as variable name in strict mode", 97: "'%0' may not be used as an identifier in this context", 98: "Await is only valid in async functions", 103: "The %0 keyword can only be used with the module goal", 104: "Unicode codepoint must not be greater than 0x10FFFF", 105: "%0 source must be string", 106: "Only a identifier or string can be used to indicate alias", 107: "Only '*' or '{...}' can be imported after default", 108: "'import defer' must be followed by a namespace import", 109: "'import source' must be followed by a default import", 110: "Trailing decorator may be followed by method", 111: "Decorators can't be used with a constructor", 112: "Can not use `await` as identifier in module or async func", 113: "Can not use `await` as identifier in module", 114: "HTML comments are only allowed with web compatibility (Annex B)", 115: "The identifier 'let' must not be in expression position in strict mode", 116: "Cannot assign to `eval` and `arguments` in strict mode", 117: "The left-hand side of a for-of loop may not start with 'let'", 118: "Block body arrows can not be immediately invoked without a group", 119: "Block body arrows can not be immediately accessed without a group", 120: "Unexpected strict mode reserved word", 121: "Unexpected eval or arguments in strict mode", 122: "Decorators must not be followed by a semicolon", 123: "Calling delete on expression not allowed in strict mode", 124: "Pattern can not have a tail", 126: "Can not have a `yield` expression on the left side of a ternary", 127: "An arrow function can not have a postfix update operator", 128: "Invalid object literal key character after generator star", 129: "Private fields can not be deleted", 131: "Classes may not have a field called constructor", 130: "Classes may not have a private element named constructor", 132: "A class field initializer or static block may not contain arguments", 133: "Generators can only be declared at the top level or inside a block", 134: "Async methods are a restricted production and cannot have a newline following it", 135: "Unexpected character after object literal property name", 137: "Invalid key token", 138: "Label '%0' has already been declared", 139: "Label '%0' does not denote an iteration statement", 140: "Undefined label '%0'", 141: "Trailing comma is disallowed inside import(...) arguments", 142: "Invalid binding in JSON import", 143: "import() requires exactly one argument", 144: "Cannot use new with import(...)", 145: "... is not allowed in import()", 146: "Expected '=>'", 147: "Duplicate binding '%0'", 148: "Duplicate private identifier #%0", 149: "Cannot export a duplicate name '%0'", 152: "Duplicate %0 for-binding", 150: "Exported binding '%0' needs to refer to a top-level declared variable", 151: "Unexpected private field", 155: "Numeric separators are not allowed at the end of numeric literals", 154: "Only one underscore is allowed as numeric separator", 156: "JSX value should be either an expression or a quoted JSX text", 157: "Expected corresponding JSX closing tag for %0", 158: "Adjacent JSX elements must be wrapped in an enclosing tag", 159: "JSX attributes must only be assigned a non-empty 'expression'", 160: "'%0' has already been declared", 161: "'%0' shadowed a catch clause binding", 162: "Dot property must be an identifier", 163: "Encountered invalid input after spread/rest argument", 164: "Catch without try", 165: "Finally without try", 166: "Expected corresponding closing tag for JSX fragment", 167: "Coalescing and logical operators used together in the same expression must be disambiguated with parentheses", 168: "Invalid tagged template on optional chain", 169: "Invalid optional chain from super property", 170: "Invalid optional chain from new expression", 171: 'Cannot use "import.meta" outside a module', 172: "Leading decorators must be attached to a class declaration", 173: "An export name cannot include a lone surrogate", 174: "A string literal cannot be used as an exported binding without `from`", 175: "Private fields can't be accessed on super", 176: "The only valid meta property for import is 'import.meta'", 177: "'import.meta' must not contain escaped characters", 178: 'cannot use "await" as identifier inside an async function', 179: 'cannot use "await" in static blocks', 180: "Unexpected token `}`. Did you mean `&rbrace;` or `{'}'}`?", 181: "Unexpected token `>`. Did you mean `&gt;` or `{'>'}`?" };
    P = class extends SyntaxError {
      start;
      end;
      range;
      loc;
      description;
      constructor(e, i, n, ...o) {
        let l = Y(0, ki[n], /%(\d+)/g, (f, c) => o[c]), u = "[" + e.line + ":" + e.column + "-" + i.line + ":" + i.column + "]: " + l;
        super(u), this.start = e.index, this.end = i.index, this.range = [e.index, i.index], this.loc = { start: { line: e.line, column: e.column }, end: { line: i.line, column: i.column } }, this.description = l;
      }
    };
    B = ["end of source", "identifier", "number", "string", "regular expression", "false", "true", "null", "template continuation", "template tail", "=>", "(", "{", ".", "...", "}", ")", ";", ",", "[", "]", ":", "?", "'", '"', "++", "--", "=", "<<=", ">>=", ">>>=", "**=", "+=", "-=", "*=", "/=", "%=", "^=", "|=", "&=", "||=", "&&=", "??=", "typeof", "delete", "void", "!", "~", "+", "-", "in", "instanceof", "*", "%", "/", "**", "&&", "||", "===", "!==", "==", "!=", "<=", ">=", "<", ">", "<<", ">>", ">>>", "&", "|", "^", "var", "let", "const", "break", "case", "catch", "class", "continue", "debugger", "default", "do", "else", "export", "extends", "finally", "for", "function", "if", "import", "new", "return", "super", "switch", "this", "throw", "try", "while", "with", "implements", "interface", "package", "private", "protected", "public", "static", "yield", "as", "async", "await", "constructor", "get", "set", "accessor", "from", "of", "using", "enum", "eval", "arguments", "escaped keyword", "escaped future reserved keyword", "reserved if strict", "#", "BigIntLiteral", "??", "?.", "WhiteSpace", "Illegal", "LineTerminator", "PrivateField", "Template", "@", "target", "meta", "LineFeed", "Escaped", "JSXText"];
    fe = /* @__PURE__ */ new Map([["this", 86111], ["function", 86104], ["if", 20569], ["return", 20572], ["var", 86088], ["else", 20563], ["for", 20567], ["new", 86107], ["in", 8673330], ["typeof", 16863275], ["while", 20578], ["case", 20556], ["break", 20555], ["try", 20577], ["catch", 20557], ["delete", 16863276], ["throw", 86112], ["switch", 86110], ["continue", 20559], ["default", 20561], ["instanceof", 8411187], ["do", 20562], ["void", 16863277], ["finally", 20566], ["async", 209005], ["await", 209006], ["class", 86094], ["const", 86090], ["constructor", 209007], ["debugger", 20560], ["export", 20564], ["extends", 20565], ["false", 86021], ["from", 209011], ["get", 209008], ["implements", 36964], ["import", 86106], ["interface", 36965], ["let", 241737], ["null", 86023], ["of", 471156], ["using", 209013], ["package", 36966], ["private", 36967], ["protected", 36968], ["public", 36969], ["set", 209009], ["static", 36970], ["super", 86109], ["true", 86022], ["with", 20579], ["yield", 241771], ["enum", 86134], ["eval", 537079927], ["as", 77932], ["arguments", 537079928], ["target", 209030], ["meta", 209031], ["accessor", 209010]]);
    je = [...fe.keys()].map((t3) => t3.length);
    qe = Math.min(...je);
    We = Math.max(...je);
    (function(t3) {
      t3[t3.Empty = 0] = "Empty", t3[t3.Escape = 1] = "Escape", t3[t3.Class = 2] = "Class";
    })(tt || (tt = {}));
    (function(t3) {
      t3[t3.Empty = 0] = "Empty", t3[t3.IgnoreCase = 1] = "IgnoreCase", t3[t3.Global = 2] = "Global", t3[t3.Multiline = 4] = "Multiline", t3[t3.Unicode = 16] = "Unicode", t3[t3.Sticky = 8] = "Sticky", t3[t3.DotAll = 32] = "DotAll", t3[t3.Indices = 64] = "Indices", t3[t3.UnicodeSets = 128] = "UnicodeSets";
    })(F || (F = {}));
    Ai = [129, 129, 129, 129, 129, 129, 129, 129, 129, 128, 136, 128, 128, 130, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 129, 128, 16842798, 134283267, 131, 208897, 8391477, 8390213, 134283267, 67174411, 16, 8391476, 25233968, 18, 25233969, 67108877, 8457014, 134283266, 134283266, 134283266, 134283266, 134283266, 134283266, 134283266, 134283266, 134283266, 134283266, 21, 1074790417, 8456256, 1077936155, 8390721, 22, 133, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 208897, 69271571, 137, 20, 8389959, 208897, 132, 4096, 4096, 4096, 4096, 4096, 4096, 4096, 208897, 4096, 208897, 208897, 4096, 208897, 4096, 208897, 4096, 208897, 4096, 4096, 4096, 208897, 4096, 4096, 208897, 4096, 4096, 2162700, 8389702, 1074790415, 16842799, 129];
    Pi = 7;
    Gt = class {
      parser;
      parent;
      refs = /* @__PURE__ */ Object.create(null);
      privateIdentifiers = /* @__PURE__ */ new Map();
      constructor(e, i) {
        this.parser = e, this.parent = i;
      }
      addPrivateIdentifier(e, i) {
        let { privateIdentifiers: n } = this, o = i & 800;
        o & 768 || (o |= 768);
        let l = n.get(e);
        this.hasPrivateIdentifier(e) && ((l & 32) !== (o & 32) || l & o & 768) && this.parser.report(148, e), n.set(e, this.hasPrivateIdentifier(e) ? l | o : o);
      }
      addPrivateIdentifierRef(e) {
        var i;
        (i = this.refs)[e] ?? (i[e] = []), this.refs[e].push(this.parser.tokenStart);
      }
      validatePrivateIdentifierRefs() {
        var e;
        for (let i in this.refs) if (!this.hasPrivateIdentifier(i)) if (this.parent) ((e = this.parent.refs)[i] ?? (e[i] = [])).push(...this.refs[i]);
        else {
          let { index: n, line: o, column: l } = this.refs[i][0];
          throw new P({ index: n, line: o, column: l }, { index: n + i.length, line: o, column: l + i.length }, 4, i);
        }
      }
      hasPrivateIdentifier(e) {
        return this.privateIdentifiers.has(e);
      }
    };
    xt = class t {
      parser;
      type;
      parent;
      scopeError;
      variableBindings = /* @__PURE__ */ new Map();
      constructor(e, i = 2, n) {
        this.parser = e, this.type = i, this.parent = n;
      }
      createChildScope(e) {
        return new t(this.parser, e, this);
      }
      addVarOrBlock(e, i, n, o, l, u) {
        n & 4 ? this.addVarName(e, i, n, o, l) : this.addBlockName(e, i, n, o, l, u), u & 64 && this.parser.declareUnboundVariable(i);
      }
      addVarName(e, i, n, o, l) {
        let { parser: u } = this, f = this;
        for (; f && (f.type & 128) === 0; ) {
          let { variableBindings: c } = f, m = c.get(i);
          if (m && m & 248 && !(u.options.webcompat && (e & 1) === 0 && (n & 128 && m & 68 || m & 128 && n & 68))) throw new P(o, l, 147, i);
          if (f === this && m && m & 1 && n & 1 && f.recordScopeError(147, o, l, i), m && (m & 256 || m & 512 && !u.options.webcompat)) throw new P(o, l, 147, i);
          f.variableBindings.set(i, n), f = f.parent;
        }
      }
      hasVariable(e) {
        return this.variableBindings.has(e);
      }
      addBlockName(e, i, n, o, l, u = 0) {
        let { parser: f } = this, c = this.variableBindings.get(i);
        if (c && (c & 2) === 0) {
          if (n & 1) this.recordScopeError(147, o, l, i);
          else if (!(f.options.webcompat && (e & 1) === 0 && u & 2 && c === 64 && n === 64)) throw new P(o, l, 147, i);
        }
        if (this.type & 64 && this.parent?.hasVariable(i) && (this.parent.variableBindings.get(i) & 2) === 0) throw new P(o, l, 147, i);
        if (this.type & 512 && c && (c & 2) === 0 && n & 1 && this.recordScopeError(147, o, l, i), this.type & 32 && this.parent.variableBindings.get(i) & 768) throw new P(o, l, 161, i);
        this.variableBindings.set(i, n);
      }
      recordScopeError(e, i, n, ...o) {
        this.scopeError ?? (this.scopeError = { type: e, params: o, start: i, end: n });
      }
      reportScopeError() {
        let { scopeError: e } = this;
        if (e) throw new P(e.start, e.end, e.type, ...e.params);
      }
    };
    pt = class {
      source;
      lastOnToken = null;
      options;
      token = 1048576;
      flags = 0;
      features = 0;
      index = 0;
      line = 1;
      column = 0;
      startIndex = 0;
      end = 0;
      tokenIndex = 0;
      startColumn = 0;
      tokenColumn = 0;
      tokenLine = 1;
      startLine = 1;
      tokenValue = "";
      tokenRaw = "";
      tokenRegExp = void 0;
      currentChar = 0;
      exportedNames = /* @__PURE__ */ new Set();
      exportedBindings = /* @__PURE__ */ new Set();
      assignable = 0;
      destructible = 0;
      strictReservedRange = null;
      firstAwaitLocation = null;
      firstYieldLocation = null;
      leadingDecorators = { decorators: [] };
      constructor(e, i = {}) {
        this.source = e, this.end = e.length, this.currentChar = e.charCodeAt(0), this.options = Bi(i), this.features = this.options.features, Array.isArray(this.options.onComment) && (this.options.onComment = ri(this.options.onComment, this.options)), Array.isArray(this.options.onToken) && (this.options.onToken = Mi(this.options.onToken, this.options));
      }
      getToken() {
        return this.token;
      }
      setToken(e, i = false) {
        this.token = e;
        let { onToken: n } = this.options;
        if (n) if (e !== 1048576) {
          let o = { start: { line: this.tokenLine, column: this.tokenColumn }, end: { line: this.line, column: this.column } };
          !i && this.lastOnToken && n(...this.lastOnToken), this.lastOnToken = [mi(e), this.tokenIndex, this.index, o];
        } else this.lastOnToken && (n(...this.lastOnToken), this.lastOnToken = null);
        return e;
      }
      get tokenStart() {
        return { index: this.tokenIndex, line: this.tokenLine, column: this.tokenColumn };
      }
      get startPosition() {
        return { index: this.startIndex, line: this.startLine, column: this.startColumn };
      }
      get currentLocation() {
        return { index: this.index, line: this.line, column: this.column };
      }
      finishNode(e, i, n) {
        let { ranges: o } = this.options;
        if (o) {
          let l = n ? n.index : this.startIndex;
          o.start && (e.start = i.index), o.end && (e.end = l), o.range && (e.range = [i.index, l]);
        }
        return this.options.loc && (e.loc = { start: { line: i.line, column: i.column }, end: n ? { line: n.line, column: n.column } : { line: this.startLine, column: this.startColumn } }, this.options.source && (e.loc.source = this.options.source)), e;
      }
      addBindingToExports(e) {
        this.exportedBindings.add(e);
      }
      declareUnboundVariable(e) {
        let { exportedNames: i } = this;
        i.has(e) && this.report(149, e), i.add(e);
      }
      report(e, ...i) {
        throw new P(this.tokenStart, this.currentLocation, e, ...i);
      }
      createScopeIfLexical(e, i) {
        if (this.options.lexical) return this.createScope(e, i);
      }
      createScope(e, i) {
        return new xt(this, e, i);
      }
      createPrivateScopeIfLexical(e) {
        if (this.options.lexical) return new Gt(this, e);
      }
      cloneIdentifier(e) {
        return Be(e);
      }
      cloneStringLiteral(e) {
        return Be(e);
      }
    };
    ({ version: J1 } = fi);
    Tn = Ho;
    Yo = Array.prototype.findLast ?? function(t3) {
      for (let e = this.length - 1; e >= 0; e--) {
        let i = this[e];
        if (t3(i, e, this)) return i;
      }
    };
    zo = p("findLast", function() {
      if (Array.isArray(this)) return Yo;
    });
    bn = zo;
    Yt = /* @__PURE__ */ Symbol.for("comments");
    Qo = p("at", function() {
      if (Array.isArray(this) || typeof this == "string") return $o;
    });
    En = Qo;
    Q1 = I(["ClassDeclaration", "StructDeclaration", "FunctionDeclaration", "TSDeclareFunction", "TSInterfaceDeclaration", "TSEnumDeclaration", "ComponentDeclaration", "HookDeclaration", "EnumDeclaration", "DeclareFunction", "DeclareClass", "DeclareComponent", "DeclareHook"]);
    Zo = I(["ClassDeclaration", "StructDeclaration", "FunctionDeclaration", "TSInterfaceDeclaration", "TSEnumDeclaration", "TSModuleDeclaration", "ComponentDeclaration", "HookDeclaration", "EnumDeclaration", "InterfaceDeclaration", "DeclareClass", "DeclareEnum", "DeclareInterface"]);
    Cn = (t3) => t3.declaration && Zo(t3.declaration);
    G1 = I(["TSAsExpression", "TSSatisfiesExpression", "AsExpression", "AsConstExpression", "SatisfiesExpression"]);
    x1 = I(["SatisfiesExpression", "TSSatisfiesExpression"]);
    p1 = I(["TSUnionType", "UnionTypeAnnotation"]);
    t2 = I(["TSIntersectionType", "IntersectionTypeAnnotation"]);
    e2 = I(["TupleTypeAnnotation", "TSTupleType"]);
    n2 = I(["TSConditionalType", "ConditionalTypeAnnotation"]);
    i2 = I(["TSTemplateLiteralType", "TemplateLiteralTypeAnnotation"]);
    o2 = I(["TSImportType", "ImportType"]);
    l2 = I(["TSExternalModuleReference", "ExternalModuleReference"]);
    u2 = I(["TSTypeAliasDeclaration", "TypeAlias"]);
    f2 = I(["ReturnStatement", "ThrowStatement"]);
    c2 = I(["ReturnStatement", "ThrowStatement", "YieldExpression", "UnaryExpression"]);
    wn = I(["ExportDefaultDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration", "DeclareExportDeclaration", "DeclareExportAllDeclaration"]);
    d2 = I(["TSExportAssignment", "ExportAssignment"]);
    s2 = I(["AbstractMethodDefinition", "TSAbstractMethodDefinition"]);
    m2 = I(["AbstractPropertyDefinition", "TSAbstractPropertyDefinition"]);
    Ce = ["ClassProperty", "PropertyDefinition", "ClassPrivateProperty", "ClassAccessorProperty", "AccessorProperty", "AbstractPropertyDefinition", "TSAbstractPropertyDefinition", "TSAbstractAccessorProperty"];
    g2 = I(Ce);
    a2 = I(["TSParameterProperty", "ParameterProperty"]);
    k2 = I(["TSNonNullExpression", "NonNullExpression"]);
    h2 = I(["ArrayExpression"]);
    T2 = I(["ObjectExpression"]);
    y2 = I(["Literal", "BooleanLiteral", "BigIntLiteral", "DirectiveLiteral", "NullLiteral", "NumericLiteral", "RegExpLiteral", "StringLiteral"]);
    b2 = I(["ObjectTypeAnnotation", "TSTypeLiteral", "TSMappedType"]);
    E2 = I(["FunctionExpression", "ArrowFunctionExpression"]);
    C2 = I(["JSXElement", "JSXFragment"]);
    w2 = I(["BinaryExpression", "LogicalExpression", "NGPipeExpression"]);
    S2 = I(["CallExpression", "OptionalCallExpression"]);
    A2 = I(["MemberExpression", "OptionalMemberExpression"]);
    I2 = I(["CallExpression", "OptionalCallExpression", "NewExpression"]);
    N2 = I(["CallExpression", "OptionalCallExpression", "NewExpression", "ImportExpression"]);
    D2 = I(["ChainExpression", "TSNonNullExpression", "NonNullExpression"]);
    L2 = I(["TSArrayType", "ArrayTypeAnnotation"]);
    P2 = I(["TSTypeParameterInstantiation", "TypeParameterInstantiation"]);
    O2 = I(["TSTypeAnnotation", "TypeAnnotation"]);
    B2 = I(["TSModuleDeclaration", "DeclareModule", "DeclareNamespace"]);
    r2 = I(["TSConstructorType", "ConstructorTypeAnnotation"]);
    M2 = I(["ClassDeclaration", "ClassExpression"]);
    R2 = I(["ImportNamespaceSpecifier", "ExportNamespaceSpecifier"]);
    V2 = I(["TSEnumDeclaration", "EnumDeclaration", "DeclareEnum"]);
    F2 = I(["TSEnumBody", "EnumBody"]);
    vo = 5;
    Go = 8;
    xo = 8;
    Sn = (t3) => (e) => e.label ? U(e.label) : J(e) + t3;
    po = (t3) => t3.__contentEnd ?? Tt(t3);
    An = ["ExpressionStatement", "Directive", "ImportDeclaration", "ExportDefaultDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration", "ReturnStatement", "ThrowStatement", "DoWhileStatement", ...Ce];
    t1 = I(An);
    e1 = new Map([["BreakStatement", Sn(vo)], ["ContinueStatement", Sn(Go)], ["DebuggerStatement", (t3) => J(t3) + xo], ["VariableDeclaration", (t3) => U(En(0, t3.declarations, -1))], ...An.map((t3) => [t3, po])]);
    we = (t3) => t1(t3) && !(wn(t3) && Cn(t3));
    yt = I(["Block", "CommentBlock", "MultiLine"]);
    In = I(["Line", "CommentLine", "SingleLine", "HashbangComment", "HTMLOpen", "HTMLClose", "Hashbang", "InterpreterDirective"]);
    n1 = /* @__PURE__ */ new WeakMap();
    Dn = i1;
    l1 = /* @__PURE__ */ new WeakMap();
    Pn = /* @__PURE__ */ new WeakMap();
    rn = c1;
    Lt = null;
    d1 = 10;
    for (let t3 = 0; t3 <= d1; t3++) Pt();
    Mn = s1;
    g = [["elements"], ["left", "right"], ["value"], ["directives", "body"], ["label"], ["callee", "typeArguments", "arguments"], ["test", "consequent", "alternate"], ["body", "test"], ["expression"], ["left", "right", "body"], ["id", "typeParameters", "params", "predicate", "returnType", "body"], ["object", "property"], ["properties"], ["decorators", "key", "typeParameters", "params", "returnType", "body"], ["decorators", "key", "value"], ["argument"], ["expressions"], ["id", "init"], ["body"], ["decorators", "id", "typeParameters", "superClass", "superTypeArguments", "mixins", "implements", "body"], ["declaration", "specifiers", "source", "attributes"], ["decorators", "variance", "key", "typeAnnotation", "value"], ["id"], ["key", "value"], ["elementType"], ["id", "typeArguments"], ["id", "typeParameters", "extends", "body"], ["id", "body"], ["typeAnnotation"], ["id", "typeParameters", "right"], ["name", "typeAnnotation"], ["types"], ["qualification", "id"], ["elementTypes"], ["expression", "typeAnnotation"], ["params"], ["members"], ["objectType", "indexType"], ["decorators", "key", "typeAnnotation", "value"], ["id", "typeParameters", "params", "returnType", "body"], ["key", "typeParameters", "params", "returnType"], ["typeParameters", "params", "returnType"], ["parameterName", "typeAnnotation"], ["checkType", "extendsType", "trueType", "falseType"], ["typeParameter"], ["quasis", "types"], ["literal"], ["expression", "typeArguments"], ["id", "moduleReference"], ["decorators", "key", "typeAnnotation"], ["params", "returnType", "rest", "typeParameters"], ["argument", "cases"], ["pattern", "body", "guard"], ["properties", "rest"], ["node"]];
    Rn = { ArrayExpression: g[0], AssignmentExpression: g[1], BinaryExpression: g[1], InterpreterDirective: [], Directive: g[2], DirectiveLiteral: [], BlockStatement: g[3], BreakStatement: g[4], CallExpression: g[5], CatchClause: ["param", "body"], ConditionalExpression: g[6], ContinueStatement: g[4], DebuggerStatement: [], DoWhileStatement: g[7], EmptyStatement: [], ExpressionStatement: g[8], File: ["program"], ForInStatement: g[9], ForStatement: ["init", "test", "update", "body"], FunctionDeclaration: g[10], FunctionExpression: g[10], Identifier: ["typeAnnotation", "decorators"], IfStatement: g[6], LabeledStatement: ["label", "body"], StringLiteral: [], NumericLiteral: [], NullLiteral: [], BooleanLiteral: [], RegExpLiteral: [], LogicalExpression: g[1], MemberExpression: g[11], NewExpression: g[5], Program: g[3], ObjectExpression: g[12], ObjectMethod: g[13], ObjectProperty: g[14], RestElement: ["argument", "typeAnnotation", "decorators"], ReturnStatement: g[15], SequenceExpression: g[16], ParenthesizedExpression: g[8], SwitchCase: ["test", "consequent"], SwitchStatement: ["discriminant", "cases"], ThisExpression: [], ThrowStatement: g[15], TryStatement: ["block", "handler", "finalizer"], UnaryExpression: g[15], UpdateExpression: g[15], VariableDeclaration: ["declarations"], VariableDeclarator: g[17], WhileStatement: g[7], WithStatement: ["object", "body"], AssignmentPattern: ["left", "right", "decorators", "typeAnnotation"], ArrayPattern: ["elements", "typeAnnotation", "decorators"], ArrowFunctionExpression: ["typeParameters", "params", "predicate", "returnType", "body"], ClassBody: g[18], ClassExpression: g[19], ClassDeclaration: g[19], ExportAllDeclaration: ["source", "attributes", "exported"], ExportDefaultDeclaration: ["declaration"], ExportNamedDeclaration: g[20], ExportSpecifier: ["local", "exported"], ForOfStatement: g[9], ImportDeclaration: ["specifiers", "source", "attributes"], ImportDefaultSpecifier: ["local"], ImportNamespaceSpecifier: ["exportsFilter", "local"], ImportSpecifier: ["imported", "local"], MetaProperty: ["meta", "property"], ClassMethod: g[13], ObjectPattern: ["decorators", "properties", "typeAnnotation"], SpreadElement: g[15], Super: [], TaggedTemplateExpression: ["tag", "typeArguments", "quasi"], TemplateElement: [], TemplateLiteral: ["quasis", "expressions"], YieldExpression: g[15], AwaitExpression: g[15], ImportExpression: ["source", "options"], BigIntLiteral: [], ExportNamespaceSpecifier: ["exportsFilter", "exported"], OptionalMemberExpression: g[11], OptionalCallExpression: g[5], ClassProperty: g[21], ClassPrivateProperty: g[21], ClassPrivateMethod: g[13], PrivateName: g[22], StaticBlock: g[18], ImportAttribute: g[23], AnyTypeAnnotation: [], ArrayTypeAnnotation: g[24], BooleanTypeAnnotation: [], BooleanLiteralTypeAnnotation: [], NullLiteralTypeAnnotation: [], ClassImplements: g[25], DeclareClass: ["id", "typeParameters", "extends", "mixins", "implements", "body"], DeclareFunction: ["id", "predicate", "typeAnnotation"], DeclareInterface: g[26], DeclareModule: g[27], DeclareModuleExports: g[28], DeclareTypeAlias: g[29], DeclareOpaqueType: ["id", "typeParameters", "supertype", "lowerBound", "upperBound"], DeclareVariable: ["id", "declarations"], DeclareExportDeclaration: g[20], DeclareExportAllDeclaration: ["source", "attributes"], DeclaredPredicate: g[2], ExistsTypeAnnotation: [], FunctionTypeAnnotation: ["typeParameters", "this", "params", "rest", "returnType"], FunctionTypeParam: g[30], GenericTypeAnnotation: g[25], InferredPredicate: [], InterfaceExtends: g[25], InterfaceDeclaration: g[26], InterfaceTypeAnnotation: ["extends", "body"], IntersectionTypeAnnotation: g[31], MixedTypeAnnotation: [], EmptyTypeAnnotation: [], NullableTypeAnnotation: g[28], NumberLiteralTypeAnnotation: [], BigIntLiteralTypeAnnotation: [], NumberTypeAnnotation: [], ObjectTypeAnnotation: ["properties", "indexers", "callProperties", "internalSlots"], ObjectTypeInternalSlot: ["id", "value"], ObjectTypeCallProperty: g[2], ObjectTypeIndexer: ["variance", "id", "key", "value"], ObjectTypeProperty: ["key", "value", "variance", "init"], ObjectTypeSpreadProperty: g[15], OpaqueType: ["id", "typeParameters", "supertype", "impltype", "lowerBound", "upperBound"], QualifiedTypeIdentifier: g[32], StringLiteralTypeAnnotation: [], StringTypeAnnotation: [], SymbolTypeAnnotation: [], ThisTypeAnnotation: [], TupleTypeAnnotation: g[33], TypeofTypeAnnotation: ["argument", "typeArguments"], TypeAlias: g[29], TypeAnnotation: g[28], TypeCastExpression: g[34], TypeParameter: ["bound", "default", "variance"], TypeParameterDeclaration: g[35], TypeParameterInstantiation: g[35], UnionTypeAnnotation: g[31], Variance: [], VoidTypeAnnotation: [], EnumDeclaration: g[27], EnumBooleanBody: g[36], EnumNumberBody: g[36], EnumStringBody: g[36], EnumSymbolBody: g[36], EnumBooleanMember: g[17], EnumNumberMember: g[17], EnumStringMember: g[17], EnumDefaultedMember: g[22], IndexedAccessType: g[37], OptionalIndexedAccessType: g[37], JSXAttribute: ["name", "value"], JSXClosingElement: ["name"], JSXElement: ["openingElement", "children", "closingElement"], JSXEmptyExpression: [], JSXExpressionContainer: g[8], JSXSpreadChild: g[8], JSXIdentifier: [], JSXMemberExpression: g[11], JSXNamespacedName: ["namespace", "name"], JSXOpeningElement: ["name", "typeArguments", "attributes"], JSXSpreadAttribute: g[15], JSXText: [], JSXFragment: ["openingFragment", "children", "closingFragment"], JSXOpeningFragment: [], JSXClosingFragment: [], Placeholder: [], V8IntrinsicIdentifier: [], ArgumentPlaceholder: [], BindExpression: ["object", "callee"], ClassAccessorProperty: g[38], Decorator: g[8], DoExpression: g[18], ExportDefaultSpecifier: ["exported"], ModuleExpression: g[18], TopicReference: [], VoidPattern: [], StructDeclaration: ["id", "superClass", "body"], StructBody: g[18], TSParameterProperty: ["decorators", "parameter"], TSDeclareFunction: g[39], TSDeclareMethod: g[40], TSQualifiedName: g[1], TSCallSignatureDeclaration: g[41], TSConstructSignatureDeclaration: g[41], TSPropertySignature: ["key", "typeAnnotation"], TSMethodSignature: g[40], TSIndexSignature: ["parameters", "typeAnnotation"], TSAnyKeyword: [], TSBooleanKeyword: [], TSBigIntKeyword: [], TSIntrinsicKeyword: [], TSNeverKeyword: [], TSNullKeyword: [], TSNumberKeyword: [], TSObjectKeyword: [], TSStringKeyword: [], TSSymbolKeyword: [], TSUndefinedKeyword: [], TSUnknownKeyword: [], TSVoidKeyword: [], TSThisType: [], TSFunctionType: g[41], TSConstructorType: g[41], TSTypeReference: ["typeName", "typeArguments"], TSTypePredicate: g[42], TSTypeQuery: ["exprName", "typeArguments"], TSTypeLiteral: g[36], TSArrayType: g[24], TSTupleType: g[33], TSOptionalType: g[28], TSRestType: g[28], TSNamedTupleMember: ["label", "elementType"], TSUnionType: g[31], TSIntersectionType: g[31], TSConditionalType: g[43], TSInferType: g[44], TSParenthesizedType: g[28], TSTypeOperator: g[28], TSIndexedAccessType: g[37], TSMappedType: ["key", "constraint", "nameType", "typeAnnotation"], TSTemplateLiteralType: g[45], TSLiteralType: g[46], TSClassImplements: g[47], TSInterfaceHeritage: g[47], TSInterfaceDeclaration: g[26], TSInterfaceBody: g[18], TSTypeAliasDeclaration: ["id", "typeParameters", "typeAnnotation"], TSInstantiationExpression: g[47], TSAsExpression: g[34], TSSatisfiesExpression: g[34], TSTypeAssertion: g[34], TSEnumBody: g[36], TSEnumDeclaration: g[27], TSEnumMember: ["id", "initializer"], TSModuleDeclaration: g[27], TSModuleBlock: g[18], TSImportType: ["source", "options", "qualifier", "typeArguments"], TSImportEqualsDeclaration: g[48], TSExternalModuleReference: g[8], TSNonNullExpression: g[8], TSExportAssignment: g[8], TSNamespaceExportDeclaration: g[22], TSTypeAnnotation: g[28], TSTypeParameterInstantiation: g[35], TSTypeParameterDeclaration: g[35], TSTypeParameter: ["name", "constraint", "default"], ChainExpression: g[8], Literal: [], MethodDefinition: g[14], PrivateIdentifier: [], Property: g[23], PropertyDefinition: g[21], AccessorProperty: g[38], TSAbstractAccessorProperty: g[49], TSAbstractKeyword: [], TSAbstractMethodDefinition: g[23], TSAbstractPropertyDefinition: g[49], TSAsyncKeyword: [], TSDeclareKeyword: [], TSEmptyBodyFunctionExpression: ["id", "typeParameters", "params", "returnType"], TSExportKeyword: [], TSPrivateKeyword: [], TSProtectedKeyword: [], TSPublicKeyword: [], TSReadonlyKeyword: [], TSStaticKeyword: [], AbstractMethodDefinition: g[23], AbstractPropertyDefinition: ["key", "value", "typeAnnotation", "variance"], AsConstExpression: g[8], AsExpression: g[34], BigIntTypeAnnotation: [], ComponentDeclaration: ["id", "params", "body", "typeParameters", "rendersType"], ComponentParameter: ["name", "local"], ComponentTypeAnnotation: ["params", "rest", "typeParameters", "rendersType"], ComponentTypeParameter: g[30], ConditionalTypeAnnotation: g[43], ConstructorTypeAnnotation: g[50], DeclareClassExtendsCall: ["callee", "argument"], DeclareComponent: ["id", "params", "rest", "typeParameters", "rendersType"], DeclareEnum: g[27], DeclareHook: g[22], DeclareNamespace: g[27], EnumBigIntMember: g[17], EnumBody: g[36], ExportAssignment: g[8], ExternalModuleReference: g[8], HookDeclaration: g[39], HookTypeAnnotation: g[50], ImportEqualsDeclaration: g[48], ImportType: ["source"], InferTypeAnnotation: g[44], KeyofTypeAnnotation: g[15], MatchArrayPattern: ["elements", "rest"], MatchAsPattern: ["pattern", "target"], MatchBindingPattern: g[22], MatchExpression: g[51], MatchExpressionCase: g[52], MatchIdentifierPattern: g[22], MatchInstanceObjectPattern: g[53], MatchInstancePattern: ["targetConstructor", "properties"], MatchLiteralPattern: g[46], MatchMemberPattern: ["base", "property"], MatchObjectPattern: g[53], MatchObjectPatternProperty: ["key", "pattern"], MatchOrPattern: ["patterns"], MatchRestPattern: g[15], MatchStatement: g[51], MatchStatementCase: g[52], MatchUnaryPattern: g[15], MatchWildcardPattern: [], NamespaceExportDeclaration: g[22], NeverTypeAnnotation: [], NonNullExpression: g[8], ObjectTypeMappedTypeProperty: ["keyTparam", "propType", "sourceType", "nameType", "variance"], ObjectTypePrivateField: ["key"], ParameterProperty: g[21], QualifiedTypeofIdentifier: g[32], RecordDeclaration: ["id", "typeParameters", "implements", "body"], RecordDeclarationBody: g[0], RecordDeclarationImplements: g[25], RecordDeclarationProperty: ["key", "typeAnnotation", "defaultValue"], RecordDeclarationStaticProperty: ["key", "typeAnnotation", "value"], RecordExpression: ["recordConstructor", "typeArguments", "properties"], RecordExpressionProperties: g[12], SatisfiesExpression: g[34], TemplateLiteralTypeAnnotation: g[45], TupleTypeElement: g[24], TupleTypeLabeledElement: ["label", "elementType", "variance"], TupleTypeSpreadElement: ["label", "typeAnnotation"], TypeOperator: g[28], TypePredicate: g[42], UndefinedTypeAnnotation: [], UnknownTypeAnnotation: [], NGChainedExpression: g[16], NGEmptyExpression: [], NGPipeExpression: ["left", "right", "arguments"], NGMicrosyntax: g[18], NGMicrosyntaxAs: ["key", "alias"], NGMicrosyntaxExpression: ["expression", "alias"], NGMicrosyntaxKey: [], NGMicrosyntaxKeyedExpression: ["key", "expression"], NGMicrosyntaxLet: g[23], NGRoot: g[54], JsExpressionRoot: g[54], JsonRoot: g[54], TSJSDocAllType: [], TSJSDocUnknownType: [], TSJSDocNullableType: g[28], TSJSDocNonNullableType: g[28], EnumBigIntBody: g[36] };
    m1 = Mn(Rn);
    Vn = m1;
    Fn = zt;
    _0 = I(["RegExpLiteral", "BigIntLiteral", "NumericLiteral", "StringLiteral", "DirectiveLiteral", "Literal", "JSXText", "TemplateElement", "StringLiteralTypeAnnotation", "NumberLiteralTypeAnnotation", "BigIntLiteralTypeAnnotation"]);
    Jn = g1;
    k1 = Object.hasOwn ?? Function.prototype.call.bind(Object.prototype.hasOwnProperty);
    Ne = k1;
    h1 = /\*\/$/;
    T1 = /^\/\*\*?/;
    y1 = /^\s*(\/\*\*?(.|\r?\n)*?\*\/)/;
    b1 = /(^|\s+)\/\/([^\n\r]*)/g;
    Un = /^(\r?\n)+/;
    E1 = /(?:^|\r?\n) *(@[^\n\r]*?) *\r?\n *(?![^\n\r@]*\/\/[^]*)([^\s@][^\n\r@]+?) *\r?\n/g;
    Xn = /(?:^|\r?\n) *@(\S+) *([^\n\r]*)/g;
    C1 = /(\r?\n|^) *\* ?/g;
    w1 = [];
    Wn = ["noformat", "noprettier"];
    Kn = ["format", "prettier"];
    Hn = S1;
    Qn = A1;
    Zn = "module";
    vn = "commonjs";
    Gn = [Zn, vn];
    I1 = { next: true, ranges: true, webcompat: true, loc: false, raw: true, directives: true, impliedStrict: false, preserveParens: true, lexical: false, jsx: true, validateRegex: false };
    P1 = Qn(L1);
  }
});
init_meriyah();
export {
  pn as default,
  De as parsers
};
