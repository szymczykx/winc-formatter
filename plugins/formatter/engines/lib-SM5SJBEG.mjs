import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  __commonJS,
  __esm,
  __export,
  __require,
  __toCommonJS
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/minimatch/dist/commonjs/index.min.js
var require_index_min = __commonJS({
  "node_modules/minimatch/dist/commonjs/index.min.js"(exports) {
    "use strict";
    var e = (e2, t2) => () => (t2 || (e2((t2 = { exports: {} }).exports, t2, t2.exports), e2 = null), t2.exports);
    var t = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.range = e2.balanced = void 0, e2.balanced = (n2, r2, i2) => {
        let a2 = n2 instanceof RegExp ? t2(n2, i2) : n2, o2 = r2 instanceof RegExp ? t2(r2, i2) : r2, s2 = a2 !== null && o2 != null && (0, e2.range)(a2, o2, i2);
        return s2 && { start: s2[0], end: s2[1], pre: i2.slice(0, s2[0]), body: i2.slice(s2[0] + a2.length, s2[1]), post: i2.slice(s2[1] + o2.length) };
      };
      let t2 = (e3, t3) => {
        let n2 = t3.match(e3);
        return n2 ? n2[0] : null;
      };
      e2.range = (e3, t3, n2) => {
        let r2, i2, a2, o2, s2, c2 = n2.indexOf(e3), l2 = n2.indexOf(t3, c2 + 1), u2 = c2;
        if (c2 >= 0 && l2 > 0) {
          if (e3 === t3) return [c2, l2];
          for (r2 = [], a2 = n2.length; u2 >= 0 && !s2; ) {
            if (u2 === c2) r2.push(u2), c2 = n2.indexOf(e3, u2 + 1);
            else if (r2.length === 1) {
              let e4 = r2.pop();
              e4 !== void 0 && (s2 = [e4, l2]);
            } else (i2 = r2.pop()) !== void 0 && i2 < a2 && (a2 = i2, o2 = l2), l2 = n2.indexOf(t3, u2 + 1);
            u2 = c2 < l2 && c2 >= 0 ? c2 : l2;
          }
          r2.length && o2 !== void 0 && (s2 = [a2, o2]);
        }
        return s2;
      };
    }));
    var n = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.EXPANSION_MAX_STEPS = e2.EXPANSION_MAX_REWRITES = e2.EXPANSION_MAX_DEPTH = e2.EXPANSION_MAX_LENGTH = e2.EXPANSION_MAX = void 0, e2.expand = N2, e2.default = N2;
      let n2 = t(), r2 = `\0SLASH` + Math.random().toFixed(16) + ``, i2 = `\0OPEN` + Math.random().toFixed(16) + ``, a2 = `\0CLOSE` + Math.random().toFixed(16) + ``, o2 = `\0COMMA` + Math.random().toFixed(16) + ``, s2 = `\0PERIOD` + Math.random().toFixed(16) + ``, c2 = `\0RCLOS` + Math.random().toFixed(16) + ``, l2 = new RegExp(r2, `g`), u2 = new RegExp(i2, `g`), d2 = new RegExp(a2, `g`), f2 = new RegExp(o2, `g`), p2 = new RegExp(s2, `g`), m2 = new RegExp(c2, `g`), h2 = /\\\\/g, g2 = /\\{/g, _2 = /\\}/g, v2 = /\\,/g, y2 = /\\\./g;
      e2.EXPANSION_MAX = 1e5, e2.EXPANSION_MAX_LENGTH = 4e6, e2.EXPANSION_MAX_DEPTH = 1e3, e2.EXPANSION_MAX_REWRITES = 1e3, e2.EXPANSION_MAX_STEPS = 2e7;
      function b2(e3) {
        return isNaN(e3) ? e3.charCodeAt(0) : parseInt(e3, 10);
      }
      function x2(e3) {
        return e3.indexOf(`\0`) === -1 ? e3 : e3.replace(l2, `\\`).replace(u2, `{`).replace(d2, `}`).replace(m2, `}`).replace(f2, `,`).replace(p2, `.`);
      }
      function S2(e3, t2) {
        for (let n3 = 0; n3 < t2.length; n3++) e3.push(t2[n3]);
      }
      function C2(e3, t2) {
        return t2.escaped || t2.rewrote ? x2(e3).length : e3.length;
      }
      function w2(e3, t2, r3) {
        if (r3.remaining < 0) return;
        let i3 = (0, n2.range)(`{`, `}`, t2), a3 = i3 !== void 0 && t2.indexOf(`{`) < i3[0];
        if (r3.remaining -= i3 && !a3 ? i3[1] + 1 : e3.length, !(!i3 || r3.remaining < 0)) return { end: i3[1], pre: e3.slice(0, i3[0]), body: e3.slice(i3[0] + 1, i3[1]), post: e3.slice(i3[1] + 1), unmatched: a3 };
      }
      function T2(e3, t2) {
        t2.remaining -= e3.length;
        let n3 = [];
        for (let t3 = 0; t3 < e3.length; t3++) {
          let r4 = e3.charCodeAt(t3);
          r4 === 123 ? n3.push(t3) : r4 === 125 && n3.length && n3.pop();
        }
        let r3 = ``, i3 = 0;
        for (let t3 = 0; t3 < n3.length; t3++) {
          let a3 = n3[t3];
          r3 += e3.slice(i3, a3) + `\0`, i3 = a3 + 1;
        }
        return r3 + e3.slice(i3);
      }
      function E2(e3, t2) {
        if (t2.remaining -= e3.length, t2.remaining < 0) return false;
        let n3 = false;
        for (let t3 = e3.length - 1; t3 >= 0; t3--) {
          let r3 = e3.charCodeAt(t3);
          if (r3 === 125) n3 = true;
          else if (r3 === 10 || r3 === 13 || r3 === 8232 || r3 === 8233) n3 = false;
          else if (r3 === 44 && n3 && e3.charCodeAt(t3 + 1) !== 44) return true;
        }
        return false;
      }
      let D2 = /^[-+]?\d+\.\.[-+]?\d+(?:\.\.[-+]?\d+)?$/, O2 = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.[-+]?\d+)?$/;
      function k2(e3, t2, n3) {
        if (e3.indexOf(`..`) === -1 || (n3.remaining -= e3.length, n3.remaining < 0)) return `none`;
        let r3 = [], i3 = false;
        for (let n4 = 0; n4 < e3.length; n4++) {
          let a3 = e3.charCodeAt(n4);
          if (a3 === 123) {
            let t3 = r3[r3.length - 1];
            t3 && (t3.hasChild = true), r3.push({ start: n4, dollar: n4 > 0 && e3.charCodeAt(n4 - 1) === 36, hasChild: false, hasSeqDots: false, hasValid: false });
          } else if (a3 === 125) {
            let a4 = r3.pop();
            if (!a4) continue;
            let o3 = r3.length + 1, s3 = false;
            if (!a4.dollar) {
              if (a4.hasChild) s3 = !a4.hasSeqDots && a4.hasValid;
              else if (a4.hasSeqDots && o3 <= t2) {
                let t3 = e3.slice(a4.start + 1, n4);
                s3 = D2.test(t3) || O2.test(t3);
              }
            }
            if (s3) {
              let e4 = r3[r3.length - 1];
              e4 ? e4.hasValid = true : i3 = true;
            }
          } else if (a3 === 46 && e3.charCodeAt(n4 + 1) === 46) {
            let t3 = r3[r3.length - 1];
            if (t3) e3.charCodeAt(n4 + 2) !== 125 && !e3.startsWith(c2, n4 + 2) && (t3.hasSeqDots = true);
            else if (n4 + 2 < e3.length && !e3.startsWith(c2, n4 + 2)) return `topLevelSeq`;
          }
        }
        return i3 ? `nestedSeq` : `none`;
      }
      function A2(e3, t2) {
        let n3 = Math.min(e3.length, t2.remaining + 1), r3 = 0, i3 = false;
        for (let a3 = 0; a3 < n3; a3++) {
          let n4 = e3.charCodeAt(a3);
          if (n4 === 123) r3++;
          else if (n4 === 125) {
            if (r3 > 0) r3--;
            else if (i3) return t2.remaining -= a3 + 1, a3;
          } else r3 === 0 && (n4 === 44 || n4 === 46 && e3.charCodeAt(a3 + 1) === 46 && e3.charCodeAt(a3 + 2) !== 125 && !e3.startsWith(c2, a3 + 2)) && (i3 = true);
        }
        return t2.remaining -= e3.length, -1;
      }
      function j2(e3, t2) {
        let n3 = [], r3 = ``;
        for (; ; ) {
          let i3 = w2(e3, e3, t2);
          if (t2.remaining < 0) return;
          if (!i3) {
            let t3 = e3.split(`,`);
            return t3[0] = r3 + t3[0], S2(n3, t3), n3;
          }
          let { pre: a3, body: o3, post: s3 } = i3, c3 = a3.split(`,`);
          if (c3[0] = r3 + c3[0], c3[c3.length - 1] += `{` + o3 + `}`, !s3.length) return S2(n3, c3), n3;
          r3 = c3.pop(), S2(n3, c3), e3 = s3;
        }
      }
      function M2(e3, t2) {
        return e3 === void 0 || isNaN(e3) ? t2 : e3;
      }
      function N2(t2, n3 = {}) {
        var c3;
        if (!t2) return [];
        let l3 = M2(n3.max, e2.EXPANSION_MAX), u3 = M2(n3.maxLength, e2.EXPANSION_MAX_LENGTH), d3 = M2(n3.maxDepth, e2.EXPANSION_MAX_DEPTH), f3 = M2(n3.maxRewrites, e2.EXPANSION_MAX_REWRITES), p3 = M2(n3.maxSteps, e2.EXPANSION_MAX_STEPS);
        t2.slice(0, 2) === `{}` && (t2 = `\\{\\}` + t2.slice(2));
        let m3 = (c3 = t2).indexOf(`\\`) === -1 ? c3 : c3.replace(h2, r2).replace(g2, i2).replace(_2, a2).replace(v2, o2).replace(y2, s2), b3 = { remaining: p3, rewrote: false, escaped: m3 !== t2 }, S3 = B2(m3, l3, u3, d3, 0, f3, b3, true);
        return m3 === t2 && !b3.rewrote ? S3 : S3.map(x2);
      }
      function P2(e3) {
        return `{` + e3 + `}`;
      }
      function F2(e3) {
        return /^-?0\d/.test(e3);
      }
      function I2(e3, t2) {
        return e3 <= t2;
      }
      function L2(e3, t2) {
        return e3 >= t2;
      }
      function R2(e3, t2, n3, r3, i3, a3, o3, s3, c3 = []) {
        let l3 = [], u3 = 0, d3, f3 = s3.escaped || s3.rewrote, p3 = C2(n3, s3), m3 = [], h3 = [];
        e: for (let s4 = 0; s4 < e3.length; s4++) {
          let g3 = e3[s4] + n3, _3 = f3 ? (t2[s4] ?? e3[s4].length) + p3 : g3.length, v3 = r3, y3 = m3;
          o3 && !g3 && (v3 = d3 ||= r3.filter((e4) => e4), y3 = h3);
          for (let e4 = 0; e4 < v3.length; e4++) {
            if (l3.length >= i3) break e;
            let t3 = v3[e4], n4 = _3 + (f3 ? y3[e4] ??= x2(t3).length : t3.length);
            if (u3 + n4 > a3) break e;
            l3.push(g3 + t3), f3 && c3.push(n4), u3 += n4;
          }
        }
        return s3.remaining -= l3.length, l3;
      }
      function z2(e3, t2, n3, r3, i3) {
        let a3 = e3.split(/\.\./), o3 = [];
        if (a3[0] === void 0 || a3[1] === void 0) return o3;
        let s3 = b2(a3[0]), c3 = b2(a3[1]), l3 = Math.max(a3[0].length, a3[1].length), u3 = a3.length === 3 && a3[2] !== void 0 ? Math.max(Math.abs(b2(a3[2])), 1) : 1, d3 = I2;
        c3 < s3 && (u3 *= -1, d3 = L2);
        let f3 = F2(a3[0]) || F2(a3[1]), p3 = f3 ? l3 : 1, m3 = 0;
        for (let e4 = s3; d3(e4, c3) && o3.length < n3; e4 += u3) {
          if (i3.remaining -= p3, i3.remaining < 0) return;
          let n4;
          if (t2) (n4 = String.fromCharCode(e4)) === `\\` && (n4 = ``);
          else if (n4 = String(e4), f3) {
            let t3 = l3 - n4.length;
            if (t3 > 0) {
              let r4 = Array(t3 + 1).join(`0`);
              n4 = e4 < 0 ? `-` + r4 + n4.slice(1) : r4 + n4;
            }
          }
          if (m3 + n4.length > r3) break;
          o3.push(n4), m3 += n4.length;
        }
        return o3;
      }
      function B2(e3, t2, n3, r3, i3, a3, o3, s3) {
        if (o3.remaining -= 16, i3 > r3) return [e3];
        let l3 = [``], u3 = [], d3 = 0, f3 = false, p3 = true, m3 = e3, h3 = false, g3 = false, _3 = ``;
        for (; ; ) {
          let v3 = w2(e3, m3, o3);
          if (!v3) {
            let r4 = _3 + e3;
            return R2(l3, u3, r4, [``], t2, n3, f3, o3);
          }
          v3.unmatched && (m3 = T2(m3, o3));
          let y3 = _3 + v3.pre, b3 = () => R2(l3, u3, y3 + `{` + v3.body + `}` + v3.post, [``], t2, n3, f3, o3);
          if (/\$$/.test(v3.pre)) {
            _3 = ``;
            let r4 = [];
            if (l3 = R2(l3, u3, y3 + `{` + v3.body + `}`, [``], t2, n3, f3 && !v3.post.length, o3, r4), u3 = r4, p3 = false, !v3.post.length) break;
            e3 = v3.post, m3 = m3.slice(v3.end + 1);
            continue;
          }
          let x3 = D2.test(v3.body), S3 = O2.test(v3.body), M3 = x3 || S3, N3 = v3.body.indexOf(`,`) >= 0, F3;
          if (!M3 && !N3) {
            let x4 = k2(v3.body, r3 - i3, o3);
            if (o3.remaining < 0) return b3();
            if (v3.post.length && x4 !== `topLevelSeq`) {
              if (!h3 && d3 < a3) {
                if (E2(v3.post, o3)) {
                  d3++, o3.rewrote = true, e3 = v3.pre + `{` + v3.body + c2 + v3.post, m3 = m3.slice(0, v3.end) + c2 + m3.slice(v3.end + 1), s3 = true;
                  continue;
                }
                if (o3.remaining < 0) return b3();
                h3 = true;
              }
              if (!g3) {
                let t3 = A2(v3.post, o3);
                if (o3.remaining < 0) return b3();
                if (t3 >= 0) {
                  p3 = false, _3 = y3 + `{` + v3.body + `}` + v3.post.slice(0, t3 + 1), e3 = v3.post.slice(t3 + 1), m3 = m3.slice(v3.end + 1 + t3 + 1);
                  continue;
                }
                g3 = true;
              }
            }
            if (x4 === `nestedSeq`) {
              let s4 = B2(v3.body, t2, n3, r3, i3 + 1, a3, o3, false);
              if (o3.remaining < 0) return b3();
              _3 = ``, p3 = false;
              let c3 = [], d4 = R2(l3, u3, y3, s4.map(P2), t2, n3, f3 && !v3.post.length, o3, c3);
              if (o3.remaining < 0) return b3();
              if (l3 = d4, u3 = c3, !v3.post.length) break;
              e3 = v3.post, m3 = m3.slice(v3.end + 1);
              continue;
            }
            p3 = false, _3 = y3 + `{` + v3.body + `}`, e3 = v3.post, m3 = m3.slice(v3.end + 1);
            continue;
          }
          if (_3 = ``, p3 &&= (f3 = s3 && !M3, false), M3) {
            if (!(F3 = z2(v3.body, S3, t2, n3, o3))) return b3();
          } else {
            let s4 = j2(v3.body, o3);
            if (!s4) return b3();
            if (s4.length === 1 && s4[0] !== void 0) {
              if (s4 = B2(s4[0], t2, n3, r3, i3 + 1, a3, o3, false).map(P2), o3.remaining < 0) return b3();
              if (s4.length === 1) {
                let r4 = [], i4 = R2(l3, u3, y3 + s4[0], [``], t2, n3, f3 && !v3.post.length, o3, r4);
                if (o3.remaining < 0) return b3();
                if (l3 = i4, u3 = r4, !v3.post.length) break;
                e3 = v3.post, m3 = m3.slice(v3.end + 1);
                continue;
              }
            }
            let c3 = f3 && !v3.post.length && !y3;
            for (let e4 = 0; c3 && e4 < l3.length; e4++) l3[e4] && (c3 = false);
            F3 = [];
            let d4 = 0;
            e: for (let e4 = 0; e4 < s4.length; e4++) {
              let l4 = B2(s4[e4], t2, n3, r3, i3 + 1, a3, o3, false);
              if (o3.remaining < 0) return b3();
              for (let e5 = 0; e5 < l4.length; e5++) {
                let r4 = l4[e5];
                if (c3 && !r4) continue;
                let i4 = C2(r4, o3);
                if (F3.length >= t2 || d4 + i4 > n3) break e;
                F3.push(r4), d4 += i4;
              }
            }
          }
          let I3 = [], L3 = R2(l3, u3, y3, F3, t2, n3, f3 && !v3.post.length, o3, I3);
          if (o3.remaining < 0) return b3();
          if (l3 = L3, u3 = I3, !v3.post.length) break;
          e3 = v3.post, m3 = m3.slice(v3.end + 1);
        }
        return l3;
      }
    }));
    var r = /* @__PURE__ */ e(((e2) => {
      var t2 = (e3, t3) => () => (t3 || (e3((t3 = { exports: {} }).exports, t3, t3.exports), e3 = null), t3.exports), n2 = /* @__PURE__ */ t2(((e3) => {
        Object.defineProperty(e3, "__esModule", { value: true }), e3.numericRange = void 0;
        let t3 = (e4, t4) => e4 === t4 ? { t: `lit`, ch: String(e4) } : { t: `class`, re: RegExp(`^[${e4}-${t4}]$`) }, n3 = (e4, n4) => n4.map((n5) => [t3(e4, e4), ...n5]), r3 = (e4, i4) => {
          let a3 = 0;
          for (; a3 < e4.length && e4[a3] === i4[a3]; ) a3++;
          if (a3) {
            let n4 = Array.from(e4.slice(0, a3), (e5) => t3(+e5, +e5));
            return r3(e4.slice(a3), i4.slice(a3)).map((e5) => [...n4, ...e5]);
          }
          if (!e4) return [[]];
          let o3 = +e4[0], s3 = +i4[0], c3 = e4.slice(1), l3 = i4.slice(1), u3 = `0`.repeat(c3.length), d3 = `9`.repeat(c3.length), f3 = [];
          c3 !== u3 && f3.push(...n3(o3++, r3(c3, d3)));
          let p3 = l3 === d3 ? [] : n3(s3--, r3(u3, l3));
          return o3 <= s3 && f3.push([t3(o3, s3), ...Array.from(c3, () => t3(0, 9))]), f3.push(...p3), f3;
        }, i3 = (e4, t4, n4) => {
          if (n4) return r3(String(e4).padStart(n4, `0`), String(t4).padStart(n4, `0`));
          let i4 = [];
          for (let n5 = String(e4).length; n5 <= String(t4).length; n5++) {
            let a3 = Math.max(e4, n5 === 1 ? 0 : 10 ** (n5 - 1)), o3 = Math.min(t4, 10 ** n5 - 1);
            i4.push(...r3(String(a3), String(o3)));
          }
          return i4;
        };
        e3.numericRange = (e4, t4) => {
          let n4 = Number(e4), r4 = Number(t4);
          if (!Number.isSafeInteger(n4) || !Number.isSafeInteger(r4)) return;
          n4 > r4 && ([n4, r4] = [r4, n4]);
          let a3 = /^-?0\d/.test(e4) || /^-?0\d/.test(t4) ? Math.max(e4.length, t4.length) : 0, o3 = [];
          if (n4 < 0) {
            let e5 = i3(Math.max(-r4, 1), -n4, a3 && a3 - 1);
            o3.push(...e5.map((e6) => [{ t: `lit`, ch: `-` }, ...e6]));
          }
          return r4 >= 0 && o3.push(...i3(Math.max(n4, 0), r4, a3)), o3;
        };
      })), r2 = /* @__PURE__ */ t2(((e3) => {
        Object.defineProperty(e3, "__esModule", { value: true }), e3.parseClass = void 0;
        let t3 = { "[:alnum:]": [`\\p{L}\\p{Nl}\\p{Nd}`], "[:alpha:]": [`\\p{L}\\p{Nl}`], "[:ascii:]": [`\\x00-\\x7f`], "[:blank:]": [`\\p{Zs}\\t`], "[:cntrl:]": [`\\p{Cc}`], "[:digit:]": [`\\p{Nd}`], "[:graph:]": [`\\p{Z}\\p{C}`, true], "[:lower:]": [`\\p{Ll}`], "[:print:]": [`\\p{C}`, true], "[:punct:]": [`\\p{P}\\p{S}`], "[:space:]": [`\\p{Z}\\t\\r\\n\\v\\f`], "[:upper:]": [`\\p{Lu}`], "[:word:]": [`\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}`], "[:xdigit:]": [`A-Fa-f0-9`] }, n3 = (e4) => e4.replace(/[[\]\\^-]/g, `\\$&`), r3 = /$./;
        e3.parseClass = (e4, i3, a3 = false, o3) => {
          let s3 = (e5) => {
            let t4 = o3 ? e5.normalize(o3) : e5;
            return [...t4].length === 1 ? t4 : e5;
          }, c3 = i3;
          if (e4.charAt(c3) !== `[`) throw Error(`not in a brace expression`);
          let l3 = [], u3 = [], d3 = c3 + 1, f3 = false, p3 = false, m3 = false, h3 = c3, g3 = ``;
          e: for (; d3 < e4.length; ) {
            let i4 = String.fromCodePoint(e4.codePointAt(d3));
            if ((i4 === `!` || i4 === `^`) && d3 === c3 + 1) {
              m3 = true, d3++;
              continue;
            }
            if (i4 === `]` && f3 && !p3) {
              h3 = d3 + 1;
              break;
            }
            if (f3 = true, i4 === `\\` && !p3) {
              p3 = true, d3++;
              continue;
            }
            if (i4 === `[` && !p3) {
              for (let [n4, [i5, a5]] of Object.entries(t3)) if (e4.startsWith(n4, d3)) {
                if (g3) return [r3, e4.length - c3];
                d3 += n4.length, a5 ? u3.push(i5) : l3.push(i5);
                continue e;
              }
            }
            p3 = false;
            let a4 = s3(i4);
            g3 ? (a4.codePointAt(0) > g3.codePointAt(0) ? l3.push(n3(g3) + `-` + n3(a4)) : a4 === g3 && l3.push(n3(a4)), g3 = ``, d3 += i4.length) : e4.startsWith(`-]`, d3 + i4.length) ? (l3.push(n3(a4 + `-`)), d3 += i4.length + 1) : e4.startsWith(`-`, d3 + i4.length) ? (g3 = a4, d3 += i4.length + 1) : (l3.push(n3(a4)), d3 += i4.length);
          }
          if (h3 < d3) return [r3, 0];
          if (!l3.length && !u3.length) return [r3, e4.length - c3];
          let _3 = `[` + (m3 ? `^` : ``) + l3.join(``) + `]`, v3 = `[` + (m3 ? `` : `^`) + u3.join(``) + `]`, y3 = `^` + (l3.length && u3.length ? `(` + _3 + `|` + v3 + `)` : l3.length ? _3 : v3);
          return [new RegExp(y3, a3 ? `iu` : `u`), h3 - c3];
        };
      }));
      Object.defineProperty(e2, "__esModule", { value: true }), e2.Matcher = void 0;
      let i2 = n2(), a2 = r2(), o2 = { t: `match`, id: 0 }, s2 = (e3) => ({ t: `lit`, ch: e3 }), c2 = (e3) => e3.replace(/[\\^$.*+?()[\]{}|/]/g, `\\$&`), l2 = (e3) => RegExp(`^${c2(e3)}$`, `iu`), u2 = /* @__PURE__ */ new Map(), d2 = (e3) => {
        let t3 = u2.get(e3);
        return t3 || (t3 = l2(e3), u2.size >= 1e3 && u2.clear(), u2.set(e3, t3)), t3;
      }, f2 = (e3, t3) => {
        if (t3 === e3.ch) return true;
        if (!e3.re) return false;
        let n3 = t3.charCodeAt(0);
        if (n3 >= 128) return e3.re.test(t3);
        let r3 = e3.ascii ??= /* @__PURE__ */ new Uint8Array(128);
        return r3[n3] ||= e3.re.test(t3) ? 1 : 2, r3[n3] === 1;
      }, p2 = (e3, t3, n3, r3, o3) => {
        let c3 = [];
        for (let l3 = 0; l3 < e3.length; ) {
          let u3 = String.fromCodePoint(e3.codePointAt(l3));
          if (o3) {
            let t4 = u3 === `\\` && e3.startsWith(o3, l3 + 1) ? 1 : 0;
            if (t4 || u3 === o3) {
              let n4 = l3 + t4 + o3.length, r4 = e3.indexOf(o3, n4), a3 = /^(-?\d+)\.\.(-?\d+)$/.exec(e3.slice(n4, r4)), s3 = r4 !== -1 && a3 && (0, i2.numericRange)(a3[1], a3[2]);
              if (s3) {
                c3.push({ t: `ext`, type: `@`, alts: s3 }), l3 = r4 + o3.length;
                continue;
              }
            }
          }
          if (u3 === `\\`) {
            let t4 = e3.codePointAt(l3 + 1), n4 = t4 === void 0 ? u3 : String.fromCodePoint(t4);
            c3.push(s2(n4)), l3 += 1 + n4.length;
          } else {
            if (u3 === `[`) {
              let [n4, i3] = (0, a2.parseClass)(e3, l3, t3, r3);
              if (i3) {
                c3.push({ t: `class`, re: n4 }), l3 += i3;
                continue;
              }
            }
            !n3 && `!?+*@`.includes(u3) && e3[l3 + 1] === `(` ? (c3.push({ t: `open`, type: u3 }), l3 += 2) : (c3.push(!n3 && u3 === `|` ? { t: `bar` } : !n3 && u3 === `)` ? { t: `close` } : u3 === `*` ? { t: `star` } : u3 === `?` ? { t: `any` } : s2(u3)), l3 += u3.length);
          }
        }
        return c3;
      }, m2 = (e3) => {
        let t3 = /* @__PURE__ */ new Map(), n3 = [];
        return e3.forEach((e4, r3) => {
          e4.t === `open` ? n3.push(r3) : e4.t === `close` && n3.length && t3.set(n3.pop(), r3);
        }), t3;
      }, h2 = (e3, t3, n3, r3, i3) => {
        let a3 = [], o3 = [a3];
        for (let c3 = n3; c3 < r3; c3++) {
          let n4 = e3[c3], r4 = t3.get(c3);
          if (n4.t === `open` && r4 !== void 0) {
            let i4 = h2(e3, t3, c3 + 1, r4, false);
            a3.push({ t: `ext`, type: n4.type, alts: i4 }), c3 = r4;
          } else n4.t === `bar` && !i3 ? o3.push(a3 = []) : n4.t === `open` ? a3.push(s2(n4.type), s2(`(`)) : n4.t === `bar` ? a3.push(s2(`|`)) : n4.t === `close` ? a3.push(s2(`)`)) : a3.push(n4);
        }
        return o3;
      }, g2 = (e3, t3) => {
        let n3 = [], r3 = ``, i3 = () => {
          for (let e4 of r3.normalize(t3)) n3.push(s2(e4));
          r3 = ``;
        };
        for (let a3 of e3) a3.t === `lit` ? r3 += a3.ch : (i3(), n3.push(a3.t === `ext` ? { ...a3, alts: a3.alts.map((e4) => g2(e4, t3)) } : a3));
        return i3(), n3;
      }, _2 = (e3, t3) => {
        let n3 = 1, r3 = (e4) => ({ t: `split`, id: n3++, out: e4 }), i3 = (e4, t4) => e4.reduceRight((e5, t5) => a3(t5, e5), t4), a3 = (e4, a4) => {
          switch (e4.t) {
            case `lit`:
              let r4 = t3 ? d2(e4.ch) : void 0;
              return { t: `lit`, id: n3++, ch: e4.ch, re: r4, next: a4 };
            case `any`:
            case `star`:
              return { t: e4.t, id: n3++, next: a4 };
            case `class`:
              return { t: `class`, id: n3++, re: e4.re, next: a4 };
          }
          let s3 = (t4) => e4.alts.map((e5) => i3(e5, t4));
          switch (e4.type) {
            case `@`:
              return r3(s3(a4));
            case `?`:
              return r3([a4, ...s3(a4)]);
            case `!`:
              return { t: `neg`, id: n3++, sub: r3(s3(o2)), next: a4 };
          }
          let c3 = r3([]), l3 = r3(s3(c3));
          return c3.out.push(a4, l3), e4.type === `*` ? c3 : l3;
        };
        return [i3(e3, o2), n3];
      }, v2 = (e3) => {
        let t3 = [], n3 = /* @__PURE__ */ new Set(), r3 = (e4) => e4.t === `match` ? `match` : String(e4.id), i3 = (e4, a3) => {
          if (e4.t === `match` || n3.has(e4)) return;
          n3.add(e4);
          let o3 = (n4) => t3.push(`${a3}${e4.id}: ${n4}`);
          switch (e4.t) {
            case `split`:
              o3(`split -> ${e4.out.map(r3).join(`, `)}`);
              for (let t4 of e4.out) i3(t4, a3);
              return;
            case `neg`:
              return o3(`!(${r3(e4.sub)}) -> ${r3(e4.next)}`), i3(e4.sub, a3 + `  `), i3(e4.next, a3);
            case `lit`:
              o3(`${JSON.stringify(e4.ch)} -> ${r3(e4.next)}`);
              break;
            case `class`:
              o3(`${e4.re} -> ${r3(e4.next)}`);
              break;
            default:
              o3(`${e4.t === `any` ? `?` : `*`} -> ${r3(e4.next)}`);
          }
          i3(e4.next, a3);
        };
        return i3(e3, ``), [`start -> ${r3(e3)}`, ...t3].join(`
`);
      };
      var y2 = class {
        gen;
        threads = [];
        match = false;
        runs = [];
        ids = [];
        constructor(e3) {
          this.gen = e3;
        }
        get dead() {
          return !this.threads.length && !this.match && !this.runs.length;
        }
      };
      let b2 = 0, x2 = 0, S2 = (e3 = 1) => {
        if ((b2 += e3) > x2) throw RangeError(`pattern is too complex to match`);
      }, C2 = (e3, t3) => (S2(), e3.ids.length !== t3.ids.length || e3.runs.length !== t3.runs.length || e3.ids.some((e4, n3) => e4 !== t3.ids[n3]) ? false : e3.runs.every((e4) => t3.runs.some((t4) => t4.neg === e4.neg && C2(t4.state, e4.state)))), w2 = (e3) => ({ has: new Float64Array(e3), seen: new Float64Array(e3), gen: 0 });
      var T2 = class {
        dots;
        dotStart;
        #e;
        constructor(e3, t3, n3) {
          this.dots = e3, this.dotStart = t3, this.#e = n3;
        }
        state() {
          return new y2(++this.#e.gen);
        }
        done(e3) {
          return S2(e3.threads.length + 1), e3.ids = e3.threads.map((e4) => e4.id).sort((e4, t3) => e4 - t3), e3.match && e3.ids.unshift(o2.id), e3;
        }
        #t(e3, t3) {
          let { seen: n3 } = this.#e;
          return n3[t3.id] !== e3.gen && (n3[t3.id] = e3.gen, true);
        }
        #n(e3, t3) {
          let { has: n3 } = this.#e;
          return n3[t3.id] !== e3.gen && (n3[t3.id] = e3.gen, e3.threads.push(t3), true);
        }
        restricted(e3, t3) {
          return t3 && (this.dots || this.dotStart && e3 === 0);
        }
        add(e3, t3, n3, r3) {
          switch (S2(), t3.t) {
            case `split`:
              if (!this.#t(e3, t3)) return;
              for (let i4 of t3.out) this.add(e3, i4, n3, r3);
              return;
            case `neg`:
              if (!this.#t(e3, t3)) return;
              let i3 = this.state();
              return this.add(i3, t3.sub, n3, false), this.done(i3), this.addRun(e3, { t: `run`, neg: t3, state: i3 }, n3, r3);
            case `star`:
              if (this.restricted(n3, r3)) return;
              this.#n(e3, t3) && this.add(e3, t3.next, n3, r3);
              return;
            case `match`:
              e3.match = true;
              return;
            default:
              this.#n(e3, t3);
          }
        }
        addRun(e3, t3, n3, r3) {
          for (let n4 of e3.runs) if (n4.neg === t3.neg && C2(n4.state, t3.state)) return;
          e3.runs.push(t3), t3.state.match || this.add(e3, t3.neg.next, n3, r3);
        }
        step(e3, t3, n3, r3) {
          let i3 = this.state();
          for (let a3 of e3.threads) switch (a3.t) {
            case `lit`:
              f2(a3, t3) && this.add(i3, a3.next, n3 + 1, r3);
              break;
            case `any`:
              this.restricted(n3, r3) || this.add(i3, a3.next, n3 + 1, r3);
              break;
            case `class`:
              !this.restricted(n3, r3) && a3.re.test(t3) && this.add(i3, a3.next, n3 + 1, r3);
              break;
            case `star`:
              this.restricted(n3, r3) || this.add(i3, a3, n3 + 1, r3);
          }
          if (!this.restricted(n3, r3)) for (let a3 of e3.runs) {
            if (a3.state.dead) {
              this.addRun(i3, a3, n3 + 1, r3);
              continue;
            }
            let e4 = this.step(a3.state, t3, n3, false);
            this.addRun(i3, { t: `run`, neg: a3.neg, state: e4 }, n3 + 1, r3);
          }
          return this.done(i3);
        }
      };
      let E2 = (e3) => {
        S2(e3.ids.length + 1);
        let t3 = e3.ids.join();
        return e3.runs.length ? `${t3}|${e3.runs.map((e4) => `${e4.neg.id}(${E2(e4.state)})`).sort().join(`|`)}` : t3;
      };
      var D2 = class {
        #e;
        #t = /* @__PURE__ */ new Map();
        #n = 0;
        #r;
        #i;
        #a;
        #o;
        constructor(e3, t3) {
          this.#e = e3, this.#a = new T2(false, false, t3), this.#o = new T2(false, true, t3);
        }
        #s(e3) {
          return { state: e3, match: e3.match, dead: e3.dead, next: /* @__PURE__ */ new Map() };
        }
        #c(e3) {
          let t3 = E2(e3), n3 = this.#t.get(t3);
          if (n3) return n3;
          this.#n > 262144 && this.#l();
          let r3 = this.#s(e3);
          return this.#t.set(t3, r3), this.#n += t3.length + 1, r3;
        }
        #l() {
          this.#t.clear(), this.#n = 0, this.#r = void 0, this.#i = void 0;
        }
        start(e3) {
          if (e3) {
            if (this.#i) return this.#i;
            let e4 = this.#o.state();
            return this.#o.add(e4, this.#e, 0, true), this.#i = this.#s(this.#o.done(e4));
          }
          if (this.#r) return this.#r;
          let t3 = this.#a.state();
          return this.#a.add(t3, this.#e, 0, true), this.#r = this.#c(this.#a.done(t3));
        }
        next(e3, t3) {
          let n3 = t3.charCodeAt(0), r3 = n3 < 128 ? void 0 : e3.next.get(t3);
          if (r3) return r3;
          let i3 = e3 === this.#i ? this.#c(this.#o.step(e3.state, t3, 0, true)) : this.#c(this.#a.step(e3.state, t3, 1, true));
          return n3 < 128 ? (e3.ascii || (e3.ascii = Array(128), this.#n += 128), e3.ascii[n3] = i3) : e3.next.set(t3, i3), this.#n++, i3;
        }
      };
      let O2 = (e3) => {
        let t3 = [];
        for (let n3 = e3; n3.t !== `match`; n3 = n3.next) {
          if (n3.t === `split` || n3.t === `neg`) return;
          t3.push(n3);
        }
        return t3;
      }, k2 = (e3, t3, n3, r3) => {
        let i3 = e3.length - 1;
        for (; i3 >= 0 && e3[i3].t !== `star`; ) i3--;
        let a3 = 0, o3 = n3, s3 = -1, c3 = 0;
        for (; o3 < r3; ) {
          let n4 = e3[a3];
          if (n4?.t === `star`) {
            if (a3 === i3) {
              let t4 = r3 - (e3.length - ++a3);
              if (t4 < o3) return false;
              o3 = t4, s3 = -1;
              continue;
            }
            s3 = a3++, c3 = o3;
            continue;
          }
          let l3 = t3[o3];
          if (n4 && (n4.t === `any` || n4.t === `lit` && f2(n4, l3) || n4.t === `class` && n4.re.test(l3))) a3++, o3++;
          else {
            if (s3 === -1) return false;
            a3 = s3 + 1, o3 = ++c3;
          }
        }
        for (; e3[a3]?.t === `star`; ) a3++;
        return a3 === e3.length;
      }, A2 = (e3) => {
        let t3 = 0, n3 = 0;
        for (let r3 of e3) {
          let [e4, i3] = j2(r3);
          t3 += e4, n3 += i3;
        }
        return [t3, n3];
      }, j2 = (e3) => {
        if (e3.t === `star`) return [0, 1 / 0];
        if (e3.t !== `ext`) return [1, 1];
        if (e3.type === `!`) return [0, 1 / 0];
        let t3 = e3.alts.map(A2), n3 = Math.min(...t3.map((e4) => e4[0])), r3 = Math.max(...t3.map((e4) => e4[1])), i3 = r3 === 0 ? 0 : 1 / 0;
        return e3.type === `@` ? [n3, r3] : e3.type === `?` ? [0, r3] : e3.type === `*` ? [0, i3] : [n3, i3];
      }, M2 = (e3, t3, n3) => {
        for (let r3 = 0; r3 < e3.length; r3++) if (!f2(e3[r3], t3[n3 + r3])) return false;
        return true;
      }, N2 = /[/\ud800-\udfff]/, P2 = /[\ud800-\udfff]/, F2 = (e3) => P2.test(e3) ? [...e3] : e3, I2 = (e3) => {
        if (e3.includes(`/`)) throw Error(`can only match a single path portion, got: ` + e3);
      };
      e2.Matcher = class {
        pattern;
        options;
        #e;
        #t;
        #n;
        #r;
        #i;
        #a = false;
        #o;
        #s;
        #c = false;
        #l = 0;
        #u = 1 / 0;
        #d = [];
        #f = [];
        #p;
        #m;
        #h = false;
        #g;
        #_;
        constructor(e3, t3 = {}) {
          if (e3.includes(`/`)) throw Error(`can only match a single path portion, got pattern: ` + e3);
          this.pattern = e3, this.options = t3;
          let { nocase: n3 = false, noext: r3 = false, normalize: i3 } = t3;
          this.#_ = i3 === true ? `NFC` : i3 || void 0;
          let a3 = /^[?*+@]\(\)$/.test(e3), o3 = p2(e3, n3, r3 || a3, this.#_, t3.rangeMark), [s3] = h2(o3, m2(o3), 0, o3.length, true);
          this.#_ && (s3 = g2(s3, this.#_));
          let [c3, l3] = _2(s3, n3);
          if (this.#e = c3, this.#t = l3, s3.every((e4) => e4.t === `lit`)) this.#i = s3.map((e4) => e4.ch).join(``), this.#a = n3;
          else {
            let e4 = (e5) => e5.t === `lit` ? n3 ? { ch: e5.ch, re: d2(e5.ch) } : { ch: e5.ch } : void 0;
            for (let t5 of s3) {
              let n4 = e4(t5);
              if (!n4) break;
              this.#d.push(n4);
            }
            for (let t5 = s3.length - 1; t5 >= 0; t5--) {
              let n4 = e4(s3[t5]);
              if (!n4) break;
              this.#f.unshift(n4);
            }
            this.#h = !!(this.#d.length || this.#f.length), n3 || (this.#p = this.#d.map((e5) => e5.ch).join(``), this.#m = this.#f.map((e5) => e5.ch).join(``)), this.#s = O2(this.#e)?.slice(this.#d.length, -this.#f.length || void 0), this.#c = !!this.#s?.every((e5) => e5.t === `star` || e5.t === `any`);
            let [t4, r4] = A2(s3);
            this.#l = t4, this.#u = r4;
          }
        }
        test(e3) {
          return this.#_ ? (I2(e3), this.#v(e3.normalize(this.#_))) : N2.test(e3) ? (I2(e3), this.#v(e3, [...e3])) : this.#v(e3, e3);
        }
        testUnchecked(e3) {
          return this.#v(this.#_ ? e3.normalize(this.#_) : e3);
        }
        #v(e3, t3) {
          if (this.#i !== void 0) return this.#a ? (this.#o ??= l2(this.#i)).test(e3) : e3 === this.#i;
          let n3 = this.#l, r3 = this.#u;
          if (t3 === void 0) {
            let i4 = e3.length, a4 = i4 + 1 >> 1;
            if (i4 < n3 || a4 > r3) return false;
            (a4 < n3 || i4 > r3) && (t3 = F2(e3));
          }
          if (t3 !== void 0 && (t3.length < n3 || t3.length > r3)) return false;
          let i3 = this.#d.length;
          if (this.#h) {
            if (this.#p !== void 0 && this.#m !== void 0) {
              if (!e3.startsWith(this.#p) || !e3.endsWith(this.#m)) return false;
            } else {
              t3 ??= F2(e3);
              let n4 = t3.length - this.#f.length;
              if (!M2(this.#d, t3, 0) || !M2(this.#f, t3, n4)) return false;
            }
          }
          let a3 = !this.options.dot && e3.startsWith(`.`);
          if (this.#s) {
            if (e3 === `.` || e3 === `..` || a3 && !i3) return false;
            if (this.#c) return true;
            t3 ??= F2(e3);
            let n4 = t3.length - this.#f.length;
            return k2(this.#s, t3, i3, n4);
          }
          if (t3 ??= F2(e3), b2 = 0, x2 = Math.min(16 * (t3.length + 1) * this.#t, 4194304), e3 === `.` || e3 === `..`) {
            this.#n ??= w2(this.#t);
            let e4 = this.#r ??= new T2(true, false, this.#n), n4 = e4.state();
            e4.add(n4, this.#e, 0, true);
            let r4 = e4.done(n4);
            for (let n5 = 0; n5 < t3.length; n5++) r4 = e4.step(r4, t3[n5], n5, true);
            return r4.match;
          }
          this.#n ??= w2(this.#t);
          let o3 = this.#g ??= new D2(this.#e, this.#n), s3 = o3.start(a3), c3 = t3 === e3;
          for (let n4 = 0; n4 < t3.length; n4++) {
            if (s3.dead) return false;
            let r4 = c3 ? e3.charCodeAt(n4) : t3[n4].charCodeAt(0);
            s3 = s3.ascii?.[r4] ?? o3.next(s3, t3[n4]);
          }
          return s3.match;
        }
        toString() {
          return v2(this.#e);
        }
      };
    }));
    var i = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.assertValidPattern = e2.MAX_PATTERN_LENGTH = void 0, e2.MAX_PATTERN_LENGTH = 65536, e2.assertValidPattern = (t2) => {
        if (typeof t2 != `string`) throw TypeError(`invalid pattern`);
        if (t2.length > e2.MAX_PATTERN_LENGTH) throw TypeError(`pattern is too long`);
      };
    }));
    var a = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.escape = void 0, e2.escape = (e3, { windowsPathsNoEscape: t2 = false, allowWindowsEscape: n2, magicalBraces: r2 = false } = {}) => {
        let i2 = t2 || n2 === false, a2 = r2 ? i2 ? e3.replace(/[?*()[\]{}]/g, `[$&]`) : e3.replace(/[?*()[\]\\{}]/g, `\\$&`) : i2 ? e3.replace(/[?*()[\]]/g, `[$&]`) : e3.replace(/[?*()[\]\\]/g, `\\$&`), o2 = a2.charAt(0);
        return o2 === `#` ? (i2 ? `[#]` : `\\#`) + a2.slice(1) : o2 === `!` ? (i2 ? `@(!)` : `\\!`) + a2.slice(1) : a2;
      };
    }));
    var o = /* @__PURE__ */ e(((e2) => {
      Object.defineProperty(e2, "__esModule", { value: true }), e2.unescape = void 0, e2.unescape = (t2, { windowsPathsNoEscape: n2 = false, allowWindowsEscape: r2, magicalBraces: i2 = true } = {}) => {
        let a2 = n2 || r2 === false;
        return a2 && t2.startsWith(`@(!)`) ? `!` + (0, e2.unescape)(t2.slice(4), { windowsPathsNoEscape: a2, magicalBraces: i2 }) : i2 ? a2 ? t2.replace(/\[([^/\\])\]/gu, `$1`) : t2.replace(/\\.|\[([^/\\])\]/gu, (e3, t3) => t3 ?? e3).replace(/\\([^/])/g, `$1`) : a2 ? t2.replace(/\[([^/\\{}])\]/gu, `$1`) : t2.replace(/\\.|\[([^/\\{}])\]/gu, (e3, t3) => t3 ?? e3).replace(/\\([^/{}])/g, `$1`);
      };
    }));
    Object.defineProperty(exports, "__esModule", { value: true }), exports.unescape = exports.escape = exports.Minimatch = exports.match = exports.braceExpand = exports.defaults = exports.filter = exports.GLOBSTAR = exports.sep = exports.minimatch = void 0;
    var s = n();
    var c = r();
    var l = i();
    var u = a();
    var d = o();
    var f = 1e5;
    var p = (e2) => Number.isFinite(e2) ? e2 : void 0;
    var m = `allowWindowsEscape`;
    var h = (e2, t2, n2) => ((0, l.assertValidPattern)(t2), !n2?.nocomment && t2.charAt(0) === `#` ? false : O(t2, n2).match(e2));
    exports.minimatch = h;
    var g = /* @__PURE__ */ new Map();
    var _ = /* @__PURE__ */ new Map();
    var v = 0;
    var y = 0;
    var b = 4096;
    var x = (e2) => {
      let t2 = 0;
      for (let n3 of e2.globSet) if ((t2 += n3.length + 1) > b) return t2;
      let n2 = 0;
      for (let t3 of e2.globParts) {
        for (let e3 of t3) n2 += e3.length + 1;
        if (n2 > b) return n2;
      }
      return e2.pattern.length + Math.max(t2, n2);
    };
    var S = (e2) => e2 === void 0 ? 0 : e2 ? 2 : 1;
    var C = new Map(Object.keys({ nobrace: 0, nocomment: 0, nonegate: 0, noglobstar: 0, noext: 0, nonull: 0, partial: 0, dot: 0, nocase: 0, nocaseMagicOnly: 0, magicalBraces: 0, matchBase: 0, flipNegate: 0, preserveMultipleSlashes: 0, windowsNoMagicRoot: 0 }).map((e2, t2) => [e2, 24 * 3 ** t2]));
    var w = (e2) => JSON.stringify(E(e2), (e3, t2) => typeof t2 == `string` ? `s` + t2 : typeof t2 == `number` && !Number.isFinite(t2) ? `n` + t2 : t2);
    var T = (e2) => {
      let t2 = 0, n2 = false;
      for (let r2 in e2) {
        let i2 = e2[r2];
        switch (r2) {
          case `windowsPathsNoEscape`:
            i2 && (n2 = true);
            break;
          case m:
            i2 === false && (n2 = true);
            break;
          case `platform`: {
            let n3 = i2 || k;
            if (n3 === k) break;
            if (n3 === `darwin`) t2 += 3;
            else if (n3 === `win32`) t2 += 6;
            else if (n3 === `linux`) t2 += 9;
            else return w(e2);
            break;
          }
          case `optimizationLevel`:
            if (i2 === void 0) break;
            t2 += i2 >= 2 ? 1 : i2 >= 1 ? 0 : 2;
            break;
          case `braceExpandMax`:
            if ((p(i2) ?? f) !== f) return w(e2);
            break;
          case `maxGlobstarRecursion`:
            if ((p(i2) ?? 200) !== 200) return w(e2);
            break;
          case `normalize`:
            if (i2 !== void 0) return w(e2);
            break;
          default:
            t2 += (C.get(r2) ?? 0) * S(i2);
        }
      }
      return n2 ? t2 + 12 : t2;
    };
    var E = (e2) => {
      let t2 = /* @__PURE__ */ Object.create(null);
      for (let n2 in e2) t2[n2] = e2[n2];
      return t2;
    };
    var D = {};
    var O = (e2, t2) => {
      t2 ||= D;
      let n2 = T(t2), r2 = g.get(n2)?.get(e2);
      if (r2) return r2;
      r2 = _.get(n2)?.get(e2) ?? new $(e2, E(t2));
      let i2 = x(r2);
      if (i2 > b) return r2;
      (v >= 256 || y + i2 > 32768) && (_ = g, g = /* @__PURE__ */ new Map(), v = 0, y = 0);
      let a2 = g.get(n2);
      return a2 || g.set(n2, a2 = /* @__PURE__ */ new Map()), a2.set(e2, r2), v++, y += i2, r2;
    };
    var k = typeof process == `object` && process ? process.env?.__MINIMATCH_TESTING_PLATFORM__ || process.platform : `posix`;
    var A = { win32: { sep: `\\` }, posix: { sep: `/` } };
    exports.sep = k === `win32` ? A.win32.sep : A.posix.sep, exports.minimatch.sep = exports.sep, exports.GLOBSTAR = /* @__PURE__ */ Symbol(`globstar **`), exports.minimatch.GLOBSTAR = exports.GLOBSTAR;
    var j = (e2, t2) => {
      let n2;
      return (r2) => (n2 ??= O(e2, t2)).match(r2);
    };
    exports.filter = j, exports.minimatch.filter = exports.filter;
    var M = (e2, t2 = {}) => {
      let n2 = {};
      for (let r2 of [e2, t2]) for (let e3 in r2) {
        let t3 = r2[e3];
        e3 === `__proto__` ? Object.assign(n2, { [e3]: t3 }) : n2[e3] = t3;
      }
      return n2;
    };
    var N = (e2) => {
      let t2 = true;
      if (e2 && typeof e2 == `object`) for (let n3 in e2) {
        t2 = false;
        break;
      }
      if (t2) return exports.minimatch;
      let n2 = exports.minimatch;
      return Object.assign((t3, r2, i2 = {}) => n2(t3, r2, M(e2, i2)), { Minimatch: class extends n2.Minimatch {
        constructor(t3, n3 = {}) {
          super(t3, M(e2, n3));
        }
        static defaults(t3) {
          return n2.defaults(M(e2, t3)).Minimatch;
        }
      }, unescape: (t3, r2 = {}) => n2.unescape(t3, M(e2, r2)), escape: (t3, r2 = {}) => n2.escape(t3, M(e2, r2)), filter: (t3, r2 = {}) => n2.filter(t3, M(e2, r2)), defaults: (t3) => n2.defaults(M(e2, t3)), braceExpand: (t3, r2 = {}) => n2.braceExpand(t3, M(e2, r2)), match: (t3, r2, i2 = {}) => n2.match(t3, r2, M(e2, i2)), sep: n2.sep, GLOBSTAR: exports.GLOBSTAR });
    };
    exports.defaults = N, exports.minimatch.defaults = exports.defaults;
    var P = (e2, t2 = {}) => {
      if ((0, l.assertValidPattern)(e2), t2.nobrace || !/\{(?:(?!\{).)*\}/.test(e2)) return [e2];
      let n2 = e2.replace(/\\\\/g, `\\\\\\\\`);
      return (t2.windowsPathsNoEscape || t2[m] === false) && (n2 = n2.replace(/\[([{}])\]/g, `[\\$1]`)), (0, s.expand)(n2, { max: p(t2.braceExpandMax) });
    };
    exports.braceExpand = P, exports.minimatch.braceExpand = exports.braceExpand;
    var F = /(?<![\\$])\{(-?\d+)\.\.(-?\d+)\}/g;
    var I = (e2, t2) => {
      let n2 = [];
      for (let r2 = 0; r2 < e2.length; r2++) {
        let i2 = e2.charAt(r2);
        if (i2 === `\\`) r2++;
        else if (i2 === t2) {
          if (n2.some((e3) => e3 !== `@` && e3 !== `?`)) return true;
        } else e2.charAt(r2 + 1) === `(` && `!?+*@`.includes(i2) ? (n2.push(i2), r2++) : i2 === `)` && n2.pop();
      }
      return false;
    };
    var L = (e2, t2, n2 = {}) => {
      let r2 = new $(t2, n2);
      return e2 = e2.filter((e3) => r2.match(e3)), r2.options.nonull && !e2.length && e2.push(t2), e2;
    };
    exports.match = L, exports.minimatch.match = exports.match;
    var R = /[?*]|[+@!]\(.*?\)|\[|\]/;
    var z = (e2, t2) => {
      let n2 = t2 + 1;
      (e2.charAt(n2) === `!` || e2.charAt(n2) === `^`) && n2++;
      let r2 = false;
      for (; n2 < e2.length; n2++) {
        let t3 = e2.charAt(n2);
        if (t3 === `]` && r2) return n2;
        r2 = true, t3 === `\\` && n2++;
      }
      return -1;
    };
    var B = (e2, t2) => {
      if (!t2 && /^[?*+@]\(\)$/.test(e2)) return e2;
      let n2 = ``;
      for (let r2 = 0; r2 < e2.length; r2++) {
        let i2 = e2.charAt(r2);
        if (i2 === `\\`) n2 += e2.charAt(++r2) || i2;
        else if (i2 === `*` || i2 === `?`) return;
        else if (i2 === `[`) {
          let t3 = z(e2, r2);
          if (t3 === -1) {
            n2 += i2;
            continue;
          }
          let a2 = e2.slice(r2 + 1, t3);
          if (a2.startsWith(`\\`) && (a2 = a2.slice(1)), [...a2].length !== 1 || `!^`.includes(e2.charAt(r2 + 1))) return;
          n2 += a2, r2 = t3;
        } else if (!t2 && `+@!`.includes(i2) && e2.charAt(r2 + 1) === `(` && e2.includes(`)`, r2 + 2)) return;
        else n2 += i2;
      }
      return n2;
    };
    var V = (e2) => {
      let t2 = 0;
      for (let n2 = 0; n2 < e2.length - 1; n2++) {
        let r2 = e2.charAt(n2);
        r2 === `\\` ? n2++ : `+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(` && (t2++, n2++);
      }
      return t2;
    };
    var ee = (e2) => {
      if (V(e2) > 256) throw TypeError(`pattern has too many extglobs`);
    };
    var te = (e2) => {
      if (/^[?*+@]\(\)$/.test(e2) || e2.includes(`[:`)) return false;
      let t2 = 0;
      for (let n2 = 0; n2 < e2.length; n2++) {
        let r2 = e2.charAt(n2);
        if (r2 === `\\`) {
          if (++n2 === e2.length) return false;
        } else if (r2 === `[`) {
          let t3 = z(e2, n2);
          if (t3 === -1) return false;
          n2 = t3;
        } else if (`+@!?*`.includes(r2) && e2.charAt(n2 + 1) === `(`) t2++, n2++;
        else if (r2 === `)`) {
          if (!t2--) return false;
        } else if (r2 === `|` && !t2) return false;
      }
      return !t2;
    };
    var H;
    var ne;
    var U = (e2, t2) => typeof e2 == `string` ? t2 === e2 : t2 !== `` && e2.testUnchecked(t2);
    var re = (e2, t2, n2, r2, i2) => U(e2, t2) ? n2 : r2 !== void 0 && U(e2, r2) ? i2 : -1;
    var W = (e2) => e2 === `.` || e2 === `..`;
    var G = (e2) => typeof e2 == `string` && /^[a-z]:$/i.test(e2);
    var K = (e2) => typeof e2 == `string` && /^unc$/i.test(e2);
    var q = (e2) => {
      if (e2[0] !== `` || e2[1] !== ``) return -1;
      let t2 = e2[2] === `?` ? K(e2[3]) ? 4 : -1 : 2, n2 = e2[t2], r2 = e2[t2 + 1];
      return t2 !== -1 && n2 !== void 0 && n2 !== `` && n2 !== exports.GLOBSTAR && r2 !== void 0 && r2 !== `` && r2 !== exports.GLOBSTAR ? t2 : -1;
    };
    var J = (e2, t2) => !W(e2) && (t2 || !e2.startsWith(`.`));
    var Y = (e2, t2, n2, r2, i2) => {
      for (let a2 = t2; a2 < n2; ) {
        if (e2.charCodeAt(a2) === 46) {
          if (!r2) return true;
          let t4 = e2.charCodeAt(a2 + 1) === 46 ? a2 + 2 : a2 + 1;
          if (t4 >= n2 || X(e2.charCodeAt(t4), i2)) return true;
        }
        let t3 = Z(e2, a2, i2);
        if (t3 === -1) return false;
        for (a2 = t3 + 1; a2 < n2 && X(e2.charCodeAt(a2), i2); ) a2++;
      }
      return false;
    };
    var X = (e2, t2) => t2 === `/` ? e2 === 47 : t2 === `\\` ? e2 === 92 : e2 === 47 || e2 === 92;
    var Z = (e2, t2, n2) => {
      if (n2 !== `both`) return e2.indexOf(n2, t2);
      let r2 = e2.indexOf(`/`, t2), i2 = e2.indexOf(`\\`, t2);
      return r2 === -1 ? i2 : i2 === -1 ? r2 : Math.min(r2, i2);
    };
    var ie = (e2, t2, n2) => n2 === `both` ? Math.max(e2.lastIndexOf(`/`, t2), e2.lastIndexOf(`\\`, t2)) : e2.lastIndexOf(n2, t2);
    var Q = {};
    var $ = class {
      options;
      set;
      pattern;
      windowsPathsNoEscape;
      nonegate;
      negate;
      comment;
      empty;
      preserveMultipleSlashes;
      partial;
      globSet;
      globParts;
      nocase;
      isWindows;
      platform;
      windowsNoMagicRoot;
      maxGlobstarRecursion;
      #e;
      #t;
      #n;
      #r;
      #i = [];
      #a = [];
      #o = [];
      #s = /* @__PURE__ */ new Map();
      #c = false;
      #l;
      #u = /* @__PURE__ */ new WeakMap();
      constructor(e2, t2 = {}) {
        (0, l.assertValidPattern)(e2), t2 ||= {}, this.options = t2, this.maxGlobstarRecursion = p(t2.maxGlobstarRecursion) ?? 200, this.pattern = e2, this.platform = t2.platform || k, this.isWindows = this.platform === `win32`, this.windowsPathsNoEscape = !!t2.windowsPathsNoEscape || t2[m] === false, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, `/`)), this.preserveMultipleSlashes = !!t2.preserveMultipleSlashes, this.negate = false, this.nonegate = !!t2.nonegate, this.comment = false, this.empty = false, this.partial = !!t2.partial, this.nocase = !!this.options.nocase, this.windowsNoMagicRoot = t2.windowsNoMagicRoot === void 0 ? !!(this.isWindows && this.nocase) : t2.windowsNoMagicRoot, this.globSet = [], this.globParts = [], this.set = [], this.#e = !this.preserveMultipleSlashes, this.#n = (t2.optimizationLevel ?? 1) >= 2;
        let n2 = t2.normalize;
        this.#r = n2 === true ? `NFC` : n2 || void 0, this.make();
        let r2 = this.set.map((e3) => this.#f(e3));
        this.#o = this.set.map((e3, t3) => this.#e && e3.length - 1 > r2[t3]), this.#i = this.set.map((e3, t3) => {
          let n3 = this.#o[t3] ? e3.length - 1 : e3.length, i2 = e3.slice(r2[t3] + 1, n3).filter((e4) => typeof e4 == `string` && !!e4);
          return [...new Set(i2)];
        }), this.#t = this.#i.some((e3) => e3.length), this.#a = this.set.map((e3, n3) => {
          let [i2, a2, o2] = e3;
          if (this.#o[n3] && e3.length === 2 && i2 === exports.GLOBSTAR && a2 !== exports.GLOBSTAR) return `tail`;
          if (this.#o[n3] && t2.matchBase && e3.length === 1 && i2 !== exports.GLOBSTAR && i2 !== ``) return `base`;
          if (this.#e && r2[n3] === -1) {
            if (e3.length === 3 && i2 === exports.GLOBSTAR && o2 === exports.GLOBSTAR && a2 !== exports.GLOBSTAR && a2 !== `` && this.maxGlobstarRecursion > 0) return `mid`;
            if (e3.length === 2 && a2 === exports.GLOBSTAR && i2 !== exports.GLOBSTAR && i2 !== ``) return `head`;
          }
        });
      }
      #d(e2) {
        return this.#r ? e2.normalize(this.#r) : e2;
      }
      #f(e2) {
        if (!this.isWindows) return -1;
        if (G(e2[0])) return 0;
        if (e2[0] === `` && e2[1] === `` && e2[2] === `?` && G(e2[3])) return 3;
        let t2 = q(e2);
        return t2 === -1 ? -1 : t2 + 1;
      }
      hasMagic() {
        if (this.options.magicalBraces && this.set.length > 1) return true;
        for (let e2 of this.set) for (let t2 of e2) if (typeof t2 != `string`) return true;
        return false;
      }
      make() {
        let e2 = this.pattern, t2 = this.options;
        if (!t2.nocomment && e2.charAt(0) === `#`) {
          this.comment = true;
          return;
        }
        if (!e2) {
          this.empty = true;
          return;
        }
        this.parseNegate(), this.globSet = [...new Set(this.#E())];
        let n2 = this.globSet.map((e3) => this.#D(e3));
        this.globParts = this.preprocess(n2), this.#c = true;
        let r2 = this.globParts.map((e3, t3, n3) => {
          if (this.isWindows && this.windowsNoMagicRoot) {
            let t4 = e3[2] === `?` && K(e3[3]) ? 6 : 4, n4 = e3[0] === `` && e3[1] === `` && (e3[2] === `?` || !R.test(e3[2])) && e3.slice(3, t4).every((e4) => !R.test(e4)), r3 = /^[a-z]:/i.test(e3[0]);
            if (n4) return [...e3.slice(0, t4).map((e4) => this.#d(e4)), ...e3.slice(t4).map((e4) => this.parse(e4))];
            if (r3) return [this.#d(e3[0]), ...e3.slice(1).map((e4) => this.parse(e4))];
          }
          return e3.map((e4) => this.parse(e4));
        });
        if (this.set = r2.filter((e3) => e3.indexOf(false) === -1), this.isWindows) for (let e3 = 0; e3 < this.set.length; e3++) {
          let t3 = this.set[e3];
          t3[0] === `` && t3[1] === `` && this.globParts[e3][2] === `?` && (G(t3[3]) || K(this.globParts[e3][3])) && (K(this.globParts[e3][3]) && (t3[3] = `UNC`), t3[2] = `?`);
        }
        t2.noext || this.mergeRows(), this.#c = false, this.set.forEach((e3, t3) => {
          for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === Q && (e3[n3] = this.parse(this.globParts[t3][n3]));
        });
      }
      mergeRows() {
        let e2 = true;
        for (; e2; ) {
          if (e2 = false, this.set.length < 2) return;
          let t2 = this.#p(), n2 = Math.max(0, ...this.set.map((e3) => e3.length));
          for (let r2 = 0; r2 < n2; r2++) {
            let n3 = /* @__PURE__ */ new Map(), i2 = this.set.length + 1;
            this.set.forEach((e3, a3) => {
              if (!(e3[r2] instanceof c.Matcher || e3[r2] === Q) || !te(this.globParts[a3][r2])) return;
              let { pre: o2, suf: s2 } = t2[a3], l2 = o2[r2] * i2 + s2[r2 + 1], u2 = n3.get(l2);
              u2 ? u2.push(a3) : n3.set(l2, [a3]);
            });
            let a2 = /* @__PURE__ */ new Set();
            for (let e3 of n3.values()) {
              if (e3.length < 2) continue;
              let [t3, ...n4] = e3, i3 = `@(${e3.map((e4) => this.globParts[e4][r2]).join(`|`)})`;
              if (!(i3.length > l.MAX_PATTERN_LENGTH || V(i3) > 256)) {
                this.globParts[t3][r2] = i3, this.set[t3][r2] = this.parse(i3);
                for (let e4 of n4) a2.add(e4);
              }
            }
            if (a2.size) {
              if (e2 = true, this.set = this.set.filter((e3, t3) => !a2.has(t3)), this.globParts = this.globParts.filter((e3, t3) => !a2.has(t3)), this.set.length < 2) return;
              t2 = this.#p();
            }
          }
        }
      }
      #p() {
        let e2 = /* @__PURE__ */ new Map(), t2 = this.globParts.map((t3) => t3.map((t4) => {
          let n3 = e2.get(t4);
          return n3 === void 0 && e2.set(t4, n3 = e2.size), n3;
        })), n2 = e2.size, r2 = Math.max(0, ...t2.map((e3) => e3.length)), i2 = t2.map((e3) => ({ pre: [0], suf: Array(e3.length + 1).fill(0) }));
        for (let e3 = 0; e3 < r2; e3++) {
          let r3 = /* @__PURE__ */ new Map();
          t2.forEach((t3, a2) => {
            if (e3 >= t3.length) return;
            let { pre: o2 } = i2[a2], s2 = o2[e3] * n2 + t3[e3], c2 = r3.get(s2);
            c2 === void 0 && r3.set(s2, c2 = r3.size + 1), o2.push(c2);
          });
        }
        for (let e3 = r2 - 1; e3 >= 0; e3--) {
          let r3 = /* @__PURE__ */ new Map();
          t2.forEach((t3, a2) => {
            if (e3 >= t3.length) return;
            let { suf: o2 } = i2[a2], s2 = o2[e3 + 1] * n2 + t3[e3], c2 = r3.get(s2);
            c2 === void 0 && r3.set(s2, c2 = r3.size + 1), o2[e3] = c2;
          });
        }
        return i2;
      }
      preprocess(e2) {
        if (this.options.noglobstar) for (let t3 of e2) for (let e3 = 0; e3 < t3.length; e3++) t3[e3] === `**` && (t3[e3] = `*`);
        let { optimizationLevel: t2 = 1 } = this.options;
        return t2 >= 2 ? (e2 = this.firstPhasePreProcess(e2), e2 = this.secondPhasePreProcess(e2)) : e2 = t2 >= 1 ? this.levelOneOptimize(e2) : this.adjascentGlobstarOptimize(e2), e2;
      }
      adjascentGlobstarOptimize(e2) {
        return e2.map((e3) => {
          let t2 = -1;
          for (; (t2 = e3.indexOf(`**`, t2 + 1)) !== -1; ) {
            let n2 = t2;
            for (; e3[n2 + 1] === `**`; ) n2++;
            n2 !== t2 && e3.splice(t2, n2 - t2);
          }
          return e3;
        });
      }
      levelOneOptimize(e2) {
        return e2.map((e3) => {
          let t2 = this.#f(e3) + 1;
          return (e3 = e3.reduce((e4, n2) => {
            let r2 = e4[e4.length - 1];
            return n2 === `**` && r2 === `**` ? e4 : n2 === `..` && e4.length > t2 && r2 && r2 !== `..` && r2 !== `.` && r2 !== `**` ? (e4.pop(), e4) : (e4.push(n2), e4);
          }, [])).length === 0 ? [``] : e3;
        });
      }
      #m(e2) {
        let t2 = !this.isWindows || !e2.includes(`\\`) ? `/` : e2.includes(`/`) ? `both` : `\\`, n2 = this.#e ? 0 : -1, r2 = ``, i2 = 0, a2, o2 = 0, s2 = !!this.options.dot;
        e: for (let c2 = 0; c2 < this.set.length; c2++) {
          let l2 = this.set[c2], u2 = l2[l2.length - 1], d2 = n2 !== -1 && this.#o[c2] && u2 !== exports.GLOBSTAR;
          if (d2 && n2 === 0) {
            let s3 = ie(e2, e2.length, t2);
            if (i2 = s3 + 1, (r2 = e2.slice(i2)) === `` && s3 >= 0) {
              let n3 = s3;
              for (; n3 > 0 && X(e2.charCodeAt(n3 - 1), t2); ) n3--;
              o2 = n3 === 0 ? 0 : ie(e2, n3 - 1, t2) + 1, a2 = e2.slice(o2, n3);
            }
            let c3 = this.#n && (W(r2) || r2 === `` && a2 !== void 0 && W(a2));
            n2 = c3 ? -1 : 1, d2 = !c3;
          }
          let f2 = -1;
          if (d2 && typeof u2 == `string` && (f2 = re(u2, r2, i2, a2, o2)) === -1) continue;
          if (this.#t) {
            for (let t3 of this.#i[c2]) if (!e2.includes(t3)) continue e;
          }
          if (d2 && typeof u2 == `object` && (f2 = re(u2, r2, i2, a2, o2)) === -1) continue;
          let p2 = this.#a[c2];
          if (p2 === `base` && d2) return `yes`;
          if (p2 === `tail` && d2) {
            if (this.#n && Y(e2, 0, f2, true, t2)) return `maybe`;
            if (!Y(e2, 0, f2, s2, t2)) return `yes`;
          } else if (p2 === `mid` || p2 === `head`) {
            let n3 = this.#g(e2, l2, p2 === `head`, s2, t2);
            if (n3 !== `no`) return n3;
          } else return `maybe`;
        }
        return `no`;
      }
      #h(e2, t2, n2) {
        let r2 = !!this.options.dot, i2 = e2.length;
        if (n2 === `head`) {
          if (i2 < 2 || !U(t2[0], e2[0])) return false;
          for (let t3 = 1; t3 < i2; t3++) if (!J(e2[t3], r2)) return false;
          return true;
        }
        let a2 = t2[1];
        if (n2 === `tail`) {
          let t3 = i2 - 1;
          if (!U(a2, e2[t3]) && (e2[t3] !== `` || i2 === 1 || !U(a2, e2[--t3]))) return false;
          for (let n3 = 0; n3 < t3; n3++) if (!J(e2[n3], r2)) return false;
          return true;
        }
        for (let t3 = 0; t3 < i2; t3++) {
          if (U(a2, e2[t3]) && t3 + 1 < i2) {
            let n3 = t3 + 1;
            for (; n3 < i2 && J(e2[n3], r2); ) n3++;
            if (n3 === i2) return true;
          }
          if (!J(e2[t3], r2)) return false;
        }
        return false;
      }
      #g(e2, t2, n2, r2, i2) {
        if (this.#n && Y(e2, 0, e2.length, true, i2)) return `maybe`;
        let a2 = t2[+!n2], o2 = 0;
        for (let t3 = Z(e2, o2, i2); t3 !== -1; t3 = Z(e2, o2, i2)) {
          let s2 = t3 + 1;
          for (; s2 < e2.length && X(e2.charCodeAt(s2), i2); ) s2++;
          if ((typeof a2 == `string` ? t3 - o2 === a2.length && e2.startsWith(a2, o2) : t3 > o2 && a2.testUnchecked(e2.slice(o2, t3))) && !Y(e2, s2, e2.length, r2, i2)) return `yes`;
          if (n2 || Y(e2, o2, s2, r2, i2)) return `no`;
          o2 = s2;
        }
        return `no`;
      }
      #_(e2) {
        let t2 = H;
        return t2?.f === e2 && t2.isWindows === this.isWindows && t2.preserveMultipleSlashes === this.preserveMultipleSlashes && t2.normalize === this.#r ? t2 : void 0;
      }
      #v(e2) {
        let { isWindows: t2, preserveMultipleSlashes: n2 } = this, r2 = this.#D(t2 ? e2.split(`\\`).join(`/`) : e2), i2 = this.#r;
        return i2 && (r2 = r2.map((e3) => e3.normalize(i2))), H = { f: e2, isWindows: t2, preserveMultipleSlashes: n2, normalize: i2, parts: r2 };
      }
      #y(e2, t2) {
        return this.isWindows && t2 === 2 && e2[t2] === `.` && e2[0] === `` && e2[1] === ``;
      }
      #b(e2) {
        let t2 = [...e2], n2 = false;
        do {
          if (n2 = false, !this.preserveMultipleSlashes) {
            for (let e4 = 1; e4 < t2.length - 1; e4++) {
              let r3 = t2[e4];
              e4 === 1 && r3 === `` && t2[0] === `` || this.#y(t2, e4) || (r3 === `.` || r3 === ``) && (n2 = true, t2.splice(e4, 1), e4--);
            }
            t2[0] === `.` && t2.length === 2 && (t2[1] === `.` || t2[1] === ``) && (n2 = true, t2.pop());
          }
          let e3 = this.#f(t2) + 1, r2 = e3;
          for (; (r2 = t2.indexOf(`..`, r2 + 1)) !== -1; ) {
            let i2 = t2[r2 - 1];
            i2 && i2 !== `.` && i2 !== `..` && (n2 = true, t2.splice(r2 - 1, 2), r2 = Math.max(r2 - 2, e3));
          }
        } while (n2);
        return t2.length === 0 ? [``] : t2;
      }
      firstPhasePreProcess(e2) {
        let t2 = p(this.options.braceExpandMax) ?? f, n2 = 0, r2 = false;
        do {
          r2 = false;
          for (let i2 of e2) {
            let a2 = -1;
            for (; (a2 = i2.indexOf(`**`, a2 + 1)) !== -1; ) {
              let o3 = a2;
              for (; i2[o3 + 1] === `**`; ) o3++;
              o3 > a2 && i2.splice(a2 + 1, o3 - a2);
              let s3 = i2[a2 + 1], c2 = i2[a2 + 2], l2 = i2[a2 + 3];
              if (s3 !== `..` || !c2 || c2 === `.` || c2 === `..` || !l2 || l2 === `.` || l2 === `..`) continue;
              let u2 = i2.length - 1;
              if (e2.length >= t2 || n2 + u2 > 1e6) throw RangeError(`optimizationLevel 2: too many patterns from '**/..'`);
              r2 = true, i2.splice(a2, 1);
              let d2 = i2.slice(0);
              d2[a2] = `**`, n2 += u2, e2.push(d2), a2--;
            }
            if (!this.preserveMultipleSlashes) {
              for (let e3 = 1; e3 < i2.length - 1; e3++) {
                let t3 = i2[e3];
                e3 === 1 && t3 === `` && i2[0] === `` || this.#y(i2, e3) || (t3 === `.` || t3 === ``) && (r2 = true, i2.splice(e3, 1), e3--);
              }
              i2[0] === `.` && i2.length === 2 && (i2[1] === `.` || i2[1] === ``) && (r2 = true, i2.pop());
            }
            let o2 = this.#f(i2) + 1, s2 = o2;
            for (; (s2 = i2.indexOf(`..`, s2 + 1)) !== -1; ) {
              let e3 = i2[s2 - 1];
              if (e3 && e3 !== `.` && e3 !== `..` && e3 !== `**`) {
                r2 = true;
                let e4 = s2 === 1 && i2[s2 + 1] === `**` ? [`.`] : [];
                i2.splice(s2 - 1, 2, ...e4), i2.length === 0 && i2.push(``), s2 = Math.max(s2 - 2, o2);
              }
            }
          }
        } while (r2);
        return e2;
      }
      secondPhasePreProcess(e2) {
        let t2 = /* @__PURE__ */ new Set(), n2 = e2.filter((e3) => {
          let n3 = e3.join(`/`);
          return !t2.has(n3) && (t2.add(n3), true);
        }), r2 = /* @__PURE__ */ new Map();
        for (let e3 of n2) {
          let t3 = [];
          for (let n3 = 0; n3 < e3.length; n3++) e3[n3] === `*` && t3.push(n3);
          t3.length && r2.set(t3.join(`,`), t3);
        }
        if (!r2.size || n2.length * r2.size > 1e5) return n2;
        let { dot: i2 } = this.options;
        return n2.filter((e3) => {
          for (let n3 of r2.values()) {
            if (n3[n3.length - 1] >= e3.length) continue;
            let r3 = [...e3], a2 = true, o2 = false;
            for (let t3 of n3) {
              let n4 = e3[t3];
              if (n4 !== `*`) {
                if (!n4 || n4 === `**` || n4 === `.` || n4 === `..` || !i2 && n4.startsWith(`.`)) {
                  a2 = false;
                  break;
                }
                r3[t3] = `*`, o2 = true;
              }
            }
            if (a2 && o2 && t2.has(r3.join(`/`))) return false;
          }
          return true;
        });
      }
      parseNegate() {
        if (this.nonegate) return;
        let e2 = this.pattern, t2 = false, n2 = 0;
        for (let r2 = 0; r2 < e2.length && e2.charAt(r2) === `!`; r2++) t2 = !t2, n2++;
        n2 && (this.pattern = e2.slice(n2)), this.negate = t2;
      }
      #x(e2, t2, n2, r2) {
        let i2 = 0, a2 = 0, o2 = this.isWindows ? q(t2) : -1, s2 = o2 === -1 ? -1 : q(n2);
        if (s2 !== -1) {
          let e3 = n2[s2], r3 = n2[s2 + 1];
          typeof e3 != `string` || typeof r3 != `string` ? (i2 = o2, a2 = s2) : t2[o2].toLowerCase() === e3.toLowerCase() && t2[o2 + 1].toLowerCase() === r3.toLowerCase() && (i2 = o2 + 2, a2 = s2 + 2);
        } else if (this.isWindows) {
          let t3 = typeof e2[0] == `string` && /^[a-z]:$/i.test(e2[0]), r3 = !t3 && e2[0] === `` && e2[1] === `` && e2[2] === `?` && /^[a-z]:$/i.test(e2[3]), o3 = typeof n2[0] == `string` && /^[a-z]:$/i.test(n2[0]), s3 = !o3 && n2[0] === `` && n2[1] === `` && n2[2] === `?` && typeof n2[3] == `string` && /^[a-z]:$/i.test(n2[3]), c2 = r3 ? 3 : t3 ? 0 : void 0, l2 = s3 ? 3 : o3 ? 0 : void 0;
          if (typeof c2 == `number` && typeof l2 == `number`) {
            let [t4, r4] = [e2[c2], n2[l2]];
            t4.toLowerCase() === r4.toLowerCase() && (a2 = l2 + 1, i2 = c2 + 1);
          }
        }
        return e2 = t2, n2.includes(exports.GLOBSTAR) ? this.#S(e2, n2, r2, i2, a2) : this.#T(e2, n2, r2, i2, a2);
      }
      #S(e2, t2, n2, r2, i2) {
        let { head: a2, body: o2, tail: s2, segments: c2 } = this.#C(t2, n2, i2);
        if (a2.length) {
          let t3 = r2 + a2.length;
          if (!this.#T(e2, a2, n2, r2, 0, t3)) return false;
          r2 += a2.length, i2 += a2.length;
        }
        let l2 = 0;
        if (s2.length) {
          if (s2.length + r2 > e2.length) return false;
          let t3 = e2.length - s2.length;
          if (this.#T(e2, s2, n2, t3, 0)) l2 = s2.length;
          else {
            if (e2[e2.length - 1] !== `` || r2 + s2.length === e2.length || (t3--, !this.#T(e2, s2, n2, t3, 0))) return false;
            l2 = s2.length + 1;
          }
        }
        if (!o2.length) {
          let t3 = !!l2;
          for (let n3 = r2; n3 < e2.length - l2; n3++) {
            let r3 = String(e2[n3]);
            if (t3 = true, r3 === `.` || r3 === `..` || !this.options.dot && r3.startsWith(`.`)) return false;
          }
          return n2 || t3;
        }
        return !!this.#w(e2, c2, e2.length - l2, r2, 0, n2, 0, !!l2, Array(c2.length).fill(-1));
      }
      #C(e2, t2, n2) {
        let r2 = this.#u.get(e2);
        r2 || (r2 = [], this.#u.set(e2, r2));
        let i2 = n2 * 2 + +!!t2, a2 = r2[i2];
        if (a2) return a2;
        let o2 = e2.indexOf(exports.GLOBSTAR, n2), s2 = e2.lastIndexOf(exports.GLOBSTAR), c2 = e2.slice(n2, o2), l2 = e2.slice(o2 + 1, t2 ? void 0 : s2), u2 = t2 ? [] : e2.slice(s2 + 1), d2 = [[[], 0]], f2 = d2[0], p2 = 0, m2 = [0];
        for (let e3 of l2) e3 === exports.GLOBSTAR ? (m2.push(p2), f2 = [[], 0], d2.push(f2)) : (f2[0].push(e3), p2++);
        d2.forEach((e3, t3) => {
          e3[1] = p2 - m2[t3];
        });
        let h2 = { head: c2, body: l2, tail: u2, segments: d2 };
        return r2[i2] = h2, h2;
      }
      #w(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
        let l2 = t2[i2];
        if (!l2) {
          if (a2) return r2 >= n2 || r2 === n2 - 1 && e2[r2] === ``;
          for (let t3 = r2; t3 < n2; t3++) {
            s2 = true;
            let n3 = e2[t3];
            if (n3 === `.` || n3 === `..` || !this.options.dot && n3.startsWith(`.`)) return false;
          }
          return s2;
        }
        let [u2, d2] = l2, f2 = a2 ? n2 : n2 - d2;
        for (; r2 <= f2; ) {
          if (r2 <= c2[i2]) return false;
          if (c2[i2] = r2, this.#T(e2, u2, a2, r2, 0, r2 + u2.length) && o2 < this.maxGlobstarRecursion) {
            let l4 = this.#w(e2, t2, n2, r2 + u2.length, i2 + 1, a2, o2 + 1, s2, c2);
            if (l4 !== false) return l4;
          }
          if (r2 === f2) break;
          let l3 = e2[r2];
          if (l3 === `.` || l3 === `..` || !this.options.dot && l3.startsWith(`.`)) return false;
          r2++;
        }
        return a2 || null;
      }
      #T(e2, t2, n2, r2, i2, a2 = e2.length) {
        let o2, s2, c2, l2;
        for (o2 = r2, s2 = i2, l2 = Math.min(a2, e2.length), c2 = t2.length; o2 < l2 && s2 < c2; o2++, s2++) {
          let n3 = t2[s2], r3 = e2[o2];
          if (n3 === false || n3 === exports.GLOBSTAR || !U(n3, r3)) return false;
        }
        if (o2 === l2 && s2 === c2) return true;
        if (o2 === l2) return n2;
        if (s2 === c2) return o2 === l2 - 1 && e2[o2] === ``;
        throw Error(`wtf?`);
      }
      braceExpand() {
        return (0, exports.braceExpand)(this.pattern, this.options);
      }
      #E() {
        let { pattern: e2 } = this;
        if (this.options.nobrace) return this.braceExpand();
        let t2 = 57344;
        for (; e2.includes(String.fromCharCode(t2)); ) if (++t2 > 63743) return this.braceExpand();
        let n2 = String.fromCharCode(t2), r2 = false, i2 = e2.replace(F, (e3, t3, i3) => {
          let a3 = Number(t3), o2 = Number(i3);
          return !Number.isSafeInteger(a3) || !Number.isSafeInteger(o2) || Math.abs(a3 - o2) + 1 < 100 ? e3 : (r2 = true, `${n2}${t3}..${i3}${n2}`);
        });
        if (!r2) return this.braceExpand();
        let a2 = (0, exports.braceExpand)(i2, this.options);
        for (let e3 of a2) for (let t3 of e3.split(`/`)) {
          let e4 = t3.indexOf(`[`);
          if (e4 !== -1 && e4 < t3.lastIndexOf(n2) || !this.options.noext && I(t3, n2)) return this.braceExpand();
        }
        return this.#l = n2, a2;
      }
      parse(e2) {
        (0, l.assertValidPattern)(e2);
        let t2 = this.options;
        if (e2 === `**`) return exports.GLOBSTAR;
        if (e2 === ``) return ``;
        let { nocase: n2, nocaseMagicOnly: r2, noext: i2 = false, dot: a2, normalize: o2 } = t2, s2 = this.#l, u2 = s2 && e2.includes(s2) ? void 0 : B(e2, i2);
        if (u2 !== void 0 && (!n2 || r2 || e2.toUpperCase() === e2.toLowerCase())) return this.#d(u2);
        if (this.#c) return Q;
        let d2 = this.#s.get(e2);
        return d2 || (i2 || ee(e2), d2 = new c.Matcher(e2, { nocase: n2, noext: i2, dot: a2, normalize: o2, ...s2 && { rangeMark: s2 } }), this.#s.set(e2, d2)), d2;
      }
      #D(e2) {
        return this.preserveMultipleSlashes ? e2.split(`/`) : this.isWindows && /^\/\/[^/]+/.test(e2) ? [``, ...e2.split(/\/+/)] : e2.split(/\/+/);
      }
      match(e2, t2 = this.partial) {
        if (this.comment) return false;
        if (this.empty) return e2 === ``;
        if (e2 === `/` && t2) return true;
        let n2 = this.options, r2 = this.#_(e2);
        if (!r2) {
          if (!t2 && !this.#r && (this.#e || this.#t) && ne !== e2) {
            ne = e2;
            let t3 = this.#m(e2);
            if (t3 === `no`) return !n2.flipNegate && this.negate;
            if (t3 === `yes`) return n2.flipNegate ? true : !this.negate;
          }
          r2 = this.#v(e2);
        }
        let i2 = r2.parts, a2 = this.#n ? r2.resolved ??= this.#b(i2) : i2, o2 = this.set, s2 = i2[i2.length - 1];
        if (!s2) for (let e3 = i2.length - 2; !s2 && e3 >= 0; e3--) s2 = i2[e3];
        for (let e3 = 0; e3 < o2.length; e3++) {
          let r3 = o2[e3], c2 = t2 ? void 0 : this.#a[e3];
          if (c2 === `base` ? U(r3[0], s2) : c2 ? this.#h(a2, r3, c2) : n2.matchBase && r3.length === 1 ? this.#x([s2], [s2], r3, t2) : this.#x(i2, a2, r3, t2)) return n2.flipNegate ? true : !this.negate;
        }
        return !n2.flipNegate && this.negate;
      }
      static defaults(e2) {
        return exports.minimatch.defaults(e2).Minimatch;
      }
    };
    exports.Minimatch = $;
    var ae = a();
    Object.defineProperty(exports, "escape", { enumerable: true, get: function() {
      return ae.escape;
    } });
    var oe = o();
    Object.defineProperty(exports, "unescape", { enumerable: true, get: function() {
      return oe.unescape;
    } }), exports.minimatch.Minimatch = $, exports.minimatch.escape = u.escape, exports.minimatch.unescape = d.unescape;
  }
});

