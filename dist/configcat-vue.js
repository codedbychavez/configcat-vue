import { defineComponent as Zn, ref as ei, inject as ti, onBeforeMount as ni, watch as ii, onUnmounted as si, renderSlot as Qe } from "vue";
const st = "0123456789abcdef";
class ve {
  constructor() {
    this.callbacks = [];
  }
  get aborted() {
    return !this.callbacks;
  }
  abort() {
    if (!this.aborted) {
      const e = this.callbacks;
      this.callbacks = void 0;
      for (const t of e)
        t();
    }
  }
  registerCallback(e) {
    return this.aborted ? (e(), () => {
    }) : (this.callbacks.push(e), () => {
      const t = this.callbacks;
      let i;
      t && (i = t.indexOf(e)) >= 0 && t.splice(i, 1);
    });
  }
}
function ke(n, e) {
  let t;
  return new Promise((i) => {
    const s = e?.registerCallback(() => {
      clearTimeout(t), i(!1);
    });
    t = setTimeout(() => {
      s?.(), i(!0);
    }, n);
  });
}
const Ht = typeof performance < "u" && _(performance?.now) ? () => performance.now() : () => (/* @__PURE__ */ new Date()).getTime(), un = typeof crypto < "u" && _(crypto == null ? void 0 : crypto.randomUUID) ? () => crypto.randomUUID() : () => {
  const n = new Array(36);
  for (let e = 0; e < n.length; e++) {
    let t;
    n[e] = e === 8 || e === 13 || e === 18 || e === 23 ? 45 : e === 14 ? 52 : (t = Math.random() * 16 | 0, st.charCodeAt(e === 19 ? t & 3 | 8 : t));
  }
  return String.fromCharCode(...n);
};
function fn(n) {
  return new ri(n);
}
const ri = typeof WeakRef == "function" ? WeakRef : oi();
function oi() {
  const n = function(e) {
    this.target = e;
  };
  return n.prototype.deref = function() {
    return this.target;
  }, n.isFallback = !0, n;
}
function U(n) {
  try {
    return typeof n == "symbol" ? "[symbol]" : typeof n == "object" && n !== null && !_(n.toString) ? Object.prototype.toString.call(n) : String(n);
  } catch {
    return "[unknown]";
  }
}
function Et(n, e, t) {
  for (let i = t == null ? 0 : Math.max(t, 0); i < n.length; i++) {
    const s = n.charCodeAt(i);
    for (let r = 0; r < e.length; r++)
      if (e.charCodeAt(r) === s)
        return i;
  }
  return -1;
}
function Ce(n, e) {
  return n.lastIndexOf(e, 0) >= 0;
}
function hn(n, e) {
  return n.indexOf(e, n.length - e.length) >= 0;
}
function J(n, e = !1) {
  return n instanceof Error ? t(n, "") : U(n);
  function t(i, s, r) {
    const o = i.toString();
    let a = (s && s.substring(4) + "--> ") + o;
    if (e && i.stack) {
      let l = i.stack.trim();
      Ce(l, o) && (l = l.substring(o.length).trim()), a += `
` + l.replace(/^\s*(?:at\s)?/gm, s + "    at ");
    }
    if (typeof AggregateError == "function" && i instanceof AggregateError) {
      (r ?? (r = [])).push(i);
      for (const l of i.errors)
        if (l instanceof Error) {
          if (r.indexOf(l) >= 0)
            continue;
          a += `
` + t(l, s + "    ", r);
        } else
          a += `
` + s + "--> " + U(l);
      r.pop();
    }
    return a;
  }
}
function $() {
  return /* @__PURE__ */ Object.create(null);
}
const gn = _(Object.setPrototypeOf) ? Object.setPrototypeOf : (n, e) => (n.__proto__ = e, n);
function St(n, e) {
  n instanceof e || gn(n, e.prototype);
}
function k(n, e) {
  return Object.prototype.hasOwnProperty.call(n, e);
}
function Re(n) {
  for (const e in n)
    if (k(n, e))
      return !0;
  return !1;
}
function qt(n, e) {
  const t = {};
  for (const i in n)
    if (k(n, i)) {
      const s = n[i];
      t[i] = e ? e(i, s) : s;
    }
  return t;
}
function At(n) {
  return typeof n == "boolean";
}
function G(n) {
  return typeof n == "number";
}
function dn(n, e, t) {
  return G(n) && e <= n && n <= t;
}
const Ot = _(Number.isSafeInteger) ? Number.isSafeInteger : (n) => G(n) && isFinite(n) && Math.floor(n) === n && Math.abs(n) <= 9007199254740991;
function Tt(n, e, t) {
  return Ot(n) && e <= n && n <= t;
}
function O(n) {
  return typeof n == "string";
}
function Le(n) {
  return typeof n == "object" && n !== null && !q(n);
}
function q(n) {
  return Array.isArray(n);
}
function vn(n) {
  return q(n) && !n.some((e) => !O(e));
}
function _(n) {
  return typeof n == "function";
}
function pn(n) {
  return _(n?.then);
}
function Ct(n, e, t) {
  return At(n) || be(n, e, "boolean", t), n;
}
function yn(n, e, t) {
  return G(n) || be(n, e, "number", t), n;
}
function Ue(n, e, t, i, s) {
  return yn(n, e, s), i(n) || ee(e, `Expected a value ${t}, got ${n}.`, s, RangeError), n;
}
function ne(n, e, t, i, s) {
  return yn(n, e, s), i(n) || ee(e, `Expected a valid \`${t}\` value, got '${n}'.`, s, RangeError), n;
}
function Z(n, e, t, i) {
  return O(n) || be(n, e, "string", i), n.length || !t || ee(e, "Expected a non-empty string.", i), n;
}
function jt(n, e, t) {
  return _(n) || be(n, e, "function", t), n;
}
function x(n, e, t, i) {
  if (Le(n) || be(n, e, "object", i), t)
    for (const s in t) {
      const r = t[s];
      (!(s in n) || r && !_(n[s])) && ee(e, `Expected an object with ${r ? "method" : "property"} \`${s}\`.`, i, TypeError);
    }
  return n;
}
function be(n, e, t, i) {
  ee(e, `Expected a value of type ${t}, got ${n === null ? "null" : typeof n}.`, i, TypeError);
}
function ee(n, e, t, i) {
  const s = t ? "property" : (t = "", "argument");
  throw (i ?? Error)(`Invalid ${s} \`${n}${t}\`. ${e}`);
}
function bt(n, e = 0, t, i = ", ") {
  const s = n.length;
  if (!s)
    return "";
  let r = "";
  return e > 0 && s > e && (n = n.slice(0, e), t && (r = t(s - e))), "'" + n.join("'" + i + "'") + "'" + r;
}
function Ee(n) {
  function e(o, a) {
    const l = o.charCodeAt(a);
    if (55296 <= l && l < 56320) {
      const c = o.charCodeAt(a + 1);
      if (56320 <= c && c <= 57343)
        return (l << 10) + c - 56613888;
    }
    return l;
  }
  let t = "", i = 0;
  const s = String.fromCharCode;
  let r;
  for (r = 0; r < n.length; r++) {
    const o = e(n, r);
    o <= 127 || (t += n.slice(i, r), o <= 2047 ? (t += s(192 | o >> 6), t += s(128 | o & 63)) : o <= 65535 ? (t += s(224 | o >> 12), t += s(128 | o >> 6 & 63), t += s(128 | o & 63)) : (t += s(240 | o >> 18), t += s(128 | o >> 12 & 63), t += s(128 | o >> 6 & 63), t += s(128 | o & 63), ++r), i = r + 1);
  }
  return t += n.slice(i, r);
}
function mn(n, e) {
  let t = "";
  e ?? (e = n.length);
  for (let i = 0; i < e; i++)
    for (let s = 3; s >= 0; s--) {
      const r = n[i] >> (s << 3) & 255;
      t += st[r >> 4], t += st[r & 15];
    }
  return t;
}
function ai(n) {
  if (!n.length || !/^\s*[+-]?\d+\s*$/.test(n))
    return NaN;
  const e = +n;
  return Ot(e) ? e : NaN;
}
function It(n) {
  return !n.length || /^\s*$|^\s*0[^\d.eE]/.test(n) ? NaN : +n;
}
class Ie {
  constructor(e, t) {
    this.state = e, this.factoryOrValue = t;
  }
  toString() {
    let { factoryOrValue: e } = this;
    return O(e) || (this.factoryOrValue = e = e(this.state), this.state = void 0), e;
  }
}
class En {
  constructor() {
    this.events = $(), this.eventCount = 0;
  }
  addListenerCore(e, t, i) {
    if (!_(t))
      throw TypeError("Listener must be a function");
    const s = this.events[e], r = { fn: t, once: i };
    return s ? q(s) ? s.push(r) : this.events[e] = [s, r] : (this.events[e] = r, this.eventCount++), this;
  }
  removeListenerCore(e, t, i) {
    const s = this.events[e];
    if (!s)
      return this;
    if (q(s)) {
      for (let r = s.length - 1; r >= 0; r--)
        if (i(s[r], t)) {
          s.splice(r, 1), s.length ? s.length === 1 && (this.events[e] = s[0]) : this.removeEvent(e);
          break;
        }
    } else i(s, t) && this.removeEvent(e);
    return this;
  }
  removeEvent(e) {
    --this.eventCount === 0 ? this.events = $() : delete this.events[e];
  }
  on(e, t) {
    return this.addListenerCore(e, t, !1);
  }
  once(e, t) {
    return this.addListenerCore(e, t, !0);
  }
  removeListener(e, t) {
    if (!_(t))
      throw TypeError("Listener must be a function");
    return this.removeListenerCore(e, t, (i, s) => i.fn === s);
  }
  removeAllListeners(e) {
    return arguments.length ? this.events[e] && this.removeEvent(e) : (this.events = $(), this.eventCount = 0), this;
  }
  listeners(e) {
    const t = this.events[e];
    if (!t)
      return [];
    if (!q(t))
      return [t.fn];
    const i = t.length, s = Array(i);
    for (let r = 0; r < i; r++)
      s[r] = t[r].fn;
    return s;
  }
  listenerCount(e) {
    const t = this.events[e];
    return t ? q(t) ? t.length : 1 : 0;
  }
  eventNames() {
    const e = [];
    if (this.eventCount === 0)
      return e;
    const t = this.events;
    for (const i in t)
      e.push(i);
    return _(Object.getOwnPropertySymbols) ? e.concat(Object.getOwnPropertySymbols(t)) : e;
  }
  emit(e, t, i, s, r, ...o) {
    let a = this.events[e];
    if (!a)
      return !1;
    let l, c;
    q(a) ? (a = a.slice(), [l, c] = [a[0], a.length]) : [l, c] = [a, 1];
    const f = arguments.length - 1;
    for (let u = 0; ; ) {
      switch (l.once && this.removeListenerCore(e, l, (h, g) => h === g), f) {
        case 0:
          l.fn.call(this);
          break;
        case 1:
          l.fn.call(this, t);
          break;
        case 2:
          l.fn.call(this, t, i);
          break;
        case 3:
          l.fn.call(this, t, i, s);
          break;
        case 4:
          l.fn.call(this, t, i, s, r);
          break;
        default:
          const h = Array(f);
          for (let g = 0; g < f; g++)
            h[g] = arguments[g + 1];
          l.fn.apply(this, h);
          break;
      }
      if (++u >= c)
        break;
      l = a[u];
    }
    return !0;
  }
}
const Me = En.prototype;
Me.addListener = Me.on;
Me.off = Me.removeListener;
var rt;
(function(n) {
  n[n.Debug = 4] = "Debug", n[n.Info = 3] = "Info", n[n.Warn = 2] = "Warn", n[n.Error = 1] = "Error", n[n.Off = -1] = "Off";
})(rt || (rt = {}));
function Sn(n) {
  return rt[n];
}
class d {
  static from(...e) {
    return (t, ...i) => new d(t, e, i);
  }
  constructor(e, t, i) {
    this.strings = e, this.argNames = t, this.argValues = i, this.cachedDefaultFormattedMessage = void 0;
  }
  get defaultFormattedMessage() {
    let e = this.cachedDefaultFormattedMessage;
    if (!O(e)) {
      e = "";
      const { strings: t, argValues: i } = this;
      let s = 0;
      for (; s < t.length - 1; s++)
        e += t[s], e += U(i[s]);
      e += t[s], this.cachedDefaultFormattedMessage = e;
    }
    return e;
  }
  toString() {
    return this.defaultFormattedMessage;
  }
}
function W(n) {
  var e;
  return O(n) ? n : (e = n.cachedDefaultFormattedMessage) !== null && e !== void 0 ? e : new Ie(n, (t) => t.defaultFormattedMessage);
}
class li {
  get level() {
    var e;
    return (e = this.logger.level) !== null && e !== void 0 ? e : 2;
  }
  get eol() {
    var e;
    return (e = this.logger.eol) !== null && e !== void 0 ? e : `
`;
  }
  constructor(e, t, i) {
    this.logger = e, this.filter = t, this.hooks = i;
  }
  isEnabled(e) {
    return this.level >= e;
  }
  log(e, t, i, s) {
    var r;
    return this.isEnabled(e) && (!this.filter || this.filter(e, t, i, s)) && this.logger.log(e, t, i, s), e === 1 && ((r = this.hooks) === null || r === void 0 || r.emit("clientError", W(i), s)), i;
  }
  debug(e, t) {
    this.log(4, 0, e, t);
  }
  get ifDebug() {
    return this.isEnabled(4) ? this : void 0;
  }
  configJsonIsNotPresent(e) {
    return this.log(1, 1e3, d.from("DEFAULT_RETURN_VALUE")`Config JSON is not present. Returning ${e}.`);
  }
  configJsonIsNotPresentSingle(e, t, i) {
    return this.log(1, 1e3, d.from("KEY", "DEFAULT_PARAM_NAME", "DEFAULT_PARAM_VALUE")`Config JSON is not present when evaluating setting '${e}'. Returning the \`${t}\` parameter that you specified in your application: '${i}'.`);
  }
  settingEvaluationFailedDueToMissingKey(e, t, i, s) {
    return this.log(1, 1001, d.from("KEY", "DEFAULT_PARAM_NAME", "DEFAULT_PARAM_VALUE", "AVAILABLE_KEYS")`Failed to evaluate setting '${e}' (the key was not found in config JSON). Returning the \`${t}\` parameter that you specified in your application: '${i}'. Available keys: [${s}].`);
  }
  settingEvaluationError(e, t, i) {
    return this.log(1, 1002, d.from("METHOD_NAME", "DEFAULT_RETURN_VALUE")`Error occurred in the \`${e}\` method. Returning ${t}.`, i);
  }
  settingEvaluationErrorSingle(e, t, i, s, r) {
    return this.log(1, 1002, d.from("METHOD_NAME", "KEY", "DEFAULT_PARAM_NAME", "DEFAULT_PARAM_VALUE")`Error occurred in the \`${e}\` method while evaluating setting '${t}'. Returning the \`${i}\` parameter that you specified in your application: '${s}'.`, r);
  }
  clientMethodError(e, t) {
    return this.log(1, 1003, d.from("METHOD_NAME")`Error occurred in the \`${e}\` method.`, t);
  }
  fetchFailedDueToInvalidSdkKey(e, t) {
    return e = Vt(e), this.log(1, 1100, t == null ? d.from("SDK_KEY")`Your SDK Key seems to be wrong: '${e}'. You can find the valid SDK Key at https://app.configcat.com/sdkkey` : d.from("SDK_KEY", "RAY_ID")`Your SDK Key seems to be wrong: '${e}'. You can find the valid SDK Key at https://app.configcat.com/sdkkey (Ray ID: ${t})`);
  }
  fetchFailedDueToUnexpectedHttpResponse(e, t, i) {
    return this.log(1, 1101, i == null ? d.from("STATUS_CODE", "REASON_PHRASE")`Unexpected HTTP response was received while trying to fetch config JSON: ${e} ${t}` : d.from("STATUS_CODE", "REASON_PHRASE", "RAY_ID")`Unexpected HTTP response was received while trying to fetch config JSON: ${e} ${t} (Ray ID: ${i})`);
  }
  fetchFailedDueToRequestTimeout(e, t, i) {
    return this.log(1, 1102, i == null ? d.from("TIMEOUT")`Request timed out while trying to fetch config JSON. Timeout value: ${e}ms` : d.from("TIMEOUT", "RAY_ID")`Request timed out while trying to fetch config JSON. Timeout value: ${e}ms (Ray ID: ${i})`, t);
  }
  fetchFailedDueToUnexpectedError(e, t) {
    return this.log(1, 1103, t == null ? "Unexpected error occurred while trying to fetch config JSON. It is most likely due to a local network issue. Please make sure your application can reach the ConfigCat CDN servers (or your proxy server) over HTTP." : d.from("RAY_ID")`Unexpected error occurred while trying to fetch config JSON. It is most likely due to a local network issue. Please make sure your application can reach the ConfigCat CDN servers (or your proxy server) over HTTP. (Ray ID: ${t})`, e);
  }
  fetchFailedDueToRedirectLoop(e) {
    return this.log(1, 1104, e == null ? "Redirection loop encountered while trying to fetch config JSON. Please contact us at https://configcat.com/support/" : d.from("RAY_ID")`Redirection loop encountered while trying to fetch config JSON. Please contact us at https://configcat.com/support/ (Ray ID: ${e})`);
  }
  fetchReceived200WithInvalidBody(e, t) {
    return this.log(1, 1105, e == null ? "Fetching config JSON was successful but the HTTP response content was invalid." : d.from("RAY_ID")`Fetching config JSON was successful but the HTTP response content was invalid. (Ray ID: ${e})`, t);
  }
  fetchReceived304WhenLocalCacheIsEmpty(e, t, i) {
    return this.log(1, 1106, i == null ? d.from("STATUS_CODE", "REASON_PHRASE")`Unexpected HTTP response was received when no config JSON is cached locally: ${e} ${t}` : d.from("STATUS_CODE", "REASON_PHRASE", "RAY_ID")`Unexpected HTTP response was received when no config JSON is cached locally: ${e} ${t} (Ray ID: ${i})`);
  }
  autoPollConfigServiceErrorDuringPolling(e) {
    return this.log(1, 1200, "Error occurred during auto polling.", e);
  }
  settingForVariationIdIsNotPresent(e) {
    return this.log(1, 2011, d.from("VARIATION_ID")`Could not find the setting for the specified variation ID: '${e}'.`);
  }
  configServiceCacheReadError(e) {
    return this.log(1, 2200, "Error occurred while reading the cache.", e);
  }
  configServiceCacheWriteError(e) {
    return this.log(1, 2201, "Error occurred while writing the cache.", e);
  }
  clientIsAlreadyCreated(e) {
    return e = Vt(e), this.log(2, 3e3, d.from("SDK_KEY")`There is an existing client instance for the specified SDK Key. No new client instance will be created and the specified options are ignored. Returning the existing client instance. SDK Key: '${e}'.`);
  }
  userObjectIsMissing(e) {
    return this.log(2, 3001, d.from("KEY")`Cannot evaluate targeting rules and % options for setting '${e}' (User Object is missing). You should pass a User Object to the evaluation methods like \`getValueAsync()\` in order to make targeting work properly. Read more: https://configcat.com/docs/advanced/user-object/`);
  }
  dataGovernanceIsOutOfSync() {
    return this.log(2, 3002, "The `dataGovernance` parameter specified at the client initialization is not in sync with the preferences on the ConfigCat Dashboard. Read more: https://configcat.com/docs/advanced/data-governance/");
  }
  userObjectAttributeIsMissingPercentage(e, t) {
    return this.log(2, 3003, d.from("KEY", "ATTRIBUTE_NAME", "ATTRIBUTE_NAME")`Cannot evaluate % options for setting '${e}' (the User.${t} attribute is missing). You should set the User.${t} attribute in order to make targeting work properly. Read more: https://configcat.com/docs/advanced/user-object/`);
  }
  userObjectAttributeIsMissingCondition(e, t, i) {
    return this.log(2, 3003, d.from("CONDITION", "KEY", "ATTRIBUTE_NAME", "ATTRIBUTE_NAME")`Cannot evaluate condition (${e}) for setting '${t}' (the User.${i} attribute is missing). You should set the User.${i} attribute in order to make targeting work properly. Read more: https://configcat.com/docs/advanced/user-object/`);
  }
  userObjectAttributeIsInvalid(e, t, i, s) {
    return this.log(2, 3004, d.from("CONDITION", "KEY", "REASON", "ATTRIBUTE_NAME")`Cannot evaluate condition (${e}) for setting '${t}' (${i}). Please check the User.${s} attribute and make sure that its value corresponds to the comparison operator.`);
  }
  userObjectAttributeIsAutoConverted(e, t, i, s) {
    return this.log(2, 3005, d.from("CONDITION", "KEY", "ATTRIBUTE_NAME", "ATTRIBUTE_VALUE")`Evaluation of condition (${e}) for setting '${t}' may not produce the expected result (the User.${i} attribute is not a string value, thus it was automatically converted to the string value '${s}'). Please make sure that using a non-string value was intended.`);
  }
  configServiceCannotInitiateHttpCalls() {
    return this.log(2, 3200, "Client is in offline mode, it cannot initiate HTTP calls.");
  }
  configServiceMethodHasNoEffectDueToDisposedClient(e) {
    return this.log(2, 3201, d.from("METHOD_NAME")`The client object is already disposed, thus \`${e}()\` has no effect.`);
  }
  configServiceMethodHasNoEffectDueToOverrideBehavior(e, t) {
    return this.log(2, 3202, d.from("OVERRIDE_BEHAVIOR", "METHOD_NAME")`Client is configured to use the \`${e}\` override behavior, thus \`${t}()\` has no effect.`);
  }
  settingEvaluated(e) {
    return this.log(3, 5e3, d.from("EVALUATE_LOG")`${e}`);
  }
  configServiceStatusChanged(e) {
    return this.log(3, 5200, d.from("MODE")`Switched to ${e.toUpperCase()} mode.`);
  }
}
function v(n, e, t) {
  n?.debug(`${e}()${t ? ":" : ""} ${t ?? "called."}`);
}
class An {
  constructor(e = 2, t = `
`) {
    this.level = e, this.eol = t, this.SOURCE = "ConfigCat";
  }
  log(e, t, i, s) {
    const [r, o] = e === 4 ? [console.info, "DEBUG"] : e === 3 ? [console.info, "INFO"] : e === 2 ? [console.warn, "WARN"] : e === 1 ? [console.error, "ERROR"] : [console.log, Sn(e).toUpperCase()], a = s !== void 0 ? this.eol + J(s, !0) : "";
    r(`${this.SOURCE} - ${o} - [${t}] ${i}${a}`);
  }
}
function Vt(n) {
  return n.substring(0, n.length - 6).replace(/[^/]/g, "*") + n.substring(n.length - 6);
}
const On = "User-Agent", Tn = "X-ConfigCat-UserAgent", Xe = "sdk", Wt = "ccetag";
var Kt;
(function(n) {
  n[n.Fetched = 0] = "Fetched", n[n.NotModified = 1] = "NotModified", n[n.Errored = 2] = "Errored";
})(Kt || (Kt = {}));
function ci(n) {
  return { status: 0, config: n, errorCode: 0 };
}
function ui(n) {
  return { status: 1, config: n, errorCode: 0 };
}
function ae(n, e, t, i) {
  return { status: 2, config: n, errorCode: e, errorMessage: t, errorException: i };
}
class fi {
  constructor(e, t, i, s) {
    this.url = e, this.lastETag = t, this.headers = i, this.timeoutMs = s;
  }
}
class pe {
  constructor(e, t, i, s) {
    this.statusCode = e, this.reasonPhrase = t, this.body = s, this.eTag = void 0, this.rayId = void 0;
    let r, o;
    for (const [a, l] of i) {
      const c = a.toLowerCase();
      if (r == null && c === "etag") {
        if (this.eTag = r = l, o != null)
          break;
      } else if (o == null && c === "cf-ray" && (this.rayId = o = l, r != null))
        break;
    }
  }
  isExpected() {
    switch (this.statusCode) {
      case 200:
      case 304:
      case 403:
      case 404:
        return !0;
    }
    return !1;
  }
}
class D extends Error {
  constructor(e, ...t) {
    let i, s;
    switch (e) {
      case "abort":
        [s] = t, i = "Request was aborted.";
        break;
      case "timeout":
        let r;
        [r, s] = t, i = `Request timed out. Timeout value: ${r}ms`;
        break;
      case "failure":
        let o;
        [o, s] = t, i = "Request failed due to a network or protocol error.", i = o ? i + " " + (o instanceof Error ? o.message : U(o)) : i;
        break;
    }
    super(i), this.cause = e, this.name = D.name, St(this, D), this.args = t, this.rayId = s;
  }
}
function hi(n) {
  return [
    [On, n],
    [Tn, n]
  ];
}
let le, ce;
function Cn(n, e) {
  const { lastETag: t, headers: i } = e;
  le ?? (le = On.toLowerCase()), ce ?? (ce = Tn.toLowerCase());
  let s;
  for (const [c, f] of i) {
    const u = c.toLowerCase();
    if (u === le || u === ce) {
      s = f;
      break;
    }
  }
  const r = encodeURIComponent(s ?? "");
  let o;
  const a = Et(n, "?#"), l = a < 0 || n.charCodeAt(a) !== 63 ? "" : (o = n.indexOf("#", a + 1), n.substring(a + 1, o < 0 ? n.length : o));
  return n = a < 0 ? n : n.substring(0, a), l ? `${n}?${Xe}=${r}&${Wt}=${encodeURIComponent(t ?? "")}&${l}` : t ? `${n}?${Xe}=${r}&${Wt}=${encodeURIComponent(t)}` : `${n}?${Xe}=${r}`;
}
const ie = "fetchInternalAsync", ye = 1, bn = 50, I = "REQUEST_ID";
var ot;
(function(n) {
  n[n.No = 0] = "No", n[n.Should = 1] = "Should", n[n.Force = 2] = "Force";
})(ot || (ot = {}));
var Pe;
(function(n) {
  n[n.Boolean = 0] = "Boolean", n[n.String = 1] = "String", n[n.Int = 2] = "Int", n[n.Double = 3] = "Double";
})(Pe || (Pe = {}));
var at;
(function(n) {
  n[n.TextIsOneOf = 0] = "TextIsOneOf", n[n.TextIsNotOneOf = 1] = "TextIsNotOneOf", n[n.TextContainsAnyOf = 2] = "TextContainsAnyOf", n[n.TextNotContainsAnyOf = 3] = "TextNotContainsAnyOf", n[n.SemVerIsOneOf = 4] = "SemVerIsOneOf", n[n.SemVerIsNotOneOf = 5] = "SemVerIsNotOneOf", n[n.SemVerLess = 6] = "SemVerLess", n[n.SemVerLessOrEquals = 7] = "SemVerLessOrEquals", n[n.SemVerGreater = 8] = "SemVerGreater", n[n.SemVerGreaterOrEquals = 9] = "SemVerGreaterOrEquals", n[n.NumberEquals = 10] = "NumberEquals", n[n.NumberNotEquals = 11] = "NumberNotEquals", n[n.NumberLess = 12] = "NumberLess", n[n.NumberLessOrEquals = 13] = "NumberLessOrEquals", n[n.NumberGreater = 14] = "NumberGreater", n[n.NumberGreaterOrEquals = 15] = "NumberGreaterOrEquals", n[n.SensitiveTextIsOneOf = 16] = "SensitiveTextIsOneOf", n[n.SensitiveTextIsNotOneOf = 17] = "SensitiveTextIsNotOneOf", n[n.DateTimeBefore = 18] = "DateTimeBefore", n[n.DateTimeAfter = 19] = "DateTimeAfter", n[n.SensitiveTextEquals = 20] = "SensitiveTextEquals", n[n.SensitiveTextNotEquals = 21] = "SensitiveTextNotEquals", n[n.SensitiveTextStartsWithAnyOf = 22] = "SensitiveTextStartsWithAnyOf", n[n.SensitiveTextNotStartsWithAnyOf = 23] = "SensitiveTextNotStartsWithAnyOf", n[n.SensitiveTextEndsWithAnyOf = 24] = "SensitiveTextEndsWithAnyOf", n[n.SensitiveTextNotEndsWithAnyOf = 25] = "SensitiveTextNotEndsWithAnyOf", n[n.SensitiveArrayContainsAnyOf = 26] = "SensitiveArrayContainsAnyOf", n[n.SensitiveArrayNotContainsAnyOf = 27] = "SensitiveArrayNotContainsAnyOf", n[n.TextEquals = 28] = "TextEquals", n[n.TextNotEquals = 29] = "TextNotEquals", n[n.TextStartsWithAnyOf = 30] = "TextStartsWithAnyOf", n[n.TextNotStartsWithAnyOf = 31] = "TextNotStartsWithAnyOf", n[n.TextEndsWithAnyOf = 32] = "TextEndsWithAnyOf", n[n.TextNotEndsWithAnyOf = 33] = "TextNotEndsWithAnyOf", n[n.ArrayContainsAnyOf = 34] = "ArrayContainsAnyOf", n[n.ArrayNotContainsAnyOf = 35] = "ArrayNotContainsAnyOf";
})(at || (at = {}));
var lt;
(function(n) {
  n[n.Equals = 0] = "Equals", n[n.NotEquals = 1] = "NotEquals";
})(lt || (lt = {}));
var ct;
(function(n) {
  n[n.IsIn = 0] = "IsIn", n[n.IsNotIn = 1] = "IsNotIn";
})(ct || (ct = {}));
const ms = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get PrerequisiteFlagComparator() {
    return lt;
  },
  get RedirectMode() {
    return ot;
  },
  get SegmentComparator() {
    return ct;
  },
  get SettingType() {
    return Pe;
  },
  get UserComparator() {
    return at;
  }
}, Symbol.toStringTag, { value: "Module" }));
class R {
  static contentEquals(e, t) {
    return e.httpETag && t.httpETag ? e.httpETag === t.httpETag : e.configJson === t.configJson;
  }
  constructor(e, t, i, s) {
    this.configJson = e, this.config = t, this.timestamp = i, this.httpETag = s;
  }
  with(e) {
    return new R(this.configJson, this.config, e, this.httpETag);
  }
  get isEmpty() {
    return !this.config;
  }
  isExpired(e) {
    return this === R.empty || this.timestamp + e < R.generateTimestamp();
  }
  static generateTimestamp() {
    return (/* @__PURE__ */ new Date()).getTime();
  }
  static serialize(e) {
    var t, i;
    return e.timestamp + `
` + ((t = e.httpETag) !== null && t !== void 0 ? t : "") + `
` + ((i = e.configJson) !== null && i !== void 0 ? i : "");
  }
  static deserialize(e) {
    const t = Array(2);
    let i = 0;
    for (let f = 0; f < t.length; f++) {
      if (i = e.indexOf(`
`, i), i < 0)
        throw Error("Number of values is fewer than expected.");
      t[f] = i++;
    }
    let s = t[0], r = e.substring(0, s);
    const o = parseInt(r);
    if (isNaN(o))
      throw Error("Invalid fetch time: " + r);
    i = s + 1, s = t[1], r = e.substring(i, s);
    const a = r.length > 0 ? r : void 0;
    i = s + 1, r = e.substring(i);
    let l, c;
    return r.length > 0 && (l = In(r), c = r), new R(c, l, o, a);
  }
}
R.serializationFormatVersion = "v2";
R.empty = new R(void 0, void 0, 0, void 0);
function K(n) {
  return n ? new Date(n.timestamp) : void 0;
}
function In(n) {
  Z(n, "configJson", !0);
  const e = JSON.parse(n);
  return wn(e);
}
function wn(n) {
  var e;
  gi(n, ["$"]);
  const t = n.f;
  if (t) {
    const i = (e = n.p) === null || e === void 0 ? void 0 : e.s, s = n.s;
    for (const r in t)
      if (k(t, r)) {
        const o = t[r];
        o._configJsonSalt = i, o._configSegments = s;
      }
  }
  return n;
}
function Rn(n) {
  const e = Object.create(wt);
  return e.t = -1, e.v = n, e;
}
const wt = /* @__PURE__ */ Object.create(null);
wt.toString = function() {
  return Object.prototype.toString.call(this);
};
function gi(n, e) {
  n == null && Nt(e), M(n, e), E(n, "p", e, di), E(n, "s", e, vi), E(n, "f", e, yi);
}
function di(n, e) {
  M(n, e), E(n, "r", e, Y), E(n, "u", e, j), E(n, "s", e, j);
}
function vi(n, e) {
  re(n, e);
  for (let t = 0; t < n.length; t++)
    se(n, t, e, pi);
}
function pi(n, e) {
  M(n, e), E(n, "n", e, j, !0), E(n, "r", e, Oi);
}
function yi(n, e) {
  M(n, e);
  for (const t in n)
    k(n, t) && E(n, t, e, mi, !0);
}
function mi(n, e) {
  M(n, e), E(n, "t", e, Y, !0), E(n, "a", e, j), E(n, "r", e, Ei), E(n, "p", e, Fn), Rt(n, e);
}
function Ei(n, e) {
  re(n, e);
  for (let t = 0; t < n.length; t++)
    se(n, t, e, Si);
}
function Si(n, e) {
  M(n, e), E(n, "c", e, Ai), E(n, "s", e, Rt), E(n, "p", e, Fn);
}
function Ai(n, e) {
  re(n, e);
  for (let t = 0; t < n.length; t++)
    se(n, t, e, Ti);
}
function Oi(n, e) {
  re(n, e);
  for (let t = 0; t < n.length; t++)
    se(n, t, e, Nn);
}
function Ti(n, e) {
  M(n, e), E(n, "u", e, Nn), E(n, "p", e, bi), E(n, "s", e, Ii);
}
function Nn(n, e) {
  M(n, e), E(n, "a", e, j, !0), E(n, "c", e, Y, !0), E(n, "s", e, j), E(n, "d", e, Dn), E(n, "l", e, Ci);
}
function Ci(n, e) {
  re(n, e);
  for (let t = 0; t < n.length; t++)
    se(n, t, e, j);
}
function bi(n, e) {
  M(n, e), E(n, "f", e, j, !0), E(n, "c", e, Y, !0), E(n, "v", e, $n, !0);
}
function Ii(n, e) {
  M(n, e), E(n, "s", e, Y, !0), E(n, "c", e, Y, !0);
}
function Fn(n, e) {
  re(n, e);
  for (let t = 0; t < n.length; t++)
    se(n, t, e, wi);
}
function wi(n, e) {
  M(n, e), E(n, "p", e, Y, !0), Rt(n, e);
}
function Rt(n, e) {
  M(n, e), E(n, "v", e, $n, !0), E(n, "i", e, j);
}
function $n(n, e) {
  M(n, e), E(n, "b", e, Ri), E(n, "s", e, j), E(n, "i", e, Y), E(n, "d", e, Dn);
}
function se(n, e, t, i) {
  const s = n[e];
  t.push(`[${e}]`), s == null && Nt(t), i(s, t), t.pop();
}
function E(n, e, t, i, s) {
  const r = n[e];
  t.push(`.${e}`), r == null ? s && Nt(t) : i(r, t), t.pop();
}
function re(n, e) {
  q(n) || oe(e);
}
function M(n, e) {
  Le(n) || oe(e), gn(n, wt);
}
function Ri(n, e) {
  At(n) || oe(e);
}
function j(n, e) {
  O(n) || oe(e);
}
function Y(n, e) {
  Ot(n) || oe(e);
}
function Dn(n, e) {
  G(n) || oe(e);
}
function Nt(n) {
  throw TypeError(`Invalid config JSON content. Missing required value at ${n.join("")}`);
}
function oe(n) {
  throw TypeError(`Invalid config JSON content. Type mismatch at ${n.join("")}`);
}
function Ni(n) {
  return Pe[n];
}
function Ft(n) {
  const e = n.t;
  if (Tt(e, 0, 3) || e === -1 && $i(n))
    return e;
  w("Setting type is invalid.");
}
function ut(n) {
  switch (typeof n) {
    case "boolean":
      return 0;
    case "string":
      return 1;
    case "number":
      return 3;
  }
}
function Fi(n, e) {
  switch (e) {
    case 0:
      return At(n);
    case 1:
      return O(n);
    case 2:
    case 3:
      return G(n);
    default:
      return !1;
  }
}
function $t(n) {
  return ut(n) !== void 0;
}
function $i(n) {
  var e, t;
  return !(!((e = n.r) === null || e === void 0) && e.length) && !(!((t = n.p) === null || t === void 0) && t.length);
}
function Dt(n, e) {
  const t = n.s, i = n.p;
  if (t != null) {
    if (i == null)
      return !1;
  } else if (i?.length)
    return !0;
  e || w("Targeting rule THEN part is missing or invalid.");
}
function Di(n) {
  let e, t;
  return t = n.u, t != null && (e = "u"), t = n.p, t != null && (e = e ? !1 : "p"), t = n.s, t != null && (e = e ? !1 : "s"), e || w("Condition is missing or invalid."), e;
}
function H(n, e, t) {
  switch (e) {
    case 0: {
      const i = n.b;
      if (i != null)
        return i;
      break;
    }
    case 1: {
      const i = n.s;
      if (i != null)
        return i;
      break;
    }
    case 2: {
      const i = n.i;
      if (i != null)
        return i;
      break;
    }
    case 3: {
      const i = n.d;
      if (i != null)
        return i;
      break;
    }
    case -1:
      if ($t(n))
        return n;
    default:
      t || w(n === null ? "Setting value is null." : n === void 0 ? "Setting value is undefined." : `Setting value '${U(n)}' is of an unsupported type (${typeof n}).`);
      return;
  }
  t || w("Setting value is missing or invalid.");
}
function w(n) {
  throw new Se(n);
}
class Se extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = Se.name, St(this, Se);
  }
}
class kn {
  constructor() {
    this.cachedConfig = R.empty;
  }
  set(e, t) {
    this.cachedConfig = t;
  }
  get(e) {
    return this.cachedConfig;
  }
  getInMemory() {
    return this.cachedConfig;
  }
}
class ze {
  constructor(e, t) {
    this.cache = e, this.logger = t, this.cachedConfig = R.empty, this.cachedSerializedConfig = void 0;
  }
  async set(e, t) {
    try {
      if (!t.isEmpty)
        this.cachedSerializedConfig = R.serialize(t), this.cachedConfig = t;
      else {
        this.cachedSerializedConfig = void 0, this.cachedConfig = t;
        return;
      }
      await this.cache.set(e, this.cachedSerializedConfig);
    } catch (i) {
      this.logger.configServiceCacheWriteError(i);
    }
  }
  updateCachedConfig(e) {
    if (e == null || e === this.cachedSerializedConfig)
      return this.cachedConfig;
    const t = R.deserialize(e), i = !R.contentEquals(t, this.cachedConfig);
    return this.cachedConfig = t, this.cachedSerializedConfig = e, i ? [this.cachedConfig] : this.cachedConfig;
  }
  get(e) {
    let t;
    try {
      const i = this.cache.get(e);
      if (pn(i))
        return (async (s) => {
          let r;
          try {
            r = this.updateCachedConfig(await s);
          } catch (o) {
            r = this.cachedConfig, this.logger.configServiceCacheReadError(o);
          }
          return r;
        })(i);
      t = this.updateCachedConfig(i);
    } catch (i) {
      t = this.cachedConfig, this.logger.configServiceCacheReadError(i);
    }
    return t;
  }
  getInMemory() {
    return this.cachedConfig;
  }
}
var Bt;
(function(n) {
  n[n.UnexpectedError = -1] = "UnexpectedError", n[n.None = 0] = "None", n[n.LocalOnlyClient = 1] = "LocalOnlyClient", n[n.OfflineClient = 3200] = "OfflineClient", n[n.InvalidSdkKey = 1100] = "InvalidSdkKey", n[n.UnexpectedHttpResponse = 1101] = "UnexpectedHttpResponse", n[n.HttpRequestTimeout = 1102] = "HttpRequestTimeout", n[n.HttpRequestFailure = 1103] = "HttpRequestFailure", n[n.InvalidHttpResponseContent = 1105] = "InvalidHttpResponseContent", n[n.InvalidHttpResponseWhenLocalCacheIsEmpty = 1106] = "InvalidHttpResponseWhenLocalCacheIsEmpty";
})(Bt || (Bt = {}));
function Ln() {
  return { isSuccess: !0, errorCode: 0 };
}
function _e(n, e, t) {
  return {
    isSuccess: !1,
    errorCode: n,
    _errorMessage: e,
    get errorMessage() {
      var i;
      return (i = this._errorMessage) === null || i === void 0 ? void 0 : i.toString();
    },
    errorException: t
  };
}
function zt(n) {
  return n.status !== 2 ? Ln() : _e(n.errorCode, n.errorMessage, n.errorException);
}
var xe;
(function(n) {
  n[n.NoFlagData = 0] = "NoFlagData", n[n.HasLocalOverrideFlagDataOnly = 1] = "HasLocalOverrideFlagDataOnly", n[n.HasCachedFlagDataOnly = 2] = "HasCachedFlagDataOnly", n[n.HasUpToDateFlagData = 3] = "HasUpToDateFlagData";
})(xe || (xe = {}));
var ft;
(function(n) {
  n[n.Online = 0] = "Online", n[n.Offline = 1] = "Offline", n[n.Disposed = 2] = "Disposed";
})(ft || (ft = {}));
function Yt(n) {
  return ft[n];
}
class kt {
  constructor(e) {
    this.options = e, this.pendingCacheSyncUp = null, this.pendingConfigRefresh = null, this.cacheKey = e.getCacheKey(), this.configFetcher = e.configFetcher, this.ownsConfigFetcher = e.ownsConfigFetcher, this.requestHeaders = hi(e.clientVersion), this.status = e.offline ? 1 : 0;
  }
  prepareClientForEvents() {
    var e;
    const t = (e = this.options.hooks.unwrap()) === null || e === void 0 ? void 0 : e.configCatClient, i = t?.initConfigService;
    _(i) && i.call(t, this);
  }
  dispose() {
    var e, t;
    v(this.options.logger, "ConfigServiceBase.dispose"), this.status !== 2 && (this.status = 2, this.ownsConfigFetcher && ((t = (e = this.configFetcher).dispose) === null || t === void 0 || t.call(e)));
  }
  get disposed() {
    return this.status === 2;
  }
  async refreshConfigAsync() {
    const e = await this.syncUpWithCache();
    if (this.isOffline) {
      if (this.options.cache instanceof ze)
        return [Ln(), e];
      {
        const t = this.options.logger.configServiceCannotInitiateHttpCalls();
        return [_e(3200, W(t)), e];
      }
    } else {
      const [t, i] = await this.refreshConfigCoreAsync(e, !0);
      return [zt(t), i];
    }
  }
  async refreshConfigCoreAsync(e, t) {
    let i, s;
    if ([i, e, s] = await this.beginConfigRefreshOrJoinPending(e, t), i)
      return [i, e];
    throw s;
  }
  beginConfigRefreshOrJoinPending(e, t) {
    if (this.pendingConfigRefresh)
      return this.pendingConfigRefresh;
    const i = (async (s) => {
      try {
        const r = await this.fetchAsync(s);
        return (r.status === 0 || r.status === 1 || r.config.timestamp > s.timestamp && (!r.config.isEmpty || this.options.cache.getInMemory().isEmpty)) && (await this.options.cache.set(this.cacheKey, r.config), s = r.config), this.onConfigFetched(r, t), r.status === 0 && this.onConfigChanged(r.config), [r, s];
      } catch (r) {
        return [, s, r];
      }
    })(e);
    this.pendingConfigRefresh = i;
    try {
      i.finally(() => this.pendingConfigRefresh = null);
    } catch (s) {
      throw this.pendingConfigRefresh = null, s;
    }
    return i;
  }
  onConfigFetched(e, t) {
    this.options.logger.debug("config fetched"), this.options.hooks.emit("configFetched", zt(e), t);
  }
  onConfigChanged(e) {
    var t;
    this.options.logger.debug("config changed"), this.options.hooks.emit("configChanged", (t = e.config) !== null && t !== void 0 ? t : wn({}));
  }
  async fetchAsync(e) {
    const t = this.options, i = "ConfigServiceBase.fetchAsync", s = this.options.logger.ifDebug;
    v(s, i);
    let r;
    try {
      const [o, a, l] = await this.fetchRequestAsync(e.httpETag);
      switch (o.statusCode) {
        case 200:
          return a ? (v(s, i, "fetch was successful. Returning new config."), ci(new R(o.body, a, R.generateTimestamp(), o.eTag))) : (r = t.logger.fetchReceived200WithInvalidBody(o.rayId, l), v(s, i, `${o.statusCode} ${o.reasonPhrase} was received but the HTTP response content was invalid. Returning null.`), ae(e, 1105, W(r), l));
        case 304:
          return e.isEmpty ? (r = t.logger.fetchReceived304WhenLocalCacheIsEmpty(o.statusCode, o.reasonPhrase, o.rayId), v(s, i, `${o.statusCode} ${o.reasonPhrase} was received when no config is cached locally. Returning null.`), ae(e, 1106, W(r))) : (v(s, i, "content was not modified. Returning last config with updated timestamp."), ui(e.with(R.generateTimestamp())));
        case 403:
        case 404:
          return r = t.logger.fetchFailedDueToInvalidSdkKey(t.sdkKey, o.rayId), v(s, i, "fetch was unsuccessful. Returning last config (if any) with updated timestamp."), ae(e.with(R.generateTimestamp()), 1100, W(r));
        default:
          return r = t.logger.fetchFailedDueToUnexpectedHttpResponse(o.statusCode, o.reasonPhrase, o.rayId), v(s, i, "fetch was unsuccessful. Returning last config."), ae(e, 1101, W(r));
      }
    } catch (o) {
      let a;
      const l = o instanceof D ? o : void 0;
      switch (l?.cause) {
        case "abort":
          throw v(s, i, "fetch was aborted. Propagating error."), o;
        case "timeout":
          r = t.logger.fetchFailedDueToRequestTimeout(l.args[0], o, l.rayId), a = 1102;
          break;
        default:
          r = t.logger.fetchFailedDueToUnexpectedError(o, l?.rayId), a = 1103;
          break;
      }
      return v(s, i, "fetch was unsuccessful. Returning last config."), ae(e, a, W(r), o);
    }
  }
  async fetchRequestAsync(e, t = 2) {
    const i = this.options, s = "ConfigServiceBase.fetchRequestAsync", r = this.options.logger.ifDebug;
    v(r, s);
    for (let o = 0; ; o++) {
      v(r, s, o > 0 ? `calling fetchLogic(), retry ${o}/${t}.` : "calling fetchLogic().");
      const a = new fi(i.getUrl(), e, this.requestHeaders, i.requestTimeoutMs), l = await (this.configFetcher[ie] ? this.configFetcher[ie](a, this.options.logger) : this.configFetcher.fetchAsync(a));
      if (l.statusCode !== 200)
        return [l];
      if (!l.body)
        return v(r, s, "no response body."), [l, void 0, Error("No response body.")];
      let c;
      try {
        c = In(l.body);
      } catch (g) {
        return v(r, s, "invalid response body."), [l, void 0, g];
      }
      const f = c.p;
      if (!f)
        return v(r, s, "preferences are missing or invalid."), [l, c];
      const u = f.u;
      if (u == null || u === i.baseUrl)
        return v(r, s, "baseUrl OK."), [l, c];
      const h = f.r;
      if (i.baseUrlOverriden && h !== 2)
        return v(r, s, "options.baseUrlOverriden && redirect !== RedirectMode.Force."), [l, c];
      if (i.baseUrl = u, h === 0)
        return [l, c];
      if (h === 1 && i.logger.dataGovernanceIsOutOfSync(), o >= t)
        return i.logger.fetchFailedDueToRedirectLoop(l.rayId), [l, c];
    }
  }
  get isOffline() {
    return this.status !== 0;
  }
  goOnline() {
  }
  setOnline() {
    this.status === 1 ? (this.goOnline(), this.status = 0, this.options.logger.configServiceStatusChanged(Yt(this.status))) : this.disposed && this.options.logger.configServiceMethodHasNoEffectDueToDisposedClient("setOnline");
  }
  setOffline() {
    this.status === 0 ? (this.status = 1, this.options.logger.configServiceStatusChanged(Yt(this.status))) : this.disposed && this.options.logger.configServiceMethodHasNoEffectDueToDisposedClient("setOffline");
  }
  syncUpWithCache() {
    const { cache: e } = this.options;
    if (e instanceof kn)
      return e.get(this.cacheKey);
    let t = this.pendingCacheSyncUp;
    if (!t) {
      const i = e.get(this.cacheKey);
      if (!pn(i))
        return this.onCacheSynced(i);
      t = i.then((s) => [this.onCacheSynced(s)]).catch((s) => [, s]), this.pendingCacheSyncUp = t;
      try {
        t.finally(() => this.pendingCacheSyncUp = null);
      } catch (s) {
        throw this.pendingCacheSyncUp = null, s;
      }
    }
    return t.then(([i, s]) => {
      if (i)
        return i;
      throw s;
    });
  }
  onCacheSynced(e) {
    if (!q(e))
      return e;
    const [t] = e;
    return t.isEmpty || this.onConfigChanged(t), t;
  }
  async waitForReadyAsync(e) {
    return this.getCacheState(await e);
  }
  getReadyPromise(e) {
    return this.waitForReadyAsync(e).then((t) => (this.options.hooks.emit("clientReady", t), t));
  }
}
const ki = 500;
class Li extends kt {
  constructor(e) {
    super(e), this.signalInitialization = () => {
    }, this.stopToken = new ve(), this.pollIntervalMs = e.pollIntervalSeconds * 1e3, this.pollExpirationMs = this.pollIntervalMs - ki, this.prepareClientForEvents();
    const t = this.syncUpWithCache();
    if (e.maxInitWaitTimeSeconds !== 0) {
      this.initialized = !1;
      const i = new Promise((s) => this.signalInitialization = s);
      this.initializationPromise = this.waitForInitializationAsync(i).then((s) => (this.initialized = !0, s));
    } else
      this.initialized = !0, this.initializationPromise = Promise.resolve(!1);
    this.readyPromise = this.getReadyPromise(t), this.startRefreshWorker(t, this.stopToken);
  }
  async waitForInitializationAsync(e) {
    if (this.options.maxInitWaitTimeSeconds < 0)
      return await e, !0;
    const t = new ve(), i = await Promise.race([
      e.then(() => !0),
      ke(this.options.maxInitWaitTimeSeconds * 1e3, t).then(() => !1)
    ]);
    return t.abort(), i;
  }
  async waitForReadyAsync() {
    return await this.initializationPromise, this.getCacheState(this.options.cache.getInMemory());
  }
  async getConfigAsync() {
    const e = "AutoPollConfigService.getConfigAsync", t = this.options.logger.ifDebug;
    v(t, e);
    let i = await this.syncUpWithCache();
    if (!i.isExpired(this.pollIntervalMs))
      this.signalInitialization();
    else if (!this.isOffline && !this.initialized)
      v(t, e, "cache is empty or expired, waiting for initialization."), await this.initializationPromise, i = this.options.cache.getInMemory();
    else
      return v(t, e, "cache is empty or expired."), i;
    return v(t, e, "returning value from cache."), i;
  }
  refreshConfigAsync() {
    return v(this.options.logger, "AutoPollConfigService.refreshConfigAsync"), super.refreshConfigAsync();
  }
  dispose() {
    v(this.options.logger, "AutoPollConfigService.dispose"), super.dispose(), this.stopToken.aborted || this.stopRefreshWorker();
  }
  onConfigFetched(e, t) {
    this.signalInitialization(), super.onConfigFetched(e, t);
  }
  goOnline() {
    this.stopRefreshWorker(), this.stopToken = new ve(), this.startRefreshWorker(null, this.stopToken);
  }
  async startRefreshWorker(e, t) {
    for (v(this.options.logger, "AutoPollConfigService.startRefreshWorker"); !t.aborted; )
      try {
        const i = Ht() + this.pollIntervalMs;
        try {
          await this.refreshWorkerLogic(e);
        } catch (r) {
          if (r instanceof D && r.cause === "abort")
            continue;
          this.options.logger.autoPollConfigServiceErrorDuringPolling(r);
        }
        const s = i - Ht();
        s > 0 && await ke(s, t);
      } catch (i) {
        this.options.logger.autoPollConfigServiceErrorDuringPolling(i);
      } finally {
        e = null;
      }
  }
  stopRefreshWorker() {
    v(this.options.logger, "AutoPollConfigService.stopRefreshWorker"), this.stopToken.abort();
  }
  async refreshWorkerLogic(e) {
    v(this.options.logger, "AutoPollConfigService.refreshWorkerLogic");
    const t = await (e ?? this.syncUpWithCache());
    if (t.isExpired(this.pollExpirationMs) && !this.isOffline) {
      await this.refreshConfigCoreAsync(t, !1);
      return;
    }
    this.signalInitialization();
  }
  getCacheState(e) {
    return e.isEmpty ? 0 : e.isExpired(this.pollIntervalMs) ? 2 : 3;
  }
}
class He {
  on() {
    return this;
  }
  once() {
    return this;
  }
  removeListener() {
    return this;
  }
  removeAllListeners() {
    return this;
  }
  listeners() {
    return [];
  }
  listenerCount() {
    return 0;
  }
  eventNames() {
    return [];
  }
  emit() {
    return !1;
  }
}
const qe = He.prototype;
qe.addListener = qe.on;
qe.off = qe.removeListener;
var ht;
(function(n) {
  n[n.LocalOnly = 0] = "LocalOnly", n[n.LocalOverRemote = 1] = "LocalOverRemote", n[n.RemoteOverLocal = 2] = "RemoteOverLocal";
})(ht || (ht = {}));
function Ye(n) {
  return ht[n];
}
class Ui {
  constructor(e, t) {
    this.initialSettings = Gt(e), this.map = t ? e : null;
  }
  getOverrides() {
    return this.map ? Gt(this.map) : this.initialSettings;
  }
}
function Gt(n) {
  const e = {};
  for (const t in n)
    k(n, t) && (e[t] = Rn(n[t]));
  return e;
}
const Mi = "cc-", Ze = ";str";
class Pi {
  get currentValue() {
    if (!(typeof location > "u" || location === null))
      return location.search;
  }
}
let Ne;
class _i {
  constructor(e, t, i) {
    this.watchChanges = !!e, this.paramPrefix = t ?? Mi, i ?? (i = Ne ?? (Ne = new Pi())), this.queryStringProvider = i;
    const s = i.currentValue;
    this.settings = Qt(s, this.paramPrefix), this.queryString = Jt(s);
  }
  getOverrides() {
    if (this.watchChanges) {
      const e = this.queryStringProvider.currentValue, t = Jt(e);
      this.queryString !== t && (this.settings = Qt(e, this.paramPrefix), this.queryString = t);
    }
    return this.settings;
  }
}
function Jt(n) {
  if (n == null)
    return "";
  if (O(n))
    return n;
  let e = "", t = "?";
  for (const i in n) {
    if (!k(n, i))
      continue;
    const s = n[i];
    let r, o;
    if (!q(s))
      r = s, o = 1;
    else if (s.length)
      r = s[0], o = s.length;
    else
      continue;
    for (let a = 0; e += t + encodeURIComponent(i) + "=" + encodeURIComponent(r), !(++a >= o); )
      t = "&", r = s[a];
  }
  return e;
}
function Qt(n, e) {
  const t = {};
  return O(n) ? Hi(n, e, t) : n != null && xi(n, e, t), t;
}
function xi(n, e, t) {
  for (const i in n) {
    if (!k(n, i))
      continue;
    const s = n[i];
    let r, o;
    if (!q(s))
      r = s, o = 1;
    else if (s.length)
      r = s[0], o = s.length;
    else
      continue;
    for (let a = 0; Un(i, r, e, t), !(++a >= o); )
      r = s[a];
  }
}
function Hi(n, e, t) {
  if (!n || !Ce(n, "?"))
    return;
  const i = n.substring(1).split("&");
  for (let s of i) {
    s = s.replace(/\+/g, " ");
    const r = s.indexOf("="), o = decodeURIComponent(r >= 0 ? s.substring(0, r) : s), a = r >= 0 ? decodeURIComponent(s.substring(r + 1)) : "";
    Un(o, a, e, t);
  }
}
function Un(n, e, t, i) {
  if (!n || n.length <= t.length || !Ce(n, t))
    return;
  n = n.substring(t.length), n.length > Ze.length && hn(n, Ze) ? n = n.substring(0, n.length - Ze.length) : e = qi(e), i[n] = Rn(e);
}
function qi(n) {
  switch (n.toLowerCase()) {
    case "false":
      return !1;
    case "true":
      return !0;
    default:
      const e = It(n);
      return isNaN(e) ? n : e;
  }
}
function Mn(n) {
  function e(b, L) {
    var B = b << L | b >>> 32 - L;
    return B;
  }
  var t, i, s, r = Array(80), o = 1732584193, a = 4023233417, l = 2562383102, c = 271733878, f = 3285377520, u, h, g, p, y, S;
  n = Ee(n);
  var m = n.length, C = Array();
  for (i = 0; i < m - 3; i += 4)
    s = n.charCodeAt(i) << 24 | n.charCodeAt(i + 1) << 16 | n.charCodeAt(i + 2) << 8 | n.charCodeAt(i + 3), C.push(s);
  switch (m % 4) {
    case 0:
      i = 2147483648;
      break;
    case 1:
      i = n.charCodeAt(m - 1) << 24 | 8388608;
      break;
    case 2:
      i = n.charCodeAt(m - 2) << 24 | n.charCodeAt(m - 1) << 16 | 32768;
      break;
    case 3:
      i = n.charCodeAt(m - 3) << 24 | n.charCodeAt(m - 2) << 16 | n.charCodeAt(m - 1) << 8 | 128;
      break;
  }
  for (C.push(i); C.length % 16 != 14; )
    C.push(0);
  for (C.push(m >>> 29), C.push(m << 3 & 4294967295), t = 0; t < C.length; t += 16) {
    for (i = 0; i < 16; i++)
      r[i] = C[t + i];
    for (i = 16; i <= 79; i++)
      r[i] = e(r[i - 3] ^ r[i - 8] ^ r[i - 14] ^ r[i - 16], 1);
    for (u = o, h = a, g = l, p = c, y = f, i = 0; i <= 19; i++)
      S = e(u, 5) + (h & g | ~h & p) + y + r[i] + 1518500249 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    for (i = 20; i <= 39; i++)
      S = e(u, 5) + (h ^ g ^ p) + y + r[i] + 1859775393 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    for (i = 40; i <= 59; i++)
      S = e(u, 5) + (h & g | h & p | g & p) + y + r[i] + 2400959708 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    for (i = 60; i <= 79; i++)
      S = e(u, 5) + (h ^ g ^ p) + y + r[i] + 3395469782 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    o = o + u & 4294967295, a = a + h & 4294967295, l = l + g & 4294967295, c = c + p & 4294967295, f = f + y & 4294967295;
  }
  return mn([o, a, l, c, f]);
}
const ji = /* @__PURE__ */ Object.create(null);
function Vi(n) {
  function e(_t, xt) {
    return _t >>> xt | _t << 32 - xt;
  }
  const t = "length";
  var i = Math.pow, s = i(2, 32), r, o, a = ji, l = a.h, c = a.k;
  if (!c) {
    l = [], c = [];
    for (var f = $(), u = 2, h = 0; h < 64; u++)
      if (!f[u]) {
        for (r = 0; r < 313; r += u)
          f[r] = u;
        l[h] = i(u, 0.5) * s | 0, c[h++] = i(u, 1 / 3) * s | 0;
      }
    a.h = l = l.slice(0, 8), a.k = c;
  }
  var g = n[t] * 8;
  n += "";
  for (var p = []; n[t] % 64 - 56; )
    n += "\0";
  for (r = 0; r < n[t]; r++)
    o = n.charCodeAt(r), p[r >> 2] |= o << (3 - r) % 4 * 8;
  for (p[p[t]] = g / s | 0, p[p[t]] = g, o = 0; o < p[t]; ) {
    var y = p.slice(o, o += 16), S = l;
    for (l = l.slice(0, 8), r = 0; r < 64; r++) {
      var m = y[r - 15], C = y[r - 2], b = l[0], L = l[4], B = l[7] + (e(L, 6) ^ e(L, 11) ^ e(L, 25)) + (L & l[5] ^ ~L & l[6]) + c[r] + (y[r] = r < 16 ? y[r] : y[r - 16] + (e(m, 7) ^ e(m, 18) ^ m >>> 3) + y[r - 7] + (e(C, 17) ^ e(C, 19) ^ C >>> 10) | 0), Xn = (e(b, 2) ^ e(b, 13) ^ e(b, 22)) + (b & l[1] ^ b & l[2] ^ l[1] & l[2]);
      l = [B + Xn | 0].concat(l), l[4] = l[4] + B | 0;
    }
    for (r = 0; r < 8; r++)
      l[r] = l[r] + S[r] | 0;
  }
  return mn(l, 8);
}
const Xt = new He();
class gt {
  constructor(e) {
    this.eventEmitter = e;
    const t = /* @__PURE__ */ Object.create(null);
    t.get = () => this.configCatClient, t.enumerable = !0, Object.defineProperty(e, "configCatClient", t);
  }
  tryDisconnect() {
    const e = this.eventEmitter;
    return this.eventEmitter = Xt, e !== Xt;
  }
  on(e, t) {
    return this.eventEmitter.on(e, t), this;
  }
  once(e, t) {
    return this.eventEmitter.once(e, t), this;
  }
  removeListener(e, t) {
    return this.eventEmitter.removeListener(e, t), this;
  }
  removeAllListeners(e) {
    return this.eventEmitter.removeAllListeners(e), this;
  }
  listeners(e) {
    return this.eventEmitter.listeners(e);
  }
  listenerCount(e) {
    return this.eventEmitter.listenerCount(e);
  }
  eventNames() {
    return this.eventEmitter.eventNames();
  }
  emit(e, ...t) {
    return this.eventEmitter.emit(e, ...t);
  }
}
const je = gt.prototype;
je.addListener = je.on;
je.off = je.removeListener;
class Wi extends kt {
  constructor(e) {
    super(e), this.cacheTimeToLiveMs = e.cacheTimeToLiveSeconds * 1e3, this.prepareClientForEvents();
    const t = this.syncUpWithCache();
    this.readyPromise = this.getReadyPromise(t);
  }
  async getConfigAsync() {
    const e = "LazyLoadConfigService.getConfigAsync", t = this.options.logger.ifDebug;
    v(t, e);
    let i = await this.syncUpWithCache();
    return i.isExpired(this.cacheTimeToLiveMs) ? (this.isOffline ? v(t, e, "cache is empty or expired.") : (v(t, e, "cache is empty or expired, calling refreshConfigCoreAsync()."), [, i] = await this.refreshConfigCoreAsync(i, !1)), i) : (v(t, e, "cache is valid, returning from cache."), i);
  }
  refreshConfigAsync() {
    return v(this.options.logger, "LazyLoadConfigService.refreshConfigAsync"), super.refreshConfigAsync();
  }
  getCacheState(e) {
    return e.isEmpty ? 0 : e.isExpired(this.cacheTimeToLiveMs) ? 2 : 3;
  }
}
class Ki extends kt {
  constructor(e) {
    super(e), this.prepareClientForEvents();
    const t = this.syncUpWithCache();
    this.readyPromise = this.getReadyPromise(t);
  }
  getCacheState(e) {
    return e.isEmpty ? 0 : 2;
  }
  async getConfigAsync() {
    return v(this.options.logger, "ManualPollService.getConfigAsync"), await this.syncUpWithCache();
  }
  refreshConfigAsync() {
    return v(this.options.logger, "ManualPollService.refreshConfigAsync"), super.refreshConfigAsync();
  }
}
const dt = "configcat-proxy/";
var vt;
(function(n) {
  n[n.AutoPoll = 0] = "AutoPoll", n[n.LazyLoad = 1] = "LazyLoad", n[n.ManualPoll = 2] = "ManualPoll";
})(vt || (vt = {}));
var pt;
(function(n) {
  n[n.Global = 0] = "Global", n[n.EuOnly = 1] = "EuOnly";
})(pt || (pt = {}));
function Bi(n) {
  return pt[n];
}
class Q {
  constructor(e, t, i, s) {
    var r, o, a, l;
    this.requestTimeoutMs = 3e4, this.dataGovernance = 0, this.flagOverrides = null, this.defaultUser = void 0, this.offline = !1, this.sdkKey = e, this.clientVersion = i;
    const c = (o = (r = t.eventEmitterFactory) === null || r === void 0 ? void 0 : r.call(t)) !== null && o !== void 0 ? o : new He(), f = new gt(c);
    this.hooks = {
      hooks: f,
      unwrap() {
        return this.hooks;
      },
      emit(S, ...m) {
        var C, b;
        return (b = (C = this.unwrap()) === null || C === void 0 ? void 0 : C.emit(S, ...m)) !== null && b !== void 0 ? b : !1;
      }
    };
    let u, h, g, p, y;
    if (s) {
      const S = "options";
      if (s.logFilter != null && (u = jt(s.logFilter, S, ".logFilter")), s.logger != null) {
        const m = $();
        m.log = !0, h = x(s.logger, S, m, ".logger");
      }
      if (s.cache != null) {
        const m = $();
        m.get = m.set = !0, g = x(s.cache, S, m, ".cache");
      }
      if (s.configFetcher != null) {
        const m = $();
        m.fetchAsync = !0, p = x(s.configFetcher, S, m, ".configFetcher");
      }
      if (s.requestTimeoutMs != null && (this.requestTimeoutMs = Ue(s.requestTimeoutMs, S, "greater than 0", (m) => m > 0, ".requestTimeoutMs")), s.dataGovernance != null && (this.dataGovernance = ne(s.dataGovernance, S, "DataGovernance", (m) => Bi(m) !== void 0, ".dataGovernance")), s.baseUrl != null && (y = Z(s.baseUrl, S, !0, ".baseUrl")), s.flagOverrides != null) {
        const m = $();
        m.behaviour = m.dataSource = !1;
        const C = x(s.flagOverrides, S, m, ".flagOverrides");
        ne(C.behaviour, S, "OverrideBehaviour", (L) => Ye(L) !== void 0, ".flagOverrides.behaviour");
        const b = $();
        b.getOverrides = !0, x(C.dataSource, S, b, ".flagOverrides.dataSource"), this.flagOverrides = C;
      }
      s.defaultUser != null && (this.defaultUser = x(s.defaultUser, S, void 0, ".defaultUser")), s.offline != null && (this.offline = Ct(s.offline, S, ".offline")), s.setupHooks != null && jt(s.setupHooks, S, ".setupHooks")(f);
    }
    if (this.baseUrlOverriden = y != null) {
      const S = Et(y, "?#");
      this.baseUrl = S < 0 ? y : y.substring(0, S);
    } else
      this.baseUrl = this.dataGovernance === 1 ? "https://cdn-eu.configcat.com" : "https://cdn-global.configcat.com";
    this.logger = new li(h ?? new An(), u, this.hooks), this.cache = g ? new ze(g, this.logger) : (l = (a = t.defaultCacheFactory) === null || a === void 0 ? void 0 : a.call(t, this)) !== null && l !== void 0 ? l : new kn(), this.configFetcher = p ?? t.configFetcherFactory(this), this.ownsConfigFetcher = !p;
  }
  yieldHooks() {
    var e;
    const t = this.hooks, i = (e = t.unwrap()) !== null && e !== void 0 ? e : new gt(new He());
    return t.hooks = fn(i), t.unwrap = function() {
      return this.hooks.deref();
    }, i;
  }
  getUrl() {
    const { baseUrl: e } = this;
    return e + (e.charCodeAt(e.length - 1) !== 47 ? "/" : "") + "configuration-files/" + this.sdkKey + "/" + Q.configFileName;
  }
  getCacheKey() {
    return Mn(`${this.sdkKey}_${Q.configFileName}_${R.serializationFormatVersion}`);
  }
}
Q.configFileName = "config_v6.json";
const Fe = "/" + dt, zi = /^https?:\/\/(?:[a-z0-9-]+\.)+configcat\.com\.?(?:[:/]|$)/i;
function Pn(n) {
  if (!zi.test(n))
    return !1;
  let e = Et(n, "?#");
  return e >= 0 && (n = n.substring(0, e)), e = n.indexOf("/", n.indexOf("://") + 3), e < 0 ? !0 : n.indexOf("%", e + 1) < 0 ? (e = n.lastIndexOf(Fe, n.length - Fe.length), e < 0) : n.substring(e + 1).split("/").map((i) => decodeURIComponent(i)).indexOf(Fe.slice(1, Fe.length - 1)) < 0;
}
class Yi extends Q {
  constructor(e, t, i) {
    if (super(e, t, t.sdkType + "/a-" + t.sdkVersion, i), this.pollIntervalSeconds = 60, this.maxInitWaitTimeSeconds = 5, i) {
      const s = "options";
      i.pollIntervalSeconds != null && (this.pollIntervalSeconds = Ue(i.pollIntervalSeconds, s, "between 1 and 2147483", (l) => dn(l, 1, 2147483), ".pollIntervalSeconds")), i.maxInitWaitTimeSeconds != null && (this.maxInitWaitTimeSeconds = Ue(i.maxInitWaitTimeSeconds, s, "less than or equal to 2147483", (a) => a <= 2147483, ".maxInitWaitTimeSeconds"));
    }
  }
  createConfigService() {
    return new Li(this);
  }
}
class Gi extends Q {
  constructor(e, t, i) {
    super(e, t, t.sdkType + "/m-" + t.sdkVersion, i);
  }
  createConfigService() {
    return new Ki(this);
  }
}
class Ji extends Q {
  constructor(e, t, i) {
    if (super(e, t, t.sdkType + "/l-" + t.sdkVersion, i), this.cacheTimeToLiveSeconds = 60, i) {
      const s = "options";
      i.cacheTimeToLiveSeconds != null && (this.cacheTimeToLiveSeconds = Ue(i.cacheTimeToLiveSeconds, s, "between 1 and 2147483647", (a) => dn(a, 1, 2147483647), ".cacheTimeToLiveSeconds")), i.cacheTimeToLiveSeconds != null && (this.cacheTimeToLiveSeconds = i.cacheTimeToLiveSeconds);
    }
  }
  createConfigService() {
    return new Wi(this);
  }
}
const _n = "<invalid value>", Qi = "<invalid name>", Lt = "<invalid operator>", Zt = "<invalid reference>", Xi = 10;
class xn {
  constructor(e) {
    this.eol = e, this.log = "", this.indent = "";
  }
  resetIndent() {
    return this.indent = "", this;
  }
  increaseIndent() {
    return this.indent += "  ", this;
  }
  decreaseIndent() {
    return this.indent = this.indent.slice(0, -2), this;
  }
  newLine(e) {
    return this.log += this.eol + this.indent + (e ?? ""), this;
  }
  append(e) {
    return this.log += e, this;
  }
  toString() {
    return this.log;
  }
  appendUserConditionCore(e, t, i) {
    return this.append(`User.${e} ${et(t)} '${i ?? _n}'`);
  }
  appendUserConditionString(e, t, i, s) {
    return i == null ? this.appendUserConditionCore(e, t) : this.appendUserConditionCore(e, t, s ? "<hashed value>" : i);
  }
  appendUserConditionStringList(e, t, i, s) {
    if (i == null)
      return this.appendUserConditionCore(e, t);
    const r = "value", o = "values", a = et(t);
    if (s)
      return this.append(`User.${e} ${a} [<${i.length} hashed ${i.length === 1 ? r : o}>]`);
    {
      const l = bt(i, Xi, (c) => `, ... <${c} more ${c === 1 ? r : o}>`);
      return this.append(`User.${e} ${a} [${l}]`);
    }
  }
  appendUserConditionNumber(e, t, i, s) {
    if (i == null)
      return this.appendUserConditionCore(e, t);
    const r = et(t);
    let o;
    return s && !isNaN(o = new Date(i * 1e3)) ? this.append(`User.${e} ${r} '${i}' (${o.toISOString()} UTC)`) : this.append(`User.${e} ${r} '${i}'`);
  }
  appendUserCondition(e) {
    const t = e.a, i = e.c;
    switch (i) {
      case 0:
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
      case 30:
      case 31:
      case 32:
      case 33:
      case 34:
      case 35:
        return this.appendUserConditionStringList(t, i, e.l, !1);
      case 6:
      case 7:
      case 8:
      case 9:
      case 28:
      case 29:
        return this.appendUserConditionString(t, i, e.s, !1);
      case 10:
      case 11:
      case 12:
      case 13:
      case 14:
      case 15:
        return this.appendUserConditionNumber(t, i, e.d);
      case 16:
      case 17:
      case 22:
      case 23:
      case 24:
      case 25:
      case 26:
      case 27:
        return this.appendUserConditionStringList(t, i, e.l, !0);
      case 18:
      case 19:
        return this.appendUserConditionNumber(t, i, e.d, !0);
      case 20:
      case 21:
        return this.appendUserConditionString(t, i, e.s, !0);
      default: {
        const s = es(e);
        return O(s) ? this.appendUserConditionString(t, i, s, !1) : G(s) ? this.appendUserConditionNumber(t, i, s) : s ? this.appendUserConditionCore(t, i) : this.appendUserConditionStringList(t, i, s, !1);
      }
    }
  }
  appendPrerequisiteFlagCondition(e, t) {
    const i = k(t, e.f) ? e.f : Zt, s = e.c, r = qn(e.v);
    return this.append(`Flag '${i}' ${Zi(s)} '${me(r)}'`);
  }
  appendSegmentCondition(e, t) {
    const i = e.s;
    let s;
    t && Tt(i, 0, t.length - 1) ? (s = t[i].n, s.length || (s = Qi)) : s = Zt;
    const r = e.c;
    return this.append(`User ${Hn(r)} '${s}'`);
  }
  appendConditionResult(e) {
    return this.append(`${e}`);
  }
  appendConditionConsequence(e) {
    return this.append(" => ").appendConditionResult(e), e ? this : this.append(", skipping the remaining AND conditions");
  }
  appendTargetingRuleThenPart(e, t, i) {
    if ((i ? this.newLine() : this.append(" ")).append("THEN"), !Dt(e, !0)) {
      const s = e.s, r = H(s.v, t, !0);
      return this.append(` '${me(r)}'`);
    }
    return this.append(" % options");
  }
  appendTargetingRuleConsequence(e, t, i, s) {
    return this.increaseIndent(), this.appendTargetingRuleThenPart(e, t, s).append(" => ").append(i === !0 ? "MATCH, applying rule" : i === !1 ? "no match" : i), this.decreaseIndent();
  }
}
function et(n) {
  switch (n) {
    case 0:
    case 16:
    case 4:
      return "IS ONE OF";
    case 1:
    case 17:
    case 5:
      return "IS NOT ONE OF";
    case 2:
      return "CONTAINS ANY OF";
    case 3:
      return "NOT CONTAINS ANY OF";
    case 6:
    case 12:
      return "<";
    case 7:
    case 13:
      return "<=";
    case 8:
    case 14:
      return ">";
    case 9:
    case 15:
      return ">=";
    case 10:
      return "=";
    case 11:
      return "!=";
    case 18:
      return "BEFORE";
    case 19:
      return "AFTER";
    case 28:
    case 20:
      return "EQUALS";
    case 29:
    case 21:
      return "NOT EQUALS";
    case 30:
    case 22:
      return "STARTS WITH ANY OF";
    case 31:
    case 23:
      return "NOT STARTS WITH ANY OF";
    case 32:
    case 24:
      return "ENDS WITH ANY OF";
    case 33:
    case 25:
      return "NOT ENDS WITH ANY OF";
    case 34:
    case 26:
      return "ARRAY CONTAINS ANY OF";
    case 35:
    case 27:
      return "ARRAY NOT CONTAINS ANY OF";
    default:
      return Lt;
  }
}
function Ut(n) {
  return new xn("").appendUserCondition(n).toString();
}
function Zi(n) {
  switch (n) {
    case 0:
      return "EQUALS";
    case 1:
      return "NOT EQUALS";
    default:
      return Lt;
  }
}
function Hn(n) {
  switch (n) {
    case 0:
      return "IS IN SEGMENT";
    case 1:
      return "IS NOT IN SEGMENT";
    default:
      return Lt;
  }
}
function me(n) {
  return $t(n) ? n.toString() : _n;
}
function qn(n) {
  let e, t;
  if (e = n.b, t = n.s, t != null) {
    if (e != null)
      return;
    e = t;
  }
  if (t = n.i, t != null) {
    if (e != null)
      return;
    e = t;
  }
  if (t = n.d, t != null) {
    if (e != null)
      return;
    e = t;
  }
  return e ?? void 0;
}
function es(n) {
  let e, t;
  if (e = n.s, t = n.d, t != null) {
    if (e != null)
      return;
    e = t;
  }
  if (t = n.l, t != null) {
    if (e != null)
      return;
    e = t;
  }
  return e ?? void 0;
}
const en = /^[0-9]+$/, ue = (n, e) => {
  const t = en.test(n), i = en.test(e);
  return t && i && (n = +n, e = +e), n === e ? 0 : t && !i ? -1 : i && !t ? 1 : n < e ? -1 : 1;
}, yt = 256, $e = Number.MAX_SAFE_INTEGER || 9007199254740991, Ae = [], T = [], A = {};
let ts = 0;
const F = (n, e) => {
  const t = ts++;
  A[n] = t, T[t] = e, Ae[t] = new RegExp(e);
};
F("NUMERICIDENTIFIER", "0|[1-9]\\d*");
F("NUMERICIDENTIFIERLOOSE", "[0-9]+");
F("NONNUMERICIDENTIFIER", "\\d*[a-zA-Z-][a-zA-Z0-9-]*");
F("MAINVERSION", `(${T[A.NUMERICIDENTIFIER]})\\.(${T[A.NUMERICIDENTIFIER]})\\.(${T[A.NUMERICIDENTIFIER]})`);
F("MAINVERSIONLOOSE", `(${T[A.NUMERICIDENTIFIERLOOSE]})\\.(${T[A.NUMERICIDENTIFIERLOOSE]})\\.(${T[A.NUMERICIDENTIFIERLOOSE]})`);
F("PRERELEASEIDENTIFIER", `(?:${T[A.NUMERICIDENTIFIER]}|${T[A.NONNUMERICIDENTIFIER]})`);
F("PRERELEASEIDENTIFIERLOOSE", `(?:${T[A.NUMERICIDENTIFIERLOOSE]}|${T[A.NONNUMERICIDENTIFIER]})`);
F("PRERELEASE", `(?:-(${T[A.PRERELEASEIDENTIFIER]}(?:\\.${T[A.PRERELEASEIDENTIFIER]})*))`);
F("PRERELEASELOOSE", `(?:-?(${T[A.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${T[A.PRERELEASEIDENTIFIERLOOSE]})*))`);
F("BUILDIDENTIFIER", "[0-9A-Za-z-]+");
F("BUILD", `(?:\\+(${T[A.BUILDIDENTIFIER]}(?:\\.${T[A.BUILDIDENTIFIER]})*))`);
F("FULLPLAIN", `v?${T[A.MAINVERSION]}${T[A.PRERELEASE]}?${T[A.BUILD]}?`);
F("FULL", `^${T[A.FULLPLAIN]}$`);
F("LOOSEPLAIN", `[v=\\s]*${T[A.MAINVERSIONLOOSE]}${T[A.PRERELEASELOOSE]}?${T[A.BUILD]}?`);
F("LOOSE", `^${T[A.LOOSEPLAIN]}$`);
class P {
  constructor(e, t) {
    if ((!t || typeof t != "object") && (t = {
      loose: !!t,
      includePrerelease: !1
    }), e instanceof P) {
      if (e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease)
        return e;
      e = e.version;
    } else if (typeof e != "string")
      throw TypeError(`Invalid Version: ${e}`);
    if (e.length > yt)
      throw TypeError(`version is longer than ${yt} characters`);
    this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease;
    const i = e.trim().match(t.loose ? Ae[A.LOOSE] : Ae[A.FULL]);
    if (!i)
      throw TypeError(`Invalid Version: ${e}`);
    if (this.raw = e, this.major = +i[1], this.minor = +i[2], this.patch = +i[3], this.major > $e || this.major < 0)
      throw TypeError("Invalid major version");
    if (this.minor > $e || this.minor < 0)
      throw TypeError("Invalid minor version");
    if (this.patch > $e || this.patch < 0)
      throw TypeError("Invalid patch version");
    i[4] ? this.prerelease = i[4].split(".").map((s) => {
      if (/^[0-9]+$/.test(s)) {
        const r = +s;
        if (r >= 0 && r < $e)
          return r;
      }
      return s;
    }) : this.prerelease = [], this.build = i[5] ? i[5].split(".") : [], this.format();
  }
  format() {
    return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
  }
  toString() {
    return this.version;
  }
  compare(e) {
    if (!(e instanceof P)) {
      if (typeof e == "string" && e === this.version)
        return 0;
      e = new P(e, this.options);
    }
    return e.version === this.version ? 0 : this.compareMain(e) || this.comparePre(e);
  }
  compareMain(e) {
    return e instanceof P || (e = new P(e, this.options)), ue(this.major, e.major) || ue(this.minor, e.minor) || ue(this.patch, e.patch);
  }
  comparePre(e) {
    if (e instanceof P || (e = new P(e, this.options)), this.prerelease.length && !e.prerelease.length)
      return -1;
    if (!this.prerelease.length && e.prerelease.length)
      return 1;
    if (!this.prerelease.length && !e.prerelease.length)
      return 0;
    let t = 0;
    do {
      const i = this.prerelease[t], s = e.prerelease[t];
      if (i === void 0 && s === void 0)
        return 0;
      if (s === void 0)
        return 1;
      if (i === void 0)
        return -1;
      if (i === s)
        continue;
      return ue(i, s);
    } while (++t);
  }
  compareBuild(e) {
    e instanceof P || (e = new P(e, this.options));
    let t = 0;
    do {
      const i = this.build[t], s = e.build[t];
      if (i === void 0 && s === void 0)
        return 0;
      if (s === void 0)
        return 1;
      if (i === void 0)
        return -1;
      if (i === s)
        continue;
      return ue(i, s);
    } while (++t);
  }
  inc(e, t) {
    switch (e) {
      case "premajor":
        this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", t);
        break;
      case "preminor":
        this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", t);
        break;
      case "prepatch":
        this.prerelease.length = 0, this.inc("patch", t), this.inc("pre", t);
        break;
      case "prerelease":
        this.prerelease.length === 0 && this.inc("patch", t), this.inc("pre", t);
        break;
      case "major":
        (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
        break;
      case "minor":
        (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
        break;
      case "patch":
        this.prerelease.length === 0 && this.patch++, this.prerelease = [];
        break;
      case "pre":
        if (this.prerelease.length === 0)
          this.prerelease = [0];
        else {
          let i = this.prerelease.length;
          for (; --i >= 0; )
            typeof this.prerelease[i] == "number" && (this.prerelease[i]++, i = -2);
          i === -1 && this.prerelease.push(0);
        }
        t && (this.prerelease[0] === t ? isNaN(this.prerelease[1]) && (this.prerelease = [t, 0]) : this.prerelease = [t, 0]);
        break;
      default:
        throw Error(`invalid increment argument: ${e}`);
    }
    return this.format(), this.raw = this.version, this;
  }
}
const mt = (n, e) => {
  if ((!e || typeof e != "object") && (e = {
    loose: !!e,
    includePrerelease: !1
  }), n instanceof P)
    return n;
  if (typeof n != "string" || n.length > yt || !(e.loose ? Ae[A.LOOSE] : Ae[A.FULL]).test(n))
    return null;
  try {
    return new P(n, e);
  } catch {
    return null;
  }
};
class Es {
  constructor(e, t, i, s = {}) {
    this.identifier = e, this.email = t, this.country = i, this.custom = s;
  }
}
function jn(n) {
  var e;
  return (e = n.identifier) !== null && e !== void 0 ? e : "";
}
function tn(n, e) {
  switch (e) {
    case "Identifier":
      return jn(n);
    case "Email":
      return n.email;
    case "Country":
      return n.country;
    default:
      return n.custom && k(n.custom, e) ? n.custom[e] : void 0;
  }
}
function Vn(n) {
  var e;
  const t = $(), i = "Identifier", s = "Email", r = "Country";
  if (t[i] = (e = n.identifier) !== null && e !== void 0 ? e : "", n.email != null && (t[s] = n.email), n.country != null && (t[r] = n.country), n.custom != null) {
    const o = [i, s, r];
    for (const a in n.custom) {
      let l;
      k(n.custom, a) && (l = n.custom[a]) != null && o.indexOf(a) < 0 && (t[a] = l);
    }
  }
  return t;
}
class we {
  get settingType() {
    var e;
    return (e = this._settingType) !== null && e !== void 0 ? e : this._settingType = Ft(this.setting);
  }
  get visitedFlags() {
    var e;
    return (e = this._visitedFlags) !== null && e !== void 0 ? e : this._visitedFlags = [];
  }
  constructor(e, t, i, s) {
    this.key = e, this.setting = t, this.user = i, this.settings = s, this._settingType = void 0, this._visitedFlags = void 0, this.isMissingUserObjectLogged = !1, this.isMissingUserObjectAttributeLogged = !1;
  }
  static forPrerequisiteFlag(e, t, i) {
    const s = new we(e, t, i.user, i.settings);
    return s._visitedFlags = i.visitedFlags, s.logBuilder = i.logBuilder, s;
  }
}
const nn = "The current targeting rule is ignored and the evaluation continues with the next rule.", tt = "cannot evaluate, User Object is missing", ns = (n) => `cannot evaluate, the User.${n} attribute is missing`, is = (n, e) => `cannot evaluate, the User.${n} attribute is invalid (${e})`;
class ss {
  constructor(e) {
    this.logger = e;
  }
  evaluate(e, t) {
    v(this.logger, "RolloutEvaluator.evaluate");
    const i = t.logBuilder = this.logger.isEnabled(3) ? new xn(this.logger.eol) : null;
    i && (i.append(`Evaluating '${t.key}'`), t.user && i.append(` for User '${JSON.stringify(Vn(t.user))}'`), i.increaseIndent());
    let s;
    try {
      const r = t.settingType, o = r !== -1 ? r : ut(t.setting.v);
      if (e != null && o !== void 0 && !Fi(e, o)) {
        const l = Ni(o);
        throw new Oe(2, `The type of a setting must match the type of the specified default value. Setting's type was ${l} but the default value's type was ${typeof e}. Please use a default value which corresponds to the setting type ${l}. Learn more: https://configcat.com/docs/sdk-reference/js/overview/#setting-type-mapping`);
      }
      const a = this.evaluateSetting(t);
      return a.returnValue = s = H(a.selectedValue.v, r), a;
    } catch (r) {
      throw i?.resetIndent().increaseIndent(), s = e, r;
    } finally {
      i && (i.newLine(`Returning '${s}'.`).decreaseIndent(), this.logger.settingEvaluated(i.toString()));
    }
  }
  evaluateSetting(e) {
    let t;
    const i = e.setting.r;
    if (i?.length && (t = this.evaluateTargetingRules(i, e)))
      return t;
    const s = e.setting.p;
    return s?.length && (t = this.evaluatePercentageOptions(s, void 0, e)) ? t : nt(e.setting);
  }
  evaluateTargetingRules(e, t) {
    const i = t.logBuilder;
    i?.newLine("Evaluating targeting rules and applying the first match if any:");
    for (let s = 0; s < e.length; s++) {
      const r = e[s], o = r.c, a = this.evaluateConditions(o, void 0, r, t.key, t);
      if (a !== !0) {
        O(a) && i?.increaseIndent().newLine(nn).decreaseIndent();
        continue;
      }
      if (!Dt(r))
        return nt(r.s, r);
      const l = r.p;
      i?.increaseIndent();
      const c = this.evaluatePercentageOptions(l, r, t);
      if (c)
        return i?.decreaseIndent(), c;
      i?.newLine(nn).decreaseIndent();
    }
  }
  evaluatePercentageOptions(e, t, i) {
    const s = i.logBuilder;
    if (!i.user) {
      s?.newLine("Skipping % options because the User Object is missing."), i.isMissingUserObjectLogged || (this.logger.userObjectIsMissing(i.key), i.isMissingUserObjectLogged = !0);
      return;
    }
    let r = i.setting.a, o;
    if (r == null ? (r = "Identifier", o = jn(i.user)) : o = tn(i.user, r), o == null) {
      s?.newLine(`Skipping % options because the User.${r} attribute is missing.`), i.isMissingUserObjectAttributeLogged || (this.logger.userObjectAttributeIsMissingPercentage(i.key, r), i.isMissingUserObjectAttributeLogged = !0);
      return;
    }
    s?.newLine(`Evaluating % options based on the User.${r} attribute:`);
    const a = Mn(i.key + Kn(o)), l = parseInt(a.substring(0, 7), 16) % 100;
    s?.newLine(`- Computing hash in the [0..99] range from User.${r} => ${l} (this value is sticky and consistent across all SDKs)`);
    let c = 0;
    for (let f = 0; f < e.length; f++) {
      const u = e[f], h = u.p;
      if (h < 0 && w("Percentage option percentage is invalid."), c += h, !(l >= c)) {
        if (s) {
          const g = H(u.v, i.settingType, !0);
          s.newLine(`- Hash value ${l} selects % option ${f + 1} (${h}%), '${me(g)}'.`);
        }
        return nt(u, t, u);
      }
    }
    w("Sum of percentage option percentages is less than 100.");
  }
  evaluateConditions(e, t, i, s, r) {
    var o;
    let a = !0;
    const l = r.logBuilder;
    let c = !1;
    l?.newLine("- ");
    const f = !t;
    for (let u = 0, h = (o = e?.length) !== null && o !== void 0 ? o : 0; u < h; u++) {
      let g;
      if (f) {
        const y = e[u];
        t = Di(y), g = y[t];
      } else
        g = e[u];
      switch (l && (u ? l.increaseIndent().newLine("AND ") : l.append("IF ").increaseIndent()), t) {
        case "u":
          a = this.evaluateUserCondition(g, s, r), c = h > 1;
          break;
        case "p":
          a = this.evaluatePrerequisiteFlagCondition(g, r), c = !0;
          break;
        case "s":
          a = this.evaluateSegmentCondition(g, r), c = !O(a) || a !== tt || h > 1;
          break;
        default:
          throw Error();
      }
      const p = a === !0;
      if (l && ((!i || h > 1) && l.appendConditionConsequence(p), l.decreaseIndent()), !p)
        break;
    }
    return i && l?.appendTargetingRuleConsequence(i, r.settingType, a, c), a;
  }
  evaluateUserCondition(e, t, i) {
    const s = i.logBuilder;
    if (s?.appendUserCondition(e), !i.user)
      return i.isMissingUserObjectLogged || (this.logger.userObjectIsMissing(i.key), i.isMissingUserObjectLogged = !0), tt;
    const r = e.a, o = tn(i.user, r);
    if (o == null || o === "") {
      const h = new Ie(e, (g) => Ut(g));
      return this.logger.userObjectAttributeIsMissingCondition(h, i.key, r), ns(r);
    }
    let a, l, c, f;
    const u = e.c;
    switch (u) {
      case 28:
      case 29:
        return a = V(r, o, e, i.key, this.logger), this.evaluateTextEquals(a, N(e.s), u === 29);
      case 20:
      case 21:
        return a = V(r, o, e, i.key, this.logger), this.evaluateSensitiveTextEquals(a, N(e.s), fe(i.setting), t, u === 21);
      case 0:
      case 1:
        return a = V(r, o, e, i.key, this.logger), this.evaluateTextIsOneOf(a, N(e.l), u === 1);
      case 16:
      case 17:
        return a = V(r, o, e, i.key, this.logger), this.evaluateSensitiveTextIsOneOf(a, N(e.l), fe(i.setting), t, u === 17);
      case 30:
      case 31:
        return a = V(r, o, e, i.key, this.logger), this.evaluateTextSliceEqualsAnyOf(a, N(e.l), !0, u === 31);
      case 22:
      case 23:
        return a = V(r, o, e, i.key, this.logger), this.evaluateSensitiveTextSliceEqualsAnyOf(a, N(e.l), fe(i.setting), t, !0, u === 23);
      case 32:
      case 33:
        return a = V(r, o, e, i.key, this.logger), this.evaluateTextSliceEqualsAnyOf(a, N(e.l), !1, u === 33);
      case 24:
      case 25:
        return a = V(r, o, e, i.key, this.logger), this.evaluateSensitiveTextSliceEqualsAnyOf(a, N(e.l), fe(i.setting), t, !1, u === 25);
      case 2:
      case 3:
        return a = V(r, o, e, i.key, this.logger), this.evaluateTextContainsAnyOf(a, N(e.l), u === 3);
      case 4:
      case 5:
        return l = sn(r, o, e, i.key, this.logger), O(l) ? l : this.evaluateSemVerIsOneOf(l, N(e.l), u === 5);
      case 6:
      case 7:
      case 8:
      case 9:
        return l = sn(r, o, e, i.key, this.logger), O(l) ? l : this.evaluateSemVerRelation(l, u, N(e.s));
      case 10:
      case 11:
      case 12:
      case 13:
      case 14:
      case 15:
        return c = rs(r, o, e, i.key, this.logger), O(c) ? c : this.evaluateNumberRelation(c, u, N(e.d));
      case 18:
      case 19:
        return c = os(r, o, e, i.key, this.logger), O(c) ? c : this.evaluateDateTimeRelation(c, N(e.d), u === 18);
      case 34:
      case 35:
        return f = rn(r, o, e, i.key, this.logger), O(f) ? f : this.evaluateArrayContainsAnyOf(f, N(e.l), u === 35);
      case 26:
      case 27:
        return f = rn(r, o, e, i.key, this.logger), O(f) ? f : this.evaluateSensitiveArrayContainsAnyOf(f, N(e.l), fe(i.setting), t, u === 27);
      default:
        w("Comparison operator is invalid.");
    }
  }
  evaluateTextEquals(e, t, i) {
    return e === t !== i;
  }
  evaluateSensitiveTextEquals(e, t, i, s, r) {
    return it(e, i, s) === t !== r;
  }
  evaluateTextIsOneOf(e, t, i) {
    return t.indexOf(e) >= 0 !== i;
  }
  evaluateSensitiveTextIsOneOf(e, t, i, s, r) {
    const o = it(e, i, s);
    return t.indexOf(o) >= 0 !== r;
  }
  evaluateTextSliceEqualsAnyOf(e, t, i, s) {
    for (let r = 0; r < t.length; r++) {
      const o = t[r];
      if (e.length < o.length)
        continue;
      if (i ? Ce(e, o) : hn(e, o))
        return !s;
    }
    return s;
  }
  evaluateSensitiveTextSliceEqualsAnyOf(e, t, i, s, r, o) {
    const a = Ee(e);
    for (let l = 0; l < t.length; l++) {
      const c = t[l];
      let f, u;
      const h = c.indexOf("_");
      if ((h < 0 || isNaN(f = ai(c.slice(0, h))) || f < 0 || !(u = c.slice(h + 1))) && w("Comparison value is invalid."), a.length < f)
        continue;
      const g = r ? a.slice(0, f) : a.slice(a.length - f);
      if (Wn(g, i, s) === u)
        return !o;
    }
    return o;
  }
  evaluateTextContainsAnyOf(e, t, i) {
    for (let s = 0; s < t.length; s++)
      if (e.indexOf(t[s]) >= 0)
        return !i;
    return i;
  }
  evaluateSemVerIsOneOf(e, t, i) {
    let s = !1;
    for (let r = 0; r < t.length; r++) {
      const o = t[r];
      if (!o.length)
        continue;
      const a = mt(o.trim());
      if (!a)
        return !1;
      !s && e.compare(a) === 0 && (s = !0);
    }
    return s !== i;
  }
  evaluateSemVerRelation(e, t, i) {
    const s = mt(i.trim());
    if (!s)
      return !1;
    const r = e.compare(s);
    switch (t) {
      case 6:
        return r < 0;
      case 7:
        return r <= 0;
      case 8:
        return r > 0;
      case 9:
        return r >= 0;
    }
  }
  evaluateNumberRelation(e, t, i) {
    switch (t) {
      case 10:
        return e === i;
      case 11:
        return e !== i;
      case 12:
        return e < i;
      case 13:
        return e <= i;
      case 14:
        return e > i;
      case 15:
        return e >= i;
    }
  }
  evaluateDateTimeRelation(e, t, i) {
    return i ? e < t : e > t;
  }
  evaluateArrayContainsAnyOf(e, t, i) {
    for (let s = 0; s < e.length; s++)
      if (t.indexOf(e[s]) >= 0)
        return !i;
    return i;
  }
  evaluateSensitiveArrayContainsAnyOf(e, t, i, s, r) {
    for (let o = 0; o < e.length; o++) {
      const a = it(e[o], i, s);
      if (t.indexOf(a) >= 0)
        return !r;
    }
    return r;
  }
  evaluatePrerequisiteFlagCondition(e, t) {
    const i = t.logBuilder;
    i?.appendPrerequisiteFlagCondition(e, t.settings);
    const s = e.f, r = k(t.settings, s) ? t.settings[s] : w("Prerequisite flag is missing."), o = Ft(r);
    let a, l;
    if (o !== -1)
      a = o, l = H(e.v, o, !0);
    else if (a = ut(r.v), a !== void 0 && (l = H(e.v, a, !0), a === 3)) {
      const p = H(e.v, 2, !0);
      l === void 0 ? l = p : p !== void 0 && (l = void 0);
    }
    l === void 0 && a !== void 0 && (l = qn(e.v), w(`Type mismatch between comparison value '${me(l)}' and prerequisite flag '${s}'.`));
    const c = t.visitedFlags;
    if (c.push(t.key), c.indexOf(s) >= 0) {
      c.push(s);
      const p = bt(c, void 0, void 0, " -> ");
      w(`Circular dependency detected between the following depending flags: ${p}.`);
    }
    const f = we.forPrerequisiteFlag(s, r, t);
    i?.newLine("(").increaseIndent().newLine(`Evaluating prerequisite flag '${s}':`);
    const u = this.evaluateSetting(f);
    c.pop();
    const h = H(u.selectedValue.v, o);
    let g;
    switch (e.c) {
      case 0:
        g = h === l;
        break;
      case 1:
        g = h !== l;
        break;
      default:
        w("Comparison operator is invalid.");
    }
    return i?.newLine(`Prerequisite flag evaluation result: '${me(h)}'.`).newLine("Condition (").appendPrerequisiteFlagCondition(e, t.settings).append(") evaluates to ").appendConditionResult(g).append(".").decreaseIndent().newLine(")"), g;
  }
  evaluateSegmentCondition(e, t) {
    const i = t.setting._configSegments, s = t.logBuilder;
    if (s?.appendSegmentCondition(e, i), !t.user)
      return t.isMissingUserObjectLogged || (this.logger.userObjectIsMissing(t.key), t.isMissingUserObjectLogged = !0), tt;
    const r = e?.s;
    (!i || !Tt(r, 0, i.length - 1)) && w("Segment reference is invalid.");
    const o = i[r], a = o?.n;
    a.length || w("Segment name is missing."), s?.newLine("(").increaseIndent().newLine(`Evaluating segment '${a}':`);
    const l = o?.r, c = this.evaluateConditions(l, "u", void 0, a, t);
    let f = c;
    if (!O(f))
      switch (e.c) {
        case 0:
          break;
        case 1:
          f = !f;
          break;
        default:
          w("Comparison operator is invalid.");
      }
    return s && (s.newLine("Segment evaluation result: "), (O(f) ? s.append(f) : s.append(`User ${Hn(c ? 0 : 1)}`)).append("."), s.newLine("Condition (").appendSegmentCondition(e, i).append(")"), (O(f) ? s.append(" failed to evaluate") : s.append(" evaluates to ").appendConditionResult(f)).append("."), s.decreaseIndent().newLine(")")), f;
  }
}
function nt(n, e, t) {
  return { selectedValue: n, matchedTargetingRule: e, matchedPercentageOption: t };
}
function it(n, e, t) {
  return Wn(Ee(n), e, t);
}
function Wn(n, e, t) {
  return Vi(n + Ee(e) + Ee(t));
}
function Kn(n) {
  return O(n) ? n : n instanceof Date ? String(n.getTime() / 1e3) : vn(n) ? JSON.stringify(n) : U(n);
}
function V(n, e, t, i, s) {
  if (O(e))
    return e;
  e = Kn(e);
  const r = new Ie(t, (o) => Ut(o));
  return s.userObjectAttributeIsAutoConverted(r, i, n, e), e;
}
function sn(n, e, t, i, s) {
  let r;
  return O(e) && (r = mt(e.trim())) ? r : Ge(s, t, i, n, `'${U(e)}' is not a valid semantic version`);
}
function rs(n, e, t, i, s) {
  if (G(e))
    return e;
  let r;
  return O(e) && (!isNaN(r = It(e.replace(",", "."))) || e.trim() === "NaN") ? r : Ge(s, t, i, n, `'${U(e)}' is not a valid decimal number`);
}
function os(n, e, t, i, s) {
  if (e instanceof Date)
    return e.getTime() / 1e3;
  if (G(e))
    return e;
  let r;
  return O(e) && (!isNaN(r = It(e.replace(",", "."))) || e.trim() === "NaN") ? r : Ge(s, t, i, n, `'${U(e)}' is not a valid Unix timestamp (number of seconds elapsed since Unix epoch)`);
}
function rn(n, e, t, i, s) {
  let r = e;
  if (O(r))
    try {
      r = JSON.parse(r);
    } catch {
    }
  return vn(r) ? r : Ge(s, t, i, n, `'${U(e)}' is not a valid string array`);
}
function Ge(n, e, t, i, s) {
  const r = new Ie(e, (o) => Ut(o));
  return n.userObjectAttributeIsInvalid(r, t, s, i), is(i, s);
}
function fe(n) {
  var e;
  return (e = n._configJsonSalt) !== null && e !== void 0 ? e : w("Config JSON salt is missing.");
}
function N(n) {
  return n ?? w("Comparison value is missing.");
}
var on;
(function(n) {
  n[n.UnexpectedError = -1] = "UnexpectedError", n[n.None = 0] = "None", n[n.InvalidConfigModel = 1] = "InvalidConfigModel", n[n.SettingValueTypeMismatch = 2] = "SettingValueTypeMismatch", n[n.ConfigJsonNotAvailable = 1e3] = "ConfigJsonNotAvailable", n[n.SettingKeyMissing = 1001] = "SettingKeyMissing";
})(on || (on = {}));
function Bn(n, e, t, i) {
  return {
    key: n,
    value: e.returnValue,
    variationId: e.selectedValue.i,
    fetchTime: t,
    user: i,
    isDefaultValue: !1,
    matchedTargetingRule: e.matchedTargetingRule,
    matchedPercentageOption: e.matchedPercentageOption,
    errorCode: 0
  };
}
function X(n, e, t, i, s, r, o = -1) {
  return {
    key: n,
    value: e,
    fetchTime: t,
    user: i,
    isDefaultValue: !0,
    errorCode: o,
    _errorMessage: s,
    get errorMessage() {
      var a;
      return (a = this._errorMessage) === null || a === void 0 ? void 0 : a.toString();
    },
    errorException: r
  };
}
function Ve(n, e, t, i, s, r, o) {
  let a;
  if (!e)
    return a = o.configJsonIsNotPresentSingle(t, "defaultValue", i), X(t, i, K(r), s, W(a), void 0, 1e3);
  if (!k(e, t)) {
    const c = new Ie(e, (f) => bt(Object.keys(f)));
    return a = o.settingEvaluationFailedDueToMissingKey(t, "defaultValue", i, c), X(t, i, K(r), s, W(a), void 0, 1001);
  }
  const l = n.evaluate(i, new we(t, e[t], s, e));
  return Bn(t, l, K(r), s);
}
function an(n, e, t, i, s, r) {
  let o;
  if (!Mt(e, s, r))
    return [[], o];
  const a = [];
  for (const l in e) {
    if (!k(e, l))
      continue;
    const c = e[l];
    let f;
    try {
      const u = n.evaluate(null, new we(l, c, t, e));
      f = Bn(l, u, K(i), t);
    } catch (u) {
      o ?? (o = []), o.push(u), f = X(l, null, K(i), t, J(u), u, Te(u));
    }
    a.push(f);
  }
  return [a, o];
}
function Mt(n, e, t) {
  return n ? !0 : (e.configJsonIsNotPresent(t), !1);
}
function zn(n, e, t, i) {
  if (!Mt(n, t, i))
    return null;
  for (const s in n) {
    if (!k(n, s))
      continue;
    const r = n[s], o = Ft(r);
    if (e === r.i)
      return { settingKey: s, settingValue: H(r.v, o) };
    const a = r.r;
    if (a?.length)
      for (let c = 0; c < a.length; c++) {
        const f = a[c];
        if (Dt(f)) {
          const u = f.p;
          for (let h = 0; h < u.length; h++) {
            const g = u[h];
            if (e === g.i)
              return { settingKey: s, settingValue: H(g.v, o) };
          }
        } else {
          const u = f.s;
          if (e === u.i)
            return { settingKey: s, settingValue: H(u.v, o) };
        }
      }
    const l = r.p;
    if (l?.length)
      for (let c = 0; c < l.length; c++) {
        const f = l[c];
        if (e === f.i)
          return { settingKey: s, settingValue: H(f.v, o) };
      }
  }
  return t.settingForVariationIdIsNotPresent(e), null;
}
class Oe extends Error {
  constructor(e, t) {
    super(t), this.errorCode = e, this.message = t, this.name = Oe.name, St(this, Oe);
  }
}
function Te(n) {
  return n instanceof Error ? n instanceof Oe ? n.errorCode : n instanceof Se ? 1 : -1 : -1;
}
class as {
  constructor() {
    this.instances = $();
  }
  getOrCreate(e) {
    let t;
    const i = this.instances[e.sdkKey];
    if (i) {
      const [r] = i;
      if (t = r.deref(), t)
        return [t, !0];
    }
    const s = {};
    return t = new z(e, s), this.instances[e.sdkKey] = [fn(t), s], [t, !1];
  }
  remove(e, t) {
    const i = this.instances[e];
    if (i) {
      const [s, r] = i, o = !!s.deref();
      if (!o || r === t)
        return delete this.instances[e], o;
    }
    return !1;
  }
  clear() {
    const e = [];
    for (const t in this.instances) {
      const [i] = this.instances[t], s = i.deref();
      s && e.push(s), delete this.instances[t];
    }
    return e;
  }
}
const he = new as();
class z {
  static get instanceCache() {
    return he;
  }
  static get(e, t, i, s) {
    var r;
    Z(e, "sdkKey", !0), i == null || x(i, "options");
    const o = t === 0 ? new Yi(e, s, i) : t === 2 ? new Gi(e, s, i) : t === 1 ? new Ji(e, s, i) : ne(t, "pollingMode", "PollingMode", () => !1);
    ((r = o.flagOverrides) === null || r === void 0 ? void 0 : r.behaviour) !== 0 && !ls(e, o.baseUrlOverriden) && ee("sdkKey", `Expected a string matching the SDK Key format, got '${U(e)}'.`);
    const [a, l] = he.getOrCreate(o);
    return l && i && o.logger.clientIsAlreadyCreated(e), a;
  }
  constructor(e, t) {
    var i;
    this.cacheToken = t, this.options = e, e.logger.isEnabled(4) && e.logger.debug(d.from("OPTIONS")`Initializing ConfigCatClient. Options: ${JSON.stringify(cs(e))}`), this.hooks = e.yieldHooks(), this.hooks.configCatClient = this, this.defaultUser = e.defaultUser, this.evaluator = new ss(e.logger), ((i = e.flagOverrides) === null || i === void 0 ? void 0 : i.behaviour) !== 0 ? this.configService = e.createConfigService() : (this.configService = null, this.hooks.emit("clientReady", 1)), this.suppressFinalize = De(this, { sdkKey: e.sdkKey, cacheToken: t, configService: this.configService, logger: e.logger });
  }
  initConfigService(e) {
    this.configService = e;
  }
  static finalize(e) {
    v(e.logger, "finalize"), e.cacheToken && he.remove(e.sdkKey, e.cacheToken), z.close(e.configService, e.logger);
  }
  static close(e, t, i) {
    v(t, "close"), i?.tryDisconnect(), e?.dispose();
  }
  dispose() {
    const e = this.options;
    v(e.logger, "dispose"), this.cacheToken && he.remove(e.sdkKey, this.cacheToken), z.close(this.configService, e.logger, this.hooks), this.suppressFinalize();
  }
  static disposeAll() {
    const e = he.clear();
    let t;
    for (const i of e)
      try {
        z.close(i.configService, i.options.logger, i.hooks), i.suppressFinalize();
      } catch (s) {
        t ?? (t = []), t.push(s);
      }
    if (t)
      throw typeof AggregateError == "function" ? AggregateError(t) : t.pop();
  }
  async getValueAsync(e, t, i) {
    v(this.options.logger, "getValueAsync"), Ke(e), Be(t), te(i);
    let s, r, o = null;
    i ?? (i = this.defaultUser);
    try {
      let a;
      [a, o] = await this.getSettingsAsync(), r = Ve(this.evaluator, a, e, t, i, o, this.options.logger), s = r.value;
    } catch (a) {
      this.options.logger.settingEvaluationErrorSingle("getValueAsync", e, "defaultValue", t, a), r = X(e, t, K(o), i, J(a), a, Te(a)), s = t;
    }
    return this.hooks.emit("flagEvaluated", r), s;
  }
  async getValueDetailsAsync(e, t, i) {
    v(this.options.logger, "getValueDetailsAsync"), Ke(e), Be(t), te(i);
    let s, r = null;
    i ?? (i = this.defaultUser);
    try {
      let o;
      [o, r] = await this.getSettingsAsync(), s = Ve(this.evaluator, o, e, t, i, r, this.options.logger);
    } catch (o) {
      this.options.logger.settingEvaluationErrorSingle("getValueDetailsAsync", e, "defaultValue", t, o), s = X(e, t, K(r), i, J(o), o, Te(o));
    }
    return this.hooks.emit("flagEvaluated", s), s;
  }
  async getAllKeysAsync() {
    v(this.options.logger, "getAllKeysAsync");
    const e = "empty array";
    try {
      const [t] = await this.getSettingsAsync();
      return Mt(t, this.options.logger, e) ? Object.keys(t) : [];
    } catch (t) {
      return this.options.logger.settingEvaluationError("getAllKeysAsync", e, t), [];
    }
  }
  async getAllValuesAsync(e) {
    v(this.options.logger, "getAllValuesAsync"), te(e);
    const t = "empty array";
    let i, s, r;
    e ?? (e = this.defaultUser);
    try {
      const [o, a] = await this.getSettingsAsync();
      [s, r] = an(this.evaluator, o, e, a, this.options.logger, t), i = s.map((l) => ({ settingKey: l.key, settingValue: l.value }));
    } catch (o) {
      return this.options.logger.settingEvaluationError("getAllValuesAsync", t, o), [];
    }
    r?.length && this.options.logger.settingEvaluationError("getAllValuesAsync", "evaluation result", typeof AggregateError == "function" ? AggregateError(r) : r.pop());
    for (const o of s)
      this.hooks.emit("flagEvaluated", o);
    return i;
  }
  async getAllValueDetailsAsync(e) {
    v(this.options.logger, "getAllValueDetailsAsync"), te(e);
    const t = "empty array";
    let i, s;
    e ?? (e = this.defaultUser);
    try {
      const [r, o] = await this.getSettingsAsync();
      [i, s] = an(this.evaluator, r, e, o, this.options.logger, t);
    } catch (r) {
      return this.options.logger.settingEvaluationError("getAllValueDetailsAsync", t, r), [];
    }
    s?.length && this.options.logger.settingEvaluationError("getAllValueDetailsAsync", "evaluation result", typeof AggregateError == "function" ? AggregateError(s) : s.pop());
    for (const r of i)
      this.hooks.emit("flagEvaluated", r);
    return i;
  }
  async getKeyAndValueAsync(e) {
    v(this.options.logger, "getKeyAndValueAsync"), Yn(e);
    const t = "null";
    try {
      const [i] = await this.getSettingsAsync();
      return zn(i, e, this.options.logger, t);
    } catch (i) {
      return this.options.logger.settingEvaluationError("getKeyAndValueAsync", t, i), null;
    }
  }
  async forceRefreshAsync() {
    if (v(this.options.logger, "forceRefreshAsync"), this.configService)
      try {
        const [e] = await this.configService.refreshConfigAsync();
        return e;
      } catch (e) {
        return this.options.logger.clientMethodError("forceRefreshAsync", e), _e(-1, J(e), e);
      }
    else
      return _e(1, "Client is configured to use the LocalOnly override behavior, which prevents synchronization with external cache and making HTTP requests.");
  }
  setDefaultUser(e) {
    this.defaultUser = x(e, "defaultUser");
  }
  clearDefaultUser() {
    this.defaultUser = void 0;
  }
  get isOffline() {
    var e, t;
    return (t = (e = this.configService) === null || e === void 0 ? void 0 : e.isOffline) !== null && t !== void 0 ? t : !0;
  }
  setOnline() {
    this.configService ? this.configService.setOnline() : this.options.logger.configServiceMethodHasNoEffectDueToOverrideBehavior(Ye(0), "setOnline");
  }
  setOffline() {
    var e;
    (e = this.configService) === null || e === void 0 || e.setOffline();
  }
  waitForReady() {
    const e = this.configService;
    return e ? e.readyPromise : Promise.resolve(1);
  }
  snapshot() {
    const e = () => {
      var s;
      const r = this.options.cache.getInMemory();
      return [r.isEmpty ? null : (s = r.config.f) !== null && s !== void 0 ? s : $(), r];
    };
    let t, i;
    try {
      const { flagOverrides: s } = this.options;
      if (s) {
        const r = s.dataSource.getOverrides();
        switch (s.behaviour) {
          case 0:
            return new ge(r, null, this);
          case 1:
            return [t, i] = e(), new ge(t && Re(t) ? Object.assign(Object.assign({}, t), r) : r, i, this);
          case 2:
            return [t, i] = e(), new ge(t && Re(t) ? Object.assign(Object.assign({}, r), t) : r, i, this);
        }
      }
      return [t, i] = e(), new ge(t, i, this);
    } catch (s) {
      return this.options.logger.clientMethodError("snapshot", s), new ge($(), null, this);
    }
  }
  async getSettingsAsync() {
    v(this.options.logger, "getSettingsAsync");
    const e = async () => {
      var i;
      const s = await this.configService.getConfigAsync();
      return [s.isEmpty ? null : (i = s.config.f) !== null && i !== void 0 ? i : $(), s];
    }, { flagOverrides: t } = this.options;
    if (t) {
      let i, s;
      const r = t.dataSource.getOverrides();
      switch (t.behaviour) {
        case 0:
          return [r, null];
        case 1:
          return [i, s] = await e(), [i && Re(i) ? Object.assign(Object.assign({}, i), r) : r, s];
        case 2:
          return [i, s] = await e(), [i && Re(i) ? Object.assign(Object.assign({}, r), i) : r, s];
      }
    }
    return await e();
  }
  on(e, t) {
    return this.hooks.on(e, t), this;
  }
  once(e, t) {
    return this.hooks.once(e, t), this;
  }
  removeListener(e, t) {
    return this.hooks.removeListener(e, t), this;
  }
  removeAllListeners(e) {
    return this.hooks.removeAllListeners(e), this;
  }
  listeners(e) {
    return this.hooks.listeners(e);
  }
  listenerCount(e) {
    return this.hooks.listenerCount(e);
  }
  eventNames() {
    return this.hooks.eventNames();
  }
}
const We = z.prototype;
We.addListener = We.on;
We.off = We.removeListener;
class ge {
  constructor(e, t, i) {
    this.mergedSettings = e, this.remoteConfig = t, this.defaultUser = i.defaultUser, this.evaluator = i.evaluator, this.options = i.options, this.cacheState = t ? i.configService.getCacheState(t) : 1;
  }
  get fetchedConfig() {
    const e = this.remoteConfig;
    return e && !e.isEmpty ? e.config : null;
  }
  getAllKeys() {
    return this.mergedSettings ? Object.keys(this.mergedSettings) : [];
  }
  getValue(e, t, i) {
    v(this.options.logger, "Snapshot.getValue"), Ke(e), Be(t), te(i);
    let s, r;
    i ?? (i = this.defaultUser);
    try {
      r = Ve(this.evaluator, this.mergedSettings, e, t, i, this.remoteConfig, this.options.logger), s = r.value;
    } catch (o) {
      this.options.logger.settingEvaluationErrorSingle("Snapshot.getValue", e, "defaultValue", t, o), r = X(e, t, K(this.remoteConfig), i, J(o), o, Te(o)), s = t;
    }
    return this.options.hooks.emit("flagEvaluated", r), s;
  }
  getValueDetails(e, t, i) {
    v(this.options.logger, "Snapshot.getValueDetails"), Ke(e), Be(t), te(i);
    let s;
    i ?? (i = this.defaultUser);
    try {
      s = Ve(this.evaluator, this.mergedSettings, e, t, i, this.remoteConfig, this.options.logger);
    } catch (r) {
      this.options.logger.settingEvaluationErrorSingle("Snapshot.getValueDetails", e, "defaultValue", t, r), s = X(e, t, K(this.remoteConfig), i, J(r), r, Te(r));
    }
    return this.options.hooks.emit("flagEvaluated", s), s;
  }
  getKeyAndValue(e) {
    v(this.options.logger, "Snapshot.getKeyAndValue"), Yn(e);
    const t = "null";
    try {
      return zn(this.mergedSettings, e, this.options.logger, t);
    } catch (i) {
      return this.options.logger.settingEvaluationError("Snapshot.getKeyAndValue", t, i), null;
    }
  }
}
function ls(n, e) {
  if (e && n.length > dt.length && Ce(n, dt))
    return !0;
  const t = n.split("/"), i = 22;
  switch (t.length) {
    case 2:
      return t[0].length === i && t[1].length === i;
    case 3:
      return t[0] === "configcat-sdk-1" && t[1].length === i && t[2].length === i;
    default:
      return !1;
  }
}
function Ke(n) {
  Z(n, "key", !0);
}
function Be(n) {
  n != null && !$t(n) && ee("defaultValue", "The default value must be boolean, number, string, null or undefined.", void 0, TypeError);
}
function te(n) {
  n == null || x(n, "user");
}
function Yn(n) {
  Z(n, "variationId", !0);
}
function cs(n) {
  return qt(n, (e, t) => t == null ? t : e === "defaultUser" ? Vn(t) : e === "flagOverrides" ? qt(t, (i, s) => Le(s) ? U(s) : s) : Le(t) ? U(t) : t);
}
let De = function(n, e) {
  if (typeof FinalizationRegistry == "function") {
    const t = new FinalizationRegistry((i) => z.finalize(i));
    De = (i, s) => {
      const r = {};
      return t.register(i, s, r), () => t.unregister(r);
    };
  } else
    De = () => () => {
    };
  return De(n, e);
};
function us(n, e, t, i) {
  return z.get(n, e, t, i);
}
function Ss(n, e) {
  return ne(n, "logLevel", "LogLevel", (t) => Sn(t) !== void 0), e == null || Z(e, "eol", !0), new An(n, e);
}
function As(n, e, t) {
  return x(n, "map"), ne(e, "behaviour", "OverrideBehaviour", (i) => Ye(i) !== void 0), t == null || Ct(t, "watchChanges"), { dataSource: new Ui(n, t), behaviour: e };
}
function Os(n, e, t, i) {
  return ne(n, "behaviour", "OverrideBehaviour", (s) => Ye(s) !== void 0), e == null || Ct(e, "watchChanges"), t == null || Z(t, "paramPrefix"), i == null || x(i, "queryStringProvider"), { dataSource: new _i(e, t, i), behaviour: n };
}
const de = "configCache";
class Gn {
  static tryGetFactory() {
    const e = fs();
    if (e)
      return (t) => new ze(new Gn(e), t.logger);
  }
  constructor(e) {
    this.dbConnectionFactory = e;
  }
  async set(e, t) {
    const i = await this.dbConnectionFactory();
    try {
      await new Promise((s, r) => {
        const o = i.transaction(de, "readwrite");
        o.oncomplete = () => s(), o.onerror = (l) => r(l.target.error), o.objectStore(de).put(t, e);
      });
    } finally {
      i.close();
    }
  }
  async get(e) {
    const t = await this.dbConnectionFactory();
    try {
      return await new Promise((i, s) => {
        const r = t.transaction(de, "readonly");
        let o;
        r.oncomplete = () => i(o), r.onerror = (c) => s(c.target.error);
        const l = r.objectStore(de).get(e);
        l.onsuccess = (c) => o = c.target.result;
      });
    } finally {
      t.close();
    }
  }
}
function fs() {
  if (typeof indexedDB < "u")
    try {
      const n = () => new Promise((e, t) => {
        const i = indexedDB.open("@configcat/sdk");
        i.onupgradeneeded = (s) => s.target.result.createObjectStore(de), i.onsuccess = (s) => e(s.target.result), i.onerror = (s) => t(s.target.error);
      });
      return n().then((e) => e.close()).catch(() => {
      }), n;
    } catch {
    }
}
class Pt {
  static tryGetFactory() {
    const e = hs();
    if (e)
      return (t) => new ze(new Pt(e), t.logger);
  }
  constructor(e) {
    this.storage = e;
  }
  set(e, t) {
    this.storage.setItem(e, gs(t));
  }
  get(e) {
    const t = this.storage.getItem(e);
    if (t)
      return ds(t);
  }
}
function hs() {
  if (typeof localStorage < "u") {
    const n = "__configcat_localStorage_test";
    try {
      const e = localStorage;
      e.setItem(n, n);
      let t;
      try {
        t = e.getItem(n);
      } finally {
        e.removeItem(n);
      }
      if (t === n)
        return e;
    } catch {
    }
  }
}
function gs(n) {
  return n = encodeURIComponent(n), n = n.replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16))), btoa(n);
}
function ds(n) {
  return n = atob(n), n = n.replace(/[%\x80-\xFF]/g, (e) => "%" + e.charCodeAt(0).toString(16)), decodeURIComponent(n);
}
class Je {
  constructor() {
    this.requestRetryDelayMs = bn, this.disposeToken = new ve();
  }
  static getFactory() {
    return () => new Je();
  }
  dispose() {
    this.disposeToken.abort();
  }
  fetchAsync(e) {
    return this[ie](e);
  }
  async fetchWithRetryAsync(e, t) {
    const i = t?.ifDebug;
    let s;
    i && (s = un(), i.debug(d.from(I)`[${s}] Preparing request...`));
    let { url: r } = e;
    const o = !Pn(e.url), { headers: a, timeoutMs: l } = e;
    r = Cn(r, e);
    for (let c = 0; ; c++) {
      if (this.disposeToken.aborted)
        throw new D("abort");
      try {
        const f = await this.fetchCoreAsync(r, o ? a : void 0, l, { debugLogger: i, requestId: s, fetchResponse: void 0 });
        if (pe.prototype.isExpected.call(f) || (i?.debug(d.from(I)`[${s}] Received unexpected status code.`), c >= ye))
          return f;
      } catch (f) {
        if (f instanceof D)
          switch (f.cause) {
            case "abort":
              throw i?.debug(d.from(I)`[${s}] Request aborted.`), f;
            case "timeout":
              i?.debug(d.from(I)`[${s}] Request timed out.`);
              break;
            case "failure":
              i?.debug(d.from(I)`[${s}] Request failed.`);
              break;
          }
        else
          throw f;
        if (c >= ye)
          throw f;
      }
      await ke(this.requestRetryDelayMs), i?.debug(d.from(I)`[${s}] Trying request again...`);
    }
  }
  fetchCoreAsync(e, t, i, s) {
    let r;
    return new Promise((o, a) => {
      const { debugLogger: l, requestId: c } = s, f = new XMLHttpRequest();
      r = this.disposeToken.registerCallback(() => f.abort()), f.onreadystatechange = () => this.handleStateChange(f, o, a, s), f.ontimeout = () => {
        var u;
        return a(new D("timeout", f.timeout, (u = s.fetchResponse) === null || u === void 0 ? void 0 : u.rayId));
      }, f.onabort = () => {
        var u;
        return a(new D("abort", (u = s.fetchResponse) === null || u === void 0 ? void 0 : u.rayId));
      }, f.onerror = () => {
        var u;
        return a(new D("failure", void 0, (u = s.fetchResponse) === null || u === void 0 ? void 0 : u.rayId));
      }, f.open("GET", e, !0), f.timeout = i, t && this.setRequestHeaders(f, t), l?.debug(d.from(I, "URL")`[${c}] Sending request... (Url: '${e}')`), f.send(null);
    }).finally(() => r?.());
  }
  handleStateChange(e, t, i, s) {
    var r;
    try {
      const { debugLogger: o, requestId: a } = s;
      if (e.readyState === 2) {
        const { status: l, statusText: c } = e;
        if (o) {
          const u = e.getResponseHeader("ETag");
          o.debug(d.from(I, "STATUS_CODE", "REASON_PHRASE", "ETAG")`[${a}] Received headers. (StatusCode: ${l}, ReasonPhrase: '${c}', ETag: '${u ?? ""}')`);
        }
        const f = ln(e);
        s.fetchResponse = new pe(l, c, f);
      } else if (e.readyState === 4) {
        const { status: l, statusText: c } = e;
        if (l) {
          const f = (r = s.fetchResponse) !== null && r !== void 0 ? r : new pe(l, c, ln(e));
          if (l === 200) {
            const u = f.body = e.responseText;
            o?.debug(d.from(I, "LENGTH")`[${a}] Received body. (Length: ${u.length})`);
          }
          t(f);
        }
      }
    } catch (o) {
      i(o);
    }
  }
  setRequestHeaders(e, t) {
  }
}
Je.prototype[ie] = function(n, e) {
  return v(e, "XmlHttpRequestConfigFetcher.fetchAsync"), this.fetchWithRetryAsync(n, e);
};
function ln(n) {
  const e = [];
  return t("ETag", n, e), t("CF-RAY", n, e), e;
  function t(i, s, r) {
    const o = s.getResponseHeader(i);
    o != null && r.push([i, o]);
  }
}
class Jn {
  dispose() {
    this.disposeToken.abort();
  }
  constructor(e) {
    this.runsOnServerSide = e, this.requestRetryDelayMs = bn, this.disposeToken = new ve();
  }
  fetchAsync(e) {
    return this[ie](e);
  }
  async fetchWithRetryAsync(e, t) {
    var i, s;
    const r = t?.ifDebug;
    let o;
    r && (o = un(), r.debug(d.from(I)`[${o}] Preparing request...`));
    let { url: a } = e;
    const l = !Pn(a), { lastETag: c, timeoutMs: f } = e;
    this.runsOnServerSide || (a = Cn(a, e));
    for (let u = 0; ; u++) {
      if (this.disposeToken.aborted)
        throw new D("abort");
      const h = /* @__PURE__ */ Object.create(null);
      h.method = "GET", l ? this.setRequestHeaders(h, e.headers) : this.runsOnServerSide && cn(h, e.headers), this.runsOnServerSide && c && ((i = h.headers) !== null && i !== void 0 ? i : h.headers = []).push(["If-None-Match", c]);
      let g, p;
      if (typeof AbortController == "function") {
        const y = new AbortController(), S = this.disposeToken.registerCallback(() => y.abort());
        h.signal = y.signal;
        const m = setTimeout(() => y.abort(), f);
        p = () => {
          clearTimeout(m), S();
        };
      }
      try {
        const y = await this.fetchCoreAsync(a, h, o, r), { status: S, statusText: m } = y;
        if (r) {
          const B = y.headers.get("ETag");
          r.debug(d.from(I, "STATUS_CODE", "REASON_PHRASE", "ETAG")`[${o}] Received headers. (StatusCode: ${S}, ReasonPhrase: '${m}', ETag: '${B ?? ""}')`);
        }
        const C = vs(y), b = new pe(S, m, C);
        g = b.rayId;
        let L;
        if (S === 200 && (L = b.body = await y.text(), r?.debug(d.from(I, "LENGTH")`[${o}] Received body. (Length: ${L.length})`)), pe.prototype.isExpected.call(b) || (r?.debug(d.from(I)`[${o}] Received unexpected status code.`), u >= ye))
          return b;
      } catch (y) {
        if (y instanceof DOMException && y.name === "AbortError") {
          if (!(!((s = h.signal) === null || s === void 0) && s.aborted) || this.disposeToken.aborted)
            throw r?.debug(d.from(I)`[${o}] Request aborted.`), new D("abort", g);
          if (r?.debug(d.from(I)`[${o}] Request timed out.`), u >= ye)
            throw new D("timeout", f, g);
        } else if (r?.debug(d.from(I)`[${o}] Request failed.`), u >= ye)
          throw new D("failure", y, g);
      } finally {
        p?.();
      }
      await ke(this.requestRetryDelayMs), r?.debug(d.from(I)`[${o}] Trying request again...`);
    }
  }
  fetchCoreAsync(e, t, i, s) {
    if (s)
      if (this.runsOnServerSide) {
        let r;
        const o = t.headers;
        if (o) {
          for (const [a, l] of o)
            if (a.toLowerCase() === "if-none-match") {
              r = l;
              break;
            }
        }
        s.debug(d.from(I, "URL", "IF_NONE_MATCH")`[${i}] Sending request... (Url: '${e}', If-None-Match: '${r ?? ""}')`);
      } else
        s.debug(d.from(I, "URL")`[${i}] Sending request... (Url: '${e}')`);
    return fetch(e, t);
  }
  setRequestHeaders(e, t) {
    this.runsOnServerSide && cn(e, t);
  }
}
Jn.prototype[ie] = function(n, e) {
  return v(e, "FetchApiConfigFetcherBase.fetchAsync"), this.fetchWithRetryAsync(n, e);
};
function cn(n, e) {
  var t;
  for (const [i, s] of e)
    ((t = n.headers) !== null && t !== void 0 ? t : n.headers = []).push([i, s]);
}
function vs(n) {
  const e = [];
  return t("ETag", n, e), t("CF-RAY", n, e), e;
  function t(i, s, r) {
    const o = s.headers.get(i);
    o != null && r.push([i, o]);
  }
}
class Qn extends Jn {
  static getFactory() {
    return (e) => new Qn();
  }
}
const ps = "2.7.0", Ts = {
  // Vue's `App.prototype.use` does not play nicely with generic `install` functions, so we resort to using a discriminated union.
  install: (n, e) => {
    const { sdkKey: t, pollingMode: i, clientOptions: s } = e, r = {
      sdkType: "ConfigCat-Vue",
      sdkVersion: ps,
      eventEmitterFactory: () => new En(),
      defaultCacheFactory: Pt.tryGetFactory(),
      configFetcherFactory: Je.getFactory()
    }, o = us(
      t,
      i ?? vt.AutoPoll,
      s,
      r
    );
    n.provide("configCatClient", o);
    const a = n.unmount;
    n.unmount = function() {
      a.call(this), o.dispose();
    };
  }
}, Cs = /* @__PURE__ */ Zn({
  __name: "FeatureWrapper",
  props: {
    featureKey: {},
    userObject: {}
  },
  emits: ["flagValueChanged"],
  setup(n, { emit: e }) {
    const t = e, i = n, s = ei(null), r = ti("configCatClient") ?? (() => {
      throw new Error("ConfigCatPlugin was not installed.");
    })(), o = () => {
      const l = r.snapshot().getValue(i.featureKey, !1, i.userObject);
      s.value !== l && (s.value = l, t("flagValueChanged", l));
    };
    return ni(() => {
      const a = r.snapshot(), l = a.cacheState;
      l == xe.HasUpToDateFlagData || l == xe.HasLocalOverrideFlagDataOnly ? s.value = a.getValue(
        i.featureKey,
        !1,
        i.userObject
      ) : r.getValueAsync(i.featureKey, !1, i.userObject).then((c) => {
        s.value = c;
      }), r.on("configChanged", o);
    }), ii(
      () => [i.featureKey, i.userObject],
      () => {
        r.getValueAsync(i.featureKey, !1, i.userObject).then((a) => {
          s.value !== a && (s.value = a, t("flagValueChanged", a));
        });
      }
    ), si(() => {
      r.off("configChanged", o);
    }), (a, l) => s.value === !0 ? Qe(a.$slots, "default", {}, void 0, void 0, 0) : s.value === !1 ? Qe(a.$slots, "else", {}, void 0, void 0, 1) : Qe(a.$slots, "loading", {}, void 0, void 0, 2);
  }
});
export {
  xe as ClientCacheState,
  Qn as ClientSideFetchApiConfigFetcher,
  Ts as ConfigCatPlugin,
  ms as ConfigJson,
  pt as DataGovernance,
  on as EvaluationErrorCode,
  Cs as FeatureWrapper,
  D as FetchError,
  fi as FetchRequest,
  pe as FetchResponse,
  d as FormattableLogMessage,
  Gn as IndexedDBConfigCache,
  Pt as LocalStorageConfigCache,
  rt as LogLevel,
  ht as OverrideBehaviour,
  vt as PollingMode,
  lt as PrerequisiteFlagComparator,
  Bt as RefreshErrorCode,
  ct as SegmentComparator,
  Pe as SettingType,
  Es as User,
  at as UserComparator,
  Je as XmlHttpRequestConfigFetcher,
  Ss as createConsoleLogger,
  As as createFlagOverridesFromMap,
  Os as createFlagOverridesFromQueryParams,
  Rn as createSettingFromValue,
  In as deserializeConfig,
  wn as prepareConfig
};
