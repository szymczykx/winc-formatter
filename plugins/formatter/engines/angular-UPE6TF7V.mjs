import { createRequire as nodeRequire } from "node:module"; const require = nodeRequire(import.meta.url);
import {
  __esm
} from "./chunk-W5BUCSEZ.mjs";

// node_modules/prettier/plugins/angular.mjs
function Hi(t30) {
  return typeof t30 == "string" ? (e) => e === t30 : (e) => t30.test(e);
}
function Gn(t30, e, n) {
  let s = Hi(e);
  for (let r = n; r < t30.length; r++) {
    let i = t30[r];
    if (s(i)) return r;
  }
  throw new Error(`Cannot find character ${e} from index ${n} in ${JSON.stringify(t30)}`);
}
function Xn(t30) {
  return t30.slice(0, 1).toLowerCase() + t30.slice(1);
}
function ze(t30) {
  let { start: e, end: n } = t30;
  return { start: e, end: n, range: [e, n] };
}
function zn(t30) {
  return !!t30.extra?.parenthesized;
}
function ke(t30) {
  return t30.type === "TSNonNullExpression" && !zn(t30) ? ke(t30.expression) : (t30.type === "OptionalCallExpression" || t30.type === "OptionalMemberExpression") && !zn(t30);
}
function ji() {
  return se || (se = Lt(), U(x.HTML, void 0, [["iframe", ["srcdoc"]], ["*", ["innerHTML", "outerHTML"]]]), U(x.STYLE, void 0, [["*", ["style"]]]), U(x.URL, void 0, [["*", ["formAction"]], ["area", ["href"]], ["a", ["href", "xlink:href"]], ["form", ["action"]]]), U(x.URL, Wi, [["*", ["href", "xlink:href"]]]), U(x.RESOURCE_URL, void 0, [["base", ["href"]], ["embed", ["src"]], ["frame", ["src"]], ["iframe", ["src"]], ["link", ["href"]], ["object", ["codebase", "data"]]]), U(x.URL, Dt, [["a", ["href", "xlink:href"]]]), U(x.ATTRIBUTE_NO_BINDING, Dt, [["animate", ["attributeName", "values", "to", "from"]], ["set", ["to", "attributeName"]], ["animateMotion", ["attributeName"]], ["animateTransform", ["attributeName"]]]), U(x.ATTRIBUTE_NO_BINDING, void 0, [["unknown", ["attributeName", "values", "to", "from", "sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority", "credentialless"]], ["iframe", ["sandbox", "allow", "allowFullscreen", "referrerPolicy", "csp", "fetchPriority", "credentialless"]]]), se);
}
function U(t30, e, n) {
  let s = e ?? Pt;
  for (let [r, i] of n) {
    let l = r.toLowerCase();
    for (let c of i) {
      let f = c.toLowerCase(), d = se[f] ?? (se[f] = Lt()), v = d[s] ?? (d[s] = Lt());
      v[l] = t30;
    }
  }
}
function zi(t30, e, n) {
  let r = ji()[e.toLowerCase()];
  if (!r) return x.NONE;
  let i = t30.toLowerCase(), l;
  if (n) {
    let c = r[n];
    c && (l = c[i] ?? c[Jn]);
  }
  if (l === void 0) {
    let c = r[Pt];
    c && (l = c[i] ?? c[Jn]);
  }
  if (l === void 0 && (!n || n === Pt)) {
    let c = r[Dt];
    c && (l = c[i]);
  }
  return l ?? x.NONE;
}
function Gi(t30, e) {
  return t30 == null || e == null ? t30 == e : t30.isEquivalent(e);
}
function Xi(t30, e, n) {
  let s = t30.length;
  if (s !== e.length) return false;
  for (let r = 0; r < s; r++) if (!n(t30[r], e[r])) return false;
  return true;
}
function he(t30, e) {
  return Xi(t30, e, (n, s) => n.isEquivalent(s));
}
function Qi(t30) {
  return t30.replace(Ji, (...e) => e[1].toUpperCase());
}
function go(t30) {
  return t30 >= tr && t30 <= nr || t30 == cr;
}
function K(t30) {
  return ro <= t30 && t30 <= io;
}
function Yt(t30) {
  return t30 >= ar && t30 <= lr || t30 >= Cn && t30 <= bn;
}
function ms(t30) {
  return t30 === rr || t30 === sr || t30 === Qt;
}
function gt(t30, e = true) {
  if (t30[0] != ":") return [null, t30];
  let n = t30.indexOf(":", 1);
  if (n === -1) {
    if (e) throw new Error(`Unsupported format "${t30}" expecting ":namespace:name"`);
    return [null, t30];
  }
  return [t30.slice(1, n), t30.slice(n + 1)];
}
function ws(t30) {
  return gt(t30)[1] === "ng-container";
}
function Es(t30) {
  return gt(t30)[1] === "ng-content";
}
function Do(t30) {
  return { kind: u.Statement, statement: t30, ...Po };
}
function Bo(t30, e) {
  ht(t30, (n, s) => (e(n, s), n), X.None);
}
function Nt(t30, e, n) {
  for (let s = 0; s < t30.expressions.length; s++) t30.expressions[s] = (t30.expressions[s], void 0);
}
function ht(t30, e, n) {
  switch (t30.kind) {
    case u.StyleProp:
    case u.StyleMap:
    case u.ClassProp:
    case u.ClassMap:
    case u.AnimationString:
    case u.AnimationBinding:
    case u.Binding:
      t30.expression instanceof ve ? Nt(t30.expression, e, n) : t30.expression = (t30.expression, void 0);
      break;
    case u.Property:
    case u.DomProperty:
    case u.Attribute:
      t30.expression instanceof ve ? Nt(t30.expression, e, n) : t30.expression = (t30.expression, void 0), t30.sanitizer = t30.sanitizer && (t30.sanitizer, void 0);
      break;
    case u.TwoWayProperty:
      t30.expression = (t30.expression, void 0), t30.sanitizer = t30.sanitizer && (t30.sanitizer, void 0);
      break;
    case u.I18nExpression:
      t30.expression = (t30.expression, void 0);
      break;
    case u.InterpolateText:
      Nt(t30.interpolation, e, n);
      break;
    case u.Statement:
      gn(t30.statement, e, n);
      break;
    case u.Variable:
      t30.initializer = (t30.initializer, void 0);
      break;
    case u.Conditional:
      for (let s of t30.conditions) s.expr !== null && (s.expr = (s.expr, void 0));
      t30.processed !== null && (t30.processed = (t30.processed, void 0)), t30.contextValue !== null && (t30.contextValue = (t30.contextValue, void 0));
      break;
    case u.Boundary:
      for (let s of t30.conditions) s.expr !== null && (s.expr = (s.expr, void 0));
      t30.processed !== null && (t30.processed = (t30.processed, void 0));
      break;
    case u.Animation:
    case u.AnimationListener:
    case u.Listener:
    case u.TwoWayListener:
      for (let s of t30.handlerOps) ht(s, e, n | X.InChildOperation);
      break;
    case u.ExtractedAttribute:
      t30.expression = t30.expression && (t30.expression, void 0), t30.trustedValueFn = t30.trustedValueFn && (t30.trustedValueFn, void 0);
      break;
    case u.RepeaterCreate:
      if (t30.trackByOps === null) t30.track = (t30.track, void 0);
      else for (let s of t30.trackByOps) ht(s, e, n | X.InChildOperation);
      t30.trackByFn !== null && (t30.trackByFn = (t30.trackByFn, void 0));
      break;
    case u.Repeater:
      t30.collection = (t30.collection, void 0);
      break;
    case u.Defer:
      t30.loadingConfig !== null && (t30.loadingConfig = (t30.loadingConfig, void 0)), t30.placeholderConfig !== null && (t30.placeholderConfig = (t30.placeholderConfig, void 0)), t30.resolverFn !== null && (t30.resolverFn = (t30.resolverFn, void 0));
      break;
    case u.I18nMessage:
      for (let [s, r] of t30.params) t30.params.set(s, void 0);
      for (let [s, r] of t30.postprocessingParams) t30.postprocessingParams.set(s, void 0);
      break;
    case u.DeferWhen:
      t30.expr = (t30.expr, void 0);
      break;
    case u.StoreLet:
      t30.value = (t30.value, void 0);
      break;
    case u.ForeignComponent:
      for (let [s, r] of t30.props) t30.props.set(s, void 0);
      break;
    case u.Advance:
    case u.Container:
    case u.ContainerEnd:
    case u.ContainerStart:
    case u.DeferOn:
    case u.DisableBindings:
    case u.Element:
    case u.ElementEnd:
    case u.ElementStart:
    case u.EnableBindings:
    case u.I18n:
    case u.I18nApply:
    case u.I18nContext:
    case u.I18nEnd:
    case u.I18nStart:
    case u.IcuEnd:
    case u.IcuStart:
    case u.Namespace:
    case u.Pipe:
    case u.Projection:
    case u.ProjectionDef:
    case u.EnableIncrementalHydrationRuntime:
    case u.Template:
    case u.Content:
    case u.Text:
    case u.I18nAttributes:
    case u.IcuPlaceholder:
    case u.DeclareLet:
    case u.SourceLocation:
    case u.ConditionalCreate:
    case u.ConditionalBranchCreate:
    case u.Control:
    case u.ControlCreate:
    case u.BoundaryCreate:
    case u.BoundaryErrorCreate:
      break;
    default:
      throw new Error(`AssertionError: transformExpressionsInOp doesn't handle ${u[t30.kind]}`);
  }
}
function gn(t30, e, n) {
  if (t30 instanceof Ye) t30.expr = (t30.expr, void 0);
  else if (t30 instanceof Ke) t30.value = (t30.value, void 0);
  else if (t30 instanceof Gt) t30.value !== void 0 && (t30.value = (t30.value, void 0));
  else if (t30 instanceof Xt) {
    t30.condition = (t30.condition, void 0);
    for (let s of t30.trueCase) gn(s, e, n);
    for (let s of t30.falseCase) gn(s, e, n);
  } else throw new Error(`Unhandled statement kind: ${t30.constructor.name}`);
}
function Ie(t30, e, n) {
  return new L(t30, e, m.Character, n, String.fromCharCode(n));
}
function Fo(t30, e, n) {
  return new L(t30, e, m.Identifier, 0, n);
}
function Oo(t30, e, n) {
  return new L(t30, e, m.PrivateIdentifier, 0, n);
}
function Vo(t30, e, n) {
  return new L(t30, e, m.Keyword, 0, n);
}
function H(t30, e, n) {
  return new L(t30, e, m.Operator, 0, n);
}
function qo(t30, e, n) {
  return new L(t30, e, m.Number, n, "");
}
function Uo(t30, e, n) {
  return new L(t30, e, m.Error, 0, n);
}
function Ho(t30, e, n) {
  return new L(t30, e, m.RegExpBody, 0, n);
}
function Wo(t30, e, n) {
  return new L(t30, e, m.RegExpFlags, 0, n);
}
function qs(t30) {
  return ar <= t30 && t30 <= lr || Cn <= t30 && t30 <= bn || t30 == mt || t30 == xn;
}
function Us(t30) {
  return Yt(t30) || K(t30) || t30 == mt || t30 == xn;
}
function jo(t30) {
  return t30 == lo || t30 == oo;
}
function zo(t30) {
  return t30 == or || t30 == ir;
}
function Go(t30) {
  switch (t30) {
    case uo:
      return Xe;
    case co:
      return Ki;
    case po:
      return Zi;
    case ho:
      return tr;
    case mo:
      return Yi;
    default:
      return t30;
  }
}
function Xo(t30) {
  let e = parseInt(t30);
  if (isNaN(e)) throw new Error("Invalid integer literal when parsing " + t30);
  return e;
}
function j(t30) {
  return t30.start.toString() || "(unknown)";
}
function ie(t30, e, n, s) {
  n.length > 0 && (n = ` ${n} `);
  let r = j(s), i = `Parser Error: ${t30}${n}[${e}] in ${r}`;
  return new Fe(s, i);
}
function Jo(t30) {
  let e = /* @__PURE__ */ new Map(), n = 0, s = 0, r = 0;
  for (; r < t30.length; ) {
    let i = t30[r];
    if (i.type === 9) {
      let [l, c] = i.parts;
      n += c.length, s += l.length;
    } else {
      let l = i.parts.reduce((c, f) => c + f.length, 0);
      s += l, n += l;
    }
    e.set(s, n), r++;
  }
  return e;
}
function Ge(t30) {
  let e = t30.toLowerCase(), [n, s] = gt(e, false);
  return n === Qo || n === Yo ? `:${n}:${s}` : s;
}
function ra(t30) {
  switch (t30) {
    case "width":
    case "height":
    case "minWidth":
    case "minHeight":
    case "maxWidth":
    case "maxHeight":
    case "left":
    case "top":
    case "bottom":
    case "right":
    case "fontSize":
    case "outlineWidth":
    case "outlineOffset":
    case "paddingTop":
    case "paddingLeft":
    case "paddingBottom":
    case "paddingRight":
    case "marginTop":
    case "marginLeft":
    case "marginBottom":
    case "marginRight":
    case "borderRadius":
    case "borderWidth":
    case "borderTopWidth":
    case "borderLeftWidth":
    case "borderRightWidth":
    case "borderBottomWidth":
    case "textIndent":
      return true;
    default:
      return false;
  }
}
function R(t30) {
  return (e) => e.kind === t30;
}
function Re(t30, e) {
  return (n) => n.kind === t30 && e === n.expression instanceof ve;
}
function ia(t30) {
  return (t30.kind === u.Property || t30.kind === u.TwoWayProperty) && !(t30.expression instanceof ve);
}
function dt(t30) {
  return t30.slice(t30.length - 1);
}
function gr(t30) {
  let e = new tt(t30, aa), n = new et(e, 0, 0, 0), s = n.moveBy(t30.length);
  return { text: t30, file: e, start: n, end: s, sourceSpan: new nt(n, s) };
}
function vr() {
  return mr ?? (mr = new Se(new Ue()));
}
function ca(t30) {
  let e = la(t30);
  return e === null ? [] : [{ type: "CommentLine", value: t30.slice(e + 2), ...ze({ start: e, end: t30.length }) }];
}
function Sr(t30) {
  let { result: e } = t30;
  if (e.errors.length !== 0) {
    let [n] = e.errors;
    if (!(n instanceof Fe)) throw n;
    let { message: s } = n;
    {
      let l = s.match(/ in .*?@\d+:\d+$/);
      l && (s = s.slice(0, l.index));
    }
    let r = t30.start;
    {
      let l = s.match(/at column (?<index>\d+)/);
      l && (s = s.slice(0, l.index), r = r.moveBy(Number(l.groups.index)));
    }
    let i = new SyntaxError(s.trim(), { cause: n });
    throw Object.assign(i, { location: r, span: n.span }), i.cause ?? (i.cause = n), i;
  }
  return t30;
}
function ya(t30) {
  return this[t30 < 0 ? this.length + t30 : t30];
}
function li(t30) {
  return t30 instanceof qe;
}
function ci(t30) {
  return t30 instanceof ge;
}
function mi(t30, e) {
  return new Ea(t30, e).expressions;
}
function Ca(t30, e) {
  let n = new SyntaxError(t30 + " (" + e.loc.start.line + ":" + e.loc.start.column + ")");
  return Object.assign(n, e);
}
function g(t30) {
  let e = new Set(t30);
  return (n) => e.has(n?.type);
}
function Ce(t30) {
  return t30.range?.[1] ?? t30.end;
}
function C(t30) {
  let e = t30.range?.[0] ?? t30.start, n = (t30.declaration?.decorators ?? t30.decorators)?.[0];
  return n ? Math.min(C(n), e) : e;
}
function b(t30) {
  let { type: e } = t30;
  return e === "IfStatement" ? b(t30.alternate ?? t30.consequent) : e === "ForInStatement" || e === "ForOfStatement" || e === "ForStatement" || e === "LabeledStatement" || e === "WithStatement" || e === "WhileStatement" ? b(t30.body) : Na.get(e)?.(t30) ?? Ce(t30);
}
function Ae(t30, e, n) {
  if (!t30.has(e)) {
    let s = n(e);
    t30.set(e, s);
  }
  return t30.get(e);
}
function Ci(t30) {
  return Ae(La, t30, (e) => be(e) && e.value[0] === "*" && /@(?:type|satisfies)\b/.test(e.value));
}
function $a(t30) {
  return bi(0, t30, /[^\n]/g, " ");
}
function Ra(t30, e) {
  if (e.length === 0) return t30;
  let n = "", s = 0;
  for (let r of e) {
    let i = C(r), l = b(r);
    n += t30.slice(s, i) + Ai(t30.slice(i, l)), s = l;
  }
  return n + t30.slice(s);
}
function Ti(t30) {
  let e = t30[At];
  return Ae(Fa, e, (n) => Ra(t30.originalText, n));
}
function Oa(t30) {
  if (!be(t30)) return [];
  if (!t30.value.includes(`
`)) return [];
  let e = [];
  for (let n of `*${t30.value}*`.split(`
`)) {
    if (n = n.trimStart(), !n.startsWith("*")) return [];
    e.push(n);
  }
  return e;
}
function Va(t30) {
  return Ae(ki, t30, Oa);
}
function _i(t30) {
  ki.delete(t30);
}
function Rn(t30) {
  return Va(t30).length > 0;
}
function Ii(t30) {
  if (t30.length < 2) return;
  let e;
  for (let n = t30.length - 1; n >= 0; n--) {
    let s = t30[n];
    if (e && b(s) === C(e) && Rn(s) && Rn(e) && (t30.splice(n + 1, 1), s.value += "*//*" + e.value, s.range = [C(s), b(e)], _i(s)), !xi(s) && !be(s)) throw new TypeError(`Unknown comment type: "${s.type}".`);
    e = s;
  }
}
function qa(t30) {
  return t30 !== null && typeof t30 == "object";
}
function We(t30) {
  if (He !== null && typeof He.property) {
    let e = He;
    return He = We.prototype = null, e;
  }
  return He = We.prototype = t30 ?? /* @__PURE__ */ Object.create(null), new We();
}
function Fn(t30) {
  return We(t30);
}
function Ha(t30, e = "type") {
  Fn(t30);
  function n(s) {
    let r = s[e], i = t30[r];
    if (!Array.isArray(i)) throw Object.assign(new Error(`Missing visitor keys for '${r}'.`), { node: s });
    return i;
  }
  return n;
}
function Tt(t30, e) {
  if (!Ni(t30)) return t30;
  if (Array.isArray(t30)) {
    for (let s = 0; s < t30.length; s++) t30[s] = Tt(t30[s], e);
    return t30;
  }
  if (e.onEnter) {
    let s = e.onEnter(t30) ?? t30;
    if (s !== t30) return Tt(s, e);
    t30 = s;
  }
  let n = Li(t30);
  for (let s = 0; s < n.length; s++) t30[n[s]] = Tt(t30[n[s]], e);
  return e.onLeave && (t30 = e.onLeave(t30) || t30), t30;
}
function ja(t30, e) {
  let { text: n, astType: s } = e, { comments: r } = t30;
  Ii(r);
  let i = t30.type === "File" ? t30.program : t30;
  i.interpreter && (r.unshift(i.interpreter), delete i.interpreter), t30.hashbang && ((s === "oxc-ts" || s === "yuku-js" || s === "yuku-ts") && r.unshift(t30.hashbang), delete t30.hashbang);
  let l;
  return t30 = Bi(t30, { onEnter(c) {
    za(c, r, n);
    let { type: f } = c;
    switch (f) {
      case "ParenthesizedExpression": {
        let { expression: d } = c, v = C(c);
        if (d.type === "TypeCastExpression") return d.range = [v, b(c)], d;
        let P = false;
        if (s !== "oxc-ts") {
          if (!l) {
            l = [];
            for (let A of r) Ci(A) && l.push(b(A));
          }
          let k = Ei(0, l, (A) => A <= v);
          P = k && n.slice(k, v).trim().length === 0;
        }
        return P ? void 0 : (d.extra = { ...d.extra, parenthesized: true }, d);
      }
      case "TemplateLiteral":
        if (c.expressions.length !== c.quasis.length - 1) throw new Error("Malformed template literal.");
        break;
      case "TemplateElement":
        if (s === "flow" || s === "espree" || s === "typescript" || s === "oxc-ts" || s === "yuku-ts") {
          let d = C(c) + 1, v = b(c) - (c.tail ? 1 : 2);
          c.range = [d, v];
        }
        break;
      case "TSParenthesizedType":
        return c.typeAnnotation;
      case "TSUnionType":
      case "TSIntersectionType":
        if (c.types.length === 1) return c.types[0];
        break;
      case "TupleTypeAnnotation":
        c.types && !c.elementTypes && (c.elementTypes = c.types, delete c.types);
        break;
      case "TypeParameter":
        s !== "flow" && c.bound?.type === "TypeAnnotation" && (c.bound = c.bound.typeAnnotation);
        break;
      case "GenericTypeAnnotation":
      case "ClassImplements":
      case "InterfaceExtends":
        s !== "flow" && c.typeParameters && !c.typeArguments && (c.typeArguments = c.typeParameters, delete c.typeParameters);
        break;
      case "DeclareVariable":
        s !== "flow" && !Array.isArray(c.declarations) && (c.kind ?? (c.kind = "var"), c.declarations = [{ type: "VariableDeclarator", id: c.id, range: [C(c.id), b(c.id)] }], delete c.id);
        break;
    }
  }, onLeave(c) {
    switch (c.type) {
      case "LogicalExpression":
        if (Mi(c)) return On(c);
        break;
    }
  } }), t30;
}
function Mi(t30) {
  return t30.type === "LogicalExpression" && t30.right.type === "LogicalExpression" && t30.operator === t30.right.operator;
}
function On(t30) {
  return Mi(t30) ? On({ type: "LogicalExpression", operator: t30.operator, left: On({ type: "LogicalExpression", operator: t30.operator, left: t30.left, right: t30.right.left, range: [C(t30.left), b(t30.right.left)] }), right: t30.right.right, range: [C(t30), b(t30)] }) : t30;
}
function za(t30, e, n) {
  if (!$n(t30)) return;
  let s = Ce(t30);
  if (n[s - 1] !== ";") {
    t30.__contentEnd = s;
    return;
  }
  let r = Ti({ [At]: e, originalText: n });
  s -= 1;
  let i = r.slice(C(t30), s), l = i.trimEnd();
  t30.__contentEnd = s - (i.length - l.length);
}
function Ga(t30) {
  let { type: e = "JsExpressionRoot", expression: n, comments: s = n?.comments ?? [], text: r, rootMarker: i } = t30, l = { type: e, comments: s, range: [0, r.length], rootMarker: i };
  return n && (delete n.comments, l.node = n), l;
}
function Xa(t30) {
  if (!t30?.location) return t30;
  let { message: e, location: { line: n, col: s } } = t30;
  return gi(e, { loc: { start: { line: n + 1, column: Math.max(s, 1) } }, cause: t30 });
}
function kt(t30) {
  return { astFormat: "estree", parse(e) {
    let n;
    try {
      n = t30(e);
    } catch (i) {
      throw Xa(i);
    }
    let { comments: s } = n;
    delete n.comments, t30 === bt && n.type !== "NGChainedExpression" && (n = { ...n, type: "NGChainedExpression", expressions: [n] });
    let r = Ri({ type: "NGRoot", expression: n, comments: s, text: e });
    return $i(r, { text: e });
  }, locStart: C, locEnd: b };
}
var Vi, qi, Ui, Hn, Wn, _t, Q, je, It, w, jn, Fi, Vn, nl, x, se, Dt, Wi, Pt, Jn, Lt, Qn, Yn, Kn, Zn, es, ts, ns, ss, rs, is, os, as, ls, h, T, Bt, Mt, $t, Rt, Ft, Qe, Ot, Vt, E, qt, Ut, Ht, Wt, jt, zt, fe, de, Gt, Ye, Ke, Xt, cs, o, p, Ji, Jt, sl, _e, tr, Xe, Yi, Ki, Zi, nr, eo, sr, to, xn, no, us, rr, Z, $, ps, ir, W, or, Y, Ze, ee, De, so, I, hs, fs, ro, io, Cn, oo, bn, pe, Je, re, ao, mt, ar, lo, co, uo, po, ho, fo, mo, lr, Pe, ds, te, cr, Qt, et, tt, nt, st, Fe, oe, y, Oe, B, me, Kt, Zt, en, Le, tn, rt, nn, Be, sn, M, rn, on, an, vo, _, Me, it, ot, at, ln, lt, cn, ct, ut, pt, Ve, un, pn, hn, q, z, ge, qe, fn, gs, vs, F, Ss, ys, So, xs, Cs, bs, yo, ur, wo, dn, Eo, xo, An, ol, al, Co, ll, bo, cl, Ao, ul, Tn, pl, hl, fl, To, ko, _o, Io, No, dl, ml, gl, vl, Sl, u, ae, As, Ts, O, ks, _s, Is, Ns, V, Ds, Ps, mn, Po, Lo, pr, ye, vt, yl, wl, El, ve, le, Ls, Bs, Ms, $s, Rs, X, xl, Fs, Os, Cl, bl, Al, Tl, kl, _l, Il, Nl, Dl, Pl, Mo, $o, Vs, hr, Ll, Bl, m, G, Ro, Ue, L, $e, Ne, vn, Sn, yn, Se, ue, Hs, ne, wn, Qo, Yo, En, Ko, Zo, ea, ta, na, fr, sa, ft, Ml, $l, Rl, Fl, Ol, Vl, ql, Ws, Ul, js, zs, dr, Hl, Wl, Gs, Xs, jl, Js, Qs, Ys, Ks, Zs, oa, zl, Gl, Xl, er, aa, mr, la, St, yr, wr, Er, xr, Cr, yt, br, Ar, Tr, ua, kr, _r, pa, Ir, ha, fa, Nr, Dr, Pr, Lr, Br, Mr, $r, Rr, Fr, da, ma, ga, va, wt, Or, Vr, qr, Ur, Hr, Wr, jr, zr, Gr, Xr, Jr, Qr, Yr, kn, Kr, Zr, ei, ti, Sa, ni, si, ri, Et, ii, oi, ai, we, wa, xt, Ee, ce, S, ui, D, In, Nn, Dn, pi, hi, fi, di, xe, Ea, Ct, bt, Pn, xa, Ln, Bn, gi, Tu, ba, vi, Iu, Nu, Du, Pu, Lu, Bu, Mu, $u, Ru, Fu, Ou, Vu, Si, qu, Uu, Hu, Mn, Wu, ju, zu, Gu, Xu, Ju, Qu, Yu, Ku, Zu, ep, tp, np, sp, rp, ip, op, ap, lp, cp, up, pp, hp, fp, Aa, Ta, ka, yi, _a, wi, Ia, Na, $n, Da, Pa, Ei, At, be, xi, La, Ba, Ma, bi, Ai, Fa, ki, Ni, He, Ua, Di, a, Pi, Wa, Li, Bi, yh, $i, Ri, Ja, Qa, Ya, Ka;
var init_angular = __esm({
  "node_modules/prettier/plugins/angular.mjs"() {
    Vi = Object.defineProperty;
    qi = Object.getPrototypeOf;
    Ui = Reflect.get;
    Hn = (t30) => {
      throw TypeError(t30);
    };
    Wn = (t30, e) => {
      for (var n in e) Vi(t30, n, { get: e[n], enumerable: true });
    };
    _t = (t30, e, n) => e.has(t30) || Hn("Cannot " + n);
    Q = (t30, e, n) => (_t(t30, e, "read from private field"), n ? n.call(t30) : e.get(t30));
    je = (t30, e, n) => e.has(t30) ? Hn("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t30) : e.set(t30, n);
    It = (t30, e, n, s) => (_t(t30, e, "write to private field"), s ? s.call(t30, n) : e.set(t30, n), n);
    w = (t30, e, n) => (_t(t30, e, "access private method"), n);
    jn = (t30, e, n) => Ui(qi(t30), n, e);
    Fi = {};
    Wn(Fi, { parsers: () => Vn });
    Vn = {};
    Wn(Vn, { __ng_action: () => Ja, __ng_binding: () => Qa, __ng_directive: () => Ka, __ng_interpolation: () => Ya });
    nl = new RegExp(`(\\:not\\()|(([\\.\\#]?)[-\\w]+)|(?:\\[([-.\\w*\\\\$]+)(?:=(["']?)([^\\]"']*)\\5)?\\])|(\\))|(\\s*,\\s*)`, "g");
    (function(t30) {
      t30[t30.NONE = 0] = "NONE", t30[t30.HTML = 1] = "HTML", t30[t30.STYLE = 2] = "STYLE", t30[t30.SCRIPT = 3] = "SCRIPT", t30[t30.URL = 4] = "URL", t30[t30.RESOURCE_URL = 5] = "RESOURCE_URL", t30[t30.ATTRIBUTE_NO_BINDING = 6] = "ATTRIBUTE_NO_BINDING";
    })(x || (x = {}));
    Dt = "svg";
    Wi = "math";
    Pt = "";
    Jn = "*";
    Lt = () => /* @__PURE__ */ Object.create(null);
    (function(t30) {
      t30[t30.Emulated = 0] = "Emulated", t30[t30.None = 2] = "None", t30[t30.ShadowDom = 3] = "ShadowDom", t30[t30.ExperimentalIsolatedShadowDom = 4] = "ExperimentalIsolatedShadowDom";
    })(Qn || (Qn = {}));
    (function(t30) {
      t30[t30.OnPush = 0] = "OnPush", t30[t30.Default = 1] = "Default", t30[t30.Eager = 1] = "Eager";
    })(Yn || (Yn = {}));
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.SignalBased = 1] = "SignalBased", t30[t30.HasDecoratorInputTransform = 2] = "HasDecoratorInputTransform";
    })(Kn || (Kn = {}));
    Zn = { name: "custom-elements" };
    es = { name: "no-errors-schema" };
    (function(t30) {
      t30[t30.Error = 0] = "Error", t30[t30.Warning = 1] = "Warning", t30[t30.Ignore = 2] = "Ignore";
    })(ts || (ts = {}));
    (function(t30) {
      t30[t30.Directive = 0] = "Directive", t30[t30.Component = 1] = "Component", t30[t30.Injectable = 2] = "Injectable", t30[t30.Pipe = 3] = "Pipe", t30[t30.NgModule = 4] = "NgModule", t30[t30.Service = 5] = "Service";
    })(ns || (ns = {}));
    (function(t30) {
      t30[t30.Directive = 0] = "Directive", t30[t30.Pipe = 1] = "Pipe", t30[t30.NgModule = 2] = "NgModule";
    })(ss || (ss = {}));
    (function(t30) {
      t30[t30.Emulated = 0] = "Emulated", t30[t30.None = 2] = "None", t30[t30.ShadowDom = 3] = "ShadowDom", t30[t30.ExperimentalIsolatedShadowDom = 4] = "ExperimentalIsolatedShadowDom";
    })(rs || (rs = {}));
    (function(t30) {
      t30[t30.Little = 0] = "Little", t30[t30.Big = 1] = "Big";
    })(is || (is = {}));
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.Const = 1] = "Const";
    })(os || (os = {}));
    (function(t30) {
      t30[t30.Dynamic = 0] = "Dynamic", t30[t30.Bool = 1] = "Bool", t30[t30.String = 2] = "String", t30[t30.Int = 3] = "Int", t30[t30.Number = 4] = "Number", t30[t30.Function = 5] = "Function", t30[t30.Inferred = 6] = "Inferred", t30[t30.None = 7] = "None";
    })(as || (as = {}));
    (function(t30) {
      t30[t30.Minus = 0] = "Minus", t30[t30.Plus = 1] = "Plus";
    })(ls || (ls = {}));
    (function(t30) {
      t30[t30.Equals = 0] = "Equals", t30[t30.NotEquals = 1] = "NotEquals", t30[t30.Assign = 2] = "Assign", t30[t30.Identical = 3] = "Identical", t30[t30.NotIdentical = 4] = "NotIdentical", t30[t30.Minus = 5] = "Minus", t30[t30.Plus = 6] = "Plus", t30[t30.Divide = 7] = "Divide", t30[t30.Multiply = 8] = "Multiply", t30[t30.Modulo = 9] = "Modulo", t30[t30.And = 10] = "And", t30[t30.Or = 11] = "Or", t30[t30.BitwiseOr = 12] = "BitwiseOr", t30[t30.BitwiseAnd = 13] = "BitwiseAnd", t30[t30.Lower = 14] = "Lower", t30[t30.LowerEquals = 15] = "LowerEquals", t30[t30.Bigger = 16] = "Bigger", t30[t30.BiggerEquals = 17] = "BiggerEquals", t30[t30.NullishCoalesce = 18] = "NullishCoalesce", t30[t30.Exponentiation = 19] = "Exponentiation", t30[t30.In = 20] = "In", t30[t30.InstanceOf = 21] = "InstanceOf", t30[t30.AdditionAssignment = 22] = "AdditionAssignment", t30[t30.SubtractionAssignment = 23] = "SubtractionAssignment", t30[t30.MultiplicationAssignment = 24] = "MultiplicationAssignment", t30[t30.DivisionAssignment = 25] = "DivisionAssignment", t30[t30.RemainderAssignment = 26] = "RemainderAssignment", t30[t30.ExponentiationAssignment = 27] = "ExponentiationAssignment", t30[t30.AndAssignment = 28] = "AndAssignment", t30[t30.OrAssignment = 29] = "OrAssignment", t30[t30.NullishCoalesceAssignment = 30] = "NullishCoalesceAssignment";
    })(h || (h = {}));
    T = class {
      leadingComments;
      type;
      sourceSpan;
      constructor(e, n, s) {
        this.leadingComments = s, this.type = e || null, this.sourceSpan = n || null;
      }
      prop(e, n) {
        return new qt(this, e, null, n);
      }
      key(e, n, s) {
        return new Ut(this, e, n, s);
      }
      callFn(e, n, s, r) {
        return new $t(this, e, null, n, s, r);
      }
      instantiate(e, n, s, r) {
        return new Rt(this, e, n, s);
      }
      conditional(e, n = null, s, r) {
        return new Vt(this, e, n, null, s);
      }
      equals(e, n) {
        return new E(h.Equals, this, e, null, n);
      }
      notEquals(e, n) {
        return new E(h.NotEquals, this, e, null, n);
      }
      identical(e, n) {
        return new E(h.Identical, this, e, null, n);
      }
      notIdentical(e, n) {
        return new E(h.NotIdentical, this, e, null, n);
      }
      minus(e, n) {
        return new E(h.Minus, this, e, null, n);
      }
      plus(e, n) {
        return new E(h.Plus, this, e, null, n);
      }
      divide(e, n) {
        return new E(h.Divide, this, e, null, n);
      }
      multiply(e, n) {
        return new E(h.Multiply, this, e, null, n);
      }
      modulo(e, n) {
        return new E(h.Modulo, this, e, null, n);
      }
      power(e, n) {
        return new E(h.Exponentiation, this, e, null, n);
      }
      and(e, n) {
        return new E(h.And, this, e, null, n);
      }
      bitwiseOr(e, n) {
        return new E(h.BitwiseOr, this, e, null, n);
      }
      bitwiseAnd(e, n) {
        return new E(h.BitwiseAnd, this, e, null, n);
      }
      or(e, n) {
        return new E(h.Or, this, e, null, n);
      }
      lower(e, n) {
        return new E(h.Lower, this, e, null, n);
      }
      lowerEquals(e, n) {
        return new E(h.LowerEquals, this, e, null, n);
      }
      bigger(e, n) {
        return new E(h.Bigger, this, e, null, n);
      }
      biggerEquals(e, n) {
        return new E(h.BiggerEquals, this, e, null, n);
      }
      isBlank(e) {
        return this.equals(TYPED_NULL_EXPR, e);
      }
      nullishCoalesce(e, n) {
        return new E(h.NullishCoalesce, this, e, null, n);
      }
      toStmt(e) {
        return new Ye(this, null, e);
      }
    };
    Bt = class t extends T {
      name;
      constructor(e, n, s, r) {
        super(n, s, r), this.name = e;
      }
      isEquivalent(e) {
        return e instanceof t && this.name === e.name;
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitReadVarExpr(this, n);
      }
      clone() {
        return new t(this.name, this.type, this.sourceSpan);
      }
      set(e) {
        return new E(h.Assign, this, e, null, this.sourceSpan);
      }
    };
    Mt = class t2 extends T {
      expr;
      constructor(e, n, s, r) {
        super(n, s, r), this.expr = e;
      }
      visitExpression(e, n) {
        return e.visitTypeofExpr(this, n);
      }
      isEquivalent(e) {
        return e instanceof t2 && e.expr.isEquivalent(this.expr);
      }
      isConstant() {
        return this.expr.isConstant();
      }
      clone() {
        return new t2(this.expr.clone());
      }
    };
    $t = class t3 extends T {
      fn;
      args;
      pure;
      isOptional;
      constructor(e, n, s, r, i = false, l, c = false) {
        super(s, r, l), this.fn = e, this.args = n, this.pure = i, this.isOptional = c;
      }
      get receiver() {
        return this.fn;
      }
      isEquivalent(e) {
        return e instanceof t3 && this.fn.isEquivalent(e.fn) && he(this.args, e.args) && this.pure === e.pure;
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitInvokeFunctionExpr(this, n);
      }
      clone() {
        return new t3(this.fn.clone(), this.args.map((e) => e.clone()), this.type, this.sourceSpan, this.pure, [], this.isOptional);
      }
    };
    Rt = class t4 extends T {
      classExpr;
      args;
      constructor(e, n, s, r, i) {
        super(s, r, i), this.classExpr = e, this.args = n;
      }
      isEquivalent(e) {
        return e instanceof t4 && this.classExpr.isEquivalent(e.classExpr) && he(this.args, e.args);
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitInstantiateExpr(this, n);
      }
      clone() {
        return new t4(this.classExpr.clone(), this.args.map((e) => e.clone()), this.type, this.sourceSpan);
      }
    };
    Ft = class t5 extends T {
      body;
      flags;
      constructor(e, n, s, r) {
        super(null, s, r), this.body = e, this.flags = n;
      }
      isEquivalent(e) {
        return e instanceof t5 && this.body === e.body && this.flags === e.flags;
      }
      isConstant() {
        return true;
      }
      visitExpression(e, n) {
        return e.visitRegularExpressionLiteral(this, n);
      }
      clone() {
        return new t5(this.body, this.flags, this.sourceSpan);
      }
    };
    Qe = class t6 extends T {
      value;
      constructor(e, n, s, r) {
        super(n, s, r), this.value = e;
      }
      isEquivalent(e) {
        return e instanceof t6 && this.value === e.value;
      }
      isConstant() {
        return true;
      }
      visitExpression(e, n) {
        return e.visitLiteralExpr(this, n);
      }
      clone() {
        return new t6(this.value, this.type, this.sourceSpan);
      }
    };
    Ot = class t7 extends T {
      value;
      typeParams;
      constructor(e, n, s = null, r, i) {
        super(n, r, i), this.value = e, this.typeParams = s;
      }
      isEquivalent(e) {
        return e instanceof t7 && this.value.name === e.value.name && this.value.moduleName === e.value.moduleName;
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitExternalExpr(this, n);
      }
      clone() {
        return new t7(this.value, this.type, this.typeParams, this.sourceSpan);
      }
    };
    Vt = class t8 extends T {
      condition;
      falseCase;
      trueCase;
      constructor(e, n, s = null, r, i, l) {
        super(r || n.type, i, l), this.condition = e, this.falseCase = s, this.trueCase = n;
      }
      isEquivalent(e) {
        return e instanceof t8 && this.condition.isEquivalent(e.condition) && this.trueCase.isEquivalent(e.trueCase) && Gi(this.falseCase, e.falseCase);
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitConditionalExpr(this, n);
      }
      clone() {
        return new t8(this.condition.clone(), this.trueCase.clone(), this.falseCase?.clone(), this.type, this.sourceSpan);
      }
    };
    E = class t9 extends T {
      operator;
      rhs;
      lhs;
      constructor(e, n, s, r, i, l) {
        super(r || n.type, i, l), this.operator = e, this.rhs = s, this.lhs = n;
      }
      isEquivalent(e) {
        return e instanceof t9 && this.operator === e.operator && this.lhs.isEquivalent(e.lhs) && this.rhs.isEquivalent(e.rhs);
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitBinaryOperatorExpr(this, n);
      }
      clone() {
        return new t9(this.operator, this.lhs.clone(), this.rhs.clone(), this.type, this.sourceSpan);
      }
      isAssignment() {
        let e = this.operator;
        return e === h.Assign || e === h.AdditionAssignment || e === h.SubtractionAssignment || e === h.MultiplicationAssignment || e === h.DivisionAssignment || e === h.RemainderAssignment || e === h.ExponentiationAssignment || e === h.AndAssignment || e === h.OrAssignment || e === h.NullishCoalesceAssignment;
      }
    };
    qt = class t10 extends T {
      receiver;
      name;
      isOptional;
      constructor(e, n, s, r, i, l = false) {
        super(s, r, i), this.receiver = e, this.name = n, this.isOptional = l;
      }
      get index() {
        return this.name;
      }
      isEquivalent(e) {
        return e instanceof t10 && this.receiver.isEquivalent(e.receiver) && this.name === e.name && this.isOptional === e.isOptional;
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitReadPropExpr(this, n);
      }
      set(e) {
        return new E(h.Assign, this.receiver.prop(this.name), e, null, this.sourceSpan);
      }
      clone() {
        return new t10(this.receiver.clone(), this.name, this.type, this.sourceSpan, [], this.isOptional);
      }
    };
    Ut = class t11 extends T {
      receiver;
      index;
      isOptional;
      constructor(e, n, s, r, i, l = false) {
        super(s, r, i), this.receiver = e, this.index = n, this.isOptional = l;
      }
      isEquivalent(e) {
        return e instanceof t11 && this.receiver.isEquivalent(e.receiver) && this.index.isEquivalent(e.index) && this.isOptional === e.isOptional;
      }
      isConstant() {
        return false;
      }
      visitExpression(e, n) {
        return e.visitReadKeyExpr(this, n);
      }
      set(e) {
        return new E(h.Assign, this.receiver.key(this.index), e, null, this.sourceSpan);
      }
      clone() {
        return new t11(this.receiver.clone(), this.index.clone(), this.type, this.sourceSpan, [], this.isOptional);
      }
    };
    Ht = class t12 extends T {
      entries;
      constructor(e, n, s, r) {
        super(n, s, r), this.entries = e;
      }
      isConstant() {
        return this.entries.every((e) => e.isConstant());
      }
      isEquivalent(e) {
        return e instanceof t12 && he(this.entries, e.entries);
      }
      visitExpression(e, n) {
        return e.visitLiteralArrayExpr(this, n);
      }
      clone() {
        return new t12(this.entries.map((e) => e.clone()), this.type, this.sourceSpan);
      }
    };
    Wt = class t13 {
      expression;
      constructor(e) {
        this.expression = e;
      }
      isEquivalent(e) {
        return e instanceof t13 && this.expression.isEquivalent(e.expression);
      }
      clone() {
        return new t13(this.expression.clone());
      }
      isConstant() {
        return this.expression.isConstant();
      }
    };
    jt = class t14 extends T {
      entries;
      valueType = null;
      constructor(e, n, s, r) {
        super(n, s, r), this.entries = e, n && (this.valueType = n.valueType);
      }
      isEquivalent(e) {
        return e instanceof t14 && he(this.entries, e.entries);
      }
      isConstant() {
        return this.entries.every((e) => e.isConstant());
      }
      visitExpression(e, n) {
        return e.visitLiteralMapExpr(this, n);
      }
      clone() {
        let e = this.entries.map((n) => n.clone());
        return new t14(e, this.type, this.sourceSpan);
      }
    };
    zt = class t15 extends T {
      expression;
      constructor(e, n, s) {
        super(null, n, s), this.expression = e;
      }
      isEquivalent(e) {
        return e instanceof t15 && this.expression.isEquivalent(e.expression);
      }
      isConstant() {
        return this.expression.isConstant();
      }
      visitExpression(e, n) {
        return e.visitSpreadElementExpr(this, n);
      }
      clone() {
        return new t15(this.expression.clone(), this.sourceSpan);
      }
    };
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.Final = 1] = "Final", t30[t30.Private = 2] = "Private", t30[t30.Exported = 4] = "Exported", t30[t30.Static = 8] = "Static";
    })(fe || (fe = {}));
    de = class {
      modifiers;
      sourceSpan;
      leadingComments;
      constructor(e = fe.None, n = null, s) {
        this.modifiers = e, this.sourceSpan = n, this.leadingComments = s;
      }
      hasModifier(e) {
        return (this.modifiers & e) !== 0;
      }
      addLeadingComment(e) {
        this.leadingComments = this.leadingComments ?? [], this.leadingComments.push(e);
      }
    };
    Gt = class t16 extends de {
      name;
      value;
      type;
      constructor(e, n, s, r, i, l) {
        super(r, i, l), this.name = e, this.value = n, this.type = s || null;
      }
      isEquivalent(e) {
        return e instanceof t16 && this.name === e.name && (this.value ? !!e.value && this.value.isEquivalent(e.value) : !e.value);
      }
      visitStatement(e, n) {
        return e.visitDeclareVarStmt(this, n);
      }
    };
    Ye = class t17 extends de {
      expr;
      constructor(e, n, s) {
        super(fe.None, n, s), this.expr = e;
      }
      isEquivalent(e) {
        return e instanceof t17 && this.expr.isEquivalent(e.expr);
      }
      visitStatement(e, n) {
        return e.visitExpressionStmt(this, n);
      }
    };
    Ke = class t18 extends de {
      value;
      constructor(e, n = null, s) {
        super(fe.None, n, s), this.value = e;
      }
      isEquivalent(e) {
        return e instanceof t18 && this.value.isEquivalent(e.value);
      }
      visitStatement(e, n) {
        return e.visitReturnStmt(this, n);
      }
    };
    Xt = class t19 extends de {
      condition;
      trueCase;
      falseCase;
      constructor(e, n, s = [], r, i) {
        super(fe.None, r, i), this.condition = e, this.trueCase = n, this.falseCase = s;
      }
      isEquivalent(e) {
        return e instanceof t19 && this.condition.isEquivalent(e.condition) && he(this.trueCase, e.trueCase) && he(this.falseCase, e.falseCase);
      }
      visitStatement(e, n) {
        return e.visitIfStmt(this, n);
      }
    };
    cs = class t20 {
      static INSTANCE = new t20();
      keyOf(e) {
        if (e instanceof Qe && typeof e.value == "string") return `"${e.value}"`;
        if (e instanceof Qe) return String(e.value);
        if (e instanceof Ft) return `/${e.body}/${e.flags ?? ""}`;
        if (e instanceof Ht) {
          let n = [];
          for (let s of e.entries) n.push(this.keyOf(s));
          return `[${n.join(",")}]`;
        } else if (e instanceof jt) {
          let n = [];
          for (let s of e.entries) if (s instanceof Wt) n.push("..." + this.keyOf(s.expression));
          else {
            let r = s.key;
            s.quoted && (r = `"${r}"`), n.push(r + ":" + this.keyOf(s.value));
          }
          return `{${n.join(",")}}`;
        } else {
          if (e instanceof Ot) return `import("${e.value.moduleName}", ${e.value.name})`;
          if (e instanceof Bt) return `read(${e.name})`;
          if (e instanceof Mt) return `typeof(${this.keyOf(e.expr)})`;
          if (e instanceof zt) return `...${this.keyOf(e.expression)}`;
          throw new Error(`${this.constructor.name} does not handle expressions of type ${e.constructor.name}`);
        }
      }
    };
    o = "@angular/core";
    p = class {
      static core = { name: null, moduleName: o };
      static namespaceHTML = { name: "ɵɵnamespaceHTML", moduleName: o };
      static namespaceMathML = { name: "ɵɵnamespaceMathML", moduleName: o };
      static namespaceSVG = { name: "ɵɵnamespaceSVG", moduleName: o };
      static element = { name: "ɵɵelement", moduleName: o };
      static elementStart = { name: "ɵɵelementStart", moduleName: o };
      static elementEnd = { name: "ɵɵelementEnd", moduleName: o };
      static foreignComponent = { name: "ɵɵforeignComponent", moduleName: o };
      static foreignContent = { name: "ɵɵforeignContent", moduleName: o };
      static foreignContentFn = { name: "ɵɵforeignContentFn", moduleName: o };
      static domElement = { name: "ɵɵdomElement", moduleName: o };
      static domElementStart = { name: "ɵɵdomElementStart", moduleName: o };
      static domElementEnd = { name: "ɵɵdomElementEnd", moduleName: o };
      static domElementContainer = { name: "ɵɵdomElementContainer", moduleName: o };
      static domElementContainerStart = { name: "ɵɵdomElementContainerStart", moduleName: o };
      static domElementContainerEnd = { name: "ɵɵdomElementContainerEnd", moduleName: o };
      static domTemplate = { name: "ɵɵdomTemplate", moduleName: o };
      static domListener = { name: "ɵɵdomListener", moduleName: o };
      static advance = { name: "ɵɵadvance", moduleName: o };
      static syntheticHostProperty = { name: "ɵɵsyntheticHostProperty", moduleName: o };
      static syntheticHostListener = { name: "ɵɵsyntheticHostListener", moduleName: o };
      static attribute = { name: "ɵɵattribute", moduleName: o };
      static classProp = { name: "ɵɵclassProp", moduleName: o };
      static elementContainerStart = { name: "ɵɵelementContainerStart", moduleName: o };
      static elementContainerEnd = { name: "ɵɵelementContainerEnd", moduleName: o };
      static elementContainer = { name: "ɵɵelementContainer", moduleName: o };
      static styleMap = { name: "ɵɵstyleMap", moduleName: o };
      static classMap = { name: "ɵɵclassMap", moduleName: o };
      static styleProp = { name: "ɵɵstyleProp", moduleName: o };
      static interpolate = { name: "ɵɵinterpolate", moduleName: o };
      static interpolate1 = { name: "ɵɵinterpolate1", moduleName: o };
      static interpolate2 = { name: "ɵɵinterpolate2", moduleName: o };
      static interpolate3 = { name: "ɵɵinterpolate3", moduleName: o };
      static interpolate4 = { name: "ɵɵinterpolate4", moduleName: o };
      static interpolate5 = { name: "ɵɵinterpolate5", moduleName: o };
      static interpolate6 = { name: "ɵɵinterpolate6", moduleName: o };
      static interpolate7 = { name: "ɵɵinterpolate7", moduleName: o };
      static interpolate8 = { name: "ɵɵinterpolate8", moduleName: o };
      static interpolateV = { name: "ɵɵinterpolateV", moduleName: o };
      static nextContext = { name: "ɵɵnextContext", moduleName: o };
      static resetView = { name: "ɵɵresetView", moduleName: o };
      static templateCreate = { name: "ɵɵtemplate", moduleName: o };
      static defer = { name: "ɵɵdefer", moduleName: o };
      static deferWhen = { name: "ɵɵdeferWhen", moduleName: o };
      static deferOnIdle = { name: "ɵɵdeferOnIdle", moduleName: o };
      static deferOnImmediate = { name: "ɵɵdeferOnImmediate", moduleName: o };
      static deferOnTimer = { name: "ɵɵdeferOnTimer", moduleName: o };
      static deferOnHover = { name: "ɵɵdeferOnHover", moduleName: o };
      static deferOnInteraction = { name: "ɵɵdeferOnInteraction", moduleName: o };
      static deferOnViewport = { name: "ɵɵdeferOnViewport", moduleName: o };
      static deferPrefetchWhen = { name: "ɵɵdeferPrefetchWhen", moduleName: o };
      static deferPrefetchOnIdle = { name: "ɵɵdeferPrefetchOnIdle", moduleName: o };
      static deferPrefetchOnImmediate = { name: "ɵɵdeferPrefetchOnImmediate", moduleName: o };
      static deferPrefetchOnTimer = { name: "ɵɵdeferPrefetchOnTimer", moduleName: o };
      static deferPrefetchOnHover = { name: "ɵɵdeferPrefetchOnHover", moduleName: o };
      static deferPrefetchOnInteraction = { name: "ɵɵdeferPrefetchOnInteraction", moduleName: o };
      static deferPrefetchOnViewport = { name: "ɵɵdeferPrefetchOnViewport", moduleName: o };
      static deferHydrateWhen = { name: "ɵɵdeferHydrateWhen", moduleName: o };
      static deferHydrateNever = { name: "ɵɵdeferHydrateNever", moduleName: o };
      static deferHydrateOnIdle = { name: "ɵɵdeferHydrateOnIdle", moduleName: o };
      static deferHydrateOnImmediate = { name: "ɵɵdeferHydrateOnImmediate", moduleName: o };
      static deferHydrateOnTimer = { name: "ɵɵdeferHydrateOnTimer", moduleName: o };
      static deferHydrateOnHover = { name: "ɵɵdeferHydrateOnHover", moduleName: o };
      static deferHydrateOnInteraction = { name: "ɵɵdeferHydrateOnInteraction", moduleName: o };
      static deferHydrateOnViewport = { name: "ɵɵdeferHydrateOnViewport", moduleName: o };
      static deferEnableTimerScheduling = { name: "ɵɵdeferEnableTimerScheduling", moduleName: o };
      static enableIncrementalHydrationRuntime = { name: "ɵɵenableIncrementalHydrationRuntime", moduleName: o };
      static conditionalCreate = { name: "ɵɵconditionalCreate", moduleName: o };
      static conditionalBranchCreate = { name: "ɵɵconditionalBranchCreate", moduleName: o };
      static conditional = { name: "ɵɵconditional", moduleName: o };
      static boundaryCreate = { name: "ɵɵboundaryCreate", moduleName: o };
      static boundaryUpdate = { name: "ɵɵboundaryUpdate", moduleName: o };
      static getBoundary = { name: "ɵɵgetBoundary", moduleName: o };
      static repeater = { name: "ɵɵrepeater", moduleName: o };
      static repeaterCreate = { name: "ɵɵrepeaterCreate", moduleName: o };
      static repeaterTrackByIndex = { name: "ɵɵrepeaterTrackByIndex", moduleName: o };
      static repeaterTrackByIdentity = { name: "ɵɵrepeaterTrackByIdentity", moduleName: o };
      static componentInstance = { name: "ɵɵcomponentInstance", moduleName: o };
      static text = { name: "ɵɵtext", moduleName: o };
      static enableBindings = { name: "ɵɵenableBindings", moduleName: o };
      static disableBindings = { name: "ɵɵdisableBindings", moduleName: o };
      static getCurrentView = { name: "ɵɵgetCurrentView", moduleName: o };
      static textInterpolate = { name: "ɵɵtextInterpolate", moduleName: o };
      static textInterpolate1 = { name: "ɵɵtextInterpolate1", moduleName: o };
      static textInterpolate2 = { name: "ɵɵtextInterpolate2", moduleName: o };
      static textInterpolate3 = { name: "ɵɵtextInterpolate3", moduleName: o };
      static textInterpolate4 = { name: "ɵɵtextInterpolate4", moduleName: o };
      static textInterpolate5 = { name: "ɵɵtextInterpolate5", moduleName: o };
      static textInterpolate6 = { name: "ɵɵtextInterpolate6", moduleName: o };
      static textInterpolate7 = { name: "ɵɵtextInterpolate7", moduleName: o };
      static textInterpolate8 = { name: "ɵɵtextInterpolate8", moduleName: o };
      static textInterpolateV = { name: "ɵɵtextInterpolateV", moduleName: o };
      static restoreView = { name: "ɵɵrestoreView", moduleName: o };
      static pureFunction0 = { name: "ɵɵpureFunction0", moduleName: o };
      static pureFunction1 = { name: "ɵɵpureFunction1", moduleName: o };
      static pureFunction2 = { name: "ɵɵpureFunction2", moduleName: o };
      static pureFunction3 = { name: "ɵɵpureFunction3", moduleName: o };
      static pureFunction4 = { name: "ɵɵpureFunction4", moduleName: o };
      static pureFunction5 = { name: "ɵɵpureFunction5", moduleName: o };
      static pureFunction6 = { name: "ɵɵpureFunction6", moduleName: o };
      static pureFunction7 = { name: "ɵɵpureFunction7", moduleName: o };
      static pureFunction8 = { name: "ɵɵpureFunction8", moduleName: o };
      static pureFunctionV = { name: "ɵɵpureFunctionV", moduleName: o };
      static pipeBind1 = { name: "ɵɵpipeBind1", moduleName: o };
      static pipeBind2 = { name: "ɵɵpipeBind2", moduleName: o };
      static pipeBind3 = { name: "ɵɵpipeBind3", moduleName: o };
      static pipeBind4 = { name: "ɵɵpipeBind4", moduleName: o };
      static pipeBindV = { name: "ɵɵpipeBindV", moduleName: o };
      static domProperty = { name: "ɵɵdomProperty", moduleName: o };
      static ariaProperty = { name: "ɵɵariaProperty", moduleName: o };
      static property = { name: "ɵɵproperty", moduleName: o };
      static control = { name: "ɵɵcontrol", moduleName: o };
      static controlCreate = { name: "ɵɵcontrolCreate", moduleName: o };
      static animationEnterListener = { name: "ɵɵanimateEnterListener", moduleName: o };
      static animationLeaveListener = { name: "ɵɵanimateLeaveListener", moduleName: o };
      static animationEnter = { name: "ɵɵanimateEnter", moduleName: o };
      static animationLeave = { name: "ɵɵanimateLeave", moduleName: o };
      static i18n = { name: "ɵɵi18n", moduleName: o };
      static i18nAttributes = { name: "ɵɵi18nAttributes", moduleName: o };
      static i18nExp = { name: "ɵɵi18nExp", moduleName: o };
      static i18nStart = { name: "ɵɵi18nStart", moduleName: o };
      static i18nEnd = { name: "ɵɵi18nEnd", moduleName: o };
      static i18nApply = { name: "ɵɵi18nApply", moduleName: o };
      static i18nPostprocess = { name: "ɵɵi18nPostprocess", moduleName: o };
      static pipe = { name: "ɵɵpipe", moduleName: o };
      static projection = { name: "ɵɵprojection", moduleName: o };
      static projectionDef = { name: "ɵɵprojectionDef", moduleName: o };
      static reference = { name: "ɵɵreference", moduleName: o };
      static inject = { name: "ɵɵinject", moduleName: o };
      static injectAttribute = { name: "ɵɵinjectAttribute", moduleName: o };
      static directiveInject = { name: "ɵɵdirectiveInject", moduleName: o };
      static invalidFactory = { name: "ɵɵinvalidFactory", moduleName: o };
      static invalidFactoryDep = { name: "ɵɵinvalidFactoryDep", moduleName: o };
      static templateRefExtractor = { name: "ɵɵtemplateRefExtractor", moduleName: o };
      static forwardRef = { name: "forwardRef", moduleName: o };
      static resolveForwardRef = { name: "resolveForwardRef", moduleName: o };
      static replaceMetadata = { name: "ɵɵreplaceMetadata", moduleName: o };
      static getReplaceMetadataURL = { name: "ɵɵgetReplaceMetadataURL", moduleName: o };
      static ɵɵdefineInjectable = { name: "ɵɵdefineInjectable", moduleName: o };
      static declareInjectable = { name: "ɵɵngDeclareInjectable", moduleName: o };
      static InjectableDeclaration = { name: "ɵɵInjectableDeclaration", moduleName: o };
      static defineService = { name: "ɵɵdefineService", moduleName: o };
      static declareService = { name: "ɵɵngDeclareService", moduleName: o };
      static resolveWindow = { name: "ɵɵresolveWindow", moduleName: o };
      static resolveDocument = { name: "ɵɵresolveDocument", moduleName: o };
      static resolveBody = { name: "ɵɵresolveBody", moduleName: o };
      static getComponentDepsFactory = { name: "ɵɵgetComponentDepsFactory", moduleName: o };
      static defineComponent = { name: "ɵɵdefineComponent", moduleName: o };
      static declareComponent = { name: "ɵɵngDeclareComponent", moduleName: o };
      static setComponentScope = { name: "ɵɵsetComponentScope", moduleName: o };
      static ChangeDetectionStrategy = { name: "ChangeDetectionStrategy", moduleName: o };
      static ViewEncapsulation = { name: "ViewEncapsulation", moduleName: o };
      static ComponentDeclaration = { name: "ɵɵComponentDeclaration", moduleName: o };
      static FactoryDeclaration = { name: "ɵɵFactoryDeclaration", moduleName: o };
      static declareFactory = { name: "ɵɵngDeclareFactory", moduleName: o };
      static FactoryTarget = { name: "ɵɵFactoryTarget", moduleName: o };
      static defineDirective = { name: "ɵɵdefineDirective", moduleName: o };
      static declareDirective = { name: "ɵɵngDeclareDirective", moduleName: o };
      static DirectiveDeclaration = { name: "ɵɵDirectiveDeclaration", moduleName: o };
      static InjectorDef = { name: "ɵɵInjectorDef", moduleName: o };
      static InjectorDeclaration = { name: "ɵɵInjectorDeclaration", moduleName: o };
      static defineInjector = { name: "ɵɵdefineInjector", moduleName: o };
      static declareInjector = { name: "ɵɵngDeclareInjector", moduleName: o };
      static NgModuleDeclaration = { name: "ɵɵNgModuleDeclaration", moduleName: o };
      static ModuleWithProviders = { name: "ModuleWithProviders", moduleName: o };
      static defineNgModule = { name: "ɵɵdefineNgModule", moduleName: o };
      static declareNgModule = { name: "ɵɵngDeclareNgModule", moduleName: o };
      static setNgModuleScope = { name: "ɵɵsetNgModuleScope", moduleName: o };
      static registerNgModuleType = { name: "ɵɵregisterNgModuleType", moduleName: o };
      static PipeDeclaration = { name: "ɵɵPipeDeclaration", moduleName: o };
      static definePipe = { name: "ɵɵdefinePipe", moduleName: o };
      static declarePipe = { name: "ɵɵngDeclarePipe", moduleName: o };
      static declareClassMetadata = { name: "ɵɵngDeclareClassMetadata", moduleName: o };
      static declareClassMetadataAsync = { name: "ɵɵngDeclareClassMetadataAsync", moduleName: o };
      static setClassMetadata = { name: "ɵsetClassMetadata", moduleName: o };
      static setClassMetadataAsync = { name: "ɵsetClassMetadataAsync", moduleName: o };
      static setClassDebugInfo = { name: "ɵsetClassDebugInfo", moduleName: o };
      static queryRefresh = { name: "ɵɵqueryRefresh", moduleName: o };
      static viewQuery = { name: "ɵɵviewQuery", moduleName: o };
      static loadQuery = { name: "ɵɵloadQuery", moduleName: o };
      static contentQuery = { name: "ɵɵcontentQuery", moduleName: o };
      static viewQuerySignal = { name: "ɵɵviewQuerySignal", moduleName: o };
      static contentQuerySignal = { name: "ɵɵcontentQuerySignal", moduleName: o };
      static queryAdvance = { name: "ɵɵqueryAdvance", moduleName: o };
      static twoWayProperty = { name: "ɵɵtwoWayProperty", moduleName: o };
      static twoWayBindingSet = { name: "ɵɵtwoWayBindingSet", moduleName: o };
      static twoWayListener = { name: "ɵɵtwoWayListener", moduleName: o };
      static declareLet = { name: "ɵɵdeclareLet", moduleName: o };
      static storeLet = { name: "ɵɵstoreLet", moduleName: o };
      static readContextLet = { name: "ɵɵreadContextLet", moduleName: o };
      static arrowFunction = { name: "ɵɵarrowFunction", moduleName: o };
      static attachSourceLocations = { name: "ɵɵattachSourceLocations", moduleName: o };
      static NgOnChangesFeature = { name: "ɵɵNgOnChangesFeature", moduleName: o };
      static ControlFeature = { name: "ɵɵControlFeature", moduleName: o };
      static InheritDefinitionFeature = { name: "ɵɵInheritDefinitionFeature", moduleName: o };
      static ProvidersFeature = { name: "ɵɵProvidersFeature", moduleName: o };
      static HostDirectivesFeature = { name: "ɵɵHostDirectivesFeature", moduleName: o };
      static ExternalStylesFeature = { name: "ɵɵExternalStylesFeature", moduleName: o };
      static listener = { name: "ɵɵlistener", moduleName: o };
      static getInheritedFactory = { name: "ɵɵgetInheritedFactory", moduleName: o };
      static sanitizeHtml = { name: "ɵɵsanitizeHtml", moduleName: o };
      static sanitizeStyle = { name: "ɵɵsanitizeStyle", moduleName: o };
      static validateAttribute = { name: "ɵɵvalidateAttribute", moduleName: o };
      static sanitizeResourceUrl = { name: "ɵɵsanitizeResourceUrl", moduleName: o };
      static sanitizeScript = { name: "ɵɵsanitizeScript", moduleName: o };
      static sanitizeUrl = { name: "ɵɵsanitizeUrl", moduleName: o };
      static sanitizeUrlOrResourceUrl = { name: "ɵɵsanitizeUrlOrResourceUrl", moduleName: o };
      static trustConstantHtml = { name: "ɵɵtrustConstantHtml", moduleName: o };
      static trustConstantResourceUrl = { name: "ɵɵtrustConstantResourceUrl", moduleName: o };
      static inputDecorator = { name: "Input", moduleName: o };
      static outputDecorator = { name: "Output", moduleName: o };
      static viewChildDecorator = { name: "ViewChild", moduleName: o };
      static viewChildrenDecorator = { name: "ViewChildren", moduleName: o };
      static contentChildDecorator = { name: "ContentChild", moduleName: o };
      static contentChildrenDecorator = { name: "ContentChildren", moduleName: o };
      static InputSignalBrandWriteType = { name: "ɵINPUT_SIGNAL_BRAND_WRITE_TYPE", moduleName: o };
      static UnwrapDirectiveSignalInputs = { name: "ɵUnwrapDirectiveSignalInputs", moduleName: o };
      static unwrapWritableSignal = { name: "ɵunwrapWritableSignal", moduleName: o };
      static assertType = { name: "ɵassertType", moduleName: o };
    };
    Ji = /-+([a-z0-9])/g;
    Jt = class {
      full;
      major;
      minor;
      patch;
      constructor(e) {
        this.full = e;
        let n = e.split(".");
        this.major = n[0], this.minor = n[1], this.patch = n.slice(2).join(".");
      }
    };
    sl = /* @__PURE__ */ new Map([[h.And, "&&"], [h.Bigger, ">"], [h.BiggerEquals, ">="], [h.BitwiseOr, "|"], [h.BitwiseAnd, "&"], [h.Divide, "/"], [h.Assign, "="], [h.Equals, "=="], [h.Identical, "==="], [h.Lower, "<"], [h.LowerEquals, "<="], [h.Minus, "-"], [h.Modulo, "%"], [h.Exponentiation, "**"], [h.Multiply, "*"], [h.NotEquals, "!="], [h.NotIdentical, "!=="], [h.NullishCoalesce, "??"], [h.Or, "||"], [h.Plus, "+"], [h.In, "in"], [h.InstanceOf, "instanceof"], [h.AdditionAssignment, "+="], [h.SubtractionAssignment, "-="], [h.MultiplicationAssignment, "*="], [h.DivisionAssignment, "/="], [h.RemainderAssignment, "%="], [h.ExponentiationAssignment, "**="], [h.AndAssignment, "&&="], [h.OrAssignment, "||="], [h.NullishCoalesceAssignment, "??="]]);
    _e = 0;
    tr = 9;
    Xe = 10;
    Yi = 11;
    Ki = 12;
    Zi = 13;
    nr = 32;
    eo = 33;
    sr = 34;
    to = 35;
    xn = 36;
    no = 37;
    us = 38;
    rr = 39;
    Z = 40;
    $ = 41;
    ps = 42;
    ir = 43;
    W = 44;
    or = 45;
    Y = 46;
    Ze = 47;
    ee = 58;
    De = 59;
    so = 60;
    I = 61;
    hs = 62;
    fs = 63;
    ro = 48;
    io = 57;
    Cn = 65;
    oo = 69;
    bn = 90;
    pe = 91;
    Je = 92;
    re = 93;
    ao = 94;
    mt = 95;
    ar = 97;
    lo = 101;
    co = 102;
    uo = 110;
    po = 114;
    ho = 116;
    fo = 117;
    mo = 118;
    lr = 122;
    Pe = 123;
    ds = 124;
    te = 125;
    cr = 160;
    Qt = 96;
    et = class t21 {
      file;
      offset;
      line;
      col;
      constructor(e, n, s, r) {
        this.file = e, this.offset = n, this.line = s, this.col = r;
      }
      toString() {
        return this.offset != null ? `${this.file.url}@${this.line}:${this.col}` : this.file.url;
      }
      moveBy(e) {
        let n = this.file.content, s = n.length, r = this.offset, i = this.line, l = this.col;
        for (; r > 0 && e < 0; ) if (r--, e++, n.charCodeAt(r) == Xe) {
          i--;
          let f = n.substring(0, r - 1).lastIndexOf(String.fromCharCode(Xe));
          l = f > 0 ? r - f : r;
        } else l--;
        for (; r < s && e > 0; ) {
          let c = n.charCodeAt(r);
          r++, e--, c == Xe ? (i++, l = 0) : l++;
        }
        return new t21(this.file, r, i, l);
      }
      getContext(e, n) {
        let s = this.file.content, r = this.offset;
        if (r != null) {
          r > s.length - 1 && (r = s.length - 1);
          let i = r, l = 0, c = 0;
          for (; l < e && r > 0 && (r--, l++, !(s[r] == `
` && ++c == n)); ) ;
          for (l = 0, c = 0; l < e && i < s.length - 1 && (i++, l++, !(s[i] == `
` && ++c == n)); ) ;
          return { before: s.substring(r, this.offset), after: s.substring(this.offset, i + 1) };
        }
        return null;
      }
    };
    tt = class {
      content;
      url;
      constructor(e, n) {
        this.content = e, this.url = n;
      }
    };
    nt = class {
      start;
      end;
      fullStart;
      details;
      constructor(e, n, s = e, r = null) {
        this.start = e, this.end = n, this.fullStart = s, this.details = r;
      }
      toString() {
        return this.start.file.content.substring(this.start.offset, this.end.offset);
      }
    };
    (function(t30) {
      t30[t30.WARNING = 0] = "WARNING", t30[t30.ERROR = 1] = "ERROR";
    })(st || (st = {}));
    Fe = class extends Error {
      span;
      msg;
      level;
      relatedError;
      constructor(e, n, s = st.ERROR, r) {
        super(n), this.span = e, this.msg = n, this.level = s, this.relatedError = r, Object.setPrototypeOf(this, new.target.prototype);
      }
      contextualMessage() {
        let e = this.span.start.getContext(100, 3);
        return e ? `${this.msg} ("${e.before}[${st[this.level]} ->]${e.after}")` : this.msg;
      }
      toString() {
        let e = this.span.details ? `, ${this.span.details}` : "";
        return `${this.contextualMessage()}: ${this.span.start}${e}`;
      }
    };
    oe = class {
      start;
      end;
      constructor(e, n) {
        this.start = e, this.end = n;
      }
      toAbsolute(e) {
        return new q(e + this.start, e + this.end);
      }
    };
    y = class {
      span;
      sourceSpan;
      constructor(e, n) {
        this.span = e, this.sourceSpan = n;
      }
      toString() {
        return "AST";
      }
    };
    Oe = class extends y {
      nameSpan;
      constructor(e, n, s) {
        super(e, n), this.nameSpan = s;
      }
    };
    B = class extends y {
      visit(e, n = null) {
        return e.visitEmptyExpr?.(this, n);
      }
    };
    me = class extends y {
      visit(e, n = null) {
        return e.visitImplicitReceiver(this, n);
      }
    };
    Kt = class extends y {
      visit(e, n = null) {
        return e.visitThisReceiver?.(this, n);
      }
    };
    Zt = class extends y {
      expressions;
      constructor(e, n, s) {
        super(e, n), this.expressions = s;
      }
      visit(e, n = null) {
        return e.visitChain(this, n);
      }
    };
    en = class extends y {
      condition;
      trueExp;
      falseExp;
      constructor(e, n, s, r, i) {
        super(e, n), this.condition = s, this.trueExp = r, this.falseExp = i;
      }
      visit(e, n = null) {
        return e.visitConditional(this, n);
      }
    };
    Le = class extends Oe {
      receiver;
      name;
      constructor(e, n, s, r, i) {
        super(e, n, s), this.receiver = r, this.name = i;
      }
      visit(e, n = null) {
        return e.visitPropertyRead(this, n);
      }
    };
    tn = class extends Oe {
      receiver;
      name;
      constructor(e, n, s, r, i) {
        super(e, n, s), this.receiver = r, this.name = i;
      }
      visit(e, n = null) {
        return e.visitSafePropertyRead(this, n);
      }
    };
    rt = class extends y {
      receiver;
      key;
      constructor(e, n, s, r) {
        super(e, n), this.receiver = s, this.key = r;
      }
      visit(e, n = null) {
        return e.visitKeyedRead(this, n);
      }
    };
    nn = class extends y {
      receiver;
      key;
      constructor(e, n, s, r) {
        super(e, n), this.receiver = s, this.key = r;
      }
      visit(e, n = null) {
        return e.visitSafeKeyedRead(this, n);
      }
    };
    (function(t30) {
      t30[t30.ReferencedByName = 0] = "ReferencedByName", t30[t30.ReferencedDirectly = 1] = "ReferencedDirectly";
    })(Be || (Be = {}));
    sn = class extends Oe {
      exp;
      name;
      args;
      type;
      constructor(e, n, s, r, i, l, c) {
        super(e, n, c), this.exp = s, this.name = r, this.args = i, this.type = l;
      }
      visit(e, n = null) {
        return e.visitPipe(this, n);
      }
    };
    M = class extends y {
      value;
      constructor(e, n, s) {
        super(e, n), this.value = s;
      }
      visit(e, n = null) {
        return e.visitLiteralPrimitive(this, n);
      }
    };
    rn = class extends y {
      expressions;
      constructor(e, n, s) {
        super(e, n), this.expressions = s;
      }
      visit(e, n = null) {
        return e.visitLiteralArray(this, n);
      }
    };
    on = class extends y {
      expression;
      constructor(e, n, s) {
        super(e, n), this.expression = s;
      }
      visit(e, n = null) {
        return e.visitSpreadElement(this, n);
      }
    };
    an = class extends y {
      keys;
      values;
      constructor(e, n, s, r) {
        super(e, n), this.keys = s, this.values = r;
      }
      visit(e, n = null) {
        return e.visitLiteralMap(this, n);
      }
    };
    vo = class extends y {
      strings;
      expressions;
      constructor(e, n, s, r) {
        super(e, n), this.strings = s, this.expressions = r;
      }
      visit(e, n = null) {
        return e.visitInterpolation(this, n);
      }
    };
    _ = class extends y {
      operation;
      left;
      right;
      constructor(e, n, s, r, i) {
        super(e, n), this.operation = s, this.left = r, this.right = i;
      }
      visit(e, n = null) {
        return e.visitBinary(this, n);
      }
      static isAssignmentOperation(e) {
        return e === "=" || e === "+=" || e === "-=" || e === "*=" || e === "/=" || e === "%=" || e === "**=" || e === "&&=" || e === "||=" || e === "??=";
      }
    };
    Me = class t22 extends _ {
      operator;
      expr;
      left = null;
      right = null;
      operation = null;
      static createMinus(e, n, s) {
        return new t22(e, n, "-", s, "-", new M(e, n, 0), s);
      }
      static createPlus(e, n, s) {
        return new t22(e, n, "+", s, "-", s, new M(e, n, 0));
      }
      constructor(e, n, s, r, i, l, c) {
        super(e, n, i, l, c), this.operator = s, this.expr = r;
      }
      visit(e, n = null) {
        return e.visitUnary !== void 0 ? e.visitUnary(this, n) : e.visitBinary(this, n);
      }
    };
    it = class extends y {
      expression;
      constructor(e, n, s) {
        super(e, n), this.expression = s;
      }
      visit(e, n = null) {
        return e.visitPrefixNot(this, n);
      }
    };
    ot = class extends y {
      expression;
      constructor(e, n, s) {
        super(e, n), this.expression = s;
      }
      visit(e, n = null) {
        return e.visitTypeofExpression(this, n);
      }
    };
    at = class extends y {
      expression;
      constructor(e, n, s) {
        super(e, n), this.expression = s;
      }
      visit(e, n = null) {
        return e.visitVoidExpression(this, n);
      }
    };
    ln = class extends y {
      expression;
      constructor(e, n, s) {
        super(e, n), this.expression = s;
      }
      visit(e, n = null) {
        return e.visitNonNullAssert(this, n);
      }
    };
    lt = class extends y {
      receiver;
      args;
      argumentSpan;
      constructor(e, n, s, r, i) {
        super(e, n), this.receiver = s, this.args = r, this.argumentSpan = i;
      }
      visit(e, n = null) {
        return e.visitCall(this, n);
      }
    };
    cn = class extends y {
      receiver;
      args;
      argumentSpan;
      constructor(e, n, s, r, i) {
        super(e, n), this.receiver = s, this.args = r, this.argumentSpan = i;
      }
      visit(e, n = null) {
        return e.visitSafeCall(this, n);
      }
    };
    ct = class extends y {
      tag;
      template;
      constructor(e, n, s, r) {
        super(e, n), this.tag = s, this.template = r;
      }
      visit(e, n) {
        return e.visitTaggedTemplateLiteral(this, n);
      }
    };
    ut = class extends y {
      elements;
      expressions;
      constructor(e, n, s, r) {
        super(e, n), this.elements = s, this.expressions = r;
      }
      visit(e, n) {
        return e.visitTemplateLiteral(this, n);
      }
    };
    pt = class extends y {
      text;
      constructor(e, n, s) {
        super(e, n), this.text = s;
      }
      visit(e, n) {
        return e.visitTemplateLiteralElement(this, n);
      }
    };
    Ve = class extends y {
      expression;
      constructor(e, n, s) {
        super(e, n), this.expression = s;
      }
      visit(e, n) {
        return e.visitParenthesizedExpression(this, n);
      }
    };
    un = class {
      name;
      span;
      sourceSpan;
      constructor(e, n, s) {
        this.name = e, this.span = n, this.sourceSpan = s;
      }
    };
    pn = class extends y {
      parameters;
      body;
      constructor(e, n, s, r) {
        super(e, n), this.parameters = s, this.body = r;
      }
      visit(e, n) {
        return e.visitArrowFunction(this, n);
      }
    };
    hn = class extends y {
      body;
      flags;
      constructor(e, n, s, r) {
        super(e, n), this.body = s, this.flags = r;
      }
      visit(e, n) {
        return e.visitRegularExpressionLiteral(this, n);
      }
    };
    q = class {
      start;
      end;
      constructor(e, n) {
        this.start = e, this.end = n;
      }
    };
    z = class extends y {
      ast;
      source;
      location;
      errors;
      constructor(e, n, s, r, i) {
        super(new oe(0, n === null ? 0 : n.length), new q(r, n === null ? r : r + n.length)), this.ast = e, this.source = n, this.location = s, this.errors = i;
      }
      visit(e, n = null) {
        return e.visitASTWithSource ? e.visitASTWithSource(this, n) : this.ast.visit(e, n);
      }
      toString() {
        return `${this.source} in ${this.location}`;
      }
    };
    ge = class {
      sourceSpan;
      key;
      value;
      constructor(e, n, s) {
        this.sourceSpan = e, this.key = n, this.value = s;
      }
    };
    qe = class {
      sourceSpan;
      key;
      value;
      constructor(e, n, s) {
        this.sourceSpan = e, this.key = n, this.value = s;
      }
    };
    fn = class {
      visit(e, n) {
        e.visit(this, n);
      }
      visitUnary(e, n) {
        this.visit(e.expr, n);
      }
      visitBinary(e, n) {
        this.visit(e.left, n), this.visit(e.right, n);
      }
      visitChain(e, n) {
        this.visitAll(e.expressions, n);
      }
      visitConditional(e, n) {
        this.visit(e.condition, n), this.visit(e.trueExp, n), this.visit(e.falseExp, n);
      }
      visitPipe(e, n) {
        this.visit(e.exp, n), this.visitAll(e.args, n);
      }
      visitImplicitReceiver(e, n) {
      }
      visitThisReceiver(e, n) {
      }
      visitInterpolation(e, n) {
        this.visitAll(e.expressions, n);
      }
      visitKeyedRead(e, n) {
        this.visit(e.receiver, n), this.visit(e.key, n);
      }
      visitLiteralArray(e, n) {
        this.visitAll(e.expressions, n);
      }
      visitLiteralMap(e, n) {
        this.visitAll(e.values, n);
      }
      visitLiteralPrimitive(e, n) {
      }
      visitPrefixNot(e, n) {
        this.visit(e.expression, n);
      }
      visitTypeofExpression(e, n) {
        this.visit(e.expression, n);
      }
      visitVoidExpression(e, n) {
        this.visit(e.expression, n);
      }
      visitNonNullAssert(e, n) {
        this.visit(e.expression, n);
      }
      visitPropertyRead(e, n) {
        this.visit(e.receiver, n);
      }
      visitSafePropertyRead(e, n) {
        this.visit(e.receiver, n);
      }
      visitSafeKeyedRead(e, n) {
        this.visit(e.receiver, n), this.visit(e.key, n);
      }
      visitCall(e, n) {
        this.visit(e.receiver, n), this.visitAll(e.args, n);
      }
      visitSafeCall(e, n) {
        this.visit(e.receiver, n), this.visitAll(e.args, n);
      }
      visitTemplateLiteral(e, n) {
        for (let s = 0; s < e.elements.length; s++) {
          this.visit(e.elements[s], n);
          let r = s < e.expressions.length ? e.expressions[s] : null;
          r !== null && this.visit(r, n);
        }
      }
      visitTemplateLiteralElement(e, n) {
      }
      visitTaggedTemplateLiteral(e, n) {
        this.visit(e.tag, n), this.visit(e.template, n);
      }
      visitParenthesizedExpression(e, n) {
        this.visit(e.expression, n);
      }
      visitArrowFunction(e, n) {
        this.visit(e.body, n);
      }
      visitRegularExpressionLiteral(e, n) {
      }
      visitSpreadElement(e, n) {
        this.visit(e.expression, n);
      }
      visitEmptyExpr(e, n) {
      }
      visitAll(e, n) {
        for (let s of e) this.visit(s, n);
      }
    };
    (function(t30) {
      t30[t30.DEFAULT = 0] = "DEFAULT", t30[t30.LITERAL_ATTR = 1] = "LITERAL_ATTR", t30[t30.LEGACY_ANIMATION = 2] = "LEGACY_ANIMATION", t30[t30.TWO_WAY = 3] = "TWO_WAY", t30[t30.ANIMATION = 4] = "ANIMATION";
    })(gs || (gs = {}));
    (function(t30) {
      t30[t30.Regular = 0] = "Regular", t30[t30.LegacyAnimation = 1] = "LegacyAnimation", t30[t30.TwoWay = 2] = "TwoWay", t30[t30.Animation = 3] = "Animation";
    })(vs || (vs = {}));
    (function(t30) {
      t30[t30.Property = 0] = "Property", t30[t30.Attribute = 1] = "Attribute", t30[t30.Class = 2] = "Class", t30[t30.Style = 3] = "Style", t30[t30.LegacyAnimation = 4] = "LegacyAnimation", t30[t30.TwoWay = 5] = "TwoWay", t30[t30.Animation = 6] = "Animation";
    })(F || (F = {}));
    (function(t30) {
      t30[t30.Class = 0] = "Class", t30[t30.Function = 1] = "Function";
    })(Ss || (Ss = {}));
    (function(t30) {
      t30[t30.RAW_TEXT = 0] = "RAW_TEXT", t30[t30.ESCAPABLE_RAW_TEXT = 1] = "ESCAPABLE_RAW_TEXT", t30[t30.PARSABLE_DATA = 2] = "PARSABLE_DATA";
    })(ys || (ys = {}));
    So = "ctx";
    (function(t30) {
      t30[t30.Inline = 0] = "Inline", t30[t30.SideEffect = 1] = "SideEffect", t30[t30.Omit = 2] = "Omit";
    })(xs || (xs = {}));
    (function(t30) {
      t30[t30.Global = 0] = "Global", t30[t30.Local = 1] = "Local", t30[t30.Isolated = 2] = "Isolated";
    })(Cs || (Cs = {}));
    (function(t30) {
      t30[t30.Directive = 0] = "Directive", t30[t30.Pipe = 1] = "Pipe", t30[t30.NgModule = 2] = "NgModule";
    })(bs || (bs = {}));
    yo = "(:(where|is)\\()?";
    ur = "-shadowcsshost";
    wo = "-shadowcsscontext";
    dn = "[^)(]*";
    Eo = `(?:\\(${dn}\\)|${dn})+?`;
    xo = `(?:\\(${Eo}\\)|${dn})+?`;
    An = `(?:\\((${xo})\\))`;
    ol = new RegExp("(:nth-[-\\w]+)" + An, "g");
    al = new RegExp(ur + An + "?([^,{]*)", "gim");
    Co = wo + An + "([^{]*)";
    ll = new RegExp(`${yo}(${Co})`, "gim");
    bo = ur + "-no-combinator";
    cl = new RegExp(`${bo}(?![^(]*\\))`, "g");
    Ao = /(?:>>>)|(?:\/deep\/)|(?:::ng-deep)/g;
    ul = new RegExp(Ao.source);
    Tn = "%COMMENT%";
    pl = new RegExp(Tn, "g");
    hl = new RegExp(`^(?:${Tn})+$`);
    fl = new RegExp(`(\\s*(?:${Tn}\\s*)*)([^;\\{\\}]+?)(\\s*)((?:{%BLOCK%}?\\s*;?)|(?:\\s*;)|$)`, "g");
    To = "%COMMA_IN_PLACEHOLDER%";
    ko = "%SEMI_IN_PLACEHOLDER%";
    _o = "%COLON_IN_PLACEHOLDER%";
    Io = "%LBRACE_IN_PLACEHOLDER%";
    No = "%RBRACE_IN_PLACEHOLDER%";
    dl = new RegExp(To, "g");
    ml = new RegExp(ko, "g");
    gl = new RegExp(_o, "g");
    vl = new RegExp(Io, "g");
    Sl = new RegExp(No, "g");
    (function(t30) {
      t30[t30.ListEnd = 0] = "ListEnd", t30[t30.Statement = 1] = "Statement", t30[t30.Variable = 2] = "Variable", t30[t30.ElementStart = 3] = "ElementStart", t30[t30.Element = 4] = "Element", t30[t30.ForeignComponent = 5] = "ForeignComponent", t30[t30.Template = 6] = "Template", t30[t30.ElementEnd = 7] = "ElementEnd", t30[t30.ContainerStart = 8] = "ContainerStart", t30[t30.Container = 9] = "Container", t30[t30.ContainerEnd = 10] = "ContainerEnd", t30[t30.DisableBindings = 11] = "DisableBindings", t30[t30.ConditionalCreate = 12] = "ConditionalCreate", t30[t30.ConditionalBranchCreate = 13] = "ConditionalBranchCreate", t30[t30.Conditional = 14] = "Conditional", t30[t30.BoundaryCreate = 15] = "BoundaryCreate", t30[t30.BoundaryErrorCreate = 16] = "BoundaryErrorCreate", t30[t30.Boundary = 17] = "Boundary", t30[t30.EnableBindings = 18] = "EnableBindings", t30[t30.Text = 19] = "Text", t30[t30.Listener = 20] = "Listener", t30[t30.InterpolateText = 21] = "InterpolateText", t30[t30.Binding = 22] = "Binding", t30[t30.Property = 23] = "Property", t30[t30.StyleProp = 24] = "StyleProp", t30[t30.ClassProp = 25] = "ClassProp", t30[t30.StyleMap = 26] = "StyleMap", t30[t30.ClassMap = 27] = "ClassMap", t30[t30.Advance = 28] = "Advance", t30[t30.Pipe = 29] = "Pipe", t30[t30.Attribute = 30] = "Attribute", t30[t30.ExtractedAttribute = 31] = "ExtractedAttribute", t30[t30.Defer = 32] = "Defer", t30[t30.DeferOn = 33] = "DeferOn", t30[t30.DeferWhen = 34] = "DeferWhen", t30[t30.I18nMessage = 35] = "I18nMessage", t30[t30.DomProperty = 36] = "DomProperty", t30[t30.Namespace = 37] = "Namespace", t30[t30.ProjectionDef = 38] = "ProjectionDef", t30[t30.EnableIncrementalHydrationRuntime = 39] = "EnableIncrementalHydrationRuntime", t30[t30.Projection = 40] = "Projection", t30[t30.Content = 41] = "Content", t30[t30.RepeaterCreate = 42] = "RepeaterCreate", t30[t30.Repeater = 43] = "Repeater", t30[t30.TwoWayProperty = 44] = "TwoWayProperty", t30[t30.TwoWayListener = 45] = "TwoWayListener", t30[t30.DeclareLet = 46] = "DeclareLet", t30[t30.StoreLet = 47] = "StoreLet", t30[t30.I18nStart = 48] = "I18nStart", t30[t30.I18n = 49] = "I18n", t30[t30.I18nEnd = 50] = "I18nEnd", t30[t30.I18nExpression = 51] = "I18nExpression", t30[t30.I18nApply = 52] = "I18nApply", t30[t30.IcuStart = 53] = "IcuStart", t30[t30.IcuEnd = 54] = "IcuEnd", t30[t30.IcuPlaceholder = 55] = "IcuPlaceholder", t30[t30.I18nContext = 56] = "I18nContext", t30[t30.I18nAttributes = 57] = "I18nAttributes", t30[t30.SourceLocation = 58] = "SourceLocation", t30[t30.Animation = 59] = "Animation", t30[t30.AnimationString = 60] = "AnimationString", t30[t30.AnimationBinding = 61] = "AnimationBinding", t30[t30.AnimationListener = 62] = "AnimationListener", t30[t30.Control = 63] = "Control", t30[t30.ControlCreate = 64] = "ControlCreate";
    })(u || (u = {}));
    (function(t30) {
      t30[t30.LexicalRead = 0] = "LexicalRead", t30[t30.Context = 1] = "Context", t30[t30.TrackContext = 2] = "TrackContext", t30[t30.ReadVariable = 3] = "ReadVariable", t30[t30.NextContext = 4] = "NextContext", t30[t30.Reference = 5] = "Reference", t30[t30.StoreLet = 6] = "StoreLet", t30[t30.ContextLetReference = 7] = "ContextLetReference", t30[t30.BoundaryState = 8] = "BoundaryState", t30[t30.GetCurrentView = 9] = "GetCurrentView", t30[t30.RestoreView = 10] = "RestoreView", t30[t30.ResetView = 11] = "ResetView", t30[t30.PureFunctionExpr = 12] = "PureFunctionExpr", t30[t30.PureFunctionParameterExpr = 13] = "PureFunctionParameterExpr", t30[t30.PipeBinding = 14] = "PipeBinding", t30[t30.PipeBindingVariadic = 15] = "PipeBindingVariadic", t30[t30.SafePropertyRead = 16] = "SafePropertyRead", t30[t30.SafeKeyedRead = 17] = "SafeKeyedRead", t30[t30.SafeNavigationMigration = 18] = "SafeNavigationMigration", t30[t30.SafeTernaryExpr = 19] = "SafeTernaryExpr", t30[t30.EmptyExpr = 20] = "EmptyExpr", t30[t30.AssignTemporaryExpr = 21] = "AssignTemporaryExpr", t30[t30.ReadTemporaryExpr = 22] = "ReadTemporaryExpr", t30[t30.SlotLiteralExpr = 23] = "SlotLiteralExpr", t30[t30.ConditionalCase = 24] = "ConditionalCase", t30[t30.ConstCollected = 25] = "ConstCollected", t30[t30.TwoWayBindingSet = 26] = "TwoWayBindingSet", t30[t30.ForeignContent = 27] = "ForeignContent", t30[t30.ArrowFunction = 28] = "ArrowFunction";
    })(ae || (ae = {}));
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.AlwaysInline = 1] = "AlwaysInline";
    })(As || (As = {}));
    (function(t30) {
      t30[t30.Context = 0] = "Context", t30[t30.Identifier = 1] = "Identifier", t30[t30.SavedView = 2] = "SavedView", t30[t30.Alias = 3] = "Alias", t30[t30.BoundaryState = 4] = "BoundaryState";
    })(Ts || (Ts = {}));
    (function(t30) {
      t30[t30.Attribute = 0] = "Attribute", t30[t30.ClassName = 1] = "ClassName", t30[t30.StyleProperty = 2] = "StyleProperty", t30[t30.Property = 3] = "Property", t30[t30.Template = 4] = "Template", t30[t30.I18n = 5] = "I18n", t30[t30.LegacyAnimation = 6] = "LegacyAnimation", t30[t30.TwoWayProperty = 7] = "TwoWayProperty", t30[t30.Animation = 8] = "Animation";
    })(O || (O = {}));
    (function(t30) {
      t30[t30.Creation = 0] = "Creation", t30[t30.Postproccessing = 1] = "Postproccessing";
    })(ks || (ks = {}));
    (function(t30) {
      t30[t30.I18nText = 0] = "I18nText", t30[t30.I18nAttribute = 1] = "I18nAttribute";
    })(_s || (_s = {}));
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.ElementTag = 1] = "ElementTag", t30[t30.TemplateTag = 2] = "TemplateTag", t30[t30.OpenTag = 4] = "OpenTag", t30[t30.CloseTag = 8] = "CloseTag", t30[t30.ExpressionIndex = 16] = "ExpressionIndex";
    })(Is || (Is = {}));
    (function(t30) {
      t30[t30.HTML = 0] = "HTML", t30[t30.SVG = 1] = "SVG", t30[t30.Math = 2] = "Math";
    })(Ns || (Ns = {}));
    (function(t30) {
      t30[t30.Idle = 0] = "Idle", t30[t30.Immediate = 1] = "Immediate", t30[t30.Timer = 2] = "Timer", t30[t30.Hover = 3] = "Hover", t30[t30.Interaction = 4] = "Interaction", t30[t30.Viewport = 5] = "Viewport", t30[t30.Never = 6] = "Never";
    })(V || (V = {}));
    (function(t30) {
      t30[t30.RootI18n = 0] = "RootI18n", t30[t30.Icu = 1] = "Icu", t30[t30.Attr = 2] = "Attr";
    })(Ds || (Ds = {}));
    (function(t30) {
      t30[t30.NgTemplate = 0] = "NgTemplate", t30[t30.Structural = 1] = "Structural", t30[t30.Block = 2] = "Block";
    })(Ps || (Ps = {}));
    mn = class t23 {
      static nextListId = 0;
      debugListId = t23.nextListId++;
      head = { kind: u.ListEnd, next: null, prev: null, debugListId: this.debugListId };
      tail = { kind: u.ListEnd, next: null, prev: null, debugListId: this.debugListId };
      constructor() {
        this.head.next = this.tail, this.tail.prev = this.head;
      }
      push(e) {
        if (Array.isArray(e)) {
          for (let s of e) this.push(s);
          return;
        }
        t23.assertIsNotEnd(e), t23.assertIsUnowned(e), e.debugListId = this.debugListId;
        let n = this.tail.prev;
        e.prev = n, n.next = e, e.next = this.tail, this.tail.prev = e;
      }
      prepend(e) {
        if (e.length === 0) return;
        for (let r of e) t23.assertIsNotEnd(r), t23.assertIsUnowned(r), r.debugListId = this.debugListId;
        let n = this.head.next, s = this.head;
        for (let r of e) s.next = r, r.prev = s, s = r;
        s.next = n, n.prev = s;
      }
      *[Symbol.iterator]() {
        let e = this.head.next;
        for (; e !== this.tail; ) {
          t23.assertIsOwned(e, this.debugListId);
          let n = e.next;
          yield e, e = n;
        }
      }
      *reversed() {
        let e = this.tail.prev;
        for (; e !== this.head; ) {
          t23.assertIsOwned(e, this.debugListId);
          let n = e.prev;
          yield e, e = n;
        }
      }
      static replace(e, n) {
        t23.assertIsNotEnd(e), t23.assertIsNotEnd(n), t23.assertIsOwned(e), t23.assertIsUnowned(n), n.debugListId = e.debugListId, e.prev !== null && (e.prev.next = n, n.prev = e.prev), e.next !== null && (e.next.prev = n, n.next = e.next), e.debugListId = null, e.prev = null, e.next = null;
      }
      static replaceWithMany(e, n) {
        if (n.length === 0) {
          t23.remove(e);
          return;
        }
        t23.assertIsNotEnd(e), t23.assertIsOwned(e);
        let s = e.debugListId;
        e.debugListId = null;
        for (let d of n) t23.assertIsNotEnd(d), t23.assertIsUnowned(d);
        let { prev: r, next: i } = e;
        e.prev = null, e.next = null;
        let l = r;
        for (let d of n) t23.assertIsUnowned(d), d.debugListId = s, l.next = d, d.prev = l, d.next = null, l = d;
        let c = n[0], f = l;
        r !== null && (r.next = c, c.prev = r), i !== null && (i.prev = f, f.next = i);
      }
      static remove(e) {
        t23.assertIsNotEnd(e), t23.assertIsOwned(e), e.prev.next = e.next, e.next.prev = e.prev, e.debugListId = null, e.prev = null, e.next = null;
      }
      static insertBefore(e, n) {
        if (Array.isArray(e)) {
          for (let s of e) t23.insertBefore(s, n);
          return;
        }
        if (t23.assertIsOwned(n), n.prev === null) throw new Error("AssertionError: illegal operation on list start");
        t23.assertIsNotEnd(e), t23.assertIsUnowned(e), e.debugListId = n.debugListId, e.prev = null, n.prev.next = e, e.prev = n.prev, e.next = n, n.prev = e;
      }
      static insertAfter(e, n) {
        if (t23.assertIsOwned(n), n.next === null) throw new Error("AssertionError: illegal operation on list end");
        t23.assertIsNotEnd(e), t23.assertIsUnowned(e), e.debugListId = n.debugListId, n.next.prev = e, e.next = n.next, e.prev = n, n.next = e;
      }
      static assertIsUnowned(e) {
        if (e.debugListId !== null) throw new Error(`AssertionError: illegal operation on owned node: ${u[e.kind]}`);
      }
      static assertIsOwned(e, n) {
        if (e.debugListId === null) throw new Error(`AssertionError: illegal operation on unowned node: ${u[e.kind]}`);
        if (n !== void 0 && e.debugListId !== n) throw new Error(`AssertionError: node belongs to the wrong list (expected ${n}, actual ${e.debugListId})`);
      }
      static assertIsNotEnd(e) {
        if (e.kind === u.ListEnd) throw new Error("AssertionError: illegal operation on list head or tail");
      }
    };
    Po = { debugListId: null, prev: null, next: null };
    Lo = /* @__PURE__ */ Symbol("ConsumesSlot");
    pr = /* @__PURE__ */ Symbol("DependsOnSlotContext");
    ye = /* @__PURE__ */ Symbol("ConsumesVars");
    vt = /* @__PURE__ */ Symbol("UsesVarOffset");
    yl = { [Lo]: true, numSlotsUsed: 1 };
    wl = { [pr]: true };
    El = { [ye]: true };
    ve = class {
      strings;
      expressions;
      i18nPlaceholders;
      constructor(e, n, s) {
        if (this.strings = e, this.expressions = n, this.i18nPlaceholders = s, s.length !== 0 && s.length !== n.length) throw new Error(`Expected ${n.length} placeholders to match interpolation expression count, but got ${s.length}`);
      }
    };
    le = class extends T {
      constructor(e = null) {
        super(null, e);
      }
    };
    Ls = class t24 extends le {
      target;
      value;
      sourceSpan;
      kind = ae.StoreLet;
      [ye] = true;
      [pr] = true;
      constructor(e, n, s) {
        super(), this.target = e, this.value = n, this.sourceSpan = s;
      }
      visitExpression() {
      }
      isEquivalent(e) {
        return e instanceof t24 && e.target === this.target && e.value.isEquivalent(this.value);
      }
      isConstant() {
        return false;
      }
      transformInternalExpressions(e, n) {
        this.value = (this.value, void 0);
      }
      clone() {
        return new t24(this.target, this.value, this.sourceSpan);
      }
    };
    Bs = class t25 extends le {
      kind = ae.PureFunctionExpr;
      [ye] = true;
      [vt] = true;
      varOffset = null;
      body;
      args;
      fn = null;
      constructor(e, n) {
        super(), this.body = e, this.args = n;
      }
      visitExpression(e, n) {
        this.body?.visitExpression(e, n);
        for (let s of this.args) s.visitExpression(e, n);
      }
      isEquivalent(e) {
        return !(e instanceof t25) || e.args.length !== this.args.length ? false : e.body !== null && this.body !== null && e.body.isEquivalent(this.body) && e.args.every((n, s) => n.isEquivalent(this.args[s]));
      }
      isConstant() {
        return false;
      }
      transformInternalExpressions(e, n) {
        this.body !== null ? this.body = (this.body, n | X.InChildOperation, void 0) : this.fn !== null && (this.fn = (this.fn, void 0));
        for (let s = 0; s < this.args.length; s++) this.args[s] = (this.args[s], void 0);
      }
      clone() {
        let e = new t25(this.body?.clone() ?? null, this.args.map((n) => n.clone()));
        return e.fn = this.fn?.clone() ?? null, e.varOffset = this.varOffset, e;
      }
    };
    Ms = class t26 extends le {
      target;
      targetSlot;
      name;
      args;
      kind = ae.PipeBinding;
      [ye] = true;
      [vt] = true;
      varOffset = null;
      constructor(e, n, s, r) {
        super(), this.target = e, this.targetSlot = n, this.name = s, this.args = r;
      }
      visitExpression(e, n) {
        for (let s of this.args) s.visitExpression(e, n);
      }
      isEquivalent() {
        return false;
      }
      isConstant() {
        return false;
      }
      transformInternalExpressions(e, n) {
        for (let s = 0; s < this.args.length; s++) this.args[s] = (this.args[s], void 0);
      }
      clone() {
        let e = new t26(this.target, this.targetSlot, this.name, this.args.map((n) => n.clone()));
        return e.varOffset = this.varOffset, e;
      }
    };
    $s = class t27 extends le {
      target;
      targetSlot;
      name;
      args;
      numArgs;
      kind = ae.PipeBindingVariadic;
      [ye] = true;
      [vt] = true;
      varOffset = null;
      constructor(e, n, s, r, i) {
        super(), this.target = e, this.targetSlot = n, this.name = s, this.args = r, this.numArgs = i;
      }
      visitExpression(e, n) {
        this.args.visitExpression(e, n);
      }
      isEquivalent() {
        return false;
      }
      isConstant() {
        return false;
      }
      transformInternalExpressions(e, n) {
        this.args = (this.args, void 0);
      }
      clone() {
        let e = new t27(this.target, this.targetSlot, this.name, this.args.clone(), this.numArgs);
        return e.varOffset = this.varOffset, e;
      }
    };
    Rs = class t28 extends le {
      parameters;
      body;
      kind = ae.ArrowFunction;
      [ye] = true;
      [vt] = true;
      contextName = So;
      currentViewName = "view";
      varOffset = null;
      ops;
      constructor(e, n) {
        super(), this.parameters = e, this.body = n, this.ops = new mn(), this.ops.push([Do(new Ke(n, n.sourceSpan))]);
      }
      visitExpression(e, n) {
        for (let s of this.ops) Bo(s, (r) => {
          r.visitExpression(e, n);
        });
      }
      isEquivalent(e) {
        return e instanceof t28 && e.parameters.length === this.parameters.length && e.parameters.every((n, s) => n.isEquivalent(this.parameters[s])) && e.body.isEquivalent(this.body);
      }
      isConstant() {
        return false;
      }
      transformInternalExpressions(e, n) {
        for (let s of this.ops) ht(s, e, n | (X.InChildOperation | X.InArrowFunctionOperation));
      }
      clone() {
        let e = new t28(this.parameters, this.body);
        return e.varOffset = this.varOffset, e.ops = this.ops, e;
      }
    };
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.InChildOperation = 1] = "InChildOperation", t30[t30.InArrowFunctionOperation = 2] = "InArrowFunctionOperation", t30[t30.InSafeNavigationMigration = 4] = "InSafeNavigationMigration";
    })(X || (X = {}));
    xl = /* @__PURE__ */ new Set([u.Element, u.ElementStart, u.Container, u.ContainerStart, u.Template, u.RepeaterCreate, u.ConditionalCreate, u.ConditionalBranchCreate, u.BoundaryCreate]);
    (function(t30) {
      t30[t30.Tmpl = 0] = "Tmpl", t30[t30.Host = 1] = "Host", t30[t30.Both = 2] = "Both";
    })(Fs || (Fs = {}));
    (function(t30) {
      t30[t30.Full = 0] = "Full", t30[t30.DomOnly = 1] = "DomOnly";
    })(Os || (Os = {}));
    Cl = /* @__PURE__ */ new Map([[p.ariaProperty, p.ariaProperty], [p.attribute, p.attribute], [p.classProp, p.classProp], [p.element, p.element], [p.elementContainer, p.elementContainer], [p.elementContainerEnd, p.elementContainerEnd], [p.elementContainerStart, p.elementContainerStart], [p.elementEnd, p.elementEnd], [p.elementStart, p.elementStart], [p.domProperty, p.domProperty], [p.i18nExp, p.i18nExp], [p.listener, p.listener], [p.listener, p.listener], [p.property, p.property], [p.styleProp, p.styleProp], [p.syntheticHostListener, p.syntheticHostListener], [p.syntheticHostProperty, p.syntheticHostProperty], [p.templateCreate, p.templateCreate], [p.twoWayProperty, p.twoWayProperty], [p.twoWayListener, p.twoWayListener], [p.declareLet, p.declareLet], [p.conditionalCreate, p.conditionalBranchCreate], [p.conditionalBranchCreate, p.conditionalBranchCreate], [p.domElement, p.domElement], [p.domElementStart, p.domElementStart], [p.domElementEnd, p.domElementEnd], [p.domElementContainer, p.domElementContainer], [p.domElementContainerStart, p.domElementContainerStart], [p.domElementContainerEnd, p.domElementContainerEnd], [p.domListener, p.domListener], [p.domTemplate, p.domTemplate], [p.animationEnter, p.animationEnter], [p.animationLeave, p.animationLeave], [p.animationEnterListener, p.animationEnterListener], [p.animationLeaveListener, p.animationLeaveListener]]);
    bl = /* @__PURE__ */ new Map([["&&", h.And], [">", h.Bigger], [">=", h.BiggerEquals], ["|", h.BitwiseOr], ["&", h.BitwiseAnd], ["/", h.Divide], ["=", h.Assign], ["==", h.Equals], ["===", h.Identical], ["<", h.Lower], ["<=", h.LowerEquals], ["-", h.Minus], ["%", h.Modulo], ["**", h.Exponentiation], ["*", h.Multiply], ["!=", h.NotEquals], ["!==", h.NotIdentical], ["??", h.NullishCoalesce], ["||", h.Or], ["+", h.Plus], ["in", h.In], ["instanceof", h.InstanceOf], ["+=", h.AdditionAssignment], ["-=", h.SubtractionAssignment], ["*=", h.MultiplicationAssignment], ["/=", h.DivisionAssignment], ["%=", h.RemainderAssignment], ["**=", h.ExponentiationAssignment], ["&&=", h.AndAssignment], ["||=", h.OrAssignment], ["??=", h.NullishCoalesceAssignment]]);
    Al = Object.freeze([]);
    Tl = /* @__PURE__ */ new Map([["formField", /* @__PURE__ */ new Set([u.Property])], ["formControl", /* @__PURE__ */ new Set([u.Property])], ["formControlName", /* @__PURE__ */ new Set([u.Property, u.Attribute])], ["ngModel", /* @__PURE__ */ new Set([u.Attribute, u.Property, u.TwoWayProperty])]]);
    kl = /* @__PURE__ */ new Set([u.Container, u.ContainerStart, u.Element, u.ElementStart]);
    _l = /* @__PURE__ */ new Map([[u.ElementEnd, [u.ElementStart, u.Element]], [u.ContainerEnd, [u.ContainerStart, u.Container]], [u.I18nEnd, [u.I18nStart, u.I18n]]]);
    Il = /* @__PURE__ */ new Set([u.Pipe]);
    Nl = /* @__PURE__ */ new Map([[V.Idle, { none: p.deferOnIdle, prefetch: p.deferPrefetchOnIdle, hydrate: p.deferHydrateOnIdle }], [V.Immediate, { none: p.deferOnImmediate, prefetch: p.deferPrefetchOnImmediate, hydrate: p.deferHydrateOnImmediate }], [V.Timer, { none: p.deferOnTimer, prefetch: p.deferPrefetchOnTimer, hydrate: p.deferHydrateOnTimer }], [V.Hover, { none: p.deferOnHover, prefetch: p.deferPrefetchOnHover, hydrate: p.deferHydrateOnHover }], [V.Interaction, { none: p.deferOnInteraction, prefetch: p.deferPrefetchOnInteraction, hydrate: p.deferHydrateOnInteraction }], [V.Viewport, { none: p.deferOnViewport, prefetch: p.deferPrefetchOnViewport, hydrate: p.deferHydrateOnViewport }], [V.Never, { none: p.deferHydrateNever, prefetch: p.deferHydrateNever, hydrate: p.deferHydrateNever }]]);
    Dl = [p.pipeBind1, p.pipeBind2, p.pipeBind3, p.pipeBind4];
    Pl = { constant: [p.interpolate, p.interpolate1, p.interpolate2, p.interpolate3, p.interpolate4, p.interpolate5, p.interpolate6, p.interpolate7, p.interpolate8], variable: p.interpolateV, mapping: (t30) => {
      if (t30 % 2 === 0) throw new Error("Expected odd number of arguments");
      return (t30 - 1) / 2;
    } };
    Mo = /* @__PURE__ */ new Map();
    $o = "";
    Mo.set("ngsp", $o);
    (function(t30) {
      t30.HEX = "hexadecimal", t30.DEC = "decimal";
    })(Vs || (Vs = {}));
    hr = ` \f
\r	\v ᠎ - \u2028\u2029  　\uFEFF`;
    Ll = new RegExp(`[^${hr}]`);
    Bl = new RegExp(`[${hr}]{2,}`, "g");
    (function(t30) {
      t30[t30.Character = 0] = "Character", t30[t30.Identifier = 1] = "Identifier", t30[t30.PrivateIdentifier = 2] = "PrivateIdentifier", t30[t30.Keyword = 3] = "Keyword", t30[t30.String = 4] = "String", t30[t30.Operator = 5] = "Operator", t30[t30.Number = 6] = "Number", t30[t30.RegExpBody = 7] = "RegExpBody", t30[t30.RegExpFlags = 8] = "RegExpFlags", t30[t30.Error = 9] = "Error";
    })(m || (m = {}));
    (function(t30) {
      t30[t30.Plain = 0] = "Plain", t30[t30.TemplateLiteralPart = 1] = "TemplateLiteralPart", t30[t30.TemplateLiteralEnd = 2] = "TemplateLiteralEnd";
    })(G || (G = {}));
    Ro = ["var", "let", "as", "null", "undefined", "true", "false", "if", "else", "this", "typeof", "void", "in", "instanceof"];
    Ue = class {
      tokenize(e) {
        return new vn(e).scan();
      }
    };
    L = class {
      index;
      end;
      type;
      numValue;
      strValue;
      constructor(e, n, s, r, i) {
        this.index = e, this.end = n, this.type = s, this.numValue = r, this.strValue = i;
      }
      isCharacter(e) {
        return this.type === m.Character && this.numValue === e;
      }
      isNumber() {
        return this.type === m.Number;
      }
      isString() {
        return this.type === m.String;
      }
      isOperator(e) {
        return this.type === m.Operator && this.strValue === e;
      }
      isIdentifier() {
        return this.type === m.Identifier;
      }
      isPrivateIdentifier() {
        return this.type === m.PrivateIdentifier;
      }
      isKeyword() {
        return this.type === m.Keyword;
      }
      isKeywordLet() {
        return this.type === m.Keyword && this.strValue === "let";
      }
      isKeywordAs() {
        return this.type === m.Keyword && this.strValue === "as";
      }
      isKeywordNull() {
        return this.type === m.Keyword && this.strValue === "null";
      }
      isKeywordUndefined() {
        return this.type === m.Keyword && this.strValue === "undefined";
      }
      isKeywordTrue() {
        return this.type === m.Keyword && this.strValue === "true";
      }
      isKeywordFalse() {
        return this.type === m.Keyword && this.strValue === "false";
      }
      isKeywordThis() {
        return this.type === m.Keyword && this.strValue === "this";
      }
      isKeywordTypeof() {
        return this.type === m.Keyword && this.strValue === "typeof";
      }
      isKeywordVoid() {
        return this.type === m.Keyword && this.strValue === "void";
      }
      isKeywordIn() {
        return this.type === m.Keyword && this.strValue === "in";
      }
      isKeywordInstanceOf() {
        return this.type === m.Keyword && this.strValue === "instanceof";
      }
      isError() {
        return this.type === m.Error;
      }
      isRegExpBody() {
        return this.type === m.RegExpBody;
      }
      isRegExpFlags() {
        return this.type === m.RegExpFlags;
      }
      toNumber() {
        return this.type === m.Number ? this.numValue : -1;
      }
      isTemplateLiteralPart() {
        return this.isString() && this.kind === G.TemplateLiteralPart;
      }
      isTemplateLiteralEnd() {
        return this.isString() && this.kind === G.TemplateLiteralEnd;
      }
      isTemplateLiteralInterpolationStart() {
        return this.isOperator("${");
      }
      toString() {
        switch (this.type) {
          case m.Character:
          case m.Identifier:
          case m.Keyword:
          case m.Operator:
          case m.PrivateIdentifier:
          case m.String:
          case m.Error:
          case m.RegExpBody:
          case m.RegExpFlags:
            return this.strValue;
          case m.Number:
            return this.numValue.toString();
          default:
            return null;
        }
      }
    };
    $e = class extends L {
      kind;
      constructor(e, n, s, r) {
        super(e, n, m.String, 0, s), this.kind = r;
      }
    };
    Ne = new L(-1, -1, m.Character, 0, "");
    vn = class {
      input;
      tokens = [];
      length;
      peek = 0;
      index = -1;
      braceStack = [];
      constructor(e) {
        this.input = e, this.length = e.length, this.advance();
      }
      scan() {
        let e = this.scanToken();
        for (; e !== null; ) this.tokens.push(e), e = this.scanToken();
        return this.tokens;
      }
      advance() {
        this.peek = ++this.index >= this.length ? _e : this.input.charCodeAt(this.index);
      }
      scanToken() {
        let e = this.input, n = this.length, s = this.peek, r = this.index;
        for (; s <= nr; ) if (++r >= n) {
          s = _e;
          break;
        } else s = e.charCodeAt(r);
        if (this.peek = s, this.index = r, r >= n) return null;
        if (qs(s)) return this.scanIdentifier();
        if (K(s)) return this.scanNumber(r);
        let i = r;
        switch (s) {
          case Y:
            return this.advance(), K(this.peek) ? this.scanNumber(i) : this.peek !== Y ? Ie(i, this.index, Y) : (this.advance(), this.peek === Y ? (this.advance(), H(i, this.index, "...")) : this.error(`Unexpected character [${String.fromCharCode(s)}]`, 0));
          case Z:
          case $:
          case pe:
          case re:
          case W:
          case ee:
          case De:
            return this.scanCharacter(i, s);
          case Pe:
            return this.scanOpenBrace(i, s);
          case te:
            return this.scanCloseBrace(i, s);
          case rr:
          case sr:
            return this.scanString();
          case Qt:
            return this.advance(), this.scanTemplateLiteralPart(i);
          case to:
            return this.scanPrivateIdentifier();
          case ir:
            return this.scanComplexOperator(i, "+", I, "=");
          case or:
            return this.scanComplexOperator(i, "-", I, "=");
          case Ze:
            return this.isStartOfRegex() ? this.scanRegex(r) : this.scanComplexOperator(i, "/", I, "=");
          case no:
            return this.scanComplexOperator(i, "%", I, "=");
          case ao:
            return this.scanOperator(i, "^");
          case ps:
            return this.scanStar(i);
          case fs:
            return this.scanQuestion(i);
          case so:
          case hs:
            return this.scanComplexOperator(i, String.fromCharCode(s), I, "=");
          case eo:
            return this.scanComplexOperator(i, "!", I, "=", I, "=");
          case I:
            return this.scanEquals(i);
          case us:
            return this.scanComplexOperator(i, "&", us, "&", I, "=");
          case ds:
            return this.scanComplexOperator(i, "|", ds, "|", I, "=");
          case cr:
            for (; go(this.peek); ) this.advance();
            return this.scanToken();
        }
        return this.advance(), this.error(`Unexpected character [${String.fromCharCode(s)}]`, 0);
      }
      scanCharacter(e, n) {
        return this.advance(), Ie(e, this.index, n);
      }
      scanOperator(e, n) {
        return this.advance(), H(e, this.index, n);
      }
      scanOpenBrace(e, n) {
        return this.braceStack.push("expression"), this.advance(), Ie(e, this.index, n);
      }
      scanCloseBrace(e, n) {
        return this.advance(), this.braceStack.pop() === "interpolation" ? (this.tokens.push(Ie(e, this.index, te)), this.scanTemplateLiteralPart(this.index)) : Ie(e, this.index, n);
      }
      scanComplexOperator(e, n, s, r, i, l) {
        this.advance();
        let c = n;
        return this.peek == s && (this.advance(), c += r), i != null && this.peek == i && (this.advance(), c += l), H(e, this.index, c);
      }
      scanEquals(e) {
        this.advance();
        let n = "=";
        if (this.peek === I) this.advance(), n += "=";
        else if (this.peek === hs) return this.advance(), n += ">", H(e, this.index, n);
        return this.peek === I && (this.advance(), n += "="), H(e, this.index, n);
      }
      scanIdentifier() {
        let e = this.index;
        for (this.advance(); Us(this.peek); ) this.advance();
        let n = this.input.substring(e, this.index);
        return Ro.indexOf(n) > -1 ? Vo(e, this.index, n) : Fo(e, this.index, n);
      }
      scanPrivateIdentifier() {
        let e = this.index;
        if (this.advance(), !qs(this.peek)) return this.error("Invalid character [#]", -1);
        for (; Us(this.peek); ) this.advance();
        let n = this.input.substring(e, this.index);
        return Oo(e, this.index, n);
      }
      scanNumber(e) {
        let n = this.index === e, s = false;
        for (this.advance(); ; ) {
          if (!K(this.peek)) if (this.peek === mt) {
            if (!K(this.input.charCodeAt(this.index - 1)) || !K(this.input.charCodeAt(this.index + 1))) return this.error("Invalid numeric separator", 0);
            s = true;
          } else if (this.peek === Y) n = false;
          else if (jo(this.peek)) {
            if (this.advance(), zo(this.peek) && this.advance(), !K(this.peek)) return this.error("Invalid exponent", -1);
            n = false;
          } else break;
          this.advance();
        }
        let r = this.input.substring(e, this.index);
        s && (r = r.replace(/_/g, ""));
        let i = n ? Xo(r) : parseFloat(r);
        return qo(e, this.index, i);
      }
      scanString() {
        let e = this.index, n = this.peek;
        this.advance();
        let s = "", r = this.index, i = this.input;
        for (; this.peek != n; ) if (this.peek == Je) {
          let c = this.scanStringBackslash(s, r);
          if (typeof c != "string") return c;
          s = c, r = this.index;
        } else {
          if (this.peek == _e) return this.error("Unterminated quote", 0);
          this.advance();
        }
        let l = i.substring(r, this.index);
        return this.advance(), new $e(e, this.index, s + l, G.Plain);
      }
      scanQuestion(e) {
        this.advance();
        let n = "?";
        return this.peek === fs ? (n += "?", this.advance(), this.peek === I && (n += "=", this.advance())) : this.peek === Y && (n += ".", this.advance()), H(e, this.index, n);
      }
      scanTemplateLiteralPart(e) {
        let n = "", s = this.index;
        for (; this.peek !== Qt; ) if (this.peek === Je) {
          let i = this.scanStringBackslash(n, s);
          if (typeof i != "string") return i;
          n = i, s = this.index;
        } else if (this.peek === xn) {
          let i = this.index;
          if (this.advance(), this.peek === Pe) return this.braceStack.push("interpolation"), this.tokens.push(new $e(e, i, n + this.input.substring(s, i), G.TemplateLiteralPart)), this.advance(), H(i, this.index, this.input.substring(i, this.index));
        } else {
          if (this.peek === _e) return this.error("Unterminated template literal", 0);
          this.advance();
        }
        let r = this.input.substring(s, this.index);
        return this.advance(), new $e(e, this.index, n + r, G.TemplateLiteralEnd);
      }
      error(e, n) {
        let s = this.index + n;
        return Uo(s, this.index, `Lexer Error: ${e} at column ${s} in expression [${this.input}]`);
      }
      scanStringBackslash(e, n) {
        e += this.input.substring(n, this.index);
        let s;
        if (this.advance(), this.peek === fo) {
          let r = this.input.substring(this.index + 1, this.index + 5);
          if (/^[0-9a-f]+$/i.test(r)) s = parseInt(r, 16);
          else return this.error(`Invalid unicode escape [\\u${r}]`, 0);
          for (let i = 0; i < 5; i++) this.advance();
        } else s = Go(this.peek), this.advance();
        return e += String.fromCharCode(s), e;
      }
      scanStar(e) {
        this.advance();
        let n = "*";
        return this.peek === ps ? (n += "*", this.advance(), this.peek === I && (n += "=", this.advance())) : this.peek === I && (n += "=", this.advance()), H(e, this.index, n);
      }
      isStartOfRegex() {
        if (this.tokens.length === 0) return true;
        let e = this.tokens[this.tokens.length - 1];
        if (e.isOperator("!")) {
          let n = this.tokens.length > 1 ? this.tokens[this.tokens.length - 2] : null;
          return n === null || n.type !== m.Identifier && !n.isCharacter($) && !n.isCharacter(re);
        }
        return e.type === m.Operator || e.isCharacter(Z) || e.isCharacter(pe) || e.isCharacter(W) || e.isCharacter(ee);
      }
      scanRegex(e) {
        this.advance();
        let n = this.index, s = false, r = false;
        for (; ; ) {
          let f = this.peek;
          if (f === _e) return this.error("Unterminated regular expression", 0);
          if (s) s = false;
          else if (f === Je) s = true;
          else if (f === pe) r = true;
          else if (f === re) r = false;
          else if (f === Ze && !r) break;
          this.advance();
        }
        let i = this.input.substring(n, this.index);
        this.advance();
        let l = Ho(e, this.index, i), c = this.scanRegexFlags(this.index);
        return c !== null ? (this.tokens.push(l), c) : l;
      }
      scanRegexFlags(e) {
        if (!Yt(this.peek)) return null;
        for (; Yt(this.peek); ) this.advance();
        return Wo(e, this.index, this.input.substring(e, this.index));
      }
    };
    Sn = class {
      strings;
      expressions;
      offsets;
      constructor(e, n, s) {
        this.strings = e, this.expressions = n, this.offsets = s;
      }
    };
    yn = class {
      templateBindings;
      warnings;
      errors;
      constructor(e, n, s) {
        this.templateBindings = e, this.warnings = n, this.errors = s;
      }
    };
    Se = class {
      _lexer;
      _supportsDirectPipeReferences;
      constructor(e, n = false) {
        this._lexer = e, this._supportsDirectPipeReferences = n;
      }
      parseAction(e, n, s) {
        let r = [];
        this._checkNoInterpolation(r, e, n);
        let { stripped: i } = this._stripComments(e), l = this._lexer.tokenize(i), c = new ne(e, n, s, l, 1, r, 0, this._supportsDirectPipeReferences).parseChain();
        return new z(c, e, j(n), s, r);
      }
      parseBinding(e, n, s) {
        let r = [], i = this._parseBindingAst(e, n, s, r);
        return new z(i, e, j(n), s, r);
      }
      checkSimpleExpression(e) {
        let n = new wn();
        return e.visit(n), n.errors;
      }
      parseSimpleBinding(e, n, s) {
        let r = [], i = this._parseBindingAst(e, n, s, r), l = this.checkSimpleExpression(i);
        return l.length > 0 && r.push(ie(`Host binding expression cannot contain ${l.join(" ")}`, e, "", n)), new z(i, e, j(n), s, r);
      }
      _parseBindingAst(e, n, s, r) {
        this._checkNoInterpolation(r, e, n);
        let { stripped: i } = this._stripComments(e), l = this._lexer.tokenize(i);
        return new ne(e, n, s, l, 0, r, 0, this._supportsDirectPipeReferences).parseChain();
      }
      parseTemplateBindings(e, n, s, r, i) {
        let l = this._lexer.tokenize(n), c = [];
        return new ne(n, s, i, l, 0, c, 0, this._supportsDirectPipeReferences).parseTemplateBindings({ source: e, span: new q(r, r + e.length) });
      }
      parseInterpolation(e, n, s, r) {
        let i = [], { strings: l, expressions: c, offsets: f } = this.splitInterpolation(e, n, i, r);
        if (c.length === 0) return null;
        let d = [];
        for (let v = 0; v < c.length; ++v) {
          let P = r?.[v * 2 + 1]?.sourceSpan, k = c[v].text, { stripped: A, hasComments: N } = this._stripComments(k), J = this._lexer.tokenize(A);
          if (N && A.trim().length === 0 && J.length === 0) {
            i.push(ie("Interpolation expression cannot only contain a comment", e, `at column ${c[v].start} in`, n));
            continue;
          }
          let Te = new ne(P ? k : e, P || n, s, J, 0, i, f[v], this._supportsDirectPipeReferences).parseChain();
          d.push(Te);
        }
        return this.createInterpolationAst(l.map((v) => v.text), d, e, j(n), s, i);
      }
      parseInterpolationExpression(e, n, s) {
        let { stripped: r } = this._stripComments(e), i = this._lexer.tokenize(r), l = [], c = new ne(e, n, s, i, 0, l, 0, this._supportsDirectPipeReferences).parseChain(), f = ["", ""];
        return this.createInterpolationAst(f, [c], e, j(n), s, l);
      }
      createInterpolationAst(e, n, s, r, i, l) {
        let c = new oe(0, s.length), f = new vo(c, c.toAbsolute(i), e, n);
        return new z(f, s, r, i, l);
      }
      splitInterpolation(e, n, s, r) {
        let i = [], l = [], c = [], f = r ? Jo(r) : null, d = 0, v = false, P = false, k = "{{", A = "}}";
        for (; d < e.length; ) if (v) {
          let N = d, J = N + k.length, Te = this._getInterpolationEndIndex(e, A, J);
          if (Te === -1) {
            v = false, P = true;
            break;
          }
          let qn = Te + A.length, Un = e.substring(J, Te);
          Un.trim().length === 0 && s.push(ie("Blank expressions are not allowed in interpolated strings", e, `at column ${d} in`, n)), l.push({ text: Un, start: N, end: qn });
          let Oi = (f?.get(N) ?? N) + k.length;
          c.push(Oi), d = qn, v = false;
        } else {
          let N = d;
          d = e.indexOf(k, d), d === -1 && (d = e.length);
          let J = e.substring(N, d);
          i.push({ text: J, start: N, end: d }), v = true;
        }
        if (!v) if (P) {
          let N = i[i.length - 1];
          N.text += e.substring(d), N.end = e.length;
        } else i.push({ text: e.substring(d), start: d, end: e.length });
        return new Sn(i, l, c);
      }
      wrapLiteralPrimitive(e, n, s) {
        let r = new oe(0, e == null ? 0 : e.length);
        return new z(new M(r, r.toAbsolute(s), e), e, typeof n == "string" ? n : j(n), s, []);
      }
      _stripComments(e) {
        let n = this._commentStart(e);
        return n != null ? { stripped: e.substring(0, n), hasComments: true } : { stripped: e, hasComments: false };
      }
      _commentStart(e) {
        let n = null;
        for (let s = 0; s < e.length - 1; s++) {
          let r = e.charCodeAt(s), i = e.charCodeAt(s + 1);
          if (r === Je) {
            s++;
            continue;
          }
          if (r === Ze && i == Ze && n == null) return s;
          n === r ? n = null : n == null && ms(r) && (n = r);
        }
        return null;
      }
      _checkNoInterpolation(e, n, s) {
        let r = -1, i = -1;
        for (let l of this._forEachUnquotedChar(n, 0)) if (r === -1) n.startsWith("{{") && (r = l);
        else if (i = this._getInterpolationEndIndex(n, "}}", l), i > -1) break;
        r > -1 && i > -1 && e.push(ie("Got interpolation ({{}}) where expression was expected", n, `at column ${r} in`, s));
      }
      _getInterpolationEndIndex(e, n, s) {
        for (let r of this._forEachUnquotedChar(e, s)) {
          if (e.startsWith(n, r)) return r;
          if (e.startsWith("//", r)) return e.indexOf(n, r);
        }
        return -1;
      }
      *_forEachUnquotedChar(e, n) {
        let s = null, r = 0;
        for (let i = n; i < e.length; i++) {
          let l = e[i];
          ms(e.charCodeAt(i)) && (s === null || s === l) && r % 2 === 0 ? s = s === null ? l : null : s === null && (yield i), r = l === "\\" ? r + 1 : 0;
        }
      }
    };
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.Writable = 1] = "Writable";
    })(ue || (ue = {}));
    Hs = /* @__PURE__ */ new Set(["d", "g", "i", "m", "s", "u", "v", "y"]);
    ne = class {
      input;
      parseSourceSpan;
      absoluteOffset;
      tokens;
      parseFlags;
      errors;
      offset;
      supportsDirectPipeReferences;
      rparensExpected = 0;
      rbracketsExpected = 0;
      rbracesExpected = 0;
      context = ue.None;
      sourceSpanCache = /* @__PURE__ */ new Map();
      index = 0;
      constructor(e, n, s, r, i, l, c, f) {
        this.input = e, this.parseSourceSpan = n, this.absoluteOffset = s, this.tokens = r, this.parseFlags = i, this.errors = l, this.offset = c, this.supportsDirectPipeReferences = f;
      }
      peek(e) {
        let n = this.index + e;
        return n < this.tokens.length ? this.tokens[n] : Ne;
      }
      get next() {
        return this.peek(0);
      }
      get atEOF() {
        return this.index >= this.tokens.length;
      }
      get inputIndex() {
        return this.atEOF ? this.currentEndIndex : this.next.index + this.offset;
      }
      get currentEndIndex() {
        return this.index > 0 ? this.peek(-1).end + this.offset : this.tokens.length === 0 ? this.input.length + this.offset : this.next.index + this.offset;
      }
      get currentAbsoluteOffset() {
        return this.absoluteOffset + this.inputIndex;
      }
      span(e, n) {
        let s = this.currentEndIndex;
        if (n !== void 0 && n > this.currentEndIndex && (s = n), e > s) {
          let r = s;
          s = e, e = r;
        }
        return new oe(e, s);
      }
      sourceSpan(e, n) {
        let s = `${e}@${this.inputIndex}:${n}`;
        return this.sourceSpanCache.has(s) || this.sourceSpanCache.set(s, this.span(e, n).toAbsolute(this.absoluteOffset)), this.sourceSpanCache.get(s);
      }
      advance() {
        this.index++;
      }
      withContext(e, n) {
        this.context |= e;
        let s = n();
        return this.context ^= e, s;
      }
      consumeOptionalCharacter(e) {
        return this.next.isCharacter(e) ? (this.advance(), true) : false;
      }
      peekKeywordLet() {
        return this.next.isKeywordLet();
      }
      peekKeywordAs() {
        return this.next.isKeywordAs();
      }
      expectCharacter(e) {
        this.consumeOptionalCharacter(e) || this.error(`Missing expected ${String.fromCharCode(e)}`);
      }
      consumeOptionalOperator(e) {
        return this.next.isOperator(e) ? (this.advance(), true) : false;
      }
      isAssignmentOperator(e) {
        return e.type === m.Operator && _.isAssignmentOperation(e.strValue);
      }
      expectOperator(e) {
        this.consumeOptionalOperator(e) || this.error(`Missing expected operator ${e}`);
      }
      prettyPrintToken(e) {
        return e === Ne ? "end of input" : `token ${e}`;
      }
      expectIdentifierOrKeyword() {
        let e = this.next;
        return !e.isIdentifier() && !e.isKeyword() ? (e.isPrivateIdentifier() ? this._reportErrorForPrivateIdentifier(e, "expected identifier or keyword") : this.error(`Unexpected ${this.prettyPrintToken(e)}, expected identifier or keyword`), null) : (this.advance(), e.toString());
      }
      expectIdentifierOrKeywordOrString() {
        let e = this.next;
        return !e.isIdentifier() && !e.isKeyword() && !e.isString() ? (e.isPrivateIdentifier() ? this._reportErrorForPrivateIdentifier(e, "expected identifier, keyword or string") : this.error(`Unexpected ${this.prettyPrintToken(e)}, expected identifier, keyword, or string`), "") : (this.advance(), e.toString());
      }
      parseChain() {
        let e = [], n = this.inputIndex;
        for (; this.index < this.tokens.length; ) {
          let s = this.parsePipe();
          if (e.push(s), this.consumeOptionalCharacter(De)) for (this.parseFlags & 1 || this.error("Binding expression cannot contain chained expression"); this.consumeOptionalCharacter(De); ) ;
          else if (this.index < this.tokens.length) {
            let r = this.index;
            if (this.error(`Unexpected token '${this.next}'`), this.index === r) break;
          }
        }
        if (e.length === 0) {
          let s = this.offset, r = this.offset + this.input.length;
          return new B(this.span(s, r), this.sourceSpan(s, r));
        }
        return e.length == 1 ? e[0] : new Zt(this.span(n), this.sourceSpan(n), e);
      }
      parsePipe() {
        let e = this.inputIndex, n = this.parseExpression();
        if (this.consumeOptionalOperator("|")) {
          this.parseFlags & 1 && this.error("Cannot have a pipe in an action expression");
          do {
            let s = this.inputIndex, r = this.expectIdentifierOrKeyword(), i, l;
            r !== null ? i = this.sourceSpan(s) : (r = "", l = this.next.index !== -1 ? this.next.index : this.input.length + this.offset, i = new oe(l, l).toAbsolute(this.absoluteOffset));
            let c = [];
            for (; this.consumeOptionalCharacter(ee); ) c.push(this.parseExpression());
            let f;
            if (this.supportsDirectPipeReferences) {
              let d = r.charCodeAt(0);
              f = d === mt || d >= Cn && d <= bn ? Be.ReferencedDirectly : Be.ReferencedByName;
            } else f = Be.ReferencedByName;
            n = new sn(this.span(e), this.sourceSpan(e, l), n, r, c, f, i);
          } while (this.consumeOptionalOperator("|"));
        }
        return n;
      }
      parseExpression() {
        return this.parseConditional();
      }
      parseConditional() {
        let e = this.inputIndex, n = this.parseLogicalOr();
        if (this.consumeOptionalOperator("?")) {
          let s = this.parsePipe(), r;
          if (this.consumeOptionalCharacter(ee)) r = this.parsePipe();
          else {
            let i = this.inputIndex, l = this.input.substring(e, i);
            this.error(`Conditional expression ${l} requires all 3 expressions`), r = new B(this.span(e), this.sourceSpan(e));
          }
          return new en(this.span(e), this.sourceSpan(e), n, s, r);
        } else return n;
      }
      parseLogicalOr() {
        let e = this.inputIndex, n = this.parseLogicalAnd();
        for (; this.consumeOptionalOperator("||"); ) {
          let s = this.parseLogicalAnd();
          n = new _(this.span(e), this.sourceSpan(e), "||", n, s);
        }
        return n;
      }
      parseLogicalAnd() {
        let e = this.inputIndex, n = this.parseNullishCoalescing();
        for (; this.consumeOptionalOperator("&&"); ) {
          let s = this.parseNullishCoalescing();
          n = new _(this.span(e), this.sourceSpan(e), "&&", n, s);
        }
        return n;
      }
      parseNullishCoalescing() {
        let e = this.inputIndex, n = this.parseEquality();
        for (; this.consumeOptionalOperator("??"); ) {
          let s = this.parseEquality();
          n = new _(this.span(e), this.sourceSpan(e), "??", n, s);
        }
        return n;
      }
      parseEquality() {
        let e = this.inputIndex, n = this.parseRelational();
        for (; this.next.type == m.Operator; ) {
          let s = this.next.strValue;
          switch (s) {
            case "==":
            case "===":
            case "!=":
            case "!==":
              this.advance();
              let r = this.parseRelational();
              n = new _(this.span(e), this.sourceSpan(e), s, n, r);
              continue;
          }
          break;
        }
        return n;
      }
      parseRelational() {
        let e = this.inputIndex, n = this.parseAdditive();
        for (; this.next.type == m.Operator || this.next.isKeywordIn() || this.next.isKeywordInstanceOf(); ) {
          let s = this.next.strValue;
          switch (s) {
            case "<":
            case ">":
            case "<=":
            case ">=":
            case "in":
            case "instanceof":
              this.advance();
              let r = this.parseAdditive();
              n = new _(this.span(e), this.sourceSpan(e), s, n, r);
              continue;
          }
          break;
        }
        return n;
      }
      parseAdditive() {
        let e = this.inputIndex, n = this.parseMultiplicative();
        for (; this.next.type == m.Operator; ) {
          let s = this.next.strValue;
          switch (s) {
            case "+":
            case "-":
              this.advance();
              let r = this.parseMultiplicative();
              n = new _(this.span(e), this.sourceSpan(e), s, n, r);
              continue;
          }
          break;
        }
        return n;
      }
      parseMultiplicative() {
        let e = this.inputIndex, n = this.parseExponentiation();
        for (; this.next.type == m.Operator; ) {
          let s = this.next.strValue;
          switch (s) {
            case "*":
            case "%":
            case "/":
              this.advance();
              let r = this.parseExponentiation();
              n = new _(this.span(e), this.sourceSpan(e), s, n, r);
              continue;
          }
          break;
        }
        return n;
      }
      parseExponentiation() {
        let e = this.inputIndex, n = this.parsePrefix();
        for (; this.next.type == m.Operator && this.next.strValue === "**"; ) {
          (n instanceof Me || n instanceof it || n instanceof ot || n instanceof at) && this.error("Unary operator used immediately before exponentiation expression. Parenthesis must be used to disambiguate operator precedence"), this.advance();
          let s = this.parseExponentiation();
          n = new _(this.span(e), this.sourceSpan(e), "**", n, s);
        }
        return n;
      }
      parsePrefix() {
        if (this.next.type == m.Operator) {
          let e = this.inputIndex, n = this.next.strValue, s;
          switch (n) {
            case "+":
              return this.advance(), s = this.parsePrefix(), Me.createPlus(this.span(e), this.sourceSpan(e), s);
            case "-":
              return this.advance(), s = this.parsePrefix(), Me.createMinus(this.span(e), this.sourceSpan(e), s);
            case "!":
              return this.advance(), s = this.parsePrefix(), new it(this.span(e), this.sourceSpan(e), s);
          }
        } else if (this.next.isKeywordTypeof()) {
          let e = this.inputIndex;
          this.advance();
          let n = this.parsePrefix();
          return new ot(this.span(e), this.sourceSpan(e), n);
        } else if (this.next.isKeywordVoid()) {
          let e = this.inputIndex;
          this.advance();
          let n = this.parsePrefix();
          return new at(this.span(e), this.sourceSpan(e), n);
        }
        return this.parseCallChain();
      }
      parseCallChain() {
        let e = this.inputIndex, n = this.parsePrimary();
        for (; ; ) if (this.consumeOptionalCharacter(Y)) n = this.parseAccessMember(n, e, false);
        else if (this.consumeOptionalOperator("?.")) this.consumeOptionalCharacter(Z) ? n = this.parseCall(n, e, true) : n = this.consumeOptionalCharacter(pe) ? this.parseKeyedReadOrWrite(n, e, true) : this.parseAccessMember(n, e, true);
        else if (this.consumeOptionalCharacter(pe)) n = this.parseKeyedReadOrWrite(n, e, false);
        else if (this.consumeOptionalCharacter(Z)) n = this.parseCall(n, e, false);
        else if (this.consumeOptionalOperator("!")) n = new ln(this.span(e), this.sourceSpan(e), n);
        else if (this.next.isTemplateLiteralEnd()) n = this.parseNoInterpolationTaggedTemplateLiteral(n, e);
        else if (this.next.isTemplateLiteralPart()) n = this.parseTaggedTemplateLiteral(n, e);
        else return n;
      }
      parsePrimary() {
        let e = this.inputIndex;
        if (this.isArrowFunction()) return this.parseArrowFunction(e);
        if (this.consumeOptionalCharacter(Z)) {
          this.rparensExpected++;
          let n = this.parsePipe();
          return this.consumeOptionalCharacter($) || (this.error("Missing closing parentheses"), this.consumeOptionalCharacter($)), this.rparensExpected--, new Ve(this.span(e), this.sourceSpan(e), n);
        } else {
          if (this.next.isKeywordNull()) return this.advance(), new M(this.span(e), this.sourceSpan(e), null);
          if (this.next.isKeywordUndefined()) return this.advance(), new M(this.span(e), this.sourceSpan(e), void 0);
          if (this.next.isKeywordTrue()) return this.advance(), new M(this.span(e), this.sourceSpan(e), true);
          if (this.next.isKeywordFalse()) return this.advance(), new M(this.span(e), this.sourceSpan(e), false);
          if (this.next.isKeywordThis()) return this.advance(), new Kt(this.span(e), this.sourceSpan(e));
          if (this.consumeOptionalCharacter(pe)) return this.parseLiteralArray(e);
          if (this.next.isCharacter(Pe)) return this.parseLiteralMap();
          if (this.next.isIdentifier()) return this.parseAccessMember(new me(this.span(e), this.sourceSpan(e)), e, false);
          if (this.next.isNumber()) {
            let n = this.next.toNumber();
            return this.advance(), new M(this.span(e), this.sourceSpan(e), n);
          } else {
            if (this.next.isTemplateLiteralEnd()) return this.parseNoInterpolationTemplateLiteral();
            if (this.next.isTemplateLiteralPart()) return this.parseTemplateLiteral();
            if (this.next.isString() && this.next.kind === G.Plain) {
              let n = this.next.toString();
              return this.advance(), new M(this.span(e), this.sourceSpan(e), n);
            } else return this.next.isPrivateIdentifier() ? (this._reportErrorForPrivateIdentifier(this.next, null), new B(this.span(e), this.sourceSpan(e))) : this.next.isRegExpBody() ? this.parseRegularExpressionLiteral() : this.index >= this.tokens.length ? (this.error(`Unexpected end of expression: ${this.input}`), new B(this.span(e), this.sourceSpan(e))) : (this.error(`Unexpected token ${this.next}`), new B(this.span(e), this.sourceSpan(e)));
          }
        }
      }
      parseLiteralArray(e) {
        this.rbracketsExpected++;
        let n = [];
        do
          if (this.next.isOperator("...")) n.push(this.parseSpreadElement());
          else if (!this.next.isCharacter(re)) n.push(this.parsePipe());
          else break;
        while (this.consumeOptionalCharacter(W));
        return this.rbracketsExpected--, this.expectCharacter(re), new rn(this.span(e), this.sourceSpan(e), n);
      }
      parseLiteralMap() {
        let e = [], n = [], s = this.inputIndex;
        if (this.expectCharacter(Pe), !this.consumeOptionalCharacter(te)) {
          this.rbracesExpected++;
          do {
            let r = this.inputIndex;
            if (this.next.isOperator("...")) {
              this.advance(), e.push({ kind: "spread", span: this.span(r), sourceSpan: this.sourceSpan(r) }), n.push(this.parsePipe());
              continue;
            }
            let i = this.next.isString(), l = this.expectIdentifierOrKeywordOrString(), c = this.span(r), f = this.sourceSpan(r), d = { kind: "property", key: l, quoted: i, span: c, sourceSpan: f };
            e.push(d), i ? (this.expectCharacter(ee), n.push(this.parsePipe())) : this.consumeOptionalCharacter(ee) ? n.push(this.parsePipe()) : (d.isShorthandInitialized = true, n.push(new Le(c, f, f, new me(c, f), l)));
          } while (this.consumeOptionalCharacter(W) && !this.next.isCharacter(te));
          this.rbracesExpected--, this.expectCharacter(te);
        }
        return new an(this.span(s), this.sourceSpan(s), e, n);
      }
      parseAccessMember(e, n, s) {
        let r = this.inputIndex, i = this.withContext(ue.Writable, () => {
          let c = this.expectIdentifierOrKeyword() ?? "";
          return c.length === 0 && this.error("Expected identifier for property access", e.span.end), c;
        }), l = this.sourceSpan(r);
        if (s) return this.isAssignmentOperator(this.next) ? (this.advance(), this.error("The '?.' operator cannot be used in the assignment"), new B(this.span(n), this.sourceSpan(n))) : new tn(this.span(n), this.sourceSpan(n), l, e, i);
        if (this.isAssignmentOperator(this.next)) {
          let c = this.next.strValue;
          if (!(this.parseFlags & 1)) return this.advance(), this.error("Bindings cannot contain assignments"), new B(this.span(n), this.sourceSpan(n));
          let f = new Le(this.span(n), this.sourceSpan(n), l, e, i);
          this.advance();
          let d = this.parseConditional();
          return new _(this.span(n), this.sourceSpan(n), c, f, d);
        } else return new Le(this.span(n), this.sourceSpan(n), l, e, i);
      }
      parseCall(e, n, s) {
        let r = this.inputIndex;
        this.rparensExpected++;
        let i = this.parseCallArguments(), l = this.span(r, this.inputIndex).toAbsolute(this.absoluteOffset);
        this.expectCharacter($), this.rparensExpected--;
        let c = this.span(n), f = this.sourceSpan(n);
        return s ? new cn(c, f, e, i, l) : new lt(c, f, e, i, l);
      }
      parseCallArguments() {
        if (this.next.isCharacter($)) return [];
        let e = [];
        do
          e.push(this.next.isOperator("...") ? this.parseSpreadElement() : this.parsePipe());
        while (this.consumeOptionalCharacter(W));
        return e;
      }
      parseSpreadElement() {
        this.next.isOperator("...") || this.error("Spread element must start with '...' operator");
        let e = this.inputIndex;
        this.advance();
        let n = this.parsePipe(), s = this.span(e), r = this.sourceSpan(e);
        return new on(s, r, n);
      }
      expectTemplateBindingKey() {
        let e = "", n = false, s = this.currentAbsoluteOffset;
        do
          e += this.expectIdentifierOrKeywordOrString(), n = this.consumeOptionalOperator("-"), n && (e += "-");
        while (n);
        return { source: e, span: new q(s, s + e.length) };
      }
      parseTemplateBindings(e) {
        let n = [];
        for (n.push(...this.parseDirectiveKeywordBindings(e)); this.index < this.tokens.length; ) {
          let s = this.parseLetBinding();
          if (s) n.push(s);
          else {
            let r = this.expectTemplateBindingKey(), i = this.parseAsBinding(r);
            i ? n.push(i) : (r.source = e.source + r.source.charAt(0).toUpperCase() + r.source.substring(1), n.push(...this.parseDirectiveKeywordBindings(r)));
          }
          this.consumeStatementTerminator();
        }
        return new yn(n, [], this.errors);
      }
      parseKeyedReadOrWrite(e, n, s) {
        return this.withContext(ue.Writable, () => {
          this.rbracketsExpected++;
          let r = this.parsePipe();
          if (r instanceof B && this.error("Key access cannot be empty"), this.rbracketsExpected--, this.expectCharacter(re), this.isAssignmentOperator(this.next)) {
            let i = this.next.strValue;
            if (s) this.advance(), this.error("The '?.' operator cannot be used in the assignment");
            else {
              let l = new rt(this.span(n), this.sourceSpan(n), e, r);
              this.advance();
              let c = this.parseConditional();
              return new _(this.span(n), this.sourceSpan(n), i, l, c);
            }
          } else return s ? new nn(this.span(n), this.sourceSpan(n), e, r) : new rt(this.span(n), this.sourceSpan(n), e, r);
          return new B(this.span(n), this.sourceSpan(n));
        });
      }
      parseDirectiveKeywordBindings(e) {
        let n = [];
        this.consumeOptionalCharacter(ee);
        let s = this.getDirectiveBoundTarget(), r = this.currentAbsoluteOffset, i = this.parseAsBinding(e);
        i || (this.consumeStatementTerminator(), r = this.currentAbsoluteOffset);
        let l = new q(e.span.start, r);
        return n.push(new qe(l, e, s)), i && n.push(i), n;
      }
      getDirectiveBoundTarget() {
        if (this.next === Ne || this.peekKeywordAs() || this.peekKeywordLet()) return null;
        let e = this.parsePipe(), { start: n, end: s } = e.span, r = this.input.substring(n, s);
        return new z(e, r, j(this.parseSourceSpan), this.absoluteOffset + n, this.errors);
      }
      parseAsBinding(e) {
        if (!this.peekKeywordAs()) return null;
        this.advance();
        let n = this.expectTemplateBindingKey();
        this.consumeStatementTerminator();
        let s = new q(e.span.start, this.currentAbsoluteOffset);
        return new ge(s, n, e);
      }
      parseLetBinding() {
        if (!this.peekKeywordLet()) return null;
        let e = this.currentAbsoluteOffset;
        this.advance();
        let n = this.expectTemplateBindingKey(), s = null;
        this.consumeOptionalOperator("=") && (s = this.expectTemplateBindingKey()), this.consumeStatementTerminator();
        let r = new q(e, this.currentAbsoluteOffset);
        return new ge(r, n, s);
      }
      parseNoInterpolationTaggedTemplateLiteral(e, n) {
        let s = this.parseNoInterpolationTemplateLiteral();
        return new ct(this.span(n), this.sourceSpan(n), e, s);
      }
      parseNoInterpolationTemplateLiteral() {
        let e = this.next.strValue, n = this.inputIndex;
        this.advance();
        let s = this.span(n), r = this.sourceSpan(n);
        return new ut(s, r, [new pt(s, r, e)], []);
      }
      parseTaggedTemplateLiteral(e, n) {
        let s = this.parseTemplateLiteral();
        return new ct(this.span(n), this.sourceSpan(n), e, s);
      }
      parseTemplateLiteral() {
        let e = [], n = [], s = this.inputIndex;
        for (; this.next !== Ne; ) {
          let r = this.next;
          if (r.isTemplateLiteralPart() || r.isTemplateLiteralEnd()) {
            let i = this.inputIndex;
            if (this.advance(), e.push(new pt(this.span(i), this.sourceSpan(i), r.strValue)), r.isTemplateLiteralEnd()) break;
          } else if (r.isTemplateLiteralInterpolationStart()) {
            this.advance(), this.rbracesExpected++;
            let i = this.parsePipe();
            i instanceof B && this.error("Template literal interpolation cannot be empty"), n.push(i), this.expectCharacter(te), this.rbracesExpected--;
          } else r.isError() ? (this.errors.push(ie(r.toString(), this.input, this.getErrorLocationText(this.index), this.parseSourceSpan)), this.advance()) : this.advance();
        }
        return new ut(this.span(s), this.sourceSpan(s), e, n);
      }
      parseRegularExpressionLiteral() {
        let e = this.next;
        if (this.advance(), !e.isRegExpBody()) return new B(this.span(this.inputIndex), this.sourceSpan(this.inputIndex));
        let n = null;
        if (this.next.isRegExpFlags()) {
          n = this.next, this.advance();
          let i = /* @__PURE__ */ new Set();
          for (let l = 0; l < n.strValue.length; l++) {
            let c = n.strValue[l];
            Hs.has(c) ? i.has(c) ? this.error(`Duplicate regular expression flag "${c}"`, n.index + l) : i.add(c) : this.error(`Unsupported regular expression flag "${c}". The supported flags are: ` + Array.from(Hs, (f) => `"${f}"`).join(", "), n.index + l);
          }
        }
        let s = e.index, r = n ? n.end : e.end;
        return new hn(this.span(s, r), this.sourceSpan(s, r), e.strValue, n ? n.strValue : null);
      }
      parseArrowFunction(e) {
        let n;
        if (this.next.isIdentifier()) {
          let r = this.next;
          this.advance(), n = [this.getArrowFunctionIdentifierArg(r)];
        } else this.next.isCharacter(Z) ? (this.rparensExpected++, this.advance(), n = this.parseArrowFunctionParameters(), this.rparensExpected--) : (n = [], this.error(`Unexpected token ${this.next}`));
        this.expectOperator("=>");
        let s;
        if (this.next.isCharacter(Pe)) this.error("Multi-line arrow functions are not supported. If you meant to return an object literal, wrap it with parentheses."), s = new B(this.span(e), this.sourceSpan(e));
        else {
          let r = this.parseFlags;
          this.parseFlags = 1, s = this.parseExpression(), this.parseFlags = r;
        }
        return new pn(this.span(e), this.sourceSpan(e), n, s);
      }
      parseArrowFunctionParameters() {
        let e = [];
        if (!this.consumeOptionalCharacter($)) for (; this.next !== Ne; ) if (this.next.isIdentifier()) {
          let n = this.next;
          if (this.advance(), e.push(this.getArrowFunctionIdentifierArg(n)), this.consumeOptionalCharacter($)) break;
          this.expectCharacter(W);
        } else {
          this.error(`Unexpected token ${this.next}`);
          break;
        }
        return e;
      }
      getArrowFunctionIdentifierArg(e) {
        return new un(e.strValue, this.span(e.index), this.sourceSpan(e.index));
      }
      isArrowFunction() {
        let e = this.index, n = this.tokens;
        if (e > n.length - 2) return false;
        if (n[e].isIdentifier() && n[e + 1].isOperator("=>")) return true;
        if (n[e].isCharacter(Z)) {
          let s = e + 1;
          for (s; s < n.length && !(!n[s].isIdentifier() && !n[s].isCharacter(W)); s++) ;
          return s < n.length - 1 && n[s].isCharacter($) && n[s + 1].isOperator("=>");
        }
        return false;
      }
      consumeStatementTerminator() {
        this.consumeOptionalCharacter(De) || this.consumeOptionalCharacter(W);
      }
      error(e, n = this.index) {
        this.errors.push(ie(e, this.input, this.getErrorLocationText(n), this.parseSourceSpan)), this.skip();
      }
      getErrorLocationText(e) {
        return e < this.tokens.length ? `at column ${this.tokens[e].index + 1} in` : "at the end of the expression";
      }
      _reportErrorForPrivateIdentifier(e, n) {
        let s = `Private identifiers are not supported. Unexpected private identifier: ${e}`;
        n !== null && (s += `, ${n}`), this.error(s);
      }
      skip() {
        let e = this.next;
        for (; this.index < this.tokens.length && !e.isCharacter(De) && !e.isOperator("|") && (this.rparensExpected <= 0 || !e.isCharacter($)) && (this.rbracesExpected <= 0 || !e.isCharacter(te)) && (this.rbracketsExpected <= 0 || !e.isCharacter(re)) && (!(this.context & ue.Writable) || !this.isAssignmentOperator(e)); ) this.next.isError() && this.errors.push(ie(this.next.toString(), this.input, this.getErrorLocationText(this.next.index), this.parseSourceSpan)), this.advance(), e = this.next;
      }
    };
    wn = class extends fn {
      errors = [];
      visitPipe() {
        this.errors.push("pipes");
      }
    };
    Qo = "svg";
    Yo = "math";
    En = class {
    };
    Ko = "boolean";
    Zo = "number";
    ea = "string";
    ta = "object";
    na = ["[Element]|textContent,%ariaActiveDescendantElement,%ariaAtomic,%ariaAutoComplete,%ariaBusy,%ariaChecked,%ariaColCount,%ariaColIndex,%ariaColIndexText,%ariaColSpan,%ariaControlsElements,%ariaCurrent,%ariaDescribedByElements,%ariaDescription,%ariaDetailsElements,%ariaDisabled,%ariaErrorMessageElements,%ariaExpanded,%ariaFlowToElements,%ariaHasPopup,%ariaHidden,%ariaInvalid,%ariaKeyShortcuts,%ariaLabel,%ariaLabelledByElements,%ariaLevel,%ariaLive,%ariaModal,%ariaMultiLine,%ariaMultiSelectable,%ariaOrientation,%ariaOwnsElements,%ariaPlaceholder,%ariaPosInSet,%ariaPressed,%ariaReadOnly,%ariaRelevant,%ariaRequired,%ariaRoleDescription,%ariaRowCount,%ariaRowIndex,%ariaRowIndexText,%ariaRowSpan,%ariaSelected,%ariaSetSize,%ariaSort,%ariaValueMax,%ariaValueMin,%ariaValueNow,%ariaValueText,%classList,className,elementTiming,id,innerHTML,*beforecopy,*beforecut,*beforepaste,*fullscreenchange,*fullscreenerror,*search,*webkitfullscreenchange,*webkitfullscreenerror,outerHTML,%part,#scrollLeft,#scrollTop,slot,*message,*mozfullscreenchange,*mozfullscreenerror,*mozpointerlockchange,*mozpointerlockerror,*webglcontextcreationerror,*webglcontextlost,*webglcontextrestored", "[HTMLElement]^[Element]|accessKey,autocapitalize,!autofocus,contentEditable,dir,!draggable,enterKeyHint,!hidden,!inert,innerText,inputMode,lang,nonce,*abort,*animationend,*animationiteration,*animationstart,*auxclick,*beforexrselect,*blur,*cancel,*canplay,*canplaythrough,*change,*click,*close,*contextmenu,*copy,*cuechange,*cut,*dblclick,*drag,*dragend,*dragenter,*dragleave,*dragover,*dragstart,*drop,*durationchange,*emptied,*ended,*error,*focus,*formdata,*gotpointercapture,*input,*invalid,*keydown,*keypress,*keyup,*load,*loadeddata,*loadedmetadata,*loadstart,*lostpointercapture,*mousedown,*mouseenter,*mouseleave,*mousemove,*mouseout,*mouseover,*mouseup,*mousewheel,*paste,*pause,*play,*playing,*pointercancel,*pointerdown,*pointerenter,*pointerleave,*pointermove,*pointerout,*pointerover,*pointerrawupdate,*pointerup,*progress,*ratechange,*reset,*resize,*scroll,*securitypolicyviolation,*seeked,*seeking,*select,*selectionchange,*selectstart,*slotchange,*stalled,*submit,*suspend,*timeupdate,*toggle,*transitioncancel,*transitionend,*transitionrun,*transitionstart,*volumechange,*waiting,*webkitanimationend,*webkitanimationiteration,*webkitanimationstart,*webkittransitionend,*wheel,outerText,popover,!spellcheck,%style,#tabIndex,title,!translate,virtualKeyboardPolicy", "abbr,address,article,aside,b,bdi,bdo,cite,content,code,dd,dfn,dt,em,figcaption,figure,footer,header,hgroup,i,kbd,main,mark,nav,noscript,rb,rp,rt,rtc,ruby,s,samp,search,section,small,strong,sub,sup,u,var,wbr^[HTMLElement]|accessKey,autocapitalize,!autofocus,contentEditable,dir,!draggable,enterKeyHint,!hidden,innerText,inputMode,lang,nonce,*abort,*animationend,*animationiteration,*animationstart,*auxclick,*beforexrselect,*blur,*cancel,*canplay,*canplaythrough,*change,*click,*close,*contextmenu,*copy,*cuechange,*cut,*dblclick,*drag,*dragend,*dragenter,*dragleave,*dragover,*dragstart,*drop,*durationchange,*emptied,*ended,*error,*focus,*formdata,*gotpointercapture,*input,*invalid,*keydown,*keypress,*keyup,*load,*loadeddata,*loadedmetadata,*loadstart,*lostpointercapture,*mousedown,*mouseenter,*mouseleave,*mousemove,*mouseout,*mouseover,*mouseup,*mousewheel,*paste,*pause,*play,*playing,*pointercancel,*pointerdown,*pointerenter,*pointerleave,*pointermove,*pointerout,*pointerover,*pointerrawupdate,*pointerup,*progress,*ratechange,*reset,*resize,*scroll,*securitypolicyviolation,*seeked,*seeking,*select,*selectionchange,*selectstart,*slotchange,*stalled,*submit,*suspend,*timeupdate,*toggle,*transitioncancel,*transitionend,*transitionrun,*transitionstart,*volumechange,*waiting,*webkitanimationend,*webkitanimationiteration,*webkitanimationstart,*webkittransitionend,*wheel,outerText,!spellcheck,%style,#tabIndex,title,!translate,virtualKeyboardPolicy", "media^[HTMLElement]|!autoplay,!controls,%controlsList,%crossOrigin,#currentTime,!defaultMuted,#defaultPlaybackRate,!disableRemotePlayback,!loop,!muted,*encrypted,*waitingforkey,#playbackRate,preload,!preservesPitch,src,%srcObject,#volume", ":svg:^[HTMLElement]|!autofocus,nonce,*abort,*animationend,*animationiteration,*animationstart,*auxclick,*beforexrselect,*blur,*cancel,*canplay,*canplaythrough,*change,*click,*close,*contextmenu,*copy,*cuechange,*cut,*dblclick,*drag,*dragend,*dragenter,*dragleave,*dragover,*dragstart,*drop,*durationchange,*emptied,*ended,*error,*focus,*formdata,*gotpointercapture,*input,*invalid,*keydown,*keypress,*keyup,*load,*loadeddata,*loadedmetadata,*loadstart,*lostpointercapture,*mousedown,*mouseenter,*mouseleave,*mousemove,*mouseout,*mouseover,*mouseup,*mousewheel,*paste,*pause,*play,*playing,*pointercancel,*pointerdown,*pointerenter,*pointerleave,*pointermove,*pointerout,*pointerover,*pointerrawupdate,*pointerup,*progress,*ratechange,*reset,*resize,*scroll,*securitypolicyviolation,*seeked,*seeking,*select,*selectionchange,*selectstart,*slotchange,*stalled,*submit,*suspend,*timeupdate,*toggle,*transitioncancel,*transitionend,*transitionrun,*transitionstart,*volumechange,*waiting,*webkitanimationend,*webkitanimationiteration,*webkitanimationstart,*webkittransitionend,*wheel,%style,#tabIndex", ":svg:graphics^:svg:|", ":svg:animation^:svg:|*begin,*end,*repeat", ":svg:geometry^:svg:|", ":svg:componentTransferFunction^:svg:|", ":svg:gradient^:svg:|", ":svg:textContent^:svg:graphics|", ":svg:textPositioning^:svg:textContent|", "a^[HTMLElement]|charset,coords,download,hash,host,hostname,href,hreflang,name,password,pathname,ping,port,protocol,referrerPolicy,rel,%relList,rev,search,shape,target,text,type,username", "area^[HTMLElement]|alt,coords,download,hash,host,hostname,href,!noHref,password,pathname,ping,port,protocol,referrerPolicy,rel,%relList,search,shape,target,username", "audio^media|", "br^[HTMLElement]|clear", "base^[HTMLElement]|href,target", "body^[HTMLElement]|aLink,background,bgColor,link,*afterprint,*beforeprint,*beforeunload,*blur,*error,*focus,*hashchange,*languagechange,*load,*message,*messageerror,*offline,*online,*pagehide,*pageshow,*popstate,*rejectionhandled,*resize,*scroll,*storage,*unhandledrejection,*unload,text,vLink", "button^[HTMLElement]|!disabled,formAction,formEnctype,formMethod,!formNoValidate,formTarget,name,popoverTargetAction,%popoverTargetElement,type,value", "canvas^[HTMLElement]|#height,#width", "content^[HTMLElement]|select", "dl^[HTMLElement]|!compact", "data^[HTMLElement]|value", "datalist^[HTMLElement]|", "details^[HTMLElement]|!open", "dialog^[HTMLElement]|!open,returnValue", "dir^[HTMLElement]|!compact", "div^[HTMLElement]|align", "embed^[HTMLElement]|align,height,name,src,type,width", "fieldset^[HTMLElement]|!disabled,name", "font^[HTMLElement]|color,face,size", "form^[HTMLElement]|acceptCharset,action,autocomplete,encoding,enctype,method,name,!noValidate,target", "frame^[HTMLElement]|frameBorder,longDesc,marginHeight,marginWidth,name,!noResize,scrolling,src", "frameset^[HTMLElement]|cols,*afterprint,*beforeprint,*beforeunload,*blur,*error,*focus,*hashchange,*languagechange,*load,*message,*messageerror,*offline,*online,*pagehide,*pageshow,*popstate,*rejectionhandled,*resize,*scroll,*storage,*unhandledrejection,*unload,rows", "geolocation^[HTMLElement]|accuracymode,!autolocate,*location,*promptaction,*promptdismiss,*validationstatuschange,!watch", "hr^[HTMLElement]|align,color,!noShade,size,width", "head^[HTMLElement]|", "h1,h2,h3,h4,h5,h6^[HTMLElement]|align", "html^[HTMLElement]|version", "iframe^[HTMLElement]|align,allow,!allowFullscreen,!allowPaymentRequest,csp,!credentialless,frameBorder,height,loading,longDesc,marginHeight,marginWidth,name,referrerPolicy,%sandbox,scrolling,src,srcdoc,width", "img^[HTMLElement]|align,alt,border,%crossOrigin,decoding,#height,#hspace,!isMap,loading,longDesc,lowsrc,name,referrerPolicy,sizes,src,srcset,useMap,#vspace,#width", "input^[HTMLElement]|accept,align,alt,autocomplete,!checked,!defaultChecked,defaultValue,dirName,!disabled,%files,formAction,formEnctype,formMethod,!formNoValidate,formTarget,#height,!incremental,!indeterminate,max,#maxLength,min,#minLength,!multiple,name,pattern,placeholder,popoverTargetAction,%popoverTargetElement,!readOnly,!required,selectionDirection,#selectionEnd,#selectionStart,#size,src,step,type,useMap,value,%valueAsDate,#valueAsNumber,#width", "li^[HTMLElement]|type,#value", "label^[HTMLElement]|htmlFor", "legend^[HTMLElement]|align", "link^[HTMLElement]|as,charset,%crossOrigin,!disabled,href,hreflang,imageSizes,imageSrcset,integrity,media,referrerPolicy,rel,%relList,rev,%sizes,target,type", "map^[HTMLElement]|name", "marquee^[HTMLElement]|behavior,bgColor,direction,height,#hspace,#loop,#scrollAmount,#scrollDelay,!trueSpeed,#vspace,width", "menu^[HTMLElement]|!compact", "meta^[HTMLElement]|content,httpEquiv,media,name,scheme", "meter^[HTMLElement]|#high,#low,#max,#min,#optimum,#value", "ins,del^[HTMLElement]|cite,dateTime", "ol^[HTMLElement]|!compact,!reversed,#start,type", "object^[HTMLElement]|align,archive,border,code,codeBase,codeType,data,!declare,height,#hspace,name,standby,type,useMap,#vspace,width", "optgroup^[HTMLElement]|!disabled,label", "option^[HTMLElement]|!defaultSelected,!disabled,label,!selected,text,value", "output^[HTMLElement]|defaultValue,%htmlFor,name,value", "p^[HTMLElement]|align", "param^[HTMLElement]|name,type,value,valueType", "picture^[HTMLElement]|", "pre^[HTMLElement]|#width", "progress^[HTMLElement]|#max,#value", "q,blockquote,cite^[HTMLElement]|", "script^[HTMLElement]|!async,charset,%crossOrigin,!defer,event,htmlFor,integrity,!noModule,%referrerPolicy,src,text,type", "select^[HTMLElement]|autocomplete,!disabled,#length,!multiple,name,!required,#selectedIndex,#size,value", "selectedcontent^[HTMLElement]|", "slot^[HTMLElement]|name", "source^[HTMLElement]|#height,media,sizes,src,srcset,type,#width", "span^[HTMLElement]|", "style^[HTMLElement]|!disabled,media,type", "search^[HTMLELement]|", "caption^[HTMLElement]|align", "th,td^[HTMLElement]|abbr,align,axis,bgColor,ch,chOff,#colSpan,headers,height,!noWrap,#rowSpan,scope,vAlign,width", "col,colgroup^[HTMLElement]|align,ch,chOff,#span,vAlign,width", "table^[HTMLElement]|align,bgColor,border,%caption,cellPadding,cellSpacing,frame,rules,summary,%tFoot,%tHead,width", "tr^[HTMLElement]|align,bgColor,ch,chOff,vAlign", "tfoot,thead,tbody^[HTMLElement]|align,ch,chOff,vAlign", "template^[HTMLElement]|", "textarea^[HTMLElement]|autocomplete,#cols,defaultValue,dirName,!disabled,#maxLength,#minLength,name,placeholder,!readOnly,!required,#rows,selectionDirection,#selectionEnd,#selectionStart,value,wrap", "time^[HTMLElement]|dateTime", "title^[HTMLElement]|text", "track^[HTMLElement]|!default,kind,label,src,srclang", "ul^[HTMLElement]|!compact,type", "unknown^[HTMLElement]|", "video^media|!disablePictureInPicture,#height,*enterpictureinpicture,*leavepictureinpicture,!playsInline,poster,#width", ":svg:a^:svg:graphics|", ":svg:animate^:svg:animation|", ":svg:animateMotion^:svg:animation|", ":svg:animateTransform^:svg:animation|", ":svg:circle^:svg:geometry|", ":svg:clipPath^:svg:graphics|", ":svg:defs^:svg:graphics|", ":svg:desc^:svg:|", ":svg:discard^:svg:|", ":svg:ellipse^:svg:geometry|", ":svg:feBlend^:svg:|", ":svg:feColorMatrix^:svg:|", ":svg:feComponentTransfer^:svg:|", ":svg:feComposite^:svg:|", ":svg:feConvolveMatrix^:svg:|", ":svg:feDiffuseLighting^:svg:|", ":svg:feDisplacementMap^:svg:|", ":svg:feDistantLight^:svg:|", ":svg:feDropShadow^:svg:|", ":svg:feFlood^:svg:|", ":svg:feFuncA^:svg:componentTransferFunction|", ":svg:feFuncB^:svg:componentTransferFunction|", ":svg:feFuncG^:svg:componentTransferFunction|", ":svg:feFuncR^:svg:componentTransferFunction|", ":svg:feGaussianBlur^:svg:|", ":svg:feImage^:svg:|", ":svg:feMerge^:svg:|", ":svg:feMergeNode^:svg:|", ":svg:feMorphology^:svg:|", ":svg:feOffset^:svg:|", ":svg:fePointLight^:svg:|", ":svg:feSpecularLighting^:svg:|", ":svg:feSpotLight^:svg:|", ":svg:feTile^:svg:|", ":svg:feTurbulence^:svg:|", ":svg:filter^:svg:|", ":svg:foreignObject^:svg:graphics|", ":svg:g^:svg:graphics|", ":svg:image^:svg:graphics|decoding", ":svg:line^:svg:geometry|", ":svg:linearGradient^:svg:gradient|", ":svg:mpath^:svg:|", ":svg:marker^:svg:|", ":svg:mask^:svg:|", ":svg:metadata^:svg:|", ":svg:path^:svg:geometry|", ":svg:pattern^:svg:|", ":svg:polygon^:svg:geometry|", ":svg:polyline^:svg:geometry|", ":svg:radialGradient^:svg:gradient|", ":svg:rect^:svg:geometry|", ":svg:svg^:svg:graphics|#currentScale,#zoomAndPan", ":svg:script^:svg:|type", ":svg:set^:svg:animation|", ":svg:stop^:svg:|", ":svg:style^:svg:|!disabled,media,title,type", ":svg:switch^:svg:graphics|", ":svg:symbol^:svg:|", ":svg:tspan^:svg:textPositioning|", ":svg:text^:svg:textPositioning|", ":svg:textPath^:svg:textContent|", ":svg:title^:svg:|", ":svg:use^:svg:graphics|", ":svg:view^:svg:|#zoomAndPan", "data^[HTMLElement]|value", "keygen^[HTMLElement]|!autofocus,challenge,!disabled,form,keytype,name", "menuitem^[HTMLElement]|type,label,icon,!disabled,!checked,radiogroup,!default", "summary^[HTMLElement]|", "time^[HTMLElement]|dateTime", ":svg:cursor^:svg:|", ":math:^[HTMLElement]|!autofocus,nonce,*abort,*animationend,*animationiteration,*animationstart,*auxclick,*beforeinput,*beforematch,*beforetoggle,*beforexrselect,*blur,*cancel,*canplay,*canplaythrough,*change,*click,*close,*contentvisibilityautostatechange,*contextlost,*contextmenu,*contextrestored,*copy,*cuechange,*cut,*dblclick,*drag,*dragend,*dragenter,*dragleave,*dragover,*dragstart,*drop,*durationchange,*emptied,*ended,*error,*focus,*formdata,*gotpointercapture,*input,*invalid,*keydown,*keypress,*keyup,*load,*loadeddata,*loadedmetadata,*loadstart,*lostpointercapture,*mousedown,*mouseenter,*mouseleave,*mousemove,*mouseout,*mouseover,*mouseup,*mousewheel,*paste,*pause,*play,*playing,*pointercancel,*pointerdown,*pointerenter,*pointerleave,*pointermove,*pointerout,*pointerover,*pointerrawupdate,*pointerup,*progress,*ratechange,*reset,*resize,*scroll,*scrollend,*securitypolicyviolation,*seeked,*seeking,*select,*selectionchange,*selectstart,*slotchange,*stalled,*submit,*suspend,*timeupdate,*toggle,*transitioncancel,*transitionend,*transitionrun,*transitionstart,*volumechange,*waiting,*webkitanimationend,*webkitanimationiteration,*webkitanimationstart,*webkittransitionend,*wheel,%style,#tabIndex", ":math:math^:math:|", ":math:maction^:math:|", ":math:menclose^:math:|", ":math:merror^:math:|", ":math:mfenced^:math:|", ":math:mfrac^:math:|", ":math:mi^:math:|", ":math:mmultiscripts^:math:|", ":math:mn^:math:|", ":math:mo^:math:|", ":math:mover^:math:|", ":math:mpadded^:math:|", ":math:mphantom^:math:|", ":math:mroot^:math:|", ":math:mrow^:math:|", ":math:ms^:math:|", ":math:mspace^:math:|", ":math:msqrt^:math:|", ":math:mstyle^:math:|", ":math:msub^:math:|", ":math:msubsup^:math:|", ":math:msup^:math:|", ":math:mtable^:math:|", ":math:mtd^:math:|", ":math:mtext^:math:|", ":math:mtr^:math:|", ":math:munder^:math:|", ":math:munderover^:math:|", ":math:semantics^:math:|"];
    fr = new Map(Object.entries({ class: "className", for: "htmlFor", formaction: "formAction", innerHtml: "innerHTML", readonly: "readOnly", tabindex: "tabIndex", "aria-activedescendant": "ariaActiveDescendantElement", "aria-atomic": "ariaAtomic", "aria-autocomplete": "ariaAutoComplete", "aria-busy": "ariaBusy", "aria-checked": "ariaChecked", "aria-colcount": "ariaColCount", "aria-colindex": "ariaColIndex", "aria-colindextext": "ariaColIndexText", "aria-colspan": "ariaColSpan", "aria-controls": "ariaControlsElements", "aria-current": "ariaCurrent", "aria-describedby": "ariaDescribedByElements", "aria-description": "ariaDescription", "aria-details": "ariaDetailsElements", "aria-disabled": "ariaDisabled", "aria-errormessage": "ariaErrorMessageElements", "aria-expanded": "ariaExpanded", "aria-flowto": "ariaFlowToElements", "aria-haspopup": "ariaHasPopup", "aria-hidden": "ariaHidden", "aria-invalid": "ariaInvalid", "aria-keyshortcuts": "ariaKeyShortcuts", "aria-label": "ariaLabel", "aria-labelledby": "ariaLabelledByElements", "aria-level": "ariaLevel", "aria-live": "ariaLive", "aria-modal": "ariaModal", "aria-multiline": "ariaMultiLine", "aria-multiselectable": "ariaMultiSelectable", "aria-orientation": "ariaOrientation", "aria-owns": "ariaOwnsElements", "aria-placeholder": "ariaPlaceholder", "aria-posinset": "ariaPosInSet", "aria-pressed": "ariaPressed", "aria-readonly": "ariaReadOnly", "aria-required": "ariaRequired", "aria-roledescription": "ariaRoleDescription", "aria-rowcount": "ariaRowCount", "aria-rowindex": "ariaRowIndex", "aria-rowindextext": "ariaRowIndexText", "aria-rowspan": "ariaRowSpan", "aria-selected": "ariaSelected", "aria-setsize": "ariaSetSize", "aria-sort": "ariaSort", "aria-valuemax": "ariaValueMax", "aria-valuemin": "ariaValueMin", "aria-valuenow": "ariaValueNow", "aria-valuetext": "ariaValueText" }));
    sa = Array.from(fr).reduce((t30, [e, n]) => (t30.set(e, n), t30), /* @__PURE__ */ new Map());
    ft = class extends En {
      _schema = /* @__PURE__ */ new Map();
      _eventSchema = /* @__PURE__ */ new Map();
      _allKnownEvents = null;
      constructor() {
        super(), na.forEach((e) => {
          let n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), [r, i] = e.split("|"), l = i.split(","), [c, f] = r.split("^");
          c.split(",").forEach((v) => {
            this._schema.set(v.toLowerCase(), n), this._eventSchema.set(v.toLowerCase(), s);
          });
          let d = f && this._schema.get(f.toLowerCase());
          if (d) {
            for (let [v, P] of d) n.set(v, P);
            for (let v of this._eventSchema.get(f.toLowerCase())) s.add(v);
          }
          l.forEach((v) => {
            if (v.length > 0) switch (v[0]) {
              case "*":
                s.add(v.substring(1));
                break;
              case "!":
                n.set(v.substring(1), Ko);
                break;
              case "#":
                n.set(v.substring(1), Zo);
                break;
              case "%":
                n.set(v.substring(1), ta);
                break;
              default:
                n.set(v, ea);
            }
          });
        });
      }
      hasProperty(e, n, s) {
        if (s.some((l) => l.name === es.name)) return true;
        let r = Ge(e);
        if (r.includes("-")) {
          if (ws(r) || Es(r)) return false;
          if (s.some((l) => l.name === Zn.name)) return true;
        }
        return (this._schema.get(r) || this._schema.get("unknown")).has(n);
      }
      hasElement(e, n) {
        if (n.some((r) => r.name === es.name)) return true;
        let s = Ge(e);
        return s.includes("-") && (ws(s) || Es(s) || n.some((r) => r.name === Zn.name)) ? true : this._schema.has(s);
      }
      securityContext(e, n, s) {
        s && (n = this.getMappedPropName(n));
        let [r, i] = gt(e, false);
        return zi(i, n, r);
      }
      getMappedPropName(e) {
        return fr.get(e) ?? e;
      }
      getDefaultComponentElementName() {
        return "ng-component";
      }
      validateProperty(e) {
        return e.toLowerCase().startsWith("on") ? { error: true, msg: `Binding to event property '${e}' is disallowed for security reasons, please use (${e.slice(2)})=...
If '${e}' is a directive input, make sure the directive is imported by the current module.` } : { error: false };
      }
      validateAttribute(e) {
        return e.toLowerCase().startsWith("on") ? { error: true, msg: `Binding to event attribute '${e}' is disallowed for security reasons, please use (${e.slice(2)})=...` } : { error: false };
      }
      allKnownElementNames() {
        return Array.from(this._schema.keys());
      }
      allKnownAttributesOfElement(e) {
        let n = Ge(e), s = this._schema.get(n) || this._schema.get("unknown");
        return Array.from(s.keys()).map((r) => sa.get(r) ?? r);
      }
      allKnownEventsOfElement(e) {
        let n = Ge(e);
        return Array.from(this._eventSchema.get(n) ?? []);
      }
      isKnownEventOfAnyElement(e) {
        return this._allKnownEvents ?? (this._allKnownEvents = new Set(Array.from(this._eventSchema.values()).flatMap((n) => Array.from(n)))), this._allKnownEvents.has(e.toLowerCase());
      }
      normalizeAnimationStyleProperty(e) {
        return Qi(e);
      }
      normalizeAnimationStyleValue(e, n, s) {
        let r = "", i = s.toString().trim(), l = null;
        if (ra(e) && s !== 0 && s !== "0") if (typeof s == "number") r = "px";
        else {
          let c = s.match(/^[+-]?[\d\.]+([a-z]*)$/);
          c && c[1].length == 0 && (l = `Please provide a CSS unit value for ${n}:${s}`);
        }
        return { error: l, value: i + r };
      }
    };
    Ml = new Se(new Ue());
    $l = [{ test: R(u.StyleMap), transform: dt }, { test: R(u.ClassMap), transform: dt }, { test: R(u.StyleProp) }, { test: R(u.ClassProp) }, { test: Re(u.Attribute, true) }, { test: Re(u.Property, true) }, { test: ia }, { test: Re(u.Attribute, false) }, { test: R(u.Control) }];
    Rl = [{ test: Re(u.DomProperty, true) }, { test: Re(u.DomProperty, false) }, { test: R(u.Attribute) }, { test: R(u.StyleMap), transform: dt }, { test: R(u.ClassMap), transform: dt }, { test: R(u.StyleProp) }, { test: R(u.ClassProp) }];
    Fl = /* @__PURE__ */ new Set([u.Listener, u.TwoWayListener, u.AnimationListener, u.StyleMap, u.ClassMap, u.StyleProp, u.ClassProp, u.Property, u.TwoWayProperty, u.DomProperty, u.Attribute, u.Animation, u.Control]);
    Ol = /* @__PURE__ */ new Map([["window", p.resolveWindow], ["document", p.resolveDocument], ["body", p.resolveBody]]);
    Vl = /* @__PURE__ */ new Map([[x.HTML, p.sanitizeHtml], [x.RESOURCE_URL, p.sanitizeResourceUrl], [x.SCRIPT, p.sanitizeScript], [x.STYLE, p.sanitizeStyle], [x.URL, p.sanitizeUrl], [x.ATTRIBUTE_NO_BINDING, p.validateAttribute]]);
    ql = /* @__PURE__ */ new Map([[x.HTML, p.trustConstantHtml], [x.RESOURCE_URL, p.trustConstantResourceUrl]]);
    (function(t30) {
      t30[t30.None = 0] = "None", t30[t30.ViewContextRead = 1] = "ViewContextRead", t30[t30.ViewContextWrite = 2] = "ViewContextWrite", t30[t30.SideEffectful = 4] = "SideEffectful";
    })(Ws || (Ws = {}));
    Ul = /* @__PURE__ */ new Map([[F.Property, O.Property], [F.TwoWay, O.TwoWayProperty], [F.Attribute, O.Attribute], [F.Class, O.ClassName], [F.Style, O.StyleProperty], [F.LegacyAnimation, O.LegacyAnimation], [F.Animation, O.Animation]]);
    (function(t30) {
      t30[t30.NG_CONTENT = 0] = "NG_CONTENT", t30[t30.STYLE = 1] = "STYLE", t30[t30.STYLESHEET = 2] = "STYLESHEET", t30[t30.SCRIPT = 3] = "SCRIPT", t30[t30.OTHER = 4] = "OTHER";
    })(js || (js = {}));
    (function(t30) {
      t30.IDLE = "idle", t30.TIMER = "timer", t30.INTERACTION = "interaction", t30.IMMEDIATE = "immediate", t30.HOVER = "hover", t30.VIEWPORT = "viewport", t30.NEVER = "never";
    })(zs || (zs = {}));
    dr = "%COMP%";
    Hl = `_nghost-${dr}`;
    Wl = `_ngcontent-${dr}`;
    (function(t30) {
      t30[t30.Selector = 0] = "Selector", t30[t30.HostDirective = 1] = "HostDirective";
    })(Gs || (Gs = {}));
    (function(t30) {
      t30[t30.Extract = 0] = "Extract", t30[t30.Merge = 1] = "Merge";
    })(Xs || (Xs = {}));
    jl = new Jt("22.2.5");
    (function(t30) {
      t30.DIAGNOSTIC = "D", t30.EXPRESSION_TYPE_IDENTIFIER = "T";
    })(Js || (Js = {}));
    (function(t30) {
      t30.DIRECTIVE = "DIR", t30.HOST_DIRECTIVE = "HOSTDIR", t30.COMPONENT_COMPLETION = "COMPCOMP", t30.EVENT_PARAMETER = "EP", t30.VARIABLE_AS_EXPRESSION = "VAE";
    })(Qs || (Qs = {}));
    (function(t30) {
      t30[t30.Error = 0] = "Error", t30[t30.Warning = 1] = "Warning";
    })(Ys || (Ys = {}));
    (function(t30) {
      t30[t30.UseEmitter = 0] = "UseEmitter", t30[t30.CopyClassNodes = 1] = "CopyClassNodes", t30[t30.FallbackToAny = 2] = "FallbackToAny";
    })(Ks || (Ks = {}));
    Zs = class t29 {
      static SINGLETON = new t29();
      static veWillInferAnyFor(e) {
        let n = t29.SINGLETON;
        return e instanceof lt ? e.visit(n) : e.receiver.visit(n);
      }
      visitUnary(e) {
        return e.expr.visit(this);
      }
      visitBinary(e) {
        return e.left.visit(this) || e.right.visit(this);
      }
      visitChain() {
        return false;
      }
      visitConditional(e) {
        return e.condition.visit(this) || e.trueExp.visit(this) || e.falseExp.visit(this);
      }
      visitCall() {
        return true;
      }
      visitSafeCall() {
        return false;
      }
      visitImplicitReceiver() {
        return false;
      }
      visitThisReceiver() {
        return false;
      }
      visitInterpolation(e) {
        return e.expressions.some((n) => n.visit(this));
      }
      visitKeyedRead() {
        return false;
      }
      visitLiteralArray() {
        return true;
      }
      visitLiteralMap() {
        return true;
      }
      visitLiteralPrimitive() {
        return false;
      }
      visitPipe() {
        return true;
      }
      visitPrefixNot(e) {
        return e.expression.visit(this);
      }
      visitTypeofExpression(e) {
        return e.expression.visit(this);
      }
      visitVoidExpression(e) {
        return e.expression.visit(this);
      }
      visitNonNullAssert(e) {
        return e.expression.visit(this);
      }
      visitPropertyRead() {
        return false;
      }
      visitSafePropertyRead() {
        return false;
      }
      visitSafeKeyedRead() {
        return false;
      }
      visitTemplateLiteral() {
        return false;
      }
      visitTemplateLiteralElement() {
        return false;
      }
      visitTaggedTemplateLiteral() {
        return false;
      }
      visitParenthesizedExpression(e) {
        return e.expression.visit(this);
      }
      visitRegularExpressionLiteral() {
        return false;
      }
      visitSpreadElement(e) {
        return e.expression.visit(this);
      }
      visitArrowFunction(e, n) {
        return false;
      }
    };
    oa = ["errors", "dirty", "disabled", "disabledReasons", "hidden", "invalid", "name", "pending", "readonly", "touched", "max", "maxLength", "min", "minLength", "pattern", "required"];
    zl = /* @__PURE__ */ new Set([...oa, "value", "checked"]);
    Gl = new ft();
    Xl = new ft();
    (function(t30) {
      t30[t30.Property = 0] = "Property", t30[t30.Method = 1] = "Method", t30[t30.Element = 2] = "Element", t30[t30.Template = 3] = "Template", t30[t30.Attribute = 4] = "Attribute", t30[t30.Reference = 5] = "Reference", t30[t30.Variable = 6] = "Variable", t30[t30.LetDeclaration = 7] = "LetDeclaration", t30[t30.Component = 8] = "Component", t30[t30.Directive = 9] = "Directive", t30[t30.Input = 10] = "Input", t30[t30.Output = 11] = "Output", t30[t30.Pipe = 12] = "Pipe";
    })(er || (er = {}));
    aa = "test.html";
    la = (t30) => Se.prototype._commentStart(t30);
    St = (t30) => (e) => {
      let n = gr(e);
      return Sr({ ...n, result: vr()[t30](e, n.sourceSpan, 0), comments: ca(e) });
    };
    yr = St("parseAction");
    wr = St("parseBinding");
    Er = St("parseSimpleBinding");
    xr = St("parseInterpolationExpression");
    Cr = (t30) => {
      let e = gr(t30);
      return Sr({ ...e, result: vr().parseTemplateBindings("", t30, e.sourceSpan, 0, 0), comments: [] });
    };
    yt = class {
      text;
      constructor(t30) {
        this.text = t30;
      }
      getCharacterIndex(t30, e) {
        return Gn(this.text, t30, e);
      }
      transformSpan(t30) {
        return ze(t30);
      }
      createNode(t30, e) {
        let n = t30.start, s = t30.end, r = t30.range;
        e && (Array.isArray(e) ? ([n, s] = e, r = e) : ({ start: n, end: s } = e.sourceSpan ?? e, r = [n, s]));
        r ? [n, s] = r : typeof n == "number" && typeof s == "number" && (r = [n, s]);
        if (!(typeof n == "number" && typeof s == "number" && r)) throw new Error("Missing location information");
        let i = { ...t30, start: n, end: s, range: r };
        switch (i.type) {
          case "NumericLiteral":
          case "StringLiteral":
          case "RegExpLiteral": {
            let l = this.text.slice(n, s), { value: c } = i;
            i.extra = { ...i.extra, raw: l, rawValue: c };
            break;
          }
        }
        return i;
      }
    };
    br = Object.defineProperty;
    Ar = (t30, e) => {
      let n = {};
      for (var s in t30) br(n, s, { get: t30[s], enumerable: true });
      return e || br(n, Symbol.toStringTag, { value: "Module" }), n;
    };
    Tr = (t30, e) => ({ type: "ArrayExpression", elements: e.transformChildren(t30.expressions) });
    ua = { id: null, generator: false, async: false, expression: true };
    kr = (t30, e) => ({ type: "ArrowFunctionExpression", params: t30.parameters.map((n) => e.createNode({ type: "Identifier", name: n.name }, n.sourceSpan)), body: e.transformChild(t30.body), ...ua });
    _r = (t30, e) => e.transformChild(t30.ast);
    pa = (t30) => t30 === "&&" || t30 === "||" || t30 === "??";
    Ir = (t30, e) => {
      let { operation: n } = t30, [s, r] = e.transformChildren([t30.left, t30.right]);
      return pa(n) ? { type: "LogicalExpression", operator: n, left: s, right: r } : _.isAssignmentOperation(n) ? { type: "AssignmentExpression", left: s, right: r, operator: n } : { left: s, right: r, type: "BinaryExpression", operator: n };
    };
    ha = { optional: false };
    fa = { optional: true };
    Nr = ({ optional: t30 }) => (e, n) => {
      let s = n.transformChildren(e.args), r = n.transformChild(e.receiver);
      return t30 || ke(r) ? { type: "OptionalCallExpression", callee: r, arguments: s, optional: t30 } : { type: "CallExpression", callee: r, arguments: s };
    };
    Dr = Nr(ha);
    Pr = Nr(fa);
    Lr = (t30, e) => ({ type: "NGChainedExpression", expressions: e.transformChildren(t30.expressions) });
    Br = (t30, e) => {
      let [n, s, r] = e.transformChildren([t30.condition, t30.trueExp, t30.falseExp]);
      return { type: "ConditionalExpression", test: n, consequent: s, alternate: r };
    };
    Mr = () => ({ type: "NGEmptyExpression" });
    $r = (t30, e) => {
      let { expressions: n } = t30;
      if (n.length !== 1) throw new Error("Unexpected 'Interpolation'");
      return e.transformChild(n[0]);
    };
    Rr = (t30) => {
      let { value: e } = t30;
      switch (typeof e) {
        case "boolean":
          return { type: "BooleanLiteral", value: e };
        case "number":
          return { type: "NumericLiteral", value: e };
        case "object":
          return { type: "NullLiteral" };
        case "string":
          return { type: "StringLiteral", value: e };
        case "undefined":
          return { type: "Identifier", name: "undefined" };
        default:
          throw new Error(`Unexpected 'LiteralPrimitive' value type ${typeof e}`);
      }
    };
    Fr = (t30) => ({ type: "RegExpLiteral", pattern: t30.body, flags: t30.flags ?? "" });
    da = { computed: true, optional: false };
    ma = { computed: true, optional: true };
    ga = { computed: false, optional: false };
    va = { computed: false, optional: true };
    wt = ({ computed: t30, optional: e }) => (n, s) => {
      let { receiver: r } = n, i;
      if (t30) {
        let { key: c } = n;
        i = s.transformChild(c);
      } else {
        let c = r instanceof me, { name: f, nameSpan: d } = n;
        if (i = s.create({ type: "Identifier", name: f }, d, c ? s.ancestors : []), c) return i;
      }
      let l = s.transformChild(r);
      return e || ke(l) ? { type: "OptionalMemberExpression", optional: e, property: i, object: l, computed: t30 } : { type: "MemberExpression", property: i, object: l, computed: t30 };
    };
    Or = wt(da);
    Vr = wt(ma);
    qr = wt(ga);
    Ur = wt(va);
    Hr = (t30, e) => ({ type: "TSNonNullExpression", expression: e.transformChild(t30.expression) });
    Wr = (t30, e) => {
      let { keys: n, values: s } = t30, r = (i, l = t30) => e.create(i, l, [t30, ...e.ancestors]);
      return { type: "ObjectExpression", properties: n.map((i, l) => {
        let c = s[l], f = [i.sourceSpan.start, c.sourceSpan.end];
        if (i.kind === "spread") return r({ type: "SpreadElement", argument: e.transformChild(c) }, f);
        let d = !!i.isShorthandInitialized;
        return r({ type: "ObjectProperty", key: r(i.quoted ? { type: "StringLiteral", value: i.key } : { type: "Identifier", name: i.key }, i.sourceSpan), value: e.transformChild(c), shorthand: d, computed: false, method: false }, f);
      }) };
    };
    jr = (t30, e) => e.transformChild(t30.expression);
    zr = (t30, e) => ({ type: "NGPipeExpression", left: e.transformChild(t30.exp), right: e.create({ type: "Identifier", name: t30.name }, t30.nameSpan), arguments: e.transformChildren(t30.args) });
    Gr = (t30, e) => ({ type: "SpreadElement", argument: e.transformChild(t30.expression) });
    Xr = (t30, e) => ({ type: "TaggedTemplateExpression", tag: e.transformChild(t30.tag), quasi: e.transformChild(t30.template) });
    Jr = (t30, e) => ({ type: "TemplateLiteral", quasis: e.transformChildren(t30.elements), expressions: e.transformChildren(t30.expressions) });
    Qr = (t30, e) => {
      let [n] = e.ancestors, { elements: s } = n, r = s.indexOf(t30), i = r === 0, l = r === s.length - 1, c = t30.sourceSpan.end - (l ? 1 : 0), f = t30.sourceSpan.start + (i ? 1 : 0), d = e.text.slice(f, c);
      return { type: "TemplateElement", value: { cooked: t30.text, raw: d }, tail: l, range: [f, c] };
    };
    Yr = () => ({ type: "ThisExpression" });
    kn = (t30) => (e, n) => ({ type: "UnaryExpression", prefix: true, operator: t30, argument: n.transformChild(e.expression) });
    Kr = kn("!");
    Zr = kn("typeof");
    ei = kn("void");
    ti = (t30, e) => ({ type: "UnaryExpression", prefix: true, argument: e.transformChild(t30.expr), operator: t30.operator });
    Sa = (t30) => {
      throw new Error(`Unexpected node type '${t30.constructor.name}'`);
    };
    ni = Sa;
    si = Ar({ visitASTWithSource: () => _r, visitArrowFunction: () => kr, visitBinary: () => Ir, visitCall: () => Dr, visitChain: () => Lr, visitConditional: () => Br, visitEmptyExpr: () => Mr, visitImplicitReceiver: () => ni, visitInterpolation: () => $r, visitKeyedRead: () => Or, visitLiteralArray: () => Tr, visitLiteralMap: () => Wr, visitLiteralPrimitive: () => Rr, visitNonNullAssert: () => Hr, visitParenthesizedExpression: () => jr, visitPipe: () => zr, visitPrefixNot: () => Kr, visitPropertyRead: () => qr, visitRegularExpressionLiteral: () => Fr, visitSafeCall: () => Pr, visitSafeKeyedRead: () => Vr, visitSafePropertyRead: () => Ur, visitSpreadElement: () => Gr, visitTaggedTemplateLiteral: () => Xr, visitTemplateLiteral: () => Jr, visitTemplateLiteralElement: () => Qr, visitThisReceiver: () => Yr, visitTypeofExpression: () => Zr, visitUnary: () => ti, visitVoidExpression: () => ei });
    ri = si;
    Et = class _n extends yt {
      node;
      ancestors;
      constructor({ node: e, text: n, ancestors: s = [] }) {
        super(n), this.node = e, this.ancestors = s;
      }
      create(e, n, s = this.ancestors) {
        return s[0] instanceof Ve && (e.extra = { ...e.extra, parenthesized: true }), super.createNode(e, e.range ?? n ?? this.node);
      }
      transformChild(e) {
        return new _n({ node: e, ancestors: [this.node, ...this.ancestors], text: this.text }).transform();
      }
      transformChildren(e) {
        return e.map((n) => this.transformChild(n));
      }
      transform() {
        let { node: e } = this, n = e.visit(ri, this);
        return this.create(n, this.node);
      }
      static transform(e, n) {
        return new _n({ node: e, text: n, ancestors: [] }).transform();
      }
    };
    ii = class extends Et {
      constructor(t30) {
        super({ node: t30, text: t30.source });
      }
    };
    oi = (t30, e) => Et.transform(t30, e);
    ai = (t30) => new ii(t30).transform();
    we = (t30, e) => (n, s, ...r) => n | 1 && s == null ? void 0 : (e.call(s) ?? s[t30]).apply(s, r);
    wa = we("at", function() {
      if (Array.isArray(this) || typeof this == "string") return ya;
    });
    xt = wa;
    Ea = (xe = class extends yt {
      constructor(n, s) {
        super(s);
        je(this, S);
        je(this, Ee);
        je(this, ce);
        It(this, Ee, n), It(this, ce, s);
        for (let r of n) w(this, S, pi).call(this, r);
      }
      get expressions() {
        return w(this, S, fi).call(this);
      }
    }, Ee = /* @__PURE__ */ new WeakMap(), ce = /* @__PURE__ */ new WeakMap(), S = /* @__PURE__ */ new WeakSet(), ui = function() {
      return Q(this, Ee)[0].key;
    }, D = function(n, s) {
      return jn(xe.prototype, this, "createNode").call(this, n, s);
    }, In = function(n) {
      return oi(n, this.text);
    }, Nn = function(n) {
      return Xn(n.slice(Q(this, S, ui).source.length));
    }, Dn = function(n) {
      let s = Q(this, ce);
      if (s[n.start] !== '"' && s[n.start] !== "'") return;
      let r = s[n.start], i = false;
      for (let l = n.start + 1; l < s.length; l++) switch (s[l]) {
        case r:
          if (!i) {
            n.end = l + 1;
            return;
          }
        default:
          i = false;
          break;
        case "\\":
          i = !i;
          break;
      }
    }, pi = function(n) {
      w(this, S, Dn).call(this, n.key.span), ci(n) && n.value && w(this, S, Dn).call(this, n.value.span);
    }, hi = function(n) {
      if (!n.value || n.value.source) return n.value;
      let s = this.getCharacterIndex(/\S/, n.sourceSpan.start);
      return { source: "$implicit", span: { start: s, end: s } };
    }, fi = function() {
      let n = Q(this, Ee), [s] = n, r = Q(this, ce).slice(s.sourceSpan.start, s.sourceSpan.end).trim().length === 0 ? n.slice(1) : n, i = [], l = null;
      for (let [c, f] of r.entries()) {
        if (l && li(l) && ci(f) && f.value && f.value.source === l.key.source) {
          let d = w(this, S, D).call(this, { type: "NGMicrosyntaxKey", name: f.key.source }, f.key.span), v = (A, N) => ({ ...A, ...this.transformSpan({ start: A.start, end: N }) }), P = (A) => ({ ...v(A, d.end), alias: d }), k = i.pop();
          if (k.type === "NGMicrosyntaxExpression") i.push(P(k));
          else if (k.type === "NGMicrosyntaxKeyedExpression") {
            let A = P(k.expression);
            i.push(v({ ...k, expression: A }, A.end));
          } else throw new Error(`Unexpected type ${k.type}`);
        } else i.push(w(this, S, di).call(this, f, c));
        l = f;
      }
      return w(this, S, D).call(this, { type: "NGMicrosyntax", body: i }, i.length === 0 ? n[0].sourceSpan : { start: i[0].start, end: xt(0, i, -1).end });
    }, di = function(n, s) {
      if (li(n)) {
        let { key: r, value: i } = n;
        return i ? s === 0 ? w(this, S, D).call(this, { type: "NGMicrosyntaxExpression", expression: w(this, S, In).call(this, i.ast), alias: null }, i) : w(this, S, D).call(this, { type: "NGMicrosyntaxKeyedExpression", key: w(this, S, D).call(this, { type: "NGMicrosyntaxKey", name: w(this, S, Nn).call(this, r.source) }, r.span), expression: w(this, S, D).call(this, { type: "NGMicrosyntaxExpression", expression: w(this, S, In).call(this, i.ast), alias: null }, i) }, [r.span.start, i.sourceSpan.end]) : w(this, S, D).call(this, { type: "NGMicrosyntaxKey", name: w(this, S, Nn).call(this, r.source) }, r.span);
      } else {
        let { key: r, sourceSpan: i } = n;
        if (/^let\s$/.test(Q(this, ce).slice(i.start, i.start + 4))) {
          let { value: l } = n;
          return w(this, S, D).call(this, { type: "NGMicrosyntaxLet", key: w(this, S, D).call(this, { type: "NGMicrosyntaxKey", name: r.source }, r.span), value: l ? w(this, S, D).call(this, { type: "NGMicrosyntaxKey", name: l.source }, l.span) : null }, [i.start, l ? l.span.end : r.span.end]);
        } else {
          let l = w(this, S, hi).call(this, n);
          return w(this, S, D).call(this, { type: "NGMicrosyntaxAs", key: w(this, S, D).call(this, { type: "NGMicrosyntaxKey", name: l.source }, l.span), alias: w(this, S, D).call(this, { type: "NGMicrosyntaxKey", name: r.source }, r.span) }, [l.span.start, r.span.end]);
        }
      }
    }, xe);
    Ct = (t30) => (e) => {
      let { result: n, comments: s } = t30(e);
      return Object.assign(ai(n), { comments: s });
    };
    bt = Ct(yr);
    Pn = Ct(wr);
    xa = Ct(Er);
    Ln = Ct(xr);
    Bn = (t30) => mi(Cr(t30).result.templateBindings, t30);
    gi = Ca;
    Tu = g(["ClassDeclaration", "StructDeclaration", "FunctionDeclaration", "TSDeclareFunction", "TSInterfaceDeclaration", "TSEnumDeclaration", "ComponentDeclaration", "HookDeclaration", "EnumDeclaration", "DeclareFunction", "DeclareClass", "DeclareComponent", "DeclareHook"]);
    ba = g(["ClassDeclaration", "StructDeclaration", "FunctionDeclaration", "TSInterfaceDeclaration", "TSEnumDeclaration", "TSModuleDeclaration", "ComponentDeclaration", "HookDeclaration", "EnumDeclaration", "InterfaceDeclaration", "DeclareClass", "DeclareEnum", "DeclareInterface"]);
    vi = (t30) => t30.declaration && ba(t30.declaration);
    Iu = g(["TSAsExpression", "TSSatisfiesExpression", "AsExpression", "AsConstExpression", "SatisfiesExpression"]);
    Nu = g(["SatisfiesExpression", "TSSatisfiesExpression"]);
    Du = g(["TSUnionType", "UnionTypeAnnotation"]);
    Pu = g(["TSIntersectionType", "IntersectionTypeAnnotation"]);
    Lu = g(["TupleTypeAnnotation", "TSTupleType"]);
    Bu = g(["TSConditionalType", "ConditionalTypeAnnotation"]);
    Mu = g(["TSTemplateLiteralType", "TemplateLiteralTypeAnnotation"]);
    $u = g(["TSImportType", "ImportType"]);
    Ru = g(["TSExternalModuleReference", "ExternalModuleReference"]);
    Fu = g(["TSTypeAliasDeclaration", "TypeAlias"]);
    Ou = g(["ReturnStatement", "ThrowStatement"]);
    Vu = g(["ReturnStatement", "ThrowStatement", "YieldExpression", "UnaryExpression"]);
    Si = g(["ExportDefaultDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration", "DeclareExportDeclaration", "DeclareExportAllDeclaration"]);
    qu = g(["TSExportAssignment", "ExportAssignment"]);
    Uu = g(["AbstractMethodDefinition", "TSAbstractMethodDefinition"]);
    Hu = g(["AbstractPropertyDefinition", "TSAbstractPropertyDefinition"]);
    Mn = ["ClassProperty", "PropertyDefinition", "ClassPrivateProperty", "ClassAccessorProperty", "AccessorProperty", "AbstractPropertyDefinition", "TSAbstractPropertyDefinition", "TSAbstractAccessorProperty"];
    Wu = g(Mn);
    ju = g(["TSParameterProperty", "ParameterProperty"]);
    zu = g(["TSNonNullExpression", "NonNullExpression"]);
    Gu = g(["ArrayExpression"]);
    Xu = g(["ObjectExpression"]);
    Ju = g(["Literal", "BooleanLiteral", "BigIntLiteral", "DirectiveLiteral", "NullLiteral", "NumericLiteral", "RegExpLiteral", "StringLiteral"]);
    Qu = g(["ObjectTypeAnnotation", "TSTypeLiteral", "TSMappedType"]);
    Yu = g(["FunctionExpression", "ArrowFunctionExpression"]);
    Ku = g(["JSXElement", "JSXFragment"]);
    Zu = g(["BinaryExpression", "LogicalExpression", "NGPipeExpression"]);
    ep = g(["CallExpression", "OptionalCallExpression"]);
    tp = g(["MemberExpression", "OptionalMemberExpression"]);
    np = g(["CallExpression", "OptionalCallExpression", "NewExpression"]);
    sp = g(["CallExpression", "OptionalCallExpression", "NewExpression", "ImportExpression"]);
    rp = g(["ChainExpression", "TSNonNullExpression", "NonNullExpression"]);
    ip = g(["TSArrayType", "ArrayTypeAnnotation"]);
    op = g(["TSTypeParameterInstantiation", "TypeParameterInstantiation"]);
    ap = g(["TSTypeAnnotation", "TypeAnnotation"]);
    lp = g(["TSModuleDeclaration", "DeclareModule", "DeclareNamespace"]);
    cp = g(["TSConstructorType", "ConstructorTypeAnnotation"]);
    up = g(["ClassDeclaration", "ClassExpression"]);
    pp = g(["ImportNamespaceSpecifier", "ExportNamespaceSpecifier"]);
    hp = g(["TSEnumDeclaration", "EnumDeclaration", "DeclareEnum"]);
    fp = g(["TSEnumBody", "EnumBody"]);
    Aa = 5;
    Ta = 8;
    ka = 8;
    yi = (t30) => (e) => e.label ? b(e.label) : C(e) + t30;
    _a = (t30) => t30.__contentEnd ?? Ce(t30);
    wi = ["ExpressionStatement", "Directive", "ImportDeclaration", "ExportDefaultDeclaration", "ExportNamedDeclaration", "ExportAllDeclaration", "ReturnStatement", "ThrowStatement", "DoWhileStatement", ...Mn];
    Ia = g(wi);
    Na = new Map([["BreakStatement", yi(Aa)], ["ContinueStatement", yi(Ta)], ["DebuggerStatement", (t30) => C(t30) + ka], ["VariableDeclaration", (t30) => b(xt(0, t30.declarations, -1))], ...wi.map((t30) => [t30, _a])]);
    $n = (t30) => Ia(t30) && !(Si(t30) && vi(t30));
    Da = Array.prototype.findLast ?? function(t30) {
      for (let e = this.length - 1; e >= 0; e--) {
        let n = this[e];
        if (t30(n, e, this)) return n;
      }
    };
    Pa = we("findLast", function() {
      if (Array.isArray(this)) return Da;
    });
    Ei = Pa;
    At = /* @__PURE__ */ Symbol.for("comments");
    be = g(["Block", "CommentBlock", "MultiLine"]);
    xi = g(["Line", "CommentLine", "SingleLine", "HashbangComment", "HTMLOpen", "HTMLClose", "Hashbang", "InterpreterDirective"]);
    La = /* @__PURE__ */ new WeakMap();
    Ba = String.prototype.replaceAll ?? function(t30, e) {
      return t30.global ? this.replace(t30, e) : this.split(t30).join(e);
    };
    Ma = we("replaceAll", function() {
      if (typeof this == "string") return Ba;
    });
    bi = Ma;
    Ai = $a;
    Fa = /* @__PURE__ */ new WeakMap();
    ki = /* @__PURE__ */ new WeakMap();
    Ni = qa;
    He = null;
    Ua = 10;
    for (let t30 = 0; t30 <= Ua; t30++) We();
    Di = Ha;
    a = [["elements"], ["left", "right"], ["value"], ["directives", "body"], ["label"], ["callee", "typeArguments", "arguments"], ["test", "consequent", "alternate"], ["body", "test"], ["expression"], ["left", "right", "body"], ["id", "typeParameters", "params", "predicate", "returnType", "body"], ["object", "property"], ["properties"], ["decorators", "key", "typeParameters", "params", "returnType", "body"], ["decorators", "key", "value"], ["argument"], ["expressions"], ["id", "init"], ["body"], ["decorators", "id", "typeParameters", "superClass", "superTypeArguments", "mixins", "implements", "body"], ["declaration", "specifiers", "source", "attributes"], ["decorators", "variance", "key", "typeAnnotation", "value"], ["id"], ["key", "value"], ["elementType"], ["id", "typeArguments"], ["id", "typeParameters", "extends", "body"], ["id", "body"], ["typeAnnotation"], ["id", "typeParameters", "right"], ["name", "typeAnnotation"], ["types"], ["qualification", "id"], ["elementTypes"], ["expression", "typeAnnotation"], ["params"], ["members"], ["objectType", "indexType"], ["decorators", "key", "typeAnnotation", "value"], ["id", "typeParameters", "params", "returnType", "body"], ["key", "typeParameters", "params", "returnType"], ["typeParameters", "params", "returnType"], ["parameterName", "typeAnnotation"], ["checkType", "extendsType", "trueType", "falseType"], ["typeParameter"], ["quasis", "types"], ["literal"], ["expression", "typeArguments"], ["id", "moduleReference"], ["decorators", "key", "typeAnnotation"], ["params", "returnType", "rest", "typeParameters"], ["argument", "cases"], ["pattern", "body", "guard"], ["properties", "rest"], ["node"]];
    Pi = { ArrayExpression: a[0], AssignmentExpression: a[1], BinaryExpression: a[1], InterpreterDirective: [], Directive: a[2], DirectiveLiteral: [], BlockStatement: a[3], BreakStatement: a[4], CallExpression: a[5], CatchClause: ["param", "body"], ConditionalExpression: a[6], ContinueStatement: a[4], DebuggerStatement: [], DoWhileStatement: a[7], EmptyStatement: [], ExpressionStatement: a[8], File: ["program"], ForInStatement: a[9], ForStatement: ["init", "test", "update", "body"], FunctionDeclaration: a[10], FunctionExpression: a[10], Identifier: ["typeAnnotation", "decorators"], IfStatement: a[6], LabeledStatement: ["label", "body"], StringLiteral: [], NumericLiteral: [], NullLiteral: [], BooleanLiteral: [], RegExpLiteral: [], LogicalExpression: a[1], MemberExpression: a[11], NewExpression: a[5], Program: a[3], ObjectExpression: a[12], ObjectMethod: a[13], ObjectProperty: a[14], RestElement: ["argument", "typeAnnotation", "decorators"], ReturnStatement: a[15], SequenceExpression: a[16], ParenthesizedExpression: a[8], SwitchCase: ["test", "consequent"], SwitchStatement: ["discriminant", "cases"], ThisExpression: [], ThrowStatement: a[15], TryStatement: ["block", "handler", "finalizer"], UnaryExpression: a[15], UpdateExpression: a[15], VariableDeclaration: ["declarations"], VariableDeclarator: a[17], WhileStatement: a[7], WithStatement: ["object", "body"], AssignmentPattern: ["left", "right", "decorators", "typeAnnotation"], ArrayPattern: ["elements", "typeAnnotation", "decorators"], ArrowFunctionExpression: ["typeParameters", "params", "predicate", "returnType", "body"], ClassBody: a[18], ClassExpression: a[19], ClassDeclaration: a[19], ExportAllDeclaration: ["source", "attributes", "exported"], ExportDefaultDeclaration: ["declaration"], ExportNamedDeclaration: a[20], ExportSpecifier: ["local", "exported"], ForOfStatement: a[9], ImportDeclaration: ["specifiers", "source", "attributes"], ImportDefaultSpecifier: ["local"], ImportNamespaceSpecifier: ["exportsFilter", "local"], ImportSpecifier: ["imported", "local"], MetaProperty: ["meta", "property"], ClassMethod: a[13], ObjectPattern: ["decorators", "properties", "typeAnnotation"], SpreadElement: a[15], Super: [], TaggedTemplateExpression: ["tag", "typeArguments", "quasi"], TemplateElement: [], TemplateLiteral: ["quasis", "expressions"], YieldExpression: a[15], AwaitExpression: a[15], ImportExpression: ["source", "options"], BigIntLiteral: [], ExportNamespaceSpecifier: ["exportsFilter", "exported"], OptionalMemberExpression: a[11], OptionalCallExpression: a[5], ClassProperty: a[21], ClassPrivateProperty: a[21], ClassPrivateMethod: a[13], PrivateName: a[22], StaticBlock: a[18], ImportAttribute: a[23], AnyTypeAnnotation: [], ArrayTypeAnnotation: a[24], BooleanTypeAnnotation: [], BooleanLiteralTypeAnnotation: [], NullLiteralTypeAnnotation: [], ClassImplements: a[25], DeclareClass: ["id", "typeParameters", "extends", "mixins", "implements", "body"], DeclareFunction: ["id", "predicate", "typeAnnotation"], DeclareInterface: a[26], DeclareModule: a[27], DeclareModuleExports: a[28], DeclareTypeAlias: a[29], DeclareOpaqueType: ["id", "typeParameters", "supertype", "lowerBound", "upperBound"], DeclareVariable: ["id", "declarations"], DeclareExportDeclaration: a[20], DeclareExportAllDeclaration: ["source", "attributes"], DeclaredPredicate: a[2], ExistsTypeAnnotation: [], FunctionTypeAnnotation: ["typeParameters", "this", "params", "rest", "returnType"], FunctionTypeParam: a[30], GenericTypeAnnotation: a[25], InferredPredicate: [], InterfaceExtends: a[25], InterfaceDeclaration: a[26], InterfaceTypeAnnotation: ["extends", "body"], IntersectionTypeAnnotation: a[31], MixedTypeAnnotation: [], EmptyTypeAnnotation: [], NullableTypeAnnotation: a[28], NumberLiteralTypeAnnotation: [], BigIntLiteralTypeAnnotation: [], NumberTypeAnnotation: [], ObjectTypeAnnotation: ["properties", "indexers", "callProperties", "internalSlots"], ObjectTypeInternalSlot: ["id", "value"], ObjectTypeCallProperty: a[2], ObjectTypeIndexer: ["variance", "id", "key", "value"], ObjectTypeProperty: ["key", "value", "variance", "init"], ObjectTypeSpreadProperty: a[15], OpaqueType: ["id", "typeParameters", "supertype", "impltype", "lowerBound", "upperBound"], QualifiedTypeIdentifier: a[32], StringLiteralTypeAnnotation: [], StringTypeAnnotation: [], SymbolTypeAnnotation: [], ThisTypeAnnotation: [], TupleTypeAnnotation: a[33], TypeofTypeAnnotation: ["argument", "typeArguments"], TypeAlias: a[29], TypeAnnotation: a[28], TypeCastExpression: a[34], TypeParameter: ["bound", "default", "variance"], TypeParameterDeclaration: a[35], TypeParameterInstantiation: a[35], UnionTypeAnnotation: a[31], Variance: [], VoidTypeAnnotation: [], EnumDeclaration: a[27], EnumBooleanBody: a[36], EnumNumberBody: a[36], EnumStringBody: a[36], EnumSymbolBody: a[36], EnumBooleanMember: a[17], EnumNumberMember: a[17], EnumStringMember: a[17], EnumDefaultedMember: a[22], IndexedAccessType: a[37], OptionalIndexedAccessType: a[37], JSXAttribute: ["name", "value"], JSXClosingElement: ["name"], JSXElement: ["openingElement", "children", "closingElement"], JSXEmptyExpression: [], JSXExpressionContainer: a[8], JSXSpreadChild: a[8], JSXIdentifier: [], JSXMemberExpression: a[11], JSXNamespacedName: ["namespace", "name"], JSXOpeningElement: ["name", "typeArguments", "attributes"], JSXSpreadAttribute: a[15], JSXText: [], JSXFragment: ["openingFragment", "children", "closingFragment"], JSXOpeningFragment: [], JSXClosingFragment: [], Placeholder: [], V8IntrinsicIdentifier: [], ArgumentPlaceholder: [], BindExpression: ["object", "callee"], ClassAccessorProperty: a[38], Decorator: a[8], DoExpression: a[18], ExportDefaultSpecifier: ["exported"], ModuleExpression: a[18], TopicReference: [], VoidPattern: [], StructDeclaration: ["id", "superClass", "body"], StructBody: a[18], TSParameterProperty: ["decorators", "parameter"], TSDeclareFunction: a[39], TSDeclareMethod: a[40], TSQualifiedName: a[1], TSCallSignatureDeclaration: a[41], TSConstructSignatureDeclaration: a[41], TSPropertySignature: ["key", "typeAnnotation"], TSMethodSignature: a[40], TSIndexSignature: ["parameters", "typeAnnotation"], TSAnyKeyword: [], TSBooleanKeyword: [], TSBigIntKeyword: [], TSIntrinsicKeyword: [], TSNeverKeyword: [], TSNullKeyword: [], TSNumberKeyword: [], TSObjectKeyword: [], TSStringKeyword: [], TSSymbolKeyword: [], TSUndefinedKeyword: [], TSUnknownKeyword: [], TSVoidKeyword: [], TSThisType: [], TSFunctionType: a[41], TSConstructorType: a[41], TSTypeReference: ["typeName", "typeArguments"], TSTypePredicate: a[42], TSTypeQuery: ["exprName", "typeArguments"], TSTypeLiteral: a[36], TSArrayType: a[24], TSTupleType: a[33], TSOptionalType: a[28], TSRestType: a[28], TSNamedTupleMember: ["label", "elementType"], TSUnionType: a[31], TSIntersectionType: a[31], TSConditionalType: a[43], TSInferType: a[44], TSParenthesizedType: a[28], TSTypeOperator: a[28], TSIndexedAccessType: a[37], TSMappedType: ["key", "constraint", "nameType", "typeAnnotation"], TSTemplateLiteralType: a[45], TSLiteralType: a[46], TSClassImplements: a[47], TSInterfaceHeritage: a[47], TSInterfaceDeclaration: a[26], TSInterfaceBody: a[18], TSTypeAliasDeclaration: ["id", "typeParameters", "typeAnnotation"], TSInstantiationExpression: a[47], TSAsExpression: a[34], TSSatisfiesExpression: a[34], TSTypeAssertion: a[34], TSEnumBody: a[36], TSEnumDeclaration: a[27], TSEnumMember: ["id", "initializer"], TSModuleDeclaration: a[27], TSModuleBlock: a[18], TSImportType: ["source", "options", "qualifier", "typeArguments"], TSImportEqualsDeclaration: a[48], TSExternalModuleReference: a[8], TSNonNullExpression: a[8], TSExportAssignment: a[8], TSNamespaceExportDeclaration: a[22], TSTypeAnnotation: a[28], TSTypeParameterInstantiation: a[35], TSTypeParameterDeclaration: a[35], TSTypeParameter: ["name", "constraint", "default"], ChainExpression: a[8], Literal: [], MethodDefinition: a[14], PrivateIdentifier: [], Property: a[23], PropertyDefinition: a[21], AccessorProperty: a[38], TSAbstractAccessorProperty: a[49], TSAbstractKeyword: [], TSAbstractMethodDefinition: a[23], TSAbstractPropertyDefinition: a[49], TSAsyncKeyword: [], TSDeclareKeyword: [], TSEmptyBodyFunctionExpression: ["id", "typeParameters", "params", "returnType"], TSExportKeyword: [], TSPrivateKeyword: [], TSProtectedKeyword: [], TSPublicKeyword: [], TSReadonlyKeyword: [], TSStaticKeyword: [], AbstractMethodDefinition: a[23], AbstractPropertyDefinition: ["key", "value", "typeAnnotation", "variance"], AsConstExpression: a[8], AsExpression: a[34], BigIntTypeAnnotation: [], ComponentDeclaration: ["id", "params", "body", "typeParameters", "rendersType"], ComponentParameter: ["name", "local"], ComponentTypeAnnotation: ["params", "rest", "typeParameters", "rendersType"], ComponentTypeParameter: a[30], ConditionalTypeAnnotation: a[43], ConstructorTypeAnnotation: a[50], DeclareClassExtendsCall: ["callee", "argument"], DeclareComponent: ["id", "params", "rest", "typeParameters", "rendersType"], DeclareEnum: a[27], DeclareHook: a[22], DeclareNamespace: a[27], EnumBigIntMember: a[17], EnumBody: a[36], ExportAssignment: a[8], ExternalModuleReference: a[8], HookDeclaration: a[39], HookTypeAnnotation: a[50], ImportEqualsDeclaration: a[48], ImportType: ["source"], InferTypeAnnotation: a[44], KeyofTypeAnnotation: a[15], MatchArrayPattern: ["elements", "rest"], MatchAsPattern: ["pattern", "target"], MatchBindingPattern: a[22], MatchExpression: a[51], MatchExpressionCase: a[52], MatchIdentifierPattern: a[22], MatchInstanceObjectPattern: a[53], MatchInstancePattern: ["targetConstructor", "properties"], MatchLiteralPattern: a[46], MatchMemberPattern: ["base", "property"], MatchObjectPattern: a[53], MatchObjectPatternProperty: ["key", "pattern"], MatchOrPattern: ["patterns"], MatchRestPattern: a[15], MatchStatement: a[51], MatchStatementCase: a[52], MatchUnaryPattern: a[15], MatchWildcardPattern: [], NamespaceExportDeclaration: a[22], NeverTypeAnnotation: [], NonNullExpression: a[8], ObjectTypeMappedTypeProperty: ["keyTparam", "propType", "sourceType", "nameType", "variance"], ObjectTypePrivateField: ["key"], ParameterProperty: a[21], QualifiedTypeofIdentifier: a[32], RecordDeclaration: ["id", "typeParameters", "implements", "body"], RecordDeclarationBody: a[0], RecordDeclarationImplements: a[25], RecordDeclarationProperty: ["key", "typeAnnotation", "defaultValue"], RecordDeclarationStaticProperty: ["key", "typeAnnotation", "value"], RecordExpression: ["recordConstructor", "typeArguments", "properties"], RecordExpressionProperties: a[12], SatisfiesExpression: a[34], TemplateLiteralTypeAnnotation: a[45], TupleTypeElement: a[24], TupleTypeLabeledElement: ["label", "elementType", "variance"], TupleTypeSpreadElement: ["label", "typeAnnotation"], TypeOperator: a[28], TypePredicate: a[42], UndefinedTypeAnnotation: [], UnknownTypeAnnotation: [], NGChainedExpression: a[16], NGEmptyExpression: [], NGPipeExpression: ["left", "right", "arguments"], NGMicrosyntax: a[18], NGMicrosyntaxAs: ["key", "alias"], NGMicrosyntaxExpression: ["expression", "alias"], NGMicrosyntaxKey: [], NGMicrosyntaxKeyedExpression: ["key", "expression"], NGMicrosyntaxLet: a[23], NGRoot: a[54], JsExpressionRoot: a[54], JsonRoot: a[54], TSJSDocAllType: [], TSJSDocUnknownType: [], TSJSDocNullableType: a[28], TSJSDocNonNullableType: a[28], EnumBigIntBody: a[36] };
    Wa = Di(Pi);
    Li = Wa;
    Bi = Tt;
    yh = g(["RegExpLiteral", "BigIntLiteral", "NumericLiteral", "StringLiteral", "DirectiveLiteral", "Literal", "JSXText", "TemplateElement", "StringLiteralTypeAnnotation", "NumberLiteralTypeAnnotation", "BigIntLiteralTypeAnnotation"]);
    $i = ja;
    Ri = Ga;
    Ja = kt(bt);
    Qa = kt(Pn);
    Ya = kt(Ln);
    Ka = kt(Bn);
  }
});
init_angular();
export {
  Fi as default,
  Vn as parsers
};