// node_modules/@one-ini/wasm/one_ini.js
var require_one_ini = __commonJS({
  "node_modules/@one-ini/wasm/one_ini.js"(exports) {
    var TokenTypes = Object.freeze({
      Key: 0,
      "0": "Key",
      Value: 1,
      "1": "Value",
      Section: 2,
      "2": "Section",
      CommentIndicator: 3,
      "3": "CommentIndicator",
      CommentValue: 4,
      "4": "CommentValue"
    });
    exports.TokenTypes = TokenTypes;
    function parse_to_json(contents) {
      const ptr0 = passStringToWasm0(contents, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len0 = WASM_VECTOR_LEN;
      const ret = wasm.parse_to_json(ptr0, len0);
      return ret;
    }
    exports.parse_to_json = parse_to_json;
    function parse_to_uint32array(contents) {
      const ptr0 = passArray8ToWasm0(contents, wasm.__wbindgen_malloc);
      const len0 = WASM_VECTOR_LEN;
      const ret = wasm.parse_to_uint32array(ptr0, len0);
      if (ret[3]) {
        throw takeFromExternrefTable0(ret[2]);
      }
      var v2 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
      wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
      return v2;
    }
    exports.parse_to_uint32array = parse_to_uint32array;
    function version() {
      let deferred1_0;
      let deferred1_1;
      try {
        const ret = wasm.version();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
      } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
      }
    }
    exports.version = version;
    function __wbg_get_imports() {
      const import0 = {
        __proto__: null,
        __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
          const ret = Error(getStringFromWasm0(arg0, arg1));
          return ret;
        },
        __wbg___wbindgen_debug_string_f249a2a76caa9a55: function(arg0, arg1) {
          const ret = debugString(arg1);
          const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
          const len1 = WASM_VECTOR_LEN;
          getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
          getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
          throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_fromCodePoint_84793ae8d520c4b9: function() {
          return handleError(function(arg0) {
            const ret = String.fromCodePoint(arg0 >>> 0);
            return ret;
          }, arguments);
        },
        __wbg_new_37eb45aaf5eeb820: function() {
          const ret = new Array();
          return ret;
        },
        __wbg_new_cd4348290afae586: function() {
          const ret = new Object();
          return ret;
        },
        __wbg_set_d2d33b52458e984a: function(arg0, arg1, arg2) {
          arg0[arg1 >>> 0] = arg2;
        },
        __wbg_set_e4b9a833d288759a: function(arg0, arg1, arg2) {
          arg0[arg1] = arg2;
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
          const ret = getStringFromWasm0(arg0, arg1);
          return ret;
        },
        __wbindgen_init_externref_table: function() {
          const table = wasm.__wbindgen_externrefs;
          table.set(0, void 0);
          table.set(1024, void 0);
          table.set(1025, null);
          table.set(1026, true);
          table.set(1027, false);
        }
      };
      return {
        __proto__: null,
        "./one_ini_bg.js": import0
      };
    }
    function addToExternrefTable0(obj) {
      const idx = wasm.__externref_table_alloc();
      wasm.__wbindgen_externrefs.set(idx, obj);
      return idx;
    }
    function debugString(val) {
      switch (typeof val) {
        // primitive types
        case "number":
        case "boolean":
        case "undefined":
          return `${val}`;
        case "string":
          return JSON.stringify(val);
        case "bigint":
          return `${val}n`;
        case "symbol":
          return val.description !== void 0 ? `Symbol(${val.description})` : "Symbol";
        case "function":
          return typeof val.name === "string" && val.name !== "" ? `Function(${val.name})` : "Function";
        case "object": {
          if (val === null) {
            return "null";
          }
          if (Array.isArray(val)) {
            return "[" + Array.from(val, debugString).join(", ") + "]";
          }
          if (val instanceof Error) {
            return `${val.name}: ${val.message}
${val.stack}`;
          }
          const toStringOutput = toString.call(val);
          const className = /\[object ([^\]]+)\]/.exec(toStringOutput)?.[1];
          if (className === void 0) {
            return toStringOutput;
          }
          if (className === "Object") {
            try {
              return "Object(" + JSON.stringify(val) + ")";
            } catch (_) {
              return "Object";
            }
          }
          return className;
        }
      }
    }
    function getArrayU32FromWasm0(ptr, len) {
      ptr = ptr >>> 0;
      return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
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
      return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
    }
    var cachedUint32ArrayMemory0 = null;
    function getUint32ArrayMemory0() {
      if (cachedUint32ArrayMemory0 === null || cachedUint32ArrayMemory0.byteLength === 0) {
        cachedUint32ArrayMemory0 = new Uint32Array(wasm.memory.buffer);
      }
      return cachedUint32ArrayMemory0;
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
        wasm.__wbindgen_exn_store(idx);
      }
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
      wasm.__externref_table_dealloc(idx);
      return value;
    }
    var cachedTextDecoder = new TextDecoder("utf-8", { ignoreBOM: true });
    cachedTextDecoder.decode();
    function decodeText(bytes) {
      return cachedTextDecoder.decode(bytes);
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
    var wasmPath = `${import.meta.dirname}/one_ini_bg.wasm`;
    var wasmBytes = __require("fs").readFileSync(wasmPath);
    var wasmModule = new WebAssembly.Module(wasmBytes);
    var wasmInstance = new WebAssembly.Instance(wasmModule, __wbg_get_imports());
    var wasm = wasmInstance.exports;
    wasm.__wbindgen_start();
  }
});

