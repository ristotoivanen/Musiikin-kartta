function sh(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var xo = { exports: {} }, ai = {}, So = { exports: {} }, we = {};
var jc;
function lh() {
  if (jc) return we;
  jc = 1;
  var a = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), v = /* @__PURE__ */ Symbol.for("react.context"), p = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), S = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), x = Symbol.iterator;
  function C(w) {
    return w === null || typeof w != "object" ? null : (w = x && w[x] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, R = Object.assign, P = {};
  function N(w, L, ue) {
    this.props = w, this.context = L, this.refs = P, this.updater = ue || M;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(w, L) {
    if (typeof w != "object" && typeof w != "function" && w != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, w, L, "setState");
  }, N.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function W() {
  }
  W.prototype = N.prototype;
  function A(w, L, ue) {
    this.props = w, this.context = L, this.refs = P, this.updater = ue || M;
  }
  var $ = A.prototype = new W();
  $.constructor = A, R($, N.prototype), $.isPureReactComponent = !0;
  var Y = Array.isArray, G = Object.prototype.hasOwnProperty, K = { current: null }, re = { key: !0, ref: !0, __self: !0, __source: !0 };
  function he(w, L, ue) {
    var de, pe = {}, me = null, D = null;
    if (L != null) for (de in L.ref !== void 0 && (D = L.ref), L.key !== void 0 && (me = "" + L.key), L) G.call(L, de) && !re.hasOwnProperty(de) && (pe[de] = L[de]);
    var V = arguments.length - 2;
    if (V === 1) pe.children = ue;
    else if (1 < V) {
      for (var O = Array(V), J = 0; J < V; J++) O[J] = arguments[J + 2];
      pe.children = O;
    }
    if (w && w.defaultProps) for (de in V = w.defaultProps, V) pe[de] === void 0 && (pe[de] = V[de]);
    return { $$typeof: a, type: w, key: me, ref: D, props: pe, _owner: K.current };
  }
  function Me(w, L) {
    return { $$typeof: a, type: w.type, key: L, ref: w.ref, props: w.props, _owner: w._owner };
  }
  function xe(w) {
    return typeof w == "object" && w !== null && w.$$typeof === a;
  }
  function He(w) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(ue) {
      return L[ue];
    });
  }
  var De = /\/+/g;
  function Re(w, L) {
    return typeof w == "object" && w !== null && w.key != null ? He("" + w.key) : L.toString(36);
  }
  function Be(w, L, ue, de, pe) {
    var me = typeof w;
    (me === "undefined" || me === "boolean") && (w = null);
    var D = !1;
    if (w === null) D = !0;
    else switch (me) {
      case "string":
      case "number":
        D = !0;
        break;
      case "object":
        switch (w.$$typeof) {
          case a:
          case i:
            D = !0;
        }
    }
    if (D) return D = w, pe = pe(D), w = de === "" ? "." + Re(D, 0) : de, Y(pe) ? (ue = "", w != null && (ue = w.replace(De, "$&/") + "/"), Be(pe, L, ue, "", function(J) {
      return J;
    })) : pe != null && (xe(pe) && (pe = Me(pe, ue + (!pe.key || D && D.key === pe.key ? "" : ("" + pe.key).replace(De, "$&/") + "/") + w)), L.push(pe)), 1;
    if (D = 0, de = de === "" ? "." : de + ":", Y(w)) for (var V = 0; V < w.length; V++) {
      me = w[V];
      var O = de + Re(me, V);
      D += Be(me, L, ue, O, pe);
    }
    else if (O = C(w), typeof O == "function") for (w = O.call(w), V = 0; !(me = w.next()).done; ) me = me.value, O = de + Re(me, V++), D += Be(me, L, ue, O, pe);
    else if (me === "object") throw L = String(w), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.");
    return D;
  }
  function Ke(w, L, ue) {
    if (w == null) return w;
    var de = [], pe = 0;
    return Be(w, de, "", "", function(me) {
      return L.call(ue, me, pe++);
    }), de;
  }
  function Le(w) {
    if (w._status === -1) {
      var L = w._result;
      L = L(), L.then(function(ue) {
        (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ue);
      }, function(ue) {
        (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ue);
      }), w._status === -1 && (w._status = 0, w._result = L);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var Ee = { current: null }, U = { transition: null }, ee = { ReactCurrentDispatcher: Ee, ReactCurrentBatchConfig: U, ReactCurrentOwner: K };
  function H() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return we.Children = { map: Ke, forEach: function(w, L, ue) {
    Ke(w, function() {
      L.apply(this, arguments);
    }, ue);
  }, count: function(w) {
    var L = 0;
    return Ke(w, function() {
      L++;
    }), L;
  }, toArray: function(w) {
    return Ke(w, function(L) {
      return L;
    }) || [];
  }, only: function(w) {
    if (!xe(w)) throw Error("React.Children.only expected to receive a single React element child.");
    return w;
  } }, we.Component = N, we.Fragment = l, we.Profiler = f, we.PureComponent = A, we.StrictMode = u, we.Suspense = g, we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ee, we.act = H, we.cloneElement = function(w, L, ue) {
    if (w == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + w + ".");
    var de = R({}, w.props), pe = w.key, me = w.ref, D = w._owner;
    if (L != null) {
      if (L.ref !== void 0 && (me = L.ref, D = K.current), L.key !== void 0 && (pe = "" + L.key), w.type && w.type.defaultProps) var V = w.type.defaultProps;
      for (O in L) G.call(L, O) && !re.hasOwnProperty(O) && (de[O] = L[O] === void 0 && V !== void 0 ? V[O] : L[O]);
    }
    var O = arguments.length - 2;
    if (O === 1) de.children = ue;
    else if (1 < O) {
      V = Array(O);
      for (var J = 0; J < O; J++) V[J] = arguments[J + 2];
      de.children = V;
    }
    return { $$typeof: a, type: w.type, key: pe, ref: me, props: de, _owner: D };
  }, we.createContext = function(w) {
    return w = { $$typeof: v, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, w.Provider = { $$typeof: d, _context: w }, w.Consumer = w;
  }, we.createElement = he, we.createFactory = function(w) {
    var L = he.bind(null, w);
    return L.type = w, L;
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(w) {
    return { $$typeof: p, render: w };
  }, we.isValidElement = xe, we.lazy = function(w) {
    return { $$typeof: j, _payload: { _status: -1, _result: w }, _init: Le };
  }, we.memo = function(w, L) {
    return { $$typeof: S, type: w, compare: L === void 0 ? null : L };
  }, we.startTransition = function(w) {
    var L = U.transition;
    U.transition = {};
    try {
      w();
    } finally {
      U.transition = L;
    }
  }, we.unstable_act = H, we.useCallback = function(w, L) {
    return Ee.current.useCallback(w, L);
  }, we.useContext = function(w) {
    return Ee.current.useContext(w);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(w) {
    return Ee.current.useDeferredValue(w);
  }, we.useEffect = function(w, L) {
    return Ee.current.useEffect(w, L);
  }, we.useId = function() {
    return Ee.current.useId();
  }, we.useImperativeHandle = function(w, L, ue) {
    return Ee.current.useImperativeHandle(w, L, ue);
  }, we.useInsertionEffect = function(w, L) {
    return Ee.current.useInsertionEffect(w, L);
  }, we.useLayoutEffect = function(w, L) {
    return Ee.current.useLayoutEffect(w, L);
  }, we.useMemo = function(w, L) {
    return Ee.current.useMemo(w, L);
  }, we.useReducer = function(w, L, ue) {
    return Ee.current.useReducer(w, L, ue);
  }, we.useRef = function(w) {
    return Ee.current.useRef(w);
  }, we.useState = function(w) {
    return Ee.current.useState(w);
  }, we.useSyncExternalStore = function(w, L, ue) {
    return Ee.current.useSyncExternalStore(w, L, ue);
  }, we.useTransition = function() {
    return Ee.current.useTransition();
  }, we.version = "18.3.1", we;
}
var Tc;
function Vo() {
  return Tc || (Tc = 1, So.exports = lh()), So.exports;
}
var Cc;
function oh() {
  if (Cc) return ai;
  Cc = 1;
  var a = Vo(), i = /* @__PURE__ */ Symbol.for("react.element"), l = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, f = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function v(p, g, S) {
    var j, x = {}, C = null, M = null;
    S !== void 0 && (C = "" + S), g.key !== void 0 && (C = "" + g.key), g.ref !== void 0 && (M = g.ref);
    for (j in g) u.call(g, j) && !d.hasOwnProperty(j) && (x[j] = g[j]);
    if (p && p.defaultProps) for (j in g = p.defaultProps, g) x[j] === void 0 && (x[j] = g[j]);
    return { $$typeof: i, type: p, key: C, ref: M, props: x, _owner: f.current };
  }
  return ai.Fragment = l, ai.jsx = v, ai.jsxs = v, ai;
}
var Nc;
function ah() {
  return Nc || (Nc = 1, xo.exports = oh()), xo.exports;
}
var m = ah(), Te = Vo(), Ts = {}, Eo = { exports: {} }, xt = {}, _o = { exports: {} }, jo = {};
var Mc;
function uh() {
  return Mc || (Mc = 1, (function(a) {
    function i(U, ee) {
      var H = U.length;
      U.push(ee);
      e: for (; 0 < H; ) {
        var w = H - 1 >>> 1, L = U[w];
        if (0 < f(L, ee)) U[w] = ee, U[H] = L, H = w;
        else break e;
      }
    }
    function l(U) {
      return U.length === 0 ? null : U[0];
    }
    function u(U) {
      if (U.length === 0) return null;
      var ee = U[0], H = U.pop();
      if (H !== ee) {
        U[0] = H;
        e: for (var w = 0, L = U.length, ue = L >>> 1; w < ue; ) {
          var de = 2 * (w + 1) - 1, pe = U[de], me = de + 1, D = U[me];
          if (0 > f(pe, H)) me < L && 0 > f(D, pe) ? (U[w] = D, U[me] = H, w = me) : (U[w] = pe, U[de] = H, w = de);
          else if (me < L && 0 > f(D, H)) U[w] = D, U[me] = H, w = me;
          else break e;
        }
      }
      return ee;
    }
    function f(U, ee) {
      var H = U.sortIndex - ee.sortIndex;
      return H !== 0 ? H : U.id - ee.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      a.unstable_now = function() {
        return d.now();
      };
    } else {
      var v = Date, p = v.now();
      a.unstable_now = function() {
        return v.now() - p;
      };
    }
    var g = [], S = [], j = 1, x = null, C = 3, M = !1, R = !1, P = !1, N = typeof setTimeout == "function" ? setTimeout : null, W = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function $(U) {
      for (var ee = l(S); ee !== null; ) {
        if (ee.callback === null) u(S);
        else if (ee.startTime <= U) u(S), ee.sortIndex = ee.expirationTime, i(g, ee);
        else break;
        ee = l(S);
      }
    }
    function Y(U) {
      if (P = !1, $(U), !R) if (l(g) !== null) R = !0, Le(G);
      else {
        var ee = l(S);
        ee !== null && Ee(Y, ee.startTime - U);
      }
    }
    function G(U, ee) {
      R = !1, P && (P = !1, W(he), he = -1), M = !0;
      var H = C;
      try {
        for ($(ee), x = l(g); x !== null && (!(x.expirationTime > ee) || U && !He()); ) {
          var w = x.callback;
          if (typeof w == "function") {
            x.callback = null, C = x.priorityLevel;
            var L = w(x.expirationTime <= ee);
            ee = a.unstable_now(), typeof L == "function" ? x.callback = L : x === l(g) && u(g), $(ee);
          } else u(g);
          x = l(g);
        }
        if (x !== null) var ue = !0;
        else {
          var de = l(S);
          de !== null && Ee(Y, de.startTime - ee), ue = !1;
        }
        return ue;
      } finally {
        x = null, C = H, M = !1;
      }
    }
    var K = !1, re = null, he = -1, Me = 5, xe = -1;
    function He() {
      return !(a.unstable_now() - xe < Me);
    }
    function De() {
      if (re !== null) {
        var U = a.unstable_now();
        xe = U;
        var ee = !0;
        try {
          ee = re(!0, U);
        } finally {
          ee ? Re() : (K = !1, re = null);
        }
      } else K = !1;
    }
    var Re;
    if (typeof A == "function") Re = function() {
      A(De);
    };
    else if (typeof MessageChannel < "u") {
      var Be = new MessageChannel(), Ke = Be.port2;
      Be.port1.onmessage = De, Re = function() {
        Ke.postMessage(null);
      };
    } else Re = function() {
      N(De, 0);
    };
    function Le(U) {
      re = U, K || (K = !0, Re());
    }
    function Ee(U, ee) {
      he = N(function() {
        U(a.unstable_now());
      }, ee);
    }
    a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(U) {
      U.callback = null;
    }, a.unstable_continueExecution = function() {
      R || M || (R = !0, Le(G));
    }, a.unstable_forceFrameRate = function(U) {
      0 > U || 125 < U ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Me = 0 < U ? Math.floor(1e3 / U) : 5;
    }, a.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, a.unstable_getFirstCallbackNode = function() {
      return l(g);
    }, a.unstable_next = function(U) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var ee = 3;
          break;
        default:
          ee = C;
      }
      var H = C;
      C = ee;
      try {
        return U();
      } finally {
        C = H;
      }
    }, a.unstable_pauseExecution = function() {
    }, a.unstable_requestPaint = function() {
    }, a.unstable_runWithPriority = function(U, ee) {
      switch (U) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          U = 3;
      }
      var H = C;
      C = U;
      try {
        return ee();
      } finally {
        C = H;
      }
    }, a.unstable_scheduleCallback = function(U, ee, H) {
      var w = a.unstable_now();
      switch (typeof H == "object" && H !== null ? (H = H.delay, H = typeof H == "number" && 0 < H ? w + H : w) : H = w, U) {
        case 1:
          var L = -1;
          break;
        case 2:
          L = 250;
          break;
        case 5:
          L = 1073741823;
          break;
        case 4:
          L = 1e4;
          break;
        default:
          L = 5e3;
      }
      return L = H + L, U = { id: j++, callback: ee, priorityLevel: U, startTime: H, expirationTime: L, sortIndex: -1 }, H > w ? (U.sortIndex = H, i(S, U), l(g) === null && U === l(S) && (P ? (W(he), he = -1) : P = !0, Ee(Y, H - w))) : (U.sortIndex = L, i(g, U), R || M || (R = !0, Le(G))), U;
    }, a.unstable_shouldYield = He, a.unstable_wrapCallback = function(U) {
      var ee = C;
      return function() {
        var H = C;
        C = ee;
        try {
          return U.apply(this, arguments);
        } finally {
          C = H;
        }
      };
    };
  })(jo)), jo;
}
var Rc;
function ch() {
  return Rc || (Rc = 1, _o.exports = uh()), _o.exports;
}
var Lc;
function fh() {
  if (Lc) return xt;
  Lc = 1;
  var a = Vo(), i = ch();
  function l(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), f = {};
  function d(e, t) {
    v(e, t), v(e + "Capture", t);
  }
  function v(e, t) {
    for (f[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var p = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, S = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, j = {}, x = {};
  function C(e) {
    return g.call(x, e) ? !0 : g.call(j, e) ? !1 : S.test(e) ? x[e] = !0 : (j[e] = !0, !1);
  }
  function M(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function R(e, t, n, r) {
    if (t === null || typeof t > "u" || M(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function P(e, t, n, r, s, o, c) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = s, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = c;
  }
  var N = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    N[e] = new P(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    N[t] = new P(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    N[e] = new P(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    N[e] = new P(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    N[e] = new P(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    N[e] = new P(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    N[e] = new P(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    N[e] = new P(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    N[e] = new P(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var W = /[\-:]([a-z])/g;
  function A(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      W,
      A
    );
    N[t] = new P(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(W, A);
    N[t] = new P(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(W, A);
    N[t] = new P(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    N[e] = new P(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), N.xlinkHref = new P("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    N[e] = new P(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function $(e, t, n, r) {
    var s = N.hasOwnProperty(t) ? N[t] : null;
    (s !== null ? s.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (R(t, n, s, r) && (n = null), r || s === null ? C(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : s.mustUseProperty ? e[s.propertyName] = n === null ? s.type === 3 ? !1 : "" : n : (t = s.attributeName, r = s.attributeNamespace, n === null ? e.removeAttribute(t) : (s = s.type, n = s === 3 || s === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Y = a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, G = /* @__PURE__ */ Symbol.for("react.element"), K = /* @__PURE__ */ Symbol.for("react.portal"), re = /* @__PURE__ */ Symbol.for("react.fragment"), he = /* @__PURE__ */ Symbol.for("react.strict_mode"), Me = /* @__PURE__ */ Symbol.for("react.profiler"), xe = /* @__PURE__ */ Symbol.for("react.provider"), He = /* @__PURE__ */ Symbol.for("react.context"), De = /* @__PURE__ */ Symbol.for("react.forward_ref"), Re = /* @__PURE__ */ Symbol.for("react.suspense"), Be = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ke = /* @__PURE__ */ Symbol.for("react.memo"), Le = /* @__PURE__ */ Symbol.for("react.lazy"), Ee = /* @__PURE__ */ Symbol.for("react.offscreen"), U = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = U && e[U] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var H = Object.assign, w;
  function L(e) {
    if (w === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      w = t && t[1] || "";
    }
    return `
` + w + e;
  }
  var ue = !1;
  function de(e, t) {
    if (!e || ue) return "";
    ue = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (T) {
          var r = T;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (T) {
          r = T;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (T) {
          r = T;
        }
        e();
      }
    } catch (T) {
      if (T && r && typeof T.stack == "string") {
        for (var s = T.stack.split(`
`), o = r.stack.split(`
`), c = s.length - 1, h = o.length - 1; 1 <= c && 0 <= h && s[c] !== o[h]; ) h--;
        for (; 1 <= c && 0 <= h; c--, h--) if (s[c] !== o[h]) {
          if (c !== 1 || h !== 1)
            do
              if (c--, h--, 0 > h || s[c] !== o[h]) {
                var y = `
` + s[c].replace(" at new ", " at ");
                return e.displayName && y.includes("<anonymous>") && (y = y.replace("<anonymous>", e.displayName)), y;
              }
            while (1 <= c && 0 <= h);
          break;
        }
      }
    } finally {
      ue = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function pe(e) {
    switch (e.tag) {
      case 5:
        return L(e.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = de(e.type, !1), e;
      case 11:
        return e = de(e.type.render, !1), e;
      case 1:
        return e = de(e.type, !0), e;
      default:
        return "";
    }
  }
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case K:
        return "Portal";
      case Me:
        return "Profiler";
      case he:
        return "StrictMode";
      case Re:
        return "Suspense";
      case Be:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case He:
        return (e.displayName || "Context") + ".Consumer";
      case xe:
        return (e._context.displayName || "Context") + ".Provider";
      case De:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Ke:
        return t = e.displayName || null, t !== null ? t : me(e.type) || "Memo";
      case Le:
        t = e._payload, e = e._init;
        try {
          return me(e(t));
        } catch {
        }
    }
    return null;
  }
  function D(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return me(t);
      case 8:
        return t === he ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function V(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function O(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function J(e) {
    var t = O(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var s = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return s.call(this);
      }, set: function(c) {
        r = "" + c, o.call(this, c);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(c) {
        r = "" + c;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function ce(e) {
    e._valueTracker || (e._valueTracker = J(e));
  }
  function te(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = O(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ie(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ne(e, t) {
    var n = t.checked;
    return H({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ve(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = V(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && $(e, "checked", t, !1);
  }
  function je(e, t) {
    ge(e, t);
    var n = V(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Fe(e, t.type, n) : t.hasOwnProperty("defaultValue") && Fe(e, t.type, V(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Qe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Fe(e, t, n) {
    (t !== "number" || ie(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var $e = Array.isArray;
  function Xe(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < n.length; s++) t["$" + n[s]] = !0;
      for (n = 0; n < e.length; n++) s = t.hasOwnProperty("$" + e[n].value), e[n].selected !== s && (e[n].selected = s), s && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + V(n), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === n) {
          e[s].selected = !0, r && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Tt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(l(91));
    return H({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ue(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(l(92));
        if ($e(n)) {
          if (1 < n.length) throw Error(l(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: V(n) };
  }
  function Ce(e, t) {
    var n = V(t.value), r = V(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function be(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ut(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ln(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ut(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var At, bt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, s) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, s);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (At = At || document.createElement("div"), At.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = At.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Vt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Wt = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, jr = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Wt).forEach(function(e) {
    jr.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Wt[t] = Wt[e];
    });
  });
  function oe(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Wt.hasOwnProperty(e) && Wt[e] ? ("" + t).trim() : t + "px";
  }
  function Jt(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, s = oe(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, s) : e[n] = s;
    }
  }
  var ae = H({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function ye(e, t) {
    if (t) {
      if (ae[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(l(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(l(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(l(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(l(62));
    }
  }
  function ke(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ae = null;
  function et(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Zt = null, ht = null, Ht = null;
  function Xn(e) {
    if (e = Gr(e)) {
      if (typeof Zt != "function") throw Error(l(280));
      var t = e.stateNode;
      t && (t = Ui(t), Zt(e.stateNode, e.type, t));
    }
  }
  function bn(e) {
    ht ? Ht ? Ht.push(e) : Ht = [e] : ht = e;
  }
  function Jn() {
    if (ht) {
      var e = ht, t = Ht;
      if (Ht = ht = null, Xn(e), t) for (e = 0; e < t.length; e++) Xn(t[e]);
    }
  }
  function Ko(e, t) {
    return e(t);
  }
  function Qo() {
  }
  var Os = !1;
  function Go(e, t, n) {
    if (Os) return e(t, n);
    Os = !0;
    try {
      return Ko(e, t, n);
    } finally {
      Os = !1, (ht !== null || Ht !== null) && (Qo(), Jn());
    }
  }
  function Tr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Ui(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(l(231, t, typeof n));
    return n;
  }
  var Ds = !1;
  if (p) try {
    var Cr = {};
    Object.defineProperty(Cr, "passive", { get: function() {
      Ds = !0;
    } }), window.addEventListener("test", Cr, Cr), window.removeEventListener("test", Cr, Cr);
  } catch {
    Ds = !1;
  }
  function ff(e, t, n, r, s, o, c, h, y) {
    var T = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, T);
    } catch (I) {
      this.onError(I);
    }
  }
  var Nr = !1, ki = null, wi = !1, Bs = null, df = { onError: function(e) {
    Nr = !0, ki = e;
  } };
  function hf(e, t, n, r, s, o, c, h, y) {
    Nr = !1, ki = null, ff.apply(df, arguments);
  }
  function pf(e, t, n, r, s, o, c, h, y) {
    if (hf.apply(this, arguments), Nr) {
      if (Nr) {
        var T = ki;
        Nr = !1, ki = null;
      } else throw Error(l(198));
      wi || (wi = !0, Bs = T);
    }
  }
  function Pn(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function qo(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Yo(e) {
    if (Pn(e) !== e) throw Error(l(188));
  }
  function mf(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Pn(e), t === null) throw Error(l(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var s = n.return;
      if (s === null) break;
      var o = s.alternate;
      if (o === null) {
        if (r = s.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (s.child === o.child) {
        for (o = s.child; o; ) {
          if (o === n) return Yo(s), e;
          if (o === r) return Yo(s), t;
          o = o.sibling;
        }
        throw Error(l(188));
      }
      if (n.return !== r.return) n = s, r = o;
      else {
        for (var c = !1, h = s.child; h; ) {
          if (h === n) {
            c = !0, n = s, r = o;
            break;
          }
          if (h === r) {
            c = !0, r = s, n = o;
            break;
          }
          h = h.sibling;
        }
        if (!c) {
          for (h = o.child; h; ) {
            if (h === n) {
              c = !0, n = o, r = s;
              break;
            }
            if (h === r) {
              c = !0, r = o, n = s;
              break;
            }
            h = h.sibling;
          }
          if (!c) throw Error(l(189));
        }
      }
      if (n.alternate !== r) throw Error(l(190));
    }
    if (n.tag !== 3) throw Error(l(188));
    return n.stateNode.current === n ? e : t;
  }
  function Xo(e) {
    return e = mf(e), e !== null ? bo(e) : null;
  }
  function bo(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = bo(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Jo = i.unstable_scheduleCallback, Zo = i.unstable_cancelCallback, vf = i.unstable_shouldYield, yf = i.unstable_requestPaint, Je = i.unstable_now, gf = i.unstable_getCurrentPriorityLevel, $s = i.unstable_ImmediatePriority, ea = i.unstable_UserBlockingPriority, xi = i.unstable_NormalPriority, kf = i.unstable_LowPriority, ta = i.unstable_IdlePriority, Si = null, Kt = null;
  function wf(e) {
    if (Kt && typeof Kt.onCommitFiberRoot == "function") try {
      Kt.onCommitFiberRoot(Si, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var zt = Math.clz32 ? Math.clz32 : Ef, xf = Math.log, Sf = Math.LN2;
  function Ef(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (xf(e) / Sf | 0) | 0;
  }
  var Ei = 64, _i = 4194304;
  function Mr(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function ji(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, s = e.suspendedLanes, o = e.pingedLanes, c = n & 268435455;
    if (c !== 0) {
      var h = c & ~s;
      h !== 0 ? r = Mr(h) : (o &= c, o !== 0 && (r = Mr(o)));
    } else c = n & ~s, c !== 0 ? r = Mr(c) : o !== 0 && (r = Mr(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & s) === 0 && (s = r & -r, o = t & -t, s >= o || s === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - zt(t), s = 1 << n, r |= e[n], t &= ~s;
    return r;
  }
  function _f(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function jf(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, s = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var c = 31 - zt(o), h = 1 << c, y = s[c];
      y === -1 ? ((h & n) === 0 || (h & r) !== 0) && (s[c] = _f(h, t)) : y <= t && (e.expiredLanes |= h), o &= ~h;
    }
  }
  function Us(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function na() {
    var e = Ei;
    return Ei <<= 1, (Ei & 4194240) === 0 && (Ei = 64), e;
  }
  function Vs(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Rr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - zt(t), e[t] = n;
  }
  function Tf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var s = 31 - zt(n), o = 1 << s;
      t[s] = 0, r[s] = -1, e[s] = -1, n &= ~o;
    }
  }
  function Ws(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - zt(n), s = 1 << r;
      s & t | e[r] & t && (e[r] |= t), n &= ~s;
    }
  }
  var Ne = 0;
  function ra(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ia, Hs, sa, la, oa, Ks = !1, Ti = [], fn = null, dn = null, hn = null, Lr = /* @__PURE__ */ new Map(), Pr = /* @__PURE__ */ new Map(), pn = [], Cf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function aa(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        fn = null;
        break;
      case "dragenter":
      case "dragleave":
        dn = null;
        break;
      case "mouseover":
      case "mouseout":
        hn = null;
        break;
      case "pointerover":
      case "pointerout":
        Lr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Pr.delete(t.pointerId);
    }
  }
  function Ar(e, t, n, r, s, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [s] }, t !== null && (t = Gr(t), t !== null && Hs(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function Nf(e, t, n, r, s) {
    switch (t) {
      case "focusin":
        return fn = Ar(fn, e, t, n, r, s), !0;
      case "dragenter":
        return dn = Ar(dn, e, t, n, r, s), !0;
      case "mouseover":
        return hn = Ar(hn, e, t, n, r, s), !0;
      case "pointerover":
        var o = s.pointerId;
        return Lr.set(o, Ar(Lr.get(o) || null, e, t, n, r, s)), !0;
      case "gotpointercapture":
        return o = s.pointerId, Pr.set(o, Ar(Pr.get(o) || null, e, t, n, r, s)), !0;
    }
    return !1;
  }
  function ua(e) {
    var t = An(e.target);
    if (t !== null) {
      var n = Pn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = qo(n), t !== null) {
            e.blockedOn = t, oa(e.priority, function() {
              sa(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ci(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Gs(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Ae = r, n.target.dispatchEvent(r), Ae = null;
      } else return t = Gr(n), t !== null && Hs(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function ca(e, t, n) {
    Ci(e) && n.delete(t);
  }
  function Mf() {
    Ks = !1, fn !== null && Ci(fn) && (fn = null), dn !== null && Ci(dn) && (dn = null), hn !== null && Ci(hn) && (hn = null), Lr.forEach(ca), Pr.forEach(ca);
  }
  function zr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ks || (Ks = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Mf)));
  }
  function Ir(e) {
    function t(s) {
      return zr(s, e);
    }
    if (0 < Ti.length) {
      zr(Ti[0], e);
      for (var n = 1; n < Ti.length; n++) {
        var r = Ti[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (fn !== null && zr(fn, e), dn !== null && zr(dn, e), hn !== null && zr(hn, e), Lr.forEach(t), Pr.forEach(t), n = 0; n < pn.length; n++) r = pn[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < pn.length && (n = pn[0], n.blockedOn === null); ) ua(n), n.blockedOn === null && pn.shift();
  }
  var Zn = Y.ReactCurrentBatchConfig, Ni = !0;
  function Rf(e, t, n, r) {
    var s = Ne, o = Zn.transition;
    Zn.transition = null;
    try {
      Ne = 1, Qs(e, t, n, r);
    } finally {
      Ne = s, Zn.transition = o;
    }
  }
  function Lf(e, t, n, r) {
    var s = Ne, o = Zn.transition;
    Zn.transition = null;
    try {
      Ne = 4, Qs(e, t, n, r);
    } finally {
      Ne = s, Zn.transition = o;
    }
  }
  function Qs(e, t, n, r) {
    if (Ni) {
      var s = Gs(e, t, n, r);
      if (s === null) cl(e, t, r, Mi, n), aa(e, r);
      else if (Nf(s, e, t, n, r)) r.stopPropagation();
      else if (aa(e, r), t & 4 && -1 < Cf.indexOf(e)) {
        for (; s !== null; ) {
          var o = Gr(s);
          if (o !== null && ia(o), o = Gs(e, t, n, r), o === null && cl(e, t, r, Mi, n), o === s) break;
          s = o;
        }
        s !== null && r.stopPropagation();
      } else cl(e, t, r, null, n);
    }
  }
  var Mi = null;
  function Gs(e, t, n, r) {
    if (Mi = null, e = et(r), e = An(e), e !== null) if (t = Pn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = qo(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Mi = e, null;
  }
  function fa(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (gf()) {
          case $s:
            return 1;
          case ea:
            return 4;
          case xi:
          case kf:
            return 16;
          case ta:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var mn = null, qs = null, Ri = null;
  function da() {
    if (Ri) return Ri;
    var e, t = qs, n = t.length, r, s = "value" in mn ? mn.value : mn.textContent, o = s.length;
    for (e = 0; e < n && t[e] === s[e]; e++) ;
    var c = n - e;
    for (r = 1; r <= c && t[n - r] === s[o - r]; r++) ;
    return Ri = s.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Li(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Pi() {
    return !0;
  }
  function ha() {
    return !1;
  }
  function St(e) {
    function t(n, r, s, o, c) {
      this._reactName = n, this._targetInst = s, this.type = r, this.nativeEvent = o, this.target = c, this.currentTarget = null;
      for (var h in e) e.hasOwnProperty(h) && (n = e[h], this[h] = n ? n(o) : o[h]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Pi : ha, this.isPropagationStopped = ha, this;
    }
    return H(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Pi);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Pi);
    }, persist: function() {
    }, isPersistent: Pi }), t;
  }
  var er = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ys = St(er), Fr = H({}, er, { view: 0, detail: 0 }), Pf = St(Fr), Xs, bs, Or, Ai = H({}, Fr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Zs, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Or && (Or && e.type === "mousemove" ? (Xs = e.screenX - Or.screenX, bs = e.screenY - Or.screenY) : bs = Xs = 0, Or = e), Xs);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : bs;
  } }), pa = St(Ai), Af = H({}, Ai, { dataTransfer: 0 }), zf = St(Af), If = H({}, Fr, { relatedTarget: 0 }), Js = St(If), Ff = H({}, er, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Of = St(Ff), Df = H({}, er, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Bf = St(Df), $f = H({}, er, { data: 0 }), ma = St($f), Uf = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Vf = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Wf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Hf(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wf[e]) ? !!t[e] : !1;
  }
  function Zs() {
    return Hf;
  }
  var Kf = H({}, Fr, { key: function(e) {
    if (e.key) {
      var t = Uf[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Li(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Vf[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Zs, charCode: function(e) {
    return e.type === "keypress" ? Li(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Li(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Qf = St(Kf), Gf = H({}, Ai, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), va = St(Gf), qf = H({}, Fr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Zs }), Yf = St(qf), Xf = H({}, er, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), bf = St(Xf), Jf = H({}, Ai, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Zf = St(Jf), ed = [9, 13, 27, 32], el = p && "CompositionEvent" in window, Dr = null;
  p && "documentMode" in document && (Dr = document.documentMode);
  var td = p && "TextEvent" in window && !Dr, ya = p && (!el || Dr && 8 < Dr && 11 >= Dr), ga = " ", ka = !1;
  function wa(e, t) {
    switch (e) {
      case "keyup":
        return ed.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function xa(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var tr = !1;
  function nd(e, t) {
    switch (e) {
      case "compositionend":
        return xa(t);
      case "keypress":
        return t.which !== 32 ? null : (ka = !0, ga);
      case "textInput":
        return e = t.data, e === ga && ka ? null : e;
      default:
        return null;
    }
  }
  function rd(e, t) {
    if (tr) return e === "compositionend" || !el && wa(e, t) ? (e = da(), Ri = qs = mn = null, tr = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ya && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var id = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Sa(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!id[e.type] : t === "textarea";
  }
  function Ea(e, t, n, r) {
    bn(r), t = Di(t, "onChange"), 0 < t.length && (n = new Ys("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Br = null, $r = null;
  function sd(e) {
    Ua(e, 0);
  }
  function zi(e) {
    var t = lr(e);
    if (te(t)) return e;
  }
  function ld(e, t) {
    if (e === "change") return t;
  }
  var _a = !1;
  if (p) {
    var tl;
    if (p) {
      var nl = "oninput" in document;
      if (!nl) {
        var ja = document.createElement("div");
        ja.setAttribute("oninput", "return;"), nl = typeof ja.oninput == "function";
      }
      tl = nl;
    } else tl = !1;
    _a = tl && (!document.documentMode || 9 < document.documentMode);
  }
  function Ta() {
    Br && (Br.detachEvent("onpropertychange", Ca), $r = Br = null);
  }
  function Ca(e) {
    if (e.propertyName === "value" && zi($r)) {
      var t = [];
      Ea(t, $r, e, et(e)), Go(sd, t);
    }
  }
  function od(e, t, n) {
    e === "focusin" ? (Ta(), Br = t, $r = n, Br.attachEvent("onpropertychange", Ca)) : e === "focusout" && Ta();
  }
  function ad(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return zi($r);
  }
  function ud(e, t) {
    if (e === "click") return zi(t);
  }
  function cd(e, t) {
    if (e === "input" || e === "change") return zi(t);
  }
  function fd(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var It = typeof Object.is == "function" ? Object.is : fd;
  function Ur(e, t) {
    if (It(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var s = n[r];
      if (!g.call(t, s) || !It(e[s], t[s])) return !1;
    }
    return !0;
  }
  function Na(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ma(e, t) {
    var n = Na(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Na(n);
    }
  }
  function Ra(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ra(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function La() {
    for (var e = window, t = ie(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ie(e.document);
    }
    return t;
  }
  function rl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function dd(e) {
    var t = La(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ra(n.ownerDocument.documentElement, n)) {
      if (r !== null && rl(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var s = n.textContent.length, o = Math.min(r.start, s);
          r = r.end === void 0 ? o : Math.min(r.end, s), !e.extend && o > r && (s = r, r = o, o = s), s = Ma(n, o);
          var c = Ma(
            n,
            r
          );
          s && c && (e.rangeCount !== 1 || e.anchorNode !== s.node || e.anchorOffset !== s.offset || e.focusNode !== c.node || e.focusOffset !== c.offset) && (t = t.createRange(), t.setStart(s.node, s.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(c.node, c.offset)) : (t.setEnd(c.node, c.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var hd = p && "documentMode" in document && 11 >= document.documentMode, nr = null, il = null, Vr = null, sl = !1;
  function Pa(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    sl || nr == null || nr !== ie(r) || (r = nr, "selectionStart" in r && rl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Vr && Ur(Vr, r) || (Vr = r, r = Di(il, "onSelect"), 0 < r.length && (t = new Ys("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = nr)));
  }
  function Ii(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var rr = { animationend: Ii("Animation", "AnimationEnd"), animationiteration: Ii("Animation", "AnimationIteration"), animationstart: Ii("Animation", "AnimationStart"), transitionend: Ii("Transition", "TransitionEnd") }, ll = {}, Aa = {};
  p && (Aa = document.createElement("div").style, "AnimationEvent" in window || (delete rr.animationend.animation, delete rr.animationiteration.animation, delete rr.animationstart.animation), "TransitionEvent" in window || delete rr.transitionend.transition);
  function Fi(e) {
    if (ll[e]) return ll[e];
    if (!rr[e]) return e;
    var t = rr[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Aa) return ll[e] = t[n];
    return e;
  }
  var za = Fi("animationend"), Ia = Fi("animationiteration"), Fa = Fi("animationstart"), Oa = Fi("transitionend"), Da = /* @__PURE__ */ new Map(), Ba = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function vn(e, t) {
    Da.set(e, t), d(t, [e]);
  }
  for (var ol = 0; ol < Ba.length; ol++) {
    var al = Ba[ol], pd = al.toLowerCase(), md = al[0].toUpperCase() + al.slice(1);
    vn(pd, "on" + md);
  }
  vn(za, "onAnimationEnd"), vn(Ia, "onAnimationIteration"), vn(Fa, "onAnimationStart"), vn("dblclick", "onDoubleClick"), vn("focusin", "onFocus"), vn("focusout", "onBlur"), vn(Oa, "onTransitionEnd"), v("onMouseEnter", ["mouseout", "mouseover"]), v("onMouseLeave", ["mouseout", "mouseover"]), v("onPointerEnter", ["pointerout", "pointerover"]), v("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Wr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vd = new Set("cancel close invalid load scroll toggle".split(" ").concat(Wr));
  function $a(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, pf(r, t, void 0, e), e.currentTarget = null;
  }
  function Ua(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], s = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var c = r.length - 1; 0 <= c; c--) {
          var h = r[c], y = h.instance, T = h.currentTarget;
          if (h = h.listener, y !== o && s.isPropagationStopped()) break e;
          $a(s, h, T), o = y;
        }
        else for (c = 0; c < r.length; c++) {
          if (h = r[c], y = h.instance, T = h.currentTarget, h = h.listener, y !== o && s.isPropagationStopped()) break e;
          $a(s, h, T), o = y;
        }
      }
    }
    if (wi) throw e = Bs, wi = !1, Bs = null, e;
  }
  function ze(e, t) {
    var n = t[vl];
    n === void 0 && (n = t[vl] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Va(t, e, 2, !1), n.add(r));
  }
  function ul(e, t, n) {
    var r = 0;
    t && (r |= 4), Va(n, e, r, t);
  }
  var Oi = "_reactListening" + Math.random().toString(36).slice(2);
  function Hr(e) {
    if (!e[Oi]) {
      e[Oi] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (vd.has(n) || ul(n, !1, e), ul(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Oi] || (t[Oi] = !0, ul("selectionchange", !1, t));
    }
  }
  function Va(e, t, n, r) {
    switch (fa(t)) {
      case 1:
        var s = Rf;
        break;
      case 4:
        s = Lf;
        break;
      default:
        s = Qs;
    }
    n = s.bind(null, t, n, e), s = void 0, !Ds || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), r ? s !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: s }) : e.addEventListener(t, n, !0) : s !== void 0 ? e.addEventListener(t, n, { passive: s }) : e.addEventListener(t, n, !1);
  }
  function cl(e, t, n, r, s) {
    var o = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var c = r.tag;
      if (c === 3 || c === 4) {
        var h = r.stateNode.containerInfo;
        if (h === s || h.nodeType === 8 && h.parentNode === s) break;
        if (c === 4) for (c = r.return; c !== null; ) {
          var y = c.tag;
          if ((y === 3 || y === 4) && (y = c.stateNode.containerInfo, y === s || y.nodeType === 8 && y.parentNode === s)) return;
          c = c.return;
        }
        for (; h !== null; ) {
          if (c = An(h), c === null) return;
          if (y = c.tag, y === 5 || y === 6) {
            r = o = c;
            continue e;
          }
          h = h.parentNode;
        }
      }
      r = r.return;
    }
    Go(function() {
      var T = o, I = et(n), F = [];
      e: {
        var z = Da.get(e);
        if (z !== void 0) {
          var Q = Ys, X = e;
          switch (e) {
            case "keypress":
              if (Li(n) === 0) break e;
            case "keydown":
            case "keyup":
              Q = Qf;
              break;
            case "focusin":
              X = "focus", Q = Js;
              break;
            case "focusout":
              X = "blur", Q = Js;
              break;
            case "beforeblur":
            case "afterblur":
              Q = Js;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              Q = pa;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              Q = zf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              Q = Yf;
              break;
            case za:
            case Ia:
            case Fa:
              Q = Of;
              break;
            case Oa:
              Q = bf;
              break;
            case "scroll":
              Q = Pf;
              break;
            case "wheel":
              Q = Zf;
              break;
            case "copy":
            case "cut":
            case "paste":
              Q = Bf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              Q = va;
          }
          var b = (t & 4) !== 0, Ze = !b && e === "scroll", E = b ? z !== null ? z + "Capture" : null : z;
          b = [];
          for (var k = T, _; k !== null; ) {
            _ = k;
            var B = _.stateNode;
            if (_.tag === 5 && B !== null && (_ = B, E !== null && (B = Tr(k, E), B != null && b.push(Kr(k, B, _)))), Ze) break;
            k = k.return;
          }
          0 < b.length && (z = new Q(z, X, null, n, I), F.push({ event: z, listeners: b }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (z = e === "mouseover" || e === "pointerover", Q = e === "mouseout" || e === "pointerout", z && n !== Ae && (X = n.relatedTarget || n.fromElement) && (An(X) || X[en])) break e;
          if ((Q || z) && (z = I.window === I ? I : (z = I.ownerDocument) ? z.defaultView || z.parentWindow : window, Q ? (X = n.relatedTarget || n.toElement, Q = T, X = X ? An(X) : null, X !== null && (Ze = Pn(X), X !== Ze || X.tag !== 5 && X.tag !== 6) && (X = null)) : (Q = null, X = T), Q !== X)) {
            if (b = pa, B = "onMouseLeave", E = "onMouseEnter", k = "mouse", (e === "pointerout" || e === "pointerover") && (b = va, B = "onPointerLeave", E = "onPointerEnter", k = "pointer"), Ze = Q == null ? z : lr(Q), _ = X == null ? z : lr(X), z = new b(B, k + "leave", Q, n, I), z.target = Ze, z.relatedTarget = _, B = null, An(I) === T && (b = new b(E, k + "enter", X, n, I), b.target = _, b.relatedTarget = Ze, B = b), Ze = B, Q && X) t: {
              for (b = Q, E = X, k = 0, _ = b; _; _ = ir(_)) k++;
              for (_ = 0, B = E; B; B = ir(B)) _++;
              for (; 0 < k - _; ) b = ir(b), k--;
              for (; 0 < _ - k; ) E = ir(E), _--;
              for (; k--; ) {
                if (b === E || E !== null && b === E.alternate) break t;
                b = ir(b), E = ir(E);
              }
              b = null;
            }
            else b = null;
            Q !== null && Wa(F, z, Q, b, !1), X !== null && Ze !== null && Wa(F, Ze, X, b, !0);
          }
        }
        e: {
          if (z = T ? lr(T) : window, Q = z.nodeName && z.nodeName.toLowerCase(), Q === "select" || Q === "input" && z.type === "file") var Z = ld;
          else if (Sa(z)) if (_a) Z = cd;
          else {
            Z = ad;
            var se = od;
          }
          else (Q = z.nodeName) && Q.toLowerCase() === "input" && (z.type === "checkbox" || z.type === "radio") && (Z = ud);
          if (Z && (Z = Z(e, T))) {
            Ea(F, Z, n, I);
            break e;
          }
          se && se(e, z, T), e === "focusout" && (se = z._wrapperState) && se.controlled && z.type === "number" && Fe(z, "number", z.value);
        }
        switch (se = T ? lr(T) : window, e) {
          case "focusin":
            (Sa(se) || se.contentEditable === "true") && (nr = se, il = T, Vr = null);
            break;
          case "focusout":
            Vr = il = nr = null;
            break;
          case "mousedown":
            sl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            sl = !1, Pa(F, n, I);
            break;
          case "selectionchange":
            if (hd) break;
          case "keydown":
          case "keyup":
            Pa(F, n, I);
        }
        var le;
        if (el) e: {
          switch (e) {
            case "compositionstart":
              var fe = "onCompositionStart";
              break e;
            case "compositionend":
              fe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              fe = "onCompositionUpdate";
              break e;
          }
          fe = void 0;
        }
        else tr ? wa(e, n) && (fe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (fe = "onCompositionStart");
        fe && (ya && n.locale !== "ko" && (tr || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && tr && (le = da()) : (mn = I, qs = "value" in mn ? mn.value : mn.textContent, tr = !0)), se = Di(T, fe), 0 < se.length && (fe = new ma(fe, e, null, n, I), F.push({ event: fe, listeners: se }), le ? fe.data = le : (le = xa(n), le !== null && (fe.data = le)))), (le = td ? nd(e, n) : rd(e, n)) && (T = Di(T, "onBeforeInput"), 0 < T.length && (I = new ma("onBeforeInput", "beforeinput", null, n, I), F.push({ event: I, listeners: T }), I.data = le));
      }
      Ua(F, t);
    });
  }
  function Kr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Di(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var s = e, o = s.stateNode;
      s.tag === 5 && o !== null && (s = o, o = Tr(e, n), o != null && r.unshift(Kr(e, o, s)), o = Tr(e, t), o != null && r.push(Kr(e, o, s))), e = e.return;
    }
    return r;
  }
  function ir(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Wa(e, t, n, r, s) {
    for (var o = t._reactName, c = []; n !== null && n !== r; ) {
      var h = n, y = h.alternate, T = h.stateNode;
      if (y !== null && y === r) break;
      h.tag === 5 && T !== null && (h = T, s ? (y = Tr(n, o), y != null && c.unshift(Kr(n, y, h))) : s || (y = Tr(n, o), y != null && c.push(Kr(n, y, h)))), n = n.return;
    }
    c.length !== 0 && e.push({ event: t, listeners: c });
  }
  var yd = /\r\n?/g, gd = /\u0000|\uFFFD/g;
  function Ha(e) {
    return (typeof e == "string" ? e : "" + e).replace(yd, `
`).replace(gd, "");
  }
  function Bi(e, t, n) {
    if (t = Ha(t), Ha(e) !== t && n) throw Error(l(425));
  }
  function $i() {
  }
  var fl = null, dl = null;
  function hl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var pl = typeof setTimeout == "function" ? setTimeout : void 0, kd = typeof clearTimeout == "function" ? clearTimeout : void 0, Ka = typeof Promise == "function" ? Promise : void 0, wd = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ka < "u" ? function(e) {
    return Ka.resolve(null).then(e).catch(xd);
  } : pl;
  function xd(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ml(e, t) {
    var n = t, r = 0;
    do {
      var s = n.nextSibling;
      if (e.removeChild(n), s && s.nodeType === 8) if (n = s.data, n === "/$") {
        if (r === 0) {
          e.removeChild(s), Ir(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = s;
    } while (n);
    Ir(t);
  }
  function yn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Qa(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var sr = Math.random().toString(36).slice(2), Qt = "__reactFiber$" + sr, Qr = "__reactProps$" + sr, en = "__reactContainer$" + sr, vl = "__reactEvents$" + sr, Sd = "__reactListeners$" + sr, Ed = "__reactHandles$" + sr;
  function An(e) {
    var t = e[Qt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[en] || n[Qt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Qa(e); e !== null; ) {
          if (n = e[Qt]) return n;
          e = Qa(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Gr(e) {
    return e = e[Qt] || e[en], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function lr(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(l(33));
  }
  function Ui(e) {
    return e[Qr] || null;
  }
  var yl = [], or = -1;
  function gn(e) {
    return { current: e };
  }
  function Ie(e) {
    0 > or || (e.current = yl[or], yl[or] = null, or--);
  }
  function Pe(e, t) {
    or++, yl[or] = e.current, e.current = t;
  }
  var kn = {}, ut = gn(kn), vt = gn(!1), zn = kn;
  function ar(e, t) {
    var n = e.type.contextTypes;
    if (!n) return kn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var s = {}, o;
    for (o in n) s[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = s), s;
  }
  function yt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Vi() {
    Ie(vt), Ie(ut);
  }
  function Ga(e, t, n) {
    if (ut.current !== kn) throw Error(l(168));
    Pe(ut, t), Pe(vt, n);
  }
  function qa(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var s in r) if (!(s in t)) throw Error(l(108, D(e) || "Unknown", s));
    return H({}, n, r);
  }
  function Wi(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || kn, zn = ut.current, Pe(ut, e), Pe(vt, vt.current), !0;
  }
  function Ya(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(l(169));
    n ? (e = qa(e, t, zn), r.__reactInternalMemoizedMergedChildContext = e, Ie(vt), Ie(ut), Pe(ut, e)) : Ie(vt), Pe(vt, n);
  }
  var tn = null, Hi = !1, gl = !1;
  function Xa(e) {
    tn === null ? tn = [e] : tn.push(e);
  }
  function _d(e) {
    Hi = !0, Xa(e);
  }
  function wn() {
    if (!gl && tn !== null) {
      gl = !0;
      var e = 0, t = Ne;
      try {
        var n = tn;
        for (Ne = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        tn = null, Hi = !1;
      } catch (s) {
        throw tn !== null && (tn = tn.slice(e + 1)), Jo($s, wn), s;
      } finally {
        Ne = t, gl = !1;
      }
    }
    return null;
  }
  var ur = [], cr = 0, Ki = null, Qi = 0, Ct = [], Nt = 0, In = null, nn = 1, rn = "";
  function Fn(e, t) {
    ur[cr++] = Qi, ur[cr++] = Ki, Ki = e, Qi = t;
  }
  function ba(e, t, n) {
    Ct[Nt++] = nn, Ct[Nt++] = rn, Ct[Nt++] = In, In = e;
    var r = nn;
    e = rn;
    var s = 32 - zt(r) - 1;
    r &= ~(1 << s), n += 1;
    var o = 32 - zt(t) + s;
    if (30 < o) {
      var c = s - s % 5;
      o = (r & (1 << c) - 1).toString(32), r >>= c, s -= c, nn = 1 << 32 - zt(t) + s | n << s | r, rn = o + e;
    } else nn = 1 << o | n << s | r, rn = e;
  }
  function kl(e) {
    e.return !== null && (Fn(e, 1), ba(e, 1, 0));
  }
  function wl(e) {
    for (; e === Ki; ) Ki = ur[--cr], ur[cr] = null, Qi = ur[--cr], ur[cr] = null;
    for (; e === In; ) In = Ct[--Nt], Ct[Nt] = null, rn = Ct[--Nt], Ct[Nt] = null, nn = Ct[--Nt], Ct[Nt] = null;
  }
  var Et = null, _t = null, Oe = !1, Ft = null;
  function Ja(e, t) {
    var n = Pt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Za(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = yn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Et = e, _t = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = In !== null ? { id: nn, overflow: rn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Pt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Et = e, _t = null, !0) : !1;
      default:
        return !1;
    }
  }
  function xl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Sl(e) {
    if (Oe) {
      var t = _t;
      if (t) {
        var n = t;
        if (!Za(e, t)) {
          if (xl(e)) throw Error(l(418));
          t = yn(n.nextSibling);
          var r = Et;
          t && Za(e, t) ? Ja(r, n) : (e.flags = e.flags & -4097 | 2, Oe = !1, Et = e);
        }
      } else {
        if (xl(e)) throw Error(l(418));
        e.flags = e.flags & -4097 | 2, Oe = !1, Et = e;
      }
    }
  }
  function eu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Et = e;
  }
  function Gi(e) {
    if (e !== Et) return !1;
    if (!Oe) return eu(e), Oe = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !hl(e.type, e.memoizedProps)), t && (t = _t)) {
      if (xl(e)) throw tu(), Error(l(418));
      for (; t; ) Ja(e, t), t = yn(t.nextSibling);
    }
    if (eu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                _t = yn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        _t = null;
      }
    } else _t = Et ? yn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function tu() {
    for (var e = _t; e; ) e = yn(e.nextSibling);
  }
  function fr() {
    _t = Et = null, Oe = !1;
  }
  function El(e) {
    Ft === null ? Ft = [e] : Ft.push(e);
  }
  var jd = Y.ReactCurrentBatchConfig;
  function qr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(l(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(l(147, e));
        var s = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(c) {
          var h = s.refs;
          c === null ? delete h[o] : h[o] = c;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(l(284));
      if (!n._owner) throw Error(l(290, e));
    }
    return e;
  }
  function qi(e, t) {
    throw e = Object.prototype.toString.call(t), Error(l(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function nu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ru(e) {
    function t(E, k) {
      if (e) {
        var _ = E.deletions;
        _ === null ? (E.deletions = [k], E.flags |= 16) : _.push(k);
      }
    }
    function n(E, k) {
      if (!e) return null;
      for (; k !== null; ) t(E, k), k = k.sibling;
      return null;
    }
    function r(E, k) {
      for (E = /* @__PURE__ */ new Map(); k !== null; ) k.key !== null ? E.set(k.key, k) : E.set(k.index, k), k = k.sibling;
      return E;
    }
    function s(E, k) {
      return E = Nn(E, k), E.index = 0, E.sibling = null, E;
    }
    function o(E, k, _) {
      return E.index = _, e ? (_ = E.alternate, _ !== null ? (_ = _.index, _ < k ? (E.flags |= 2, k) : _) : (E.flags |= 2, k)) : (E.flags |= 1048576, k);
    }
    function c(E) {
      return e && E.alternate === null && (E.flags |= 2), E;
    }
    function h(E, k, _, B) {
      return k === null || k.tag !== 6 ? (k = mo(_, E.mode, B), k.return = E, k) : (k = s(k, _), k.return = E, k);
    }
    function y(E, k, _, B) {
      var Z = _.type;
      return Z === re ? I(E, k, _.props.children, B, _.key) : k !== null && (k.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Le && nu(Z) === k.type) ? (B = s(k, _.props), B.ref = qr(E, k, _), B.return = E, B) : (B = gs(_.type, _.key, _.props, null, E.mode, B), B.ref = qr(E, k, _), B.return = E, B);
    }
    function T(E, k, _, B) {
      return k === null || k.tag !== 4 || k.stateNode.containerInfo !== _.containerInfo || k.stateNode.implementation !== _.implementation ? (k = vo(_, E.mode, B), k.return = E, k) : (k = s(k, _.children || []), k.return = E, k);
    }
    function I(E, k, _, B, Z) {
      return k === null || k.tag !== 7 ? (k = Hn(_, E.mode, B, Z), k.return = E, k) : (k = s(k, _), k.return = E, k);
    }
    function F(E, k, _) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return k = mo("" + k, E.mode, _), k.return = E, k;
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case G:
            return _ = gs(k.type, k.key, k.props, null, E.mode, _), _.ref = qr(E, null, k), _.return = E, _;
          case K:
            return k = vo(k, E.mode, _), k.return = E, k;
          case Le:
            var B = k._init;
            return F(E, B(k._payload), _);
        }
        if ($e(k) || ee(k)) return k = Hn(k, E.mode, _, null), k.return = E, k;
        qi(E, k);
      }
      return null;
    }
    function z(E, k, _, B) {
      var Z = k !== null ? k.key : null;
      if (typeof _ == "string" && _ !== "" || typeof _ == "number") return Z !== null ? null : h(E, k, "" + _, B);
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case G:
            return _.key === Z ? y(E, k, _, B) : null;
          case K:
            return _.key === Z ? T(E, k, _, B) : null;
          case Le:
            return Z = _._init, z(
              E,
              k,
              Z(_._payload),
              B
            );
        }
        if ($e(_) || ee(_)) return Z !== null ? null : I(E, k, _, B, null);
        qi(E, _);
      }
      return null;
    }
    function Q(E, k, _, B, Z) {
      if (typeof B == "string" && B !== "" || typeof B == "number") return E = E.get(_) || null, h(k, E, "" + B, Z);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case G:
            return E = E.get(B.key === null ? _ : B.key) || null, y(k, E, B, Z);
          case K:
            return E = E.get(B.key === null ? _ : B.key) || null, T(k, E, B, Z);
          case Le:
            var se = B._init;
            return Q(E, k, _, se(B._payload), Z);
        }
        if ($e(B) || ee(B)) return E = E.get(_) || null, I(k, E, B, Z, null);
        qi(k, B);
      }
      return null;
    }
    function X(E, k, _, B) {
      for (var Z = null, se = null, le = k, fe = k = 0, lt = null; le !== null && fe < _.length; fe++) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var _e = z(E, le, _[fe], B);
        if (_e === null) {
          le === null && (le = lt);
          break;
        }
        e && le && _e.alternate === null && t(E, le), k = o(_e, k, fe), se === null ? Z = _e : se.sibling = _e, se = _e, le = lt;
      }
      if (fe === _.length) return n(E, le), Oe && Fn(E, fe), Z;
      if (le === null) {
        for (; fe < _.length; fe++) le = F(E, _[fe], B), le !== null && (k = o(le, k, fe), se === null ? Z = le : se.sibling = le, se = le);
        return Oe && Fn(E, fe), Z;
      }
      for (le = r(E, le); fe < _.length; fe++) lt = Q(le, E, fe, _[fe], B), lt !== null && (e && lt.alternate !== null && le.delete(lt.key === null ? fe : lt.key), k = o(lt, k, fe), se === null ? Z = lt : se.sibling = lt, se = lt);
      return e && le.forEach(function(Mn) {
        return t(E, Mn);
      }), Oe && Fn(E, fe), Z;
    }
    function b(E, k, _, B) {
      var Z = ee(_);
      if (typeof Z != "function") throw Error(l(150));
      if (_ = Z.call(_), _ == null) throw Error(l(151));
      for (var se = Z = null, le = k, fe = k = 0, lt = null, _e = _.next(); le !== null && !_e.done; fe++, _e = _.next()) {
        le.index > fe ? (lt = le, le = null) : lt = le.sibling;
        var Mn = z(E, le, _e.value, B);
        if (Mn === null) {
          le === null && (le = lt);
          break;
        }
        e && le && Mn.alternate === null && t(E, le), k = o(Mn, k, fe), se === null ? Z = Mn : se.sibling = Mn, se = Mn, le = lt;
      }
      if (_e.done) return n(
        E,
        le
      ), Oe && Fn(E, fe), Z;
      if (le === null) {
        for (; !_e.done; fe++, _e = _.next()) _e = F(E, _e.value, B), _e !== null && (k = o(_e, k, fe), se === null ? Z = _e : se.sibling = _e, se = _e);
        return Oe && Fn(E, fe), Z;
      }
      for (le = r(E, le); !_e.done; fe++, _e = _.next()) _e = Q(le, E, fe, _e.value, B), _e !== null && (e && _e.alternate !== null && le.delete(_e.key === null ? fe : _e.key), k = o(_e, k, fe), se === null ? Z = _e : se.sibling = _e, se = _e);
      return e && le.forEach(function(ih) {
        return t(E, ih);
      }), Oe && Fn(E, fe), Z;
    }
    function Ze(E, k, _, B) {
      if (typeof _ == "object" && _ !== null && _.type === re && _.key === null && (_ = _.props.children), typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case G:
            e: {
              for (var Z = _.key, se = k; se !== null; ) {
                if (se.key === Z) {
                  if (Z = _.type, Z === re) {
                    if (se.tag === 7) {
                      n(E, se.sibling), k = s(se, _.props.children), k.return = E, E = k;
                      break e;
                    }
                  } else if (se.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Le && nu(Z) === se.type) {
                    n(E, se.sibling), k = s(se, _.props), k.ref = qr(E, se, _), k.return = E, E = k;
                    break e;
                  }
                  n(E, se);
                  break;
                } else t(E, se);
                se = se.sibling;
              }
              _.type === re ? (k = Hn(_.props.children, E.mode, B, _.key), k.return = E, E = k) : (B = gs(_.type, _.key, _.props, null, E.mode, B), B.ref = qr(E, k, _), B.return = E, E = B);
            }
            return c(E);
          case K:
            e: {
              for (se = _.key; k !== null; ) {
                if (k.key === se) if (k.tag === 4 && k.stateNode.containerInfo === _.containerInfo && k.stateNode.implementation === _.implementation) {
                  n(E, k.sibling), k = s(k, _.children || []), k.return = E, E = k;
                  break e;
                } else {
                  n(E, k);
                  break;
                }
                else t(E, k);
                k = k.sibling;
              }
              k = vo(_, E.mode, B), k.return = E, E = k;
            }
            return c(E);
          case Le:
            return se = _._init, Ze(E, k, se(_._payload), B);
        }
        if ($e(_)) return X(E, k, _, B);
        if (ee(_)) return b(E, k, _, B);
        qi(E, _);
      }
      return typeof _ == "string" && _ !== "" || typeof _ == "number" ? (_ = "" + _, k !== null && k.tag === 6 ? (n(E, k.sibling), k = s(k, _), k.return = E, E = k) : (n(E, k), k = mo(_, E.mode, B), k.return = E, E = k), c(E)) : n(E, k);
    }
    return Ze;
  }
  var dr = ru(!0), iu = ru(!1), Yi = gn(null), Xi = null, hr = null, _l = null;
  function jl() {
    _l = hr = Xi = null;
  }
  function Tl(e) {
    var t = Yi.current;
    Ie(Yi), e._currentValue = t;
  }
  function Cl(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function pr(e, t) {
    Xi = e, _l = hr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (gt = !0), e.firstContext = null);
  }
  function Mt(e) {
    var t = e._currentValue;
    if (_l !== e) if (e = { context: e, memoizedValue: t, next: null }, hr === null) {
      if (Xi === null) throw Error(l(308));
      hr = e, Xi.dependencies = { lanes: 0, firstContext: e };
    } else hr = hr.next = e;
    return t;
  }
  var On = null;
  function Nl(e) {
    On === null ? On = [e] : On.push(e);
  }
  function su(e, t, n, r) {
    var s = t.interleaved;
    return s === null ? (n.next = n, Nl(t)) : (n.next = s.next, s.next = n), t.interleaved = n, sn(e, r);
  }
  function sn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var xn = !1;
  function Ml(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function lu(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function ln(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Sn(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (Se & 2) !== 0) {
      var s = r.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), r.pending = t, sn(e, n);
    }
    return s = r.interleaved, s === null ? (t.next = t, Nl(r)) : (t.next = s.next, s.next = t), r.interleaved = t, sn(e, n);
  }
  function bi(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ws(e, n);
    }
  }
  function ou(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var s = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? s = o = c : o = o.next = c, n = n.next;
        } while (n !== null);
        o === null ? s = o = t : o = o.next = t;
      } else s = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: s, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Ji(e, t, n, r) {
    var s = e.updateQueue;
    xn = !1;
    var o = s.firstBaseUpdate, c = s.lastBaseUpdate, h = s.shared.pending;
    if (h !== null) {
      s.shared.pending = null;
      var y = h, T = y.next;
      y.next = null, c === null ? o = T : c.next = T, c = y;
      var I = e.alternate;
      I !== null && (I = I.updateQueue, h = I.lastBaseUpdate, h !== c && (h === null ? I.firstBaseUpdate = T : h.next = T, I.lastBaseUpdate = y));
    }
    if (o !== null) {
      var F = s.baseState;
      c = 0, I = T = y = null, h = o;
      do {
        var z = h.lane, Q = h.eventTime;
        if ((r & z) === z) {
          I !== null && (I = I.next = {
            eventTime: Q,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          e: {
            var X = e, b = h;
            switch (z = t, Q = n, b.tag) {
              case 1:
                if (X = b.payload, typeof X == "function") {
                  F = X.call(Q, F, z);
                  break e;
                }
                F = X;
                break e;
              case 3:
                X.flags = X.flags & -65537 | 128;
              case 0:
                if (X = b.payload, z = typeof X == "function" ? X.call(Q, F, z) : X, z == null) break e;
                F = H({}, F, z);
                break e;
              case 2:
                xn = !0;
            }
          }
          h.callback !== null && h.lane !== 0 && (e.flags |= 64, z = s.effects, z === null ? s.effects = [h] : z.push(h));
        } else Q = { eventTime: Q, lane: z, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, I === null ? (T = I = Q, y = F) : I = I.next = Q, c |= z;
        if (h = h.next, h === null) {
          if (h = s.shared.pending, h === null) break;
          z = h, h = z.next, z.next = null, s.lastBaseUpdate = z, s.shared.pending = null;
        }
      } while (!0);
      if (I === null && (y = F), s.baseState = y, s.firstBaseUpdate = T, s.lastBaseUpdate = I, t = s.shared.interleaved, t !== null) {
        s = t;
        do
          c |= s.lane, s = s.next;
        while (s !== t);
      } else o === null && (s.shared.lanes = 0);
      $n |= c, e.lanes = c, e.memoizedState = F;
    }
  }
  function au(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], s = r.callback;
      if (s !== null) {
        if (r.callback = null, r = n, typeof s != "function") throw Error(l(191, s));
        s.call(r);
      }
    }
  }
  var Yr = {}, Gt = gn(Yr), Xr = gn(Yr), br = gn(Yr);
  function Dn(e) {
    if (e === Yr) throw Error(l(174));
    return e;
  }
  function Rl(e, t) {
    switch (Pe(br, t), Pe(Xr, e), Pe(Gt, Yr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ln(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ln(t, e);
    }
    Ie(Gt), Pe(Gt, t);
  }
  function mr() {
    Ie(Gt), Ie(Xr), Ie(br);
  }
  function uu(e) {
    Dn(br.current);
    var t = Dn(Gt.current), n = Ln(t, e.type);
    t !== n && (Pe(Xr, e), Pe(Gt, n));
  }
  function Ll(e) {
    Xr.current === e && (Ie(Gt), Ie(Xr));
  }
  var Ve = gn(0);
  function Zi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Pl = [];
  function Al() {
    for (var e = 0; e < Pl.length; e++) Pl[e]._workInProgressVersionPrimary = null;
    Pl.length = 0;
  }
  var es = Y.ReactCurrentDispatcher, zl = Y.ReactCurrentBatchConfig, Bn = 0, We = null, nt = null, it = null, ts = !1, Jr = !1, Zr = 0, Td = 0;
  function ct() {
    throw Error(l(321));
  }
  function Il(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!It(e[n], t[n])) return !1;
    return !0;
  }
  function Fl(e, t, n, r, s, o) {
    if (Bn = o, We = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, es.current = e === null || e.memoizedState === null ? Rd : Ld, e = n(r, s), Jr) {
      o = 0;
      do {
        if (Jr = !1, Zr = 0, 25 <= o) throw Error(l(301));
        o += 1, it = nt = null, t.updateQueue = null, es.current = Pd, e = n(r, s);
      } while (Jr);
    }
    if (es.current = is, t = nt !== null && nt.next !== null, Bn = 0, it = nt = We = null, ts = !1, t) throw Error(l(300));
    return e;
  }
  function Ol() {
    var e = Zr !== 0;
    return Zr = 0, e;
  }
  function qt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return it === null ? We.memoizedState = it = e : it = it.next = e, it;
  }
  function Rt() {
    if (nt === null) {
      var e = We.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = nt.next;
    var t = it === null ? We.memoizedState : it.next;
    if (t !== null) it = t, nt = e;
    else {
      if (e === null) throw Error(l(310));
      nt = e, e = { memoizedState: nt.memoizedState, baseState: nt.baseState, baseQueue: nt.baseQueue, queue: nt.queue, next: null }, it === null ? We.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function ei(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Dl(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = nt, s = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (s !== null) {
        var c = s.next;
        s.next = o.next, o.next = c;
      }
      r.baseQueue = s = o, n.pending = null;
    }
    if (s !== null) {
      o = s.next, r = r.baseState;
      var h = c = null, y = null, T = o;
      do {
        var I = T.lane;
        if ((Bn & I) === I) y !== null && (y = y.next = { lane: 0, action: T.action, hasEagerState: T.hasEagerState, eagerState: T.eagerState, next: null }), r = T.hasEagerState ? T.eagerState : e(r, T.action);
        else {
          var F = {
            lane: I,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null
          };
          y === null ? (h = y = F, c = r) : y = y.next = F, We.lanes |= I, $n |= I;
        }
        T = T.next;
      } while (T !== null && T !== o);
      y === null ? c = r : y.next = h, It(r, t.memoizedState) || (gt = !0), t.memoizedState = r, t.baseState = c, t.baseQueue = y, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      s = e;
      do
        o = s.lane, We.lanes |= o, $n |= o, s = s.next;
      while (s !== e);
    } else s === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Bl(e) {
    var t = Rt(), n = t.queue;
    if (n === null) throw Error(l(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, s = n.pending, o = t.memoizedState;
    if (s !== null) {
      n.pending = null;
      var c = s = s.next;
      do
        o = e(o, c.action), c = c.next;
      while (c !== s);
      It(o, t.memoizedState) || (gt = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function cu() {
  }
  function fu(e, t) {
    var n = We, r = Rt(), s = t(), o = !It(r.memoizedState, s);
    if (o && (r.memoizedState = s, gt = !0), r = r.queue, $l(pu.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || it !== null && it.memoizedState.tag & 1) {
      if (n.flags |= 2048, ti(9, hu.bind(null, n, r, s, t), void 0, null), st === null) throw Error(l(349));
      (Bn & 30) !== 0 || du(n, t, s);
    }
    return s;
  }
  function du(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = We.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, We.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function hu(e, t, n, r) {
    t.value = n, t.getSnapshot = r, mu(t) && vu(e);
  }
  function pu(e, t, n) {
    return n(function() {
      mu(t) && vu(e);
    });
  }
  function mu(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !It(e, n);
    } catch {
      return !0;
    }
  }
  function vu(e) {
    var t = sn(e, 1);
    t !== null && $t(t, e, 1, -1);
  }
  function yu(e) {
    var t = qt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ei, lastRenderedState: e }, t.queue = e, e = e.dispatch = Md.bind(null, We, e), [t.memoizedState, e];
  }
  function ti(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = We.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, We.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function gu() {
    return Rt().memoizedState;
  }
  function ns(e, t, n, r) {
    var s = qt();
    We.flags |= e, s.memoizedState = ti(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function rs(e, t, n, r) {
    var s = Rt();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (nt !== null) {
      var c = nt.memoizedState;
      if (o = c.destroy, r !== null && Il(r, c.deps)) {
        s.memoizedState = ti(t, n, o, r);
        return;
      }
    }
    We.flags |= e, s.memoizedState = ti(1 | t, n, o, r);
  }
  function ku(e, t) {
    return ns(8390656, 8, e, t);
  }
  function $l(e, t) {
    return rs(2048, 8, e, t);
  }
  function wu(e, t) {
    return rs(4, 2, e, t);
  }
  function xu(e, t) {
    return rs(4, 4, e, t);
  }
  function Su(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Eu(e, t, n) {
    return n = n != null ? n.concat([e]) : null, rs(4, 4, Su.bind(null, t, e), n);
  }
  function Ul() {
  }
  function _u(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Il(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function ju(e, t) {
    var n = Rt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Il(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Tu(e, t, n) {
    return (Bn & 21) === 0 ? (e.baseState && (e.baseState = !1, gt = !0), e.memoizedState = n) : (It(n, t) || (n = na(), We.lanes |= n, $n |= n, e.baseState = !0), t);
  }
  function Cd(e, t) {
    var n = Ne;
    Ne = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = zl.transition;
    zl.transition = {};
    try {
      e(!1), t();
    } finally {
      Ne = n, zl.transition = r;
    }
  }
  function Cu() {
    return Rt().memoizedState;
  }
  function Nd(e, t, n) {
    var r = Tn(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Nu(e)) Mu(t, n);
    else if (n = su(e, t, n, r), n !== null) {
      var s = mt();
      $t(n, e, r, s), Ru(n, t, r);
    }
  }
  function Md(e, t, n) {
    var r = Tn(e), s = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Nu(e)) Mu(t, s);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var c = t.lastRenderedState, h = o(c, n);
        if (s.hasEagerState = !0, s.eagerState = h, It(h, c)) {
          var y = t.interleaved;
          y === null ? (s.next = s, Nl(t)) : (s.next = y.next, y.next = s), t.interleaved = s;
          return;
        }
      } catch {
      }
      n = su(e, t, s, r), n !== null && (s = mt(), $t(n, e, r, s), Ru(n, t, r));
    }
  }
  function Nu(e) {
    var t = e.alternate;
    return e === We || t !== null && t === We;
  }
  function Mu(e, t) {
    Jr = ts = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ru(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Ws(e, n);
    }
  }
  var is = { readContext: Mt, useCallback: ct, useContext: ct, useEffect: ct, useImperativeHandle: ct, useInsertionEffect: ct, useLayoutEffect: ct, useMemo: ct, useReducer: ct, useRef: ct, useState: ct, useDebugValue: ct, useDeferredValue: ct, useTransition: ct, useMutableSource: ct, useSyncExternalStore: ct, useId: ct, unstable_isNewReconciler: !1 }, Rd = { readContext: Mt, useCallback: function(e, t) {
    return qt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: Mt, useEffect: ku, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ns(
      4194308,
      4,
      Su.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ns(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ns(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = qt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = qt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Nd.bind(null, We, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = qt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: yu, useDebugValue: Ul, useDeferredValue: function(e) {
    return qt().memoizedState = e;
  }, useTransition: function() {
    var e = yu(!1), t = e[0];
    return e = Cd.bind(null, e[1]), qt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = We, s = qt();
    if (Oe) {
      if (n === void 0) throw Error(l(407));
      n = n();
    } else {
      if (n = t(), st === null) throw Error(l(349));
      (Bn & 30) !== 0 || du(r, t, n);
    }
    s.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return s.queue = o, ku(pu.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, ti(9, hu.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = qt(), t = st.identifierPrefix;
    if (Oe) {
      var n = rn, r = nn;
      n = (r & ~(1 << 32 - zt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Zr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Td++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Ld = {
    readContext: Mt,
    useCallback: _u,
    useContext: Mt,
    useEffect: $l,
    useImperativeHandle: Eu,
    useInsertionEffect: wu,
    useLayoutEffect: xu,
    useMemo: ju,
    useReducer: Dl,
    useRef: gu,
    useState: function() {
      return Dl(ei);
    },
    useDebugValue: Ul,
    useDeferredValue: function(e) {
      var t = Rt();
      return Tu(t, nt.memoizedState, e);
    },
    useTransition: function() {
      var e = Dl(ei)[0], t = Rt().memoizedState;
      return [e, t];
    },
    useMutableSource: cu,
    useSyncExternalStore: fu,
    useId: Cu,
    unstable_isNewReconciler: !1
  }, Pd = { readContext: Mt, useCallback: _u, useContext: Mt, useEffect: $l, useImperativeHandle: Eu, useInsertionEffect: wu, useLayoutEffect: xu, useMemo: ju, useReducer: Bl, useRef: gu, useState: function() {
    return Bl(ei);
  }, useDebugValue: Ul, useDeferredValue: function(e) {
    var t = Rt();
    return nt === null ? t.memoizedState = e : Tu(t, nt.memoizedState, e);
  }, useTransition: function() {
    var e = Bl(ei)[0], t = Rt().memoizedState;
    return [e, t];
  }, useMutableSource: cu, useSyncExternalStore: fu, useId: Cu, unstable_isNewReconciler: !1 };
  function Ot(e, t) {
    if (e && e.defaultProps) {
      t = H({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Vl(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : H({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ss = { isMounted: function(e) {
    return (e = e._reactInternals) ? Pn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), s = Tn(e), o = ln(r, s);
    o.payload = t, n != null && (o.callback = n), t = Sn(e, o, s), t !== null && ($t(t, e, s, r), bi(t, e, s));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = mt(), s = Tn(e), o = ln(r, s);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Sn(e, o, s), t !== null && ($t(t, e, s, r), bi(t, e, s));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = mt(), r = Tn(e), s = ln(n, r);
    s.tag = 2, t != null && (s.callback = t), t = Sn(e, s, r), t !== null && ($t(t, e, r, n), bi(t, e, r));
  } };
  function Lu(e, t, n, r, s, o, c) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, c) : t.prototype && t.prototype.isPureReactComponent ? !Ur(n, r) || !Ur(s, o) : !0;
  }
  function Pu(e, t, n) {
    var r = !1, s = kn, o = t.contextType;
    return typeof o == "object" && o !== null ? o = Mt(o) : (s = yt(t) ? zn : ut.current, r = t.contextTypes, o = (r = r != null) ? ar(e, s) : kn), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ss, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = s, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Au(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ss.enqueueReplaceState(t, t.state, null);
  }
  function Wl(e, t, n, r) {
    var s = e.stateNode;
    s.props = n, s.state = e.memoizedState, s.refs = {}, Ml(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? s.context = Mt(o) : (o = yt(t) ? zn : ut.current, s.context = ar(e, o)), s.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Vl(e, t, o, n), s.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (t = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), t !== s.state && ss.enqueueReplaceState(s, s.state, null), Ji(e, n, s, r), s.state = e.memoizedState), typeof s.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function vr(e, t) {
    try {
      var n = "", r = t;
      do
        n += pe(r), r = r.return;
      while (r);
      var s = n;
    } catch (o) {
      s = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: s, digest: null };
  }
  function Hl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Kl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Ad = typeof WeakMap == "function" ? WeakMap : Map;
  function zu(e, t, n) {
    n = ln(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      ds || (ds = !0, lo = r), Kl(e, t);
    }, n;
  }
  function Iu(e, t, n) {
    n = ln(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = t.value;
      n.payload = function() {
        return r(s);
      }, n.callback = function() {
        Kl(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      Kl(e, t), typeof r != "function" && (_n === null ? _n = /* @__PURE__ */ new Set([this]) : _n.add(this));
      var c = t.stack;
      this.componentDidCatch(t.value, { componentStack: c !== null ? c : "" });
    }), n;
  }
  function Fu(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Ad();
      var s = /* @__PURE__ */ new Set();
      r.set(t, s);
    } else s = r.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), r.set(t, s));
    s.has(n) || (s.add(n), e = Gd.bind(null, e, t, n), t.then(e, e));
  }
  function Ou(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Du(e, t, n, r, s) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = ln(-1, 1), t.tag = 2, Sn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = s, e);
  }
  var zd = Y.ReactCurrentOwner, gt = !1;
  function pt(e, t, n, r) {
    t.child = e === null ? iu(t, null, n, r) : dr(t, e.child, n, r);
  }
  function Bu(e, t, n, r, s) {
    n = n.render;
    var o = t.ref;
    return pr(t, s), r = Fl(e, t, n, r, o, s), n = Ol(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, on(e, t, s)) : (Oe && n && kl(t), t.flags |= 1, pt(e, t, r, s), t.child);
  }
  function $u(e, t, n, r, s) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !po(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Uu(e, t, o, r, s)) : (e = gs(n.type, null, r, t, t.mode, s), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & s) === 0) {
      var c = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ur, n(c, r) && e.ref === t.ref) return on(e, t, s);
    }
    return t.flags |= 1, e = Nn(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Uu(e, t, n, r, s) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Ur(o, r) && e.ref === t.ref) if (gt = !1, t.pendingProps = r = o, (e.lanes & s) !== 0) (e.flags & 131072) !== 0 && (gt = !0);
      else return t.lanes = e.lanes, on(e, t, s);
    }
    return Ql(e, t, n, r, s);
  }
  function Vu(e, t, n) {
    var r = t.pendingProps, s = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Pe(gr, jt), jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, Pe(gr, jt), jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, Pe(gr, jt), jt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, Pe(gr, jt), jt |= r;
    return pt(e, t, s, n), t.child;
  }
  function Wu(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ql(e, t, n, r, s) {
    var o = yt(n) ? zn : ut.current;
    return o = ar(t, o), pr(t, s), n = Fl(e, t, n, r, o, s), r = Ol(), e !== null && !gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~s, on(e, t, s)) : (Oe && r && kl(t), t.flags |= 1, pt(e, t, n, s), t.child);
  }
  function Hu(e, t, n, r, s) {
    if (yt(n)) {
      var o = !0;
      Wi(t);
    } else o = !1;
    if (pr(t, s), t.stateNode === null) os(e, t), Pu(t, n, r), Wl(t, n, r, s), r = !0;
    else if (e === null) {
      var c = t.stateNode, h = t.memoizedProps;
      c.props = h;
      var y = c.context, T = n.contextType;
      typeof T == "object" && T !== null ? T = Mt(T) : (T = yt(n) ? zn : ut.current, T = ar(t, T));
      var I = n.getDerivedStateFromProps, F = typeof I == "function" || typeof c.getSnapshotBeforeUpdate == "function";
      F || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (h !== r || y !== T) && Au(t, c, r, T), xn = !1;
      var z = t.memoizedState;
      c.state = z, Ji(t, r, c, s), y = t.memoizedState, h !== r || z !== y || vt.current || xn ? (typeof I == "function" && (Vl(t, n, I, r), y = t.memoizedState), (h = xn || Lu(t, n, h, r, z, y, T)) ? (F || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = y), c.props = r, c.state = y, c.context = T, r = h) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      c = t.stateNode, lu(e, t), h = t.memoizedProps, T = t.type === t.elementType ? h : Ot(t.type, h), c.props = T, F = t.pendingProps, z = c.context, y = n.contextType, typeof y == "object" && y !== null ? y = Mt(y) : (y = yt(n) ? zn : ut.current, y = ar(t, y));
      var Q = n.getDerivedStateFromProps;
      (I = typeof Q == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (h !== F || z !== y) && Au(t, c, r, y), xn = !1, z = t.memoizedState, c.state = z, Ji(t, r, c, s);
      var X = t.memoizedState;
      h !== F || z !== X || vt.current || xn ? (typeof Q == "function" && (Vl(t, n, Q, r), X = t.memoizedState), (T = xn || Lu(t, n, T, r, z, X, y) || !1) ? (I || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(r, X, y), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(r, X, y)), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = X), c.props = r, c.state = X, c.context = y, r = T) : (typeof c.componentDidUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Gl(e, t, n, r, o, s);
  }
  function Gl(e, t, n, r, s, o) {
    Wu(e, t);
    var c = (t.flags & 128) !== 0;
    if (!r && !c) return s && Ya(t, n, !1), on(e, t, o);
    r = t.stateNode, zd.current = t;
    var h = c && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && c ? (t.child = dr(t, e.child, null, o), t.child = dr(t, null, h, o)) : pt(e, t, h, o), t.memoizedState = r.state, s && Ya(t, n, !0), t.child;
  }
  function Ku(e) {
    var t = e.stateNode;
    t.pendingContext ? Ga(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ga(e, t.context, !1), Rl(e, t.containerInfo);
  }
  function Qu(e, t, n, r, s) {
    return fr(), El(s), t.flags |= 256, pt(e, t, n, r), t.child;
  }
  var ql = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Yl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Gu(e, t, n) {
    var r = t.pendingProps, s = Ve.current, o = !1, c = (t.flags & 128) !== 0, h;
    if ((h = c) || (h = e !== null && e.memoizedState === null ? !1 : (s & 2) !== 0), h ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (s |= 1), Pe(Ve, s & 1), e === null)
      return Sl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (c = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, c = { mode: "hidden", children: c }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = c) : o = ks(c, r, 0, null), e = Hn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = Yl(n), t.memoizedState = ql, e) : Xl(t, c));
    if (s = e.memoizedState, s !== null && (h = s.dehydrated, h !== null)) return Id(e, t, c, r, h, s, n);
    if (o) {
      o = r.fallback, c = t.mode, s = e.child, h = s.sibling;
      var y = { mode: "hidden", children: r.children };
      return (c & 1) === 0 && t.child !== s ? (r = t.child, r.childLanes = 0, r.pendingProps = y, t.deletions = null) : (r = Nn(s, y), r.subtreeFlags = s.subtreeFlags & 14680064), h !== null ? o = Nn(h, o) : (o = Hn(o, c, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, c = e.child.memoizedState, c = c === null ? Yl(n) : { baseLanes: c.baseLanes | n, cachePool: null, transitions: c.transitions }, o.memoizedState = c, o.childLanes = e.childLanes & ~n, t.memoizedState = ql, r;
    }
    return o = e.child, e = o.sibling, r = Nn(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Xl(e, t) {
    return t = ks({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ls(e, t, n, r) {
    return r !== null && El(r), dr(t, e.child, null, n), e = Xl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Id(e, t, n, r, s, o, c) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Hl(Error(l(422))), ls(e, t, c, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, s = t.mode, r = ks({ mode: "visible", children: r.children }, s, 0, null), o = Hn(o, s, c, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && dr(t, e.child, null, c), t.child.memoizedState = Yl(c), t.memoizedState = ql, o);
    if ((t.mode & 1) === 0) return ls(e, t, c, null);
    if (s.data === "$!") {
      if (r = s.nextSibling && s.nextSibling.dataset, r) var h = r.dgst;
      return r = h, o = Error(l(419)), r = Hl(o, r, void 0), ls(e, t, c, r);
    }
    if (h = (c & e.childLanes) !== 0, gt || h) {
      if (r = st, r !== null) {
        switch (c & -c) {
          case 4:
            s = 2;
            break;
          case 16:
            s = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            s = 32;
            break;
          case 536870912:
            s = 268435456;
            break;
          default:
            s = 0;
        }
        s = (s & (r.suspendedLanes | c)) !== 0 ? 0 : s, s !== 0 && s !== o.retryLane && (o.retryLane = s, sn(e, s), $t(r, e, s, -1));
      }
      return ho(), r = Hl(Error(l(421))), ls(e, t, c, r);
    }
    return s.data === "$?" ? (t.flags |= 128, t.child = e.child, t = qd.bind(null, e), s._reactRetry = t, null) : (e = o.treeContext, _t = yn(s.nextSibling), Et = t, Oe = !0, Ft = null, e !== null && (Ct[Nt++] = nn, Ct[Nt++] = rn, Ct[Nt++] = In, nn = e.id, rn = e.overflow, In = t), t = Xl(t, r.children), t.flags |= 4096, t);
  }
  function qu(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Cl(e.return, t, n);
  }
  function bl(e, t, n, r, s) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: s } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = s);
  }
  function Yu(e, t, n) {
    var r = t.pendingProps, s = r.revealOrder, o = r.tail;
    if (pt(e, t, r.children, n), r = Ve.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && qu(e, n, t);
        else if (e.tag === 19) qu(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (Pe(Ve, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (s) {
      case "forwards":
        for (n = t.child, s = null; n !== null; ) e = n.alternate, e !== null && Zi(e) === null && (s = n), n = n.sibling;
        n = s, n === null ? (s = t.child, t.child = null) : (s = n.sibling, n.sibling = null), bl(t, !1, s, n, o);
        break;
      case "backwards":
        for (n = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && Zi(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = n, n = s, s = e;
        }
        bl(t, !0, n, null, o);
        break;
      case "together":
        bl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function os(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function on(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), $n |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(l(153));
    if (t.child !== null) {
      for (e = t.child, n = Nn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Nn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Fd(e, t, n) {
    switch (t.tag) {
      case 3:
        Ku(t), fr();
        break;
      case 5:
        uu(t);
        break;
      case 1:
        yt(t.type) && Wi(t);
        break;
      case 4:
        Rl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, s = t.memoizedProps.value;
        Pe(Yi, r._currentValue), r._currentValue = s;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (Pe(Ve, Ve.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Gu(e, t, n) : (Pe(Ve, Ve.current & 1), e = on(e, t, n), e !== null ? e.sibling : null);
        Pe(Ve, Ve.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return Yu(e, t, n);
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Pe(Ve, Ve.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Vu(e, t, n);
    }
    return on(e, t, n);
  }
  var Xu, Jl, bu, Ju;
  Xu = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, Jl = function() {
  }, bu = function(e, t, n, r) {
    var s = e.memoizedProps;
    if (s !== r) {
      e = t.stateNode, Dn(Gt.current);
      var o = null;
      switch (n) {
        case "input":
          s = ne(e, s), r = ne(e, r), o = [];
          break;
        case "select":
          s = H({}, s, { value: void 0 }), r = H({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          s = Tt(e, s), r = Tt(e, r), o = [];
          break;
        default:
          typeof s.onClick != "function" && typeof r.onClick == "function" && (e.onclick = $i);
      }
      ye(n, r);
      var c;
      n = null;
      for (T in s) if (!r.hasOwnProperty(T) && s.hasOwnProperty(T) && s[T] != null) if (T === "style") {
        var h = s[T];
        for (c in h) h.hasOwnProperty(c) && (n || (n = {}), n[c] = "");
      } else T !== "dangerouslySetInnerHTML" && T !== "children" && T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && T !== "autoFocus" && (f.hasOwnProperty(T) ? o || (o = []) : (o = o || []).push(T, null));
      for (T in r) {
        var y = r[T];
        if (h = s?.[T], r.hasOwnProperty(T) && y !== h && (y != null || h != null)) if (T === "style") if (h) {
          for (c in h) !h.hasOwnProperty(c) || y && y.hasOwnProperty(c) || (n || (n = {}), n[c] = "");
          for (c in y) y.hasOwnProperty(c) && h[c] !== y[c] && (n || (n = {}), n[c] = y[c]);
        } else n || (o || (o = []), o.push(
          T,
          n
        )), n = y;
        else T === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, h = h ? h.__html : void 0, y != null && h !== y && (o = o || []).push(T, y)) : T === "children" ? typeof y != "string" && typeof y != "number" || (o = o || []).push(T, "" + y) : T !== "suppressContentEditableWarning" && T !== "suppressHydrationWarning" && (f.hasOwnProperty(T) ? (y != null && T === "onScroll" && ze("scroll", e), o || h === y || (o = [])) : (o = o || []).push(T, y));
      }
      n && (o = o || []).push("style", n);
      var T = o;
      (t.updateQueue = T) && (t.flags |= 4);
    }
  }, Ju = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function ni(e, t) {
    if (!Oe) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var s = e.child; s !== null; ) n |= s.lanes | s.childLanes, r |= s.subtreeFlags & 14680064, r |= s.flags & 14680064, s.return = e, s = s.sibling;
    else for (s = e.child; s !== null; ) n |= s.lanes | s.childLanes, r |= s.subtreeFlags, r |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Od(e, t, n) {
    var r = t.pendingProps;
    switch (wl(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ft(t), null;
      case 1:
        return yt(t.type) && Vi(), ft(t), null;
      case 3:
        return r = t.stateNode, mr(), Ie(vt), Ie(ut), Al(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Gi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ft !== null && (uo(Ft), Ft = null))), Jl(e, t), ft(t), null;
      case 5:
        Ll(t);
        var s = Dn(br.current);
        if (n = t.type, e !== null && t.stateNode != null) bu(e, t, n, r, s), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(l(166));
            return ft(t), null;
          }
          if (e = Dn(Gt.current), Gi(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[Qt] = t, r[Qr] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ze("cancel", r), ze("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                ze("load", r);
                break;
              case "video":
              case "audio":
                for (s = 0; s < Wr.length; s++) ze(Wr[s], r);
                break;
              case "source":
                ze("error", r);
                break;
              case "img":
              case "image":
              case "link":
                ze(
                  "error",
                  r
                ), ze("load", r);
                break;
              case "details":
                ze("toggle", r);
                break;
              case "input":
                ve(r, o), ze("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, ze("invalid", r);
                break;
              case "textarea":
                Ue(r, o), ze("invalid", r);
            }
            ye(n, o), s = null;
            for (var c in o) if (o.hasOwnProperty(c)) {
              var h = o[c];
              c === "children" ? typeof h == "string" ? r.textContent !== h && (o.suppressHydrationWarning !== !0 && Bi(r.textContent, h, e), s = ["children", h]) : typeof h == "number" && r.textContent !== "" + h && (o.suppressHydrationWarning !== !0 && Bi(
                r.textContent,
                h,
                e
              ), s = ["children", "" + h]) : f.hasOwnProperty(c) && h != null && c === "onScroll" && ze("scroll", r);
            }
            switch (n) {
              case "input":
                ce(r), Qe(r, o, !0);
                break;
              case "textarea":
                ce(r), be(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = $i);
            }
            r = s, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            c = s.nodeType === 9 ? s : s.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ut(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = c.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = c.createElement(n, { is: r.is }) : (e = c.createElement(n), n === "select" && (c = e, r.multiple ? c.multiple = !0 : r.size && (c.size = r.size))) : e = c.createElementNS(e, n), e[Qt] = t, e[Qr] = r, Xu(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (c = ke(n, r), n) {
                case "dialog":
                  ze("cancel", e), ze("close", e), s = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ze("load", e), s = r;
                  break;
                case "video":
                case "audio":
                  for (s = 0; s < Wr.length; s++) ze(Wr[s], e);
                  s = r;
                  break;
                case "source":
                  ze("error", e), s = r;
                  break;
                case "img":
                case "image":
                case "link":
                  ze(
                    "error",
                    e
                  ), ze("load", e), s = r;
                  break;
                case "details":
                  ze("toggle", e), s = r;
                  break;
                case "input":
                  ve(e, r), s = ne(e, r), ze("invalid", e);
                  break;
                case "option":
                  s = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, s = H({}, r, { value: void 0 }), ze("invalid", e);
                  break;
                case "textarea":
                  Ue(e, r), s = Tt(e, r), ze("invalid", e);
                  break;
                default:
                  s = r;
              }
              ye(n, s), h = s;
              for (o in h) if (h.hasOwnProperty(o)) {
                var y = h[o];
                o === "style" ? Jt(e, y) : o === "dangerouslySetInnerHTML" ? (y = y ? y.__html : void 0, y != null && bt(e, y)) : o === "children" ? typeof y == "string" ? (n !== "textarea" || y !== "") && Vt(e, y) : typeof y == "number" && Vt(e, "" + y) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (f.hasOwnProperty(o) ? y != null && o === "onScroll" && ze("scroll", e) : y != null && $(e, o, y, c));
              }
              switch (n) {
                case "input":
                  ce(e), Qe(e, r, !1);
                  break;
                case "textarea":
                  ce(e), be(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + V(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? Xe(e, !!r.multiple, o, !1) : r.defaultValue != null && Xe(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof s.onClick == "function" && (e.onclick = $i);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return ft(t), null;
      case 6:
        if (e && t.stateNode != null) Ju(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(l(166));
          if (n = Dn(br.current), Dn(Gt.current), Gi(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[Qt] = t, (o = r.nodeValue !== n) && (e = Et, e !== null)) switch (e.tag) {
              case 3:
                Bi(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Bi(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Qt] = t, t.stateNode = r;
        }
        return ft(t), null;
      case 13:
        if (Ie(Ve), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Oe && _t !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) tu(), fr(), t.flags |= 98560, o = !1;
          else if (o = Gi(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(l(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(l(317));
              o[Qt] = t;
            } else fr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ft(t), o = !1;
          } else Ft !== null && (uo(Ft), Ft = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ve.current & 1) !== 0 ? rt === 0 && (rt = 3) : ho())), t.updateQueue !== null && (t.flags |= 4), ft(t), null);
      case 4:
        return mr(), Jl(e, t), e === null && Hr(t.stateNode.containerInfo), ft(t), null;
      case 10:
        return Tl(t.type._context), ft(t), null;
      case 17:
        return yt(t.type) && Vi(), ft(t), null;
      case 19:
        if (Ie(Ve), o = t.memoizedState, o === null) return ft(t), null;
        if (r = (t.flags & 128) !== 0, c = o.rendering, c === null) if (r) ni(o, !1);
        else {
          if (rt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (c = Zi(e), c !== null) {
              for (t.flags |= 128, ni(o, !1), r = c.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, c = o.alternate, c === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = c.childLanes, o.lanes = c.lanes, o.child = c.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = c.memoizedProps, o.memoizedState = c.memoizedState, o.updateQueue = c.updateQueue, o.type = c.type, e = c.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return Pe(Ve, Ve.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Je() > kr && (t.flags |= 128, r = !0, ni(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Zi(c), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ni(o, !0), o.tail === null && o.tailMode === "hidden" && !c.alternate && !Oe) return ft(t), null;
          } else 2 * Je() - o.renderingStartTime > kr && n !== 1073741824 && (t.flags |= 128, r = !0, ni(o, !1), t.lanes = 4194304);
          o.isBackwards ? (c.sibling = t.child, t.child = c) : (n = o.last, n !== null ? n.sibling = c : t.child = c, o.last = c);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Je(), t.sibling = null, n = Ve.current, Pe(Ve, r ? n & 1 | 2 : n & 1), t) : (ft(t), null);
      case 22:
      case 23:
        return fo(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (jt & 1073741824) !== 0 && (ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(l(156, t.tag));
  }
  function Dd(e, t) {
    switch (wl(t), t.tag) {
      case 1:
        return yt(t.type) && Vi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return mr(), Ie(vt), Ie(ut), Al(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ll(t), null;
      case 13:
        if (Ie(Ve), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(l(340));
          fr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ie(Ve), null;
      case 4:
        return mr(), null;
      case 10:
        return Tl(t.type._context), null;
      case 22:
      case 23:
        return fo(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var as = !1, dt = !1, Bd = typeof WeakSet == "function" ? WeakSet : Set, q = null;
  function yr(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Ge(e, t, r);
    }
    else n.current = null;
  }
  function Zl(e, t, n) {
    try {
      n();
    } catch (r) {
      Ge(e, t, r);
    }
  }
  var Zu = !1;
  function $d(e, t) {
    if (fl = Ni, e = La(), rl(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var s = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var c = 0, h = -1, y = -1, T = 0, I = 0, F = e, z = null;
          t: for (; ; ) {
            for (var Q; F !== n || s !== 0 && F.nodeType !== 3 || (h = c + s), F !== o || r !== 0 && F.nodeType !== 3 || (y = c + r), F.nodeType === 3 && (c += F.nodeValue.length), (Q = F.firstChild) !== null; )
              z = F, F = Q;
            for (; ; ) {
              if (F === e) break t;
              if (z === n && ++T === s && (h = c), z === o && ++I === r && (y = c), (Q = F.nextSibling) !== null) break;
              F = z, z = F.parentNode;
            }
            F = Q;
          }
          n = h === -1 || y === -1 ? null : { start: h, end: y };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (dl = { focusedElem: e, selectionRange: n }, Ni = !1, q = t; q !== null; ) if (t = q, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, q = e;
    else for (; q !== null; ) {
      t = q;
      try {
        var X = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (X !== null) {
              var b = X.memoizedProps, Ze = X.memoizedState, E = t.stateNode, k = E.getSnapshotBeforeUpdate(t.elementType === t.type ? b : Ot(t.type, b), Ze);
              E.__reactInternalSnapshotBeforeUpdate = k;
            }
            break;
          case 3:
            var _ = t.stateNode.containerInfo;
            _.nodeType === 1 ? _.textContent = "" : _.nodeType === 9 && _.documentElement && _.removeChild(_.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(l(163));
        }
      } catch (B) {
        Ge(t, t.return, B);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, q = e;
        break;
      }
      q = t.return;
    }
    return X = Zu, Zu = !1, X;
  }
  function ri(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var s = r = r.next;
      do {
        if ((s.tag & e) === e) {
          var o = s.destroy;
          s.destroy = void 0, o !== void 0 && Zl(t, n, o);
        }
        s = s.next;
      } while (s !== r);
    }
  }
  function us(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function eo(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function ec(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ec(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Qt], delete t[Qr], delete t[vl], delete t[Sd], delete t[Ed])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function tc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function nc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || tc(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function to(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = $i));
    else if (r !== 4 && (e = e.child, e !== null)) for (to(e, t, n), e = e.sibling; e !== null; ) to(e, t, n), e = e.sibling;
  }
  function no(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (no(e, t, n), e = e.sibling; e !== null; ) no(e, t, n), e = e.sibling;
  }
  var ot = null, Dt = !1;
  function En(e, t, n) {
    for (n = n.child; n !== null; ) rc(e, t, n), n = n.sibling;
  }
  function rc(e, t, n) {
    if (Kt && typeof Kt.onCommitFiberUnmount == "function") try {
      Kt.onCommitFiberUnmount(Si, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        dt || yr(n, t);
      case 6:
        var r = ot, s = Dt;
        ot = null, En(e, t, n), ot = r, Dt = s, ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ot.removeChild(n.stateNode));
        break;
      case 18:
        ot !== null && (Dt ? (e = ot, n = n.stateNode, e.nodeType === 8 ? ml(e.parentNode, n) : e.nodeType === 1 && ml(e, n), Ir(e)) : ml(ot, n.stateNode));
        break;
      case 4:
        r = ot, s = Dt, ot = n.stateNode.containerInfo, Dt = !0, En(e, t, n), ot = r, Dt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!dt && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          s = r = r.next;
          do {
            var o = s, c = o.destroy;
            o = o.tag, c !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && Zl(n, t, c), s = s.next;
          } while (s !== r);
        }
        En(e, t, n);
        break;
      case 1:
        if (!dt && (yr(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (h) {
          Ge(n, t, h);
        }
        En(e, t, n);
        break;
      case 21:
        En(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (dt = (r = dt) || n.memoizedState !== null, En(e, t, n), dt = r) : En(e, t, n);
        break;
      default:
        En(e, t, n);
    }
  }
  function ic(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Bd()), t.forEach(function(r) {
        var s = Yd.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(s, s));
      });
    }
  }
  function Bt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var s = n[r];
      try {
        var o = e, c = t, h = c;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 5:
              ot = h.stateNode, Dt = !1;
              break e;
            case 3:
              ot = h.stateNode.containerInfo, Dt = !0;
              break e;
            case 4:
              ot = h.stateNode.containerInfo, Dt = !0;
              break e;
          }
          h = h.return;
        }
        if (ot === null) throw Error(l(160));
        rc(o, c, s), ot = null, Dt = !1;
        var y = s.alternate;
        y !== null && (y.return = null), s.return = null;
      } catch (T) {
        Ge(s, t, T);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) sc(t, e), t = t.sibling;
  }
  function sc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Bt(t, e), Yt(e), r & 4) {
          try {
            ri(3, e, e.return), us(3, e);
          } catch (b) {
            Ge(e, e.return, b);
          }
          try {
            ri(5, e, e.return);
          } catch (b) {
            Ge(e, e.return, b);
          }
        }
        break;
      case 1:
        Bt(t, e), Yt(e), r & 512 && n !== null && yr(n, n.return);
        break;
      case 5:
        if (Bt(t, e), Yt(e), r & 512 && n !== null && yr(n, n.return), e.flags & 32) {
          var s = e.stateNode;
          try {
            Vt(s, "");
          } catch (b) {
            Ge(e, e.return, b);
          }
        }
        if (r & 4 && (s = e.stateNode, s != null)) {
          var o = e.memoizedProps, c = n !== null ? n.memoizedProps : o, h = e.type, y = e.updateQueue;
          if (e.updateQueue = null, y !== null) try {
            h === "input" && o.type === "radio" && o.name != null && ge(s, o), ke(h, c);
            var T = ke(h, o);
            for (c = 0; c < y.length; c += 2) {
              var I = y[c], F = y[c + 1];
              I === "style" ? Jt(s, F) : I === "dangerouslySetInnerHTML" ? bt(s, F) : I === "children" ? Vt(s, F) : $(s, I, F, T);
            }
            switch (h) {
              case "input":
                je(s, o);
                break;
              case "textarea":
                Ce(s, o);
                break;
              case "select":
                var z = s._wrapperState.wasMultiple;
                s._wrapperState.wasMultiple = !!o.multiple;
                var Q = o.value;
                Q != null ? Xe(s, !!o.multiple, Q, !1) : z !== !!o.multiple && (o.defaultValue != null ? Xe(
                  s,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : Xe(s, !!o.multiple, o.multiple ? [] : "", !1));
            }
            s[Qr] = o;
          } catch (b) {
            Ge(e, e.return, b);
          }
        }
        break;
      case 6:
        if (Bt(t, e), Yt(e), r & 4) {
          if (e.stateNode === null) throw Error(l(162));
          s = e.stateNode, o = e.memoizedProps;
          try {
            s.nodeValue = o;
          } catch (b) {
            Ge(e, e.return, b);
          }
        }
        break;
      case 3:
        if (Bt(t, e), Yt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Ir(t.containerInfo);
        } catch (b) {
          Ge(e, e.return, b);
        }
        break;
      case 4:
        Bt(t, e), Yt(e);
        break;
      case 13:
        Bt(t, e), Yt(e), s = e.child, s.flags & 8192 && (o = s.memoizedState !== null, s.stateNode.isHidden = o, !o || s.alternate !== null && s.alternate.memoizedState !== null || (so = Je())), r & 4 && ic(e);
        break;
      case 22:
        if (I = n !== null && n.memoizedState !== null, e.mode & 1 ? (dt = (T = dt) || I, Bt(t, e), dt = T) : Bt(t, e), Yt(e), r & 8192) {
          if (T = e.memoizedState !== null, (e.stateNode.isHidden = T) && !I && (e.mode & 1) !== 0) for (q = e, I = e.child; I !== null; ) {
            for (F = q = I; q !== null; ) {
              switch (z = q, Q = z.child, z.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ri(4, z, z.return);
                  break;
                case 1:
                  yr(z, z.return);
                  var X = z.stateNode;
                  if (typeof X.componentWillUnmount == "function") {
                    r = z, n = z.return;
                    try {
                      t = r, X.props = t.memoizedProps, X.state = t.memoizedState, X.componentWillUnmount();
                    } catch (b) {
                      Ge(r, n, b);
                    }
                  }
                  break;
                case 5:
                  yr(z, z.return);
                  break;
                case 22:
                  if (z.memoizedState !== null) {
                    ac(F);
                    continue;
                  }
              }
              Q !== null ? (Q.return = z, q = Q) : ac(F);
            }
            I = I.sibling;
          }
          e: for (I = null, F = e; ; ) {
            if (F.tag === 5) {
              if (I === null) {
                I = F;
                try {
                  s = F.stateNode, T ? (o = s.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (h = F.stateNode, y = F.memoizedProps.style, c = y != null && y.hasOwnProperty("display") ? y.display : null, h.style.display = oe("display", c));
                } catch (b) {
                  Ge(e, e.return, b);
                }
              }
            } else if (F.tag === 6) {
              if (I === null) try {
                F.stateNode.nodeValue = T ? "" : F.memoizedProps;
              } catch (b) {
                Ge(e, e.return, b);
              }
            } else if ((F.tag !== 22 && F.tag !== 23 || F.memoizedState === null || F === e) && F.child !== null) {
              F.child.return = F, F = F.child;
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              I === F && (I = null), F = F.return;
            }
            I === F && (I = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        Bt(t, e), Yt(e), r & 4 && ic(e);
        break;
      case 21:
        break;
      default:
        Bt(
          t,
          e
        ), Yt(e);
    }
  }
  function Yt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (tc(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(l(160));
        }
        switch (r.tag) {
          case 5:
            var s = r.stateNode;
            r.flags & 32 && (Vt(s, ""), r.flags &= -33);
            var o = nc(e);
            no(e, o, s);
            break;
          case 3:
          case 4:
            var c = r.stateNode.containerInfo, h = nc(e);
            to(e, h, c);
            break;
          default:
            throw Error(l(161));
        }
      } catch (y) {
        Ge(e, e.return, y);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ud(e, t, n) {
    q = e, lc(e);
  }
  function lc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; q !== null; ) {
      var s = q, o = s.child;
      if (s.tag === 22 && r) {
        var c = s.memoizedState !== null || as;
        if (!c) {
          var h = s.alternate, y = h !== null && h.memoizedState !== null || dt;
          h = as;
          var T = dt;
          if (as = c, (dt = y) && !T) for (q = s; q !== null; ) c = q, y = c.child, c.tag === 22 && c.memoizedState !== null ? uc(s) : y !== null ? (y.return = c, q = y) : uc(s);
          for (; o !== null; ) q = o, lc(o), o = o.sibling;
          q = s, as = h, dt = T;
        }
        oc(e);
      } else (s.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = s, q = o) : oc(e);
    }
  }
  function oc(e) {
    for (; q !== null; ) {
      var t = q;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              dt || us(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !dt) if (n === null) r.componentDidMount();
              else {
                var s = t.elementType === t.type ? n.memoizedProps : Ot(t.type, n.memoizedProps);
                r.componentDidUpdate(s, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && au(t, o, r);
              break;
            case 3:
              var c = t.updateQueue;
              if (c !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                au(t, c, n);
              }
              break;
            case 5:
              var h = t.stateNode;
              if (n === null && t.flags & 4) {
                n = h;
                var y = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    y.autoFocus && n.focus();
                    break;
                  case "img":
                    y.src && (n.src = y.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var T = t.alternate;
                if (T !== null) {
                  var I = T.memoizedState;
                  if (I !== null) {
                    var F = I.dehydrated;
                    F !== null && Ir(F);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(l(163));
          }
          dt || t.flags & 512 && eo(t);
        } catch (z) {
          Ge(t, t.return, z);
        }
      }
      if (t === e) {
        q = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, q = n;
        break;
      }
      q = t.return;
    }
  }
  function ac(e) {
    for (; q !== null; ) {
      var t = q;
      if (t === e) {
        q = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, q = n;
        break;
      }
      q = t.return;
    }
  }
  function uc(e) {
    for (; q !== null; ) {
      var t = q;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              us(4, t);
            } catch (y) {
              Ge(t, n, y);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var s = t.return;
              try {
                r.componentDidMount();
              } catch (y) {
                Ge(t, s, y);
              }
            }
            var o = t.return;
            try {
              eo(t);
            } catch (y) {
              Ge(t, o, y);
            }
            break;
          case 5:
            var c = t.return;
            try {
              eo(t);
            } catch (y) {
              Ge(t, c, y);
            }
        }
      } catch (y) {
        Ge(t, t.return, y);
      }
      if (t === e) {
        q = null;
        break;
      }
      var h = t.sibling;
      if (h !== null) {
        h.return = t.return, q = h;
        break;
      }
      q = t.return;
    }
  }
  var Vd = Math.ceil, cs = Y.ReactCurrentDispatcher, ro = Y.ReactCurrentOwner, Lt = Y.ReactCurrentBatchConfig, Se = 0, st = null, tt = null, at = 0, jt = 0, gr = gn(0), rt = 0, ii = null, $n = 0, fs = 0, io = 0, si = null, kt = null, so = 0, kr = 1 / 0, an = null, ds = !1, lo = null, _n = null, hs = !1, jn = null, ps = 0, li = 0, oo = null, ms = -1, vs = 0;
  function mt() {
    return (Se & 6) !== 0 ? Je() : ms !== -1 ? ms : ms = Je();
  }
  function Tn(e) {
    return (e.mode & 1) === 0 ? 1 : (Se & 2) !== 0 && at !== 0 ? at & -at : jd.transition !== null ? (vs === 0 && (vs = na()), vs) : (e = Ne, e !== 0 || (e = window.event, e = e === void 0 ? 16 : fa(e.type)), e);
  }
  function $t(e, t, n, r) {
    if (50 < li) throw li = 0, oo = null, Error(l(185));
    Rr(e, n, r), ((Se & 2) === 0 || e !== st) && (e === st && ((Se & 2) === 0 && (fs |= n), rt === 4 && Cn(e, at)), wt(e, r), n === 1 && Se === 0 && (t.mode & 1) === 0 && (kr = Je() + 500, Hi && wn()));
  }
  function wt(e, t) {
    var n = e.callbackNode;
    jf(e, t);
    var r = ji(e, e === st ? at : 0);
    if (r === 0) n !== null && Zo(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Zo(n), t === 1) e.tag === 0 ? _d(fc.bind(null, e)) : Xa(fc.bind(null, e)), wd(function() {
        (Se & 6) === 0 && wn();
      }), n = null;
      else {
        switch (ra(r)) {
          case 1:
            n = $s;
            break;
          case 4:
            n = ea;
            break;
          case 16:
            n = xi;
            break;
          case 536870912:
            n = ta;
            break;
          default:
            n = xi;
        }
        n = kc(n, cc.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function cc(e, t) {
    if (ms = -1, vs = 0, (Se & 6) !== 0) throw Error(l(327));
    var n = e.callbackNode;
    if (wr() && e.callbackNode !== n) return null;
    var r = ji(e, e === st ? at : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = ys(e, r);
    else {
      t = r;
      var s = Se;
      Se |= 2;
      var o = hc();
      (st !== e || at !== t) && (an = null, kr = Je() + 500, Vn(e, t));
      do
        try {
          Kd();
          break;
        } catch (h) {
          dc(e, h);
        }
      while (!0);
      jl(), cs.current = o, Se = s, tt !== null ? t = 0 : (st = null, at = 0, t = rt);
    }
    if (t !== 0) {
      if (t === 2 && (s = Us(e), s !== 0 && (r = s, t = ao(e, s))), t === 1) throw n = ii, Vn(e, 0), Cn(e, r), wt(e, Je()), n;
      if (t === 6) Cn(e, r);
      else {
        if (s = e.current.alternate, (r & 30) === 0 && !Wd(s) && (t = ys(e, r), t === 2 && (o = Us(e), o !== 0 && (r = o, t = ao(e, o))), t === 1)) throw n = ii, Vn(e, 0), Cn(e, r), wt(e, Je()), n;
        switch (e.finishedWork = s, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(l(345));
          case 2:
            Wn(e, kt, an);
            break;
          case 3:
            if (Cn(e, r), (r & 130023424) === r && (t = so + 500 - Je(), 10 < t)) {
              if (ji(e, 0) !== 0) break;
              if (s = e.suspendedLanes, (s & r) !== r) {
                mt(), e.pingedLanes |= e.suspendedLanes & s;
                break;
              }
              e.timeoutHandle = pl(Wn.bind(null, e, kt, an), t);
              break;
            }
            Wn(e, kt, an);
            break;
          case 4:
            if (Cn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, s = -1; 0 < r; ) {
              var c = 31 - zt(r);
              o = 1 << c, c = t[c], c > s && (s = c), r &= ~o;
            }
            if (r = s, r = Je() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Vd(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = pl(Wn.bind(null, e, kt, an), r);
              break;
            }
            Wn(e, kt, an);
            break;
          case 5:
            Wn(e, kt, an);
            break;
          default:
            throw Error(l(329));
        }
      }
    }
    return wt(e, Je()), e.callbackNode === n ? cc.bind(null, e) : null;
  }
  function ao(e, t) {
    var n = si;
    return e.current.memoizedState.isDehydrated && (Vn(e, t).flags |= 256), e = ys(e, t), e !== 2 && (t = kt, kt = n, t !== null && uo(t)), e;
  }
  function uo(e) {
    kt === null ? kt = e : kt.push.apply(kt, e);
  }
  function Wd(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var s = n[r], o = s.getSnapshot;
          s = s.value;
          try {
            if (!It(o(), s)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Cn(e, t) {
    for (t &= ~io, t &= ~fs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - zt(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function fc(e) {
    if ((Se & 6) !== 0) throw Error(l(327));
    wr();
    var t = ji(e, 0);
    if ((t & 1) === 0) return wt(e, Je()), null;
    var n = ys(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Us(e);
      r !== 0 && (t = r, n = ao(e, r));
    }
    if (n === 1) throw n = ii, Vn(e, 0), Cn(e, t), wt(e, Je()), n;
    if (n === 6) throw Error(l(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Wn(e, kt, an), wt(e, Je()), null;
  }
  function co(e, t) {
    var n = Se;
    Se |= 1;
    try {
      return e(t);
    } finally {
      Se = n, Se === 0 && (kr = Je() + 500, Hi && wn());
    }
  }
  function Un(e) {
    jn !== null && jn.tag === 0 && (Se & 6) === 0 && wr();
    var t = Se;
    Se |= 1;
    var n = Lt.transition, r = Ne;
    try {
      if (Lt.transition = null, Ne = 1, e) return e();
    } finally {
      Ne = r, Lt.transition = n, Se = t, (Se & 6) === 0 && wn();
    }
  }
  function fo() {
    jt = gr.current, Ie(gr);
  }
  function Vn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, kd(n)), tt !== null) for (n = tt.return; n !== null; ) {
      var r = n;
      switch (wl(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Vi();
          break;
        case 3:
          mr(), Ie(vt), Ie(ut), Al();
          break;
        case 5:
          Ll(r);
          break;
        case 4:
          mr();
          break;
        case 13:
          Ie(Ve);
          break;
        case 19:
          Ie(Ve);
          break;
        case 10:
          Tl(r.type._context);
          break;
        case 22:
        case 23:
          fo();
      }
      n = n.return;
    }
    if (st = e, tt = e = Nn(e.current, null), at = jt = t, rt = 0, ii = null, io = fs = $n = 0, kt = si = null, On !== null) {
      for (t = 0; t < On.length; t++) if (n = On[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var s = r.next, o = n.pending;
        if (o !== null) {
          var c = o.next;
          o.next = s, r.next = c;
        }
        n.pending = r;
      }
      On = null;
    }
    return e;
  }
  function dc(e, t) {
    do {
      var n = tt;
      try {
        if (jl(), es.current = is, ts) {
          for (var r = We.memoizedState; r !== null; ) {
            var s = r.queue;
            s !== null && (s.pending = null), r = r.next;
          }
          ts = !1;
        }
        if (Bn = 0, it = nt = We = null, Jr = !1, Zr = 0, ro.current = null, n === null || n.return === null) {
          rt = 1, ii = t, tt = null;
          break;
        }
        e: {
          var o = e, c = n.return, h = n, y = t;
          if (t = at, h.flags |= 32768, y !== null && typeof y == "object" && typeof y.then == "function") {
            var T = y, I = h, F = I.tag;
            if ((I.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var z = I.alternate;
              z ? (I.updateQueue = z.updateQueue, I.memoizedState = z.memoizedState, I.lanes = z.lanes) : (I.updateQueue = null, I.memoizedState = null);
            }
            var Q = Ou(c);
            if (Q !== null) {
              Q.flags &= -257, Du(Q, c, h, o, t), Q.mode & 1 && Fu(o, T, t), t = Q, y = T;
              var X = t.updateQueue;
              if (X === null) {
                var b = /* @__PURE__ */ new Set();
                b.add(y), t.updateQueue = b;
              } else X.add(y);
              break e;
            } else {
              if ((t & 1) === 0) {
                Fu(o, T, t), ho();
                break e;
              }
              y = Error(l(426));
            }
          } else if (Oe && h.mode & 1) {
            var Ze = Ou(c);
            if (Ze !== null) {
              (Ze.flags & 65536) === 0 && (Ze.flags |= 256), Du(Ze, c, h, o, t), El(vr(y, h));
              break e;
            }
          }
          o = y = vr(y, h), rt !== 4 && (rt = 2), si === null ? si = [o] : si.push(o), o = c;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var E = zu(o, y, t);
                ou(o, E);
                break e;
              case 1:
                h = y;
                var k = o.type, _ = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof k.getDerivedStateFromError == "function" || _ !== null && typeof _.componentDidCatch == "function" && (_n === null || !_n.has(_)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var B = Iu(o, h, t);
                  ou(o, B);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        mc(n);
      } catch (Z) {
        t = Z, tt === n && n !== null && (tt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function hc() {
    var e = cs.current;
    return cs.current = is, e === null ? is : e;
  }
  function ho() {
    (rt === 0 || rt === 3 || rt === 2) && (rt = 4), st === null || ($n & 268435455) === 0 && (fs & 268435455) === 0 || Cn(st, at);
  }
  function ys(e, t) {
    var n = Se;
    Se |= 2;
    var r = hc();
    (st !== e || at !== t) && (an = null, Vn(e, t));
    do
      try {
        Hd();
        break;
      } catch (s) {
        dc(e, s);
      }
    while (!0);
    if (jl(), Se = n, cs.current = r, tt !== null) throw Error(l(261));
    return st = null, at = 0, rt;
  }
  function Hd() {
    for (; tt !== null; ) pc(tt);
  }
  function Kd() {
    for (; tt !== null && !vf(); ) pc(tt);
  }
  function pc(e) {
    var t = gc(e.alternate, e, jt);
    e.memoizedProps = e.pendingProps, t === null ? mc(e) : tt = t, ro.current = null;
  }
  function mc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Od(n, t, jt), n !== null) {
          tt = n;
          return;
        }
      } else {
        if (n = Dd(n, t), n !== null) {
          n.flags &= 32767, tt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          rt = 6, tt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        tt = t;
        return;
      }
      tt = t = e;
    } while (t !== null);
    rt === 0 && (rt = 5);
  }
  function Wn(e, t, n) {
    var r = Ne, s = Lt.transition;
    try {
      Lt.transition = null, Ne = 1, Qd(e, t, n, r);
    } finally {
      Lt.transition = s, Ne = r;
    }
    return null;
  }
  function Qd(e, t, n, r) {
    do
      wr();
    while (jn !== null);
    if ((Se & 6) !== 0) throw Error(l(327));
    n = e.finishedWork;
    var s = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(l(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (Tf(e, o), e === st && (tt = st = null, at = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || hs || (hs = !0, kc(xi, function() {
      return wr(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = Lt.transition, Lt.transition = null;
      var c = Ne;
      Ne = 1;
      var h = Se;
      Se |= 4, ro.current = null, $d(e, n), sc(n, e), dd(dl), Ni = !!fl, dl = fl = null, e.current = n, Ud(n), yf(), Se = h, Ne = c, Lt.transition = o;
    } else e.current = n;
    if (hs && (hs = !1, jn = e, ps = s), o = e.pendingLanes, o === 0 && (_n = null), wf(n.stateNode), wt(e, Je()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) s = t[n], r(s.value, { componentStack: s.stack, digest: s.digest });
    if (ds) throw ds = !1, e = lo, lo = null, e;
    return (ps & 1) !== 0 && e.tag !== 0 && wr(), o = e.pendingLanes, (o & 1) !== 0 ? e === oo ? li++ : (li = 0, oo = e) : li = 0, wn(), null;
  }
  function wr() {
    if (jn !== null) {
      var e = ra(ps), t = Lt.transition, n = Ne;
      try {
        if (Lt.transition = null, Ne = 16 > e ? 16 : e, jn === null) var r = !1;
        else {
          if (e = jn, jn = null, ps = 0, (Se & 6) !== 0) throw Error(l(331));
          var s = Se;
          for (Se |= 4, q = e.current; q !== null; ) {
            var o = q, c = o.child;
            if ((q.flags & 16) !== 0) {
              var h = o.deletions;
              if (h !== null) {
                for (var y = 0; y < h.length; y++) {
                  var T = h[y];
                  for (q = T; q !== null; ) {
                    var I = q;
                    switch (I.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ri(8, I, o);
                    }
                    var F = I.child;
                    if (F !== null) F.return = I, q = F;
                    else for (; q !== null; ) {
                      I = q;
                      var z = I.sibling, Q = I.return;
                      if (ec(I), I === T) {
                        q = null;
                        break;
                      }
                      if (z !== null) {
                        z.return = Q, q = z;
                        break;
                      }
                      q = Q;
                    }
                  }
                }
                var X = o.alternate;
                if (X !== null) {
                  var b = X.child;
                  if (b !== null) {
                    X.child = null;
                    do {
                      var Ze = b.sibling;
                      b.sibling = null, b = Ze;
                    } while (b !== null);
                  }
                }
                q = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && c !== null) c.return = o, q = c;
            else e: for (; q !== null; ) {
              if (o = q, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  ri(9, o, o.return);
              }
              var E = o.sibling;
              if (E !== null) {
                E.return = o.return, q = E;
                break e;
              }
              q = o.return;
            }
          }
          var k = e.current;
          for (q = k; q !== null; ) {
            c = q;
            var _ = c.child;
            if ((c.subtreeFlags & 2064) !== 0 && _ !== null) _.return = c, q = _;
            else e: for (c = k; q !== null; ) {
              if (h = q, (h.flags & 2048) !== 0) try {
                switch (h.tag) {
                  case 0:
                  case 11:
                  case 15:
                    us(9, h);
                }
              } catch (Z) {
                Ge(h, h.return, Z);
              }
              if (h === c) {
                q = null;
                break e;
              }
              var B = h.sibling;
              if (B !== null) {
                B.return = h.return, q = B;
                break e;
              }
              q = h.return;
            }
          }
          if (Se = s, wn(), Kt && typeof Kt.onPostCommitFiberRoot == "function") try {
            Kt.onPostCommitFiberRoot(Si, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Ne = n, Lt.transition = t;
      }
    }
    return !1;
  }
  function vc(e, t, n) {
    t = vr(n, t), t = zu(e, t, 1), e = Sn(e, t, 1), t = mt(), e !== null && (Rr(e, 1, t), wt(e, t));
  }
  function Ge(e, t, n) {
    if (e.tag === 3) vc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        vc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (_n === null || !_n.has(r))) {
          e = vr(n, e), e = Iu(t, e, 1), t = Sn(t, e, 1), e = mt(), t !== null && (Rr(t, 1, e), wt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Gd(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = mt(), e.pingedLanes |= e.suspendedLanes & n, st === e && (at & n) === n && (rt === 4 || rt === 3 && (at & 130023424) === at && 500 > Je() - so ? Vn(e, 0) : io |= n), wt(e, t);
  }
  function yc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = _i, _i <<= 1, (_i & 130023424) === 0 && (_i = 4194304)));
    var n = mt();
    e = sn(e, t), e !== null && (Rr(e, t, n), wt(e, n));
  }
  function qd(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), yc(e, n);
  }
  function Yd(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, s = e.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(l(314));
    }
    r !== null && r.delete(t), yc(e, n);
  }
  var gc;
  gc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || vt.current) gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return gt = !1, Fd(e, t, n);
      gt = (e.flags & 131072) !== 0;
    }
    else gt = !1, Oe && (t.flags & 1048576) !== 0 && ba(t, Qi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        os(e, t), e = t.pendingProps;
        var s = ar(t, ut.current);
        pr(t, n), s = Fl(null, t, r, e, s, n);
        var o = Ol();
        return t.flags |= 1, typeof s == "object" && s !== null && typeof s.render == "function" && s.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, yt(r) ? (o = !0, Wi(t)) : o = !1, t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, Ml(t), s.updater = ss, t.stateNode = s, s._reactInternals = t, Wl(t, r, e, n), t = Gl(null, t, r, !0, o, n)) : (t.tag = 0, Oe && o && kl(t), pt(null, t, s, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (os(e, t), e = t.pendingProps, s = r._init, r = s(r._payload), t.type = r, s = t.tag = bd(r), e = Ot(r, e), s) {
            case 0:
              t = Ql(null, t, r, e, n);
              break e;
            case 1:
              t = Hu(null, t, r, e, n);
              break e;
            case 11:
              t = Bu(null, t, r, e, n);
              break e;
            case 14:
              t = $u(null, t, r, Ot(r.type, e), n);
              break e;
          }
          throw Error(l(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), Ql(e, t, r, s, n);
      case 1:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), Hu(e, t, r, s, n);
      case 3:
        e: {
          if (Ku(t), e === null) throw Error(l(387));
          r = t.pendingProps, o = t.memoizedState, s = o.element, lu(e, t), Ji(t, r, null, n);
          var c = t.memoizedState;
          if (r = c.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: c.cache, pendingSuspenseBoundaries: c.pendingSuspenseBoundaries, transitions: c.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            s = vr(Error(l(423)), t), t = Qu(e, t, r, n, s);
            break e;
          } else if (r !== s) {
            s = vr(Error(l(424)), t), t = Qu(e, t, r, n, s);
            break e;
          } else for (_t = yn(t.stateNode.containerInfo.firstChild), Et = t, Oe = !0, Ft = null, n = iu(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (fr(), r === s) {
              t = on(e, t, n);
              break e;
            }
            pt(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return uu(t), e === null && Sl(t), r = t.type, s = t.pendingProps, o = e !== null ? e.memoizedProps : null, c = s.children, hl(r, s) ? c = null : o !== null && hl(r, o) && (t.flags |= 32), Wu(e, t), pt(e, t, c, n), t.child;
      case 6:
        return e === null && Sl(t), null;
      case 13:
        return Gu(e, t, n);
      case 4:
        return Rl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = dr(t, null, r, n) : pt(e, t, r, n), t.child;
      case 11:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), Bu(e, t, r, s, n);
      case 7:
        return pt(e, t, t.pendingProps, n), t.child;
      case 8:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return pt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, s = t.pendingProps, o = t.memoizedProps, c = s.value, Pe(Yi, r._currentValue), r._currentValue = c, o !== null) if (It(o.value, c)) {
            if (o.children === s.children && !vt.current) {
              t = on(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var h = o.dependencies;
            if (h !== null) {
              c = o.child;
              for (var y = h.firstContext; y !== null; ) {
                if (y.context === r) {
                  if (o.tag === 1) {
                    y = ln(-1, n & -n), y.tag = 2;
                    var T = o.updateQueue;
                    if (T !== null) {
                      T = T.shared;
                      var I = T.pending;
                      I === null ? y.next = y : (y.next = I.next, I.next = y), T.pending = y;
                    }
                  }
                  o.lanes |= n, y = o.alternate, y !== null && (y.lanes |= n), Cl(
                    o.return,
                    n,
                    t
                  ), h.lanes |= n;
                  break;
                }
                y = y.next;
              }
            } else if (o.tag === 10) c = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (c = o.return, c === null) throw Error(l(341));
              c.lanes |= n, h = c.alternate, h !== null && (h.lanes |= n), Cl(c, n, t), c = o.sibling;
            } else c = o.child;
            if (c !== null) c.return = o;
            else for (c = o; c !== null; ) {
              if (c === t) {
                c = null;
                break;
              }
              if (o = c.sibling, o !== null) {
                o.return = c.return, c = o;
                break;
              }
              c = c.return;
            }
            o = c;
          }
          pt(e, t, s.children, n), t = t.child;
        }
        return t;
      case 9:
        return s = t.type, r = t.pendingProps.children, pr(t, n), s = Mt(s), r = r(s), t.flags |= 1, pt(e, t, r, n), t.child;
      case 14:
        return r = t.type, s = Ot(r, t.pendingProps), s = Ot(r.type, s), $u(e, t, r, s, n);
      case 15:
        return Uu(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, s = t.pendingProps, s = t.elementType === r ? s : Ot(r, s), os(e, t), t.tag = 1, yt(r) ? (e = !0, Wi(t)) : e = !1, pr(t, n), Pu(t, r, s), Wl(t, r, s, n), Gl(null, t, r, !0, e, n);
      case 19:
        return Yu(e, t, n);
      case 22:
        return Vu(e, t, n);
    }
    throw Error(l(156, t.tag));
  };
  function kc(e, t) {
    return Jo(e, t);
  }
  function Xd(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Pt(e, t, n, r) {
    return new Xd(e, t, n, r);
  }
  function po(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function bd(e) {
    if (typeof e == "function") return po(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === De) return 11;
      if (e === Ke) return 14;
    }
    return 2;
  }
  function Nn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Pt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function gs(e, t, n, r, s, o) {
    var c = 2;
    if (r = e, typeof e == "function") po(e) && (c = 1);
    else if (typeof e == "string") c = 5;
    else e: switch (e) {
      case re:
        return Hn(n.children, s, o, t);
      case he:
        c = 8, s |= 8;
        break;
      case Me:
        return e = Pt(12, n, t, s | 2), e.elementType = Me, e.lanes = o, e;
      case Re:
        return e = Pt(13, n, t, s), e.elementType = Re, e.lanes = o, e;
      case Be:
        return e = Pt(19, n, t, s), e.elementType = Be, e.lanes = o, e;
      case Ee:
        return ks(n, s, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case xe:
            c = 10;
            break e;
          case He:
            c = 9;
            break e;
          case De:
            c = 11;
            break e;
          case Ke:
            c = 14;
            break e;
          case Le:
            c = 16, r = null;
            break e;
        }
        throw Error(l(130, e == null ? e : typeof e, ""));
    }
    return t = Pt(c, n, t, s), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function Hn(e, t, n, r) {
    return e = Pt(7, e, r, t), e.lanes = n, e;
  }
  function ks(e, t, n, r) {
    return e = Pt(22, e, r, t), e.elementType = Ee, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function mo(e, t, n) {
    return e = Pt(6, e, null, t), e.lanes = n, e;
  }
  function vo(e, t, n) {
    return t = Pt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Jd(e, t, n, r, s) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Vs(0), this.expirationTimes = Vs(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Vs(0), this.identifierPrefix = r, this.onRecoverableError = s, this.mutableSourceEagerHydrationData = null;
  }
  function yo(e, t, n, r, s, o, c, h, y) {
    return e = new Jd(e, t, n, h, y), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Pt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ml(o), e;
  }
  function Zd(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: K, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function wc(e) {
    if (!e) return kn;
    e = e._reactInternals;
    e: {
      if (Pn(e) !== e || e.tag !== 1) throw Error(l(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (yt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(l(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (yt(n)) return qa(e, n, t);
    }
    return t;
  }
  function xc(e, t, n, r, s, o, c, h, y) {
    return e = yo(n, r, !0, e, s, o, c, h, y), e.context = wc(null), n = e.current, r = mt(), s = Tn(n), o = ln(r, s), o.callback = t ?? null, Sn(n, o, s), e.current.lanes = s, Rr(e, s, r), wt(e, r), e;
  }
  function ws(e, t, n, r) {
    var s = t.current, o = mt(), c = Tn(s);
    return n = wc(n), t.context === null ? t.context = n : t.pendingContext = n, t = ln(o, c), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Sn(s, t, c), e !== null && ($t(e, s, c, o), bi(e, s, c)), c;
  }
  function xs(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Sc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function go(e, t) {
    Sc(e, t), (e = e.alternate) && Sc(e, t);
  }
  function eh() {
    return null;
  }
  var Ec = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ko(e) {
    this._internalRoot = e;
  }
  Ss.prototype.render = ko.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(l(409));
    ws(e, t, null, null);
  }, Ss.prototype.unmount = ko.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Un(function() {
        ws(null, e, null, null);
      }), t[en] = null;
    }
  };
  function Ss(e) {
    this._internalRoot = e;
  }
  Ss.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = la();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < pn.length && t !== 0 && t < pn[n].priority; n++) ;
      pn.splice(n, 0, e), n === 0 && ua(e);
    }
  };
  function wo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Es(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function _c() {
  }
  function th(e, t, n, r, s) {
    if (s) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var T = xs(c);
          o.call(T);
        };
      }
      var c = xc(t, r, e, 0, null, !1, !1, "", _c);
      return e._reactRootContainer = c, e[en] = c.current, Hr(e.nodeType === 8 ? e.parentNode : e), Un(), c;
    }
    for (; s = e.lastChild; ) e.removeChild(s);
    if (typeof r == "function") {
      var h = r;
      r = function() {
        var T = xs(y);
        h.call(T);
      };
    }
    var y = yo(e, 0, !1, null, null, !1, !1, "", _c);
    return e._reactRootContainer = y, e[en] = y.current, Hr(e.nodeType === 8 ? e.parentNode : e), Un(function() {
      ws(t, y, n, r);
    }), y;
  }
  function _s(e, t, n, r, s) {
    var o = n._reactRootContainer;
    if (o) {
      var c = o;
      if (typeof s == "function") {
        var h = s;
        s = function() {
          var y = xs(c);
          h.call(y);
        };
      }
      ws(t, c, e, s);
    } else c = th(n, t, e, s, r);
    return xs(c);
  }
  ia = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Mr(t.pendingLanes);
          n !== 0 && (Ws(t, n | 1), wt(t, Je()), (Se & 6) === 0 && (kr = Je() + 500, wn()));
        }
        break;
      case 13:
        Un(function() {
          var r = sn(e, 1);
          if (r !== null) {
            var s = mt();
            $t(r, e, 1, s);
          }
        }), go(e, 1);
    }
  }, Hs = function(e) {
    if (e.tag === 13) {
      var t = sn(e, 134217728);
      if (t !== null) {
        var n = mt();
        $t(t, e, 134217728, n);
      }
      go(e, 134217728);
    }
  }, sa = function(e) {
    if (e.tag === 13) {
      var t = Tn(e), n = sn(e, t);
      if (n !== null) {
        var r = mt();
        $t(n, e, t, r);
      }
      go(e, t);
    }
  }, la = function() {
    return Ne;
  }, oa = function(e, t) {
    var n = Ne;
    try {
      return Ne = e, t();
    } finally {
      Ne = n;
    }
  }, Zt = function(e, t, n) {
    switch (t) {
      case "input":
        if (je(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var s = Ui(r);
              if (!s) throw Error(l(90));
              te(r), je(r, s);
            }
          }
        }
        break;
      case "textarea":
        Ce(e, n);
        break;
      case "select":
        t = n.value, t != null && Xe(e, !!n.multiple, t, !1);
    }
  }, Ko = co, Qo = Un;
  var nh = { usingClientEntryPoint: !1, Events: [Gr, lr, Ui, bn, Jn, co] }, oi = { findFiberByHostInstance: An, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, rh = { bundleType: oi.bundleType, version: oi.version, rendererPackageName: oi.rendererPackageName, rendererConfig: oi.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Y.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Xo(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: oi.findFiberByHostInstance || eh, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var js = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!js.isDisabled && js.supportsFiber) try {
      Si = js.inject(rh), Kt = js;
    } catch {
    }
  }
  return xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = nh, xt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!wo(t)) throw Error(l(200));
    return Zd(e, t, null, n);
  }, xt.createRoot = function(e, t) {
    if (!wo(e)) throw Error(l(299));
    var n = !1, r = "", s = Ec;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = yo(e, 1, !1, null, null, n, !1, r, s), e[en] = t.current, Hr(e.nodeType === 8 ? e.parentNode : e), new ko(t);
  }, xt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = Xo(t), e = e === null ? null : e.stateNode, e;
  }, xt.flushSync = function(e) {
    return Un(e);
  }, xt.hydrate = function(e, t, n) {
    if (!Es(t)) throw Error(l(200));
    return _s(null, e, t, !0, n);
  }, xt.hydrateRoot = function(e, t, n) {
    if (!wo(e)) throw Error(l(405));
    var r = n != null && n.hydratedSources || null, s = !1, o = "", c = Ec;
    if (n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (c = n.onRecoverableError)), t = xc(t, null, e, 1, n ?? null, s, !1, o, c), e[en] = t.current, Hr(e), r) for (e = 0; e < r.length; e++) n = r[e], s = n._getVersion, s = s(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, s] : t.mutableSourceEagerHydrationData.push(
      n,
      s
    );
    return new Ss(t);
  }, xt.render = function(e, t, n) {
    if (!Es(t)) throw Error(l(200));
    return _s(null, e, t, !1, n);
  }, xt.unmountComponentAtNode = function(e) {
    if (!Es(e)) throw Error(l(40));
    return e._reactRootContainer ? (Un(function() {
      _s(null, null, e, !1, function() {
        e._reactRootContainer = null, e[en] = null;
      });
    }), !0) : !1;
  }, xt.unstable_batchedUpdates = co, xt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Es(n)) throw Error(l(200));
    if (e == null || e._reactInternals === void 0) throw Error(l(38));
    return _s(e, t, n, !1, r);
  }, xt.version = "18.3.1-next-f1338f8080-20240426", xt;
}
var Pc;
function dh() {
  if (Pc) return Eo.exports;
  Pc = 1;
  function a() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a);
      } catch (i) {
        console.error(i);
      }
  }
  return a(), Eo.exports = fh(), Eo.exports;
}
var Ac;
function hh() {
  if (Ac) return Ts;
  Ac = 1;
  var a = dh();
  return Ts.createRoot = a.createRoot, Ts.hydrateRoot = a.hydrateRoot, Ts;
}
var ph = hh();
const mh = (() => {
  const a = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", l = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], f = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, v = 7, p = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], g = ["e", "B", "G", "D", "A", "E"], S = ["ohut e", "B", "G", "D", "A", "paksu E"], j = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], x = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], C = {
    mp: {
      name: "mollipentatoninen",
      base: j,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: j,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: j,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: j,
      add: [[2, "2"], [8, "♭6"]],
      hint: "Aiolinen on luonnollinen molli."
    },
    locrian: {
      name: "lokrinen",
      base: [[0, "1"], [3, "♭3"], [5, "4"], [10, "♭7"]],
      add: [[1, "♭2"], [6, "♭5"], [8, "♭6"]],
      hint: "Mollipentatoninen boksi toimii vertailukohtana. Lokrinen käyttää puhtaan kvintin tilalla alennettua kvinttiä."
    },
    majp: {
      name: "duuripentatoninen",
      base: x,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: x,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: x,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: x,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, M = 26, R = 72, P = 30, N = 54, W = 34, A = 11, $ = (M + R) / 2, Y = P + (u.length - 1) * W + 30, G = (D) => R + D * N, K = (D) => D === 0 ? $ : G(D) - N / 2, re = (D) => P + D * W;
  function he(D, V, O) {
    const J = i.indexOf(a[D][0]) + Number(O.slice(-1)) - 1, ce = J % i.length, te = l[ce] + 12 * Math.floor(J / i.length), ie = D + V - te;
    return i[ce] + (ie < 0 ? "♭" : "♯").repeat(Math.abs(ie));
  }
  function Me(D) {
    return [...D.base, ...D.add].sort((V, O) => V[0] - O[0]);
  }
  function xe(D, V, O) {
    const J = V + (O ? 1 : 0), ce = p[J % p.length], te = Math.min(...ce.map(([je]) => je)), ie = Math.max(...ce.map(([, je]) => je));
    let ge = (D - f % 12 + 12) % 12 - (O ? 8 : 5) + 12 * Math.floor(J / p.length);
    return te + ge < 0 && (ge += 12), ie + ge > d.pentatonic && (ge -= 12), {
      strings: ce.map((je) => je.map((Qe) => Qe + ge)),
      start: te + ge,
      end: ie + ge
    };
  }
  function He(D, V, O) {
    const J = O[V], ce = (D + J - f % 12 + 12) % 12, te = f + ce - J, ie = u.map((ne, ve) => {
      const ge = V + (u.length - 1 - ve) * 3;
      return [ge, ge + 1, ge + 2].map((je) => {
        const Qe = Math.floor(je / O.length), Fe = O[je % O.length];
        return te + Fe + 12 * Qe - ne;
      });
    });
    return {
      strings: ie,
      start: Math.min(...ie.map((ne) => ne[0])),
      end: Math.max(...ie.map((ne) => ne.at(-1)))
    };
  }
  function De(D, V) {
    const O = [], J = Math.ceil(-D.end / 12) * 12;
    for (let te = J; D.start + te <= V; te += 12) {
      const ie = D.strings.map((ve) => ve.map((ge) => ge + te).filter((ge) => ge >= 0 && ge <= V)), ne = ie.flat();
      O.push({
        strings: ie,
        start: Math.min(...ne),
        end: Math.max(...ne),
        partial: D.start + te < 0 || D.end + te > V
      });
    }
    const ce = O.filter((te) => !te.partial);
    return ce.length ? ce : O;
  }
  function Re(D) {
    return Me(D).length === v;
  }
  function Be(D, V, O) {
    const J = Re(V);
    D.querySelector('[value="3nps"]').disabled = !J, D.value = J ? O ?? "3nps" : "pentatonic";
  }
  function Ke(D, V, O, J, ce) {
    const te = Me(V).map(([ie]) => ie);
    return J.map((ie) => {
      const ne = ie - 1, ve = O === "3nps" ? He(D, ne, te) : xe(D, ne, V.base === x), ge = ce === void 0 ? [ve] : De(ve, ce);
      return { number: ie, positions: ge };
    });
  }
  function Le(D, V) {
    const O = D.getBoundingClientRect(), J = D.querySelectorAll(V);
    let ce = 1 / 0;
    J.forEach((te) => {
      const ie = te.getBoundingClientRect();
      let ne = 0;
      ie.left < O.left ? ne = ie.left - O.left - 8 : ie.right > O.right && (ne = ie.right - O.right + 8), Math.abs(ne) < Math.abs(ce) && (ce = ne);
    }), Number.isFinite(ce) && (D.scrollLeft += ce);
  }
  function Ee(D, V = !1) {
    const O = D === "3nps" ? v : p.length;
    return Array.from({ length: O }, (J, ce) => {
      const te = ce + 1;
      return '<label class="box-toggle" data-box="' + te + '"><input type="checkbox" value="' + te + '"' + (V && ce === 0 ? " checked" : "") + "> Boksi " + te + "</label>";
    }).join("");
  }
  function U(D, V) {
    const O = Me(V), J = new Map(O.map(([te, ie]) => [te, he(D, te, ie)])), ce = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return O.flatMap(([te, ie]) => ce.flatMap(({ suffix: ne, base: ve }) => {
      const ge = ve.map(([je]) => J.get((te + je) % 12));
      return ge.every(Boolean) ? {
        root: (D + te) % 12,
        degree: Number(String(ie).replace(/\D/g, "")),
        name: ge[0] + ne,
        notes: ge,
        base: ve,
        add: []
      } : [];
    }));
  }
  function ee(D, V) {
    const O = D.base.map(([te]) => (D.root + te) % 12), J = u.map((te) => {
      const ie = [];
      for (let ne = 0; ne <= V; ne++) {
        const ve = (te + ne) % 12;
        O.includes(ve) && ie.push({ fret: ne, pitch: ve });
      }
      return ie;
    }), ce = [];
    for (let te = 0; te <= J.length - 3; te++)
      for (const ie of J[te])
        for (const ne of J[te + 1])
          if (ie.pitch !== ne.pitch)
            for (const ve of J[te + 2]) {
              if (ve.pitch === ie.pitch || ve.pitch === ne.pitch) continue;
              const ge = [ie.fret, ne.fret, ve.fret], je = Math.min(...ge), Qe = Math.max(...ge);
              if (Qe - je > 3) continue;
              const Fe = Array(u.length).fill(null);
              Fe.splice(te, 3, ...ge), ce.push({ strings: Fe, low: je, high: Qe });
            }
    return ce.sort((te, ie) => te.high - ie.high || te.low - ie.low);
  }
  const H = {
    "0:": [null, 3, 2, 0, 1, 0],
    "2:": [null, null, 0, 2, 3, 2],
    "4:": [0, 2, 2, 1, 0, 0],
    "7:": [3, 2, 0, 0, 0, 3],
    "9:": [null, 0, 2, 2, 2, 0],
    "2:m": [null, null, 0, 2, 3, 1],
    "4:m": [0, 2, 2, 0, 0, 0],
    "9:m": [null, 0, 2, 2, 1, 0],
    "0:7": [null, 3, 2, 3, 1, 0],
    "2:7": [null, null, 0, 2, 1, 2],
    "4:7": [0, 2, 0, 1, 0, 0],
    "7:7": [3, 2, 0, 0, 0, 1],
    "9:7": [null, 0, 2, 0, 2, 0],
    "11:7": [null, 2, 1, 2, 0, 2],
    "2:m7": [null, null, 0, 2, 1, 1],
    "4:m7": [0, 2, 0, 0, 0, 0],
    "9:m7": [null, 0, 2, 0, 1, 0],
    "0:maj7": [null, 3, 2, 0, 0, 0],
    "2:maj7": [null, null, 0, 2, 2, 2],
    "4:maj7": [0, 2, 1, 1, 0, 0],
    "5:maj7": [null, null, 3, 2, 1, 0],
    "7:maj7": [3, 2, 0, 0, 0, 2],
    "9:maj7": [null, 0, 2, 1, 2, 0],
    "2:5": [null, null, 0, 2, 3, null]
  }, w = [
    { string: 0, openPC: 4, shapes: {
      "": [0, 2, 2, 1, 0, 0],
      m: [0, 2, 2, 0, 0, 0],
      7: [0, 2, 0, 1, 0, 0],
      m7: [0, 2, 0, 0, 0, 0],
      maj7: [0, null, 1, 1, 0, null],
      9: [0, 2, 0, 1, 0, 2],
      "m7♭5": [0, null, 0, 0, -1, null],
      "°": [0, 1, 2, 0, null, null],
      5: [0, 2, 2, null, null, null],
      "5♭5": [0, 1, 2, null, null, null]
    } },
    { string: 1, openPC: 9, shapes: {
      "": [null, 0, 2, 2, 2, 0],
      m: [null, 0, 2, 2, 1, 0],
      7: [null, 0, 2, 0, 2, 0],
      m7: [null, 0, 2, 0, 1, 0],
      maj7: [null, 0, 2, 1, 2, 0],
      9: [null, 0, -1, 0, 0, 0],
      "m7♭5": [null, 0, 1, 0, 1, null],
      "°": [null, 0, 1, 2, 1, null],
      5: [null, 0, 2, 2, null, null],
      "5♭5": [null, 0, 1, 2, null, null]
    } }
  ];
  function L(D, V) {
    const O = H[D + ":" + V];
    if (O) return { frets: O, barre: null };
    let J = null;
    return w.forEach(({ string: ce, openPC: te, shapes: ie }) => {
      const ne = ie[V];
      if (!ne) return;
      let ve = (D - te + 12) % 12;
      if (ve + Math.min(...ne.filter((Qe) => Qe !== null)) < 0 && (ve += 12), J && J.fret <= ve) return;
      const ge = ne.map((Qe) => Qe === null ? null : ve + Qe), je = ve > 0 && ne.at(-1) === 0 ? { fret: ve, from: ce, to: ne.length - 1 } : null;
      J = { fret: ve, frets: ge, barre: je };
    }), J && { frets: J.frets, barre: J.barre };
  }
  function ue(D, { frets: V, barre: O }, J) {
    const ge = [...u].reverse(), je = V.filter((Ce) => Ce > 0), Fe = !je.length || Math.max(...je) <= 4 && (V.includes(0) || Math.min(...je) === 1) ? 1 : Math.min(...je), $e = (Ce) => 24 + Ce * 14, Xe = (Ce) => 30 + (Ce - Fe) * 18 + 18 / 2, Tt = 102;
    let Ue = '<svg class="chord-svg" viewBox="0 0 108 ' + (Tt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + J + "-ote paksusta kielestä ohueen: " + V.map((Ce) => Ce ?? "x").join(" ") + '">';
    for (let Ce = 0; Ce <= 4; Ce++)
      Ue += '<line class="' + (Ce === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + $e(0) + '" y1="' + (30 + Ce * 18) + '" x2="' + $e(5) + '" y2="' + (30 + Ce * 18) + '"/>';
    return V.forEach((Ce, be) => {
      Ue += '<line class="string" x1="' + $e(be) + '" y1="30" x2="' + $e(be) + '" y2="' + Tt + '"/>';
    }), Fe > 1 && (Ue += '<text class="fret-label" x="15" y="' + (Xe(Fe) + 4) + '">' + Fe + "</text>"), O && (Ue += '<rect class="barre" x="' + ($e(O.from) - 6.5) + '" y="' + (Xe(O.fret) - 6.5) + '" width="' + ((O.to - O.from) * 14 + 13) + '" height="13" rx="6.5"/>'), V.forEach((Ce, be) => {
      if (Ce === null) {
        Ue += '<text class="marker" x="' + $e(be) + '" y="22">×</text>';
        return;
      }
      const Ut = (ge[be] + Ce) % 12 === D;
      if (Ce === 0) {
        Ue += '<circle class="open' + (Ut ? " root-open" : "") + '" cx="' + $e(be) + '" cy="18" r="4.5"/>';
        return;
      }
      O && Ce === O.fret && be >= O.from && be <= O.to && !Ut || (Ue += '<circle class="' + (Ut ? "root" : "tone") + '" cx="' + $e(be) + '" cy="' + Xe(Ce) + '" r="6.5"/>');
    }), Ue + "</svg>";
  }
  function de(D, V) {
    const O = new URLSearchParams(location.search), J = a.indexOf(O.get("toonikka")), ce = O.get("asteikko");
    return {
      rootPC: J === -1 ? D : J,
      scaleId: Object.hasOwn(C, ce) ? ce : V
    };
  }
  function pe(D, V, O) {
    return D + "?" + new URLSearchParams({ toonikka: a[V], asteikko: O });
  }
  function me(D, V, O, {
    boxes: J = [],
    onlyBoxNotes: ce = !1,
    automatic: te = !0,
    focusDegree: ie = "",
    grip: ne = null,
    barre: ve = null,
    label: ge = a[D] + " " + V.name,
    notes: je = null,
    targets: Qe = !1,
    muteFret: Fe = null
  } = {}) {
    const $e = G(O), Xe = $e + 48, Tt = Xe + 28, Ue = P - 14, Ce = re(u.length - 1) + 14, be = Ce - Ue, Ut = te ? 680 : Math.ceil(Tt * 0.64), Ln = J.flatMap((ae) => ae.positions), At = {};
    V.base.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !1 }), V.add.forEach(([ae, ye]) => At[(D + ae) % 12] = { deg: ye, added: !0 });
    const bt = u.map((ae, ye) => !!ne && ne[ye] === null), Vt = !!ne && Fe !== null, Wt = S.filter((ae, ye) => bt[ye]).reverse(), jr = ge + ". " + O + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Wt.length ? " Soittamatta jäävät kielet: " + Wt.join(", ") + "." : "");
    let oe = '<svg viewBox="0 0 ' + Tt + " " + Y + '" style="min-width:' + Ut + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Qe ? "group" : "img") + '" aria-label="' + jr + '">';
    oe += '<rect x="' + M + '" y="' + Ue + '" width="' + (R - M) + '" height="' + be + '" rx="6" fill="#2a2338"/>', oe += '<rect x="' + R + '" y="' + Ue + '" width="' + ($e - R) + '" height="' + be + '" fill="#231a12"/>', oe += '<rect x="' + $e + '" y="' + Ue + '" width="' + (Tt - $e - 4) + '" height="' + be + '" rx="8" fill="#32251e"/>';
    for (let ae = 1; ae <= O; ae++)
      oe += '<line x1="' + G(ae) + '" y1="' + Ue + '" x2="' + G(ae) + '" y2="' + Ce + '" stroke="#6f5b47" stroke-width="2"/>';
    oe += '<rect x="' + (R - 3) + '" y="' + Ue + '" width="6" height="' + be + '" rx="2" fill="#d8cbb6"/>', oe += '<rect x="' + (Xe - 11) + '" y="' + (Ue + 3) + '" width="22" height="' + (be - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', oe += '<rect x="' + (Xe - 4) + '" y="' + (Ue + 7) + '" width="3" height="' + (be - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const Jt = (Ue + Ce) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((ae) => ae <= O).forEach((ae) => oe += '<circle cx="' + K(ae) + '" cy="' + Jt + '" r="5.5" fill="#7a6550"/>');
    for (let ae = 12; ae <= O; ae += 12)
      oe += '<circle cx="' + K(ae) + '" cy="' + (Jt - W) + '" r="5.5" fill="#7a6550"/>', oe += '<circle cx="' + K(ae) + '" cy="' + (Jt + W) + '" r="5.5" fill="#7a6550"/>';
    oe += '<text x="' + $ + '" y="' + (Y - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', oe += '<text x="' + R + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', oe += '<text x="' + Xe + '" y="' + (Y - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let ae = 1; ae <= O; ae++)
      oe += '<text x="' + K(ae) + '" y="' + (Y - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + ae + "</text>";
    if (J.forEach(({ number: ae, positions: ye }) => {
      ye.forEach((ke) => {
        const Ae = ke.partial ? "box-highlight box-partial" : "box-highlight";
        oe += '<g class="' + Ae + '" data-box="' + ae + '" aria-hidden="true">';
        const et = ke.strings.find((ht) => ht.length), Zt = (K(et[0]) + K(et.at(-1))) / 2;
        oe += '<text class="box-number" x="' + Zt + '" y="12">' + ae + "</text>", ke.strings.forEach((ht, Ht) => {
          if (!ht.length) return;
          const Xn = K(ht[0]) - 16, bn = K(ht.at(-1)) - K(ht[0]) + 32;
          oe += '<rect class="box-band" x="' + Xn + '" y="' + (re(Ht) - 14) + '" width="' + bn + '" height="28" rx="14"/>';
        }), oe += "</g>";
      });
    }), u.forEach((ae, ye) => {
      const ke = 1 + ye * 0.45, Ae = re(ye), et = bt[ye] && !Vt;
      et ? oe += '<text class="muted-mark" x="' + $ + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : bt[ye] && Fe === 0 || (oe += '<line x1="' + (M + 4) + '" y1="' + Ae + '" x2="' + (R - 4) + '" y2="' + Ae + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), oe += "<g" + (et ? ' opacity=".35"' : "") + ">", oe += '<line x1="' + R + '" y1="' + Ae + '" x2="' + (Xe + 5) + '" y2="' + Ae + '" stroke="#b9b9c4" stroke-width="' + ke.toFixed(2) + '"/>', oe += '<circle cx="' + (Xe + 5) + '" cy="' + Ae + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', oe += "</g>", oe += '<text x="13" y="' + (Ae + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + g[ye] + "</text>";
    }), ne && ve && ve.fret >= 1 && ve.fret <= O) {
      const ae = re(ve.from), ye = re(ve.to), ke = Math.min(ae, ye) - 6, Ae = Math.max(ae, ye) + 6;
      oe += '<rect class="barre-indicator" x="' + (K(ve.fret) - 7) + '" y="' + ke + '" width="14" height="' + (Ae - ke) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Qe && (oe += '<g class="fret-targets">', u.forEach((ae, ye) => {
      for (let ke = 0; ke <= O; ke++) {
        const Ae = ke ? S[ye] + "-kieli, " + ke + ". nauha" : "vapaa " + S[ye] + "-kieli", et = ke ? N : R - M - 6;
        oe += '<rect class="fret-target" role="button" tabindex="0" data-string="' + ye + '" data-fret="' + ke + '" data-midi="' + (ae + ke) + '" aria-label="' + Ae + '" x="' + (K(ke) - et / 2) + '" y="' + (re(ye) - W / 2) + '" width="' + et + '" height="' + W + '" fill="transparent"/>';
      }
    }), oe += "</g>"), (je ?? []).forEach(({ string: ae, fret: ye, label: ke, kind: Ae }) => {
      oe += '<g class="octave-note octave-' + Ae + '">', oe += '<circle cx="' + K(ye) + '" cy="' + re(ae) + '" r="' + A + '"/>', oe += '<text x="' + K(ye) + '" y="' + (re(ae) + 3.5) + '" font-size="' + (ke.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + ke + "</text>", oe += "</g>";
    }), ne && (oe += '<g class="grip-notes">'), (je ? [] : u).forEach((ae, ye) => {
      for (let ke = 0; ke <= O; ke++) {
        const Ae = (ae + ke) % 12;
        if (!(Ae in At) || ne && ne[ye] !== ke || ce && !Ln.some(({ strings: bn }) => {
          const Jn = bn[ye];
          return Jn.length > 0 && ke >= Jn[0] && ke <= Jn.at(-1);
        })) continue;
        const et = At[Ae], Zt = et.deg === "1", ht = et.added ? "#f0a13c" : Zt ? "#4b2fd6" : "#6d4aff", Ht = et.added ? "#1a1430" : "#fff";
        et.deg === ie && (oe += '<circle class="focus-note" cx="' + K(ke) + '" cy="' + re(ye) + '" r="14.5"/>');
        const Xn = ne ? ' data-string="' + (ye + 1) + '" data-fret="' + ke + '" data-degree="' + et.deg + '"' : "";
        oe += "<circle" + Xn + ' cx="' + K(ke) + '" cy="' + re(ye) + '" r="' + A + '" fill="' + ht + '" stroke="' + (Zt ? "#fff" : "#1a1430") + '" stroke-width="' + (Zt ? 2.5 : 1) + '"/>', oe += '<text x="' + K(ke) + '" y="' + (re(ye) + 3.5) + '" font-size="' + (et.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Ht + '" text-anchor="middle">' + et.deg + "</text>";
      }
    }), ne && (oe += "</g>"), Vt && bt.forEach((ae, ye) => {
      if (!ae) return;
      const ke = K(Fe), Ae = re(ye);
      oe += '<g class="muted-mark grip-mute" data-string="' + (ye + 1) + '" data-fret="' + Fe + '">', oe += '<circle cx="' + ke + '" cy="' + Ae + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', oe += '<text x="' + ke + '" y="' + (Ae + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', oe += "</g>";
    }), oe += "</svg>", oe;
  }
  return {
    CHROM: a,
    OPEN_PITCHES: u,
    PENT_MAJ: x,
    SCALES: C,
    noteName: he,
    scaleNotes: Me,
    scaleTriads: U,
    triadGrips: ee,
    chordGrip: L,
    renderChordDiagram: ue,
    selectionFromURL: de,
    selectionHref: pe,
    renderBoard: me,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: Re,
    syncBoxSystem: Be,
    fingeringBoxes: Ke,
    boxOptions: Ee,
    revealPositions: Le
  };
})();
globalThis.MusicMapFretboard = mh;
function To(a) {
  return 440 * Math.pow(2, (a - 69) / 12);
}
function vh(a) {
  return 69 + 12 * Math.log2(a / 440);
}
function yh(a) {
  const i = vh(a), l = Math.round(i), u = (i - l) * 100;
  return { midi: l, cents: u };
}
const Yc = globalThis.MusicMapFretboard, gh = (a) => (a % 12 + 12) % 12, kh = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], wh = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], xh = (a, i = !1, l = !1) => (i ? wh : kh)[gh(a)] + (l ? Math.floor(a / 12) - 1 : ""), Ao = ["ohut E", "B", "G", "D", "A", "paksu E"], Sh = (a) => a === 0 ? "vapaa kieli" : `${a}. nauha`, Eh = (a, i) => ({ string: a, fret: i, midi: Yc.OPEN_PITCHES[a] + i });
function _h(a, i, l) {
  return [...a].sort((u, f) => u - f).flatMap((u) => Array.from({ length: Math.max(0, l - i + 1) }, (f, d) => Eh(u, i + d)));
}
const ci = (a) => `${a.string}:${a.fret}`, jh = 4e3;
class zc extends Error {
  name = "MicSetupError";
}
async function Th(a, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new zc("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const l = {
    audio: {
      deviceId: a ? { exact: a } : void 0,
      // Selaimen puheenkäsittely vääristäisi kitaran sävelkorkeuden ja vaimentaisi soivan sävelen.
      echoCancellation: !1,
      noiseSuppression: !1,
      autoGainControl: !1,
      // Äänikortin soitintulo voi olla toinen kanava; mono-pyyntö summaisi kanavat puoleen tasoon.
      channelCount: { ideal: 2 }
    },
    video: !1
  }, u = await navigator.mediaDevices.getUserMedia(l);
  let f;
  try {
    if (f = i ? i() : new AudioContext(), f.state !== "running") {
      let S;
      await Promise.race([
        f.resume(),
        new Promise((j, x) => {
          S = setTimeout(() => x(new zc("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), jh);
        })
      ]).finally(() => clearTimeout(S));
    }
    const d = f.createMediaStreamSource(u), v = f, p = u.getAudioTracks?.()[0] ?? u.getTracks()[0], g = p?.getSettings?.() ?? {};
    return {
      context: f,
      source: d,
      stream: u,
      label: p?.label ?? "",
      deviceId: g.deviceId ?? "",
      channelCount: g.channelCount ?? 1,
      stop: () => {
        u.getTracks().forEach((S) => S.stop()), d.disconnect(), i || v.close().catch(() => {
        });
      }
    };
  } catch (d) {
    throw u.getTracks().forEach((v) => v.stop()), i || await f?.close().catch(() => {
    }), d;
  }
}
async function Ch() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Co, Ic;
function Nh() {
  if (Ic) return Co;
  Ic = 1;
  function a(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var l = new Array(this.size * 2), u = 0; u < l.length; u += 2) {
      const S = Math.PI * u / this.size;
      l[u] = Math.cos(S), l[u + 1] = -Math.sin(S);
    }
    this.table = l;
    for (var f = 0, d = 1; this.size > d; d <<= 1)
      f++;
    this._width = f % 2 === 0 ? f - 1 : f, this._bitrev = new Array(1 << this._width);
    for (var v = 0; v < this._bitrev.length; v++) {
      this._bitrev[v] = 0;
      for (var p = 0; p < this._width; p += 2) {
        var g = this._width - p - 2;
        this._bitrev[v] |= (v >>> p & 3) << g;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Co = a, a.prototype.fromComplexArray = function(l, u) {
    for (var f = u || new Array(l.length >>> 1), d = 0; d < l.length; d += 2)
      f[d >>> 1] = l[d];
    return f;
  }, a.prototype.createComplexArray = function() {
    const l = new Array(this._csize);
    for (var u = 0; u < l.length; u++)
      l[u] = 0;
    return l;
  }, a.prototype.toComplexArray = function(l, u) {
    for (var f = u || this.createComplexArray(), d = 0; d < f.length; d += 2)
      f[d] = l[d >>> 1], f[d + 1] = 0;
    return f;
  }, a.prototype.completeSpectrum = function(l) {
    for (var u = this._csize, f = u >>> 1, d = 2; d < f; d += 2)
      l[u - d] = l[d], l[u - d + 1] = -l[d + 1];
  }, a.prototype.transform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, a.prototype.realTransform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, a.prototype.inverseTransform = function(l, u) {
    if (l === u)
      throw new Error("Input and output buffers must be different");
    this._out = l, this._data = u, this._inv = 1, this._transform4();
    for (var f = 0; f < l.length; f++)
      l[f] /= this.size;
    this._out = null, this._data = null;
  }, a.prototype._transform4 = function() {
    var l = this._out, u = this._csize, f = this._width, d = 1 << f, v = u / d << 1, p, g, S = this._bitrev;
    if (v === 4)
      for (p = 0, g = 0; p < u; p += v, g++) {
        const N = S[g];
        this._singleTransform2(p, N, d);
      }
    else
      for (p = 0, g = 0; p < u; p += v, g++) {
        const N = S[g];
        this._singleTransform4(p, N, d);
      }
    var j = this._inv ? -1 : 1, x = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      v = u / d << 1;
      var C = v >>> 2;
      for (p = 0; p < u; p += v)
        for (var M = p + C, R = p, P = 0; R < M; R += 2, P += d) {
          const N = R, W = N + C, A = W + C, $ = A + C, Y = l[N], G = l[N + 1], K = l[W], re = l[W + 1], he = l[A], Me = l[A + 1], xe = l[$], He = l[$ + 1], De = Y, Re = G, Be = x[P], Ke = j * x[P + 1], Le = K * Be - re * Ke, Ee = K * Ke + re * Be, U = x[2 * P], ee = j * x[2 * P + 1], H = he * U - Me * ee, w = he * ee + Me * U, L = x[3 * P], ue = j * x[3 * P + 1], de = xe * L - He * ue, pe = xe * ue + He * L, me = De + H, D = Re + w, V = De - H, O = Re - w, J = Le + de, ce = Ee + pe, te = j * (Le - de), ie = j * (Ee - pe), ne = me + J, ve = D + ce, ge = me - J, je = D - ce, Qe = V + ie, Fe = O - te, $e = V - ie, Xe = O + te;
          l[N] = ne, l[N + 1] = ve, l[W] = Qe, l[W + 1] = Fe, l[A] = ge, l[A + 1] = je, l[$] = $e, l[$ + 1] = Xe;
        }
    }
  }, a.prototype._singleTransform2 = function(l, u, f) {
    const d = this._out, v = this._data, p = v[u], g = v[u + 1], S = v[u + f], j = v[u + f + 1], x = p + S, C = g + j, M = p - S, R = g - j;
    d[l] = x, d[l + 1] = C, d[l + 2] = M, d[l + 3] = R;
  }, a.prototype._singleTransform4 = function(l, u, f) {
    const d = this._out, v = this._data, p = this._inv ? -1 : 1, g = f * 2, S = f * 3, j = v[u], x = v[u + 1], C = v[u + f], M = v[u + f + 1], R = v[u + g], P = v[u + g + 1], N = v[u + S], W = v[u + S + 1], A = j + R, $ = x + P, Y = j - R, G = x - P, K = C + N, re = M + W, he = p * (C - N), Me = p * (M - W), xe = A + K, He = $ + re, De = Y + Me, Re = G - he, Be = A - K, Ke = $ - re, Le = Y - Me, Ee = G + he;
    d[l] = xe, d[l + 1] = He, d[l + 2] = De, d[l + 3] = Re, d[l + 4] = Be, d[l + 5] = Ke, d[l + 6] = Le, d[l + 7] = Ee;
  }, a.prototype._realTransform4 = function() {
    var l = this._out, u = this._csize, f = this._width, d = 1 << f, v = u / d << 1, p, g, S = this._bitrev;
    if (v === 4)
      for (p = 0, g = 0; p < u; p += v, g++) {
        const ae = S[g];
        this._singleRealTransform2(p, ae >>> 1, d >>> 1);
      }
    else
      for (p = 0, g = 0; p < u; p += v, g++) {
        const ae = S[g];
        this._singleRealTransform4(p, ae >>> 1, d >>> 1);
      }
    var j = this._inv ? -1 : 1, x = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      v = u / d << 1;
      var C = v >>> 1, M = C >>> 1, R = M >>> 1;
      for (p = 0; p < u; p += v)
        for (var P = 0, N = 0; P <= R; P += 2, N += d) {
          var W = p + P, A = W + M, $ = A + M, Y = $ + M, G = l[W], K = l[W + 1], re = l[A], he = l[A + 1], Me = l[$], xe = l[$ + 1], He = l[Y], De = l[Y + 1], Re = G, Be = K, Ke = x[N], Le = j * x[N + 1], Ee = re * Ke - he * Le, U = re * Le + he * Ke, ee = x[2 * N], H = j * x[2 * N + 1], w = Me * ee - xe * H, L = Me * H + xe * ee, ue = x[3 * N], de = j * x[3 * N + 1], pe = He * ue - De * de, me = He * de + De * ue, D = Re + w, V = Be + L, O = Re - w, J = Be - L, ce = Ee + pe, te = U + me, ie = j * (Ee - pe), ne = j * (U - me), ve = D + ce, ge = V + te, je = O + ne, Qe = J - ie;
          if (l[W] = ve, l[W + 1] = ge, l[A] = je, l[A + 1] = Qe, P === 0) {
            var Fe = D - ce, $e = V - te;
            l[$] = Fe, l[$ + 1] = $e;
            continue;
          }
          if (P !== R) {
            var Xe = O, Tt = -J, Ue = D, Ce = -V, be = -j * ne, Ut = -j * ie, Ln = -j * te, At = -j * ce, bt = Xe + be, Vt = Tt + Ut, Wt = Ue + At, jr = Ce - Ln, oe = p + M - P, Jt = p + C - P;
            l[oe] = bt, l[oe + 1] = Vt, l[Jt] = Wt, l[Jt + 1] = jr;
          }
        }
    }
  }, a.prototype._singleRealTransform2 = function(l, u, f) {
    const d = this._out, v = this._data, p = v[u], g = v[u + f], S = p + g, j = p - g;
    d[l] = S, d[l + 1] = 0, d[l + 2] = j, d[l + 3] = 0;
  }, a.prototype._singleRealTransform4 = function(l, u, f) {
    const d = this._out, v = this._data, p = this._inv ? -1 : 1, g = f * 2, S = f * 3, j = v[u], x = v[u + f], C = v[u + g], M = v[u + S], R = j + C, P = j - C, N = x + M, W = p * (x - M), A = R + N, $ = P, Y = -W, G = R - N, K = P, re = W;
    d[l] = A, d[l + 1] = 0, d[l + 2] = $, d[l + 3] = Y, d[l + 4] = G, d[l + 5] = 0, d[l + 6] = K, d[l + 7] = re;
  }, Co;
}
var Mh = Nh();
const Rh = /* @__PURE__ */ sh(Mh);
class mi {
  /** @private @readonly @type {number} */
  _inputLength;
  /** @private @type {FFT} */
  _fft;
  /** @private @type {(size: number) => T} */
  _bufferSupplier;
  /** @private @type {T} */
  _paddedInputBuffer;
  /** @private @type {T} */
  _transformBuffer;
  /** @private @type {T} */
  _inverseBuffer;
  /**
   * A helper method to create an {@link Autocorrelator} using
   * {@link Float32Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {Autocorrelator<Float32Array>}
   */
  static forFloat32Array(i) {
    return new mi(
      i,
      (l) => new Float32Array(l)
    );
  }
  /**
   * A helper method to create an {@link Autocorrelator} using
   * {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {Autocorrelator<Float64Array>}
   */
  static forFloat64Array(i) {
    return new mi(
      i,
      (l) => new Float64Array(l)
    );
  }
  /**
   * A helper method to create an {@link Autocorrelator} using `number[]`
   * buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {Autocorrelator<number[]>}
   */
  static forNumberArray(i) {
    return new mi(i, (l) => Array(l));
  }
  /**
   * Constructs a new {@link Autocorrelator} able to handle input arrays of the
   * given length.
   *
   * @param inputLength {number} the input array length to support. This
   * `Autocorrelator` will only support operation on arrays of this length.
   * @param bufferSupplier {(length: number) => T} the function to use for
   * creating buffers, accepting the length of the buffer to create and
   * returning a new buffer of that length. The values of the returned buffer
   * need not be initialized in any particular way.
   */
  constructor(i, l) {
    if (i < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = i, this._fft = new Rh(Ah(2 * i)), this._bufferSupplier = l, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
  }
  /**
   * Returns the supported input length.
   *
   * @returns {number} the supported input length
   */
  get inputLength() {
    return this._inputLength;
  }
  /**
   * Autocorrelates the given input data.
   *
   * @param input {ArrayLike<number>} the input data to autocorrelate
   * @param output {T} the output buffer into which to write the autocorrelated
   * data. If not provided, a new buffer will be created.
   * @returns {T} `output`
   */
  autocorrelate(i, l = this._bufferSupplier(i.length)) {
    if (i.length !== this._inputLength)
      throw new Error(
        `Input must have length ${this._inputLength} but had length ${i.length}`
      );
    for (let f = 0; f < i.length; f++)
      this._paddedInputBuffer[f] = i[f];
    for (let f = i.length; f < this._paddedInputBuffer.length; f++)
      this._paddedInputBuffer[f] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const u = this._transformBuffer;
    for (let f = 0; f < u.length; f += 2)
      u[f] = u[f] * u[f] + u[f + 1] * u[f + 1], u[f + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let f = 0; f < i.length; f++)
      l[f] = this._inverseBuffer[2 * f];
    return l;
  }
}
function Lh(a) {
  const i = [];
  let l = !1, u = -1 / 0, f = -1;
  for (let d = 1; d < a.length - 1; d++)
    a[d - 1] <= 0 && a[d] > 0 ? (l = !0, f = d, u = a[d]) : a[d - 1] > 0 && a[d] <= 0 ? (l = !1, f !== -1 && i.push(f)) : l && a[d] > u && (u = a[d], f = d);
  return i;
}
function Ph(a, i) {
  const [l, u, f] = [a - 1, a, a + 1], [d, v, p] = [i[l], i[u], i[f]], g = d / 2 - v + p / 2, S = -(d / 2) * (u + f) + v * (l + f) - p / 2 * (l + u), j = d * u * f / 2 - v * l * f + p * l * u / 2, x = -S / (2 * g), C = g * x * x + S * x + j;
  return [x, C];
}
class vi {
  /** @private @type {Autocorrelator<T>} */
  _autocorrelator;
  /** @private @type {T} */
  _nsdfBuffer;
  /** @private @type {number} */
  _clarityThreshold = 0.9;
  /** @private @type {number} */
  _minVolumeAbsolute = 0;
  /** @private @type {number} */
  _maxInputAmplitude = 1;
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float32Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float32Array>}
   */
  static forFloat32Array(i) {
    return new vi(i, (l) => new Float32Array(l));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new vi(i, (l) => new Float64Array(l));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new vi(i, (l) => Array(l));
  }
  /**
   * Constructs a new {@link PitchDetector} able to handle input arrays of the
   * given length.
   *
   * @param inputLength {number} the input array length to support. This
   * `PitchDetector` will only support operation on arrays of this length.
   * @param bufferSupplier {(inputLength: number) => T} the function to use for
   * creating buffers, accepting the length of the buffer to create and
   * returning a new buffer of that length. The values of the returned buffer
   * need not be initialized in any particular way.
   */
  constructor(i, l) {
    this._autocorrelator = new mi(i, l), this._nsdfBuffer = l(i);
  }
  /**
   * Returns the supported input length.
   *
   * @returns {number} the supported input length
   */
  get inputLength() {
    return this._autocorrelator.inputLength;
  }
  /**
   * Sets the clarity threshold used when identifying the correct pitch (the constant
   * `k` from the MPM paper). The value must be between 0 (exclusive) and 1
   * (inclusive), with the most suitable range being between 0.8 and 1.
   *
   * @param threshold {number} the clarity threshold
   */
  set clarityThreshold(i) {
    if (!Number.isFinite(i) || i <= 0 || i > 1)
      throw new Error("clarityThreshold must be a number in the range (0, 1]");
    this._clarityThreshold = i;
  }
  /**
   * Sets the minimum detectable volume, as an absolute number between 0 and
   * `maxInputAmplitude`, inclusive, to consider in a sample when detecting the
   * pitch. If a sample fails to meet this minimum volume, `findPitch` will
   * return a clarity of 0.
   *
   * Volume is calculated as the RMS (root mean square) of the input samples.
   *
   * @param volume {number} the minimum volume as an absolute amplitude value
   */
  set minVolumeAbsolute(i) {
    if (!Number.isFinite(i) || i < 0 || i > this._maxInputAmplitude)
      throw new Error(
        `minVolumeAbsolute must be a number in the range [0, ${this._maxInputAmplitude}]`
      );
    this._minVolumeAbsolute = i;
  }
  /**
   * Sets the minimum volume using a decibel measurement. Must be less than or
   * equal to 0: 0 indicates the loudest possible sound (see
   * `maxInputAmplitude`), -10 is a sound with a tenth of the volume of the
   * loudest possible sound, etc.
   *
   * Volume is calculated as the RMS (root mean square) of the input samples.
   *
   * @param db {number} the minimum volume in decibels, with 0 being the loudest
   * sound
   */
  set minVolumeDecibels(i) {
    if (!Number.isFinite(i) || i > 0)
      throw new Error("minVolumeDecibels must be a number <= 0");
    this._minVolumeAbsolute = this._maxInputAmplitude * 10 ** (i / 10);
  }
  /**
   * Sets the maximum amplitude of an input reading. Must be greater than 0.
   *
   * @param amplitude {number} the maximum amplitude (absolute value) of an input reading
   */
  set maxInputAmplitude(i) {
    if (!Number.isFinite(i) || i <= 0)
      throw new Error("maxInputAmplitude must be a number > 0");
    this._maxInputAmplitude = i;
  }
  /**
   * Returns the pitch detected using McLeod Pitch Method (MPM) along with a
   * measure of its clarity.
   *
   * The clarity is a value between 0 and 1 (potentially inclusive) that
   * represents how "clear" the pitch was. A clarity value of 1 indicates that
   * the pitch was very distinct, while lower clarity values indicate less
   * definite pitches.
   *
   * @param input {ArrayLike<number>} the time-domain input data
   * @param sampleRate {number} the sample rate at which the input data was
   * collected
   * @returns {[number, number]} the detected pitch, in Hz, followed by the
   * clarity. If a pitch cannot be determined from the input, such as if the
   * volume is too low (see `minVolumeAbsolute` and `minVolumeDecibels`), this
   * will be `[0, 0]`.
   */
  findPitch(i, l) {
    if (this._belowMinimumVolume(i)) return [0, 0];
    this._nsdf(i);
    const u = Lh(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const f = Math.max(...u.map((g) => this._nsdfBuffer[g])), d = u.find(
      (g) => this._nsdfBuffer[g] >= this._clarityThreshold * f
    ), [v, p] = Ph(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [l / v, Math.min(p, 1)];
  }
  /**
   * Returns whether the input audio data is below the minimum volume allowed by
   * the pitch detector.
   *
   * @private
   * @param input {ArrayLike<number>}
   * @returns {boolean}
   */
  _belowMinimumVolume(i) {
    if (this._minVolumeAbsolute === 0) return !1;
    let l = 0;
    for (let u = 0; u < i.length; u++)
      l += i[u] ** 2;
    return Math.sqrt(l / i.length) < this._minVolumeAbsolute;
  }
  /**
   * Computes the NSDF of the input and stores it in the internal buffer. This
   * is equation (9) in the McLeod pitch method paper.
   *
   * @private
   * @param input {ArrayLike<number>}
   */
  _nsdf(i) {
    this._autocorrelator.autocorrelate(i, this._nsdfBuffer);
    let l = 2 * this._nsdfBuffer[0], u;
    for (u = 0; u < this._nsdfBuffer.length && l > 0; u++)
      this._nsdfBuffer[u] = 2 * this._nsdfBuffer[u] / l, l -= i[u] ** 2 + i[i.length - u - 1] ** 2;
    for (; u < this._nsdfBuffer.length; u++)
      this._nsdfBuffer[u] = 0;
  }
}
function Ah(a) {
  return a--, a |= a >> 1, a |= a >> 2, a |= a >> 4, a |= a >> 8, a |= a >> 16, a++, a;
}
function zh(a) {
  const i = a * 0.17;
  let l = 2048;
  for (; l < i && l < 32768; ) l *= 2;
  return l;
}
const Ih = 0.05, Fh = 1.5;
class Oh {
  constructor(i, l = {}) {
    this.mic = i, this.opts = l;
    const u = i.context, f = zh(u.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let v = 0; v < (this.splitter ? d : 1); v++) {
      const p = u.createAnalyser();
      p.fftSize = f, p.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(p, v) : i.source.connect(p), this.analysers.push(p), this.buffers.push(new Float32Array(new ArrayBuffer(f * 4)));
    }
    this.shortLength = Math.min(f, Math.max(256, Math.round(u.sampleRate * Ih))), this.detector = vi.forFloat32Array(f), this.detector.minVolumeDecibels = -60;
  }
  mic;
  opts;
  analysers = [];
  splitter = null;
  detector;
  buffers = [];
  shortLength;
  rafId = null;
  running = !1;
  paused = !1;
  channel = 0;
  gate = new Dh();
  onset = new Xc();
  /** Kynnysten muuttaminen kesken kuuntelun, esimerkiksi mikrofonitestin liukusäätimistä. */
  setOptions(i) {
    Object.assign(this.opts, i);
  }
  start() {
    if (this.running) return;
    this.running = !0, this.gate.reset(), this.onset.reset();
    const i = () => {
      this.running && (this.paused || this.processFrame(performance.now()), this.rafId = requestAnimationFrame(i));
    };
    this.rafId = requestAnimationFrame(i);
  }
  stop() {
    this.running = !1, this.rafId !== null && cancelAnimationFrame(this.rafId), this.rafId = null, this.gate.reset(), this.onset.reset();
    for (const i of this.analysers) i.disconnect();
    this.splitter?.disconnect();
  }
  /** Stop processing frames without tearing down the audio graph (esimerkkiäänen ajaksi). */
  pause() {
    this.paused = !0, this.gate.reset(), this.onset.reset();
  }
  resume() {
    this.paused = !1, this.gate.reset(), this.onset.reset();
  }
  /** Uusi kysymys: edellisestä vastauksesta soimaan jäänyt sävel ei saa vastata siihen. */
  rearm() {
    this.gate.reset();
  }
  processFrame(i) {
    const {
      minClarity: l = 0.9,
      minRms: u = 0.01,
      stabilityMs: f = 240,
      centsTolerance: d = 35,
      minFreq: v = 70,
      maxFreq: p = 1450,
      onFrame: g,
      onStableNote: S
    } = this.opts, j = this.analysers.map((re, he) => (re.getFloatTimeDomainData(this.buffers[he]), Fc(this.buffers[he], this.buffers[he].length - this.shortLength))), x = j.indexOf(Math.max(...j));
    x !== this.channel && j[x] > (j[this.channel] ?? 0) * Fh && (this.channel = x);
    const C = this.buffers[this.channel], M = j[this.channel], R = Bh(C, C.length - this.shortLength), P = { rms: M, peak: R, channel: this.channel, levels: j }, N = M < u, W = this.onset.feed(M, i, u);
    if (N && Fc(C, 0) < u) {
      this.gate.feed(null, i, f, !0, !1), g?.({ ...P, status: "silent" });
      return;
    }
    const [A, $] = this.detector.findPitch(C, this.mic.context.sampleRate);
    if (!isFinite(A) || $ < l) {
      this.gate.feed(null, i, f, N, W), g?.({ ...P, status: N ? "silent" : "unclear", clarity: isFinite($) ? $ : 0 });
      return;
    }
    if (A < v || A > p) {
      this.gate.feed(null, i, f, N, W), g?.({ ...P, status: "out-of-range", frequency: A, clarity: $ });
      return;
    }
    const { midi: Y, cents: G } = yh(A);
    if (Math.abs(G) > d) {
      this.gate.feed(null, i, f, N, W), g?.({ ...P, status: "off-pitch", frequency: A, clarity: $, midi: Y, cents: G });
      return;
    }
    g?.({ ...P, status: "pitch", frequency: A, clarity: $, midi: Y, cents: G });
    const K = this.gate.feed(Y, i, f, N, W);
    K !== null && S?.({ midi: Y, frequency: A, cents: G, clarity: $, timestamp: i, heldMs: K.heldMs });
  }
}
class Dh {
  constructor(i = 120, l = 80) {
    this.releaseMs = i, this.gapMs = l;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(i, l, u, f, d) {
    if (f ? (this.quietSince ??= l, l - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), i === null)
      return this.current && l - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: l, seen: l }), this.current.seen = l;
    const v = l - this.current.since;
    return v < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: v });
  }
}
class Xc {
  constructor(i = 2, l = 300, u = 150) {
    this.ratio = i, this.windowMs = l, this.refractoryMs = u;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(i, l, u) {
    if (l - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: l, rms: i }], !1;
    for (; this.history.length && l - this.history[0].time > this.windowMs; ) this.history.shift();
    const f = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : i;
    return this.history.push({ time: l, rms: i }), i < u * 1.5 || i < f * this.ratio ? !1 : (this.lastOnset = l, this.history = [{ time: l, rms: i }], !0);
  }
}
function Fc(a, i = 0) {
  const l = Math.max(0, i);
  let u = 0;
  for (let f = l; f < a.length; f++) u += a[f] * a[f];
  return Math.sqrt(u / Math.max(1, a.length - l));
}
function Bh(a, i = 0) {
  let l = 0;
  for (let u = Math.max(0, i); u < a.length; u++) {
    const f = Math.abs(a[u]);
    f > l && (l = f);
  }
  return l;
}
const Ns = (a) => a > 0 ? Math.max(-90, 20 * Math.log10(a)) : -90;
let Sr;
function bc() {
  return (!Sr || Sr.state === "closed") && (Sr = new AudioContext()), Sr;
}
function $h() {
  const a = Sr;
  Sr = void 0, a?.close().catch(() => {
  });
}
const Jc = (a) => a instanceof Error ? a.name : "";
function Uh(a) {
  const i = Jc(a);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? a.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Vh {
  constructor(i = (l) => Th(l, bc)) {
    this.opener = i;
  }
  opener;
  generation = 0;
  mic;
  loop;
  listeners;
  get active() {
    return !!this.mic;
  }
  /** Palauttaa null, jos kuuntelu peruttiin ennen kuin laite ehti avautua. */
  async start(i, l, u) {
    this.stop();
    const f = this.generation;
    let d, v = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (p) {
      if (!i || f !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Jc(p))) throw p;
      d = await this.opener(void 0), v = !0;
    }
    if (f !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Oh(d, { ...l });
      const p = () => {
        this.mic === d && (this.stop(), u());
      }, g = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((S) => S.addEventListener("ended", p, { once: !0, signal: g.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && p();
      }, { signal: g.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: v };
    } catch (p) {
      throw this.stop(), p;
    }
  }
  setOptions(i) {
    this.loop?.setOptions(i);
  }
  /** Esimerkkiäänen ajaksi: kaiuttimen ääni ei saa vastata tehtävään. */
  pause() {
    this.loop?.pause();
  }
  resume() {
    this.loop?.resume();
  }
  /** Uusi kysymys vaatii uuden näppäyksen tai vaimennuksen. */
  rearm() {
    this.loop?.rearm();
  }
  /** Vapauttaa mikrofonin: äänivirta pysäytetään ja analyysisolmut irrotetaan. */
  stop() {
    this.generation++, this.listeners?.abort(), this.listeners = void 0, this.loop?.stop(), this.loop = void 0, this.mic?.stop(), this.mic = void 0;
  }
}
function Wh(a) {
  const i = [...a].sort((u, f) => u - f), l = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, l * 3)), noise: l, loud: l > 0.04 };
}
async function No(a) {
  const i = () => a.state === "running";
  if (i()) return;
  let l;
  try {
    await Promise.race([
      a.resume(),
      new Promise((u, f) => {
        l = setTimeout(() => f(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    l !== void 0 && clearTimeout(l);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function Hh(a) {
  const i = a instanceof Error ? a.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : a instanceof Error && a.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Oc {
  constructor(i = bc) {
    this.provide = i;
  }
  provide;
  master;
  token = 0;
  timer;
  noteTimers = [];
  loopTick;
  adjustLoopTempo;
  settle;
  /** Keskeyttää soivan esimerkin heti. Kesken jäänyt play palauttaa false. */
  stop() {
    this.token++, clearTimeout(this.timer), this.noteTimers.forEach(clearTimeout), this.noteTimers = [], clearInterval(this.loopTick), this.loopTick = void 0, this.adjustLoopTempo = void 0, this.settle?.(!1), this.settle = void 0, this.master?.disconnect(), this.master = void 0;
  }
  async play(i, l) {
    this.stop();
    const u = this.token, f = this.provide();
    if (await No(f), u !== this.token) return !1;
    const d = f.createGain();
    d.connect(f.destination), this.master = d;
    const v = Array.from({ length: 12 }, (S, j) => 1 / (j + 1) ** 1.3), p = f.createPeriodicWave?.(new Float32Array([0, ...v.map(() => 0)]), new Float32Array([0, ...v]));
    return i.forEach((S, j) => {
      const x = f.createOscillator(), C = f.createGain(), M = f.currentTime + 0.05 + j * 0.8;
      p ? x.setPeriodicWave(p) : x.type = "triangle", x.frequency.value = To(S), C.gain.setValueAtTime(0, M), C.gain.linearRampToValueAtTime(0.22, M + 0.012), C.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), x.connect(C), C.connect(d), x.start(M), x.stop(M + 0.72), l && this.noteTimers.push(setTimeout(() => {
        u === this.token && l(j);
      }, 50 + j * 800));
    }), !await new Promise((S) => {
      this.settle = S, this.timer = setTimeout(() => S(!0), i.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], d.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, l, u, f) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, v = this.provide();
    if (await No(v), d !== this.token) return !1;
    const p = 60 / Math.max(40, Math.min(140, l)), g = v.createGain();
    g.connect(v.destination), this.master = g;
    const S = Array.from({ length: 12 }, (R, P) => 1 / (P + 1) ** 1.3), j = v.createPeriodicWave?.(
      new Float32Array([0, ...S.map(() => 0)]),
      new Float32Array([0, ...S])
    ), x = v.currentTime + 0.05;
    let C = 0;
    return i.forEach((R, P) => {
      if (!Number.isFinite(R.beat) || R.beat < 0 || !Number.isFinite(R.duration) || R.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const N = x + R.beat * p, W = R.duration * p, A = N + Math.max(0.08, W * 0.94), $ = v.createOscillator(), Y = v.createGain();
      j ? $.setPeriodicWave(j) : $.type = "triangle", $.frequency.value = To(R.midi), Y.gain.setValueAtTime(0, N), Y.gain.linearRampToValueAtTime(0.22, N + 0.012), Y.gain.exponentialRampToValueAtTime(1e-3, A - 0.01), $.connect(Y), Y.connect(g), $.start(N), $.stop(A), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(P);
      }, 50 + R.beat * p * 1e3));
      const G = i[P + 1]?.beat ?? 1 / 0;
      f && G > R.beat + R.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && f();
      }, 50 + R.beat * p * 1e3 + W * 1e3)), C = Math.max(C, R.beat + R.duration);
    }), !await new Promise((R) => {
      this.settle = R, this.timer = setTimeout(() => R(!0), 50 + C * p * 1e3 + 150);
    }) || d !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], g.disconnect(), this.master = void 0, !0);
  }
  /**
   * Yhtenäinen asteikkolooppi. Sävelet ajastetaan AudioContextin kellolla etukäteen,
   * ei toistokierroksen päättymistä odottavalla JavaScript-silmukalla.
   * onNote kertoo saman audiokellon mukaisen sävelindeksin otelautaa varten.
   * Toisto päättyy vain stop()-kutsuun (tai audioalustan virheeseen).
   */
  /** Muuta käynnissä olevan asteikkoloopin tempoa ilman äänivirran katkaisua. */
  setLoopTempo(i) {
    this.adjustLoopTempo?.(i);
  }
  async loop(i, l, u = 75) {
    if (this.stop(), !i.length) return !1;
    const f = this.token, d = this.provide();
    if (await No(d), f !== this.token) return !1;
    const v = d.createGain();
    v.connect(d.destination), this.master = v;
    const p = Array.from({ length: 12 }, (P, N) => 1 / (N + 1) ** 1.3), g = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    let S = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (P) => {
      f === this.token && Number.isFinite(P) && (S = 60 / Math.max(40, Math.min(140, P)));
    };
    const j = 1.6;
    let x = d.currentTime + 0.05, C = 0;
    const M = [], R = () => {
      if (f === this.token) {
        if (x < d.currentTime - 0.02) {
          const P = Math.ceil((d.currentTime - x) / S);
          x += P * S, C = (C + P) % i.length, M.length = 0;
        }
        for (; x < d.currentTime + j; ) {
          const P = i[C], N = C, W = x, A = d.createOscillator(), $ = d.createGain();
          g ? A.setPeriodicWave(g) : A.type = "triangle", A.frequency.value = To(P), $.gain.setValueAtTime(0, W), $.gain.linearRampToValueAtTime(0.22, W + 0.012), $.gain.exponentialRampToValueAtTime(1e-3, W + S * 0.975), A.connect($), $.connect(v), A.start(W), A.stop(W + S * 0.985), M.push({ at: W, index: N }), x += S, C = (C + 1) % i.length;
        }
        for (; M.length && M[0].at <= d.currentTime + 0.01; ) {
          const P = M.shift();
          l?.(P.index);
        }
      }
    };
    return R(), this.loopTick = setInterval(R, 25), new Promise((P) => {
      this.settle = P;
    });
  }
}
const Kh = /* @__PURE__ */ new Set([12, 19, 24, 28, 31, 36]), Qh = 0.25;
class Dc {
  constructor(i) {
    this.opts = i;
  }
  opts;
  onset = new Xc();
  armed = !1;
  armedBy = null;
  quietSince = null;
  current = null;
  /** Edellinen hyväksytty sävel ja sen huipputaso. Nollaus (reset/rearm) poistaa ne. */
  previous = null;
  /** Suurin taso nykyisen sävelen alusta (viritys tai uuden ehdokkaan alku) lähtien: näppäyksen huippu. */
  notePeak = 0;
  last = null;
  count = 0;
  reason = null;
  setMinRms(i) {
    this.opts = { ...this.opts, minRms: i };
  }
  get minRms() {
    return this.opts.minRms;
  }
  /**
   * Uusi kysymys tai jatko tauolta: soimaan jäänyt ääni ei saa vastata. Myös sävelvaihdosta
   * virittyminen estetään, kunnes seuraava näppäily on hyväksytty alukkeen tai hiljaisuuden kautta
   * (esim. mallisoiton kaiutinhäntä on eri sävel kuin pelaajan edellinen).
   */
  rearm() {
    this.armed = !1, this.armedBy = null, this.quietSince = null, this.current = null, this.previous = null;
  }
  reset() {
    this.rearm(), this.onset.reset(), this.reason = null;
  }
  state() {
    return {
      armed: this.armed,
      armedBy: this.armedBy,
      reason: this.reason,
      last: this.last,
      count: this.count,
      candidate: this.current ? { midi: this.current.midi, heldMs: Math.max(0, this.current.seen - this.current.since) } : null
    };
  }
  feed(i, l) {
    const { minRms: u, stabilityMs: f, releaseMs: d = 120, gapMs: v = 80 } = this.opts, p = i.rms < u, g = this.onset.feed(i.rms, l, u);
    if (p ? (this.quietSince ??= l, l - this.quietSince >= d && this.arm("quiet")) : (this.quietSince = null, g && this.arm("onset")), this.notePeak = Math.max(this.notePeak, i.rms), i.status !== "pitch" || i.midi === void 0)
      return this.current && l - this.current.seen > v && (this.current = null), this.reason = i.status === "pitch" ? "unclear" : i.status, null;
    const S = i.midi;
    let j = this.armedBy;
    if (!this.armed) {
      const M = this.previous;
      if (!M || S === M.midi)
        return this.current = null, this.reason = "waiting-new-pluck", null;
      if (Kh.has(Math.abs(S - M.midi)))
        return this.current = null, this.reason = "harmonic", null;
      if (i.rms < M.peak * Qh)
        return this.current = null, this.reason = "too-quiet-for-change", null;
      j = "pitch-change";
    }
    (!this.current || this.current.midi !== S) && (this.current = { midi: S, since: l, seen: l, armedBy: j }, j === "pitch-change" && (this.notePeak = i.rms)), this.current.seen = l;
    const x = l - this.current.since;
    if (x < f)
      return this.reason = "stabilizing", null;
    const C = this.current.armedBy;
    return this.armed = !1, this.armedBy = null, this.current = null, this.previous = { midi: S, peak: this.notePeak }, this.last = { midi: S, at: l, armedBy: C }, this.count++, this.reason = null, { midi: S, frequency: i.frequency ?? 0, cents: i.cents ?? 0, clarity: i.clarity ?? 0, timestamp: l, heldMs: x, armedBy: C };
  }
  arm(i) {
    this.armed = !0, this.armedBy = i, this.current = null, this.notePeak = 0;
  }
}
const qn = { minRms: 0.01, minClarity: 0.94, stabilityMs: 240, centsTolerance: 35 };
function Gh(a, i, l) {
  return (u) => {
    const f = i.feed(u, l());
    a.onFrame(u, i.state()), f && a.onStable(f);
  };
}
class qh {
  mic = new Vh();
  player = new Oc();
  /** Oma soitin painalluksille, jotta nopea uusi painallus ei keskeytä mallia eikä päinvastoin. */
  strings = new Oc();
  minRms = qn.minRms;
  detector = new Dc({ minRms: qn.minRms, stabilityMs: qn.stabilityMs });
  async openMic(i, l) {
    this.detector = new Dc({ minRms: this.minRms, stabilityMs: qn.stabilityMs });
    const u = Gh(i, this.detector, () => performance.now());
    return this.mic.start(l, { ...qn, minRms: this.minRms, onFrame: u }, i.onEnded);
  }
  async listDevices() {
    return (await Ch()).filter((l) => l.deviceId !== "default" && l.deviceId !== "communications").map((l, u) => ({ id: l.deviceId, label: l.label || `Äänitulo ${u + 1}` }));
  }
  setMinRms(i) {
    this.minRms = i, this.mic.setOptions({ minRms: i }), this.detector.setMinRms(i);
  }
  pauseAnalysis() {
    this.mic.pause(), this.detector.reset();
  }
  resumeAnalysis() {
    this.mic.resume(), this.detector.reset();
  }
  rearm() {
    this.mic.rearm(), this.detector.rearm();
  }
  closeMic() {
    this.mic.stop(), this.detector.reset();
  }
  playModel(i, l) {
    return this.player.play(i, l);
  }
  stopModel() {
    this.player.stop(), this.strings.stop();
  }
  // Uusi painallus katkaisee edellisen sävelen: sama sävel kahdesti kuuluu kahtena näppäyksenä.
  pluck(i) {
    this.strings.play([i]).catch(() => {
    });
  }
}
const Yh = [64, 59, 55, 50, 45, 40], zo = [0, 1, 2, 3, 4, 5], Xh = 0, bh = 5, Qn = (a, i, l, u) => ({
  id: a,
  title: i,
  tip: u,
  spots: l.map(([f, d]) => ({ string: f, fret: d })),
  midi: l.map(([f, d]) => Yh[f] + d)
}), Gn = (a, i) => i.map((l) => [a, l]), fi = 1, Cs = 2, di = 59, hi = Qn("opastus", "Opastus: kaksi säveltä", Gn(fi, [0, 1]), "Vapaa B-kieli ja sitten 1. nauha."), qe = [
  { number: 1, name: "Kotitreeni 1", title: "B-kieli", strings: [fi], instruction: "Soita riffi B-kieleltä.", riffs: [
    // Sävelet B3, C4 ja D4: vapaa kieli, 1. ja 3. nauha.
    Qn("b-kaari", "Ensimmäinen kaiku", Gn(fi, [0, 1, 3, 1]), "Vapaa kieli, 1., 3. ja takaisin 1. nauhaan."),
    Qn("b-vaihto", "Edestakaisin", Gn(fi, [1, 0, 1, 3]), "1. nauha, vapaa kieli, 1. ja 3. nauha."),
    Qn("b-takaisin", "Kaari takaisin", Gn(fi, [0, 3, 1, 0]), "Vapaa kieli, 3. ja 1. nauha ja taas vapaa kieli.")
  ] },
  { number: 2, name: "Kotitreeni 2", title: "G-kieli", strings: [Cs], instruction: "Soita riffi G-kieleltä.", riffs: [
    // Sävelet G3, A3 ja B3: vapaa kieli, 2. ja 4. nauha. Vaihtelevampi: toisto ja hyppy.
    Qn("g-nousu", "G-kielen kaari", Gn(Cs, [0, 2, 4, 2]), "Vapaa kieli, 2., 4. ja takaisin 2. nauhaan."),
    Qn("g-toisto", "Kaksi samaa", Gn(Cs, [2, 2, 0, 4]), "Kaksi erillistä näppäystä 2. nauhalla, sitten vapaa kieli ja 4. nauha. Vaimenna kieli hetkeksi samojen sävelten välissä."),
    Qn("g-hyppy", "Hyppy alas", Gn(Cs, [4, 0, 2, 0]), "4. nauha, vapaa kieli, 2. nauha ja taas vapaa kieli.")
  ] }
];
qe.flatMap((a) => a.riffs);
const Jh = (a) => qe.find((i) => i.riffs.some((l) => l.id === a));
class Zh {
  constructor(i, l, u) {
    if (this.round = l, this.input = u, !i.length || i.some((f) => !Number.isInteger(f))) throw new Error("Säveljonossa pitää olla vähintään yksi kokonaislukuinen MIDI-sävel.");
    this.expected = [...i], this.slots = this.expected.map(() => "pending");
  }
  round;
  input;
  position = 0;
  hint = !1;
  wrongs = 0;
  octaves = 0;
  slots;
  expected;
  get index() {
    return this.position;
  }
  get complete() {
    return this.position >= this.expected.length;
  }
  get hintUsed() {
    return this.hint;
  }
  /** Väärät sävelet tällä yrityksellä (myös väärät oktaavit). */
  get wrongCount() {
    return this.wrongs;
  }
  /** Niistä väärässä oktaavissa soitetut. */
  get octaveCount() {
    return this.octaves;
  }
  /** Seuraavaksi odotettu MIDI-korkeus, tai null kun jono on valmis. */
  get next() {
    return this.complete ? null : this.expected[this.position];
  }
  /** Etenemispallukoiden tilat (kopio). */
  get marks() {
    return [...this.slots];
  }
  /** Valmis ja jokainen kohta vihreä. */
  get flawless() {
    return this.complete && this.slots.every((i) => i === "green");
  }
  useHint() {
    this.hint = !0;
  }
  feed(i) {
    if (i.round !== this.round) return { type: "ignored", reason: "stale-round" };
    if (i.input !== this.input) return { type: "ignored", reason: "wrong-input" };
    if (this.complete) return { type: "ignored", reason: "complete" };
    const l = this.position, u = this.expected[l], f = i.midi;
    if (f === u) {
      const v = this.slots[l] === "red" ? "yellow" : "green";
      return this.slots[l] = v, this.position++, { type: "accepted", index: l, midi: f, complete: this.complete, mark: v };
    }
    const d = ((f - u) % 12 + 12) % 12 === 0;
    return this.wrongs++, d && this.octaves++, this.slots[l] = "red", { type: "wrong", index: l, expected: u, played: f, octave: d };
  }
}
const ep = 3;
class tp {
  constructor(i, l) {
    this.input = l, this.expected = [...i], this.known = this.expected.map(() => !1);
  }
  input;
  failed = 0;
  known;
  current = null;
  expected;
  get failedAttempts() {
    return this.failed;
  }
  get memoryActive() {
    return this.failed >= ep;
  }
  /** Paikkakohtaiset muistivihjeet: MIDI-korkeus näytettäväksi tai null. Tyhjä ennen kolmatta epäonnistumista. */
  get memory() {
    return this.expected.map((i, l) => this.memoryActive && this.known[l] ? i : null);
  }
  get attempt() {
    return this.current;
  }
  /** Uusi yritys: edellisen yrityksen vihreät paikat muistetaan (myös kesken jääneestä). */
  start(i) {
    return this.absorb(), this.current = new Zh(this.expected, i, this.input), this.current;
  }
  /** Loppuun soitettu yritys: palauttaa läpäisyn. Epäonnistunut kasvattaa laskuria kerran. */
  finish() {
    const i = this.current;
    return i?.complete ? (this.absorb(), this.current = null, i.flawless || this.failed++, i.flawless) : !1;
  }
  absorb() {
    this.current?.marks.forEach((i, l) => {
      i === "green" && (this.known[l] = !0);
    });
  }
}
class np {
  constructor(i = 250, l = 150, u = 1500) {
    this.minMs = i, this.quietMs = l, this.maxMs = u;
  }
  minMs;
  quietMs;
  maxMs;
  startedAt = null;
  quietSince = null;
  start(i) {
    this.startedAt = i, this.quietSince = null;
  }
  get active() {
    return this.startedAt !== null;
  }
  /** Palauttaa 'ready', kun kuuntelun saa aloittaa, ja syyn: hiljaisuus tai aikaraja. */
  feed(i, l) {
    if (this.startedAt === null) return "settling";
    i ? this.quietSince ??= l : this.quietSince = null;
    const u = l - this.startedAt;
    return u >= this.minMs && this.quietSince !== null && l - this.quietSince >= this.quietMs ? (this.startedAt = null, "ready-quiet") : u >= this.maxMs ? (this.startedAt = null, "ready-timeout") : "settling";
  }
  cancel() {
    this.startedAt = null, this.quietSince = null;
  }
}
const Zc = 440, Io = (a) => Zc * 2 ** ((a - 69) / 12), Ps = (a, i) => 1200 * Math.log2(a / i), Ms = 5, rp = 100, As = [
  { name: "E2", midi: 40, number: 6 },
  { name: "A2", midi: 45, number: 5 },
  { name: "D3", midi: 50, number: 4 },
  { name: "G3", midi: 55, number: 3 },
  { name: "B3", midi: 59, number: 2 },
  { name: "E4", midi: 64, number: 1 }
], ip = (a) => {
  const i = [...a].sort((u, f) => u - f), l = i.length >> 1;
  return i.length % 2 ? i[l] : (i[l - 1] + i[l]) / 2;
}, sp = (a) => As.reduce((i, l) => Math.abs(Ps(a, Io(l.midi))) < Math.abs(Ps(a, Io(i.midi))) ? l : i);
class lp {
  constructor(i = 160, l = 5, u = 25, f = 0.35) {
    this.windowMs = i, this.minSamples = l, this.maxSpreadCents = u, this.smoothing = f;
  }
  windowMs;
  minSamples;
  maxSpreadCents;
  smoothing;
  samples = [];
  smoothed = null;
  target = null;
  lastAt = -1 / 0;
  /** null = automaattinen (lähin vapaa kieli). */
  setTarget(i) {
    this.target = i === null ? null : As.find((l) => l.midi === i) ?? null, this.smoothed = null;
  }
  get selected() {
    return this.target;
  }
  reset() {
    this.samples = [], this.smoothed = null;
  }
  feed(i, l) {
    const u = (i.status === "pitch" || i.status === "off-pitch") && i.frequency !== void 0 && i.frequency > 0;
    u && (this.samples.push({ at: l, frequency: i.frequency }), this.lastAt = l), this.samples = this.samples.filter((M) => l - M.at <= this.windowMs), !u && l - this.lastAt > this.windowMs && (this.smoothed = null);
    const f = this.target ?? As[0];
    if (!this.samples.length)
      return { status: i.status === "silent" ? "no-signal" : "unreliable", target: f, auto: !this.target };
    const d = ip(this.samples.map((M) => M.frequency)), v = Ps(Math.max(...this.samples.map((M) => M.frequency)), Math.min(...this.samples.map((M) => M.frequency))), p = this.samples[this.samples.length - 1].at - this.samples[0].at, g = this.target ?? sp(d), S = Math.round(69 + 12 * Math.log2(d / Zc));
    if (this.samples.length < this.minSamples || p < 100 || v > this.maxSpreadCents)
      return { status: "unreliable", target: g, auto: !this.target, frequency: d, heardMidi: S };
    const j = Ps(d, Io(g.midi));
    if (Math.abs(j) > rp)
      return this.smoothed = null, { status: "far", target: g, auto: !this.target, frequency: d, cents: j, heardMidi: S };
    this.smoothed = this.smoothed === null ? j : this.smoothed + this.smoothing * (j - this.smoothed);
    const x = this.smoothed;
    return { status: Math.abs(x) <= Ms ? "in-tune" : x < 0 ? "flat" : "sharp", target: g, auto: !this.target, frequency: d, cents: x, heardMidi: S };
  }
}
const Mo = ["mic-check", "tools", "ready", "model-playing", "output-settling", "listening", "success", "retry", "level-complete"], op = ["ready", "listening", "success", "retry", "level-complete"], Bc = ["ready", "success", "retry"], ap = 1e3, up = 80, Ye = (a) => xh(a, !1, !0), $c = (a) => a.midi.map(() => "pending");
class cp {
  constructor(i, l, u = () => performance.now()) {
    this.audio = i, this.store = l, this.clock = u;
    const f = l.data.input;
    this.state = {
      phase: "idle",
      input: f,
      ...this.position(f),
      index: 0,
      memory: [],
      failedAttempts: 0,
      playing: null,
      modelPlaying: !1,
      hint: !1,
      heard: null,
      lastStable: null,
      check: "waiting",
      feedback: null,
      error: "",
      pausedReason: null,
      completedLevels: l.completedLevels(f),
      unlockedLevels: l.unlockedLevels(f),
      device: l.data.device,
      devices: [],
      micInfo: null,
      minRms: qn.minRms,
      noise: null,
      calibrating: !1,
      tool: "tuner",
      tuner: null,
      tunerTarget: null,
      diag: null,
      diagOpen: !1
    };
  }
  audio;
  store;
  clock;
  state;
  listeners = /* @__PURE__ */ new Set();
  op = 0;
  micSession = 0;
  micOpen = !1;
  micChecked = !1;
  round = 0;
  practice = null;
  practiceRiff = null;
  settler = new np();
  settleTimer;
  roundStart = null;
  replays = 0;
  pausedFrom = null;
  /** Mikrofonitestin tai työkalujen jälkeen jatkettava riffi (laitteen vaihto kesken riffin). */
  afterCheck = null;
  toolsReturn = "idle";
  calibration = null;
  tunerEngine = new lp();
  lastView = -1 / 0;
  routed = { count: 0, last: null };
  /** Vastaustavan tallennettu kohta: opastus, tason seuraava riffi tai läpäisty taso. */
  position(i) {
    const l = this.store.level(i);
    if (!this.store.data.tutorialDone) return { riff: hi, tutorial: !0, level: qe[0], riffNumber: 1, marks: $c(hi) };
    const u = this.store.currentRiff(i) ?? l.riffs[l.riffs.length - 1];
    return { riff: u, tutorial: !1, level: l, riffNumber: l.riffs.indexOf(u) + 1, marks: $c(u) };
  }
  // ---- tilaus (React: useSyncExternalStore) ----
  subscribe = (i) => (this.listeners.add(i), () => {
    this.listeners.delete(i);
  });
  getState = () => this.state;
  /** Aloitusnäkymän yhteenveto vastaustavoittain. */
  progress = (i) => ({ level: this.store.run(i).level, completed: this.store.completedLevels(i) });
  set(i) {
    this.state = { ...this.state, ...i }, this.listeners.forEach((l) => l());
  }
  selectInput(i) {
    this.store.setInput(i), this.set({
      input: i,
      error: "",
      completedLevels: this.store.completedLevels(i),
      unlockedLevels: this.store.unlockedLevels(i),
      ...i === "board" ? { heard: null, lastStable: null } : {}
    });
  }
  // ---- aloitus ----
  /** ”Oikea kitara”: lupa pyydetään vasta tästä painalluksesta. */
  startMic() {
    this.selectInput("mic"), this.openMicThen(() => this.micChecked ? this.beginRound() : this.enterMicCheck());
  }
  /** Virtuaalikitara: oma pelitapa, ei tarvitse mikrofonilupaa eikä oikeaa soitinta. */
  startBoard() {
    this.closeMic(), this.selectInput("board"), this.beginRound();
  }
  /** Vastaustavan vaihto: kummallakin tavalla on oma tasoeteneminen, joten jatketaan sen kohdasta. */
  switchInput(i) {
    i === this.state.input && this.state.phase !== "error" || (i === "board" ? this.startBoard() : this.startMic());
  }
  async openMicThen(i) {
    const l = ++this.op;
    this.cancelTimers(), this.audio.stopModel(), this.closeMic(), this.set({ phase: "permission", feedback: null, error: "", playing: null, heard: null });
    const u = ++this.micSession, f = {
      onFrame: (d, v) => {
        u === this.micSession && this.onFrame(d, v);
      },
      onStable: (d) => {
        u === this.micSession && this.onStable(d);
      },
      onEnded: () => {
        u === this.micSession && this.micLost();
      }
    };
    try {
      const d = await this.audio.openMic(f, this.state.device);
      if (l !== this.op || u !== this.micSession || !d) return;
      this.micOpen = !0, this.set({ micInfo: d }), this.refreshDevices(), i();
    } catch (d) {
      if (l !== this.op) return;
      this.micOpen = !1, this.set({ phase: "error", error: Uh(d), micInfo: null });
    }
  }
  /** Päivittää laitelistan (nimet näkyvät vasta luvan jälkeen). Kutsutaan myös devicechange-tapahtumasta. */
  async refreshDevices() {
    try {
      this.set({ devices: await this.audio.listDevices() });
    } catch {
    }
  }
  /**
   * Äänitulon vaihto sovelluksesta. Vanha virta suljetaan ja uusi avataan valitulla laitteella;
   * rinnakkaisia virtoja ei jää. Kesken riffin palataan mikrofonitestiin (uusi laite mitataan),
   * ja sama riffi jatkuu testin jälkeen alusta.
   */
  setDevice(i) {
    if (this.store.setDevice(i), this.set({ device: i }), this.state.input !== "mic" || !["permission", "error", ...Mo, "paused"].includes(this.state.phase)) return;
    const l = this.state.phase;
    if (l === "tools") {
      this.openMicThen(() => this.enterTools(this.state.tool, !0));
      return;
    }
    !["mic-check", "permission", "error"].includes(l) && !this.state.tutorial && (this.afterCheck = this.state.riff), this.micChecked = !1, this.openMicThen(() => this.enterMicCheck());
  }
  enterMicCheck() {
    this.audio.resumeAnalysis(), this.startCalibration(), this.set({ phase: "mic-check", check: "waiting", lastStable: null });
  }
  /** Taustakohinan mittaus: äänikynnys mitatun kohinan mukaan (sama menetelmä kuin Kitaraharjoittelijassa). */
  calibrate() {
    this.micOpen && ["mic-check", "tools"].includes(this.state.phase) && this.startCalibration();
  }
  startCalibration() {
    this.calibration = { start: this.clock(), samples: [] }, this.set({ calibrating: !0, feedback: { tone: "info", text: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" } });
  }
  finishCalibration(i) {
    this.calibration = null;
    const l = Wh(i), u = l.loud ? qn.minRms : l.threshold;
    this.audio.setMinRms(u), this.audio.rearm();
    const f = this.state.phase === "mic-check";
    this.set({ calibrating: !1, minRms: u, noise: l, feedback: l.loud ? { tone: "bad", text: "Taustalla kuului ääntä mittauksen aikana. Käytössä on oletuskynnys. Vaimenna kielet ja mittaa uudelleen." } : f ? { tone: "info", text: `Soita vapaa B-kieli (${Ye(di)}) ja anna sen soida hetki.` } : null });
  }
  /** Mikrofonitestin jälkeen: opastus tai tason seuraava riffi (tai laitteen vaihdossa kesken jäänyt riffi). */
  continueAfterCheck() {
    if (this.state.phase !== "mic-check" || this.state.check === "waiting") return;
    this.micChecked = !0;
    const i = this.afterCheck ?? void 0;
    this.afterCheck = null, this.beginRound(i);
  }
  // ---- työkalut: viritin ja diagnostiikka ----
  /** Avaa työkalun. Aloitusnäkymästä mikrofoni avataan ensin. Työkalut eivät koskaan anna pelivastauksia. */
  openTools(i) {
    const l = this.state.phase;
    if (l === "tools") {
      this.set({ tool: i });
      return;
    }
    if (l === "mic-check" && this.micOpen) {
      this.toolsReturn = "mic-check", this.enterTools(i);
      return;
    }
    l === "idle" && (this.toolsReturn = "idle", this.selectInput("mic"), this.openMicThen(() => this.enterTools(i, !0)));
  }
  enterTools(i, l = !1) {
    this.audio.resumeAnalysis(), this.tunerEngine.reset(), this.tunerEngine.setTarget(this.state.tunerTarget), l && this.startCalibration(), this.set({ phase: "tools", tool: i, tuner: null });
  }
  setTool(i) {
    this.state.phase === "tools" && this.set({ tool: i });
  }
  setTunerTarget(i) {
    this.tunerEngine.setTarget(i), this.set({ tunerTarget: i });
  }
  /** Takaisin: mikrofonitestiin tai aloitusnäkymään (mikrofoni suljetaan). */
  closeTools() {
    this.state.phase === "tools" && (this.toolsReturn === "mic-check" ? (this.audio.rearm(), this.set({ phase: "mic-check", feedback: this.state.check === "waiting" ? { tone: "info", text: `Soita vapaa B-kieli (${Ye(di)}) ja anna sen soida hetki.` } : this.state.feedback })) : this.stop());
  }
  /** Virittimestä suoraan harjoitukseen: virittimen lukema osoittaa mikrofonin toimivan. */
  startFromTools() {
    if (this.state.phase !== "tools") return;
    this.micChecked = !0, this.calibration = null, this.set({ calibrating: !1 });
    const i = this.afterCheck ?? void 0;
    this.afterCheck = null, this.beginRound(i);
  }
  /** Diagnostiikkapaneeli pelin aikana (vain luku, ei vaikuta peliin). */
  setDiagnosticsOpen(i) {
    this.set({ diagOpen: i, ...i ? {} : { diag: null } });
  }
  // ---- tasovalikko ----
  openLevels() {
    ["idle", "level-complete", "success", "retry", "ready", "listening", "output-settling", "model-playing", "paused"].includes(this.state.phase) && (++this.op, this.cancelTimers(), this.audio.stopModel(), this.micOpen && this.audio.pauseAnalysis(), this.set({ modelPlaying: !1, playing: null, phase: "levels", unlockedLevels: this.store.unlockedLevels(this.state.input), completedLevels: this.store.completedLevels(this.state.input), feedback: null, hint: !1 }));
  }
  /**
   * Valitse taso: läpäisty, nykyinen tai seuraava avattu. Nykyinen taso jatkuu siitä, mihin jäätiin;
   * muu taso (tai restart) alkaa ensimmäisestä riffistä. Läpäistyt tasot säilyvät aina.
   */
  chooseLevel(i, l = !1) {
    this.state.phase !== "levels" || !this.store.unlockedLevels(this.state.input).includes(i) || ((l || i !== this.store.run(this.state.input).level) && this.store.startLevel(this.state.input, i), this.store.finishTutorial(), this.beginRound());
  }
  // ---- kierros ----
  /**
   * Uusi riffi (tai uusi yritys samalla riffillä: riff annettu).
   * start: 'ready' = pelaaja aloittaa kuuntelun itse (uusi riffi), 'model' = malli soi heti
   * (Soita uudelleen, automaattinen uusinta), 'listen' = suoraan vuoroon ilman mallia.
   */
  beginRound(i, l = "ready") {
    if (this.state.input === "mic" && !this.micOpen) {
      this.openMicThen(() => this.beginRound(i, l));
      return;
    }
    ++this.op, this.cancelTimers(), this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null });
    const u = this.position(this.state.input);
    if (!u.tutorial && !i && this.store.currentRiff(this.state.input) === null) {
      this.showLevelComplete();
      return;
    }
    const f = u.tutorial ? hi : i ?? u.riff, d = !!this.practice && this.practiceRiff === f.id && this.practice.input === this.state.input;
    d || (this.practice = new tp(f.midi, this.state.input), this.practiceRiff = f.id), this.replays = 0, this.roundStart = null, this.set({
      ...u,
      riff: f,
      riffNumber: u.tutorial ? 1 : u.level.riffs.indexOf(f) + 1,
      hint: d ? this.state.hint : !1,
      feedback: null,
      lastStable: null,
      unlockedLevels: this.store.unlockedLevels(this.state.input),
      tuner: null,
      diag: this.state.diagOpen ? this.state.diag : null
    }), this.startAttempt(), l === "model" ? this.playModel(!0) : l === "listen" ? (this.micOpen && this.audio.resumeAnalysis(), this.startListening()) : this.enterFreeTry("ready");
  }
  /** Uusi yritys samassa sarjassa: kierrostunniste vaihtuu, pallukat harmaiksi, muistivihjeet näkyviin. */
  startAttempt() {
    const i = this.practice.start(++this.round);
    return this.state.hint && i.useHint(), this.set({ index: 0, marks: i.marks, memory: this.practice.memory, failedAttempts: this.practice.failedAttempts, lastStable: null }), i;
  }
  get checker() {
    return this.practice?.attempt ?? null;
  }
  async playModel(i) {
    const l = ++this.op;
    this.cancelTimers(), this.micOpen && this.audio.pauseAnalysis();
    const u = i ? "model-playing" : this.state.phase;
    this.set({ phase: u, playing: null, modelPlaying: !0 });
    let f;
    try {
      f = await this.audio.playModel(this.state.riff.midi, (d) => {
        l === this.op && this.set({ playing: d });
      });
    } catch (d) {
      if (l !== this.op) return;
      this.set({ feedback: { tone: "bad", text: Hh(d) + " Voit silti soittaa riffin sävelvihjeen avulla." } }), f = !0;
    }
    l !== this.op || !f || (this.set({ playing: null, modelPlaying: !1 }), i ? this.afterModel(l) : this.enterFreeTry(this.state.phase));
  }
  afterModel(i) {
    this.state.input === "mic" && this.micOpen ? (this.audio.resumeAnalysis(), this.settler.start(this.clock()), this.set({ phase: "output-settling" }), this.settleTimer = setTimeout(() => {
      i === this.op && this.state.phase === "output-settling" && this.startListening();
    }, this.settler.maxMs + 200)) : this.startListening();
  }
  startListening() {
    this.cancelTimers(), this.micOpen && this.audio.rearm(), this.roundStart ??= this.clock(), this.set({ phase: "listening" });
  }
  cancelTimers() {
    clearTimeout(this.settleTimer), this.settleTimer = void 0, this.settler.cancel();
  }
  /**
   * Vapaa kokeilu: mikrofonin analyysi käy (pelaaja näkee, mitä soittaa), mutta näppäilyt eivät mene
   * tarkistajalle (onStable reitittää vain listening-vaiheessa). Virtuaalikitara soi (FREE_PLAY).
   */
  enterFreeTry(i) {
    this.micOpen && this.audio.resumeAnalysis(), this.set({ phase: i });
  }
  // ---- mikrofonin tapahtumat ----
  onFrame(i, l) {
    const u = this.clock(), f = { status: i.status, midi: i.status === "pitch" || i.status === "off-pitch" ? i.midi : void 0 }, d = this.state.heard;
    (!d || d.status !== f.status || d.midi !== f.midi) && this.set({ heard: f });
    const v = this.state.phase;
    this.calibration && (v === "mic-check" || v === "tools") && (this.calibration.samples.push(i.rms), u - this.calibration.start >= ap && this.finishCalibration(this.calibration.samples)), v === "output-settling" && this.settler.feed(i.status === "silent", u) !== "settling" && this.startListening();
    const p = v === "tools" ? this.tunerEngine.feed(i, u) : null, g = this.state.diagOpen || v === "tools" || v === "mic-check";
    (p || g) && u - this.lastView >= up && (this.lastView = u, this.set({ ...p ? { tuner: p } : {}, ...g ? { diag: { frame: i, pluck: l, minRms: this.state.minRms, routed: this.routed } } : {} }));
  }
  route(i, l) {
    this.routed = { count: this.routed.count + 1, last: { midi: i.midi, at: i.timestamp, route: l, phase: this.state.phase } }, this.state.diag && this.set({ diag: { ...this.state.diag, routed: this.routed } });
  }
  onStable(i) {
    const l = this.state.phase;
    if (l === "mic-check" && !this.state.calibrating) {
      this.route(i, "mic-check");
      const u = i.midi === di;
      this.set({ lastStable: i.midi, check: u ? "ok" : "other", feedback: u ? { tone: "good", text: `Kuulin ${Ye(i.midi)}. Mikrofoni toimii.` } : { tone: "info", text: `Kuulin ${Ye(i.midi)}. Mikrofoni toimii, mutta testisävel on ${Ye(di)}: vapaa B-kieli, toiseksi ohuin kieli. Tarkista tarvittaessa viritys.` } });
      return;
    }
    if (l !== "listening" || this.state.input !== "mic") {
      this.route(i, "not-routed");
      return;
    }
    this.route(i, "game"), this.set({ lastStable: i.midi }), this.answer(i.midi, "mic");
  }
  /**
   * Virtuaalikitaran painallus. Jokainen painallus soi ja on täsmälleen yksi syötetapahtuma, joten
   * sama sävel kahdesti (A–A) on kaksi painallusta. Vastaukseksi lasketaan vain vastausvuorossa;
   * riffin jälkeen otelaudalla voi soitella vapaasti. Mallisoiton aikana otelauta on lukittu.
   */
  tap(i) {
    const l = this.state.phase;
    return this.state.input !== "board" || !op.includes(l) ? !1 : (this.audio.pluck(i), l === "listening" && this.answer(i, "board"), !0);
  }
  answer(i, l) {
    const u = this.checker;
    if (!u) return;
    const f = u.feed({ midi: i, round: this.round, input: l }), d = u.expected.length;
    f.type === "accepted" ? (this.set({ index: f.index + 1, marks: u.marks, feedback: { tone: "good", text: f.mark === "yellow" ? `${Ye(i)} löytyi (${f.index + 1}/${d}). Kohta korjattiin, joten pallukka on keltainen.` : `${Ye(i)} oikein (${f.index + 1}/${d}).` } }), f.complete && this.finish(u)) : f.type === "wrong" && this.set({ marks: u.marks, feedback: { tone: "bad", text: l === "mic" ? `Väärä sävel (kuulin ${Ye(f.played)}). Kokeile uudelleen.` : "Väärä sävel. Kokeile uudelleen." } });
  }
  /**
   * Riffi soitettu loppuun. Kirjataan kerran.
   * - Virheetön → success: pelaaja valitsee itse Soita uudelleen tai Seuraava riffi.
   * - Keltaisia → retry: vihreät ja keltaiset jäävät näkyviin. Ei automaattista mallia eikä uutta
   *   yritystä; pelaaja voi kuunnella ja kokeilla vapaasti ja valitsee itse Yritä uudelleen.
   * Molemmissa vapaa kokeilu: mikrofoni kuulee, mutta mitään ei arvioida.
   */
  finish(i) {
    const l = this.state.riff, u = this.practice.finish(), f = this.practice.failedAttempts, d = this.round;
    this.store.record({
      riff: l.id,
      input: i.input,
      hint: i.hintUsed,
      passed: u,
      wrong: i.wrongCount,
      octave: i.octaveCount,
      replays: this.replays,
      ms: Math.max(0, Math.round(this.clock() - (this.roundStart ?? this.clock()))),
      at: Date.now()
    }, () => {
      this.round === d && this.state.phase === "listening" && this.showResult(l, i, u, f);
    });
  }
  showResult(i, l, u, f) {
    this.set({ completedLevels: this.store.completedLevels(l.input), unlockedLevels: this.store.unlockedLevels(l.input), failedAttempts: f }), i.id === hi.id ? (this.practice = null, this.set({ feedback: { tone: "good", text: u ? `Hienoa! Opastus on tehty. Seuraavaksi ${qe[0].name}: kolme riffiä ${qe[0].title.toLowerCase().replace("kieli", "kielellä")}.` : "Opastus on tehty. Riffi hyväksytään, kun kaikki pallukat ovat vihreitä." } }), this.enterFreeTry("success")) : u ? (this.practice = null, this.set({ feedback: { tone: "good", text: l.hintUsed ? "Virheetön, vihjeen kanssa! Riffi läpäisty." : "Virheetön! Kaikki pallukat vihreinä – riffi läpäisty." } }), this.enterFreeTry("success")) : (this.set({ feedback: { tone: "info", text: "Soitit riffin loppuun! Kokeile vielä ilman virheitä. Voit kuunnella ja kokeilla säveliä vapaasti – niitä ei arvioida ennen kuin valitset Yritä uudelleen." + (this.practice.memoryActive ? " Muistivihjeet ovat käytössä: aiemmin heti oikein soitetut sävelet näkyvät seuraavassa yrityksessä." : "") } }), this.enterFreeTry("retry"));
  }
  showLevelComplete() {
    this.micOpen && this.audio.pauseAnalysis();
    const i = this.store.level(this.state.input);
    this.set({
      phase: "level-complete",
      level: i,
      completedLevels: this.store.completedLevels(this.state.input),
      unlockedLevels: this.store.unlockedLevels(this.state.input),
      feedback: null,
      hint: !1
    });
  }
  // ---- sivutoiminnot ----
  /**
   * Kuuntele riffi / Pysäytä kuuntelu (sama painike).
   * - Kesken yrityksen malli soi, eikä mitään nollata: sama paikka, samat pallukat, muistivihjeet ja laskurit.
   *   Mikrofonin analyysi on tauolla mallin ajan, ja vuoro jatkuu suojavaiheen kautta.
   * - ready: ensimmäinen kuuntelu, sitten vuoro.
   * - success / retry: pelkkä kuuntelu, vaihe ja pallukat eivät muutu.
   */
  listen() {
    if (this.state.modelPlaying) {
      this.stopListening();
      return;
    }
    const i = this.state.phase;
    if (i === "success" || i === "retry") {
      this.playModel(!1);
      return;
    }
    ["ready", "listening", "output-settling"].includes(i) && (i !== "ready" && this.replays++, this.playModel(!0));
  }
  /** Pysäytä kuuntelu: malli katkeaa, eteneminen säilyy; vuoro jatkuu suojavaiheen kautta. */
  stopListening() {
    if (!this.state.modelPlaying) return;
    const i = ++this.op;
    this.audio.stopModel(), this.set({ modelPlaying: !1, playing: null }), this.state.phase === "model-playing" ? this.afterModel(i) : Bc.includes(this.state.phase) && this.enterFreeTry(this.state.phase);
  }
  /** Aloita uusi yritys samalla riffillä ilman mallia. Kesken jäänyt yritys ei ole epäonnistunut kokonaisyritys. */
  restart() {
    const i = this.state.phase;
    if (i === "retry") {
      this.beginRound(this.state.riff, "listen");
      return;
    }
    ["ready", "listening", "output-settling", "model-playing"].includes(i) && (this.state.modelPlaying && this.stopListening(), this.startAttempt(), this.set({ feedback: { tone: "info", text: "Uusi yritys: aloita riffi alusta." } }), this.micOpen && this.audio.resumeAnalysis(), this.startListening());
  }
  /**
   * Yritä uudelleen (keltaisten jälkeen): uusi arvioitava yritys ensimmäisestä sävelestä. Värit ja
   * eteneminen nollataan, muistivihjeet säilyvät. Malli ei soi itsestään; sitä voi kuunnella milloin vain.
   */
  retry() {
    this.state.phase === "retry" && this.beginRound(this.state.riff, "listen");
  }
  /** Soita uudelleen (virheettömän jälkeen): sama riffi uutena yrityksenä. Läpäisy säilyy. */
  playAgain() {
    this.state.phase === "success" && !this.state.tutorial && this.beginRound(this.state.riff, "listen");
  }
  toggleHint() {
    const i = !this.state.hint;
    i && this.checker?.useHint(), this.set({ hint: i });
  }
  /** Seuraava riffi; kotitreenin kolmannen jälkeen onnittelunäkymä. */
  next() {
    this.state.phase === "success" && this.beginRound();
  }
  /** Onnittelunäkymästä: seuraava taso. Ei koskaan automaattisesti. */
  continueLevel() {
    if (this.state.phase !== "level-complete") return;
    const i = this.state.level.number + 1;
    qe.some((l) => l.number === i) && (this.store.startLevel(this.state.input, i), this.beginRound());
  }
  /** Onnittelunäkymästä: sama taso alusta (tai annettu taso, esim. viimeisen jälkeen taso 1). */
  repeatLevel(i = this.state.level.number) {
    this.state.phase === "level-complete" && (this.store.startLevel(this.state.input, i), this.beginRound());
  }
  /** Tauko: soitto pysähtyy ja mikrofoni vapautetaan. Jatko vaatii painalluksen. */
  pause(i) {
    Mo.includes(this.state.phase) && (this.pausedFrom = this.state.phase, ++this.op, this.cancelTimers(), this.calibration = null, this.audio.stopModel(), this.closeMic(), this.set({ phase: "paused", pausedReason: i, playing: null, modelPlaying: !1, heard: null, calibrating: !1 }));
  }
  resume() {
    if (this.state.phase !== "paused") return;
    const i = this.pausedFrom ?? "listening";
    if (this.pausedFrom = null, this.set({ pausedReason: null }), i === "level-complete") {
      this.set({ phase: i });
      return;
    }
    const l = this.state.feedback, u = () => {
      i === "mic-check" ? this.enterMicCheck() : i === "tools" ? this.enterTools(this.state.tool) : Bc.includes(i) ? (this.set({ feedback: l }), this.enterFreeTry(i)) : this.startListening();
    };
    this.state.input === "mic" ? this.openMicThen(u) : u();
  }
  micLost() {
    const i = this.state.phase;
    this.closeMic(), this.calibration = null, Mo.includes(i) && (this.pausedFrom = i, ++this.op, this.cancelTimers(), this.audio.stopModel(), this.set({ phase: "paused", pausedReason: "mic-lost", playing: null, modelPlaying: !1, heard: null, micInfo: null, calibrating: !1 }));
  }
  /** Lopeta: kaikki pysähtyy, aloitusnäkymä. Edistyminen on jo tallennettu. */
  stop() {
    ++this.op, this.cancelTimers(), this.calibration = null, this.audio.stopModel(), this.closeMic(), this.practice = null, this.pausedFrom = null, this.afterCheck = null, this.set({
      phase: "idle",
      playing: null,
      modelPlaying: !1,
      heard: null,
      feedback: null,
      error: "",
      pausedReason: null,
      index: 0,
      hint: !1,
      memory: [],
      failedAttempts: 0,
      calibrating: !1,
      micInfo: null,
      diag: null,
      tuner: null,
      ...this.position(this.state.input)
    });
  }
  closeMic() {
    this.micSession++, this.micOpen && this.audio.closeMic(), this.micOpen = !1;
  }
}
const Fo = "writes", ef = "writeRevision", tf = "writeId", Rn = 2e3, fp = 5e3, Wo = 2e3;
let Kn;
function yi() {
  if (Kn) return Kn;
  const a = new Promise((i, l) => {
    let u = !0;
    const f = () => {
      u = !1, clearTimeout(v);
    }, d = (g) => {
      f(), l(new Error(g));
    }, v = setTimeout(() => d("Selaintietokanta ei vastannut."), Rn), p = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const g = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      g.onupgradeneeded = (S) => {
        u ? S.oldVersion === 0 && g.result.createObjectStore(Fo) : g.transaction?.abort();
      }, g.onsuccess = () => {
        const S = g.result;
        if (!u) {
          S.close();
          return;
        }
        f(), S.onversionchange = S.onclose = () => {
          S.close(), Kn === a && (Kn = void 0);
        }, i(S);
      }, g.onerror = g.onblocked = p;
    } catch {
      p();
    }
  });
  return Kn = a, a.catch(() => {
    Kn === a && (Kn = void 0);
  }), a;
}
const dp = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
function cn(a) {
  const i = new TextEncoder().encode(a), l = i.length + 9 + 63 >>> 6, u = new Uint32Array(l * 16);
  for (let p = 0; p < i.length; p++) u[p >>> 2] |= i[p] << 24 - (p & 3) * 8;
  u[i.length >>> 2] |= 128 << 24 - (i.length & 3) * 8;
  const f = i.length * 8;
  u[l * 16 - 1] = f >>> 0, u[l * 16 - 2] = Math.floor(f / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), v = new Uint32Array(64);
  for (let p = 0; p < l; p++) {
    for (let N = 0; N < 16; N++) v[N] = u[p * 16 + N];
    for (let N = 16; N < 64; N++) {
      const W = v[N - 15], A = v[N - 2];
      v[N] = v[N - 16] + ((W >>> 7 | W << 25) ^ (W >>> 18 | W << 14) ^ W >>> 3) + v[N - 7] + ((A >>> 17 | A << 15) ^ (A >>> 19 | A << 13) ^ A >>> 10);
    }
    let g = d[0], S = d[1], j = d[2], x = d[3], C = d[4], M = d[5], R = d[6], P = d[7];
    for (let N = 0; N < 64; N++) {
      const W = P + ((C >>> 6 | C << 26) ^ (C >>> 11 | C << 21) ^ (C >>> 25 | C << 7)) + (C & M ^ ~C & R) + dp[N] + v[N] | 0, A = ((g >>> 2 | g << 30) ^ (g >>> 13 | g << 19) ^ (g >>> 22 | g << 10)) + (g & S ^ g & j ^ S & j) | 0;
      P = R, R = M, M = C, C = x + W | 0, x = j, j = S, S = g, g = W + A | 0;
    }
    d[0] += g, d[1] += S, d[2] += j, d[3] += x, d[4] += C, d[5] += M, d[6] += R, d[7] += P;
  }
  return Array.from(d, (p) => p.toString(16).padStart(8, "0")).join("");
}
function Er(a) {
  try {
    const i = JSON.parse(a ?? "null"), l = i?.[ef];
    return {
      version: i?.version,
      id: i?.[tf],
      revision: Number.isSafeInteger(l) && l > 0 ? l : void 0
    };
  } catch {
    return {};
  }
}
function Uc(a, i, l) {
  return i === void 0 ? a : { ...a, [ef]: i, [tf]: l };
}
function hp(a) {
  return a ? "revision" in a ? { last: { ...a, version: Er(a.raw ?? null).version } } : a : {};
}
function Rs(a, i) {
  return a.revision === i.revision && a.id === i.id;
}
class pp extends Error {
}
function Xt() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function zs(a, i, l, u) {
  return new Promise((f, d) => {
    const v = l - Date.now();
    if (v <= 0) {
      d(Xt());
      return;
    }
    const p = a.transaction(Fo, "readwrite", { durability: "strict" });
    let g = !0, S;
    const j = () => {
      g = !1, clearTimeout(C);
    }, x = (M) => {
      if (g) {
        j();
        try {
          p.abort();
        } catch {
        }
        d(M);
      }
    }, C = setTimeout(() => x(Xt()), v);
    p.oncomplete = () => {
      g && (j(), f(S));
    }, p.onabort = () => {
      g && (j(), d(p.error ?? Xt()));
    };
    try {
      const M = p.objectStore(Fo), R = M.get(i);
      R.onsuccess = () => {
        if (g) {
          if (Date.now() >= l) {
            x(Xt());
            return;
          }
          try {
            S = u(hp(R.result), M);
          } catch (P) {
            x(P);
          }
        }
      };
    } catch (M) {
      x(M);
    }
  });
}
function Ho(a, i) {
  if (a === null) return "tyhja";
  let l;
  try {
    l = JSON.parse(a);
  } catch {
    return "rikkinainen";
  }
  return !l || typeof l != "object" || Array.isArray(l) ? "rikkinainen" : i ? i.includes(l.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function mp(a, i) {
  const l = new Set((a.known ?? []).map((f) => f.digest)), u = a.confirmed?.predecessor;
  return u && l.add(u), i !== void 0 && l.add(cn(i)), l;
}
function Oo(a, i, l, u, f) {
  if (l === i) return { kind: "ajantasainen" };
  if (l === null) return { kind: "puuttuu" };
  const d = cn(l);
  if (mp(a, f).has(d)) return { kind: "vanhempi", digest: d };
  const v = a.kept?.find((g) => g.digest === d);
  if (v) return { kind: v.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const p = Ho(l, u);
  return { kind: p === "tunnettu" ? "eriava" : p === "tyhja" ? "puuttuu" : p, digest: d };
}
const Do = (a) => a === "eriava" || a === "tuntematon" || a === "rikkinainen";
function Ls(a, i, l, u, f) {
  const d = a ?? [];
  return d.some((v) => v.digest === l) ? d : [...d, { digest: l, raw: i, reason: u, at: Date.now(), revision: f }].slice(-3);
}
function Ro(a, ...i) {
  let l = a ?? [];
  for (const u of i)
    u && !l.some((f) => f.digest === u.digest) && (l = [...l, u]);
  return l.slice(-16);
}
function Bo(a, i, l, u) {
  const f = {
    raw: l,
    mirrored: i === "ajantasainen",
    mirror: i,
    kept: (a.kept ?? []).map(({ digest: d, reason: v, at: p, raw: g }) => ({ digest: d, reason: v, at: p, bytes: g.length }))
  };
  return a.ambiguous && (f.ambiguous = a.ambiguous), u && (f.unknown = u), f;
}
function Yn(a) {
  const i = {};
  for (const [l, u] of Object.entries(a))
    u !== void 0 && !(Array.isArray(u) && !u.length) && (i[l] = u);
  return i;
}
function nf(a, i, l) {
  const u = Er(i), f = a.intent;
  let d = a.ambiguous;
  const v = Math.max(a.last?.revision ?? 0, f?.revision ?? 0, u.revision ?? 0), p = Date.now() - l >= Wo;
  if (f && Rs(f, u)) return { raw: i, floor: v, ambiguous: d };
  if (f) {
    if (!p) return { raw: i, floor: v, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: f.revision, id: f.id, mirror: i === null ? null : cn(i), at: Date.now() };
  }
  const g = a.last;
  return !g || Rs(g, u) ? { raw: i, floor: v, ambiguous: d } : g.raw !== void 0 && Rs(g, Er(g.raw)) ? { raw: g.raw, floor: v, ambiguous: d, predecessor: g.predecessor, authoritative: !0 } : p ? (d ??= { kind: "kuittaus", revision: g.revision, id: g.id, mirror: i === null ? null : cn(i), at: Date.now() }, { raw: i, floor: v, ambiguous: d }) : { raw: i, floor: v, ambiguous: d, wait: !0 };
}
const Is = /* @__PURE__ */ Symbol("näkyvyysraja");
function rf(a, i) {
  try {
    return a.getItem(i);
  } catch {
    return;
  }
}
function sf(a, i, l, u = a.ambiguous) {
  return cn(JSON.stringify([
    a.confirmed?.revision,
    a.confirmed?.id,
    i,
    l,
    a.last,
    a.intent,
    a.kept,
    u && [u.kind, u.revision, u.id, u.mirror]
  ]));
}
function vp(a, i, l, u, f, d, v, p) {
  const g = rf(u, l);
  if (p.forget && g === void 0) throw Xt();
  const S = a.confirmed;
  let { kept: j, known: x, ambiguous: C } = a, M, R;
  if (S) {
    if (M = S.raw, R = S.revision, g !== void 0) {
      const $ = Oo(a, S.raw, g, p.versions);
      Do($.kind) && (j = Ls(j, g, $.digest, $.kind, S.revision));
    }
    x = Ro(
      x,
      { revision: S.revision, digest: S.digest ?? cn(S.raw) },
      S.predecessor ? { revision: 0, digest: S.predecessor } : void 0
    );
  } else {
    if (g === void 0) throw Xt();
    const $ = nf(a, g, v);
    if ($.wait) return Is;
    if ({ raw: M, floor: R, ambiguous: C } = $, $.authoritative) {
      const Y = Oo(a, M, g, p.versions, $.predecessor);
      Do(Y.kind) && (j = Ls(j, g, Y.digest, Y.kind, R));
    }
  }
  if (p.reset && (g === void 0 || sf(a, M, g, C) !== p.reset.snapshot))
    throw new pp();
  const P = M === null ? null : (p.reset ? void 0 : S?.digest) ?? cn(M);
  !S && P && (x = Ro(x, { revision: Er(M).revision ?? 0, digest: P }));
  const N = Ho(M, p.versions);
  if (p.replace !== void 0 ? p.replace !== P : N === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const W = Math.max(R, Er(M).revision ?? 0, C?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(W)) throw Xt();
  const A = f(M, W, d);
  if (A === void 0) {
    const $ = Yn(S ? { ...a, kept: j, known: a.known } : { ...a, intent: C && a.intent ? void 0 : a.intent, ambiguous: C, kept: j });
    return JSON.stringify($) !== JSON.stringify(Yn(a)) && i.put($, l), { raw: M };
  }
  if (!Rs({ revision: W, id: d }, Er(A))) throw Xt();
  if (M !== null && (N === "tuntematon" || N === "rikkinainen") && (j = Ls(j, M, P, N, R)), p.forget) {
    const $ = [...a.kept ?? [], ...j ?? []].filter((Y) => Y.reason !== "tuntematon");
    x = Ro(x, ...$.map((Y) => ({ revision: 0, digest: Y.digest }))), j = void 0, C = void 0;
  }
  return i.put(Yn({
    confirmed: { revision: W, id: d, raw: A, predecessor: P, mirrored: !1, digest: cn(A) },
    known: x,
    kept: j,
    ambiguous: C
  }), l), { raw: A };
}
const lf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function yp(a, i, l, u, f, d) {
  const v = a.confirmed, p = rf(u, l), g = (x, C, M, R, P) => {
    const N = Bo(x, C, M, P);
    return f.observeReset && (N.resetSnapshot = sf(x, M, R)), N;
  };
  if (!v) {
    if (p === void 0) throw Xt();
    const x = nf(a, p, d), M = Ho(x.raw, f.versions) === "tuntematon" && x.raw !== null ? { digest: cn(x.raw), where: "tallenne" } : void 0;
    return x.wait && f.observeReset ? Is : g(
      { ...a, ambiguous: x.wait ? a.ambiguous : x.ambiguous },
      x.raw === p ? "ajantasainen" : "odottaa",
      x.raw,
      p,
      M
    );
  }
  if (p === void 0) return Bo(a, "lukuvirhe", v.raw);
  const S = Oo(a, v.raw, p, f.versions);
  if (Do(S.kind) && !a.kept?.some((x) => x.digest === S.digest))
    return i.put(Yn({ ...a, kept: Ls(a.kept, p, S.digest, S.kind, v.revision) }), l), lf;
  if (S.kind === "tuntematon" && f.replace !== S.digest)
    return g(a, "tuntematon", v.raw, p, { digest: S.digest, where: "peili" });
  if (S.kind !== "ajantasainen")
    try {
      u.setItem(l, v.raw);
    } catch {
      return g(a, "odottaa", v.raw, p);
    }
  const j = v.mirrored ? a : { ...a, confirmed: { ...v, mirrored: !0 } };
  return j !== a && i.put(Yn(j), l), g(j, "ajantasainen", v.raw, v.raw);
}
async function Fs(a, i, l, u, f = {}) {
  const d = Date.now();
  for (let v = 0; v < 3; ) {
    const p = await zs(a, i, u, (g, S) => yp(g, S, i, l, f, d));
    if (p === Is)
      u = Math.max(u, d + Wo + Rn), await of(25);
    else if (p === lf) v++;
    else return p;
  }
  throw Xt();
}
const of = (a) => new Promise((i) => setTimeout(i, a));
function gp(a, i, l, u = {}) {
  return gi(a, async () => {
    const f = await yi();
    return Fs(f, a, i, Date.now() + Rn, { versions: u.versions, observeReset: u.observeReset });
  }, l);
}
function Vc(a, i, l, u, f = {}) {
  return gi(a, async () => {
    const d = await yi(), v = Date.now();
    let p = v + Rn;
    const g = f.reset?.id ?? crypto.randomUUID();
    let S;
    for (; !S; ) {
      const j = await zs(
        d,
        a,
        p,
        (x, C) => vp(x, C, a, i, l, g, v, f)
      );
      j !== Is ? S = j : (p = Math.max(p, v + Wo + Rn), await of(25));
    }
    try {
      return await Fs(d, a, i, Math.max(p, Date.now() + 500), f);
    } catch {
      return { ...Bo({}, "odottaa", S.raw), unread: !0 };
    }
  }, u);
}
function kp(a, i) {
  return gi(a, async () => {
    const l = await yi();
    return zs(l, a, Date.now() + Rn, (u) => ({ copies: u.kept ?? [], ambiguous: u.ambiguous }));
  }, i);
}
function wp(a) {
  const i = { digests: a.kept.filter((l) => l.reason !== "tuntematon").map((l) => l.digest) };
  if (a.ambiguous) {
    const { kind: l, revision: u, id: f } = a.ambiguous;
    i.ambiguous = { kind: l, revision: u, id: f };
  }
  return i;
}
const xp = (a, i) => a.kind === i.kind && a.revision === i.revision && a.id === i.id;
function Sp(a, i, l, u, f = {}) {
  return gi(a, async () => {
    const d = await yi(), v = Date.now() + Rn, p = new Set(l.digests);
    return await zs(d, a, v, (g, S) => {
      const j = g.kept?.filter((C) => !p.has(C.digest)), x = g.ambiguous && l.ambiguous && xp(g.ambiguous, l.ambiguous) ? void 0 : g.ambiguous;
      (j?.length !== g.kept?.length || x !== g.ambiguous) && S.put(Yn({ ...g, kept: j, ambiguous: x }), a);
    }), Fs(d, a, i, v, { versions: f.versions, observeReset: f.observeReset });
  }, u);
}
function Ep(a, i, l, u, f = {}) {
  return gi(a, async () => {
    const d = await yi();
    return Fs(d, a, i, Date.now() + Rn, { versions: f.versions, observeReset: f.observeReset, replace: l });
  }, u);
}
async function gi(a, i, l) {
  if (!l) return i();
  const u = new AbortController();
  let f = !1, d;
  try {
    return await new Promise((v, p) => {
      d = setTimeout(() => {
        p(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, fp), l.request(a, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return f = !0, clearTimeout(d), i().then(v, p);
      }).catch(p);
    });
  } catch (v) {
    if (clearTimeout(d), f || u.signal.aborted) throw v;
    return i();
  }
}
const _p = 4e3, Wc = 12, jp = 1500;
function Tp(a, i) {
  const l = a.left + a.stickyLeft, u = a.right;
  let f = 0;
  if (i.left < l ? f = i.left - l - Wc : i.right > u && (f = i.right - u + Wc), f === 0) return null;
  const d = Math.max(0, Math.min(a.maxScroll, a.scrollLeft + f));
  return Math.abs(d - a.scrollLeft) < 1 ? null : d;
}
function Cp(a, i) {
  return i.right <= a.left + a.stickyLeft || i.left >= a.right;
}
function Np(a, i, l, { stickySelector: u, enabled: f = !0, playback: d } = {}) {
  const v = Te.useRef(0), p = Te.useRef(!1), g = Te.useRef(""), S = Te.useRef(0), j = Te.useRef(d);
  Te.useEffect(() => {
    const x = a.current;
    if (!x || !f) return;
    const C = () => {
      v.current = Date.now() + _p;
    }, M = () => {
      p.current = !0, C();
    }, R = () => {
      p.current && (p.current = !1, C());
    }, P = (N) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(N.key) && C();
    };
    return x.addEventListener("pointerdown", M, { passive: !0 }), x.addEventListener("touchstart", M, { passive: !0 }), x.addEventListener("wheel", C, { passive: !0 }), x.addEventListener("keydown", P), window.addEventListener("pointerup", R, { passive: !0 }), window.addEventListener("pointercancel", R, { passive: !0 }), window.addEventListener("touchend", R, { passive: !0 }), window.addEventListener("touchcancel", R, { passive: !0 }), () => {
      x.removeEventListener("pointerdown", M), x.removeEventListener("touchstart", M), x.removeEventListener("wheel", C), x.removeEventListener("keydown", P), window.removeEventListener("pointerup", R), window.removeEventListener("pointercancel", R), window.removeEventListener("touchend", R), window.removeEventListener("touchcancel", R);
    };
  }, [a, f]), Te.useLayoutEffect(() => {
    const x = d !== void 0 && !!d && d !== j.current;
    j.current = d, x && !p.current && (v.current = 0);
  }, [d]), Te.useLayoutEffect(() => {
    d === void 0 && g.current === "" && l !== "" && Date.now() - S.current > jp && !p.current && (v.current = 0), g.current !== "" && l === "" && (S.current = Date.now()), g.current = l;
    const x = a.current;
    if (!x || !f || !l || p.current || Date.now() < v.current) return;
    const C = x.querySelector(i);
    if (!C) return;
    const M = x.getBoundingClientRect(), R = C.getBoundingClientRect(), P = u ? x.querySelector(u) : null, N = P && getComputedStyle(P).position === "sticky" ? P.getBoundingClientRect().width : 0, W = {
      left: M.left,
      right: M.left + x.clientWidth,
      scrollLeft: x.scrollLeft,
      maxScroll: x.scrollWidth - x.clientWidth,
      stickyLeft: N
    }, A = Tp(W, R);
    if (A === null) return;
    const Y = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Cp(W, R);
    typeof x.scrollTo == "function" ? x.scrollTo({ left: A, behavior: Y ? "auto" : "smooth" }) : x.scrollLeft = A;
  }, [a, i, l, u, f, d]);
}
const Mp = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), Rp = ["e", "B", "G", "D", "A", "E"];
function Lp({ string: a }) {
  return /* @__PURE__ */ m.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ m.jsxs("span", { children: [
      a + 1,
      " · ",
      /* @__PURE__ */ m.jsx("strong", { children: Rp[a] })
    ] }),
    a === 0 ? /* @__PURE__ */ m.jsx("small", { children: "ohuin" }) : a === 5 ? /* @__PURE__ */ m.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Pp = (a) => ({ "--string-thickness": 1.25 + a * 0.45 + "px" }), Ap = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function zp({ min: a, max: i }) {
  return /* @__PURE__ */ m.jsx("thead", { children: /* @__PURE__ */ m.jsxs("tr", { children: [
    /* @__PURE__ */ m.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - a + 1 }, (l, u) => {
      const f = a + u;
      return /* @__PURE__ */ m.jsxs("th", { scope: "col", className: f === 0 ? "open-fret" : "", children: [
        f,
        f > 0 && f % 12 === 0 ? /* @__PURE__ */ m.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Mp.has(f) ? /* @__PURE__ */ m.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, f);
    })
  ] }) });
}
function Ip({ area: a, marks: i = [], mutedStrings: l = [], disabled: u = !1, onAnswer: f, caption: d = "Otelauta", follow: v = "hints", playback: p }) {
  const g = { "--cols": a.max - a.min + 1 }, { strings: S, min: j, max: x } = a, [C, M] = Te.useState({ string: Math.min(...S), fret: j }), R = Te.useRef(null), P = new Map(i.map((G) => [ci(G), G])), N = i.map((G) => `${ci(G)}${G.kind}`).join(",");
  Te.useEffect(() => {
    if (v !== "hints") return;
    const G = R.current, K = G?.querySelector(".target, .anchor");
    G && K && (G.scrollLeft += K.getBoundingClientRect().left - G.getBoundingClientRect().left - G.clientWidth / 2 + K.clientWidth / 2);
  }, [N, v]), Te.useEffect(() => {
    v === "playing" && R.current && (R.current.scrollLeft = 0);
  }, [v, j, x]);
  const W = i.find((G) => G.kind === "playing");
  Np(R, ".playing", W ? ci(W) : "", { stickySelector: "tbody th", enabled: v === "playing", playback: p });
  const [A, $] = Te.useState({ left: !1, right: !1 });
  Te.useEffect(() => {
    const G = R.current;
    if (!G) return;
    const K = () => {
      const he = G.scrollLeft > 2, Me = G.scrollLeft + G.clientWidth < G.scrollWidth - 2;
      $((xe) => xe.left === he && xe.right === Me ? xe : { left: he, right: Me });
    };
    K(), G.addEventListener("scroll", K, { passive: !0 });
    const re = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return re?.observe(G), () => {
      G.removeEventListener("scroll", K), re?.disconnect();
    };
  }, [N, j, x]);
  const Y = S.includes(C.string) && C.fret >= j && C.fret <= x ? C : { string: Math.min(...S), fret: j };
  return /* @__PURE__ */ m.jsxs("div", { className: "fret-wrap" + (A.left ? " more-left" : "") + (A.right ? " more-right" : ""), children: [
    (A.left || A.right) && /* @__PURE__ */ m.jsxs("p", { className: "fret-scroll-hint", children: [
      A.left && /* @__PURE__ */ m.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      A.left && A.right ? "molemmilla puolilla" : A.right ? "oikealla" : "vasemmalla",
      A.right && /* @__PURE__ */ m.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ m.jsx("div", { ref: R, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ m.jsxs("table", { className: "practice-board", style: g, children: [
      /* @__PURE__ */ m.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ m.jsx(zp, { min: j, max: x }),
      /* @__PURE__ */ m.jsx("tbody", { children: Yc.OPEN_PITCHES.map((G, K) => /* @__PURE__ */ m.jsxs("tr", { className: S.includes(K) ? "" : "unused", style: Pp(K), children: [
        /* @__PURE__ */ m.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${Ao[K]}${l.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ m.jsx(Lp, { string: K }),
          l.includes(K) && /* @__PURE__ */ m.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        _h([K], j, x).map((re) => {
          const he = P.get(ci(re)), Me = `${Ao[K]}-kieli, ${Sh(re.fret)}`;
          return /* @__PURE__ */ m.jsx("td", { className: `${re.fret === 0 ? "open-fret " : ""}${he ? he.kind === "answer" ? "target" : he.kind : ""}`, children: /* @__PURE__ */ m.jsx(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": re.fret,
              tabIndex: Y.string === K && Y.fret === re.fret ? 0 : -1,
              onFocus: () => M(re),
              onKeyDown: (xe) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(xe.key)) return;
                xe.preventDefault();
                const He = [...S].sort((Ke, Le) => Ke - Le), De = He.indexOf(K), Re = xe.key === "ArrowUp" ? He[Math.max(0, De - 1)] : xe.key === "ArrowDown" ? He[Math.min(He.length - 1, De + 1)] : K, Be = xe.key === "Home" ? j : xe.key === "End" ? x : Math.max(j, Math.min(x, re.fret + (xe.key === "ArrowRight" ? 1 : xe.key === "ArrowLeft" ? -1 : 0)));
                xe.currentTarget.closest("table")?.querySelector(`button[data-string="${Re}"][data-fret="${Be}"]`)?.focus();
              },
              disabled: u || !S.includes(K),
              "aria-label": Me + (he ? `, ${Ap[he.kind]}${he.label ? " " + he.label : ""}` : ""),
              onClick: () => f?.(re),
              children: he ? /* @__PURE__ */ m.jsx("span", { className: "dot", children: he.label || "●" }) : null
            }
          ) }, re.fret);
        })
      ] }, K)) })
    ] }) })
  ] });
}
const _r = (a, i = 1) => a.toFixed(i).replace(".", ","), xr = (a) => {
  const i = Math.round(Ns(a));
  return `${i < 0 ? "−" : ""}${Math.abs(i)} dB`;
}, af = (a) => (a > 0 ? "+" : a < 0 ? "−" : "±") + _r(Math.abs(a), 0);
function Lo({ s: a, game: i }) {
  const l = a.devices.some((u) => u.id === a.device);
  return /* @__PURE__ */ m.jsxs("div", { className: "riff-device", children: [
    /* @__PURE__ */ m.jsx("label", { htmlFor: "riff-device", children: "Äänitulo" }),
    /* @__PURE__ */ m.jsxs("select", { id: "riff-device", value: l || !a.device ? a.device : "", onChange: (u) => i.setDevice(u.target.value), children: [
      /* @__PURE__ */ m.jsx("option", { value: "", children: "Järjestelmän oletus" }),
      a.devices.map((u) => /* @__PURE__ */ m.jsx("option", { value: u.id, children: u.label }, u.id))
    ] }),
    /* @__PURE__ */ m.jsxs("p", { className: "riff-help", "data-testid": "mic-device", children: [
      a.micInfo ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        "Käytössä: ",
        /* @__PURE__ */ m.jsx("strong", { children: a.micInfo.label || "nimetön äänitulo" }),
        " · ",
        a.micInfo.channels,
        " ",
        a.micInfo.channels === 1 ? "kanava" : "kanavaa",
        " · ",
        _r(a.micInfo.sampleRate / 1e3, 1),
        " kHz"
      ] }) : "Mikrofoni ei ole auki.",
      a.micInfo?.fallback && /* @__PURE__ */ m.jsx(m.Fragment, { children: " · Valittua laitetta ei löytynyt, joten käytössä on järjestelmän oletus." })
    ] }),
    !a.devices.length && a.micInfo && /* @__PURE__ */ m.jsx("p", { className: "riff-help", children: "Selain ei ilmoittanut laitteita. Valitse laite tarvittaessa järjestelmän ääniasetuksista ja valitse sitten ”Järjestelmän oletus” uudelleen." })
  ] });
}
const Fp = {
  silent: "Taso on äänikynnyksen alapuolella.",
  unclear: "Ääntä tulee, mutta selkeää sävelkorkeutta ei löydy (selkeys alle 94 %).",
  "out-of-range": "Taajuus on kitaran alueen ulkopuolella.",
  "off-pitch": "Sävel tunnistettiin, mutta se on yli ±35 senttiä vireestä.",
  pitch: "Sävelkorkeus tunnistettu."
}, Hc = {
  silent: "Ei ääntä kynnyksen yläpuolella.",
  unclear: "Ei selkeää säveltä.",
  "out-of-range": "Taajuus alueen ulkopuolella.",
  "off-pitch": "Liian epävireinen.",
  "waiting-new-pluck": "Sama sävel soi yhä: odotetaan uutta näppäystä tai lyhyttä vaimennusta.",
  harmonic: "Edellisen sävelen ylä-ääni tai oktaavi: ei uusi näppäily ilman uutta aluketta.",
  "too-quiet-for-change": "Eri sävel, mutta liian hiljainen (myötäresonanssi?): ei uusi näppäily ilman aluketta.",
  stabilizing: "Sävel vakautuu."
}, Kc = { quiet: "hiljaisuuden jälkeen", onset: "uusi aluke", "pitch-change": "sävelen vaihto" }, Op = { game: "riffiyritykseen", "mic-check": "mikrofonitestiin", "not-routed": "ei välitetty (ei vastausvuoroa)" };
function Dp({ s: a }) {
  const i = a.diag;
  if (!i) return /* @__PURE__ */ m.jsx("p", { className: "riff-help", "data-testid": "diag", children: "Odotetaan mikrofonin ensimmäisiä analyysitietoja…" });
  const l = i.frame, u = i.pluck, f = l.rms >= i.minRms, d = Math.max(0, Math.min(100, (Ns(l.rms) + 60) / 60 * 100)), v = Math.max(0, Math.min(100, (Ns(i.minRms) + 60) / 60 * 100)), p = (g, S, j, x) => /* @__PURE__ */ m.jsxs("li", { className: g ? "ok" : "no", "data-testid": `diag-${x}`, children: [
    /* @__PURE__ */ m.jsxs("strong", { children: [
      /* @__PURE__ */ m.jsx("span", { "aria-hidden": "true", children: g ? "●" : "○" }),
      " ",
      S
    ] }),
    /* @__PURE__ */ m.jsx("span", { children: j })
  ] });
  return /* @__PURE__ */ m.jsxs("div", { className: "riff-diag", "data-testid": "diag", children: [
    /* @__PURE__ */ m.jsxs("div", { className: "riff-meter", role: "meter", "aria-label": "Äänitaso", "aria-valuemin": -60, "aria-valuemax": 0, "aria-valuenow": Math.round(Ns(l.rms)), children: [
      /* @__PURE__ */ m.jsx("span", { className: "fill", style: { width: d + "%" } }),
      /* @__PURE__ */ m.jsx("span", { className: "threshold", style: { left: v + "%" }, title: "Äänikynnys" })
    ] }),
    /* @__PURE__ */ m.jsxs("ol", { className: "riff-stages", children: [
      p(f, "1. Ääntä mikrofonista", /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        xr(l.rms),
        " (kynnys ",
        xr(i.minRms),
        ")",
        l.levels.length > 1 ? ` · kanavat ${l.levels.map(xr).join(" / ")}, analysoidaan kanavaa ${l.channel + 1}` : "",
        l.peak > 0.98 ? " · leikkautuu: pienennä gainia" : ""
      ] }), "level"),
      p(l.status === "pitch" || l.status === "off-pitch", "2. Sävelkorkeus", l.frequency ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        _r(l.frequency),
        " Hz · ",
        l.midi !== void 0 ? `${Ye(l.midi)} (MIDI ${l.midi})` : "–",
        " · ",
        l.cents !== void 0 ? `${af(l.cents)} snt` : "",
        " · selkeys ",
        Math.round((l.clarity ?? 0) * 100),
        " %"
      ] }) : /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        Fp[l.status],
        l.clarity ? ` Selkeys ${Math.round(l.clarity * 100)} %.` : ""
      ] }), "pitch"),
      p(
        !!u.candidate && u.reason === "stabilizing" || !!u.last && u.reason === null,
        "3. Vakaa sävel",
        u.candidate ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          Ye(u.candidate.midi),
          ": ",
          Math.round(u.candidate.heldMs),
          " / 240 ms"
        ] }) : u.reason ? Hc[u.reason] : "–",
        "stable"
      ),
      p(u.armed, "4. Uusi näppäily", /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        u.armed ? `Valmis hyväksymään (${Kc[u.armedBy]}).` : u.reason ? Hc[u.reason] : "Odotetaan uutta näppäystä.",
        u.last && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          " Viimeisin: ",
          /* @__PURE__ */ m.jsx("strong", { children: Ye(u.last.midi) }),
          " (",
          Kc[u.last.armedBy],
          "), näppäilyjä ",
          u.count,
          "."
        ] })
      ] }), "pluck"),
      p(i.routed.last?.route === "game", "5. Välitetty pelille", i.routed.last ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        Ye(i.routed.last.midi),
        " → ",
        Op[i.routed.last.route],
        " · yhteensä ",
        i.routed.count
      ] }) : "Ei vielä näppäilyjä.", "routed")
    ] }),
    /* @__PURE__ */ m.jsxs("p", { className: "riff-help", children: [
      "Taustakohina ",
      a.noise ? `${xr(a.noise.noise)} → äänikynnys ${xr(a.minRms)}` : `ei mitattu, oletuskynnys ${xr(a.minRms)}`,
      ". Diagnostiikka ei lähetä mitään peliin."
    ] })
  ] });
}
const Bp = {
  "no-signal": "Näppää kieli ja anna sen soida.",
  unreliable: "Epävarma havainto – näppää kieli uudelleen ja anna soida. Viritysohjetta ei anneta.",
  far: "",
  flat: "Liian matala – kiristä kieltä hieman.",
  "in-tune": "Vireessä!",
  sharp: "Liian korkea – löysää kieltä hieman."
};
function $p({ s: a, game: i }) {
  const l = a.tuner, u = l?.cents ?? 0, f = l && ["flat", "in-tune", "sharp"].includes(l.status), d = 50 + Math.max(-50, Math.min(50, u));
  return /* @__PURE__ */ m.jsxs("div", { className: "riff-tuner", "data-testid": "tuner", children: [
    /* @__PURE__ */ m.jsxs("fieldset", { className: "riff-strings", children: [
      /* @__PURE__ */ m.jsx("legend", { children: "Kieli" }),
      /* @__PURE__ */ m.jsx("button", { type: "button", "aria-pressed": a.tunerTarget === null, onClick: () => i.setTunerTarget(null), children: "Auto" }),
      As.map((v) => /* @__PURE__ */ m.jsxs("button", { type: "button", "aria-pressed": a.tunerTarget === v.midi, onClick: () => i.setTunerTarget(v.midi), children: [
        /* @__PURE__ */ m.jsx("strong", { children: v.name }),
        /* @__PURE__ */ m.jsxs("small", { children: [
          v.number,
          ". kieli"
        ] })
      ] }, v.midi))
    ] }),
    /* @__PURE__ */ m.jsxs("div", { className: `riff-tuner-readout ${l?.status ?? "no-signal"}`, role: "status", "data-testid": "tuner-status", "data-status": l?.status ?? "no-signal", children: [
      /* @__PURE__ */ m.jsx("p", { className: "target", children: l ? /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        "Tavoite ",
        /* @__PURE__ */ m.jsx("strong", { children: l.target.name }),
        " (",
        _r(440 * 2 ** ((l.target.midi - 69) / 12), 2),
        " Hz)",
        l.auto ? ", valittu automaattisesti" : ""
      ] }) : "Näppää kieli." }),
      /* @__PURE__ */ m.jsx("p", { className: "value", "data-testid": "tuner-cents", children: f ? `${af(u)} senttiä` : "–" }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-tuner-scale", "aria-hidden": "true", children: [
        /* @__PURE__ */ m.jsx("span", { className: "zone", style: { left: `${50 - Ms}%`, width: `${Ms * 2}%` } }),
        f && /* @__PURE__ */ m.jsx("span", { className: "needle", style: { left: d + "%" } }),
        /* @__PURE__ */ m.jsx("span", { className: "label left", children: "−50" }),
        /* @__PURE__ */ m.jsx("span", { className: "label mid", children: "0" }),
        /* @__PURE__ */ m.jsx("span", { className: "label right", children: "+50" })
      ] }),
      /* @__PURE__ */ m.jsx("p", { className: "advice", "data-testid": "tuner-advice", children: l?.status === "far" && l.heardMidi !== void 0 ? `Kuulen ${Ye(l.heardMidi)} (${_r(l.frequency)} Hz), mikä on yli puolisävelaskeleen päässä kielestä ${l.target.name}. Tarkista, että soitat oikeaa kieltä.` : Bp[l?.status ?? "no-signal"] }),
      l?.frequency && l.status !== "far" && /* @__PURE__ */ m.jsxs("p", { className: "riff-help", "data-testid": "tuner-frequency", children: [
        "Mitattu ",
        _r(l.frequency, 2),
        " Hz",
        l.heardMidi !== void 0 ? ` · lähin sävel ${Ye(l.heardMidi)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ m.jsxs("p", { className: "riff-help", children: [
      "A4 = 440 Hz. Vihreä alue on ±",
      Ms,
      " senttiä. Viritin käyttää samaa sävelentunnistusta kuin peli, mutta sen lukemat eivät koskaan mene peliin."
    ] })
  ] });
}
const Up = { strings: zo, min: Xh, max: bh, fixed: "" }, Vp = (a) => a.level.strings, Wp = {
  manual: "Peli on tauolla.",
  background: "Peli pysähtyi, koska välilehti siirtyi taustalle. Mikrofoni ja äänet on suljettu.",
  "mic-lost": "Yhteys mikrofoniin katkesi (laite irrotettiin tai selain pysäytti äänen). Tarkista laite ja jatka."
}, Hp = { pending: "harmaa, ei vielä ratkaistu", red: "punainen, väärä sävel – yritä tätä kohtaa uudelleen", green: "vihreä, oikein heti", yellow: "keltainen, löytyi virheen jälkeen" }, Qc = { pending: "", red: "✗", green: "✓", yellow: "↻" };
function Gc(a) {
  const i = a.heard;
  return i ? i.status === "silent" ? "alle äänikynnyksen" : i.status === "pitch" && i.midi !== void 0 ? Ye(i.midi) : i.status === "off-pitch" && i.midi !== void 0 ? `${Ye(i.midi)}, epävireinen` : "ääntä, ei selvää säveltä" : "ei vielä analyysia";
}
function Kp(a) {
  const i = /* @__PURE__ */ new Map();
  return a.riff.spots.forEach((l, u) => {
    const f = { ...l, midi: a.riff.midi[u] }, d = ci(f), v = i.get(d);
    i.set(d, { ...f, kind: a.playing === u ? "playing" : v?.kind ?? "answer", label: v ? `${v.label}·${u + 1}` : String(u + 1) });
  }), [...i.values()];
}
const Po = (a) => `${qe[a - 1]?.name ?? `Kotitreeni ${a}`} – ${qe[a - 1]?.title ?? ""}`;
function Qp({ s: a }) {
  const i = a.riff.midi.length;
  return /* @__PURE__ */ m.jsx("ol", { className: "riff-slots", "aria-label": `Ratkaistu ${a.index} / ${i} säveltä`, "data-testid": "slots", children: a.riff.midi.map((l, u) => {
    const f = a.marks[u] ?? "pending", d = a.modelPlaying && a.playing === u, v = (f === "pending" || f === "red") && u === a.index && a.phase === "listening", p = f === "pending" && a.memory[u] != null, g = f === "green" || f === "yellow" ? Ye(l) : d ? "♪" : p ? Ye(a.memory[u]) : Qc[f] || (v ? "?" : "");
    return /* @__PURE__ */ m.jsxs(
      "li",
      {
        className: `${f}${v ? " current" : ""}${d ? " model" : ""}${p ? " memory" : ""}`,
        "data-mark": f,
        "aria-label": `${u + 1}. sävel: ${Hp[f]}${p ? `, muistivihje ${Ye(a.memory[u])}` : ""}${v ? ", vuorossa" : ""}`,
        children: [
          /* @__PURE__ */ m.jsx("span", { className: "slot-note", "aria-hidden": "true", children: g }),
          (f === "green" || f === "yellow") && /* @__PURE__ */ m.jsx("span", { className: "slot-symbol", "aria-hidden": "true", children: Qc[f] })
        ]
      },
      u
    );
  }) });
}
function Gp({ game: a }) {
  const i = Te.useSyncExternalStore(a.subscribe, a.getState), [l, u] = Te.useState(null), f = Te.useRef(), d = ["ready", "model-playing", "output-settling", "listening", "success", "retry", "paused"].includes(i.phase), v = d ? "play" : i.phase, p = Te.useRef(null), g = Te.useRef(null), S = Te.useRef(v);
  Te.useEffect(() => {
    S.current !== v && (v === "level-complete" ? g.current?.focus() : p.current?.focus()), S.current = v;
  }, [v]), Te.useEffect(() => {
    const A = () => {
      document.visibilityState === "hidden" && a.pause("background");
    }, $ = () => a.stop(), Y = () => {
      a.refreshDevices();
    };
    return document.addEventListener("visibilitychange", A), window.addEventListener("pagehide", $), navigator.mediaDevices?.addEventListener?.("devicechange", Y), () => {
      document.removeEventListener("visibilitychange", A), window.removeEventListener("pagehide", $), navigator.mediaDevices?.removeEventListener?.("devicechange", Y), clearTimeout(f.current);
    };
  }, [a]);
  const j = i.riff.midi.length, x = i.input === "board", C = x && ["ready", "listening", "success", "retry"].includes(i.phase), M = Vp(i);
  function R() {
    clearTimeout(f.current), u(null), a.stop();
  }
  function P(A) {
    a.tap(A.midi) && (clearTimeout(f.current), u(($) => ({ p: A, n: ($?.n ?? 0) + 1 })), f.current = setTimeout(() => u(null), 450));
  }
  const N = [
    ...i.hint ? Kp(i) : [],
    ...l && x ? [{ ...l.p, kind: "playing", label: Ye(l.p.midi) }] : []
  ];
  if (i.phase === "idle") {
    const A = (G) => a.progress(G), $ = A(i.input).level, Y = (G) => `${qe[A(G).level - 1].name}, suoritettu ${A(G).completed.length}/${qe.length}`;
    return /* @__PURE__ */ m.jsxs("section", { className: "riff-game", "data-phase": "idle", "aria-labelledby": "riff-title", children: [
      /* @__PURE__ */ m.jsxs("a", { className: "back-link riff-back", href: "kitaraharjoittelija.html?polku=otelauta", children: [
        /* @__PURE__ */ m.jsx("span", { "aria-hidden": "true", children: "←" }),
        " Takaisin harjoitusvalikkoon"
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "intro riff-intro", children: [
        /* @__PURE__ */ m.jsx("h1", { id: "riff-title", ref: p, tabIndex: -1, children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ m.jsx("p", { children: "Kuuntele lyhyt riffi ja soita se takaisin samassa järjestyksessä. Harjoittele omaan tahtiisi." })
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-next", "data-testid": "next-training", children: [
        /* @__PURE__ */ m.jsx("p", { className: "eyebrow", children: A("mic").completed.length || A("board").completed.length ? "JATKA" : "ALOITA TÄSTÄ" }),
        /* @__PURE__ */ m.jsx("h2", { children: Po($) }),
        /* @__PURE__ */ m.jsx("p", { children: "Kolme lyhyttä riffiä. Harjoituskieli näkyy korostettuna otelaudalla." })
      ] }),
      /* @__PURE__ */ m.jsx("h2", { children: "Millä soitat?" }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-choices", children: [
        /* @__PURE__ */ m.jsxs("button", { type: "button", className: "riff-choice", onClick: () => a.startMic(), children: [
          /* @__PURE__ */ m.jsx("strong", { children: "Oikea kitara" }),
          /* @__PURE__ */ m.jsx("span", { children: "Soita omalla kitaralla. Valitse äänitulo, testaa mikrofoni ja viritä halutessasi. Ääni käsitellään vain tässä selaimessa eikä sitä tallenneta." })
        ] }),
        /* @__PURE__ */ m.jsxs("button", { type: "button", className: "riff-choice", onClick: () => a.startBoard(), children: [
          /* @__PURE__ */ m.jsx("strong", { children: "Virtuaalikitara" }),
          /* @__PURE__ */ m.jsx("span", { children: "Soita otelaudalla hiirellä, kosketuksella tai näppäimistöllä. Ei mikrofonia." })
        ] })
      ] }),
      /* @__PURE__ */ m.jsxs("p", { className: "riff-tally", "data-testid": "tally", children: [
        "Oikea kitara: ",
        Y("mic"),
        " · Virtuaalikitara: ",
        Y("board")
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-tools-links", role: "group", "aria-label": "Oikean kitaran työkalut", children: [
        /* @__PURE__ */ m.jsx("button", { type: "button", className: "link", onClick: () => a.openTools("tuner"), children: "Viritin" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", className: "link", onClick: () => a.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" })
      ] })
    ] });
  }
  const W = i.phase === "ready" ? "Kuuntele riffi aloittaaksesi." : i.phase === "model-playing" ? "Kuuntele riffi…" : i.phase === "output-settling" ? "Valmistaudu…" : i.phase === "listening" ? i.modelPlaying ? "Kuuntele riffi…" : "Sinun vuorosi!" : i.phase === "success" ? "Riffi läpäisty!" : i.phase === "retry" ? "Riffi soitettu loppuun" : i.phase === "paused" ? Wp[i.pausedReason ?? "manual"] : "";
  return /* @__PURE__ */ m.jsxs("section", { className: "riff-game", "data-phase": i.phase, "data-input": i.input, "aria-labelledby": "riff-title", children: [
    !d && /* @__PURE__ */ m.jsxs("div", { className: "riff-top", children: [
      /* @__PURE__ */ m.jsx("h1", { id: "riff-title", ref: p, tabIndex: -1, children: "Riffikaiku (beta)" }),
      /* @__PURE__ */ m.jsxs("span", { children: [
        i.input === "mic" ? "Oikea kitara" : "Virtuaalikitara",
        i.micInfo && i.input === "mic" ? ` · ${i.micInfo.label}` : ""
      ] })
    ] }),
    i.phase === "permission" && /* @__PURE__ */ m.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ m.jsx("p", { className: "riff-status", role: "status", children: "Pyydetään mikrofonilupaa…" }),
      /* @__PURE__ */ m.jsx("p", { className: "riff-help", children: "Salli mikrofoni selaimen kysymyksestä. Voit myös pelata virtuaalikitaralla." }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" })
      ] })
    ] }),
    i.phase === "error" && /* @__PURE__ */ m.jsxs("div", { className: "riff-panel", children: [
      /* @__PURE__ */ m.jsx("p", { className: "riff-status bad", role: "alert", "data-testid": "riff-error", children: i.error }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ m.jsx("button", { type: "button", className: "primary", onClick: () => a.startBoard(), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.startMic(), children: "Yritä mikrofonia uudelleen" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" })
      ] }),
      i.devices.length > 0 && /* @__PURE__ */ m.jsx(Lo, { s: i, game: a })
    ] }),
    i.phase === "mic-check" && /* @__PURE__ */ m.jsxs("div", { className: "riff-panel", "data-testid": "mic-setup", children: [
      /* @__PURE__ */ m.jsx("h2", { children: "Oikea kitara: valmistelu" }),
      /* @__PURE__ */ m.jsx(Lo, { s: i, game: a }),
      /* @__PURE__ */ m.jsx("h3", { children: "Mikrofonin testi" }),
      i.calibrating ? /* @__PURE__ */ m.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }) : /* @__PURE__ */ m.jsxs("p", { children: [
        "Soita ",
        /* @__PURE__ */ m.jsxs("strong", { children: [
          "vapaa B-kieli (",
          Ye(di),
          ")"
        ] }),
        ", toiseksi ohuin kieli, ja anna sen soida hetki."
      ] }),
      /* @__PURE__ */ m.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee: ",
        /* @__PURE__ */ m.jsx("strong", { "data-testid": "heard", children: Gc(i) })
      ] }),
      i.feedback && /* @__PURE__ */ m.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ m.jsx("button", { type: "button", className: "primary", disabled: i.check === "waiting", onClick: () => a.continueAfterCheck(), children: i.check === "other" ? "Aloita silti harjoitus" : "Aloita harjoitus" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.openTools("tuner"), children: "Viritä kitara (valinnainen)" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.openTools("diagnostics"), children: "Mikrofonin diagnostiikka" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.switchInput("board"), children: "Pelaa virtuaalikitaralla" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" })
      ] }),
      /* @__PURE__ */ m.jsx("p", { className: "riff-help", children: "Jos sävel ei tunnistu, avaa diagnostiikka: se näyttää, tuleeko ääntä, tunnistuuko sävelkorkeus ja hyväksytäänkö näppäily." })
    ] }),
    i.phase === "tools" && /* @__PURE__ */ m.jsxs("div", { className: "riff-panel", "data-testid": "tools", children: [
      /* @__PURE__ */ m.jsxs("div", { className: "riff-tools-switch", role: "group", "aria-label": "Mikrofonin työkalut", children: [
        /* @__PURE__ */ m.jsx("button", { type: "button", "aria-pressed": i.tool === "tuner", onClick: () => a.setTool("tuner"), children: "Viritin" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", "aria-pressed": i.tool === "diagnostics", onClick: () => a.setTool("diagnostics"), children: "Diagnostiikka" })
      ] }),
      /* @__PURE__ */ m.jsx(Lo, { s: i, game: a }),
      i.calibrating && /* @__PURE__ */ m.jsx("p", { className: "riff-status", role: "status", "data-testid": "calibrating", children: "Pidä kielet hiljaa hetki: mitataan taustakohinaa…" }),
      i.feedback && !i.calibrating && /* @__PURE__ */ m.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", children: i.feedback.text }),
      i.tool === "tuner" ? /* @__PURE__ */ m.jsx($p, { s: i, game: a }) : /* @__PURE__ */ m.jsx(Dp, { s: i }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-actions", children: [
        /* @__PURE__ */ m.jsx("button", { type: "button", className: "primary", onClick: () => a.startFromTools(), children: "Aloita harjoitus" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.closeTools(), children: "Takaisin" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.calibrate(), disabled: i.calibrating, children: "Mittaa taustakohina uudelleen" })
      ] })
    ] }),
    i.phase === "levels" && /* @__PURE__ */ m.jsxs("div", { className: "riff-panel", "data-testid": "levels", children: [
      /* @__PURE__ */ m.jsx("h2", { children: "Kotitreenit" }),
      /* @__PURE__ */ m.jsx("p", { className: "riff-help", children: "Jokainen kotitreeni harjoittaa yhtä kieltä kolmella riffillä. Seuraava avautuu edellisen suorittamisesta." }),
      /* @__PURE__ */ m.jsx("ol", { className: "riff-levels", children: qe.map((A) => {
        const $ = i.completedLevels.includes(A.number), Y = i.unlockedLevels.includes(A.number), G = a.progress(i.input).level === A.number;
        return /* @__PURE__ */ m.jsxs("li", { className: $ ? "done" : Y ? "open" : "locked", children: [
          /* @__PURE__ */ m.jsxs("div", { children: [
            /* @__PURE__ */ m.jsxs("strong", { children: [
              A.name,
              " – ",
              A.title
            ] }),
            /* @__PURE__ */ m.jsx("span", { children: $ ? "suoritettu" : G ? "kesken" : Y ? "avattu" : "lukittu" })
          ] }),
          Y && /* @__PURE__ */ m.jsx("button", { type: "button", className: G ? "primary" : "", onClick: () => a.chooseLevel(A.number, $ && !G), children: G ? "Jatka" : $ ? "Harjoittele uudelleen" : "Aloita" })
        ] }, A.number);
      }) }),
      /* @__PURE__ */ m.jsx("p", { className: "riff-help", children: "Muiden kielten kotitreenit tulevat myöhemmin." }),
      /* @__PURE__ */ m.jsx("div", { className: "riff-actions", children: /* @__PURE__ */ m.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" }) })
    ] }),
    i.phase === "level-complete" && /* @__PURE__ */ m.jsxs("div", { className: "riff-panel riff-cleared", "data-testid": "level-complete", children: [
      /* @__PURE__ */ m.jsx("h2", { tabIndex: -1, ref: g, children: "Onneksi olkoon!" }),
      /* @__PURE__ */ m.jsxs("p", { className: "riff-cleared-big", children: [
        Po(i.level.number),
        " suoritettu!"
      ] }),
      i.level.number < qe.length ? /* @__PURE__ */ m.jsxs("p", { children: [
        "Soitit kaikki kolme riffiä oikein. Olet valmis seuraavaan kotitreeniin: ",
        Po(i.level.number + 1),
        "."
      ] }) : /* @__PURE__ */ m.jsx("p", { children: "Olet suorittanut kaikki nykyiset kotitreenit. Muiden kielten kotitreenit ovat tulossa." }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-actions", children: [
        i.level.number < qe.length && /* @__PURE__ */ m.jsxs("button", { type: "button", className: "primary", onClick: () => a.continueLevel(), children: [
          "Jatka: ",
          qe[i.level.number].name
        ] }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.repeatLevel(), children: "Harjoittele uudelleen" }),
        /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.openLevels(), children: "Kotitreenit" })
      ] }),
      /* @__PURE__ */ m.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ m.jsx("button", { type: "button", onClick: R, children: "Takaisin aloitukseen" }) })
    ] }),
    d && /* @__PURE__ */ m.jsxs("div", { className: "riff-panel riff-play", children: [
      /* @__PURE__ */ m.jsxs("header", { className: "riff-round-heading", children: [
        /* @__PURE__ */ m.jsx("p", { className: "riff-brand", children: "Riffikaiku (beta)" }),
        /* @__PURE__ */ m.jsx("h1", { id: "riff-title", ref: p, tabIndex: -1, "data-testid": "level-heading", children: i.tutorial ? `${qe[0].name} · Opastus` : `${i.level.name} · Riffi ${i.riffNumber}/${i.level.riffs.length}` }),
        /* @__PURE__ */ m.jsx("p", { className: "riff-name", children: i.tutorial ? "Kaksi säveltä" : i.riff.title })
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-turn", children: [
        /* @__PURE__ */ m.jsx("p", { className: `riff-status ${i.phase === "listening" && !i.modelPlaying ? "turn" : i.phase === "success" ? "good" : ""}`, role: "status", "data-testid": "riff-status", children: W }),
        /* @__PURE__ */ m.jsx("p", { className: "riff-instruction", "data-testid": "instruction", children: i.level.instruction })
      ] }),
      /* @__PURE__ */ m.jsx(Qp, { s: i }),
      /* @__PURE__ */ m.jsxs("p", { className: "riff-count", "data-testid": "count", children: [
        "Ratkaistu ",
        i.index,
        "/",
        j,
        i.memory.some((A) => A !== null) ? " · muistivihjeet käytössä" : ""
      ] }),
      i.feedback && /* @__PURE__ */ m.jsx("p", { className: `riff-feedback ${i.feedback.tone}`, role: "status", "data-testid": "feedback", children: i.feedback.text }),
      i.input === "mic" && i.phase !== "paused" && /* @__PURE__ */ m.jsxs("p", { className: "riff-heard", children: [
        "Mikrofoni kuulee",
        ["ready", "success", "retry"].includes(i.phase) && !i.modelPlaying ? " (vapaa kokeilu, ei arvioida)" : "",
        ": ",
        /* @__PURE__ */ m.jsx("strong", { "data-testid": "heard", children: i.modelPlaying ? "tauolla mallin ajan" : Gc(i) })
      ] }),
      i.hint && /* @__PURE__ */ m.jsxs("div", { className: "riff-hint", "data-testid": "hint", children: [
        /* @__PURE__ */ m.jsxs("p", { children: [
          /* @__PURE__ */ m.jsx("strong", { children: "Sävelet:" }),
          " ",
          i.riff.midi.map(Ye).join(" – ")
        ] }),
        /* @__PURE__ */ m.jsx("p", { children: i.riff.tip })
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: `riff-board ${M.length < zo.length ? "has-focus" : ""} ${M.map((A) => `focus-s${A}`).join(" ")}`, "data-testid": "board", children: [
        M.length < zo.length && /* @__PURE__ */ m.jsxs("p", { className: "riff-focus-legend", "data-testid": "focus-legend", children: [
          /* @__PURE__ */ m.jsx("span", { className: "swatch", "aria-hidden": "true" }),
          " Harjoituskieli: ",
          M.map((A) => `${Ao[A]}-kieli`).join(" ja "),
          M.length === 1 ? ` (${qp(M[0])})` : ""
        ] }),
        /* @__PURE__ */ m.jsx(
          Ip,
          {
            area: Up,
            marks: N,
            disabled: !C,
            onAnswer: P,
            caption: x ? C ? "Virtuaalikitara: kaikki kuusi kieltä, nauhat 0–5" : "Virtuaalikitara: odota mallin loppuun" : "Otelauta: soita oikealla kitaralla (mikrofoni kuulee vain sävelkorkeuden)"
          }
        )
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "riff-actions riff-main-actions", children: [
        i.phase === "paused" && /* @__PURE__ */ m.jsx("button", { type: "button", className: "primary", onClick: () => a.resume(), children: "Jatka" }),
        i.phase === "success" && /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          /* @__PURE__ */ m.jsx("button", { type: "button", className: "primary", onClick: () => a.next(), children: i.tutorial ? `Aloita ${qe[0].name}` : "Seuraava riffi" }),
          !i.tutorial && /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => a.playAgain(), children: "Soita uudelleen" })
        ] }),
        i.phase === "retry" && /* @__PURE__ */ m.jsx("button", { type: "button", className: "primary", onClick: () => a.retry(), children: "Yritä uudelleen" }),
        i.phase !== "paused" && /* @__PURE__ */ m.jsx(
          "button",
          {
            type: "button",
            className: ["ready", "listening", "output-settling", "model-playing"].includes(i.phase) ? "primary" : "",
            onClick: () => a.listen(),
            "aria-pressed": i.modelPlaying,
            "data-testid": "listen",
            children: i.modelPlaying ? "Pysäytä kuuntelu" : "Kuuntele riffi"
          }
        ),
        i.phase !== "paused" && /* @__PURE__ */ m.jsx("button", { type: "button", "aria-pressed": i.hint, onClick: () => a.toggleHint(), children: i.hint ? "Piilota vihje" : "Vihje" })
      ] }),
      /* @__PURE__ */ m.jsx("div", { className: "riff-end-actions", children: /* @__PURE__ */ m.jsx("button", { type: "button", onClick: R, children: "Lopeta harjoitus" }) })
    ] })
  ] });
}
function qp(a) {
  return ["ohuin kieli", "toiseksi ohuin", "kolmanneksi ohuin", "kolmanneksi paksuin", "toiseksi paksuin", "paksuin kieli"][a];
}
const un = "musiikin-kartta:riffikaiku:v1", ui = [1], Yp = ["mic", "board"], uf = "kotitreenit", $o = () => ({
  version: 1,
  structure: uf,
  tutorialDone: !1,
  input: "mic",
  fullBoard: !1,
  device: "",
  stats: { mic: {}, board: {} },
  results: [],
  run: { mic: { level: 1, passed: [] }, board: { level: 1, passed: [] } },
  levels: { mic: [], board: [] }
}), pi = (a) => typeof a == "number" && Number.isFinite(a) && a >= 0, cf = (a) => a === "mic" || a === "board", Uo = (a) => Number.isInteger(a) && qe.some((i) => i.number === a), Xp = (a) => {
  const i = a;
  return !!i && typeof i == "object" && pi(i.done) && pi(i.solo) && pi(i.lastAt) && i.solo <= i.done && (i.passed === void 0 || pi(i.passed) && i.passed <= i.done && i.solo <= i.passed);
}, bp = (a) => {
  const i = a;
  return !!i && typeof i == "object" && typeof i.riff == "string" && cf(i.input) && typeof i.hint == "boolean" && ["wrong", "octave", "replays", "ms", "at"].every((l) => pi(i[l])) && (i.passed === void 0 || typeof i.passed == "boolean") && (i.level === void 0 || Number.isInteger(i.level) && i.level > 0);
};
function Jp(a) {
  const i = $o();
  if (!a) return i;
  let l;
  try {
    l = JSON.parse(a);
  } catch {
    return i;
  }
  const u = l;
  if (!u || u.version !== 1) return i;
  i.tutorialDone = u.tutorialDone === !0, i.fullBoard = u.fullBoard === !0, typeof u.device == "string" && (i.device = u.device.slice(0, 256)), cf(u.input) && (i.input = u.input);
  const f = u.structure !== uf;
  for (const d of Yp) {
    const v = u.stats?.[d];
    if (v && typeof v == "object")
      for (const [S, j] of Object.entries(v)) Xp(j) && (i.stats[d][S] = { ...j });
    const p = u.run?.[d];
    if (f) {
      p && p.level === 1 && Array.isArray(p.passed) && (i.run[d] = { level: 1, passed: qe[0].riffs.map((S) => S.id).filter((S) => p.passed.includes(S)) });
      continue;
    }
    if (p && Uo(p.level) && Array.isArray(p.passed)) {
      const S = qe.find((j) => j.number === p.level).riffs.map((j) => j.id);
      i.run[d] = { level: p.level, passed: S.filter((j) => p.passed.includes(j)) };
    }
    const g = u.levels?.[d];
    Array.isArray(g) && (i.levels[d] = [...new Set(g.filter(Uo))].sort((S, j) => S - j));
  }
  return Array.isArray(u.results) && (i.results = u.results.filter(bp).slice(-300).map((d) => f && !d.legacy ? { ...d, legacy: !0 } : d)), i;
}
class Zp {
  constructor(i, l) {
    this.storage = i, this.locks = l, this.data = $o(), this.data = this.read().data;
  }
  storage;
  locks;
  data;
  warning = "";
  listeners = /* @__PURE__ */ new Set();
  getWarning = () => this.warning;
  subscribe = (i) => (this.listeners.add(i), () => {
    this.listeners.delete(i);
  });
  pendingWrites = 0;
  initialization;
  gameQueue = Promise.resolve();
  unsavedGame = /* @__PURE__ */ new Set();
  get unconfirmed() {
    return [...this.unsavedGame];
  }
  getUnconfirmedCount = () => this.unsavedGame.size;
  memoryOnly = !1;
  /** UUSI-01.4: talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio. */
  evidence = { mirror: "ajantasainen", kept: [] };
  stored = null;
  getEvidence = () => this.evidence;
  initialize() {
    return this.initialization ??= this.recover();
  }
  async recover() {
    if (!(!this.storage || !this.ordered))
      try {
        const i = await gp(un, this.storage, this.locks, { versions: ui });
        this.remember(i);
        const l = this.read(i.raw);
        if (!l.fields) {
          this.warnGame();
          return;
        }
        this.pendingWrites || (this.data = l.data), this.warning = this.mirrorWarning(i);
      } catch {
        this.warnGame();
      } finally {
        this.listeners.forEach((i) => i());
      }
  }
  remember(i) {
    const { mirror: l, kept: u, ambiguous: f, unknown: d } = i;
    this.evidence = i.unread ? { ...this.evidence, mirror: l } : { mirror: l, kept: u, ambiguous: f, unknown: d }, this.stored = i.raw;
  }
  mirrorWarning(i) {
    return i.mirror === "ajantasainen" || i.mirror === "tuntematon" ? "" : "Pelin edistyminen on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne vientitiedostoksi. */
  async evidenceExport() {
    const { copies: i, ambiguous: l } = await kp(un, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: un,
      exportedAt: Date.now(),
      copies: i.map(({ reason: u, at: f, revision: d, digest: v, raw: p }) => ({ reason: u, at: f, revision: d, digest: v, raw: p })),
      ambiguous: l ?? null,
      current: this.evidence.unknown?.where === "tallenne" ? this.stored : null
    };
  }
  async evidenceAction(i) {
    const l = this.storage;
    !l || !this.ordered || await (this.gameQueue = this.gameQueue.then(async () => {
      try {
        const u = await i(l);
        this.remember(u), this.pendingWrites || (this.data = this.read(u.raw).data), this.memoryOnly = !1, this.warning = this.mirrorWarning(u);
      } catch {
        this.warnGame();
      } finally {
        this.listeners.forEach((u) => u());
      }
    }));
  }
  /** Poistaa vain ilmoituksessa näytetyt kopiot ja epäselvän aikeen (UUSI-01.5). */
  forgetEvidence(i) {
    return this.evidenceAction((l) => Sp(un, l, i, this.locks, { versions: ui }));
  }
  /** Erikseen vahvistettu korvaus. Tuntematon alkuperäinen jää talteen eriävien kopioiden joukkoon. */
  replaceUnknown() {
    const i = this.evidence.unknown;
    return i ? i.where === "peili" ? this.evidenceAction((l) => Ep(un, l, i.digest, this.locks, { versions: ui })) : this.evidenceAction((l) => Vc(
      un,
      l,
      (u, f, d) => JSON.stringify(Uc($o(), f, d)),
      this.locks,
      { versions: ui, replace: i.digest }
    )) : Promise.resolve();
  }
  current() {
    if (!this.storage) return null;
    try {
      return this.storage.getItem(un);
    } catch {
      return this.warnGame(), null;
    }
  }
  read(i = this.current()) {
    if (!this.storage) return { data: this.data, fields: null };
    try {
      const l = i === null ? {} : JSON.parse(i);
      if (l && typeof l == "object" && (i === null || l.version === 1))
        return { data: Jp(i), fields: l };
    } catch {
    }
    return { data: this.data, fields: null };
  }
  change(i, l) {
    const u = this.pendingWrites || this.memoryOnly ? null : this.read();
    u && (this.data = u.data);
    const f = i(this.data);
    if (f === void 0 && !this.ordered) return;
    if (!this.ordered || !this.storage) {
      const p = u?.fields && this.gameRaw(u.fields, this.data);
      let g = !1;
      if (p && this.storage)
        try {
          this.storage.setItem(un, p), g = !0;
        } catch {
          this.warnGame();
        }
      else (this.storage || this.ordered) && this.warnGame();
      return f !== void 0 && l?.(f, g), f;
    }
    const d = this.storage;
    this.pendingWrites++;
    let v = f;
    return this.gameQueue = this.gameQueue.then(async () => {
      try {
        const p = await Vc(un, d, (g, S, j) => {
          const x = this.read(g);
          if (!x.fields) throw new Error("Pelin tallenne on tuntematon.");
          const C = i(x.data);
          if (C !== void 0)
            return v = C, this.gameRaw(x.fields, x.data, S, j);
        }, this.locks, { versions: ui });
        this.memoryOnly = !1, this.remember(p), this.warning = this.mirrorWarning(p), this.pendingWrites === 1 && (this.data = this.read(p.raw).data), v !== void 0 && l?.(v, !0);
      } catch {
        this.warnGame(), v !== void 0 && l?.(v, !1);
      } finally {
        this.pendingWrites--, this.listeners.forEach((p) => p());
      }
    }), f;
  }
  get ordered() {
    return !!this.locks || typeof window < "u";
  }
  warnGame() {
    this.memoryOnly = !0, this.warning = "Selain ei voinut tallentaa pelin edistymistä. Tämän sivun tuloksia voi ladata erikseen.", this.listeners.forEach((i) => i());
  }
  gameRaw(i, l, u, f) {
    return JSON.stringify(Uc({ ...i, ...l }, u, f));
  }
  changeSetting(i, l) {
    this.change((u) => {
      if (u[i] !== l)
        return u[i] = l, !0;
    });
  }
  setInput(i) {
    this.changeSetting("input", i);
  }
  setFullBoard(i) {
    this.changeSetting("fullBoard", i);
  }
  setDevice(i) {
    this.changeSetting("device", i);
  }
  /** Tasot, jotka voi valita tasovalikosta: läpäistyt, nykyinen ja seuraava läpäisemätön. */
  unlockedLevels(i) {
    const l = Math.max(this.data.run[i].level, ...this.data.levels[i].map((u) => u + 1));
    return qe.map((u) => u.number).filter((u) => u <= l);
  }
  finishTutorial() {
    this.change((i) => {
      if (!i.tutorialDone)
        return i.tutorialDone = !0, !0;
    });
  }
  run(i) {
    return this.data.run[i];
  }
  completedLevels(i) {
    return this.data.levels[i];
  }
  level(i) {
    return qe.find((l) => l.number === this.data.run[i].level);
  }
  /** Tasokierroksen seuraava läpäisemätön riffi, tai null kun kaikki kolme on läpäisty. */
  currentRiff(i) {
    const l = this.data.run[i];
    return this.level(i).riffs.find((u) => !l.passed.includes(u.id)) ?? null;
  }
  /** Aloittaa tason alusta (uusi kierros). Läpäistyt tasot säilyvät. */
  startLevel(i, l) {
    Uo(l) && this.change((u) => (u.run[i] = { level: l, passed: [] }, !0));
  }
  /**
   * Kirjaa yhden loppuun soitetun riffiyrityksen kerran. Opastus merkitään tehdyksi, mutta se ei ole
   * tasotulos. Palauttaa levelComplete = true sillä kirjauksella, jolla tason kolmas riffi läpäistiin,
   * ja tiedot uusista saavutuksista (ensimmäinen läpäisy, ensimmäinen tähti, uusi ennätys).
   */
  record(i, l) {
    return this.change((u) => {
      if (i.riff === hi.id)
        return u.tutorialDone = !0, { levelComplete: !1, firstPass: !1, firstStar: !1, newBest: !1 };
      const { input: f } = i, d = i.passed === !0, v = u.stats[f], p = v[i.riff] ?? { done: 0, solo: 0, passed: 0, lastAt: 0 }, g = d && !i.hint, S = d && (p.passed ?? 0) === 0, j = g && p.solo === 0, x = p.best !== void 0 && i.wrong < p.best, C = p.best === void 0 ? i.wrong : Math.min(p.best, i.wrong);
      v[i.riff] = {
        ...p,
        done: p.done + 1,
        passed: (p.passed ?? 0) + (d ? 1 : 0),
        solo: p.solo + (g ? 1 : 0),
        lastAt: i.at,
        best: C
      }, u.results = [...u.results, { ...i, level: i.level ?? Jh(i.riff)?.number }].slice(-300);
      let M = !1;
      const R = u.run[f], P = qe.find((N) => N.number === R.level);
      return d && P.riffs.some((N) => N.id === i.riff) && !R.passed.includes(i.riff) && (R.passed = P.riffs.map((N) => N.id).filter((N) => N === i.riff || R.passed.includes(N)), R.passed.length === P.riffs.length && (M = !0, u.levels[f].includes(P.number) || (u.levels[f] = [...u.levels[f], P.number].sort((N, W) => N - W)))), { levelComplete: M, firstPass: S, firstStar: j, newBest: x };
    }, (u, f) => {
      !f && this.ordered && (this.unsavedGame.add(i), this.listeners.forEach((d) => d())), l?.(u);
    });
  }
}
function em(a, i) {
  const l = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(l), f = document.createElement("a");
  f.href = u, f.download = a, f.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function tm({ notice: a, label: i, file: l, actions: u, unknownRemoval: f, disabled: d = !1, changed: v }) {
  const { kept: p, ambiguous: g, unknown: S } = a, j = p.filter((N) => N.reason !== "tuntematon").length, x = p.length - j;
  if (!p.length && !g && !S) return null;
  const C = async () => em(l, await u.exportEvidence()), M = wp(a), R = async () => {
    const W = [j === 1 ? "tallessa oleva eriävä kopio" : j > 1 ? `${j} tallessa olevaa eriävää kopiota` : "", g ? `epäselvän tallennuksen merkintä (revisio ${g.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${i}: poistetaanko ${W}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await u.forget(M), v?.());
  }, P = async () => {
    const N = S?.where === "peili" ? "yhteensopivuuskopio" : "tallenne";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${N} (${i})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${f} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await u.replace?.(), v?.());
  };
  return /* @__PURE__ */ m.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    S && /* @__PURE__ */ m.jsxs("p", { children: [
      S.where === "peili" ? `${i}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${i}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    j > 0 && /* @__PURE__ */ m.jsxs("p", { children: [
      i,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      j,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    x > 0 && /* @__PURE__ */ m.jsxs("p", { "data-testid": "unknown-copies", children: [
      i,
      ": tallessa on ",
      x === 1 ? "tuntemattoman tallennusversion kopio" : `${x} tuntemattoman tallennusversion kopiota`,
      ". Sen on voinut kirjoittaa esimerkiksi uudempi sivuversio. Sitä ei yhdistetty tietoihisi, eikä painike Poista eriävät kopiot poista sitä. ",
      f,
      " Kaikkia kopioita säilyy yhteensä enintään kolme uusinta. Lataa kopio, jos haluat säilyttää sen."
    ] }),
    g && /* @__PURE__ */ m.jsxs("p", { children: [
      i,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      g.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ m.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ m.jsx("button", { type: "button", onClick: () => {
        C();
      }, children: "Lataa eriävät kopiot" }),
      S && u.replace && /* @__PURE__ */ m.jsx("button", { type: "button", disabled: d, onClick: () => {
        P();
      }, children: S.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (j > 0 || g) && /* @__PURE__ */ m.jsx("button", { type: "button", disabled: d, onClick: () => {
        R();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
function nm() {
  try {
    return localStorage;
  } catch {
    return;
  }
}
const rm = "Riffikaiussa kopiota ei voi poistaa erikseen. Se poistuu vasta, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta. Sivuston tietojen poisto poistaa myös kaikki muut tämän sivuston tallennetut tiedot.";
function im({ store: a }) {
  const [i] = Te.useState(() => new cp(new qh(), a));
  return Te.useEffect(() => () => {
    i.stop();
  }, [i]), /* @__PURE__ */ m.jsx(Gp, { game: i });
}
function sm() {
  const [a] = Te.useState(() => new Zp(nm(), navigator.locks)), [i, l] = Te.useState(!0);
  Te.useEffect(() => {
    let p = !0;
    return a.initialize().then(() => {
      p && l(!1);
    }), () => {
      p = !1;
    };
  }, [a]);
  const u = Te.useSyncExternalStore(a.subscribe, a.getWarning), f = Te.useSyncExternalStore(a.subscribe, a.getUnconfirmedCount), d = Te.useSyncExternalStore(a.subscribe, a.getEvidence);
  function v() {
    const p = new Blob([JSON.stringify({ type: "riffikaiku-vahvistamattomat", game: a.unconfirmed }, null, 2)], { type: "application/json" }), g = URL.createObjectURL(p), S = document.createElement("a");
    S.href = g, S.download = "riffikaiku-vahvistamattomat.json", S.click(), setTimeout(() => URL.revokeObjectURL(g), 1e3);
  }
  return i ? /* @__PURE__ */ m.jsx("p", { role: "status", children: "Tarkistetaan selaintallennus…" }) : /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
    u && /* @__PURE__ */ m.jsx("p", { role: "status", className: "riff-help", children: u }),
    f > 0 && /* @__PURE__ */ m.jsx("button", { type: "button", onClick: v, children: "Lataa vahvistamattomat riffitulokset" }),
    /* @__PURE__ */ m.jsx(
      tm,
      {
        notice: d,
        label: "Riffikaiku",
        file: "riffikaiku-eriavat-kopiot.json",
        unknownRemoval: rm,
        actions: { exportEvidence: () => a.evidenceExport(), forget: (p) => a.forgetEvidence(p), replace: () => a.replaceUnknown() }
      }
    ),
    /* @__PURE__ */ m.jsx(im, { store: a })
  ] });
}
window.addEventListener("pagehide", () => $h());
const qc = document.getElementById("riffikaiku");
qc && ph.createRoot(qc).render(/* @__PURE__ */ m.jsx(Te.StrictMode, { children: /* @__PURE__ */ m.jsx(sm, {}) }));
//# sourceMappingURL=app.js.map
