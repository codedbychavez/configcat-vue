import { inject as ii, defineComponent as si, ref as rt, onBeforeMount as ri, watch as hn, onUnmounted as oi, renderSlot as Xe, toValue as te, onScopeDispose as ai } from "vue";
const ot = "0123456789abcdef";
class ye {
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
function Ue(n, e) {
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
const Vt = typeof performance < "u" && _(performance?.now) ? () => performance.now() : () => (/* @__PURE__ */ new Date()).getTime(), gn = typeof crypto < "u" && _(crypto == null ? void 0 : crypto.randomUUID) ? () => crypto.randomUUID() : () => {
  const n = new Array(36);
  for (let e = 0; e < n.length; e++) {
    let t;
    n[e] = e === 8 || e === 13 || e === 18 || e === 23 ? 45 : e === 14 ? 52 : (t = Math.random() * 16 | 0, ot.charCodeAt(e === 19 ? t & 3 | 8 : t));
  }
  return String.fromCharCode(...n);
};
function dn(n) {
  return new li(n);
}
const li = typeof WeakRef == "function" ? WeakRef : ci();
function ci() {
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
function At(n, e, t) {
  for (let i = t == null ? 0 : Math.max(t, 0); i < n.length; i++) {
    const s = n.charCodeAt(i);
    for (let r = 0; r < e.length; r++)
      if (e.charCodeAt(r) === s)
        return i;
  }
  return -1;
}
function Ie(n, e) {
  return n.lastIndexOf(e, 0) >= 0;
}
function vn(n, e) {
  return n.indexOf(e, n.length - e.length) >= 0;
}
function J(n, e = !1) {
  return n instanceof Error ? t(n, "") : U(n);
  function t(i, s, r) {
    const o = i.toString();
    let l = (s && s.substring(4) + "--> ") + o;
    if (e && i.stack) {
      let a = i.stack.trim();
      Ie(a, o) && (a = a.substring(o.length).trim()), l += `
` + a.replace(/^\s*(?:at\s)?/gm, s + "    at ");
    }
    if (typeof AggregateError == "function" && i instanceof AggregateError) {
      (r ?? (r = [])).push(i);
      for (const a of i.errors)
        if (a instanceof Error) {
          if (r.indexOf(a) >= 0)
            continue;
          l += `
` + t(a, s + "    ", r);
        } else
          l += `
` + s + "--> " + U(a);
      r.pop();
    }
    return l;
  }
}
function $() {
  return /* @__PURE__ */ Object.create(null);
}
const pn = _(Object.setPrototypeOf) ? Object.setPrototypeOf : (n, e) => (n.__proto__ = e, n);
function Ot(n, e) {
  n instanceof e || pn(n, e.prototype);
}
function k(n, e) {
  return Object.prototype.hasOwnProperty.call(n, e);
}
function Fe(n) {
  for (const e in n)
    if (k(n, e))
      return !0;
  return !1;
}
function jt(n, e) {
  const t = {};
  for (const i in n)
    if (k(n, i)) {
      const s = n[i];
      t[i] = e ? e(i, s) : s;
    }
  return t;
}
function Tt(n) {
  return typeof n == "boolean";
}
function G(n) {
  return typeof n == "number";
}
function yn(n, e, t) {
  return G(n) && e <= n && n <= t;
}
const Ct = _(Number.isSafeInteger) ? Number.isSafeInteger : (n) => G(n) && isFinite(n) && Math.floor(n) === n && Math.abs(n) <= 9007199254740991;
function bt(n, e, t) {
  return Ct(n) && e <= n && n <= t;
}
function O(n) {
  return typeof n == "string";
}
function Me(n) {
  return typeof n == "object" && n !== null && !q(n);
}
function q(n) {
  return Array.isArray(n);
}
function mn(n) {
  return q(n) && !n.some((e) => !O(e));
}
function _(n) {
  return typeof n == "function";
}
function En(n) {
  return _(n?.then);
}
function It(n, e, t) {
  return Tt(n) || we(n, e, "boolean", t), n;
}
function Sn(n, e, t) {
  return G(n) || we(n, e, "number", t), n;
}
function Pe(n, e, t, i, s) {
  return Sn(n, e, s), i(n) || ee(e, `Expected a value ${t}, got ${n}.`, s, RangeError), n;
}
function ie(n, e, t, i, s) {
  return Sn(n, e, s), i(n) || ee(e, `Expected a valid \`${t}\` value, got '${n}'.`, s, RangeError), n;
}
function Z(n, e, t, i) {
  return O(n) || we(n, e, "string", i), n.length || !t || ee(e, "Expected a non-empty string.", i), n;
}
function Wt(n, e, t) {
  return _(n) || we(n, e, "function", t), n;
}
function x(n, e, t, i) {
  if (Me(n) || we(n, e, "object", i), t)
    for (const s in t) {
      const r = t[s];
      (!(s in n) || r && !_(n[s])) && ee(e, `Expected an object with ${r ? "method" : "property"} \`${s}\`.`, i, TypeError);
    }
  return n;
}
function we(n, e, t, i) {
  ee(e, `Expected a value of type ${t}, got ${n === null ? "null" : typeof n}.`, i, TypeError);
}
function ee(n, e, t, i) {
  const s = t ? "property" : (t = "", "argument");
  throw (i ?? Error)(`Invalid ${s} \`${n}${t}\`. ${e}`);
}
function wt(n, e = 0, t, i = ", ") {
  const s = n.length;
  if (!s)
    return "";
  let r = "";
  return e > 0 && s > e && (n = n.slice(0, e), t && (r = t(s - e))), "'" + n.join("'" + i + "'") + "'" + r;
}
function Ae(n) {
  function e(o, l) {
    const a = o.charCodeAt(l);
    if (55296 <= a && a < 56320) {
      const c = o.charCodeAt(l + 1);
      if (56320 <= c && c <= 57343)
        return (a << 10) + c - 56613888;
    }
    return a;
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
function An(n, e) {
  let t = "";
  e ?? (e = n.length);
  for (let i = 0; i < e; i++)
    for (let s = 3; s >= 0; s--) {
      const r = n[i] >> (s << 3) & 255;
      t += ot[r >> 4], t += ot[r & 15];
    }
  return t;
}
function ui(n) {
  if (!n.length || !/^\s*[+-]?\d+\s*$/.test(n))
    return NaN;
  const e = +n;
  return Ct(e) ? e : NaN;
}
function Rt(n) {
  return !n.length || /^\s*$|^\s*0[^\d.eE]/.test(n) ? NaN : +n;
}
class Re {
  constructor(e, t) {
    this.state = e, this.factoryOrValue = t;
  }
  toString() {
    let { factoryOrValue: e } = this;
    return O(e) || (this.factoryOrValue = e = e(this.state), this.state = void 0), e;
  }
}
class On {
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
    let l = this.events[e];
    if (!l)
      return !1;
    let a, c;
    q(l) ? (l = l.slice(), [a, c] = [l[0], l.length]) : [a, c] = [l, 1];
    const f = arguments.length - 1;
    for (let u = 0; ; ) {
      switch (a.once && this.removeListenerCore(e, a, (h, g) => h === g), f) {
        case 0:
          a.fn.call(this);
          break;
        case 1:
          a.fn.call(this, t);
          break;
        case 2:
          a.fn.call(this, t, i);
          break;
        case 3:
          a.fn.call(this, t, i, s);
          break;
        case 4:
          a.fn.call(this, t, i, s, r);
          break;
        default:
          const h = Array(f);
          for (let g = 0; g < f; g++)
            h[g] = arguments[g + 1];
          a.fn.apply(this, h);
          break;
      }
      if (++u >= c)
        break;
      a = l[u];
    }
    return !0;
  }
}
const _e = On.prototype;
_e.addListener = _e.on;
_e.off = _e.removeListener;
var at;
(function(n) {
  n[n.Debug = 4] = "Debug", n[n.Info = 3] = "Info", n[n.Warn = 2] = "Warn", n[n.Error = 1] = "Error", n[n.Off = -1] = "Off";
})(at || (at = {}));
function Tn(n) {
  return at[n];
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
  return O(n) ? n : (e = n.cachedDefaultFormattedMessage) !== null && e !== void 0 ? e : new Re(n, (t) => t.defaultFormattedMessage);
}
class fi {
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
    return e = Kt(e), this.log(1, 1100, t == null ? d.from("SDK_KEY")`Your SDK Key seems to be wrong: '${e}'. You can find the valid SDK Key at https://app.configcat.com/sdkkey` : d.from("SDK_KEY", "RAY_ID")`Your SDK Key seems to be wrong: '${e}'. You can find the valid SDK Key at https://app.configcat.com/sdkkey (Ray ID: ${t})`);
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
    return e = Kt(e), this.log(2, 3e3, d.from("SDK_KEY")`There is an existing client instance for the specified SDK Key. No new client instance will be created and the specified options are ignored. Returning the existing client instance. SDK Key: '${e}'.`);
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
class Cn {
  constructor(e = 2, t = `
`) {
    this.level = e, this.eol = t, this.SOURCE = "ConfigCat";
  }
  log(e, t, i, s) {
    const [r, o] = e === 4 ? [console.info, "DEBUG"] : e === 3 ? [console.info, "INFO"] : e === 2 ? [console.warn, "WARN"] : e === 1 ? [console.error, "ERROR"] : [console.log, Tn(e).toUpperCase()], l = s !== void 0 ? this.eol + J(s, !0) : "";
    r(`${this.SOURCE} - ${o} - [${t}] ${i}${l}`);
  }
}
function Kt(n) {
  return n.substring(0, n.length - 6).replace(/[^/]/g, "*") + n.substring(n.length - 6);
}
const bn = "User-Agent", In = "X-ConfigCat-UserAgent", Ze = "sdk", Bt = "ccetag";
var zt;
(function(n) {
  n[n.Fetched = 0] = "Fetched", n[n.NotModified = 1] = "NotModified", n[n.Errored = 2] = "Errored";
})(zt || (zt = {}));
function hi(n) {
  return { status: 0, config: n, errorCode: 0 };
}
function gi(n) {
  return { status: 1, config: n, errorCode: 0 };
}
function ce(n, e, t, i) {
  return { status: 2, config: n, errorCode: e, errorMessage: t, errorException: i };
}
class di {
  constructor(e, t, i, s) {
    this.url = e, this.lastETag = t, this.headers = i, this.timeoutMs = s;
  }
}
class me {
  constructor(e, t, i, s) {
    this.statusCode = e, this.reasonPhrase = t, this.body = s, this.eTag = void 0, this.rayId = void 0;
    let r, o;
    for (const [l, a] of i) {
      const c = l.toLowerCase();
      if (r == null && c === "etag") {
        if (this.eTag = r = a, o != null)
          break;
      } else if (o == null && c === "cf-ray" && (this.rayId = o = a, r != null))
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
    super(i), this.cause = e, this.name = D.name, Ot(this, D), this.args = t, this.rayId = s;
  }
}
function vi(n) {
  return [
    [bn, n],
    [In, n]
  ];
}
let ue, fe;
function wn(n, e) {
  const { lastETag: t, headers: i } = e;
  ue ?? (ue = bn.toLowerCase()), fe ?? (fe = In.toLowerCase());
  let s;
  for (const [c, f] of i) {
    const u = c.toLowerCase();
    if (u === ue || u === fe) {
      s = f;
      break;
    }
  }
  const r = encodeURIComponent(s ?? "");
  let o;
  const l = At(n, "?#"), a = l < 0 || n.charCodeAt(l) !== 63 ? "" : (o = n.indexOf("#", l + 1), n.substring(l + 1, o < 0 ? n.length : o));
  return n = l < 0 ? n : n.substring(0, l), a ? `${n}?${Ze}=${r}&${Bt}=${encodeURIComponent(t ?? "")}&${a}` : t ? `${n}?${Ze}=${r}&${Bt}=${encodeURIComponent(t)}` : `${n}?${Ze}=${r}`;
}
const se = "fetchInternalAsync", Ee = 1, Rn = 50, I = "REQUEST_ID";
var lt;
(function(n) {
  n[n.No = 0] = "No", n[n.Should = 1] = "Should", n[n.Force = 2] = "Force";
})(lt || (lt = {}));
var xe;
(function(n) {
  n[n.Boolean = 0] = "Boolean", n[n.String = 1] = "String", n[n.Int = 2] = "Int", n[n.Double = 3] = "Double";
})(xe || (xe = {}));
var ct;
(function(n) {
  n[n.TextIsOneOf = 0] = "TextIsOneOf", n[n.TextIsNotOneOf = 1] = "TextIsNotOneOf", n[n.TextContainsAnyOf = 2] = "TextContainsAnyOf", n[n.TextNotContainsAnyOf = 3] = "TextNotContainsAnyOf", n[n.SemVerIsOneOf = 4] = "SemVerIsOneOf", n[n.SemVerIsNotOneOf = 5] = "SemVerIsNotOneOf", n[n.SemVerLess = 6] = "SemVerLess", n[n.SemVerLessOrEquals = 7] = "SemVerLessOrEquals", n[n.SemVerGreater = 8] = "SemVerGreater", n[n.SemVerGreaterOrEquals = 9] = "SemVerGreaterOrEquals", n[n.NumberEquals = 10] = "NumberEquals", n[n.NumberNotEquals = 11] = "NumberNotEquals", n[n.NumberLess = 12] = "NumberLess", n[n.NumberLessOrEquals = 13] = "NumberLessOrEquals", n[n.NumberGreater = 14] = "NumberGreater", n[n.NumberGreaterOrEquals = 15] = "NumberGreaterOrEquals", n[n.SensitiveTextIsOneOf = 16] = "SensitiveTextIsOneOf", n[n.SensitiveTextIsNotOneOf = 17] = "SensitiveTextIsNotOneOf", n[n.DateTimeBefore = 18] = "DateTimeBefore", n[n.DateTimeAfter = 19] = "DateTimeAfter", n[n.SensitiveTextEquals = 20] = "SensitiveTextEquals", n[n.SensitiveTextNotEquals = 21] = "SensitiveTextNotEquals", n[n.SensitiveTextStartsWithAnyOf = 22] = "SensitiveTextStartsWithAnyOf", n[n.SensitiveTextNotStartsWithAnyOf = 23] = "SensitiveTextNotStartsWithAnyOf", n[n.SensitiveTextEndsWithAnyOf = 24] = "SensitiveTextEndsWithAnyOf", n[n.SensitiveTextNotEndsWithAnyOf = 25] = "SensitiveTextNotEndsWithAnyOf", n[n.SensitiveArrayContainsAnyOf = 26] = "SensitiveArrayContainsAnyOf", n[n.SensitiveArrayNotContainsAnyOf = 27] = "SensitiveArrayNotContainsAnyOf", n[n.TextEquals = 28] = "TextEquals", n[n.TextNotEquals = 29] = "TextNotEquals", n[n.TextStartsWithAnyOf = 30] = "TextStartsWithAnyOf", n[n.TextNotStartsWithAnyOf = 31] = "TextNotStartsWithAnyOf", n[n.TextEndsWithAnyOf = 32] = "TextEndsWithAnyOf", n[n.TextNotEndsWithAnyOf = 33] = "TextNotEndsWithAnyOf", n[n.ArrayContainsAnyOf = 34] = "ArrayContainsAnyOf", n[n.ArrayNotContainsAnyOf = 35] = "ArrayNotContainsAnyOf";
})(ct || (ct = {}));
var ut;
(function(n) {
  n[n.Equals = 0] = "Equals", n[n.NotEquals = 1] = "NotEquals";
})(ut || (ut = {}));
var ft;
(function(n) {
  n[n.IsIn = 0] = "IsIn", n[n.IsNotIn = 1] = "IsNotIn";
})(ft || (ft = {}));
const As = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get PrerequisiteFlagComparator() {
    return ut;
  },
  get RedirectMode() {
    return lt;
  },
  get SegmentComparator() {
    return ft;
  },
  get SettingType() {
    return xe;
  },
  get UserComparator() {
    return ct;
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
    const l = r.length > 0 ? r : void 0;
    i = s + 1, r = e.substring(i);
    let a, c;
    return r.length > 0 && (a = Nn(r), c = r), new R(c, a, o, l);
  }
}
R.serializationFormatVersion = "v2";
R.empty = new R(void 0, void 0, 0, void 0);
function K(n) {
  return n ? new Date(n.timestamp) : void 0;
}
function Nn(n) {
  Z(n, "configJson", !0);
  const e = JSON.parse(n);
  return Fn(e);
}
function Fn(n) {
  var e;
  pi(n, ["$"]);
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
function $n(n) {
  const e = Object.create(Nt);
  return e.t = -1, e.v = n, e;
}
const Nt = /* @__PURE__ */ Object.create(null);
Nt.toString = function() {
  return Object.prototype.toString.call(this);
};
function pi(n, e) {
  n == null && $t(e), M(n, e), E(n, "p", e, yi), E(n, "s", e, mi), E(n, "f", e, Si);
}
function yi(n, e) {
  M(n, e), E(n, "r", e, Y), E(n, "u", e, V), E(n, "s", e, V);
}
function mi(n, e) {
  ae(n, e);
  for (let t = 0; t < n.length; t++)
    oe(n, t, e, Ei);
}
function Ei(n, e) {
  M(n, e), E(n, "n", e, V, !0), E(n, "r", e, bi);
}
function Si(n, e) {
  M(n, e);
  for (const t in n)
    k(n, t) && E(n, t, e, Ai, !0);
}
function Ai(n, e) {
  M(n, e), E(n, "t", e, Y, !0), E(n, "a", e, V), E(n, "r", e, Oi), E(n, "p", e, kn), Ft(n, e);
}
function Oi(n, e) {
  ae(n, e);
  for (let t = 0; t < n.length; t++)
    oe(n, t, e, Ti);
}
function Ti(n, e) {
  M(n, e), E(n, "c", e, Ci), E(n, "s", e, Ft), E(n, "p", e, kn);
}
function Ci(n, e) {
  ae(n, e);
  for (let t = 0; t < n.length; t++)
    oe(n, t, e, Ii);
}
function bi(n, e) {
  ae(n, e);
  for (let t = 0; t < n.length; t++)
    oe(n, t, e, Dn);
}
function Ii(n, e) {
  M(n, e), E(n, "u", e, Dn), E(n, "p", e, Ri), E(n, "s", e, Ni);
}
function Dn(n, e) {
  M(n, e), E(n, "a", e, V, !0), E(n, "c", e, Y, !0), E(n, "s", e, V), E(n, "d", e, Un), E(n, "l", e, wi);
}
function wi(n, e) {
  ae(n, e);
  for (let t = 0; t < n.length; t++)
    oe(n, t, e, V);
}
function Ri(n, e) {
  M(n, e), E(n, "f", e, V, !0), E(n, "c", e, Y, !0), E(n, "v", e, Ln, !0);
}
function Ni(n, e) {
  M(n, e), E(n, "s", e, Y, !0), E(n, "c", e, Y, !0);
}
function kn(n, e) {
  ae(n, e);
  for (let t = 0; t < n.length; t++)
    oe(n, t, e, Fi);
}
function Fi(n, e) {
  M(n, e), E(n, "p", e, Y, !0), Ft(n, e);
}
function Ft(n, e) {
  M(n, e), E(n, "v", e, Ln, !0), E(n, "i", e, V);
}
function Ln(n, e) {
  M(n, e), E(n, "b", e, $i), E(n, "s", e, V), E(n, "i", e, Y), E(n, "d", e, Un);
}
function oe(n, e, t, i) {
  const s = n[e];
  t.push(`[${e}]`), s == null && $t(t), i(s, t), t.pop();
}
function E(n, e, t, i, s) {
  const r = n[e];
  t.push(`.${e}`), r == null ? s && $t(t) : i(r, t), t.pop();
}
function ae(n, e) {
  q(n) || le(e);
}
function M(n, e) {
  Me(n) || le(e), pn(n, Nt);
}
function $i(n, e) {
  Tt(n) || le(e);
}
function V(n, e) {
  O(n) || le(e);
}
function Y(n, e) {
  Ct(n) || le(e);
}
function Un(n, e) {
  G(n) || le(e);
}
function $t(n) {
  throw TypeError(`Invalid config JSON content. Missing required value at ${n.join("")}`);
}
function le(n) {
  throw TypeError(`Invalid config JSON content. Type mismatch at ${n.join("")}`);
}
function Di(n) {
  return xe[n];
}
function Dt(n) {
  const e = n.t;
  if (bt(e, 0, 3) || e === -1 && Li(n))
    return e;
  w("Setting type is invalid.");
}
function ht(n) {
  switch (typeof n) {
    case "boolean":
      return 0;
    case "string":
      return 1;
    case "number":
      return 3;
  }
}
function ki(n, e) {
  switch (e) {
    case 0:
      return Tt(n);
    case 1:
      return O(n);
    case 2:
    case 3:
      return G(n);
    default:
      return !1;
  }
}
function kt(n) {
  return ht(n) !== void 0;
}
function Li(n) {
  var e, t;
  return !(!((e = n.r) === null || e === void 0) && e.length) && !(!((t = n.p) === null || t === void 0) && t.length);
}
function Lt(n, e) {
  const t = n.s, i = n.p;
  if (t != null) {
    if (i == null)
      return !1;
  } else if (i?.length)
    return !0;
  e || w("Targeting rule THEN part is missing or invalid.");
}
function Ui(n) {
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
      if (kt(n))
        return n;
    default:
      t || w(n === null ? "Setting value is null." : n === void 0 ? "Setting value is undefined." : `Setting value '${U(n)}' is of an unsupported type (${typeof n}).`);
      return;
  }
  t || w("Setting value is missing or invalid.");
}
function w(n) {
  throw new Oe(n);
}
class Oe extends Error {
  constructor(e) {
    super(e), this.message = e, this.name = Oe.name, Ot(this, Oe);
  }
}
class Mn {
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
class Ye {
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
      if (En(i))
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
var Yt;
(function(n) {
  n[n.UnexpectedError = -1] = "UnexpectedError", n[n.None = 0] = "None", n[n.LocalOnlyClient = 1] = "LocalOnlyClient", n[n.OfflineClient = 3200] = "OfflineClient", n[n.InvalidSdkKey = 1100] = "InvalidSdkKey", n[n.UnexpectedHttpResponse = 1101] = "UnexpectedHttpResponse", n[n.HttpRequestTimeout = 1102] = "HttpRequestTimeout", n[n.HttpRequestFailure = 1103] = "HttpRequestFailure", n[n.InvalidHttpResponseContent = 1105] = "InvalidHttpResponseContent", n[n.InvalidHttpResponseWhenLocalCacheIsEmpty = 1106] = "InvalidHttpResponseWhenLocalCacheIsEmpty";
})(Yt || (Yt = {}));
function Pn() {
  return { isSuccess: !0, errorCode: 0 };
}
function He(n, e, t) {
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
function Gt(n) {
  return n.status !== 2 ? Pn() : He(n.errorCode, n.errorMessage, n.errorException);
}
var re;
(function(n) {
  n[n.NoFlagData = 0] = "NoFlagData", n[n.HasLocalOverrideFlagDataOnly = 1] = "HasLocalOverrideFlagDataOnly", n[n.HasCachedFlagDataOnly = 2] = "HasCachedFlagDataOnly", n[n.HasUpToDateFlagData = 3] = "HasUpToDateFlagData";
})(re || (re = {}));
var gt;
(function(n) {
  n[n.Online = 0] = "Online", n[n.Offline = 1] = "Offline", n[n.Disposed = 2] = "Disposed";
})(gt || (gt = {}));
function Jt(n) {
  return gt[n];
}
class Ut {
  constructor(e) {
    this.options = e, this.pendingCacheSyncUp = null, this.pendingConfigRefresh = null, this.cacheKey = e.getCacheKey(), this.configFetcher = e.configFetcher, this.ownsConfigFetcher = e.ownsConfigFetcher, this.requestHeaders = vi(e.clientVersion), this.status = e.offline ? 1 : 0;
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
      if (this.options.cache instanceof Ye)
        return [Pn(), e];
      {
        const t = this.options.logger.configServiceCannotInitiateHttpCalls();
        return [He(3200, W(t)), e];
      }
    } else {
      const [t, i] = await this.refreshConfigCoreAsync(e, !0);
      return [Gt(t), i];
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
    this.options.logger.debug("config fetched"), this.options.hooks.emit("configFetched", Gt(e), t);
  }
  onConfigChanged(e) {
    var t;
    this.options.logger.debug("config changed"), this.options.hooks.emit("configChanged", (t = e.config) !== null && t !== void 0 ? t : Fn({}));
  }
  async fetchAsync(e) {
    const t = this.options, i = "ConfigServiceBase.fetchAsync", s = this.options.logger.ifDebug;
    v(s, i);
    let r;
    try {
      const [o, l, a] = await this.fetchRequestAsync(e.httpETag);
      switch (o.statusCode) {
        case 200:
          return l ? (v(s, i, "fetch was successful. Returning new config."), hi(new R(o.body, l, R.generateTimestamp(), o.eTag))) : (r = t.logger.fetchReceived200WithInvalidBody(o.rayId, a), v(s, i, `${o.statusCode} ${o.reasonPhrase} was received but the HTTP response content was invalid. Returning null.`), ce(e, 1105, W(r), a));
        case 304:
          return e.isEmpty ? (r = t.logger.fetchReceived304WhenLocalCacheIsEmpty(o.statusCode, o.reasonPhrase, o.rayId), v(s, i, `${o.statusCode} ${o.reasonPhrase} was received when no config is cached locally. Returning null.`), ce(e, 1106, W(r))) : (v(s, i, "content was not modified. Returning last config with updated timestamp."), gi(e.with(R.generateTimestamp())));
        case 403:
        case 404:
          return r = t.logger.fetchFailedDueToInvalidSdkKey(t.sdkKey, o.rayId), v(s, i, "fetch was unsuccessful. Returning last config (if any) with updated timestamp."), ce(e.with(R.generateTimestamp()), 1100, W(r));
        default:
          return r = t.logger.fetchFailedDueToUnexpectedHttpResponse(o.statusCode, o.reasonPhrase, o.rayId), v(s, i, "fetch was unsuccessful. Returning last config."), ce(e, 1101, W(r));
      }
    } catch (o) {
      let l;
      const a = o instanceof D ? o : void 0;
      switch (a?.cause) {
        case "abort":
          throw v(s, i, "fetch was aborted. Propagating error."), o;
        case "timeout":
          r = t.logger.fetchFailedDueToRequestTimeout(a.args[0], o, a.rayId), l = 1102;
          break;
        default:
          r = t.logger.fetchFailedDueToUnexpectedError(o, a?.rayId), l = 1103;
          break;
      }
      return v(s, i, "fetch was unsuccessful. Returning last config."), ce(e, l, W(r), o);
    }
  }
  async fetchRequestAsync(e, t = 2) {
    const i = this.options, s = "ConfigServiceBase.fetchRequestAsync", r = this.options.logger.ifDebug;
    v(r, s);
    for (let o = 0; ; o++) {
      v(r, s, o > 0 ? `calling fetchLogic(), retry ${o}/${t}.` : "calling fetchLogic().");
      const l = new di(i.getUrl(), e, this.requestHeaders, i.requestTimeoutMs), a = await (this.configFetcher[se] ? this.configFetcher[se](l, this.options.logger) : this.configFetcher.fetchAsync(l));
      if (a.statusCode !== 200)
        return [a];
      if (!a.body)
        return v(r, s, "no response body."), [a, void 0, Error("No response body.")];
      let c;
      try {
        c = Nn(a.body);
      } catch (g) {
        return v(r, s, "invalid response body."), [a, void 0, g];
      }
      const f = c.p;
      if (!f)
        return v(r, s, "preferences are missing or invalid."), [a, c];
      const u = f.u;
      if (u == null || u === i.baseUrl)
        return v(r, s, "baseUrl OK."), [a, c];
      const h = f.r;
      if (i.baseUrlOverriden && h !== 2)
        return v(r, s, "options.baseUrlOverriden && redirect !== RedirectMode.Force."), [a, c];
      if (i.baseUrl = u, h === 0)
        return [a, c];
      if (h === 1 && i.logger.dataGovernanceIsOutOfSync(), o >= t)
        return i.logger.fetchFailedDueToRedirectLoop(a.rayId), [a, c];
    }
  }
  get isOffline() {
    return this.status !== 0;
  }
  goOnline() {
  }
  setOnline() {
    this.status === 1 ? (this.goOnline(), this.status = 0, this.options.logger.configServiceStatusChanged(Jt(this.status))) : this.disposed && this.options.logger.configServiceMethodHasNoEffectDueToDisposedClient("setOnline");
  }
  setOffline() {
    this.status === 0 ? (this.status = 1, this.options.logger.configServiceStatusChanged(Jt(this.status))) : this.disposed && this.options.logger.configServiceMethodHasNoEffectDueToDisposedClient("setOffline");
  }
  syncUpWithCache() {
    const { cache: e } = this.options;
    if (e instanceof Mn)
      return e.get(this.cacheKey);
    let t = this.pendingCacheSyncUp;
    if (!t) {
      const i = e.get(this.cacheKey);
      if (!En(i))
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
const Mi = 500;
class Pi extends Ut {
  constructor(e) {
    super(e), this.signalInitialization = () => {
    }, this.stopToken = new ye(), this.pollIntervalMs = e.pollIntervalSeconds * 1e3, this.pollExpirationMs = this.pollIntervalMs - Mi, this.prepareClientForEvents();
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
    const t = new ye(), i = await Promise.race([
      e.then(() => !0),
      Ue(this.options.maxInitWaitTimeSeconds * 1e3, t).then(() => !1)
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
    this.stopRefreshWorker(), this.stopToken = new ye(), this.startRefreshWorker(null, this.stopToken);
  }
  async startRefreshWorker(e, t) {
    for (v(this.options.logger, "AutoPollConfigService.startRefreshWorker"); !t.aborted; )
      try {
        const i = Vt() + this.pollIntervalMs;
        try {
          await this.refreshWorkerLogic(e);
        } catch (r) {
          if (r instanceof D && r.cause === "abort")
            continue;
          this.options.logger.autoPollConfigServiceErrorDuringPolling(r);
        }
        const s = i - Vt();
        s > 0 && await Ue(s, t);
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
class qe {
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
const Ve = qe.prototype;
Ve.addListener = Ve.on;
Ve.off = Ve.removeListener;
var dt;
(function(n) {
  n[n.LocalOnly = 0] = "LocalOnly", n[n.LocalOverRemote = 1] = "LocalOverRemote", n[n.RemoteOverLocal = 2] = "RemoteOverLocal";
})(dt || (dt = {}));
function Ge(n) {
  return dt[n];
}
class _i {
  constructor(e, t) {
    this.initialSettings = Qt(e), this.map = t ? e : null;
  }
  getOverrides() {
    return this.map ? Qt(this.map) : this.initialSettings;
  }
}
function Qt(n) {
  const e = {};
  for (const t in n)
    k(n, t) && (e[t] = $n(n[t]));
  return e;
}
const xi = "cc-", et = ";str";
class Hi {
  get currentValue() {
    if (!(typeof location > "u" || location === null))
      return location.search;
  }
}
let $e;
class qi {
  constructor(e, t, i) {
    this.watchChanges = !!e, this.paramPrefix = t ?? xi, i ?? (i = $e ?? ($e = new Hi())), this.queryStringProvider = i;
    const s = i.currentValue;
    this.settings = Zt(s, this.paramPrefix), this.queryString = Xt(s);
  }
  getOverrides() {
    if (this.watchChanges) {
      const e = this.queryStringProvider.currentValue, t = Xt(e);
      this.queryString !== t && (this.settings = Zt(e, this.paramPrefix), this.queryString = t);
    }
    return this.settings;
  }
}
function Xt(n) {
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
    for (let l = 0; e += t + encodeURIComponent(i) + "=" + encodeURIComponent(r), !(++l >= o); )
      t = "&", r = s[l];
  }
  return e;
}
function Zt(n, e) {
  const t = {};
  return O(n) ? ji(n, e, t) : n != null && Vi(n, e, t), t;
}
function Vi(n, e, t) {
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
    for (let l = 0; _n(i, r, e, t), !(++l >= o); )
      r = s[l];
  }
}
function ji(n, e, t) {
  if (!n || !Ie(n, "?"))
    return;
  const i = n.substring(1).split("&");
  for (let s of i) {
    s = s.replace(/\+/g, " ");
    const r = s.indexOf("="), o = decodeURIComponent(r >= 0 ? s.substring(0, r) : s), l = r >= 0 ? decodeURIComponent(s.substring(r + 1)) : "";
    _n(o, l, e, t);
  }
}
function _n(n, e, t, i) {
  if (!n || n.length <= t.length || !Ie(n, t))
    return;
  n = n.substring(t.length), n.length > et.length && vn(n, et) ? n = n.substring(0, n.length - et.length) : e = Wi(e), i[n] = $n(e);
}
function Wi(n) {
  switch (n.toLowerCase()) {
    case "false":
      return !1;
    case "true":
      return !0;
    default:
      const e = Rt(n);
      return isNaN(e) ? n : e;
  }
}
function xn(n) {
  function e(b, L) {
    var B = b << L | b >>> 32 - L;
    return B;
  }
  var t, i, s, r = Array(80), o = 1732584193, l = 4023233417, a = 2562383102, c = 271733878, f = 3285377520, u, h, g, p, y, S;
  n = Ae(n);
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
    for (u = o, h = l, g = a, p = c, y = f, i = 0; i <= 19; i++)
      S = e(u, 5) + (h & g | ~h & p) + y + r[i] + 1518500249 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    for (i = 20; i <= 39; i++)
      S = e(u, 5) + (h ^ g ^ p) + y + r[i] + 1859775393 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    for (i = 40; i <= 59; i++)
      S = e(u, 5) + (h & g | h & p | g & p) + y + r[i] + 2400959708 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    for (i = 60; i <= 79; i++)
      S = e(u, 5) + (h ^ g ^ p) + y + r[i] + 3395469782 & 4294967295, y = p, p = g, g = e(h, 30), h = u, u = S;
    o = o + u & 4294967295, l = l + h & 4294967295, a = a + g & 4294967295, c = c + p & 4294967295, f = f + y & 4294967295;
  }
  return An([o, l, a, c, f]);
}
const Ki = /* @__PURE__ */ Object.create(null);
function Bi(n) {
  function e(Ht, qt) {
    return Ht >>> qt | Ht << 32 - qt;
  }
  const t = "length";
  var i = Math.pow, s = i(2, 32), r, o, l = Ki, a = l.h, c = l.k;
  if (!c) {
    a = [], c = [];
    for (var f = $(), u = 2, h = 0; h < 64; u++)
      if (!f[u]) {
        for (r = 0; r < 313; r += u)
          f[r] = u;
        a[h] = i(u, 0.5) * s | 0, c[h++] = i(u, 1 / 3) * s | 0;
      }
    l.h = a = a.slice(0, 8), l.k = c;
  }
  var g = n[t] * 8;
  n += "";
  for (var p = []; n[t] % 64 - 56; )
    n += "\0";
  for (r = 0; r < n[t]; r++)
    o = n.charCodeAt(r), p[r >> 2] |= o << (3 - r) % 4 * 8;
  for (p[p[t]] = g / s | 0, p[p[t]] = g, o = 0; o < p[t]; ) {
    var y = p.slice(o, o += 16), S = a;
    for (a = a.slice(0, 8), r = 0; r < 64; r++) {
      var m = y[r - 15], C = y[r - 2], b = a[0], L = a[4], B = a[7] + (e(L, 6) ^ e(L, 11) ^ e(L, 25)) + (L & a[5] ^ ~L & a[6]) + c[r] + (y[r] = r < 16 ? y[r] : y[r - 16] + (e(m, 7) ^ e(m, 18) ^ m >>> 3) + y[r - 7] + (e(C, 17) ^ e(C, 19) ^ C >>> 10) | 0), ni = (e(b, 2) ^ e(b, 13) ^ e(b, 22)) + (b & a[1] ^ b & a[2] ^ a[1] & a[2]);
      a = [B + ni | 0].concat(a), a[4] = a[4] + B | 0;
    }
    for (r = 0; r < 8; r++)
      a[r] = a[r] + S[r] | 0;
  }
  return An(a, 8);
}
const en = new qe();
class vt {
  constructor(e) {
    this.eventEmitter = e;
    const t = /* @__PURE__ */ Object.create(null);
    t.get = () => this.configCatClient, t.enumerable = !0, Object.defineProperty(e, "configCatClient", t);
  }
  tryDisconnect() {
    const e = this.eventEmitter;
    return this.eventEmitter = en, e !== en;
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
const je = vt.prototype;
je.addListener = je.on;
je.off = je.removeListener;
class zi extends Ut {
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
class Yi extends Ut {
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
const pt = "configcat-proxy/";
var yt;
(function(n) {
  n[n.AutoPoll = 0] = "AutoPoll", n[n.LazyLoad = 1] = "LazyLoad", n[n.ManualPoll = 2] = "ManualPoll";
})(yt || (yt = {}));
var mt;
(function(n) {
  n[n.Global = 0] = "Global", n[n.EuOnly = 1] = "EuOnly";
})(mt || (mt = {}));
function Gi(n) {
  return mt[n];
}
class Q {
  constructor(e, t, i, s) {
    var r, o, l, a;
    this.requestTimeoutMs = 3e4, this.dataGovernance = 0, this.flagOverrides = null, this.defaultUser = void 0, this.offline = !1, this.sdkKey = e, this.clientVersion = i;
    const c = (o = (r = t.eventEmitterFactory) === null || r === void 0 ? void 0 : r.call(t)) !== null && o !== void 0 ? o : new qe(), f = new vt(c);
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
      if (s.logFilter != null && (u = Wt(s.logFilter, S, ".logFilter")), s.logger != null) {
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
      if (s.requestTimeoutMs != null && (this.requestTimeoutMs = Pe(s.requestTimeoutMs, S, "greater than 0", (m) => m > 0, ".requestTimeoutMs")), s.dataGovernance != null && (this.dataGovernance = ie(s.dataGovernance, S, "DataGovernance", (m) => Gi(m) !== void 0, ".dataGovernance")), s.baseUrl != null && (y = Z(s.baseUrl, S, !0, ".baseUrl")), s.flagOverrides != null) {
        const m = $();
        m.behaviour = m.dataSource = !1;
        const C = x(s.flagOverrides, S, m, ".flagOverrides");
        ie(C.behaviour, S, "OverrideBehaviour", (L) => Ge(L) !== void 0, ".flagOverrides.behaviour");
        const b = $();
        b.getOverrides = !0, x(C.dataSource, S, b, ".flagOverrides.dataSource"), this.flagOverrides = C;
      }
      s.defaultUser != null && (this.defaultUser = x(s.defaultUser, S, void 0, ".defaultUser")), s.offline != null && (this.offline = It(s.offline, S, ".offline")), s.setupHooks != null && Wt(s.setupHooks, S, ".setupHooks")(f);
    }
    if (this.baseUrlOverriden = y != null) {
      const S = At(y, "?#");
      this.baseUrl = S < 0 ? y : y.substring(0, S);
    } else
      this.baseUrl = this.dataGovernance === 1 ? "https://cdn-eu.configcat.com" : "https://cdn-global.configcat.com";
    this.logger = new fi(h ?? new Cn(), u, this.hooks), this.cache = g ? new Ye(g, this.logger) : (a = (l = t.defaultCacheFactory) === null || l === void 0 ? void 0 : l.call(t, this)) !== null && a !== void 0 ? a : new Mn(), this.configFetcher = p ?? t.configFetcherFactory(this), this.ownsConfigFetcher = !p;
  }
  yieldHooks() {
    var e;
    const t = this.hooks, i = (e = t.unwrap()) !== null && e !== void 0 ? e : new vt(new qe());
    return t.hooks = dn(i), t.unwrap = function() {
      return this.hooks.deref();
    }, i;
  }
  getUrl() {
    const { baseUrl: e } = this;
    return e + (e.charCodeAt(e.length - 1) !== 47 ? "/" : "") + "configuration-files/" + this.sdkKey + "/" + Q.configFileName;
  }
  getCacheKey() {
    return xn(`${this.sdkKey}_${Q.configFileName}_${R.serializationFormatVersion}`);
  }
}
Q.configFileName = "config_v6.json";
const De = "/" + pt, Ji = /^https?:\/\/(?:[a-z0-9-]+\.)+configcat\.com\.?(?:[:/]|$)/i;
function Hn(n) {
  if (!Ji.test(n))
    return !1;
  let e = At(n, "?#");
  return e >= 0 && (n = n.substring(0, e)), e = n.indexOf("/", n.indexOf("://") + 3), e < 0 ? !0 : n.indexOf("%", e + 1) < 0 ? (e = n.lastIndexOf(De, n.length - De.length), e < 0) : n.substring(e + 1).split("/").map((i) => decodeURIComponent(i)).indexOf(De.slice(1, De.length - 1)) < 0;
}
class Qi extends Q {
  constructor(e, t, i) {
    if (super(e, t, t.sdkType + "/a-" + t.sdkVersion, i), this.pollIntervalSeconds = 60, this.maxInitWaitTimeSeconds = 5, i) {
      const s = "options";
      i.pollIntervalSeconds != null && (this.pollIntervalSeconds = Pe(i.pollIntervalSeconds, s, "between 1 and 2147483", (a) => yn(a, 1, 2147483), ".pollIntervalSeconds")), i.maxInitWaitTimeSeconds != null && (this.maxInitWaitTimeSeconds = Pe(i.maxInitWaitTimeSeconds, s, "less than or equal to 2147483", (l) => l <= 2147483, ".maxInitWaitTimeSeconds"));
    }
  }
  createConfigService() {
    return new Pi(this);
  }
}
class Xi extends Q {
  constructor(e, t, i) {
    super(e, t, t.sdkType + "/m-" + t.sdkVersion, i);
  }
  createConfigService() {
    return new Yi(this);
  }
}
class Zi extends Q {
  constructor(e, t, i) {
    if (super(e, t, t.sdkType + "/l-" + t.sdkVersion, i), this.cacheTimeToLiveSeconds = 60, i) {
      const s = "options";
      i.cacheTimeToLiveSeconds != null && (this.cacheTimeToLiveSeconds = Pe(i.cacheTimeToLiveSeconds, s, "between 1 and 2147483647", (l) => yn(l, 1, 2147483647), ".cacheTimeToLiveSeconds")), i.cacheTimeToLiveSeconds != null && (this.cacheTimeToLiveSeconds = i.cacheTimeToLiveSeconds);
    }
  }
  createConfigService() {
    return new zi(this);
  }
}
const qn = "<invalid value>", es = "<invalid name>", Mt = "<invalid operator>", tn = "<invalid reference>", ts = 10;
class Vn {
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
    return this.append(`User.${e} ${tt(t)} '${i ?? qn}'`);
  }
  appendUserConditionString(e, t, i, s) {
    return i == null ? this.appendUserConditionCore(e, t) : this.appendUserConditionCore(e, t, s ? "<hashed value>" : i);
  }
  appendUserConditionStringList(e, t, i, s) {
    if (i == null)
      return this.appendUserConditionCore(e, t);
    const r = "value", o = "values", l = tt(t);
    if (s)
      return this.append(`User.${e} ${l} [<${i.length} hashed ${i.length === 1 ? r : o}>]`);
    {
      const a = wt(i, ts, (c) => `, ... <${c} more ${c === 1 ? r : o}>`);
      return this.append(`User.${e} ${l} [${a}]`);
    }
  }
  appendUserConditionNumber(e, t, i, s) {
    if (i == null)
      return this.appendUserConditionCore(e, t);
    const r = tt(t);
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
        const s = is(e);
        return O(s) ? this.appendUserConditionString(t, i, s, !1) : G(s) ? this.appendUserConditionNumber(t, i, s) : s ? this.appendUserConditionCore(t, i) : this.appendUserConditionStringList(t, i, s, !1);
      }
    }
  }
  appendPrerequisiteFlagCondition(e, t) {
    const i = k(t, e.f) ? e.f : tn, s = e.c, r = Wn(e.v);
    return this.append(`Flag '${i}' ${ns(s)} '${Se(r)}'`);
  }
  appendSegmentCondition(e, t) {
    const i = e.s;
    let s;
    t && bt(i, 0, t.length - 1) ? (s = t[i].n, s.length || (s = es)) : s = tn;
    const r = e.c;
    return this.append(`User ${jn(r)} '${s}'`);
  }
  appendConditionResult(e) {
    return this.append(`${e}`);
  }
  appendConditionConsequence(e) {
    return this.append(" => ").appendConditionResult(e), e ? this : this.append(", skipping the remaining AND conditions");
  }
  appendTargetingRuleThenPart(e, t, i) {
    if ((i ? this.newLine() : this.append(" ")).append("THEN"), !Lt(e, !0)) {
      const s = e.s, r = H(s.v, t, !0);
      return this.append(` '${Se(r)}'`);
    }
    return this.append(" % options");
  }
  appendTargetingRuleConsequence(e, t, i, s) {
    return this.increaseIndent(), this.appendTargetingRuleThenPart(e, t, s).append(" => ").append(i === !0 ? "MATCH, applying rule" : i === !1 ? "no match" : i), this.decreaseIndent();
  }
}
function tt(n) {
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
      return Mt;
  }
}
function Pt(n) {
  return new Vn("").appendUserCondition(n).toString();
}
function ns(n) {
  switch (n) {
    case 0:
      return "EQUALS";
    case 1:
      return "NOT EQUALS";
    default:
      return Mt;
  }
}
function jn(n) {
  switch (n) {
    case 0:
      return "IS IN SEGMENT";
    case 1:
      return "IS NOT IN SEGMENT";
    default:
      return Mt;
  }
}
function Se(n) {
  return kt(n) ? n.toString() : qn;
}
function Wn(n) {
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
function is(n) {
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
const nn = /^[0-9]+$/, he = (n, e) => {
  const t = nn.test(n), i = nn.test(e);
  return t && i && (n = +n, e = +e), n === e ? 0 : t && !i ? -1 : i && !t ? 1 : n < e ? -1 : 1;
}, Et = 256, ke = Number.MAX_SAFE_INTEGER || 9007199254740991, Te = [], T = [], A = {};
let ss = 0;
const F = (n, e) => {
  const t = ss++;
  A[n] = t, T[t] = e, Te[t] = new RegExp(e);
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
    if (e.length > Et)
      throw TypeError(`version is longer than ${Et} characters`);
    this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease;
    const i = e.trim().match(t.loose ? Te[A.LOOSE] : Te[A.FULL]);
    if (!i)
      throw TypeError(`Invalid Version: ${e}`);
    if (this.raw = e, this.major = +i[1], this.minor = +i[2], this.patch = +i[3], this.major > ke || this.major < 0)
      throw TypeError("Invalid major version");
    if (this.minor > ke || this.minor < 0)
      throw TypeError("Invalid minor version");
    if (this.patch > ke || this.patch < 0)
      throw TypeError("Invalid patch version");
    i[4] ? this.prerelease = i[4].split(".").map((s) => {
      if (/^[0-9]+$/.test(s)) {
        const r = +s;
        if (r >= 0 && r < ke)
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
    return e instanceof P || (e = new P(e, this.options)), he(this.major, e.major) || he(this.minor, e.minor) || he(this.patch, e.patch);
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
      return he(i, s);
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
      return he(i, s);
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
const St = (n, e) => {
  if ((!e || typeof e != "object") && (e = {
    loose: !!e,
    includePrerelease: !1
  }), n instanceof P)
    return n;
  if (typeof n != "string" || n.length > Et || !(e.loose ? Te[A.LOOSE] : Te[A.FULL]).test(n))
    return null;
  try {
    return new P(n, e);
  } catch {
    return null;
  }
};
class Os {
  constructor(e, t, i, s = {}) {
    this.identifier = e, this.email = t, this.country = i, this.custom = s;
  }
}
function Kn(n) {
  var e;
  return (e = n.identifier) !== null && e !== void 0 ? e : "";
}
function sn(n, e) {
  switch (e) {
    case "Identifier":
      return Kn(n);
    case "Email":
      return n.email;
    case "Country":
      return n.country;
    default:
      return n.custom && k(n.custom, e) ? n.custom[e] : void 0;
  }
}
function Bn(n) {
  var e;
  const t = $(), i = "Identifier", s = "Email", r = "Country";
  if (t[i] = (e = n.identifier) !== null && e !== void 0 ? e : "", n.email != null && (t[s] = n.email), n.country != null && (t[r] = n.country), n.custom != null) {
    const o = [i, s, r];
    for (const l in n.custom) {
      let a;
      k(n.custom, l) && (a = n.custom[l]) != null && o.indexOf(l) < 0 && (t[l] = a);
    }
  }
  return t;
}
class Ne {
  get settingType() {
    var e;
    return (e = this._settingType) !== null && e !== void 0 ? e : this._settingType = Dt(this.setting);
  }
  get visitedFlags() {
    var e;
    return (e = this._visitedFlags) !== null && e !== void 0 ? e : this._visitedFlags = [];
  }
  constructor(e, t, i, s) {
    this.key = e, this.setting = t, this.user = i, this.settings = s, this._settingType = void 0, this._visitedFlags = void 0, this.isMissingUserObjectLogged = !1, this.isMissingUserObjectAttributeLogged = !1;
  }
  static forPrerequisiteFlag(e, t, i) {
    const s = new Ne(e, t, i.user, i.settings);
    return s._visitedFlags = i.visitedFlags, s.logBuilder = i.logBuilder, s;
  }
}
const rn = "The current targeting rule is ignored and the evaluation continues with the next rule.", nt = "cannot evaluate, User Object is missing", rs = (n) => `cannot evaluate, the User.${n} attribute is missing`, os = (n, e) => `cannot evaluate, the User.${n} attribute is invalid (${e})`;
class as {
  constructor(e) {
    this.logger = e;
  }
  evaluate(e, t) {
    v(this.logger, "RolloutEvaluator.evaluate");
    const i = t.logBuilder = this.logger.isEnabled(3) ? new Vn(this.logger.eol) : null;
    i && (i.append(`Evaluating '${t.key}'`), t.user && i.append(` for User '${JSON.stringify(Bn(t.user))}'`), i.increaseIndent());
    let s;
    try {
      const r = t.settingType, o = r !== -1 ? r : ht(t.setting.v);
      if (e != null && o !== void 0 && !ki(e, o)) {
        const a = Di(o);
        throw new Ce(2, `The type of a setting must match the type of the specified default value. Setting's type was ${a} but the default value's type was ${typeof e}. Please use a default value which corresponds to the setting type ${a}. Learn more: https://configcat.com/docs/sdk-reference/js/overview/#setting-type-mapping`);
      }
      const l = this.evaluateSetting(t);
      return l.returnValue = s = H(l.selectedValue.v, r), l;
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
    return s?.length && (t = this.evaluatePercentageOptions(s, void 0, e)) ? t : it(e.setting);
  }
  evaluateTargetingRules(e, t) {
    const i = t.logBuilder;
    i?.newLine("Evaluating targeting rules and applying the first match if any:");
    for (let s = 0; s < e.length; s++) {
      const r = e[s], o = r.c, l = this.evaluateConditions(o, void 0, r, t.key, t);
      if (l !== !0) {
        O(l) && i?.increaseIndent().newLine(rn).decreaseIndent();
        continue;
      }
      if (!Lt(r))
        return it(r.s, r);
      const a = r.p;
      i?.increaseIndent();
      const c = this.evaluatePercentageOptions(a, r, t);
      if (c)
        return i?.decreaseIndent(), c;
      i?.newLine(rn).decreaseIndent();
    }
  }
  evaluatePercentageOptions(e, t, i) {
    const s = i.logBuilder;
    if (!i.user) {
      s?.newLine("Skipping % options because the User Object is missing."), i.isMissingUserObjectLogged || (this.logger.userObjectIsMissing(i.key), i.isMissingUserObjectLogged = !0);
      return;
    }
    let r = i.setting.a, o;
    if (r == null ? (r = "Identifier", o = Kn(i.user)) : o = sn(i.user, r), o == null) {
      s?.newLine(`Skipping % options because the User.${r} attribute is missing.`), i.isMissingUserObjectAttributeLogged || (this.logger.userObjectAttributeIsMissingPercentage(i.key, r), i.isMissingUserObjectAttributeLogged = !0);
      return;
    }
    s?.newLine(`Evaluating % options based on the User.${r} attribute:`);
    const l = xn(i.key + Yn(o)), a = parseInt(l.substring(0, 7), 16) % 100;
    s?.newLine(`- Computing hash in the [0..99] range from User.${r} => ${a} (this value is sticky and consistent across all SDKs)`);
    let c = 0;
    for (let f = 0; f < e.length; f++) {
      const u = e[f], h = u.p;
      if (h < 0 && w("Percentage option percentage is invalid."), c += h, !(a >= c)) {
        if (s) {
          const g = H(u.v, i.settingType, !0);
          s.newLine(`- Hash value ${a} selects % option ${f + 1} (${h}%), '${Se(g)}'.`);
        }
        return it(u, t, u);
      }
    }
    w("Sum of percentage option percentages is less than 100.");
  }
  evaluateConditions(e, t, i, s, r) {
    var o;
    let l = !0;
    const a = r.logBuilder;
    let c = !1;
    a?.newLine("- ");
    const f = !t;
    for (let u = 0, h = (o = e?.length) !== null && o !== void 0 ? o : 0; u < h; u++) {
      let g;
      if (f) {
        const y = e[u];
        t = Ui(y), g = y[t];
      } else
        g = e[u];
      switch (a && (u ? a.increaseIndent().newLine("AND ") : a.append("IF ").increaseIndent()), t) {
        case "u":
          l = this.evaluateUserCondition(g, s, r), c = h > 1;
          break;
        case "p":
          l = this.evaluatePrerequisiteFlagCondition(g, r), c = !0;
          break;
        case "s":
          l = this.evaluateSegmentCondition(g, r), c = !O(l) || l !== nt || h > 1;
          break;
        default:
          throw Error();
      }
      const p = l === !0;
      if (a && ((!i || h > 1) && a.appendConditionConsequence(p), a.decreaseIndent()), !p)
        break;
    }
    return i && a?.appendTargetingRuleConsequence(i, r.settingType, l, c), l;
  }
  evaluateUserCondition(e, t, i) {
    const s = i.logBuilder;
    if (s?.appendUserCondition(e), !i.user)
      return i.isMissingUserObjectLogged || (this.logger.userObjectIsMissing(i.key), i.isMissingUserObjectLogged = !0), nt;
    const r = e.a, o = sn(i.user, r);
    if (o == null || o === "") {
      const h = new Re(e, (g) => Pt(g));
      return this.logger.userObjectAttributeIsMissingCondition(h, i.key, r), rs(r);
    }
    let l, a, c, f;
    const u = e.c;
    switch (u) {
      case 28:
      case 29:
        return l = j(r, o, e, i.key, this.logger), this.evaluateTextEquals(l, N(e.s), u === 29);
      case 20:
      case 21:
        return l = j(r, o, e, i.key, this.logger), this.evaluateSensitiveTextEquals(l, N(e.s), ge(i.setting), t, u === 21);
      case 0:
      case 1:
        return l = j(r, o, e, i.key, this.logger), this.evaluateTextIsOneOf(l, N(e.l), u === 1);
      case 16:
      case 17:
        return l = j(r, o, e, i.key, this.logger), this.evaluateSensitiveTextIsOneOf(l, N(e.l), ge(i.setting), t, u === 17);
      case 30:
      case 31:
        return l = j(r, o, e, i.key, this.logger), this.evaluateTextSliceEqualsAnyOf(l, N(e.l), !0, u === 31);
      case 22:
      case 23:
        return l = j(r, o, e, i.key, this.logger), this.evaluateSensitiveTextSliceEqualsAnyOf(l, N(e.l), ge(i.setting), t, !0, u === 23);
      case 32:
      case 33:
        return l = j(r, o, e, i.key, this.logger), this.evaluateTextSliceEqualsAnyOf(l, N(e.l), !1, u === 33);
      case 24:
      case 25:
        return l = j(r, o, e, i.key, this.logger), this.evaluateSensitiveTextSliceEqualsAnyOf(l, N(e.l), ge(i.setting), t, !1, u === 25);
      case 2:
      case 3:
        return l = j(r, o, e, i.key, this.logger), this.evaluateTextContainsAnyOf(l, N(e.l), u === 3);
      case 4:
      case 5:
        return a = on(r, o, e, i.key, this.logger), O(a) ? a : this.evaluateSemVerIsOneOf(a, N(e.l), u === 5);
      case 6:
      case 7:
      case 8:
      case 9:
        return a = on(r, o, e, i.key, this.logger), O(a) ? a : this.evaluateSemVerRelation(a, u, N(e.s));
      case 10:
      case 11:
      case 12:
      case 13:
      case 14:
      case 15:
        return c = ls(r, o, e, i.key, this.logger), O(c) ? c : this.evaluateNumberRelation(c, u, N(e.d));
      case 18:
      case 19:
        return c = cs(r, o, e, i.key, this.logger), O(c) ? c : this.evaluateDateTimeRelation(c, N(e.d), u === 18);
      case 34:
      case 35:
        return f = an(r, o, e, i.key, this.logger), O(f) ? f : this.evaluateArrayContainsAnyOf(f, N(e.l), u === 35);
      case 26:
      case 27:
        return f = an(r, o, e, i.key, this.logger), O(f) ? f : this.evaluateSensitiveArrayContainsAnyOf(f, N(e.l), ge(i.setting), t, u === 27);
      default:
        w("Comparison operator is invalid.");
    }
  }
  evaluateTextEquals(e, t, i) {
    return e === t !== i;
  }
  evaluateSensitiveTextEquals(e, t, i, s, r) {
    return st(e, i, s) === t !== r;
  }
  evaluateTextIsOneOf(e, t, i) {
    return t.indexOf(e) >= 0 !== i;
  }
  evaluateSensitiveTextIsOneOf(e, t, i, s, r) {
    const o = st(e, i, s);
    return t.indexOf(o) >= 0 !== r;
  }
  evaluateTextSliceEqualsAnyOf(e, t, i, s) {
    for (let r = 0; r < t.length; r++) {
      const o = t[r];
      if (e.length < o.length)
        continue;
      if (i ? Ie(e, o) : vn(e, o))
        return !s;
    }
    return s;
  }
  evaluateSensitiveTextSliceEqualsAnyOf(e, t, i, s, r, o) {
    const l = Ae(e);
    for (let a = 0; a < t.length; a++) {
      const c = t[a];
      let f, u;
      const h = c.indexOf("_");
      if ((h < 0 || isNaN(f = ui(c.slice(0, h))) || f < 0 || !(u = c.slice(h + 1))) && w("Comparison value is invalid."), l.length < f)
        continue;
      const g = r ? l.slice(0, f) : l.slice(l.length - f);
      if (zn(g, i, s) === u)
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
      const l = St(o.trim());
      if (!l)
        return !1;
      !s && e.compare(l) === 0 && (s = !0);
    }
    return s !== i;
  }
  evaluateSemVerRelation(e, t, i) {
    const s = St(i.trim());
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
      const l = st(e[o], i, s);
      if (t.indexOf(l) >= 0)
        return !r;
    }
    return r;
  }
  evaluatePrerequisiteFlagCondition(e, t) {
    const i = t.logBuilder;
    i?.appendPrerequisiteFlagCondition(e, t.settings);
    const s = e.f, r = k(t.settings, s) ? t.settings[s] : w("Prerequisite flag is missing."), o = Dt(r);
    let l, a;
    if (o !== -1)
      l = o, a = H(e.v, o, !0);
    else if (l = ht(r.v), l !== void 0 && (a = H(e.v, l, !0), l === 3)) {
      const p = H(e.v, 2, !0);
      a === void 0 ? a = p : p !== void 0 && (a = void 0);
    }
    a === void 0 && l !== void 0 && (a = Wn(e.v), w(`Type mismatch between comparison value '${Se(a)}' and prerequisite flag '${s}'.`));
    const c = t.visitedFlags;
    if (c.push(t.key), c.indexOf(s) >= 0) {
      c.push(s);
      const p = wt(c, void 0, void 0, " -> ");
      w(`Circular dependency detected between the following depending flags: ${p}.`);
    }
    const f = Ne.forPrerequisiteFlag(s, r, t);
    i?.newLine("(").increaseIndent().newLine(`Evaluating prerequisite flag '${s}':`);
    const u = this.evaluateSetting(f);
    c.pop();
    const h = H(u.selectedValue.v, o);
    let g;
    switch (e.c) {
      case 0:
        g = h === a;
        break;
      case 1:
        g = h !== a;
        break;
      default:
        w("Comparison operator is invalid.");
    }
    return i?.newLine(`Prerequisite flag evaluation result: '${Se(h)}'.`).newLine("Condition (").appendPrerequisiteFlagCondition(e, t.settings).append(") evaluates to ").appendConditionResult(g).append(".").decreaseIndent().newLine(")"), g;
  }
  evaluateSegmentCondition(e, t) {
    const i = t.setting._configSegments, s = t.logBuilder;
    if (s?.appendSegmentCondition(e, i), !t.user)
      return t.isMissingUserObjectLogged || (this.logger.userObjectIsMissing(t.key), t.isMissingUserObjectLogged = !0), nt;
    const r = e?.s;
    (!i || !bt(r, 0, i.length - 1)) && w("Segment reference is invalid.");
    const o = i[r], l = o?.n;
    l.length || w("Segment name is missing."), s?.newLine("(").increaseIndent().newLine(`Evaluating segment '${l}':`);
    const a = o?.r, c = this.evaluateConditions(a, "u", void 0, l, t);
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
    return s && (s.newLine("Segment evaluation result: "), (O(f) ? s.append(f) : s.append(`User ${jn(c ? 0 : 1)}`)).append("."), s.newLine("Condition (").appendSegmentCondition(e, i).append(")"), (O(f) ? s.append(" failed to evaluate") : s.append(" evaluates to ").appendConditionResult(f)).append("."), s.decreaseIndent().newLine(")")), f;
  }
}
function it(n, e, t) {
  return { selectedValue: n, matchedTargetingRule: e, matchedPercentageOption: t };
}
function st(n, e, t) {
  return zn(Ae(n), e, t);
}
function zn(n, e, t) {
  return Bi(n + Ae(e) + Ae(t));
}
function Yn(n) {
  return O(n) ? n : n instanceof Date ? String(n.getTime() / 1e3) : mn(n) ? JSON.stringify(n) : U(n);
}
function j(n, e, t, i, s) {
  if (O(e))
    return e;
  e = Yn(e);
  const r = new Re(t, (o) => Pt(o));
  return s.userObjectAttributeIsAutoConverted(r, i, n, e), e;
}
function on(n, e, t, i, s) {
  let r;
  return O(e) && (r = St(e.trim())) ? r : Je(s, t, i, n, `'${U(e)}' is not a valid semantic version`);
}
function ls(n, e, t, i, s) {
  if (G(e))
    return e;
  let r;
  return O(e) && (!isNaN(r = Rt(e.replace(",", "."))) || e.trim() === "NaN") ? r : Je(s, t, i, n, `'${U(e)}' is not a valid decimal number`);
}
function cs(n, e, t, i, s) {
  if (e instanceof Date)
    return e.getTime() / 1e3;
  if (G(e))
    return e;
  let r;
  return O(e) && (!isNaN(r = Rt(e.replace(",", "."))) || e.trim() === "NaN") ? r : Je(s, t, i, n, `'${U(e)}' is not a valid Unix timestamp (number of seconds elapsed since Unix epoch)`);
}
function an(n, e, t, i, s) {
  let r = e;
  if (O(r))
    try {
      r = JSON.parse(r);
    } catch {
    }
  return mn(r) ? r : Je(s, t, i, n, `'${U(e)}' is not a valid string array`);
}
function Je(n, e, t, i, s) {
  const r = new Re(e, (o) => Pt(o));
  return n.userObjectAttributeIsInvalid(r, t, s, i), os(i, s);
}
function ge(n) {
  var e;
  return (e = n._configJsonSalt) !== null && e !== void 0 ? e : w("Config JSON salt is missing.");
}
function N(n) {
  return n ?? w("Comparison value is missing.");
}
var ln;
(function(n) {
  n[n.UnexpectedError = -1] = "UnexpectedError", n[n.None = 0] = "None", n[n.InvalidConfigModel = 1] = "InvalidConfigModel", n[n.SettingValueTypeMismatch = 2] = "SettingValueTypeMismatch", n[n.ConfigJsonNotAvailable = 1e3] = "ConfigJsonNotAvailable", n[n.SettingKeyMissing = 1001] = "SettingKeyMissing";
})(ln || (ln = {}));
function Gn(n, e, t, i) {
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
      var l;
      return (l = this._errorMessage) === null || l === void 0 ? void 0 : l.toString();
    },
    errorException: r
  };
}
function We(n, e, t, i, s, r, o) {
  let l;
  if (!e)
    return l = o.configJsonIsNotPresentSingle(t, "defaultValue", i), X(t, i, K(r), s, W(l), void 0, 1e3);
  if (!k(e, t)) {
    const c = new Re(e, (f) => wt(Object.keys(f)));
    return l = o.settingEvaluationFailedDueToMissingKey(t, "defaultValue", i, c), X(t, i, K(r), s, W(l), void 0, 1001);
  }
  const a = n.evaluate(i, new Ne(t, e[t], s, e));
  return Gn(t, a, K(r), s);
}
function cn(n, e, t, i, s, r) {
  let o;
  if (!_t(e, s, r))
    return [[], o];
  const l = [];
  for (const a in e) {
    if (!k(e, a))
      continue;
    const c = e[a];
    let f;
    try {
      const u = n.evaluate(null, new Ne(a, c, t, e));
      f = Gn(a, u, K(i), t);
    } catch (u) {
      o ?? (o = []), o.push(u), f = X(a, null, K(i), t, J(u), u, be(u));
    }
    l.push(f);
  }
  return [l, o];
}
function _t(n, e, t) {
  return n ? !0 : (e.configJsonIsNotPresent(t), !1);
}
function Jn(n, e, t, i) {
  if (!_t(n, t, i))
    return null;
  for (const s in n) {
    if (!k(n, s))
      continue;
    const r = n[s], o = Dt(r);
    if (e === r.i)
      return { settingKey: s, settingValue: H(r.v, o) };
    const l = r.r;
    if (l?.length)
      for (let c = 0; c < l.length; c++) {
        const f = l[c];
        if (Lt(f)) {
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
    const a = r.p;
    if (a?.length)
      for (let c = 0; c < a.length; c++) {
        const f = a[c];
        if (e === f.i)
          return { settingKey: s, settingValue: H(f.v, o) };
      }
  }
  return t.settingForVariationIdIsNotPresent(e), null;
}
class Ce extends Error {
  constructor(e, t) {
    super(t), this.errorCode = e, this.message = t, this.name = Ce.name, Ot(this, Ce);
  }
}
function be(n) {
  return n instanceof Error ? n instanceof Ce ? n.errorCode : n instanceof Oe ? 1 : -1 : -1;
}
class us {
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
    return t = new z(e, s), this.instances[e.sdkKey] = [dn(t), s], [t, !1];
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
const de = new us();
class z {
  static get instanceCache() {
    return de;
  }
  static get(e, t, i, s) {
    var r;
    Z(e, "sdkKey", !0), i == null || x(i, "options");
    const o = t === 0 ? new Qi(e, s, i) : t === 2 ? new Xi(e, s, i) : t === 1 ? new Zi(e, s, i) : ie(t, "pollingMode", "PollingMode", () => !1);
    ((r = o.flagOverrides) === null || r === void 0 ? void 0 : r.behaviour) !== 0 && !fs(e, o.baseUrlOverriden) && ee("sdkKey", `Expected a string matching the SDK Key format, got '${U(e)}'.`);
    const [l, a] = de.getOrCreate(o);
    return a && i && o.logger.clientIsAlreadyCreated(e), l;
  }
  constructor(e, t) {
    var i;
    this.cacheToken = t, this.options = e, e.logger.isEnabled(4) && e.logger.debug(d.from("OPTIONS")`Initializing ConfigCatClient. Options: ${JSON.stringify(hs(e))}`), this.hooks = e.yieldHooks(), this.hooks.configCatClient = this, this.defaultUser = e.defaultUser, this.evaluator = new as(e.logger), ((i = e.flagOverrides) === null || i === void 0 ? void 0 : i.behaviour) !== 0 ? this.configService = e.createConfigService() : (this.configService = null, this.hooks.emit("clientReady", 1)), this.suppressFinalize = Le(this, { sdkKey: e.sdkKey, cacheToken: t, configService: this.configService, logger: e.logger });
  }
  initConfigService(e) {
    this.configService = e;
  }
  static finalize(e) {
    v(e.logger, "finalize"), e.cacheToken && de.remove(e.sdkKey, e.cacheToken), z.close(e.configService, e.logger);
  }
  static close(e, t, i) {
    v(t, "close"), i?.tryDisconnect(), e?.dispose();
  }
  dispose() {
    const e = this.options;
    v(e.logger, "dispose"), this.cacheToken && de.remove(e.sdkKey, this.cacheToken), z.close(this.configService, e.logger, this.hooks), this.suppressFinalize();
  }
  static disposeAll() {
    const e = de.clear();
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
    v(this.options.logger, "getValueAsync"), Be(e), ze(t), ne(i);
    let s, r, o = null;
    i ?? (i = this.defaultUser);
    try {
      let l;
      [l, o] = await this.getSettingsAsync(), r = We(this.evaluator, l, e, t, i, o, this.options.logger), s = r.value;
    } catch (l) {
      this.options.logger.settingEvaluationErrorSingle("getValueAsync", e, "defaultValue", t, l), r = X(e, t, K(o), i, J(l), l, be(l)), s = t;
    }
    return this.hooks.emit("flagEvaluated", r), s;
  }
  async getValueDetailsAsync(e, t, i) {
    v(this.options.logger, "getValueDetailsAsync"), Be(e), ze(t), ne(i);
    let s, r = null;
    i ?? (i = this.defaultUser);
    try {
      let o;
      [o, r] = await this.getSettingsAsync(), s = We(this.evaluator, o, e, t, i, r, this.options.logger);
    } catch (o) {
      this.options.logger.settingEvaluationErrorSingle("getValueDetailsAsync", e, "defaultValue", t, o), s = X(e, t, K(r), i, J(o), o, be(o));
    }
    return this.hooks.emit("flagEvaluated", s), s;
  }
  async getAllKeysAsync() {
    v(this.options.logger, "getAllKeysAsync");
    const e = "empty array";
    try {
      const [t] = await this.getSettingsAsync();
      return _t(t, this.options.logger, e) ? Object.keys(t) : [];
    } catch (t) {
      return this.options.logger.settingEvaluationError("getAllKeysAsync", e, t), [];
    }
  }
  async getAllValuesAsync(e) {
    v(this.options.logger, "getAllValuesAsync"), ne(e);
    const t = "empty array";
    let i, s, r;
    e ?? (e = this.defaultUser);
    try {
      const [o, l] = await this.getSettingsAsync();
      [s, r] = cn(this.evaluator, o, e, l, this.options.logger, t), i = s.map((a) => ({ settingKey: a.key, settingValue: a.value }));
    } catch (o) {
      return this.options.logger.settingEvaluationError("getAllValuesAsync", t, o), [];
    }
    r?.length && this.options.logger.settingEvaluationError("getAllValuesAsync", "evaluation result", typeof AggregateError == "function" ? AggregateError(r) : r.pop());
    for (const o of s)
      this.hooks.emit("flagEvaluated", o);
    return i;
  }
  async getAllValueDetailsAsync(e) {
    v(this.options.logger, "getAllValueDetailsAsync"), ne(e);
    const t = "empty array";
    let i, s;
    e ?? (e = this.defaultUser);
    try {
      const [r, o] = await this.getSettingsAsync();
      [i, s] = cn(this.evaluator, r, e, o, this.options.logger, t);
    } catch (r) {
      return this.options.logger.settingEvaluationError("getAllValueDetailsAsync", t, r), [];
    }
    s?.length && this.options.logger.settingEvaluationError("getAllValueDetailsAsync", "evaluation result", typeof AggregateError == "function" ? AggregateError(s) : s.pop());
    for (const r of i)
      this.hooks.emit("flagEvaluated", r);
    return i;
  }
  async getKeyAndValueAsync(e) {
    v(this.options.logger, "getKeyAndValueAsync"), Qn(e);
    const t = "null";
    try {
      const [i] = await this.getSettingsAsync();
      return Jn(i, e, this.options.logger, t);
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
        return this.options.logger.clientMethodError("forceRefreshAsync", e), He(-1, J(e), e);
      }
    else
      return He(1, "Client is configured to use the LocalOnly override behavior, which prevents synchronization with external cache and making HTTP requests.");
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
    this.configService ? this.configService.setOnline() : this.options.logger.configServiceMethodHasNoEffectDueToOverrideBehavior(Ge(0), "setOnline");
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
            return new ve(r, null, this);
          case 1:
            return [t, i] = e(), new ve(t && Fe(t) ? Object.assign(Object.assign({}, t), r) : r, i, this);
          case 2:
            return [t, i] = e(), new ve(t && Fe(t) ? Object.assign(Object.assign({}, r), t) : r, i, this);
        }
      }
      return [t, i] = e(), new ve(t, i, this);
    } catch (s) {
      return this.options.logger.clientMethodError("snapshot", s), new ve($(), null, this);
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
          return [i, s] = await e(), [i && Fe(i) ? Object.assign(Object.assign({}, i), r) : r, s];
        case 2:
          return [i, s] = await e(), [i && Fe(i) ? Object.assign(Object.assign({}, r), i) : r, s];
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
const Ke = z.prototype;
Ke.addListener = Ke.on;
Ke.off = Ke.removeListener;
class ve {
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
    v(this.options.logger, "Snapshot.getValue"), Be(e), ze(t), ne(i);
    let s, r;
    i ?? (i = this.defaultUser);
    try {
      r = We(this.evaluator, this.mergedSettings, e, t, i, this.remoteConfig, this.options.logger), s = r.value;
    } catch (o) {
      this.options.logger.settingEvaluationErrorSingle("Snapshot.getValue", e, "defaultValue", t, o), r = X(e, t, K(this.remoteConfig), i, J(o), o, be(o)), s = t;
    }
    return this.options.hooks.emit("flagEvaluated", r), s;
  }
  getValueDetails(e, t, i) {
    v(this.options.logger, "Snapshot.getValueDetails"), Be(e), ze(t), ne(i);
    let s;
    i ?? (i = this.defaultUser);
    try {
      s = We(this.evaluator, this.mergedSettings, e, t, i, this.remoteConfig, this.options.logger);
    } catch (r) {
      this.options.logger.settingEvaluationErrorSingle("Snapshot.getValueDetails", e, "defaultValue", t, r), s = X(e, t, K(this.remoteConfig), i, J(r), r, be(r));
    }
    return this.options.hooks.emit("flagEvaluated", s), s;
  }
  getKeyAndValue(e) {
    v(this.options.logger, "Snapshot.getKeyAndValue"), Qn(e);
    const t = "null";
    try {
      return Jn(this.mergedSettings, e, this.options.logger, t);
    } catch (i) {
      return this.options.logger.settingEvaluationError("Snapshot.getKeyAndValue", t, i), null;
    }
  }
}
function fs(n, e) {
  if (e && n.length > pt.length && Ie(n, pt))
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
function Be(n) {
  Z(n, "key", !0);
}
function ze(n) {
  n != null && !kt(n) && ee("defaultValue", "The default value must be boolean, number, string, null or undefined.", void 0, TypeError);
}
function ne(n) {
  n == null || x(n, "user");
}
function Qn(n) {
  Z(n, "variationId", !0);
}
function hs(n) {
  return jt(n, (e, t) => t == null ? t : e === "defaultUser" ? Bn(t) : e === "flagOverrides" ? jt(t, (i, s) => Me(s) ? U(s) : s) : Me(t) ? U(t) : t);
}
let Le = function(n, e) {
  if (typeof FinalizationRegistry == "function") {
    const t = new FinalizationRegistry((i) => z.finalize(i));
    Le = (i, s) => {
      const r = {};
      return t.register(i, s, r), () => t.unregister(r);
    };
  } else
    Le = () => () => {
    };
  return Le(n, e);
};
function gs(n, e, t, i) {
  return z.get(n, e, t, i);
}
function Ts(n, e) {
  return ie(n, "logLevel", "LogLevel", (t) => Tn(t) !== void 0), e == null || Z(e, "eol", !0), new Cn(n, e);
}
function Cs(n, e, t) {
  return x(n, "map"), ie(e, "behaviour", "OverrideBehaviour", (i) => Ge(i) !== void 0), t == null || It(t, "watchChanges"), { dataSource: new _i(n, t), behaviour: e };
}
function bs(n, e, t, i) {
  return ie(n, "behaviour", "OverrideBehaviour", (s) => Ge(s) !== void 0), e == null || It(e, "watchChanges"), t == null || Z(t, "paramPrefix"), i == null || x(i, "queryStringProvider"), { dataSource: new qi(e, t, i), behaviour: n };
}
const pe = "configCache";
class Xn {
  static tryGetFactory() {
    const e = ds();
    if (e)
      return (t) => new Ye(new Xn(e), t.logger);
  }
  constructor(e) {
    this.dbConnectionFactory = e;
  }
  async set(e, t) {
    const i = await this.dbConnectionFactory();
    try {
      await new Promise((s, r) => {
        const o = i.transaction(pe, "readwrite");
        o.oncomplete = () => s(), o.onerror = (a) => r(a.target.error), o.objectStore(pe).put(t, e);
      });
    } finally {
      i.close();
    }
  }
  async get(e) {
    const t = await this.dbConnectionFactory();
    try {
      return await new Promise((i, s) => {
        const r = t.transaction(pe, "readonly");
        let o;
        r.oncomplete = () => i(o), r.onerror = (c) => s(c.target.error);
        const a = r.objectStore(pe).get(e);
        a.onsuccess = (c) => o = c.target.result;
      });
    } finally {
      t.close();
    }
  }
}
function ds() {
  if (typeof indexedDB < "u")
    try {
      const n = () => new Promise((e, t) => {
        const i = indexedDB.open("@configcat/sdk");
        i.onupgradeneeded = (s) => s.target.result.createObjectStore(pe), i.onsuccess = (s) => e(s.target.result), i.onerror = (s) => t(s.target.error);
      });
      return n().then((e) => e.close()).catch(() => {
      }), n;
    } catch {
    }
}
class xt {
  static tryGetFactory() {
    const e = vs();
    if (e)
      return (t) => new Ye(new xt(e), t.logger);
  }
  constructor(e) {
    this.storage = e;
  }
  set(e, t) {
    this.storage.setItem(e, ps(t));
  }
  get(e) {
    const t = this.storage.getItem(e);
    if (t)
      return ys(t);
  }
}
function vs() {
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
function ps(n) {
  return n = encodeURIComponent(n), n = n.replace(/%([0-9A-F]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16))), btoa(n);
}
function ys(n) {
  return n = atob(n), n = n.replace(/[%\x80-\xFF]/g, (e) => "%" + e.charCodeAt(0).toString(16)), decodeURIComponent(n);
}
class Qe {
  constructor() {
    this.requestRetryDelayMs = Rn, this.disposeToken = new ye();
  }
  static getFactory() {
    return () => new Qe();
  }
  dispose() {
    this.disposeToken.abort();
  }
  fetchAsync(e) {
    return this[se](e);
  }
  async fetchWithRetryAsync(e, t) {
    const i = t?.ifDebug;
    let s;
    i && (s = gn(), i.debug(d.from(I)`[${s}] Preparing request...`));
    let { url: r } = e;
    const o = !Hn(e.url), { headers: l, timeoutMs: a } = e;
    r = wn(r, e);
    for (let c = 0; ; c++) {
      if (this.disposeToken.aborted)
        throw new D("abort");
      try {
        const f = await this.fetchCoreAsync(r, o ? l : void 0, a, { debugLogger: i, requestId: s, fetchResponse: void 0 });
        if (me.prototype.isExpected.call(f) || (i?.debug(d.from(I)`[${s}] Received unexpected status code.`), c >= Ee))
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
        if (c >= Ee)
          throw f;
      }
      await Ue(this.requestRetryDelayMs), i?.debug(d.from(I)`[${s}] Trying request again...`);
    }
  }
  fetchCoreAsync(e, t, i, s) {
    let r;
    return new Promise((o, l) => {
      const { debugLogger: a, requestId: c } = s, f = new XMLHttpRequest();
      r = this.disposeToken.registerCallback(() => f.abort()), f.onreadystatechange = () => this.handleStateChange(f, o, l, s), f.ontimeout = () => {
        var u;
        return l(new D("timeout", f.timeout, (u = s.fetchResponse) === null || u === void 0 ? void 0 : u.rayId));
      }, f.onabort = () => {
        var u;
        return l(new D("abort", (u = s.fetchResponse) === null || u === void 0 ? void 0 : u.rayId));
      }, f.onerror = () => {
        var u;
        return l(new D("failure", void 0, (u = s.fetchResponse) === null || u === void 0 ? void 0 : u.rayId));
      }, f.open("GET", e, !0), f.timeout = i, t && this.setRequestHeaders(f, t), a?.debug(d.from(I, "URL")`[${c}] Sending request... (Url: '${e}')`), f.send(null);
    }).finally(() => r?.());
  }
  handleStateChange(e, t, i, s) {
    var r;
    try {
      const { debugLogger: o, requestId: l } = s;
      if (e.readyState === 2) {
        const { status: a, statusText: c } = e;
        if (o) {
          const u = e.getResponseHeader("ETag");
          o.debug(d.from(I, "STATUS_CODE", "REASON_PHRASE", "ETAG")`[${l}] Received headers. (StatusCode: ${a}, ReasonPhrase: '${c}', ETag: '${u ?? ""}')`);
        }
        const f = un(e);
        s.fetchResponse = new me(a, c, f);
      } else if (e.readyState === 4) {
        const { status: a, statusText: c } = e;
        if (a) {
          const f = (r = s.fetchResponse) !== null && r !== void 0 ? r : new me(a, c, un(e));
          if (a === 200) {
            const u = f.body = e.responseText;
            o?.debug(d.from(I, "LENGTH")`[${l}] Received body. (Length: ${u.length})`);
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
Qe.prototype[se] = function(n, e) {
  return v(e, "XmlHttpRequestConfigFetcher.fetchAsync"), this.fetchWithRetryAsync(n, e);
};
function un(n) {
  const e = [];
  return t("ETag", n, e), t("CF-RAY", n, e), e;
  function t(i, s, r) {
    const o = s.getResponseHeader(i);
    o != null && r.push([i, o]);
  }
}
class Zn {
  dispose() {
    this.disposeToken.abort();
  }
  constructor(e) {
    this.runsOnServerSide = e, this.requestRetryDelayMs = Rn, this.disposeToken = new ye();
  }
  fetchAsync(e) {
    return this[se](e);
  }
  async fetchWithRetryAsync(e, t) {
    var i, s;
    const r = t?.ifDebug;
    let o;
    r && (o = gn(), r.debug(d.from(I)`[${o}] Preparing request...`));
    let { url: l } = e;
    const a = !Hn(l), { lastETag: c, timeoutMs: f } = e;
    this.runsOnServerSide || (l = wn(l, e));
    for (let u = 0; ; u++) {
      if (this.disposeToken.aborted)
        throw new D("abort");
      const h = /* @__PURE__ */ Object.create(null);
      h.method = "GET", a ? this.setRequestHeaders(h, e.headers) : this.runsOnServerSide && fn(h, e.headers), this.runsOnServerSide && c && ((i = h.headers) !== null && i !== void 0 ? i : h.headers = []).push(["If-None-Match", c]);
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
        const y = await this.fetchCoreAsync(l, h, o, r), { status: S, statusText: m } = y;
        if (r) {
          const B = y.headers.get("ETag");
          r.debug(d.from(I, "STATUS_CODE", "REASON_PHRASE", "ETAG")`[${o}] Received headers. (StatusCode: ${S}, ReasonPhrase: '${m}', ETag: '${B ?? ""}')`);
        }
        const C = ms(y), b = new me(S, m, C);
        g = b.rayId;
        let L;
        if (S === 200 && (L = b.body = await y.text(), r?.debug(d.from(I, "LENGTH")`[${o}] Received body. (Length: ${L.length})`)), me.prototype.isExpected.call(b) || (r?.debug(d.from(I)`[${o}] Received unexpected status code.`), u >= Ee))
          return b;
      } catch (y) {
        if (y instanceof DOMException && y.name === "AbortError") {
          if (!(!((s = h.signal) === null || s === void 0) && s.aborted) || this.disposeToken.aborted)
            throw r?.debug(d.from(I)`[${o}] Request aborted.`), new D("abort", g);
          if (r?.debug(d.from(I)`[${o}] Request timed out.`), u >= Ee)
            throw new D("timeout", f, g);
        } else if (r?.debug(d.from(I)`[${o}] Request failed.`), u >= Ee)
          throw new D("failure", y, g);
      } finally {
        p?.();
      }
      await Ue(this.requestRetryDelayMs), r?.debug(d.from(I)`[${o}] Trying request again...`);
    }
  }
  fetchCoreAsync(e, t, i, s) {
    if (s)
      if (this.runsOnServerSide) {
        let r;
        const o = t.headers;
        if (o) {
          for (const [l, a] of o)
            if (l.toLowerCase() === "if-none-match") {
              r = a;
              break;
            }
        }
        s.debug(d.from(I, "URL", "IF_NONE_MATCH")`[${i}] Sending request... (Url: '${e}', If-None-Match: '${r ?? ""}')`);
      } else
        s.debug(d.from(I, "URL")`[${i}] Sending request... (Url: '${e}')`);
    return fetch(e, t);
  }
  setRequestHeaders(e, t) {
    this.runsOnServerSide && fn(e, t);
  }
}
Zn.prototype[se] = function(n, e) {
  return v(e, "FetchApiConfigFetcherBase.fetchAsync"), this.fetchWithRetryAsync(n, e);
};
function fn(n, e) {
  var t;
  for (const [i, s] of e)
    ((t = n.headers) !== null && t !== void 0 ? t : n.headers = []).push([i, s]);
}
function ms(n) {
  const e = [];
  return t("ETag", n, e), t("CF-RAY", n, e), e;
  function t(i, s, r) {
    const o = s.headers.get(i);
    o != null && r.push([i, o]);
  }
}
class ei extends Zn {
  static getFactory() {
    return (e) => new ei();
  }
}
const Es = "2.7.0", Is = {
  // Vue's `App.prototype.use` does not play nicely with generic `install` functions, so we resort to using a discriminated union.
  install: (n, e) => {
    const { sdkKey: t, pollingMode: i, clientOptions: s } = e, r = {
      sdkType: "ConfigCat-Vue",
      sdkVersion: Es,
      eventEmitterFactory: () => new On(),
      defaultCacheFactory: xt.tryGetFactory(),
      configFetcherFactory: Qe.getFactory()
    }, o = gs(
      t,
      i ?? yt.AutoPoll,
      s,
      r
    );
    n.provide("configCatClient", o);
    const l = n.unmount;
    n.unmount = function() {
      l.call(this), o.dispose();
    };
  }
};
function ti() {
  const n = ii("configCatClient");
  if (!n)
    throw new Error("ConfigCatPlugin was not installed.");
  return n;
}
const ws = /* @__PURE__ */ si({
  __name: "FeatureWrapper",
  props: {
    featureKey: {},
    userObject: {}
  },
  emits: ["flagValueChanged"],
  setup(n, { emit: e }) {
    const t = e, i = n, s = rt(null), r = ti(), o = () => {
      const a = r.snapshot().getValue(i.featureKey, !1, i.userObject);
      s.value !== a && (s.value = a, t("flagValueChanged", a));
    };
    return ri(() => {
      const l = r.snapshot(), a = l.cacheState;
      a == re.HasUpToDateFlagData || a == re.HasLocalOverrideFlagDataOnly ? s.value = l.getValue(
        i.featureKey,
        !1,
        i.userObject
      ) : r.getValueAsync(i.featureKey, !1, i.userObject).then((c) => {
        s.value = c;
      }), r.on("configChanged", o);
    }), hn(
      () => [i.featureKey, i.userObject],
      () => {
        r.getValueAsync(i.featureKey, !1, i.userObject).then((l) => {
          s.value !== l && (s.value = l, t("flagValueChanged", l));
        });
      }
    ), oi(() => {
      r.off("configChanged", o);
    }), (l, a) => s.value === !0 ? Xe(l.$slots, "default", {}, void 0, void 0, 0) : s.value === !1 ? Xe(l.$slots, "else", {}, void 0, void 0, 1) : Xe(l.$slots, "loading", {}, void 0, void 0, 2);
  }
});
function Rs(n, e, t) {
  const i = ti(), s = rt(e), r = rt(!0), o = i.snapshot();
  (o.cacheState == re.HasUpToDateFlagData || o.cacheState == re.HasLocalOverrideFlagDataOnly) && (s.value = o.getValue(te(n), e, te(t)), r.value = !1);
  let l = 0;
  const a = () => {
    const c = ++l;
    i.getValueAsync(te(n), e, te(t)).then((f) => {
      c === l && (s.value = f, r.value = !1);
    });
  };
  return hn(() => [te(n), te(t)], a, { immediate: !0 }), i.on("configChanged", a), ai(() => {
    i.off("configChanged", a);
  }), { value: s, loading: r };
}
export {
  re as ClientCacheState,
  ei as ClientSideFetchApiConfigFetcher,
  Is as ConfigCatPlugin,
  As as ConfigJson,
  mt as DataGovernance,
  ln as EvaluationErrorCode,
  ws as FeatureWrapper,
  D as FetchError,
  di as FetchRequest,
  me as FetchResponse,
  d as FormattableLogMessage,
  Xn as IndexedDBConfigCache,
  xt as LocalStorageConfigCache,
  at as LogLevel,
  dt as OverrideBehaviour,
  yt as PollingMode,
  ut as PrerequisiteFlagComparator,
  Yt as RefreshErrorCode,
  ft as SegmentComparator,
  xe as SettingType,
  Os as User,
  ct as UserComparator,
  Qe as XmlHttpRequestConfigFetcher,
  Ts as createConsoleLogger,
  Cs as createFlagOverridesFromMap,
  bs as createFlagOverridesFromQueryParams,
  $n as createSettingFromValue,
  Nn as deserializeConfig,
  Fn as prepareConfig,
  ti as useConfigCatClient,
  Rs as useFeatureFlag
};