// node_modules/verkit/dist/comparison-CmVirWIW.js
function makeSafeRegexSource(source) {
  const replacements = [
    [String.raw`\s`, 1],
    [String.raw`\d`, 256],
    [LETTER_DASH_NUMBER, 250]
  ];
  for (const [token, maximum] of replacements) source = source.split(`${token}*`).join(`${token}{0,${maximum}}`).split(`${token}+`).join(`${token}{1,${maximum}}`);
  return source;
}
function safeRegex(source, flags) {
  return new RegExp(makeSafeRegexSource(source), flags);
}
function formatComparableVersion(version) {
  const base = `${version.major}.${version.minor}.${version.patch}`;
  return version.prerelease?.length ? `${base}-${version.prerelease.join(".")}` : base;
}
function formatFullVersion(version) {
  const comparable = formatComparableVersion(version);
  return version.build?.length ? `${comparable}+${version.build.join(".")}` : comparable;
}
function parse(version, options = {}) {
  if (typeof version !== "string") return version;
  if (version.length > 256) throw new TypeError(`Version exceeds the maximum length of 256 characters`);
  const match = version.trim().match(options.loose ? LOOSE : FULL);
  if (!match) throw new TypeError(`Invalid version syntax: ${version}`);
  const major = Number(match[1]);
  const minor = Number(match[2]);
  const patch = Number(match[3]);
  if (major > Number.MAX_SAFE_INTEGER || major < 0) throw new TypeError(`Invalid major version: ${match[1]}`);
  if (minor > Number.MAX_SAFE_INTEGER || minor < 0) throw new TypeError(`Invalid minor version: ${match[2]}`);
  if (patch > Number.MAX_SAFE_INTEGER || patch < 0) throw new TypeError(`Invalid patch version: ${match[3]}`);
  const prerelease = match[4] ? match[4].split(".").map((identifier) => {
    if (NUMERIC$1.test(identifier)) {
      const numeric = Number(identifier);
      if (numeric >= 0 && numeric < Number.MAX_SAFE_INTEGER) return numeric;
    }
    return identifier;
  }) : void 0;
  return {
    build: match[5]?.split("."),
    major,
    minor,
    patch,
    prerelease
  };
}
function tryParse(version, options = {}) {
  try {
    return parse(version, options);
  } catch {
    return null;
  }
}
function compareIdentifiers(left, right) {
  if (typeof left === "number" && typeof right === "number") return left === right ? 0 : left < right ? -1 : 1;
  const leftNumeric = NUMERIC.test(String(left));
  const rightNumeric = NUMERIC.test(String(right));
  const normalizedLeft = leftNumeric ? Number(left) : left;
  const normalizedRight = rightNumeric ? Number(right) : right;
  return normalizedLeft === normalizedRight ? 0 : leftNumeric && !rightNumeric ? -1 : rightNumeric && !leftNumeric ? 1 : normalizedLeft < normalizedRight ? -1 : 1;
}
function compareIdentifiersReversed(left, right) {
  return compareIdentifiers(right, left);
}
function compareMainParsed(left, right) {
  return left.major === right.major ? left.minor === right.minor ? left.patch === right.patch ? 0 : left.patch < right.patch ? -1 : 1 : left.minor < right.minor ? -1 : 1 : left.major < right.major ? -1 : 1;
}
function comparePrereleaseParsed(left, right) {
  const leftPrerelease = left.prerelease;
  const rightPrerelease = right.prerelease;
  if (leftPrerelease?.length && !rightPrerelease?.length) return -1;
  if (!leftPrerelease?.length && rightPrerelease?.length) return 1;
  if (!leftPrerelease?.length && !rightPrerelease?.length) return 0;
  for (let index = 0; ; index++) {
    const leftIdentifier = leftPrerelease?.[index];
    const rightIdentifier = rightPrerelease?.[index];
    if (leftIdentifier === void 0 && rightIdentifier === void 0) return 0;
    if (rightIdentifier === void 0) return 1;
    if (leftIdentifier === void 0) return -1;
    if (leftIdentifier !== rightIdentifier) return compareIdentifiers(leftIdentifier, rightIdentifier);
  }
}
function compareParsed(left, right) {
  return compareMainParsed(left, right) || comparePrereleaseParsed(left, right);
}
function compareBuildParsed(left, right) {
  const precedence = compareParsed(left, right);
  if (precedence !== 0) return precedence;
  for (let index = 0; ; index++) {
    const leftIdentifier = left.build?.[index];
    const rightIdentifier = right.build?.[index];
    if (leftIdentifier === void 0 && rightIdentifier === void 0) return 0;
    if (rightIdentifier === void 0) return 1;
    if (leftIdentifier === void 0) return -1;
    if (leftIdentifier !== rightIdentifier) return compareIdentifiers(leftIdentifier, rightIdentifier);
  }
}
function compare(left, right, options = {}) {
  return compareParsed(parse(left, options), parse(right, options));
}
function compareReversed(left, right, options = {}) {
  return compare(right, left, options);
}
function compareMain(left, right, options = {}) {
  return compareMainParsed(parse(left, options), parse(right, options));
}
function comparePrerelease(left, right, options = {}) {
  return comparePrereleaseParsed(parse(left, options), parse(right, options));
}
function compareBuild(left, right, options = {}) {
  return compareBuildParsed(parse(left, options), parse(right, options));
}
function compareWithOperator(left, operator, right, options = {}) {
  if (operator === "===") return left === right;
  if (operator === "!==") return left !== right;
  const comparison = compare(left, right, options);
  switch (operator) {
    case "":
    case "=":
    case "==":
      return comparison === 0;
    case "!=":
      return comparison !== 0;
    case ">":
      return comparison > 0;
    case ">=":
      return comparison >= 0;
    case "<":
      return comparison < 0;
    case "<=":
      return comparison <= 0;
    default:
      throw new TypeError(`Invalid operator: ${operator}`);
  }
}
function isEqual(left, right, options = {}) {
  return compare(left, right, options) === 0;
}
function isNotEqual(left, right, options = {}) {
  return compare(left, right, options) !== 0;
}
function isGreaterThan(left, right, options = {}) {
  return compare(left, right, options) > 0;
}
function isGreaterThanOrEqual(left, right, options = {}) {
  return compare(left, right, options) >= 0;
}
function isLessThan(left, right, options = {}) {
  return compare(left, right, options) < 0;
}
function isLessThanOrEqual(left, right, options = {}) {
  return compare(left, right, options) <= 0;
}
function sort(versions, options = {}) {
  return [...versions].sort((left, right) => compareBuild(left, right, options));
}
function sortReversed(versions, options = {}) {
  return [...versions].sort((left, right) => compareBuild(right, left, options));
}
var SEMVER_SPEC_VERSION, INCREMENT_TYPES, TRUNCATION_TYPES, LETTER_DASH_NUMBER, NUMERIC_IDENTIFIER, NUMERIC_IDENTIFIER_LOOSE, NON_NUMERIC_IDENTIFIER, MAIN_VERSION, MAIN_VERSION_LOOSE, PRERELEASE_IDENTIFIER, PRERELEASE_IDENTIFIER_LOOSE, PRERELEASE, PRERELEASE_LOOSE, BUILD_IDENTIFIER, BUILD, FULL_PLAIN, LOOSE_PLAIN, GREATER_LESS_THAN, XRANGE_IDENTIFIER, XRANGE_IDENTIFIER_LOOSE, XRANGE_PLAIN, XRANGE_PLAIN_LOOSE, LONE_TILDE, LONE_CARET, COERCE_PLAIN, COERCE, COERCE_FULL, FULL, LOOSE, NUMERIC$1, NUMERIC;
var init_comparison_CmVirWIW = __esm({
  "node_modules/verkit/dist/comparison-CmVirWIW.js"() {
    SEMVER_SPEC_VERSION = "2.0.0";
    INCREMENT_TYPES = [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease",
      "release"
    ];
    TRUNCATION_TYPES = [
      "major",
      "premajor",
      "minor",
      "preminor",
      "patch",
      "prepatch",
      "prerelease"
    ];
    LETTER_DASH_NUMBER = "[a-zA-Z0-9-]";
    NUMERIC_IDENTIFIER = String.raw`0|[1-9]\d*`;
    NUMERIC_IDENTIFIER_LOOSE = String.raw`\d+`;
    NON_NUMERIC_IDENTIFIER = String.raw`\d*[a-zA-Z-]${LETTER_DASH_NUMBER}*`;
    MAIN_VERSION = String.raw`(${NUMERIC_IDENTIFIER})\.(${NUMERIC_IDENTIFIER})\.(${NUMERIC_IDENTIFIER})`;
    MAIN_VERSION_LOOSE = String.raw`(${NUMERIC_IDENTIFIER_LOOSE})\.(${NUMERIC_IDENTIFIER_LOOSE})\.(${NUMERIC_IDENTIFIER_LOOSE})`;
    PRERELEASE_IDENTIFIER = `(?:${NON_NUMERIC_IDENTIFIER}|${NUMERIC_IDENTIFIER})`;
    PRERELEASE_IDENTIFIER_LOOSE = `(?:${NON_NUMERIC_IDENTIFIER}|${NUMERIC_IDENTIFIER_LOOSE})`;
    PRERELEASE = String.raw`(?:-(${PRERELEASE_IDENTIFIER}(?:\.${PRERELEASE_IDENTIFIER})*))`;
    PRERELEASE_LOOSE = String.raw`(?:-?(${PRERELEASE_IDENTIFIER_LOOSE}(?:\.${PRERELEASE_IDENTIFIER_LOOSE})*))`;
    BUILD_IDENTIFIER = `${LETTER_DASH_NUMBER}+`;
    BUILD = String.raw`(?:\+(${BUILD_IDENTIFIER}(?:\.${BUILD_IDENTIFIER})*))`;
    FULL_PLAIN = `v?${MAIN_VERSION}${PRERELEASE}?${BUILD}?`;
    LOOSE_PLAIN = String.raw`[v=\s]*${MAIN_VERSION_LOOSE}${PRERELEASE_LOOSE}?${BUILD}?`;
    GREATER_LESS_THAN = "((?:<|>)?=?)";
    XRANGE_IDENTIFIER = String.raw`${NUMERIC_IDENTIFIER}|x|X|\*`;
    XRANGE_IDENTIFIER_LOOSE = String.raw`${NUMERIC_IDENTIFIER_LOOSE}|x|X|\*`;
    XRANGE_PLAIN = String.raw`[v=\s]*(${XRANGE_IDENTIFIER})(?:\.(${XRANGE_IDENTIFIER})(?:\.(${XRANGE_IDENTIFIER})(?:${PRERELEASE})?${BUILD}?)?)?`;
    XRANGE_PLAIN_LOOSE = String.raw`[v=\s]*(${XRANGE_IDENTIFIER_LOOSE})(?:\.(${XRANGE_IDENTIFIER_LOOSE})(?:\.(${XRANGE_IDENTIFIER_LOOSE})(?:${PRERELEASE_LOOSE})?${BUILD}?)?)?`;
    LONE_TILDE = "(?:~>?)";
    LONE_CARET = String.raw`(?:\^)`;
    COERCE_PLAIN = String.raw`(^|[^\d])(\d{1,${16}})(?:\.(\d{1,${16}}))?(?:\.(\d{1,${16}}))?`;
    COERCE = String.raw`${COERCE_PLAIN}(?:$|[^\d])`;
    COERCE_FULL = String.raw`${COERCE_PLAIN}(?:${PRERELEASE})?(?:${BUILD})?(?:$|[^\d])`;
    FULL = safeRegex(`^${FULL_PLAIN}$`);
    LOOSE = safeRegex(`^${LOOSE_PLAIN}$`);
    NUMERIC$1 = /^\d+$/;
    NUMERIC = /^\d+$/;
  }
});

