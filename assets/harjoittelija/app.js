function lv(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Bl = { exports: {} }, or = {}, zl = { exports: {} }, Ke = {};
var ph;
function uv() {
  if (ph) return Ke;
  ph = 1;
  var s = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), l = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), v = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), p = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function x(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var S = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, M = Object.assign, w = {};
  function E(T, N, ne) {
    this.props = T, this.context = N, this.refs = w, this.updater = ne || S;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(T, N) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, N, "setState");
  }, E.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function $() {
  }
  $.prototype = E.prototype;
  function I(T, N, ne) {
    this.props = T, this.context = N, this.refs = w, this.updater = ne || S;
  }
  var V = I.prototype = new $();
  V.constructor = I, M(V, E.prototype), V.isPureReactComponent = !0;
  var B = Array.isArray, z = Object.prototype.hasOwnProperty, J = { current: null }, F = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(T, N, ne) {
    var me, Te = {}, G = null, pe = null;
    if (N != null) for (me in N.ref !== void 0 && (pe = N.ref), N.key !== void 0 && (G = "" + N.key), N) z.call(N, me) && !F.hasOwnProperty(me) && (Te[me] = N[me]);
    var Me = arguments.length - 2;
    if (Me === 1) Te.children = ne;
    else if (1 < Me) {
      for (var De = Array(Me), ae = 0; ae < Me; ae++) De[ae] = arguments[ae + 2];
      Te.children = De;
    }
    if (T && T.defaultProps) for (me in Me = T.defaultProps, Me) Te[me] === void 0 && (Te[me] = Me[me]);
    return { $$typeof: s, type: T, key: G, ref: pe, props: Te, _owner: J.current };
  }
  function U(T, N) {
    return { $$typeof: s, type: T.type, key: N, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function q(T) {
    return typeof T == "object" && T !== null && T.$$typeof === s;
  }
  function oe(T) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ne) {
      return N[ne];
    });
  }
  var K = /\/+/g;
  function H(T, N) {
    return typeof T == "object" && T !== null && T.key != null ? oe("" + T.key) : N.toString(36);
  }
  function se(T, N, ne, me, Te) {
    var G = typeof T;
    (G === "undefined" || G === "boolean") && (T = null);
    var pe = !1;
    if (T === null) pe = !0;
    else switch (G) {
      case "string":
      case "number":
        pe = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case s:
          case i:
            pe = !0;
        }
    }
    if (pe) return pe = T, Te = Te(pe), T = me === "" ? "." + H(pe, 0) : me, B(Te) ? (ne = "", T != null && (ne = T.replace(K, "$&/") + "/"), se(Te, N, ne, "", function(ae) {
      return ae;
    })) : Te != null && (q(Te) && (Te = U(Te, ne + (!Te.key || pe && pe.key === Te.key ? "" : ("" + Te.key).replace(K, "$&/") + "/") + T)), N.push(Te)), 1;
    if (pe = 0, me = me === "" ? "." : me + ":", B(T)) for (var Me = 0; Me < T.length; Me++) {
      G = T[Me];
      var De = me + H(G, Me);
      pe += se(G, N, ne, De, Te);
    }
    else if (De = x(T), typeof De == "function") for (T = De.call(T), Me = 0; !(G = T.next()).done; ) G = G.value, De = me + H(G, Me++), pe += se(G, N, ne, De, Te);
    else if (G === "object") throw N = String(T), Error("Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead.");
    return pe;
  }
  function W(T, N, ne) {
    if (T == null) return T;
    var me = [], Te = 0;
    return se(T, me, "", "", function(G) {
      return N.call(ne, G, Te++);
    }), me;
  }
  function re(T) {
    if (T._status === -1) {
      var N = T._result;
      N = N(), N.then(function(ne) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ne);
      }, function(ne) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ne);
      }), T._status === -1 && (T._status = 0, T._result = N);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var de = { current: null }, Y = { transition: null }, ce = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: Y, ReactCurrentOwner: J };
  function te() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ke.Children = { map: W, forEach: function(T, N, ne) {
    W(T, function() {
      N.apply(this, arguments);
    }, ne);
  }, count: function(T) {
    var N = 0;
    return W(T, function() {
      N++;
    }), N;
  }, toArray: function(T) {
    return W(T, function(N) {
      return N;
    }) || [];
  }, only: function(T) {
    if (!q(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ke.Component = E, Ke.Fragment = r, Ke.Profiler = c, Ke.PureComponent = I, Ke.StrictMode = l, Ke.Suspense = v, Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ce, Ke.act = te, Ke.cloneElement = function(T, N, ne) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var me = M({}, T.props), Te = T.key, G = T.ref, pe = T._owner;
    if (N != null) {
      if (N.ref !== void 0 && (G = N.ref, pe = J.current), N.key !== void 0 && (Te = "" + N.key), T.type && T.type.defaultProps) var Me = T.type.defaultProps;
      for (De in N) z.call(N, De) && !F.hasOwnProperty(De) && (me[De] = N[De] === void 0 && Me !== void 0 ? Me[De] : N[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) me.children = ne;
    else if (1 < De) {
      Me = Array(De);
      for (var ae = 0; ae < De; ae++) Me[ae] = arguments[ae + 2];
      me.children = Me;
    }
    return { $$typeof: s, type: T.type, key: Te, ref: G, props: me, _owner: pe };
  }, Ke.createContext = function(T) {
    return T = { $$typeof: f, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: d, _context: T }, T.Consumer = T;
  }, Ke.createElement = A, Ke.createFactory = function(T) {
    var N = A.bind(null, T);
    return N.type = T, N;
  }, Ke.createRef = function() {
    return { current: null };
  }, Ke.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ke.isValidElement = q, Ke.lazy = function(T) {
    return { $$typeof: p, _payload: { _status: -1, _result: T }, _init: re };
  }, Ke.memo = function(T, N) {
    return { $$typeof: y, type: T, compare: N === void 0 ? null : N };
  }, Ke.startTransition = function(T) {
    var N = Y.transition;
    Y.transition = {};
    try {
      T();
    } finally {
      Y.transition = N;
    }
  }, Ke.unstable_act = te, Ke.useCallback = function(T, N) {
    return de.current.useCallback(T, N);
  }, Ke.useContext = function(T) {
    return de.current.useContext(T);
  }, Ke.useDebugValue = function() {
  }, Ke.useDeferredValue = function(T) {
    return de.current.useDeferredValue(T);
  }, Ke.useEffect = function(T, N) {
    return de.current.useEffect(T, N);
  }, Ke.useId = function() {
    return de.current.useId();
  }, Ke.useImperativeHandle = function(T, N, ne) {
    return de.current.useImperativeHandle(T, N, ne);
  }, Ke.useInsertionEffect = function(T, N) {
    return de.current.useInsertionEffect(T, N);
  }, Ke.useLayoutEffect = function(T, N) {
    return de.current.useLayoutEffect(T, N);
  }, Ke.useMemo = function(T, N) {
    return de.current.useMemo(T, N);
  }, Ke.useReducer = function(T, N, ne) {
    return de.current.useReducer(T, N, ne);
  }, Ke.useRef = function(T) {
    return de.current.useRef(T);
  }, Ke.useState = function(T) {
    return de.current.useState(T);
  }, Ke.useSyncExternalStore = function(T, N, ne) {
    return de.current.useSyncExternalStore(T, N, ne);
  }, Ke.useTransition = function() {
    return de.current.useTransition();
  }, Ke.version = "18.3.1", Ke;
}
var vh;
function Lu() {
  return vh || (vh = 1, zl.exports = uv()), zl.exports;
}
var kh;
function cv() {
  if (kh) return or;
  kh = 1;
  var s = Lu(), i = /* @__PURE__ */ Symbol.for("react.element"), r = /* @__PURE__ */ Symbol.for("react.fragment"), l = Object.prototype.hasOwnProperty, c = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, v, y) {
    var p, g = {}, x = null, S = null;
    y !== void 0 && (x = "" + y), v.key !== void 0 && (x = "" + v.key), v.ref !== void 0 && (S = v.ref);
    for (p in v) l.call(v, p) && !d.hasOwnProperty(p) && (g[p] = v[p]);
    if (m && m.defaultProps) for (p in v = m.defaultProps, v) g[p] === void 0 && (g[p] = v[p]);
    return { $$typeof: i, type: m, key: x, ref: S, props: g, _owner: c.current };
  }
  return or.Fragment = r, or.jsx = f, or.jsxs = f, or;
}
var yh;
function dv() {
  return yh || (yh = 1, Bl.exports = cv()), Bl.exports;
}
var o = dv(), b = Lu(), La = {}, Vl = { exports: {} }, Zt = {}, Kl = { exports: {} }, Ul = {};
var gh;
function hv() {
  return gh || (gh = 1, (function(s) {
    function i(Y, ce) {
      var te = Y.length;
      Y.push(ce);
      e: for (; 0 < te; ) {
        var T = te - 1 >>> 1, N = Y[T];
        if (0 < c(N, ce)) Y[T] = ce, Y[te] = N, te = T;
        else break e;
      }
    }
    function r(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function l(Y) {
      if (Y.length === 0) return null;
      var ce = Y[0], te = Y.pop();
      if (te !== ce) {
        Y[0] = te;
        e: for (var T = 0, N = Y.length, ne = N >>> 1; T < ne; ) {
          var me = 2 * (T + 1) - 1, Te = Y[me], G = me + 1, pe = Y[G];
          if (0 > c(Te, te)) G < N && 0 > c(pe, Te) ? (Y[T] = pe, Y[G] = te, T = G) : (Y[T] = Te, Y[me] = te, T = me);
          else if (G < N && 0 > c(pe, te)) Y[T] = pe, Y[G] = te, T = G;
          else break e;
        }
      }
      return ce;
    }
    function c(Y, ce) {
      var te = Y.sortIndex - ce.sortIndex;
      return te !== 0 ? te : Y.id - ce.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      s.unstable_now = function() {
        return d.now();
      };
    } else {
      var f = Date, m = f.now();
      s.unstable_now = function() {
        return f.now() - m;
      };
    }
    var v = [], y = [], p = 1, g = null, x = 3, S = !1, M = !1, w = !1, E = typeof setTimeout == "function" ? setTimeout : null, $ = typeof clearTimeout == "function" ? clearTimeout : null, I = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function V(Y) {
      for (var ce = r(y); ce !== null; ) {
        if (ce.callback === null) l(y);
        else if (ce.startTime <= Y) l(y), ce.sortIndex = ce.expirationTime, i(v, ce);
        else break;
        ce = r(y);
      }
    }
    function B(Y) {
      if (w = !1, V(Y), !M) if (r(v) !== null) M = !0, re(z);
      else {
        var ce = r(y);
        ce !== null && de(B, ce.startTime - Y);
      }
    }
    function z(Y, ce) {
      M = !1, w && (w = !1, $(A), A = -1), S = !0;
      var te = x;
      try {
        for (V(ce), g = r(v); g !== null && (!(g.expirationTime > ce) || Y && !oe()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, x = g.priorityLevel;
            var N = T(g.expirationTime <= ce);
            ce = s.unstable_now(), typeof N == "function" ? g.callback = N : g === r(v) && l(v), V(ce);
          } else l(v);
          g = r(v);
        }
        if (g !== null) var ne = !0;
        else {
          var me = r(y);
          me !== null && de(B, me.startTime - ce), ne = !1;
        }
        return ne;
      } finally {
        g = null, x = te, S = !1;
      }
    }
    var J = !1, F = null, A = -1, U = 5, q = -1;
    function oe() {
      return !(s.unstable_now() - q < U);
    }
    function K() {
      if (F !== null) {
        var Y = s.unstable_now();
        q = Y;
        var ce = !0;
        try {
          ce = F(!0, Y);
        } finally {
          ce ? H() : (J = !1, F = null);
        }
      } else J = !1;
    }
    var H;
    if (typeof I == "function") H = function() {
      I(K);
    };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), W = se.port2;
      se.port1.onmessage = K, H = function() {
        W.postMessage(null);
      };
    } else H = function() {
      E(K, 0);
    };
    function re(Y) {
      F = Y, J || (J = !0, H());
    }
    function de(Y, ce) {
      A = E(function() {
        Y(s.unstable_now());
      }, ce);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, s.unstable_continueExecution = function() {
      M || S || (M = !0, re(z));
    }, s.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : U = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, s.unstable_getFirstCallbackNode = function() {
      return r(v);
    }, s.unstable_next = function(Y) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var ce = 3;
          break;
        default:
          ce = x;
      }
      var te = x;
      x = ce;
      try {
        return Y();
      } finally {
        x = te;
      }
    }, s.unstable_pauseExecution = function() {
    }, s.unstable_requestPaint = function() {
    }, s.unstable_runWithPriority = function(Y, ce) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var te = x;
      x = Y;
      try {
        return ce();
      } finally {
        x = te;
      }
    }, s.unstable_scheduleCallback = function(Y, ce, te) {
      var T = s.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? T + te : T) : te = T, Y) {
        case 1:
          var N = -1;
          break;
        case 2:
          N = 250;
          break;
        case 5:
          N = 1073741823;
          break;
        case 4:
          N = 1e4;
          break;
        default:
          N = 5e3;
      }
      return N = te + N, Y = { id: p++, callback: ce, priorityLevel: Y, startTime: te, expirationTime: N, sortIndex: -1 }, te > T ? (Y.sortIndex = te, i(y, Y), r(v) === null && Y === r(y) && (w ? ($(A), A = -1) : w = !0, de(B, te - T))) : (Y.sortIndex = N, i(v, Y), M || S || (M = !0, re(z))), Y;
    }, s.unstable_shouldYield = oe, s.unstable_wrapCallback = function(Y) {
      var ce = x;
      return function() {
        var te = x;
        x = ce;
        try {
          return Y.apply(this, arguments);
        } finally {
          x = te;
        }
      };
    };
  })(Ul)), Ul;
}
var xh;
function fv() {
  return xh || (xh = 1, Kl.exports = hv()), Kl.exports;
}
var jh;
function mv() {
  if (jh) return Zt;
  jh = 1;
  var s = Lu(), i = fv();
  function r(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var l = /* @__PURE__ */ new Set(), c = {};
  function d(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) l.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), v = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, p = {}, g = {};
  function x(e) {
    return v.call(g, e) ? !0 : v.call(p, e) ? !1 : y.test(e) ? g[e] = !0 : (p[e] = !0, !1);
  }
  function S(e, t, n, a) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return a ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function M(e, t, n, a) {
    if (t === null || typeof t > "u" || S(e, t, n, a)) return !0;
    if (a) return !1;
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
  function w(e, t, n, a, u, h, k) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = a, this.attributeNamespace = u, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = k;
  }
  var E = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    E[e] = new w(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    E[t] = new w(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    E[e] = new w(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    E[e] = new w(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    E[e] = new w(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    E[e] = new w(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    E[e] = new w(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    E[e] = new w(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    E[e] = new w(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var $ = /[\-:]([a-z])/g;
  function I(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      $,
      I
    );
    E[t] = new w(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace($, I);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace($, I);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), E.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function V(e, t, n, a) {
    var u = E.hasOwnProperty(t) ? E[t] : null;
    (u !== null ? u.type !== 0 : a || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (M(t, n, u, a) && (n = null), a || u === null ? x(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : u.mustUseProperty ? e[u.propertyName] = n === null ? u.type === 3 ? !1 : "" : n : (t = u.attributeName, a = u.attributeNamespace, n === null ? e.removeAttribute(t) : (u = u.type, n = u === 3 || u === 4 && n === !0 ? "" : "" + n, a ? e.setAttributeNS(a, t, n) : e.setAttribute(t, n))));
  }
  var B = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), J = /* @__PURE__ */ Symbol.for("react.portal"), F = /* @__PURE__ */ Symbol.for("react.fragment"), A = /* @__PURE__ */ Symbol.for("react.strict_mode"), U = /* @__PURE__ */ Symbol.for("react.profiler"), q = /* @__PURE__ */ Symbol.for("react.provider"), oe = /* @__PURE__ */ Symbol.for("react.context"), K = /* @__PURE__ */ Symbol.for("react.forward_ref"), H = /* @__PURE__ */ Symbol.for("react.suspense"), se = /* @__PURE__ */ Symbol.for("react.suspense_list"), W = /* @__PURE__ */ Symbol.for("react.memo"), re = /* @__PURE__ */ Symbol.for("react.lazy"), de = /* @__PURE__ */ Symbol.for("react.offscreen"), Y = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = Y && e[Y] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var te = Object.assign, T;
  function N(e) {
    if (T === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      T = t && t[1] || "";
    }
    return `
` + T + e;
  }
  var ne = !1;
  function me(e, t) {
    if (!e || ne) return "";
    ne = !0;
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
        } catch (D) {
          var a = D;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (D) {
          a = D;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (D) {
          a = D;
        }
        e();
      }
    } catch (D) {
      if (D && a && typeof D.stack == "string") {
        for (var u = D.stack.split(`
`), h = a.stack.split(`
`), k = u.length - 1, j = h.length - 1; 1 <= k && 0 <= j && u[k] !== h[j]; ) j--;
        for (; 1 <= k && 0 <= j; k--, j--) if (u[k] !== h[j]) {
          if (k !== 1 || j !== 1)
            do
              if (k--, j--, 0 > j || u[k] !== h[j]) {
                var C = `
` + u[k].replace(" at new ", " at ");
                return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
              }
            while (1 <= k && 0 <= j);
          break;
        }
      }
    } finally {
      ne = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? N(e) : "";
  }
  function Te(e) {
    switch (e.tag) {
      case 5:
        return N(e.type);
      case 16:
        return N("Lazy");
      case 13:
        return N("Suspense");
      case 19:
        return N("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = me(e.type, !1), e;
      case 11:
        return e = me(e.type.render, !1), e;
      case 1:
        return e = me(e.type, !0), e;
      default:
        return "";
    }
  }
  function G(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case F:
        return "Fragment";
      case J:
        return "Portal";
      case U:
        return "Profiler";
      case A:
        return "StrictMode";
      case H:
        return "Suspense";
      case se:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case oe:
        return (e.displayName || "Context") + ".Consumer";
      case q:
        return (e._context.displayName || "Context") + ".Provider";
      case K:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case W:
        return t = e.displayName || null, t !== null ? t : G(e.type) || "Memo";
      case re:
        t = e._payload, e = e._init;
        try {
          return G(e(t));
        } catch {
        }
    }
    return null;
  }
  function pe(e) {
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
        return G(t);
      case 8:
        return t === A ? "StrictMode" : "Mode";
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
  function Me(e) {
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
  function De(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ae(e) {
    var t = De(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), a = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var u = n.get, h = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return u.call(this);
      }, set: function(k) {
        a = "" + k, h.call(this, k);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return a;
      }, setValue: function(k) {
        a = "" + k;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function he(e) {
    e._valueTracker || (e._valueTracker = ae(e));
  }
  function ue(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = De(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  function xe(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _e(e, t) {
    var n = t.checked;
    return te({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function le(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, a = t.checked != null ? t.checked : t.defaultChecked;
    n = Me(t.value != null ? t.value : n), e._wrapperState = { initialChecked: a, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ye(e, t) {
    t = t.checked, t != null && V(e, "checked", t, !1);
  }
  function je(e, t) {
    ye(e, t);
    var n = Me(t.value), a = t.type;
    if (n != null) a === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (a === "submit" || a === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Re(e, t.type, n) : t.hasOwnProperty("defaultValue") && Re(e, t.type, Me(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function be(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var a = t.type;
      if (!(a !== "submit" && a !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Re(e, t, n) {
    (t !== "number" || xe(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var $e = Array.isArray;
  function Ge(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < n.length; u++) t["$" + n[u]] = !0;
      for (n = 0; n < e.length; n++) u = t.hasOwnProperty("$" + e[n].value), e[n].selected !== u && (e[n].selected = u), u && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Me(n), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === n) {
          e[u].selected = !0, a && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ie(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(r(91));
    return te({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ye(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(r(92));
        if ($e(n)) {
          if (1 < n.length) throw Error(r(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: Me(n) };
  }
  function ot(e, t) {
    var n = Me(t.value), a = Me(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), a != null && (e.defaultValue = "" + a);
  }
  function It(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function it(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ze(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? it(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var st, At = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, a, u) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, a, u);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (st = st || document.createElement("div"), st.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = st.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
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
  var Pt = {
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
  }, Ve = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Pt).forEach(function(e) {
    Ve.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Pt[t] = Pt[e];
    });
  });
  function Qe(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Pt.hasOwnProperty(e) && Pt[e] ? ("" + t).trim() : t + "px";
  }
  function P(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var a = n.indexOf("--") === 0, u = Qe(n, t[n], a);
      n === "float" && (n = "cssFloat"), a ? e.setProperty(n, u) : e[n] = u;
    }
  }
  var Q = te({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function fe(e, t) {
    if (t) {
      if (Q[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(r(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(r(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(r(62));
    }
  }
  function ge(e, t) {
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
  var Le = null;
  function Ue(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Je = null, xt = null, ft = null;
  function an(e) {
    if (e = Ws(e)) {
      if (typeof Je != "function") throw Error(r(280));
      var t = e.stateNode;
      t && (t = Qr(t), Je(e.stateNode, e.type, t));
    }
  }
  function yi(e) {
    xt ? ft ? ft.push(e) : ft = [e] : xt = e;
  }
  function Es() {
    if (xt) {
      var e = xt, t = ft;
      if (ft = xt = null, an(e), t) for (e = 0; e < t.length; e++) an(t[e]);
    }
  }
  function Er(e, t) {
    return e(t);
  }
  function Ns() {
  }
  var gi = !1;
  function zi(e, t, n) {
    if (gi) return e(t, n);
    gi = !0;
    try {
      return Er(e, t, n);
    } finally {
      gi = !1, (xt !== null || ft !== null) && (Ns(), Es());
    }
  }
  function xi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = Qr(n);
    if (a === null) return null;
    n = a[t];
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(r(231, t, typeof n));
    return n;
  }
  var He = !1;
  if (m) try {
    var rt = {};
    Object.defineProperty(rt, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", rt, rt), window.removeEventListener("test", rt, rt);
  } catch {
    He = !1;
  }
  function ut(e, t, n, a, u, h, k, j, C) {
    var D = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, D);
    } catch (Z) {
      this.onError(Z);
    }
  }
  var yt = !1, Wt = null, mn = !1, Vn = null, Cs = { onError: function(e) {
    yt = !0, Wt = e;
  } };
  function Ts(e, t, n, a, u, h, k, j, C) {
    yt = !1, Wt = null, ut.apply(Cs, arguments);
  }
  function Nr(e, t, n, a, u, h, k, j, C) {
    if (Ts.apply(this, arguments), yt) {
      if (yt) {
        var D = Wt;
        yt = !1, Wt = null;
      } else throw Error(r(198));
      mn || (mn = !0, Vn = D);
    }
  }
  function bn(e) {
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
  function Kn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Vi(e) {
    if (bn(e) !== e) throw Error(r(188));
  }
  function Cr(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var u = n.return;
      if (u === null) break;
      var h = u.alternate;
      if (h === null) {
        if (a = u.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (u.child === h.child) {
        for (h = u.child; h; ) {
          if (h === n) return Vi(u), e;
          if (h === a) return Vi(u), t;
          h = h.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = u, a = h;
      else {
        for (var k = !1, j = u.child; j; ) {
          if (j === n) {
            k = !0, n = u, a = h;
            break;
          }
          if (j === a) {
            k = !0, a = u, n = h;
            break;
          }
          j = j.sibling;
        }
        if (!k) {
          for (j = h.child; j; ) {
            if (j === n) {
              k = !0, n = h, a = u;
              break;
            }
            if (j === a) {
              k = !0, a = h, n = u;
              break;
            }
            j = j.sibling;
          }
          if (!k) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? e : t;
  }
  function Tr(e) {
    return e = Cr(e), e !== null ? Mr(e) : null;
  }
  function Mr(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Mr(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Rt = i.unstable_scheduleCallback, br = i.unstable_cancelCallback, _r = i.unstable_shouldYield, ro = i.unstable_requestPaint, mt = i.unstable_now, Un = i.unstable_getCurrentPriorityLevel, jn = i.unstable_ImmediatePriority, L = i.unstable_UserBlockingPriority, ve = i.unstable_NormalPriority, et = i.unstable_LowPriority, St = i.unstable_IdlePriority, at = null, Ct = null;
  function Hn(e) {
    if (Ct && typeof Ct.onCommitFiberRoot == "function") try {
      Ct.onCommitFiberRoot(at, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : Cm, ji = Math.log, Ki = Math.LN2;
  function Cm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ji(e) / Ki | 0) | 0;
  }
  var Ar = 64, Pr = 4194304;
  function Ms(e) {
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
  function Rr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var a = 0, u = e.suspendedLanes, h = e.pingedLanes, k = n & 268435455;
    if (k !== 0) {
      var j = k & ~u;
      j !== 0 ? a = Ms(j) : (h &= k, h !== 0 && (a = Ms(h)));
    } else k = n & ~u, k !== 0 ? a = Ms(k) : h !== 0 && (a = Ms(h));
    if (a === 0) return 0;
    if (t !== 0 && t !== a && (t & u) === 0 && (u = a & -a, h = t & -t, u >= h || u === 16 && (h & 4194240) !== 0)) return t;
    if ((a & 4) !== 0 && (a |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= a; 0 < t; ) n = 31 - jt(t), u = 1 << n, a |= e[n], t &= ~u;
    return a;
  }
  function Tm(e, t) {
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
  function Mm(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, u = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var k = 31 - jt(h), j = 1 << k, C = u[k];
      C === -1 ? ((j & n) === 0 || (j & a) !== 0) && (u[k] = Tm(j, t)) : C <= t && (e.expiredLanes |= j), h &= ~j;
    }
  }
  function ao(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Wu() {
    var e = Ar;
    return Ar <<= 1, (Ar & 4194240) === 0 && (Ar = 64), e;
  }
  function oo(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function bs(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - jt(t), e[t] = n;
  }
  function bm(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var a = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var u = 31 - jt(n), h = 1 << u;
      t[u] = 0, a[u] = -1, e[u] = -1, n &= ~h;
    }
  }
  function lo(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - jt(n), u = 1 << a;
      u & t | e[a] & t && (e[a] |= t), n &= ~u;
    }
  }
  var nt = 0;
  function Gu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Yu, uo, Qu, Ju, Xu, co = !1, Lr = [], Wn = null, Gn = null, Yn = null, _s = /* @__PURE__ */ new Map(), As = /* @__PURE__ */ new Map(), Qn = [], _m = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Zu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Wn = null;
        break;
      case "dragenter":
      case "dragleave":
        Gn = null;
        break;
      case "mouseover":
      case "mouseout":
        Yn = null;
        break;
      case "pointerover":
      case "pointerout":
        _s.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        As.delete(t.pointerId);
    }
  }
  function Ps(e, t, n, a, u, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: a, nativeEvent: h, targetContainers: [u] }, t !== null && (t = Ws(t), t !== null && uo(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function Am(e, t, n, a, u) {
    switch (t) {
      case "focusin":
        return Wn = Ps(Wn, e, t, n, a, u), !0;
      case "dragenter":
        return Gn = Ps(Gn, e, t, n, a, u), !0;
      case "mouseover":
        return Yn = Ps(Yn, e, t, n, a, u), !0;
      case "pointerover":
        var h = u.pointerId;
        return _s.set(h, Ps(_s.get(h) || null, e, t, n, a, u)), !0;
      case "gotpointercapture":
        return h = u.pointerId, As.set(h, Ps(As.get(h) || null, e, t, n, a, u)), !0;
    }
    return !1;
  }
  function qu(e) {
    var t = wi(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Kn(n), t !== null) {
            e.blockedOn = t, Xu(e.priority, function() {
              Qu(n);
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
  function Or(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = fo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(n.type, n);
        Le = a, n.target.dispatchEvent(a), Le = null;
      } else return t = Ws(n), t !== null && uo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function ec(e, t, n) {
    Or(e) && n.delete(t);
  }
  function Pm() {
    co = !1, Wn !== null && Or(Wn) && (Wn = null), Gn !== null && Or(Gn) && (Gn = null), Yn !== null && Or(Yn) && (Yn = null), _s.forEach(ec), As.forEach(ec);
  }
  function Rs(e, t) {
    e.blockedOn === t && (e.blockedOn = null, co || (co = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Pm)));
  }
  function Ls(e) {
    function t(u) {
      return Rs(u, e);
    }
    if (0 < Lr.length) {
      Rs(Lr[0], e);
      for (var n = 1; n < Lr.length; n++) {
        var a = Lr[n];
        a.blockedOn === e && (a.blockedOn = null);
      }
    }
    for (Wn !== null && Rs(Wn, e), Gn !== null && Rs(Gn, e), Yn !== null && Rs(Yn, e), _s.forEach(t), As.forEach(t), n = 0; n < Qn.length; n++) a = Qn[n], a.blockedOn === e && (a.blockedOn = null);
    for (; 0 < Qn.length && (n = Qn[0], n.blockedOn === null); ) qu(n), n.blockedOn === null && Qn.shift();
  }
  var Ui = B.ReactCurrentBatchConfig, $r = !0;
  function Rm(e, t, n, a) {
    var u = nt, h = Ui.transition;
    Ui.transition = null;
    try {
      nt = 1, ho(e, t, n, a);
    } finally {
      nt = u, Ui.transition = h;
    }
  }
  function Lm(e, t, n, a) {
    var u = nt, h = Ui.transition;
    Ui.transition = null;
    try {
      nt = 4, ho(e, t, n, a);
    } finally {
      nt = u, Ui.transition = h;
    }
  }
  function ho(e, t, n, a) {
    if ($r) {
      var u = fo(e, t, n, a);
      if (u === null) _o(e, t, a, Ir, n), Zu(e, a);
      else if (Am(u, e, t, n, a)) a.stopPropagation();
      else if (Zu(e, a), t & 4 && -1 < _m.indexOf(e)) {
        for (; u !== null; ) {
          var h = Ws(u);
          if (h !== null && Yu(h), h = fo(e, t, n, a), h === null && _o(e, t, a, Ir, n), h === u) break;
          u = h;
        }
        u !== null && a.stopPropagation();
      } else _o(e, t, a, null, n);
    }
  }
  var Ir = null;
  function fo(e, t, n, a) {
    if (Ir = null, e = Ue(a), e = wi(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Kn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ir = e, null;
  }
  function tc(e) {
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
        switch (Un()) {
          case jn:
            return 1;
          case L:
            return 4;
          case ve:
          case et:
            return 16;
          case St:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Jn = null, mo = null, Fr = null;
  function nc() {
    if (Fr) return Fr;
    var e, t = mo, n = t.length, a, u = "value" in Jn ? Jn.value : Jn.textContent, h = u.length;
    for (e = 0; e < n && t[e] === u[e]; e++) ;
    var k = n - e;
    for (a = 1; a <= k && t[n - a] === u[h - a]; a++) ;
    return Fr = u.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Dr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Br() {
    return !0;
  }
  function ic() {
    return !1;
  }
  function qt(e) {
    function t(n, a, u, h, k) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = h, this.target = k, this.currentTarget = null;
      for (var j in e) e.hasOwnProperty(j) && (n = e[j], this[j] = n ? n(h) : h[j]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Br : ic, this.isPropagationStopped = ic, this;
    }
    return te(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Br);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Br);
    }, persist: function() {
    }, isPersistent: Br }), t;
  }
  var Hi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, po = qt(Hi), Os = te({}, Hi, { view: 0, detail: 0 }), Om = qt(Os), vo, ko, $s, zr = te({}, Os, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: go, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $s && ($s && e.type === "mousemove" ? (vo = e.screenX - $s.screenX, ko = e.screenY - $s.screenY) : ko = vo = 0, $s = e), vo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ko;
  } }), sc = qt(zr), $m = te({}, zr, { dataTransfer: 0 }), Im = qt($m), Fm = te({}, Os, { relatedTarget: 0 }), yo = qt(Fm), Dm = te({}, Hi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Bm = qt(Dm), zm = te({}, Hi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Vm = qt(zm), Km = te({}, Hi, { data: 0 }), rc = qt(Km), Um = {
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
  }, Hm = {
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
  }, Wm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Gm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Wm[e]) ? !!t[e] : !1;
  }
  function go() {
    return Gm;
  }
  var Ym = te({}, Os, { key: function(e) {
    if (e.key) {
      var t = Um[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Dr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Hm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: go, charCode: function(e) {
    return e.type === "keypress" ? Dr(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Dr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Qm = qt(Ym), Jm = te({}, zr, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), ac = qt(Jm), Xm = te({}, Os, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: go }), Zm = qt(Xm), qm = te({}, Hi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), ep = qt(qm), tp = te({}, zr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), np = qt(tp), ip = [9, 13, 27, 32], xo = m && "CompositionEvent" in window, Is = null;
  m && "documentMode" in document && (Is = document.documentMode);
  var sp = m && "TextEvent" in window && !Is, oc = m && (!xo || Is && 8 < Is && 11 >= Is), lc = " ", uc = !1;
  function cc(e, t) {
    switch (e) {
      case "keyup":
        return ip.indexOf(t.keyCode) !== -1;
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
  function dc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Wi = !1;
  function rp(e, t) {
    switch (e) {
      case "compositionend":
        return dc(t);
      case "keypress":
        return t.which !== 32 ? null : (uc = !0, lc);
      case "textInput":
        return e = t.data, e === lc && uc ? null : e;
      default:
        return null;
    }
  }
  function ap(e, t) {
    if (Wi) return e === "compositionend" || !xo && cc(e, t) ? (e = nc(), Fr = mo = Jn = null, Wi = !1, e) : null;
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
        return oc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var op = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function hc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!op[e.type] : t === "textarea";
  }
  function fc(e, t, n, a) {
    yi(a), t = Wr(t, "onChange"), 0 < t.length && (n = new po("onChange", "change", null, n, a), e.push({ event: n, listeners: t }));
  }
  var Fs = null, Ds = null;
  function lp(e) {
    Ac(e, 0);
  }
  function Vr(e) {
    var t = Xi(e);
    if (ue(t)) return e;
  }
  function up(e, t) {
    if (e === "change") return t;
  }
  var mc = !1;
  if (m) {
    var jo;
    if (m) {
      var wo = "oninput" in document;
      if (!wo) {
        var pc = document.createElement("div");
        pc.setAttribute("oninput", "return;"), wo = typeof pc.oninput == "function";
      }
      jo = wo;
    } else jo = !1;
    mc = jo && (!document.documentMode || 9 < document.documentMode);
  }
  function vc() {
    Fs && (Fs.detachEvent("onpropertychange", kc), Ds = Fs = null);
  }
  function kc(e) {
    if (e.propertyName === "value" && Vr(Ds)) {
      var t = [];
      fc(t, Ds, e, Ue(e)), zi(lp, t);
    }
  }
  function cp(e, t, n) {
    e === "focusin" ? (vc(), Fs = t, Ds = n, Fs.attachEvent("onpropertychange", kc)) : e === "focusout" && vc();
  }
  function dp(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Vr(Ds);
  }
  function hp(e, t) {
    if (e === "click") return Vr(t);
  }
  function fp(e, t) {
    if (e === "input" || e === "change") return Vr(t);
  }
  function mp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var pn = typeof Object.is == "function" ? Object.is : mp;
  function Bs(e, t) {
    if (pn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!v.call(t, u) || !pn(e[u], t[u])) return !1;
    }
    return !0;
  }
  function yc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function gc(e, t) {
    var n = yc(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t) return { node: n, offset: t - e };
        e = a;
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
      n = yc(n);
    }
  }
  function xc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function jc() {
    for (var e = window, t = xe(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = xe(e.document);
    }
    return t;
  }
  function So(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function pp(e) {
    var t = jc(), n = e.focusedElem, a = e.selectionRange;
    if (t !== n && n && n.ownerDocument && xc(n.ownerDocument.documentElement, n)) {
      if (a !== null && So(n)) {
        if (t = a.start, e = a.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var u = n.textContent.length, h = Math.min(a.start, u);
          a = a.end === void 0 ? h : Math.min(a.end, u), !e.extend && h > a && (u = a, a = h, h = u), u = gc(n, h);
          var k = gc(
            n,
            a
          );
          u && k && (e.rangeCount !== 1 || e.anchorNode !== u.node || e.anchorOffset !== u.offset || e.focusNode !== k.node || e.focusOffset !== k.offset) && (t = t.createRange(), t.setStart(u.node, u.offset), e.removeAllRanges(), h > a ? (e.addRange(t), e.extend(k.node, k.offset)) : (t.setEnd(k.node, k.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var vp = m && "documentMode" in document && 11 >= document.documentMode, Gi = null, Eo = null, zs = null, No = !1;
  function wc(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    No || Gi == null || Gi !== xe(a) || (a = Gi, "selectionStart" in a && So(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = { anchorNode: a.anchorNode, anchorOffset: a.anchorOffset, focusNode: a.focusNode, focusOffset: a.focusOffset }), zs && Bs(zs, a) || (zs = a, a = Wr(Eo, "onSelect"), 0 < a.length && (t = new po("onSelect", "select", null, t, n), e.push({ event: t, listeners: a }), t.target = Gi)));
  }
  function Kr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Yi = { animationend: Kr("Animation", "AnimationEnd"), animationiteration: Kr("Animation", "AnimationIteration"), animationstart: Kr("Animation", "AnimationStart"), transitionend: Kr("Transition", "TransitionEnd") }, Co = {}, Sc = {};
  m && (Sc = document.createElement("div").style, "AnimationEvent" in window || (delete Yi.animationend.animation, delete Yi.animationiteration.animation, delete Yi.animationstart.animation), "TransitionEvent" in window || delete Yi.transitionend.transition);
  function Ur(e) {
    if (Co[e]) return Co[e];
    if (!Yi[e]) return e;
    var t = Yi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Sc) return Co[e] = t[n];
    return e;
  }
  var Ec = Ur("animationend"), Nc = Ur("animationiteration"), Cc = Ur("animationstart"), Tc = Ur("transitionend"), Mc = /* @__PURE__ */ new Map(), bc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Xn(e, t) {
    Mc.set(e, t), d(t, [e]);
  }
  for (var To = 0; To < bc.length; To++) {
    var Mo = bc[To], kp = Mo.toLowerCase(), yp = Mo[0].toUpperCase() + Mo.slice(1);
    Xn(kp, "on" + yp);
  }
  Xn(Ec, "onAnimationEnd"), Xn(Nc, "onAnimationIteration"), Xn(Cc, "onAnimationStart"), Xn("dblclick", "onDoubleClick"), Xn("focusin", "onFocus"), Xn("focusout", "onBlur"), Xn(Tc, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Vs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), gp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Vs));
  function _c(e, t, n) {
    var a = e.type || "unknown-event";
    e.currentTarget = n, Nr(a, t, void 0, e), e.currentTarget = null;
  }
  function Ac(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], u = a.event;
      a = a.listeners;
      e: {
        var h = void 0;
        if (t) for (var k = a.length - 1; 0 <= k; k--) {
          var j = a[k], C = j.instance, D = j.currentTarget;
          if (j = j.listener, C !== h && u.isPropagationStopped()) break e;
          _c(u, j, D), h = C;
        }
        else for (k = 0; k < a.length; k++) {
          if (j = a[k], C = j.instance, D = j.currentTarget, j = j.listener, C !== h && u.isPropagationStopped()) break e;
          _c(u, j, D), h = C;
        }
      }
    }
    if (mn) throw e = Vn, mn = !1, Vn = null, e;
  }
  function ct(e, t) {
    var n = t[$o];
    n === void 0 && (n = t[$o] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Pc(t, e, 2, !1), n.add(a));
  }
  function bo(e, t, n) {
    var a = 0;
    t && (a |= 4), Pc(n, e, a, t);
  }
  var Hr = "_reactListening" + Math.random().toString(36).slice(2);
  function Ks(e) {
    if (!e[Hr]) {
      e[Hr] = !0, l.forEach(function(n) {
        n !== "selectionchange" && (gp.has(n) || bo(n, !1, e), bo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Hr] || (t[Hr] = !0, bo("selectionchange", !1, t));
    }
  }
  function Pc(e, t, n, a) {
    switch (tc(t)) {
      case 1:
        var u = Rm;
        break;
      case 4:
        u = Lm;
        break;
      default:
        u = ho;
    }
    n = u.bind(null, t, n, e), u = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: u }) : e.addEventListener(t, n, !0) : u !== void 0 ? e.addEventListener(t, n, { passive: u }) : e.addEventListener(t, n, !1);
  }
  function _o(e, t, n, a, u) {
    var h = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null) e: for (; ; ) {
      if (a === null) return;
      var k = a.tag;
      if (k === 3 || k === 4) {
        var j = a.stateNode.containerInfo;
        if (j === u || j.nodeType === 8 && j.parentNode === u) break;
        if (k === 4) for (k = a.return; k !== null; ) {
          var C = k.tag;
          if ((C === 3 || C === 4) && (C = k.stateNode.containerInfo, C === u || C.nodeType === 8 && C.parentNode === u)) return;
          k = k.return;
        }
        for (; j !== null; ) {
          if (k = wi(j), k === null) return;
          if (C = k.tag, C === 5 || C === 6) {
            a = h = k;
            continue e;
          }
          j = j.parentNode;
        }
      }
      a = a.return;
    }
    zi(function() {
      var D = h, Z = Ue(n), ee = [];
      e: {
        var X = Mc.get(e);
        if (X !== void 0) {
          var ke = po, Se = e;
          switch (e) {
            case "keypress":
              if (Dr(n) === 0) break e;
            case "keydown":
            case "keyup":
              ke = Qm;
              break;
            case "focusin":
              Se = "focus", ke = yo;
              break;
            case "focusout":
              Se = "blur", ke = yo;
              break;
            case "beforeblur":
            case "afterblur":
              ke = yo;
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
              ke = sc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ke = Im;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ke = Zm;
              break;
            case Ec:
            case Nc:
            case Cc:
              ke = Bm;
              break;
            case Tc:
              ke = ep;
              break;
            case "scroll":
              ke = Om;
              break;
            case "wheel":
              ke = np;
              break;
            case "copy":
            case "cut":
            case "paste":
              ke = Vm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ke = ac;
          }
          var Ne = (t & 4) !== 0, gt = !Ne && e === "scroll", R = Ne ? X !== null ? X + "Capture" : null : X;
          Ne = [];
          for (var _ = D, O; _ !== null; ) {
            O = _;
            var ie = O.stateNode;
            if (O.tag === 5 && ie !== null && (O = ie, R !== null && (ie = xi(_, R), ie != null && Ne.push(Us(_, ie, O)))), gt) break;
            _ = _.return;
          }
          0 < Ne.length && (X = new ke(X, Se, null, n, Z), ee.push({ event: X, listeners: Ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (X = e === "mouseover" || e === "pointerover", ke = e === "mouseout" || e === "pointerout", X && n !== Le && (Se = n.relatedTarget || n.fromElement) && (wi(Se) || Se[_n])) break e;
          if ((ke || X) && (X = Z.window === Z ? Z : (X = Z.ownerDocument) ? X.defaultView || X.parentWindow : window, ke ? (Se = n.relatedTarget || n.toElement, ke = D, Se = Se ? wi(Se) : null, Se !== null && (gt = bn(Se), Se !== gt || Se.tag !== 5 && Se.tag !== 6) && (Se = null)) : (ke = null, Se = D), ke !== Se)) {
            if (Ne = sc, ie = "onMouseLeave", R = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (Ne = ac, ie = "onPointerLeave", R = "onPointerEnter", _ = "pointer"), gt = ke == null ? X : Xi(ke), O = Se == null ? X : Xi(Se), X = new Ne(ie, _ + "leave", ke, n, Z), X.target = gt, X.relatedTarget = O, ie = null, wi(Z) === D && (Ne = new Ne(R, _ + "enter", Se, n, Z), Ne.target = O, Ne.relatedTarget = gt, ie = Ne), gt = ie, ke && Se) t: {
              for (Ne = ke, R = Se, _ = 0, O = Ne; O; O = Qi(O)) _++;
              for (O = 0, ie = R; ie; ie = Qi(ie)) O++;
              for (; 0 < _ - O; ) Ne = Qi(Ne), _--;
              for (; 0 < O - _; ) R = Qi(R), O--;
              for (; _--; ) {
                if (Ne === R || R !== null && Ne === R.alternate) break t;
                Ne = Qi(Ne), R = Qi(R);
              }
              Ne = null;
            }
            else Ne = null;
            ke !== null && Rc(ee, X, ke, Ne, !1), Se !== null && gt !== null && Rc(ee, gt, Se, Ne, !0);
          }
        }
        e: {
          if (X = D ? Xi(D) : window, ke = X.nodeName && X.nodeName.toLowerCase(), ke === "select" || ke === "input" && X.type === "file") var Ce = up;
          else if (hc(X)) if (mc) Ce = fp;
          else {
            Ce = dp;
            var Ae = cp;
          }
          else (ke = X.nodeName) && ke.toLowerCase() === "input" && (X.type === "checkbox" || X.type === "radio") && (Ce = hp);
          if (Ce && (Ce = Ce(e, D))) {
            fc(ee, Ce, n, Z);
            break e;
          }
          Ae && Ae(e, X, D), e === "focusout" && (Ae = X._wrapperState) && Ae.controlled && X.type === "number" && Re(X, "number", X.value);
        }
        switch (Ae = D ? Xi(D) : window, e) {
          case "focusin":
            (hc(Ae) || Ae.contentEditable === "true") && (Gi = Ae, Eo = D, zs = null);
            break;
          case "focusout":
            zs = Eo = Gi = null;
            break;
          case "mousedown":
            No = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            No = !1, wc(ee, n, Z);
            break;
          case "selectionchange":
            if (vp) break;
          case "keydown":
          case "keyup":
            wc(ee, n, Z);
        }
        var Pe;
        if (xo) e: {
          switch (e) {
            case "compositionstart":
              var Oe = "onCompositionStart";
              break e;
            case "compositionend":
              Oe = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Oe = "onCompositionUpdate";
              break e;
          }
          Oe = void 0;
        }
        else Wi ? cc(e, n) && (Oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Oe = "onCompositionStart");
        Oe && (oc && n.locale !== "ko" && (Wi || Oe !== "onCompositionStart" ? Oe === "onCompositionEnd" && Wi && (Pe = nc()) : (Jn = Z, mo = "value" in Jn ? Jn.value : Jn.textContent, Wi = !0)), Ae = Wr(D, Oe), 0 < Ae.length && (Oe = new rc(Oe, e, null, n, Z), ee.push({ event: Oe, listeners: Ae }), Pe ? Oe.data = Pe : (Pe = dc(n), Pe !== null && (Oe.data = Pe)))), (Pe = sp ? rp(e, n) : ap(e, n)) && (D = Wr(D, "onBeforeInput"), 0 < D.length && (Z = new rc("onBeforeInput", "beforeinput", null, n, Z), ee.push({ event: Z, listeners: D }), Z.data = Pe));
      }
      Ac(ee, t);
    });
  }
  function Us(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Wr(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var u = e, h = u.stateNode;
      u.tag === 5 && h !== null && (u = h, h = xi(e, n), h != null && a.unshift(Us(e, h, u)), h = xi(e, t), h != null && a.push(Us(e, h, u))), e = e.return;
    }
    return a;
  }
  function Qi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Rc(e, t, n, a, u) {
    for (var h = t._reactName, k = []; n !== null && n !== a; ) {
      var j = n, C = j.alternate, D = j.stateNode;
      if (C !== null && C === a) break;
      j.tag === 5 && D !== null && (j = D, u ? (C = xi(n, h), C != null && k.unshift(Us(n, C, j))) : u || (C = xi(n, h), C != null && k.push(Us(n, C, j)))), n = n.return;
    }
    k.length !== 0 && e.push({ event: t, listeners: k });
  }
  var xp = /\r\n?/g, jp = /\u0000|\uFFFD/g;
  function Lc(e) {
    return (typeof e == "string" ? e : "" + e).replace(xp, `
`).replace(jp, "");
  }
  function Gr(e, t, n) {
    if (t = Lc(t), Lc(e) !== t && n) throw Error(r(425));
  }
  function Yr() {
  }
  var Ao = null, Po = null;
  function Ro(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Lo = typeof setTimeout == "function" ? setTimeout : void 0, wp = typeof clearTimeout == "function" ? clearTimeout : void 0, Oc = typeof Promise == "function" ? Promise : void 0, Sp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Oc < "u" ? function(e) {
    return Oc.resolve(null).then(e).catch(Ep);
  } : Lo;
  function Ep(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Oo(e, t) {
    var n = t, a = 0;
    do {
      var u = n.nextSibling;
      if (e.removeChild(n), u && u.nodeType === 8) if (n = u.data, n === "/$") {
        if (a === 0) {
          e.removeChild(u), Ls(t);
          return;
        }
        a--;
      } else n !== "$" && n !== "$?" && n !== "$!" || a++;
      n = u;
    } while (n);
    Ls(t);
  }
  function Zn(e) {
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
  function $c(e) {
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
  var Ji = Math.random().toString(36).slice(2), wn = "__reactFiber$" + Ji, Hs = "__reactProps$" + Ji, _n = "__reactContainer$" + Ji, $o = "__reactEvents$" + Ji, Np = "__reactListeners$" + Ji, Cp = "__reactHandles$" + Ji;
  function wi(e) {
    var t = e[wn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[wn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = $c(e); e !== null; ) {
          if (n = e[wn]) return n;
          e = $c(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Ws(e) {
    return e = e[wn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Xi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Qr(e) {
    return e[Hs] || null;
  }
  var Io = [], Zi = -1;
  function qn(e) {
    return { current: e };
  }
  function dt(e) {
    0 > Zi || (e.current = Io[Zi], Io[Zi] = null, Zi--);
  }
  function lt(e, t) {
    Zi++, Io[Zi] = e.current, e.current = t;
  }
  var ei = {}, Ft = qn(ei), Gt = qn(!1), Si = ei;
  function qi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return ei;
    var a = e.stateNode;
    if (a && a.__reactInternalMemoizedUnmaskedChildContext === t) return a.__reactInternalMemoizedMaskedChildContext;
    var u = {}, h;
    for (h in n) u[h] = t[h];
    return a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = u), u;
  }
  function Yt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Jr() {
    dt(Gt), dt(Ft);
  }
  function Ic(e, t, n) {
    if (Ft.current !== ei) throw Error(r(168));
    lt(Ft, t), lt(Gt, n);
  }
  function Fc(e, t, n) {
    var a = e.stateNode;
    if (t = t.childContextTypes, typeof a.getChildContext != "function") return n;
    a = a.getChildContext();
    for (var u in a) if (!(u in t)) throw Error(r(108, pe(e) || "Unknown", u));
    return te({}, n, a);
  }
  function Xr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || ei, Si = Ft.current, lt(Ft, e), lt(Gt, Gt.current), !0;
  }
  function Dc(e, t, n) {
    var a = e.stateNode;
    if (!a) throw Error(r(169));
    n ? (e = Fc(e, t, Si), a.__reactInternalMemoizedMergedChildContext = e, dt(Gt), dt(Ft), lt(Ft, e)) : dt(Gt), lt(Gt, n);
  }
  var An = null, Zr = !1, Fo = !1;
  function Bc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Tp(e) {
    Zr = !0, Bc(e);
  }
  function ti() {
    if (!Fo && An !== null) {
      Fo = !0;
      var e = 0, t = nt;
      try {
        var n = An;
        for (nt = 1; e < n.length; e++) {
          var a = n[e];
          do
            a = a(!0);
          while (a !== null);
        }
        An = null, Zr = !1;
      } catch (u) {
        throw An !== null && (An = An.slice(e + 1)), Rt(jn, ti), u;
      } finally {
        nt = t, Fo = !1;
      }
    }
    return null;
  }
  var es = [], ts = 0, qr = null, ea = 0, on = [], ln = 0, Ei = null, Pn = 1, Rn = "";
  function Ni(e, t) {
    es[ts++] = ea, es[ts++] = qr, qr = e, ea = t;
  }
  function zc(e, t, n) {
    on[ln++] = Pn, on[ln++] = Rn, on[ln++] = Ei, Ei = e;
    var a = Pn;
    e = Rn;
    var u = 32 - jt(a) - 1;
    a &= ~(1 << u), n += 1;
    var h = 32 - jt(t) + u;
    if (30 < h) {
      var k = u - u % 5;
      h = (a & (1 << k) - 1).toString(32), a >>= k, u -= k, Pn = 1 << 32 - jt(t) + u | n << u | a, Rn = h + e;
    } else Pn = 1 << h | n << u | a, Rn = e;
  }
  function Do(e) {
    e.return !== null && (Ni(e, 1), zc(e, 1, 0));
  }
  function Bo(e) {
    for (; e === qr; ) qr = es[--ts], es[ts] = null, ea = es[--ts], es[ts] = null;
    for (; e === Ei; ) Ei = on[--ln], on[ln] = null, Rn = on[--ln], on[ln] = null, Pn = on[--ln], on[ln] = null;
  }
  var en = null, tn = null, ht = !1, vn = null;
  function Vc(e, t) {
    var n = hn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Kc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, en = e, tn = Zn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, en = e, tn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Ei !== null ? { id: Pn, overflow: Rn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = hn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, en = e, tn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function zo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Vo(e) {
    if (ht) {
      var t = tn;
      if (t) {
        var n = t;
        if (!Kc(e, t)) {
          if (zo(e)) throw Error(r(418));
          t = Zn(n.nextSibling);
          var a = en;
          t && Kc(e, t) ? Vc(a, n) : (e.flags = e.flags & -4097 | 2, ht = !1, en = e);
        }
      } else {
        if (zo(e)) throw Error(r(418));
        e.flags = e.flags & -4097 | 2, ht = !1, en = e;
      }
    }
  }
  function Uc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    en = e;
  }
  function ta(e) {
    if (e !== en) return !1;
    if (!ht) return Uc(e), ht = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ro(e.type, e.memoizedProps)), t && (t = tn)) {
      if (zo(e)) throw Hc(), Error(r(418));
      for (; t; ) Vc(e, t), t = Zn(t.nextSibling);
    }
    if (Uc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                tn = Zn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        tn = null;
      }
    } else tn = en ? Zn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hc() {
    for (var e = tn; e; ) e = Zn(e.nextSibling);
  }
  function ns() {
    tn = en = null, ht = !1;
  }
  function Ko(e) {
    vn === null ? vn = [e] : vn.push(e);
  }
  var Mp = B.ReactCurrentBatchConfig;
  function Gs(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(r(309));
          var a = n.stateNode;
        }
        if (!a) throw Error(r(147, e));
        var u = a, h = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(k) {
          var j = u.refs;
          k === null ? delete j[h] : j[h] = k;
        }, t._stringRef = h, t);
      }
      if (typeof e != "string") throw Error(r(284));
      if (!n._owner) throw Error(r(290, e));
    }
    return e;
  }
  function na(e, t) {
    throw e = Object.prototype.toString.call(t), Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Wc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Gc(e) {
    function t(R, _) {
      if (e) {
        var O = R.deletions;
        O === null ? (R.deletions = [_], R.flags |= 16) : O.push(_);
      }
    }
    function n(R, _) {
      if (!e) return null;
      for (; _ !== null; ) t(R, _), _ = _.sibling;
      return null;
    }
    function a(R, _) {
      for (R = /* @__PURE__ */ new Map(); _ !== null; ) _.key !== null ? R.set(_.key, _) : R.set(_.index, _), _ = _.sibling;
      return R;
    }
    function u(R, _) {
      return R = ui(R, _), R.index = 0, R.sibling = null, R;
    }
    function h(R, _, O) {
      return R.index = O, e ? (O = R.alternate, O !== null ? (O = O.index, O < _ ? (R.flags |= 2, _) : O) : (R.flags |= 2, _)) : (R.flags |= 1048576, _);
    }
    function k(R) {
      return e && R.alternate === null && (R.flags |= 2), R;
    }
    function j(R, _, O, ie) {
      return _ === null || _.tag !== 6 ? (_ = Ll(O, R.mode, ie), _.return = R, _) : (_ = u(_, O), _.return = R, _);
    }
    function C(R, _, O, ie) {
      var Ce = O.type;
      return Ce === F ? Z(R, _, O.props.children, ie, O.key) : _ !== null && (_.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === re && Wc(Ce) === _.type) ? (ie = u(_, O.props), ie.ref = Gs(R, _, O), ie.return = R, ie) : (ie = Ca(O.type, O.key, O.props, null, R.mode, ie), ie.ref = Gs(R, _, O), ie.return = R, ie);
    }
    function D(R, _, O, ie) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== O.containerInfo || _.stateNode.implementation !== O.implementation ? (_ = Ol(O, R.mode, ie), _.return = R, _) : (_ = u(_, O.children || []), _.return = R, _);
    }
    function Z(R, _, O, ie, Ce) {
      return _ === null || _.tag !== 7 ? (_ = Ri(O, R.mode, ie, Ce), _.return = R, _) : (_ = u(_, O), _.return = R, _);
    }
    function ee(R, _, O) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number") return _ = Ll("" + _, R.mode, O), _.return = R, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case z:
            return O = Ca(_.type, _.key, _.props, null, R.mode, O), O.ref = Gs(R, null, _), O.return = R, O;
          case J:
            return _ = Ol(_, R.mode, O), _.return = R, _;
          case re:
            var ie = _._init;
            return ee(R, ie(_._payload), O);
        }
        if ($e(_) || ce(_)) return _ = Ri(_, R.mode, O, null), _.return = R, _;
        na(R, _);
      }
      return null;
    }
    function X(R, _, O, ie) {
      var Ce = _ !== null ? _.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return Ce !== null ? null : j(R, _, "" + O, ie);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            return O.key === Ce ? C(R, _, O, ie) : null;
          case J:
            return O.key === Ce ? D(R, _, O, ie) : null;
          case re:
            return Ce = O._init, X(
              R,
              _,
              Ce(O._payload),
              ie
            );
        }
        if ($e(O) || ce(O)) return Ce !== null ? null : Z(R, _, O, ie, null);
        na(R, O);
      }
      return null;
    }
    function ke(R, _, O, ie, Ce) {
      if (typeof ie == "string" && ie !== "" || typeof ie == "number") return R = R.get(O) || null, j(_, R, "" + ie, Ce);
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case z:
            return R = R.get(ie.key === null ? O : ie.key) || null, C(_, R, ie, Ce);
          case J:
            return R = R.get(ie.key === null ? O : ie.key) || null, D(_, R, ie, Ce);
          case re:
            var Ae = ie._init;
            return ke(R, _, O, Ae(ie._payload), Ce);
        }
        if ($e(ie) || ce(ie)) return R = R.get(O) || null, Z(_, R, ie, Ce, null);
        na(_, ie);
      }
      return null;
    }
    function Se(R, _, O, ie) {
      for (var Ce = null, Ae = null, Pe = _, Oe = _ = 0, bt = null; Pe !== null && Oe < O.length; Oe++) {
        Pe.index > Oe ? (bt = Pe, Pe = null) : bt = Pe.sibling;
        var qe = X(R, Pe, O[Oe], ie);
        if (qe === null) {
          Pe === null && (Pe = bt);
          break;
        }
        e && Pe && qe.alternate === null && t(R, Pe), _ = h(qe, _, Oe), Ae === null ? Ce = qe : Ae.sibling = qe, Ae = qe, Pe = bt;
      }
      if (Oe === O.length) return n(R, Pe), ht && Ni(R, Oe), Ce;
      if (Pe === null) {
        for (; Oe < O.length; Oe++) Pe = ee(R, O[Oe], ie), Pe !== null && (_ = h(Pe, _, Oe), Ae === null ? Ce = Pe : Ae.sibling = Pe, Ae = Pe);
        return ht && Ni(R, Oe), Ce;
      }
      for (Pe = a(R, Pe); Oe < O.length; Oe++) bt = ke(Pe, R, Oe, O[Oe], ie), bt !== null && (e && bt.alternate !== null && Pe.delete(bt.key === null ? Oe : bt.key), _ = h(bt, _, Oe), Ae === null ? Ce = bt : Ae.sibling = bt, Ae = bt);
      return e && Pe.forEach(function(ci) {
        return t(R, ci);
      }), ht && Ni(R, Oe), Ce;
    }
    function Ne(R, _, O, ie) {
      var Ce = ce(O);
      if (typeof Ce != "function") throw Error(r(150));
      if (O = Ce.call(O), O == null) throw Error(r(151));
      for (var Ae = Ce = null, Pe = _, Oe = _ = 0, bt = null, qe = O.next(); Pe !== null && !qe.done; Oe++, qe = O.next()) {
        Pe.index > Oe ? (bt = Pe, Pe = null) : bt = Pe.sibling;
        var ci = X(R, Pe, qe.value, ie);
        if (ci === null) {
          Pe === null && (Pe = bt);
          break;
        }
        e && Pe && ci.alternate === null && t(R, Pe), _ = h(ci, _, Oe), Ae === null ? Ce = ci : Ae.sibling = ci, Ae = ci, Pe = bt;
      }
      if (qe.done) return n(
        R,
        Pe
      ), ht && Ni(R, Oe), Ce;
      if (Pe === null) {
        for (; !qe.done; Oe++, qe = O.next()) qe = ee(R, qe.value, ie), qe !== null && (_ = h(qe, _, Oe), Ae === null ? Ce = qe : Ae.sibling = qe, Ae = qe);
        return ht && Ni(R, Oe), Ce;
      }
      for (Pe = a(R, Pe); !qe.done; Oe++, qe = O.next()) qe = ke(Pe, R, Oe, qe.value, ie), qe !== null && (e && qe.alternate !== null && Pe.delete(qe.key === null ? Oe : qe.key), _ = h(qe, _, Oe), Ae === null ? Ce = qe : Ae.sibling = qe, Ae = qe);
      return e && Pe.forEach(function(ov) {
        return t(R, ov);
      }), ht && Ni(R, Oe), Ce;
    }
    function gt(R, _, O, ie) {
      if (typeof O == "object" && O !== null && O.type === F && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            e: {
              for (var Ce = O.key, Ae = _; Ae !== null; ) {
                if (Ae.key === Ce) {
                  if (Ce = O.type, Ce === F) {
                    if (Ae.tag === 7) {
                      n(R, Ae.sibling), _ = u(Ae, O.props.children), _.return = R, R = _;
                      break e;
                    }
                  } else if (Ae.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === re && Wc(Ce) === Ae.type) {
                    n(R, Ae.sibling), _ = u(Ae, O.props), _.ref = Gs(R, Ae, O), _.return = R, R = _;
                    break e;
                  }
                  n(R, Ae);
                  break;
                } else t(R, Ae);
                Ae = Ae.sibling;
              }
              O.type === F ? (_ = Ri(O.props.children, R.mode, ie, O.key), _.return = R, R = _) : (ie = Ca(O.type, O.key, O.props, null, R.mode, ie), ie.ref = Gs(R, _, O), ie.return = R, R = ie);
            }
            return k(R);
          case J:
            e: {
              for (Ae = O.key; _ !== null; ) {
                if (_.key === Ae) if (_.tag === 4 && _.stateNode.containerInfo === O.containerInfo && _.stateNode.implementation === O.implementation) {
                  n(R, _.sibling), _ = u(_, O.children || []), _.return = R, R = _;
                  break e;
                } else {
                  n(R, _);
                  break;
                }
                else t(R, _);
                _ = _.sibling;
              }
              _ = Ol(O, R.mode, ie), _.return = R, R = _;
            }
            return k(R);
          case re:
            return Ae = O._init, gt(R, _, Ae(O._payload), ie);
        }
        if ($e(O)) return Se(R, _, O, ie);
        if (ce(O)) return Ne(R, _, O, ie);
        na(R, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, _ !== null && _.tag === 6 ? (n(R, _.sibling), _ = u(_, O), _.return = R, R = _) : (n(R, _), _ = Ll(O, R.mode, ie), _.return = R, R = _), k(R)) : n(R, _);
    }
    return gt;
  }
  var is = Gc(!0), Yc = Gc(!1), ia = qn(null), sa = null, ss = null, Uo = null;
  function Ho() {
    Uo = ss = sa = null;
  }
  function Wo(e) {
    var t = ia.current;
    dt(ia), e._currentValue = t;
  }
  function Go(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function rs(e, t) {
    sa = e, Uo = ss = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Qt = !0), e.firstContext = null);
  }
  function un(e) {
    var t = e._currentValue;
    if (Uo !== e) if (e = { context: e, memoizedValue: t, next: null }, ss === null) {
      if (sa === null) throw Error(r(308));
      ss = e, sa.dependencies = { lanes: 0, firstContext: e };
    } else ss = ss.next = e;
    return t;
  }
  var Ci = null;
  function Yo(e) {
    Ci === null ? Ci = [e] : Ci.push(e);
  }
  function Qc(e, t, n, a) {
    var u = t.interleaved;
    return u === null ? (n.next = n, Yo(t)) : (n.next = u.next, u.next = n), t.interleaved = n, Ln(e, a);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ni = !1;
  function Qo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Jc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ii(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Xe & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, Ln(e, n);
    }
    return u = a.interleaved, u === null ? (t.next = t, Yo(a)) : (t.next = u.next, u.next = t), a.interleaved = t, Ln(e, n);
  }
  function ra(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, lo(e, n);
    }
  }
  function Xc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var u = null, h = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var k = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          h === null ? u = h = k : h = h.next = k, n = n.next;
        } while (n !== null);
        h === null ? u = h = t : h = h.next = t;
      } else u = h = t;
      n = { baseState: a.baseState, firstBaseUpdate: u, lastBaseUpdate: h, shared: a.shared, effects: a.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function aa(e, t, n, a) {
    var u = e.updateQueue;
    ni = !1;
    var h = u.firstBaseUpdate, k = u.lastBaseUpdate, j = u.shared.pending;
    if (j !== null) {
      u.shared.pending = null;
      var C = j, D = C.next;
      C.next = null, k === null ? h = D : k.next = D, k = C;
      var Z = e.alternate;
      Z !== null && (Z = Z.updateQueue, j = Z.lastBaseUpdate, j !== k && (j === null ? Z.firstBaseUpdate = D : j.next = D, Z.lastBaseUpdate = C));
    }
    if (h !== null) {
      var ee = u.baseState;
      k = 0, Z = D = C = null, j = h;
      do {
        var X = j.lane, ke = j.eventTime;
        if ((a & X) === X) {
          Z !== null && (Z = Z.next = {
            eventTime: ke,
            lane: 0,
            tag: j.tag,
            payload: j.payload,
            callback: j.callback,
            next: null
          });
          e: {
            var Se = e, Ne = j;
            switch (X = t, ke = n, Ne.tag) {
              case 1:
                if (Se = Ne.payload, typeof Se == "function") {
                  ee = Se.call(ke, ee, X);
                  break e;
                }
                ee = Se;
                break e;
              case 3:
                Se.flags = Se.flags & -65537 | 128;
              case 0:
                if (Se = Ne.payload, X = typeof Se == "function" ? Se.call(ke, ee, X) : Se, X == null) break e;
                ee = te({}, ee, X);
                break e;
              case 2:
                ni = !0;
            }
          }
          j.callback !== null && j.lane !== 0 && (e.flags |= 64, X = u.effects, X === null ? u.effects = [j] : X.push(j));
        } else ke = { eventTime: ke, lane: X, tag: j.tag, payload: j.payload, callback: j.callback, next: null }, Z === null ? (D = Z = ke, C = ee) : Z = Z.next = ke, k |= X;
        if (j = j.next, j === null) {
          if (j = u.shared.pending, j === null) break;
          X = j, j = X.next, X.next = null, u.lastBaseUpdate = X, u.shared.pending = null;
        }
      } while (!0);
      if (Z === null && (C = ee), u.baseState = C, u.firstBaseUpdate = D, u.lastBaseUpdate = Z, t = u.shared.interleaved, t !== null) {
        u = t;
        do
          k |= u.lane, u = u.next;
        while (u !== t);
      } else h === null && (u.shared.lanes = 0);
      bi |= k, e.lanes = k, e.memoizedState = ee;
    }
  }
  function Zc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var a = e[t], u = a.callback;
      if (u !== null) {
        if (a.callback = null, a = n, typeof u != "function") throw Error(r(191, u));
        u.call(a);
      }
    }
  }
  var Ys = {}, Sn = qn(Ys), Qs = qn(Ys), Js = qn(Ys);
  function Ti(e) {
    if (e === Ys) throw Error(r(174));
    return e;
  }
  function Jo(e, t) {
    switch (lt(Js, t), lt(Qs, e), lt(Sn, Ys), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ze(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ze(t, e);
    }
    dt(Sn), lt(Sn, t);
  }
  function as() {
    dt(Sn), dt(Qs), dt(Js);
  }
  function qc(e) {
    Ti(Js.current);
    var t = Ti(Sn.current), n = ze(t, e.type);
    t !== n && (lt(Qs, e), lt(Sn, n));
  }
  function Xo(e) {
    Qs.current === e && (dt(Sn), dt(Qs));
  }
  var pt = qn(0);
  function oa(e) {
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
  var Zo = [];
  function qo() {
    for (var e = 0; e < Zo.length; e++) Zo[e]._workInProgressVersionPrimary = null;
    Zo.length = 0;
  }
  var la = B.ReactCurrentDispatcher, el = B.ReactCurrentBatchConfig, Mi = 0, vt = null, Et = null, Tt = null, ua = !1, Xs = !1, Zs = 0, bp = 0;
  function Dt() {
    throw Error(r(321));
  }
  function tl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!pn(e[n], t[n])) return !1;
    return !0;
  }
  function nl(e, t, n, a, u, h) {
    if (Mi = h, vt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, la.current = e === null || e.memoizedState === null ? Rp : Lp, e = n(a, u), Xs) {
      h = 0;
      do {
        if (Xs = !1, Zs = 0, 25 <= h) throw Error(r(301));
        h += 1, Tt = Et = null, t.updateQueue = null, la.current = Op, e = n(a, u);
      } while (Xs);
    }
    if (la.current = ha, t = Et !== null && Et.next !== null, Mi = 0, Tt = Et = vt = null, ua = !1, t) throw Error(r(300));
    return e;
  }
  function il() {
    var e = Zs !== 0;
    return Zs = 0, e;
  }
  function En() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Tt === null ? vt.memoizedState = Tt = e : Tt = Tt.next = e, Tt;
  }
  function cn() {
    if (Et === null) {
      var e = vt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Et.next;
    var t = Tt === null ? vt.memoizedState : Tt.next;
    if (t !== null) Tt = t, Et = e;
    else {
      if (e === null) throw Error(r(310));
      Et = e, e = { memoizedState: Et.memoizedState, baseState: Et.baseState, baseQueue: Et.baseQueue, queue: Et.queue, next: null }, Tt === null ? vt.memoizedState = Tt = e : Tt = Tt.next = e;
    }
    return Tt;
  }
  function qs(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function sl(e) {
    var t = cn(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = Et, u = a.baseQueue, h = n.pending;
    if (h !== null) {
      if (u !== null) {
        var k = u.next;
        u.next = h.next, h.next = k;
      }
      a.baseQueue = u = h, n.pending = null;
    }
    if (u !== null) {
      h = u.next, a = a.baseState;
      var j = k = null, C = null, D = h;
      do {
        var Z = D.lane;
        if ((Mi & Z) === Z) C !== null && (C = C.next = { lane: 0, action: D.action, hasEagerState: D.hasEagerState, eagerState: D.eagerState, next: null }), a = D.hasEagerState ? D.eagerState : e(a, D.action);
        else {
          var ee = {
            lane: Z,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          };
          C === null ? (j = C = ee, k = a) : C = C.next = ee, vt.lanes |= Z, bi |= Z;
        }
        D = D.next;
      } while (D !== null && D !== h);
      C === null ? k = a : C.next = j, pn(a, t.memoizedState) || (Qt = !0), t.memoizedState = a, t.baseState = k, t.baseQueue = C, n.lastRenderedState = a;
    }
    if (e = n.interleaved, e !== null) {
      u = e;
      do
        h = u.lane, vt.lanes |= h, bi |= h, u = u.next;
      while (u !== e);
    } else u === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function rl(e) {
    var t = cn(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, u = n.pending, h = t.memoizedState;
    if (u !== null) {
      n.pending = null;
      var k = u = u.next;
      do
        h = e(h, k.action), k = k.next;
      while (k !== u);
      pn(h, t.memoizedState) || (Qt = !0), t.memoizedState = h, t.baseQueue === null && (t.baseState = h), n.lastRenderedState = h;
    }
    return [h, a];
  }
  function ed() {
  }
  function td(e, t) {
    var n = vt, a = cn(), u = t(), h = !pn(a.memoizedState, u);
    if (h && (a.memoizedState = u, Qt = !0), a = a.queue, al(sd.bind(null, n, a, e), [e]), a.getSnapshot !== t || h || Tt !== null && Tt.memoizedState.tag & 1) {
      if (n.flags |= 2048, er(9, id.bind(null, n, a, u, t), void 0, null), Mt === null) throw Error(r(349));
      (Mi & 30) !== 0 || nd(n, t, u);
    }
    return u;
  }
  function nd(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = vt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, vt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function id(e, t, n, a) {
    t.value = n, t.getSnapshot = a, rd(t) && ad(e);
  }
  function sd(e, t, n) {
    return n(function() {
      rd(t) && ad(e);
    });
  }
  function rd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !pn(e, n);
    } catch {
      return !0;
    }
  }
  function ad(e) {
    var t = Ln(e, 1);
    t !== null && xn(t, e, 1, -1);
  }
  function od(e) {
    var t = En();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: qs, lastRenderedState: e }, t.queue = e, e = e.dispatch = Pp.bind(null, vt, e), [t.memoizedState, e];
  }
  function er(e, t, n, a) {
    return e = { tag: e, create: t, destroy: n, deps: a, next: null }, t = vt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, vt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e)), e;
  }
  function ld() {
    return cn().memoizedState;
  }
  function ca(e, t, n, a) {
    var u = En();
    vt.flags |= e, u.memoizedState = er(1 | t, n, void 0, a === void 0 ? null : a);
  }
  function da(e, t, n, a) {
    var u = cn();
    a = a === void 0 ? null : a;
    var h = void 0;
    if (Et !== null) {
      var k = Et.memoizedState;
      if (h = k.destroy, a !== null && tl(a, k.deps)) {
        u.memoizedState = er(t, n, h, a);
        return;
      }
    }
    vt.flags |= e, u.memoizedState = er(1 | t, n, h, a);
  }
  function ud(e, t) {
    return ca(8390656, 8, e, t);
  }
  function al(e, t) {
    return da(2048, 8, e, t);
  }
  function cd(e, t) {
    return da(4, 2, e, t);
  }
  function dd(e, t) {
    return da(4, 4, e, t);
  }
  function hd(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function fd(e, t, n) {
    return n = n != null ? n.concat([e]) : null, da(4, 4, hd.bind(null, t, e), n);
  }
  function ol() {
  }
  function md(e, t) {
    var n = cn();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return a !== null && t !== null && tl(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function pd(e, t) {
    var n = cn();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return a !== null && t !== null && tl(t, a[1]) ? a[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function vd(e, t, n) {
    return (Mi & 21) === 0 ? (e.baseState && (e.baseState = !1, Qt = !0), e.memoizedState = n) : (pn(n, t) || (n = Wu(), vt.lanes |= n, bi |= n, e.baseState = !0), t);
  }
  function _p(e, t) {
    var n = nt;
    nt = n !== 0 && 4 > n ? n : 4, e(!0);
    var a = el.transition;
    el.transition = {};
    try {
      e(!1), t();
    } finally {
      nt = n, el.transition = a;
    }
  }
  function kd() {
    return cn().memoizedState;
  }
  function Ap(e, t, n) {
    var a = oi(e);
    if (n = { lane: a, action: n, hasEagerState: !1, eagerState: null, next: null }, yd(e)) gd(t, n);
    else if (n = Qc(e, t, n, a), n !== null) {
      var u = Ut();
      xn(n, e, a, u), xd(n, t, a);
    }
  }
  function Pp(e, t, n) {
    var a = oi(e), u = { lane: a, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (yd(e)) gd(t, u);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var k = t.lastRenderedState, j = h(k, n);
        if (u.hasEagerState = !0, u.eagerState = j, pn(j, k)) {
          var C = t.interleaved;
          C === null ? (u.next = u, Yo(t)) : (u.next = C.next, C.next = u), t.interleaved = u;
          return;
        }
      } catch {
      }
      n = Qc(e, t, u, a), n !== null && (u = Ut(), xn(n, e, a, u), xd(n, t, a));
    }
  }
  function yd(e) {
    var t = e.alternate;
    return e === vt || t !== null && t === vt;
  }
  function gd(e, t) {
    Xs = ua = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function xd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, lo(e, n);
    }
  }
  var ha = { readContext: un, useCallback: Dt, useContext: Dt, useEffect: Dt, useImperativeHandle: Dt, useInsertionEffect: Dt, useLayoutEffect: Dt, useMemo: Dt, useReducer: Dt, useRef: Dt, useState: Dt, useDebugValue: Dt, useDeferredValue: Dt, useTransition: Dt, useMutableSource: Dt, useSyncExternalStore: Dt, useId: Dt, unstable_isNewReconciler: !1 }, Rp = { readContext: un, useCallback: function(e, t) {
    return En().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: un, useEffect: ud, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ca(
      4194308,
      4,
      hd.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ca(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ca(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = En();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var a = En();
    return t = n !== void 0 ? n(t) : t, a.memoizedState = a.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, a.queue = e, e = e.dispatch = Ap.bind(null, vt, e), [a.memoizedState, e];
  }, useRef: function(e) {
    var t = En();
    return e = { current: e }, t.memoizedState = e;
  }, useState: od, useDebugValue: ol, useDeferredValue: function(e) {
    return En().memoizedState = e;
  }, useTransition: function() {
    var e = od(!1), t = e[0];
    return e = _p.bind(null, e[1]), En().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var a = vt, u = En();
    if (ht) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else {
      if (n = t(), Mt === null) throw Error(r(349));
      (Mi & 30) !== 0 || nd(a, t, n);
    }
    u.memoizedState = n;
    var h = { value: n, getSnapshot: t };
    return u.queue = h, ud(sd.bind(
      null,
      a,
      h,
      e
    ), [e]), a.flags |= 2048, er(9, id.bind(null, a, h, n, t), void 0, null), n;
  }, useId: function() {
    var e = En(), t = Mt.identifierPrefix;
    if (ht) {
      var n = Rn, a = Pn;
      n = (a & ~(1 << 32 - jt(a) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Zs++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = bp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Lp = {
    readContext: un,
    useCallback: md,
    useContext: un,
    useEffect: al,
    useImperativeHandle: fd,
    useInsertionEffect: cd,
    useLayoutEffect: dd,
    useMemo: pd,
    useReducer: sl,
    useRef: ld,
    useState: function() {
      return sl(qs);
    },
    useDebugValue: ol,
    useDeferredValue: function(e) {
      var t = cn();
      return vd(t, Et.memoizedState, e);
    },
    useTransition: function() {
      var e = sl(qs)[0], t = cn().memoizedState;
      return [e, t];
    },
    useMutableSource: ed,
    useSyncExternalStore: td,
    useId: kd,
    unstable_isNewReconciler: !1
  }, Op = { readContext: un, useCallback: md, useContext: un, useEffect: al, useImperativeHandle: fd, useInsertionEffect: cd, useLayoutEffect: dd, useMemo: pd, useReducer: rl, useRef: ld, useState: function() {
    return rl(qs);
  }, useDebugValue: ol, useDeferredValue: function(e) {
    var t = cn();
    return Et === null ? t.memoizedState = e : vd(t, Et.memoizedState, e);
  }, useTransition: function() {
    var e = rl(qs)[0], t = cn().memoizedState;
    return [e, t];
  }, useMutableSource: ed, useSyncExternalStore: td, useId: kd, unstable_isNewReconciler: !1 };
  function kn(e, t) {
    if (e && e.defaultProps) {
      t = te({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ll(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : te({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var fa = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var a = Ut(), u = oi(e), h = On(a, u);
    h.payload = t, n != null && (h.callback = n), t = ii(e, h, u), t !== null && (xn(t, e, u, a), ra(t, e, u));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var a = Ut(), u = oi(e), h = On(a, u);
    h.tag = 1, h.payload = t, n != null && (h.callback = n), t = ii(e, h, u), t !== null && (xn(t, e, u, a), ra(t, e, u));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ut(), a = oi(e), u = On(n, a);
    u.tag = 2, t != null && (u.callback = t), t = ii(e, u, a), t !== null && (xn(t, e, a, n), ra(t, e, a));
  } };
  function jd(e, t, n, a, u, h, k) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, h, k) : t.prototype && t.prototype.isPureReactComponent ? !Bs(n, a) || !Bs(u, h) : !0;
  }
  function wd(e, t, n) {
    var a = !1, u = ei, h = t.contextType;
    return typeof h == "object" && h !== null ? h = un(h) : (u = Yt(t) ? Si : Ft.current, a = t.contextTypes, h = (a = a != null) ? qi(e, u) : ei), t = new t(n, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fa, e.stateNode = t, t._reactInternals = e, a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = u, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function Sd(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && fa.enqueueReplaceState(t, t.state, null);
  }
  function ul(e, t, n, a) {
    var u = e.stateNode;
    u.props = n, u.state = e.memoizedState, u.refs = {}, Qo(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? u.context = un(h) : (h = Yt(t) ? Si : Ft.current, u.context = qi(e, h)), u.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (ll(e, t, h, n), u.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (t = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), t !== u.state && fa.enqueueReplaceState(u, u.state, null), aa(e, n, u, a), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function os(e, t) {
    try {
      var n = "", a = t;
      do
        n += Te(a), a = a.return;
      while (a);
      var u = n;
    } catch (h) {
      u = `
Error generating stack: ` + h.message + `
` + h.stack;
    }
    return { value: e, source: t, stack: u, digest: null };
  }
  function cl(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function dl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var $p = typeof WeakMap == "function" ? WeakMap : Map;
  function Ed(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var a = t.value;
    return n.callback = function() {
      xa || (xa = !0, Cl = a), dl(e, t);
    }, n;
  }
  function Nd(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = t.value;
      n.payload = function() {
        return a(u);
      }, n.callback = function() {
        dl(e, t);
      };
    }
    var h = e.stateNode;
    return h !== null && typeof h.componentDidCatch == "function" && (n.callback = function() {
      dl(e, t), typeof a != "function" && (ri === null ? ri = /* @__PURE__ */ new Set([this]) : ri.add(this));
      var k = t.stack;
      this.componentDidCatch(t.value, { componentStack: k !== null ? k : "" });
    }), n;
  }
  function Cd(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new $p();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(n) || (u.add(n), e = Jp.bind(null, e, t, n), t.then(e, e));
  }
  function Td(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Md(e, t, n, a, u) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ii(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = u, e);
  }
  var Ip = B.ReactCurrentOwner, Qt = !1;
  function Kt(e, t, n, a) {
    t.child = e === null ? Yc(t, null, n, a) : is(t, e.child, n, a);
  }
  function bd(e, t, n, a, u) {
    n = n.render;
    var h = t.ref;
    return rs(t, u), a = nl(e, t, n, a, h, u), n = il(), e !== null && !Qt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, $n(e, t, u)) : (ht && n && Do(t), t.flags |= 1, Kt(e, t, a, u), t.child);
  }
  function _d(e, t, n, a, u) {
    if (e === null) {
      var h = n.type;
      return typeof h == "function" && !Rl(h) && h.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = h, Ad(e, t, h, a, u)) : (e = Ca(n.type, null, a, t, t.mode, u), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & u) === 0) {
      var k = h.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Bs, n(k, a) && e.ref === t.ref) return $n(e, t, u);
    }
    return t.flags |= 1, e = ui(h, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ad(e, t, n, a, u) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (Bs(h, a) && e.ref === t.ref) if (Qt = !1, t.pendingProps = a = h, (e.lanes & u) !== 0) (e.flags & 131072) !== 0 && (Qt = !0);
      else return t.lanes = e.lanes, $n(e, t, u);
    }
    return hl(e, t, n, a, u);
  }
  function Pd(e, t, n) {
    var a = t.pendingProps, u = a.children, h = e !== null ? e.memoizedState : null;
    if (a.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, lt(us, nn), nn |= n;
    else {
      if ((n & 1073741824) === 0) return e = h !== null ? h.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, lt(us, nn), nn |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, a = h !== null ? h.baseLanes : n, lt(us, nn), nn |= a;
    }
    else h !== null ? (a = h.baseLanes | n, t.memoizedState = null) : a = n, lt(us, nn), nn |= a;
    return Kt(e, t, u, n), t.child;
  }
  function Rd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function hl(e, t, n, a, u) {
    var h = Yt(n) ? Si : Ft.current;
    return h = qi(t, h), rs(t, u), n = nl(e, t, n, a, h, u), a = il(), e !== null && !Qt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, $n(e, t, u)) : (ht && a && Do(t), t.flags |= 1, Kt(e, t, n, u), t.child);
  }
  function Ld(e, t, n, a, u) {
    if (Yt(n)) {
      var h = !0;
      Xr(t);
    } else h = !1;
    if (rs(t, u), t.stateNode === null) pa(e, t), wd(t, n, a), ul(t, n, a, u), a = !0;
    else if (e === null) {
      var k = t.stateNode, j = t.memoizedProps;
      k.props = j;
      var C = k.context, D = n.contextType;
      typeof D == "object" && D !== null ? D = un(D) : (D = Yt(n) ? Si : Ft.current, D = qi(t, D));
      var Z = n.getDerivedStateFromProps, ee = typeof Z == "function" || typeof k.getSnapshotBeforeUpdate == "function";
      ee || typeof k.UNSAFE_componentWillReceiveProps != "function" && typeof k.componentWillReceiveProps != "function" || (j !== a || C !== D) && Sd(t, k, a, D), ni = !1;
      var X = t.memoizedState;
      k.state = X, aa(t, a, k, u), C = t.memoizedState, j !== a || X !== C || Gt.current || ni ? (typeof Z == "function" && (ll(t, n, Z, a), C = t.memoizedState), (j = ni || jd(t, n, j, a, X, C, D)) ? (ee || typeof k.UNSAFE_componentWillMount != "function" && typeof k.componentWillMount != "function" || (typeof k.componentWillMount == "function" && k.componentWillMount(), typeof k.UNSAFE_componentWillMount == "function" && k.UNSAFE_componentWillMount()), typeof k.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof k.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = C), k.props = a, k.state = C, k.context = D, a = j) : (typeof k.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      k = t.stateNode, Jc(e, t), j = t.memoizedProps, D = t.type === t.elementType ? j : kn(t.type, j), k.props = D, ee = t.pendingProps, X = k.context, C = n.contextType, typeof C == "object" && C !== null ? C = un(C) : (C = Yt(n) ? Si : Ft.current, C = qi(t, C));
      var ke = n.getDerivedStateFromProps;
      (Z = typeof ke == "function" || typeof k.getSnapshotBeforeUpdate == "function") || typeof k.UNSAFE_componentWillReceiveProps != "function" && typeof k.componentWillReceiveProps != "function" || (j !== ee || X !== C) && Sd(t, k, a, C), ni = !1, X = t.memoizedState, k.state = X, aa(t, a, k, u);
      var Se = t.memoizedState;
      j !== ee || X !== Se || Gt.current || ni ? (typeof ke == "function" && (ll(t, n, ke, a), Se = t.memoizedState), (D = ni || jd(t, n, D, a, X, Se, C) || !1) ? (Z || typeof k.UNSAFE_componentWillUpdate != "function" && typeof k.componentWillUpdate != "function" || (typeof k.componentWillUpdate == "function" && k.componentWillUpdate(a, Se, C), typeof k.UNSAFE_componentWillUpdate == "function" && k.UNSAFE_componentWillUpdate(a, Se, C)), typeof k.componentDidUpdate == "function" && (t.flags |= 4), typeof k.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof k.componentDidUpdate != "function" || j === e.memoizedProps && X === e.memoizedState || (t.flags |= 4), typeof k.getSnapshotBeforeUpdate != "function" || j === e.memoizedProps && X === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = Se), k.props = a, k.state = Se, k.context = C, a = D) : (typeof k.componentDidUpdate != "function" || j === e.memoizedProps && X === e.memoizedState || (t.flags |= 4), typeof k.getSnapshotBeforeUpdate != "function" || j === e.memoizedProps && X === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return fl(e, t, n, a, h, u);
  }
  function fl(e, t, n, a, u, h) {
    Rd(e, t);
    var k = (t.flags & 128) !== 0;
    if (!a && !k) return u && Dc(t, n, !1), $n(e, t, h);
    a = t.stateNode, Ip.current = t;
    var j = k && typeof n.getDerivedStateFromError != "function" ? null : a.render();
    return t.flags |= 1, e !== null && k ? (t.child = is(t, e.child, null, h), t.child = is(t, null, j, h)) : Kt(e, t, j, h), t.memoizedState = a.state, u && Dc(t, n, !0), t.child;
  }
  function Od(e) {
    var t = e.stateNode;
    t.pendingContext ? Ic(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ic(e, t.context, !1), Jo(e, t.containerInfo);
  }
  function $d(e, t, n, a, u) {
    return ns(), Ko(u), t.flags |= 256, Kt(e, t, n, a), t.child;
  }
  var ml = { dehydrated: null, treeContext: null, retryLane: 0 };
  function pl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Id(e, t, n) {
    var a = t.pendingProps, u = pt.current, h = !1, k = (t.flags & 128) !== 0, j;
    if ((j = k) || (j = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0), j ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (u |= 1), lt(pt, u & 1), e === null)
      return Vo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (k = a.children, e = a.fallback, h ? (a = t.mode, h = t.child, k = { mode: "hidden", children: k }, (a & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = k) : h = Ta(k, a, 0, null), e = Ri(e, a, n, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = pl(n), t.memoizedState = ml, e) : vl(t, k));
    if (u = e.memoizedState, u !== null && (j = u.dehydrated, j !== null)) return Fp(e, t, k, a, j, u, n);
    if (h) {
      h = a.fallback, k = t.mode, u = e.child, j = u.sibling;
      var C = { mode: "hidden", children: a.children };
      return (k & 1) === 0 && t.child !== u ? (a = t.child, a.childLanes = 0, a.pendingProps = C, t.deletions = null) : (a = ui(u, C), a.subtreeFlags = u.subtreeFlags & 14680064), j !== null ? h = ui(j, h) : (h = Ri(h, k, n, null), h.flags |= 2), h.return = t, a.return = t, a.sibling = h, t.child = a, a = h, h = t.child, k = e.child.memoizedState, k = k === null ? pl(n) : { baseLanes: k.baseLanes | n, cachePool: null, transitions: k.transitions }, h.memoizedState = k, h.childLanes = e.childLanes & ~n, t.memoizedState = ml, a;
    }
    return h = e.child, e = h.sibling, a = ui(h, { mode: "visible", children: a.children }), (t.mode & 1) === 0 && (a.lanes = n), a.return = t, a.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = a, t.memoizedState = null, a;
  }
  function vl(e, t) {
    return t = Ta({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ma(e, t, n, a) {
    return a !== null && Ko(a), is(t, e.child, null, n), e = vl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Fp(e, t, n, a, u, h, k) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, a = cl(Error(r(422))), ma(e, t, k, a)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = a.fallback, u = t.mode, a = Ta({ mode: "visible", children: a.children }, u, 0, null), h = Ri(h, u, k, null), h.flags |= 2, a.return = t, h.return = t, a.sibling = h, t.child = a, (t.mode & 1) !== 0 && is(t, e.child, null, k), t.child.memoizedState = pl(k), t.memoizedState = ml, h);
    if ((t.mode & 1) === 0) return ma(e, t, k, null);
    if (u.data === "$!") {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var j = a.dgst;
      return a = j, h = Error(r(419)), a = cl(h, a, void 0), ma(e, t, k, a);
    }
    if (j = (k & e.childLanes) !== 0, Qt || j) {
      if (a = Mt, a !== null) {
        switch (k & -k) {
          case 4:
            u = 2;
            break;
          case 16:
            u = 8;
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
            u = 32;
            break;
          case 536870912:
            u = 268435456;
            break;
          default:
            u = 0;
        }
        u = (u & (a.suspendedLanes | k)) !== 0 ? 0 : u, u !== 0 && u !== h.retryLane && (h.retryLane = u, Ln(e, u), xn(a, e, u, -1));
      }
      return Pl(), a = cl(Error(r(421))), ma(e, t, k, a);
    }
    return u.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Xp.bind(null, e), u._reactRetry = t, null) : (e = h.treeContext, tn = Zn(u.nextSibling), en = t, ht = !0, vn = null, e !== null && (on[ln++] = Pn, on[ln++] = Rn, on[ln++] = Ei, Pn = e.id, Rn = e.overflow, Ei = t), t = vl(t, a.children), t.flags |= 4096, t);
  }
  function Fd(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Go(e.return, t, n);
  }
  function kl(e, t, n, a, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: a, tail: n, tailMode: u } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = a, h.tail = n, h.tailMode = u);
  }
  function Dd(e, t, n) {
    var a = t.pendingProps, u = a.revealOrder, h = a.tail;
    if (Kt(e, t, a.children, n), a = pt.current, (a & 2) !== 0) a = a & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Fd(e, n, t);
        else if (e.tag === 19) Fd(e, n, t);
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
      a &= 1;
    }
    if (lt(pt, a), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (u) {
      case "forwards":
        for (n = t.child, u = null; n !== null; ) e = n.alternate, e !== null && oa(e) === null && (u = n), n = n.sibling;
        n = u, n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null), kl(t, !1, u, n, h);
        break;
      case "backwards":
        for (n = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && oa(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = n, n = u, u = e;
        }
        kl(t, !0, n, null, h);
        break;
      case "together":
        kl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function pa(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), bi |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, n = ui(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = ui(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Dp(e, t, n) {
    switch (t.tag) {
      case 3:
        Od(t), ns();
        break;
      case 5:
        qc(t);
        break;
      case 1:
        Yt(t.type) && Xr(t);
        break;
      case 4:
        Jo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var a = t.type._context, u = t.memoizedProps.value;
        lt(ia, a._currentValue), a._currentValue = u;
        break;
      case 13:
        if (a = t.memoizedState, a !== null)
          return a.dehydrated !== null ? (lt(pt, pt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Id(e, t, n) : (lt(pt, pt.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        lt(pt, pt.current & 1);
        break;
      case 19:
        if (a = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (a) return Dd(e, t, n);
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), lt(pt, pt.current), a) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Pd(e, t, n);
    }
    return $n(e, t, n);
  }
  var Bd, yl, zd, Vd;
  Bd = function(e, t) {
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
  }, yl = function() {
  }, zd = function(e, t, n, a) {
    var u = e.memoizedProps;
    if (u !== a) {
      e = t.stateNode, Ti(Sn.current);
      var h = null;
      switch (n) {
        case "input":
          u = _e(e, u), a = _e(e, a), h = [];
          break;
        case "select":
          u = te({}, u, { value: void 0 }), a = te({}, a, { value: void 0 }), h = [];
          break;
        case "textarea":
          u = Ie(e, u), a = Ie(e, a), h = [];
          break;
        default:
          typeof u.onClick != "function" && typeof a.onClick == "function" && (e.onclick = Yr);
      }
      fe(n, a);
      var k;
      n = null;
      for (D in u) if (!a.hasOwnProperty(D) && u.hasOwnProperty(D) && u[D] != null) if (D === "style") {
        var j = u[D];
        for (k in j) j.hasOwnProperty(k) && (n || (n = {}), n[k] = "");
      } else D !== "dangerouslySetInnerHTML" && D !== "children" && D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && D !== "autoFocus" && (c.hasOwnProperty(D) ? h || (h = []) : (h = h || []).push(D, null));
      for (D in a) {
        var C = a[D];
        if (j = u?.[D], a.hasOwnProperty(D) && C !== j && (C != null || j != null)) if (D === "style") if (j) {
          for (k in j) !j.hasOwnProperty(k) || C && C.hasOwnProperty(k) || (n || (n = {}), n[k] = "");
          for (k in C) C.hasOwnProperty(k) && j[k] !== C[k] && (n || (n = {}), n[k] = C[k]);
        } else n || (h || (h = []), h.push(
          D,
          n
        )), n = C;
        else D === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, j = j ? j.__html : void 0, C != null && j !== C && (h = h || []).push(D, C)) : D === "children" ? typeof C != "string" && typeof C != "number" || (h = h || []).push(D, "" + C) : D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && (c.hasOwnProperty(D) ? (C != null && D === "onScroll" && ct("scroll", e), h || j === C || (h = [])) : (h = h || []).push(D, C));
      }
      n && (h = h || []).push("style", n);
      var D = h;
      (t.updateQueue = D) && (t.flags |= 4);
    }
  }, Vd = function(e, t, n, a) {
    n !== a && (t.flags |= 4);
  };
  function tr(e, t) {
    if (!ht) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var a = null; n !== null; ) n.alternate !== null && (a = n), n = n.sibling;
        a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
    }
  }
  function Bt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t) for (var u = e.child; u !== null; ) n |= u.lanes | u.childLanes, a |= u.subtreeFlags & 14680064, a |= u.flags & 14680064, u.return = e, u = u.sibling;
    else for (u = e.child; u !== null; ) n |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function Bp(e, t, n) {
    var a = t.pendingProps;
    switch (Bo(t), t.tag) {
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
        return Bt(t), null;
      case 1:
        return Yt(t.type) && Jr(), Bt(t), null;
      case 3:
        return a = t.stateNode, as(), dt(Gt), dt(Ft), qo(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (ta(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, vn !== null && (bl(vn), vn = null))), yl(e, t), Bt(t), null;
      case 5:
        Xo(t);
        var u = Ti(Js.current);
        if (n = t.type, e !== null && t.stateNode != null) zd(e, t, n, a, u), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(r(166));
            return Bt(t), null;
          }
          if (e = Ti(Sn.current), ta(t)) {
            a = t.stateNode, n = t.type;
            var h = t.memoizedProps;
            switch (a[wn] = t, a[Hs] = h, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ct("cancel", a), ct("close", a);
                break;
              case "iframe":
              case "object":
              case "embed":
                ct("load", a);
                break;
              case "video":
              case "audio":
                for (u = 0; u < Vs.length; u++) ct(Vs[u], a);
                break;
              case "source":
                ct("error", a);
                break;
              case "img":
              case "image":
              case "link":
                ct(
                  "error",
                  a
                ), ct("load", a);
                break;
              case "details":
                ct("toggle", a);
                break;
              case "input":
                le(a, h), ct("invalid", a);
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!h.multiple }, ct("invalid", a);
                break;
              case "textarea":
                Ye(a, h), ct("invalid", a);
            }
            fe(n, h), u = null;
            for (var k in h) if (h.hasOwnProperty(k)) {
              var j = h[k];
              k === "children" ? typeof j == "string" ? a.textContent !== j && (h.suppressHydrationWarning !== !0 && Gr(a.textContent, j, e), u = ["children", j]) : typeof j == "number" && a.textContent !== "" + j && (h.suppressHydrationWarning !== !0 && Gr(
                a.textContent,
                j,
                e
              ), u = ["children", "" + j]) : c.hasOwnProperty(k) && j != null && k === "onScroll" && ct("scroll", a);
            }
            switch (n) {
              case "input":
                he(a), be(a, h, !0);
                break;
              case "textarea":
                he(a), It(a);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (a.onclick = Yr);
            }
            a = u, t.updateQueue = a, a !== null && (t.flags |= 4);
          } else {
            k = u.nodeType === 9 ? u : u.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = it(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = k.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof a.is == "string" ? e = k.createElement(n, { is: a.is }) : (e = k.createElement(n), n === "select" && (k = e, a.multiple ? k.multiple = !0 : a.size && (k.size = a.size))) : e = k.createElementNS(e, n), e[wn] = t, e[Hs] = a, Bd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (k = ge(n, a), n) {
                case "dialog":
                  ct("cancel", e), ct("close", e), u = a;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ct("load", e), u = a;
                  break;
                case "video":
                case "audio":
                  for (u = 0; u < Vs.length; u++) ct(Vs[u], e);
                  u = a;
                  break;
                case "source":
                  ct("error", e), u = a;
                  break;
                case "img":
                case "image":
                case "link":
                  ct(
                    "error",
                    e
                  ), ct("load", e), u = a;
                  break;
                case "details":
                  ct("toggle", e), u = a;
                  break;
                case "input":
                  le(e, a), u = _e(e, a), ct("invalid", e);
                  break;
                case "option":
                  u = a;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!a.multiple }, u = te({}, a, { value: void 0 }), ct("invalid", e);
                  break;
                case "textarea":
                  Ye(e, a), u = Ie(e, a), ct("invalid", e);
                  break;
                default:
                  u = a;
              }
              fe(n, u), j = u;
              for (h in j) if (j.hasOwnProperty(h)) {
                var C = j[h];
                h === "style" ? P(e, C) : h === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && At(e, C)) : h === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && Vt(e, C) : typeof C == "number" && Vt(e, "" + C) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? C != null && h === "onScroll" && ct("scroll", e) : C != null && V(e, h, C, k));
              }
              switch (n) {
                case "input":
                  he(e), be(e, a, !1);
                  break;
                case "textarea":
                  he(e), It(e);
                  break;
                case "option":
                  a.value != null && e.setAttribute("value", "" + Me(a.value));
                  break;
                case "select":
                  e.multiple = !!a.multiple, h = a.value, h != null ? Ge(e, !!a.multiple, h, !1) : a.defaultValue != null && Ge(
                    e,
                    !!a.multiple,
                    a.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof u.onClick == "function" && (e.onclick = Yr);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a = !!a.autoFocus;
                  break e;
                case "img":
                  a = !0;
                  break e;
                default:
                  a = !1;
              }
            }
            a && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Bt(t), null;
      case 6:
        if (e && t.stateNode != null) Vd(e, t, e.memoizedProps, a);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(r(166));
          if (n = Ti(Js.current), Ti(Sn.current), ta(t)) {
            if (a = t.stateNode, n = t.memoizedProps, a[wn] = t, (h = a.nodeValue !== n) && (e = en, e !== null)) switch (e.tag) {
              case 3:
                Gr(a.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Gr(a.nodeValue, n, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else a = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(a), a[wn] = t, t.stateNode = a;
        }
        return Bt(t), null;
      case 13:
        if (dt(pt), a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ht && tn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Hc(), ns(), t.flags |= 98560, h = !1;
          else if (h = ta(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(r(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(r(317));
              h[wn] = t;
            } else ns(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Bt(t), h = !1;
          } else vn !== null && (bl(vn), vn = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (a = a !== null, a !== (e !== null && e.memoizedState !== null) && a && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (pt.current & 1) !== 0 ? Nt === 0 && (Nt = 3) : Pl())), t.updateQueue !== null && (t.flags |= 4), Bt(t), null);
      case 4:
        return as(), yl(e, t), e === null && Ks(t.stateNode.containerInfo), Bt(t), null;
      case 10:
        return Wo(t.type._context), Bt(t), null;
      case 17:
        return Yt(t.type) && Jr(), Bt(t), null;
      case 19:
        if (dt(pt), h = t.memoizedState, h === null) return Bt(t), null;
        if (a = (t.flags & 128) !== 0, k = h.rendering, k === null) if (a) tr(h, !1);
        else {
          if (Nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (k = oa(e), k !== null) {
              for (t.flags |= 128, tr(h, !1), a = k.updateQueue, a !== null && (t.updateQueue = a, t.flags |= 4), t.subtreeFlags = 0, a = n, n = t.child; n !== null; ) h = n, e = a, h.flags &= 14680066, k = h.alternate, k === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = k.childLanes, h.lanes = k.lanes, h.child = k.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = k.memoizedProps, h.memoizedState = k.memoizedState, h.updateQueue = k.updateQueue, h.type = k.type, e = k.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return lt(pt, pt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && mt() > cs && (t.flags |= 128, a = !0, tr(h, !1), t.lanes = 4194304);
        }
        else {
          if (!a) if (e = oa(k), e !== null) {
            if (t.flags |= 128, a = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), tr(h, !0), h.tail === null && h.tailMode === "hidden" && !k.alternate && !ht) return Bt(t), null;
          } else 2 * mt() - h.renderingStartTime > cs && n !== 1073741824 && (t.flags |= 128, a = !0, tr(h, !1), t.lanes = 4194304);
          h.isBackwards ? (k.sibling = t.child, t.child = k) : (n = h.last, n !== null ? n.sibling = k : t.child = k, h.last = k);
        }
        return h.tail !== null ? (t = h.tail, h.rendering = t, h.tail = t.sibling, h.renderingStartTime = mt(), t.sibling = null, n = pt.current, lt(pt, a ? n & 1 | 2 : n & 1), t) : (Bt(t), null);
      case 22:
      case 23:
        return Al(), a = t.memoizedState !== null, e !== null && e.memoizedState !== null !== a && (t.flags |= 8192), a && (t.mode & 1) !== 0 ? (nn & 1073741824) !== 0 && (Bt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Bt(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, t.tag));
  }
  function zp(e, t) {
    switch (Bo(t), t.tag) {
      case 1:
        return Yt(t.type) && Jr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return as(), dt(Gt), dt(Ft), qo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Xo(t), null;
      case 13:
        if (dt(pt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(r(340));
          ns();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return dt(pt), null;
      case 4:
        return as(), null;
      case 10:
        return Wo(t.type._context), null;
      case 22:
      case 23:
        return Al(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var va = !1, zt = !1, Vp = typeof WeakSet == "function" ? WeakSet : Set, we = null;
  function ls(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (a) {
      kt(e, t, a);
    }
    else n.current = null;
  }
  function gl(e, t, n) {
    try {
      n();
    } catch (a) {
      kt(e, t, a);
    }
  }
  var Kd = !1;
  function Kp(e, t) {
    if (Ao = $r, e = jc(), So(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var a = n.getSelection && n.getSelection();
        if (a && a.rangeCount !== 0) {
          n = a.anchorNode;
          var u = a.anchorOffset, h = a.focusNode;
          a = a.focusOffset;
          try {
            n.nodeType, h.nodeType;
          } catch {
            n = null;
            break e;
          }
          var k = 0, j = -1, C = -1, D = 0, Z = 0, ee = e, X = null;
          t: for (; ; ) {
            for (var ke; ee !== n || u !== 0 && ee.nodeType !== 3 || (j = k + u), ee !== h || a !== 0 && ee.nodeType !== 3 || (C = k + a), ee.nodeType === 3 && (k += ee.nodeValue.length), (ke = ee.firstChild) !== null; )
              X = ee, ee = ke;
            for (; ; ) {
              if (ee === e) break t;
              if (X === n && ++D === u && (j = k), X === h && ++Z === a && (C = k), (ke = ee.nextSibling) !== null) break;
              ee = X, X = ee.parentNode;
            }
            ee = ke;
          }
          n = j === -1 || C === -1 ? null : { start: j, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Po = { focusedElem: e, selectionRange: n }, $r = !1, we = t; we !== null; ) if (t = we, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, we = e;
    else for (; we !== null; ) {
      t = we;
      try {
        var Se = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Se !== null) {
              var Ne = Se.memoizedProps, gt = Se.memoizedState, R = t.stateNode, _ = R.getSnapshotBeforeUpdate(t.elementType === t.type ? Ne : kn(t.type, Ne), gt);
              R.__reactInternalSnapshotBeforeUpdate = _;
            }
            break;
          case 3:
            var O = t.stateNode.containerInfo;
            O.nodeType === 1 ? O.textContent = "" : O.nodeType === 9 && O.documentElement && O.removeChild(O.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(r(163));
        }
      } catch (ie) {
        kt(t, t.return, ie);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, we = e;
        break;
      }
      we = t.return;
    }
    return Se = Kd, Kd = !1, Se;
  }
  function nr(e, t, n) {
    var a = t.updateQueue;
    if (a = a !== null ? a.lastEffect : null, a !== null) {
      var u = a = a.next;
      do {
        if ((u.tag & e) === e) {
          var h = u.destroy;
          u.destroy = void 0, h !== void 0 && gl(t, n, h);
        }
        u = u.next;
      } while (u !== a);
    }
  }
  function ka(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var a = n.create;
          n.destroy = a();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function xl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Ud(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Ud(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[wn], delete t[Hs], delete t[$o], delete t[Np], delete t[Cp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Hd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Wd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Hd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function jl(e, t, n) {
    var a = e.tag;
    if (a === 5 || a === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Yr));
    else if (a !== 4 && (e = e.child, e !== null)) for (jl(e, t, n), e = e.sibling; e !== null; ) jl(e, t, n), e = e.sibling;
  }
  function wl(e, t, n) {
    var a = e.tag;
    if (a === 5 || a === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (a !== 4 && (e = e.child, e !== null)) for (wl(e, t, n), e = e.sibling; e !== null; ) wl(e, t, n), e = e.sibling;
  }
  var Lt = null, yn = !1;
  function si(e, t, n) {
    for (n = n.child; n !== null; ) Gd(e, t, n), n = n.sibling;
  }
  function Gd(e, t, n) {
    if (Ct && typeof Ct.onCommitFiberUnmount == "function") try {
      Ct.onCommitFiberUnmount(at, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        zt || ls(n, t);
      case 6:
        var a = Lt, u = yn;
        Lt = null, si(e, t, n), Lt = a, yn = u, Lt !== null && (yn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Lt.removeChild(n.stateNode));
        break;
      case 18:
        Lt !== null && (yn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? Oo(e.parentNode, n) : e.nodeType === 1 && Oo(e, n), Ls(e)) : Oo(Lt, n.stateNode));
        break;
      case 4:
        a = Lt, u = yn, Lt = n.stateNode.containerInfo, yn = !0, si(e, t, n), Lt = a, yn = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!zt && (a = n.updateQueue, a !== null && (a = a.lastEffect, a !== null))) {
          u = a = a.next;
          do {
            var h = u, k = h.destroy;
            h = h.tag, k !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && gl(n, t, k), u = u.next;
          } while (u !== a);
        }
        si(e, t, n);
        break;
      case 1:
        if (!zt && (ls(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function")) try {
          a.props = n.memoizedProps, a.state = n.memoizedState, a.componentWillUnmount();
        } catch (j) {
          kt(n, t, j);
        }
        si(e, t, n);
        break;
      case 21:
        si(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (zt = (a = zt) || n.memoizedState !== null, si(e, t, n), zt = a) : si(e, t, n);
        break;
      default:
        si(e, t, n);
    }
  }
  function Yd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Vp()), t.forEach(function(a) {
        var u = Zp.bind(null, e, a);
        n.has(a) || (n.add(a), a.then(u, u));
      });
    }
  }
  function gn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var a = 0; a < n.length; a++) {
      var u = n[a];
      try {
        var h = e, k = t, j = k;
        e: for (; j !== null; ) {
          switch (j.tag) {
            case 5:
              Lt = j.stateNode, yn = !1;
              break e;
            case 3:
              Lt = j.stateNode.containerInfo, yn = !0;
              break e;
            case 4:
              Lt = j.stateNode.containerInfo, yn = !0;
              break e;
          }
          j = j.return;
        }
        if (Lt === null) throw Error(r(160));
        Gd(h, k, u), Lt = null, yn = !1;
        var C = u.alternate;
        C !== null && (C.return = null), u.return = null;
      } catch (D) {
        kt(u, t, D);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Qd(t, e), t = t.sibling;
  }
  function Qd(e, t) {
    var n = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (gn(t, e), Nn(e), a & 4) {
          try {
            nr(3, e, e.return), ka(3, e);
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
          try {
            nr(5, e, e.return);
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 1:
        gn(t, e), Nn(e), a & 512 && n !== null && ls(n, n.return);
        break;
      case 5:
        if (gn(t, e), Nn(e), a & 512 && n !== null && ls(n, n.return), e.flags & 32) {
          var u = e.stateNode;
          try {
            Vt(u, "");
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        if (a & 4 && (u = e.stateNode, u != null)) {
          var h = e.memoizedProps, k = n !== null ? n.memoizedProps : h, j = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            j === "input" && h.type === "radio" && h.name != null && ye(u, h), ge(j, k);
            var D = ge(j, h);
            for (k = 0; k < C.length; k += 2) {
              var Z = C[k], ee = C[k + 1];
              Z === "style" ? P(u, ee) : Z === "dangerouslySetInnerHTML" ? At(u, ee) : Z === "children" ? Vt(u, ee) : V(u, Z, ee, D);
            }
            switch (j) {
              case "input":
                je(u, h);
                break;
              case "textarea":
                ot(u, h);
                break;
              case "select":
                var X = u._wrapperState.wasMultiple;
                u._wrapperState.wasMultiple = !!h.multiple;
                var ke = h.value;
                ke != null ? Ge(u, !!h.multiple, ke, !1) : X !== !!h.multiple && (h.defaultValue != null ? Ge(
                  u,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Ge(u, !!h.multiple, h.multiple ? [] : "", !1));
            }
            u[Hs] = h;
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 6:
        if (gn(t, e), Nn(e), a & 4) {
          if (e.stateNode === null) throw Error(r(162));
          u = e.stateNode, h = e.memoizedProps;
          try {
            u.nodeValue = h;
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 3:
        if (gn(t, e), Nn(e), a & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Ls(t.containerInfo);
        } catch (Ne) {
          kt(e, e.return, Ne);
        }
        break;
      case 4:
        gn(t, e), Nn(e);
        break;
      case 13:
        gn(t, e), Nn(e), u = e.child, u.flags & 8192 && (h = u.memoizedState !== null, u.stateNode.isHidden = h, !h || u.alternate !== null && u.alternate.memoizedState !== null || (Nl = mt())), a & 4 && Yd(e);
        break;
      case 22:
        if (Z = n !== null && n.memoizedState !== null, e.mode & 1 ? (zt = (D = zt) || Z, gn(t, e), zt = D) : gn(t, e), Nn(e), a & 8192) {
          if (D = e.memoizedState !== null, (e.stateNode.isHidden = D) && !Z && (e.mode & 1) !== 0) for (we = e, Z = e.child; Z !== null; ) {
            for (ee = we = Z; we !== null; ) {
              switch (X = we, ke = X.child, X.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  nr(4, X, X.return);
                  break;
                case 1:
                  ls(X, X.return);
                  var Se = X.stateNode;
                  if (typeof Se.componentWillUnmount == "function") {
                    a = X, n = X.return;
                    try {
                      t = a, Se.props = t.memoizedProps, Se.state = t.memoizedState, Se.componentWillUnmount();
                    } catch (Ne) {
                      kt(a, n, Ne);
                    }
                  }
                  break;
                case 5:
                  ls(X, X.return);
                  break;
                case 22:
                  if (X.memoizedState !== null) {
                    Zd(ee);
                    continue;
                  }
              }
              ke !== null ? (ke.return = X, we = ke) : Zd(ee);
            }
            Z = Z.sibling;
          }
          e: for (Z = null, ee = e; ; ) {
            if (ee.tag === 5) {
              if (Z === null) {
                Z = ee;
                try {
                  u = ee.stateNode, D ? (h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (j = ee.stateNode, C = ee.memoizedProps.style, k = C != null && C.hasOwnProperty("display") ? C.display : null, j.style.display = Qe("display", k));
                } catch (Ne) {
                  kt(e, e.return, Ne);
                }
              }
            } else if (ee.tag === 6) {
              if (Z === null) try {
                ee.stateNode.nodeValue = D ? "" : ee.memoizedProps;
              } catch (Ne) {
                kt(e, e.return, Ne);
              }
            } else if ((ee.tag !== 22 && ee.tag !== 23 || ee.memoizedState === null || ee === e) && ee.child !== null) {
              ee.child.return = ee, ee = ee.child;
              continue;
            }
            if (ee === e) break e;
            for (; ee.sibling === null; ) {
              if (ee.return === null || ee.return === e) break e;
              Z === ee && (Z = null), ee = ee.return;
            }
            Z === ee && (Z = null), ee.sibling.return = ee.return, ee = ee.sibling;
          }
        }
        break;
      case 19:
        gn(t, e), Nn(e), a & 4 && Yd(e);
        break;
      case 21:
        break;
      default:
        gn(
          t,
          e
        ), Nn(e);
    }
  }
  function Nn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Hd(n)) {
              var a = n;
              break e;
            }
            n = n.return;
          }
          throw Error(r(160));
        }
        switch (a.tag) {
          case 5:
            var u = a.stateNode;
            a.flags & 32 && (Vt(u, ""), a.flags &= -33);
            var h = Wd(e);
            wl(e, h, u);
            break;
          case 3:
          case 4:
            var k = a.stateNode.containerInfo, j = Wd(e);
            jl(e, j, k);
            break;
          default:
            throw Error(r(161));
        }
      } catch (C) {
        kt(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Up(e, t, n) {
    we = e, Jd(e);
  }
  function Jd(e, t, n) {
    for (var a = (e.mode & 1) !== 0; we !== null; ) {
      var u = we, h = u.child;
      if (u.tag === 22 && a) {
        var k = u.memoizedState !== null || va;
        if (!k) {
          var j = u.alternate, C = j !== null && j.memoizedState !== null || zt;
          j = va;
          var D = zt;
          if (va = k, (zt = C) && !D) for (we = u; we !== null; ) k = we, C = k.child, k.tag === 22 && k.memoizedState !== null ? qd(u) : C !== null ? (C.return = k, we = C) : qd(u);
          for (; h !== null; ) we = h, Jd(h), h = h.sibling;
          we = u, va = j, zt = D;
        }
        Xd(e);
      } else (u.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = u, we = h) : Xd(e);
    }
  }
  function Xd(e) {
    for (; we !== null; ) {
      var t = we;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              zt || ka(5, t);
              break;
            case 1:
              var a = t.stateNode;
              if (t.flags & 4 && !zt) if (n === null) a.componentDidMount();
              else {
                var u = t.elementType === t.type ? n.memoizedProps : kn(t.type, n.memoizedProps);
                a.componentDidUpdate(u, n.memoizedState, a.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Zc(t, h, a);
              break;
            case 3:
              var k = t.updateQueue;
              if (k !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Zc(t, k, n);
              }
              break;
            case 5:
              var j = t.stateNode;
              if (n === null && t.flags & 4) {
                n = j;
                var C = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    C.autoFocus && n.focus();
                    break;
                  case "img":
                    C.src && (n.src = C.src);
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
                var D = t.alternate;
                if (D !== null) {
                  var Z = D.memoizedState;
                  if (Z !== null) {
                    var ee = Z.dehydrated;
                    ee !== null && Ls(ee);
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
              throw Error(r(163));
          }
          zt || t.flags & 512 && xl(t);
        } catch (X) {
          kt(t, t.return, X);
        }
      }
      if (t === e) {
        we = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, we = n;
        break;
      }
      we = t.return;
    }
  }
  function Zd(e) {
    for (; we !== null; ) {
      var t = we;
      if (t === e) {
        we = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, we = n;
        break;
      }
      we = t.return;
    }
  }
  function qd(e) {
    for (; we !== null; ) {
      var t = we;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ka(4, t);
            } catch (C) {
              kt(t, n, C);
            }
            break;
          case 1:
            var a = t.stateNode;
            if (typeof a.componentDidMount == "function") {
              var u = t.return;
              try {
                a.componentDidMount();
              } catch (C) {
                kt(t, u, C);
              }
            }
            var h = t.return;
            try {
              xl(t);
            } catch (C) {
              kt(t, h, C);
            }
            break;
          case 5:
            var k = t.return;
            try {
              xl(t);
            } catch (C) {
              kt(t, k, C);
            }
        }
      } catch (C) {
        kt(t, t.return, C);
      }
      if (t === e) {
        we = null;
        break;
      }
      var j = t.sibling;
      if (j !== null) {
        j.return = t.return, we = j;
        break;
      }
      we = t.return;
    }
  }
  var Hp = Math.ceil, ya = B.ReactCurrentDispatcher, Sl = B.ReactCurrentOwner, dn = B.ReactCurrentBatchConfig, Xe = 0, Mt = null, wt = null, Ot = 0, nn = 0, us = qn(0), Nt = 0, ir = null, bi = 0, ga = 0, El = 0, sr = null, Jt = null, Nl = 0, cs = 1 / 0, In = null, xa = !1, Cl = null, ri = null, ja = !1, ai = null, wa = 0, rr = 0, Tl = null, Sa = -1, Ea = 0;
  function Ut() {
    return (Xe & 6) !== 0 ? mt() : Sa !== -1 ? Sa : Sa = mt();
  }
  function oi(e) {
    return (e.mode & 1) === 0 ? 1 : (Xe & 2) !== 0 && Ot !== 0 ? Ot & -Ot : Mp.transition !== null ? (Ea === 0 && (Ea = Wu()), Ea) : (e = nt, e !== 0 || (e = window.event, e = e === void 0 ? 16 : tc(e.type)), e);
  }
  function xn(e, t, n, a) {
    if (50 < rr) throw rr = 0, Tl = null, Error(r(185));
    bs(e, n, a), ((Xe & 2) === 0 || e !== Mt) && (e === Mt && ((Xe & 2) === 0 && (ga |= n), Nt === 4 && li(e, Ot)), Xt(e, a), n === 1 && Xe === 0 && (t.mode & 1) === 0 && (cs = mt() + 500, Zr && ti()));
  }
  function Xt(e, t) {
    var n = e.callbackNode;
    Mm(e, t);
    var a = Rr(e, e === Mt ? Ot : 0);
    if (a === 0) n !== null && br(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = a & -a, e.callbackPriority !== t) {
      if (n != null && br(n), t === 1) e.tag === 0 ? Tp(th.bind(null, e)) : Bc(th.bind(null, e)), Sp(function() {
        (Xe & 6) === 0 && ti();
      }), n = null;
      else {
        switch (Gu(a)) {
          case 1:
            n = jn;
            break;
          case 4:
            n = L;
            break;
          case 16:
            n = ve;
            break;
          case 536870912:
            n = St;
            break;
          default:
            n = ve;
        }
        n = uh(n, eh.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function eh(e, t) {
    if (Sa = -1, Ea = 0, (Xe & 6) !== 0) throw Error(r(327));
    var n = e.callbackNode;
    if (ds() && e.callbackNode !== n) return null;
    var a = Rr(e, e === Mt ? Ot : 0);
    if (a === 0) return null;
    if ((a & 30) !== 0 || (a & e.expiredLanes) !== 0 || t) t = Na(e, a);
    else {
      t = a;
      var u = Xe;
      Xe |= 2;
      var h = ih();
      (Mt !== e || Ot !== t) && (In = null, cs = mt() + 500, Ai(e, t));
      do
        try {
          Yp();
          break;
        } catch (j) {
          nh(e, j);
        }
      while (!0);
      Ho(), ya.current = h, Xe = u, wt !== null ? t = 0 : (Mt = null, Ot = 0, t = Nt);
    }
    if (t !== 0) {
      if (t === 2 && (u = ao(e), u !== 0 && (a = u, t = Ml(e, u))), t === 1) throw n = ir, Ai(e, 0), li(e, a), Xt(e, mt()), n;
      if (t === 6) li(e, a);
      else {
        if (u = e.current.alternate, (a & 30) === 0 && !Wp(u) && (t = Na(e, a), t === 2 && (h = ao(e), h !== 0 && (a = h, t = Ml(e, h))), t === 1)) throw n = ir, Ai(e, 0), li(e, a), Xt(e, mt()), n;
        switch (e.finishedWork = u, e.finishedLanes = a, t) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            Pi(e, Jt, In);
            break;
          case 3:
            if (li(e, a), (a & 130023424) === a && (t = Nl + 500 - mt(), 10 < t)) {
              if (Rr(e, 0) !== 0) break;
              if (u = e.suspendedLanes, (u & a) !== a) {
                Ut(), e.pingedLanes |= e.suspendedLanes & u;
                break;
              }
              e.timeoutHandle = Lo(Pi.bind(null, e, Jt, In), t);
              break;
            }
            Pi(e, Jt, In);
            break;
          case 4:
            if (li(e, a), (a & 4194240) === a) break;
            for (t = e.eventTimes, u = -1; 0 < a; ) {
              var k = 31 - jt(a);
              h = 1 << k, k = t[k], k > u && (u = k), a &= ~h;
            }
            if (a = u, a = mt() - a, a = (120 > a ? 120 : 480 > a ? 480 : 1080 > a ? 1080 : 1920 > a ? 1920 : 3e3 > a ? 3e3 : 4320 > a ? 4320 : 1960 * Hp(a / 1960)) - a, 10 < a) {
              e.timeoutHandle = Lo(Pi.bind(null, e, Jt, In), a);
              break;
            }
            Pi(e, Jt, In);
            break;
          case 5:
            Pi(e, Jt, In);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Xt(e, mt()), e.callbackNode === n ? eh.bind(null, e) : null;
  }
  function Ml(e, t) {
    var n = sr;
    return e.current.memoizedState.isDehydrated && (Ai(e, t).flags |= 256), e = Na(e, t), e !== 2 && (t = Jt, Jt = n, t !== null && bl(t)), e;
  }
  function bl(e) {
    Jt === null ? Jt = e : Jt.push.apply(Jt, e);
  }
  function Wp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var a = 0; a < n.length; a++) {
          var u = n[a], h = u.getSnapshot;
          u = u.value;
          try {
            if (!pn(h(), u)) return !1;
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
  function li(e, t) {
    for (t &= ~El, t &= ~ga, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - jt(t), a = 1 << n;
      e[n] = -1, t &= ~a;
    }
  }
  function th(e) {
    if ((Xe & 6) !== 0) throw Error(r(327));
    ds();
    var t = Rr(e, 0);
    if ((t & 1) === 0) return Xt(e, mt()), null;
    var n = Na(e, t);
    if (e.tag !== 0 && n === 2) {
      var a = ao(e);
      a !== 0 && (t = a, n = Ml(e, a));
    }
    if (n === 1) throw n = ir, Ai(e, 0), li(e, t), Xt(e, mt()), n;
    if (n === 6) throw Error(r(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Pi(e, Jt, In), Xt(e, mt()), null;
  }
  function _l(e, t) {
    var n = Xe;
    Xe |= 1;
    try {
      return e(t);
    } finally {
      Xe = n, Xe === 0 && (cs = mt() + 500, Zr && ti());
    }
  }
  function _i(e) {
    ai !== null && ai.tag === 0 && (Xe & 6) === 0 && ds();
    var t = Xe;
    Xe |= 1;
    var n = dn.transition, a = nt;
    try {
      if (dn.transition = null, nt = 1, e) return e();
    } finally {
      nt = a, dn.transition = n, Xe = t, (Xe & 6) === 0 && ti();
    }
  }
  function Al() {
    nn = us.current, dt(us);
  }
  function Ai(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, wp(n)), wt !== null) for (n = wt.return; n !== null; ) {
      var a = n;
      switch (Bo(a), a.tag) {
        case 1:
          a = a.type.childContextTypes, a != null && Jr();
          break;
        case 3:
          as(), dt(Gt), dt(Ft), qo();
          break;
        case 5:
          Xo(a);
          break;
        case 4:
          as();
          break;
        case 13:
          dt(pt);
          break;
        case 19:
          dt(pt);
          break;
        case 10:
          Wo(a.type._context);
          break;
        case 22:
        case 23:
          Al();
      }
      n = n.return;
    }
    if (Mt = e, wt = e = ui(e.current, null), Ot = nn = t, Nt = 0, ir = null, El = ga = bi = 0, Jt = sr = null, Ci !== null) {
      for (t = 0; t < Ci.length; t++) if (n = Ci[t], a = n.interleaved, a !== null) {
        n.interleaved = null;
        var u = a.next, h = n.pending;
        if (h !== null) {
          var k = h.next;
          h.next = u, a.next = k;
        }
        n.pending = a;
      }
      Ci = null;
    }
    return e;
  }
  function nh(e, t) {
    do {
      var n = wt;
      try {
        if (Ho(), la.current = ha, ua) {
          for (var a = vt.memoizedState; a !== null; ) {
            var u = a.queue;
            u !== null && (u.pending = null), a = a.next;
          }
          ua = !1;
        }
        if (Mi = 0, Tt = Et = vt = null, Xs = !1, Zs = 0, Sl.current = null, n === null || n.return === null) {
          Nt = 1, ir = t, wt = null;
          break;
        }
        e: {
          var h = e, k = n.return, j = n, C = t;
          if (t = Ot, j.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var D = C, Z = j, ee = Z.tag;
            if ((Z.mode & 1) === 0 && (ee === 0 || ee === 11 || ee === 15)) {
              var X = Z.alternate;
              X ? (Z.updateQueue = X.updateQueue, Z.memoizedState = X.memoizedState, Z.lanes = X.lanes) : (Z.updateQueue = null, Z.memoizedState = null);
            }
            var ke = Td(k);
            if (ke !== null) {
              ke.flags &= -257, Md(ke, k, j, h, t), ke.mode & 1 && Cd(h, D, t), t = ke, C = D;
              var Se = t.updateQueue;
              if (Se === null) {
                var Ne = /* @__PURE__ */ new Set();
                Ne.add(C), t.updateQueue = Ne;
              } else Se.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                Cd(h, D, t), Pl();
                break e;
              }
              C = Error(r(426));
            }
          } else if (ht && j.mode & 1) {
            var gt = Td(k);
            if (gt !== null) {
              (gt.flags & 65536) === 0 && (gt.flags |= 256), Md(gt, k, j, h, t), Ko(os(C, j));
              break e;
            }
          }
          h = C = os(C, j), Nt !== 4 && (Nt = 2), sr === null ? sr = [h] : sr.push(h), h = k;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var R = Ed(h, C, t);
                Xc(h, R);
                break e;
              case 1:
                j = C;
                var _ = h.type, O = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof _.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (ri === null || !ri.has(O)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var ie = Nd(h, j, t);
                  Xc(h, ie);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        rh(n);
      } catch (Ce) {
        t = Ce, wt === n && n !== null && (wt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ih() {
    var e = ya.current;
    return ya.current = ha, e === null ? ha : e;
  }
  function Pl() {
    (Nt === 0 || Nt === 3 || Nt === 2) && (Nt = 4), Mt === null || (bi & 268435455) === 0 && (ga & 268435455) === 0 || li(Mt, Ot);
  }
  function Na(e, t) {
    var n = Xe;
    Xe |= 2;
    var a = ih();
    (Mt !== e || Ot !== t) && (In = null, Ai(e, t));
    do
      try {
        Gp();
        break;
      } catch (u) {
        nh(e, u);
      }
    while (!0);
    if (Ho(), Xe = n, ya.current = a, wt !== null) throw Error(r(261));
    return Mt = null, Ot = 0, Nt;
  }
  function Gp() {
    for (; wt !== null; ) sh(wt);
  }
  function Yp() {
    for (; wt !== null && !_r(); ) sh(wt);
  }
  function sh(e) {
    var t = lh(e.alternate, e, nn);
    e.memoizedProps = e.pendingProps, t === null ? rh(e) : wt = t, Sl.current = null;
  }
  function rh(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Bp(n, t, nn), n !== null) {
          wt = n;
          return;
        }
      } else {
        if (n = zp(n, t), n !== null) {
          n.flags &= 32767, wt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Nt = 6, wt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        wt = t;
        return;
      }
      wt = t = e;
    } while (t !== null);
    Nt === 0 && (Nt = 5);
  }
  function Pi(e, t, n) {
    var a = nt, u = dn.transition;
    try {
      dn.transition = null, nt = 1, Qp(e, t, n, a);
    } finally {
      dn.transition = u, nt = a;
    }
    return null;
  }
  function Qp(e, t, n, a) {
    do
      ds();
    while (ai !== null);
    if ((Xe & 6) !== 0) throw Error(r(327));
    n = e.finishedWork;
    var u = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(r(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = n.lanes | n.childLanes;
    if (bm(e, h), e === Mt && (wt = Mt = null, Ot = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ja || (ja = !0, uh(ve, function() {
      return ds(), null;
    })), h = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || h) {
      h = dn.transition, dn.transition = null;
      var k = nt;
      nt = 1;
      var j = Xe;
      Xe |= 4, Sl.current = null, Kp(e, n), Qd(n, e), pp(Po), $r = !!Ao, Po = Ao = null, e.current = n, Up(n), ro(), Xe = j, nt = k, dn.transition = h;
    } else e.current = n;
    if (ja && (ja = !1, ai = e, wa = u), h = e.pendingLanes, h === 0 && (ri = null), Hn(n.stateNode), Xt(e, mt()), t !== null) for (a = e.onRecoverableError, n = 0; n < t.length; n++) u = t[n], a(u.value, { componentStack: u.stack, digest: u.digest });
    if (xa) throw xa = !1, e = Cl, Cl = null, e;
    return (wa & 1) !== 0 && e.tag !== 0 && ds(), h = e.pendingLanes, (h & 1) !== 0 ? e === Tl ? rr++ : (rr = 0, Tl = e) : rr = 0, ti(), null;
  }
  function ds() {
    if (ai !== null) {
      var e = Gu(wa), t = dn.transition, n = nt;
      try {
        if (dn.transition = null, nt = 16 > e ? 16 : e, ai === null) var a = !1;
        else {
          if (e = ai, ai = null, wa = 0, (Xe & 6) !== 0) throw Error(r(331));
          var u = Xe;
          for (Xe |= 4, we = e.current; we !== null; ) {
            var h = we, k = h.child;
            if ((we.flags & 16) !== 0) {
              var j = h.deletions;
              if (j !== null) {
                for (var C = 0; C < j.length; C++) {
                  var D = j[C];
                  for (we = D; we !== null; ) {
                    var Z = we;
                    switch (Z.tag) {
                      case 0:
                      case 11:
                      case 15:
                        nr(8, Z, h);
                    }
                    var ee = Z.child;
                    if (ee !== null) ee.return = Z, we = ee;
                    else for (; we !== null; ) {
                      Z = we;
                      var X = Z.sibling, ke = Z.return;
                      if (Ud(Z), Z === D) {
                        we = null;
                        break;
                      }
                      if (X !== null) {
                        X.return = ke, we = X;
                        break;
                      }
                      we = ke;
                    }
                  }
                }
                var Se = h.alternate;
                if (Se !== null) {
                  var Ne = Se.child;
                  if (Ne !== null) {
                    Se.child = null;
                    do {
                      var gt = Ne.sibling;
                      Ne.sibling = null, Ne = gt;
                    } while (Ne !== null);
                  }
                }
                we = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && k !== null) k.return = h, we = k;
            else e: for (; we !== null; ) {
              if (h = we, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  nr(9, h, h.return);
              }
              var R = h.sibling;
              if (R !== null) {
                R.return = h.return, we = R;
                break e;
              }
              we = h.return;
            }
          }
          var _ = e.current;
          for (we = _; we !== null; ) {
            k = we;
            var O = k.child;
            if ((k.subtreeFlags & 2064) !== 0 && O !== null) O.return = k, we = O;
            else e: for (k = _; we !== null; ) {
              if (j = we, (j.flags & 2048) !== 0) try {
                switch (j.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ka(9, j);
                }
              } catch (Ce) {
                kt(j, j.return, Ce);
              }
              if (j === k) {
                we = null;
                break e;
              }
              var ie = j.sibling;
              if (ie !== null) {
                ie.return = j.return, we = ie;
                break e;
              }
              we = j.return;
            }
          }
          if (Xe = u, ti(), Ct && typeof Ct.onPostCommitFiberRoot == "function") try {
            Ct.onPostCommitFiberRoot(at, e);
          } catch {
          }
          a = !0;
        }
        return a;
      } finally {
        nt = n, dn.transition = t;
      }
    }
    return !1;
  }
  function ah(e, t, n) {
    t = os(n, t), t = Ed(e, t, 1), e = ii(e, t, 1), t = Ut(), e !== null && (bs(e, 1, t), Xt(e, t));
  }
  function kt(e, t, n) {
    if (e.tag === 3) ah(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        ah(t, e, n);
        break;
      } else if (t.tag === 1) {
        var a = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ri === null || !ri.has(a))) {
          e = os(n, e), e = Nd(t, e, 1), t = ii(t, e, 1), e = Ut(), t !== null && (bs(t, 1, e), Xt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Jp(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), t = Ut(), e.pingedLanes |= e.suspendedLanes & n, Mt === e && (Ot & n) === n && (Nt === 4 || Nt === 3 && (Ot & 130023424) === Ot && 500 > mt() - Nl ? Ai(e, 0) : El |= n), Xt(e, t);
  }
  function oh(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Pr, Pr <<= 1, (Pr & 130023424) === 0 && (Pr = 4194304)));
    var n = Ut();
    e = Ln(e, t), e !== null && (bs(e, t, n), Xt(e, n));
  }
  function Xp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), oh(e, n);
  }
  function Zp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var a = e.stateNode, u = e.memoizedState;
        u !== null && (n = u.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), oh(e, n);
  }
  var lh;
  lh = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Gt.current) Qt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Qt = !1, Dp(e, t, n);
      Qt = (e.flags & 131072) !== 0;
    }
    else Qt = !1, ht && (t.flags & 1048576) !== 0 && zc(t, ea, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var a = t.type;
        pa(e, t), e = t.pendingProps;
        var u = qi(t, Ft.current);
        rs(t, n), u = nl(null, t, a, e, u, n);
        var h = il();
        return t.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Yt(a) ? (h = !0, Xr(t)) : h = !1, t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, Qo(t), u.updater = fa, t.stateNode = u, u._reactInternals = t, ul(t, a, e, n), t = fl(null, t, a, !0, h, n)) : (t.tag = 0, ht && h && Do(t), Kt(null, t, u, n), t = t.child), t;
      case 16:
        a = t.elementType;
        e: {
          switch (pa(e, t), e = t.pendingProps, u = a._init, a = u(a._payload), t.type = a, u = t.tag = ev(a), e = kn(a, e), u) {
            case 0:
              t = hl(null, t, a, e, n);
              break e;
            case 1:
              t = Ld(null, t, a, e, n);
              break e;
            case 11:
              t = bd(null, t, a, e, n);
              break e;
            case 14:
              t = _d(null, t, a, kn(a.type, e), n);
              break e;
          }
          throw Error(r(
            306,
            a,
            ""
          ));
        }
        return t;
      case 0:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), hl(e, t, a, u, n);
      case 1:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), Ld(e, t, a, u, n);
      case 3:
        e: {
          if (Od(t), e === null) throw Error(r(387));
          a = t.pendingProps, h = t.memoizedState, u = h.element, Jc(e, t), aa(t, a, null, n);
          var k = t.memoizedState;
          if (a = k.element, h.isDehydrated) if (h = { element: a, isDehydrated: !1, cache: k.cache, pendingSuspenseBoundaries: k.pendingSuspenseBoundaries, transitions: k.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            u = os(Error(r(423)), t), t = $d(e, t, a, n, u);
            break e;
          } else if (a !== u) {
            u = os(Error(r(424)), t), t = $d(e, t, a, n, u);
            break e;
          } else for (tn = Zn(t.stateNode.containerInfo.firstChild), en = t, ht = !0, vn = null, n = Yc(t, null, a, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (ns(), a === u) {
              t = $n(e, t, n);
              break e;
            }
            Kt(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return qc(t), e === null && Vo(t), a = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, k = u.children, Ro(a, u) ? k = null : h !== null && Ro(a, h) && (t.flags |= 32), Rd(e, t), Kt(e, t, k, n), t.child;
      case 6:
        return e === null && Vo(t), null;
      case 13:
        return Id(e, t, n);
      case 4:
        return Jo(t, t.stateNode.containerInfo), a = t.pendingProps, e === null ? t.child = is(t, null, a, n) : Kt(e, t, a, n), t.child;
      case 11:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), bd(e, t, a, u, n);
      case 7:
        return Kt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Kt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Kt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (a = t.type._context, u = t.pendingProps, h = t.memoizedProps, k = u.value, lt(ia, a._currentValue), a._currentValue = k, h !== null) if (pn(h.value, k)) {
            if (h.children === u.children && !Gt.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var j = h.dependencies;
            if (j !== null) {
              k = h.child;
              for (var C = j.firstContext; C !== null; ) {
                if (C.context === a) {
                  if (h.tag === 1) {
                    C = On(-1, n & -n), C.tag = 2;
                    var D = h.updateQueue;
                    if (D !== null) {
                      D = D.shared;
                      var Z = D.pending;
                      Z === null ? C.next = C : (C.next = Z.next, Z.next = C), D.pending = C;
                    }
                  }
                  h.lanes |= n, C = h.alternate, C !== null && (C.lanes |= n), Go(
                    h.return,
                    n,
                    t
                  ), j.lanes |= n;
                  break;
                }
                C = C.next;
              }
            } else if (h.tag === 10) k = h.type === t.type ? null : h.child;
            else if (h.tag === 18) {
              if (k = h.return, k === null) throw Error(r(341));
              k.lanes |= n, j = k.alternate, j !== null && (j.lanes |= n), Go(k, n, t), k = h.sibling;
            } else k = h.child;
            if (k !== null) k.return = h;
            else for (k = h; k !== null; ) {
              if (k === t) {
                k = null;
                break;
              }
              if (h = k.sibling, h !== null) {
                h.return = k.return, k = h;
                break;
              }
              k = k.return;
            }
            h = k;
          }
          Kt(e, t, u.children, n), t = t.child;
        }
        return t;
      case 9:
        return u = t.type, a = t.pendingProps.children, rs(t, n), u = un(u), a = a(u), t.flags |= 1, Kt(e, t, a, n), t.child;
      case 14:
        return a = t.type, u = kn(a, t.pendingProps), u = kn(a.type, u), _d(e, t, a, u, n);
      case 15:
        return Ad(e, t, t.type, t.pendingProps, n);
      case 17:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), pa(e, t), t.tag = 1, Yt(a) ? (e = !0, Xr(t)) : e = !1, rs(t, n), wd(t, a, u), ul(t, a, u, n), fl(null, t, a, !0, e, n);
      case 19:
        return Dd(e, t, n);
      case 22:
        return Pd(e, t, n);
    }
    throw Error(r(156, t.tag));
  };
  function uh(e, t) {
    return Rt(e, t);
  }
  function qp(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function hn(e, t, n, a) {
    return new qp(e, t, n, a);
  }
  function Rl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ev(e) {
    if (typeof e == "function") return Rl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === K) return 11;
      if (e === W) return 14;
    }
    return 2;
  }
  function ui(e, t) {
    var n = e.alternate;
    return n === null ? (n = hn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ca(e, t, n, a, u, h) {
    var k = 2;
    if (a = e, typeof e == "function") Rl(e) && (k = 1);
    else if (typeof e == "string") k = 5;
    else e: switch (e) {
      case F:
        return Ri(n.children, u, h, t);
      case A:
        k = 8, u |= 8;
        break;
      case U:
        return e = hn(12, n, t, u | 2), e.elementType = U, e.lanes = h, e;
      case H:
        return e = hn(13, n, t, u), e.elementType = H, e.lanes = h, e;
      case se:
        return e = hn(19, n, t, u), e.elementType = se, e.lanes = h, e;
      case de:
        return Ta(n, u, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case q:
            k = 10;
            break e;
          case oe:
            k = 9;
            break e;
          case K:
            k = 11;
            break e;
          case W:
            k = 14;
            break e;
          case re:
            k = 16, a = null;
            break e;
        }
        throw Error(r(130, e == null ? e : typeof e, ""));
    }
    return t = hn(k, n, t, u), t.elementType = e, t.type = a, t.lanes = h, t;
  }
  function Ri(e, t, n, a) {
    return e = hn(7, e, a, t), e.lanes = n, e;
  }
  function Ta(e, t, n, a) {
    return e = hn(22, e, a, t), e.elementType = de, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ll(e, t, n) {
    return e = hn(6, e, null, t), e.lanes = n, e;
  }
  function Ol(e, t, n) {
    return t = hn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function tv(e, t, n, a, u) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = oo(0), this.expirationTimes = oo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = oo(0), this.identifierPrefix = a, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null;
  }
  function $l(e, t, n, a, u, h, k, j, C) {
    return e = new tv(e, t, n, j, C), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = hn(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: a, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Qo(h), e;
  }
  function nv(e, t, n) {
    var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: J, key: a == null ? null : "" + a, children: e, containerInfo: t, implementation: n };
  }
  function ch(e) {
    if (!e) return ei;
    e = e._reactInternals;
    e: {
      if (bn(e) !== e || e.tag !== 1) throw Error(r(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Yt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(r(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Yt(n)) return Fc(e, n, t);
    }
    return t;
  }
  function dh(e, t, n, a, u, h, k, j, C) {
    return e = $l(n, a, !0, e, u, h, k, j, C), e.context = ch(null), n = e.current, a = Ut(), u = oi(n), h = On(a, u), h.callback = t ?? null, ii(n, h, u), e.current.lanes = u, bs(e, u, a), Xt(e, a), e;
  }
  function Ma(e, t, n, a) {
    var u = t.current, h = Ut(), k = oi(u);
    return n = ch(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(h, k), t.payload = { element: e }, a = a === void 0 ? null : a, a !== null && (t.callback = a), e = ii(u, t, k), e !== null && (xn(e, u, k, h), ra(e, u, k)), k;
  }
  function ba(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function hh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Il(e, t) {
    hh(e, t), (e = e.alternate) && hh(e, t);
  }
  function iv() {
    return null;
  }
  var fh = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Fl(e) {
    this._internalRoot = e;
  }
  _a.prototype.render = Fl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    Ma(e, t, null, null);
  }, _a.prototype.unmount = Fl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      _i(function() {
        Ma(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function _a(e) {
    this._internalRoot = e;
  }
  _a.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ju();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Qn.length && t !== 0 && t < Qn[n].priority; n++) ;
      Qn.splice(n, 0, e), n === 0 && qu(e);
    }
  };
  function Dl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Aa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function mh() {
  }
  function sv(e, t, n, a, u) {
    if (u) {
      if (typeof a == "function") {
        var h = a;
        a = function() {
          var D = ba(k);
          h.call(D);
        };
      }
      var k = dh(t, a, e, 0, null, !1, !1, "", mh);
      return e._reactRootContainer = k, e[_n] = k.current, Ks(e.nodeType === 8 ? e.parentNode : e), _i(), k;
    }
    for (; u = e.lastChild; ) e.removeChild(u);
    if (typeof a == "function") {
      var j = a;
      a = function() {
        var D = ba(C);
        j.call(D);
      };
    }
    var C = $l(e, 0, !1, null, null, !1, !1, "", mh);
    return e._reactRootContainer = C, e[_n] = C.current, Ks(e.nodeType === 8 ? e.parentNode : e), _i(function() {
      Ma(t, C, n, a);
    }), C;
  }
  function Pa(e, t, n, a, u) {
    var h = n._reactRootContainer;
    if (h) {
      var k = h;
      if (typeof u == "function") {
        var j = u;
        u = function() {
          var C = ba(k);
          j.call(C);
        };
      }
      Ma(t, k, e, u);
    } else k = sv(n, t, e, u, a);
    return ba(k);
  }
  Yu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Ms(t.pendingLanes);
          n !== 0 && (lo(t, n | 1), Xt(t, mt()), (Xe & 6) === 0 && (cs = mt() + 500, ti()));
        }
        break;
      case 13:
        _i(function() {
          var a = Ln(e, 1);
          if (a !== null) {
            var u = Ut();
            xn(a, e, 1, u);
          }
        }), Il(e, 1);
    }
  }, uo = function(e) {
    if (e.tag === 13) {
      var t = Ln(e, 134217728);
      if (t !== null) {
        var n = Ut();
        xn(t, e, 134217728, n);
      }
      Il(e, 134217728);
    }
  }, Qu = function(e) {
    if (e.tag === 13) {
      var t = oi(e), n = Ln(e, t);
      if (n !== null) {
        var a = Ut();
        xn(n, e, t, a);
      }
      Il(e, t);
    }
  }, Ju = function() {
    return nt;
  }, Xu = function(e, t) {
    var n = nt;
    try {
      return nt = e, t();
    } finally {
      nt = n;
    }
  }, Je = function(e, t, n) {
    switch (t) {
      case "input":
        if (je(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var a = n[t];
            if (a !== e && a.form === e.form) {
              var u = Qr(a);
              if (!u) throw Error(r(90));
              ue(a), je(a, u);
            }
          }
        }
        break;
      case "textarea":
        ot(e, n);
        break;
      case "select":
        t = n.value, t != null && Ge(e, !!n.multiple, t, !1);
    }
  }, Er = _l, Ns = _i;
  var rv = { usingClientEntryPoint: !1, Events: [Ws, Xi, Qr, yi, Es, _l] }, ar = { findFiberByHostInstance: wi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, av = { bundleType: ar.bundleType, version: ar.version, rendererPackageName: ar.rendererPackageName, rendererConfig: ar.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Tr(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ar.findFiberByHostInstance || iv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ra = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ra.isDisabled && Ra.supportsFiber) try {
      at = Ra.inject(av), Ct = Ra;
    } catch {
    }
  }
  return Zt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = rv, Zt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Dl(t)) throw Error(r(200));
    return nv(e, t, null, n);
  }, Zt.createRoot = function(e, t) {
    if (!Dl(e)) throw Error(r(299));
    var n = !1, a = "", u = fh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), t = $l(e, 1, !1, null, null, n, !1, a, u), e[_n] = t.current, Ks(e.nodeType === 8 ? e.parentNode : e), new Fl(t);
  }, Zt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = Tr(t), e = e === null ? null : e.stateNode, e;
  }, Zt.flushSync = function(e) {
    return _i(e);
  }, Zt.hydrate = function(e, t, n) {
    if (!Aa(t)) throw Error(r(200));
    return Pa(null, e, t, !0, n);
  }, Zt.hydrateRoot = function(e, t, n) {
    if (!Dl(e)) throw Error(r(405));
    var a = n != null && n.hydratedSources || null, u = !1, h = "", k = fh;
    if (n != null && (n.unstable_strictMode === !0 && (u = !0), n.identifierPrefix !== void 0 && (h = n.identifierPrefix), n.onRecoverableError !== void 0 && (k = n.onRecoverableError)), t = dh(t, null, e, 1, n ?? null, u, !1, h, k), e[_n] = t.current, Ks(e), a) for (e = 0; e < a.length; e++) n = a[e], u = n._getVersion, u = u(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, u] : t.mutableSourceEagerHydrationData.push(
      n,
      u
    );
    return new _a(t);
  }, Zt.render = function(e, t, n) {
    if (!Aa(t)) throw Error(r(200));
    return Pa(null, e, t, !1, n);
  }, Zt.unmountComponentAtNode = function(e) {
    if (!Aa(e)) throw Error(r(40));
    return e._reactRootContainer ? (_i(function() {
      Pa(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Zt.unstable_batchedUpdates = _l, Zt.unstable_renderSubtreeIntoContainer = function(e, t, n, a) {
    if (!Aa(n)) throw Error(r(200));
    if (e == null || e._reactInternals === void 0) throw Error(r(38));
    return Pa(e, t, n, !1, a);
  }, Zt.version = "18.3.1-next-f1338f8080-20240426", Zt;
}
var wh;
function pv() {
  if (wh) return Vl.exports;
  wh = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (i) {
        console.error(i);
      }
  }
  return s(), Vl.exports = mv(), Vl.exports;
}
var Sh;
function vv() {
  if (Sh) return La;
  Sh = 1;
  var s = pv();
  return La.createRoot = s.createRoot, La.hydrateRoot = s.hydrateRoot, La;
}
var kv = vv();
const yv = (() => {
  const s = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", r = [0, 2, 4, 5, 7, 9, 11], l = [64, 59, 55, 50, 45, 40], c = l.at(-1), d = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], v = ["e", "B", "G", "D", "A", "E"], y = ["ohut e", "B", "G", "D", "A", "paksu E"], p = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], x = {
    mp: {
      name: "mollipentatoninen",
      base: p,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: p,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: p,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: p,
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
      base: g,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: g,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: g,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: g,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, S = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, M = 0, w = S.rail, E = 42, $ = 54, I = 34, V = 11, B = (M + w) / 2, z = E + (l.length - 1) * I + 30, J = (ae) => w + ae * $, F = (ae) => ae === 0 ? B : J(ae) - $ / 2, A = (ae) => E + ae * I;
  let U = 0;
  function q({ count: ae, cell: he, row: ue, firstY: xe, dimmed: _e = [] }) {
    const le = S.rail, ye = le + ae * he, je = xe - ue * 0.46, be = xe + ue * 5.46, Re = (Ie) => le + (Ie - 0.5) * he, $e = "neck-" + ++U;
    let Ge = `<defs><linearGradient id="${$e}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${S.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${$e}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${S.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${le}" y="${je}" width="${ae * he}" height="${be - je}" rx="3" fill="url(#${$e}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Ie = 1; Ie <= ae; Ie++) {
      const Ye = le + Ie * he, ot = Ie % 12 === 0;
      Ge += `<text x="${Re(Ie)}" y="${je - 10}" fill="${ot ? "#e7c78e" : "#afc1c9"}" font-size="${ot ? 13 : 12}" font-weight="${ot ? 750 : 550}" text-anchor="middle">${Ie}</text>
        <line x1="${Ye}" y1="${je}" x2="${Ye}" y2="${be}" stroke="${S.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${le}" y="${je}" width="4" height="${be - je}" rx="1.5" fill="url(#${$e}-nut)"/>`;
    for (const Ie of S.markers.filter((Ye) => Ye <= ae))
      for (const Ye of Ie % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Re(Ie)}" cy="${xe + Ye * ue}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return v.forEach((Ie, Ye) => {
      const ot = xe + Ye * ue;
      Ge += `<line x1="${le}" x2="${ye}" y1="${ot}" y2="${ot}" stroke="${S.string}" stroke-width="${1 + Ye * 0.32}" opacity="${_e[Ye] ? ".35" : 0.49 + Ye * 0.06}"/>`;
    }), Ge;
  }
  function oe(ae, he, ue) {
    const xe = i.indexOf(s[ae][0]) + Number(ue.slice(-1)) - 1, _e = xe % i.length, le = r[_e] + 12 * Math.floor(xe / i.length), ye = ae + he - le;
    return i[_e] + (ye < 0 ? "♭" : "♯").repeat(Math.abs(ye));
  }
  function K(ae) {
    return [...ae.base, ...ae.add].sort((he, ue) => he[0] - ue[0]);
  }
  function H(ae, he, ue) {
    const xe = he + (ue ? 1 : 0), _e = m[xe % m.length], le = Math.min(..._e.map(([$e]) => $e)), ye = Math.max(..._e.map(([, $e]) => $e));
    let Re = (ae - c % 12 + 12) % 12 - (ue ? 8 : 5) + 12 * Math.floor(xe / m.length);
    return le + Re < 0 && (Re += 12), ye + Re > d.pentatonic && (Re -= 12), {
      strings: _e.map(($e) => $e.map((Ge) => Ge + Re)),
      start: le + Re,
      end: ye + Re
    };
  }
  function se(ae, he, ue) {
    const xe = ue[he], _e = (ae + xe - c % 12 + 12) % 12, le = c + _e - xe, ye = l.map((je, be) => {
      const Re = he + (l.length - 1 - be) * 3;
      return [Re, Re + 1, Re + 2].map(($e) => {
        const Ge = Math.floor($e / ue.length), Ie = ue[$e % ue.length];
        return le + Ie + 12 * Ge - je;
      });
    });
    return {
      strings: ye,
      start: Math.min(...ye.map((je) => je[0])),
      end: Math.max(...ye.map((je) => je.at(-1)))
    };
  }
  function W(ae, he) {
    const ue = [], xe = Math.ceil(-ae.end / 12) * 12;
    for (let le = xe; ae.start + le <= he; le += 12) {
      const ye = ae.strings.map((be) => be.map((Re) => Re + le).filter((Re) => Re >= 0 && Re <= he)), je = ye.flat();
      ue.push({
        strings: ye,
        start: Math.min(...je),
        end: Math.max(...je),
        partial: ae.start + le < 0 || ae.end + le > he
      });
    }
    const _e = ue.filter((le) => !le.partial);
    return _e.length ? _e : ue;
  }
  function re(ae) {
    return K(ae).length === f;
  }
  function de(ae, he, ue) {
    const xe = re(he);
    ae.querySelector('[value="3nps"]').disabled = !xe, ae.value = xe ? ue ?? "3nps" : "pentatonic";
  }
  function Y(ae, he, ue, xe, _e) {
    const le = K(he).map(([ye]) => ye);
    return xe.map((ye) => {
      const je = ye - 1, be = ue === "3nps" ? se(ae, je, le) : H(ae, je, he.base === g), Re = _e === void 0 ? [be] : W(be, _e);
      return { number: ye, positions: Re };
    });
  }
  function ce(ae, he) {
    const ue = ae.getBoundingClientRect(), xe = ae.querySelectorAll(he);
    let _e = 1 / 0;
    xe.forEach((le) => {
      const ye = le.getBoundingClientRect();
      let je = 0;
      ye.left < ue.left ? je = ye.left - ue.left - 8 : ye.right > ue.right && (je = ye.right - ue.right + 8), Math.abs(je) < Math.abs(_e) && (_e = je);
    }), Number.isFinite(_e) && (ae.scrollLeft += _e);
  }
  function te(ae, he = !1) {
    const ue = ae === "3nps" ? f : m.length;
    return Array.from({ length: ue }, (xe, _e) => {
      const le = _e + 1;
      return '<label class="box-toggle" data-box="' + le + '"><input type="checkbox" value="' + le + '"' + (he && _e === 0 ? " checked" : "") + "> Boksi " + le + "</label>";
    }).join("");
  }
  function T(ae, he) {
    const ue = K(he), xe = new Map(ue.map(([le, ye]) => [le, oe(ae, le, ye)])), _e = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return ue.flatMap(([le, ye]) => _e.flatMap(({ suffix: je, base: be }) => {
      const Re = be.map(([$e]) => xe.get((le + $e) % 12));
      return Re.every(Boolean) ? {
        root: (ae + le) % 12,
        degree: Number(String(ye).replace(/\D/g, "")),
        name: Re[0] + je,
        notes: Re,
        base: be,
        add: []
      } : [];
    }));
  }
  function N(ae, he) {
    const ue = ae.base.map(([le]) => (ae.root + le) % 12), xe = l.map((le) => {
      const ye = [];
      for (let je = 0; je <= he; je++) {
        const be = (le + je) % 12;
        ue.includes(be) && ye.push({ fret: je, pitch: be });
      }
      return ye;
    }), _e = [];
    for (let le = 0; le <= xe.length - 3; le++)
      for (const ye of xe[le])
        for (const je of xe[le + 1])
          if (ye.pitch !== je.pitch)
            for (const be of xe[le + 2]) {
              if (be.pitch === ye.pitch || be.pitch === je.pitch) continue;
              const Re = [ye.fret, je.fret, be.fret], $e = Math.min(...Re), Ge = Math.max(...Re);
              if (Ge - $e > 3) continue;
              const Ie = Array(l.length).fill(null);
              Ie.splice(le, 3, ...Re), _e.push({ strings: Ie, low: $e, high: Ge });
            }
    return _e.sort((le, ye) => le.high - ye.high || le.low - ye.low);
  }
  const ne = {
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
  }, me = [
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
  function Te(ae, he) {
    const ue = ne[ae + ":" + he];
    if (ue) return { frets: ue, barre: null };
    let xe = null;
    return me.forEach(({ string: _e, openPC: le, shapes: ye }) => {
      const je = ye[he];
      if (!je) return;
      let be = (ae - le + 12) % 12;
      if (be + Math.min(...je.filter((Ge) => Ge !== null)) < 0 && (be += 12), xe && xe.fret <= be) return;
      const Re = je.map((Ge) => Ge === null ? null : be + Ge), $e = be > 0 && je.at(-1) === 0 ? { fret: be, from: _e, to: je.length - 1 } : null;
      xe = { fret: be, frets: Re, barre: $e };
    }), xe && { frets: xe.frets, barre: xe.barre };
  }
  function G(ae, { frets: he, barre: ue }, xe) {
    const Re = [...l].reverse(), $e = he.filter((ze) => ze > 0), Ie = !$e.length || Math.max(...$e) <= 4 && (he.includes(0) || Math.min(...$e) === 1) ? 1 : Math.min(...$e), Ye = (ze) => 24 + ze * 14, ot = (ze) => 30 + (ze - Ie) * 18 + 18 / 2, It = 102;
    let it = '<svg class="chord-svg" viewBox="0 0 108 ' + (It + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + xe + "-ote paksusta kielestä ohueen: " + he.map((ze) => ze ?? "x").join(" ") + '">';
    for (let ze = 0; ze <= 4; ze++)
      it += '<line class="' + (ze === 0 && Ie === 1 ? "nut" : "fret") + '" x1="' + Ye(0) + '" y1="' + (30 + ze * 18) + '" x2="' + Ye(5) + '" y2="' + (30 + ze * 18) + '"/>';
    return he.forEach((ze, st) => {
      it += '<line class="string" x1="' + Ye(st) + '" y1="30" x2="' + Ye(st) + '" y2="' + It + '"/>';
    }), Ie > 1 && (it += '<text class="fret-label" x="15" y="' + (ot(Ie) + 4) + '">' + Ie + "</text>"), ue && (it += '<rect class="barre" x="' + (Ye(ue.from) - 6.5) + '" y="' + (ot(ue.fret) - 6.5) + '" width="' + ((ue.to - ue.from) * 14 + 13) + '" height="13" rx="6.5"/>'), he.forEach((ze, st) => {
      if (ze === null) {
        it += '<text class="marker" x="' + Ye(st) + '" y="22">×</text>';
        return;
      }
      const At = (Re[st] + ze) % 12 === ae;
      if (ze === 0) {
        it += '<circle class="open' + (At ? " root-open" : "") + '" cx="' + Ye(st) + '" cy="18" r="4.5"/>';
        return;
      }
      ue && ze === ue.fret && st >= ue.from && st <= ue.to && !At || (it += '<circle class="' + (At ? "root" : "tone") + '" cx="' + Ye(st) + '" cy="' + ot(ze) + '" r="6.5"/>');
    }), it + "</svg>";
  }
  function pe(ae, he) {
    const ue = new URLSearchParams(location.search), xe = s.indexOf(ue.get("toonikka")), _e = ue.get("asteikko");
    return {
      rootPC: xe === -1 ? ae : xe,
      scaleId: Object.hasOwn(x, _e) ? _e : he
    };
  }
  function Me(ae, he, ue) {
    return ae + "?" + new URLSearchParams({ toonikka: s[he], asteikko: ue });
  }
  function De(ae, he, ue, {
    boxes: xe = [],
    onlyBoxNotes: _e = !1,
    automatic: le = !0,
    focusDegree: ye = "",
    grip: je = null,
    barre: be = null,
    label: Re = s[ae] + " " + he.name,
    notes: $e = null,
    targets: Ge = !1,
    muteFret: Ie = null
  } = {}) {
    const ot = J(ue) + 2, It = le ? 680 : Math.ceil(ot * 0.64), it = xe.flatMap((Qe) => Qe.positions), ze = {};
    he.base.forEach(([Qe, P]) => ze[(ae + Qe) % 12] = { deg: P, added: !1 }), he.add.forEach(([Qe, P]) => ze[(ae + Qe) % 12] = { deg: P, added: !0 });
    const st = l.map((Qe, P) => !!je && je[P] === null), At = !!je && Ie !== null, Vt = y.filter((Qe, P) => st[P]).reverse(), Pt = Re + ". " + ue + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Vt.length ? " Soittamatta jäävät kielet: " + Vt.join(", ") + "." : "");
    let Ve = '<svg viewBox="0 0 ' + ot + " " + z + '" style="min-width:' + It + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + Pt + '">';
    if (Ve += q({
      count: ue,
      cell: $,
      row: I,
      firstY: E,
      dimmed: st.map((Qe) => Qe && !At)
    }), xe.forEach(({ number: Qe, positions: P }) => {
      P.forEach((Q) => {
        const fe = Q.partial ? "box-highlight box-partial" : "box-highlight";
        Ve += '<g class="' + fe + '" data-box="' + Qe + '" aria-hidden="true">';
        const ge = Q.strings.find((Ue) => Ue.length), Le = (F(ge[0]) + F(ge.at(-1))) / 2;
        Ve += '<text class="box-number" x="' + Le + '" y="' + (z - 2) + '">' + Qe + "</text>", Q.strings.forEach((Ue, Je) => {
          if (!Ue.length) return;
          const xt = F(Ue[0]) - 16, ft = F(Ue.at(-1)) - F(Ue[0]) + 32;
          Ve += '<rect class="box-band" x="' + xt + '" y="' + (A(Je) - 14) + '" width="' + ft + '" height="28" rx="14"/>';
        }), Ve += "</g>";
      });
    }), l.forEach((Qe, P) => {
      const Q = A(P);
      st[P] && !At ? Ve += '<text class="muted-mark" x="' + B + '" y="' + (Q + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : st[P] && Ie === 0 || (Ve += '<line x1="' + (M + 4) + '" y1="' + Q + '" x2="' + (w - 4) + '" y2="' + Q + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ve += '<text x="7" y="' + (Q + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + v[P] + "</text>";
    }), je && be && be.fret >= 1 && be.fret <= ue) {
      const Qe = A(be.from), P = A(be.to), Q = Math.min(Qe, P) - 6, fe = Math.max(Qe, P) + 6;
      Ve += '<rect class="barre-indicator" x="' + (F(be.fret) - 7) + '" y="' + Q + '" width="14" height="' + (fe - Q) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (Ve += '<g class="fret-targets">', l.forEach((Qe, P) => {
      for (let Q = 0; Q <= ue; Q++) {
        const fe = Q ? y[P] + "-kieli, " + Q + ". nauha" : "vapaa " + y[P] + "-kieli", ge = Q ? $ : w;
        Ve += '<rect class="fret-target" role="button" tabindex="0" data-string="' + P + '" data-fret="' + Q + '" data-midi="' + (Qe + Q) + '" aria-label="' + fe + '" x="' + (F(Q) - ge / 2) + '" y="' + (A(P) - I / 2) + '" width="' + ge + '" height="' + I + '" fill="transparent"/>';
      }
    }), Ve += "</g>"), ($e ?? []).forEach(({ string: Qe, fret: P, label: Q, kind: fe }) => {
      Ve += '<g class="octave-note octave-' + fe + '">', Ve += '<circle cx="' + F(P) + '" cy="' + A(Qe) + '" r="' + V + '"/>', Ve += '<text x="' + F(P) + '" y="' + (A(Qe) + 3.5) + '" font-size="' + (Q.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Q + "</text>", Ve += "</g>";
    }), je && (Ve += '<g class="grip-notes">'), ($e ? [] : l).forEach((Qe, P) => {
      for (let Q = 0; Q <= ue; Q++) {
        const fe = (Qe + Q) % 12;
        if (!(fe in ze) || je && je[P] !== Q || _e && !it.some(({ strings: ft }) => {
          const an = ft[P];
          return an.length > 0 && Q >= an[0] && Q <= an.at(-1);
        })) continue;
        const ge = ze[fe], Le = ge.deg === "1", Ue = ge.added ? "#f0a13c" : Le ? "#4b2fd6" : "#6d4aff", Je = ge.added ? "#1a1430" : "#fff";
        ge.deg === ye && (Ve += '<circle class="focus-note" cx="' + F(Q) + '" cy="' + A(P) + '" r="14.5"/>');
        const xt = je ? ' data-string="' + (P + 1) + '" data-fret="' + Q + '" data-degree="' + ge.deg + '"' : "";
        Ve += "<circle" + xt + ' cx="' + F(Q) + '" cy="' + A(P) + '" r="' + V + '" fill="' + Ue + '" stroke="' + (Le ? "#fff" : "#1a1430") + '" stroke-width="' + (Le ? 2.5 : 1) + '"/>', Ve += '<text x="' + F(Q) + '" y="' + (A(P) + 3.5) + '" font-size="' + (ge.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Je + '" text-anchor="middle">' + ge.deg + "</text>";
      }
    }), je && (Ve += "</g>"), At && st.forEach((Qe, P) => {
      if (!Qe) return;
      const Q = F(Ie), fe = A(P);
      Ve += '<g class="muted-mark grip-mute" data-string="' + (P + 1) + '" data-fret="' + Ie + '">', Ve += '<circle cx="' + Q + '" cy="' + fe + '" r="9" fill="' + (Ie === 0 ? "#2a2338" : "#231a12") + '"/>', Ve += '<text x="' + Q + '" y="' + (fe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ve += "</g>";
    }), Ve += "</svg>", Ve;
  }
  return {
    neckStyle: S,
    neckSurface: q,
    STRING_NAMES: v,
    CHROM: s,
    OPEN_PITCHES: l,
    PENT_MAJ: g,
    SCALES: x,
    noteName: oe,
    scaleNotes: K,
    scaleTriads: T,
    triadGrips: N,
    chordGrip: Te,
    renderChordDiagram: G,
    selectionFromURL: pe,
    selectionHref: Me,
    renderBoard: De,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: re,
    syncBoxSystem: de,
    fingeringBoxes: Y,
    boxOptions: te,
    revealPositions: ce
  };
})();
globalThis.MusicMapFretboard = yv;
function Hl(s) {
  return 440 * Math.pow(2, (s - 69) / 12);
}
function gv(s) {
  return 69 + 12 * Math.log2(s / 440);
}
function xv(s) {
  const i = gv(s), r = Math.round(i), l = (i - r) * 100;
  return { midi: r, cents: l };
}
const Be = globalThis.MusicMapFretboard, Ze = (s) => (s % 12 + 12) % 12, jv = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], wv = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Fe = (s, i = !1, r = !1) => (i ? wv : jv)[Ze(s)] + (r ? Math.floor(s / 12) - 1 : ""), mi = (s) => Be.CHROM[Ze(s)], mr = (s, i, r) => Be.noteName(Ze(s), i, r);
function Sv(s, i) {
  const r = Math.floor(s / 12) - 1;
  return i[0] === "B" && Ze(s) < 2 ? r - 1 : i[0] === "C" && Ze(s) > 9 ? r + 1 : r;
}
const rn = ["ohut E", "B", "G", "D", "A", "paksu E"], Ou = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], wf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Ev = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Fi = (s) => s === 0 ? "vapaa kieli" : `${s}. nauha`, We = (s, i) => ({ string: s, fret: i, midi: Be.OPEN_PITCHES[s] + i });
function ws(s, i, r) {
  return [...s].sort((l, c) => l - c).flatMap((l) => Array.from({ length: Math.max(0, r - i + 1) }, (c, d) => We(l, i + d)));
}
const tt = (s) => `${s.string}:${s.fret}`, Ii = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Sf = (s, i) => i === "maj" ? `${mi(s)}-duurisointu` : i === "min" ? `${mi(s)}-mollisointu` : `${mi(s)}7-sointu`, pr = [
  "priimi",
  "pieni sekunti",
  "suuri sekunti",
  "pieni terssi",
  "suuri terssi",
  "puhdas kvartti",
  "tritonus",
  "puhdas kvintti",
  "pieni seksti",
  "suuri seksti",
  "pieni septimi",
  "suuri septimi",
  "oktaavi"
], Eh = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Ef(s, i) {
  const r = Eh[i] ?? Eh.E, l = Ze(s - r.root);
  return r.frets.flatMap((c, d) => c === null ? [] : [We(d, c + l)]);
}
const hu = "writes", Nf = "writeRevision", Cf = "writeId", pi = 2e3, Nv = 5e3, $u = 2e3;
let Li;
function xr() {
  if (Li) return Li;
  const s = new Promise((i, r) => {
    let l = !0;
    const c = () => {
      l = !1, clearTimeout(f);
    }, d = (v) => {
      c(), r(new Error(v));
    }, f = setTimeout(() => d("Selaintietokanta ei vastannut."), pi), m = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const v = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      v.onupgradeneeded = (y) => {
        l ? y.oldVersion === 0 && v.result.createObjectStore(hu) : v.transaction?.abort();
      }, v.onsuccess = () => {
        const y = v.result;
        if (!l) {
          y.close();
          return;
        }
        c(), y.onversionchange = y.onclose = () => {
          y.close(), Li === s && (Li = void 0);
        }, i(y);
      }, v.onerror = v.onblocked = m;
    } catch {
      m();
    }
  });
  return Li = s, s.catch(() => {
    Li === s && (Li = void 0);
  }), s;
}
const Cv = new Uint32Array([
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
function zn(s) {
  const i = new TextEncoder().encode(s), r = i.length + 9 + 63 >>> 6, l = new Uint32Array(r * 16);
  for (let m = 0; m < i.length; m++) l[m >>> 2] |= i[m] << 24 - (m & 3) * 8;
  l[i.length >>> 2] |= 128 << 24 - (i.length & 3) * 8;
  const c = i.length * 8;
  l[r * 16 - 1] = c >>> 0, l[r * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), f = new Uint32Array(64);
  for (let m = 0; m < r; m++) {
    for (let E = 0; E < 16; E++) f[E] = l[m * 16 + E];
    for (let E = 16; E < 64; E++) {
      const $ = f[E - 15], I = f[E - 2];
      f[E] = f[E - 16] + (($ >>> 7 | $ << 25) ^ ($ >>> 18 | $ << 14) ^ $ >>> 3) + f[E - 7] + ((I >>> 17 | I << 15) ^ (I >>> 19 | I << 13) ^ I >>> 10);
    }
    let v = d[0], y = d[1], p = d[2], g = d[3], x = d[4], S = d[5], M = d[6], w = d[7];
    for (let E = 0; E < 64; E++) {
      const $ = w + ((x >>> 6 | x << 26) ^ (x >>> 11 | x << 21) ^ (x >>> 25 | x << 7)) + (x & S ^ ~x & M) + Cv[E] + f[E] | 0, I = ((v >>> 2 | v << 30) ^ (v >>> 13 | v << 19) ^ (v >>> 22 | v << 10)) + (v & y ^ v & p ^ y & p) | 0;
      w = M, M = S, S = x, x = g + $ | 0, g = p, p = y, y = v, v = $ + I | 0;
    }
    d[0] += v, d[1] += y, d[2] += p, d[3] += g, d[4] += x, d[5] += S, d[6] += M, d[7] += w;
  }
  return Array.from(d, (m) => m.toString(16).padStart(8, "0")).join("");
}
function ps(s) {
  try {
    const i = JSON.parse(s ?? "null"), r = i?.[Nf];
    return {
      version: i?.version,
      id: i?.[Cf],
      revision: Number.isSafeInteger(r) && r > 0 ? r : void 0
    };
  } catch {
    return {};
  }
}
function Tv(s, i, r) {
  return i === void 0 ? s : { ...s, [Nf]: i, [Cf]: r };
}
function Mv(s) {
  return s ? "revision" in s ? { last: { ...s, version: ps(s.raw ?? null).version } } : s : {};
}
function Da(s, i) {
  return s.revision === i.revision && s.id === i.id;
}
class Tf extends Error {
}
function Mn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function qa(s, i, r, l) {
  return new Promise((c, d) => {
    const f = r - Date.now();
    if (f <= 0) {
      d(Mn());
      return;
    }
    const m = s.transaction(hu, "readwrite", { durability: "strict" });
    let v = !0, y;
    const p = () => {
      v = !1, clearTimeout(x);
    }, g = (S) => {
      if (v) {
        p();
        try {
          m.abort();
        } catch {
        }
        d(S);
      }
    }, x = setTimeout(() => g(Mn()), f);
    m.oncomplete = () => {
      v && (p(), c(y));
    }, m.onabort = () => {
      v && (p(), d(m.error ?? Mn()));
    };
    try {
      const S = m.objectStore(hu), M = S.get(i);
      M.onsuccess = () => {
        if (v) {
          if (Date.now() >= r) {
            g(Mn());
            return;
          }
          try {
            y = l(Mv(M.result), S);
          } catch (w) {
            g(w);
          }
        }
      };
    } catch (S) {
      g(S);
    }
  });
}
function Iu(s, i) {
  if (s === null) return "tyhja";
  let r;
  try {
    r = JSON.parse(s);
  } catch {
    return "rikkinainen";
  }
  return !r || typeof r != "object" || Array.isArray(r) ? "rikkinainen" : i ? i.includes(r.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function bv(s, i) {
  const r = new Set((s.known ?? []).map((c) => c.digest)), l = s.confirmed?.predecessor;
  return l && r.add(l), i !== void 0 && r.add(zn(i)), r;
}
function fu(s, i, r, l, c) {
  if (r === i) return { kind: "ajantasainen" };
  if (r === null) return { kind: "puuttuu" };
  const d = zn(r);
  if (bv(s, c).has(d)) return { kind: "vanhempi", digest: d };
  const f = s.kept?.find((v) => v.digest === d);
  if (f) return { kind: f.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const m = Iu(r, l);
  return { kind: m === "tunnettu" ? "eriava" : m === "tyhja" ? "puuttuu" : m, digest: d };
}
const mu = (s) => s === "eriava" || s === "tuntematon" || s === "rikkinainen";
function Ba(s, i, r, l, c) {
  const d = s ?? [];
  return d.some((f) => f.digest === r) ? d : [...d, { digest: r, raw: i, reason: l, at: Date.now(), revision: c }].slice(-3);
}
function Wl(s, ...i) {
  let r = s ?? [];
  for (const l of i)
    l && !r.some((c) => c.digest === l.digest) && (r = [...r, l]);
  return r.slice(-16);
}
function pu(s, i, r, l) {
  const c = {
    raw: r,
    mirrored: i === "ajantasainen",
    mirror: i,
    kept: (s.kept ?? []).map(({ digest: d, reason: f, at: m, raw: v }) => ({ digest: d, reason: f, at: m, bytes: v.length }))
  };
  return s.ambiguous && (c.ambiguous = s.ambiguous), l && (c.unknown = l), c;
}
function $i(s) {
  const i = {};
  for (const [r, l] of Object.entries(s))
    l !== void 0 && !(Array.isArray(l) && !l.length) && (i[r] = l);
  return i;
}
function Mf(s, i, r) {
  const l = ps(i), c = s.intent;
  let d = s.ambiguous;
  const f = Math.max(s.last?.revision ?? 0, c?.revision ?? 0, l.revision ?? 0), m = Date.now() - r >= $u;
  if (c && Da(c, l)) return { raw: i, floor: f, ambiguous: d };
  if (c) {
    if (!m) return { raw: i, floor: f, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: i === null ? null : zn(i), at: Date.now() };
  }
  const v = s.last;
  return !v || Da(v, l) ? { raw: i, floor: f, ambiguous: d } : v.raw !== void 0 && Da(v, ps(v.raw)) ? { raw: v.raw, floor: f, ambiguous: d, predecessor: v.predecessor, authoritative: !0 } : m ? (d ??= { kind: "kuittaus", revision: v.revision, id: v.id, mirror: i === null ? null : zn(i), at: Date.now() }, { raw: i, floor: f, ambiguous: d }) : { raw: i, floor: f, ambiguous: d, wait: !0 };
}
const eo = /* @__PURE__ */ Symbol("näkyvyysraja");
function bf(s, i) {
  try {
    return s.getItem(i);
  } catch {
    return;
  }
}
function _f(s, i, r, l = s.ambiguous) {
  return zn(JSON.stringify([
    s.confirmed?.revision,
    s.confirmed?.id,
    i,
    r,
    s.last,
    s.intent,
    s.kept,
    l && [l.kind, l.revision, l.id, l.mirror]
  ]));
}
function _v(s, i, r, l, c, d, f, m) {
  const v = bf(l, r);
  if (m.forget && v === void 0) throw Mn();
  const y = s.confirmed;
  let { kept: p, known: g, ambiguous: x } = s, S, M;
  if (y) {
    if (S = y.raw, M = y.revision, v !== void 0) {
      const V = fu(s, y.raw, v, m.versions);
      mu(V.kind) && (p = Ba(p, v, V.digest, V.kind, y.revision));
    }
    g = Wl(
      g,
      { revision: y.revision, digest: y.digest ?? zn(y.raw) },
      y.predecessor ? { revision: 0, digest: y.predecessor } : void 0
    );
  } else {
    if (v === void 0) throw Mn();
    const V = Mf(s, v, f);
    if (V.wait) return eo;
    if ({ raw: S, floor: M, ambiguous: x } = V, V.authoritative) {
      const B = fu(s, S, v, m.versions, V.predecessor);
      mu(B.kind) && (p = Ba(p, v, B.digest, B.kind, M));
    }
  }
  if (m.reset && (v === void 0 || _f(s, S, v, x) !== m.reset.snapshot))
    throw new Tf();
  const w = S === null ? null : (m.reset ? void 0 : y?.digest) ?? zn(S);
  !y && w && (g = Wl(g, { revision: ps(S).revision ?? 0, digest: w }));
  const E = Iu(S, m.versions);
  if (m.replace !== void 0 ? m.replace !== w : E === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const $ = Math.max(M, ps(S).revision ?? 0, x?.revision ?? 0) + 1;
  if (!Number.isSafeInteger($)) throw Mn();
  const I = c(S, $, d);
  if (I === void 0) {
    const V = $i(y ? { ...s, kept: p, known: s.known } : { ...s, intent: x && s.intent ? void 0 : s.intent, ambiguous: x, kept: p });
    return JSON.stringify(V) !== JSON.stringify($i(s)) && i.put(V, r), { raw: S };
  }
  if (!Da({ revision: $, id: d }, ps(I))) throw Mn();
  if (S !== null && (E === "tuntematon" || E === "rikkinainen") && (p = Ba(p, S, w, E, M)), m.forget) {
    const V = [...s.kept ?? [], ...p ?? []].filter((B) => B.reason !== "tuntematon");
    g = Wl(g, ...V.map((B) => ({ revision: 0, digest: B.digest }))), p = void 0, x = void 0;
  }
  return i.put($i({
    confirmed: { revision: $, id: d, raw: I, predecessor: w, mirrored: !1, digest: zn(I) },
    known: g,
    kept: p,
    ambiguous: x
  }), r), { raw: I };
}
const Af = /* @__PURE__ */ Symbol("julkaise uudelleen");
function Av(s, i, r, l, c, d) {
  const f = s.confirmed, m = bf(l, r), v = (g, x, S, M, w) => {
    const E = pu(g, x, S, w);
    return c.observeReset && (E.resetSnapshot = _f(g, S, M)), E;
  };
  if (!f) {
    if (m === void 0) throw Mn();
    const g = Mf(s, m, d), S = Iu(g.raw, c.versions) === "tuntematon" && g.raw !== null ? { digest: zn(g.raw), where: "tallenne" } : void 0;
    return g.wait && c.observeReset ? eo : v(
      { ...s, ambiguous: g.wait ? s.ambiguous : g.ambiguous },
      g.raw === m ? "ajantasainen" : "odottaa",
      g.raw,
      m,
      S
    );
  }
  if (m === void 0) return pu(s, "lukuvirhe", f.raw);
  const y = fu(s, f.raw, m, c.versions);
  if (mu(y.kind) && !s.kept?.some((g) => g.digest === y.digest))
    return i.put($i({ ...s, kept: Ba(s.kept, m, y.digest, y.kind, f.revision) }), r), Af;
  if (y.kind === "tuntematon" && c.replace !== y.digest)
    return v(s, "tuntematon", f.raw, m, { digest: y.digest, where: "peili" });
  if (y.kind !== "ajantasainen")
    try {
      l.setItem(r, f.raw);
    } catch {
      return v(s, "odottaa", f.raw, m);
    }
  const p = f.mirrored ? s : { ...s, confirmed: { ...f, mirrored: !0 } };
  return p !== s && i.put($i(p), r), v(p, "ajantasainen", f.raw, f.raw);
}
async function to(s, i, r, l, c = {}) {
  const d = Date.now();
  for (let f = 0; f < 3; ) {
    const m = await qa(s, i, l, (v, y) => Av(v, y, i, r, c, d));
    if (m === eo)
      l = Math.max(l, d + $u + pi), await Pf(25);
    else if (m === Af) f++;
    else return m;
  }
  throw Mn();
}
const Pf = (s) => new Promise((i) => setTimeout(i, s));
function Pv(s, i, r, l = {}) {
  return jr(s, async () => {
    const c = await xr();
    return to(c, s, i, Date.now() + pi, { versions: l.versions, observeReset: l.observeReset });
  }, r);
}
function Rv(s, i, r, l, c = {}) {
  return jr(s, async () => {
    const d = await xr(), f = Date.now();
    let m = f + pi;
    const v = c.reset?.id ?? crypto.randomUUID();
    let y;
    for (; !y; ) {
      const p = await qa(
        d,
        s,
        m,
        (g, x) => _v(g, x, s, i, r, v, f, c)
      );
      p !== eo ? y = p : (m = Math.max(m, f + $u + pi), await Pf(25));
    }
    try {
      return await to(d, s, i, Math.max(m, Date.now() + 500), c);
    } catch {
      return { ...pu({}, "odottaa", y.raw), unread: !0 };
    }
  }, l);
}
function Lv(s, i) {
  return jr(s, async () => {
    const r = await xr();
    return qa(r, s, Date.now() + pi, (l) => ({ copies: l.kept ?? [], ambiguous: l.ambiguous }));
  }, i);
}
function Ov(s) {
  const i = { digests: s.kept.filter((r) => r.reason !== "tuntematon").map((r) => r.digest) };
  if (s.ambiguous) {
    const { kind: r, revision: l, id: c } = s.ambiguous;
    i.ambiguous = { kind: r, revision: l, id: c };
  }
  return i;
}
const $v = (s, i) => s.kind === i.kind && s.revision === i.revision && s.id === i.id;
function Iv(s, i, r, l, c = {}) {
  return jr(s, async () => {
    const d = await xr(), f = Date.now() + pi, m = new Set(r.digests);
    return await qa(d, s, f, (v, y) => {
      const p = v.kept?.filter((x) => !m.has(x.digest)), g = v.ambiguous && r.ambiguous && $v(v.ambiguous, r.ambiguous) ? void 0 : v.ambiguous;
      (p?.length !== v.kept?.length || g !== v.ambiguous) && y.put($i({ ...v, kept: p, ambiguous: g }), s);
    }), to(d, s, i, f, { versions: c.versions, observeReset: c.observeReset });
  }, l);
}
function Fv(s, i, r, l, c = {}) {
  return jr(s, async () => {
    const d = await xr();
    return to(d, s, i, Date.now() + pi, { versions: c.versions, observeReset: c.observeReset, replace: r });
  }, l);
}
async function jr(s, i, r) {
  if (!r) return i();
  const l = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((f, m) => {
      d = setTimeout(() => {
        m(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), l.abort();
      }, Nv), r.request(s, { signal: l.signal }, () => {
        if (!l.signal.aborted)
          return c = !0, clearTimeout(d), i().then(f, m);
      }).catch(m);
    });
  } catch (f) {
    if (clearTimeout(d), c || l.signal.aborted) throw f;
    return i();
  }
}
const za = {
  mode: "notes",
  strings: [0, 1, 2, 3, 4, 5],
  min: 0,
  max: 5,
  accidentals: !1,
  flats: !1,
  check: "class",
  input: "board",
  rounds: 10,
  weak: !0,
  root: 9,
  scale: "mp",
  box: 0,
  order: "random",
  chord: "maj",
  chordTone: "build",
  shape: "E",
  intervals: [3, 4, 7],
  direction: "both",
  hints: "off",
  activity: "play",
  advance: !0,
  reference: !0,
  minRms: 0.01,
  clarity: 0.94,
  stability: 240,
  cents: 35,
  device: ""
}, no = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, di = (s, i, r, l) => typeof s == "number" && Number.isFinite(s) ? Math.max(i, Math.min(r, s)) : l, Cn = (s, i, r) => i.includes(s) ? s : r;
function vr(s) {
  const i = { ...za };
  i.mode = Cn(s.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(s.strings) ? [...new Set(s.strings.filter((r) => Number.isInteger(r) && r >= 0 && r <= 5))].sort((r, l) => r - l) : i.strings, i.strings.length || (i.strings = [...za.strings]), i.min = Math.round(di(s.min, 0, 24, i.min)), i.max = Math.round(di(s.max, i.min, 24, Math.max(i.min, i.max)));
  for (const r of ["accidentals", "flats", "weak", "advance", "reference"]) typeof s[r] == "boolean" && (i[r] = s[r]);
  return i.check = Cn(s.check, ["class", "pitch"], i.check), i.input = Cn(s.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(s.rounds) ? s.rounds : i.rounds, i.root = Math.round(di(s.root, 0, 11, i.root)), i.scale = typeof s.scale == "string" && Object.hasOwn(Be.SCALES, s.scale) ? s.scale : i.scale, i.box = Math.round(di(s.box, 0, 5, i.box)), i.order = Cn(s.order, ["random", "up", "down"], i.order), i.chord = Cn(s.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = Cn(s.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = Cn(s.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(s.intervals) ? [...new Set(s.intervals.filter((r) => Number.isInteger(r) && r >= 1 && r <= 12))].sort((r, l) => r - l) : i.intervals, i.intervals.length || (i.intervals = [...za.intervals]), i.direction = Cn(s.direction, ["up", "down", "both"], i.direction), i.hints = Cn(s.hints, ["off", "always", "fade"], i.hints), i.activity = Cn(s.activity, ["play", "degree"], i.activity), i.minRms = di(s.minRms, 1e-3, 0.15, i.minRms), i.clarity = di(s.clarity, 0.85, 0.99, i.clarity), i.stability = di(s.stability, 120, 800, i.stability), i.cents = di(s.cents, 10, 45, i.cents), i.device = typeof s.device == "string" ? s.device.slice(0, 256) : "", i;
}
function Nh(s, i) {
  const r = new URLSearchParams(s), l = { ...i };
  for (const [c, d] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    r.has(c) && Object.assign(l, { [d]: r.get(c) });
  for (const [c, d] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    r.has(c) && (l[d] = Number(r.get(c)));
  r.has("kielet") && (l.strings = r.get("kielet").split(",").map((c) => Number(c) - 1)), r.has("intervallit") && (l.intervals = r.get("intervallit").split(",").map(Number));
  for (const [c, d] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    r.has(c) && (l[d] = r.get(c) === "1");
  if (r.has("toonikka")) {
    const c = r.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), d = c.charAt(0).toUpperCase() + c.slice(1), f = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Be.CHROM.indexOf(d), f.indexOf(d), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(d));
    m >= 0 && (l.root = m);
  }
  return vr(l);
}
function Dv(s) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: s.mode,
    toonikka: Be.CHROM[s.root],
    asteikko: s.scale,
    alku: String(s.min),
    loppu: String(s.max),
    boksi: String(s.box),
    kierros: String(s.rounds),
    tarkistus: s.check,
    muoto: s.shape,
    sointu: s.chord,
    jarjestys: s.order,
    vastaus: s.input,
    vihjeet: s.hints,
    tehtava: s.activity,
    sointuaste: s.chordTone,
    suunta: s.direction,
    kielet: s.strings.map((i) => i + 1).join(","),
    intervallit: s.intervals.join(","),
    kromaattinen: s.accidentals ? "1" : "0",
    alennukset: s.flats ? "1" : "0",
    kertaus: s.weak ? "1" : "0",
    vertailu: s.reference ? "1" : "0"
  });
}
const Di = (s) => s.mode === "ear-note" ? "note" : ["scale", "chord"].includes(s.mode) && s.activity === "degree" ? "degree" : s.input, Bn = (s) => s.mode === "scale" && s.order !== "random", Rf = (s) => ["note", "degree"].includes(Di(s)) ? "class" : Bn(s) ? "pitch" : s.check, Oa = (s) => Di(s) === "mic", Fn = "musiikin-kartta:harjoittelu", Fu = 3, Lf = [1, 2, Fu], $a = { versions: Lf, observeReset: !0 }, Va = () => ({ version: Fu, settings: { ...za }, stats: {}, recent: [], sessions: [] }), Of = (s) => `${s.input}:${s.check}:${s.hint ? "guided" : "solo"}:${s.item}`, fn = (s) => typeof s == "number" && Number.isFinite(s) && s >= 0;
function Bv(s) {
  return !!s && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => fn(s[i])) && s.correct <= s.attempts && (s.errors === void 0 || fn(s.errors)) && (s.ema === void 0 || fn(s.ema) && s.ema <= 1) && (s.emaMs === void 0 || fn(s.emaMs));
}
function zv(s) {
  return !!s && typeof s.id == "string" && fn(s.count) && fn(s.first) && s.first <= s.count && fn(s.ms) && fn(s.at) && (s.solo === void 0 || fn(s.solo) && s.solo <= s.count) && (s.soloFirst === void 0 || fn(s.soloFirst) && s.soloFirst <= (s.solo ?? s.count));
}
function Gl(s) {
  if (!s) return Va();
  const i = JSON.parse(s);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((f) => !Bv(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !fn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !zv(f)))) throw new Error("Virheellisiä kierroksia");
  const r = i.version < 3, l = vr(i.settings ?? {}), c = r && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (l.hints = "off");
  const d = {
    version: Fu,
    settings: l,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (d.notice = "hints-default"), fn(i.replacedAt) && (d.replacedAt = i.replacedAt), d;
}
const Ch = 2500, Vv = 8e3, Th = 0.3, kr = (s) => s.ema ?? s.correct / s.attempts, yr = (s) => s.emaMs ?? s.totalMs / s.attempts;
function Du(s) {
  if (!s?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (yr(s) - Ch) / (Vv - Ch)));
  return kr(s) * 0.65 + i * 0.35;
}
function Kv(s) {
  return !s || s.attempts < 3 ? 3 : 0.25 + (1 - Du(s)) * 3;
}
class Mh {
  constructor(i, r) {
    this.storage = i, this.locks = r;
    try {
      this.show(i?.getItem(Fn) ?? null);
    } catch {
      this.warn();
    }
    this.loading = this.ordered, this.ready = this.loading ? this.recover().finally(() => {
      this.loading = !1, this.notify();
    }) : Promise.resolve();
  }
  storage;
  locks;
  data = Va();
  warning = "";
  /** Talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio (UUSI-01.4). */
  evidence = { mirror: "ajantasainen", kept: [] };
  /**
   * Luettiinko `evidence` viimeksi IndexedDB:stä (UUSI-01.7, S2-02). false = julkaisu tai luku epäonnistui, joten
   * kopioiden tila voi olla vanhentunut, eikä niiden poistumista saa ilmoittaa.
   */
  evidenceRead = !1;
  resetSnapshot;
  cached = null;
  stored = null;
  listeners = /* @__PURE__ */ new Set();
  pending = /* @__PURE__ */ new Map();
  queue = Promise.resolve();
  ready;
  loading = !1;
  get ordered() {
    return !!this.storage && (!!this.locks || typeof window < "u");
  }
  notify() {
    this.listeners.forEach((i) => i());
  }
  warn() {
    this.evidenceRead = !1, this.resetSnapshot = void 0, this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
  }
  subscribe(i) {
    return this.listeners.add(i), () => {
      this.listeners.delete(i);
    };
  }
  get unconfirmedResults() {
    return [...this.pending.values()].filter(({ failed: i, result: r }) => i && r.at > (this.data.replacedAt ?? -1) && !this.data.recent.some((l) => l.id === r.id)).map(({ result: i }) => ({ result: i }));
  }
  show(i) {
    this.data = Gl(i), this.cached = i;
  }
  applyResult(i) {
    const { mirror: r, kept: l, ambiguous: c, unknown: d } = i;
    this.evidence = i.unread ? { ...this.evidence, mirror: r } : { mirror: r, kept: l, ambiguous: c, unknown: d }, this.evidenceRead = !i.unread, this.resetSnapshot = i.resetSnapshot, this.stored = i.raw;
    try {
      this.show(i.raw);
    } catch {
      this.warning = "Selaimessa on tuntematon tai vioittunut harjoitustallenne. Sitä ei korvata tavallisella tallennuksella. Tämän käynnin vastaukset voi ladata erikseen.";
      return;
    }
    for (const [f, m] of this.pending)
      (m.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((v) => v.id === f)) && this.pending.delete(f);
    this.warning = r === "ajantasainen" || r === "tuntematon" ? "" : "Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  /** Lukee vahvistetun sisällön. false = lukua ei saatu vahvistettua. */
  async recovered() {
    if (!this.storage) return !1;
    try {
      return this.applyResult(await Pv(Fn, this.storage, this.locks, $a)), !0;
    } catch {
      return this.warn(), !1;
    }
  }
  async recover() {
    await this.recovered();
  }
  evidenceAction(i) {
    const r = this.storage;
    return !r || !this.ordered ? Promise.resolve() : (this.queue = this.queue.then(async () => {
      try {
        this.applyResult(await i(r));
      } catch {
        this.warn();
      }
      this.notify();
    }), this.queue);
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne yhtenä vientitiedostona. */
  async evidenceExport() {
    const { copies: i, ambiguous: r } = await Lv(Fn, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: Fn,
      exportedAt: Date.now(),
      copies: i.map(({ reason: l, at: c, revision: d, digest: f, raw: m }) => ({ reason: l, at: c, revision: d, digest: f, raw: m })),
      ambiguous: r ?? null,
      current: this.evidence.unknown?.where === "tallenne" ? this.stored : null
    };
  }
  /** Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Myöhemmin talletetut säilyvät. */
  forgetEvidence(i) {
    return this.evidenceAction((r) => Iv(Fn, r, i, this.locks, $a));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const i = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return i ? this.evidenceAction((r) => Fv(Fn, r, i, this.locks, $a)) : Promise.resolve();
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const i = this.evidence.unknown?.where === "tallenne" ? this.evidence.unknown.digest : void 0;
    if (!i) return Promise.resolve();
    const r = Date.now();
    return this.edit((l) => ({ ...Va(), settings: l.settings, replacedAt: r }), void 0, !0, { replace: i });
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(i, r, l = !1, c = {}, d) {
    const f = (y) => {
      const p = r && this.pending.get(r);
      p && (p.failed = !0), this.warn(), d?.(y);
    }, m = (y, p, g) => {
      let x;
      try {
        x = Gl(y);
      } catch (M) {
        if (!l) throw M;
        let w;
        try {
          w = JSON.parse(y ?? "null")?.version;
        } catch {
        }
        if (w !== void 0 && !Lf.includes(w) && c.replace === void 0) throw M;
        x = this.data;
      }
      const S = i(x);
      return S && JSON.stringify(Tv(S, p, g));
    };
    if (!this.ordered || !this.storage) {
      try {
        const y = m(this.storage?.getItem(Fn) ?? this.cached);
        y !== void 0 && this.storage ? (this.storage.setItem(Fn, y), this.show(y)) : y !== void 0 && typeof window > "u" ? this.show(y) : !this.storage && typeof window < "u" && f(), r && (this.storage || typeof window > "u") && this.pending.delete(r);
      } catch (y) {
        f(y);
      }
      this.notify();
      return;
    }
    const v = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await Rv(Fn, v, m, this.locks, { ...$a, ...c })), r && this.pending.delete(r);
      } catch (y) {
        f(y);
      }
      this.notify();
    }), this.queue;
  }
  settings(i, r = this.data.settings) {
    const l = Object.keys(i).filter((d) => JSON.stringify(i[d]) !== JSON.stringify(r[d])), c = Object.fromEntries(l.map((d) => [d, i[d]]));
    return this.edit((d) => ({ ...d, settings: vr({ ...d.settings, ...c }) }));
  }
  dismissNotice() {
    return this.edit((i) => (delete i.notice, i));
  }
  record(i, r) {
    return this.pending.set(i.id, { result: i, failed: !1 }), this.notify(), this.edit((l) => {
      if (i.at <= (l.replacedAt ?? -1) || l.recent.some((v) => v.id === i.id)) return;
      const c = Of(i), d = l.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, f = Number(i.first), m = {
        attempts: d.attempts + 1,
        correct: d.correct + f,
        errors: d.errors + i.errors,
        totalMs: d.totalMs + i.ms,
        lastSeen: i.at,
        ema: d.attempts ? kr(d) + Th * (f - kr(d)) : f,
        emaMs: d.attempts ? yr(d) + Th * (i.ms - yr(d)) : i.ms
      };
      return Object.defineProperty(l.stats, c, { value: m, writable: !0, configurable: !0, enumerable: !0 }), l.recent = [...l.recent, i].slice(-500), this.putSession(l, r?.(l.replacedAt, l.recent)), l;
    }, i.id);
  }
  putSession(i, r) {
    if (r)
      return i.sessions = [...i.sessions.filter((l) => l.id !== r.id), r].slice(-200), i;
  }
  session(i) {
    return this.edit((r) => this.putSession(r, typeof i == "function" ? i(r.replacedAt, r.recent) : i));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(i) {
    if (!i.trim()) throw new Error("Tyhjä tiedosto");
    const r = Gl(i), l = Date.now();
    return this.edit(() => ({ ...r, replacedAt: l }), void 0, !0);
  }
  /**
   * Poistaa tulokset ja tilastot. Asetukset säilyvät. Epäonnistumisen jälkeen vahvistettu sisältö luetaan uudelleen,
   * jotta käyttäjälle ei kerrota tietojen säilyneen, jos nollaus ehti vahvistua (UUSI-01.6, Y1).
   */
  async clearProgress(i) {
    if (this.ordered && !i)
      return await this.retryStorage(), "muuttunut";
    const r = i ? { snapshot: i, id: crypto.randomUUID() } : void 0, l = Date.now();
    let c = !1, d = !1;
    await this.edit(
      (y) => ({ ...Va(), settings: y.settings, replacedAt: l }),
      void 0,
      !0,
      { forget: !0, reset: r },
      (y) => {
        c = !0, d = y instanceof Tf;
      }
    );
    const f = () => this.evidence.mirror === "odottaa" || this.evidence.mirror === "lukuvirhe", m = () => {
      try {
        return JSON.parse(this.stored ?? "null")?.writeId === r?.id;
      } catch {
        return !1;
      }
    };
    if (!c)
      return r && !m() ? "poistettu-tila-muuttui" : this.ordered && f() ? "peili-odottaa" : "poistettu";
    if (!this.ordered || !this.storage) return "ei-poistettu";
    let v = !1;
    return this.queue = this.queue.then(async () => {
      v = await this.recovered(), this.notify();
    }), await this.queue, d ? "muuttunut" : v ? m() ? f() ? "peili-odottaa" : "poistettu" : "ei-poistettu" : "epavarma";
  }
}
const Uv = 4e3, bh = 12, Hv = 1500;
function Wv(s, i) {
  const r = s.left + s.stickyLeft, l = s.right;
  let c = 0;
  if (i.left < r ? c = i.left - r - bh : i.right > l && (c = i.right - l + bh), c === 0) return null;
  const d = Math.max(0, Math.min(s.maxScroll, s.scrollLeft + c));
  return Math.abs(d - s.scrollLeft) < 1 ? null : d;
}
function Gv(s, i) {
  return i.right <= s.left + s.stickyLeft || i.left >= s.right;
}
function $f(s, i, r, { stickySelector: l, enabled: c = !0, playback: d } = {}) {
  const f = b.useRef(0), m = b.useRef(!1), v = b.useRef(""), y = b.useRef(0), p = b.useRef(d);
  b.useEffect(() => {
    const g = s.current;
    if (!g || !c) return;
    const x = () => {
      f.current = Date.now() + Uv;
    }, S = () => {
      m.current = !0, x();
    }, M = () => {
      m.current && (m.current = !1, x());
    }, w = (E) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(E.key) && x();
    };
    return g.addEventListener("pointerdown", S, { passive: !0 }), g.addEventListener("touchstart", S, { passive: !0 }), g.addEventListener("wheel", x, { passive: !0 }), g.addEventListener("keydown", w), window.addEventListener("pointerup", M, { passive: !0 }), window.addEventListener("pointercancel", M, { passive: !0 }), window.addEventListener("touchend", M, { passive: !0 }), window.addEventListener("touchcancel", M, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", S), g.removeEventListener("touchstart", S), g.removeEventListener("wheel", x), g.removeEventListener("keydown", w), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), window.removeEventListener("touchend", M), window.removeEventListener("touchcancel", M);
    };
  }, [s, c]), b.useLayoutEffect(() => {
    const g = d !== void 0 && !!d && d !== p.current;
    p.current = d, g && !m.current && (f.current = 0);
  }, [d]), b.useLayoutEffect(() => {
    d === void 0 && v.current === "" && r !== "" && Date.now() - y.current > Hv && !m.current && (f.current = 0), v.current !== "" && r === "" && (y.current = Date.now()), v.current = r;
    const g = s.current;
    if (!g || !c || !r || m.current || Date.now() < f.current) return;
    const x = g.querySelector(i);
    if (!x || l && x.closest(l)) return;
    const S = g.getBoundingClientRect(), M = x.getBoundingClientRect(), w = l ? g.querySelector(l) : null, E = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, $ = {
      left: S.left,
      right: S.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: E
    }, I = Wv($, M);
    if (I === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Gv($, M);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: I, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = I;
  }, [s, i, r, l, c, d]);
}
const Yv = new Set(Be.neckStyle.markers), Qv = Be.STRING_NAMES;
function vu({ string: s }) {
  return /* @__PURE__ */ o.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ o.jsxs("span", { children: [
      s + 1,
      " · ",
      /* @__PURE__ */ o.jsx("strong", { children: Qv[s] })
    ] }),
    s === 0 ? /* @__PURE__ */ o.jsx("small", { children: "ohuin" }) : s === 5 ? /* @__PURE__ */ o.jsx("small", { children: "paksuin" }) : null
  ] });
}
const If = (s) => ({ "--string-thickness": 1.25 + s * 0.45 + "px" }), Jv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Ff({ min: s, max: i }) {
  return /* @__PURE__ */ o.jsx("thead", { children: /* @__PURE__ */ o.jsxs("tr", { children: [
    /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - s + 1 }, (r, l) => {
      const c = s + l;
      return /* @__PURE__ */ o.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ o.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Yv.has(c) ? /* @__PURE__ */ o.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function vi({ area: s, marks: i = [], mutedStrings: r = [], disabled: l = !1, onAnswer: c, caption: d = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: v, min: y, max: p } = s, g = Math.max(1, y), x = Math.max(0, p - g + 1), S = b.useMemo(() => {
    if (!x) return "";
    const A = 46, U = Be.neckStyle.rail + (g - 1) * A, q = Be.neckSurface({ count: p, cell: A, row: A, firstY: A / 2 }), oe = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${U} 0 ${x * A} ${6 * A}" preserveAspectRatio="none">${q}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(oe)}")`;
  }, [g, x, p]), M = { "--cols": x, "--neck-surface": S }, [w, E] = b.useState({ string: Math.min(...v), fret: y }), $ = b.useRef(null), I = new Map(i.map((A) => [tt(A), A])), V = i.map((A) => `${tt(A)}${A.kind}`).join(",");
  b.useEffect(() => {
    if (f !== "hints") return;
    const A = $.current, U = A?.querySelector(".target, .anchor");
    A && U && !U.matches("th.open-fret") && (A.scrollLeft += U.getBoundingClientRect().left - A.getBoundingClientRect().left - A.clientWidth / 2 + U.clientWidth / 2);
  }, [V, f]), b.useEffect(() => {
    f === "playing" && $.current && ($.current.scrollLeft = 0);
  }, [f, y, p]);
  const B = i.find((A) => A.kind === "playing");
  $f($, ".playing", B ? tt(B) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
  const [z, J] = b.useState({ left: !1, right: !1 });
  b.useEffect(() => {
    const A = $.current;
    if (!A) return;
    const U = () => {
      const oe = A.scrollLeft > 2, K = A.scrollLeft + A.clientWidth < A.scrollWidth - 2;
      J((H) => H.left === oe && H.right === K ? H : { left: oe, right: K });
    };
    U(), A.addEventListener("scroll", U, { passive: !0 });
    const q = typeof ResizeObserver > "u" ? null : new ResizeObserver(U);
    return q?.observe(A), () => {
      A.removeEventListener("scroll", U), q?.disconnect();
    };
  }, [V, y, p]);
  const F = v.includes(w.string) && w.fret >= y && w.fret <= p ? w : { string: Math.min(...v), fret: y };
  return /* @__PURE__ */ o.jsxs("div", { className: "fret-wrap" + (z.left ? " more-left" : "") + (z.right ? " more-right" : ""), children: [
    (z.left || z.right) && /* @__PURE__ */ o.jsxs("p", { className: "fret-scroll-hint", children: [
      z.left && /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      z.left && z.right ? "molemmilla puolilla" : z.right ? "oikealla" : "vasemmalla",
      z.right && /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { ref: $, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ o.jsxs("table", { className: "practice-board note-board", style: M, children: [
      /* @__PURE__ */ o.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ o.jsx(Ff, { min: g, max: p }),
      /* @__PURE__ */ o.jsx("tbody", { children: Be.OPEN_PITCHES.map((A, U) => /* @__PURE__ */ o.jsxs("tr", { className: v.includes(U) ? "" : "unused", style: If(U), children: [
        y > 0 && /* @__PURE__ */ o.jsxs("th", { scope: "row", "aria-label": `${U + 1}. kieli: ${rn[U]}${r.includes(U) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ o.jsx(vu, { string: U }),
          r.includes(U) && /* @__PURE__ */ o.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        ws([U], y, p).map((q) => {
          const oe = I.get(tt(q)), K = `${rn[U]}-kieli, ${Fi(q.fret)}`, H = q.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ o.jsx(H, { scope: q.fret === 0 ? "row" : void 0, className: `${q.fret === 0 ? "open-fret " : ""}${oe ? oe.kind === "answer" ? "target" : oe.kind : ""}`, children: /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              "data-string": U,
              "data-fret": q.fret,
              tabIndex: F.string === U && F.fret === q.fret ? 0 : -1,
              onFocus: () => E(q),
              onKeyDown: (se) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(se.key)) return;
                se.preventDefault();
                const W = [...v].sort((ce, te) => ce - te), re = W.indexOf(U), de = se.key === "ArrowUp" ? W[Math.max(0, re - 1)] : se.key === "ArrowDown" ? W[Math.min(W.length - 1, re + 1)] : U, Y = se.key === "Home" ? y : se.key === "End" ? p : Math.max(y, Math.min(p, q.fret + (se.key === "ArrowRight" ? 1 : se.key === "ArrowLeft" ? -1 : 0)));
                se.currentTarget.closest("table")?.querySelector(`button[data-string="${de}"][data-fret="${Y}"]`)?.focus();
              },
              disabled: l || !v.includes(U),
              "aria-label": K + (oe ? `, ${Jv[oe.kind]}${oe.label ? " " + oe.label : ""}` : ""),
              onClick: () => c?.(q),
              children: [
                q.fret === 0 && /* @__PURE__ */ o.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ o.jsx(vu, { string: U }),
                  r.includes(U) && " ×"
                ] }),
                oe ? /* @__PURE__ */ o.jsx("span", { className: "dot", children: oe.label || "●" }) : null
              ]
            }
          ) }, q.fret);
        })
      ] }, U)) })
    ] }) })
  ] });
}
function Xv({ area: s, stats: i, input: r, check: l, flats: c }) {
  const { strings: d, min: f, max: m } = s, v = `${r}:${l}:solo:notes:`;
  return /* @__PURE__ */ o.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ o.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ o.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ o.jsx(Ff, { min: f, max: m }),
    /* @__PURE__ */ o.jsx("tbody", { children: Be.OPEN_PITCHES.map((y, p) => /* @__PURE__ */ o.jsxs("tr", { className: d.includes(p) ? "" : "unused", style: If(p), children: [
      /* @__PURE__ */ o.jsx("th", { scope: "row", "aria-label": `${p + 1}. kieli: ${rn[p]}`, children: /* @__PURE__ */ o.jsx(vu, { string: p }) }),
      ws([p], f, m).map((g) => {
        const x = Object.hasOwn(i, v + tt(g)) ? i[v + tt(g)] : void 0, S = Du(x), M = S === null ? "unseen" : x.attempts < 3 ? "few" : S >= 0.8 ? "strong" : S >= 0.5 ? "growing" : "weak", w = `${rn[p]}-kieli, ${Fi(g.fret)}, ${Fe(g.midi, c)}`, E = x ? `${Math.round(S * 100)} %, ${x.correct}/${x.attempts} heti oikein, viime aikoina ${Math.round(kr(x) * 100)} % ja ${(yr(x) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ o.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${M}`, title: `${w}: ${E}`, children: [
          /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", children: S === null ? "·" : x.attempts < 3 ? "?" : Math.round(S * 100) }),
          /* @__PURE__ */ o.jsxs("span", { className: "sr-only", children: [
            w,
            ": ",
            E
          ] })
        ] }, g.fret);
      })
    ] }, p)) })
  ] }) });
}
const Zv = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", io = (s) => s.mode === "scale" ? Be.scaleNotes(Be.SCALES[s.scale]) : Ii[s.mode === "caged" ? "maj" : s.chord].tones, Df = (s) => Be.fingeringBoxes(s.root, Be.SCALES[s.scale], "pentatonic", [s.box])[0].positions[0];
function Bi(s) {
  if (s.mode === "caged") {
    const i = Ef(s.root, s.shape).map((r) => r.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (s.mode === "scale" && s.box) {
    const i = Df(s);
    return { strings: s.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: s.strings, min: s.min, max: s.max, fixed: "" };
}
function qv(s) {
  const i = Bi(s);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function wr(s) {
  const i = Bi(s), r = ws(i.strings, i.min, i.max);
  if (s.mode === "notes" || s.mode === "ear-note" || s.mode === "repeat")
    return r.filter((d) => s.accidentals || ![1, 3, 6, 8, 10].includes(Ze(d.midi)));
  if (s.mode === "caged") {
    const d = new Set(Ef(s.root, s.shape).map(tt));
    return r.filter((f) => d.has(tt(f)));
  }
  if (s.mode === "interval") return r;
  const l = r.filter((d) => io(s).some(([f]) => Ze(d.midi - s.root) === f));
  if (s.mode !== "scale" || !s.box) return l;
  const c = Df(s);
  return l.filter((d) => {
    const f = c.strings[d.string];
    return f.length > 0 && d.fret >= f[0] && d.fret <= f.at(-1);
  });
}
function Bf(s, i) {
  return (s.direction === "both" ? ["up", "down"] : [s.direction]).flatMap((l) => s.intervals.map((c) => ({
    iv: c,
    direction: l,
    pairs: i.flatMap((d) => i.filter((f) => f.midi === d.midi + (l === "down" ? -c : c)).map((f) => ({ reference: d, target: f })))
  }))).filter((l) => l.pairs.length);
}
function ek(s) {
  const i = io(s);
  return s.mode !== "chord" || s.chordTone === "random" ? [] : s.chordTone === "build" ? i : i.filter(([, r]) => r.endsWith(s.chordTone));
}
function ku(s) {
  const i = wr(s), r = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return s.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${s.box ? "Valitse lisää kieliä tai toinen boksi." : r}` : s.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${r}` : s.mode !== "interval" && !s.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${r}`;
  const l = ek(s).filter(([c]) => !i.some((d) => Ze(d.midi - s.root) === c));
  return l.length ? `Valitulta alueelta puuttuu soinnun ${l.map(([, c]) => c + ". aste").join(" ja ")}. ${r}` : s.mode === "interval" && !Bf(s, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Bn(s) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${r}` : null;
}
function tk(s, i) {
  const r = [...new Map([...i].sort((l, c) => l.midi - c.midi || l.string - c.string).map((l) => [l.midi, l])).values()];
  return s.order === "down" ? r.reverse() : r;
}
function zf(s) {
  return Bn(s) ? new Set(wr(s).map((i) => i.midi)).size : s.rounds;
}
function nk(s, i) {
  return s.hints === "always" ? 2 : s.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function hs(s, i, r = Math.random) {
  if (!s.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const l = i.reduce((f, m) => f + m, 0), c = Math.min(0.999999999, Math.max(0, r()));
  if (!(l > 0)) return s[Math.floor(c * s.length)];
  let d = c * l;
  for (let f = 0; f < s.length; f++)
    if (d -= i[f], d < 0) return s[f];
  return s.at(-1);
}
const _h = (s, i) => s.mode === "caged" ? `caged:${s.root}:${s.shape}:${i}` : s.mode === "chord" ? `chord:${s.root}:${s.chord}:${i}:${s.activity}` : `scale:${s.root}:${s.scale}:${i}:${s.activity}`;
function Oi(s, i) {
  const r = s.filter((l) => !i(l));
  return r.length ? r : s;
}
function ik(s, i, r = {}, l, c = Math.random) {
  const d = ku(s);
  if (d) throw new Error(d);
  const f = Rf(s), m = Di(s), v = f === "pitch", y = (F) => s.weak ? Kv(r[Of({ input: m, check: f, hint: !1, item: F })]) : 1, p = (F) => hs(F, F.map(() => 1), c), g = wr(s), x = { check: f, sound: [], choices: "position" };
  if (s.mode === "notes") {
    const F = Oi(g, (q) => !!l && tt(q) === tt(l.position)), A = hs(F, F.map((q) => y(`notes:${tt(q)}`)), c), U = Fe(A.midi, s.flats, v);
    return {
      ...x,
      position: A,
      midi: A.midi,
      name: U,
      item: `notes:${tt(A)}`,
      prompt: `Etsi ${U} ${Ou[A.string]}.`
    };
  }
  if (s.mode === "ear-note") {
    const F = (oe) => `ear-note:${Ze(oe.midi)}${s.reference ? ":ref" : ""}`, A = Oi(g, (oe) => !!l && Ze(oe.midi) === Ze(l.midi)), U = hs(A, A.map((oe) => y(F(oe))), c), q = s.reference ? 57 + 12 * Math.round((U.midi - 57) / 12) : void 0;
    return {
      ...x,
      position: U,
      midi: U.midi,
      name: Fe(U.midi, s.flats),
      item: F(U),
      choices: "note",
      reference: q,
      sound: q === void 0 ? [U.midi] : [q, U.midi],
      prompt: s.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (s.mode === "repeat") {
    const F = Oi(g, (U) => !!l && U.midi === l.midi), A = hs(F, F.map((U) => y(`repeat:${U.midi}`)), c);
    return {
      ...x,
      position: A,
      midi: A.midi,
      name: Fe(A.midi, s.flats, !0),
      item: `repeat:${A.midi}`,
      sound: [A.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (s.mode === "interval") {
    const F = Oi(Bf(s, g), (q) => l?.interval === q.iv && l?.direction === q.direction), A = hs(F, F.map((q) => y(`interval:${q.iv}:${q.direction}`)), c), U = p(Oi(A.pairs, (q) => l?.reference === q.reference.midi));
    return {
      ...x,
      position: U.target,
      midi: U.target.midi,
      name: Fe(U.target.midi, s.flats, !0),
      item: `interval:${A.iv}:${A.direction}`,
      interval: A.iv,
      direction: A.direction,
      reference: U.reference.midi,
      sound: [U.reference.midi, U.target.midi],
      prompt: `Kuulet ${A.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Fe(U.reference.midi, s.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const S = io(s);
  let M, w = 0;
  if (Bn(s)) {
    const F = tk(s, g);
    w = F.length, M = F[i % F.length];
  } else {
    const F = S.filter(([q]) => g.some((oe) => Ze(oe.midi - s.root) === q)), A = s.mode === "chord" && s.chordTone !== "random" ? s.chordTone === "build" ? [S[i % S.length]] : S.filter(([, q]) => q.endsWith(s.chordTone)) : Oi(F, ([q]) => l?.interval === q), [U] = hs(A, A.map(([q]) => y(_h(s, q))), c);
    M = p(Oi(g.filter((q) => Ze(q.midi - s.root) === U), (q) => !!l && tt(q) === tt(l.position)));
  }
  const E = Ze(M.midi - s.root), $ = S.find(([F]) => F === E)[1], I = mr(s.root, E, $), V = v ? I + Sv(M.midi, I) : I, B = s.mode === "scale" ? `${mi(s.root)}-${Be.SCALES[s.scale].name}${s.box ? `, boksi ${s.box}` : ""}` : s.mode === "caged" ? `${mi(s.root)}-duurisointu, ${s.shape}-muoto` : Sf(s.root, s.chord), z = s.mode !== "caged" && s.activity === "degree", J = z ? `${B}: mikä aste on ${I}?` : w ? `${B} ${s.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % w + 1}/${w}: ${$}. aste (${V}).` : `${B}: etsi ${$}. aste${v ? ` (${V})` : ""}.`;
  return {
    ...x,
    position: M,
    midi: M.midi,
    name: V,
    item: _h(s, E),
    prompt: J,
    degree: $,
    interval: E,
    choices: z ? "degree" : "position"
  };
}
function yu(s, i, r) {
  return Number.isInteger(i) && (r === "class" ? Ze(s) === Ze(i) : s === i);
}
function Vf(s, i, r) {
  return yu(i.midi, r.midi, i.check) ? s.mode === "notes" ? r.string === i.position.string : Zv(s) ? wr(s).some((l) => tt(l) === tt(r)) : !0 : !1;
}
function sk(s, i) {
  const r = Bi(s);
  return ws(r.strings, r.min, r.max).filter((l) => Vf(s, i, l));
}
const $t = (s, i, r) => ({ ...s, label: i, kind: r }), rk = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function ak(s, i, r) {
  if (r <= 0) return { marks: [], text: "" };
  const l = r >= 2, c = Bi(s), d = ws(c.strings, c.min, c.max), f = sk(s, i);
  if (s.mode === "notes") {
    if (l) return { marks: f.map(($) => $t($, i.name, "answer")), text: `${i.name} on ${wf[i.position.string]}: ${Fi(i.position.fret)}.` };
    const w = d.find(($) => $.string === i.position.string), E = Fe(w.midi, s.flats);
    return {
      marks: [$t(w, E, "anchor")],
      text: `Apupiste: ${Ev[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${E}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (s.mode === "ear-note")
    return l ? { marks: [$t(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [$t(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${rn[i.position.string]}-kieli, ${Fi(i.position.fret)}.` };
  if (s.mode === "repeat")
    return l ? { marks: f.map((w) => $t(w, Fe(w.midi, s.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${Ou[i.position.string]}.` };
  if (s.mode === "interval") {
    const w = Fe(i.reference, s.flats, !0), E = d.filter(($) => $.midi === i.reference).map(($) => $t($, w, "anchor"));
    return l ? {
      marks: [...E, ...f.map(($) => $t($, Fe($.midi, s.flats, !0), "answer"))],
      text: `${rk(pr[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${i.name}.`
    } : { marks: E, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = wr(s), v = io(s), y = (w) => v.find(([E]) => E === Ze(w.midi - s.root))?.[1] ?? "", p = mr(s.root, i.interval, i.degree), g = m.filter((w) => Ze(w.midi - s.root) === 0), x = (w) => f.some((E) => tt(E) === tt(w)), S = `${i.degree}. aste on ${p}.`;
  if (s.mode === "caged")
    return l ? { marks: m.map((w) => $t(w, y(w), x(w) ? "answer" : "shape")), text: S } : { marks: m.map((w) => $t(w, "", "shape")), text: `${s.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const M = s.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const w = m.filter((E) => Ze(E.midi) === Ze(i.midi));
    return l ? { marks: [...(i.interval === 0 ? [] : g).map((E) => $t(E, "1", "anchor")), ...w.map((E) => $t(E, i.degree, "answer"))], text: `${p} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: w.map((E) => $t(E, p, "shape")), text: `Katso ${M} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((E) => $t(E, "1", "anchor")), ...w.map((E) => $t(E, p, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${p} kohdalle.`
    };
  }
  return l ? { marks: [...g.filter((w) => !x(w)).map((w) => $t(w, "1", "anchor")), ...f.map((w) => $t(w, i.degree, "answer"))], text: S } : i.interval === 0 ? { marks: [], text: `1. aste on ${M} perussävel ${mi(s.root)}.` } : { marks: g.map((w) => $t(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class ok {
  constructor(i, r, l, c = () => performance.now(), d = Math.random) {
    this.settings = i, this.stats = r, this.record = l, this.now = c, this.random = d, this.total = zf(i);
  }
  settings;
  stats;
  record;
  now;
  random;
  phase = "idle";
  question;
  index = 0;
  results = [];
  errors = 0;
  started = 0;
  /** 0 = ei vihjettä, 1 = apupiste, 2 = vastaus. Arvo ei laske kysymyksen aikana. */
  hintLevel = 0;
  /** Mikrofonin vakaat, tehtävästä eriävät havainnot tässä kysymyksessä. */
  mismatches = 0;
  /** Kierroksen pituus; 0 = vapaa harjoittelu. */
  total;
  pendingMismatch = !1;
  pausedAt = 0;
  prior = "active";
  id = globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + Math.random();
  get isLast() {
    return this.total > 0 && this.index >= this.total;
  }
  /** Onko nykyiseen kysymykseen jo vastattu oikein (myös tauolla palautteen aikana). */
  get answered() {
    return this.index > 0 && this.results.at(-1)?.id === `${this.id}:${this.index}`;
  }
  start() {
    this.phase === "idle" && this.next();
  }
  next() {
    if (["idle", "feedback"].includes(this.phase)) {
      if (this.isLast) {
        this.phase = "done";
        return;
      }
      this.question = ik(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = nk(this.settings, this.index), this.started = this.now(), this.phase = "active";
    }
  }
  pause() {
    ["active", "feedback"].includes(this.phase) && (this.prior = this.phase, this.pausedAt = this.now(), this.phase = "paused");
  }
  resume() {
    this.phase === "paused" && (this.started += this.now() - this.pausedAt, this.phase = this.prior);
  }
  /** Vihjeen käyttö jää voimaan, vaikka vihje piilotettaisiin näkyvistä. */
  useHint(i) {
    this.phase === "active" && (this.hintLevel = Math.max(this.hintLevel, Math.min(2, Math.round(i))));
  }
  /** heldMs: kuinka kauan mikrofonin sävel oli soinut ennen hyväksymistä. Se ei kuulu vastausaikaan. */
  answer(i, r, l, c = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const d = this.question;
    if (!(r === "degree" ? i === d.interval : r === "note" ? yu(d.midi, i, "class") : r === "board" ? !!l && Vf(this.settings, d, l) : yu(d.midi, i, d.check)))
      return r === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = r === "board" ? l : void 0, v = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${tt(m)}` : d.item,
      mode: this.settings.mode,
      input: r,
      check: d.check,
      expected: d.midi,
      played: i,
      first: this.errors === 0,
      errors: this.errors,
      ms: Math.max(0, this.now() - this.started - Math.max(0, c)),
      hint: this.hintLevel > 0,
      hintLevel: this.hintLevel,
      mismatches: this.mismatches,
      at: Date.now()
    };
    return m ? v.position = tt(m) : this.settings.mode === "notes" && (v.position = tt(d.position)), this.results.push(v), this.record(v), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function gu(s) {
  const i = s.filter((r) => !r.hint);
  return {
    count: s.length,
    first: s.filter((r) => r.first).length,
    solo: i.length,
    soloFirst: i.filter((r) => r.first).length,
    guided: s.length - i.length,
    ms: s.reduce((r, l) => r + l.ms, 0)
  };
}
const xu = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], vs = (s) => xu.find(([i]) => i === s)?.[1] ?? s;
function Ht({ label: s, children: i }) {
  const r = b.useId();
  return /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ o.jsx("label", { htmlFor: r, children: s }),
    b.cloneElement(i, { id: r })
  ] });
}
function Ah({ legend: s, name: i, value: r, options: l, onChange: c, disabled: d }) {
  return /* @__PURE__ */ o.jsxs("fieldset", { className: "choice", disabled: d, children: [
    /* @__PURE__ */ o.jsx("legend", { children: s }),
    /* @__PURE__ */ o.jsx("div", { className: "choice-row", children: l.map((f) => /* @__PURE__ */ o.jsxs("label", { className: f.value === r ? "selected" : "", children: [
      /* @__PURE__ */ o.jsx("input", { type: "radio", name: i, value: f.value, checked: f.value === r, onChange: () => c(f.value) }),
      /* @__PURE__ */ o.jsxs("span", { children: [
        /* @__PURE__ */ o.jsx("strong", { children: f.title }),
        /* @__PURE__ */ o.jsx("small", { children: f.summary })
      ] })
    ] }, f.value)) })
  ] });
}
function Ph(s) {
  const i = Bi(s), r = zf(s), l = Di(s), c = l === "mic" ? "soita kitaralla" : l === "board" ? "vastaa otelaudalta" : l === "note" ? "vastaa sävelnimellä" : "vastaa asteella", d = i.fixed === "shape" ? `${s.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${s.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${no[s.hints].title} · ${c} · ${Bn(s) ? `yksi läpisoitto, ${r} säveltä` : r ? `${r} kysymystä` : "vapaa harjoittelu"} · ${d}${f}`;
}
function Rh({ s, change: i, locked: r, problem: l }) {
  const c = b.useId(), d = (p, g) => i({ ...s, [p]: g }), f = Bi(s), m = Di(s) === "note" || Di(s) === "degree", v = ["scale", "chord", "caged"].includes(s.mode), y = ["notes", "ear-note", "repeat"].includes(s.mode);
  return /* @__PURE__ */ o.jsxs("fieldset", { className: "settings", disabled: r, children: [
    /* @__PURE__ */ o.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ o.jsx(Ht, { label: "Harjoitus", children: /* @__PURE__ */ o.jsx("select", { value: s.mode, onChange: (p) => d("mode", p.target.value), children: xu.map(([p, g]) => /* @__PURE__ */ o.jsx("option", { value: p, children: g }, p)) }) }),
      /* @__PURE__ */ o.jsx("p", { className: "mode-note", children: xu.find(([p]) => p === s.mode)[2] })
    ] }),
    v && /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ o.jsx(Ht, { label: s.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ o.jsx("select", { value: s.root, onChange: (p) => d("root", Number(p.target.value)), children: Be.CHROM.map((p, g) => /* @__PURE__ */ o.jsx("option", { value: g, children: p }, p)) }) }),
      s.mode === "scale" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(Ht, { label: "Asteikko", children: /* @__PURE__ */ o.jsx("select", { value: s.scale, onChange: (p) => d("scale", p.target.value), children: Object.entries(Be.SCALES).map(([p, g]) => /* @__PURE__ */ o.jsx("option", { value: p, children: g.name }, p)) }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ o.jsxs("select", { value: s.box, onChange: (p) => d("box", Number(p.target.value)), children: [
          /* @__PURE__ */ o.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((p) => /* @__PURE__ */ o.jsxs("option", { value: p, children: [
            "Boksi ",
            p
          ] }, p))
        ] }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Sävelten järjestys", children: /* @__PURE__ */ o.jsxs("select", { value: s.order, onChange: (p) => d("order", p.target.value), children: [
          /* @__PURE__ */ o.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ o.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ o.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      s.mode === "chord" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(Ht, { label: "Sointutyyppi", children: /* @__PURE__ */ o.jsx("select", { value: s.chord, onChange: (p) => d("chord", p.target.value), children: Object.entries(Ii).map(([p, g]) => /* @__PURE__ */ o.jsx("option", { value: p, children: g.name }, p)) }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ o.jsxs("select", { value: s.chordTone, onChange: (p) => d("chordTone", p.target.value), children: [
          /* @__PURE__ */ o.jsxs("option", { value: "build", children: [
            "Rakenna: 1 → 3 → 5",
            s.chord === "dom7" ? " → ♭7" : ""
          ] }),
          /* @__PURE__ */ o.jsx("option", { value: "random", children: "Satunnainen sointusävel" }),
          /* @__PURE__ */ o.jsx("option", { value: "1", children: "Perussävel · 1" }),
          /* @__PURE__ */ o.jsxs("option", { value: "3", children: [
            "Terssi · ",
            s.chord === "min" ? "♭3" : "3"
          ] }),
          /* @__PURE__ */ o.jsx("option", { value: "5", children: "Kvintti · 5" }),
          s.chord === "dom7" && /* @__PURE__ */ o.jsx("option", { value: "7", children: "Septimi · ♭7" })
        ] }) })
      ] }),
      s.mode === "caged" ? /* @__PURE__ */ o.jsx(Ht, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ o.jsx("select", { value: s.shape, onChange: (p) => d("shape", p.target.value), children: ["C", "A", "G", "E", "D"].map((p) => /* @__PURE__ */ o.jsxs("option", { value: p, children: [
        p,
        "-muoto"
      ] }, p)) }) }) : /* @__PURE__ */ o.jsx(Ht, { label: "Tehtävä", children: /* @__PURE__ */ o.jsxs("select", { value: s.activity, onChange: (p) => d("activity", p.target.value), children: [
        /* @__PURE__ */ o.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ o.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    s.mode === "interval" && /* @__PURE__ */ o.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ o.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ o.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((p) => /* @__PURE__ */ o.jsxs("label", { children: [
        /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: s.intervals.includes(p), onChange: (g) => d("intervals", g.target.checked ? [...s.intervals, p] : s.intervals.filter((x) => x !== p)) }),
        pr[p]
      ] }, p)) }),
      /* @__PURE__ */ o.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ o.jsx(Ht, { label: "Intervallin suunta", children: /* @__PURE__ */ o.jsxs("select", { value: s.direction, onChange: (p) => d("direction", p.target.value), children: [
        /* @__PURE__ */ o.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ o.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ o.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ o.jsx(
      Ah,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: s.hints,
        onChange: (p) => d("hints", p),
        options: ["off", "always", "fade"].map((p) => ({ value: p, ...no[p] }))
      }
    ),
    m ? /* @__PURE__ */ o.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ o.jsx(Ah, { legend: "Vastaustapa", name: `${c}-input`, value: s.input, onChange: (p) => d("input", p), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ o.jsx(Ht, { label: "Kierroksen pituus", children: /* @__PURE__ */ o.jsxs("select", { value: s.rounds, disabled: Bn(s), onChange: (p) => d("rounds", Number(p.target.value)), children: [
          /* @__PURE__ */ o.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ o.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ o.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ o.jsx(Ht, { label: "Vastausten tarkistus", children: /* @__PURE__ */ o.jsxs("select", { value: Bn(s) ? "pitch" : s.check, disabled: Bn(s), onChange: (p) => d("check", p.target.value), children: [
          /* @__PURE__ */ o.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ o.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ o.jsxs("select", { value: String(s.flats), onChange: (p) => d("flats", p.target.value === "true"), children: [
          /* @__PURE__ */ o.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ o.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Bn(s) && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      f.fixed ? /* @__PURE__ */ o.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        f.fixed === "shape" ? `${s.shape}-muoto` : `Boksi ${s.box}`,
        " määrää harjoitusalueen: nauhat ",
        f.min,
        "–",
        f.max,
        "."
      ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((p) => /* @__PURE__ */ o.jsxs("button", { type: "button", "aria-pressed": s.min === 0 && s.max === p, onClick: () => i({ ...s, min: 0, max: p }), children: [
          "Nauhat 0–",
          p,
          p === 24 ? " · koko otelauta" : ""
        ] }, p)) }),
        /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ o.jsx(Ht, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ o.jsx("input", { type: "number", min: "0", max: "24", value: s.min, onChange: (p) => d("min", Number(p.target.value)) }) }),
          /* @__PURE__ */ o.jsx(Ht, { label: "Viimeinen nauha", children: /* @__PURE__ */ o.jsx("input", { type: "number", min: s.min, max: "24", value: s.max, onChange: (p) => d("max", Number(p.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ o.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ o.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ o.jsx("div", { className: "check-row", children: rn.map((p, g) => /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: s.strings.includes(g), onChange: (x) => d("strings", x.target.checked ? [...s.strings, g] : s.strings.filter((S) => S !== g)) }),
          g + 1,
          " · ",
          p
        ] }, p)) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "check-row", children: [
        y && /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: s.accidentals, onChange: (p) => d("accidentals", p.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        s.mode === "ear-note" && /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: s.reference, onChange: (p) => d("reference", p.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: s.weak, onChange: (p) => d("weak", p.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: s.advance, onChange: (p) => d("advance", p.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    l && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: l })
  ] });
}
const Lh = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function lk(s) {
  return s && Object.hasOwn(Lh, s) ? Lh[s] : null;
}
const uk = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function ck({ onSelect: s }) {
  return /* @__PURE__ */ o.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ o.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ o.jsx("div", { className: "learning-grid", children: uk.map((i) => /* @__PURE__ */ o.jsxs("button", { type: "button", className: "learning-card", onClick: () => s(i.id), children: [
      /* @__PURE__ */ o.jsx("span", { className: "learning-number", "aria-hidden": "true", children: i.number }),
      /* @__PURE__ */ o.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ o.jsx("strong", { children: i.title }),
        /* @__PURE__ */ o.jsx("span", { children: i.description }),
        /* @__PURE__ */ o.jsx("small", { children: i.example })
      ] }),
      /* @__PURE__ */ o.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, i.id)) })
  ] });
}
function dk({ onBack: s, onNotes: i }) {
  return /* @__PURE__ */ o.jsxs("section", { className: "learning-home ear-exercise-menu", "aria-labelledby": "ear-exercise-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
    /* @__PURE__ */ o.jsx("h2", { id: "ear-exercise-title", children: "Sävelkorva ja otelauta" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Valitse harjoitus. Voit aloittaa sävelten paikoista tai opetella kuuntelemalla." }),
    /* @__PURE__ */ o.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "learning-card", onClick: i, children: [
        /* @__PURE__ */ o.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ o.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Sävelten etsintä" }),
          /* @__PURE__ */ o.jsx("span", { children: "Etsi seitsemän eri sävelen sijainnit kitaran otelaudalta. Aloita C-sävelestä." }),
          /* @__PURE__ */ o.jsx("small", { children: "Avaa harjoitus" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ o.jsxs("a", { className: "learning-card", href: "riffikaiku.html", children: [
        /* @__PURE__ */ o.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "02" }),
        /* @__PURE__ */ o.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Riffikaiku (beta)" }),
          /* @__PURE__ */ o.jsx("span", { children: "Kuuntele lyhyt kitarariffi ja toista se virtuaalikitaralla tai oikealla kitaralla." }),
          /* @__PURE__ */ o.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ o.jsxs("a", { className: "learning-card", href: "pelit/ensikeikka/", children: [
        /* @__PURE__ */ o.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "03" }),
        /* @__PURE__ */ o.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Ensikeikka (beta)" }),
          /* @__PURE__ */ o.jsxs("span", { children: [
            "Kuuntele pelin ",
            9,
            " kappaletta ja löydä melodian kotisävel."
          ] }),
          /* @__PURE__ */ o.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const hk = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, ju = 100, Kf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function Bu(s) {
  if (s === null || s.trim() === "") return ju;
  const i = Number(s);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : ju;
}
function fk() {
  try {
    return Bu(localStorage.getItem(Kf));
  } catch {
    return ju;
  }
}
function mk(s) {
  try {
    localStorage.setItem(Kf, String(Bu(String(s))));
  } catch {
  }
}
function Yl(s, i, r = !0) {
  return r ? hk[s] * Bu(String(i)) / 100 : 0;
}
function Uf(s = () => new Audio()) {
  try {
    const i = s();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Hf = 0.12, pk = 2e3, Wf = 3, Oh = 1e-3, vk = Hf, $h = 1500, kk = 4e3;
function Gf(s) {
  return s.readyState >= Wf && !s.seeking;
}
function Yf(s) {
  return s.every(Gf);
}
function yk(s) {
  let i = 0;
  for (const r of s)
    if (!Gf(r))
      try {
        const l = r.play();
        r.pause(), l && typeof l.catch == "function" && l.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function gk(s, i, r, l = {
  set: (c, d) => setTimeout(c, d),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const d = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let f = !1, m = null;
    const v = l.set(() => y("aikakatkaisu"), i);
    function y(x) {
      if (!f) {
        f = !0, l.clear(v), m !== null && l.clear(m);
        for (const S of s) for (const M of d) S.removeEventListener(M, p);
        c(x);
      }
    }
    function p() {
      r() ? y("ohitettu") : s.some((x) => x.error) ? y("virhe") : Yf(s) && y("valmis");
    }
    const g = () => {
      p(), f || (m = l.set(g, 50));
    };
    for (const x of s) for (const S of d) x.addEventListener(S, p);
    p(), f || (m = l.set(g, 50));
  });
}
function xk(s, i = !1) {
  return i ? !0 : s.atLoopBoundary || s.drift <= Hf || s.seeking || s.readyState < Wf ? !1 : s.msSinceLastFix >= pk;
}
const jk = 1.5, wk = 0.4, Sk = 0.5;
let wu = null, Ek = null;
function Nk(s) {
  return wu !== null ? wu : (Ek ??= Uf()) ? 0 : wk;
}
class Qf {
  constructor(i = Nk()) {
    this.latency = i;
  }
  latency;
  lastFix = /* @__PURE__ */ new WeakMap();
  holdUntil = -1 / 0;
  /**
   * Pidättää korjauskelaukset hetkeen until (performance.now) asti, esimerkiksi toiston alun
   * vakiintumisen ajaksi. Pakotettu tahdistus (käyttäjän kelaus, raidan päälle kytkentä) tehdään silti.
   */
  hold(i) {
    this.holdUntil = i;
  }
  /**
   * Palauttaa true, jos raita kelattiin. force = toiston alku, käyttäjän kelaus tai raidan päälle kytkentä.
   * tolerance = ero (s), jota pienempää ei kelata (toiston alussa START_ALIGN_TOLERANCE_SECONDS).
   */
  align(i, r, l = !1, c = performance.now(), d = Oh) {
    if (r.readyState < 1 || i.readyState < 1 || !l && (r.paused || i.paused) || !l && c < this.holdUntil) return !1;
    const f = r.currentTime - i.currentTime, m = Math.abs(f), v = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, y = this.lastFix.get(r);
    if (!xk({
      drift: m,
      atLoopBoundary: v,
      seeking: r.seeking,
      readyState: r.readyState,
      msSinceLastFix: y === void 0 ? 1 / 0 : c - y
    }, l)) return !1;
    const p = !i.paused;
    !l && p && y !== void 0 && (this.latency = Math.min(jk, Math.max(0, this.latency - Sk * f)), wu = this.latency);
    let g = i.currentTime + (p ? this.latency : 0);
    if (Number.isFinite(r.duration) && (g = Math.min(g, Math.max(0, r.duration - 0.05))), Math.abs(r.currentTime - g) < Math.max(d, Oh)) return !1;
    try {
      r.currentTime = g;
    } catch {
      return !1;
    }
    return p ? this.lastFix.set(r, c) : this.lastFix.delete(r), !0;
  }
}
function Ck(s = globalThis.navigator) {
  return s ? /iPhone|iPad|iPod/.test(s.userAgent) || s.platform === "MacIntel" && s.maxTouchPoints > 1 : !1;
}
function Tk(s = Ck(), i = () => Uf()) {
  return s ? "webaudio" : i() ? "element" : "webaudio";
}
function Mk(s = globalThis.navigator) {
  const i = s?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const bk = () => {
  const s = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!s) throw new Error("Web Audio API puuttuu");
  return new s();
};
class _k {
  constructor(i = bk, r = globalThis.navigator) {
    this.create = i, this.nav = r;
  }
  create;
  nav;
  context = null;
  gains = /* @__PURE__ */ new WeakMap();
  /** Viimeisin virhe käyttäjälle ja diagnostiikalle: virheitä ei niellä hiljaa. */
  lastError = "";
  /** Web Audion tila ('running', 'suspended', 'interrupted' iOS:llä, 'closed') tai 'none'. */
  get state() {
    return this.context?.state ?? "none";
  }
  /** Kutsutaan käyttäjän painalluksesta ennen play()-kutsuja. */
  unlock() {
    try {
      try {
        Mk(this.nav);
      } catch (i) {
        this.lastError = "Ääni-istunnon asetus epäonnistui: " + String(i);
      }
      return (!this.context || this.context.state === "closed") && (this.context = this.create(), this.gains = /* @__PURE__ */ new WeakMap()), this.context.state !== "running" && this.context.resume().catch((i) => {
        this.lastError = "Web Audio ei käynnistynyt: " + String(i);
      }), !0;
    } catch (i) {
      return this.lastError = "Web Audio ei ole käytettävissä: " + String(i), !1;
    }
  }
  /** Kytkee elementin yhden kerran: elementin oma ääni kulkee sen jälkeen vain GainNoden kautta. */
  route(i) {
    if (this.gains.has(i)) return !0;
    if (!this.context) return !1;
    try {
      const r = this.context.createMediaElementSource(i), l = this.context.createGain();
      return r.connect(l), l.connect(this.context.destination), this.gains.set(i, l), !0;
    } catch (r) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(r), !1;
    }
  }
  routed(i) {
    return !!i && this.gains.has(i);
  }
  setLevel(i, r) {
    const l = this.gains.get(i);
    l && (l.gain.value = r);
  }
  /** Raidan nykyinen GainNode-taso tai null, jos raitaa ei ole kytketty. */
  level(i) {
    const r = i ? this.gains.get(i) : void 0;
    return r ? r.gain.value : null;
  }
  close() {
    const i = this.context;
    this.context = null, this.gains = /* @__PURE__ */ new WeakMap(), i?.close().catch(() => {
    });
  }
}
const Ak = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Pk = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function Ih(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Jf() {
  const s = b.useRef(null), i = b.useRef(null), [r, l] = b.useState(!1), [c, d] = b.useState(!1), [f, m] = b.useState(!1), [v, y] = b.useState(0), [p, g] = b.useState(0), [x, S] = b.useState(""), M = b.useRef(new Qf());
  function w(B = !1) {
    const z = s.current, J = i.current;
    !z || !J || !Number.isFinite(z.currentTime) || M.current.align(z, J, B);
  }
  function E() {
    s.current?.pause(), i.current?.pause(), l(!1);
  }
  async function $() {
    const B = s.current, z = i.current;
    if (!(!B || !z)) {
      if (r) {
        E();
        return;
      }
      S(""), z.muted = !c, z.volume = 0.55, B.volume = 0.75, w(!0);
      try {
        await Promise.all(c ? [B.play(), z.play()] : [B.play()]), w(), l(!0);
      } catch {
        E(), S("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function I(B) {
    const z = s.current, J = i.current;
    if (!(!z || !J || !Number.isFinite(B))) {
      z.currentTime = B;
      try {
        J.currentTime = B;
      } catch {
      }
      y(B);
    }
  }
  function V(B) {
    const z = s.current, J = i.current;
    if (d(B), !!J) {
      if (J.muted = !B, !B) {
        J.pause();
        return;
      }
      !z || !r || (w(!0), J.play().catch(() => S("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return b.useEffect(() => {
    const B = () => {
      document.hidden && (s.current?.pause(), i.current?.pause(), l(!1));
    };
    return document.addEventListener("visibilitychange", B), () => {
      document.removeEventListener("visibilitychange", B), s.current?.pause(), i.current?.pause();
    };
  }, []), /* @__PURE__ */ o.jsxs("div", { className: "backing-track-mixer", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "backing-track-heading", children: [
      /* @__PURE__ */ o.jsx("strong", { children: "Am-harjoitustausta" }),
      /* @__PURE__ */ o.jsxs("div", { className: "backing-track-toggles", children: [
        /* @__PURE__ */ o.jsxs("label", { className: "guitar-toggle", children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: c,
              onChange: (B) => V(B.target.checked)
            }
          ),
          /* @__PURE__ */ o.jsx("span", { children: "Kitara kuuluu" })
        ] }),
        /* @__PURE__ */ o.jsxs("label", { className: "guitar-toggle", children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: f,
              onChange: (B) => m(B.target.checked)
            }
          ),
          /* @__PURE__ */ o.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ o.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        $();
      }, children: r ? "■ Tauko" : "▶ Soita" }),
      /* @__PURE__ */ o.jsx(
        "input",
        {
          "aria-label": "Siirry kappaleessa",
          type: "range",
          min: 0,
          max: p > 0 ? p : 1,
          step: 0.1,
          value: Math.min(v, p > 0 ? p : 1),
          disabled: !p,
          onChange: (B) => I(Number(B.target.value))
        }
      ),
      /* @__PURE__ */ o.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        Ih(v),
        " / ",
        Ih(p)
      ] })
    ] }),
    /* @__PURE__ */ o.jsx(
      "audio",
      {
        ref: s,
        preload: "metadata",
        src: Ak,
        loop: f,
        onLoadedMetadata: (B) => g(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          y(B.currentTarget.currentTime), B.currentTarget.paused || w();
        },
        onEnded: () => {
          s.current?.loop || (i.current?.pause(), l(!1), y(p));
        },
        onPause: () => {
          i.current?.pause(), l(!1);
        },
        onError: () => S("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ o.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: Pk,
        muted: !0,
        loop: f,
        onLoadedMetadata: () => {
          const B = s.current, z = i.current;
          B?.duration && z?.duration && Math.abs(B.duration - z.duration) > 0.15 && S("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => S("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    x && /* @__PURE__ */ o.jsx("p", { className: "backing-error", role: "alert", children: x }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Rk = /audio\s*session|category/i, Lk = /fully active|not active|inactive|focus|detached/i;
function Xf(s, i = globalThis.navigator) {
  const r = s;
  if (r?.name !== "InvalidStateError" || !Zf(i)) return !1;
  const l = typeof r.message == "string" ? r.message : "";
  return Rk.test(l) ? !0 : !Lk.test(l);
}
function Zf(s) {
  return s?.audioSession;
}
function Su(s, i) {
  try {
    return s.type = i, !0;
  } catch {
    return !1;
  }
}
function qf(s) {
  try {
    return s.type;
  } catch {
    return "";
  }
}
let Qa = null;
function Fh(s) {
  s.ended || (s.ended = !0, Qa === s && (Qa = null), s.page?.removeEventListener?.("pagehide", s.leave), qf(s.session) === s.expected && Su(s.session, !s.previous || s.previous === "play-and-record" ? "auto" : s.previous));
}
function Ok(s = globalThis.navigator, i = globalThis) {
  const r = Zf(s);
  if (!r) {
    let f = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      f = !0;
    }, get released() {
      return f;
    } };
  }
  let l = Qa;
  if (!l || l.ended || l.session !== r) {
    const f = { session: r, page: i, previous: qf(r), expected: "", holders: 0, ended: !1, leave: () => Fh(f) };
    i?.addEventListener?.("pagehide", f.leave), l = Qa = f;
  }
  const c = l;
  c.holders++, Su(r, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !Su(r, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && Fh(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const $k = 4e3;
class Ql extends Error {
  name = "MicSetupError";
}
async function Ik(s, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Ql("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const r = {
    audio: {
      deviceId: s ? { exact: s } : void 0,
      // Selaimen puheenkäsittely vääristäisi kitaran sävelkorkeuden ja vaimentaisi soivan sävelen.
      echoCancellation: !1,
      noiseSuppression: !1,
      autoGainControl: !1,
      // Äänikortin soitintulo voi olla toinen kanava; mono-pyyntö summaisi kanavat puoleen tasoon.
      channelCount: { ideal: 2 }
    },
    video: !1
  }, l = Ok();
  let c;
  try {
    c = await Fk(r, l);
  } catch (f) {
    throw l.release(), f;
  }
  if (l.released)
    throw c.getTracks().forEach((f) => f.stop()), new Ql("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let p;
      await Promise.race([
        d.resume(),
        new Promise((g, x) => {
          p = setTimeout(() => x(new Ql("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), $k);
        })
      ]).finally(() => clearTimeout(p));
    }
    const f = d.createMediaStreamSource(c), m = d, v = c.getAudioTracks?.()[0] ?? c.getTracks()[0], y = v?.getSettings?.() ?? {};
    return {
      context: d,
      source: f,
      stream: c,
      label: v?.label ?? "",
      deviceId: y.deviceId ?? "",
      channelCount: y.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((p) => p.stop()), f.disconnect(), i || m.close().catch(() => {
        }), l.release();
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((m) => m.stop()), i || await d?.close().catch(() => {
    }), l.release(), f;
  }
}
async function Fk(s, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(s);
  } catch (r) {
    if (!Xf(r) || !i.retryWithPlayAndRecord()) throw r;
    return navigator.mediaDevices.getUserMedia(s);
  }
}
async function Dk() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Jl, Dh;
function Bk() {
  if (Dh) return Jl;
  Dh = 1;
  function s(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var r = new Array(this.size * 2), l = 0; l < r.length; l += 2) {
      const y = Math.PI * l / this.size;
      r[l] = Math.cos(y), r[l + 1] = -Math.sin(y);
    }
    this.table = r;
    for (var c = 0, d = 1; this.size > d; d <<= 1)
      c++;
    this._width = c % 2 === 0 ? c - 1 : c, this._bitrev = new Array(1 << this._width);
    for (var f = 0; f < this._bitrev.length; f++) {
      this._bitrev[f] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var v = this._width - m - 2;
        this._bitrev[f] |= (f >>> m & 3) << v;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Jl = s, s.prototype.fromComplexArray = function(r, l) {
    for (var c = l || new Array(r.length >>> 1), d = 0; d < r.length; d += 2)
      c[d >>> 1] = r[d];
    return c;
  }, s.prototype.createComplexArray = function() {
    const r = new Array(this._csize);
    for (var l = 0; l < r.length; l++)
      r[l] = 0;
    return r;
  }, s.prototype.toComplexArray = function(r, l) {
    for (var c = l || this.createComplexArray(), d = 0; d < c.length; d += 2)
      c[d] = r[d >>> 1], c[d + 1] = 0;
    return c;
  }, s.prototype.completeSpectrum = function(r) {
    for (var l = this._csize, c = l >>> 1, d = 2; d < c; d += 2)
      r[l - d] = r[d], r[l - d + 1] = -r[d + 1];
  }, s.prototype.transform = function(r, l) {
    if (r === l)
      throw new Error("Input and output buffers must be different");
    this._out = r, this._data = l, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, s.prototype.realTransform = function(r, l) {
    if (r === l)
      throw new Error("Input and output buffers must be different");
    this._out = r, this._data = l, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, s.prototype.inverseTransform = function(r, l) {
    if (r === l)
      throw new Error("Input and output buffers must be different");
    this._out = r, this._data = l, this._inv = 1, this._transform4();
    for (var c = 0; c < r.length; c++)
      r[c] /= this.size;
    this._out = null, this._data = null;
  }, s.prototype._transform4 = function() {
    var r = this._out, l = this._csize, c = this._width, d = 1 << c, f = l / d << 1, m, v, y = this._bitrev;
    if (f === 4)
      for (m = 0, v = 0; m < l; m += f, v++) {
        const E = y[v];
        this._singleTransform2(m, E, d);
      }
    else
      for (m = 0, v = 0; m < l; m += f, v++) {
        const E = y[v];
        this._singleTransform4(m, E, d);
      }
    var p = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = l / d << 1;
      var x = f >>> 2;
      for (m = 0; m < l; m += f)
        for (var S = m + x, M = m, w = 0; M < S; M += 2, w += d) {
          const E = M, $ = E + x, I = $ + x, V = I + x, B = r[E], z = r[E + 1], J = r[$], F = r[$ + 1], A = r[I], U = r[I + 1], q = r[V], oe = r[V + 1], K = B, H = z, se = g[w], W = p * g[w + 1], re = J * se - F * W, de = J * W + F * se, Y = g[2 * w], ce = p * g[2 * w + 1], te = A * Y - U * ce, T = A * ce + U * Y, N = g[3 * w], ne = p * g[3 * w + 1], me = q * N - oe * ne, Te = q * ne + oe * N, G = K + te, pe = H + T, Me = K - te, De = H - T, ae = re + me, he = de + Te, ue = p * (re - me), xe = p * (de - Te), _e = G + ae, le = pe + he, ye = G - ae, je = pe - he, be = Me + xe, Re = De - ue, $e = Me - xe, Ge = De + ue;
          r[E] = _e, r[E + 1] = le, r[$] = be, r[$ + 1] = Re, r[I] = ye, r[I + 1] = je, r[V] = $e, r[V + 1] = Ge;
        }
    }
  }, s.prototype._singleTransform2 = function(r, l, c) {
    const d = this._out, f = this._data, m = f[l], v = f[l + 1], y = f[l + c], p = f[l + c + 1], g = m + y, x = v + p, S = m - y, M = v - p;
    d[r] = g, d[r + 1] = x, d[r + 2] = S, d[r + 3] = M;
  }, s.prototype._singleTransform4 = function(r, l, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, v = c * 2, y = c * 3, p = f[l], g = f[l + 1], x = f[l + c], S = f[l + c + 1], M = f[l + v], w = f[l + v + 1], E = f[l + y], $ = f[l + y + 1], I = p + M, V = g + w, B = p - M, z = g - w, J = x + E, F = S + $, A = m * (x - E), U = m * (S - $), q = I + J, oe = V + F, K = B + U, H = z - A, se = I - J, W = V - F, re = B - U, de = z + A;
    d[r] = q, d[r + 1] = oe, d[r + 2] = K, d[r + 3] = H, d[r + 4] = se, d[r + 5] = W, d[r + 6] = re, d[r + 7] = de;
  }, s.prototype._realTransform4 = function() {
    var r = this._out, l = this._csize, c = this._width, d = 1 << c, f = l / d << 1, m, v, y = this._bitrev;
    if (f === 4)
      for (m = 0, v = 0; m < l; m += f, v++) {
        const Q = y[v];
        this._singleRealTransform2(m, Q >>> 1, d >>> 1);
      }
    else
      for (m = 0, v = 0; m < l; m += f, v++) {
        const Q = y[v];
        this._singleRealTransform4(m, Q >>> 1, d >>> 1);
      }
    var p = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = l / d << 1;
      var x = f >>> 1, S = x >>> 1, M = S >>> 1;
      for (m = 0; m < l; m += f)
        for (var w = 0, E = 0; w <= M; w += 2, E += d) {
          var $ = m + w, I = $ + S, V = I + S, B = V + S, z = r[$], J = r[$ + 1], F = r[I], A = r[I + 1], U = r[V], q = r[V + 1], oe = r[B], K = r[B + 1], H = z, se = J, W = g[E], re = p * g[E + 1], de = F * W - A * re, Y = F * re + A * W, ce = g[2 * E], te = p * g[2 * E + 1], T = U * ce - q * te, N = U * te + q * ce, ne = g[3 * E], me = p * g[3 * E + 1], Te = oe * ne - K * me, G = oe * me + K * ne, pe = H + T, Me = se + N, De = H - T, ae = se - N, he = de + Te, ue = Y + G, xe = p * (de - Te), _e = p * (Y - G), le = pe + he, ye = Me + ue, je = De + _e, be = ae - xe;
          if (r[$] = le, r[$ + 1] = ye, r[I] = je, r[I + 1] = be, w === 0) {
            var Re = pe - he, $e = Me - ue;
            r[V] = Re, r[V + 1] = $e;
            continue;
          }
          if (w !== M) {
            var Ge = De, Ie = -ae, Ye = pe, ot = -Me, It = -p * _e, it = -p * xe, ze = -p * ue, st = -p * he, At = Ge + It, Vt = Ie + it, Pt = Ye + st, Ve = ot - ze, Qe = m + S - w, P = m + x - w;
            r[Qe] = At, r[Qe + 1] = Vt, r[P] = Pt, r[P + 1] = Ve;
          }
        }
    }
  }, s.prototype._singleRealTransform2 = function(r, l, c) {
    const d = this._out, f = this._data, m = f[l], v = f[l + c], y = m + v, p = m - v;
    d[r] = y, d[r + 1] = 0, d[r + 2] = p, d[r + 3] = 0;
  }, s.prototype._singleRealTransform4 = function(r, l, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, v = c * 2, y = c * 3, p = f[l], g = f[l + c], x = f[l + v], S = f[l + y], M = p + x, w = p - x, E = g + S, $ = m * (g - S), I = M + E, V = w, B = -$, z = M - E, J = w, F = $;
    d[r] = I, d[r + 1] = 0, d[r + 2] = V, d[r + 3] = B, d[r + 4] = z, d[r + 5] = 0, d[r + 6] = J, d[r + 7] = F;
  }, Jl;
}
var zk = Bk();
const Vk = /* @__PURE__ */ lv(zk);
class cr {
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
    return new cr(
      i,
      (r) => new Float32Array(r)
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
    return new cr(
      i,
      (r) => new Float64Array(r)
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
    return new cr(i, (r) => Array(r));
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
  constructor(i, r) {
    if (i < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = i, this._fft = new Vk(Hk(2 * i)), this._bufferSupplier = r, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(i, r = this._bufferSupplier(i.length)) {
    if (i.length !== this._inputLength)
      throw new Error(
        `Input must have length ${this._inputLength} but had length ${i.length}`
      );
    for (let c = 0; c < i.length; c++)
      this._paddedInputBuffer[c] = i[c];
    for (let c = i.length; c < this._paddedInputBuffer.length; c++)
      this._paddedInputBuffer[c] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const l = this._transformBuffer;
    for (let c = 0; c < l.length; c += 2)
      l[c] = l[c] * l[c] + l[c + 1] * l[c + 1], l[c + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let c = 0; c < i.length; c++)
      r[c] = this._inverseBuffer[2 * c];
    return r;
  }
}
function Kk(s) {
  const i = [];
  let r = !1, l = -1 / 0, c = -1;
  for (let d = 1; d < s.length - 1; d++)
    s[d - 1] <= 0 && s[d] > 0 ? (r = !0, c = d, l = s[d]) : s[d - 1] > 0 && s[d] <= 0 ? (r = !1, c !== -1 && i.push(c)) : r && s[d] > l && (l = s[d], c = d);
  return i;
}
function Uk(s, i) {
  const [r, l, c] = [s - 1, s, s + 1], [d, f, m] = [i[r], i[l], i[c]], v = d / 2 - f + m / 2, y = -(d / 2) * (l + c) + f * (r + c) - m / 2 * (r + l), p = d * l * c / 2 - f * r * c + m * r * l / 2, g = -y / (2 * v), x = v * g * g + y * g + p;
  return [g, x];
}
class dr {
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
    return new dr(i, (r) => new Float32Array(r));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new dr(i, (r) => new Float64Array(r));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new dr(i, (r) => Array(r));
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
  constructor(i, r) {
    this._autocorrelator = new cr(i, r), this._nsdfBuffer = r(i);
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
  findPitch(i, r) {
    if (this._belowMinimumVolume(i)) return [0, 0];
    this._nsdf(i);
    const l = Kk(this._nsdfBuffer);
    if (l.length === 0)
      return [0, 0];
    const c = Math.max(...l.map((v) => this._nsdfBuffer[v])), d = l.find(
      (v) => this._nsdfBuffer[v] >= this._clarityThreshold * c
    ), [f, m] = Uk(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [r / f, Math.min(m, 1)];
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
    let r = 0;
    for (let l = 0; l < i.length; l++)
      r += i[l] ** 2;
    return Math.sqrt(r / i.length) < this._minVolumeAbsolute;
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
    let r = 2 * this._nsdfBuffer[0], l;
    for (l = 0; l < this._nsdfBuffer.length && r > 0; l++)
      this._nsdfBuffer[l] = 2 * this._nsdfBuffer[l] / r, r -= i[l] ** 2 + i[i.length - l - 1] ** 2;
    for (; l < this._nsdfBuffer.length; l++)
      this._nsdfBuffer[l] = 0;
  }
}
function Hk(s) {
  return s--, s |= s >> 1, s |= s >> 2, s |= s >> 4, s |= s >> 8, s |= s >> 16, s++, s;
}
function Wk(s) {
  const i = s * 0.17;
  let r = 2048;
  for (; r < i && r < 32768; ) r *= 2;
  return r;
}
const Gk = 0.05, Yk = 1.5;
class Qk {
  constructor(i, r = {}) {
    this.mic = i, this.opts = r;
    const l = i.context, c = Wk(l.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof l.createChannelSplitter == "function" && (this.splitter = l.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let f = 0; f < (this.splitter ? d : 1); f++) {
      const m = l.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(l.sampleRate * Gk))), this.detector = dr.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Jk();
  onset = new Xk();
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
      minClarity: r = 0.9,
      minRms: l = 0.01,
      stabilityMs: c = 240,
      centsTolerance: d = 35,
      minFreq: f = 70,
      maxFreq: m = 1450,
      onFrame: v,
      onStableNote: y
    } = this.opts, p = this.analysers.map((F, A) => (F.getFloatTimeDomainData(this.buffers[A]), Bh(this.buffers[A], this.buffers[A].length - this.shortLength))), g = p.indexOf(Math.max(...p));
    g !== this.channel && p[g] > (p[this.channel] ?? 0) * Yk && (this.channel = g);
    const x = this.buffers[this.channel], S = p[this.channel], M = Zk(x, x.length - this.shortLength), w = { rms: S, peak: M, channel: this.channel, levels: p }, E = S < l, $ = this.onset.feed(S, i, l);
    if (E && Bh(x, 0) < l) {
      this.gate.feed(null, i, c, !0, !1), v?.({ ...w, status: "silent" });
      return;
    }
    const [I, V] = this.detector.findPitch(x, this.mic.context.sampleRate);
    if (!isFinite(I) || V < r) {
      this.gate.feed(null, i, c, E, $), v?.({ ...w, status: E ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if (I < f || I > m) {
      this.gate.feed(null, i, c, E, $), v?.({ ...w, status: "out-of-range", frequency: I, clarity: V });
      return;
    }
    const { midi: B, cents: z } = xv(I);
    if (Math.abs(z) > d) {
      this.gate.feed(null, i, c, E, $), v?.({ ...w, status: "off-pitch", frequency: I, clarity: V, midi: B, cents: z });
      return;
    }
    v?.({ ...w, status: "pitch", frequency: I, clarity: V, midi: B, cents: z });
    const J = this.gate.feed(B, i, c, E, $);
    J !== null && y?.({ midi: B, frequency: I, cents: z, clarity: V, timestamp: i, heldMs: J.heldMs });
  }
}
class Jk {
  constructor(i = 120, r = 80) {
    this.releaseMs = i, this.gapMs = r;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(i, r, l, c, d) {
    if (c ? (this.quietSince ??= r, r - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), i === null)
      return this.current && r - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: r, seen: r }), this.current.seen = r;
    const f = r - this.current.since;
    return f < l ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: f });
  }
}
class Xk {
  constructor(i = 2, r = 300, l = 150) {
    this.ratio = i, this.windowMs = r, this.refractoryMs = l;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(i, r, l) {
    if (r - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: r, rms: i }], !1;
    for (; this.history.length && r - this.history[0].time > this.windowMs; ) this.history.shift();
    const c = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : i;
    return this.history.push({ time: r, rms: i }), i < l * 1.5 || i < c * this.ratio ? !1 : (this.lastOnset = r, this.history = [{ time: r, rms: i }], !0);
  }
}
function Bh(s, i = 0) {
  const r = Math.max(0, i);
  let l = 0;
  for (let c = r; c < s.length; c++) l += s[c] * s[c];
  return Math.sqrt(l / Math.max(1, s.length - r));
}
function Zk(s, i = 0) {
  let r = 0;
  for (let l = Math.max(0, i); l < s.length; l++) {
    const c = Math.abs(s[l]);
    c > r && (r = c);
  }
  return r;
}
const js = (s) => s > 0 ? Math.max(-90, 20 * Math.log10(s)) : -90;
let fs;
function em() {
  return (!fs || fs.state === "closed") && (fs = new AudioContext()), fs;
}
function qk() {
  const s = fs;
  fs = void 0, s?.close().catch(() => {
  });
}
const tm = (s) => s instanceof Error ? s.name : "";
function ey(s) {
  const i = tm(s);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? s.message : Xf(s) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class ty {
  constructor(i = (r) => Ik(r, em)) {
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
  async start(i, r, l) {
    this.stop();
    const c = this.generation;
    let d, f = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (m) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(tm(m))) throw m;
      d = await this.opener(void 0), f = !0;
    }
    if (c !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Qk(d, { ...r });
      const m = () => {
        this.mic === d && (this.stop(), l());
      }, v = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((y) => y.addEventListener("ended", m, { once: !0, signal: v.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && m();
      }, { signal: v.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: f };
    } catch (m) {
      throw this.stop(), m;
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
function nm(s, i) {
  return s !== "on" ? s : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const zh = (s) => Math.max(0, Math.min(1, (js(s) + 60) / 60));
function ny(s) {
  const i = [...s].sort((l, c) => l - c), r = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, r * 3)), noise: r, loud: r > 0.04 };
}
async function Xl(s) {
  const i = () => s.state === "running";
  if (i()) return;
  let r;
  try {
    await Promise.race([
      s.resume(),
      new Promise((l, c) => {
        r = setTimeout(() => c(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    r !== void 0 && clearTimeout(r);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function so(s) {
  const i = s instanceof Error ? s.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : s instanceof Error && s.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Sr {
  constructor(i = em) {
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
  async play(i, r) {
    this.stop();
    const l = this.token, c = this.provide();
    if (await Xl(c), l !== this.token) return !1;
    const d = c.createGain();
    d.connect(c.destination), this.master = d;
    const f = Array.from({ length: 12 }, (y, p) => 1 / (p + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((y, p) => {
      const g = c.createOscillator(), x = c.createGain(), S = c.currentTime + 0.05 + p * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Hl(y), x.gain.setValueAtTime(0, S), x.gain.linearRampToValueAtTime(0.22, S + 0.012), x.gain.exponentialRampToValueAtTime(1e-3, S + 0.7), g.connect(x), x.connect(d), g.start(S), g.stop(S + 0.72), r && this.noteTimers.push(setTimeout(() => {
        l === this.token && r(p);
      }, 50 + p * 800));
    }), !await new Promise((y) => {
      this.settle = y, this.timer = setTimeout(() => y(!0), i.length * 800 + 350);
    }) || l !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], d.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, r, l, c) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, f = this.provide();
    if (await Xl(f), d !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, r)), v = f.createGain();
    v.connect(f.destination), this.master = v;
    const y = Array.from({ length: 12 }, (M, w) => 1 / (w + 1) ** 1.3), p = f.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), g = f.currentTime + 0.05;
    let x = 0;
    return i.forEach((M, w) => {
      if (!Number.isFinite(M.beat) || M.beat < 0 || !Number.isFinite(M.duration) || M.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const E = g + M.beat * m, $ = M.duration * m, I = E + Math.max(0.08, $ * 0.94), V = f.createOscillator(), B = f.createGain();
      p ? V.setPeriodicWave(p) : V.type = "triangle", V.frequency.value = Hl(M.midi), B.gain.setValueAtTime(0, E), B.gain.linearRampToValueAtTime(0.22, E + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, I - 0.01), V.connect(B), B.connect(v), V.start(E), V.stop(I), l && this.noteTimers.push(setTimeout(() => {
        d === this.token && l(w);
      }, 50 + M.beat * m * 1e3));
      const z = i[w + 1]?.beat ?? 1 / 0;
      c && z > M.beat + M.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + M.beat * m * 1e3 + $ * 1e3)), x = Math.max(x, M.beat + M.duration);
    }), !await new Promise((M) => {
      this.settle = M, this.timer = setTimeout(() => M(!0), 50 + x * m * 1e3 + 150);
    }) || d !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], v.disconnect(), this.master = void 0, !0);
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
  async loop(i, r, l = 75) {
    if (this.stop(), !i.length) return !1;
    const c = this.token, d = this.provide();
    if (await Xl(d), c !== this.token) return !1;
    const f = d.createGain();
    f.connect(d.destination), this.master = f;
    const m = Array.from({ length: 12 }, (w, E) => 1 / (E + 1) ** 1.3), v = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let y = 60 / Math.max(40, Math.min(140, l));
    this.adjustLoopTempo = (w) => {
      c === this.token && Number.isFinite(w) && (y = 60 / Math.max(40, Math.min(140, w)));
    };
    const p = 1.6;
    let g = d.currentTime + 0.05, x = 0;
    const S = [], M = () => {
      if (c === this.token) {
        if (g < d.currentTime - 0.02) {
          const w = Math.ceil((d.currentTime - g) / y);
          g += w * y, x = (x + w) % i.length, S.length = 0;
        }
        for (; g < d.currentTime + p; ) {
          const w = i[x], E = x, $ = g, I = d.createOscillator(), V = d.createGain();
          v ? I.setPeriodicWave(v) : I.type = "triangle", I.frequency.value = Hl(w), V.gain.setValueAtTime(0, $), V.gain.linearRampToValueAtTime(0.22, $ + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, $ + y * 0.975), I.connect(V), V.connect(f), I.start($), I.stop($ + y * 0.985), S.push({ at: $, index: E }), g += y, x = (x + 1) % i.length;
        }
        for (; S.length && S[0].at <= d.currentTime + 0.01; ) {
          const w = S.shift();
          r?.(w.index);
        }
      }
    };
    return M(), this.loopTick = setInterval(M, 25), new Promise((w) => {
      this.settle = w;
    });
  }
}
function ki(s, i) {
  let r = 0;
  const l = i.map(([c, d, f]) => {
    const v = { position: c === null || d === null ? null : We(c, d), beat: r, duration: f };
    return r += f, v;
  });
  return { label: s, events: l, beats: r };
}
function Zl(s, ...i) {
  let r = 0;
  const l = i.flatMap((c) => {
    const d = c.events.map((f) => ({ ...f, beat: f.beat + r }));
    return r += c.beats, d;
  });
  return { label: s, events: l, beats: r };
}
const Vh = ki("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), Kh = ki("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), iy = ki("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Uh = ki("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), Hh = ki("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), sy = ki("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Wh = ki("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Gh = ki("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), ry = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [Vh, Kh],
    whole: Zl("Melodia · A + B + C", Vh, Kh, iy),
    source: "https://hymnary.org/tune/wayfaring_stranger",
    note: "Sävelkulku perustuu perinteisen melodian 15-säveliseen alkumotiiviin. Rytmi on tätä harjoitusta varten itse laadittu: kyse ei ole tietyn levytyksen tai nuottisovituksen tarkasta versiosta."
  },
  nooa: {
    id: "nooa",
    title: "Ukko Nooa",
    qualifier: "Perinteinen melodia · C-jooninen",
    tempo: 84,
    tonic: 0,
    permitted: [0, 2, 4, 5, 7, 9, 11],
    fragments: [Uh, Hh],
    whole: Zl("Ukko Nooa · A + B", Uh, Hh),
    bonus: sy,
    source: "https://aoe.fi/api/v1/download/file/opisavellajitjaasteikothankkeentehtavapaketti1-1701684466136.pdf",
    note: "Lähde: Opi sävellajit ja asteikot (2023), s. 56, Ukko Nooan alku C-duurissa. Tässä soitetaan oktaavia alempaa samalla säveljonolla ja rytmillä. Erillinen B → C -täydennys on itse sävelletty."
  },
  "pentatonic-bridge": {
    id: "pentatonic-bridge",
    title: "Siirtymä kahden position välillä",
    qualifier: "Oma sävellys · A-mollipentatoninen",
    tempo: 75,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [Wh, Gh],
    whole: Zl("Siirtymämelodia · A + B", Wh, Gh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function ay(s) {
  return s.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const Yh = ["e", "B", "G", "D", "A", "E"];
function zu({ pieceId: s, stage: i, onBeforePlay: r, stopHandleRef: l }) {
  const c = ry[s], [d, f] = b.useState(i === "fingering" ? "a" : "whole"), [m, v] = b.useState(c.tempo), [y, p] = b.useState(!1), [g, x] = b.useState(!1), [S, M] = b.useState(i !== "memory"), [w, E] = b.useState(!1), [$, I] = b.useState(null), [V, B] = b.useState(""), z = b.useRef(new Sr()), J = b.useRef(0);
  function F() {
    J.current++, z.current.stop(), E(!1), I(null);
  }
  b.useEffect(() => {
    l && (l.current = F);
    const N = () => {
      document.hidden && F();
    };
    return document.addEventListener("visibilitychange", N), () => {
      document.removeEventListener("visibilitychange", N), J.current++, z.current.stop(), l && (l.current = null);
    };
  }, [l]);
  const A = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], U = A.find((N) => N.id === d) ?? A[0], q = U.clip, oe = ay(q), K = $ === null ? null : oe[$]?.beat ?? null, H = K === null ? null : q.events.find((N) => N.beat === K)?.position ?? null, se = b.useRef(null);
  $f(se, ".melody-playing", w && K !== null ? String(K) : "", { enabled: y && g, playback: w });
  const W = q.beats / 4, re = [...new Map(q.events.filter((N) => N.position).map((N) => [tt(N.position), N.position])).values()], de = re.map((N) => N.fret), Y = re.filter((N) => S || H?.string === N.string && H.fret === N.fret).map((N) => ({
    ...N,
    label: Fe(N.midi),
    kind: H?.string === N.string && H.fret === N.fret ? "playing" : Ze(N.midi) === c.tonic ? "answer" : "shape"
  })), ce = {
    strings: [...new Set(re.map((N) => N.string))],
    min: Math.min(...de),
    max: Math.max(...de),
    fixed: "box"
  };
  async function te() {
    if (w) {
      F();
      return;
    }
    r?.();
    const N = ++J.current;
    z.current.stop(), E(!0), I(null), B("");
    try {
      await z.current.playTimed(oe, m, (ne) => {
        N === J.current && I(ne);
      }, () => {
        N === J.current && I(null);
      });
    } catch (ne) {
      N === J.current && B(so(ne));
    } finally {
      N === J.current && (E(!1), I(null));
    }
  }
  function T(N) {
    F(), B(""), f(N);
  }
  return /* @__PURE__ */ o.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ o.jsxs("details", { onToggle: (N) => {
    const ne = N.currentTarget.open;
    p(ne), ne || F();
  }, children: [
    /* @__PURE__ */ o.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    y && /* @__PURE__ */ o.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: i === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ o.jsx("h4", { children: c.title }),
      /* @__PURE__ */ o.jsxs("p", { className: "melody-subtitle", children: [
        c.qualifier,
        " · 4/4 · ",
        W.toString().replace(".", ","),
        " tahtia ",
        i === "memory" ? "yhdistetyssä melodiassa" : "valitussa osassa"
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "melody-instruction", children: i === "fingering" ? "Kokeile osia A ja B erikseen. Kuuntele ja seuraa keltaisella korostettua säveltä otelaudalla." : "Yhdistä aiemmin harjoitellut osat ja soita koko melodia alusta loppuun muistista. Sävelvihjeet ja tabulatuuri ovat aluksi piilossa. Kuunnellessa soiva sävel korostuu otelaudalla. Siirry tämän jälkeen improvisoimaan." }),
      i === "fingering" && c.bonus && /* @__PURE__ */ o.jsxs("p", { className: "tools-note", children: [
        "Oma B → C -lisä on ",
        /* @__PURE__ */ o.jsx("strong", { children: "erillinen harjoitus" }),
        ", ei osa ",
        c.title,
        " -sävelmää."
      ] }),
      i !== "memory" && /* @__PURE__ */ o.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: A.map((N) => /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": U.id === N.id,
          onClick: () => T(N.id),
          children: N.name
        },
        N.id
      )) }),
      /* @__PURE__ */ o.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          te();
        }, children: w ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ o.jsx("select", { value: m, onChange: (N) => {
            F(), v(Number(N.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((N, ne) => N - ne).filter((N, ne, me) => me.indexOf(N) === ne).map((N) => /* @__PURE__ */ o.jsxs("option", { value: N, children: [
            N,
            " BPM"
          ] }, N)) })
        ] }),
        /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": g, onClick: () => x((N) => !N), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      V && /* @__PURE__ */ o.jsx("p", { role: "alert", className: "error", children: V }),
      /* @__PURE__ */ o.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && $ !== null ? `Nyt soi ${Fe(oe[$].midi)} · ${Yh[H.string]}-kieli, ${H.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ o.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ o.jsx(vi, { area: ce, marks: Y, disabled: !0, follow: "playing", playback: w, caption: `${c.title}, ${U.name}` }),
        /* @__PURE__ */ o.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S,
              onClick: () => M((N) => !N),
              children: S ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ o.jsxs("div", { ref: se, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ o.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${U.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ o.jsx("thead", { children: /* @__PURE__ */ o.jsxs("tr", { children: [
            /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Kieli" }),
            q.events.map((N, ne) => /* @__PURE__ */ o.jsxs("th", { scope: "col", className: N.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ o.jsx("span", { className: "melody-bar", children: N.beat % 4 === 0 ? `T${Math.floor(N.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ o.jsx("span", { className: "melody-duration", children: N.duration === 1 ? "♩" : `${N.duration} iskua` })
            ] }, ne))
          ] }) }),
          /* @__PURE__ */ o.jsx("tbody", { children: Yh.map((N, ne) => /* @__PURE__ */ o.jsxs("tr", { children: [
            /* @__PURE__ */ o.jsx("th", { scope: "row", children: N }),
            q.events.map((me, Te) => {
              const G = me.position?.string === ne, pe = G && K === me.beat;
              return /* @__PURE__ */ o.jsx(
                "td",
                {
                  className: `${me.beat % 4 === 0 ? "bar-start " : ""}${pe ? "melody-playing " : ""}${G && Ze(me.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": G ? `${N}-kieli, ${me.position.fret}. nauha, ${Fe(me.position.midi)}` : void 0,
                  children: G ? me.position.fret : "—"
                },
                Te
              );
            })
          ] }, ne)) })
        ] }),
        /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: c.note }),
      c.source && /* @__PURE__ */ o.jsx("p", { className: "melody-source", children: /* @__PURE__ */ o.jsx("a", { href: c.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const Eu = Be.fingeringBoxes(9, Be.SCALES.mp, "pentatonic", [1, 2]), im = [...new Map(Eu.flatMap((s) => s.positions[0].strings.flatMap((i, r) => i.map((l) => {
  const c = We(r, l);
  return [tt(c), c];
})))).values()].sort((s, i) => s.midi - i.midi || i.string - s.string), Ja = [5, 4, 3, 2, 1, 0].flatMap((s) => im.filter((i) => i.string === s).sort((i, r) => i.fret - r.fret)), Nu = [
  ...Ja,
  ...Ja.slice(1, -1).reverse()
], oy = [...Nu, Ja[0]], Qh = new Set(
  Eu[0].positions[0].strings.flatMap((s, i) => s.map((r) => {
    const l = We(i, r);
    return tt(l);
  })).filter((s) => Eu[1].positions[0].strings.flatMap((i, r) => i.map((l) => tt(We(r, l)))).includes(s))
), ly = [
  We(5, 5),
  We(5, 8),
  We(5, 10),
  We(4, 7),
  We(4, 10),
  We(3, 7),
  We(3, 10),
  We(3, 7),
  We(4, 10),
  We(4, 7),
  We(5, 10),
  We(5, 8),
  We(5, 5)
], sm = "musiikin-kartta:skaalapolku:bridge-1-2:v1", rm = "musiikin-kartta:skaalapolku:bridge-tempo:v1", ql = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Jh = (s) => Ze(s) === 9;
function Xh() {
  try {
    const s = Number(localStorage.getItem(sm));
    return Number.isInteger(s) ? Math.max(0, Math.min(4, s)) : 0;
  } catch {
    return 0;
  }
}
function uy() {
  try {
    const s = Number(localStorage.getItem(rm));
    return Number.isInteger(s) && s >= 40 && s <= 140 && s % 5 === 0 ? s : 75;
  } catch {
    return 75;
  }
}
function cy({ onBack: s, onPosition: i }) {
  const [r, l] = b.useState(Xh), [c, d] = b.useState(Xh), [f, m] = b.useState(!1), [v, y] = b.useState("roots"), [p, g] = b.useState(uy), [x, S] = b.useState(null), [M, w] = b.useState(null), [E, $] = b.useState(""), I = b.useRef(new Sr()), V = b.useRef(0), B = b.useRef(null), z = M === null ? null : Nu[M];
  function J() {
    B.current?.(), V.current++, I.current.stop(), S(null), w(null);
  }
  b.useEffect(() => {
    const H = () => {
      document.hidden && (V.current++, I.current.stop(), S(null), w(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), V.current++, I.current.stop();
    };
  }, []);
  async function F(H) {
    B.current?.();
    const se = ++V.current;
    I.current.stop(), w(null), $(""), S(H);
    try {
      H === "transition" ? await I.current.play(ly.map((W) => W.midi)) : H === "once" ? await I.current.play(oy.map((W) => W.midi)) : await I.current.loop(Nu.map((W) => W.midi), (W) => {
        se === V.current && w(W);
      }, p);
    } catch (W) {
      se === V.current && $(so(W));
    } finally {
      se === V.current && (S(null), w(null));
    }
  }
  function A(H) {
    const se = Math.max(40, Math.min(140, H));
    g(se), I.current.setLoopTempo(se);
    try {
      localStorage.setItem(rm, String(se));
    } catch {
    }
  }
  function U(H) {
    H > r || (J(), d(H), m(!1), y("roots"));
  }
  function q() {
    J();
    const H = Math.min(4, c + 1);
    if (d(H), m(!1), y("roots"), H > r) {
      l(H);
      try {
        localStorage.setItem(sm, String(H));
      } catch {
      }
    }
  }
  const oe = (H, se) => c < 2 || c === 2 && f && Qh.has(se) || c === 3 && (v === "all" || v === "roots" && Jh(H)), K = im.filter((H) => oe(H.midi, tt(H))).map((H) => ({
    ...H,
    label: c < 2 || c === 2 && f || c === 3 && v === "all" ? Fe(H.midi) : "A",
    kind: c < 2 && z?.string === H.string && z?.fret === H.fret ? "playing" : Jh(H.midi) ? "answer" : Qh.has(tt(H)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ o.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
      J(), s();
    }, children: "← Oppimispolut" }),
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT · VAIHE 3" }),
    /* @__PURE__ */ o.jsx("h2", { id: "scale-path-title", children: "A-mollipentatoninen · positioiden 1 ja 2 yhdistäminen" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Opettele liikkumaan kahden tutun boksin välillä, älä vain muistamaan kahta erillistä kuviota." }),
    /* @__PURE__ */ o.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ o.jsx("strong", { children: "A · C · D · E · G" }),
      " · Nauhat 5–10 · 6 kieltä"
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
        J(), i(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
        J(), i(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => U(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ o.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: ql.map((H, se) => /* @__PURE__ */ o.jsxs(
      "button",
      {
        type: "button",
        className: se === c ? "journey-step current" : "journey-step",
        "aria-current": se === c ? "step" : void 0,
        disabled: se > r,
        onClick: () => U(se),
        children: [
          /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: se > r ? "🔒" : se < r ? "✓" : se + 1 }),
          /* @__PURE__ */ o.jsx("span", { children: H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ o.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h3", { id: "lesson-title", children: ql[c].title }),
        /* @__PURE__ */ o.jsx("span", { children: c === 4 ? "Valmis" : `Harjoitus ${c + 1} / 4` })
      ] }),
      /* @__PURE__ */ o.jsx("p", { children: ql[c].detail }),
      c < 4 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        c === 0 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx("p", { children: "Kummassakin positiossa on 12 sävelpaikkaa, mutta yhteisiä paikkoja on kuusi. Niinpä näet yhteensä 18 erillistä paikkaa, et 24:ää. Koko asteikon mallisoitto käy nämä kaikki läpi kuudella kielellä ylös ja alas." }),
          /* @__PURE__ */ o.jsxs("p", { children: [
            /* @__PURE__ */ o.jsx("strong", { children: "Violetit reunustetut sävelet" }),
            " kuuluvat molempiin bokseihin. Vihreät A:t ovat pohjasäveliä. D-kielen 7. nauha on sekä yhteinen sävel että A-pohjasävel. Koko yhdistetyllä otelaudalla on neljä A-pohjasävelpaikkaa."
          ] })
        ] }),
        c === 1 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsxs("p", { children: [
            "Soita ensin koko yhdistetty asteikko paksulta E-kieleltä ohuelle e-kielelle. Jokaisella kielellä on kolme eri nauhapaikkaa, yhteensä ",
            /* @__PURE__ */ o.jsxs("strong", { children: [
              Ja.length,
              " paikkaa"
            ] }),
            ". Palaa samaa reittiä alas. Yhteiset sävelet muodostavat kohdat, joista pääset positiosta toiseen."
          ] }),
          /* @__PURE__ */ o.jsxs("p", { children: [
            "Erillisessä lyhyessä siirtymäfraasissa harjoittelet paksulla E-kielellä ",
            /* @__PURE__ */ o.jsx("strong", { children: "5 (A) → 8 (C) → 10 (D)" }),
            " sekä sen jälkeen A- ja D-kieliä. Se on vain käsiaseman vaihdon harjoitus, ei koko asteikko. Vaihda käsiasemaa rauhallisesti, älä venytä sormia väkisin."
          ] }),
          /* @__PURE__ */ o.jsx("p", { children: "Osa sävelkorkeuksista toistuu eri kielillä. Se on tarkoituksellista: harjoittelet myös niiden paikkojen löytämistä otelaudalta." })
        ] }),
        c === 2 && /* @__PURE__ */ o.jsx("p", { children: "Soita koko yhdistetty 18 paikan asteikko kuudella kielellä ylös ja alas muistista. Sävelet eivät näy oletuksena. Voit pyytää näkyviin vain molempien boksien kuusi yhteistä sävelpaikkaa. Palaa edelliseen vaiheeseen, jos tarvitset koko kuvion." }),
        c === 3 && /* @__PURE__ */ o.jsx("p", { children: "Kuuntele ensin koko yhdistetty asteikko tai lyhyt siirtymäfraasi. Soita Am-taustan päälle sitten kahden tahdin fraasi 1. positiosta ja vastaa siihen 2. positiosta. Käytä samoja yhteisiä säveliä siirtymäkohtina. Kokeile lopettaa A-säveleen ja pidä fraasien välissä taukoja." }),
        c === 2 && /* @__PURE__ */ o.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Siirtymäharjoituksen tempo", children: [
          /* @__PURE__ */ o.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", disabled: p <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => A(p - 5), children: "− 5" }),
          /* @__PURE__ */ o.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            p,
            " BPM"
          ] }),
          /* @__PURE__ */ o.jsx("button", { type: "button", disabled: p >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => A(p + 5), children: "+ 5" }),
          /* @__PURE__ */ o.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        c < 3 && /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "whole",
              onClick: () => x === "whole" ? J() : void F("whole"),
              children: x === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "once",
              onClick: () => x === "once" ? J() : void F("once"),
              children: x === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "transition",
              onClick: () => x === "transition" ? J() : void F("transition"),
              children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": f, onClick: () => m((H) => !H), children: f ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => U(1), children: "← Palaa sormitukseen" })
        ] }),
        c === 3 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ o.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((H) => /* @__PURE__ */ o.jsxs("label", { children: [
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: H.value,
                  checked: v === H.value,
                  onChange: () => y(H.value)
                }
              ),
              /* @__PURE__ */ o.jsx("span", { children: H.name })
            ] }, H.value))
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => x === "once" ? J() : void F("once"), children: x === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => x === "transition" ? J() : void F("transition"), children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: x === "whole" ? z && c < 2 ? `Nyt soi ${Fe(z.midi, !1, !0)} · ${rn[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : x === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : x === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        E && /* @__PURE__ */ o.jsx("p", { role: "alert", className: "error", children: E }),
        /* @__PURE__ */ o.jsx(
          vi,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: x,
            marks: K,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ o.jsxs("p", { className: "tools-note", children: [
          c === 2 ? f ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? v === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : v === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ o.jsx(
          zu,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: J,
            stopHandleRef: B
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ o.jsx(Jf, {}),
        /* @__PURE__ */ o.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ o.jsx("p", { children: c === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : c === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : c === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: q, children: c === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      c === 4 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ o.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => U(2), children: "Kertaa muistiharjoitus" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => i(1), children: "Kertaa positio 1" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => i(2), children: "Kertaa positio 2" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: () => i(3), children: "Siirry positioon 3 →" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ o.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ o.jsx("p", { children: r === 4 ? "Positio 3 käytettävissä" : "🔒 Positio 3" }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Positio 3 avautuu, kun kirjaat yhdistämisharjoituksen suoritetuksi. Kahden position kertaus säilyy käytettävissä." })
    ] })
  ] });
}
const hr = "musiikin-kartta:skaalapolku:v1", Ka = "musiikin-kartta:skaalapolku:position-2:v1", eu = "musiikin-kartta:skaalapolku:position-3:v1", Ua = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Xa = "musiikin-kartta:skaalapolku:active-position:v1", am = "musiikin-kartta:skaalapolku:tempo:v1", ks = 75, Cu = 40, Tu = 140;
function dy() {
  try {
    const s = localStorage.getItem(am);
    if (s === null) return ks;
    const i = Number(s);
    return Number.isInteger(i) && i >= Cu && i <= Tu && i % 5 === 0 ? i : ks;
  } catch {
    return ks;
  }
}
const tu = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Zh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Tn(s = hr) {
  try {
    const i = Number(localStorage.getItem(s));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function nu() {
  try {
    const s = localStorage.getItem(Xa);
    return s === "3" && Tn(Ua) === 4 ? 3 : Tn(hr) === 4 && (s === "2" || s === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function hy() {
  try {
    return Tn(Ka) === 4 && localStorage.getItem(Xa) === "bridge";
  } catch {
    return !1;
  }
}
function fy({ onBack: s }) {
  const [i, r] = b.useState(nu), [l, c] = b.useState(hy), [d, f] = b.useState(() => ({
    1: Tn(hr),
    2: Tn(Ka),
    3: Tn(eu)
  })), [m, v] = b.useState(() => Tn(nu() === 3 ? eu : nu() === 2 ? Ka : hr)), y = d[i], [p, g] = b.useState(!1), [x, S] = b.useState("roots"), [M, w] = b.useState(dy), [E, $] = b.useState(null), [I, V] = b.useState(null), [B, z] = b.useState(""), J = b.useRef(new Sr()), F = b.useRef(0), A = b.useRef(null);
  function U(G) {
    const pe = Math.max(Cu, Math.min(Tu, G));
    w(pe), J.current.setLoopTempo(pe);
    try {
      localStorage.setItem(am, String(pe));
    } catch {
    }
  }
  function q() {
    A.current?.(), F.current++, J.current.stop(), $(null), V(null);
  }
  b.useEffect(() => {
    const G = () => {
      document.hidden && (F.current++, J.current.stop(), $(null), V(null));
    };
    return document.addEventListener("visibilitychange", G), () => {
      document.removeEventListener("visibilitychange", G), F.current++, J.current.stop();
    };
  }, []);
  const oe = Be.fingeringBoxes(9, Be.SCALES.mp, "pentatonic", [i])[0].positions[0], K = oe.strings.flatMap((G, pe) => G.map((Me) => We(pe, Me))).sort((G, pe) => G.midi - pe.midi || pe.string - G.string), H = [...K, ...K.slice(1, -1).reverse()], se = I === null ? null : H[I], W = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], re = oe.start, de = oe.end, Y = (G) => Ze(G) === 9, ce = (G) => m < 2 ? !0 : m === 2 ? p && Y(G) : x === "scale" || x === "roots" && Y(G), te = K.filter((G) => ce(G.midi)).map((G) => ({
    ...G,
    label: m < 2 || m === 3 && x === "scale" ? Fe(G.midi) : "A",
    kind: m < 2 && se?.string === G.string && se.fret === G.fret ? "playing" : Y(G.midi) ? "answer" : "shape"
  }));
  async function T(G) {
    A.current?.();
    const pe = ++F.current;
    J.current.stop(), V(null), z(""), $(G);
    try {
      G === "phrase" ? await J.current.play(W) : await J.current.loop(H.map((Me) => Me.midi), (Me) => {
        pe === F.current && V(Me);
      }, m === 2 ? M : ks);
    } catch (Me) {
      pe === F.current && z(so(Me));
    } finally {
      pe === F.current && ($(null), V(null));
    }
  }
  function N() {
    q();
    const G = Math.min(4, m + 1);
    if (v(G), g(!1), S("roots"), G > y) {
      f((Me) => ({ ...Me, [i]: G }));
      const pe = i === 1 ? hr : i === 2 ? Ka : eu;
      try {
        localStorage.setItem(pe, String(G));
      } catch {
      }
    }
  }
  function ne(G) {
    G > y || (q(), v(G), g(!1), S("roots"));
  }
  function me(G) {
    if (!(G === 2 && d[1] < 4) && !(G === 3 && Tn(Ua) < 4)) {
      q(), c(!1), r(G), v(d[G]), g(!1), S("roots"), z("");
      try {
        localStorage.setItem(Xa, String(G));
      } catch {
      }
    }
  }
  function Te() {
    if (!(d[2] < 4)) {
      q(), c(!0), g(!1), z("");
      try {
        localStorage.setItem(Xa, "bridge");
      } catch {
      }
    }
  }
  return l ? /* @__PURE__ */ o.jsx(cy, { onBack: s, onPosition: me }) : /* @__PURE__ */ o.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
      q(), s();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ o.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · VAIHE ",
      i
    ] }),
    /* @__PURE__ */ o.jsxs("h2", { id: "scale-path-title", children: [
      "A-mollipentatoninen · positio ",
      i
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ o.jsx("a", { href: "book/osa-8.html#pentatoniikka", children: "Lue tämän harjoituksen teoria: Pentatoniikka →" }) }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Yksi asteikko, yksi positio. Kuuntele, opettele, soita muistista ja kokeile sitten omia melodioita." }),
    /* @__PURE__ */ o.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ o.jsx("strong", { children: "A · C · D · E · G" }),
      " · Nauhat ",
      re,
      "–",
      de,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": i === 1, onClick: () => me(1), children: "Positio 1" }),
      /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 2,
          disabled: d[1] < 4,
          onClick: () => me(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          disabled: d[2] < 4,
          onClick: Te,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 3,
          disabled: Tn(Ua) < 4,
          onClick: () => me(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ o.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: tu.map((G, pe) => /* @__PURE__ */ o.jsxs(
      "button",
      {
        type: "button",
        className: pe === m ? "journey-step current" : "journey-step",
        "aria-current": pe === m ? "step" : void 0,
        disabled: pe > y,
        onClick: () => ne(pe),
        children: [
          /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: pe > y ? "🔒" : pe < y ? "✓" : pe + 1 }),
          /* @__PURE__ */ o.jsx("span", { children: pe === 4 ? `Positio ${i} harjoiteltu` : G.title })
        ]
      },
      G.title
    )) }),
    /* @__PURE__ */ o.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : tu[m].title }),
        /* @__PURE__ */ o.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ o.jsx("p", { children: tu[m].detail }),
      m < 4 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        m === 0 && /* @__PURE__ */ o.jsxs("p", { children: [
          "Toista asteikkoa jatkuvasti ja seuraa, miten juuri soiva sävel korostuu otelaudalla. Asteikko jatkuu tauotta ylös ja alas, kunnes pysäytät sen. ",
          i === 1 ? "Tässä vaiheessa keskitytään vain asteikon säveliin." : "Kuuntele myös lyhyt mallifraasi.",
          " Ääni on syntetisoitu."
        ] }),
        m === 0 && i === 2 && /* @__PURE__ */ o.jsx("p", { children: "Positio 2 alkaa paksun E-kielen C-sävelestä (8. nauha), ei A:sta. A-pohjasävelet löytyvät D-kielen 7. ja B-kielen 10. nauhalta. Huomaa, miten kuvio jatkuu position 1 yläreunasta." }),
        m === 0 && i === 3 && /* @__PURE__ */ o.jsx("p", { children: "Positio 3 alkaa paksun E-kielen D-sävelestä 10. nauhalta ja jatkuu nauhoille 9–13. B-kielen 10. ja A-kielen 12. nauha ovat A-pohjasäveliä. Position 2 ylimmät sävelet ovat tämän position alempia säveliä, joten voit liikkua tutun yhteisen sävelen kautta ilman sävellajin vaihtumista." }),
        m === 1 && /* @__PURE__ */ o.jsx("p", { children: "Soita paksulta E-kieleltä alkaen jokaisen kielen alempi ja ylempi sävel, kunnes saavut ohuelle E-kielelle. Palaa samaa reittiä alas. Jatkuva mallisoitto etenee tasaisessa sykkeessä, ja otelauta näyttää juuri soivan sävelen. Soita mukana ja pysäytä toisto tarvittaessa." }),
        m === 2 && /* @__PURE__ */ o.jsx("p", { children: "Soita positio ylös ja alas ulkomuistista. Otelauta on aluksi ilman merkintöjä. Säädä mallisoiton tempo itsellesi sopivaksi. Jos tarvitset apua, näytä vain A-pohjasävelet. Jos koko kuvio unohtui, palaa edelliseen opetukseen." }),
        m === 3 && /* @__PURE__ */ o.jsxs("p", { children: [
          i === 1 ? "Käytä aiemmin muistista soitettua melodiaa omien fraasien lähtökohtana. " : "Kuuntele mallifraasi. ",
          "Käynnistä sitten Am-tausta ilman sähkökitaraa ja soita aluksi vain 2–3 eri säveltä. Halutessasi voit kytkeä mallikitaran mukaan kesken toiston. Kokeile taukoja, toistoa ja pitkää lopetussäveltä A."
        ] }),
        m === 2 && /* @__PURE__ */ o.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Asteikon toiston tempo", children: [
          /* @__PURE__ */ o.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Hidasta tempoa 5 BPM",
              disabled: M <= Cu,
              onClick: () => U(M - 5),
              children: "− 5"
            }
          ),
          /* @__PURE__ */ o.jsxs("output", { "aria-live": "polite", "aria-label": "Nykyinen tempo", children: [
            M,
            " BPM"
          ] }),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Nopeuta tempoa 5 BPM",
              disabled: M >= Tu,
              onClick: () => U(M + 5),
              children: "+ 5"
            }
          ),
          M !== ks && /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => U(ks),
              children: "Palauta 75 BPM"
            }
          ),
          /* @__PURE__ */ o.jsx("small", { children: "Yksi sävel / isku. Voit säätää myös toiston aikana." })
        ] }),
        m !== 3 && /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": E === "loop",
              onClick: () => E === "loop" ? q() : void T("loop"),
              children: E === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => E === "phrase" ? q() : void T("phrase"), children: E === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: E === "loop" ? se && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Fe(se.midi, !1, !0)} · ${rn[se.string]}-kieli, nauha ${se.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: B }),
        m >= 1 && m <= 3 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          m === 2 && /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": p, onClick: () => g((G) => !G), children: p ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => ne(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ o.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Zh.map((G) => /* @__PURE__ */ o.jsxs("label", { children: [
                /* @__PURE__ */ o.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: G.value,
                    checked: x === G.value,
                    onChange: () => S(G.value)
                  }
                ),
                /* @__PURE__ */ o.jsx("span", { children: G.label })
              ] }, G.value))
            ] }),
            i !== 1 && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ o.jsx(vi, { area: { strings: [0, 1, 2, 3, 4, 5], min: re, max: de, fixed: "box" }, marks: te, disabled: !0, follow: "playing", playback: E, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ o.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Zh.find((G) => G.value === x).note : p ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx(vi, { area: { strings: [0, 1, 2, 3, 4, 5], min: re, max: de, fixed: "box" }, marks: te, disabled: !0, follow: "playing", playback: E, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ o.jsx(
          zu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: q,
            stopHandleRef: A
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ o.jsx(Jf, {}, i),
        /* @__PURE__ */ o.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ o.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: N, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      m === 4 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ o.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ o.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => ne(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: () => me(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: Te, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => me(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ o.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        d[1] < 4 ? "🔒 Positio 2" : d[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        d[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Tn(Ua) < 4 ? "🔒 Positio 3" : d[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const my = ["ionian", "aeolian"], ms = {
  ionian: {
    id: "ionian",
    title: "C-jooninen",
    alias: "Ionian · tavallinen duuri",
    tonic: 0,
    scaleKey: "ionian",
    tonicName: "C",
    chord: "C-duuri",
    noteNames: "C · D · E · F · G · A · B",
    explanation: "Seitsemän säveltä ja C kotisävelenä. Kuuntele, miten B pyrkii C:hen.",
    contrast: "A-aiolisessa ovat samat seitsemän säveltä, mutta A on kotisävel.",
    // A-kieli 3.–5., D-kieli 2.–5. ja G-kieli 2.–5. nauha.
    positions: [
      We(4, 3),
      We(4, 5),
      We(3, 2),
      We(3, 3),
      We(3, 5),
      We(2, 2),
      We(2, 4),
      We(2, 5)
    ],
    phrase: [48, 52, 55, 59, 60, 59, 55, 52, 48],
    accompaniment: [48, 52, 55, 52]
  },
  aeolian: {
    id: "aeolian",
    title: "A-aiolinen",
    alias: "Aeolian · luonnollinen molli",
    tonic: 9,
    scaleKey: "aeolian",
    tonicName: "A",
    chord: "A-molli",
    noteNames: "A · B · C · D · E · F · G",
    explanation: "A tuntuu nyt kotisäveleltä, vaikka sävelnimet ovat samat kuin C-duurissa.",
    contrast: "C-joonisessa C on kotisävel. Opettele kuulemaan A:n ja C:n eri vetovoima.",
    // Paksu E 5.–8., A-kieli 5.–8. ja D-kieli 5.–7. nauha.
    positions: [
      We(5, 5),
      We(5, 7),
      We(5, 8),
      We(4, 5),
      We(4, 7),
      We(4, 8),
      We(3, 5),
      We(3, 7)
    ],
    phrase: [45, 48, 52, 55, 57, 55, 52, 48, 45],
    accompaniment: [45, 48, 52, 48]
  }
}, om = (s) => "musiikin-kartta:moodipolku:" + s + ":v1", lm = "musiikin-kartta:moodipolku:active:v1", py = (s) => {
  const i = ms[s].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, vy = (s) => [...py(s), ms[s].positions[0]], qh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ha(s) {
  try {
    const i = Number(localStorage.getItem(om(s)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function ef() {
  try {
    return localStorage.getItem(lm) === "aeolian" && Ha("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function ky({ onBack: s }) {
  const [i, r] = b.useState(ef), [l, c] = b.useState(() => ({
    ionian: Ha("ionian"),
    aeolian: Ha("aeolian")
  })), [d, f] = b.useState(() => Ha(ef())), [m, v] = b.useState(null), [y, p] = b.useState(null), [g, x] = b.useState(!1), [S, M] = b.useState("roots"), [w, E] = b.useState(""), [$, I] = b.useState(null), [V, B] = b.useState(null), z = b.useRef(new Sr()), J = b.useRef(0), F = b.useRef(null), A = ms[i], U = vy(i), q = m === "scale" && y !== null ? U[y] : null;
  function oe() {
    F.current?.(), J.current++, z.current.stop(), v(null), p(null);
  }
  b.useEffect(() => {
    const N = () => {
      document.hidden && (J.current++, z.current.stop(), v(null), p(null));
    };
    return document.addEventListener("visibilitychange", N), () => {
      document.removeEventListener("visibilitychange", N), J.current++, z.current.stop();
    };
  }, []);
  async function K(N, ne, me = !1) {
    F.current?.();
    const Te = ++J.current;
    z.current.stop(), p(null), E(""), v(N);
    try {
      const G = me ? await z.current.loop(ne, void 0, 75) : await z.current.play(ne, (pe) => {
        Te === J.current && N === "scale" && p(pe);
      });
      return Te === J.current && G;
    } catch (G) {
      return Te === J.current && E(so(G)), !1;
    } finally {
      Te === J.current && (v(null), p(null));
    }
  }
  function H(N) {
    N > l[i] || (oe(), f(N), I(null), B(null), x(!1), M("roots"), E(""));
  }
  function se() {
    oe();
    const N = Math.min(5, d + 1);
    if (f(N), I(null), B(null), x(!1), M("roots"), N > l[i]) {
      c((ne) => ({ ...ne, [i]: N }));
      try {
        localStorage.setItem(om(i), String(N));
      } catch {
      }
    }
  }
  function W(N) {
    if (!(N === "aeolian" && l.ionian < 5)) {
      oe(), r(N), f(l[N]), I(null), B(null), x(!1), M("roots"), E("");
      try {
        localStorage.setItem(lm, N);
      } catch {
      }
    }
  }
  async function re() {
    oe(), B(null), I(null);
    const N = Math.random() < 0.5 ? "ionian" : "aeolian";
    await K("comparison", ms[N].phrase) && I(N);
  }
  const de = (N) => Ze(N) === A.tonic, Y = A.positions.filter((N) => d < 2 ? !0 : d === 2 ? g && de(N.midi) : d === 4 ? S === "all" || S === "roots" && de(N.midi) : !1).map((N) => ({
    ...N,
    label: d === 2 || d === 4 && S === "roots" ? A.tonicName : Fe(N.midi),
    kind: q?.string === N.string && q.fret === N.fret ? "playing" : de(N.midi) ? "answer" : "shape"
  })), ce = [...new Set(A.positions.map((N) => N.string))], te = Math.min(...A.positions.map((N) => N.fret)), T = Math.max(...A.positions.map((N) => N.fret));
  return /* @__PURE__ */ o.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
      oe(), s();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ o.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      my.indexOf(i) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ o.jsxs("h2", { id: "mode-path-title", children: [
      A.title,
      " · ",
      A.alias
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ o.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: A.explanation }),
    /* @__PURE__ */ o.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ o.jsx("strong", { children: A.noteNames }),
      " · Pohjasävel ",
      A.tonicName,
      " · Yksi oktaavi"
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava moodi", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": i === "ionian", onClick: () => W("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": i === "aeolian",
          disabled: l.ionian < 5,
          onClick: () => W("aeolian"),
          children: [
            "2. A-aiolinen ",
            l.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ o.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      qh.map((N, ne) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: d === ne ? "journey-step current" : "journey-step",
          "aria-current": d === ne ? "step" : void 0,
          disabled: ne > l[i],
          onClick: () => H(ne),
          children: [
            /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: ne > l[i] ? "🔒" : ne < l[i] ? "✓" : ne + 1 }),
            /* @__PURE__ */ o.jsx("span", { children: N })
          ]
        },
        N
      )),
      /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: d === 5 ? "journey-step current" : "journey-step",
          disabled: l[i] < 5,
          "aria-current": d === 5 ? "step" : void 0,
          onClick: () => H(5),
          children: [
            /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: l[i] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ o.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ o.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h3", { id: "mode-lesson-title", children: d === 5 ? "Moodi harjoiteltu" : qh[d] }),
        /* @__PURE__ */ o.jsx("span", { children: d === 5 ? "Valmis" : "Harjoitus " + (d + 1) + " / 5" })
      ] }),
      d === 0 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          A.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ o.jsxs("p", { children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          A.contrast
        ] })
      ] }),
      d === 1 && /* @__PURE__ */ o.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      d === 2 && /* @__PURE__ */ o.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        A.tonicName,
        "-pohjasävelen, jos tarvitset vihjettä."
      ] }),
      d === 3 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsxs("p", { children: [
          "Kuuntele satunnainen fraasi. Sen sävelet kuuluvat samaan C-duurin ja A-mollin säveljoukkoon. Päättele, ",
          /* @__PURE__ */ o.jsx("strong", { children: "päättyykö fraasi C:hen vai A:han" }),
          ". Tämä harjoittaa sävelkeskuksen kuulemista, ei vielä koko moodin automaattista tunnistusta."
        ] }),
        /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              disabled: m !== null,
              onClick: () => {
                re();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          $ !== null && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
            K("comparison", ms[$].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        $ !== null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ o.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                disabled: V !== null || m !== null,
                onClick: () => B("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                disabled: V !== null || m !== null,
                onClick: () => B("aeolian"),
                children: "A"
              }
            )
          ] }),
          V !== null && /* @__PURE__ */ o.jsxs("p", { role: "status", children: [
            V === $ ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            ms[$].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsxs("p", { children: [
          "Soita ",
          A.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          A.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ o.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          A.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ o.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ o.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([N, ne]) => /* @__PURE__ */ o.jsxs("label", { children: [
            /* @__PURE__ */ o.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: N,
                checked: S === N,
                onChange: () => M(N)
              }
            ),
            /* @__PURE__ */ o.jsx("span", { children: ne })
          ] }, N))
        ] })
      ] }),
      d === 2 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => x((N) => !N), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      d < 3 && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? oe() : void K("scale", U.map((N) => N.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      d === 4 && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? oe() : void K("accompaniment", A.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      d < 2 && m === "scale" && q && /* @__PURE__ */ o.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Fe(q.midi, !1, !0),
        " · ",
        rn[q.string],
        "-kieli, nauha ",
        q.fret,
        "."
      ] }),
      d !== 3 && d !== 5 && /* @__PURE__ */ o.jsx(
        vi,
        {
          area: { strings: ce, min: te, max: T, fixed: "box" },
          marks: Y,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: A.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (d === 1 || d === 2) && /* @__PURE__ */ o.jsx(
        zu,
        {
          pieceId: "nooa",
          stage: d === 1 ? "fingering" : "memory",
          onBeforePlay: oe,
          stopHandleRef: F
        },
        `nooa:${d}`
      ),
      w && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: w }),
      d < 5 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ o.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: se, children: d === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      d === 5 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          A.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ o.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => H(2), children: "Kertaa muistiharjoitus" }),
        i === "ionian" && /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => W("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        i === "aeolian" && /* @__PURE__ */ o.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function yy({ onBack: s }) {
  const [i, r] = b.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ o.jsx(fy, { onBack: () => r(null) }) : i === "modes" ? /* @__PURE__ */ o.jsx(ky, { onBack: () => r(null) }) : /* @__PURE__ */ o.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT" }),
    /* @__PURE__ */ o.jsx("h2", { id: "scale-tracks-title", children: "Mitä haluat opetella?" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Valitse pentatoniset tai moodit. Voit palata valintaan milloin tahansa. Kummankin polun eteneminen tallentuu erikseen." }),
    /* @__PURE__ */ o.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "learning-card", onClick: () => r("pentatonic"), children: [
        /* @__PURE__ */ o.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ o.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Pentatoniset" }),
          /* @__PURE__ */ o.jsx("span", { children: "A-mollipentatoninen: positiot 1–3, niiden yhdistäminen, kuuntelu ja improvisointi." }),
          /* @__PURE__ */ o.jsx("small", { children: "Jatka nykyistä harjoittelua" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "learning-card", onClick: () => r("modes"), children: [
        /* @__PURE__ */ o.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "02" }),
        /* @__PURE__ */ o.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Moodit" }),
          /* @__PURE__ */ o.jsx("span", { children: "Opettele tunnistamaan sävelkeskus, soittamaan yksi oktaavi ja improvisoimaan." }),
          /* @__PURE__ */ o.jsx("small", { children: "Aloita C-joonisesta; seuraavaksi A-aiolinen" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const lr = [0, 2, 4, 5, 7, 9, 11], Ia = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function gy({ onBack: s }) {
  const [i, r] = b.useState(0), [l, c] = b.useState([]), [d, f] = b.useState(!1), [m, v] = b.useState(""), [y, p] = b.useState(0), g = i >= lr.length, x = lr[Math.min(i, lr.length - 1)], S = ws(Ia.strings, Ia.min, Ia.max).filter((z) => Ze(z.midi) === x), M = S.filter((z) => !l.includes(tt(z))), w = M.length === 0 && !g, E = !w && d ? M[0] : void 0, $ = [
    ...S.filter((z) => l.includes(tt(z))).map((z) => ({ ...z, kind: "answer", label: Fe(z.midi) })),
    ...E ? [{ ...E, kind: "anchor", label: "?" }] : []
  ];
  function I(z) {
    if (g || w) return;
    const J = tt(z);
    if (Ze(z.midi) !== x) {
      p((U) => U + 1), v(`Valitsit sävelen ${Fe(z.midi)}. Etsi ${Fe(x)}.`);
      return;
    }
    if (l.includes(J)) {
      v("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const F = [...l, J];
    c(F), f(!1);
    const A = S.length - F.length;
    v(A ? `Oikein! ${Fe(x)} löytyi ${rn[z.string]}-kieleltä (${Fi(z.fret)}). Vielä ${A}.` : `Löysit kaikki ${S.length} ${Fe(x)}-säveltä tällä alueella.`);
  }
  function V() {
    w && (r((z) => z + 1), c([]), f(!1), v(""));
  }
  function B() {
    r(0), c([]), f(!1), v(""), p(0);
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Harjoitusvalikko" }),
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "SÄVELKORVA JA OTELAUTA · VAIHE 1" }),
    /* @__PURE__ */ o.jsx("h2", { id: "note-journey-title", children: "Etsi sävelet otelaudalta" }),
    /* @__PURE__ */ o.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ o.jsx("a", { href: "book/osa-5.html#otelauta", children: "Lue tämän harjoituksen teoria: Otelauta ja sävelet →" }) }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Etsi kaikkien seitsemän luonnollisen sävelen sijainnit nauhoilta 0–5. Aloita C-sävelestä." }),
    /* @__PURE__ */ o.jsx("div", { className: "journey-lesson", children: g ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        y ? `Vääriä valintoja yhteensä ${y}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: B, children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          "Etsi kaikki ",
          Fe(x),
          "-sävelet"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { children: [
          "Sävel ",
          i + 1,
          " / ",
          lr.length
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        Fe(x),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ o.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        l.length,
        " / ",
        S.length
      ] }),
      /* @__PURE__ */ o.jsx(
        vi,
        {
          area: Ia,
          marks: $,
          onAnswer: I,
          disabled: w,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ o.jsx(
        "p",
        {
          className: w ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: m
        }
      ),
      /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
        !w && /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": d,
            onClick: () => f((z) => !z),
            children: d ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        w && /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: V, children: i === lr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const xy = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, iu = ["C", "G", "D", "Em"], tf = ["C", "G", "D", "Em", "Am", "E", "A"], jy = { min: 0, max: 3, fixed: "" };
function nf(s) {
  const i = [...s];
  for (let r = i.length - 1; r > 0; r--) {
    const l = Math.floor(Math.random() * (r + 1));
    [i[r], i[l]] = [i[l], i[r]];
  }
  return i;
}
function wy({ onBack: s }) {
  const [i, r] = b.useState(4), [l, c] = b.useState(() => nf(iu)), [d, f] = b.useState(0), [m, v] = b.useState(null), [y, p] = b.useState([]), [g, x] = b.useState(0), S = d >= l.length, M = xy[l[Math.min(d, l.length - 1)]], w = i === 4 ? iu : tf, E = M.frets.flatMap((F, A) => F === null ? [] : [A]), $ = M.frets.flatMap((F, A) => F === null ? [A] : []), I = { ...jy, strings: E }, V = M.frets.flatMap((F, A) => F === null ? [] : [{
    ...We(A, F),
    kind: F === 0 ? "anchor" : "shape",
    label: F === 0 ? "○" : "●"
  }]);
  function B(F = i) {
    r(F), c(nf(F === 4 ? iu : tf)), f(0), v(null), p([]), x(0);
  }
  function z(F) {
    m || S || y.includes(F) || (F === M.name ? v(F) : (p((A) => [...A, F]), x((A) => A + 1)));
  }
  function J() {
    m && (f((F) => F + 1), v(null), p([]));
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "chord-journey", "aria-labelledby": "chord-journey-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "SOINNUT JA MUSIIKIN RAKENNE · VAIHE 1" }),
    /* @__PURE__ */ o.jsx("h2", { id: "chord-journey-title", children: "Tunnista avoin sointu" }),
    /* @__PURE__ */ o.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ o.jsx("a", { href: "book/osa-6.html#caged", children: "Lue tämän harjoituksen teoria: Avoimet sointumuodot →" }) }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Katso otelaudalla näkyvää avointa sointuotetta ja valitse oikea soinnun nimi. Tässä harjoituksessa ei tarvitse kuunnella tai soittaa." }),
    /* @__PURE__ */ o.jsxs("fieldset", { className: "chord-difficulty", children: [
      /* @__PURE__ */ o.jsx("legend", { children: "Tunnistettavat soinnut" }),
      /* @__PURE__ */ o.jsxs("label", { children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "radio",
            name: "chord-count",
            checked: i === 4,
            onChange: () => B(4)
          }
        ),
        " 4 sointua (C, G, D, Em)"
      ] }),
      /* @__PURE__ */ o.jsxs("label", { children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "radio",
            name: "chord-count",
            checked: i === 7,
            onChange: () => B(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "journey-lesson", children: S ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Tunnistit kaikki ",
        i,
        " sointua. ",
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: () => B(), children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Mikä avoin sointu?" }),
        /* @__PURE__ */ o.jsxs("span", { children: [
          "Sointu ",
          d + 1,
          " / ",
          l.length
        ] })
      ] }),
      /* @__PURE__ */ o.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ o.jsx(
        vi,
        {
          area: I,
          marks: V,
          mutedStrings: $,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ o.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: w.map((F) => /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          className: m === F ? "right" : y.includes(F) ? "wrong" : "",
          disabled: !!m || y.includes(F),
          "aria-pressed": m === F,
          onClick: () => z(F),
          children: F
        },
        F
      )) }),
      /* @__PURE__ */ o.jsx(
        "p",
        {
          className: m ? "feedback good" : y.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: m ? `Oikein! Tämä on ${M.name}-sointu.` : y.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: J, children: d === l.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ee = (s, i) => ({ first: s, ...i ? { second: i } : {} }), ys = () => [
  Ee("Gm", "F"),
  Ee("Gm"),
  Ee("B♭", "F"),
  Ee("Gm"),
  Ee("Gm", "F"),
  Ee("Gm"),
  Ee("E♭", "F"),
  Ee("Gm")
], gs = () => [
  Ee("B♭", "F"),
  Ee("Gm", "Dm"),
  Ee("E♭", "F"),
  Ee("Gm", "Dm")
], xs = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], um = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Sy = [
  { id: "intro", title: "Intro", start: 0, bars: [Ee("Gm", "F"), Ee("Gm"), Ee("B♭", "F"), Ee("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ys(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...gs(), Ee("E♭"), { ...Ee("E♭"), passingBass: "F" }],
    lyrics: xs,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ee("Gm", "F"), Ee("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: ys(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...gs(), Ee("E♭"), Ee("F")],
    lyrics: xs
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [Ee("Gm"), Ee("Dm"), Ee("F"), Ee("C"), Ee("Gm"), Ee("Dm"), Ee("E♭"), Ee("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: ys(),
    lyrics: um
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...gs(), Ee("E♭", "F"), Ee("Gm")],
    lyrics: xs
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      Ee("E♭", "F"),
      { ...Ee("Gm"), possibleChord: "Dm" },
      Ee("E♭", "F"),
      Ee("Gm", "F"),
      { ...Ee("Gm"), possibleChord: "Dm" },
      Ee("Gm", "F"),
      Ee("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], Ey = [
  { id: "intro", title: "Intro", start: 0, bars: [Ee("Gm", "F"), Ee("Gm"), Ee("B♭", "F"), Ee("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ys(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...gs(), Ee("E♭"), Ee("E♭")],
    lyrics: xs
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: ys(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...gs(), Ee("E♭"), Ee("F")],
    lyrics: xs
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [Ee("Gm"), Ee("Dm"), Ee("F"), Ee("C"), Ee("Gm"), Ee("Dm"), Ee("E♭"), Ee("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: ys(),
    lyrics: um
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...gs(), Ee("B♭", "F"), Ee("Gm"), Ee("E♭", "F"), Ee("Gm")],
    lyrics: xs
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ee("E♭", "F"), Ee("Gm", "F"), Ee("E♭", "F"), Ee("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], Ss = {
  acoustic: Sy,
  normal: Ey
}, Ny = "normal", Mu = "yksi-sointu-kaksi-askelta", Vu = {
  acoustic: Mu + "-akustinen",
  normal: Mu + "-normaali"
}, cm = (s) => s === Mu || Object.values(Vu).includes(s ?? "");
function Cy(s) {
  const i = Object.entries(Vu).find(([, r]) => r === s);
  return i ? i[0] : null;
}
const Ty = (s) => Vu[s], sf = (s) => {
  const i = Math.max(0, Math.floor(Number.isFinite(s) ? s : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function Ku(s, i = "acoustic") {
  const r = Ss[i], l = r[s], c = r[s + 1];
  return c ? (c.start - l.start) / l.bars.length : 240 / 69;
}
function Uu(s, i = "acoustic") {
  const r = Ss[i], l = Math.max(0, Number.isFinite(s) ? s : 0);
  let c = 0;
  for (let g = 1; g < r.length && !(l < r[g].start); g++)
    c = g;
  const d = r[c];
  let f = 0;
  for (; f + 1 < d.bars.length && l >= gr(c, f + 1, i); )
    f++;
  const m = gr(c, f, i), v = Ku(c, i) / 4;
  let y = 1;
  for (; y < 4 && l >= m + y * v; ) y++;
  const p = d.bars[f];
  return {
    section: d,
    sectionIndex: c,
    barIndex: f,
    beat: y,
    chord: p.second && y >= 3 ? p.second : p.first
  };
}
function gr(s, i, r = "acoustic") {
  return Ss[r][s].start + Ku(s, r) * i;
}
function My(s) {
  return Ss[s].flatMap((i, r) => i.bars.flatMap((l, c) => {
    const d = gr(r, c, s), f = { section: i, sectionIndex: r, barIndex: c, part: "first", chord: l.first, time: d };
    if (!l.second) return [f];
    const m = Ku(r, s) / 2;
    return [f, { ...f, part: "second", chord: l.second, time: d + m }];
  }));
}
function by(s, i = "acoustic", r = !1) {
  const l = Ss[i], c = Uu(s, i), d = c.section.bars[c.barIndex], f = c.beat >= 3 && d.second ? "second" : "first", m = My(i), v = m.findIndex((S) => S.sectionIndex === c.sectionIndex && S.barIndex === c.barIndex && S.part === f), p = [
    ...m.slice(v + 1).map((S) => ({ ...S, wrapped: !1 })),
    ...r ? m.slice(0, v + 1).map((S) => ({ ...S, wrapped: !0 })) : []
  ].find((S) => S.chord !== c.chord) ?? null;
  let g = null;
  const x = c.sectionIndex === l.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!x || r)) {
    const S = x ? 0 : c.sectionIndex + 1, M = l[S], w = M.bars[0].first;
    g = {
      section: M,
      sectionIndex: S,
      firstChord: w,
      wrapped: x,
      continues: w === (d.second ?? d.first)
    };
  }
  return { nextChord: p, nextSection: g };
}
function _y(s) {
  const i = s.filter((m) => m.lyrics?.length), r = (m) => 1 + (m.lyrics?.length ?? 0), l = i.reduce((m, v) => m + r(v), 0);
  let c = 0, d = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const v = Math.abs(l - 2 * f);
    (v < d || v === d && f >= l - f) && (c = m, d = v), m < i.length && (f += r(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const bu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], dm = "musiikin-kartta:kappale-sointuvihjeet:v1", Wa = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, rf = {
  showChords: !0,
  level: 0,
  fadeOrder: Wa
};
function Fa(s, i) {
  return !i.showChords || i.level >= i.fadeOrder[s];
}
function af(s) {
  if (!s) return { ...rf, fadeOrder: { ...Wa } };
  try {
    const i = JSON.parse(s);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const r = i, l = r.level, c = { ...Wa }, d = r.fadeOrder;
    if (d && typeof d == "object") {
      const f = d;
      for (const m of bu)
        [1, 2, 3, 4].includes(f[m]) && (c[m] = f[m]);
    }
    return {
      showChords: typeof r.showChords == "boolean" ? r.showChords : !0,
      level: typeof l == "number" && [0, 1, 2, 3, 4].includes(l) ? l : 0,
      fadeOrder: c
    };
  } catch {
    return { ...rf, fadeOrder: { ...Wa } };
  }
}
function Ay() {
  try {
    return af(localStorage.getItem(dm));
  } catch {
    return af(null);
  }
}
const Py = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Ry(s) {
  const i = Py.exec(s.trim());
  if (!i) return s;
  const [, r, , l = "", c = ""] = i;
  return r + "5" + l + c;
}
const Ly = (s, i) => i === "power" ? Ry(s) : s, Oy = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], $y = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Iy({ version: s, position: i, loop: r = !1, onSeek: l }) {
  const [c, d] = b.useState(Ay), [f, m] = b.useState(null), [v, y] = b.useState(!1), [p, g] = b.useState("full"), x = (W) => Ly(W, p), S = Ss[s], M = Uu(i, s), { section: w, sectionIndex: E, barIndex: $, beat: I, chord: V } = M, B = I >= 3 && w.bars[$].second ? "second" : "first", z = (W, re, de) => `${s}:${W}:${re}:${de}`, J = (W, re) => z(w.id, W, re), F = J($, B), A = Fa(V, c), U = A && f === F, q = (W, re, de) => !Fa(W, c) || f === J(re, de), oe = c.showChords && c.level === 0, K = bu.filter((W) => Fa(W, c)).length, { nextSection: H } = by(i, s, r), se = !!H && Fa(H.firstChord, c);
  return b.useEffect(() => {
    m(null);
  }, [F]), b.useEffect(() => {
    try {
      localStorage.setItem(dm, JSON.stringify(c));
    } catch {
    }
  }, [c]), /* @__PURE__ */ o.jsxs("section", { className: "song-chord-panel", "aria-labelledby": "song-chord-heading", children: [
    /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ o.jsx("h3", { id: "song-chord-heading", children: "Harjoituskartta" }),
      /* @__PURE__ */ o.jsxs("span", { children: [
        c.showChords && c.level === 0 ? "G-molli · " : "",
        "4/4 · noin 69 BPM"
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "song-hint-controls", role: "group", "aria-label": "Sointujen ja sanojen asetukset", children: [
      /* @__PURE__ */ o.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "checkbox",
            checked: c.showChords,
            onChange: (W) => {
              d((re) => ({ ...re, showChords: W.target.checked })), m(null);
            }
          }
        ),
        "Näytä soinnut"
      ] }),
      /* @__PURE__ */ o.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "checkbox",
            checked: v,
            onChange: (W) => y(W.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ o.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ o.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([W, re]) => /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: W,
              checked: p === W,
              onChange: () => g(W)
            }
          ),
          /* @__PURE__ */ o.jsx("span", { children: re })
        ] }, W))
      ] }),
      /* @__PURE__ */ o.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ o.jsx(
          "select",
          {
            id: "song-hint-level",
            value: c.level,
            disabled: !c.showChords,
            onChange: (W) => {
              const re = Number(W.target.value);
              d((de) => ({ ...de, level: re })), m(null);
            },
            children: Oy.map((W) => /* @__PURE__ */ o.jsx("option", { value: W.value, children: W.label }, W.value))
          }
        )
      ] }),
      /* @__PURE__ */ o.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: K === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${K}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ o.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ o.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ o.jsx("div", { className: "song-fade-order", children: bu.map((W) => /* @__PURE__ */ o.jsxs("label", { children: [
        W,
        /* @__PURE__ */ o.jsx(
          "select",
          {
            "aria-label": W + ": piilotusvaihe",
            value: c.fadeOrder[W],
            onChange: (re) => {
              const de = Number(re.target.value);
              d((Y) => ({ ...Y, fadeOrder: { ...Y.fadeOrder, [W]: de } })), m(null);
            },
            children: $y.map((re) => /* @__PURE__ */ o.jsx("option", { value: re.value, children: re.label }, re.value))
          }
        )
      ] }, W)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ o.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ o.jsx(
          "select",
          {
            id: "song-section-jump",
            value: w.id,
            onChange: (W) => {
              const re = S.find((de) => de.id === W.target.value);
              re && l(re.start);
            },
            children: S.map((W) => /* @__PURE__ */ o.jsxs("option", { value: W.id, children: [
              sf(W.start),
              " · ",
              W.title
            ] }, W.id))
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ o.jsxs("p", { className: "song-current-chord", children: [
          A && !U ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ o.jsx("strong", { children: A && !U ? "?" : x(V) }),
          /* @__PURE__ */ o.jsxs("span", { children: [
            w.title,
            ", tahti ",
            $ + 1,
            ", isku ",
            I,
            "/4"
          ] }),
          A && /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(U ? null : F),
              children: U ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        H && /* @__PURE__ */ o.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ o.jsx("strong", { children: se ? "?" : x(H.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": w.title + ": tahdit", children: w.bars.map((W, re) => {
      const de = re === $, Y = de && (I < 3 || !W.second), ce = de && I >= 3 && !!W.second, te = q(W.first, re, "first"), T = W.second ? q(W.second, re, "second") : !1, N = (te ? x(W.first) : "sointu piilossa") + (W.second ? " " + (T ? x(W.second) : "sointu piilossa") : "") + (oe && W.passingBass ? " (basson kulku " + W.passingBass + ")" : "") + (oe && W.possibleChord ? " (" + x(W.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (de ? " active" : ""),
          "aria-pressed": de,
          "aria-label": "Tahti " + (re + 1) + ": " + N + ". Siirry kohtaan " + sf(gr(E, re, s)),
          onClick: () => l(gr(E, re, s)),
          children: [
            /* @__PURE__ */ o.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              re + 1
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ o.jsx("strong", { className: Y && te ? "now" : "", children: te ? x(W.first) : "?" }),
              W.second && /* @__PURE__ */ o.jsx("strong", { className: ce && T ? "now" : "", children: T ? x(W.second) : "?" })
            ] }),
            oe && W.passingBass && /* @__PURE__ */ o.jsxs("small", { children: [
              "Basso: (",
              W.passingBass,
              "), isku 4"
            ] }),
            oe && W.possibleChord && /* @__PURE__ */ o.jsxs("small", { children: [
              "Mahdollinen (",
              x(W.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        re
      );
    }) }),
    v ? /* @__PURE__ */ o.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ o.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ o.jsx("div", { className: "song-all-lyrics-grid", children: _y(S).map((W, re) => /* @__PURE__ */ o.jsx("div", { className: "song-lyrics-column", children: W.map((de) => /* @__PURE__ */ o.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ o.jsx("h5", { children: de.title }),
        de.lyrics?.map((Y, ce) => /* @__PURE__ */ o.jsx("p", { children: Y }, ce))
      ] }, de.id)) }, re)) }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : w.lyrics && /* @__PURE__ */ o.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ o.jsxs("h4", { children: [
        w.title,
        ": sanat"
      ] }),
      w.lyrics.map((W, re) => /* @__PURE__ */ o.jsx("p", { children: W }, re))
    ] }),
    oe && w.note && /* @__PURE__ */ o.jsx("p", { className: "song-chord-note", children: w.note })
  ] });
}
const Za = 7, Fy = { name: "bluesasteikko", base: Be.SCALES.mp.base, add: [[6, "♭5"]] }, su = [
  {
    id: "mp",
    title: "G-mollipentatoninen",
    scale: Be.SCALES.mp,
    system: "pentatonic",
    note: "G-mollipentatoninen on hyvä lähtökohta kappaleen improvisointiin. Kuuntele, miten eri sävelet sopivat kulloinkin soivaan sointuun."
  },
  {
    id: "blues",
    title: "G-bluesasteikko",
    scale: Fy,
    system: "pentatonic",
    note: "Bluesille ominainen lisäsävel D♭ (♭5) on jännite- ja ohitussävel: soita se ohimennen C:n ja D:n välissä, älä jää siihen pitkäksi kohdesäveleksi."
  },
  {
    id: "aeolian",
    title: "G-luonnollinen molli (aiolinen)",
    scale: Be.SCALES.aeolian,
    system: "3nps",
    note: "Kappaleen mollisävellajin kaikki seitsemän säveltä. Kitarasoolon C-soinnun aikana E♭ hankaa soinnun E-säveltä vastaan."
  }
];
function Dy(s) {
  return Be.scaleNotes(s).map(([i, r]) => Be.noteName(Za, i, r));
}
const hm = (s) => s === "pentatonic" ? 5 : 7;
function By(s, i, r) {
  const l = i.filter((m) => m >= 1 && m <= hm(s.system)), c = Be.fingeringBoxes(Za, s.scale, s.system, l, r);
  if (s.id !== "blues") return c;
  const d = s.scale.add.map(([m]) => (Za + m) % 12), f = (m, v) => v >= 0 && v <= r && d.includes((Be.OPEN_PITCHES[m] + v) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((v) => {
    const y = v.strings.map((g, x) => {
      if (!g.length) return g;
      const S = g[g.length - 1];
      return f(x, S + 1) ? [...g.slice(0, -1), S + 1] : g;
    }), p = y.flat();
    return { ...v, strings: y, start: Math.min(...p), end: Math.max(...p) };
  }) }));
}
const of = 17;
function zy({ open: s }) {
  const [i, r] = b.useState("mp"), [l, c] = b.useState({ pentatonic: [], "3nps": [] }), [d, f] = b.useState(!1), [m, v] = b.useState(!1), y = b.useRef(null), p = su.find((E) => E.id === i) ?? su[0], g = l[p.system], x = By(p, g, of), S = x.some((E) => E.positions.length > 0), M = Be.renderBoard(Za, p.scale, of, {
    automatic: !0,
    boxes: x,
    onlyBoxNotes: S && d,
    label: p.title + (g.length ? ", " + g.map((E) => "boksi " + E).join(", ") : "")
  });
  b.useEffect(() => {
    const E = y.current;
    !E || !s || x.length === 1 && Be.revealPositions(E, ".box-highlight");
  }, [M, s]);
  function w(E, $) {
    c((I) => ({ ...I, [p.system]: $ ? [...I[p.system], E].sort((V, B) => V - B) : I[p.system].filter((V) => V !== E) }));
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ o.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ o.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ o.jsx("select", { value: i, onChange: (E) => r(E.target.value), children: su.map((E) => /* @__PURE__ */ o.jsx("option", { value: E.id, children: E.title }, E.id)) })
    ] }) }),
    /* @__PURE__ */ o.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ o.jsx("strong", { children: p.title }),
      /* @__PURE__ */ o.jsx("span", { children: Dy(p.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "song-scale-note", children: p.note }),
    /* @__PURE__ */ o.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: y,
        role: "region",
        tabIndex: 0,
        "aria-label": "Asteikko otelaudalla",
        dangerouslySetInnerHTML: { __html: M }
      }
    ),
    /* @__PURE__ */ o.jsxs("div", { className: "legend", children: [
      /* @__PURE__ */ o.jsxs("span", { children: [
        /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "#4b2fd6", border: "2px solid #fff" } }),
        "Juurisävel G (1)"
      ] }),
      /* @__PURE__ */ o.jsxs("span", { children: [
        /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "#6d4aff" } }),
        "Asteikon sävel"
      ] }),
      p.scale.add.length > 0 && /* @__PURE__ */ o.jsxs("span", { children: [
        /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "#f0a13c" } }),
        p.id === "blues" ? "Bluessävel D♭ (♭5)" : "Mollin lisäsävel"
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { className: "song-box-settings", open: m, children: [
      /* @__PURE__ */ o.jsx("summary", { onClick: (E) => {
        E.preventDefault(), v(($) => !$);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ o.jsx("p", { className: "song-box-system", children: p.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ o.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: hm(p.system) }, (E, $) => $ + 1).map((E) => /* @__PURE__ */ o.jsxs("label", { className: "box-toggle", "data-box": E, children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "checkbox",
            value: E,
            checked: g.includes(E),
            onChange: ($) => w(E, $.target.checked)
          }
        ),
        " Boksi ",
        E
      ] }, p.system + E)) }),
      /* @__PURE__ */ o.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "checkbox",
            checked: S && d,
            disabled: !S,
            onChange: (E) => f(E.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: S ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const _t = ["backing", "guitar", "vocals"], Vy = 0.05, Ky = 5e-3;
function Uy(s) {
  const i = globalThis.navigator?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  if (s)
    try {
      return new r(s);
    } catch {
    }
  return new r();
}
const fi = 1152, Hy = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Wy = [44100, 48e3, 32e3];
function Ga(s) {
  let i = 0;
  for (s.length >= 10 && s[0] === 73 && s[1] === 68 && s[2] === 51 && (i = 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0)); i + 4 <= s.length && !(s[i] === 255 && (s[i + 1] & 224) === 224); ) i++;
  const r = [];
  let l = 0, c = 0, d = i;
  for (; d + 4 <= s.length && s[d] === 255 && (s[d + 1] & 224) === 224; ) {
    const S = s[d + 1], M = s[d + 2], w = s[d + 3];
    if ((S >> 3 & 3) !== 3 || (S >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const E = Hy[M >> 4 & 15] * 1e3, $ = Wy[M >> 2 & 3];
    if (!E || !$) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${d}`);
    const I = Math.floor(144 * E / $) + (M >> 1 & 1);
    if (d + I > s.length) break;
    if (!l)
      l = $, c = (w >> 6 & 3) === 3 ? 1 : 2;
    else if ($ !== l) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    r.push(d), d += I;
  }
  if (!r.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, v = 0;
  const y = r[0] + 4 + (c === 1 ? 17 : 32), p = String.fromCharCode(...s.subarray(y, y + 4));
  if (p === "Xing" || p === "Info") {
    v = 1;
    const S = s[y + 7], M = y + 8 + (S & 1 ? 4 : 0) + (S & 2 ? 4 : 0) + (S & 4 ? 100 : 0) + (S & 8 ? 4 : 0), w = s.subarray(M, M + 4);
    if (M + 24 <= r[1] && w.length === 4 && [...w].every((E) => E >= 32 && E < 127)) {
      const E = M + 21;
      f = s[E] << 4 | s[E + 1] >> 4, m = (s[E + 1] & 15) << 8 | s[E + 2];
    }
  }
  const g = Uint32Array.from(r.slice(v)), x = Math.max(0, g.length * fi - f - m);
  return { sampleRate: l, channels: c, frameOffsets: g, dataEnd: d, delay: f, padding: m, length: x };
}
const fm = 2, Gy = 1;
function ru(s, i, r, l = 0) {
  const c = i + s.delay, d = c + r, f = s.frameOffsets.length, m = Math.max(0, Math.floor(c / fi) - fm), v = Math.min(f, Math.ceil(d / fi) + Gy + Math.ceil(l / fi));
  return { firstFrame: m, endFrame: v, skip: c - m * fi + l };
}
const Yy = [[100, 160], [1e3, 1060], [3e3, 3060]], fr = 2048, Dn = (fm + 1) * fi;
function mm(s) {
  if (s.length < Dn + fr) return !1;
  let i = 0;
  for (let r = Dn; r < Dn + fr; r++) i += s[r] * s[r];
  return i >= 1e-6;
}
function Qy(s, i, r, l, c = 1700) {
  if (!mm(i)) return null;
  const d = l * fi - r.delay;
  let f = null, m = 1 / 0;
  for (let y = 0; y <= c; y++) {
    const p = d - y;
    if (p + Dn < 0 || p + Dn + fr > s.length) continue;
    let g = 0;
    for (let x = Dn; x < Dn + fr && g < m; x += 8) g = Math.max(g, Math.abs(i[x] - s[p + x]));
    g < m && (m = g, f = y);
  }
  if (f === null) return null;
  let v = 0;
  for (let y = Dn; y < Dn + fr; y++) v = Math.max(v, Math.abs(i[y] - s[d - f + y]));
  return v <= 1e-4 ? f : null;
}
function au(s, i, r) {
  const l = r.endFrame < i.frameOffsets.length ? i.frameOffsets[r.endFrame] : i.dataEnd;
  return s.slice(i.frameOffsets[r.firstFrame], l);
}
function Jy(s, i) {
  let r;
  try {
    r = Ga(s);
  } catch {
    return null;
  }
  const l = r.frameOffsets;
  if (l.length < 3) return null;
  const c = l[0], d = l[1] - c;
  for (let v = 2; v < l.length; v++) if (l[v] - l[v - 1] !== d) return null;
  const f = Math.floor((i - c) / d);
  if (f < l.length || c + f * d !== i) return null;
  const m = new Uint32Array(f);
  for (let v = 0; v < f; v++) m[v] = c + v * d;
  return { ...r, frameOffsets: m, dataEnd: i, length: Math.max(0, f * fi - r.delay - r.padding) };
}
function Xy(s) {
  return s.length < 10 ? null : (s[0] === 73 && s[1] === 68 && s[2] === 51 ? 10 + ((s[6] & 127) << 21 | (s[7] & 127) << 14 | (s[8] & 127) << 7 | s[9] & 127) + (s[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Zy {
  constructor(i, r) {
    this.total = i, this.now = r, this.bytes = new Uint8Array(i);
  }
  total;
  now;
  bytes;
  received = 0;
  done = !1;
  error = null;
  layout = null;
  firstByteAt = null;
  doneAt = null;
  verified = 0;
  headerKey = -1;
  waiters = [];
  /** Lukee virran loppuun. Virheet (myös keskeytys) merkitään ja välitetään odottajille. */
  async run(i) {
    const r = i.getReader();
    try {
      for (; ; ) {
        const { value: l, done: c } = await r.read();
        if (c) break;
        if (l?.length) {
          if (this.received + l.length > this.total) throw new Error("MP3-virta on pidempi kuin Content-Length");
          this.bytes.set(l, this.received), this.received += l.length, this.firstByteAt ??= this.now(), this.verify(), this.notify();
        }
      }
      if (this.received !== this.total) throw new Error(`MP3-virta katkesi (${this.received}/${this.total} tavua)`);
      this.done = !0, this.doneAt = this.now(), this.notify();
    } catch (l) {
      this.fail(l instanceof Error ? l : new Error(String(l)));
      try {
        r.releaseLock();
      } catch {
      }
    }
  }
  /** Ennustettu rakenne käyttöön: tarkistetaan jo saapuneet ja jatkossa saapuvat kehysotsakkeet. */
  useLayout(i) {
    this.layout = i;
    const r = i.frameOffsets[0];
    this.headerKey = this.bytes[r + 1] << 8 | this.bytes[r + 2] & 254, this.verify();
  }
  verify() {
    const i = this.layout;
    if (!i || this.error) return;
    const r = i.frameOffsets;
    for (; this.verified < r.length && r[this.verified] + 4 <= this.received; ) {
      const l = r[this.verified], c = this.bytes[l + 1] << 8 | this.bytes[l + 2] & 254;
      if (this.bytes[l] !== 255 || c !== this.headerKey) {
        this.fail(new Error(`MP3-kehys ${this.verified} ei vastaa ennustettua rakennetta`));
        return;
      }
      this.verified++;
    }
  }
  fail(i) {
    if (!(this.error || this.done)) {
      this.error = i;
      for (const r of this.waiters.splice(0)) r.reject(i);
    }
  }
  notify() {
    const i = this.waiters.filter((r) => this.done || this.received >= r.need);
    this.waiters = this.waiters.filter((r) => !i.includes(r));
    for (const r of i) r.resolve();
  }
  /** Valmis, kun tavut [0, end) ovat saapuneet (ja ennustetun rakenteen kehysotsakkeet tarkistettu niiltä osin). */
  waitForBytes(i, r) {
    return r?.aborted ? Promise.reject(r.reason) : this.error ? Promise.reject(this.error) : this.done || this.received >= i ? Promise.resolve() : new Promise((l, c) => {
      const d = {
        need: i,
        resolve: () => {
          r?.removeEventListener("abort", f), l();
        },
        reject: (m) => {
          r?.removeEventListener("abort", f), c(m);
        }
      }, f = () => {
        this.waiters = this.waiters.filter((m) => m !== d), d.reject(r.reason);
      };
      this.waiters.push(d), r?.addEventListener("abort", f, { once: !0 });
    });
  }
  has(i) {
    return this.done || this.received >= i;
  }
  /** Vastaanottonopeus (tavua/s) ensimmäisestä tavusta lähtien, tai null ennen luotettavaa arviota. */
  rate() {
    if (this.firstByteAt === null) return null;
    const i = (this.now() - this.firstByteAt) / 1e3;
    return i >= 0.4 ? this.received / i : null;
  }
}
const lf = 16, qy = 0.8;
function eg(s, i) {
  if (s.done) return !0;
  const r = s.layout;
  if (!r || i <= 0) return !1;
  const l = r.frameOffsets[0], c = (s.total - l) / i, d = l + c * lf + 4 * (r.frameOffsets[1] - l);
  if (s.received < d) return !1;
  const f = s.rate();
  if (f === null) return !1;
  const m = s.total - qy * f * Math.max(0, i - lf);
  return s.received >= m;
}
const tg = 10, uf = 4, ng = 6, ig = 1, sg = 400, cf = 256, ur = 100, hi = 128, rg = 3, ag = 0.25, og = 5, ou = 40, lg = 1, ug = 3, df = 4096, cg = 0.025, dg = 2048, hg = 480, hf = 0.5, fg = 48, mg = 50;
class ff extends Error {
}
class mf extends Error {
}
const pm = (s, i) => i ? pm(i, s % i) : s, pf = (s, i) => i < s.frameOffsets.length ? s.frameOffsets[i] : s.dataEnd;
class lu {
  constructor(i, r = {}) {
    this.context = i, this.fetchImpl = r.fetch ?? ((f, m) => fetch(f, m)), this.now = r.now ?? (() => performance.now()), this.setIntervalImpl = r.setInterval ?? ((f, m) => setInterval(f, m)), this.clearIntervalImpl = r.clearInterval ?? ((f) => clearInterval(f)), this.decoderFor = r.decoderFor, this.progressive = r.progressive ?? !1, this.sleep = r.sleep ?? ((f) => new Promise((m) => setTimeout(m, f))), this.yieldTask = r.yieldTask ?? (() => new Promise((f) => setTimeout(f, 1))), this.freshClockWait = r.freshClock ?? !0, this.clockProbeEnabled = r.clockProbe ?? !0, this.clockKind = r.clockKind ?? null, this.clockKind === "suora" && (this.clockBurst = r.clockBurst ?? hi);
    const l = {}, c = {};
    for (const f of _t)
      l[f] = i.createGain(), c[f] = i.createGain(), l[f].connect(c[f]), c[f].connect(i.destination);
    this.inputs = l, this.levels = c;
    const d = i;
    this.stateEvents = typeof d.addEventListener == "function", this.stateEvents && d.addEventListener("statechange", this.onContextState);
  }
  context;
  state = "tyhja";
  error = "";
  /** Viimeisimmän virheen laji: kalibrointi ja näytetaajuus eivät korjaannu uudella yrityksellä. */
  errorKind = null;
  events = [];
  onEnded;
  onStateChange;
  /** Toisto keskeytyi purkuvirheeseen (soitin on tilassa 'virhe'). */
  onError;
  /** Virtalataus: toisto odottaa, että seuraavan palan tavut saapuvat (true) tai jatkuu (false). */
  onWaitingChange;
  /**
   * #225 / L5.3: alivuoto (pala ajastettiin tuoreena aloituksena, saumaan tuli aukko). myohassa = kuinka paljon pala oli
   * myöhässä päätöshetkellä (ms, negatiivinen = ennakko jäi alle rajan); verkko = sauma odotti tavuja juuri ennen.
   */
  onUnderrun;
  waiting = !1;
  /** #225 / L5.3: kontekstin kellon mitattu laji (null: ei vielä mitattu, käsitellään kuten tilannekuvaa). */
  clockKind = null;
  /** #225 / L5.3: suoran kellon mitattu renderöintipurske kehyksinä (kellon suurin eteneminen yhdellä kertaa). */
  clockBurst = null;
  /** Mittausta varten: raitakohtaiset tulot ennen tasoa (lähteet kytkeytyvät näihin). */
  inputs;
  levels;
  data = null;
  length = 0;
  rate = 0;
  channels = 2;
  /** Selaimen MP3-dekooderin viive raakakehysten purussa (kalibroidaan kerran: Apple 0, FFmpeg 529). */
  decoderDelay = null;
  slots = [];
  pending = [];
  gen = 0;
  useCounter = 0;
  session = null;
  sessionId = 0;
  offset = 0;
  looping = !1;
  loadToken = 0;
  controller = null;
  /** Virtalatauksen keskeytys (jatkuu taustalla 'valmis'-tilan jälkeen; versionvaihto ja poistuminen keskeyttävät). */
  streamController = null;
  streams = [];
  progressive;
  sleep;
  yieldTask;
  freshClockWait;
  clockProbeEnabled;
  /**
   * #225 / L5.3: viimeisin tuoreen kellon havainto: kellon arvo, seinäkello havaintohetkellä, väli edellisestä
   * muuttumattomasta luvusta (ms; kello on päivittynyt jossain sen aikana) ja kellon harppaus (s).
   */
  fresh = null;
  pumping = !1;
  pumpQueued = !1;
  timer = null;
  /**
   * #225 / L5.6: päättyneet tai pysäytetyt palat, joiden lähteet odottavat ended-tapahtumaa tai joiden allaspaikan varaus
   * odottaa renderöinnin vahvistusta. Kuuluu soittimelle, ei istunnolle: uusi istunto ei näe vanhoja lähteitä.
   */
  retiring = /* @__PURE__ */ new Set();
  lifeTimer = null;
  /** Kontekstilla on statechange-tapahtuma: keskeytettynä ajastinta ei pyöritetä (kello ei etene). */
  stateEvents;
  onContextState = () => this.sweep();
  disposed = !1;
  graphDisconnected = !1;
  /** Pumppu ei saanut allaspaikkaa: varauksen vapautuminen pumppaa uudelleen. */
  poolWait = !1;
  missingEnded = 0;
  forcedRetire = 0;
  fetchImpl;
  now;
  setIntervalImpl;
  clearIntervalImpl;
  decoderFor;
  /** #225 / L5.6: lähteiden elinkaaren tila mittauksia ja testejä varten (vain luku). */
  get lifecycle() {
    let i = 0, r = 0;
    for (const l of this.retiring)
      i += l.live.size, l.lease && r++;
    return { retiring: this.retiring.size, liveSources: i, leases: r, missingEnded: this.missingEnded, forced: this.forcedRetire };
  }
  record(i, r = {}) {
    this.events.push({ kind: i, ms: Math.round(this.now()), ...r }), this.events.length > 500 && this.events.shift();
  }
  setState(i) {
    this.state !== i && (this.state = i, this.onStateChange?.(i));
  }
  /** Raitojen yhteinen kelvollinen pituus sekunteina. 0, jos kappaletta ei ole ladattu. */
  get duration() {
    return this.rate > 0 ? this.length / this.rate : 0;
  }
  get playing() {
    return this.session !== null;
  }
  /** Puretun äänen allas tavuina (paikat × raidat × näytteet × kanavat × 4). */
  get bufferBytes() {
    return this.slots.reduce((i, r) => i + _t.reduce((l, c) => {
      const d = r.buffers[c];
      return l + d.length * d.numberOfChannels * 4;
    }, 0), 0);
  }
  /** Ladatut pakatut MP3-tavut. */
  get compressedBytes() {
    return this.data ? _t.reduce((i, r) => i + this.data[r].bytes.byteLength, 0) : 0;
  }
  /** Lataa yhden version kolme MP3:a ja purkaa ensimmäisen palan valmiiksi. Edellinen versio vapautetaan ensin. */
  async load(i) {
    this.release();
    const r = ++this.loadToken, l = new AbortController();
    this.controller = l;
    const c = () => r === this.loadToken;
    this.error = "", this.errorKind = null, this.setState("ladataan");
    const d = this.now();
    this.record("lataus-alku");
    try {
      const f = {};
      if (this.progressive) {
        const x = await this.loadProgressive(i, l, d);
        if (!c()) return "peruttu";
        Object.assign(f, x);
      } else {
        const x = await Promise.all(_t.map(async (S) => {
          const M = await this.fetchImpl(i[S], { signal: l.signal });
          if (!M.ok) throw new Error(`${S}: HTTP ${M.status}`);
          const w = new Uint8Array(await M.arrayBuffer());
          return this.record("ladattu", { track: S, bytes: w.byteLength, kesto: Math.round(this.now() - d) }), w;
        }));
        if (!c()) return "peruttu";
        _t.forEach((S, M) => {
          f[S] = { bytes: x[M], layout: Ga(x[M]) };
        }), this.setState("puretaan");
      }
      if (new Set(_t.map((x) => f[x].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const v = f.backing.layout.sampleRate, y = Math.max(..._t.map((x) => f[x].layout.channels));
      (v !== this.rate || y !== this.channels) && (this.slots = []), this.rate = v, this.channels = y;
      const p = this.grid;
      if (p > hg) throw new mf(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${v} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(..._t.map((x) => f[x].layout.length)) / p) * p, this.data = f, this.gen++, v !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: v, konteksti: this.context.sampleRate, ruudukko: p }), this.decoderDelay === null && await this.calibrate(f, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((x) => eg(x, this.duration)); ) {
          const x = this.streams.find((S) => S.error);
          if (x) throw x.error;
          if (await this.sleep(100), !c()) return "peruttu";
        }
        this.record("alku-valmis", { tavut: this.streams.map((x) => x.received), kesto: Math.round(this.now() - d) });
      }
      return this.controller = null, this.record("valmis", {
        kesto: Math.round(this.now() - d),
        bytes: this.bufferBytes,
        compressed: this.compressedBytes,
        duration: this.duration,
        sampleRate: v
      }), this.setState("valmis"), "valmis";
    } catch (f) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = f instanceof Error ? f.message : String(f), this.errorKind = f instanceof ff ? "kalibrointi" : f instanceof mf ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
    }
  }
  /** Peruu kesken olevan latauksen tai ensimmäisen palan purun. */
  cancel() {
    this.state !== "ladataan" && this.state !== "puretaan" || this.release();
  }
  /** Pysäyttää toiston ja unohtaa version (versionvaihto). Allas säilyy uudelleenkäyttöä varten. */
  release() {
    this.controller && (this.loadToken++, this.controller.abort(), this.controller = null, this.record("peruttu")), this.stopSession(), this.abortStreams(), this.setWaiting(!1);
    const i = this.data !== null;
    this.data = null, this.length = 0, this.offset = 0, this.gen++;
    for (const r of this.slots)
      r.ready = !1, r.gen = -1;
    i && this.record("vapautettu"), this.state !== "tyhja" && this.setState("tyhja");
  }
  /**
   * Vapauttaa kaiken, myös altaan ja raitojen tasosolmut. AudioContextin sulkee omistaja.
   * #225 / L5.6: pysäytetyt lähteet ovat kytkettyinä raitojen tuloihin, kunnes ne päättyvät. Tasosolmut irrotetaan vasta
   * sen jälkeen (tai kun konteksti on suljettu): muuten graafi ei vetäisi lähteitä, eivätkä ne päättyisi WebKitissä.
   */
  dispose() {
    this.release(), this.slots = [], this.disposed = !0, this.sweep();
  }
  /** #225 / L5.6: raitojen solmut irti ja tilakuuntelija pois (kun päättymistä odottavia lähteitä ei ole). */
  disconnectGraph() {
    if (!this.graphDisconnected) {
      this.graphDisconnected = !0;
      for (const i of _t)
        this.inputs[i].disconnect(), this.levels[i].disconnect();
      this.stateEvents && this.context.removeEventListener("statechange", this.onContextState);
    }
  }
  /**
   * Soittaa kaikki raidat kohdasta at. Jos kohdan pala on valmiina, ääni alkaa START_LEAD_SECONDS:n päästä,
   * muuten heti kun pala on purettu. Palauttaa false, jos kappaletta ei ole ladattu.
   */
  play(i = this.offset) {
    if (this.state !== "valmis" || this.length <= 0) return !1;
    this.stopSession();
    const r = this.grid, l = Math.max(0, Math.min(Math.round(i * this.rate / r) * r, this.length - r));
    return this.session = { id: ++this.sessionId, items: [], nextFrame: null, nextTimeline: l, ending: !1 }, this.offset = l / this.rate, this.timer = this.setIntervalImpl(() => {
      this.pump();
    }, sg), this.pump(), !0;
  }
  /** Pysäyttää ja palauttaa kohdan, josta jatko alkaa. */
  pause() {
    const i = this.position();
    return this.session && this.record("tauko", { at: i }), this.stopSession(), this.offset = i, i;
  }
  /** Kelaa kohtaan at. Soiva kappale jatkuu uudesta kohdasta, pysäytetty aloittaa siitä. */
  seek(i) {
    this.session ? this.play(i) : this.offset = Math.max(0, Math.min(i, Math.max(0, this.duration - 1 / Math.max(1, this.rate)))), this.record("kelaus", { at: i });
  }
  /** Loop koko kappaleelle: lopun jälkeen seuraava pala alkaa kohdasta 0 samaan näytekehykseen. */
  setLoop(i) {
    if (this.looping === i) return;
    this.looping = i;
    const r = this.session;
    if (!r) return;
    if (i) {
      r.ending = !1, this.pump();
      return;
    }
    const l = this.context.currentTime * this.context.sampleRate, c = r.items.findIndex((d, f) => f > 0 && d.timelineStart === 0 && d.frame > l);
    if (c > 0) {
      const d = r.items.splice(c);
      for (const f of d) this.stopItem(f);
      r.nextFrame = d[0].frame, r.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, r) {
    const l = this.levels[i].gain;
    typeof l.setTargetAtTime == "function" ? l.setTargetAtTime(r, this.context.currentTime, Ky) : l.value = r;
  }
  level(i) {
    return this.levels[i].gain.value;
  }
  /** Aikajanan kohta kontekstin kellon hetkellä contextTime: se pala, jonka ajastettu alku on viimeksi ohitettu. */
  position(i = this.context.currentTime) {
    const r = this.session;
    if (!r || !r.items.length) return this.offset;
    const l = i * this.context.sampleRate;
    let c = r.items[0];
    for (const f of r.items)
      if (f.frame <= l) c = f;
      else break;
    if (l <= c.frame) return c.timelineStart / this.rate;
    const d = Math.min((l - c.frame) * this.rate / this.context.sampleRate, c.length);
    return Math.min(c.timelineStart + d, this.length) / this.rate;
  }
  /** Kuuluva kohta nyt (kuten D1): getOutputTimestamp, tai kontekstin kello miinus ilmoitetut viiveet. */
  audiblePosition(i = this.now()) {
    const r = this.context.getOutputTimestamp?.();
    let l;
    return r && typeof r.contextTime == "number" && typeof r.performanceTime == "number" && r.contextTime > 0 ? l = r.contextTime + (i - r.performanceTime) / 1e3 : l = this.context.currentTime - (this.context.outputLatency ?? 0) - (this.context.baseLatency ?? 0), this.position(Math.min(l, this.context.currentTime));
  }
  /** Purkaa aikajanan näytteet [start, start + length) uusiin taulukoihin (testejä ja tarkistuksia varten, ei altaaseen). */
  async readRange(i, r, l) {
    const c = this.data?.[i];
    if (!c) throw new Error("Kappaletta ei ole ladattu");
    const d = ru(c.layout, r, l, this.decoderDelay ?? 0);
    await c.ready?.(pf(c.layout, d.endFrame));
    const f = await this.decoder().decodeAudioData(au(c.bytes, c.layout, d).buffer);
    return Array.from({ length: f.numberOfChannels }, (m, v) => f.getChannelData(v).slice(d.skip, d.skip + l));
  }
  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  async loadProgressive(i, r, l) {
    const c = new AbortController();
    this.streamController = c, r.signal.addEventListener("abort", () => c.abort(), { once: !0 });
    const d = [];
    this.streams = d;
    const f = await Promise.all(_t.map(async (m) => {
      const v = await this.fetchImpl(i[m], { signal: c.signal });
      if (!v.ok) throw new Error(`${m}: HTTP ${v.status}`);
      const y = Number(v.headers.get("Content-Length"));
      if (!v.body || !Number.isSafeInteger(y) || y <= 0) {
        const S = new Uint8Array(await v.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: S.byteLength, kesto: Math.round(this.now() - l), virta: !1 }), [m, { bytes: S, layout: Ga(S) }];
      }
      const p = new Zy(y, this.now);
      d.push(p), p.run(v.body).then(() => {
        p.done && this.record("ladattu", { track: m, bytes: y, kesto: Math.round((p.doneAt ?? this.now()) - l), virta: !0 });
      }), await p.waitForBytes(10);
      const g = Math.min(y, Xy(p.bytes.subarray(0, p.received)) ?? y);
      await p.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((p.firstByteAt ?? this.now()) - l) });
      let x = Jy(p.bytes.subarray(0, Math.max(g, p.received)), y);
      if (x || (this.record("virta-ei-ennustetta", { track: m }), await p.waitForBytes(y), x = Ga(p.bytes)), p.useLayout(x), p.error) throw p.error;
      return [m, { bytes: p.bytes, layout: x, ready: (S, M) => p.waitForBytes(S, M), has: (S) => p.has(S) }];
    }));
    return Object.fromEntries(f);
  }
  abortStreams() {
    this.streamController?.abort(), this.streamController = null, this.streams = [];
  }
  setWaiting(i) {
    this.waiting !== i && (this.waiting = i, this.record(i ? "odottaa-latausta" : "lataus-ehti"), this.onWaitingChange?.(i));
  }
  /**
   * Käyttöliittymälle (vain luku, ei vaikuta lataukseen tai soittoon): taustalatauksen saapuneet ja kokonaistavut.
   * total = null, jos kaikkien raitojen kokoa ei tunneta; ilman virtaa ja ilman dataa { 0, null, false }.
   */
  get downloadStatus() {
    if (!this.streams.length)
      return this.data ? { received: this.compressedBytes, total: this.compressedBytes, complete: !0 } : { received: 0, total: null, complete: !1 };
    const i = this.streams.length === _t.length;
    return {
      received: this.streams.reduce((r, l) => r + l.received, 0),
      total: i ? this.streams.reduce((r, l) => r + l.total, 0) : null,
      complete: this.streams.every((r) => r.done) && (i || this.data !== null)
    };
  }
  /** Ladattu osuus (0…1) virtalatauksessa; 1, kun kaikki on ladattu tai virtaa ei käytetä. */
  get downloadProgress() {
    if (!this.streams.length) return this.data ? 1 : 0;
    const i = this.streams.reduce((r, l) => r + l.total, 0);
    return this.streams.reduce((r, l) => r + l.received, 0) / i;
  }
  /**
   * Mittaa kerran, miten selaimen dekooderi kohdistaa raakakehysten purun aikajanaan (Apple 0, Chromiumin FFmpeg 529
   * näytettä). Kokeillaan ikkunoita ja raitoja, kunnes löytyy ääntä ja bittitarkka vastaavuus. Jos ei löydy, lataus
   * päättyy hallittuun virheeseen eikä viivettä arvata (väärä arvo siirtäisi koko kappaleen).
   */
  async calibrate(i, r) {
    const l = this.decoder(), c = [], d = [];
    for (const f of _t) {
      const m = i[f].layout.frameOffsets.length, v = Yy.filter(([, y]) => m > y + 2);
      if (!v.length && m >= 16) {
        const y = Math.max(4, Math.floor(m / 3));
        v.push([y, Math.min(m - 2, y + 60)]);
      }
      for (const [y, p] of v) d.push([f, y, p]);
    }
    d.sort((f, m) => f[2] - m[2]);
    for (const [f, m, v] of d) {
      const { bytes: y, layout: p } = i[f];
      if (await i[f].ready?.(p.frameOffsets[v]), !r()) return;
      const g = await l.decodeAudioData(au(y, p, { firstFrame: m, endFrame: v }).buffer);
      if (!r()) return;
      if (!mm(g.getChannelData(0))) {
        c.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const x = await l.decodeAudioData(y.slice(0, p.frameOffsets[v]).buffer);
      if (!r()) return;
      const S = Qy(x.getChannelData(0), g.getChannelData(0), p, m);
      if (S !== null) {
        this.decoderDelay = S, this.record("kalibroitu", { track: f, kehys: m, dekooderiviive: S });
        return;
      }
      c.push(`${f}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new ff("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / pm(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(tg * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((l) => l.users === 0 && !l.filling), r = i.find((l) => !l.ready || l.gen !== this.gen);
    if (r) return r;
    if (i.length && this.slots.length >= uf) return i.reduce((l, c) => l.used <= c.used ? l : c);
    if (this.slots.length < uf) {
      const l = {};
      for (const d of _t) l[d] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
      const c = { buffers: l, gen: -1, start: 0, length: 0, ready: !1, filling: !1, users: 0, used: 0 };
      return this.slots.push(c), this.record("allas", { paikat: this.slots.length, bytes: this.bufferBytes }), c;
    }
    return i.length ? i.reduce((l, c) => l.used <= c.used ? l : c) : null;
  }
  /**
   * Pala, joka sisältää aikajanan näytteen start: valmis paikka altaasta, kesken oleva purku samalle kohdalle
   * (ei kahta purkua samasta palasta) tai uusi purku alkaen kohdasta start.
   */
  obtain(i) {
    const r = this.gen, l = this.slots.find((y) => y.ready && y.gen === r && i >= y.start && i < y.start + y.length);
    if (l)
      return l.used = ++this.useCounter, Promise.resolve(l);
    const c = this.pending.find((y) => y.gen === r && i >= y.start && i < y.start + y.length);
    if (c) return c.promise;
    const d = this.data, f = this.freeSlot();
    if (!f || !d) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), v = { gen: r, start: i, length: m, promise: Promise.resolve(null) };
    return v.promise = this.fill(f, d, r, i, m).finally(() => {
      this.pending = this.pending.filter((y) => y !== v);
    }), this.pending.push(v), v.promise;
  }
  async fill(i, r, l, c, d) {
    Object.assign(i, { gen: l, start: c, length: d, ready: !1, filling: !0 });
    const f = this.now();
    try {
      const m = this.decoder(), v = this.missingBytes(r, c, d);
      if (v)
        try {
          await v();
        } catch (p) {
          if (l !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw p;
        }
      const y = await Promise.all(_t.map(async (p) => {
        const { bytes: g, layout: x } = r[p], S = ru(x, c, d, this.decoderDelay ?? 0), M = await m.decodeAudioData(au(g, x, S).buffer);
        return { track: p, buffer: M, plan: S };
      }));
      if (i.filling = !1, l !== this.gen)
        return i.gen = -1, null;
      for (const { track: p, buffer: g, plan: x } of y) {
        const S = i.buffers[p];
        for (let M = 0; M < S.numberOfChannels; M++) {
          const w = g.getChannelData(Math.min(M, g.numberOfChannels - 1)).subarray(x.skip, x.skip + d);
          S.copyToChannel(w, M, 0), w.length < d && (S.copyToChannel(new Float32Array(d - w.length), M, w.length), this.record("pala-lyhyt", { track: p, start: c, puuttuu: d - w.length })), d < S.length && S.copyToChannel(new Float32Array(Math.min(dg, S.length - d)), M, d);
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: d / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, r, l) {
    const c = _t.map((d) => pf(i[d].layout, ru(i[d].layout, r, l, this.decoderDelay ?? 0).endFrame));
    return _t.every((d, f) => i[d].has?.(c[f]) ?? !0) ? null : (d) => Promise.all(_t.map((f, m) => i[f].ready?.(c[m], d)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, r) {
    const l = this.data, c = this.gen, d = (v) => v.gen === c && r >= v.start && r < v.start + v.length;
    if (!l || this.slots.some((v) => v.ready && d(v)) || this.pending.some(d)) return !1;
    const f = this.missingBytes(l, r, Math.min(this.segmentLength, this.length - r));
    if (!f) return !1;
    const m = new AbortController();
    return i.byteWait = m, this.setWaiting(!0), f(m.signal).then(() => {
      this.session === i && (i.byteWait = void 0, i.afterByteWait = !0, this.setWaiting(!1), this.pump());
    }, (v) => {
      this.session === i && this.fail(v);
    }), !0;
  }
  /**
   * Ajastaa istunnon paloja, kunnes ääntä on LOOKAHEAD_SECONDS valmiina. Vain yksi kierros kerrallaan. Hylätyn istunnon
   * (kelaus, tauko, versionvaihto) kesken jäänyt purku ei ajasta mitään, eikä sen virhe pysäytä uutta toistoa.
   */
  async pump() {
    if (this.pumping) {
      this.pumpQueued = !0;
      return;
    }
    const i = this.session;
    if (i && !this.expireMissingEnded(i)) {
      this.pumping = !0;
      try {
        for (; !i.ending && !i.byteWait; ) {
          const r = this.context.currentTime, l = this.now();
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= ng) return;
          let c = i.nextTimeline;
          if (c >= this.length) {
            if (!this.looping) {
              i.ending = !0, this.obtain(0).catch(() => this.record("alku-esipurku-virhe")), this.endIfFinished(i);
              return;
            }
            c = 0;
          }
          if (this.awaitBytes(i, c)) return;
          const d = await this.obtain(c);
          if (this.session !== i) return;
          if (!d) {
            const m = [...this.retiring].some((v) => v.lease);
            this.record(m ? "allas-odottaa" : "allas-taynna"), this.poolWait = m;
            return;
          }
          if (c === 0 && i.nextTimeline >= this.length && !this.looping) {
            i.ending = !0, this.endIfFinished(i);
            return;
          }
          if (i.nextFrame === null) {
            const m = this.nextToPrepare(d, c);
            if (m !== null && !await this.prepareNext(i, d, c, m)) return;
          }
          let f = 0;
          if (this.freshClockWait && this.needsFreshClock(i)) {
            const m = await this.freshClock(i);
            if (m === null) return;
            f = m;
          } else this.freshClockWait && this.freshNow() && (f = Math.min(ur / 1e3, this.fresh.step));
          this.schedule(i, d, c, this.clockLag(r, l), f);
        }
      } catch (r) {
        this.session === i && this.fail(r);
      } finally {
        this.pumping = !1, this.pumpQueued && (this.pumpQueued = !1, this.pump());
      }
    }
  }
  /**
   * #225 / L5.2: istunnon ensimmäinen osuus on altaan palan loppu (slot kattaa kohdan start). Jos osuus soi alle
   * PREPARE_SECONDS eikä seuraava pala (kappaleen lopussa loopin alku) ole valmiina, palauttaa sen aikajanakohdan,
   * muuten null. Puuttuvia tavuja ei odoteta: verkko-odotus kulkee awaitBytesin kautta ja näkyy käyttäjälle.
   * Synkroninen, jotta tavallinen aloitus ajastuu samalla kierroksella kuin ennen korjausta.
   */
  nextToPrepare(i, r) {
    const l = i.start + i.length;
    if ((l - r) / this.rate >= ig) return null;
    let c = l;
    if (c >= this.length) {
      if (!this.looping) return null;
      c = 0;
    }
    const d = this.data, f = this.gen;
    if (!d) return null;
    const m = (v) => v.gen === f && c >= v.start && c < v.start + v.length;
    return this.slots.some((v) => v.ready && m(v)) || !this.pending.some(m) && this.missingBytes(d, c, Math.min(this.segmentLength, this.length - c)) ? null : c;
  }
  /**
   * Purkaa seuraavan palan ennen istunnon aloitusta, jolloin molemmat ajastetaan samalla kierroksella ja saumat
   * pysyvät palarajoilla. Ensimmäisen palan paikka varataan odotuksen ajaksi, jottei seuraavan palan purku käytä
   * sitä. Palauttaa false, jos istunto vaihtui odotuksen aikana.
   */
  async prepareNext(i, r, l, c) {
    const d = this.now();
    r.users++;
    try {
      await this.obtain(c);
    } finally {
      r.users = Math.max(0, r.users - 1);
    }
    return this.record("esivalmistelu", { kohta: l / this.rate, seuraava: c / this.rate, kesto: Math.round(this.now() - d) }), this.session === i;
  }
  /**
   * Tarvitaanko tuore kello ennen ajastusta: istunnon ensimmäinen pala (tuore aloitus, L5.2), suoran kellon myöhästynyt
   * pala (L5.2) tai #225 / L5.3: muun kellon jatkopala lähellä saumaa, jos tuoretta havaintoa ei ole. Silloin päätös
   * myöhästymisestä tehdään vasta, kun kello on juuri päivittynyt (vanhentunut tilannekuva näyttäisi ennakkoa, jota ei ole).
   */
  needsFreshClock(i) {
    if (i.nextFrame === null) return !0;
    const r = this.context.sampleRate, l = i.nextFrame - Math.ceil(this.context.currentTime * r);
    return this.clockKind === "suora" ? l < this.lateLimit() : l >= Math.max(ag * r, 2 * this.lateLimit()) ? !1 : !this.freshNow();
  }
  /** Onko viimeisin tuoreen kellon havainto yhä voimassa (kello ei ole muuttunut, havainnosta ≤ FRESH_VALID_MS). */
  freshNow() {
    const i = this.fresh;
    return i !== null && this.context.currentTime === i.clock && this.now() - i.wall <= og;
  }
  /**
   * #225 / L5.3: kuinka monta kehystä renderöinti voi olla kontekstin kellon lukeman edellä. Pala, jonka ennakko on
   * tätä pienempi, ajastetaan tuoreena aloituksena (ilmoitettu alivuoto). Ks. SNAPSHOT_STEPS.
   */
  lateLimit() {
    if (this.clockKind === "suora") return Math.max(cf, (this.clockBurst ?? hi) + 2 * hi);
    const i = this.context.sampleRate, r = this.fresh, l = r !== null && this.context.currentTime === r.clock, c = l && r.step > 0 ? r.step : cg, d = l ? (r.gap + Math.max(0, this.now() - r.wall)) / 1e3 : ur / 1e3;
    return cf + Math.ceil((rg * c + d) * i);
  }
  setClockKind(i, r, l) {
    this.clockKind = i, this.clockBurst = l, this.record("kello", { laji: i, ms: Math.round(r * 10) / 10, ...l !== null ? { purske: l } : {} });
  }
  /**
   * #225 / L5.3: mittaa kerran soittimen elinaikana, muuttuuko kontekstin kello saman tehtävän aikana (suora) vai vain
   * tehtävien välissä (tilannekuva). Ajetaan ensimmäisessä tuoreessa aloituksessa heti, kun kellon on todettu etenevän
   * tehtävien välissä (freshClock), ennen ensimmäistäkään ajastusta: lajia ei tarvitse arvata ensimmäisille saumoille
   * (sovellusvaihdon tai versionvaihdon uusi soitin). Kesto: suora kello noin kaksi purskeväliä (Linux-Chromium
   * ≤ 25 ms), tilannekuva CLOCK_PROBE_MS. Keskeytetyssä kontekstissa koetta ei tehdä (laji jää tuntemattomaksi).
   */
  probeClock() {
    const i = this.context.state;
    if (i !== void 0 && i !== "running") return;
    const r = this.context.sampleRate, l = this.now(), c = this.context.currentTime;
    if (this.spinUntilChange(c, l, ou) !== null) {
      let d = Math.round((this.settle(l) - c) * r);
      for (let f = 1; f < ug; f++) {
        const m = this.context.currentTime;
        if (this.spinUntilChange(m, l, 3 * ou) === null) break;
        d = Math.max(d, Math.round((this.settle(l) - m) * r));
      }
      this.setClockKind("suora", this.now() - l, Math.min(df, Math.max(hi, d)));
      return;
    }
    this.setClockKind("tilannekuva", this.now() - l, null);
  }
  /** Lukee kelloa synkronisesti, kunnes se poikkeaa arvosta clock (palauttaa uuden arvon) tai aika (ms kokeen alusta) loppuu. */
  spinUntilChange(i, r, l) {
    for (let c = 0; c < 1e7 && this.now() - r < l; c++) {
      const d = this.context.currentTime;
      if (d !== i) return d;
    }
    return null;
  }
  /** Lukee kelloa, kunnes se on pysynyt paikallaan BURST_GAP_MS (purske päättyi); palauttaa arvon. */
  settle(i) {
    let r = this.context.currentTime, l = this.now();
    for (let c = 0; c < 1e7; c++) {
      const d = this.context.currentTime, f = this.now();
      if (d !== r)
        r = d, l = f;
      else if (f - l >= lg) break;
      if (f - i >= 4 * ou) break;
    }
    return r;
  }
  /**
   * #225 / L5.2: odottaa, kunnes kontekstin kello päivittyy (enintään FRESH_CLOCK_MAX_MS), jolloin pääsäikeen kello on
   * tuore juuri ajastushetkellä. Palauttaa havaitun päivitysvälin sekunteina (0, jos kello ei päivittynyt; enintään
   * FRESH_CLOCK_MAX_MS) tai null, jos istunto vaihtui. Väli lisätään aloituksen ennakkoon: äänigraafi voi renderöidä
   * enintään yhden päivitysvälin pääsäikeen kellon edellä (Chromium 128 kehystä ≈ 3 ms, Firefox Linux-CI:ssä 2688).
   */
  async freshClock(i) {
    const r = await this.waitClockChange(i);
    return r === null ? null : r > 0 && this.clockKind === null && this.clockProbeEnabled && (this.probeClock(), this.clockKind === "tilannekuva") ? this.waitClockChange(i).then((l) => l === null ? null : Math.min(ur / 1e3, l)) : Math.min(ur / 1e3, r);
  }
  /** Odottaa kontekstin kellon päivitystä (enintään FRESH_CLOCK_MAX_MS) ja kirjaa havainnon; palauttaa harppauksen (s). */
  async waitClockChange(i) {
    const r = this.context.currentTime, l = this.now();
    let c = l;
    for (let m = 0; m < 100 && this.context.currentTime === r && this.now() - l < ur; m++)
      if (c = this.now(), await this.yieldTask(), this.session !== i) return null;
    if (this.session !== i) return null;
    const d = this.now(), f = Math.max(0, this.context.currentTime - r);
    return this.fresh = { clock: this.context.currentTime, wall: d, gap: f > 0 ? d - c : d - l, step: f }, f;
  }
  /**
   * #225 / L5.2: kuinka paljon kontekstin kello (pääsäikeen currentTime) jäi seinäkellosta jälkeen purun odotuksen
   * aikana. Firefoxin pääsäikeen kello voi purun jälkeen olla äänigraafia jäljessä kokonaisen kierroksen (Linux-CI:ssä
   * 2688 kehystä): 50 ms:n päähän ajastettu aloitus osui jo renderöityyn kierrokseen ja alkoi 288 kehystä myöhässä
   * (docs/qa/225-l52-saumakorjaus/). Tuore aloitus siirretään tämän verran myöhemmäksi. Chromiumissa ja WebKitissä
   * kello etenee odotuksen ajan, jolloin viive on noin 0.
   */
  clockLag(i, r) {
    return Math.max(0, (this.now() - r) / 1e3 - (this.context.currentTime - i));
  }
  /**
   * Ajastaa palan kaikki raidat samaan kehykseen. lag on purun aikainen kellon jälki (clockLag) ja step tuoreen kellon
   * havaittu päivitysväli (L5.2); ne siirtävät tuoretta aloitusta myöhemmäksi.
   */
  schedule(i, r, l, c = 0, d = 0) {
    const f = this.context.sampleRate, m = l - r.start, v = r.length - m, y = Math.round(v * f / this.rate);
    let p = this.createSources(r);
    const g = this.context.currentTime, x = this.lateLimit(), S = this.clockKind === "suora" ? { purske: this.clockBurst } : {}, M = (F) => Math.ceil((F + c + Math.max(Vy + d, x / f)) * f);
    let w = i.nextFrame ?? M(g), E = i.nextFrame === null;
    const $ = i.afterByteWait === !0;
    i.afterByteWait = !1, i.nextFrame !== null && i.nextFrame < Math.ceil(g * f) + x && (this.underrun(i.nextFrame, g, x, c + d, { verkko: $, ...S }), w = M(g), E = !0);
    let I = 0;
    const V = this.startOrRetire(r, p, w, y, m, E ? 0 : x);
    if (this.learnBurst(g), V !== null) {
      const F = w - Math.ceil(this.context.currentTime * f);
      this.discardSources(r, p, V);
      const A = this.context.currentTime, U = V > 0 ? Math.max(0, Math.ceil(A * f) + hi - w) : 0;
      I = Math.min(v - this.grid, Math.ceil(U * this.rate / f / this.grid) * this.grid), this.underrun(w, A, x, c + d, { verkko: $, ...S, kilpailu: !0, raita: V, tarkistusEnnakko: F, ohitettu: I }), w = M(this.context.currentTime), p = this.createSources(r), this.startOrRetire(r, p, w, Math.round((v - I) * f / this.rate), m + I, 0);
    }
    const B = w / f, z = Math.round((v - I) * f / this.rate), J = {
      slot: r,
      frame: w,
      timelineStart: l + I,
      length: v - I,
      sources: p,
      done: !1,
      live: new Set(p),
      lease: !0,
      endTime: (w + z) / f
    };
    r.users++;
    for (const F of p) F.onended = () => this.sourceEnded(i, J, F);
    i.items.push(J), i.items.length === 1 ? this.record("soitto", { when: B, offset: l / this.rate, contextTime: this.context.currentTime, kellonViive: Math.round((c + d) * 1e3) }) : this.record("pala-ajastettu", { when: B, offset: l / this.rate, pituus: v / this.rate }), i.nextFrame = w + z, i.nextTimeline = l + v;
  }
  /**
   * #225 / L5.3: suora kello eteni ajastuksen aikana (kellon luvusta start()-kutsujen jälkeen) enemmän kuin mitattu
   * purske: arvio nostetaan havaittuun (renderöintijaksoon pyöristettynä, enintään MAX_BURST). Raja pysyy mitattuna,
   * vaikka kokeen purskeet olisivat olleet tavallista pienempiä.
   */
  learnBurst(i) {
    if (this.clockKind !== "suora" || this.clockBurst === null) return;
    const r = Math.ceil(Math.round((this.context.currentTime - i) * this.context.sampleRate) / hi) * hi;
    r <= this.clockBurst || (this.clockBurst = Math.min(df, r), this.record("purske", { purske: this.clockBurst }));
  }
  /** Kirjaa alivuodon diagnostiikkaan (kaikki alivuodot) ja ilmoittaa käyttöliittymälle (onUnderrun). */
  underrun(i, r, l, c, d) {
    const f = this.context.sampleRate, m = Math.round((r * f - i) / f * 1e3);
    this.record("alivuoto", {
      myohassa: m,
      kellonViive: Math.round(c * 1e3),
      ennakko: i - Math.ceil(r * f),
      kello: this.clockKind ?? "tuntematon",
      ...d,
      raja: l
    }), this.onUnderrun?.({ myohassa: m, verkko: d.verkko, kilpailu: d.kilpailu === !0 });
  }
  createSources(i) {
    const r = [];
    try {
      for (const l of _t) {
        const c = this.context.createBufferSource();
        r.push(c), c.buffer = i.buffers[l], c.connect(this.inputs[l]);
      }
      return r;
    } catch (l) {
      for (const c of r)
        try {
          c.disconnect();
        } catch {
        }
      throw l;
    }
  }
  /**
   * #225 / L5.6: startSources, mutta jos start() tai stop() heittää kesken (osittainen alustus), jo käynnistetyt raidat
   * pysäytetään ja jäävät odottamaan päättymistään, ja käynnistämättömät irrotetaan. Virhe välitetään eteenpäin.
   */
  startOrRetire(i, r, l, c, d, f) {
    const m = { count: 0 };
    try {
      return this.startSources(r, l, c, d, f, m);
    } catch (v) {
      throw this.discardSources(i, r, m.count), v;
    }
  }
  /**
   * Käynnistää raidat kehyksestä frame. guard > 0: ennen jokaista start()-kutsua tarkistetaan, että kello on yhä
   * vähintään guard kehystä palan alun edellä; muuten palautetaan raidan indeksi, jota ei käynnistetty (null: kaikki).
   */
  startSources(i, r, l, c, d, f = { count: 0 }) {
    const m = this.context.sampleRate;
    for (const [v, y] of i.entries()) {
      if (d > 0 && r - Math.ceil(this.context.currentTime * m) < d) return v;
      y.start(r / m, c / this.rate), f.count = v + 1, y.stop((r + l) / m);
    }
    return null;
  }
  /**
   * Hylkää palan lähteet ennen kuin pala on ajastettu (L5.3:n kilpailu tai osittainen alustus). started = käynnistettyjen
   * raitojen määrä (alusta lukien). #225 / L5.6: käynnistetyt pysäytetään ja jäävät kytkettyinä odottamaan ended-tapahtumaa
   * (konteksti pitää käynnistetyn lähteen, kunnes se päättyy); käynnistämättömät irrotetaan heti. Käynnistetyt pitävät
   * allaspaikkaa, kunnes pysäytys on varmasti renderöity.
   */
  discardSources(i, r, l) {
    const c = r.slice(0, l);
    for (const f of r.slice(l)) {
      f.onended = null;
      try {
        f.disconnect();
      } catch {
      }
    }
    if (!c.length) return;
    const d = {
      slot: i,
      frame: 0,
      timelineStart: 0,
      length: 0,
      sources: c,
      done: !0,
      live: new Set(c),
      lease: !0,
      endTime: this.context.currentTime
    };
    i.users++;
    for (const f of c) {
      f.onended = () => this.sourceEnded(null, d, f);
      try {
        f.stop();
      } catch {
      }
    }
    this.retire(d);
  }
  /**
   * #225 / L5.6: pysäyttää palan (tauko, kelaus, loopin poisto, versionvaihto, dispose). Lähteet jäävät kytkettyinä
   * odottamaan omaa ended-tapahtumaansa (WebKit 26.0 ei päätä irrotettua lähdettä), ja allaspaikka pysyy varattuna,
   * kunnes pysäytys on varmasti renderöity. Pala ei enää kuulu istunnolle.
   */
  stopItem(i) {
    if (!i.done) {
      i.done = !0, i.endTime = Math.min(i.endTime, this.context.currentTime);
      for (const r of i.live)
        try {
          r.stop();
        } catch {
        }
      this.retire(i);
    }
  }
  /** Raidan 0 ended: pala on soinut loppuun. #225 / L5.6: muut raidat päättyvät samaan kehykseen ja irrotetaan omista ended-tapahtumistaan. */
  finished(i, r) {
    if (r.done || (r.done = !0, this.retire(r), this.session !== i)) return;
    const l = i.items.indexOf(r);
    l > 0 && i.items.splice(0, l), this.endIfFinished(i) || this.pump();
  }
  /** #225 / L5.6: lähteen oma ended: irrotus nyt (lähde on päättynyt). Raidan 0 ended päättää soivan palan. */
  sourceEnded(i, r, l) {
    if (r.live.delete(l)) {
      l.onended = null;
      try {
        l.disconnect();
      } catch {
      }
      if (r.live.size || this.releaseLease(r), !r.done && i && l === r.sources[0]) {
        this.finished(i, r);
        return;
      }
      this.forgetRetired(r), this.updateLifecycleTimer();
    }
  }
  /** #225 / L5.6: päättynyt tai pysäytetty pala siirtyy soittimen elinkaaren seurantaan. */
  retire(i) {
    this.retiring.add(i), this.enforceRetireCap(), this.sweep();
  }
  contextState() {
    return this.context.state ?? "running";
  }
  /**
   * #225 / L5.6: voivatko palan lähteet vielä lukea allaspaikkaa. Ei, jos konteksti ei renderöi (keskeytetty tai
   * suljettu: pysäytys käsitellään ennen seuraavaa renderöintijaksoa) tai jos kontekstin kello on edennyt palan lopusta
   * yli myöhästymisrajan ja yhden jakson (renderöinti on varmasti nähnyt pysäytyksen, ks. lateLimit).
   */
  renderLeft(i, r, l) {
    return r !== "running" || (l - i.endTime) * this.context.sampleRate >= this.lateLimit() + hi;
  }
  releaseLease(i) {
    i.lease && (i.lease = !1, i.slot.users = Math.max(0, i.slot.users - 1), this.poolWait && (this.poolWait = !1, this.session && this.pump()));
  }
  /** Valmis pala poistuu seurannasta, kun sekä lähteet että allaspaikan varaus on vapautettu. */
  forgetRetired(i) {
    !i.live.size && !i.lease && this.retiring.delete(i);
  }
  dropLive(i) {
    for (const r of i.live) {
      r.onended = null;
      try {
        r.disconnect();
      } catch {
      }
    }
    i.live.clear();
  }
  /**
   * #225 / L5.6: elinkaaren tarkistus (oma ajastin, kontekstin tilamuutos, pysäytys). Ei riipu soittoistunnosta.
   * - Allaspaikan varaus vapautuu, kun lähteet eivät enää voi lukea sitä (renderLeft) tai kaikki ovat päättyneet.
   * - Lähde, jonka ended ei tule ENDED_GRACE_SECONDS:n kuluessa kontekstin kellolla, irrotetaan ja puute kirjataan.
   * - Suljettu konteksti on vapauttanut natiivit solmut: seuranta tyhjennetään.
   */
  sweep() {
    const i = this.contextState(), r = this.context.currentTime, l = this.context.sampleRate;
    let c = 0;
    for (const d of [...this.retiring])
      i === "closed" ? (this.dropLive(d), this.releaseLease(d)) : (d.lease && this.renderLeft(d, i, r) && this.releaseLease(d), d.live.size && i === "running" && r >= Math.max(d.endTime, d.frame / l) + hf && (c += d.live.size, this.dropLive(d))), this.forgetRetired(d);
    c && (this.missingEnded += c, this.record("ended-puuttuu", { lahteita: c })), this.updateLifecycleTimer();
  }
  /** Ajastin pyörii vain, kun seurattavaa on ja kello voi edetä (keskeytettynä tilamuutos herättää). */
  updateLifecycleTimer() {
    const i = this.retiring.size > 0 && (!this.stateEvents || this.contextState() === "running");
    i && this.lifeTimer === null ? this.lifeTimer = this.setIntervalImpl(() => this.sweep(), mg) : !i && this.lifeTimer !== null && (this.clearIntervalImpl(this.lifeTimer), this.lifeTimer = null), this.disposed && !this.retiring.size && this.disconnectGraph();
  }
  /**
   * #225 / L5.6: resurssien yläraja. Jos päättymistä odottavia lähteitä on yli MAX_RETIRING_SOURCES (esim. toistuvat
   * kelaukset keskeytetyssä kontekstissa), vanhimmat irrotetaan hallitusti ja kirjataan. Allaspaikan varaus vapautuu silti
   * vasta renderLeftin mukaan.
   */
  enforceRetireCap() {
    let i = 0;
    for (const r of this.retiring) i += r.live.size;
    for (const r of this.retiring) {
      if (i <= fg) break;
      r.live.size && (i -= r.live.size, this.forcedRetire += r.live.size, this.record("elinkaari-pakotettu", { lahteita: r.live.size }), this.dropLive(r), this.forgetRetired(r));
    }
  }
  /** #225 / L5.6: soivan palan raidan 0 ended ei tullut ajoissa (kontekstin kellolla): pala päätetään hallitusti. */
  expireMissingEnded(i) {
    if (this.contextState() !== "running") return !1;
    const r = this.context.currentTime, l = i.items.find((c) => !c.done && r >= c.endTime + hf);
    return l ? (this.missingEnded++, this.record("ended-puuttuu", { lahteita: 1, soiva: !0 }), this.finished(i, l), !0) : !1;
  }
  /**
   * Kappale päättyy, kun viimeinen ajastettu pala on soinut eikä uutta ajasteta. Viimeinen pala voi soida loppuun jo
   * ennen kuin lopetus on päätetty (loop pois aivan lopussa), joten tämä tarkistetaan myös lopetusta päätettäessä.
   */
  endIfFinished(i) {
    return this.session !== i || !i.ending || !i.items[i.items.length - 1]?.done ? !1 : (this.stopSession(), this.offset = this.duration, this.record("loppu"), this.onEnded?.(), !0);
  }
  stopSession() {
    const i = this.session;
    this.session = null, i?.byteWait?.abort(), this.setWaiting(!1), this.timer !== null && (this.clearIntervalImpl(this.timer), this.timer = null);
    for (const r of i?.items ?? []) this.stopItem(r);
  }
  fail(i) {
    const r = this.position();
    this.stopSession(), this.abortStreams(), this.offset = r, this.error = i instanceof Error ? i.message : String(i), this.record("virhe", { message: this.error }), this.setState("virhe"), this.onError?.(this.error);
  }
}
const pg = 250, vg = 1e3, vm = 0.5, kg = 2e3, yg = 4e3;
class gg {
  samples = [];
  /** contextSeconds = AudioContext.currentTime, wallMs = performance.now(). */
  sample(i, r) {
    const l = this.samples[this.samples.length - 1];
    l && r <= l.wall || (this.samples.push({ context: i, wall: r }), this.samples.length > 32 && this.samples.shift());
  }
  /** Nollaa näytteet (sivu piiloon tai näkyviin, uusi konteksti, palautus): piilossa kello saa pysähtyä. */
  reset() {
    this.samples = [];
  }
  /**
   * Uusinta näytettä verrataan uusimpaan vähintään minWindowMs vanhempaan näytteeseen.
   * 'unknown', jos vertailukohtaa ei ole.
   */
  status(i = pg) {
    const r = this.samples[this.samples.length - 1];
    if (!r) return "unknown";
    for (let l = this.samples.length - 2; l >= 0; l--) {
      const c = this.samples[l], d = r.wall - c.wall;
      if (d < i) continue;
      return (r.context - c.context) * 1e3 < vm * d ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function _u(s, i, r) {
  return new Promise((l, c) => {
    const d = setTimeout(() => c(new Error(`${r}: aikaraja ${i} ms`)), i);
    s.then((f) => {
      clearTimeout(d), l(f);
    }, (f) => {
      clearTimeout(d), c(f);
    });
  });
}
async function xg(s, i = yg) {
  try {
    await _u(s.resume(), i, "resume");
  } catch {
  }
}
async function jg(s, i = kg) {
  try {
    return s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof s.suspend == "function" && s.state === "running" && await _u(s.suspend(), i, "suspend"), s.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await _u(s.resume(), i, "resume"), s.state !== "running" ? { ok: !1, reason: `tila ${s.state}` } : { ok: !0 }));
  } catch (r) {
    const l = r instanceof DOMException || r instanceof Error ? r.name : "", c = r instanceof Error ? r.message : String(r);
    return { ok: !1, reason: l && l !== "Error" ? `${l}: ${c}` : c };
  }
}
async function wg(s, {
  ms: i = 300,
  now: r = () => performance.now(),
  wait: l = (c) => new Promise((d) => setTimeout(d, c))
} = {}) {
  const c = s(), d = r();
  await l(i);
  const f = (s() - c) * 1e3, m = r() - d;
  return f >= vm * Math.max(i, m);
}
const Sg = 2e3, uu = { visible: !1, text: "", percent: null, announce: "" };
function Eg(s) {
  return s.complete ? 100 : s.total ? Math.min(99, Math.floor(s.received / s.total * 100)) : null;
}
class Ng {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, r, l) {
    if (!i || r === "tyhja" || r === "virhe")
      return this.reset(), uu;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = Eg(i);
      if (c === null && r === "ladataan") return uu;
      this.sawIncomplete = !0;
      const d = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: d } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: d };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = l + Sg, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : l < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : uu;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const Cg = { visible: !1, text: "", percent: null, announce: "" }, Tg = 1e3;
function Mg({ read: s, state: i }) {
  const r = b.useRef(new Ng()), [l, c] = b.useState(Cg), d = b.useRef(s);
  d.current = s, b.useEffect(() => {
    const m = setInterval(() => {
      const v = d.current(), y = r.current.update(v?.status ?? null, v?.state ?? "tyhja", performance.now());
      c((p) => p.visible === y.visible && p.text === y.text && p.percent === y.percent && (y.announce === "" || p.announce === y.announce) && (y.visible || p.announce === "") ? p : { ...y, announce: y.visible ? y.announce || p.announce : "" });
    }, Tg);
    return () => clearInterval(m);
  }, []);
  const f = i === "ladataan" || i === "puretaan";
  return /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    f && !(l.visible && l.percent !== null) && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", children: i === "ladataan" ? "Ladataan kappaleen raitoja…" : "Valmistellaan raitoja soittoa varten…" }),
    l.visible && /* @__PURE__ */ o.jsxs("div", { className: "song-load", children: [
      /* @__PURE__ */ o.jsx("span", { id: "song-load-label", children: l.text }),
      l.percent !== null && /* @__PURE__ */ o.jsx("progress", { max: 100, value: l.percent, "aria-labelledby": "song-load-label" })
    ] }),
    /* @__PURE__ */ o.jsx("span", { className: "sr-only", role: "status", children: l.announce })
  ] });
}
const bg = b.memo(Mg, (s, i) => s.state === i.state), Hu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), _g = Hu.get("soitin") === "vanha", sn = !_g, km = sn && typeof navigator < "u" && navigator.webdriver === !0, Ag = km && Hu.get("naytetaajuus") === "44100" ? 44100 : 48e3, Pg = 250, Rg = 3, Lg = 2e4, Og = 6e3, $g = sn && Hu.get("lataus") !== "koko";
function Ig() {
  const s = new URL(location.href);
  return s.searchParams.set("soitin", "vanha"), s.pathname + s.search + s.hash;
}
const Fg = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let ym = null;
function Dg() {
  return Cy(new URLSearchParams(location.search).get("kappale")) ?? ym ?? Ny;
}
function Bg(s) {
  ym = s;
  const i = new URL(location.href);
  cm(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", Ty(s)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const zg = {
  acoustic: {
    label: "Akustinen versio",
    length: "3:53",
    backing: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-akustinen/yksi-sointu-kaksi-askelta-akustinen-saestys.mp3",
    guitar: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-akustinen/yksi-sointu-kaksi-askelta-akustinen-kitara.mp3",
    vocals: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-akustinen/yksi-sointu-kaksi-askelta-akustinen-laulu.mp3",
    // Valmis kokonainen MP3 sellaisenaan, ei soittimen raitojen miksausta.
    download: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-akustinen/yksi-sointu-kaksi-askelta-akustinen-kokonainen.mp3",
    downloadSize: "5,3 Mt"
  },
  normal: {
    label: "Normaali versio",
    length: "3:32",
    backing: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-saestys.mp3",
    guitar: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-kitara.mp3",
    vocals: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-laulu.mp3",
    // Valmis kokonainen MP3 sellaisenaan, ei soittimen raitojen miksausta.
    download: "assets/audio/kappaleet/yksi-sointu-kaksi-askelta-normaali/yksi-sointu-kaksi-askelta-normaali-kokonainen.mp3",
    downloadSize: "4,9 Mt"
  }
}, vf = 1e-3;
function kf(s, i) {
  try {
    s.currentTime = i;
  } catch {
  }
}
function yf(s) {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const i = Math.floor(s);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Vg({ onBack: s }) {
  const i = b.useRef(null), r = b.useRef(null), l = b.useRef(null), c = b.useRef(0), d = b.useRef(new Qf()), f = b.useRef(null), m = b.useRef(null), v = b.useRef(0), y = b.useRef(new gg()), p = b.useRef(!1), g = b.useRef(!1), x = b.useRef(!1), [S, M] = b.useState(""), [w, E] = b.useState(!1), [$, I] = b.useState("tyhja"), [V, B] = b.useState(!1), [z, J] = b.useState(""), F = b.useRef([]), A = b.useRef(null);
  b.useEffect(() => () => {
    A.current !== null && clearTimeout(A.current);
  }, []);
  const [U, q] = b.useState(Dg), oe = zg[U], [K, H] = b.useState(!1), [se, W] = b.useState(!0), [re, de] = b.useState(!0), [Y, ce] = b.useState(!1), [te, T] = b.useState(!1), [N, ne] = b.useState(!1), [me, Te] = b.useState(fk), [G] = b.useState(() => Tk()), pe = b.useRef(null), [Me, De] = b.useState(""), [ae, he] = b.useState(0), [ue, xe] = b.useState(0), [_e, le] = b.useState("");
  function ye(P = !1, Q, fe) {
    const ge = i.current;
    if (ge)
      for (const Le of [r.current, l.current])
        Le && (!Q || Le === Q) && d.current.align(ge, Le, P, void 0, fe);
  }
  function je() {
    return [
      ["backing", i.current, !0],
      ["guitar", r.current, se],
      ["vocals", l.current, re]
    ];
  }
  function be(P = me, Q) {
    if (sn) {
      const fe = m.current?.player;
      if (fe) for (const [ge, , Le] of je()) fe.setLevel(ge, Yl(ge, P, Q?.[ge] ?? Le));
      return;
    }
    for (const [fe, ge, Le] of je()) {
      if (!ge) continue;
      const Ue = Yl(fe, P, Q?.[fe] ?? Le);
      if (G === "webaudio" && pe.current?.routed(ge))
        pe.current.setLevel(ge, Ue);
      else
        try {
          ge.volume = Yl(fe, P);
        } catch {
        }
    }
  }
  function Re(P) {
    Te(P), mk(P), be(P);
  }
  function $e() {
    if (sn) {
      const P = m.current?.player;
      P?.playing && he(P.pause());
    }
    c.current++, i.current?.pause(), r.current?.pause(), l.current?.pause(), H(!1);
  }
  function Ge(P) {
    if (P !== U) {
      sn && (v.current++, m.current?.player.release()), f.current = null, $e();
      for (const Q of [i.current, r.current, l.current])
        if (Q)
          try {
            Q.currentTime = 0;
          } catch {
          }
      he(0), xe(0), le(""), E(!1), M(""), q(P), Bg(P);
    }
  }
  function Ie(P) {
    if (sn) {
      const ge = m.current?.player, Le = Math.max(0, Math.min(P, ue > 0 ? ue : P));
      he(Le), ge?.state === "valmis" ? (f.current = null, ge.seek(Le)) : f.current = Le;
      return;
    }
    const Q = i.current;
    if (!Q || !Number.isFinite(P)) return;
    const fe = Math.max(0, Math.min(P, Number.isFinite(Q.duration) ? Q.duration : P));
    f.current = fe, he(fe), kf(Q, fe);
  }
  function Ye(P) {
    const Q = f.current;
    if (Q === null || P !== i.current || P.seeking) return;
    const fe = Number.isFinite(P.duration) ? Math.min(Q, P.duration) : Q;
    if (fe !== Q && (f.current = fe, he(fe)), Math.abs(P.currentTime - fe) < vf) return;
    const ge = P.seekable;
    for (let Le = 0; Le < ge.length; Le++)
      if (ge.start(Le) <= fe && fe <= ge.end(Le)) {
        kf(P, fe);
        return;
      }
  }
  function ot(P) {
    if (P !== i.current) return;
    const Q = f.current;
    if (Q === null)
      he(P.currentTime);
    else if (P.readyState >= 1 && !P.seeking && Math.abs(P.currentTime - Q) < vf) {
      f.current = null, ye(!0);
      return;
    }
    P.paused || ye();
  }
  function It() {
    if (m.current) return m.current;
    try {
      const P = Uy({ sampleRate: Ag }), Q = new lu(P, { progressive: $g });
      return Q.onStateChange = I, Q.onWaitingChange = B, Q.onUnderrun = ({ myohassa: fe, verkko: ge }) => {
        const Le = performance.now();
        F.current = [...F.current.filter((Je) => Le - Je < Lg), Le], !(!(F.current.length >= Rg) && (ge || fe < Pg)) && (J(ge ? "Yhteys on hidas: toisto pysähtyy hetkittäin, kun kappaletta ladataan." : "Toisto katkesi hetkeksi, koska laite ei ehtinyt valmistella ääntä ajoissa."), A.current !== null && clearTimeout(A.current), A.current = setTimeout(() => {
          A.current = null, J("");
        }, Og));
      }, Q.onError = (fe) => {
        const ge = Q.position();
        f.current = ge, H(!1), he(ge), le(`Toisto keskeytyi (${fe}). Paina Soita uudelleen.`);
      }, Q.onEnded = () => {
        H(!1), he(Q.duration);
      }, P.onstatechange = () => {
        P.state === "interrupted" && (x.current = !0), P.state !== "running" && Q.playing && (he(Q.pause()), H(!1));
      }, y.current.reset(), p.current = !1, m.current = { context: P, player: Q }, x.current = !1, be(), Q.setLoop(Y), km && (window.__kappaleD1 = { context: P, player: Q }), m.current;
    } catch (P) {
      return le("Web Audio ei ole käytettävissä tässä selaimessa. " + (P instanceof Error ? P.message : "")), E(!0), null;
    }
  }
  function it() {
    v.current++;
    const P = m.current;
    m.current = null, P && (P.context.onstatechange = null, P.player.dispose(), P.context.close().catch(() => {
    })), y.current.reset(), p.current = !1, delete window.__kappaleD1;
  }
  async function ze(P, Q) {
    g.current = !0, M("Palautetaan ääntä…");
    try {
      const fe = await jg(P), ge = fe.ok && await wg(() => P.currentTime);
      if (Q !== v.current) return !1;
      if (y.current.reset(), ge)
        return p.current = !1, !0;
      if (fe.reason?.startsWith("NotAllowedError"))
        return le("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const Le = f.current ?? m.current?.player.position() ?? 0;
      return it(), f.current = Le, he(Le), I("tyhja"), le("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, M("");
    }
  }
  function st() {
    const P = m.current?.player, Q = f.current ?? (P?.state === "valmis" ? P.position() : ae);
    it(), f.current = Q > 0 ? Q : null, he(Q), I("tyhja");
  }
  async function At() {
    if (g.current) return;
    M("");
    const P = m.current?.player;
    if (P && (P.state === "ladataan" || P.state === "puretaan")) {
      v.current++, P.cancel();
      return;
    }
    x.current && m.current && !K && st();
    const Q = It();
    if (!Q) return;
    const { context: fe, player: ge } = Q;
    if (K) {
      he(ge.pause()), H(!1);
      return;
    }
    const Le = fe.state === "running" ? Promise.resolve() : xg(fe);
    le(""), E(!1);
    const Ue = ++v.current;
    if (ge.state !== "valmis") {
      const xt = await ge.load({ backing: oe.backing, guitar: oe.guitar, vocals: oe.vocals });
      if (Ue !== v.current) return;
      if (xt === "virhe") {
        const ft = ge instanceof lu ? ge.errorKind : "lataus", an = ft === "kalibrointi" || ft === "naytetaajuus";
        le(an ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ge.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), E(an);
        return;
      }
      if (xt !== "valmis") return;
      xe(ge.duration);
    }
    if (await Le, Ue !== v.current) return;
    if (x.current) {
      M("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (fe.state !== "running") {
      le(`Ääni ei käynnistynyt (Web Audio: ${fe.state}). Paina Soita uudelleen.`);
      return;
    }
    if (p.current || y.current.status() === "stalled") {
      if (!await ze(fe, Ue) || Ue !== v.current) return;
      if (x.current) {
        M("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    f.current !== null && (ge.seek(f.current), f.current = null);
    let Je = ge.position();
    if (Je >= ge.duration - 0.05 && (Je = 0), !ge.play(Je)) {
      le("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    he(Je), H(!0);
  }
  async function Vt() {
    if (sn) {
      await At();
      return;
    }
    const P = i.current, Q = r.current, fe = l.current;
    if (!P || !Q || !fe) return;
    if (K) {
      $e();
      return;
    }
    le("");
    const ge = f.current ?? P.currentTime;
    if (Number.isFinite(P.duration) && ge >= P.duration - 0.05 && Ie(0), Ye(P), G === "webaudio") {
      const Je = pe.current ??= new _k(), xt = Je.unlock() && [P, Q, fe].map((ft) => Je.route(ft)).every(Boolean);
      De(xt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Je.lastError);
    }
    be(), Q.muted = !se, fe.muted = !re, ye(!0, void 0, vk);
    const Le = ++c.current;
    se || Q.pause(), re || fe.pause();
    const Ue = [P, ...se ? [Q] : [], ...re ? [fe] : []];
    if (!Yf(Ue)) {
      yk(Ue);
      const Je = await gk(Ue, kk, () => Le !== c.current);
      if (Je === "ohitettu" || Le !== c.current) return;
      if (Je === "virhe") {
        $e(), le("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (d.current.hold(performance.now() + $h), await Promise.all(Ue.map((Je) => Je.play())), Le !== c.current) return;
      if (d.current.hold(performance.now() + $h), ye(), H(!0), G === "webaudio" && pe.current?.routed(P)) {
        const Je = pe.current;
        setTimeout(() => {
          Le === c.current && Je.state !== "running" && le(`Ääni ei käynnistynyt (Web Audio: ${Je.state}). Pysäytä ja soita uudelleen.${Je.lastError ? " " + Je.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Le !== c.current) return;
      $e(), le("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function Pt(P, Q, fe) {
    if (!P) return;
    if (P.muted = !Q, !Q) {
      P.pause();
      return;
    }
    !i.current || !K || (ye(!0, P), P.play().catch(() => le(fe + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function Ve(P) {
    W(P), be(me, { guitar: P }), Pt(r.current, P, "Kitararaita");
  }
  function Qe(P) {
    de(P), be(me, { vocals: P }), Pt(l.current, P, "Lauluraita");
  }
  return b.useEffect(() => {
    const P = () => {
      document.hidden && $e();
    };
    return document.addEventListener("visibilitychange", P), () => {
      document.removeEventListener("visibilitychange", P), c.current++, i.current?.pause(), r.current?.pause(), l.current?.pause(), pe.current?.close(), it();
    };
  }, []), b.useEffect(() => {
    if (!sn) return;
    const P = y.current, Q = () => {
      P.reset(), document.hidden && m.current && (x.current = !0);
    };
    document.addEventListener("visibilitychange", Q);
    const fe = Fg(), ge = () => {
      fe?.state === "interrupted" && m.current && (x.current = !0);
    };
    fe?.addEventListener?.("statechange", ge);
    const Le = setInterval(() => {
      const Ue = m.current;
      if (!Ue || document.hidden || Ue.context.state !== "running" || g.current) {
        P.reset();
        return;
      }
      P.sample(Ue.context.currentTime, performance.now()), !(!Ue.player.playing || P.status(vg) !== "stalled") && (p.current = !0, he(Ue.player.pause()), H(!1), le("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(Le), document.removeEventListener("visibilitychange", Q), fe?.removeEventListener?.("statechange", ge);
    };
  }, []), b.useEffect(() => {
    be();
  }, [U]), b.useEffect(() => {
    m.current?.player.setLoop(Y);
  }, [Y]), b.useEffect(() => {
    if (!sn || !K) return;
    let P = 0, Q = "", fe = 0;
    const ge = () => {
      const Le = m.current?.player;
      if (Le?.playing) {
        const Ue = Le.audiblePosition(), Je = Uu(Ue, U), xt = `${Je.sectionIndex}:${Je.barIndex}:${Je.beat}`, ft = performance.now();
        (xt !== Q || ft - fe > 250) && (Q = xt, fe = ft, he(Ue));
      }
      P = requestAnimationFrame(ge);
    };
    return P = requestAnimationFrame(ge), () => cancelAnimationFrame(P);
  }, [K, U]), /* @__PURE__ */ o.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: s, children: "← Oppimispolut" }),
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "KAPPALEHARJOITTELU · MALLIKAPPALE 01" }),
    /* @__PURE__ */ o.jsx("h2", { id: "song-journey-title", children: "Yksi sointu, kaksi askelta" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead song-lead", children: "Avaa sointukartta nähdäksesi soinnut ja sanat tai harjoitellaksesi sointuja muistista. Voit myös mykistää mallikitaran tai laulun ja toistaa kappaletta looppina." }),
    /* @__PURE__ */ o.jsxs("label", { className: "song-version", htmlFor: "song-version-select", children: [
      /* @__PURE__ */ o.jsx("span", { children: "Versio" }),
      /* @__PURE__ */ o.jsxs(
        "select",
        {
          id: "song-version-select",
          value: U,
          onChange: (P) => Ge(P.target.value),
          children: [
            /* @__PURE__ */ o.jsx("option", { value: "normal", children: "Normaali versio" }),
            /* @__PURE__ */ o.jsx("option", { value: "acoustic", children: "Akustinen versio" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "journey-lesson song-player", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Kappaleen soitin" }),
        /* @__PURE__ */ o.jsxs("span", { children: [
          oe.label,
          " · ",
          oe.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          Vt();
        }, children: K ? "■ Tauko" : $ === "ladataan" || $ === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: ue > 0 ? ue : 1,
            step: 0.1,
            value: Math.min(ae, ue > 0 ? ue : 1),
            disabled: ue <= 0,
            onChange: (P) => Ie(Number(P.target.value))
          }
        ),
        /* @__PURE__ */ o.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          yf(ae),
          " / ",
          yf(ue)
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: se,
              onChange: (P) => Ve(P.target.checked)
            }
          ),
          " Kitara kuuluu"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: re,
              onChange: (P) => Qe(P.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: Y,
              onChange: (P) => ce(P.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { className: "song-volume", "data-volume-mode": G, children: [
          /* @__PURE__ */ o.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ o.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            me > 0 && /* @__PURE__ */ o.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            me > 50 && /* @__PURE__ */ o.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: me,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": me + " %",
              onChange: (P) => Re(Number(P.target.value))
            }
          ),
          /* @__PURE__ */ o.jsxs("output", { "aria-hidden": "true", children: [
            me,
            " %"
          ] })
        ] })
      ] }),
      Me && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", children: Me }),
      /* @__PURE__ */ o.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ o.jsxs("a", { href: oe.download, download: oe.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ o.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ o.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { children: [
          oe.label,
          ", koko kappale · ",
          oe.downloadSize
        ] })
      ] }),
      _e && /* @__PURE__ */ o.jsxs("p", { className: "backing-error", role: "alert", children: [
        _e,
        w && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          " ",
          /* @__PURE__ */ o.jsx("a", { href: Ig(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      S && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", children: S }),
      sn && V && /* @__PURE__ */ o.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      sn && z && /* @__PURE__ */ o.jsx("p", { className: "tools-note song-interruption", role: "status", children: z }),
      sn && /* @__PURE__ */ o.jsx(bg, { state: $, read: () => {
        const P = m.current?.player;
        return P instanceof lu ? { status: P.downloadStatus, state: P.state } : null;
      } }),
      !sn && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(
          "audio",
          {
            ref: i,
            src: oe.backing,
            preload: "metadata",
            loop: Y,
            onLoadedMetadata: (P) => {
              P.currentTarget === i.current && (xe(P.currentTarget.duration), Ye(P.currentTarget));
            },
            onProgress: (P) => Ye(P.currentTarget),
            onCanPlay: (P) => Ye(P.currentTarget),
            onTimeUpdate: (P) => ot(P.currentTarget),
            onEnded: (P) => {
              P.currentTarget !== i.current || P.currentTarget.loop || (f.current = null, r.current?.pause(), l.current?.pause(), H(!1), he(P.currentTarget.duration));
            },
            onPause: (P) => {
              P.currentTarget === i.current && H(!1);
            },
            onError: () => le(oe.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          U + "-backing"
        ),
        /* @__PURE__ */ o.jsx(
          "audio",
          {
            ref: r,
            src: oe.guitar,
            preload: "metadata",
            muted: !se,
            loop: Y,
            onLoadedMetadata: () => {
              i.current?.paused && ye(!0);
            },
            onError: () => le(oe.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          U + "-guitar"
        ),
        /* @__PURE__ */ o.jsx(
          "audio",
          {
            ref: l,
            src: oe.vocals,
            preload: "metadata",
            muted: !re,
            loop: Y,
            onLoadedMetadata: () => {
              i.current?.paused && ye(!0);
            },
            onError: () => le(oe.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          U + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { className: "song-chart-collapse", open: te, children: [
      /* @__PURE__ */ o.jsx("summary", { onClick: (P) => {
        P.preventDefault(), T((Q) => !Q);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ o.jsx(Iy, { version: U, position: ae, loop: Y, onSeek: Ie })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { className: "song-scales-collapse", open: N, children: [
      /* @__PURE__ */ o.jsx("summary", { onClick: (P) => {
        P.preventDefault(), ne((Q) => !Q);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ o.jsx(zy, { open: N })
    ] })
  ] });
}
const Au = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Ya = (s, i = 1) => s.toFixed(i).replace(".", ",").replace("-", "−"), gm = (s) => {
  const i = Math.round(s);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, Pu = (s) => s ? s.label || "Järjestelmän oletustulo" : "";
function Kg(s, i, r, l) {
  if (l) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (s) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${Pu(r)}. Vaihda laite Mikrofonin asetuksista.`,
        "Äänikortti: kytke kitara soitintuloon (INST), käännä gain-säädintä ylemmäs ja avaa kitaran volume.",
        "Jos mittari liikkuu mutta jää kynnysviivan alle, mittaa taustakohina tai laske äänikynnystä."
      ];
    case "noise":
      return [
        "Soita vain yhtä kieltä ja vaimenna muut kädellä.",
        "Sammuta taustamusiikki ja muut äänet. Kaiuttimista kuuluva ääni sekoittaa tunnistusta.",
        "Soita hieman voimakkaammin ja anna sävelen soida hetki."
      ];
    case "untuned":
      return [`Viritä kitara. Sävel hyväksytään, kun poikkeama on enintään ±${i.cents} senttiä.`];
    case "pitch":
      return [`Mikrofoni toimii. Harjoituksessa sävel hyväksytään, kun se soi vakaana ${i.stability} ms.`];
    default:
      return [];
  }
}
function xm({ frame: s, threshold: i }) {
  const r = s?.rms ?? 0, l = js(r), c = (s?.peak ?? 0) >= 0.98 ? "clip" : r >= i ? "over" : "under";
  return /* @__PURE__ */ o.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, l)),
      "aria-valuetext": `${Ya(Math.max(-60, l), 0)} desibeliä${r >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ o.jsx("div", { className: "meter-fill", style: { width: `${zh(r) * 100}%` } }),
        /* @__PURE__ */ o.jsx("div", { className: "meter-threshold", style: { left: `${zh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Ug({ mic: s, frame: i, heard: r, s: l, now: c }) {
  const d = nm(s.phase, i), f = r && c - r.at < 1500 ? r : null, m = d === "pitch" || d === "untuned" || f ? f ? `Kuulen: ${Fe(f.midi, l.flats, !0)} · ${gm(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : d === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : d === "silent" ? "Kuuntelen… soita sävel" : Au[d];
  return /* @__PURE__ */ o.jsxs("div", { className: `mic-live ${d}`, children: [
    /* @__PURE__ */ o.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ o.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    s.phase === "on" && /* @__PURE__ */ o.jsx(xm, { frame: i, threshold: l.minRms })
  ] });
}
function Hg({ mic: s, frame: i, heard: r, accepted: l, now: c, s: d, change: f, devices: m, locked: v, calibrating: y, calibration: p, onTest: g, onStop: x, onCalibrate: S }) {
  const M = b.useId(), w = nm(s.phase, i), E = s.purpose === "test" && s.phase !== "off" && s.phase !== "error", $ = s.phase === "on", I = r && c - r.at < 1500 ? r : null, V = I && (w === "pitch" || w === "untuned"), B = $ && (i?.peak ?? 0) >= 0.98, z = s.phase === "error" ? [] : Kg(w, d, s.info, B), J = !d.device || m.some((A) => A.deviceId === d.device), F = (A, U) => f({ ...d, [A]: U });
  return /* @__PURE__ */ o.jsxs("section", { className: "mic-panel", "aria-labelledby": `${M}-title`, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ o.jsx("h2", { id: `${M}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ o.jsx("span", { children: d.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ o.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ o.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      s.phase === "error" ? s.error : Au[w],
      w === "pitch" && I ? ` ${Fe(I.midi, d.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: s.phase === "on" ? `Mikrofoni kuuntelee: ${Pu(s.info)}.` : s.phase === "error" ? s.error : Au[s.phase] }),
    s.phase === "off" && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    $ && /* @__PURE__ */ o.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ o.jsxs("dd", { "data-testid": "mic-device", children: [
          Pu(s.info),
          s.info && s.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${s.info.channels}` : "",
          s.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ o.jsxs("dd", { children: [
          /* @__PURE__ */ o.jsx(xm, { frame: i, threshold: d.minRms }),
          /* @__PURE__ */ o.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Ya(Math.max(-60, js(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ o.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: I ? Fe(I.midi, d.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ o.jsx("dd", { "data-testid": "mic-frequency", children: I ? `${Ya(I.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ o.jsx("dd", { "data-testid": "mic-cents", children: I ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          gm(I.cents),
          " senttiä",
          /* @__PURE__ */ o.jsx("span", { className: `cents ${I.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ o.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, I.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ o.jsx("dd", { "data-testid": "mic-clarity", children: I ? `${Math.round(I.clarity * 100)} %` : i?.clarity !== void 0 && w === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(d.clarity * 100)} %` : "–" })
      ] })
    ] }),
    $ && l && c - l.timestamp < 4e3 && /* @__PURE__ */ o.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Fe(l.midi, d.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && $ && /* @__PURE__ */ o.jsx("ul", { className: "mic-advice", children: z.map((A) => /* @__PURE__ */ o.jsx("li", { children: A }, A)) }),
    s.phase === "error" && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    p && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", children: p }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
      E ? /* @__PURE__ */ o.jsx("button", { type: "button", onClick: x, children: "Lopeta testi" }) : /* @__PURE__ */ o.jsx("button", { type: "button", className: d.input === "mic" && s.phase !== "on" ? "primary" : "", disabled: v, onClick: g, children: "Testaa mikrofoni" }),
      E && $ && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: y, onClick: S, children: y ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    v && s.purpose !== "test" && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ o.jsxs("fieldset", { className: "plain", disabled: v, children: [
        /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsx("label", { htmlFor: `${M}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ o.jsxs("select", { id: `${M}-device`, value: d.device, onChange: (A) => F("device", A.target.value), children: [
              /* @__PURE__ */ o.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !J && /* @__PURE__ */ o.jsx("option", { value: d.device, children: "Aiemmin valittu laite" }),
              m.map((A, U) => /* @__PURE__ */ o.jsx("option", { value: A.deviceId, children: A.label || `Äänitulo ${U + 1}` }, A.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-rms`, children: [
              "Äänikynnys · ",
              Ya(js(d.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: d.minRms, onChange: (A) => F("minRms", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(d.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: d.clarity, onChange: (A) => F("clarity", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-stability`, children: [
              "Vakaa sävel vähintään · ",
              d.stability,
              " ms"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-stability`, type: "range", min: "120", max: "800", step: "20", value: d.stability, onChange: (A) => F("stability", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-cents`, children: [
              "Vireen toleranssi · ±",
              d.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-cents`, type: "range", min: "10", max: "45", step: "1", value: d.cents, onChange: (A) => F("cents", Number(A.target.value)) })
          ] })
        ] }),
        /* @__PURE__ */ o.jsxs("p", { className: "tools-note", children: [
          m.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
function Wg(s, i) {
  const r = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), l = URL.createObjectURL(r), c = document.createElement("a");
  c.href = l, c.download = s, c.click(), setTimeout(() => URL.revokeObjectURL(l), 1e3);
}
function Gg({ notice: s, label: i, file: r, actions: l, unknownRemoval: c, disabled: d = !1, changed: f }) {
  const { kept: m, ambiguous: v, unknown: y } = s, p = m.filter((E) => E.reason !== "tuntematon").length, g = m.length - p;
  if (!m.length && !v && !y) return null;
  const x = async () => Wg(r, await l.exportEvidence()), S = Ov(s), M = async () => {
    const $ = [p === 1 ? "tallessa oleva eriävä kopio" : p > 1 ? `${p} tallessa olevaa eriävää kopiota` : "", v ? `epäselvän tallennuksen merkintä (revisio ${v.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${i}: poistetaanko ${$}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await l.forget(S), f?.());
  }, w = async () => {
    const E = y?.where === "peili" ? "yhteensopivuuskopio" : "tallenne";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${E} (${i})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${c} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await l.replace?.(), f?.());
  };
  return /* @__PURE__ */ o.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    y && /* @__PURE__ */ o.jsxs("p", { children: [
      y.where === "peili" ? `${i}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${i}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    p > 0 && /* @__PURE__ */ o.jsxs("p", { children: [
      i,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      p,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    g > 0 && /* @__PURE__ */ o.jsxs("p", { "data-testid": "unknown-copies", children: [
      i,
      ": tallessa on ",
      g === 1 ? "tuntemattoman tallennusversion kopio" : `${g} tuntemattoman tallennusversion kopiota`,
      ". Sen on voinut kirjoittaa esimerkiksi uudempi sivuversio. Sitä ei yhdistetty tietoihisi, eikä painike Poista eriävät kopiot poista sitä. ",
      c,
      " Kaikkia kopioita säilyy yhteensä enintään kolme uusinta. Lataa kopio, jos haluat säilyttää sen."
    ] }),
    v && /* @__PURE__ */ o.jsxs("p", { children: [
      i,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      v.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
        x();
      }, children: "Lataa eriävät kopiot" }),
      y && l.replace && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: d, onClick: () => {
        w();
      }, children: y.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (p > 0 || v) && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: d, onClick: () => {
        M();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const Yg = (s) => s.mode === "scale" ? Be.scaleNotes(Be.SCALES[s.scale]) : Ii[s.mode === "caged" ? "maj" : s.chord].tones, gf = (s, i) => Yg(s).find(([r]) => r === i)?.[1], jm = (s) => s.mode === "scale" || s.mode === "chord" || s.mode === "caged", Qg = (s) => s.direction === "up" ? "ylöspäin" : "alaspäin";
function Jg(s, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : s.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Xg(s, i, r, l, c) {
  return i.choices === "degree" ? `Oikein! ${mr(s.root, i.interval, i.degree)} on ${i.degree}. aste.` : jm(s) ? `Oikein! ${i.degree}. aste on ${mr(s.root, i.interval, i.degree)}.` : s.mode === "interval" ? `Oikein! ${Fe(i.reference, s.flats, !0)} → ${i.name} on ${pr[i.interval]} ${Qg(i)}.` : s.mode === "notes" ? r === "board" && c ? `Oikein! ${Fe(c.midi, s.flats)} on ${wf[c.string]}: ${Fi(c.fret)}.` : `Oikein! Soitit sävelen ${Fe(l, s.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Zg(s, i, r, l, c) {
  if (r === "note") return `Ei ${Fe(l, s.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (r === "degree") return `Ei ${gf(s, l) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const d = Ze(c.midi) === Ze(i.midi);
  if (s.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${rn[c.string]}-kieli. Etsi sävel ${Ou[i.position.string]}.` : d ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${Fe(c.midi, s.flats)}. Etsi ${i.name}.`;
  if (jm(s)) {
    const f = Ze(c.midi - s.root), m = gf(s, f), v = s.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? d && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : d ? `Oikea sävel, mutta ${s.mode === "caged" ? "muodon" : s.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${mr(s.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${Fe(c.midi, s.flats)}, joka ei kuulu ${v}. Etsi ${i.degree}. aste.`;
  }
  return d ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Fe(c.midi, s.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function qg(s, i, r) {
  const l = Fe(r, s.flats, !0);
  return Ze(r) === Ze(i.midi) ? `Kuulin sävelen ${l}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${l}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function wm(s, i = !1) {
  const r = s.split(":"), l = (f) => Number(r[f]), c = (...f) => f.every((m) => Number.isInteger(l(m))), d = (f, m) => rn[f] ? `${rn[f]}-kieli, ${Fi(m)}` : null;
  switch (r[0]) {
    case "notes":
      return c(1, 2) ? d(l(1), l(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${Fe(l(1), i)}${r[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return r.length === 2 && c(1) ? `Kuule ja toista: ${Fe(l(1), i, !0)}` : c(1, 2) && d(l(1), l(2)) ? `Kuule ja toista: ${d(l(1), l(2))}` : null;
    case "interval":
      return c(1) && pr[l(1)] ? `${pr[l(1)]} ${r[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const f = r[2];
      if (!c(1, 3) || !Ii[f]) return null;
      const m = Ii[f].tones.find(([v]) => v === l(3))?.[1];
      return m ? `${Sf(l(1), f)}: ${m}. aste${r[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const f = Be.SCALES[r[2]];
      if (!c(1) || !f) return null;
      const m = `${mi(l(1))}-${f.name}`;
      if (r.length === 5 && c(3)) {
        const v = Be.scaleNotes(f).find(([y]) => y === l(3))?.[1];
        return v ? `${m}: ${v}. aste${r[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && d(l(3), l(4)) ? `${m}: ${d(l(3), l(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(r[2] ?? "?")) return null;
      const f = `${mi(l(1))}-duuri, ${r[2]}-muoto`;
      if (r.length === 4 && c(3)) {
        const m = Ii.maj.tones.find(([v]) => v === l(3))?.[1];
        return m ? `${f}: ${m}. aste` : null;
      }
      return c(3, 4) && d(l(3), l(4)) ? `${f}: ${d(l(3), l(4))}` : null;
    }
    default:
      return null;
  }
}
function cu(s) {
  return Object.entries(s).flatMap(([i, r]) => {
    const [l, c, d, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(d) ? [] : [{ key: i, input: l, check: c, guided: d === "guided", item: f.join(":"), mode: f[0], stat: r }];
  });
}
const Ru = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", e0 = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function t0(s) {
  const i = s.solo === void 0 ? `${s.first}/${s.count} heti oikein` : s.solo ? `itsenäisesti ${s.soloFirst ?? 0}/${s.solo} heti oikein${s.count > s.solo ? ` · ${s.count - s.solo} vihjeen kanssa` : ""}` : `${s.count} vastausta vihjeen kanssa`;
  return `${new Date(s.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${vs(s.mode)}${s.hints ? ` · ${no[s.hints].title}` : ""} · ${i} · keskimäärin ${Ru(s.ms / Math.max(1, s.count))}${s.complete ? "" : " · keskeytetty"}`;
}
const n0 = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset, myös silloin, kun tuloksia ei ole. Jos näkyvissä on painike Korvaa yhteensopivuuskopio tai Korvaa tuntematon tallenne, valitse se ensin, sillä muuten nollaus tallettaa saman version heti uudelleen. Kopio poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", Sm = { peili: "Korvaa yhteensopivuuskopio", tallenne: "Korvaa tuntematon tallenne" }, i0 = { peili: "selaimen yhteensopivuuskopiossa", tallenne: "selaimen tallenteessa" }, s0 = { peili: "Selaimen yhteensopivuuskopiossa", tallenne: "Selaimen tallenteessa" }, xf = (s) => s === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio" : `${s} tallessa olevaa tuntemattoman tallennusversion kopiota`, du = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  muuttunut: "Tallennustila muuttui vahvistuksen aikana. Nollausta ei tehty. Tarkista tulokset ja kopiot ja vahvista poisto uudelleen.",
  "poistettu-tila-muuttui": "Nollaus tehtiin. Selaintallennukseen kirjoitettiin sen jälkeen uudelleen. Tarkista nykyiset tulokset ja kopiot.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
}, r0 = "Harjoitustulokset poistettu. Myös selaimen yhteensopivuuskopio on nyt päivitetty.";
function a0(s, i) {
  const { outcome: r, unknownBefore: l } = s;
  if (r === "ei-poistettu" || r === "epavarma" || r === "muuttunut" || r === "poistettu-tila-muuttui") return { text: du[r], error: !0, settled: !0 };
  const { mirror: c, kept: d, unknown: f } = i.evidence, m = r === "peili-odottaa" && !(i.evidenceRead && c === "ajantasainen"), v = [m ? du["peili-odottaa"] : r === "peili-odottaa" ? r0 : du.poistettu];
  let y = !0;
  if (l) {
    const p = d.filter((g) => g.reason === "tuntematon").length;
    y = i.evidenceRead && !p, i.evidenceRead ? p ? f ? v.push(`Tuntemattoman tallennusversion kopio on yhä tallessa, koska ${i0[f.where]} on edelleen sama tuntematon versio. Jos haluat poistaa kopion, valitse ensin ${Sm[f.where]} ja sitten Poista harjoitustulokset.`) : v.push("Tuntemattoman tallennusversion kopio on yhä tallessa. Voit poistaa sen valitsemalla Poista harjoitustulokset tai ladata sen painikkeella Lataa eriävät kopiot.") : v.push(l === 1 ? "Myös tuntemattoman tallennusversion kopio poistettiin." : "Myös tuntemattoman tallennusversion kopiot poistettiin.") : v.push("Tuntemattoman tallennusversion kopion poistoa ei voitu vielä tarkistaa. Lataa kopio tarvittaessa painikkeella Lataa eriävät kopiot.");
  }
  return { text: v.join(" "), error: m, settled: !m && y };
}
function o0(s, i) {
  const { kept: r, ambiguous: l, unknown: c } = i, d = r.filter((p) => p.reason === "tuntematon"), f = r.length - d.length, m = c ? d.filter((p) => p.digest === c.digest).length : 0, v = d.length - m;
  return [
    s ? `Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Vastattuja kysymyksiä: ${s}.` : `Harjoitustuloksia ei ole. Poistetaanko ${xf(v)} tästä selaimesta?`,
    "Asetukset säilyvät.",
    f || l ? "Myös tallessa olevat eriävät kopiot poistetaan." : "",
    s && v ? `Myös ${xf(v)} poistetaan. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
    c ? `${s0[c.where]} on yhä tuntematon tallennusversio. Nollaus ei poista sitä, vaan se jää talteen tuntemattoman tallennusversion kopioksi. Jos haluat poistaa sen, valitse ensin ${Sm[c.where]} ja sitten Poista harjoitustulokset.` : "",
    r.length || l || c ? "Jos haluat säilyttää kopiot, älä vahvista poistoa vaan lataa ne ensin painikkeella Lataa eriävät kopiot." : "",
    "Sulje ensin muut vanhassa sivuversiossa avoinna olevat harjoitteluvälilehdet. Ne voivat tallentaa muistissaan olevat tulokset uudelleen.",
    "Tätä ei voi perua."
  ].filter(Boolean).join(" ");
}
function Em(s, i) {
  const r = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), l = URL.createObjectURL(r), c = document.createElement("a");
  c.href = l, c.download = s, c.click(), setTimeout(() => URL.revokeObjectURL(l), 1e3);
}
function Nm({ store: s, warning: i = !1 }) {
  const r = s.unconfirmedResults;
  return r.length ? /* @__PURE__ */ o.jsxs("div", { children: [
    i && /* @__PURE__ */ o.jsx("p", { role: "status", children: s.warning }),
    /* @__PURE__ */ o.jsxs("p", { children: [
      r.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => Em(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: r }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function l0({ store: s, s: i, locked: r, changed: l }) {
  const [c, d] = b.useState(""), [f, m] = b.useState(!1), [v, y] = b.useState(!1), [p, g] = b.useState(null), x = p && a0(p, s);
  b.useEffect(() => {
    x?.settled && (d(x.text), m(x.error), g(null));
  });
  const S = b.useRef(null), { recent: M, sessions: w, stats: E } = s.data, $ = Di(i), I = Rf(i), V = [...new Set(M.map((K) => K.mode))].map((K) => {
    const H = M.filter((se) => se.mode === K);
    return { mode: K, ...gu(H), last: Math.max(...H.map((se) => se.at)) };
  }).sort((K, H) => H.last - K.last), B = cu(E).filter((K) => !K.guided && K.mode === i.mode && K.input === $ && K.check === I && K.stat.attempts >= 3).map((K) => ({ ...K, score: Du(K.stat), text: wm(K.item, i.flats) })).filter((K) => K.text && K.score < 0.8).sort((K, H) => K.score - H.score).slice(0, 5), z = cu(E).reduce((K, H) => K + H.stat.attempts, 0);
  async function J(K) {
    if (K)
      try {
        const H = await K.text();
        if (z && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await s.restore(H), g(null), d(s.warning ? "" : "Varmuuskopio palautettu."), m(!1), l();
      } catch {
        g(null), d("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), m(!0);
      } finally {
        S.current && (S.current.value = "");
      }
  }
  const F = s.evidence.kept.filter((K) => K.reason === "tuntematon").length, A = z > 0 || F > 0 && !s.evidence.unknown, { resetSnapshot: U, evidence: q } = s;
  async function oe() {
    y(!0);
    try {
      U || await s.retryStorage();
      const K = U ? { resetSnapshot: U, evidence: q, total: z } : {
        resetSnapshot: s.resetSnapshot,
        evidence: s.evidence,
        total: cu(s.data.stats).reduce((re, de) => re + de.stat.attempts, 0)
      }, H = !K.evidence.unknown && K.evidence.kept.some((re) => re.reason === "tuntematon");
      if (!K.resetSnapshot || !(K.total || H) || !window.confirm(o0(K.total, K.evidence))) return;
      const se = K.evidence.kept.filter((re) => re.reason === "tuntematon").length, W = await s.clearProgress(K.resetSnapshot);
      g({ outcome: W, unknownBefore: se }), l();
    } finally {
      y(!1);
    }
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ o.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    z === 0 ? /* @__PURE__ */ o.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("p", { children: [
        z,
        " vastattua kysymystä · ",
        w.length,
        " harjoituskertaa. ",
        /* @__PURE__ */ o.jsx("strong", { children: "Itsenäisesti" }),
        " tarkoittaa vastausta ilman vihjettä, ",
        /* @__PURE__ */ o.jsx("strong", { children: "heti oikein" }),
        " oikeaa vastausta ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "fret-scroll", children: /* @__PURE__ */ o.jsxs("table", { className: "summary-table", children: [
        /* @__PURE__ */ o.jsx("caption", { children: "Viimeisimmät vastaukset harjoituksittain" }),
        /* @__PURE__ */ o.jsx("thead", { children: /* @__PURE__ */ o.jsxs("tr", { children: [
          /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Harjoitus" }),
          /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Vastauksia" }),
          /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Itsenäisesti heti oikein" }),
          /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Vihjeen kanssa" }),
          /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Keskiaika" })
        ] }) }),
        /* @__PURE__ */ o.jsx("tbody", { children: V.map((K) => /* @__PURE__ */ o.jsxs("tr", { children: [
          /* @__PURE__ */ o.jsx("th", { scope: "row", children: vs(K.mode) }),
          /* @__PURE__ */ o.jsx("td", { children: K.count }),
          /* @__PURE__ */ o.jsx("td", { children: K.solo ? `${K.soloFirst}/${K.solo} · ${Math.round(K.soloFirst / K.solo * 100)} %` : "–" }),
          /* @__PURE__ */ o.jsx("td", { children: K.guided }),
          /* @__PURE__ */ o.jsx("td", { children: Ru(K.ms / K.count) })
        ] }, K.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ o.jsx("h3", { children: "Seuraavaksi" }),
    B.length ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        vs(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ o.jsx("ul", { children: B.map((K) => /* @__PURE__ */ o.jsxs("li", { children: [
        K.text,
        " · viime aikoina ",
        Math.round(kr(K.stat) * 100),
        " % heti oikein · ",
        Ru(yr(K.stat))
      ] }, K.key)) })
    ] }) : /* @__PURE__ */ o.jsx("p", { children: z ? `Harjoituksessa ${vs(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        e0[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ o.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ o.jsx(Xv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: E, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      w.length ? /* @__PURE__ */ o.jsx("ul", { children: w.slice(-10).reverse().map((K) => /* @__PURE__ */ o.jsx("li", { children: t0(K) }, K.id)) }) : /* @__PURE__ */ o.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ o.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ o.jsx("button", { type: "button", disabled: s.loading, onClick: () => Em("musiikin-kartta-harjoittelu.json", s.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ o.jsx("button", { type: "button", disabled: r, onClick: () => S.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ o.jsx("input", { ref: S, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (K) => {
          J(K.target.files?.[0]);
        } }),
        /* @__PURE__ */ o.jsx("button", { type: "button", disabled: r || v || !A, onClick: oe, children: "Poista harjoitustulokset" })
      ] }),
      x ? /* @__PURE__ */ o.jsx("p", { role: "status", className: x.error ? "error" : void 0, "data-testid": "progress-note", children: x.text }) : c && /* @__PURE__ */ o.jsx("p", { role: "status", className: f ? "error" : void 0, "data-testid": "progress-note", children: c })
    ] }),
    /* @__PURE__ */ o.jsx(
      Gg,
      {
        notice: s.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: r,
        unknownRemoval: n0,
        changed: l,
        actions: {
          exportEvidence: () => s.evidenceExport(),
          forget: (K) => s.forgetEvidence(K),
          replace: s.evidence.unknown?.where === "peili" ? () => s.replaceUnknownMirror() : async () => {
            await s.replaceUnknownStored();
          }
        }
      }
    ),
    s.warning && /* @__PURE__ */ o.jsx("p", { role: "status", className: "error", children: s.warning }),
    s.warning && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: r, onClick: () => {
      s.retryStorage();
    }, children: "Tarkista selaintallennus uudelleen" }),
    /* @__PURE__ */ o.jsx(Nm, { store: s })
  ] });
}
function u0() {
  try {
    return new Mh(localStorage, navigator.locks);
  } catch {
    return new Mh();
  }
}
const jf = (s) => ({ minRms: s.minRms, minClarity: s.clarity, stabilityMs: s.stability, centsTolerance: s.cents }), c0 = (s) => (s / 1e3).toFixed(1).replace(".", ",") + " s", d0 = [0, 2, 4, 5, 7, 9, 11];
function h0(s) {
  return s.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : s.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : s.mode === "chord" ? s.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : s.mode === "scale" ? ["mp", "majp"].includes(s.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function f0() {
  const [s] = b.useState(u0), [i, r] = b.useState(() => Nh(location.search, s.data.settings)), [, l] = b.useReducer((L) => L + 1, 0);
  b.useEffect(() => {
    let L = !0;
    const ve = s.subscribe(l);
    return s.ready.then(() => {
      L && r(Nh(location.search, s.data.settings));
    }), () => {
      L = !1, ve();
    };
  }, [s]);
  const c = b.useRef(null), d = b.useRef(new ty()), f = b.useRef(new Sr()), m = b.useRef(0), v = b.useRef(), y = b.useRef(), p = b.useRef(null), g = b.useRef(0), x = b.useRef(null), S = b.useRef(i);
  S.current = i;
  const [M, w] = b.useState({ phase: "off", purpose: "none" }), E = b.useRef(M), $ = (L) => {
    E.current = L, w(L);
  }, [I, V] = b.useState(null), [B, z] = b.useState(null), [J, F] = b.useState(null), [A, U] = b.useState(0), [q, oe] = b.useState([]), [K, H] = b.useState(!1), [se, W] = b.useState(!1), [re, de] = b.useState(""), [Y, ce] = b.useState("info"), [te, T] = b.useState(""), [N, ne] = b.useState(0), [me, Te] = b.useState([]), [G, pe] = b.useState([]), [Me, De] = b.useState(null), [ae, he] = b.useState(!1), [ue, xe] = b.useState(""), [_e, le] = b.useState(""), [ye, je] = b.useState(() => {
    const L = new URLSearchParams(location.search);
    return L.has("tila") || L.has("vanha") ? "legacy" : cm(L.get("kappale")) ? "songs" : lk(L.get("polku"));
  }), [be, Re] = b.useState(() => {
    const L = new URLSearchParams(location.search);
    return L.get("polku") === "otelauta" && L.get("harjoitus") === "savelten-etsinta";
  });
  function $e() {
    const L = new URL(location.href);
    L.searchParams.set("polku", "otelauta"), L.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", L.pathname + L.search + L.hash), Re(!0);
  }
  function Ge() {
    const L = new URL(location.href);
    L.searchParams.set("polku", "otelauta"), L.searchParams.delete("harjoitus"), history.replaceState(history.state, "", L.pathname + L.search + L.hash), Re(!1);
  }
  function Ie() {
    je(null), Re(!1);
    const L = new URL(location.href);
    L.searchParams.delete("polku"), L.searchParams.delete("harjoitus"), history.replaceState(history.state, "", L.pathname + L.search + L.hash);
  }
  const Ye = () => {
    Dk().then(oe).catch(() => {
    });
  };
  function ot() {
    clearTimeout(y.current), p.current = null, he(!1);
  }
  function It() {
    V(null), z(null), F(null);
  }
  function it() {
    d.current.stop(), ot(), $({ phase: "off", purpose: "none" }), It();
  }
  async function ze(L) {
    if (d.current.active && E.current.phase === "on")
      return ot(), $({ ...E.current, purpose: L }), d.current.rearm(), !0;
    $({ phase: "requesting", purpose: L }), It();
    try {
      const ve = await d.current.start(S.current.device, {
        ...jf(S.current),
        onFrame: (et) => Pt.current.frame(et),
        onStableNote: (et) => Pt.current.stable(et)
      }, () => Pt.current.lost());
      return ve ? ($({ phase: "on", purpose: L, info: ve }), Ye(), !0) : !1;
    } catch (ve) {
      return $({ phase: "error", purpose: "none", error: ey(ve) }), !1;
    }
  }
  function st(L) {
    p.current?.push(L.rms);
    const ve = performance.now();
    ve - g.current < 66 || (g.current = ve, V(L), U(ve), L.midi !== void 0 && L.frequency !== void 0 && z({ midi: L.midi, frequency: L.frequency, cents: L.cents ?? 0, clarity: L.clarity ?? 0, tuned: L.status === "pitch", at: ve }));
  }
  function At(L) {
    E.current.purpose === "test" ? F(L) : E.current.purpose === "round" && ft(L.midi, "mic", void 0, L.heldMs);
  }
  function Vt() {
    const L = E.current.purpose === "round";
    ot(), It(), $({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ve = c.current;
    L && ve && ["active", "feedback", "paused"].includes(ve.phase) && (fe(), W(!1), ve.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), l());
  }
  const Pt = b.useRef({ frame: st, stable: At, lost: Vt });
  Pt.current = { frame: st, stable: At, lost: Vt };
  function Ve(L) {
    const ve = vr(L), et = ve.device !== S.current.device;
    s.settings(ve, S.current), S.current = ve, r(ve), T(""), d.current.active && (et && E.current.purpose === "test" ? (it(), ze("test")) : d.current.setOptions(jf(ve)));
  }
  function Qe(L) {
    le(""), c.current = null, Re(!1), je(L);
  }
  function P() {
    xe(""), ze("test");
  }
  function Q() {
    E.current.phase !== "on" || E.current.purpose !== "test" || (ot(), p.current = [], he(!0), xe("Mitataan taustakohinaa kolme sekuntia. Älä soita."), y.current = setTimeout(() => {
      const L = p.current ?? [];
      if (ot(), L.length < 10) {
        xe("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ve, noise: et, loud: St } = ny(L);
      Ve({ ...S.current, minRms: ve }), xe(`Taustakohina on ${Math.round(js(et))} dB ja äänikynnys nyt ${Math.round(js(ve))} dB. ${St ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function fe() {
    m.current++, clearTimeout(v.current), f.current.stop();
  }
  function ge(L, ve) {
    const et = [...L.results], St = Date.now();
    return (at, Ct) => {
      const Hn = Ct && new Set(Ct.map((Ki) => Ki.id)), jt = et.filter((Ki) => Ki.at > (at ?? -1) && (!Hn || Hn.has(Ki.id)));
      if (!jt.length) return null;
      const ji = gu(jt);
      return {
        id: L.id,
        mode: L.settings.mode,
        count: ji.count,
        first: ji.first,
        ms: ji.ms,
        solo: ji.solo,
        soloFirst: ji.soloFirst,
        hints: L.settings.hints,
        at: St,
        complete: ve
      };
    };
  }
  async function Le(L) {
    if (!L.question?.sound.length || L.phase !== "active") return;
    fe();
    const ve = m.current;
    L.pause(), d.current.pause(), W(!0), ce("info"), de("Kuuntele…"), l();
    try {
      await f.current.play(L.question.sound);
    } catch {
      ve === m.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ve !== m.current || c.current !== L || (L.resume(), d.current.resume(), W(!1), de(""), l());
  }
  async function Ue(L) {
    Te([]), pe([]), De(null), T(""), ne(L.hintLevel), d.current.rearm(), ce("info"), de(""), l(), L.question?.sound.length && await Le(L);
  }
  async function Je() {
    const L = S.current, ve = ku(L);
    if (ve) {
      T(ve);
      return;
    }
    fe();
    const et = m.current;
    if (T(""), xe(""), le(""), Oa(L)) {
      H(!0);
      const at = await ze("round");
      if (et !== m.current) return;
      if (H(!1), !at) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else E.current.phase !== "off" && it();
    const St = new ok(
      L,
      () => s.data.stats,
      (at) => {
        s.record(at, ge(St, !1));
      }
    );
    try {
      St.start();
    } catch (at) {
      E.current.purpose === "round" && it(), T(at instanceof Error ? at.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = St, requestAnimationFrame(() => x.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Ue(St);
  }
  function xt() {
    fe(), H(!1), it();
  }
  function ft(L, ve, et, St = 0) {
    const at = c.current, Ct = at?.question;
    if (!at || !Ct || at.phase !== "active") return;
    const Hn = at.answer(L, ve, et, St);
    if (Hn !== "ignored") {
      if (Hn === "candidate")
        De(L), ce("bad"), de(qg(at.settings, Ct, L));
      else if (Hn === "wrong")
        et ? Te((jt) => [...jt, et]) : pe((jt) => [...jt, L]), ce("bad"), de(Zg(at.settings, Ct, ve, L, et));
      else if (De(null), ce("good"), de(Xg(at.settings, Ct, ve, L, et)), at.settings.advance) {
        const jt = m.current;
        v.current = setTimeout(() => {
          jt === m.current && an();
        }, ve === "mic" ? 1800 : 1400);
      }
      l();
    }
  }
  async function an() {
    const L = c.current;
    if (!(!L || L.phase !== "feedback")) {
      fe();
      try {
        L.next();
      } catch (ve) {
        yi(!1), T(ve instanceof Error ? ve.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (L.phase === "done") {
        yi(!0);
        return;
      }
      await Ue(L);
    }
  }
  function yi(L = !1) {
    fe(), W(!1), H(!1), (E.current.purpose === "round" || E.current.phase === "requesting") && it();
    const ve = c.current, et = m.current;
    ve?.stop(), De(null), ne(0), Te([]), pe([]), T("");
    const St = () => {
      et === m.current && (le(L ? "complete" : "stopped"), ce("info"), de(""), l());
    }, at = ve && s.session(ge(ve, L));
    at ? at.then(St) : St();
  }
  function Es() {
    const L = c.current;
    if (!L || !["active", "feedback", "paused"].includes(L.phase)) return;
    fe(), W(!1), L.pause();
    const ve = E.current.purpose === "round";
    ve && it(), ce("info"), de(`Harjoitus on tauolla.${ve ? " Mikrofoni on suljettu." : ""}`), l();
  }
  async function Er() {
    const L = c.current;
    if (!L || L.phase !== "paused" || se) return;
    fe();
    const ve = m.current;
    if (T(""), Oa(L.settings)) {
      H(!0);
      const et = await ze("round");
      if (ve !== m.current) return;
      if (H(!1), !et) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    L.resume(), ce("info"), de(""), l(), L.phase === "active" && (d.current.rearm(), L.question?.sound.length && await Le(L));
  }
  function Ns(L) {
    const ve = c.current;
    !ve || ve.phase !== "active" || (ve.useHint(L), ne(L), l());
  }
  const gi = b.useRef({ hidden: () => {
  }, restored: () => {
  } });
  gi.current = {
    hidden: () => {
      const L = c.current;
      L && ["active", "feedback"].includes(L.phase) || se ? Es() : E.current.phase !== "off" && E.current.phase !== "error" && (fe(), H(!1), it());
    },
    restored: () => {
      H(!1), W(!1), $({ phase: "off", purpose: "none" }), It(), l();
    }
  }, b.useEffect(() => {
    Ye();
    const L = () => Ye();
    navigator.mediaDevices?.addEventListener?.("devicechange", L);
    const ve = () => {
      m.current++, clearTimeout(v.current), clearTimeout(y.current), d.current.stop(), f.current.stop(), qk(), c.current?.pause();
    }, et = () => {
      document.hidden && gi.current.hidden();
    }, St = (at) => {
      at.persisted && gi.current.restored();
    };
    return document.addEventListener("visibilitychange", et), window.addEventListener("pagehide", ve), window.addEventListener("pageshow", St), () => {
      ve(), navigator.mediaDevices?.removeEventListener?.("devicechange", L), document.removeEventListener("visibilitychange", et), window.removeEventListener("pagehide", ve), window.removeEventListener("pageshow", St);
    };
  }, []);
  const zi = b.useRef(null), xi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${se}`;
  b.useEffect(() => {
    const L = c.current, ve = x.current, et = document.activeElement;
    !L || !ve || !(et === document.body || ve.contains(et)) || (L.phase === "feedback" ? zi.current?.focus({ preventScroll: !0 }) : L.phase === "active" && !se && (et === document.body || et === zi.current) && ve.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [xi]);
  const He = c.current, rt = !!He && ["active", "paused", "feedback"].includes(He.phase), ut = rt ? He.settings : i, yt = rt ? He.question : void 0, Wt = !!yt && !!He?.answered, mn = rt && He.phase === "paused" && !se && !Wt, Vn = rt && He.phase === "active" && !se, Cs = rt ? null : ku(i), Ts = rt || K || s.loading, Nr = Bi(ut), bn = qv(ut), Kn = yt && !Wt ? N : 0, Vi = yt ? ak(ut, yt, Wt ? 2 : Kn) : { marks: [], text: "" }, Cr = [...new Map([...Vi.marks, ...Wt ? [] : me.map((L) => ({ ...L, label: Fe(L.midi, ut.flats), kind: "wrong" }))].map((L) => [tt(L), L])).values()], Tr = rt && Oa(ut), Mr = !!yt && !mn && (yt.choices === "position" || Cr.length > 0), Rt = He ? gu(He.results) : null, br = !He || ut.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", _r = He && !rt ? He.results.filter((L) => L.errors > 0 || L.hint) : [], [ro, mt] = h0(ut), Un = /* @__PURE__ */ o.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ o.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ o.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), jn = s.data.notice === "hints-default" && /* @__PURE__ */ o.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
    /* @__PURE__ */ o.jsxs("p", { children: [
      /* @__PURE__ */ o.jsx("strong", { children: "Harjoittelutapa on muuttunut." }),
      " Oikea kohta ei enää näy heti kysymyksen alussa: tapa on nyt ",
      /* @__PURE__ */ o.jsx("em", { children: "Testaa osaamistasi" }),
      ", ja vihjeen saa pyytämällä. Aiemmat tuloksesi ja muut asetuksesi ovat tallessa. Jos haluat vihjeet takaisin, valitse ",
      /* @__PURE__ */ o.jsx("em", { children: "Opettele" }),
      " tai ",
      /* @__PURE__ */ o.jsx("em", { children: "Vähennä vihjeitä" }),
      "."
    ] }),
    /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
      s.dismissNotice(), l();
    }, children: "Selvä" })
  ] });
  return !rt && ye === null ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Un,
    jn,
    /* @__PURE__ */ o.jsx(ck, { onSelect: Qe })
  ] }) : !rt && ye === "scales" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Un,
    jn,
    /* @__PURE__ */ o.jsx(yy, { onBack: Ie })
  ] }) : !rt && ye === "ear" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Un,
    jn,
    be ? /* @__PURE__ */ o.jsx(gy, { onBack: Ge }) : /* @__PURE__ */ o.jsx(dk, { onBack: Ie, onNotes: $e })
  ] }) : !rt && ye === "chords" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Un,
    jn,
    /* @__PURE__ */ o.jsx(wy, { onBack: Ie })
  ] }) : !rt && ye === "songs" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Un,
    jn,
    /* @__PURE__ */ o.jsx(Vg, { onBack: Ie })
  ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Un,
    jn,
    /* @__PURE__ */ o.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ o.jsxs("a", { href: ro, children: [
      "Lue tämän harjoituksen teoria: ",
      mt,
      " →"
    ] }) }),
    ye !== "legacy" && /* @__PURE__ */ o.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
        rt && yi(), Ie();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ o.jsx("h2", { children: ye === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ o.jsx("p", { children: ye === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    rt ? /* @__PURE__ */ o.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ o.jsx("strong", { children: vs(ut.mode) }),
      " · ",
      Ph(ut)
    ] }) : ye === "legacy" ? /* @__PURE__ */ o.jsx(Rh, { s: i, change: Ve, locked: Ts, problem: Cs }) : /* @__PURE__ */ o.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ o.jsx(Rh, { s: i, change: Ve, locked: Ts, problem: Cs })
    ] }),
    !rt && (ye === "legacy" || Oa(i)) && /* @__PURE__ */ o.jsx(
      Hg,
      {
        mic: M,
        frame: I,
        heard: B,
        accepted: J,
        now: A,
        s: i,
        change: Ve,
        devices: q,
        locked: K || s.loading,
        calibrating: ae,
        calibration: ue,
        onTest: P,
        onStop: it,
        onCalibrate: Q
      }
    ),
    /* @__PURE__ */ o.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: x, onClickCapture: (L) => {
      L.detail > 1 && L.target.closest(".practice-board button, .answer-choices button") && L.stopPropagation();
    }, children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h2", { id: "session-title", children: vs(ut.mode) }),
        /* @__PURE__ */ o.jsx("span", { "data-testid": "round-status", children: rt ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${no[ut.hints].title}${br}${He.phase === "paused" && !se ? " · tauolla" : ""}` : _e === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !rt && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        He && He.results.length > 0 && Rt ? /* @__PURE__ */ o.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ o.jsx("h3", { children: _e === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
          /* @__PURE__ */ o.jsxs("dl", { children: [
            /* @__PURE__ */ o.jsxs("div", { children: [
              /* @__PURE__ */ o.jsx("dt", { children: "Itsenäisesti heti oikein" }),
              /* @__PURE__ */ o.jsx("dd", { "data-testid": "summary-solo", children: Rt.solo ? `${Rt.soloFirst} / ${Rt.solo}` : "–" })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { children: [
              /* @__PURE__ */ o.jsx("dt", { children: "Vihjeen kanssa" }),
              /* @__PURE__ */ o.jsx("dd", { "data-testid": "summary-guided", children: Rt.guided })
            ] }),
            /* @__PURE__ */ o.jsxs("div", { children: [
              /* @__PURE__ */ o.jsx("dt", { children: "Keskimääräinen aika" }),
              /* @__PURE__ */ o.jsx("dd", { children: c0(Rt.ms / Rt.count) })
            ] })
          ] }),
          Rt.solo === 0 && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          _r.length > 0 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ o.jsx("ul", { children: [...new Set(_r.map((L) => wm(L.item, i.flats)).filter(Boolean))].slice(0, 6).map((L) => /* @__PURE__ */ o.jsx("li", { children: L }, L)) })
          ] })
        ] }) : /* @__PURE__ */ o.jsx("p", { className: "question idle", children: Ph(i) }),
        /* @__PURE__ */ o.jsx("div", { className: "action-row", children: K ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: xt, children: "Peru" })
        ] }) : /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", disabled: s.loading || !!Cs, onClick: () => {
          Je();
        }, children: s.loading ? "Tarkistetaan selaintallennus…" : He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      rt && yt && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: mn ? "Harjoitus on tauolla." : yt.prompt }),
        /* @__PURE__ */ o.jsx("p", { className: "how", "data-testid": "instruction", children: mn ? "Kysymys palaa näkyviin, kun jatkat." : se ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Jg(ut, yt) }),
        He.hintLevel > 0 && !Wt && /* @__PURE__ */ o.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: ut.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        Tr && /* @__PURE__ */ o.jsx(Ug, { mic: M, frame: I, heard: B, s: ut, now: A }),
        yt.choices === "note" && !mn && /* @__PURE__ */ o.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (ut.accidentals ? Array.from({ length: 12 }, (L, ve) => ve) : d0).map((L) => /* @__PURE__ */ o.jsx("button", { type: "button", className: G.includes(L) ? "wrong" : Wt && L === yt.midi % 12 ? "right" : "", disabled: !Vn || G.includes(L), onClick: () => ft(L, "note"), children: Fe(L, ut.flats) }, L)) }),
        yt.choices === "degree" && !mn && /* @__PURE__ */ o.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (ut.mode === "scale" ? Be.scaleNotes(Be.SCALES[ut.scale]) : Ii[ut.chord].tones).map(([L, ve]) => /* @__PURE__ */ o.jsx("button", { type: "button", className: G.includes(L) ? "wrong" : Wt && L === yt.interval ? "right" : "", disabled: !Vn || G.includes(L), onClick: () => ft(L, "degree"), children: ve }, L)) }),
        Mr && /* @__PURE__ */ o.jsx(
          vi,
          {
            area: bn,
            marks: Cr,
            disabled: !Vn || yt.choices !== "position" || ut.input === "mic",
            onAnswer: (L) => ft(L.midi, "board", L),
            caption: Nr.fixed === "shape" ? `${ut.shape}-muodon alue` : Nr.fixed === "box" ? `Boksin ${ut.box} alue` : "Otelauta"
          }
        ),
        !Wt && !mn && Kn > 0 && Vi.text && /* @__PURE__ */ o.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Vi.text }),
        /* @__PURE__ */ o.jsx("p", { className: `feedback ${Y}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: re }),
        Me !== null && He.phase === "active" && /* @__PURE__ */ o.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), de("Kirjattu virheeksi. Etsi sävel uudelleen."), l();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ o.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        te && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: te }),
        /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", ref: zi, onClick: () => {
            an();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Wt && !se && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            Kn === 0 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => Ns(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Kn === 1 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => Ns(2), children: "Näytä vastaus" }),
            Kn > 0 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => ne(0), children: "Piilota vihje" })
          ] }),
          yt.sound.length > 0 && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: !Vn, onClick: () => {
            Le(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !se ? /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", disabled: K, onClick: () => {
            Er();
          }, children: K ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ o.jsx("button", { type: "button", onClick: Es, children: "Tauko" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => yi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && ut.advance && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ o.jsx(Nm, { store: s, warning: !0 }),
        /* @__PURE__ */ o.jsx("p", { className: "tools-note", "data-testid": "tally", children: Rt?.count ? `Vastattu ${Rt.count} · itsenäisesti heti oikein ${Rt.soloFirst}/${Rt.solo}${Rt.guided ? ` · vihjeen kanssa ${Rt.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !rt && te && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: te })
    ] }),
    !rt && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ o.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Be.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ o.jsx("a", { href: Dv(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ o.jsx(l0, { store: s, s: i, locked: Ts, changed: () => {
        const L = vr(s.data.settings);
        S.current = L, r(L), l();
      } }),
      /* @__PURE__ */ o.jsxs("details", { className: "privacy", children: [
        /* @__PURE__ */ o.jsx("summary", { children: "Miten tunnistus ja tallennus toimivat?" }),
        /* @__PURE__ */ o.jsx("p", { children: "Mikrofoni käynnistyy vain, kun painat Testaa mikrofoni tai aloitat harjoituksen, jossa vastaat soittamalla. Ääntä ei tallenneta eikä lähetetä palvelimelle. Mikrofoni on auki kierroksen ajan ja sulkeutuu tauolla, kierroksen lopussa, testin lopettamisessa, välilehden piilottamisessa ja sivulta poistuttaessa." }),
        /* @__PURE__ */ o.jsx("p", { children: "Mikrofoni tunnistaa sävelkorkeuden, ei kieltä, nauhaa tai kokonaista sointuotetta. Sävel hyväksytään vastaukseksi, kun sen voimakkuus, selkeys, vire ja vakaus ylittävät asetetut rajat. Uusi vastaus vaatii uuden näppäyksen tai kielten vaimentamisen. Tehtävästä eriävää havaintoa ei kirjata virheeksi ilman omaa vahvistustasi, koska se voi olla ylä-ääni tai toisen kielen resonanssi." }),
        /* @__PURE__ */ o.jsx("p", { children: "Tulokset ja asetukset tallennetaan tämän selaimen tietokantaan (IndexedDB) ja yhteensopivuuskopioksi LocalStorageen. Tietoihin voi kuulua valitun äänitulon selaintunniste. Sivustotietojen tyhjentäminen poistaa molemmat tallenteet. Oppaan lukumerkinnät säilyvät erillisinä. Mikrofoni tarvitsee HTTPS-yhteyden tai paikallisen localhost-osoitteen." }),
        /* @__PURE__ */ o.jsxs("p", { children: [
          "Tunnistus on sovitettu ",
          /* @__PURE__ */ o.jsx("a", { href: "https://github.com/dmb1107/fretecho", children: "FretEchosta" }),
          " (MIT) ja käyttää Pitchyä. ",
          /* @__PURE__ */ o.jsx("a", { href: "harjoittelija/vendor/FretEcho-LICENSE.txt", children: "FretEchon lisenssi" }),
          " · ",
          /* @__PURE__ */ o.jsx("a", { href: "assets/harjoittelija/THIRD-PARTY-NOTICES.txt", children: "Riippuvuuksien lisenssit" }),
          "."
        ] })
      ] })
    ] })
  ] });
}
kv.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ o.jsx(f0, {}));
//# sourceMappingURL=app.js.map