// node_modules/verkit/dist/set-BGFWKKE8.js
function formatComparator(comparator) {
  return comparator.version ? `${comparator.operator}${formatComparableVersion(comparator.version)}` : "";
}
function parseComparator(comparator, options = {}) {
  if (typeof comparator !== "string") return comparator;
  const normalized = comparator.trim().replaceAll(/\s+/g, " ");
  const match = normalized.match(options.loose ? LOOSE_COMPARATOR : STRICT_COMPARATOR);
  if (!match) throw new TypeError(`Invalid comparator: ${normalized}`);
  const operator = match[1] === "=" ? "" : match[1] || "";
  const version = match[2] ? parse(match[2], options) : null;
  return {
    operator,
    options,
    value: version ? `${operator}${formatComparableVersion(version)}` : "",
    version
  };
}
function tryParseComparator(comparator, options = {}) {
  try {
    return typeof comparator === "string" ? parseComparator(comparator, options) : comparator;
  } catch {
    return null;
  }
}
function testParsedComparator(comparator, version) {
  if (!comparator.version) return true;
  const comparison = compareParsed(version, comparator.version);
  switch (comparator.operator) {
    case "":
      return comparison === 0;
    case ">":
      return comparison > 0;
    case ">=":
      return comparison >= 0;
    case "<":
      return comparison < 0;
    case "<=":
      return comparison <= 0;
  }
}
function testComparatorVersion(comparator, version) {
  const parsed = tryParse(version, comparator.options);
  return parsed ? testParsedComparator(comparator, parsed) : false;
}
function comparatorAllowsPrerelease(comparator, version) {
  const allowed = comparator.version;
  return allowed !== null && !!allowed.prerelease?.length && allowed.major === version.major && allowed.minor === version.minor && allowed.patch === version.patch;
}
function testComparatorSet(set, version, options) {
  if (set.some((comparator) => !testParsedComparator(comparator, version))) return false;
  return !version.prerelease?.length || !!options.includePrerelease || set.some((comparator) => comparatorAllowsPrerelease(comparator, version));
}
function parsedComparatorsIntersect(left, right, options = {}) {
  if (!left.version || !right.version) return true;
  if (left.operator === "") return testComparatorSet([right], left.version, options);
  if (right.operator === "") return testComparatorSet([left], right.version, options);
  const leftValue = formatComparator(left);
  const rightValue = formatComparator(right);
  if (options.includePrerelease && (leftValue === "<0.0.0-0" || rightValue === "<0.0.0-0")) return false;
  if (!options.includePrerelease && (leftValue.startsWith("<0.0.0") || rightValue.startsWith("<0.0.0"))) return false;
  if (left.operator.startsWith(">") && right.operator.startsWith(">")) return true;
  if (left.operator.startsWith("<") && right.operator.startsWith("<")) return true;
  const comparison = compareParsed(left.version, right.version);
  if (comparison === 0 && left.operator.includes("=") && right.operator.includes("=")) return true;
  if (comparison < 0 && left.operator.startsWith(">") && right.operator.startsWith("<")) return true;
  return comparison > 0 && left.operator.startsWith("<") && right.operator.startsWith(">");
}
var STRICT_COMPARATOR, LOOSE_COMPARATOR;
var init_set_BGFWKKE8 = __esm({
  "node_modules/verkit/dist/set-BGFWKKE8.js"() {
    init_comparison_CmVirWIW();
    STRICT_COMPARATOR = safeRegex(String.raw`^${GREATER_LESS_THAN}\s*(${FULL_PLAIN})$|^$`);
    LOOSE_COMPARATOR = safeRegex(String.raw`^${GREATER_LESS_THAN}\s*(${LOOSE_PLAIN})$|^$`);
  }
});

// node_modules/verkit/dist/comparator-Yw-UaBys.js
function resolveComparator(comparator, options) {
  return typeof comparator === "string" ? parseComparator(comparator, options) : comparator;
}
function normalizeComparator(comparator, options = {}) {
  return formatComparator(resolveComparator(comparator, options));
}
function satisfiesComparator(version, comparator, options = {}) {
  return testComparatorVersion(resolveComparator(comparator, options), version);
}
function comparatorsIntersect(left, right, options = {}) {
  const parsedLeft = resolveComparator(left, options);
  const parsedRight = resolveComparator(right, options);
  return parsedComparatorsIntersect(parsedLeft, parsedRight, {
    ...parsedLeft.options,
    ...parsedRight.options,
    ...options
  });
}
var init_comparator_Yw_UaBys = __esm({
  "node_modules/verkit/dist/comparator-Yw-UaBys.js"() {
    init_set_BGFWKKE8();
  }
});

// node_modules/verkit/dist/range-C5wjdo9a.js
function formatRange(range) {
  return range.sets.map((set) => set.map(formatComparator).join(" ")).join("||");
}
function isWildcard(value) {
  return !value || String(value).toLowerCase() === "x" || String(value) === "*";
}
function hasInvalidWildcardOrder(major, minor, patch) {
  return isWildcard(major) && !isWildcard(minor) || isWildcard(minor) && Boolean(patch) && !isWildcard(patch);
}
function replaceTilde(comparator, options) {
  const expression = options.loose ? LOOSE_TILDE : STRICT_TILDE;
  const lowerPrerelease = options.includePrerelease ? "-0" : "";
  return comparator.replace(expression, (_match, major, minor, patch, prerelease) => {
    if (isWildcard(major)) return "";
    if (isWildcard(minor)) return `>=${major}.0.0${lowerPrerelease} <${Number(major) + 1}.0.0-0`;
    if (isWildcard(patch)) return `>=${major}.${minor}.0${lowerPrerelease} <${major}.${Number(minor) + 1}.0-0`;
    return prerelease ? `>=${major}.${minor}.${patch}-${prerelease} <${major}.${Number(minor) + 1}.0-0` : `>=${major}.${minor}.${patch} <${major}.${Number(minor) + 1}.0-0`;
  });
}
function replaceTildes(comparator, options) {
  return comparator.trim().split(/\s+/).map((part) => replaceTilde(part, options)).join(" ");
}
function replaceCaret(comparator, options) {
  const expression = options.loose ? LOOSE_CARET : STRICT_CARET;
  const lowerPrerelease = options.includePrerelease ? "-0" : "";
  return comparator.replace(expression, (_match, major, minor, patch, prerelease) => {
    if (isWildcard(major)) return "";
    if (isWildcard(minor)) return `>=${major}.0.0${lowerPrerelease} <${Number(major) + 1}.0.0-0`;
    if (isWildcard(patch)) return major === "0" ? `>=${major}.${minor}.0${lowerPrerelease} <${major}.${Number(minor) + 1}.0-0` : `>=${major}.${minor}.0${lowerPrerelease} <${Number(major) + 1}.0.0-0`;
    if (prerelease) return major === "0" ? minor === "0" ? `>=${major}.${minor}.${patch}-${prerelease} <${major}.${minor}.${Number(patch) + 1}-0` : `>=${major}.${minor}.${patch}-${prerelease} <${major}.${Number(minor) + 1}.0-0` : `>=${major}.${minor}.${patch}-${prerelease} <${Number(major) + 1}.0.0-0`;
    return major === "0" ? minor === "0" ? `>=${major}.${minor}.${patch} <${major}.${minor}.${Number(patch) + 1}-0` : `>=${major}.${minor}.${patch} <${major}.${Number(minor) + 1}.0-0` : `>=${major}.${minor}.${patch} <${Number(major) + 1}.0.0-0`;
  });
}
function replaceCarets(comparator, options) {
  return comparator.trim().split(/\s+/).map((part) => replaceCaret(part, options)).join(" ");
}
function replaceXRange(comparator, options) {
  const expression = options.loose ? LOOSE_XRANGE : STRICT_XRANGE;
  return comparator.trim().replace(expression, (match, rawOperator, rawMajor, rawMinor, rawPatch) => {
    let operator = rawOperator;
    let major = rawMajor;
    let minor = rawMinor;
    let patch = rawPatch;
    if (hasInvalidWildcardOrder(String(major), minor === void 0 ? void 0 : String(minor), patch === void 0 ? void 0 : String(patch))) return comparator;
    const wildcardMajor = isWildcard(major);
    const wildcardMinor = wildcardMajor || isWildcard(minor);
    const wildcardPatch = wildcardMinor || isWildcard(patch);
    if (operator === "=" && wildcardPatch) operator = "";
    if (wildcardMajor) return operator === ">" || operator === "<" ? "<0.0.0-0" : "*";
    let prerelease = options.includePrerelease ? "-0" : "";
    if (operator && wildcardPatch) {
      if (wildcardMinor) minor = 0;
      patch = 0;
      if (operator === ">") {
        operator = ">=";
        if (wildcardMinor) {
          major = Number(major) + 1;
          minor = 0;
        } else minor = Number(minor) + 1;
      } else if (operator === "<=") {
        operator = "<";
        if (wildcardMinor) major = Number(major) + 1;
        else minor = Number(minor) + 1;
      }
      if (operator === "<") prerelease = "-0";
      return `${operator}${major}.${minor}.${patch}${prerelease}`;
    }
    if (wildcardMinor) return `>=${major}.0.0${prerelease} <${Number(major) + 1}.0.0-0`;
    if (wildcardPatch) return `>=${major}.${minor}.0${prerelease} <${major}.${Number(minor) + 1}.0-0`;
    return match;
  });
}
function replaceXRanges(comparator, options) {
  return comparator.split(/\s+/).map((part) => replaceXRange(part, options)).join(" ");
}
function replaceHyphenRange(range, options) {
  const expression = options.loose ? LOOSE_HYPHEN : STRICT_HYPHEN;
  return range.replace(expression, (_match, rawFrom, fromMajor, fromMinor, fromPatch, fromPrerelease, _fromBuild, rawTo, toMajor, toMinor, toPatch, toPrerelease) => {
    let from = rawFrom;
    let to = rawTo;
    if (isWildcard(fromMajor)) from = "";
    else if (isWildcard(fromMinor)) from = `>=${fromMajor}.0.0${options.includePrerelease ? "-0" : ""}`;
    else if (isWildcard(fromPatch)) from = `>=${fromMajor}.${fromMinor}.0${options.includePrerelease ? "-0" : ""}`;
    else if (fromPrerelease) from = `>=${from}`;
    else from = `>=${from}${options.includePrerelease ? "-0" : ""}`;
    if (isWildcard(toMajor)) to = "";
    else if (isWildcard(toMinor)) to = `<${Number(toMajor) + 1}.0.0-0`;
    else if (isWildcard(toPatch)) to = `<${toMajor}.${Number(toMinor) + 1}.0-0`;
    else if (toPrerelease) to = `<=${toMajor}.${toMinor}.${toPatch}-${toPrerelease}`;
    else if (options.includePrerelease) to = `<${toMajor}.${toMinor}.${Number(toPatch) + 1}-0`;
    else to = `<=${to}`;
    return `${from} ${to}`.trim();
  });
}
function expandComparator(comparator, options) {
  return replaceXRanges(replaceTildes(replaceCarets(comparator.replace(BUILD_SAFE, ""), options), options), options).trim().replace(STAR, "");
}
function parseSimpleRange(input, options) {
  let parts = replaceHyphenRange(input.replace(BUILD_STRIP, ""), options).replace(COMPARATOR_TRIM, "$1$2$3").replace(TILDE_TRIM, "$1~").replace(CARET_TRIM, "$1^").split(" ").map((part) => expandComparator(part, options)).join(" ").split(/\s+/).map((part) => part.trim().replace(options.includePrerelease ? GTE_ZERO_PRERELEASE : GTE_ZERO, ""));
  if (options.loose) parts = parts.filter((part) => LOOSE_COMPARATOR2.test(part));
  const unique = /* @__PURE__ */ new Map();
  for (const comparator of parts.map((part) => parseComparator(part, options))) {
    if (comparator.value === "<0.0.0-0") return [comparator];
    unique.set(comparator.value, comparator);
  }
  if (unique.size > 1) unique.delete("");
  return [...unique.values()];
}
function parseRange(range, options = {}) {
  if (typeof range !== "string") return range;
  const parsedOptions = { ...options };
  const normalizedRange = range.trim().replaceAll(/\s+/g, " ");
  let sets = normalizedRange.split("||").map((part) => parseSimpleRange(part.trim(), parsedOptions)).filter((set) => set.length);
  if (!sets.length) throw new TypeError(`Range contains no valid comparator sets: ${normalizedRange}`);
  if (sets.length > 1) {
    const first = sets[0];
    sets = sets.filter((set) => set[0]?.value !== "<0.0.0-0");
    if (!sets.length) sets = [first];
    else if (sets.length > 1) {
      const any = sets.find((set) => set.length === 1 && set[0]?.value === "");
      if (any) sets = [any];
    }
  }
  return {
    options: parsedOptions,
    sets
  };
}
function tryParseRange(range, options = {}) {
  try {
    return parseRange(range, options);
  } catch {
    return null;
  }
}
function testParsedRange(range, version) {
  return range.sets.some((set) => testComparatorSet(set, version, range.options));
}
function testRangeVersion(range, version) {
  const parsed = tryParse(version, range.options);
  return parsed ? testParsedRange(range, parsed) : false;
}
function exactVersion(set) {
  for (const comparator of set) if (comparator.operator === "" && comparator.version) return comparator.version;
  return null;
}
function isSatisfiable(comparators, options) {
  const exact = exactVersion(comparators);
  if (exact) return testComparatorSet(comparators, exact, options);
  const remaining = [...comparators];
  let current = remaining.pop();
  while (current && remaining.length) {
    if (remaining.some((other) => !parsedComparatorsIntersect(current, other, options))) return false;
    current = remaining.pop();
  }
  return true;
}
function setsIntersect(left, right, options) {
  const leftExact = exactVersion(left);
  if (leftExact) return testComparatorSet(right, leftExact, options);
  const rightExact = exactVersion(right);
  if (rightExact) return testComparatorSet(left, rightExact, options);
  return left.every((leftComparator) => right.every((rightComparator) => parsedComparatorsIntersect(leftComparator, rightComparator, options)));
}
function parsedRangesIntersect(left, right, options = {}) {
  return left.sets.some((leftSet) => isSatisfiable(leftSet, options) && right.sets.some((rightSet) => isSatisfiable(rightSet, options) && setsIntersect(leftSet, rightSet, options)));
}
function isValidRange(range, options = {}) {
  return tryParseRange(range, options) !== null;
}
function normalizeRange(range, options = {}) {
  const parsed = tryParseRange(range, options);
  return parsed ? formatRange(parsed) || "*" : null;
}
function satisfies(version, range, options = {}) {
  const parsed = tryParseRange(range, options);
  return parsed ? testRangeVersion(parsed, version) : false;
}
function rangeToComparators(range, options = {}) {
  return parseRange(range, options).sets.map((set) => set.map(formatComparator).join(" ").trim().split(" "));
}
function findMaxSatisfying(versions, range, options = {}) {
  const parsedRange = tryParseRange(range, options);
  if (!parsedRange) return null;
  let maximum = null;
  let maximumParsed = null;
  for (const version of versions) {
    const parsedVersion = tryParse(version, parsedRange.options);
    if (!parsedVersion || !testParsedRange(parsedRange, parsedVersion)) continue;
    if (!maximumParsed || compareParsed(maximumParsed, parsedVersion) < 0) {
      maximum = version;
      maximumParsed = parsedVersion;
    }
  }
  return maximum;
}
function findMinSatisfying(versions, range, options = {}) {
  const parsedRange = tryParseRange(range, options);
  if (!parsedRange) return null;
  let minimum = null;
  let minimumParsed = null;
  for (const version of versions) {
    const parsedVersion = tryParse(version, parsedRange.options);
    if (!parsedVersion || !testParsedRange(parsedRange, parsedVersion)) continue;
    if (!minimumParsed || compareParsed(minimumParsed, parsedVersion) > 0) {
      minimum = version;
      minimumParsed = parsedVersion;
    }
  }
  return minimum;
}
function nextVersionAfter(version) {
  const { prerelease } = version;
  return prerelease?.length ? {
    major: version.major,
    minor: version.minor,
    patch: version.patch,
    prerelease: [...prerelease, 0]
  } : {
    major: version.major,
    minor: version.minor,
    patch: version.patch + 1
  };
}
function findMinimumForRange(range, options = {}) {
  const parsedRange = parseRange(range, options);
  const zero = {
    major: 0,
    minor: 0,
    patch: 0
  };
  if (testParsedRange(parsedRange, zero)) return zero;
  const zeroPrerelease = {
    ...zero,
    prerelease: [0]
  };
  if (testParsedRange(parsedRange, zeroPrerelease)) return zeroPrerelease;
  let minimum = null;
  for (const set of parsedRange.sets) {
    let setMinimum = null;
    for (const comparator of set) {
      if (!comparator.version) continue;
      const candidate = comparator.operator === ">" ? nextVersionAfter(comparator.version) : comparator.operator === "" || comparator.operator === ">=" ? structuredClone(comparator.version) : null;
      if (candidate && (!setMinimum || compareParsed(candidate, setMinimum) > 0)) setMinimum = candidate;
    }
    if (setMinimum && (!minimum || compareParsed(minimum, setMinimum) > 0)) minimum = setMinimum;
  }
  return minimum && testParsedRange(parsedRange, minimum) ? minimum : null;
}
function compareInDirection(left, right, direction) {
  const comparison = compareParsed(left, right);
  return direction === ">" ? comparison > 0 : comparison < 0;
}
function compareOppositeOrEqual(left, right, direction) {
  const comparison = compareParsed(left, right);
  return direction === ">" ? comparison <= 0 : comparison >= 0;
}
function compareOpposite(left, right, direction) {
  const comparison = compareParsed(left, right);
  return direction === ">" ? comparison < 0 : comparison > 0;
}
function isOutsideRange(version, range, direction, options = {}) {
  if (direction !== ">" && direction !== "<") throw new TypeError('Must provide a direction of "<" or ">"');
  const parsedRange = parseRange(range, options);
  const parsedVersion = parse(version, parsedRange.options);
  if (testParsedRange(parsedRange, parsedVersion)) return false;
  const inclusiveDirection = direction === ">" ? ">=" : "<=";
  for (const set of parsedRange.sets) {
    const concrete = set.map((comparator) => comparator.version ? comparator : parseComparator(">=0.0.0"));
    let high = concrete[0];
    let low = concrete[0];
    for (const comparator of concrete) if (compareInDirection(comparator.version, high.version, direction)) high = comparator;
    else if (compareOpposite(comparator.version, low.version, direction)) low = comparator;
    if (high.operator === direction || high.operator === inclusiveDirection) return false;
    if ((!low.operator || low.operator === direction) && compareOppositeOrEqual(parsedVersion, low.version, direction)) return false;
    if (low.operator === inclusiveDirection && compareOpposite(parsedVersion, low.version, direction)) return false;
  }
  return true;
}
function isGreaterThanRange(version, range, options = {}) {
  return isOutsideRange(version, range, ">", options);
}
function isLessThanRange(version, range, options = {}) {
  return isOutsideRange(version, range, "<", options);
}
function rangesIntersect(left, right, options = {}) {
  const parsedLeft = parseRange(left, options);
  const parsedRight = parseRange(right, options);
  return parsedRangesIntersect(parsedLeft, parsedRight, {
    ...parsedLeft.options,
    ...parsedRight.options,
    ...options
  });
}
function simplifyRange(versions, range, options = {}) {
  const parsedRange = parseRange(range, options);
  const sorted = sort(versions, parsedRange.options);
  const sets = [];
  let first = null;
  let previous = null;
  for (const version of sorted) if (testRangeVersion(parsedRange, version)) {
    previous = version;
    first ??= version;
  } else if (previous) {
    sets.push([first, previous]);
    first = null;
    previous = null;
  }
  if (first) sets.push([first, null]);
  const simplified = sets.map(([minimum, maximum]) => {
    const minimumValue = formatComparableVersion(parse(minimum, parsedRange.options));
    const maximumValue = maximum ? formatComparableVersion(parse(maximum, parsedRange.options)) : null;
    if (minimumValue === maximumValue) return minimumValue;
    if (!maximum && minimum === sorted[0]) return "*";
    if (!maximumValue) return `>=${minimumValue}`;
    if (minimum === sorted[0]) return `<=${maximumValue}`;
    return `${minimumValue} - ${maximumValue}`;
  }).join(" || ");
  const original = typeof range === "string" ? range : formatRange(parsedRange) || "*";
  return simplified.length < original.length ? simplified : original;
}
function higherLowerBound(left, right) {
  if (!left) return right;
  const comparison = compareParsed(left.version, right.version);
  return comparison > 0 ? left : comparison < 0 || right.operator === ">" && left.operator === ">=" ? right : left;
}
function lowerUpperBound(left, right) {
  if (!left) return right;
  const comparison = compareParsed(left.version, right.version);
  return comparison < 0 ? left : comparison > 0 || right.operator === "<" && left.operator === "<=" ? right : left;
}
function simpleRangeSubset(rawSubset, rawSuperset, options) {
  let subset = rawSubset;
  let superset = rawSuperset;
  const subsetAny = subset.length === 1 && !subset[0].version;
  const supersetAny = superset.length === 1 && !superset[0].version;
  if (subsetAny) {
    if (supersetAny) return true;
    subset = [parseComparator(options.includePrerelease ? ">=0.0.0-0" : ">=0.0.0")];
  }
  if (supersetAny) {
    if (options.includePrerelease) return true;
    superset = [parseComparator(">=0.0.0")];
  }
  const equal = /* @__PURE__ */ new Map();
  let lower;
  let upper;
  for (const comparator of subset) if (comparator.operator === ">" || comparator.operator === ">=") lower = higherLowerBound(lower, comparator);
  else if (comparator.operator === "<" || comparator.operator === "<=") upper = lowerUpperBound(upper, comparator);
  else if (comparator.version) equal.set(formatComparableVersion(comparator.version), comparator.version);
  if (equal.size > 1) return null;
  let boundsComparison;
  if (lower && upper) {
    boundsComparison = compareParsed(lower.version, upper.version);
    if (boundsComparison > 0) return null;
    if (boundsComparison === 0 && (lower.operator !== ">=" || upper.operator !== "<=")) return null;
  }
  for (const version of equal.values()) {
    if (lower && !testParsedComparator(lower, version)) return null;
    if (upper && !testParsedComparator(upper, version)) return null;
    return testComparatorSet(superset, version, options);
  }
  let needsLowerPrerelease = lower && !options.includePrerelease && lower.version.prerelease?.length ? lower.version : null;
  let needsUpperPrerelease = upper && !options.includePrerelease && upper.version.prerelease?.length ? upper.version : null;
  const upperPrerelease = needsUpperPrerelease?.prerelease;
  if (upperPrerelease?.length === 1 && upper?.operator === "<" && upperPrerelease[0] === 0) needsUpperPrerelease = null;
  let hasSupersetLower = false;
  let hasSupersetUpper = false;
  for (const comparator of superset) {
    hasSupersetLower ||= comparator.operator === ">" || comparator.operator === ">=";
    hasSupersetUpper ||= comparator.operator === "<" || comparator.operator === "<=";
    if (lower) {
      if (needsLowerPrerelease && comparatorAllowsPrerelease(comparator, needsLowerPrerelease)) needsLowerPrerelease = null;
      if (comparator.operator === ">" || comparator.operator === ">=") {
        const higher = higherLowerBound(lower, comparator);
        if (higher === comparator && higher !== lower) return false;
      } else if (lower.operator === ">=" && !testParsedComparator(comparator, lower.version)) return false;
    }
    if (upper) {
      if (needsUpperPrerelease && comparatorAllowsPrerelease(comparator, needsUpperPrerelease)) needsUpperPrerelease = null;
      if (comparator.operator === "<" || comparator.operator === "<=") {
        const lowerBound = lowerUpperBound(upper, comparator);
        if (lowerBound === comparator && lowerBound !== upper) return false;
      } else if (upper.operator === "<=" && !testParsedComparator(comparator, upper.version)) return false;
    }
    if (comparator.operator === "" && (lower || upper) && boundsComparison !== 0) return false;
  }
  if (lower && hasSupersetUpper && !upper && boundsComparison !== 0) return false;
  if (upper && hasSupersetLower && !lower && boundsComparison !== 0) return false;
  return !needsLowerPrerelease && !needsUpperPrerelease;
}
function isRangeSubset(subset, superset, options = {}) {
  if (subset === superset) return true;
  const parsedSubset = parseRange(subset, options);
  const parsedSuperset = parseRange(superset, options);
  const effectiveOptions = {
    ...parsedSubset.options,
    ...parsedSuperset.options,
    ...options
  };
  let sawNonNull = false;
  for (const subsetSet of parsedSubset.sets) {
    let matched = false;
    for (const supersetSet of parsedSuperset.sets) {
      const result = simpleRangeSubset(subsetSet, supersetSet, effectiveOptions);
      sawNonNull ||= result !== null;
      if (result) {
        matched = true;
        break;
      }
    }
    if (!matched && sawNonNull) return false;
  }
  return true;
}
var BUILD_STRIP, BUILD_SAFE, STRICT_HYPHEN, LOOSE_HYPHEN, COMPARATOR_TRIM, TILDE_TRIM, CARET_TRIM, STRICT_TILDE, LOOSE_TILDE, STRICT_CARET, LOOSE_CARET, STRICT_XRANGE, LOOSE_XRANGE, STAR, GTE_ZERO, GTE_ZERO_PRERELEASE, LOOSE_COMPARATOR2;
var init_range_C5wjdo9a = __esm({
  "node_modules/verkit/dist/range-C5wjdo9a.js"() {
    init_comparison_CmVirWIW();
    init_set_BGFWKKE8();
    BUILD_STRIP = new RegExp(BUILD, "g");
    BUILD_SAFE = safeRegex(BUILD);
    STRICT_HYPHEN = safeRegex(String.raw`^\s*(${XRANGE_PLAIN})\s+-\s+(${XRANGE_PLAIN})\s*$`);
    LOOSE_HYPHEN = safeRegex(String.raw`^\s*(${XRANGE_PLAIN_LOOSE})\s+-\s+(${XRANGE_PLAIN_LOOSE})\s*$`);
    COMPARATOR_TRIM = safeRegex(String.raw`(\s*)${GREATER_LESS_THAN}\s*(${LOOSE_PLAIN}|${XRANGE_PLAIN})`, "g");
    TILDE_TRIM = safeRegex(String.raw`(\s*)${LONE_TILDE}\s+`, "g");
    CARET_TRIM = safeRegex(String.raw`(\s*)${LONE_CARET}\s+`, "g");
    STRICT_TILDE = safeRegex(`^${LONE_TILDE}${XRANGE_PLAIN}$`);
    LOOSE_TILDE = safeRegex(`^${LONE_TILDE}${XRANGE_PLAIN_LOOSE}$`);
    STRICT_CARET = safeRegex(`^${LONE_CARET}${XRANGE_PLAIN}$`);
    LOOSE_CARET = safeRegex(`^${LONE_CARET}${XRANGE_PLAIN_LOOSE}$`);
    STRICT_XRANGE = safeRegex(String.raw`^${GREATER_LESS_THAN}\s*${XRANGE_PLAIN}$`);
    LOOSE_XRANGE = safeRegex(String.raw`^${GREATER_LESS_THAN}\s*${XRANGE_PLAIN_LOOSE}$`);
    STAR = safeRegex(String.raw`(<|>)?=?\s*\*`);
    GTE_ZERO = /^\s*>=\s*0\.0\.0\s*$/;
    GTE_ZERO_PRERELEASE = /^\s*>=\s*0\.0\.0-0\s*$/;
    LOOSE_COMPARATOR2 = safeRegex(String.raw`^${GREATER_LESS_THAN}\s*(${LOOSE_PLAIN})$|^$`);
  }
});

// node_modules/verkit/dist/version-Co1j9Tpq.js
function isValid(version, options = {}) {
  return tryParse(version, options) !== null;
}
function isPrerelease(version, options = {}) {
  const parsed = tryParse(version, options);
  if (!parsed) return null;
  return !!parsed.prerelease?.length;
}
function isStable(version, options = {}) {
  const parsed = tryParse(version, options);
  if (!parsed) return null;
  return !parsed.prerelease?.length;
}
function normalizeFull(version, options = {}) {
  const parsed = tryParse(version, options);
  return parsed ? formatFullVersion(parsed) : null;
}
function normalize(version, options = {}) {
  const parsed = tryParse(version, options);
  return parsed ? formatComparableVersion(parsed) : null;
}
function clean(version, options = {}) {
  if (typeof version !== "string") return normalize(version, options);
  return normalize(version.trim().replace(/^[=v]+/, ""), options);
}
function coerce(value, options = {}) {
  if (typeof value === "object") return value;
  const input = typeof value === "number" ? String(value) : value;
  let match = null;
  if (options.rtl) {
    const source = options.includePrerelease ? COERCE_FULL : COERCE;
    const expression = safeRegex(source, "g");
    let next;
    while ((next = expression.exec(input)) && (!match || match.index + match[0].length !== input.length)) {
      if (!match || next.index + next[0].length !== match.index + match[0].length) match = next;
      expression.lastIndex = next.index + next[1].length + next[2].length;
    }
  } else match = (options.includePrerelease ? COERCE_FULL_EXACT : COERCE_EXACT).exec(input);
  if (!match) return null;
  const major = match[2];
  const minor = match[3] || "0";
  const patch = match[4] || "0";
  const prerelease = options.includePrerelease && match[5] ? `-${match[5]}` : "";
  const build = options.includePrerelease && match[6] ? `+${match[6]}` : "";
  return tryParse(`${major}.${minor}.${patch}${prerelease}${build}`, options);
}
function isPrereleasePrefix(prerelease, identifier) {
  const identifiers = identifier.split(".");
  return identifiers.length <= prerelease.length && identifiers.every((part, index) => compareIdentifiers(prerelease[index], part) === 0);
}
function incrementPrerelease(version, identifier, identifierBase) {
  const base = Number(identifierBase) ? 1 : 0;
  let prerelease = version.prerelease;
  if (prerelease?.length) {
    let foundNumeric = false;
    for (let index = prerelease.length - 1; index >= 0; index--) if (typeof prerelease[index] === "number") {
      prerelease[index] = Number(prerelease[index]) + 1;
      foundNumeric = true;
      break;
    }
    if (!foundNumeric) {
      if (identifier === prerelease.join(".") && identifierBase === false) throw new Error("invalid increment argument: identifier already exists");
      prerelease.push(base);
    }
  } else {
    prerelease = [base];
    version.prerelease = prerelease;
  }
  if (!identifier) return;
  const reset = identifierBase === false ? [identifier] : [identifier, base];
  if (isPrereleasePrefix(prerelease, identifier)) {
    const next = prerelease[identifier.split(".").length];
    if (Number.isNaN(Number(next))) version.prerelease = reset;
  } else version.prerelease = reset;
}
function incrementMutable(version, release, identifier, identifierBase) {
  switch (release) {
    case "premajor":
      version.prerelease = void 0;
      version.patch = 0;
      version.minor = 0;
      version.major++;
      incrementPrerelease(version, identifier, identifierBase);
      break;
    case "preminor":
      version.prerelease = void 0;
      version.patch = 0;
      version.minor++;
      incrementPrerelease(version, identifier, identifierBase);
      break;
    case "prepatch":
      version.prerelease = void 0;
      incrementMutable(version, "patch", identifier, identifierBase);
      incrementPrerelease(version, identifier, identifierBase);
      break;
    case "prerelease":
      if (!version.prerelease?.length) incrementMutable(version, "patch", identifier, identifierBase);
      incrementPrerelease(version, identifier, identifierBase);
      break;
    case "release":
      if (!version.prerelease?.length) throw new Error(`version ${formatFullVersion(version)} is not a prerelease`);
      version.prerelease = void 0;
      break;
    case "major":
      if (version.minor !== 0 || version.patch !== 0 || !version.prerelease?.length) version.major++;
      version.minor = 0;
      version.patch = 0;
      version.prerelease = void 0;
      break;
    case "minor":
      if (version.patch !== 0 || !version.prerelease?.length) version.minor++;
      version.patch = 0;
      version.prerelease = void 0;
      break;
    case "patch":
      if (!version.prerelease?.length) version.patch++;
      version.prerelease = void 0;
      break;
    /* v8 ignore next */
    case "pre":
      incrementPrerelease(version, identifier, identifierBase);
      break;
    default:
      throw new Error(`invalid increment argument: ${release}`);
  }
}
function incrementParsedVersion(parsed, release, identifier, identifierBase, loose = false) {
  if (release.startsWith("pre")) {
    if (!identifier && identifierBase === false) throw new Error("invalid increment argument: identifier is empty");
    if (identifier) {
      const expression = loose ? PRERELEASE_LOOSE_EXACT : PRERELEASE_EXACT;
      const match = `-${identifier}`.match(expression);
      if (!match || match[1] !== identifier) throw new Error(`invalid identifier: ${identifier}`);
    }
  }
  const mutable = {
    build: parsed.build ? [...parsed.build] : void 0,
    major: parsed.major,
    minor: parsed.minor,
    patch: parsed.patch,
    prerelease: parsed.prerelease ? [...parsed.prerelease] : void 0
  };
  incrementMutable(mutable, release, identifier, identifierBase);
  return formatComparableVersion(mutable);
}
function increment(version, release, options = {}) {
  try {
    return incrementParsedVersion(parse(version, options), release, options.identifier, options.identifierBase, options.loose);
  } catch {
    return null;
  }
}
function truncate(version, truncation, options = {}) {
  if (!TRUNCATION_TYPES.includes(truncation)) return null;
  const parsed = tryParse(version, options);
  if (!parsed) return null;
  if (truncation.startsWith("pre")) return formatComparableVersion(parsed);
  return formatComparableVersion({
    major: parsed.major,
    minor: truncation === "major" ? 0 : parsed.minor,
    patch: truncation === "major" || truncation === "minor" ? 0 : parsed.patch
  });
}
function difference(left, right) {
  const leftVersion = parse(left);
  const rightVersion = parse(right);
  const comparison = compareParsed(leftVersion, rightVersion);
  if (comparison === 0) return null;
  const high = comparison > 0 ? leftVersion : rightVersion;
  const low = comparison > 0 ? rightVersion : leftVersion;
  const highHasPrerelease = high.prerelease?.length;
  if (low.prerelease?.length && !highHasPrerelease) {
    if (low.patch === 0 && low.minor === 0) return "major";
    if (compareMainParsed(low, high) === 0) return low.minor !== 0 && low.patch === 0 ? "minor" : "patch";
  }
  const prefix = highHasPrerelease ? "pre" : "";
  if (leftVersion.major !== rightVersion.major) return `${prefix}major`;
  if (leftVersion.minor !== rightVersion.minor) return `${prefix}minor`;
  if (leftVersion.patch !== rightVersion.patch) return `${prefix}patch`;
  return "prerelease";
}
function getMajor(version, options = {}) {
  return parse(version, options).major;
}
function getMinor(version, options = {}) {
  return parse(version, options).minor;
}
function getPatch(version, options = {}) {
  return parse(version, options).patch;
}
function getPrerelease(version, options = {}) {
  const parsed = tryParse(version, options);
  return parsed ? [...parsed.prerelease || []] : null;
}
function getBuild(version, options = {}) {
  const parsed = tryParse(version, options);
  return parsed ? [...parsed.build || []] : null;
}
var COERCE_EXACT, COERCE_FULL_EXACT, PRERELEASE_EXACT, PRERELEASE_LOOSE_EXACT;
var init_version_Co1j9Tpq = __esm({
  "node_modules/verkit/dist/version-Co1j9Tpq.js"() {
    init_comparison_CmVirWIW();
    COERCE_EXACT = safeRegex(COERCE);
    COERCE_FULL_EXACT = safeRegex(COERCE_FULL);
    PRERELEASE_EXACT = safeRegex(`^${PRERELEASE}$`);
    PRERELEASE_LOOSE_EXACT = safeRegex(`^${PRERELEASE_LOOSE}$`);
  }
});

// node_modules/verkit/dist/index.js
var dist_exports = {};
__export(dist_exports, {
  INCREMENT_TYPES: () => INCREMENT_TYPES,
  SEMVER_SPEC_VERSION: () => SEMVER_SPEC_VERSION,
  TRUNCATION_TYPES: () => TRUNCATION_TYPES,
  clean: () => clean,
  coerce: () => coerce,
  comparatorsIntersect: () => comparatorsIntersect,
  compare: () => compare,
  compareBuild: () => compareBuild,
  compareIdentifiers: () => compareIdentifiers,
  compareIdentifiersReversed: () => compareIdentifiersReversed,
  compareMain: () => compareMain,
  comparePrerelease: () => comparePrerelease,
  compareReversed: () => compareReversed,
  compareWithOperator: () => compareWithOperator,
  difference: () => difference,
  findMaxSatisfying: () => findMaxSatisfying,
  findMinSatisfying: () => findMinSatisfying,
  findMinimumForRange: () => findMinimumForRange,
  getBuild: () => getBuild,
  getMajor: () => getMajor,
  getMinor: () => getMinor,
  getPatch: () => getPatch,
  getPrerelease: () => getPrerelease,
  increment: () => increment,
  isEqual: () => isEqual,
  isGreaterThan: () => isGreaterThan,
  isGreaterThanOrEqual: () => isGreaterThanOrEqual,
  isGreaterThanRange: () => isGreaterThanRange,
  isLessThan: () => isLessThan,
  isLessThanOrEqual: () => isLessThanOrEqual,
  isLessThanRange: () => isLessThanRange,
  isNotEqual: () => isNotEqual,
  isOutsideRange: () => isOutsideRange,
  isPrerelease: () => isPrerelease,
  isRangeSubset: () => isRangeSubset,
  isStable: () => isStable,
  isValid: () => isValid,
  isValidRange: () => isValidRange,
  normalize: () => normalize,
  normalizeComparator: () => normalizeComparator,
  normalizeFull: () => normalizeFull,
  normalizeRange: () => normalizeRange,
  parse: () => parse,
  parseComparator: () => parseComparator,
  parseRange: () => parseRange,
  rangeToComparators: () => rangeToComparators,
  rangesIntersect: () => rangesIntersect,
  satisfies: () => satisfies,
  satisfiesComparator: () => satisfiesComparator,
  simplifyRange: () => simplifyRange,
  sort: () => sort,
  sortReversed: () => sortReversed,
  truncate: () => truncate,
  tryParse: () => tryParse,
  tryParseComparator: () => tryParseComparator,
  tryParseRange: () => tryParseRange
});
var init_dist = __esm({
  "node_modules/verkit/dist/index.js"() {
    init_comparison_CmVirWIW();
    init_set_BGFWKKE8();
    init_comparator_Yw_UaBys();
    init_range_C5wjdo9a();
    init_version_Co1j9Tpq();
  }
});

// node_modules/editorconfig/lib/index.js
var require_lib = __commonJS({
  "node_modules/editorconfig/lib/index.js"(exports) {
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
    exports.parseBuffer = parseBuffer;
    exports.parseString = parseString;
    exports.unset = unset;
    exports.parseFromFilesSync = parseFromFilesSync;
    exports.parseFromFiles = parseFromFiles;
    exports.parse = parse2;
    exports.parseSync = parseSync;
    exports.matcher = matcher;
    var fs = __importStar(__require("node:fs"));
    var path = __importStar(__require("node:path"));
    var minimatch_1 = require_index_min();
    var wasm_1 = require_one_ini();
    var node_buffer_1 = __require("node:buffer");
    var verkit_1 = (init_dist(), __toCommonJS(dist_exports));
    var escapedSep = new RegExp(path.sep.replace(/\\/g, "\\\\"), "g");
    var matchOptions = { matchBase: true, dot: true };
    var knownPropNames = [
      "charset",
      "end_of_line",
      "indent_size",
      "indent_style",
      "insert_final_newline",
      // 'tab_width' // This should be an integer, not a string.
      "trim_trailing_whitespace"
    ];
    var knownProps = new Set(knownPropNames);
    function parseBuffer(data) {
      const parsed = (0, wasm_1.parse_to_uint32array)(data);
      let cur = /* @__PURE__ */ Object.create(null);
      const res = [[null, cur]];
      let key = null;
      for (let i = 0; i < parsed.length; i += 3) {
        switch (parsed[i]) {
          case wasm_1.TokenTypes.Section: {
            cur = /* @__PURE__ */ Object.create(null);
            res.push([
              data.toString("utf8", parsed[i + 1], parsed[i + 2]),
              cur
            ]);
            break;
          }
          case wasm_1.TokenTypes.Key:
            key = data.toString("utf8", parsed[i + 1], parsed[i + 2]);
            break;
          case wasm_1.TokenTypes.Value: {
            cur[key] = data.toString("utf8", parsed[i + 1], parsed[i + 2]);
            break;
          }
          default:
            break;
        }
      }
      return res;
    }
    function parseString(data) {
      return parseBuffer(node_buffer_1.Buffer.from(data));
    }
    function getConfigFileNames(filepath, options) {
      const paths = [];
      do {
        filepath = path.dirname(filepath);
        paths.push(path.join(filepath, options.config));
      } while (filepath !== options.root && filepath !== path.dirname(filepath));
      return paths;
    }
    function processMatches(matches, version) {
      if ("indent_style" in matches && matches.indent_style === "tab" && !("indent_size" in matches) && !(version && (0, verkit_1.isLessThan)(version, "0.10.0"))) {
        matches.indent_size = "tab";
      }
      if ("indent_size" in matches && !("tab_width" in matches) && matches.indent_size !== "tab") {
        matches.tab_width = matches.indent_size;
      }
      if ("indent_size" in matches && "tab_width" in matches && matches.indent_size === "tab") {
        matches.indent_size = matches.tab_width;
      }
      return matches;
    }
    function buildFullGlob(pathPrefix, glob) {
      switch (glob.indexOf("/")) {
        case -1:
          glob = `**/${glob}`;
          break;
        case 0:
          glob = glob.substring(1);
          break;
        default:
          break;
      }
      glob = glob.replace(/\\.|\*\*/g, (m) => m === "**" ? "{*,**/**/**}" : m);
      return new minimatch_1.Minimatch(`${pathPrefix}/${glob}`, matchOptions);
    }
    function normalizeProps(options) {
      const props = /* @__PURE__ */ Object.create(null);
      for (const key in options) {
        if (Object.prototype.hasOwnProperty.call(options, key)) {
          const value = options[key];
          const key2 = key.toLowerCase();
          const str = knownProps.has(key2) ? String(value).toLowerCase() : String(value);
          let value2 = str;
          try {
            value2 = JSON.parse(str);
          } catch (_e) {
          }
          if (typeof value2 === "undefined" || value2 === null) {
            value2 = str;
          }
          props[key2] = value2;
        }
      }
      return props;
    }
    function hasParentDirComponent(glob) {
      return glob.split("/").some((part) => {
        let name = "";
        for (let i = 0; i < part.length; i++) {
          if (part[i] === "\\") {
            i++;
          } else {
            name += part[i];
          }
        }
        return name === "..";
      });
    }
    function buildSectionGlob(pathPrefix, name) {
      if (!name || hasParentDirComponent(name)) {
        return null;
      }
      return buildFullGlob(pathPrefix, name);
    }
    function processFileContents(filepath, contents, options) {
      let res = void 0;
      if (!contents) {
        res = {
          root: false,
          notfound: true,
          name: filepath,
          config: [[null, /* @__PURE__ */ Object.create(null), null]]
        };
      } else {
        let pathPrefix = path.dirname(filepath);
        if (path.sep !== "/") {
          pathPrefix = pathPrefix.replace(escapedSep, "/");
        }
        pathPrefix = (0, minimatch_1.escape)(pathPrefix, { windowsPathsNoEscape: true });
        pathPrefix = pathPrefix.replace(/^#/, "[#]");
        const globbed = parseBuffer(contents).map(([name, body]) => [
          name,
          normalizeProps(body),
          buildSectionGlob(pathPrefix, name)
        ]);
        res = {
          // Global section: globbed[0].  Only `true`, in any case, makes a root.
          root: String(globbed[0][1].root).toLowerCase() === "true",
          name: filepath,
          config: globbed
        };
      }
      if (options.cache) {
        options.cache.set(filepath, res);
      }
      return res;
    }
    var pendingConfigs = /* @__PURE__ */ new WeakMap();
    async function readConfig(filepath, options) {
      const contents = await new Promise((resolve) => {
        fs.readFile(filepath, (_, buf) => {
          resolve(buf);
        });
      });
      return processFileContents(filepath, contents, options);
    }
    async function getConfig(filepath, options) {
      if (!options.cache) {
        return readConfig(filepath, options);
      }
      const cached = options.cache.get(filepath);
      if (cached) {
        return cached;
      }
      let pending = pendingConfigs.get(options.cache);
      let config = void 0;
      if (pending) {
        config = pending.get(filepath);
      } else {
        pending = /* @__PURE__ */ new Map();
        pendingConfigs.set(options.cache, pending);
      }
      if (!config) {
        config = readConfig(filepath, options);
        pending.set(filepath, config);
        try {
          return await config;
        } finally {
          pending.delete(filepath);
        }
      }
      return config;
    }
    function getConfigSync(filepath, options) {
      if (options.cache) {
        const cached = options.cache.get(filepath);
        if (cached) {
          return cached;
        }
      }
      let contents = void 0;
      try {
        contents = fs.readFileSync(filepath);
      } catch (_) {
      }
      return processFileContents(filepath, contents, options);
    }
    async function getAllConfigs(files, options) {
      const configs = [];
      for (const file of files) {
        const config = await getConfig(file, options);
        if (!config.notfound) {
          configs.push(config);
          if (config.root) {
            break;
          }
        }
      }
      return configs;
    }
    function getAllConfigsSync(files, options) {
      const configs = [];
      for (const file of files) {
        const config = getConfigSync(file, options);
        if (!config.notfound) {
          configs.push(config);
          if (config.root) {
            break;
          }
        }
      }
      return configs;
    }
    function opts(filepath, options = {}) {
      const resolvedFilePath = path.resolve(filepath);
      return [
        resolvedFilePath,
        {
          config: options.config || ".editorconfig",
          version: options.version,
          root: path.resolve(options.root || path.parse(resolvedFilePath).root),
          files: options.files,
          cache: options.cache,
          unset: options.unset
        }
      ];
    }
    function unset(props) {
      const keys = Object.keys(props);
      for (const k of keys) {
        if (props[k] === "unset") {
          delete props[k];
        }
      }
    }
    function combine(filepath, configs, options) {
      const ret = configs.reverse().reduce((props, processed) => {
        for (const [name, body, glob] of processed.config) {
          if (glob === null || glob === void 0 ? void 0 : glob.match(filepath)) {
            Object.assign(props, body);
            if (options.files) {
              options.files.push({
                fileName: processed.name,
                glob: name
              });
            }
          }
        }
        return props;
      }, /* @__PURE__ */ Object.create(null));
      if (options.unset) {
        unset(ret);
      }
      return processMatches(ret, options.version);
    }
    function parseFromFilesSync(filepath, files, options = {}) {
      const [resolvedFilePath, processedOptions] = opts(filepath, options);
      const configs = [];
      for (const ecf of files) {
        let cfg = void 0;
        if (!options.cache || !(cfg = options.cache.get(ecf.name))) {
          cfg = processFileContents(ecf.name, ecf.contents, processedOptions);
        }
        if (!cfg.notfound) {
          configs.push(cfg);
        }
        if (cfg.root) {
          break;
        }
      }
      return combine(resolvedFilePath, configs, processedOptions);
    }
    async function parseFromFiles(filepath, files, options = {}) {
      return parseFromFilesSync(filepath, await files, options);
    }
    async function parse2(filepath, options = {}) {
      const [resolvedFilePath, processedOptions] = opts(filepath, options);
      const filepaths = getConfigFileNames(resolvedFilePath, processedOptions);
      const configs = await getAllConfigs(filepaths, processedOptions);
      return combine(resolvedFilePath, configs, processedOptions);
    }
    function parseSync(filepath, options = {}) {
      const [resolvedFilePath, processedOptions] = opts(filepath, options);
      const filepaths = getConfigFileNames(resolvedFilePath, processedOptions);
      const configs = getAllConfigsSync(filepaths, processedOptions);
      return combine(resolvedFilePath, configs, processedOptions);
    }
    function matcher(options, ...buffers) {
      const [_fileName, processedOptions] = opts("", options);
      const configs = buffers.map((buf, i) => processFileContents(path.join(processedOptions.root, `buffer-${i}`), buf, processedOptions));
      return (filepath) => {
        const resolvedFilePath = path.resolve(filepath);
        return combine(resolvedFilePath, configs, processedOptions);
      };
    }
  }
});
export default require_lib();
