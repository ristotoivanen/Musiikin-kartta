function ev(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Bl = { exports: {} }, ls = {}, zl = { exports: {} }, Ke = {};
var dh;
function tv() {
  if (dh) return Ke;
  dh = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), l = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function x(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var E = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, M = Object.assign, w = {};
  function S(T, N, te) {
    this.props = T, this.context = N, this.refs = w, this.updater = te || E;
  }
  S.prototype.isReactComponent = {}, S.prototype.setState = function(T, N) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, N, "setState");
  }, S.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function I() {
  }
  I.prototype = S.prototype;
  function F(T, N, te) {
    this.props = T, this.context = N, this.refs = w, this.updater = te || E;
  }
  var R = F.prototype = new I();
  R.constructor = F, M(R, S.prototype), R.isPureReactComponent = !0;
  var z = Array.isArray, V = Object.prototype.hasOwnProperty, Y = { current: null }, D = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(T, N, te) {
    var fe, Te = {}, H = null, me = null;
    if (N != null) for (fe in N.ref !== void 0 && (me = N.ref), N.key !== void 0 && (H = "" + N.key), N) V.call(N, fe) && !D.hasOwnProperty(fe) && (Te[fe] = N[fe]);
    var Me = arguments.length - 2;
    if (Me === 1) Te.children = te;
    else if (1 < Me) {
      for (var De = Array(Me), ie = 0; ie < Me; ie++) De[ie] = arguments[ie + 2];
      Te.children = De;
    }
    if (T && T.defaultProps) for (fe in Me = T.defaultProps, Me) Te[fe] === void 0 && (Te[fe] = Me[fe]);
    return { $$typeof: r, type: T, key: H, ref: me, props: Te, _owner: Y.current };
  }
  function K(T, N) {
    return { $$typeof: r, type: T.type, key: N, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function Z(T) {
    return typeof T == "object" && T !== null && T.$$typeof === r;
  }
  function re(T) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(te) {
      return N[te];
    });
  }
  var Ee = /\/+/g;
  function W(T, N) {
    return typeof T == "object" && T !== null && T.key != null ? re("" + T.key) : N.toString(36);
  }
  function oe(T, N, te, fe, Te) {
    var H = typeof T;
    (H === "undefined" || H === "boolean") && (T = null);
    var me = !1;
    if (T === null) me = !0;
    else switch (H) {
      case "string":
      case "number":
        me = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case r:
          case i:
            me = !0;
        }
    }
    if (me) return me = T, Te = Te(me), T = fe === "" ? "." + W(me, 0) : fe, z(Te) ? (te = "", T != null && (te = T.replace(Ee, "$&/") + "/"), oe(Te, N, te, "", function(ie) {
      return ie;
    })) : Te != null && (Z(Te) && (Te = K(Te, te + (!Te.key || me && me.key === Te.key ? "" : ("" + Te.key).replace(Ee, "$&/") + "/") + T)), N.push(Te)), 1;
    if (me = 0, fe = fe === "" ? "." : fe + ":", z(T)) for (var Me = 0; Me < T.length; Me++) {
      H = T[Me];
      var De = fe + W(H, Me);
      me += oe(H, N, te, De, Te);
    }
    else if (De = x(T), typeof De == "function") for (T = De.call(T), Me = 0; !(H = T.next()).done; ) H = H.value, De = fe + W(H, Me++), me += oe(H, N, te, De, Te);
    else if (H === "object") throw N = String(T), Error("Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead.");
    return me;
  }
  function U(T, N, te) {
    if (T == null) return T;
    var fe = [], Te = 0;
    return oe(T, fe, "", "", function(H) {
      return N.call(te, H, Te++);
    }), fe;
  }
  function le(T) {
    if (T._status === -1) {
      var N = T._result;
      N = N(), N.then(function(te) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = te);
      }, function(te) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = te);
      }), T._status === -1 && (T._status = 0, T._result = N);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var de = { current: null }, G = { transition: null }, ue = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: G, ReactCurrentOwner: Y };
  function ee() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ke.Children = { map: U, forEach: function(T, N, te) {
    U(T, function() {
      N.apply(this, arguments);
    }, te);
  }, count: function(T) {
    var N = 0;
    return U(T, function() {
      N++;
    }), N;
  }, toArray: function(T) {
    return U(T, function(N) {
      return N;
    }) || [];
  }, only: function(T) {
    if (!Z(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ke.Component = S, Ke.Fragment = s, Ke.Profiler = c, Ke.PureComponent = F, Ke.StrictMode = l, Ke.Suspense = k, Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ue, Ke.act = ee, Ke.cloneElement = function(T, N, te) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var fe = M({}, T.props), Te = T.key, H = T.ref, me = T._owner;
    if (N != null) {
      if (N.ref !== void 0 && (H = N.ref, me = Y.current), N.key !== void 0 && (Te = "" + N.key), T.type && T.type.defaultProps) var Me = T.type.defaultProps;
      for (De in N) V.call(N, De) && !D.hasOwnProperty(De) && (fe[De] = N[De] === void 0 && Me !== void 0 ? Me[De] : N[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) fe.children = te;
    else if (1 < De) {
      Me = Array(De);
      for (var ie = 0; ie < De; ie++) Me[ie] = arguments[ie + 2];
      fe.children = Me;
    }
    return { $$typeof: r, type: T.type, key: Te, ref: H, props: fe, _owner: me };
  }, Ke.createContext = function(T) {
    return T = { $$typeof: f, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: d, _context: T }, T.Consumer = T;
  }, Ke.createElement = A, Ke.createFactory = function(T) {
    var N = A.bind(null, T);
    return N.type = T, N;
  }, Ke.createRef = function() {
    return { current: null };
  }, Ke.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ke.isValidElement = Z, Ke.lazy = function(T) {
    return { $$typeof: v, _payload: { _status: -1, _result: T }, _init: le };
  }, Ke.memo = function(T, N) {
    return { $$typeof: y, type: T, compare: N === void 0 ? null : N };
  }, Ke.startTransition = function(T) {
    var N = G.transition;
    G.transition = {};
    try {
      T();
    } finally {
      G.transition = N;
    }
  }, Ke.unstable_act = ee, Ke.useCallback = function(T, N) {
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
  }, Ke.useImperativeHandle = function(T, N, te) {
    return de.current.useImperativeHandle(T, N, te);
  }, Ke.useInsertionEffect = function(T, N) {
    return de.current.useInsertionEffect(T, N);
  }, Ke.useLayoutEffect = function(T, N) {
    return de.current.useLayoutEffect(T, N);
  }, Ke.useMemo = function(T, N) {
    return de.current.useMemo(T, N);
  }, Ke.useReducer = function(T, N, te) {
    return de.current.useReducer(T, N, te);
  }, Ke.useRef = function(T) {
    return de.current.useRef(T);
  }, Ke.useState = function(T) {
    return de.current.useState(T);
  }, Ke.useSyncExternalStore = function(T, N, te) {
    return de.current.useSyncExternalStore(T, N, te);
  }, Ke.useTransition = function() {
    return de.current.useTransition();
  }, Ke.version = "18.3.1", Ke;
}
var hh;
function Au() {
  return hh || (hh = 1, zl.exports = tv()), zl.exports;
}
var fh;
function nv() {
  if (fh) return ls;
  fh = 1;
  var r = Au(), i = /* @__PURE__ */ Symbol.for("react.element"), s = /* @__PURE__ */ Symbol.for("react.fragment"), l = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, k, y) {
    var v, g = {}, x = null, E = null;
    y !== void 0 && (x = "" + y), k.key !== void 0 && (x = "" + k.key), k.ref !== void 0 && (E = k.ref);
    for (v in k) l.call(k, v) && !d.hasOwnProperty(v) && (g[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: m, key: x, ref: E, props: g, _owner: c.current };
  }
  return ls.Fragment = s, ls.jsx = f, ls.jsxs = f, ls;
}
var mh;
function iv() {
  return mh || (mh = 1, Bl.exports = nv()), Bl.exports;
}
var o = iv(), _ = Au(), $a = {}, Vl = { exports: {} }, Zt = {}, Kl = { exports: {} }, Ul = {};
var ph;
function rv() {
  return ph || (ph = 1, (function(r) {
    function i(G, ue) {
      var ee = G.length;
      G.push(ue);
      e: for (; 0 < ee; ) {
        var T = ee - 1 >>> 1, N = G[T];
        if (0 < c(N, ue)) G[T] = ue, G[ee] = N, ee = T;
        else break e;
      }
    }
    function s(G) {
      return G.length === 0 ? null : G[0];
    }
    function l(G) {
      if (G.length === 0) return null;
      var ue = G[0], ee = G.pop();
      if (ee !== ue) {
        G[0] = ee;
        e: for (var T = 0, N = G.length, te = N >>> 1; T < te; ) {
          var fe = 2 * (T + 1) - 1, Te = G[fe], H = fe + 1, me = G[H];
          if (0 > c(Te, ee)) H < N && 0 > c(me, Te) ? (G[T] = me, G[H] = ee, T = H) : (G[T] = Te, G[fe] = ee, T = fe);
          else if (H < N && 0 > c(me, ee)) G[T] = me, G[H] = ee, T = H;
          else break e;
        }
      }
      return ue;
    }
    function c(G, ue) {
      var ee = G.sortIndex - ue.sortIndex;
      return ee !== 0 ? ee : G.id - ue.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      r.unstable_now = function() {
        return d.now();
      };
    } else {
      var f = Date, m = f.now();
      r.unstable_now = function() {
        return f.now() - m;
      };
    }
    var k = [], y = [], v = 1, g = null, x = 3, E = !1, M = !1, w = !1, S = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, F = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function R(G) {
      for (var ue = s(y); ue !== null; ) {
        if (ue.callback === null) l(y);
        else if (ue.startTime <= G) l(y), ue.sortIndex = ue.expirationTime, i(k, ue);
        else break;
        ue = s(y);
      }
    }
    function z(G) {
      if (w = !1, R(G), !M) if (s(k) !== null) M = !0, le(V);
      else {
        var ue = s(y);
        ue !== null && de(z, ue.startTime - G);
      }
    }
    function V(G, ue) {
      M = !1, w && (w = !1, I(A), A = -1), E = !0;
      var ee = x;
      try {
        for (R(ue), g = s(k); g !== null && (!(g.expirationTime > ue) || G && !re()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, x = g.priorityLevel;
            var N = T(g.expirationTime <= ue);
            ue = r.unstable_now(), typeof N == "function" ? g.callback = N : g === s(k) && l(k), R(ue);
          } else l(k);
          g = s(k);
        }
        if (g !== null) var te = !0;
        else {
          var fe = s(y);
          fe !== null && de(z, fe.startTime - ue), te = !1;
        }
        return te;
      } finally {
        g = null, x = ee, E = !1;
      }
    }
    var Y = !1, D = null, A = -1, K = 5, Z = -1;
    function re() {
      return !(r.unstable_now() - Z < K);
    }
    function Ee() {
      if (D !== null) {
        var G = r.unstable_now();
        Z = G;
        var ue = !0;
        try {
          ue = D(!0, G);
        } finally {
          ue ? W() : (Y = !1, D = null);
        }
      } else Y = !1;
    }
    var W;
    if (typeof F == "function") W = function() {
      F(Ee);
    };
    else if (typeof MessageChannel < "u") {
      var oe = new MessageChannel(), U = oe.port2;
      oe.port1.onmessage = Ee, W = function() {
        U.postMessage(null);
      };
    } else W = function() {
      S(Ee, 0);
    };
    function le(G) {
      D = G, Y || (Y = !0, W());
    }
    function de(G, ue) {
      A = S(function() {
        G(r.unstable_now());
      }, ue);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, r.unstable_continueExecution = function() {
      M || E || (M = !0, le(V));
    }, r.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < G ? Math.floor(1e3 / G) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, r.unstable_getFirstCallbackNode = function() {
      return s(k);
    }, r.unstable_next = function(G) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var ue = 3;
          break;
        default:
          ue = x;
      }
      var ee = x;
      x = ue;
      try {
        return G();
      } finally {
        x = ee;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(G, ue) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var ee = x;
      x = G;
      try {
        return ue();
      } finally {
        x = ee;
      }
    }, r.unstable_scheduleCallback = function(G, ue, ee) {
      var T = r.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? T + ee : T) : ee = T, G) {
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
      return N = ee + N, G = { id: v++, callback: ue, priorityLevel: G, startTime: ee, expirationTime: N, sortIndex: -1 }, ee > T ? (G.sortIndex = ee, i(y, G), s(k) === null && G === s(y) && (w ? (I(A), A = -1) : w = !0, de(z, ee - T))) : (G.sortIndex = N, i(k, G), M || E || (M = !0, le(V))), G;
    }, r.unstable_shouldYield = re, r.unstable_wrapCallback = function(G) {
      var ue = x;
      return function() {
        var ee = x;
        x = ue;
        try {
          return G.apply(this, arguments);
        } finally {
          x = ee;
        }
      };
    };
  })(Ul)), Ul;
}
var vh;
function sv() {
  return vh || (vh = 1, Kl.exports = rv()), Kl.exports;
}
var kh;
function av() {
  if (kh) return Zt;
  kh = 1;
  var r = Au(), i = sv();
  function s(e) {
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
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function x(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : y.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function E(e, t, n, a) {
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
    if (t === null || typeof t > "u" || E(e, t, n, a)) return !0;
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
  function w(e, t, n, a, u, h, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = a, this.attributeNamespace = u, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = h, this.removeEmptyString = p;
  }
  var S = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    S[e] = new w(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    S[t] = new w(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    S[e] = new w(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    S[e] = new w(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    S[e] = new w(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    S[e] = new w(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    S[e] = new w(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    S[e] = new w(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    S[e] = new w(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var I = /[\-:]([a-z])/g;
  function F(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      I,
      F
    );
    S[t] = new w(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(I, F);
    S[t] = new w(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(I, F);
    S[t] = new w(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    S[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), S.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    S[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function R(e, t, n, a) {
    var u = S.hasOwnProperty(t) ? S[t] : null;
    (u !== null ? u.type !== 0 : a || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (M(t, n, u, a) && (n = null), a || u === null ? x(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : u.mustUseProperty ? e[u.propertyName] = n === null ? u.type === 3 ? !1 : "" : n : (t = u.attributeName, a = u.attributeNamespace, n === null ? e.removeAttribute(t) : (u = u.type, n = u === 3 || u === 4 && n === !0 ? "" : "" + n, a ? e.setAttributeNS(a, t, n) : e.setAttribute(t, n))));
  }
  var z = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, V = /* @__PURE__ */ Symbol.for("react.element"), Y = /* @__PURE__ */ Symbol.for("react.portal"), D = /* @__PURE__ */ Symbol.for("react.fragment"), A = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), Z = /* @__PURE__ */ Symbol.for("react.provider"), re = /* @__PURE__ */ Symbol.for("react.context"), Ee = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), oe = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), le = /* @__PURE__ */ Symbol.for("react.lazy"), de = /* @__PURE__ */ Symbol.for("react.offscreen"), G = Symbol.iterator;
  function ue(e) {
    return e === null || typeof e != "object" ? null : (e = G && e[G] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ee = Object.assign, T;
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
  var te = !1;
  function fe(e, t) {
    if (!e || te) return "";
    te = !0;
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
        } catch (B) {
          var a = B;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (B) {
          a = B;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (B) {
          a = B;
        }
        e();
      }
    } catch (B) {
      if (B && a && typeof B.stack == "string") {
        for (var u = B.stack.split(`
`), h = a.stack.split(`
`), p = u.length - 1, j = h.length - 1; 1 <= p && 0 <= j && u[p] !== h[j]; ) j--;
        for (; 1 <= p && 0 <= j; p--, j--) if (u[p] !== h[j]) {
          if (p !== 1 || j !== 1)
            do
              if (p--, j--, 0 > j || u[p] !== h[j]) {
                var C = `
` + u[p].replace(" at new ", " at ");
                return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
              }
            while (1 <= p && 0 <= j);
          break;
        }
      }
    } finally {
      te = !1, Error.prepareStackTrace = n;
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
        return e = fe(e.type, !1), e;
      case 11:
        return e = fe(e.type.render, !1), e;
      case 1:
        return e = fe(e.type, !0), e;
      default:
        return "";
    }
  }
  function H(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case D:
        return "Fragment";
      case Y:
        return "Portal";
      case K:
        return "Profiler";
      case A:
        return "StrictMode";
      case W:
        return "Suspense";
      case oe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case re:
        return (e.displayName || "Context") + ".Consumer";
      case Z:
        return (e._context.displayName || "Context") + ".Provider";
      case Ee:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case U:
        return t = e.displayName || null, t !== null ? t : H(e.type) || "Memo";
      case le:
        t = e._payload, e = e._init;
        try {
          return H(e(t));
        } catch {
        }
    }
    return null;
  }
  function me(e) {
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
        return H(t);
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
  function ie(e) {
    var t = De(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), a = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var u = n.get, h = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return u.call(this);
      }, set: function(p) {
        a = "" + p, h.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return a;
      }, setValue: function(p) {
        a = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function ce(e) {
    e._valueTracker || (e._valueTracker = ie(e));
  }
  function ae(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = De(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ge(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _e(e, t) {
    var n = t.checked;
    return ee({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function se(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, a = t.checked != null ? t.checked : t.defaultChecked;
    n = Me(t.value != null ? t.value : n), e._wrapperState = { initialChecked: a, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ke(e, t) {
    t = t.checked, t != null && R(e, "checked", t, !1);
  }
  function xe(e, t) {
    ke(e, t);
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
    (t !== "number" || ge(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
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
    if (t.dangerouslySetInnerHTML != null) throw Error(s(91));
    return ee({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Qe(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(s(92));
        if ($e(n)) {
          if (1 < n.length) throw Error(s(93));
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
  var rt, At = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, a, u) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, a, u);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (rt = rt || document.createElement("div"), rt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = rt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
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
  function Ye(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Pt.hasOwnProperty(e) && Pt[e] ? ("" + t).trim() : t + "px";
  }
  function P(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var a = n.indexOf("--") === 0, u = Ye(n, t[n], a);
      n === "float" && (n = "cssFloat"), a ? e.setProperty(n, u) : e[n] = u;
    }
  }
  var Q = ee({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function he(e, t) {
    if (t) {
      if (Q[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(s(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(s(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(s(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(s(62));
    }
  }
  function ye(e, t) {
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
    if (e = Gr(e)) {
      if (typeof Je != "function") throw Error(s(280));
      var t = e.stateNode;
      t && (t = Xs(t), Je(e.stateNode, e.type, t));
    }
  }
  function vi(e) {
    xt ? ft ? ft.push(e) : ft = [e] : xt = e;
  }
  function Nr() {
    if (xt) {
      var e = xt, t = ft;
      if (ft = xt = null, an(e), t) for (e = 0; e < t.length; e++) an(t[e]);
    }
  }
  function Cs(e, t) {
    return e(t);
  }
  function Cr() {
  }
  var ki = !1;
  function zi(e, t, n) {
    if (ki) return e(t, n);
    ki = !0;
    try {
      return Cs(e, t, n);
    } finally {
      ki = !1, (xt !== null || ft !== null) && (Cr(), Nr());
    }
  }
  function yi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = Xs(n);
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
    if (n && typeof n != "function") throw Error(s(231, t, typeof n));
    return n;
  }
  var He = !1;
  if (m) try {
    var st = {};
    Object.defineProperty(st, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", st, st), window.removeEventListener("test", st, st);
  } catch {
    He = !1;
  }
  function ut(e, t, n, a, u, h, p, j, C) {
    var B = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, B);
    } catch (X) {
      this.onError(X);
    }
  }
  var yt = !1, Wt = null, mn = !1, zn = null, Tr = { onError: function(e) {
    yt = !0, Wt = e;
  } };
  function Mr(e, t, n, a, u, h, p, j, C) {
    yt = !1, Wt = null, ut.apply(Tr, arguments);
  }
  function Ts(e, t, n, a, u, h, p, j, C) {
    if (Mr.apply(this, arguments), yt) {
      if (yt) {
        var B = Wt;
        yt = !1, Wt = null;
      } else throw Error(s(198));
      mn || (mn = !0, zn = B);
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
  function Vn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Vi(e) {
    if (bn(e) !== e) throw Error(s(188));
  }
  function Ms(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(s(188));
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
        throw Error(s(188));
      }
      if (n.return !== a.return) n = u, a = h;
      else {
        for (var p = !1, j = u.child; j; ) {
          if (j === n) {
            p = !0, n = u, a = h;
            break;
          }
          if (j === a) {
            p = !0, a = u, n = h;
            break;
          }
          j = j.sibling;
        }
        if (!p) {
          for (j = h.child; j; ) {
            if (j === n) {
              p = !0, n = h, a = u;
              break;
            }
            if (j === a) {
              p = !0, a = h, n = u;
              break;
            }
            j = j.sibling;
          }
          if (!p) throw Error(s(189));
        }
      }
      if (n.alternate !== a) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? e : t;
  }
  function bs(e) {
    return e = Ms(e), e !== null ? _s(e) : null;
  }
  function _s(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = _s(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Rt = i.unstable_scheduleCallback, As = i.unstable_cancelCallback, Ps = i.unstable_shouldYield, so = i.unstable_requestPaint, mt = i.unstable_now, Kn = i.unstable_getCurrentPriorityLevel, jn = i.unstable_ImmediatePriority, O = i.unstable_UserBlockingPriority, pe = i.unstable_NormalPriority, et = i.unstable_LowPriority, St = i.unstable_IdlePriority, at = null, Ct = null;
  function Un(e) {
    if (Ct && typeof Ct.onCommitFiberRoot == "function") try {
      Ct.onCommitFiberRoot(at, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : ym, gi = Math.log, Ki = Math.LN2;
  function ym(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gi(e) / Ki | 0) | 0;
  }
  var Rs = 64, Ls = 4194304;
  function br(e) {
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
  function Os(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var a = 0, u = e.suspendedLanes, h = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var j = p & ~u;
      j !== 0 ? a = br(j) : (h &= p, h !== 0 && (a = br(h)));
    } else p = n & ~u, p !== 0 ? a = br(p) : h !== 0 && (a = br(h));
    if (a === 0) return 0;
    if (t !== 0 && t !== a && (t & u) === 0 && (u = a & -a, h = t & -t, u >= h || u === 16 && (h & 4194240) !== 0)) return t;
    if ((a & 4) !== 0 && (a |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= a; 0 < t; ) n = 31 - jt(t), u = 1 << n, a |= e[n], t &= ~u;
    return a;
  }
  function gm(e, t) {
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
  function xm(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, u = e.expirationTimes, h = e.pendingLanes; 0 < h; ) {
      var p = 31 - jt(h), j = 1 << p, C = u[p];
      C === -1 ? ((j & n) === 0 || (j & a) !== 0) && (u[p] = gm(j, t)) : C <= t && (e.expiredLanes |= j), h &= ~j;
    }
  }
  function ao(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Vu() {
    var e = Rs;
    return Rs <<= 1, (Rs & 4194240) === 0 && (Rs = 64), e;
  }
  function oo(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function _r(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - jt(t), e[t] = n;
  }
  function jm(e, t) {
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
  function Ku(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Uu, uo, Hu, Wu, Gu, co = !1, $s = [], Hn = null, Wn = null, Gn = null, Ar = /* @__PURE__ */ new Map(), Pr = /* @__PURE__ */ new Map(), Qn = [], wm = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Qu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Hn = null;
        break;
      case "dragenter":
      case "dragleave":
        Wn = null;
        break;
      case "mouseover":
      case "mouseout":
        Gn = null;
        break;
      case "pointerover":
      case "pointerout":
        Ar.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Pr.delete(t.pointerId);
    }
  }
  function Rr(e, t, n, a, u, h) {
    return e === null || e.nativeEvent !== h ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: a, nativeEvent: h, targetContainers: [u] }, t !== null && (t = Gr(t), t !== null && uo(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function Sm(e, t, n, a, u) {
    switch (t) {
      case "focusin":
        return Hn = Rr(Hn, e, t, n, a, u), !0;
      case "dragenter":
        return Wn = Rr(Wn, e, t, n, a, u), !0;
      case "mouseover":
        return Gn = Rr(Gn, e, t, n, a, u), !0;
      case "pointerover":
        var h = u.pointerId;
        return Ar.set(h, Rr(Ar.get(h) || null, e, t, n, a, u)), !0;
      case "gotpointercapture":
        return h = u.pointerId, Pr.set(h, Rr(Pr.get(h) || null, e, t, n, a, u)), !0;
    }
    return !1;
  }
  function Yu(e) {
    var t = xi(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Vn(n), t !== null) {
            e.blockedOn = t, Gu(e.priority, function() {
              Hu(n);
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
  function Is(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = fo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(n.type, n);
        Le = a, n.target.dispatchEvent(a), Le = null;
      } else return t = Gr(n), t !== null && uo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Ju(e, t, n) {
    Is(e) && n.delete(t);
  }
  function Em() {
    co = !1, Hn !== null && Is(Hn) && (Hn = null), Wn !== null && Is(Wn) && (Wn = null), Gn !== null && Is(Gn) && (Gn = null), Ar.forEach(Ju), Pr.forEach(Ju);
  }
  function Lr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, co || (co = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Em)));
  }
  function Or(e) {
    function t(u) {
      return Lr(u, e);
    }
    if (0 < $s.length) {
      Lr($s[0], e);
      for (var n = 1; n < $s.length; n++) {
        var a = $s[n];
        a.blockedOn === e && (a.blockedOn = null);
      }
    }
    for (Hn !== null && Lr(Hn, e), Wn !== null && Lr(Wn, e), Gn !== null && Lr(Gn, e), Ar.forEach(t), Pr.forEach(t), n = 0; n < Qn.length; n++) a = Qn[n], a.blockedOn === e && (a.blockedOn = null);
    for (; 0 < Qn.length && (n = Qn[0], n.blockedOn === null); ) Yu(n), n.blockedOn === null && Qn.shift();
  }
  var Ui = z.ReactCurrentBatchConfig, Fs = !0;
  function Nm(e, t, n, a) {
    var u = nt, h = Ui.transition;
    Ui.transition = null;
    try {
      nt = 1, ho(e, t, n, a);
    } finally {
      nt = u, Ui.transition = h;
    }
  }
  function Cm(e, t, n, a) {
    var u = nt, h = Ui.transition;
    Ui.transition = null;
    try {
      nt = 4, ho(e, t, n, a);
    } finally {
      nt = u, Ui.transition = h;
    }
  }
  function ho(e, t, n, a) {
    if (Fs) {
      var u = fo(e, t, n, a);
      if (u === null) _o(e, t, a, Ds, n), Qu(e, a);
      else if (Sm(u, e, t, n, a)) a.stopPropagation();
      else if (Qu(e, a), t & 4 && -1 < wm.indexOf(e)) {
        for (; u !== null; ) {
          var h = Gr(u);
          if (h !== null && Uu(h), h = fo(e, t, n, a), h === null && _o(e, t, a, Ds, n), h === u) break;
          u = h;
        }
        u !== null && a.stopPropagation();
      } else _o(e, t, a, null, n);
    }
  }
  var Ds = null;
  function fo(e, t, n, a) {
    if (Ds = null, e = Ue(a), e = xi(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Vn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ds = e, null;
  }
  function Xu(e) {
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
        switch (Kn()) {
          case jn:
            return 1;
          case O:
            return 4;
          case pe:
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
  var Yn = null, mo = null, Bs = null;
  function Zu() {
    if (Bs) return Bs;
    var e, t = mo, n = t.length, a, u = "value" in Yn ? Yn.value : Yn.textContent, h = u.length;
    for (e = 0; e < n && t[e] === u[e]; e++) ;
    var p = n - e;
    for (a = 1; a <= p && t[n - a] === u[h - a]; a++) ;
    return Bs = u.slice(e, 1 < a ? 1 - a : void 0);
  }
  function zs(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Vs() {
    return !0;
  }
  function qu() {
    return !1;
  }
  function qt(e) {
    function t(n, a, u, h, p) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = h, this.target = p, this.currentTarget = null;
      for (var j in e) e.hasOwnProperty(j) && (n = e[j], this[j] = n ? n(h) : h[j]);
      return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? Vs : qu, this.isPropagationStopped = qu, this;
    }
    return ee(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Vs);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Vs);
    }, persist: function() {
    }, isPersistent: Vs }), t;
  }
  var Hi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, po = qt(Hi), $r = ee({}, Hi, { view: 0, detail: 0 }), Tm = qt($r), vo, ko, Ir, Ks = ee({}, $r, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: go, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ir && (Ir && e.type === "mousemove" ? (vo = e.screenX - Ir.screenX, ko = e.screenY - Ir.screenY) : ko = vo = 0, Ir = e), vo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ko;
  } }), ec = qt(Ks), Mm = ee({}, Ks, { dataTransfer: 0 }), bm = qt(Mm), _m = ee({}, $r, { relatedTarget: 0 }), yo = qt(_m), Am = ee({}, Hi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Pm = qt(Am), Rm = ee({}, Hi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Lm = qt(Rm), Om = ee({}, Hi, { data: 0 }), tc = qt(Om), $m = {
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
  }, Im = {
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
  }, Fm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Dm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Fm[e]) ? !!t[e] : !1;
  }
  function go() {
    return Dm;
  }
  var Bm = ee({}, $r, { key: function(e) {
    if (e.key) {
      var t = $m[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = zs(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Im[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: go, charCode: function(e) {
    return e.type === "keypress" ? zs(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? zs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), zm = qt(Bm), Vm = ee({}, Ks, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), nc = qt(Vm), Km = ee({}, $r, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: go }), Um = qt(Km), Hm = ee({}, Hi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Wm = qt(Hm), Gm = ee({}, Ks, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qm = qt(Gm), Ym = [9, 13, 27, 32], xo = m && "CompositionEvent" in window, Fr = null;
  m && "documentMode" in document && (Fr = document.documentMode);
  var Jm = m && "TextEvent" in window && !Fr, ic = m && (!xo || Fr && 8 < Fr && 11 >= Fr), rc = " ", sc = !1;
  function ac(e, t) {
    switch (e) {
      case "keyup":
        return Ym.indexOf(t.keyCode) !== -1;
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
  function oc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Wi = !1;
  function Xm(e, t) {
    switch (e) {
      case "compositionend":
        return oc(t);
      case "keypress":
        return t.which !== 32 ? null : (sc = !0, rc);
      case "textInput":
        return e = t.data, e === rc && sc ? null : e;
      default:
        return null;
    }
  }
  function Zm(e, t) {
    if (Wi) return e === "compositionend" || !xo && ac(e, t) ? (e = Zu(), Bs = mo = Yn = null, Wi = !1, e) : null;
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
        return ic && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var qm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function lc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!qm[e.type] : t === "textarea";
  }
  function uc(e, t, n, a) {
    vi(a), t = Qs(t, "onChange"), 0 < t.length && (n = new po("onChange", "change", null, n, a), e.push({ event: n, listeners: t }));
  }
  var Dr = null, Br = null;
  function ep(e) {
    Tc(e, 0);
  }
  function Us(e) {
    var t = Xi(e);
    if (ae(t)) return e;
  }
  function tp(e, t) {
    if (e === "change") return t;
  }
  var cc = !1;
  if (m) {
    var jo;
    if (m) {
      var wo = "oninput" in document;
      if (!wo) {
        var dc = document.createElement("div");
        dc.setAttribute("oninput", "return;"), wo = typeof dc.oninput == "function";
      }
      jo = wo;
    } else jo = !1;
    cc = jo && (!document.documentMode || 9 < document.documentMode);
  }
  function hc() {
    Dr && (Dr.detachEvent("onpropertychange", fc), Br = Dr = null);
  }
  function fc(e) {
    if (e.propertyName === "value" && Us(Br)) {
      var t = [];
      uc(t, Br, e, Ue(e)), zi(ep, t);
    }
  }
  function np(e, t, n) {
    e === "focusin" ? (hc(), Dr = t, Br = n, Dr.attachEvent("onpropertychange", fc)) : e === "focusout" && hc();
  }
  function ip(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Us(Br);
  }
  function rp(e, t) {
    if (e === "click") return Us(t);
  }
  function sp(e, t) {
    if (e === "input" || e === "change") return Us(t);
  }
  function ap(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var pn = typeof Object.is == "function" ? Object.is : ap;
  function zr(e, t) {
    if (pn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!k.call(t, u) || !pn(e[u], t[u])) return !1;
    }
    return !0;
  }
  function mc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function pc(e, t) {
    var n = mc(e);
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
      n = mc(n);
    }
  }
  function vc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function kc() {
    for (var e = window, t = ge(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ge(e.document);
    }
    return t;
  }
  function So(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function op(e) {
    var t = kc(), n = e.focusedElem, a = e.selectionRange;
    if (t !== n && n && n.ownerDocument && vc(n.ownerDocument.documentElement, n)) {
      if (a !== null && So(n)) {
        if (t = a.start, e = a.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var u = n.textContent.length, h = Math.min(a.start, u);
          a = a.end === void 0 ? h : Math.min(a.end, u), !e.extend && h > a && (u = a, a = h, h = u), u = pc(n, h);
          var p = pc(
            n,
            a
          );
          u && p && (e.rangeCount !== 1 || e.anchorNode !== u.node || e.anchorOffset !== u.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(u.node, u.offset), e.removeAllRanges(), h > a ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var lp = m && "documentMode" in document && 11 >= document.documentMode, Gi = null, Eo = null, Vr = null, No = !1;
  function yc(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    No || Gi == null || Gi !== ge(a) || (a = Gi, "selectionStart" in a && So(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = { anchorNode: a.anchorNode, anchorOffset: a.anchorOffset, focusNode: a.focusNode, focusOffset: a.focusOffset }), Vr && zr(Vr, a) || (Vr = a, a = Qs(Eo, "onSelect"), 0 < a.length && (t = new po("onSelect", "select", null, t, n), e.push({ event: t, listeners: a }), t.target = Gi)));
  }
  function Hs(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Qi = { animationend: Hs("Animation", "AnimationEnd"), animationiteration: Hs("Animation", "AnimationIteration"), animationstart: Hs("Animation", "AnimationStart"), transitionend: Hs("Transition", "TransitionEnd") }, Co = {}, gc = {};
  m && (gc = document.createElement("div").style, "AnimationEvent" in window || (delete Qi.animationend.animation, delete Qi.animationiteration.animation, delete Qi.animationstart.animation), "TransitionEvent" in window || delete Qi.transitionend.transition);
  function Ws(e) {
    if (Co[e]) return Co[e];
    if (!Qi[e]) return e;
    var t = Qi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in gc) return Co[e] = t[n];
    return e;
  }
  var xc = Ws("animationend"), jc = Ws("animationiteration"), wc = Ws("animationstart"), Sc = Ws("transitionend"), Ec = /* @__PURE__ */ new Map(), Nc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Jn(e, t) {
    Ec.set(e, t), d(t, [e]);
  }
  for (var To = 0; To < Nc.length; To++) {
    var Mo = Nc[To], up = Mo.toLowerCase(), cp = Mo[0].toUpperCase() + Mo.slice(1);
    Jn(up, "on" + cp);
  }
  Jn(xc, "onAnimationEnd"), Jn(jc, "onAnimationIteration"), Jn(wc, "onAnimationStart"), Jn("dblclick", "onDoubleClick"), Jn("focusin", "onFocus"), Jn("focusout", "onBlur"), Jn(Sc, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Kr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), dp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Kr));
  function Cc(e, t, n) {
    var a = e.type || "unknown-event";
    e.currentTarget = n, Ts(a, t, void 0, e), e.currentTarget = null;
  }
  function Tc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], u = a.event;
      a = a.listeners;
      e: {
        var h = void 0;
        if (t) for (var p = a.length - 1; 0 <= p; p--) {
          var j = a[p], C = j.instance, B = j.currentTarget;
          if (j = j.listener, C !== h && u.isPropagationStopped()) break e;
          Cc(u, j, B), h = C;
        }
        else for (p = 0; p < a.length; p++) {
          if (j = a[p], C = j.instance, B = j.currentTarget, j = j.listener, C !== h && u.isPropagationStopped()) break e;
          Cc(u, j, B), h = C;
        }
      }
    }
    if (mn) throw e = zn, mn = !1, zn = null, e;
  }
  function ct(e, t) {
    var n = t[$o];
    n === void 0 && (n = t[$o] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (Mc(t, e, 2, !1), n.add(a));
  }
  function bo(e, t, n) {
    var a = 0;
    t && (a |= 4), Mc(n, e, a, t);
  }
  var Gs = "_reactListening" + Math.random().toString(36).slice(2);
  function Ur(e) {
    if (!e[Gs]) {
      e[Gs] = !0, l.forEach(function(n) {
        n !== "selectionchange" && (dp.has(n) || bo(n, !1, e), bo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Gs] || (t[Gs] = !0, bo("selectionchange", !1, t));
    }
  }
  function Mc(e, t, n, a) {
    switch (Xu(t)) {
      case 1:
        var u = Nm;
        break;
      case 4:
        u = Cm;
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
      var p = a.tag;
      if (p === 3 || p === 4) {
        var j = a.stateNode.containerInfo;
        if (j === u || j.nodeType === 8 && j.parentNode === u) break;
        if (p === 4) for (p = a.return; p !== null; ) {
          var C = p.tag;
          if ((C === 3 || C === 4) && (C = p.stateNode.containerInfo, C === u || C.nodeType === 8 && C.parentNode === u)) return;
          p = p.return;
        }
        for (; j !== null; ) {
          if (p = xi(j), p === null) return;
          if (C = p.tag, C === 5 || C === 6) {
            a = h = p;
            continue e;
          }
          j = j.parentNode;
        }
      }
      a = a.return;
    }
    zi(function() {
      var B = h, X = Ue(n), q = [];
      e: {
        var J = Ec.get(e);
        if (J !== void 0) {
          var ve = po, we = e;
          switch (e) {
            case "keypress":
              if (zs(n) === 0) break e;
            case "keydown":
            case "keyup":
              ve = zm;
              break;
            case "focusin":
              we = "focus", ve = yo;
              break;
            case "focusout":
              we = "blur", ve = yo;
              break;
            case "beforeblur":
            case "afterblur":
              ve = yo;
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
              ve = ec;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ve = bm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ve = Um;
              break;
            case xc:
            case jc:
            case wc:
              ve = Pm;
              break;
            case Sc:
              ve = Wm;
              break;
            case "scroll":
              ve = Tm;
              break;
            case "wheel":
              ve = Qm;
              break;
            case "copy":
            case "cut":
            case "paste":
              ve = Lm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ve = nc;
          }
          var Ne = (t & 4) !== 0, gt = !Ne && e === "scroll", L = Ne ? J !== null ? J + "Capture" : null : J;
          Ne = [];
          for (var b = B, $; b !== null; ) {
            $ = b;
            var ne = $.stateNode;
            if ($.tag === 5 && ne !== null && ($ = ne, L !== null && (ne = yi(b, L), ne != null && Ne.push(Hr(b, ne, $)))), gt) break;
            b = b.return;
          }
          0 < Ne.length && (J = new ve(J, we, null, n, X), q.push({ event: J, listeners: Ne }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (J = e === "mouseover" || e === "pointerover", ve = e === "mouseout" || e === "pointerout", J && n !== Le && (we = n.relatedTarget || n.fromElement) && (xi(we) || we[_n])) break e;
          if ((ve || J) && (J = X.window === X ? X : (J = X.ownerDocument) ? J.defaultView || J.parentWindow : window, ve ? (we = n.relatedTarget || n.toElement, ve = B, we = we ? xi(we) : null, we !== null && (gt = bn(we), we !== gt || we.tag !== 5 && we.tag !== 6) && (we = null)) : (ve = null, we = B), ve !== we)) {
            if (Ne = ec, ne = "onMouseLeave", L = "onMouseEnter", b = "mouse", (e === "pointerout" || e === "pointerover") && (Ne = nc, ne = "onPointerLeave", L = "onPointerEnter", b = "pointer"), gt = ve == null ? J : Xi(ve), $ = we == null ? J : Xi(we), J = new Ne(ne, b + "leave", ve, n, X), J.target = gt, J.relatedTarget = $, ne = null, xi(X) === B && (Ne = new Ne(L, b + "enter", we, n, X), Ne.target = $, Ne.relatedTarget = gt, ne = Ne), gt = ne, ve && we) t: {
              for (Ne = ve, L = we, b = 0, $ = Ne; $; $ = Yi($)) b++;
              for ($ = 0, ne = L; ne; ne = Yi(ne)) $++;
              for (; 0 < b - $; ) Ne = Yi(Ne), b--;
              for (; 0 < $ - b; ) L = Yi(L), $--;
              for (; b--; ) {
                if (Ne === L || L !== null && Ne === L.alternate) break t;
                Ne = Yi(Ne), L = Yi(L);
              }
              Ne = null;
            }
            else Ne = null;
            ve !== null && bc(q, J, ve, Ne, !1), we !== null && gt !== null && bc(q, gt, we, Ne, !0);
          }
        }
        e: {
          if (J = B ? Xi(B) : window, ve = J.nodeName && J.nodeName.toLowerCase(), ve === "select" || ve === "input" && J.type === "file") var Ce = tp;
          else if (lc(J)) if (cc) Ce = sp;
          else {
            Ce = ip;
            var Ae = np;
          }
          else (ve = J.nodeName) && ve.toLowerCase() === "input" && (J.type === "checkbox" || J.type === "radio") && (Ce = rp);
          if (Ce && (Ce = Ce(e, B))) {
            uc(q, Ce, n, X);
            break e;
          }
          Ae && Ae(e, J, B), e === "focusout" && (Ae = J._wrapperState) && Ae.controlled && J.type === "number" && Re(J, "number", J.value);
        }
        switch (Ae = B ? Xi(B) : window, e) {
          case "focusin":
            (lc(Ae) || Ae.contentEditable === "true") && (Gi = Ae, Eo = B, Vr = null);
            break;
          case "focusout":
            Vr = Eo = Gi = null;
            break;
          case "mousedown":
            No = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            No = !1, yc(q, n, X);
            break;
          case "selectionchange":
            if (lp) break;
          case "keydown":
          case "keyup":
            yc(q, n, X);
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
        else Wi ? ac(e, n) && (Oe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Oe = "onCompositionStart");
        Oe && (ic && n.locale !== "ko" && (Wi || Oe !== "onCompositionStart" ? Oe === "onCompositionEnd" && Wi && (Pe = Zu()) : (Yn = X, mo = "value" in Yn ? Yn.value : Yn.textContent, Wi = !0)), Ae = Qs(B, Oe), 0 < Ae.length && (Oe = new tc(Oe, e, null, n, X), q.push({ event: Oe, listeners: Ae }), Pe ? Oe.data = Pe : (Pe = oc(n), Pe !== null && (Oe.data = Pe)))), (Pe = Jm ? Xm(e, n) : Zm(e, n)) && (B = Qs(B, "onBeforeInput"), 0 < B.length && (X = new tc("onBeforeInput", "beforeinput", null, n, X), q.push({ event: X, listeners: B }), X.data = Pe));
      }
      Tc(q, t);
    });
  }
  function Hr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Qs(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var u = e, h = u.stateNode;
      u.tag === 5 && h !== null && (u = h, h = yi(e, n), h != null && a.unshift(Hr(e, h, u)), h = yi(e, t), h != null && a.push(Hr(e, h, u))), e = e.return;
    }
    return a;
  }
  function Yi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function bc(e, t, n, a, u) {
    for (var h = t._reactName, p = []; n !== null && n !== a; ) {
      var j = n, C = j.alternate, B = j.stateNode;
      if (C !== null && C === a) break;
      j.tag === 5 && B !== null && (j = B, u ? (C = yi(n, h), C != null && p.unshift(Hr(n, C, j))) : u || (C = yi(n, h), C != null && p.push(Hr(n, C, j)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var hp = /\r\n?/g, fp = /\u0000|\uFFFD/g;
  function _c(e) {
    return (typeof e == "string" ? e : "" + e).replace(hp, `
`).replace(fp, "");
  }
  function Ys(e, t, n) {
    if (t = _c(t), _c(e) !== t && n) throw Error(s(425));
  }
  function Js() {
  }
  var Ao = null, Po = null;
  function Ro(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Lo = typeof setTimeout == "function" ? setTimeout : void 0, mp = typeof clearTimeout == "function" ? clearTimeout : void 0, Ac = typeof Promise == "function" ? Promise : void 0, pp = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ac < "u" ? function(e) {
    return Ac.resolve(null).then(e).catch(vp);
  } : Lo;
  function vp(e) {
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
          e.removeChild(u), Or(t);
          return;
        }
        a--;
      } else n !== "$" && n !== "$?" && n !== "$!" || a++;
      n = u;
    } while (n);
    Or(t);
  }
  function Xn(e) {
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
  function Pc(e) {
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
  var Ji = Math.random().toString(36).slice(2), wn = "__reactFiber$" + Ji, Wr = "__reactProps$" + Ji, _n = "__reactContainer$" + Ji, $o = "__reactEvents$" + Ji, kp = "__reactListeners$" + Ji, yp = "__reactHandles$" + Ji;
  function xi(e) {
    var t = e[wn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[wn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Pc(e); e !== null; ) {
          if (n = e[wn]) return n;
          e = Pc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Gr(e) {
    return e = e[wn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Xi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(s(33));
  }
  function Xs(e) {
    return e[Wr] || null;
  }
  var Io = [], Zi = -1;
  function Zn(e) {
    return { current: e };
  }
  function dt(e) {
    0 > Zi || (e.current = Io[Zi], Io[Zi] = null, Zi--);
  }
  function lt(e, t) {
    Zi++, Io[Zi] = e.current, e.current = t;
  }
  var qn = {}, Ft = Zn(qn), Gt = Zn(!1), ji = qn;
  function qi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return qn;
    var a = e.stateNode;
    if (a && a.__reactInternalMemoizedUnmaskedChildContext === t) return a.__reactInternalMemoizedMaskedChildContext;
    var u = {}, h;
    for (h in n) u[h] = t[h];
    return a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = u), u;
  }
  function Qt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Zs() {
    dt(Gt), dt(Ft);
  }
  function Rc(e, t, n) {
    if (Ft.current !== qn) throw Error(s(168));
    lt(Ft, t), lt(Gt, n);
  }
  function Lc(e, t, n) {
    var a = e.stateNode;
    if (t = t.childContextTypes, typeof a.getChildContext != "function") return n;
    a = a.getChildContext();
    for (var u in a) if (!(u in t)) throw Error(s(108, me(e) || "Unknown", u));
    return ee({}, n, a);
  }
  function qs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || qn, ji = Ft.current, lt(Ft, e), lt(Gt, Gt.current), !0;
  }
  function Oc(e, t, n) {
    var a = e.stateNode;
    if (!a) throw Error(s(169));
    n ? (e = Lc(e, t, ji), a.__reactInternalMemoizedMergedChildContext = e, dt(Gt), dt(Ft), lt(Ft, e)) : dt(Gt), lt(Gt, n);
  }
  var An = null, ea = !1, Fo = !1;
  function $c(e) {
    An === null ? An = [e] : An.push(e);
  }
  function gp(e) {
    ea = !0, $c(e);
  }
  function ei() {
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
        An = null, ea = !1;
      } catch (u) {
        throw An !== null && (An = An.slice(e + 1)), Rt(jn, ei), u;
      } finally {
        nt = t, Fo = !1;
      }
    }
    return null;
  }
  var er = [], tr = 0, ta = null, na = 0, on = [], ln = 0, wi = null, Pn = 1, Rn = "";
  function Si(e, t) {
    er[tr++] = na, er[tr++] = ta, ta = e, na = t;
  }
  function Ic(e, t, n) {
    on[ln++] = Pn, on[ln++] = Rn, on[ln++] = wi, wi = e;
    var a = Pn;
    e = Rn;
    var u = 32 - jt(a) - 1;
    a &= ~(1 << u), n += 1;
    var h = 32 - jt(t) + u;
    if (30 < h) {
      var p = u - u % 5;
      h = (a & (1 << p) - 1).toString(32), a >>= p, u -= p, Pn = 1 << 32 - jt(t) + u | n << u | a, Rn = h + e;
    } else Pn = 1 << h | n << u | a, Rn = e;
  }
  function Do(e) {
    e.return !== null && (Si(e, 1), Ic(e, 1, 0));
  }
  function Bo(e) {
    for (; e === ta; ) ta = er[--tr], er[tr] = null, na = er[--tr], er[tr] = null;
    for (; e === wi; ) wi = on[--ln], on[ln] = null, Rn = on[--ln], on[ln] = null, Pn = on[--ln], on[ln] = null;
  }
  var en = null, tn = null, ht = !1, vn = null;
  function Fc(e, t) {
    var n = hn(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Dc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, en = e, tn = Xn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, en = e, tn = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = wi !== null ? { id: Pn, overflow: Rn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = hn(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, en = e, tn = null, !0) : !1;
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
        if (!Dc(e, t)) {
          if (zo(e)) throw Error(s(418));
          t = Xn(n.nextSibling);
          var a = en;
          t && Dc(e, t) ? Fc(a, n) : (e.flags = e.flags & -4097 | 2, ht = !1, en = e);
        }
      } else {
        if (zo(e)) throw Error(s(418));
        e.flags = e.flags & -4097 | 2, ht = !1, en = e;
      }
    }
  }
  function Bc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    en = e;
  }
  function ia(e) {
    if (e !== en) return !1;
    if (!ht) return Bc(e), ht = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ro(e.type, e.memoizedProps)), t && (t = tn)) {
      if (zo(e)) throw zc(), Error(s(418));
      for (; t; ) Fc(e, t), t = Xn(t.nextSibling);
    }
    if (Bc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                tn = Xn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        tn = null;
      }
    } else tn = en ? Xn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function zc() {
    for (var e = tn; e; ) e = Xn(e.nextSibling);
  }
  function nr() {
    tn = en = null, ht = !1;
  }
  function Ko(e) {
    vn === null ? vn = [e] : vn.push(e);
  }
  var xp = z.ReactCurrentBatchConfig;
  function Qr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(s(309));
          var a = n.stateNode;
        }
        if (!a) throw Error(s(147, e));
        var u = a, h = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === h ? t.ref : (t = function(p) {
          var j = u.refs;
          p === null ? delete j[h] : j[h] = p;
        }, t._stringRef = h, t);
      }
      if (typeof e != "string") throw Error(s(284));
      if (!n._owner) throw Error(s(290, e));
    }
    return e;
  }
  function ra(e, t) {
    throw e = Object.prototype.toString.call(t), Error(s(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Vc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Kc(e) {
    function t(L, b) {
      if (e) {
        var $ = L.deletions;
        $ === null ? (L.deletions = [b], L.flags |= 16) : $.push(b);
      }
    }
    function n(L, b) {
      if (!e) return null;
      for (; b !== null; ) t(L, b), b = b.sibling;
      return null;
    }
    function a(L, b) {
      for (L = /* @__PURE__ */ new Map(); b !== null; ) b.key !== null ? L.set(b.key, b) : L.set(b.index, b), b = b.sibling;
      return L;
    }
    function u(L, b) {
      return L = li(L, b), L.index = 0, L.sibling = null, L;
    }
    function h(L, b, $) {
      return L.index = $, e ? ($ = L.alternate, $ !== null ? ($ = $.index, $ < b ? (L.flags |= 2, b) : $) : (L.flags |= 2, b)) : (L.flags |= 1048576, b);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function j(L, b, $, ne) {
      return b === null || b.tag !== 6 ? (b = Ll($, L.mode, ne), b.return = L, b) : (b = u(b, $), b.return = L, b);
    }
    function C(L, b, $, ne) {
      var Ce = $.type;
      return Ce === D ? X(L, b, $.props.children, ne, $.key) : b !== null && (b.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === le && Vc(Ce) === b.type) ? (ne = u(b, $.props), ne.ref = Qr(L, b, $), ne.return = L, ne) : (ne = Ma($.type, $.key, $.props, null, L.mode, ne), ne.ref = Qr(L, b, $), ne.return = L, ne);
    }
    function B(L, b, $, ne) {
      return b === null || b.tag !== 4 || b.stateNode.containerInfo !== $.containerInfo || b.stateNode.implementation !== $.implementation ? (b = Ol($, L.mode, ne), b.return = L, b) : (b = u(b, $.children || []), b.return = L, b);
    }
    function X(L, b, $, ne, Ce) {
      return b === null || b.tag !== 7 ? (b = Ai($, L.mode, ne, Ce), b.return = L, b) : (b = u(b, $), b.return = L, b);
    }
    function q(L, b, $) {
      if (typeof b == "string" && b !== "" || typeof b == "number") return b = Ll("" + b, L.mode, $), b.return = L, b;
      if (typeof b == "object" && b !== null) {
        switch (b.$$typeof) {
          case V:
            return $ = Ma(b.type, b.key, b.props, null, L.mode, $), $.ref = Qr(L, null, b), $.return = L, $;
          case Y:
            return b = Ol(b, L.mode, $), b.return = L, b;
          case le:
            var ne = b._init;
            return q(L, ne(b._payload), $);
        }
        if ($e(b) || ue(b)) return b = Ai(b, L.mode, $, null), b.return = L, b;
        ra(L, b);
      }
      return null;
    }
    function J(L, b, $, ne) {
      var Ce = b !== null ? b.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return Ce !== null ? null : j(L, b, "" + $, ne);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case V:
            return $.key === Ce ? C(L, b, $, ne) : null;
          case Y:
            return $.key === Ce ? B(L, b, $, ne) : null;
          case le:
            return Ce = $._init, J(
              L,
              b,
              Ce($._payload),
              ne
            );
        }
        if ($e($) || ue($)) return Ce !== null ? null : X(L, b, $, ne, null);
        ra(L, $);
      }
      return null;
    }
    function ve(L, b, $, ne, Ce) {
      if (typeof ne == "string" && ne !== "" || typeof ne == "number") return L = L.get($) || null, j(b, L, "" + ne, Ce);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case V:
            return L = L.get(ne.key === null ? $ : ne.key) || null, C(b, L, ne, Ce);
          case Y:
            return L = L.get(ne.key === null ? $ : ne.key) || null, B(b, L, ne, Ce);
          case le:
            var Ae = ne._init;
            return ve(L, b, $, Ae(ne._payload), Ce);
        }
        if ($e(ne) || ue(ne)) return L = L.get($) || null, X(b, L, ne, Ce, null);
        ra(b, ne);
      }
      return null;
    }
    function we(L, b, $, ne) {
      for (var Ce = null, Ae = null, Pe = b, Oe = b = 0, bt = null; Pe !== null && Oe < $.length; Oe++) {
        Pe.index > Oe ? (bt = Pe, Pe = null) : bt = Pe.sibling;
        var qe = J(L, Pe, $[Oe], ne);
        if (qe === null) {
          Pe === null && (Pe = bt);
          break;
        }
        e && Pe && qe.alternate === null && t(L, Pe), b = h(qe, b, Oe), Ae === null ? Ce = qe : Ae.sibling = qe, Ae = qe, Pe = bt;
      }
      if (Oe === $.length) return n(L, Pe), ht && Si(L, Oe), Ce;
      if (Pe === null) {
        for (; Oe < $.length; Oe++) Pe = q(L, $[Oe], ne), Pe !== null && (b = h(Pe, b, Oe), Ae === null ? Ce = Pe : Ae.sibling = Pe, Ae = Pe);
        return ht && Si(L, Oe), Ce;
      }
      for (Pe = a(L, Pe); Oe < $.length; Oe++) bt = ve(Pe, L, Oe, $[Oe], ne), bt !== null && (e && bt.alternate !== null && Pe.delete(bt.key === null ? Oe : bt.key), b = h(bt, b, Oe), Ae === null ? Ce = bt : Ae.sibling = bt, Ae = bt);
      return e && Pe.forEach(function(ui) {
        return t(L, ui);
      }), ht && Si(L, Oe), Ce;
    }
    function Ne(L, b, $, ne) {
      var Ce = ue($);
      if (typeof Ce != "function") throw Error(s(150));
      if ($ = Ce.call($), $ == null) throw Error(s(151));
      for (var Ae = Ce = null, Pe = b, Oe = b = 0, bt = null, qe = $.next(); Pe !== null && !qe.done; Oe++, qe = $.next()) {
        Pe.index > Oe ? (bt = Pe, Pe = null) : bt = Pe.sibling;
        var ui = J(L, Pe, qe.value, ne);
        if (ui === null) {
          Pe === null && (Pe = bt);
          break;
        }
        e && Pe && ui.alternate === null && t(L, Pe), b = h(ui, b, Oe), Ae === null ? Ce = ui : Ae.sibling = ui, Ae = ui, Pe = bt;
      }
      if (qe.done) return n(
        L,
        Pe
      ), ht && Si(L, Oe), Ce;
      if (Pe === null) {
        for (; !qe.done; Oe++, qe = $.next()) qe = q(L, qe.value, ne), qe !== null && (b = h(qe, b, Oe), Ae === null ? Ce = qe : Ae.sibling = qe, Ae = qe);
        return ht && Si(L, Oe), Ce;
      }
      for (Pe = a(L, Pe); !qe.done; Oe++, qe = $.next()) qe = ve(Pe, L, Oe, qe.value, ne), qe !== null && (e && qe.alternate !== null && Pe.delete(qe.key === null ? Oe : qe.key), b = h(qe, b, Oe), Ae === null ? Ce = qe : Ae.sibling = qe, Ae = qe);
      return e && Pe.forEach(function(qp) {
        return t(L, qp);
      }), ht && Si(L, Oe), Ce;
    }
    function gt(L, b, $, ne) {
      if (typeof $ == "object" && $ !== null && $.type === D && $.key === null && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case V:
            e: {
              for (var Ce = $.key, Ae = b; Ae !== null; ) {
                if (Ae.key === Ce) {
                  if (Ce = $.type, Ce === D) {
                    if (Ae.tag === 7) {
                      n(L, Ae.sibling), b = u(Ae, $.props.children), b.return = L, L = b;
                      break e;
                    }
                  } else if (Ae.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === le && Vc(Ce) === Ae.type) {
                    n(L, Ae.sibling), b = u(Ae, $.props), b.ref = Qr(L, Ae, $), b.return = L, L = b;
                    break e;
                  }
                  n(L, Ae);
                  break;
                } else t(L, Ae);
                Ae = Ae.sibling;
              }
              $.type === D ? (b = Ai($.props.children, L.mode, ne, $.key), b.return = L, L = b) : (ne = Ma($.type, $.key, $.props, null, L.mode, ne), ne.ref = Qr(L, b, $), ne.return = L, L = ne);
            }
            return p(L);
          case Y:
            e: {
              for (Ae = $.key; b !== null; ) {
                if (b.key === Ae) if (b.tag === 4 && b.stateNode.containerInfo === $.containerInfo && b.stateNode.implementation === $.implementation) {
                  n(L, b.sibling), b = u(b, $.children || []), b.return = L, L = b;
                  break e;
                } else {
                  n(L, b);
                  break;
                }
                else t(L, b);
                b = b.sibling;
              }
              b = Ol($, L.mode, ne), b.return = L, L = b;
            }
            return p(L);
          case le:
            return Ae = $._init, gt(L, b, Ae($._payload), ne);
        }
        if ($e($)) return we(L, b, $, ne);
        if (ue($)) return Ne(L, b, $, ne);
        ra(L, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" ? ($ = "" + $, b !== null && b.tag === 6 ? (n(L, b.sibling), b = u(b, $), b.return = L, L = b) : (n(L, b), b = Ll($, L.mode, ne), b.return = L, L = b), p(L)) : n(L, b);
    }
    return gt;
  }
  var ir = Kc(!0), Uc = Kc(!1), sa = Zn(null), aa = null, rr = null, Uo = null;
  function Ho() {
    Uo = rr = aa = null;
  }
  function Wo(e) {
    var t = sa.current;
    dt(sa), e._currentValue = t;
  }
  function Go(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function sr(e, t) {
    aa = e, Uo = rr = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Yt = !0), e.firstContext = null);
  }
  function un(e) {
    var t = e._currentValue;
    if (Uo !== e) if (e = { context: e, memoizedValue: t, next: null }, rr === null) {
      if (aa === null) throw Error(s(308));
      rr = e, aa.dependencies = { lanes: 0, firstContext: e };
    } else rr = rr.next = e;
    return t;
  }
  var Ei = null;
  function Qo(e) {
    Ei === null ? Ei = [e] : Ei.push(e);
  }
  function Hc(e, t, n, a) {
    var u = t.interleaved;
    return u === null ? (n.next = n, Qo(t)) : (n.next = u.next, u.next = n), t.interleaved = n, Ln(e, a);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ti = !1;
  function Yo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Wc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ni(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Xe & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, Ln(e, n);
    }
    return u = a.interleaved, u === null ? (t.next = t, Qo(a)) : (t.next = u.next, u.next = t), a.interleaved = t, Ln(e, n);
  }
  function oa(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, lo(e, n);
    }
  }
  function Gc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var u = null, h = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          h === null ? u = h = p : h = h.next = p, n = n.next;
        } while (n !== null);
        h === null ? u = h = t : h = h.next = t;
      } else u = h = t;
      n = { baseState: a.baseState, firstBaseUpdate: u, lastBaseUpdate: h, shared: a.shared, effects: a.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function la(e, t, n, a) {
    var u = e.updateQueue;
    ti = !1;
    var h = u.firstBaseUpdate, p = u.lastBaseUpdate, j = u.shared.pending;
    if (j !== null) {
      u.shared.pending = null;
      var C = j, B = C.next;
      C.next = null, p === null ? h = B : p.next = B, p = C;
      var X = e.alternate;
      X !== null && (X = X.updateQueue, j = X.lastBaseUpdate, j !== p && (j === null ? X.firstBaseUpdate = B : j.next = B, X.lastBaseUpdate = C));
    }
    if (h !== null) {
      var q = u.baseState;
      p = 0, X = B = C = null, j = h;
      do {
        var J = j.lane, ve = j.eventTime;
        if ((a & J) === J) {
          X !== null && (X = X.next = {
            eventTime: ve,
            lane: 0,
            tag: j.tag,
            payload: j.payload,
            callback: j.callback,
            next: null
          });
          e: {
            var we = e, Ne = j;
            switch (J = t, ve = n, Ne.tag) {
              case 1:
                if (we = Ne.payload, typeof we == "function") {
                  q = we.call(ve, q, J);
                  break e;
                }
                q = we;
                break e;
              case 3:
                we.flags = we.flags & -65537 | 128;
              case 0:
                if (we = Ne.payload, J = typeof we == "function" ? we.call(ve, q, J) : we, J == null) break e;
                q = ee({}, q, J);
                break e;
              case 2:
                ti = !0;
            }
          }
          j.callback !== null && j.lane !== 0 && (e.flags |= 64, J = u.effects, J === null ? u.effects = [j] : J.push(j));
        } else ve = { eventTime: ve, lane: J, tag: j.tag, payload: j.payload, callback: j.callback, next: null }, X === null ? (B = X = ve, C = q) : X = X.next = ve, p |= J;
        if (j = j.next, j === null) {
          if (j = u.shared.pending, j === null) break;
          J = j, j = J.next, J.next = null, u.lastBaseUpdate = J, u.shared.pending = null;
        }
      } while (!0);
      if (X === null && (C = q), u.baseState = C, u.firstBaseUpdate = B, u.lastBaseUpdate = X, t = u.shared.interleaved, t !== null) {
        u = t;
        do
          p |= u.lane, u = u.next;
        while (u !== t);
      } else h === null && (u.shared.lanes = 0);
      Ti |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function Qc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var a = e[t], u = a.callback;
      if (u !== null) {
        if (a.callback = null, a = n, typeof u != "function") throw Error(s(191, u));
        u.call(a);
      }
    }
  }
  var Yr = {}, Sn = Zn(Yr), Jr = Zn(Yr), Xr = Zn(Yr);
  function Ni(e) {
    if (e === Yr) throw Error(s(174));
    return e;
  }
  function Jo(e, t) {
    switch (lt(Xr, t), lt(Jr, e), lt(Sn, Yr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ze(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ze(t, e);
    }
    dt(Sn), lt(Sn, t);
  }
  function ar() {
    dt(Sn), dt(Jr), dt(Xr);
  }
  function Yc(e) {
    Ni(Xr.current);
    var t = Ni(Sn.current), n = ze(t, e.type);
    t !== n && (lt(Jr, e), lt(Sn, n));
  }
  function Xo(e) {
    Jr.current === e && (dt(Sn), dt(Jr));
  }
  var pt = Zn(0);
  function ua(e) {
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
  var ca = z.ReactCurrentDispatcher, el = z.ReactCurrentBatchConfig, Ci = 0, vt = null, Et = null, Tt = null, da = !1, Zr = !1, qr = 0, jp = 0;
  function Dt() {
    throw Error(s(321));
  }
  function tl(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!pn(e[n], t[n])) return !1;
    return !0;
  }
  function nl(e, t, n, a, u, h) {
    if (Ci = h, vt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ca.current = e === null || e.memoizedState === null ? Np : Cp, e = n(a, u), Zr) {
      h = 0;
      do {
        if (Zr = !1, qr = 0, 25 <= h) throw Error(s(301));
        h += 1, Tt = Et = null, t.updateQueue = null, ca.current = Tp, e = n(a, u);
      } while (Zr);
    }
    if (ca.current = ma, t = Et !== null && Et.next !== null, Ci = 0, Tt = Et = vt = null, da = !1, t) throw Error(s(300));
    return e;
  }
  function il() {
    var e = qr !== 0;
    return qr = 0, e;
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
      if (e === null) throw Error(s(310));
      Et = e, e = { memoizedState: Et.memoizedState, baseState: Et.baseState, baseQueue: Et.baseQueue, queue: Et.queue, next: null }, Tt === null ? vt.memoizedState = Tt = e : Tt = Tt.next = e;
    }
    return Tt;
  }
  function es(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function rl(e) {
    var t = cn(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var a = Et, u = a.baseQueue, h = n.pending;
    if (h !== null) {
      if (u !== null) {
        var p = u.next;
        u.next = h.next, h.next = p;
      }
      a.baseQueue = u = h, n.pending = null;
    }
    if (u !== null) {
      h = u.next, a = a.baseState;
      var j = p = null, C = null, B = h;
      do {
        var X = B.lane;
        if ((Ci & X) === X) C !== null && (C = C.next = { lane: 0, action: B.action, hasEagerState: B.hasEagerState, eagerState: B.eagerState, next: null }), a = B.hasEagerState ? B.eagerState : e(a, B.action);
        else {
          var q = {
            lane: X,
            action: B.action,
            hasEagerState: B.hasEagerState,
            eagerState: B.eagerState,
            next: null
          };
          C === null ? (j = C = q, p = a) : C = C.next = q, vt.lanes |= X, Ti |= X;
        }
        B = B.next;
      } while (B !== null && B !== h);
      C === null ? p = a : C.next = j, pn(a, t.memoizedState) || (Yt = !0), t.memoizedState = a, t.baseState = p, t.baseQueue = C, n.lastRenderedState = a;
    }
    if (e = n.interleaved, e !== null) {
      u = e;
      do
        h = u.lane, vt.lanes |= h, Ti |= h, u = u.next;
      while (u !== e);
    } else u === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function sl(e) {
    var t = cn(), n = t.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, u = n.pending, h = t.memoizedState;
    if (u !== null) {
      n.pending = null;
      var p = u = u.next;
      do
        h = e(h, p.action), p = p.next;
      while (p !== u);
      pn(h, t.memoizedState) || (Yt = !0), t.memoizedState = h, t.baseQueue === null && (t.baseState = h), n.lastRenderedState = h;
    }
    return [h, a];
  }
  function Jc() {
  }
  function Xc(e, t) {
    var n = vt, a = cn(), u = t(), h = !pn(a.memoizedState, u);
    if (h && (a.memoizedState = u, Yt = !0), a = a.queue, al(ed.bind(null, n, a, e), [e]), a.getSnapshot !== t || h || Tt !== null && Tt.memoizedState.tag & 1) {
      if (n.flags |= 2048, ts(9, qc.bind(null, n, a, u, t), void 0, null), Mt === null) throw Error(s(349));
      (Ci & 30) !== 0 || Zc(n, t, u);
    }
    return u;
  }
  function Zc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = vt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, vt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function qc(e, t, n, a) {
    t.value = n, t.getSnapshot = a, td(t) && nd(e);
  }
  function ed(e, t, n) {
    return n(function() {
      td(t) && nd(e);
    });
  }
  function td(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !pn(e, n);
    } catch {
      return !0;
    }
  }
  function nd(e) {
    var t = Ln(e, 1);
    t !== null && xn(t, e, 1, -1);
  }
  function id(e) {
    var t = En();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: es, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ep.bind(null, vt, e), [t.memoizedState, e];
  }
  function ts(e, t, n, a) {
    return e = { tag: e, create: t, destroy: n, deps: a, next: null }, t = vt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, vt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e)), e;
  }
  function rd() {
    return cn().memoizedState;
  }
  function ha(e, t, n, a) {
    var u = En();
    vt.flags |= e, u.memoizedState = ts(1 | t, n, void 0, a === void 0 ? null : a);
  }
  function fa(e, t, n, a) {
    var u = cn();
    a = a === void 0 ? null : a;
    var h = void 0;
    if (Et !== null) {
      var p = Et.memoizedState;
      if (h = p.destroy, a !== null && tl(a, p.deps)) {
        u.memoizedState = ts(t, n, h, a);
        return;
      }
    }
    vt.flags |= e, u.memoizedState = ts(1 | t, n, h, a);
  }
  function sd(e, t) {
    return ha(8390656, 8, e, t);
  }
  function al(e, t) {
    return fa(2048, 8, e, t);
  }
  function ad(e, t) {
    return fa(4, 2, e, t);
  }
  function od(e, t) {
    return fa(4, 4, e, t);
  }
  function ld(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ud(e, t, n) {
    return n = n != null ? n.concat([e]) : null, fa(4, 4, ld.bind(null, t, e), n);
  }
  function ol() {
  }
  function cd(e, t) {
    var n = cn();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return a !== null && t !== null && tl(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function dd(e, t) {
    var n = cn();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return a !== null && t !== null && tl(t, a[1]) ? a[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function hd(e, t, n) {
    return (Ci & 21) === 0 ? (e.baseState && (e.baseState = !1, Yt = !0), e.memoizedState = n) : (pn(n, t) || (n = Vu(), vt.lanes |= n, Ti |= n, e.baseState = !0), t);
  }
  function wp(e, t) {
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
  function fd() {
    return cn().memoizedState;
  }
  function Sp(e, t, n) {
    var a = ai(e);
    if (n = { lane: a, action: n, hasEagerState: !1, eagerState: null, next: null }, md(e)) pd(t, n);
    else if (n = Hc(e, t, n, a), n !== null) {
      var u = Ut();
      xn(n, e, a, u), vd(n, t, a);
    }
  }
  function Ep(e, t, n) {
    var a = ai(e), u = { lane: a, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (md(e)) pd(t, u);
    else {
      var h = e.alternate;
      if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer, h !== null)) try {
        var p = t.lastRenderedState, j = h(p, n);
        if (u.hasEagerState = !0, u.eagerState = j, pn(j, p)) {
          var C = t.interleaved;
          C === null ? (u.next = u, Qo(t)) : (u.next = C.next, C.next = u), t.interleaved = u;
          return;
        }
      } catch {
      }
      n = Hc(e, t, u, a), n !== null && (u = Ut(), xn(n, e, a, u), vd(n, t, a));
    }
  }
  function md(e) {
    var t = e.alternate;
    return e === vt || t !== null && t === vt;
  }
  function pd(e, t) {
    Zr = da = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function vd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, lo(e, n);
    }
  }
  var ma = { readContext: un, useCallback: Dt, useContext: Dt, useEffect: Dt, useImperativeHandle: Dt, useInsertionEffect: Dt, useLayoutEffect: Dt, useMemo: Dt, useReducer: Dt, useRef: Dt, useState: Dt, useDebugValue: Dt, useDeferredValue: Dt, useTransition: Dt, useMutableSource: Dt, useSyncExternalStore: Dt, useId: Dt, unstable_isNewReconciler: !1 }, Np = { readContext: un, useCallback: function(e, t) {
    return En().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: un, useEffect: sd, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ha(
      4194308,
      4,
      ld.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ha(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ha(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = En();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var a = En();
    return t = n !== void 0 ? n(t) : t, a.memoizedState = a.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, a.queue = e, e = e.dispatch = Sp.bind(null, vt, e), [a.memoizedState, e];
  }, useRef: function(e) {
    var t = En();
    return e = { current: e }, t.memoizedState = e;
  }, useState: id, useDebugValue: ol, useDeferredValue: function(e) {
    return En().memoizedState = e;
  }, useTransition: function() {
    var e = id(!1), t = e[0];
    return e = wp.bind(null, e[1]), En().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var a = vt, u = En();
    if (ht) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else {
      if (n = t(), Mt === null) throw Error(s(349));
      (Ci & 30) !== 0 || Zc(a, t, n);
    }
    u.memoizedState = n;
    var h = { value: n, getSnapshot: t };
    return u.queue = h, sd(ed.bind(
      null,
      a,
      h,
      e
    ), [e]), a.flags |= 2048, ts(9, qc.bind(null, a, h, n, t), void 0, null), n;
  }, useId: function() {
    var e = En(), t = Mt.identifierPrefix;
    if (ht) {
      var n = Rn, a = Pn;
      n = (a & ~(1 << 32 - jt(a) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = qr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = jp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Cp = {
    readContext: un,
    useCallback: cd,
    useContext: un,
    useEffect: al,
    useImperativeHandle: ud,
    useInsertionEffect: ad,
    useLayoutEffect: od,
    useMemo: dd,
    useReducer: rl,
    useRef: rd,
    useState: function() {
      return rl(es);
    },
    useDebugValue: ol,
    useDeferredValue: function(e) {
      var t = cn();
      return hd(t, Et.memoizedState, e);
    },
    useTransition: function() {
      var e = rl(es)[0], t = cn().memoizedState;
      return [e, t];
    },
    useMutableSource: Jc,
    useSyncExternalStore: Xc,
    useId: fd,
    unstable_isNewReconciler: !1
  }, Tp = { readContext: un, useCallback: cd, useContext: un, useEffect: al, useImperativeHandle: ud, useInsertionEffect: ad, useLayoutEffect: od, useMemo: dd, useReducer: sl, useRef: rd, useState: function() {
    return sl(es);
  }, useDebugValue: ol, useDeferredValue: function(e) {
    var t = cn();
    return Et === null ? t.memoizedState = e : hd(t, Et.memoizedState, e);
  }, useTransition: function() {
    var e = sl(es)[0], t = cn().memoizedState;
    return [e, t];
  }, useMutableSource: Jc, useSyncExternalStore: Xc, useId: fd, unstable_isNewReconciler: !1 };
  function kn(e, t) {
    if (e && e.defaultProps) {
      t = ee({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function ll(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : ee({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var pa = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var a = Ut(), u = ai(e), h = On(a, u);
    h.payload = t, n != null && (h.callback = n), t = ni(e, h, u), t !== null && (xn(t, e, u, a), oa(t, e, u));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var a = Ut(), u = ai(e), h = On(a, u);
    h.tag = 1, h.payload = t, n != null && (h.callback = n), t = ni(e, h, u), t !== null && (xn(t, e, u, a), oa(t, e, u));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ut(), a = ai(e), u = On(n, a);
    u.tag = 2, t != null && (u.callback = t), t = ni(e, u, a), t !== null && (xn(t, e, a, n), oa(t, e, a));
  } };
  function kd(e, t, n, a, u, h, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, h, p) : t.prototype && t.prototype.isPureReactComponent ? !zr(n, a) || !zr(u, h) : !0;
  }
  function yd(e, t, n) {
    var a = !1, u = qn, h = t.contextType;
    return typeof h == "object" && h !== null ? h = un(h) : (u = Qt(t) ? ji : Ft.current, a = t.contextTypes, h = (a = a != null) ? qi(e, u) : qn), t = new t(n, h), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = pa, e.stateNode = t, t._reactInternals = e, a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = u, e.__reactInternalMemoizedMaskedChildContext = h), t;
  }
  function gd(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && pa.enqueueReplaceState(t, t.state, null);
  }
  function ul(e, t, n, a) {
    var u = e.stateNode;
    u.props = n, u.state = e.memoizedState, u.refs = {}, Yo(e);
    var h = t.contextType;
    typeof h == "object" && h !== null ? u.context = un(h) : (h = Qt(t) ? ji : Ft.current, u.context = qi(e, h)), u.state = e.memoizedState, h = t.getDerivedStateFromProps, typeof h == "function" && (ll(e, t, h, n), u.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (t = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), t !== u.state && pa.enqueueReplaceState(u, u.state, null), la(e, n, u, a), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function or(e, t) {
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
  var Mp = typeof WeakMap == "function" ? WeakMap : Map;
  function xd(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var a = t.value;
    return n.callback = function() {
      wa || (wa = !0, Cl = a), dl(e, t);
    }, n;
  }
  function jd(e, t, n) {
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
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function wd(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Mp();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(n) || (u.add(n), e = Vp.bind(null, e, t, n), t.then(e, e));
  }
  function Sd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Ed(e, t, n, a, u) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ni(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = u, e);
  }
  var bp = z.ReactCurrentOwner, Yt = !1;
  function Kt(e, t, n, a) {
    t.child = e === null ? Uc(t, null, n, a) : ir(t, e.child, n, a);
  }
  function Nd(e, t, n, a, u) {
    n = n.render;
    var h = t.ref;
    return sr(t, u), a = nl(e, t, n, a, h, u), n = il(), e !== null && !Yt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, $n(e, t, u)) : (ht && n && Do(t), t.flags |= 1, Kt(e, t, a, u), t.child);
  }
  function Cd(e, t, n, a, u) {
    if (e === null) {
      var h = n.type;
      return typeof h == "function" && !Rl(h) && h.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = h, Td(e, t, h, a, u)) : (e = Ma(n.type, null, a, t, t.mode, u), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (h = e.child, (e.lanes & u) === 0) {
      var p = h.memoizedProps;
      if (n = n.compare, n = n !== null ? n : zr, n(p, a) && e.ref === t.ref) return $n(e, t, u);
    }
    return t.flags |= 1, e = li(h, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Td(e, t, n, a, u) {
    if (e !== null) {
      var h = e.memoizedProps;
      if (zr(h, a) && e.ref === t.ref) if (Yt = !1, t.pendingProps = a = h, (e.lanes & u) !== 0) (e.flags & 131072) !== 0 && (Yt = !0);
      else return t.lanes = e.lanes, $n(e, t, u);
    }
    return hl(e, t, n, a, u);
  }
  function Md(e, t, n) {
    var a = t.pendingProps, u = a.children, h = e !== null ? e.memoizedState : null;
    if (a.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, lt(ur, nn), nn |= n;
    else {
      if ((n & 1073741824) === 0) return e = h !== null ? h.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, lt(ur, nn), nn |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, a = h !== null ? h.baseLanes : n, lt(ur, nn), nn |= a;
    }
    else h !== null ? (a = h.baseLanes | n, t.memoizedState = null) : a = n, lt(ur, nn), nn |= a;
    return Kt(e, t, u, n), t.child;
  }
  function bd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function hl(e, t, n, a, u) {
    var h = Qt(n) ? ji : Ft.current;
    return h = qi(t, h), sr(t, u), n = nl(e, t, n, a, h, u), a = il(), e !== null && !Yt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~u, $n(e, t, u)) : (ht && a && Do(t), t.flags |= 1, Kt(e, t, n, u), t.child);
  }
  function _d(e, t, n, a, u) {
    if (Qt(n)) {
      var h = !0;
      qs(t);
    } else h = !1;
    if (sr(t, u), t.stateNode === null) ka(e, t), yd(t, n, a), ul(t, n, a, u), a = !0;
    else if (e === null) {
      var p = t.stateNode, j = t.memoizedProps;
      p.props = j;
      var C = p.context, B = n.contextType;
      typeof B == "object" && B !== null ? B = un(B) : (B = Qt(n) ? ji : Ft.current, B = qi(t, B));
      var X = n.getDerivedStateFromProps, q = typeof X == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (j !== a || C !== B) && gd(t, p, a, B), ti = !1;
      var J = t.memoizedState;
      p.state = J, la(t, a, p, u), C = t.memoizedState, j !== a || J !== C || Gt.current || ti ? (typeof X == "function" && (ll(t, n, X, a), C = t.memoizedState), (j = ti || kd(t, n, j, a, J, C, B)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = C), p.props = a, p.state = C, p.context = B, a = j) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      p = t.stateNode, Wc(e, t), j = t.memoizedProps, B = t.type === t.elementType ? j : kn(t.type, j), p.props = B, q = t.pendingProps, J = p.context, C = n.contextType, typeof C == "object" && C !== null ? C = un(C) : (C = Qt(n) ? ji : Ft.current, C = qi(t, C));
      var ve = n.getDerivedStateFromProps;
      (X = typeof ve == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (j !== q || J !== C) && gd(t, p, a, C), ti = !1, J = t.memoizedState, p.state = J, la(t, a, p, u);
      var we = t.memoizedState;
      j !== q || J !== we || Gt.current || ti ? (typeof ve == "function" && (ll(t, n, ve, a), we = t.memoizedState), (B = ti || kd(t, n, B, a, J, we, C) || !1) ? (X || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(a, we, C), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(a, we, C)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || j === e.memoizedProps && J === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || j === e.memoizedProps && J === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = we), p.props = a, p.state = we, p.context = C, a = B) : (typeof p.componentDidUpdate != "function" || j === e.memoizedProps && J === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || j === e.memoizedProps && J === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return fl(e, t, n, a, h, u);
  }
  function fl(e, t, n, a, u, h) {
    bd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!a && !p) return u && Oc(t, n, !1), $n(e, t, h);
    a = t.stateNode, bp.current = t;
    var j = p && typeof n.getDerivedStateFromError != "function" ? null : a.render();
    return t.flags |= 1, e !== null && p ? (t.child = ir(t, e.child, null, h), t.child = ir(t, null, j, h)) : Kt(e, t, j, h), t.memoizedState = a.state, u && Oc(t, n, !0), t.child;
  }
  function Ad(e) {
    var t = e.stateNode;
    t.pendingContext ? Rc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Rc(e, t.context, !1), Jo(e, t.containerInfo);
  }
  function Pd(e, t, n, a, u) {
    return nr(), Ko(u), t.flags |= 256, Kt(e, t, n, a), t.child;
  }
  var ml = { dehydrated: null, treeContext: null, retryLane: 0 };
  function pl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Rd(e, t, n) {
    var a = t.pendingProps, u = pt.current, h = !1, p = (t.flags & 128) !== 0, j;
    if ((j = p) || (j = e !== null && e.memoizedState === null ? !1 : (u & 2) !== 0), j ? (h = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (u |= 1), lt(pt, u & 1), e === null)
      return Vo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = a.children, e = a.fallback, h ? (a = t.mode, h = t.child, p = { mode: "hidden", children: p }, (a & 1) === 0 && h !== null ? (h.childLanes = 0, h.pendingProps = p) : h = ba(p, a, 0, null), e = Ai(e, a, n, null), h.return = t, e.return = t, h.sibling = e, t.child = h, t.child.memoizedState = pl(n), t.memoizedState = ml, e) : vl(t, p));
    if (u = e.memoizedState, u !== null && (j = u.dehydrated, j !== null)) return _p(e, t, p, a, j, u, n);
    if (h) {
      h = a.fallback, p = t.mode, u = e.child, j = u.sibling;
      var C = { mode: "hidden", children: a.children };
      return (p & 1) === 0 && t.child !== u ? (a = t.child, a.childLanes = 0, a.pendingProps = C, t.deletions = null) : (a = li(u, C), a.subtreeFlags = u.subtreeFlags & 14680064), j !== null ? h = li(j, h) : (h = Ai(h, p, n, null), h.flags |= 2), h.return = t, a.return = t, a.sibling = h, t.child = a, a = h, h = t.child, p = e.child.memoizedState, p = p === null ? pl(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, h.memoizedState = p, h.childLanes = e.childLanes & ~n, t.memoizedState = ml, a;
    }
    return h = e.child, e = h.sibling, a = li(h, { mode: "visible", children: a.children }), (t.mode & 1) === 0 && (a.lanes = n), a.return = t, a.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = a, t.memoizedState = null, a;
  }
  function vl(e, t) {
    return t = ba({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function va(e, t, n, a) {
    return a !== null && Ko(a), ir(t, e.child, null, n), e = vl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function _p(e, t, n, a, u, h, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, a = cl(Error(s(422))), va(e, t, p, a)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (h = a.fallback, u = t.mode, a = ba({ mode: "visible", children: a.children }, u, 0, null), h = Ai(h, u, p, null), h.flags |= 2, a.return = t, h.return = t, a.sibling = h, t.child = a, (t.mode & 1) !== 0 && ir(t, e.child, null, p), t.child.memoizedState = pl(p), t.memoizedState = ml, h);
    if ((t.mode & 1) === 0) return va(e, t, p, null);
    if (u.data === "$!") {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var j = a.dgst;
      return a = j, h = Error(s(419)), a = cl(h, a, void 0), va(e, t, p, a);
    }
    if (j = (p & e.childLanes) !== 0, Yt || j) {
      if (a = Mt, a !== null) {
        switch (p & -p) {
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
        u = (u & (a.suspendedLanes | p)) !== 0 ? 0 : u, u !== 0 && u !== h.retryLane && (h.retryLane = u, Ln(e, u), xn(a, e, u, -1));
      }
      return Pl(), a = cl(Error(s(421))), va(e, t, p, a);
    }
    return u.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Kp.bind(null, e), u._reactRetry = t, null) : (e = h.treeContext, tn = Xn(u.nextSibling), en = t, ht = !0, vn = null, e !== null && (on[ln++] = Pn, on[ln++] = Rn, on[ln++] = wi, Pn = e.id, Rn = e.overflow, wi = t), t = vl(t, a.children), t.flags |= 4096, t);
  }
  function Ld(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Go(e.return, t, n);
  }
  function kl(e, t, n, a, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: a, tail: n, tailMode: u } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = a, h.tail = n, h.tailMode = u);
  }
  function Od(e, t, n) {
    var a = t.pendingProps, u = a.revealOrder, h = a.tail;
    if (Kt(e, t, a.children, n), a = pt.current, (a & 2) !== 0) a = a & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ld(e, n, t);
        else if (e.tag === 19) Ld(e, n, t);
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
        for (n = t.child, u = null; n !== null; ) e = n.alternate, e !== null && ua(e) === null && (u = n), n = n.sibling;
        n = u, n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null), kl(t, !1, u, n, h);
        break;
      case "backwards":
        for (n = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && ua(e) === null) {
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
  function ka(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ti |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, n = li(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = li(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Ap(e, t, n) {
    switch (t.tag) {
      case 3:
        Ad(t), nr();
        break;
      case 5:
        Yc(t);
        break;
      case 1:
        Qt(t.type) && qs(t);
        break;
      case 4:
        Jo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var a = t.type._context, u = t.memoizedProps.value;
        lt(sa, a._currentValue), a._currentValue = u;
        break;
      case 13:
        if (a = t.memoizedState, a !== null)
          return a.dehydrated !== null ? (lt(pt, pt.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Rd(e, t, n) : (lt(pt, pt.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        lt(pt, pt.current & 1);
        break;
      case 19:
        if (a = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (a) return Od(e, t, n);
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), lt(pt, pt.current), a) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Md(e, t, n);
    }
    return $n(e, t, n);
  }
  var $d, yl, Id, Fd;
  $d = function(e, t) {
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
  }, Id = function(e, t, n, a) {
    var u = e.memoizedProps;
    if (u !== a) {
      e = t.stateNode, Ni(Sn.current);
      var h = null;
      switch (n) {
        case "input":
          u = _e(e, u), a = _e(e, a), h = [];
          break;
        case "select":
          u = ee({}, u, { value: void 0 }), a = ee({}, a, { value: void 0 }), h = [];
          break;
        case "textarea":
          u = Ie(e, u), a = Ie(e, a), h = [];
          break;
        default:
          typeof u.onClick != "function" && typeof a.onClick == "function" && (e.onclick = Js);
      }
      he(n, a);
      var p;
      n = null;
      for (B in u) if (!a.hasOwnProperty(B) && u.hasOwnProperty(B) && u[B] != null) if (B === "style") {
        var j = u[B];
        for (p in j) j.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else B !== "dangerouslySetInnerHTML" && B !== "children" && B !== "suppressContentEditableWarning" && B !== "suppressHydrationWarning" && B !== "autoFocus" && (c.hasOwnProperty(B) ? h || (h = []) : (h = h || []).push(B, null));
      for (B in a) {
        var C = a[B];
        if (j = u?.[B], a.hasOwnProperty(B) && C !== j && (C != null || j != null)) if (B === "style") if (j) {
          for (p in j) !j.hasOwnProperty(p) || C && C.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in C) C.hasOwnProperty(p) && j[p] !== C[p] && (n || (n = {}), n[p] = C[p]);
        } else n || (h || (h = []), h.push(
          B,
          n
        )), n = C;
        else B === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, j = j ? j.__html : void 0, C != null && j !== C && (h = h || []).push(B, C)) : B === "children" ? typeof C != "string" && typeof C != "number" || (h = h || []).push(B, "" + C) : B !== "suppressContentEditableWarning" && B !== "suppressHydrationWarning" && (c.hasOwnProperty(B) ? (C != null && B === "onScroll" && ct("scroll", e), h || j === C || (h = [])) : (h = h || []).push(B, C));
      }
      n && (h = h || []).push("style", n);
      var B = h;
      (t.updateQueue = B) && (t.flags |= 4);
    }
  }, Fd = function(e, t, n, a) {
    n !== a && (t.flags |= 4);
  };
  function ns(e, t) {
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
  function Pp(e, t, n) {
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
        return Qt(t.type) && Zs(), Bt(t), null;
      case 3:
        return a = t.stateNode, ar(), dt(Gt), dt(Ft), qo(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (ia(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, vn !== null && (bl(vn), vn = null))), yl(e, t), Bt(t), null;
      case 5:
        Xo(t);
        var u = Ni(Xr.current);
        if (n = t.type, e !== null && t.stateNode != null) Id(e, t, n, a, u), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(s(166));
            return Bt(t), null;
          }
          if (e = Ni(Sn.current), ia(t)) {
            a = t.stateNode, n = t.type;
            var h = t.memoizedProps;
            switch (a[wn] = t, a[Wr] = h, e = (t.mode & 1) !== 0, n) {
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
                for (u = 0; u < Kr.length; u++) ct(Kr[u], a);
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
                se(a, h), ct("invalid", a);
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!h.multiple }, ct("invalid", a);
                break;
              case "textarea":
                Qe(a, h), ct("invalid", a);
            }
            he(n, h), u = null;
            for (var p in h) if (h.hasOwnProperty(p)) {
              var j = h[p];
              p === "children" ? typeof j == "string" ? a.textContent !== j && (h.suppressHydrationWarning !== !0 && Ys(a.textContent, j, e), u = ["children", j]) : typeof j == "number" && a.textContent !== "" + j && (h.suppressHydrationWarning !== !0 && Ys(
                a.textContent,
                j,
                e
              ), u = ["children", "" + j]) : c.hasOwnProperty(p) && j != null && p === "onScroll" && ct("scroll", a);
            }
            switch (n) {
              case "input":
                ce(a), be(a, h, !0);
                break;
              case "textarea":
                ce(a), It(a);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof h.onClick == "function" && (a.onclick = Js);
            }
            a = u, t.updateQueue = a, a !== null && (t.flags |= 4);
          } else {
            p = u.nodeType === 9 ? u : u.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = it(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof a.is == "string" ? e = p.createElement(n, { is: a.is }) : (e = p.createElement(n), n === "select" && (p = e, a.multiple ? p.multiple = !0 : a.size && (p.size = a.size))) : e = p.createElementNS(e, n), e[wn] = t, e[Wr] = a, $d(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = ye(n, a), n) {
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
                  for (u = 0; u < Kr.length; u++) ct(Kr[u], e);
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
                  se(e, a), u = _e(e, a), ct("invalid", e);
                  break;
                case "option":
                  u = a;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!a.multiple }, u = ee({}, a, { value: void 0 }), ct("invalid", e);
                  break;
                case "textarea":
                  Qe(e, a), u = Ie(e, a), ct("invalid", e);
                  break;
                default:
                  u = a;
              }
              he(n, u), j = u;
              for (h in j) if (j.hasOwnProperty(h)) {
                var C = j[h];
                h === "style" ? P(e, C) : h === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && At(e, C)) : h === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && Vt(e, C) : typeof C == "number" && Vt(e, "" + C) : h !== "suppressContentEditableWarning" && h !== "suppressHydrationWarning" && h !== "autoFocus" && (c.hasOwnProperty(h) ? C != null && h === "onScroll" && ct("scroll", e) : C != null && R(e, h, C, p));
              }
              switch (n) {
                case "input":
                  ce(e), be(e, a, !1);
                  break;
                case "textarea":
                  ce(e), It(e);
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
                  typeof u.onClick == "function" && (e.onclick = Js);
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
        if (e && t.stateNode != null) Fd(e, t, e.memoizedProps, a);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(s(166));
          if (n = Ni(Xr.current), Ni(Sn.current), ia(t)) {
            if (a = t.stateNode, n = t.memoizedProps, a[wn] = t, (h = a.nodeValue !== n) && (e = en, e !== null)) switch (e.tag) {
              case 3:
                Ys(a.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ys(a.nodeValue, n, (e.mode & 1) !== 0);
            }
            h && (t.flags |= 4);
          } else a = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(a), a[wn] = t, t.stateNode = a;
        }
        return Bt(t), null;
      case 13:
        if (dt(pt), a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ht && tn !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) zc(), nr(), t.flags |= 98560, h = !1;
          else if (h = ia(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!h) throw Error(s(318));
              if (h = t.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(s(317));
              h[wn] = t;
            } else nr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Bt(t), h = !1;
          } else vn !== null && (bl(vn), vn = null), h = !0;
          if (!h) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (a = a !== null, a !== (e !== null && e.memoizedState !== null) && a && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (pt.current & 1) !== 0 ? Nt === 0 && (Nt = 3) : Pl())), t.updateQueue !== null && (t.flags |= 4), Bt(t), null);
      case 4:
        return ar(), yl(e, t), e === null && Ur(t.stateNode.containerInfo), Bt(t), null;
      case 10:
        return Wo(t.type._context), Bt(t), null;
      case 17:
        return Qt(t.type) && Zs(), Bt(t), null;
      case 19:
        if (dt(pt), h = t.memoizedState, h === null) return Bt(t), null;
        if (a = (t.flags & 128) !== 0, p = h.rendering, p === null) if (a) ns(h, !1);
        else {
          if (Nt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = ua(e), p !== null) {
              for (t.flags |= 128, ns(h, !1), a = p.updateQueue, a !== null && (t.updateQueue = a, t.flags |= 4), t.subtreeFlags = 0, a = n, n = t.child; n !== null; ) h = n, e = a, h.flags &= 14680066, p = h.alternate, p === null ? (h.childLanes = 0, h.lanes = e, h.child = null, h.subtreeFlags = 0, h.memoizedProps = null, h.memoizedState = null, h.updateQueue = null, h.dependencies = null, h.stateNode = null) : (h.childLanes = p.childLanes, h.lanes = p.lanes, h.child = p.child, h.subtreeFlags = 0, h.deletions = null, h.memoizedProps = p.memoizedProps, h.memoizedState = p.memoizedState, h.updateQueue = p.updateQueue, h.type = p.type, e = p.dependencies, h.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return lt(pt, pt.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          h.tail !== null && mt() > cr && (t.flags |= 128, a = !0, ns(h, !1), t.lanes = 4194304);
        }
        else {
          if (!a) if (e = ua(p), e !== null) {
            if (t.flags |= 128, a = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ns(h, !0), h.tail === null && h.tailMode === "hidden" && !p.alternate && !ht) return Bt(t), null;
          } else 2 * mt() - h.renderingStartTime > cr && n !== 1073741824 && (t.flags |= 128, a = !0, ns(h, !1), t.lanes = 4194304);
          h.isBackwards ? (p.sibling = t.child, t.child = p) : (n = h.last, n !== null ? n.sibling = p : t.child = p, h.last = p);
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
    throw Error(s(156, t.tag));
  }
  function Rp(e, t) {
    switch (Bo(t), t.tag) {
      case 1:
        return Qt(t.type) && Zs(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ar(), dt(Gt), dt(Ft), qo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Xo(t), null;
      case 13:
        if (dt(pt), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(s(340));
          nr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return dt(pt), null;
      case 4:
        return ar(), null;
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
  var ya = !1, zt = !1, Lp = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function lr(e, t) {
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
  var Dd = !1;
  function Op(e, t) {
    if (Ao = Fs, e = kc(), So(e)) {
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
          var p = 0, j = -1, C = -1, B = 0, X = 0, q = e, J = null;
          t: for (; ; ) {
            for (var ve; q !== n || u !== 0 && q.nodeType !== 3 || (j = p + u), q !== h || a !== 0 && q.nodeType !== 3 || (C = p + a), q.nodeType === 3 && (p += q.nodeValue.length), (ve = q.firstChild) !== null; )
              J = q, q = ve;
            for (; ; ) {
              if (q === e) break t;
              if (J === n && ++B === u && (j = p), J === h && ++X === a && (C = p), (ve = q.nextSibling) !== null) break;
              q = J, J = q.parentNode;
            }
            q = ve;
          }
          n = j === -1 || C === -1 ? null : { start: j, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Po = { focusedElem: e, selectionRange: n }, Fs = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
    else for (; je !== null; ) {
      t = je;
      try {
        var we = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (we !== null) {
              var Ne = we.memoizedProps, gt = we.memoizedState, L = t.stateNode, b = L.getSnapshotBeforeUpdate(t.elementType === t.type ? Ne : kn(t.type, Ne), gt);
              L.__reactInternalSnapshotBeforeUpdate = b;
            }
            break;
          case 3:
            var $ = t.stateNode.containerInfo;
            $.nodeType === 1 ? $.textContent = "" : $.nodeType === 9 && $.documentElement && $.removeChild($.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(s(163));
        }
      } catch (ne) {
        kt(t, t.return, ne);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, je = e;
        break;
      }
      je = t.return;
    }
    return we = Dd, Dd = !1, we;
  }
  function is(e, t, n) {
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
  function ga(e, t) {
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
  function Bd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Bd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[wn], delete t[Wr], delete t[$o], delete t[kp], delete t[yp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function zd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Vd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || zd(e.return)) return null;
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
    if (a === 5 || a === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Js));
    else if (a !== 4 && (e = e.child, e !== null)) for (jl(e, t, n), e = e.sibling; e !== null; ) jl(e, t, n), e = e.sibling;
  }
  function wl(e, t, n) {
    var a = e.tag;
    if (a === 5 || a === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (a !== 4 && (e = e.child, e !== null)) for (wl(e, t, n), e = e.sibling; e !== null; ) wl(e, t, n), e = e.sibling;
  }
  var Lt = null, yn = !1;
  function ii(e, t, n) {
    for (n = n.child; n !== null; ) Kd(e, t, n), n = n.sibling;
  }
  function Kd(e, t, n) {
    if (Ct && typeof Ct.onCommitFiberUnmount == "function") try {
      Ct.onCommitFiberUnmount(at, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        zt || lr(n, t);
      case 6:
        var a = Lt, u = yn;
        Lt = null, ii(e, t, n), Lt = a, yn = u, Lt !== null && (yn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Lt.removeChild(n.stateNode));
        break;
      case 18:
        Lt !== null && (yn ? (e = Lt, n = n.stateNode, e.nodeType === 8 ? Oo(e.parentNode, n) : e.nodeType === 1 && Oo(e, n), Or(e)) : Oo(Lt, n.stateNode));
        break;
      case 4:
        a = Lt, u = yn, Lt = n.stateNode.containerInfo, yn = !0, ii(e, t, n), Lt = a, yn = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!zt && (a = n.updateQueue, a !== null && (a = a.lastEffect, a !== null))) {
          u = a = a.next;
          do {
            var h = u, p = h.destroy;
            h = h.tag, p !== void 0 && ((h & 2) !== 0 || (h & 4) !== 0) && gl(n, t, p), u = u.next;
          } while (u !== a);
        }
        ii(e, t, n);
        break;
      case 1:
        if (!zt && (lr(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function")) try {
          a.props = n.memoizedProps, a.state = n.memoizedState, a.componentWillUnmount();
        } catch (j) {
          kt(n, t, j);
        }
        ii(e, t, n);
        break;
      case 21:
        ii(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (zt = (a = zt) || n.memoizedState !== null, ii(e, t, n), zt = a) : ii(e, t, n);
        break;
      default:
        ii(e, t, n);
    }
  }
  function Ud(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Lp()), t.forEach(function(a) {
        var u = Up.bind(null, e, a);
        n.has(a) || (n.add(a), a.then(u, u));
      });
    }
  }
  function gn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var a = 0; a < n.length; a++) {
      var u = n[a];
      try {
        var h = e, p = t, j = p;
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
        if (Lt === null) throw Error(s(160));
        Kd(h, p, u), Lt = null, yn = !1;
        var C = u.alternate;
        C !== null && (C.return = null), u.return = null;
      } catch (B) {
        kt(u, t, B);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Hd(t, e), t = t.sibling;
  }
  function Hd(e, t) {
    var n = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (gn(t, e), Nn(e), a & 4) {
          try {
            is(3, e, e.return), ga(3, e);
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
          try {
            is(5, e, e.return);
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 1:
        gn(t, e), Nn(e), a & 512 && n !== null && lr(n, n.return);
        break;
      case 5:
        if (gn(t, e), Nn(e), a & 512 && n !== null && lr(n, n.return), e.flags & 32) {
          var u = e.stateNode;
          try {
            Vt(u, "");
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        if (a & 4 && (u = e.stateNode, u != null)) {
          var h = e.memoizedProps, p = n !== null ? n.memoizedProps : h, j = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            j === "input" && h.type === "radio" && h.name != null && ke(u, h), ye(j, p);
            var B = ye(j, h);
            for (p = 0; p < C.length; p += 2) {
              var X = C[p], q = C[p + 1];
              X === "style" ? P(u, q) : X === "dangerouslySetInnerHTML" ? At(u, q) : X === "children" ? Vt(u, q) : R(u, X, q, B);
            }
            switch (j) {
              case "input":
                xe(u, h);
                break;
              case "textarea":
                ot(u, h);
                break;
              case "select":
                var J = u._wrapperState.wasMultiple;
                u._wrapperState.wasMultiple = !!h.multiple;
                var ve = h.value;
                ve != null ? Ge(u, !!h.multiple, ve, !1) : J !== !!h.multiple && (h.defaultValue != null ? Ge(
                  u,
                  !!h.multiple,
                  h.defaultValue,
                  !0
                ) : Ge(u, !!h.multiple, h.multiple ? [] : "", !1));
            }
            u[Wr] = h;
          } catch (Ne) {
            kt(e, e.return, Ne);
          }
        }
        break;
      case 6:
        if (gn(t, e), Nn(e), a & 4) {
          if (e.stateNode === null) throw Error(s(162));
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
          Or(t.containerInfo);
        } catch (Ne) {
          kt(e, e.return, Ne);
        }
        break;
      case 4:
        gn(t, e), Nn(e);
        break;
      case 13:
        gn(t, e), Nn(e), u = e.child, u.flags & 8192 && (h = u.memoizedState !== null, u.stateNode.isHidden = h, !h || u.alternate !== null && u.alternate.memoizedState !== null || (Nl = mt())), a & 4 && Ud(e);
        break;
      case 22:
        if (X = n !== null && n.memoizedState !== null, e.mode & 1 ? (zt = (B = zt) || X, gn(t, e), zt = B) : gn(t, e), Nn(e), a & 8192) {
          if (B = e.memoizedState !== null, (e.stateNode.isHidden = B) && !X && (e.mode & 1) !== 0) for (je = e, X = e.child; X !== null; ) {
            for (q = je = X; je !== null; ) {
              switch (J = je, ve = J.child, J.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  is(4, J, J.return);
                  break;
                case 1:
                  lr(J, J.return);
                  var we = J.stateNode;
                  if (typeof we.componentWillUnmount == "function") {
                    a = J, n = J.return;
                    try {
                      t = a, we.props = t.memoizedProps, we.state = t.memoizedState, we.componentWillUnmount();
                    } catch (Ne) {
                      kt(a, n, Ne);
                    }
                  }
                  break;
                case 5:
                  lr(J, J.return);
                  break;
                case 22:
                  if (J.memoizedState !== null) {
                    Qd(q);
                    continue;
                  }
              }
              ve !== null ? (ve.return = J, je = ve) : Qd(q);
            }
            X = X.sibling;
          }
          e: for (X = null, q = e; ; ) {
            if (q.tag === 5) {
              if (X === null) {
                X = q;
                try {
                  u = q.stateNode, B ? (h = u.style, typeof h.setProperty == "function" ? h.setProperty("display", "none", "important") : h.display = "none") : (j = q.stateNode, C = q.memoizedProps.style, p = C != null && C.hasOwnProperty("display") ? C.display : null, j.style.display = Ye("display", p));
                } catch (Ne) {
                  kt(e, e.return, Ne);
                }
              }
            } else if (q.tag === 6) {
              if (X === null) try {
                q.stateNode.nodeValue = B ? "" : q.memoizedProps;
              } catch (Ne) {
                kt(e, e.return, Ne);
              }
            } else if ((q.tag !== 22 && q.tag !== 23 || q.memoizedState === null || q === e) && q.child !== null) {
              q.child.return = q, q = q.child;
              continue;
            }
            if (q === e) break e;
            for (; q.sibling === null; ) {
              if (q.return === null || q.return === e) break e;
              X === q && (X = null), q = q.return;
            }
            X === q && (X = null), q.sibling.return = q.return, q = q.sibling;
          }
        }
        break;
      case 19:
        gn(t, e), Nn(e), a & 4 && Ud(e);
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
            if (zd(n)) {
              var a = n;
              break e;
            }
            n = n.return;
          }
          throw Error(s(160));
        }
        switch (a.tag) {
          case 5:
            var u = a.stateNode;
            a.flags & 32 && (Vt(u, ""), a.flags &= -33);
            var h = Vd(e);
            wl(e, h, u);
            break;
          case 3:
          case 4:
            var p = a.stateNode.containerInfo, j = Vd(e);
            jl(e, j, p);
            break;
          default:
            throw Error(s(161));
        }
      } catch (C) {
        kt(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function $p(e, t, n) {
    je = e, Wd(e);
  }
  function Wd(e, t, n) {
    for (var a = (e.mode & 1) !== 0; je !== null; ) {
      var u = je, h = u.child;
      if (u.tag === 22 && a) {
        var p = u.memoizedState !== null || ya;
        if (!p) {
          var j = u.alternate, C = j !== null && j.memoizedState !== null || zt;
          j = ya;
          var B = zt;
          if (ya = p, (zt = C) && !B) for (je = u; je !== null; ) p = je, C = p.child, p.tag === 22 && p.memoizedState !== null ? Yd(u) : C !== null ? (C.return = p, je = C) : Yd(u);
          for (; h !== null; ) je = h, Wd(h), h = h.sibling;
          je = u, ya = j, zt = B;
        }
        Gd(e);
      } else (u.subtreeFlags & 8772) !== 0 && h !== null ? (h.return = u, je = h) : Gd(e);
    }
  }
  function Gd(e) {
    for (; je !== null; ) {
      var t = je;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              zt || ga(5, t);
              break;
            case 1:
              var a = t.stateNode;
              if (t.flags & 4 && !zt) if (n === null) a.componentDidMount();
              else {
                var u = t.elementType === t.type ? n.memoizedProps : kn(t.type, n.memoizedProps);
                a.componentDidUpdate(u, n.memoizedState, a.__reactInternalSnapshotBeforeUpdate);
              }
              var h = t.updateQueue;
              h !== null && Qc(t, h, a);
              break;
            case 3:
              var p = t.updateQueue;
              if (p !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                Qc(t, p, n);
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
                var B = t.alternate;
                if (B !== null) {
                  var X = B.memoizedState;
                  if (X !== null) {
                    var q = X.dehydrated;
                    q !== null && Or(q);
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
              throw Error(s(163));
          }
          zt || t.flags & 512 && xl(t);
        } catch (J) {
          kt(t, t.return, J);
        }
      }
      if (t === e) {
        je = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, je = n;
        break;
      }
      je = t.return;
    }
  }
  function Qd(e) {
    for (; je !== null; ) {
      var t = je;
      if (t === e) {
        je = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, je = n;
        break;
      }
      je = t.return;
    }
  }
  function Yd(e) {
    for (; je !== null; ) {
      var t = je;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ga(4, t);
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
            var p = t.return;
            try {
              xl(t);
            } catch (C) {
              kt(t, p, C);
            }
        }
      } catch (C) {
        kt(t, t.return, C);
      }
      if (t === e) {
        je = null;
        break;
      }
      var j = t.sibling;
      if (j !== null) {
        j.return = t.return, je = j;
        break;
      }
      je = t.return;
    }
  }
  var Ip = Math.ceil, xa = z.ReactCurrentDispatcher, Sl = z.ReactCurrentOwner, dn = z.ReactCurrentBatchConfig, Xe = 0, Mt = null, wt = null, Ot = 0, nn = 0, ur = Zn(0), Nt = 0, rs = null, Ti = 0, ja = 0, El = 0, ss = null, Jt = null, Nl = 0, cr = 1 / 0, In = null, wa = !1, Cl = null, ri = null, Sa = !1, si = null, Ea = 0, as = 0, Tl = null, Na = -1, Ca = 0;
  function Ut() {
    return (Xe & 6) !== 0 ? mt() : Na !== -1 ? Na : Na = mt();
  }
  function ai(e) {
    return (e.mode & 1) === 0 ? 1 : (Xe & 2) !== 0 && Ot !== 0 ? Ot & -Ot : xp.transition !== null ? (Ca === 0 && (Ca = Vu()), Ca) : (e = nt, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Xu(e.type)), e);
  }
  function xn(e, t, n, a) {
    if (50 < as) throw as = 0, Tl = null, Error(s(185));
    _r(e, n, a), ((Xe & 2) === 0 || e !== Mt) && (e === Mt && ((Xe & 2) === 0 && (ja |= n), Nt === 4 && oi(e, Ot)), Xt(e, a), n === 1 && Xe === 0 && (t.mode & 1) === 0 && (cr = mt() + 500, ea && ei()));
  }
  function Xt(e, t) {
    var n = e.callbackNode;
    xm(e, t);
    var a = Os(e, e === Mt ? Ot : 0);
    if (a === 0) n !== null && As(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = a & -a, e.callbackPriority !== t) {
      if (n != null && As(n), t === 1) e.tag === 0 ? gp(Xd.bind(null, e)) : $c(Xd.bind(null, e)), pp(function() {
        (Xe & 6) === 0 && ei();
      }), n = null;
      else {
        switch (Ku(a)) {
          case 1:
            n = jn;
            break;
          case 4:
            n = O;
            break;
          case 16:
            n = pe;
            break;
          case 536870912:
            n = St;
            break;
          default:
            n = pe;
        }
        n = sh(n, Jd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Jd(e, t) {
    if (Na = -1, Ca = 0, (Xe & 6) !== 0) throw Error(s(327));
    var n = e.callbackNode;
    if (dr() && e.callbackNode !== n) return null;
    var a = Os(e, e === Mt ? Ot : 0);
    if (a === 0) return null;
    if ((a & 30) !== 0 || (a & e.expiredLanes) !== 0 || t) t = Ta(e, a);
    else {
      t = a;
      var u = Xe;
      Xe |= 2;
      var h = qd();
      (Mt !== e || Ot !== t) && (In = null, cr = mt() + 500, bi(e, t));
      do
        try {
          Bp();
          break;
        } catch (j) {
          Zd(e, j);
        }
      while (!0);
      Ho(), xa.current = h, Xe = u, wt !== null ? t = 0 : (Mt = null, Ot = 0, t = Nt);
    }
    if (t !== 0) {
      if (t === 2 && (u = ao(e), u !== 0 && (a = u, t = Ml(e, u))), t === 1) throw n = rs, bi(e, 0), oi(e, a), Xt(e, mt()), n;
      if (t === 6) oi(e, a);
      else {
        if (u = e.current.alternate, (a & 30) === 0 && !Fp(u) && (t = Ta(e, a), t === 2 && (h = ao(e), h !== 0 && (a = h, t = Ml(e, h))), t === 1)) throw n = rs, bi(e, 0), oi(e, a), Xt(e, mt()), n;
        switch (e.finishedWork = u, e.finishedLanes = a, t) {
          case 0:
          case 1:
            throw Error(s(345));
          case 2:
            _i(e, Jt, In);
            break;
          case 3:
            if (oi(e, a), (a & 130023424) === a && (t = Nl + 500 - mt(), 10 < t)) {
              if (Os(e, 0) !== 0) break;
              if (u = e.suspendedLanes, (u & a) !== a) {
                Ut(), e.pingedLanes |= e.suspendedLanes & u;
                break;
              }
              e.timeoutHandle = Lo(_i.bind(null, e, Jt, In), t);
              break;
            }
            _i(e, Jt, In);
            break;
          case 4:
            if (oi(e, a), (a & 4194240) === a) break;
            for (t = e.eventTimes, u = -1; 0 < a; ) {
              var p = 31 - jt(a);
              h = 1 << p, p = t[p], p > u && (u = p), a &= ~h;
            }
            if (a = u, a = mt() - a, a = (120 > a ? 120 : 480 > a ? 480 : 1080 > a ? 1080 : 1920 > a ? 1920 : 3e3 > a ? 3e3 : 4320 > a ? 4320 : 1960 * Ip(a / 1960)) - a, 10 < a) {
              e.timeoutHandle = Lo(_i.bind(null, e, Jt, In), a);
              break;
            }
            _i(e, Jt, In);
            break;
          case 5:
            _i(e, Jt, In);
            break;
          default:
            throw Error(s(329));
        }
      }
    }
    return Xt(e, mt()), e.callbackNode === n ? Jd.bind(null, e) : null;
  }
  function Ml(e, t) {
    var n = ss;
    return e.current.memoizedState.isDehydrated && (bi(e, t).flags |= 256), e = Ta(e, t), e !== 2 && (t = Jt, Jt = n, t !== null && bl(t)), e;
  }
  function bl(e) {
    Jt === null ? Jt = e : Jt.push.apply(Jt, e);
  }
  function Fp(e) {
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
  function oi(e, t) {
    for (t &= ~El, t &= ~ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - jt(t), a = 1 << n;
      e[n] = -1, t &= ~a;
    }
  }
  function Xd(e) {
    if ((Xe & 6) !== 0) throw Error(s(327));
    dr();
    var t = Os(e, 0);
    if ((t & 1) === 0) return Xt(e, mt()), null;
    var n = Ta(e, t);
    if (e.tag !== 0 && n === 2) {
      var a = ao(e);
      a !== 0 && (t = a, n = Ml(e, a));
    }
    if (n === 1) throw n = rs, bi(e, 0), oi(e, t), Xt(e, mt()), n;
    if (n === 6) throw Error(s(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, _i(e, Jt, In), Xt(e, mt()), null;
  }
  function _l(e, t) {
    var n = Xe;
    Xe |= 1;
    try {
      return e(t);
    } finally {
      Xe = n, Xe === 0 && (cr = mt() + 500, ea && ei());
    }
  }
  function Mi(e) {
    si !== null && si.tag === 0 && (Xe & 6) === 0 && dr();
    var t = Xe;
    Xe |= 1;
    var n = dn.transition, a = nt;
    try {
      if (dn.transition = null, nt = 1, e) return e();
    } finally {
      nt = a, dn.transition = n, Xe = t, (Xe & 6) === 0 && ei();
    }
  }
  function Al() {
    nn = ur.current, dt(ur);
  }
  function bi(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, mp(n)), wt !== null) for (n = wt.return; n !== null; ) {
      var a = n;
      switch (Bo(a), a.tag) {
        case 1:
          a = a.type.childContextTypes, a != null && Zs();
          break;
        case 3:
          ar(), dt(Gt), dt(Ft), qo();
          break;
        case 5:
          Xo(a);
          break;
        case 4:
          ar();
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
    if (Mt = e, wt = e = li(e.current, null), Ot = nn = t, Nt = 0, rs = null, El = ja = Ti = 0, Jt = ss = null, Ei !== null) {
      for (t = 0; t < Ei.length; t++) if (n = Ei[t], a = n.interleaved, a !== null) {
        n.interleaved = null;
        var u = a.next, h = n.pending;
        if (h !== null) {
          var p = h.next;
          h.next = u, a.next = p;
        }
        n.pending = a;
      }
      Ei = null;
    }
    return e;
  }
  function Zd(e, t) {
    do {
      var n = wt;
      try {
        if (Ho(), ca.current = ma, da) {
          for (var a = vt.memoizedState; a !== null; ) {
            var u = a.queue;
            u !== null && (u.pending = null), a = a.next;
          }
          da = !1;
        }
        if (Ci = 0, Tt = Et = vt = null, Zr = !1, qr = 0, Sl.current = null, n === null || n.return === null) {
          Nt = 1, rs = t, wt = null;
          break;
        }
        e: {
          var h = e, p = n.return, j = n, C = t;
          if (t = Ot, j.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var B = C, X = j, q = X.tag;
            if ((X.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var J = X.alternate;
              J ? (X.updateQueue = J.updateQueue, X.memoizedState = J.memoizedState, X.lanes = J.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var ve = Sd(p);
            if (ve !== null) {
              ve.flags &= -257, Ed(ve, p, j, h, t), ve.mode & 1 && wd(h, B, t), t = ve, C = B;
              var we = t.updateQueue;
              if (we === null) {
                var Ne = /* @__PURE__ */ new Set();
                Ne.add(C), t.updateQueue = Ne;
              } else we.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                wd(h, B, t), Pl();
                break e;
              }
              C = Error(s(426));
            }
          } else if (ht && j.mode & 1) {
            var gt = Sd(p);
            if (gt !== null) {
              (gt.flags & 65536) === 0 && (gt.flags |= 256), Ed(gt, p, j, h, t), Ko(or(C, j));
              break e;
            }
          }
          h = C = or(C, j), Nt !== 4 && (Nt = 2), ss === null ? ss = [h] : ss.push(h), h = p;
          do {
            switch (h.tag) {
              case 3:
                h.flags |= 65536, t &= -t, h.lanes |= t;
                var L = xd(h, C, t);
                Gc(h, L);
                break e;
              case 1:
                j = C;
                var b = h.type, $ = h.stateNode;
                if ((h.flags & 128) === 0 && (typeof b.getDerivedStateFromError == "function" || $ !== null && typeof $.componentDidCatch == "function" && (ri === null || !ri.has($)))) {
                  h.flags |= 65536, t &= -t, h.lanes |= t;
                  var ne = jd(h, j, t);
                  Gc(h, ne);
                  break e;
                }
            }
            h = h.return;
          } while (h !== null);
        }
        th(n);
      } catch (Ce) {
        t = Ce, wt === n && n !== null && (wt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function qd() {
    var e = xa.current;
    return xa.current = ma, e === null ? ma : e;
  }
  function Pl() {
    (Nt === 0 || Nt === 3 || Nt === 2) && (Nt = 4), Mt === null || (Ti & 268435455) === 0 && (ja & 268435455) === 0 || oi(Mt, Ot);
  }
  function Ta(e, t) {
    var n = Xe;
    Xe |= 2;
    var a = qd();
    (Mt !== e || Ot !== t) && (In = null, bi(e, t));
    do
      try {
        Dp();
        break;
      } catch (u) {
        Zd(e, u);
      }
    while (!0);
    if (Ho(), Xe = n, xa.current = a, wt !== null) throw Error(s(261));
    return Mt = null, Ot = 0, Nt;
  }
  function Dp() {
    for (; wt !== null; ) eh(wt);
  }
  function Bp() {
    for (; wt !== null && !Ps(); ) eh(wt);
  }
  function eh(e) {
    var t = rh(e.alternate, e, nn);
    e.memoizedProps = e.pendingProps, t === null ? th(e) : wt = t, Sl.current = null;
  }
  function th(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Pp(n, t, nn), n !== null) {
          wt = n;
          return;
        }
      } else {
        if (n = Rp(n, t), n !== null) {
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
  function _i(e, t, n) {
    var a = nt, u = dn.transition;
    try {
      dn.transition = null, nt = 1, zp(e, t, n, a);
    } finally {
      dn.transition = u, nt = a;
    }
    return null;
  }
  function zp(e, t, n, a) {
    do
      dr();
    while (si !== null);
    if ((Xe & 6) !== 0) throw Error(s(327));
    n = e.finishedWork;
    var u = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(s(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var h = n.lanes | n.childLanes;
    if (jm(e, h), e === Mt && (wt = Mt = null, Ot = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Sa || (Sa = !0, sh(pe, function() {
      return dr(), null;
    })), h = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || h) {
      h = dn.transition, dn.transition = null;
      var p = nt;
      nt = 1;
      var j = Xe;
      Xe |= 4, Sl.current = null, Op(e, n), Hd(n, e), op(Po), Fs = !!Ao, Po = Ao = null, e.current = n, $p(n), so(), Xe = j, nt = p, dn.transition = h;
    } else e.current = n;
    if (Sa && (Sa = !1, si = e, Ea = u), h = e.pendingLanes, h === 0 && (ri = null), Un(n.stateNode), Xt(e, mt()), t !== null) for (a = e.onRecoverableError, n = 0; n < t.length; n++) u = t[n], a(u.value, { componentStack: u.stack, digest: u.digest });
    if (wa) throw wa = !1, e = Cl, Cl = null, e;
    return (Ea & 1) !== 0 && e.tag !== 0 && dr(), h = e.pendingLanes, (h & 1) !== 0 ? e === Tl ? as++ : (as = 0, Tl = e) : as = 0, ei(), null;
  }
  function dr() {
    if (si !== null) {
      var e = Ku(Ea), t = dn.transition, n = nt;
      try {
        if (dn.transition = null, nt = 16 > e ? 16 : e, si === null) var a = !1;
        else {
          if (e = si, si = null, Ea = 0, (Xe & 6) !== 0) throw Error(s(331));
          var u = Xe;
          for (Xe |= 4, je = e.current; je !== null; ) {
            var h = je, p = h.child;
            if ((je.flags & 16) !== 0) {
              var j = h.deletions;
              if (j !== null) {
                for (var C = 0; C < j.length; C++) {
                  var B = j[C];
                  for (je = B; je !== null; ) {
                    var X = je;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        is(8, X, h);
                    }
                    var q = X.child;
                    if (q !== null) q.return = X, je = q;
                    else for (; je !== null; ) {
                      X = je;
                      var J = X.sibling, ve = X.return;
                      if (Bd(X), X === B) {
                        je = null;
                        break;
                      }
                      if (J !== null) {
                        J.return = ve, je = J;
                        break;
                      }
                      je = ve;
                    }
                  }
                }
                var we = h.alternate;
                if (we !== null) {
                  var Ne = we.child;
                  if (Ne !== null) {
                    we.child = null;
                    do {
                      var gt = Ne.sibling;
                      Ne.sibling = null, Ne = gt;
                    } while (Ne !== null);
                  }
                }
                je = h;
              }
            }
            if ((h.subtreeFlags & 2064) !== 0 && p !== null) p.return = h, je = p;
            else e: for (; je !== null; ) {
              if (h = je, (h.flags & 2048) !== 0) switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  is(9, h, h.return);
              }
              var L = h.sibling;
              if (L !== null) {
                L.return = h.return, je = L;
                break e;
              }
              je = h.return;
            }
          }
          var b = e.current;
          for (je = b; je !== null; ) {
            p = je;
            var $ = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && $ !== null) $.return = p, je = $;
            else e: for (p = b; je !== null; ) {
              if (j = je, (j.flags & 2048) !== 0) try {
                switch (j.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ga(9, j);
                }
              } catch (Ce) {
                kt(j, j.return, Ce);
              }
              if (j === p) {
                je = null;
                break e;
              }
              var ne = j.sibling;
              if (ne !== null) {
                ne.return = j.return, je = ne;
                break e;
              }
              je = j.return;
            }
          }
          if (Xe = u, ei(), Ct && typeof Ct.onPostCommitFiberRoot == "function") try {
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
  function nh(e, t, n) {
    t = or(n, t), t = xd(e, t, 1), e = ni(e, t, 1), t = Ut(), e !== null && (_r(e, 1, t), Xt(e, t));
  }
  function kt(e, t, n) {
    if (e.tag === 3) nh(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        nh(t, e, n);
        break;
      } else if (t.tag === 1) {
        var a = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ri === null || !ri.has(a))) {
          e = or(n, e), e = jd(t, e, 1), t = ni(t, e, 1), e = Ut(), t !== null && (_r(t, 1, e), Xt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Vp(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), t = Ut(), e.pingedLanes |= e.suspendedLanes & n, Mt === e && (Ot & n) === n && (Nt === 4 || Nt === 3 && (Ot & 130023424) === Ot && 500 > mt() - Nl ? bi(e, 0) : El |= n), Xt(e, t);
  }
  function ih(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ls, Ls <<= 1, (Ls & 130023424) === 0 && (Ls = 4194304)));
    var n = Ut();
    e = Ln(e, t), e !== null && (_r(e, t, n), Xt(e, n));
  }
  function Kp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ih(e, n);
  }
  function Up(e, t) {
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
        throw Error(s(314));
    }
    a !== null && a.delete(t), ih(e, n);
  }
  var rh;
  rh = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Gt.current) Yt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Yt = !1, Ap(e, t, n);
      Yt = (e.flags & 131072) !== 0;
    }
    else Yt = !1, ht && (t.flags & 1048576) !== 0 && Ic(t, na, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var a = t.type;
        ka(e, t), e = t.pendingProps;
        var u = qi(t, Ft.current);
        sr(t, n), u = nl(null, t, a, e, u, n);
        var h = il();
        return t.flags |= 1, typeof u == "object" && u !== null && typeof u.render == "function" && u.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Qt(a) ? (h = !0, qs(t)) : h = !1, t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, Yo(t), u.updater = pa, t.stateNode = u, u._reactInternals = t, ul(t, a, e, n), t = fl(null, t, a, !0, h, n)) : (t.tag = 0, ht && h && Do(t), Kt(null, t, u, n), t = t.child), t;
      case 16:
        a = t.elementType;
        e: {
          switch (ka(e, t), e = t.pendingProps, u = a._init, a = u(a._payload), t.type = a, u = t.tag = Wp(a), e = kn(a, e), u) {
            case 0:
              t = hl(null, t, a, e, n);
              break e;
            case 1:
              t = _d(null, t, a, e, n);
              break e;
            case 11:
              t = Nd(null, t, a, e, n);
              break e;
            case 14:
              t = Cd(null, t, a, kn(a.type, e), n);
              break e;
          }
          throw Error(s(
            306,
            a,
            ""
          ));
        }
        return t;
      case 0:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), hl(e, t, a, u, n);
      case 1:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), _d(e, t, a, u, n);
      case 3:
        e: {
          if (Ad(t), e === null) throw Error(s(387));
          a = t.pendingProps, h = t.memoizedState, u = h.element, Wc(e, t), la(t, a, null, n);
          var p = t.memoizedState;
          if (a = p.element, h.isDehydrated) if (h = { element: a, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = h, t.memoizedState = h, t.flags & 256) {
            u = or(Error(s(423)), t), t = Pd(e, t, a, n, u);
            break e;
          } else if (a !== u) {
            u = or(Error(s(424)), t), t = Pd(e, t, a, n, u);
            break e;
          } else for (tn = Xn(t.stateNode.containerInfo.firstChild), en = t, ht = !0, vn = null, n = Uc(t, null, a, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (nr(), a === u) {
              t = $n(e, t, n);
              break e;
            }
            Kt(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Yc(t), e === null && Vo(t), a = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, p = u.children, Ro(a, u) ? p = null : h !== null && Ro(a, h) && (t.flags |= 32), bd(e, t), Kt(e, t, p, n), t.child;
      case 6:
        return e === null && Vo(t), null;
      case 13:
        return Rd(e, t, n);
      case 4:
        return Jo(t, t.stateNode.containerInfo), a = t.pendingProps, e === null ? t.child = ir(t, null, a, n) : Kt(e, t, a, n), t.child;
      case 11:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), Nd(e, t, a, u, n);
      case 7:
        return Kt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Kt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Kt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (a = t.type._context, u = t.pendingProps, h = t.memoizedProps, p = u.value, lt(sa, a._currentValue), a._currentValue = p, h !== null) if (pn(h.value, p)) {
            if (h.children === u.children && !Gt.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (h = t.child, h !== null && (h.return = t); h !== null; ) {
            var j = h.dependencies;
            if (j !== null) {
              p = h.child;
              for (var C = j.firstContext; C !== null; ) {
                if (C.context === a) {
                  if (h.tag === 1) {
                    C = On(-1, n & -n), C.tag = 2;
                    var B = h.updateQueue;
                    if (B !== null) {
                      B = B.shared;
                      var X = B.pending;
                      X === null ? C.next = C : (C.next = X.next, X.next = C), B.pending = C;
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
            } else if (h.tag === 10) p = h.type === t.type ? null : h.child;
            else if (h.tag === 18) {
              if (p = h.return, p === null) throw Error(s(341));
              p.lanes |= n, j = p.alternate, j !== null && (j.lanes |= n), Go(p, n, t), p = h.sibling;
            } else p = h.child;
            if (p !== null) p.return = h;
            else for (p = h; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (h = p.sibling, h !== null) {
                h.return = p.return, p = h;
                break;
              }
              p = p.return;
            }
            h = p;
          }
          Kt(e, t, u.children, n), t = t.child;
        }
        return t;
      case 9:
        return u = t.type, a = t.pendingProps.children, sr(t, n), u = un(u), a = a(u), t.flags |= 1, Kt(e, t, a, n), t.child;
      case 14:
        return a = t.type, u = kn(a, t.pendingProps), u = kn(a.type, u), Cd(e, t, a, u, n);
      case 15:
        return Td(e, t, t.type, t.pendingProps, n);
      case 17:
        return a = t.type, u = t.pendingProps, u = t.elementType === a ? u : kn(a, u), ka(e, t), t.tag = 1, Qt(a) ? (e = !0, qs(t)) : e = !1, sr(t, n), yd(t, a, u), ul(t, a, u, n), fl(null, t, a, !0, e, n);
      case 19:
        return Od(e, t, n);
      case 22:
        return Md(e, t, n);
    }
    throw Error(s(156, t.tag));
  };
  function sh(e, t) {
    return Rt(e, t);
  }
  function Hp(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function hn(e, t, n, a) {
    return new Hp(e, t, n, a);
  }
  function Rl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Wp(e) {
    if (typeof e == "function") return Rl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ee) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function li(e, t) {
    var n = e.alternate;
    return n === null ? (n = hn(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ma(e, t, n, a, u, h) {
    var p = 2;
    if (a = e, typeof e == "function") Rl(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case D:
        return Ai(n.children, u, h, t);
      case A:
        p = 8, u |= 8;
        break;
      case K:
        return e = hn(12, n, t, u | 2), e.elementType = K, e.lanes = h, e;
      case W:
        return e = hn(13, n, t, u), e.elementType = W, e.lanes = h, e;
      case oe:
        return e = hn(19, n, t, u), e.elementType = oe, e.lanes = h, e;
      case de:
        return ba(n, u, h, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Z:
            p = 10;
            break e;
          case re:
            p = 9;
            break e;
          case Ee:
            p = 11;
            break e;
          case U:
            p = 14;
            break e;
          case le:
            p = 16, a = null;
            break e;
        }
        throw Error(s(130, e == null ? e : typeof e, ""));
    }
    return t = hn(p, n, t, u), t.elementType = e, t.type = a, t.lanes = h, t;
  }
  function Ai(e, t, n, a) {
    return e = hn(7, e, a, t), e.lanes = n, e;
  }
  function ba(e, t, n, a) {
    return e = hn(22, e, a, t), e.elementType = de, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ll(e, t, n) {
    return e = hn(6, e, null, t), e.lanes = n, e;
  }
  function Ol(e, t, n) {
    return t = hn(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Gp(e, t, n, a, u) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = oo(0), this.expirationTimes = oo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = oo(0), this.identifierPrefix = a, this.onRecoverableError = u, this.mutableSourceEagerHydrationData = null;
  }
  function $l(e, t, n, a, u, h, p, j, C) {
    return e = new Gp(e, t, n, j, C), t === 1 ? (t = 1, h === !0 && (t |= 8)) : t = 0, h = hn(3, null, null, t), e.current = h, h.stateNode = e, h.memoizedState = { element: a, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Yo(h), e;
  }
  function Qp(e, t, n) {
    var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Y, key: a == null ? null : "" + a, children: e, containerInfo: t, implementation: n };
  }
  function ah(e) {
    if (!e) return qn;
    e = e._reactInternals;
    e: {
      if (bn(e) !== e || e.tag !== 1) throw Error(s(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Qt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(s(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Qt(n)) return Lc(e, n, t);
    }
    return t;
  }
  function oh(e, t, n, a, u, h, p, j, C) {
    return e = $l(n, a, !0, e, u, h, p, j, C), e.context = ah(null), n = e.current, a = Ut(), u = ai(n), h = On(a, u), h.callback = t ?? null, ni(n, h, u), e.current.lanes = u, _r(e, u, a), Xt(e, a), e;
  }
  function _a(e, t, n, a) {
    var u = t.current, h = Ut(), p = ai(u);
    return n = ah(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(h, p), t.payload = { element: e }, a = a === void 0 ? null : a, a !== null && (t.callback = a), e = ni(u, t, p), e !== null && (xn(e, u, p, h), oa(e, u, p)), p;
  }
  function Aa(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function lh(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Il(e, t) {
    lh(e, t), (e = e.alternate) && lh(e, t);
  }
  function Yp() {
    return null;
  }
  var uh = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Fl(e) {
    this._internalRoot = e;
  }
  Pa.prototype.render = Fl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    _a(e, t, null, null);
  }, Pa.prototype.unmount = Fl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Mi(function() {
        _a(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function Pa(e) {
    this._internalRoot = e;
  }
  Pa.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Wu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Qn.length && t !== 0 && t < Qn[n].priority; n++) ;
      Qn.splice(n, 0, e), n === 0 && Yu(e);
    }
  };
  function Dl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Ra(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function ch() {
  }
  function Jp(e, t, n, a, u) {
    if (u) {
      if (typeof a == "function") {
        var h = a;
        a = function() {
          var B = Aa(p);
          h.call(B);
        };
      }
      var p = oh(t, a, e, 0, null, !1, !1, "", ch);
      return e._reactRootContainer = p, e[_n] = p.current, Ur(e.nodeType === 8 ? e.parentNode : e), Mi(), p;
    }
    for (; u = e.lastChild; ) e.removeChild(u);
    if (typeof a == "function") {
      var j = a;
      a = function() {
        var B = Aa(C);
        j.call(B);
      };
    }
    var C = $l(e, 0, !1, null, null, !1, !1, "", ch);
    return e._reactRootContainer = C, e[_n] = C.current, Ur(e.nodeType === 8 ? e.parentNode : e), Mi(function() {
      _a(t, C, n, a);
    }), C;
  }
  function La(e, t, n, a, u) {
    var h = n._reactRootContainer;
    if (h) {
      var p = h;
      if (typeof u == "function") {
        var j = u;
        u = function() {
          var C = Aa(p);
          j.call(C);
        };
      }
      _a(t, p, e, u);
    } else p = Jp(n, t, e, u, a);
    return Aa(p);
  }
  Uu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = br(t.pendingLanes);
          n !== 0 && (lo(t, n | 1), Xt(t, mt()), (Xe & 6) === 0 && (cr = mt() + 500, ei()));
        }
        break;
      case 13:
        Mi(function() {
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
  }, Hu = function(e) {
    if (e.tag === 13) {
      var t = ai(e), n = Ln(e, t);
      if (n !== null) {
        var a = Ut();
        xn(n, e, t, a);
      }
      Il(e, t);
    }
  }, Wu = function() {
    return nt;
  }, Gu = function(e, t) {
    var n = nt;
    try {
      return nt = e, t();
    } finally {
      nt = n;
    }
  }, Je = function(e, t, n) {
    switch (t) {
      case "input":
        if (xe(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var a = n[t];
            if (a !== e && a.form === e.form) {
              var u = Xs(a);
              if (!u) throw Error(s(90));
              ae(a), xe(a, u);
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
  }, Cs = _l, Cr = Mi;
  var Xp = { usingClientEntryPoint: !1, Events: [Gr, Xi, Xs, vi, Nr, _l] }, os = { findFiberByHostInstance: xi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Zp = { bundleType: os.bundleType, version: os.version, rendererPackageName: os.rendererPackageName, rendererConfig: os.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: z.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = bs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: os.findFiberByHostInstance || Yp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Oa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Oa.isDisabled && Oa.supportsFiber) try {
      at = Oa.inject(Zp), Ct = Oa;
    } catch {
    }
  }
  return Zt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Xp, Zt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Dl(t)) throw Error(s(200));
    return Qp(e, t, null, n);
  }, Zt.createRoot = function(e, t) {
    if (!Dl(e)) throw Error(s(299));
    var n = !1, a = "", u = uh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onRecoverableError !== void 0 && (u = t.onRecoverableError)), t = $l(e, 1, !1, null, null, n, !1, a, u), e[_n] = t.current, Ur(e.nodeType === 8 ? e.parentNode : e), new Fl(t);
  }, Zt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = bs(t), e = e === null ? null : e.stateNode, e;
  }, Zt.flushSync = function(e) {
    return Mi(e);
  }, Zt.hydrate = function(e, t, n) {
    if (!Ra(t)) throw Error(s(200));
    return La(null, e, t, !0, n);
  }, Zt.hydrateRoot = function(e, t, n) {
    if (!Dl(e)) throw Error(s(405));
    var a = n != null && n.hydratedSources || null, u = !1, h = "", p = uh;
    if (n != null && (n.unstable_strictMode === !0 && (u = !0), n.identifierPrefix !== void 0 && (h = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = oh(t, null, e, 1, n ?? null, u, !1, h, p), e[_n] = t.current, Ur(e), a) for (e = 0; e < a.length; e++) n = a[e], u = n._getVersion, u = u(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, u] : t.mutableSourceEagerHydrationData.push(
      n,
      u
    );
    return new Pa(t);
  }, Zt.render = function(e, t, n) {
    if (!Ra(t)) throw Error(s(200));
    return La(null, e, t, !1, n);
  }, Zt.unmountComponentAtNode = function(e) {
    if (!Ra(e)) throw Error(s(40));
    return e._reactRootContainer ? (Mi(function() {
      La(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Zt.unstable_batchedUpdates = _l, Zt.unstable_renderSubtreeIntoContainer = function(e, t, n, a) {
    if (!Ra(n)) throw Error(s(200));
    if (e == null || e._reactInternals === void 0) throw Error(s(38));
    return La(e, t, n, !1, a);
  }, Zt.version = "18.3.1-next-f1338f8080-20240426", Zt;
}
var yh;
function ov() {
  if (yh) return Vl.exports;
  yh = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Vl.exports = av(), Vl.exports;
}
var gh;
function lv() {
  if (gh) return $a;
  gh = 1;
  var r = ov();
  return $a.createRoot = r.createRoot, $a.hydrateRoot = r.hydrateRoot, $a;
}
var uv = lv();
const cv = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", s = [0, 2, 4, 5, 7, 9, 11], l = [64, 59, 55, 50, 45, 40], c = l.at(-1), d = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], y = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], x = {
    mp: {
      name: "mollipentatoninen",
      base: v,
      add: [],
      hint: "Kokeile samaa boksia doorisessa, fryygisessä tai aiolisessa moodissa."
    },
    dorian: {
      name: "doorinen",
      base: v,
      add: [[2, "2"], [9, "6"]],
      hint: "Lisäsävelet: 2. aste ja luonnollinen 6. aste – jazzia ja funkia."
    },
    phrygian: {
      name: "fryyginen",
      base: v,
      add: [[1, "♭2"], [8, "♭6"]],
      hint: "Alennettu 2. ja 6. aste antavat moodille tumman sävyn."
    },
    aeolian: {
      name: "aiolinen",
      base: v,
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
  }, E = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, M = 0, w = E.rail, S = 42, I = 54, F = 34, R = 11, z = (M + w) / 2, V = S + (l.length - 1) * F + 30, Y = (ie) => w + ie * I, D = (ie) => ie === 0 ? z : Y(ie) - I / 2, A = (ie) => S + ie * F;
  let K = 0;
  function Z({ count: ie, cell: ce, row: ae, firstY: ge, dimmed: _e = [] }) {
    const se = E.rail, ke = se + ie * ce, xe = ge - ae * 0.46, be = ge + ae * 5.46, Re = (Ie) => se + (Ie - 0.5) * ce, $e = "neck-" + ++K;
    let Ge = `<defs><linearGradient id="${$e}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${E.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${$e}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${E.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${se}" y="${xe}" width="${ie * ce}" height="${be - xe}" rx="3" fill="url(#${$e}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Ie = 1; Ie <= ie; Ie++) {
      const Qe = se + Ie * ce, ot = Ie % 12 === 0;
      Ge += `<text x="${Re(Ie)}" y="${xe - 10}" fill="${ot ? "#e7c78e" : "#afc1c9"}" font-size="${ot ? 13 : 12}" font-weight="${ot ? 750 : 550}" text-anchor="middle">${Ie}</text>
        <line x1="${Qe}" y1="${xe}" x2="${Qe}" y2="${be}" stroke="${E.wire}" stroke-width="2" opacity=".57"/>`;
    }
    Ge += `<rect x="${se}" y="${xe}" width="4" height="${be - xe}" rx="1.5" fill="url(#${$e}-nut)"/>`;
    for (const Ie of E.markers.filter((Qe) => Qe <= ie))
      for (const Qe of Ie % 12 ? [2.5] : [1.5, 3.5])
        Ge += `<circle cx="${Re(Ie)}" cy="${ge + Qe * ae}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Ie, Qe) => {
      const ot = ge + Qe * ae;
      Ge += `<line x1="${se}" x2="${ke}" y1="${ot}" y2="${ot}" stroke="${E.string}" stroke-width="${1 + Qe * 0.32}" opacity="${_e[Qe] ? ".35" : 0.49 + Qe * 0.06}"/>`;
    }), Ge;
  }
  function re(ie, ce, ae) {
    const ge = i.indexOf(r[ie][0]) + Number(ae.slice(-1)) - 1, _e = ge % i.length, se = s[_e] + 12 * Math.floor(ge / i.length), ke = ie + ce - se;
    return i[_e] + (ke < 0 ? "♭" : "♯").repeat(Math.abs(ke));
  }
  function Ee(ie) {
    return [...ie.base, ...ie.add].sort((ce, ae) => ce[0] - ae[0]);
  }
  function W(ie, ce, ae) {
    const ge = ce + (ae ? 1 : 0), _e = m[ge % m.length], se = Math.min(..._e.map(([$e]) => $e)), ke = Math.max(..._e.map(([, $e]) => $e));
    let Re = (ie - c % 12 + 12) % 12 - (ae ? 8 : 5) + 12 * Math.floor(ge / m.length);
    return se + Re < 0 && (Re += 12), ke + Re > d.pentatonic && (Re -= 12), {
      strings: _e.map(($e) => $e.map((Ge) => Ge + Re)),
      start: se + Re,
      end: ke + Re
    };
  }
  function oe(ie, ce, ae) {
    const ge = ae[ce], _e = (ie + ge - c % 12 + 12) % 12, se = c + _e - ge, ke = l.map((xe, be) => {
      const Re = ce + (l.length - 1 - be) * 3;
      return [Re, Re + 1, Re + 2].map(($e) => {
        const Ge = Math.floor($e / ae.length), Ie = ae[$e % ae.length];
        return se + Ie + 12 * Ge - xe;
      });
    });
    return {
      strings: ke,
      start: Math.min(...ke.map((xe) => xe[0])),
      end: Math.max(...ke.map((xe) => xe.at(-1)))
    };
  }
  function U(ie, ce) {
    const ae = [], ge = Math.ceil(-ie.end / 12) * 12;
    for (let se = ge; ie.start + se <= ce; se += 12) {
      const ke = ie.strings.map((be) => be.map((Re) => Re + se).filter((Re) => Re >= 0 && Re <= ce)), xe = ke.flat();
      ae.push({
        strings: ke,
        start: Math.min(...xe),
        end: Math.max(...xe),
        partial: ie.start + se < 0 || ie.end + se > ce
      });
    }
    const _e = ae.filter((se) => !se.partial);
    return _e.length ? _e : ae;
  }
  function le(ie) {
    return Ee(ie).length === f;
  }
  function de(ie, ce, ae) {
    const ge = le(ce);
    ie.querySelector('[value="3nps"]').disabled = !ge, ie.value = ge ? ae ?? "3nps" : "pentatonic";
  }
  function G(ie, ce, ae, ge, _e) {
    const se = Ee(ce).map(([ke]) => ke);
    return ge.map((ke) => {
      const xe = ke - 1, be = ae === "3nps" ? oe(ie, xe, se) : W(ie, xe, ce.base === g), Re = _e === void 0 ? [be] : U(be, _e);
      return { number: ke, positions: Re };
    });
  }
  function ue(ie, ce) {
    const ae = ie.getBoundingClientRect(), ge = ie.querySelectorAll(ce);
    let _e = 1 / 0;
    ge.forEach((se) => {
      const ke = se.getBoundingClientRect();
      let xe = 0;
      ke.left < ae.left ? xe = ke.left - ae.left - 8 : ke.right > ae.right && (xe = ke.right - ae.right + 8), Math.abs(xe) < Math.abs(_e) && (_e = xe);
    }), Number.isFinite(_e) && (ie.scrollLeft += _e);
  }
  function ee(ie, ce = !1) {
    const ae = ie === "3nps" ? f : m.length;
    return Array.from({ length: ae }, (ge, _e) => {
      const se = _e + 1;
      return '<label class="box-toggle" data-box="' + se + '"><input type="checkbox" value="' + se + '"' + (ce && _e === 0 ? " checked" : "") + "> Boksi " + se + "</label>";
    }).join("");
  }
  function T(ie, ce) {
    const ae = Ee(ce), ge = new Map(ae.map(([se, ke]) => [se, re(ie, se, ke)])), _e = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return ae.flatMap(([se, ke]) => _e.flatMap(({ suffix: xe, base: be }) => {
      const Re = be.map(([$e]) => ge.get((se + $e) % 12));
      return Re.every(Boolean) ? {
        root: (ie + se) % 12,
        degree: Number(String(ke).replace(/\D/g, "")),
        name: Re[0] + xe,
        notes: Re,
        base: be,
        add: []
      } : [];
    }));
  }
  function N(ie, ce) {
    const ae = ie.base.map(([se]) => (ie.root + se) % 12), ge = l.map((se) => {
      const ke = [];
      for (let xe = 0; xe <= ce; xe++) {
        const be = (se + xe) % 12;
        ae.includes(be) && ke.push({ fret: xe, pitch: be });
      }
      return ke;
    }), _e = [];
    for (let se = 0; se <= ge.length - 3; se++)
      for (const ke of ge[se])
        for (const xe of ge[se + 1])
          if (ke.pitch !== xe.pitch)
            for (const be of ge[se + 2]) {
              if (be.pitch === ke.pitch || be.pitch === xe.pitch) continue;
              const Re = [ke.fret, xe.fret, be.fret], $e = Math.min(...Re), Ge = Math.max(...Re);
              if (Ge - $e > 3) continue;
              const Ie = Array(l.length).fill(null);
              Ie.splice(se, 3, ...Re), _e.push({ strings: Ie, low: $e, high: Ge });
            }
    return _e.sort((se, ke) => se.high - ke.high || se.low - ke.low);
  }
  const te = {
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
  }, fe = [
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
  function Te(ie, ce) {
    const ae = te[ie + ":" + ce];
    if (ae) return { frets: ae, barre: null };
    let ge = null;
    return fe.forEach(({ string: _e, openPC: se, shapes: ke }) => {
      const xe = ke[ce];
      if (!xe) return;
      let be = (ie - se + 12) % 12;
      if (be + Math.min(...xe.filter((Ge) => Ge !== null)) < 0 && (be += 12), ge && ge.fret <= be) return;
      const Re = xe.map((Ge) => Ge === null ? null : be + Ge), $e = be > 0 && xe.at(-1) === 0 ? { fret: be, from: _e, to: xe.length - 1 } : null;
      ge = { fret: be, frets: Re, barre: $e };
    }), ge && { frets: ge.frets, barre: ge.barre };
  }
  function H(ie, { frets: ce, barre: ae }, ge) {
    const Re = [...l].reverse(), $e = ce.filter((ze) => ze > 0), Ie = !$e.length || Math.max(...$e) <= 4 && (ce.includes(0) || Math.min(...$e) === 1) ? 1 : Math.min(...$e), Qe = (ze) => 24 + ze * 14, ot = (ze) => 30 + (ze - Ie) * 18 + 18 / 2, It = 102;
    let it = '<svg class="chord-svg" viewBox="0 0 108 ' + (It + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ge + "-ote paksusta kielestä ohueen: " + ce.map((ze) => ze ?? "x").join(" ") + '">';
    for (let ze = 0; ze <= 4; ze++)
      it += '<line class="' + (ze === 0 && Ie === 1 ? "nut" : "fret") + '" x1="' + Qe(0) + '" y1="' + (30 + ze * 18) + '" x2="' + Qe(5) + '" y2="' + (30 + ze * 18) + '"/>';
    return ce.forEach((ze, rt) => {
      it += '<line class="string" x1="' + Qe(rt) + '" y1="30" x2="' + Qe(rt) + '" y2="' + It + '"/>';
    }), Ie > 1 && (it += '<text class="fret-label" x="15" y="' + (ot(Ie) + 4) + '">' + Ie + "</text>"), ae && (it += '<rect class="barre" x="' + (Qe(ae.from) - 6.5) + '" y="' + (ot(ae.fret) - 6.5) + '" width="' + ((ae.to - ae.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ce.forEach((ze, rt) => {
      if (ze === null) {
        it += '<text class="marker" x="' + Qe(rt) + '" y="22">×</text>';
        return;
      }
      const At = (Re[rt] + ze) % 12 === ie;
      if (ze === 0) {
        it += '<circle class="open' + (At ? " root-open" : "") + '" cx="' + Qe(rt) + '" cy="18" r="4.5"/>';
        return;
      }
      ae && ze === ae.fret && rt >= ae.from && rt <= ae.to && !At || (it += '<circle class="' + (At ? "root" : "tone") + '" cx="' + Qe(rt) + '" cy="' + ot(ze) + '" r="6.5"/>');
    }), it + "</svg>";
  }
  function me(ie, ce) {
    const ae = new URLSearchParams(location.search), ge = r.indexOf(ae.get("toonikka")), _e = ae.get("asteikko");
    return {
      rootPC: ge === -1 ? ie : ge,
      scaleId: Object.hasOwn(x, _e) ? _e : ce
    };
  }
  function Me(ie, ce, ae) {
    return ie + "?" + new URLSearchParams({ toonikka: r[ce], asteikko: ae });
  }
  function De(ie, ce, ae, {
    boxes: ge = [],
    onlyBoxNotes: _e = !1,
    automatic: se = !0,
    focusDegree: ke = "",
    grip: xe = null,
    barre: be = null,
    label: Re = r[ie] + " " + ce.name,
    notes: $e = null,
    targets: Ge = !1,
    muteFret: Ie = null
  } = {}) {
    const ot = Y(ae) + 2, It = se ? 680 : Math.ceil(ot * 0.64), it = ge.flatMap((Ye) => Ye.positions), ze = {};
    ce.base.forEach(([Ye, P]) => ze[(ie + Ye) % 12] = { deg: P, added: !1 }), ce.add.forEach(([Ye, P]) => ze[(ie + Ye) % 12] = { deg: P, added: !0 });
    const rt = l.map((Ye, P) => !!xe && xe[P] === null), At = !!xe && Ie !== null, Vt = y.filter((Ye, P) => rt[P]).reverse(), Pt = Re + ". " + ae + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Vt.length ? " Soittamatta jäävät kielet: " + Vt.join(", ") + "." : "");
    let Ve = '<svg viewBox="0 0 ' + ot + " " + V + '" style="min-width:' + It + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Ge ? "group" : "img") + '" aria-label="' + Pt + '">';
    if (Ve += Z({
      count: ae,
      cell: I,
      row: F,
      firstY: S,
      dimmed: rt.map((Ye) => Ye && !At)
    }), ge.forEach(({ number: Ye, positions: P }) => {
      P.forEach((Q) => {
        const he = Q.partial ? "box-highlight box-partial" : "box-highlight";
        Ve += '<g class="' + he + '" data-box="' + Ye + '" aria-hidden="true">';
        const ye = Q.strings.find((Ue) => Ue.length), Le = (D(ye[0]) + D(ye.at(-1))) / 2;
        Ve += '<text class="box-number" x="' + Le + '" y="' + (V - 2) + '">' + Ye + "</text>", Q.strings.forEach((Ue, Je) => {
          if (!Ue.length) return;
          const xt = D(Ue[0]) - 16, ft = D(Ue.at(-1)) - D(Ue[0]) + 32;
          Ve += '<rect class="box-band" x="' + xt + '" y="' + (A(Je) - 14) + '" width="' + ft + '" height="28" rx="14"/>';
        }), Ve += "</g>";
      });
    }), l.forEach((Ye, P) => {
      const Q = A(P);
      rt[P] && !At ? Ve += '<text class="muted-mark" x="' + z + '" y="' + (Q + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : rt[P] && Ie === 0 || (Ve += '<line x1="' + (M + 4) + '" y1="' + Q + '" x2="' + (w - 4) + '" y2="' + Q + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ve += '<text x="7" y="' + (Q + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[P] + "</text>";
    }), xe && be && be.fret >= 1 && be.fret <= ae) {
      const Ye = A(be.from), P = A(be.to), Q = Math.min(Ye, P) - 6, he = Math.max(Ye, P) + 6;
      Ve += '<rect class="barre-indicator" x="' + (D(be.fret) - 7) + '" y="' + Q + '" width="14" height="' + (he - Q) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Ge && (Ve += '<g class="fret-targets">', l.forEach((Ye, P) => {
      for (let Q = 0; Q <= ae; Q++) {
        const he = Q ? y[P] + "-kieli, " + Q + ". nauha" : "vapaa " + y[P] + "-kieli", ye = Q ? I : w;
        Ve += '<rect class="fret-target" role="button" tabindex="0" data-string="' + P + '" data-fret="' + Q + '" data-midi="' + (Ye + Q) + '" aria-label="' + he + '" x="' + (D(Q) - ye / 2) + '" y="' + (A(P) - F / 2) + '" width="' + ye + '" height="' + F + '" fill="transparent"/>';
      }
    }), Ve += "</g>"), ($e ?? []).forEach(({ string: Ye, fret: P, label: Q, kind: he }) => {
      Ve += '<g class="octave-note octave-' + he + '">', Ve += '<circle cx="' + D(P) + '" cy="' + A(Ye) + '" r="' + R + '"/>', Ve += '<text x="' + D(P) + '" y="' + (A(Ye) + 3.5) + '" font-size="' + (Q.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Q + "</text>", Ve += "</g>";
    }), xe && (Ve += '<g class="grip-notes">'), ($e ? [] : l).forEach((Ye, P) => {
      for (let Q = 0; Q <= ae; Q++) {
        const he = (Ye + Q) % 12;
        if (!(he in ze) || xe && xe[P] !== Q || _e && !it.some(({ strings: ft }) => {
          const an = ft[P];
          return an.length > 0 && Q >= an[0] && Q <= an.at(-1);
        })) continue;
        const ye = ze[he], Le = ye.deg === "1", Ue = ye.added ? "#f0a13c" : Le ? "#4b2fd6" : "#6d4aff", Je = ye.added ? "#1a1430" : "#fff";
        ye.deg === ke && (Ve += '<circle class="focus-note" cx="' + D(Q) + '" cy="' + A(P) + '" r="14.5"/>');
        const xt = xe ? ' data-string="' + (P + 1) + '" data-fret="' + Q + '" data-degree="' + ye.deg + '"' : "";
        Ve += "<circle" + xt + ' cx="' + D(Q) + '" cy="' + A(P) + '" r="' + R + '" fill="' + Ue + '" stroke="' + (Le ? "#fff" : "#1a1430") + '" stroke-width="' + (Le ? 2.5 : 1) + '"/>', Ve += '<text x="' + D(Q) + '" y="' + (A(P) + 3.5) + '" font-size="' + (ye.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Je + '" text-anchor="middle">' + ye.deg + "</text>";
      }
    }), xe && (Ve += "</g>"), At && rt.forEach((Ye, P) => {
      if (!Ye) return;
      const Q = D(Ie), he = A(P);
      Ve += '<g class="muted-mark grip-mute" data-string="' + (P + 1) + '" data-fret="' + Ie + '">', Ve += '<circle cx="' + Q + '" cy="' + he + '" r="9" fill="' + (Ie === 0 ? "#2a2338" : "#231a12") + '"/>', Ve += '<text x="' + Q + '" y="' + (he + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ve += "</g>";
    }), Ve += "</svg>", Ve;
  }
  return {
    neckStyle: E,
    neckSurface: Z,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: l,
    PENT_MAJ: g,
    SCALES: x,
    noteName: re,
    scaleNotes: Ee,
    scaleTriads: T,
    triadGrips: N,
    chordGrip: Te,
    renderChordDiagram: H,
    selectionFromURL: me,
    selectionHref: Me,
    renderBoard: De,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: le,
    syncBoxSystem: de,
    fingeringBoxes: G,
    boxOptions: ee,
    revealPositions: ue
  };
})();
globalThis.MusicMapFretboard = cv;
function Hl(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function dv(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function hv(r) {
  const i = dv(r), s = Math.round(i), l = (i - s) * 100;
  return { midi: s, cents: l };
}
const Be = globalThis.MusicMapFretboard, Ze = (r) => (r % 12 + 12) % 12, fv = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], mv = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Fe = (r, i = !1, s = !1) => (i ? mv : fv)[Ze(r)] + (s ? Math.floor(r / 12) - 1 : ""), hi = (r) => Be.CHROM[Ze(r)], vs = (r, i, s) => Be.noteName(Ze(r), i, s);
function pv(r, i) {
  const s = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ze(r) < 2 ? s - 1 : i[0] === "C" && Ze(r) > 9 ? s + 1 : s;
}
const sn = ["ohut E", "B", "G", "D", "A", "paksu E"], Pu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], kf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], vv = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Ii = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, We = (r, i) => ({ string: r, fret: i, midi: Be.OPEN_PITCHES[r] + i });
function Sr(r, i, s) {
  return [...r].sort((l, c) => l - c).flatMap((l) => Array.from({ length: Math.max(0, s - i + 1) }, (c, d) => We(l, i + d)));
}
const tt = (r) => `${r.string}:${r.fret}`, $i = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, yf = (r, i) => i === "maj" ? `${hi(r)}-duurisointu` : i === "min" ? `${hi(r)}-mollisointu` : `${hi(r)}7-sointu`, ks = [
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
], xh = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function gf(r, i) {
  const s = xh[i] ?? xh.E, l = Ze(r - s.root);
  return s.frets.flatMap((c, d) => c === null ? [] : [We(d, c + l)]);
}
const cu = "writes", xf = "writeRevision", jf = "writeId", Fi = 2e3, kv = 5e3, wf = 2e3;
let Pi;
function ws() {
  if (Pi) return Pi;
  const r = new Promise((i, s) => {
    let l = !0;
    const c = () => {
      l = !1, clearTimeout(f);
    }, d = (k) => {
      c(), s(new Error(k));
    }, f = setTimeout(() => d("Selaintietokanta ei vastannut."), Fi), m = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (y) => {
        l ? y.oldVersion === 0 && k.result.createObjectStore(cu) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const y = k.result;
        if (!l) {
          y.close();
          return;
        }
        c(), y.onversionchange = y.onclose = () => {
          y.close(), Pi === r && (Pi = void 0);
        }, i(y);
      }, k.onerror = k.onblocked = m;
    } catch {
      m();
    }
  });
  return Pi = r, r.catch(() => {
    Pi === r && (Pi = void 0);
  }), r;
}
const yv = new Uint32Array([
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
function fi(r) {
  const i = new TextEncoder().encode(r), s = i.length + 9 + 63 >>> 6, l = new Uint32Array(s * 16);
  for (let m = 0; m < i.length; m++) l[m >>> 2] |= i[m] << 24 - (m & 3) * 8;
  l[i.length >>> 2] |= 128 << 24 - (i.length & 3) * 8;
  const c = i.length * 8;
  l[s * 16 - 1] = c >>> 0, l[s * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), f = new Uint32Array(64);
  for (let m = 0; m < s; m++) {
    for (let S = 0; S < 16; S++) f[S] = l[m * 16 + S];
    for (let S = 16; S < 64; S++) {
      const I = f[S - 15], F = f[S - 2];
      f[S] = f[S - 16] + ((I >>> 7 | I << 25) ^ (I >>> 18 | I << 14) ^ I >>> 3) + f[S - 7] + ((F >>> 17 | F << 15) ^ (F >>> 19 | F << 13) ^ F >>> 10);
    }
    let k = d[0], y = d[1], v = d[2], g = d[3], x = d[4], E = d[5], M = d[6], w = d[7];
    for (let S = 0; S < 64; S++) {
      const I = w + ((x >>> 6 | x << 26) ^ (x >>> 11 | x << 21) ^ (x >>> 25 | x << 7)) + (x & E ^ ~x & M) + yv[S] + f[S] | 0, F = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & y ^ k & v ^ y & v) | 0;
      w = M, M = E, E = x, x = g + I | 0, g = v, v = y, y = k, k = I + F | 0;
    }
    d[0] += k, d[1] += y, d[2] += v, d[3] += g, d[4] += x, d[5] += E, d[6] += M, d[7] += w;
  }
  return Array.from(d, (m) => m.toString(16).padStart(8, "0")).join("");
}
function vr(r) {
  try {
    const i = JSON.parse(r ?? "null"), s = i?.[xf];
    return {
      version: i?.version,
      id: i?.[jf],
      revision: Number.isSafeInteger(s) && s > 0 ? s : void 0
    };
  } catch {
    return {};
  }
}
function gv(r, i, s) {
  return i === void 0 ? r : { ...r, [xf]: i, [jf]: s };
}
function xv(r) {
  return r ? "revision" in r ? { last: { ...r, version: vr(r.raw ?? null).version } } : r : {};
}
function Ba(r, i) {
  return r.revision === i.revision && r.id === i.id;
}
function Mn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function eo(r, i, s, l) {
  return new Promise((c, d) => {
    const f = s - Date.now();
    if (f <= 0) {
      d(Mn());
      return;
    }
    const m = r.transaction(cu, "readwrite", { durability: "strict" });
    let k = !0, y;
    const v = () => {
      k = !1, clearTimeout(x);
    }, g = (E) => {
      if (k) {
        v();
        try {
          m.abort();
        } catch {
        }
        d(E);
      }
    }, x = setTimeout(() => g(Mn()), f);
    m.oncomplete = () => {
      k && (v(), c(y));
    }, m.onabort = () => {
      k && (v(), d(m.error ?? Mn()));
    };
    try {
      const E = m.objectStore(cu), M = E.get(i);
      M.onsuccess = () => {
        if (k) {
          if (Date.now() >= s) {
            g(Mn());
            return;
          }
          try {
            y = l(xv(M.result), E);
          } catch (w) {
            g(w);
          }
        }
      };
    } catch (E) {
      g(E);
    }
  });
}
function Ru(r, i) {
  if (r === null) return "tyhja";
  let s;
  try {
    s = JSON.parse(r);
  } catch {
    return "rikkinainen";
  }
  return !s || typeof s != "object" || Array.isArray(s) ? "rikkinainen" : i ? i.includes(s.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function jv(r, i) {
  const s = new Set((r.known ?? []).map((c) => c.digest)), l = r.confirmed?.predecessor;
  return l && s.add(l), i !== void 0 && s.add(fi(i)), s;
}
function du(r, i, s, l, c) {
  if (s === i) return { kind: "ajantasainen" };
  if (s === null) return { kind: "puuttuu" };
  const d = fi(s);
  if (jv(r, c).has(d)) return { kind: "vanhempi", digest: d };
  const f = r.kept?.find((k) => k.digest === d);
  if (f) return { kind: f.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const m = Ru(s, l);
  return { kind: m === "tunnettu" ? "eriava" : m === "tyhja" ? "puuttuu" : m, digest: d };
}
const hu = (r) => r === "eriava" || r === "tuntematon" || r === "rikkinainen";
function za(r, i, s, l, c) {
  const d = r ?? [];
  return d.some((f) => f.digest === s) ? d : [...d, { digest: s, raw: i, reason: l, at: Date.now(), revision: c }].slice(-3);
}
function Wl(r, ...i) {
  let s = r ?? [];
  for (const l of i)
    l && !s.some((c) => c.digest === l.digest) && (s = [...s, l]);
  return s.slice(-16);
}
function fr(r, i, s, l) {
  const c = {
    raw: s,
    mirrored: i === "ajantasainen",
    mirror: i,
    kept: (r.kept ?? []).map(({ digest: d, reason: f, at: m, raw: k }) => ({ digest: d, reason: f, at: m, bytes: k.length }))
  };
  return r.ambiguous && (c.ambiguous = r.ambiguous), l && (c.unknown = l), c;
}
function Oi(r) {
  const i = {};
  for (const [s, l] of Object.entries(r))
    l !== void 0 && !(Array.isArray(l) && !l.length) && (i[s] = l);
  return i;
}
function Sf(r, i, s) {
  const l = vr(i), c = r.intent;
  let d = r.ambiguous;
  const f = Math.max(r.last?.revision ?? 0, c?.revision ?? 0, l.revision ?? 0), m = Date.now() - s >= wf;
  if (c && Ba(c, l)) return { raw: i, floor: f, ambiguous: d };
  if (c) {
    if (!m) return { raw: i, floor: f, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: i === null ? null : fi(i), at: Date.now() };
  }
  const k = r.last;
  return !k || Ba(k, l) ? { raw: i, floor: f, ambiguous: d } : k.raw !== void 0 && Ba(k, vr(k.raw)) ? { raw: k.raw, floor: f, ambiguous: d, predecessor: k.predecessor, authoritative: !0 } : m ? (d ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: i === null ? null : fi(i), at: Date.now() }, { raw: i, floor: f, ambiguous: d }) : { raw: i, floor: f, ambiguous: d, wait: !0 };
}
const Ef = /* @__PURE__ */ Symbol("näkyvyysraja");
function Nf(r, i) {
  try {
    return r.getItem(i);
  } catch {
    return;
  }
}
function wv(r, i, s, l, c, d, f, m) {
  const k = Nf(l, s);
  if (m.forget && k === void 0) throw Mn();
  const y = r.confirmed;
  let { kept: v, known: g, ambiguous: x } = r, E, M;
  if (y) {
    if (E = y.raw, M = y.revision, k !== void 0) {
      const R = du(r, y.raw, k, m.versions);
      hu(R.kind) && (v = za(v, k, R.digest, R.kind, y.revision));
    }
    g = Wl(
      g,
      { revision: y.revision, digest: y.digest ?? fi(y.raw) },
      y.predecessor ? { revision: 0, digest: y.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Mn();
    const R = Sf(r, k, f);
    if (R.wait) return Ef;
    if ({ raw: E, floor: M, ambiguous: x } = R, R.authoritative) {
      const z = du(r, E, k, m.versions, R.predecessor);
      hu(z.kind) && (v = za(v, k, z.digest, z.kind, M));
    }
  }
  const w = E === null ? null : y?.digest ?? fi(E);
  !y && w && (g = Wl(g, { revision: vr(E).revision ?? 0, digest: w }));
  const S = Ru(E, m.versions);
  if (m.replace !== void 0 ? m.replace !== w : S === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const I = Math.max(M, vr(E).revision ?? 0, x?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(I)) throw Mn();
  const F = c(E, I, d);
  if (F === void 0) {
    const R = Oi(y ? { ...r, kept: v, known: r.known } : { ...r, intent: x && r.intent ? void 0 : r.intent, ambiguous: x, kept: v });
    return JSON.stringify(R) !== JSON.stringify(Oi(r)) && i.put(R, s), { raw: E };
  }
  if (!Ba({ revision: I, id: d }, vr(F))) throw Mn();
  if (E !== null && (S === "tuntematon" || S === "rikkinainen") && (v = za(v, E, w, S, M)), m.forget) {
    const R = [...r.kept ?? [], ...v ?? []].filter((z) => z.reason !== "tuntematon");
    g = Wl(g, ...R.map((z) => ({ revision: 0, digest: z.digest }))), v = void 0, x = void 0;
  }
  return i.put(Oi({
    confirmed: { revision: I, id: d, raw: F, predecessor: w, mirrored: !1, digest: fi(F) },
    known: g,
    kept: v,
    ambiguous: x
  }), s), { raw: F };
}
const Cf = /* @__PURE__ */ Symbol("julkaise uudelleen");
function Sv(r, i, s, l, c, d) {
  const f = r.confirmed, m = Nf(l, s);
  if (!f) {
    if (m === void 0) throw Mn();
    const g = Sf(r, m, d), E = Ru(g.raw, c.versions) === "tuntematon" && g.raw !== null ? { digest: fi(g.raw), where: "tallenne" } : void 0;
    return fr(
      { ...r, ambiguous: g.wait ? r.ambiguous : g.ambiguous },
      g.raw === m ? "ajantasainen" : "odottaa",
      g.raw,
      E
    );
  }
  if (m === void 0) return fr(r, "lukuvirhe", f.raw);
  const k = du(r, f.raw, m, c.versions), y = c.forget && (k.kind === "eriava" || k.kind === "rikkinainen");
  if (hu(k.kind) && !y && !r.kept?.some((g) => g.digest === k.digest))
    return i.put(Oi({ ...r, kept: za(r.kept, m, k.digest, k.kind, f.revision) }), s), Cf;
  if (k.kind === "tuntematon" && c.replace !== k.digest)
    return fr(r, "tuntematon", f.raw, { digest: k.digest, where: "peili" });
  if (k.kind !== "ajantasainen")
    try {
      l.setItem(s, f.raw);
    } catch {
      return fr(r, "odottaa", f.raw);
    }
  const v = f.mirrored ? r : { ...r, confirmed: { ...f, mirrored: !0 } };
  return v !== r && i.put(Oi(v), s), fr(v, "ajantasainen", f.raw);
}
async function to(r, i, s, l, c = {}) {
  const d = Date.now();
  for (let f = 0; f < 3; f++) {
    const m = await eo(r, i, l, (k, y) => Sv(k, y, i, s, c, d));
    if (m !== Cf) return m;
  }
  throw Mn();
}
const Ev = (r) => new Promise((i) => setTimeout(i, r));
function Nv(r, i, s, l = {}) {
  return Ss(r, async () => {
    const c = await ws();
    return to(c, r, i, Date.now() + Fi, { versions: l.versions });
  }, s);
}
function Cv(r, i, s, l, c = {}) {
  return Ss(r, async () => {
    const d = await ws(), f = Date.now();
    let m = f + Fi;
    const k = crypto.randomUUID();
    let y;
    for (; !y; ) {
      const v = await eo(
        d,
        r,
        m,
        (g, x) => wv(g, x, r, i, s, k, f, c)
      );
      v !== Ef ? y = v : (m = Math.max(m, f + wf + Fi), await Ev(25));
    }
    try {
      return await to(d, r, i, Math.max(m, Date.now() + 500), c);
    } catch {
      return { ...fr({}, "odottaa", y.raw), unread: !0 };
    }
  }, l);
}
function Tv(r, i) {
  return Ss(r, async () => {
    const s = await ws();
    return eo(s, r, Date.now() + Fi, (l) => ({ copies: l.kept ?? [], ambiguous: l.ambiguous }));
  }, i);
}
function Mv(r) {
  const i = { digests: r.kept.filter((s) => s.reason !== "tuntematon").map((s) => s.digest) };
  if (r.ambiguous) {
    const { kind: s, revision: l, id: c } = r.ambiguous;
    i.ambiguous = { kind: s, revision: l, id: c };
  }
  return i;
}
const bv = (r, i) => r.kind === i.kind && r.revision === i.revision && r.id === i.id;
function _v(r, i, s, l, c = {}) {
  return Ss(r, async () => {
    const d = await ws(), f = Date.now() + Fi, m = new Set(s.digests);
    return await eo(d, r, f, (k, y) => {
      const v = k.kept?.filter((x) => !m.has(x.digest)), g = k.ambiguous && s.ambiguous && bv(k.ambiguous, s.ambiguous) ? void 0 : k.ambiguous;
      (v?.length !== k.kept?.length || g !== k.ambiguous) && y.put(Oi({ ...k, kept: v, ambiguous: g }), r);
    }), to(d, r, i, f, { versions: c.versions });
  }, l);
}
function Av(r, i, s, l, c = {}) {
  return Ss(r, async () => {
    const d = await ws();
    return to(d, r, i, Date.now() + Fi, { versions: c.versions, replace: s });
  }, l);
}
async function Ss(r, i, s) {
  if (!s) return i();
  const l = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((f, m) => {
      d = setTimeout(() => {
        m(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), l.abort();
      }, kv), s.request(r, { signal: l.signal }, () => {
        if (!l.signal.aborted)
          return c = !0, clearTimeout(d), i().then(f, m);
      }).catch(m);
    });
  } catch (f) {
    if (clearTimeout(d), c || l.signal.aborted) throw f;
    return i();
  }
}
const Va = {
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
}, ci = (r, i, s, l) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(s, r)) : l, Cn = (r, i, s) => i.includes(r) ? r : s;
function ys(r) {
  const i = { ...Va };
  i.mode = Cn(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((s) => Number.isInteger(s) && s >= 0 && s <= 5))].sort((s, l) => s - l) : i.strings, i.strings.length || (i.strings = [...Va.strings]), i.min = Math.round(ci(r.min, 0, 24, i.min)), i.max = Math.round(ci(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const s of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[s] == "boolean" && (i[s] = r[s]);
  return i.check = Cn(r.check, ["class", "pitch"], i.check), i.input = Cn(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(ci(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Be.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(ci(r.box, 0, 5, i.box)), i.order = Cn(r.order, ["random", "up", "down"], i.order), i.chord = Cn(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = Cn(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = Cn(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((s) => Number.isInteger(s) && s >= 1 && s <= 12))].sort((s, l) => s - l) : i.intervals, i.intervals.length || (i.intervals = [...Va.intervals]), i.direction = Cn(r.direction, ["up", "down", "both"], i.direction), i.hints = Cn(r.hints, ["off", "always", "fade"], i.hints), i.activity = Cn(r.activity, ["play", "degree"], i.activity), i.minRms = ci(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = ci(r.clarity, 0.85, 0.99, i.clarity), i.stability = ci(r.stability, 120, 800, i.stability), i.cents = ci(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function jh(r, i) {
  const s = new URLSearchParams(r), l = { ...i };
  for (const [c, d] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    s.has(c) && Object.assign(l, { [d]: s.get(c) });
  for (const [c, d] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    s.has(c) && (l[d] = Number(s.get(c)));
  s.has("kielet") && (l.strings = s.get("kielet").split(",").map((c) => Number(c) - 1)), s.has("intervallit") && (l.intervals = s.get("intervallit").split(",").map(Number));
  for (const [c, d] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    s.has(c) && (l[d] = s.get(c) === "1");
  if (s.has("toonikka")) {
    const c = s.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), d = c.charAt(0).toUpperCase() + c.slice(1), f = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Be.CHROM.indexOf(d), f.indexOf(d), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(d));
    m >= 0 && (l.root = m);
  }
  return ys(l);
}
function Pv(r) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: r.mode,
    toonikka: Be.CHROM[r.root],
    asteikko: r.scale,
    alku: String(r.min),
    loppu: String(r.max),
    boksi: String(r.box),
    kierros: String(r.rounds),
    tarkistus: r.check,
    muoto: r.shape,
    sointu: r.chord,
    jarjestys: r.order,
    vastaus: r.input,
    vihjeet: r.hints,
    tehtava: r.activity,
    sointuaste: r.chordTone,
    suunta: r.direction,
    kielet: r.strings.map((i) => i + 1).join(","),
    intervallit: r.intervals.join(","),
    kromaattinen: r.accidentals ? "1" : "0",
    alennukset: r.flats ? "1" : "0",
    kertaus: r.weak ? "1" : "0",
    vertailu: r.reference ? "1" : "0"
  });
}
const Di = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Bn = (r) => r.mode === "scale" && r.order !== "random", Tf = (r) => ["note", "degree"].includes(Di(r)) ? "class" : Bn(r) ? "pitch" : r.check, Ia = (r) => Di(r) === "mic", Fn = "musiikin-kartta:harjoittelu", Lu = 3, us = [1, 2, Lu], Ka = () => ({ version: Lu, settings: { ...Va }, stats: {}, recent: [], sessions: [] }), Mf = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, fn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function Rv(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => fn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || fn(r.errors)) && (r.ema === void 0 || fn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || fn(r.emaMs));
}
function Lv(r) {
  return !!r && typeof r.id == "string" && fn(r.count) && fn(r.first) && r.first <= r.count && fn(r.ms) && fn(r.at) && (r.solo === void 0 || fn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || fn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Gl(r) {
  if (!r) return Ka();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((f) => !Rv(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !fn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !Lv(f)))) throw new Error("Virheellisiä kierroksia");
  const s = i.version < 3, l = ys(i.settings ?? {}), c = s && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (l.hints = "off");
  const d = {
    version: Lu,
    settings: l,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (d.notice = "hints-default"), fn(i.replacedAt) && (d.replacedAt = i.replacedAt), d;
}
const wh = 2500, Ov = 8e3, Sh = 0.3, gs = (r) => r.ema ?? r.correct / r.attempts, xs = (r) => r.emaMs ?? r.totalMs / r.attempts;
function Ou(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (xs(r) - wh) / (Ov - wh)));
  return gs(r) * 0.65 + i * 0.35;
}
function $v(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - Ou(r)) * 3;
}
class Eh {
  constructor(i, s) {
    this.storage = i, this.locks = s;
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
  data = Ka();
  warning = "";
  /** Talletetut eriävät kopiot, epäselvä vanha aie ja tuntematon versio (UUSI-01.4). */
  evidence = { mirror: "ajantasainen", kept: [] };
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
    this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
  }
  subscribe(i) {
    return this.listeners.add(i), () => {
      this.listeners.delete(i);
    };
  }
  get unconfirmedResults() {
    return [...this.pending.values()].filter(({ failed: i, result: s }) => i && s.at > (this.data.replacedAt ?? -1) && !this.data.recent.some((l) => l.id === s.id)).map(({ result: i }) => ({ result: i }));
  }
  show(i) {
    this.data = Gl(i), this.cached = i;
  }
  applyResult(i) {
    const { mirror: s, kept: l, ambiguous: c, unknown: d } = i;
    this.evidence = i.unread ? { ...this.evidence, mirror: s } : { mirror: s, kept: l, ambiguous: c, unknown: d }, this.stored = i.raw;
    try {
      this.show(i.raw);
    } catch {
      this.warning = "Selaimessa on tuntematon tai vioittunut harjoitustallenne. Sitä ei korvata tavallisella tallennuksella. Tämän käynnin vastaukset voi ladata erikseen.";
      return;
    }
    for (const [f, m] of this.pending)
      (m.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((k) => k.id === f)) && this.pending.delete(f);
    this.warning = s === "ajantasainen" || s === "tuntematon" ? "" : "Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  /** Lukee vahvistetun sisällön. false = lukua ei saatu vahvistettua. */
  async recovered() {
    if (!this.storage) return !1;
    try {
      return this.applyResult(await Nv(Fn, this.storage, this.locks, { versions: us })), !0;
    } catch {
      return this.warn(), !1;
    }
  }
  async recover() {
    await this.recovered();
  }
  evidenceAction(i) {
    const s = this.storage;
    return !s || !this.ordered ? Promise.resolve() : (this.queue = this.queue.then(async () => {
      try {
        this.applyResult(await i(s));
      } catch {
        this.warn();
      }
      this.notify();
    }), this.queue);
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne yhtenä vientitiedostona. */
  async evidenceExport() {
    const { copies: i, ambiguous: s } = await Tv(Fn, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: Fn,
      exportedAt: Date.now(),
      copies: i.map(({ reason: l, at: c, revision: d, digest: f, raw: m }) => ({ reason: l, at: c, revision: d, digest: f, raw: m })),
      ambiguous: s ?? null,
      current: this.evidence.unknown?.where === "tallenne" ? this.stored : null
    };
  }
  /** Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Myöhemmin talletetut säilyvät. */
  forgetEvidence(i) {
    return this.evidenceAction((s) => _v(Fn, s, i, this.locks, { versions: us }));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const i = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return i ? this.evidenceAction((s) => Av(Fn, s, i, this.locks, { versions: us })) : Promise.resolve();
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const i = this.evidence.unknown?.where === "tallenne" ? this.evidence.unknown.digest : void 0;
    if (!i) return Promise.resolve();
    const s = Date.now();
    return this.edit((l) => ({ ...Ka(), settings: l.settings, replacedAt: s }), void 0, !0, { replace: i });
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(i, s, l = !1, c = {}, d) {
    const f = () => {
      const y = s && this.pending.get(s);
      y && (y.failed = !0), this.warn(), d?.();
    }, m = (y, v, g) => {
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
        if (w !== void 0 && !us.includes(w) && c.replace === void 0) throw M;
        x = this.data;
      }
      const E = i(x);
      return E && JSON.stringify(gv(E, v, g));
    };
    if (!this.ordered || !this.storage) {
      try {
        const y = m(this.storage?.getItem(Fn) ?? this.cached);
        y !== void 0 && this.storage ? (this.storage.setItem(Fn, y), this.show(y)) : y !== void 0 && typeof window > "u" ? this.show(y) : !this.storage && typeof window < "u" && f(), s && (this.storage || typeof window > "u") && this.pending.delete(s);
      } catch {
        f();
      }
      this.notify();
      return;
    }
    const k = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await Cv(Fn, k, m, this.locks, { ...c, versions: us })), s && this.pending.delete(s);
      } catch {
        f();
      }
      this.notify();
    }), this.queue;
  }
  settings(i, s = this.data.settings) {
    const l = Object.keys(i).filter((d) => JSON.stringify(i[d]) !== JSON.stringify(s[d])), c = Object.fromEntries(l.map((d) => [d, i[d]]));
    return this.edit((d) => ({ ...d, settings: ys({ ...d.settings, ...c }) }));
  }
  dismissNotice() {
    return this.edit((i) => (delete i.notice, i));
  }
  record(i, s) {
    return this.pending.set(i.id, { result: i, failed: !1 }), this.notify(), this.edit((l) => {
      if (i.at <= (l.replacedAt ?? -1) || l.recent.some((k) => k.id === i.id)) return;
      const c = Mf(i), d = l.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, f = Number(i.first), m = {
        attempts: d.attempts + 1,
        correct: d.correct + f,
        errors: d.errors + i.errors,
        totalMs: d.totalMs + i.ms,
        lastSeen: i.at,
        ema: d.attempts ? gs(d) + Sh * (f - gs(d)) : f,
        emaMs: d.attempts ? xs(d) + Sh * (i.ms - xs(d)) : i.ms
      };
      return Object.defineProperty(l.stats, c, { value: m, writable: !0, configurable: !0, enumerable: !0 }), l.recent = [...l.recent, i].slice(-500), this.putSession(l, s?.(l.replacedAt, l.recent)), l;
    }, i.id);
  }
  putSession(i, s) {
    if (s)
      return i.sessions = [...i.sessions.filter((l) => l.id !== s.id), s].slice(-200), i;
  }
  session(i) {
    return this.edit((s) => this.putSession(s, typeof i == "function" ? i(s.replacedAt, s.recent) : i));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(i) {
    if (!i.trim()) throw new Error("Tyhjä tiedosto");
    const s = Gl(i), l = Date.now();
    return this.edit(() => ({ ...s, replacedAt: l }), void 0, !0);
  }
  /**
   * Poistaa tulokset ja tilastot. Asetukset säilyvät. Epäonnistumisen jälkeen vahvistettu sisältö luetaan uudelleen,
   * jotta käyttäjälle ei kerrota tietojen säilyneen, jos nollaus ehti vahvistua (UUSI-01.6, Y1).
   */
  async clearProgress() {
    const i = Date.now();
    let s = !1;
    await this.edit(
      (d) => ({ ...Ka(), settings: d.settings, replacedAt: i }),
      void 0,
      !0,
      { forget: !0 },
      () => {
        s = !0;
      }
    );
    const l = () => this.evidence.mirror === "odottaa" || this.evidence.mirror === "lukuvirhe";
    if (!s) return this.ordered && l() ? "peili-odottaa" : "poistettu";
    if (!this.ordered || !this.storage) return "ei-poistettu";
    let c = !1;
    return this.queue = this.queue.then(async () => {
      c = await this.recovered(), this.notify();
    }), await this.queue, c ? this.data.replacedAt !== i ? "ei-poistettu" : l() ? "peili-odottaa" : "poistettu" : "epavarma";
  }
}
const Iv = 4e3, Nh = 12, Fv = 1500;
function Dv(r, i) {
  const s = r.left + r.stickyLeft, l = r.right;
  let c = 0;
  if (i.left < s ? c = i.left - s - Nh : i.right > l && (c = i.right - l + Nh), c === 0) return null;
  const d = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(d - r.scrollLeft) < 1 ? null : d;
}
function Bv(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function bf(r, i, s, { stickySelector: l, enabled: c = !0, playback: d } = {}) {
  const f = _.useRef(0), m = _.useRef(!1), k = _.useRef(""), y = _.useRef(0), v = _.useRef(d);
  _.useEffect(() => {
    const g = r.current;
    if (!g || !c) return;
    const x = () => {
      f.current = Date.now() + Iv;
    }, E = () => {
      m.current = !0, x();
    }, M = () => {
      m.current && (m.current = !1, x());
    }, w = (S) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(S.key) && x();
    };
    return g.addEventListener("pointerdown", E, { passive: !0 }), g.addEventListener("touchstart", E, { passive: !0 }), g.addEventListener("wheel", x, { passive: !0 }), g.addEventListener("keydown", w), window.addEventListener("pointerup", M, { passive: !0 }), window.addEventListener("pointercancel", M, { passive: !0 }), window.addEventListener("touchend", M, { passive: !0 }), window.addEventListener("touchcancel", M, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", E), g.removeEventListener("touchstart", E), g.removeEventListener("wheel", x), g.removeEventListener("keydown", w), window.removeEventListener("pointerup", M), window.removeEventListener("pointercancel", M), window.removeEventListener("touchend", M), window.removeEventListener("touchcancel", M);
    };
  }, [r, c]), _.useLayoutEffect(() => {
    const g = d !== void 0 && !!d && d !== v.current;
    v.current = d, g && !m.current && (f.current = 0);
  }, [d]), _.useLayoutEffect(() => {
    d === void 0 && k.current === "" && s !== "" && Date.now() - y.current > Fv && !m.current && (f.current = 0), k.current !== "" && s === "" && (y.current = Date.now()), k.current = s;
    const g = r.current;
    if (!g || !c || !s || m.current || Date.now() < f.current) return;
    const x = g.querySelector(i);
    if (!x || l && x.closest(l)) return;
    const E = g.getBoundingClientRect(), M = x.getBoundingClientRect(), w = l ? g.querySelector(l) : null, S = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, I = {
      left: E.left,
      right: E.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: S
    }, F = Dv(I, M);
    if (F === null) return;
    const z = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Bv(I, M);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: F, behavior: z ? "auto" : "smooth" }) : g.scrollLeft = F;
  }, [r, i, s, l, c, d]);
}
const zv = new Set(Be.neckStyle.markers), Vv = Be.STRING_NAMES;
function fu({ string: r }) {
  return /* @__PURE__ */ o.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ o.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ o.jsx("strong", { children: Vv[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ o.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ o.jsx("small", { children: "paksuin" }) : null
  ] });
}
const _f = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Kv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Af({ min: r, max: i }) {
  return /* @__PURE__ */ o.jsx("thead", { children: /* @__PURE__ */ o.jsxs("tr", { children: [
    /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (s, l) => {
      const c = r + l;
      return /* @__PURE__ */ o.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ o.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : zv.has(c) ? /* @__PURE__ */ o.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function mi({ area: r, marks: i = [], mutedStrings: s = [], disabled: l = !1, onAnswer: c, caption: d = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: k, min: y, max: v } = r, g = Math.max(1, y), x = Math.max(0, v - g + 1), E = _.useMemo(() => {
    if (!x) return "";
    const A = 46, K = Be.neckStyle.rail + (g - 1) * A, Z = Be.neckSurface({ count: v, cell: A, row: A, firstY: A / 2 }), re = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${x * A} ${6 * A}" preserveAspectRatio="none">${Z}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(re)}")`;
  }, [g, x, v]), M = { "--cols": x, "--neck-surface": E }, [w, S] = _.useState({ string: Math.min(...k), fret: y }), I = _.useRef(null), F = new Map(i.map((A) => [tt(A), A])), R = i.map((A) => `${tt(A)}${A.kind}`).join(",");
  _.useEffect(() => {
    if (f !== "hints") return;
    const A = I.current, K = A?.querySelector(".target, .anchor");
    A && K && !K.matches("th.open-fret") && (A.scrollLeft += K.getBoundingClientRect().left - A.getBoundingClientRect().left - A.clientWidth / 2 + K.clientWidth / 2);
  }, [R, f]), _.useEffect(() => {
    f === "playing" && I.current && (I.current.scrollLeft = 0);
  }, [f, y, v]);
  const z = i.find((A) => A.kind === "playing");
  bf(I, ".playing", z ? tt(z) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
  const [V, Y] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const A = I.current;
    if (!A) return;
    const K = () => {
      const re = A.scrollLeft > 2, Ee = A.scrollLeft + A.clientWidth < A.scrollWidth - 2;
      Y((W) => W.left === re && W.right === Ee ? W : { left: re, right: Ee });
    };
    K(), A.addEventListener("scroll", K, { passive: !0 });
    const Z = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return Z?.observe(A), () => {
      A.removeEventListener("scroll", K), Z?.disconnect();
    };
  }, [R, y, v]);
  const D = k.includes(w.string) && w.fret >= y && w.fret <= v ? w : { string: Math.min(...k), fret: y };
  return /* @__PURE__ */ o.jsxs("div", { className: "fret-wrap" + (V.left ? " more-left" : "") + (V.right ? " more-right" : ""), children: [
    (V.left || V.right) && /* @__PURE__ */ o.jsxs("p", { className: "fret-scroll-hint", children: [
      V.left && /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      V.left && V.right ? "molemmilla puolilla" : V.right ? "oikealla" : "vasemmalla",
      V.right && /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ o.jsx("div", { ref: I, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ o.jsxs("table", { className: "practice-board note-board", style: M, children: [
      /* @__PURE__ */ o.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ o.jsx(Af, { min: g, max: v }),
      /* @__PURE__ */ o.jsx("tbody", { children: Be.OPEN_PITCHES.map((A, K) => /* @__PURE__ */ o.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: _f(K), children: [
        y > 0 && /* @__PURE__ */ o.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${sn[K]}${s.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ o.jsx(fu, { string: K }),
          s.includes(K) && /* @__PURE__ */ o.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        Sr([K], y, v).map((Z) => {
          const re = F.get(tt(Z)), Ee = `${sn[K]}-kieli, ${Ii(Z.fret)}`, W = Z.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ o.jsx(W, { scope: Z.fret === 0 ? "row" : void 0, className: `${Z.fret === 0 ? "open-fret " : ""}${re ? re.kind === "answer" ? "target" : re.kind : ""}`, children: /* @__PURE__ */ o.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": Z.fret,
              tabIndex: D.string === K && D.fret === Z.fret ? 0 : -1,
              onFocus: () => S(Z),
              onKeyDown: (oe) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(oe.key)) return;
                oe.preventDefault();
                const U = [...k].sort((ue, ee) => ue - ee), le = U.indexOf(K), de = oe.key === "ArrowUp" ? U[Math.max(0, le - 1)] : oe.key === "ArrowDown" ? U[Math.min(U.length - 1, le + 1)] : K, G = oe.key === "Home" ? y : oe.key === "End" ? v : Math.max(y, Math.min(v, Z.fret + (oe.key === "ArrowRight" ? 1 : oe.key === "ArrowLeft" ? -1 : 0)));
                oe.currentTarget.closest("table")?.querySelector(`button[data-string="${de}"][data-fret="${G}"]`)?.focus();
              },
              disabled: l || !k.includes(K),
              "aria-label": Ee + (re ? `, ${Kv[re.kind]}${re.label ? " " + re.label : ""}` : ""),
              onClick: () => c?.(Z),
              children: [
                Z.fret === 0 && /* @__PURE__ */ o.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ o.jsx(fu, { string: K }),
                  s.includes(K) && " ×"
                ] }),
                re ? /* @__PURE__ */ o.jsx("span", { className: "dot", children: re.label || "●" }) : null
              ]
            }
          ) }, Z.fret);
        })
      ] }, K)) })
    ] }) })
  ] });
}
function Uv({ area: r, stats: i, input: s, check: l, flats: c }) {
  const { strings: d, min: f, max: m } = r, k = `${s}:${l}:solo:notes:`;
  return /* @__PURE__ */ o.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ o.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ o.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ o.jsx(Af, { min: f, max: m }),
    /* @__PURE__ */ o.jsx("tbody", { children: Be.OPEN_PITCHES.map((y, v) => /* @__PURE__ */ o.jsxs("tr", { className: d.includes(v) ? "" : "unused", style: _f(v), children: [
      /* @__PURE__ */ o.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${sn[v]}`, children: /* @__PURE__ */ o.jsx(fu, { string: v }) }),
      Sr([v], f, m).map((g) => {
        const x = Object.hasOwn(i, k + tt(g)) ? i[k + tt(g)] : void 0, E = Ou(x), M = E === null ? "unseen" : x.attempts < 3 ? "few" : E >= 0.8 ? "strong" : E >= 0.5 ? "growing" : "weak", w = `${sn[v]}-kieli, ${Ii(g.fret)}, ${Fe(g.midi, c)}`, S = x ? `${Math.round(E * 100)} %, ${x.correct}/${x.attempts} heti oikein, viime aikoina ${Math.round(gs(x) * 100)} % ja ${(xs(x) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ o.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${M}`, title: `${w}: ${S}`, children: [
          /* @__PURE__ */ o.jsx("span", { "aria-hidden": "true", children: E === null ? "·" : x.attempts < 3 ? "?" : Math.round(E * 100) }),
          /* @__PURE__ */ o.jsxs("span", { className: "sr-only", children: [
            w,
            ": ",
            S
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const Hv = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", io = (r) => r.mode === "scale" ? Be.scaleNotes(Be.SCALES[r.scale]) : $i[r.mode === "caged" ? "maj" : r.chord].tones, Pf = (r) => Be.fingeringBoxes(r.root, Be.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Bi(r) {
  if (r.mode === "caged") {
    const i = gf(r.root, r.shape).map((s) => s.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = Pf(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function Wv(r) {
  const i = Bi(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function Es(r) {
  const i = Bi(r), s = Sr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return s.filter((d) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ze(d.midi)));
  if (r.mode === "caged") {
    const d = new Set(gf(r.root, r.shape).map(tt));
    return s.filter((f) => d.has(tt(f)));
  }
  if (r.mode === "interval") return s;
  const l = s.filter((d) => io(r).some(([f]) => Ze(d.midi - r.root) === f));
  if (r.mode !== "scale" || !r.box) return l;
  const c = Pf(r);
  return l.filter((d) => {
    const f = c.strings[d.string];
    return f.length > 0 && d.fret >= f[0] && d.fret <= f.at(-1);
  });
}
function Rf(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((l) => r.intervals.map((c) => ({
    iv: c,
    direction: l,
    pairs: i.flatMap((d) => i.filter((f) => f.midi === d.midi + (l === "down" ? -c : c)).map((f) => ({ reference: d, target: f })))
  }))).filter((l) => l.pairs.length);
}
function Gv(r) {
  const i = io(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, s]) => s.endsWith(r.chordTone));
}
function mu(r) {
  const i = Es(r), s = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : s}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${s}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${s}`;
  const l = Gv(r).filter(([c]) => !i.some((d) => Ze(d.midi - r.root) === c));
  return l.length ? `Valitulta alueelta puuttuu soinnun ${l.map(([, c]) => c + ". aste").join(" ja ")}. ${s}` : r.mode === "interval" && !Rf(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Bn(r) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${s}` : null;
}
function Qv(r, i) {
  const s = [...new Map([...i].sort((l, c) => l.midi - c.midi || l.string - c.string).map((l) => [l.midi, l])).values()];
  return r.order === "down" ? s.reverse() : s;
}
function Lf(r) {
  return Bn(r) ? new Set(Es(r).map((i) => i.midi)).size : r.rounds;
}
function Yv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function hr(r, i, s = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const l = i.reduce((f, m) => f + m, 0), c = Math.min(0.999999999, Math.max(0, s()));
  if (!(l > 0)) return r[Math.floor(c * r.length)];
  let d = c * l;
  for (let f = 0; f < r.length; f++)
    if (d -= i[f], d < 0) return r[f];
  return r.at(-1);
}
const Ch = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function Ri(r, i) {
  const s = r.filter((l) => !i(l));
  return s.length ? s : r;
}
function Jv(r, i, s = {}, l, c = Math.random) {
  const d = mu(r);
  if (d) throw new Error(d);
  const f = Tf(r), m = Di(r), k = f === "pitch", y = (D) => r.weak ? $v(s[Mf({ input: m, check: f, hint: !1, item: D })]) : 1, v = (D) => hr(D, D.map(() => 1), c), g = Es(r), x = { check: f, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const D = Ri(g, (Z) => !!l && tt(Z) === tt(l.position)), A = hr(D, D.map((Z) => y(`notes:${tt(Z)}`)), c), K = Fe(A.midi, r.flats, k);
    return {
      ...x,
      position: A,
      midi: A.midi,
      name: K,
      item: `notes:${tt(A)}`,
      prompt: `Etsi ${K} ${Pu[A.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const D = (re) => `ear-note:${Ze(re.midi)}${r.reference ? ":ref" : ""}`, A = Ri(g, (re) => !!l && Ze(re.midi) === Ze(l.midi)), K = hr(A, A.map((re) => y(D(re))), c), Z = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...x,
      position: K,
      midi: K.midi,
      name: Fe(K.midi, r.flats),
      item: D(K),
      choices: "note",
      reference: Z,
      sound: Z === void 0 ? [K.midi] : [Z, K.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const D = Ri(g, (K) => !!l && K.midi === l.midi), A = hr(D, D.map((K) => y(`repeat:${K.midi}`)), c);
    return {
      ...x,
      position: A,
      midi: A.midi,
      name: Fe(A.midi, r.flats, !0),
      item: `repeat:${A.midi}`,
      sound: [A.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const D = Ri(Rf(r, g), (Z) => l?.interval === Z.iv && l?.direction === Z.direction), A = hr(D, D.map((Z) => y(`interval:${Z.iv}:${Z.direction}`)), c), K = v(Ri(A.pairs, (Z) => l?.reference === Z.reference.midi));
    return {
      ...x,
      position: K.target,
      midi: K.target.midi,
      name: Fe(K.target.midi, r.flats, !0),
      item: `interval:${A.iv}:${A.direction}`,
      interval: A.iv,
      direction: A.direction,
      reference: K.reference.midi,
      sound: [K.reference.midi, K.target.midi],
      prompt: `Kuulet ${A.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Fe(K.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const E = io(r);
  let M, w = 0;
  if (Bn(r)) {
    const D = Qv(r, g);
    w = D.length, M = D[i % D.length];
  } else {
    const D = E.filter(([Z]) => g.some((re) => Ze(re.midi - r.root) === Z)), A = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [E[i % E.length]] : E.filter(([, Z]) => Z.endsWith(r.chordTone)) : Ri(D, ([Z]) => l?.interval === Z), [K] = hr(A, A.map(([Z]) => y(Ch(r, Z))), c);
    M = v(Ri(g.filter((Z) => Ze(Z.midi - r.root) === K), (Z) => !!l && tt(Z) === tt(l.position)));
  }
  const S = Ze(M.midi - r.root), I = E.find(([D]) => D === S)[1], F = vs(r.root, S, I), R = k ? F + pv(M.midi, F) : F, z = r.mode === "scale" ? `${hi(r.root)}-${Be.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${hi(r.root)}-duurisointu, ${r.shape}-muoto` : yf(r.root, r.chord), V = r.mode !== "caged" && r.activity === "degree", Y = V ? `${z}: mikä aste on ${F}?` : w ? `${z} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % w + 1}/${w}: ${I}. aste (${R}).` : `${z}: etsi ${I}. aste${k ? ` (${R})` : ""}.`;
  return {
    ...x,
    position: M,
    midi: M.midi,
    name: R,
    item: Ch(r, S),
    prompt: Y,
    degree: I,
    interval: S,
    choices: V ? "degree" : "position"
  };
}
function pu(r, i, s) {
  return Number.isInteger(i) && (s === "class" ? Ze(r) === Ze(i) : r === i);
}
function Of(r, i, s) {
  return pu(i.midi, s.midi, i.check) ? r.mode === "notes" ? s.string === i.position.string : Hv(r) ? Es(r).some((l) => tt(l) === tt(s)) : !0 : !1;
}
function Xv(r, i) {
  const s = Bi(r);
  return Sr(s.strings, s.min, s.max).filter((l) => Of(r, i, l));
}
const $t = (r, i, s) => ({ ...r, label: i, kind: s }), Zv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function qv(r, i, s) {
  if (s <= 0) return { marks: [], text: "" };
  const l = s >= 2, c = Bi(r), d = Sr(c.strings, c.min, c.max), f = Xv(r, i);
  if (r.mode === "notes") {
    if (l) return { marks: f.map((I) => $t(I, i.name, "answer")), text: `${i.name} on ${kf[i.position.string]}: ${Ii(i.position.fret)}.` };
    const w = d.find((I) => I.string === i.position.string), S = Fe(w.midi, r.flats);
    return {
      marks: [$t(w, S, "anchor")],
      text: `Apupiste: ${vv[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${S}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return l ? { marks: [$t(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [$t(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${sn[i.position.string]}-kieli, ${Ii(i.position.fret)}.` };
  if (r.mode === "repeat")
    return l ? { marks: f.map((w) => $t(w, Fe(w.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${Pu[i.position.string]}.` };
  if (r.mode === "interval") {
    const w = Fe(i.reference, r.flats, !0), S = d.filter((I) => I.midi === i.reference).map((I) => $t(I, w, "anchor"));
    return l ? {
      marks: [...S, ...f.map((I) => $t(I, Fe(I.midi, r.flats, !0), "answer"))],
      text: `${Zv(ks[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${i.name}.`
    } : { marks: S, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = Es(r), k = io(r), y = (w) => k.find(([S]) => S === Ze(w.midi - r.root))?.[1] ?? "", v = vs(r.root, i.interval, i.degree), g = m.filter((w) => Ze(w.midi - r.root) === 0), x = (w) => f.some((S) => tt(S) === tt(w)), E = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return l ? { marks: m.map((w) => $t(w, y(w), x(w) ? "answer" : "shape")), text: E } : { marks: m.map((w) => $t(w, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const M = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const w = m.filter((S) => Ze(S.midi) === Ze(i.midi));
    return l ? { marks: [...(i.interval === 0 ? [] : g).map((S) => $t(S, "1", "anchor")), ...w.map((S) => $t(S, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: w.map((S) => $t(S, v, "shape")), text: `Katso ${M} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((S) => $t(S, "1", "anchor")), ...w.map((S) => $t(S, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return l ? { marks: [...g.filter((w) => !x(w)).map((w) => $t(w, "1", "anchor")), ...f.map((w) => $t(w, i.degree, "answer"))], text: E } : i.interval === 0 ? { marks: [], text: `1. aste on ${M} perussävel ${hi(r.root)}.` } : { marks: g.map((w) => $t(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class ek {
  constructor(i, s, l, c = () => performance.now(), d = Math.random) {
    this.settings = i, this.stats = s, this.record = l, this.now = c, this.random = d, this.total = Lf(i);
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
      this.question = Jv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Yv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
  answer(i, s, l, c = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const d = this.question;
    if (!(s === "degree" ? i === d.interval : s === "note" ? pu(d.midi, i, "class") : s === "board" ? !!l && Of(this.settings, d, l) : pu(d.midi, i, d.check)))
      return s === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = s === "board" ? l : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${tt(m)}` : d.item,
      mode: this.settings.mode,
      input: s,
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
    return m ? k.position = tt(m) : this.settings.mode === "notes" && (k.position = tt(d.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function vu(r) {
  const i = r.filter((s) => !s.hint);
  return {
    count: r.length,
    first: r.filter((s) => s.first).length,
    solo: i.length,
    soloFirst: i.filter((s) => s.first).length,
    guided: r.length - i.length,
    ms: r.reduce((s, l) => s + l.ms, 0)
  };
}
const ku = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], kr = (r) => ku.find(([i]) => i === r)?.[1] ?? r;
function Ht({ label: r, children: i }) {
  const s = _.useId();
  return /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ o.jsx("label", { htmlFor: s, children: r }),
    _.cloneElement(i, { id: s })
  ] });
}
function Th({ legend: r, name: i, value: s, options: l, onChange: c, disabled: d }) {
  return /* @__PURE__ */ o.jsxs("fieldset", { className: "choice", disabled: d, children: [
    /* @__PURE__ */ o.jsx("legend", { children: r }),
    /* @__PURE__ */ o.jsx("div", { className: "choice-row", children: l.map((f) => /* @__PURE__ */ o.jsxs("label", { className: f.value === s ? "selected" : "", children: [
      /* @__PURE__ */ o.jsx("input", { type: "radio", name: i, value: f.value, checked: f.value === s, onChange: () => c(f.value) }),
      /* @__PURE__ */ o.jsxs("span", { children: [
        /* @__PURE__ */ o.jsx("strong", { children: f.title }),
        /* @__PURE__ */ o.jsx("small", { children: f.summary })
      ] })
    ] }, f.value)) })
  ] });
}
function Mh(r) {
  const i = Bi(r), s = Lf(r), l = Di(r), c = l === "mic" ? "soita kitaralla" : l === "board" ? "vastaa otelaudalta" : l === "note" ? "vastaa sävelnimellä" : "vastaa asteella", d = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${no[r.hints].title} · ${c} · ${Bn(r) ? `yksi läpisoitto, ${s} säveltä` : s ? `${s} kysymystä` : "vapaa harjoittelu"} · ${d}${f}`;
}
function bh({ s: r, change: i, locked: s, problem: l }) {
  const c = _.useId(), d = (v, g) => i({ ...r, [v]: g }), f = Bi(r), m = Di(r) === "note" || Di(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), y = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ o.jsxs("fieldset", { className: "settings", disabled: s, children: [
    /* @__PURE__ */ o.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ o.jsx(Ht, { label: "Harjoitus", children: /* @__PURE__ */ o.jsx("select", { value: r.mode, onChange: (v) => d("mode", v.target.value), children: ku.map(([v, g]) => /* @__PURE__ */ o.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ o.jsx("p", { className: "mode-note", children: ku.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ o.jsx(Ht, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ o.jsx("select", { value: r.root, onChange: (v) => d("root", Number(v.target.value)), children: Be.CHROM.map((v, g) => /* @__PURE__ */ o.jsx("option", { value: g, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(Ht, { label: "Asteikko", children: /* @__PURE__ */ o.jsx("select", { value: r.scale, onChange: (v) => d("scale", v.target.value), children: Object.entries(Be.SCALES).map(([v, g]) => /* @__PURE__ */ o.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ o.jsxs("select", { value: r.box, onChange: (v) => d("box", Number(v.target.value)), children: [
          /* @__PURE__ */ o.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ o.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Sävelten järjestys", children: /* @__PURE__ */ o.jsxs("select", { value: r.order, onChange: (v) => d("order", v.target.value), children: [
          /* @__PURE__ */ o.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ o.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ o.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(Ht, { label: "Sointutyyppi", children: /* @__PURE__ */ o.jsx("select", { value: r.chord, onChange: (v) => d("chord", v.target.value), children: Object.entries($i).map(([v, g]) => /* @__PURE__ */ o.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ o.jsxs("select", { value: r.chordTone, onChange: (v) => d("chordTone", v.target.value), children: [
          /* @__PURE__ */ o.jsxs("option", { value: "build", children: [
            "Rakenna: 1 → 3 → 5",
            r.chord === "dom7" ? " → ♭7" : ""
          ] }),
          /* @__PURE__ */ o.jsx("option", { value: "random", children: "Satunnainen sointusävel" }),
          /* @__PURE__ */ o.jsx("option", { value: "1", children: "Perussävel · 1" }),
          /* @__PURE__ */ o.jsxs("option", { value: "3", children: [
            "Terssi · ",
            r.chord === "min" ? "♭3" : "3"
          ] }),
          /* @__PURE__ */ o.jsx("option", { value: "5", children: "Kvintti · 5" }),
          r.chord === "dom7" && /* @__PURE__ */ o.jsx("option", { value: "7", children: "Septimi · ♭7" })
        ] }) })
      ] }),
      r.mode === "caged" ? /* @__PURE__ */ o.jsx(Ht, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ o.jsx("select", { value: r.shape, onChange: (v) => d("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ o.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ o.jsx(Ht, { label: "Tehtävä", children: /* @__PURE__ */ o.jsxs("select", { value: r.activity, onChange: (v) => d("activity", v.target.value), children: [
        /* @__PURE__ */ o.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ o.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ o.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ o.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ o.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ o.jsxs("label", { children: [
        /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => d("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((x) => x !== v)) }),
        ks[v]
      ] }, v)) }),
      /* @__PURE__ */ o.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ o.jsx(Ht, { label: "Intervallin suunta", children: /* @__PURE__ */ o.jsxs("select", { value: r.direction, onChange: (v) => d("direction", v.target.value), children: [
        /* @__PURE__ */ o.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ o.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ o.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ o.jsx(
      Th,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => d("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...no[v] }))
      }
    ),
    m ? /* @__PURE__ */ o.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ o.jsx(Th, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => d("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ o.jsx(Ht, { label: "Kierroksen pituus", children: /* @__PURE__ */ o.jsxs("select", { value: r.rounds, disabled: Bn(r), onChange: (v) => d("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ o.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ o.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ o.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ o.jsx(Ht, { label: "Vastausten tarkistus", children: /* @__PURE__ */ o.jsxs("select", { value: Bn(r) ? "pitch" : r.check, disabled: Bn(r), onChange: (v) => d("check", v.target.value), children: [
          /* @__PURE__ */ o.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ o.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ o.jsx(Ht, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ o.jsxs("select", { value: String(r.flats), onChange: (v) => d("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ o.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ o.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Bn(r) && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      f.fixed ? /* @__PURE__ */ o.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        f.fixed === "shape" ? `${r.shape}-muoto` : `Boksi ${r.box}`,
        " määrää harjoitusalueen: nauhat ",
        f.min,
        "–",
        f.max,
        "."
      ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ o.jsxs("button", { type: "button", "aria-pressed": r.min === 0 && r.max === v, onClick: () => i({ ...r, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ o.jsx(Ht, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ o.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => d("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ o.jsx(Ht, { label: "Viimeinen nauha", children: /* @__PURE__ */ o.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => d("max", Number(v.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ o.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ o.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ o.jsx("div", { className: "check-row", children: sn.map((v, g) => /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (x) => d("strings", x.target.checked ? [...r.strings, g] : r.strings.filter((E) => E !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "check-row", children: [
        y && /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: r.accidentals, onChange: (v) => d("accidentals", v.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        r.mode === "ear-note" && /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: r.reference, onChange: (v) => d("reference", v.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: r.weak, onChange: (v) => d("weak", v.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx("input", { type: "checkbox", checked: r.advance, onChange: (v) => d("advance", v.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    l && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: l })
  ] });
}
const _h = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function tk(r) {
  return r && Object.hasOwn(_h, r) ? _h[r] : null;
}
const nk = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function ik({ onSelect: r }) {
  return /* @__PURE__ */ o.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ o.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ o.jsx("div", { className: "learning-grid", children: nk.map((i) => /* @__PURE__ */ o.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function rk({ onBack: r, onNotes: i }) {
  return /* @__PURE__ */ o.jsxs("section", { className: "learning-home ear-exercise-menu", "aria-labelledby": "ear-exercise-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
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
const sk = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, yu = 100, $f = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function $u(r) {
  if (r === null || r.trim() === "") return yu;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : yu;
}
function ak() {
  try {
    return $u(localStorage.getItem($f));
  } catch {
    return yu;
  }
}
function ok(r) {
  try {
    localStorage.setItem($f, String($u(String(r))));
  } catch {
  }
}
function Ql(r, i, s = !0) {
  return s ? sk[r] * $u(String(i)) / 100 : 0;
}
function If(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Ff = 0.12, lk = 2e3, Df = 3, Ah = 1e-3, uk = Ff, Ph = 1500, ck = 4e3;
function Bf(r) {
  return r.readyState >= Df && !r.seeking;
}
function zf(r) {
  return r.every(Bf);
}
function dk(r) {
  let i = 0;
  for (const s of r)
    if (!Bf(s))
      try {
        const l = s.play();
        s.pause(), l && typeof l.catch == "function" && l.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function hk(r, i, s, l = {
  set: (c, d) => setTimeout(c, d),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const d = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let f = !1, m = null;
    const k = l.set(() => y("aikakatkaisu"), i);
    function y(x) {
      if (!f) {
        f = !0, l.clear(k), m !== null && l.clear(m);
        for (const E of r) for (const M of d) E.removeEventListener(M, v);
        c(x);
      }
    }
    function v() {
      s() ? y("ohitettu") : r.some((x) => x.error) ? y("virhe") : zf(r) && y("valmis");
    }
    const g = () => {
      v(), f || (m = l.set(g, 50));
    };
    for (const x of r) for (const E of d) x.addEventListener(E, v);
    v(), f || (m = l.set(g, 50));
  });
}
function fk(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= Ff || r.seeking || r.readyState < Df ? !1 : r.msSinceLastFix >= lk;
}
const mk = 1.5, pk = 0.4, vk = 0.5;
let gu = null, kk = null;
function yk(r) {
  return gu !== null ? gu : (kk ??= If()) ? 0 : pk;
}
class Vf {
  constructor(i = yk()) {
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
  align(i, s, l = !1, c = performance.now(), d = Ah) {
    if (s.readyState < 1 || i.readyState < 1 || !l && (s.paused || i.paused) || !l && c < this.holdUntil) return !1;
    const f = s.currentTime - i.currentTime, m = Math.abs(f), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, y = this.lastFix.get(s);
    if (!fk({
      drift: m,
      atLoopBoundary: k,
      seeking: s.seeking,
      readyState: s.readyState,
      msSinceLastFix: y === void 0 ? 1 / 0 : c - y
    }, l)) return !1;
    const v = !i.paused;
    !l && v && y !== void 0 && (this.latency = Math.min(mk, Math.max(0, this.latency - vk * f)), gu = this.latency);
    let g = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(s.duration) && (g = Math.min(g, Math.max(0, s.duration - 0.05))), Math.abs(s.currentTime - g) < Math.max(d, Ah)) return !1;
    try {
      s.currentTime = g;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(s, c) : this.lastFix.delete(s), !0;
  }
}
function gk(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function xk(r = gk(), i = () => If()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function jk(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const wk = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class Sk {
  constructor(i = wk, s = globalThis.navigator) {
    this.create = i, this.nav = s;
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
        jk(this.nav);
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
      const s = this.context.createMediaElementSource(i), l = this.context.createGain();
      return s.connect(l), l.connect(this.context.destination), this.gains.set(i, l), !0;
    } catch (s) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(s), !1;
    }
  }
  routed(i) {
    return !!i && this.gains.has(i);
  }
  setLevel(i, s) {
    const l = this.gains.get(i);
    l && (l.gain.value = s);
  }
  /** Raidan nykyinen GainNode-taso tai null, jos raitaa ei ole kytketty. */
  level(i) {
    const s = i ? this.gains.get(i) : void 0;
    return s ? s.gain.value : null;
  }
  close() {
    const i = this.context;
    this.context = null, this.gains = /* @__PURE__ */ new WeakMap(), i?.close().catch(() => {
    });
  }
}
const Ek = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Nk = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function Rh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Kf() {
  const r = _.useRef(null), i = _.useRef(null), [s, l] = _.useState(!1), [c, d] = _.useState(!1), [f, m] = _.useState(!1), [k, y] = _.useState(0), [v, g] = _.useState(0), [x, E] = _.useState(""), M = _.useRef(new Vf());
  function w(z = !1) {
    const V = r.current, Y = i.current;
    !V || !Y || !Number.isFinite(V.currentTime) || M.current.align(V, Y, z);
  }
  function S() {
    r.current?.pause(), i.current?.pause(), l(!1);
  }
  async function I() {
    const z = r.current, V = i.current;
    if (!(!z || !V)) {
      if (s) {
        S();
        return;
      }
      E(""), V.muted = !c, V.volume = 0.55, z.volume = 0.75, w(!0);
      try {
        await Promise.all(c ? [z.play(), V.play()] : [z.play()]), w(), l(!0);
      } catch {
        S(), E("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function F(z) {
    const V = r.current, Y = i.current;
    if (!(!V || !Y || !Number.isFinite(z))) {
      V.currentTime = z;
      try {
        Y.currentTime = z;
      } catch {
      }
      y(z);
    }
  }
  function R(z) {
    const V = r.current, Y = i.current;
    if (d(z), !!Y) {
      if (Y.muted = !z, !z) {
        Y.pause();
        return;
      }
      !V || !s || (w(!0), Y.play().catch(() => E("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return _.useEffect(() => {
    const z = () => {
      document.hidden && (r.current?.pause(), i.current?.pause(), l(!1));
    };
    return document.addEventListener("visibilitychange", z), () => {
      document.removeEventListener("visibilitychange", z), r.current?.pause(), i.current?.pause();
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
              onChange: (z) => R(z.target.checked)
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
              onChange: (z) => m(z.target.checked)
            }
          ),
          /* @__PURE__ */ o.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ o.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        I();
      }, children: s ? "■ Tauko" : "▶ Soita" }),
      /* @__PURE__ */ o.jsx(
        "input",
        {
          "aria-label": "Siirry kappaleessa",
          type: "range",
          min: 0,
          max: v > 0 ? v : 1,
          step: 0.1,
          value: Math.min(k, v > 0 ? v : 1),
          disabled: !v,
          onChange: (z) => F(Number(z.target.value))
        }
      ),
      /* @__PURE__ */ o.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        Rh(k),
        " / ",
        Rh(v)
      ] })
    ] }),
    /* @__PURE__ */ o.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: Ek,
        loop: f,
        onLoadedMetadata: (z) => g(z.currentTarget.duration),
        onTimeUpdate: (z) => {
          y(z.currentTarget.currentTime), z.currentTarget.paused || w();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), l(!1), y(v));
        },
        onPause: () => {
          i.current?.pause(), l(!1);
        },
        onError: () => E("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ o.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: Nk,
        muted: !0,
        loop: f,
        onLoadedMetadata: () => {
          const z = r.current, V = i.current;
          z?.duration && V?.duration && Math.abs(z.duration - V.duration) > 0.15 && E("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => E("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    x && /* @__PURE__ */ o.jsx("p", { className: "backing-error", role: "alert", children: x }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Ck = /audio\s*session|category/i, Tk = /fully active|not active|inactive|focus|detached/i;
function Uf(r, i = globalThis.navigator) {
  const s = r;
  if (s?.name !== "InvalidStateError" || !Hf(i)) return !1;
  const l = typeof s.message == "string" ? s.message : "";
  return Ck.test(l) ? !0 : !Tk.test(l);
}
function Hf(r) {
  return r?.audioSession;
}
function xu(r, i) {
  try {
    return r.type = i, !0;
  } catch {
    return !1;
  }
}
function Wf(r) {
  try {
    return r.type;
  } catch {
    return "";
  }
}
let Ja = null;
function Lh(r) {
  r.ended || (r.ended = !0, Ja === r && (Ja = null), r.page?.removeEventListener?.("pagehide", r.leave), Wf(r.session) === r.expected && xu(r.session, !r.previous || r.previous === "play-and-record" ? "auto" : r.previous));
}
function Mk(r = globalThis.navigator, i = globalThis) {
  const s = Hf(r);
  if (!s) {
    let f = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      f = !0;
    }, get released() {
      return f;
    } };
  }
  let l = Ja;
  if (!l || l.ended || l.session !== s) {
    const f = { session: s, page: i, previous: Wf(s), expected: "", holders: 0, ended: !1, leave: () => Lh(f) };
    i?.addEventListener?.("pagehide", f.leave), l = Ja = f;
  }
  const c = l;
  c.holders++, xu(s, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !xu(s, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && Lh(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const bk = 4e3;
class Yl extends Error {
  name = "MicSetupError";
}
async function _k(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Yl("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const s = {
    audio: {
      deviceId: r ? { exact: r } : void 0,
      // Selaimen puheenkäsittely vääristäisi kitaran sävelkorkeuden ja vaimentaisi soivan sävelen.
      echoCancellation: !1,
      noiseSuppression: !1,
      autoGainControl: !1,
      // Äänikortin soitintulo voi olla toinen kanava; mono-pyyntö summaisi kanavat puoleen tasoon.
      channelCount: { ideal: 2 }
    },
    video: !1
  }, l = Mk();
  let c;
  try {
    c = await Ak(s, l);
  } catch (f) {
    throw l.release(), f;
  }
  if (l.released)
    throw c.getTracks().forEach((f) => f.stop()), new Yl("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let v;
      await Promise.race([
        d.resume(),
        new Promise((g, x) => {
          v = setTimeout(() => x(new Yl("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), bk);
        })
      ]).finally(() => clearTimeout(v));
    }
    const f = d.createMediaStreamSource(c), m = d, k = c.getAudioTracks?.()[0] ?? c.getTracks()[0], y = k?.getSettings?.() ?? {};
    return {
      context: d,
      source: f,
      stream: c,
      label: k?.label ?? "",
      deviceId: y.deviceId ?? "",
      channelCount: y.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((v) => v.stop()), f.disconnect(), i || m.close().catch(() => {
        }), l.release();
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((m) => m.stop()), i || await d?.close().catch(() => {
    }), l.release(), f;
  }
}
async function Ak(r, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(r);
  } catch (s) {
    if (!Uf(s) || !i.retryWithPlayAndRecord()) throw s;
    return navigator.mediaDevices.getUserMedia(r);
  }
}
async function Pk() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Jl, Oh;
function Rk() {
  if (Oh) return Jl;
  Oh = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var s = new Array(this.size * 2), l = 0; l < s.length; l += 2) {
      const y = Math.PI * l / this.size;
      s[l] = Math.cos(y), s[l + 1] = -Math.sin(y);
    }
    this.table = s;
    for (var c = 0, d = 1; this.size > d; d <<= 1)
      c++;
    this._width = c % 2 === 0 ? c - 1 : c, this._bitrev = new Array(1 << this._width);
    for (var f = 0; f < this._bitrev.length; f++) {
      this._bitrev[f] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var k = this._width - m - 2;
        this._bitrev[f] |= (f >>> m & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Jl = r, r.prototype.fromComplexArray = function(s, l) {
    for (var c = l || new Array(s.length >>> 1), d = 0; d < s.length; d += 2)
      c[d >>> 1] = s[d];
    return c;
  }, r.prototype.createComplexArray = function() {
    const s = new Array(this._csize);
    for (var l = 0; l < s.length; l++)
      s[l] = 0;
    return s;
  }, r.prototype.toComplexArray = function(s, l) {
    for (var c = l || this.createComplexArray(), d = 0; d < c.length; d += 2)
      c[d] = s[d >>> 1], c[d + 1] = 0;
    return c;
  }, r.prototype.completeSpectrum = function(s) {
    for (var l = this._csize, c = l >>> 1, d = 2; d < c; d += 2)
      s[l - d] = s[d], s[l - d + 1] = -s[d + 1];
  }, r.prototype.transform = function(s, l) {
    if (s === l)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = l, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, r.prototype.realTransform = function(s, l) {
    if (s === l)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = l, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, r.prototype.inverseTransform = function(s, l) {
    if (s === l)
      throw new Error("Input and output buffers must be different");
    this._out = s, this._data = l, this._inv = 1, this._transform4();
    for (var c = 0; c < s.length; c++)
      s[c] /= this.size;
    this._out = null, this._data = null;
  }, r.prototype._transform4 = function() {
    var s = this._out, l = this._csize, c = this._width, d = 1 << c, f = l / d << 1, m, k, y = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < l; m += f, k++) {
        const S = y[k];
        this._singleTransform2(m, S, d);
      }
    else
      for (m = 0, k = 0; m < l; m += f, k++) {
        const S = y[k];
        this._singleTransform4(m, S, d);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = l / d << 1;
      var x = f >>> 2;
      for (m = 0; m < l; m += f)
        for (var E = m + x, M = m, w = 0; M < E; M += 2, w += d) {
          const S = M, I = S + x, F = I + x, R = F + x, z = s[S], V = s[S + 1], Y = s[I], D = s[I + 1], A = s[F], K = s[F + 1], Z = s[R], re = s[R + 1], Ee = z, W = V, oe = g[w], U = v * g[w + 1], le = Y * oe - D * U, de = Y * U + D * oe, G = g[2 * w], ue = v * g[2 * w + 1], ee = A * G - K * ue, T = A * ue + K * G, N = g[3 * w], te = v * g[3 * w + 1], fe = Z * N - re * te, Te = Z * te + re * N, H = Ee + ee, me = W + T, Me = Ee - ee, De = W - T, ie = le + fe, ce = de + Te, ae = v * (le - fe), ge = v * (de - Te), _e = H + ie, se = me + ce, ke = H - ie, xe = me - ce, be = Me + ge, Re = De - ae, $e = Me - ge, Ge = De + ae;
          s[S] = _e, s[S + 1] = se, s[I] = be, s[I + 1] = Re, s[F] = ke, s[F + 1] = xe, s[R] = $e, s[R + 1] = Ge;
        }
    }
  }, r.prototype._singleTransform2 = function(s, l, c) {
    const d = this._out, f = this._data, m = f[l], k = f[l + 1], y = f[l + c], v = f[l + c + 1], g = m + y, x = k + v, E = m - y, M = k - v;
    d[s] = g, d[s + 1] = x, d[s + 2] = E, d[s + 3] = M;
  }, r.prototype._singleTransform4 = function(s, l, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = f[l], g = f[l + 1], x = f[l + c], E = f[l + c + 1], M = f[l + k], w = f[l + k + 1], S = f[l + y], I = f[l + y + 1], F = v + M, R = g + w, z = v - M, V = g - w, Y = x + S, D = E + I, A = m * (x - S), K = m * (E - I), Z = F + Y, re = R + D, Ee = z + K, W = V - A, oe = F - Y, U = R - D, le = z - K, de = V + A;
    d[s] = Z, d[s + 1] = re, d[s + 2] = Ee, d[s + 3] = W, d[s + 4] = oe, d[s + 5] = U, d[s + 6] = le, d[s + 7] = de;
  }, r.prototype._realTransform4 = function() {
    var s = this._out, l = this._csize, c = this._width, d = 1 << c, f = l / d << 1, m, k, y = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < l; m += f, k++) {
        const Q = y[k];
        this._singleRealTransform2(m, Q >>> 1, d >>> 1);
      }
    else
      for (m = 0, k = 0; m < l; m += f, k++) {
        const Q = y[k];
        this._singleRealTransform4(m, Q >>> 1, d >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      f = l / d << 1;
      var x = f >>> 1, E = x >>> 1, M = E >>> 1;
      for (m = 0; m < l; m += f)
        for (var w = 0, S = 0; w <= M; w += 2, S += d) {
          var I = m + w, F = I + E, R = F + E, z = R + E, V = s[I], Y = s[I + 1], D = s[F], A = s[F + 1], K = s[R], Z = s[R + 1], re = s[z], Ee = s[z + 1], W = V, oe = Y, U = g[S], le = v * g[S + 1], de = D * U - A * le, G = D * le + A * U, ue = g[2 * S], ee = v * g[2 * S + 1], T = K * ue - Z * ee, N = K * ee + Z * ue, te = g[3 * S], fe = v * g[3 * S + 1], Te = re * te - Ee * fe, H = re * fe + Ee * te, me = W + T, Me = oe + N, De = W - T, ie = oe - N, ce = de + Te, ae = G + H, ge = v * (de - Te), _e = v * (G - H), se = me + ce, ke = Me + ae, xe = De + _e, be = ie - ge;
          if (s[I] = se, s[I + 1] = ke, s[F] = xe, s[F + 1] = be, w === 0) {
            var Re = me - ce, $e = Me - ae;
            s[R] = Re, s[R + 1] = $e;
            continue;
          }
          if (w !== M) {
            var Ge = De, Ie = -ie, Qe = me, ot = -Me, It = -v * _e, it = -v * ge, ze = -v * ae, rt = -v * ce, At = Ge + It, Vt = Ie + it, Pt = Qe + rt, Ve = ot - ze, Ye = m + E - w, P = m + x - w;
            s[Ye] = At, s[Ye + 1] = Vt, s[P] = Pt, s[P + 1] = Ve;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(s, l, c) {
    const d = this._out, f = this._data, m = f[l], k = f[l + c], y = m + k, v = m - k;
    d[s] = y, d[s + 1] = 0, d[s + 2] = v, d[s + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(s, l, c) {
    const d = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = f[l], g = f[l + c], x = f[l + k], E = f[l + y], M = v + x, w = v - x, S = g + E, I = m * (g - E), F = M + S, R = w, z = -I, V = M - S, Y = w, D = I;
    d[s] = F, d[s + 1] = 0, d[s + 2] = R, d[s + 3] = z, d[s + 4] = V, d[s + 5] = 0, d[s + 6] = Y, d[s + 7] = D;
  }, Jl;
}
var Lk = Rk();
const Ok = /* @__PURE__ */ ev(Lk);
class hs {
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
    return new hs(
      i,
      (s) => new Float32Array(s)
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
    return new hs(
      i,
      (s) => new Float64Array(s)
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
    return new hs(i, (s) => Array(s));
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
  constructor(i, s) {
    if (i < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = i, this._fft = new Ok(Fk(2 * i)), this._bufferSupplier = s, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(i, s = this._bufferSupplier(i.length)) {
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
      s[c] = this._inverseBuffer[2 * c];
    return s;
  }
}
function $k(r) {
  const i = [];
  let s = !1, l = -1 / 0, c = -1;
  for (let d = 1; d < r.length - 1; d++)
    r[d - 1] <= 0 && r[d] > 0 ? (s = !0, c = d, l = r[d]) : r[d - 1] > 0 && r[d] <= 0 ? (s = !1, c !== -1 && i.push(c)) : s && r[d] > l && (l = r[d], c = d);
  return i;
}
function Ik(r, i) {
  const [s, l, c] = [r - 1, r, r + 1], [d, f, m] = [i[s], i[l], i[c]], k = d / 2 - f + m / 2, y = -(d / 2) * (l + c) + f * (s + c) - m / 2 * (s + l), v = d * l * c / 2 - f * s * c + m * s * l / 2, g = -y / (2 * k), x = k * g * g + y * g + v;
  return [g, x];
}
class fs {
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
    return new fs(i, (s) => new Float32Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new fs(i, (s) => new Float64Array(s));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new fs(i, (s) => Array(s));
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
  constructor(i, s) {
    this._autocorrelator = new hs(i, s), this._nsdfBuffer = s(i);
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
  findPitch(i, s) {
    if (this._belowMinimumVolume(i)) return [0, 0];
    this._nsdf(i);
    const l = $k(this._nsdfBuffer);
    if (l.length === 0)
      return [0, 0];
    const c = Math.max(...l.map((k) => this._nsdfBuffer[k])), d = l.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [f, m] = Ik(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [s / f, Math.min(m, 1)];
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
    let s = 0;
    for (let l = 0; l < i.length; l++)
      s += i[l] ** 2;
    return Math.sqrt(s / i.length) < this._minVolumeAbsolute;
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
    let s = 2 * this._nsdfBuffer[0], l;
    for (l = 0; l < this._nsdfBuffer.length && s > 0; l++)
      this._nsdfBuffer[l] = 2 * this._nsdfBuffer[l] / s, s -= i[l] ** 2 + i[i.length - l - 1] ** 2;
    for (; l < this._nsdfBuffer.length; l++)
      this._nsdfBuffer[l] = 0;
  }
}
function Fk(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function Dk(r) {
  const i = r * 0.17;
  let s = 2048;
  for (; s < i && s < 32768; ) s *= 2;
  return s;
}
const Bk = 0.05, zk = 1.5;
class Vk {
  constructor(i, s = {}) {
    this.mic = i, this.opts = s;
    const l = i.context, c = Dk(l.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof l.createChannelSplitter == "function" && (this.splitter = l.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let f = 0; f < (this.splitter ? d : 1); f++) {
      const m = l.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(l.sampleRate * Bk))), this.detector = fs.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Kk();
  onset = new Uk();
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
      minClarity: s = 0.9,
      minRms: l = 0.01,
      stabilityMs: c = 240,
      centsTolerance: d = 35,
      minFreq: f = 70,
      maxFreq: m = 1450,
      onFrame: k,
      onStableNote: y
    } = this.opts, v = this.analysers.map((D, A) => (D.getFloatTimeDomainData(this.buffers[A]), $h(this.buffers[A], this.buffers[A].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * zk && (this.channel = g);
    const x = this.buffers[this.channel], E = v[this.channel], M = Hk(x, x.length - this.shortLength), w = { rms: E, peak: M, channel: this.channel, levels: v }, S = E < l, I = this.onset.feed(E, i, l);
    if (S && $h(x, 0) < l) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...w, status: "silent" });
      return;
    }
    const [F, R] = this.detector.findPitch(x, this.mic.context.sampleRate);
    if (!isFinite(F) || R < s) {
      this.gate.feed(null, i, c, S, I), k?.({ ...w, status: S ? "silent" : "unclear", clarity: isFinite(R) ? R : 0 });
      return;
    }
    if (F < f || F > m) {
      this.gate.feed(null, i, c, S, I), k?.({ ...w, status: "out-of-range", frequency: F, clarity: R });
      return;
    }
    const { midi: z, cents: V } = hv(F);
    if (Math.abs(V) > d) {
      this.gate.feed(null, i, c, S, I), k?.({ ...w, status: "off-pitch", frequency: F, clarity: R, midi: z, cents: V });
      return;
    }
    k?.({ ...w, status: "pitch", frequency: F, clarity: R, midi: z, cents: V });
    const Y = this.gate.feed(z, i, c, S, I);
    Y !== null && y?.({ midi: z, frequency: F, cents: V, clarity: R, timestamp: i, heldMs: Y.heldMs });
  }
}
class Kk {
  constructor(i = 120, s = 80) {
    this.releaseMs = i, this.gapMs = s;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(i, s, l, c, d) {
    if (c ? (this.quietSince ??= s, s - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), i === null)
      return this.current && s - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: s, seen: s }), this.current.seen = s;
    const f = s - this.current.since;
    return f < l ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: f });
  }
}
class Uk {
  constructor(i = 2, s = 300, l = 150) {
    this.ratio = i, this.windowMs = s, this.refractoryMs = l;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(i, s, l) {
    if (s - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: s, rms: i }], !1;
    for (; this.history.length && s - this.history[0].time > this.windowMs; ) this.history.shift();
    const c = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : i;
    return this.history.push({ time: s, rms: i }), i < l * 1.5 || i < c * this.ratio ? !1 : (this.lastOnset = s, this.history = [{ time: s, rms: i }], !0);
  }
}
function $h(r, i = 0) {
  const s = Math.max(0, i);
  let l = 0;
  for (let c = s; c < r.length; c++) l += r[c] * r[c];
  return Math.sqrt(l / Math.max(1, r.length - s));
}
function Hk(r, i = 0) {
  let s = 0;
  for (let l = Math.max(0, i); l < r.length; l++) {
    const c = Math.abs(r[l]);
    c > s && (s = c);
  }
  return s;
}
const wr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let mr;
function Gf() {
  return (!mr || mr.state === "closed") && (mr = new AudioContext()), mr;
}
function Wk() {
  const r = mr;
  mr = void 0, r?.close().catch(() => {
  });
}
const Qf = (r) => r instanceof Error ? r.name : "";
function Gk(r) {
  const i = Qf(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : Uf(r) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Qk {
  constructor(i = (s) => _k(s, Gf)) {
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
  async start(i, s, l) {
    this.stop();
    const c = this.generation;
    let d, f = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (m) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Qf(m))) throw m;
      d = await this.opener(void 0), f = !0;
    }
    if (c !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Vk(d, { ...s });
      const m = () => {
        this.mic === d && (this.stop(), l());
      }, k = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((y) => y.addEventListener("ended", m, { once: !0, signal: k.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && m();
      }, { signal: k.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: f };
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
function Yf(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const Ih = (r) => Math.max(0, Math.min(1, (wr(r) + 60) / 60));
function Yk(r) {
  const i = [...r].sort((l, c) => l - c), s = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, s * 3)), noise: s, loud: s > 0.04 };
}
async function Xl(r) {
  const i = () => r.state === "running";
  if (i()) return;
  let s;
  try {
    await Promise.race([
      r.resume(),
      new Promise((l, c) => {
        s = setTimeout(() => c(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    s !== void 0 && clearTimeout(s);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function ro(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Ns {
  constructor(i = Gf) {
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
  async play(i, s) {
    this.stop();
    const l = this.token, c = this.provide();
    if (await Xl(c), l !== this.token) return !1;
    const d = c.createGain();
    d.connect(c.destination), this.master = d;
    const f = Array.from({ length: 12 }, (y, v) => 1 / (v + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((y, v) => {
      const g = c.createOscillator(), x = c.createGain(), E = c.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Hl(y), x.gain.setValueAtTime(0, E), x.gain.linearRampToValueAtTime(0.22, E + 0.012), x.gain.exponentialRampToValueAtTime(1e-3, E + 0.7), g.connect(x), x.connect(d), g.start(E), g.stop(E + 0.72), s && this.noteTimers.push(setTimeout(() => {
        l === this.token && s(v);
      }, 50 + v * 800));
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
  async playTimed(i, s, l, c) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, f = this.provide();
    if (await Xl(f), d !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, s)), k = f.createGain();
    k.connect(f.destination), this.master = k;
    const y = Array.from({ length: 12 }, (M, w) => 1 / (w + 1) ** 1.3), v = f.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), g = f.currentTime + 0.05;
    let x = 0;
    return i.forEach((M, w) => {
      if (!Number.isFinite(M.beat) || M.beat < 0 || !Number.isFinite(M.duration) || M.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const S = g + M.beat * m, I = M.duration * m, F = S + Math.max(0.08, I * 0.94), R = f.createOscillator(), z = f.createGain();
      v ? R.setPeriodicWave(v) : R.type = "triangle", R.frequency.value = Hl(M.midi), z.gain.setValueAtTime(0, S), z.gain.linearRampToValueAtTime(0.22, S + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, F - 0.01), R.connect(z), z.connect(k), R.start(S), R.stop(F), l && this.noteTimers.push(setTimeout(() => {
        d === this.token && l(w);
      }, 50 + M.beat * m * 1e3));
      const V = i[w + 1]?.beat ?? 1 / 0;
      c && V > M.beat + M.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + M.beat * m * 1e3 + I * 1e3)), x = Math.max(x, M.beat + M.duration);
    }), !await new Promise((M) => {
      this.settle = M, this.timer = setTimeout(() => M(!0), 50 + x * m * 1e3 + 150);
    }) || d !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], k.disconnect(), this.master = void 0, !0);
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
  async loop(i, s, l = 75) {
    if (this.stop(), !i.length) return !1;
    const c = this.token, d = this.provide();
    if (await Xl(d), c !== this.token) return !1;
    const f = d.createGain();
    f.connect(d.destination), this.master = f;
    const m = Array.from({ length: 12 }, (w, S) => 1 / (S + 1) ** 1.3), k = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let y = 60 / Math.max(40, Math.min(140, l));
    this.adjustLoopTempo = (w) => {
      c === this.token && Number.isFinite(w) && (y = 60 / Math.max(40, Math.min(140, w)));
    };
    const v = 1.6;
    let g = d.currentTime + 0.05, x = 0;
    const E = [], M = () => {
      if (c === this.token) {
        if (g < d.currentTime - 0.02) {
          const w = Math.ceil((d.currentTime - g) / y);
          g += w * y, x = (x + w) % i.length, E.length = 0;
        }
        for (; g < d.currentTime + v; ) {
          const w = i[x], S = x, I = g, F = d.createOscillator(), R = d.createGain();
          k ? F.setPeriodicWave(k) : F.type = "triangle", F.frequency.value = Hl(w), R.gain.setValueAtTime(0, I), R.gain.linearRampToValueAtTime(0.22, I + 0.012), R.gain.exponentialRampToValueAtTime(1e-3, I + y * 0.975), F.connect(R), R.connect(f), F.start(I), F.stop(I + y * 0.985), E.push({ at: I, index: S }), g += y, x = (x + 1) % i.length;
        }
        for (; E.length && E[0].at <= d.currentTime + 0.01; ) {
          const w = E.shift();
          s?.(w.index);
        }
      }
    };
    return M(), this.loopTick = setInterval(M, 25), new Promise((w) => {
      this.settle = w;
    });
  }
}
function pi(r, i) {
  let s = 0;
  const l = i.map(([c, d, f]) => {
    const k = { position: c === null || d === null ? null : We(c, d), beat: s, duration: f };
    return s += f, k;
  });
  return { label: r, events: l, beats: s };
}
function Zl(r, ...i) {
  let s = 0;
  const l = i.flatMap((c) => {
    const d = c.events.map((f) => ({ ...f, beat: f.beat + s }));
    return s += c.beats, d;
  });
  return { label: r, events: l, beats: s };
}
const Fh = pi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), Dh = pi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Jk = pi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Bh = pi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), zh = pi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Xk = pi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Vh = pi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Kh = pi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Zk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [Fh, Dh],
    whole: Zl("Melodia · A + B + C", Fh, Dh, Jk),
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
    fragments: [Bh, zh],
    whole: Zl("Ukko Nooa · A + B", Bh, zh),
    bonus: Xk,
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
    fragments: [Vh, Kh],
    whole: Zl("Siirtymämelodia · A + B", Vh, Kh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function qk(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const Uh = ["e", "B", "G", "D", "A", "E"];
function Iu({ pieceId: r, stage: i, onBeforePlay: s, stopHandleRef: l }) {
  const c = Zk[r], [d, f] = _.useState(i === "fingering" ? "a" : "whole"), [m, k] = _.useState(c.tempo), [y, v] = _.useState(!1), [g, x] = _.useState(!1), [E, M] = _.useState(i !== "memory"), [w, S] = _.useState(!1), [I, F] = _.useState(null), [R, z] = _.useState(""), V = _.useRef(new Ns()), Y = _.useRef(0);
  function D() {
    Y.current++, V.current.stop(), S(!1), F(null);
  }
  _.useEffect(() => {
    l && (l.current = D);
    const N = () => {
      document.hidden && D();
    };
    return document.addEventListener("visibilitychange", N), () => {
      document.removeEventListener("visibilitychange", N), Y.current++, V.current.stop(), l && (l.current = null);
    };
  }, [l]);
  const A = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], K = A.find((N) => N.id === d) ?? A[0], Z = K.clip, re = qk(Z), Ee = I === null ? null : re[I]?.beat ?? null, W = Ee === null ? null : Z.events.find((N) => N.beat === Ee)?.position ?? null, oe = _.useRef(null);
  bf(oe, ".melody-playing", w && Ee !== null ? String(Ee) : "", { enabled: y && g, playback: w });
  const U = Z.beats / 4, le = [...new Map(Z.events.filter((N) => N.position).map((N) => [tt(N.position), N.position])).values()], de = le.map((N) => N.fret), G = le.filter((N) => E || W?.string === N.string && W.fret === N.fret).map((N) => ({
    ...N,
    label: Fe(N.midi),
    kind: W?.string === N.string && W.fret === N.fret ? "playing" : Ze(N.midi) === c.tonic ? "answer" : "shape"
  })), ue = {
    strings: [...new Set(le.map((N) => N.string))],
    min: Math.min(...de),
    max: Math.max(...de),
    fixed: "box"
  };
  async function ee() {
    if (w) {
      D();
      return;
    }
    s?.();
    const N = ++Y.current;
    V.current.stop(), S(!0), F(null), z("");
    try {
      await V.current.playTimed(re, m, (te) => {
        N === Y.current && F(te);
      }, () => {
        N === Y.current && F(null);
      });
    } catch (te) {
      N === Y.current && z(ro(te));
    } finally {
      N === Y.current && (S(!1), F(null));
    }
  }
  function T(N) {
    D(), z(""), f(N);
  }
  return /* @__PURE__ */ o.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ o.jsxs("details", { onToggle: (N) => {
    const te = N.currentTarget.open;
    v(te), te || D();
  }, children: [
    /* @__PURE__ */ o.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    y && /* @__PURE__ */ o.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: i === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ o.jsx("h4", { children: c.title }),
      /* @__PURE__ */ o.jsxs("p", { className: "melody-subtitle", children: [
        c.qualifier,
        " · 4/4 · ",
        U.toString().replace(".", ","),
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
          "aria-pressed": K.id === N.id,
          onClick: () => T(N.id),
          children: N.name
        },
        N.id
      )) }),
      /* @__PURE__ */ o.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          ee();
        }, children: w ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ o.jsx("select", { value: m, onChange: (N) => {
            D(), k(Number(N.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((N, te) => N - te).filter((N, te, fe) => fe.indexOf(N) === te).map((N) => /* @__PURE__ */ o.jsxs("option", { value: N, children: [
            N,
            " BPM"
          ] }, N)) })
        ] }),
        /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": g, onClick: () => x((N) => !N), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      R && /* @__PURE__ */ o.jsx("p", { role: "alert", className: "error", children: R }),
      /* @__PURE__ */ o.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && I !== null ? `Nyt soi ${Fe(re[I].midi)} · ${Uh[W.string]}-kieli, ${W.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ o.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ o.jsx(mi, { area: ue, marks: G, disabled: !0, follow: "playing", playback: w, caption: `${c.title}, ${K.name}` }),
        /* @__PURE__ */ o.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": E,
              onClick: () => M((N) => !N),
              children: E ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ o.jsxs("div", { ref: oe, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ o.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ o.jsx("thead", { children: /* @__PURE__ */ o.jsxs("tr", { children: [
            /* @__PURE__ */ o.jsx("th", { scope: "col", children: "Kieli" }),
            Z.events.map((N, te) => /* @__PURE__ */ o.jsxs("th", { scope: "col", className: N.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ o.jsx("span", { className: "melody-bar", children: N.beat % 4 === 0 ? `T${Math.floor(N.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ o.jsx("span", { className: "melody-duration", children: N.duration === 1 ? "♩" : `${N.duration} iskua` })
            ] }, te))
          ] }) }),
          /* @__PURE__ */ o.jsx("tbody", { children: Uh.map((N, te) => /* @__PURE__ */ o.jsxs("tr", { children: [
            /* @__PURE__ */ o.jsx("th", { scope: "row", children: N }),
            Z.events.map((fe, Te) => {
              const H = fe.position?.string === te, me = H && Ee === fe.beat;
              return /* @__PURE__ */ o.jsx(
                "td",
                {
                  className: `${fe.beat % 4 === 0 ? "bar-start " : ""}${me ? "melody-playing " : ""}${H && Ze(fe.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${N}-kieli, ${fe.position.fret}. nauha, ${Fe(fe.position.midi)}` : void 0,
                  children: H ? fe.position.fret : "—"
                },
                Te
              );
            })
          ] }, te)) })
        ] }),
        /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: c.note }),
      c.source && /* @__PURE__ */ o.jsx("p", { className: "melody-source", children: /* @__PURE__ */ o.jsx("a", { href: c.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const ju = Be.fingeringBoxes(9, Be.SCALES.mp, "pentatonic", [1, 2]), Jf = [...new Map(ju.flatMap((r) => r.positions[0].strings.flatMap((i, s) => i.map((l) => {
  const c = We(s, l);
  return [tt(c), c];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), Xa = [5, 4, 3, 2, 1, 0].flatMap((r) => Jf.filter((i) => i.string === r).sort((i, s) => i.fret - s.fret)), wu = [
  ...Xa,
  ...Xa.slice(1, -1).reverse()
], ey = [...wu, Xa[0]], Hh = new Set(
  ju[0].positions[0].strings.flatMap((r, i) => r.map((s) => {
    const l = We(i, s);
    return tt(l);
  })).filter((r) => ju[1].positions[0].strings.flatMap((i, s) => i.map((l) => tt(We(s, l)))).includes(r))
), ty = [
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
], Xf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Zf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", ql = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Wh = (r) => Ze(r) === 9;
function Gh() {
  try {
    const r = Number(localStorage.getItem(Xf));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function ny() {
  try {
    const r = Number(localStorage.getItem(Zf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function iy({ onBack: r, onPosition: i }) {
  const [s, l] = _.useState(Gh), [c, d] = _.useState(Gh), [f, m] = _.useState(!1), [k, y] = _.useState("roots"), [v, g] = _.useState(ny), [x, E] = _.useState(null), [M, w] = _.useState(null), [S, I] = _.useState(""), F = _.useRef(new Ns()), R = _.useRef(0), z = _.useRef(null), V = M === null ? null : wu[M];
  function Y() {
    z.current?.(), R.current++, F.current.stop(), E(null), w(null);
  }
  _.useEffect(() => {
    const W = () => {
      document.hidden && (R.current++, F.current.stop(), E(null), w(null));
    };
    return document.addEventListener("visibilitychange", W), () => {
      document.removeEventListener("visibilitychange", W), R.current++, F.current.stop();
    };
  }, []);
  async function D(W) {
    z.current?.();
    const oe = ++R.current;
    F.current.stop(), w(null), I(""), E(W);
    try {
      W === "transition" ? await F.current.play(ty.map((U) => U.midi)) : W === "once" ? await F.current.play(ey.map((U) => U.midi)) : await F.current.loop(wu.map((U) => U.midi), (U) => {
        oe === R.current && w(U);
      }, v);
    } catch (U) {
      oe === R.current && I(ro(U));
    } finally {
      oe === R.current && (E(null), w(null));
    }
  }
  function A(W) {
    const oe = Math.max(40, Math.min(140, W));
    g(oe), F.current.setLoopTempo(oe);
    try {
      localStorage.setItem(Zf, String(oe));
    } catch {
    }
  }
  function K(W) {
    W > s || (Y(), d(W), m(!1), y("roots"));
  }
  function Z() {
    Y();
    const W = Math.min(4, c + 1);
    if (d(W), m(!1), y("roots"), W > s) {
      l(W);
      try {
        localStorage.setItem(Xf, String(W));
      } catch {
      }
    }
  }
  const re = (W, oe) => c < 2 || c === 2 && f && Hh.has(oe) || c === 3 && (k === "all" || k === "roots" && Wh(W)), Ee = Jf.filter((W) => re(W.midi, tt(W))).map((W) => ({
    ...W,
    label: c < 2 || c === 2 && f || c === 3 && k === "all" ? Fe(W.midi) : "A",
    kind: c < 2 && V?.string === W.string && V?.fret === W.fret ? "playing" : Wh(W.midi) ? "answer" : Hh.has(tt(W)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ o.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Y(), r();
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
        Y(), i(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
        Y(), i(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => K(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ o.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: ql.map((W, oe) => /* @__PURE__ */ o.jsxs(
      "button",
      {
        type: "button",
        className: oe === c ? "journey-step current" : "journey-step",
        "aria-current": oe === c ? "step" : void 0,
        disabled: oe > s,
        onClick: () => K(oe),
        children: [
          /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: oe > s ? "🔒" : oe < s ? "✓" : oe + 1 }),
          /* @__PURE__ */ o.jsx("span", { children: W.title })
        ]
      },
      W.title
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
              Xa.length,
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
          /* @__PURE__ */ o.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => A(v - 5), children: "− 5" }),
          /* @__PURE__ */ o.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ o.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => A(v + 5), children: "+ 5" }),
          /* @__PURE__ */ o.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        c < 3 && /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "whole",
              onClick: () => x === "whole" ? Y() : void D("whole"),
              children: x === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "once",
              onClick: () => x === "once" ? Y() : void D("once"),
              children: x === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "transition",
              onClick: () => x === "transition" ? Y() : void D("transition"),
              children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": f, onClick: () => m((W) => !W), children: f ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => K(1), children: "← Palaa sormitukseen" })
        ] }),
        c === 3 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ o.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((W) => /* @__PURE__ */ o.jsxs("label", { children: [
              /* @__PURE__ */ o.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: W.value,
                  checked: k === W.value,
                  onChange: () => y(W.value)
                }
              ),
              /* @__PURE__ */ o.jsx("span", { children: W.name })
            ] }, W.value))
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => x === "once" ? Y() : void D("once"), children: x === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => x === "transition" ? Y() : void D("transition"), children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: x === "whole" ? V && c < 2 ? `Nyt soi ${Fe(V.midi, !1, !0)} · ${sn[V.string]}-kieli, nauha ${V.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : x === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : x === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        S && /* @__PURE__ */ o.jsx("p", { role: "alert", className: "error", children: S }),
        /* @__PURE__ */ o.jsx(
          mi,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: x,
            marks: Ee,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ o.jsxs("p", { className: "tools-note", children: [
          c === 2 ? f ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ o.jsx(
          Iu,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: Y,
            stopHandleRef: z
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ o.jsx(Kf, {}),
        /* @__PURE__ */ o.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ o.jsx("p", { children: c === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : c === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : c === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: Z, children: c === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      c === 4 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ o.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ o.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => K(2), children: "Kertaa muistiharjoitus" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => i(1), children: "Kertaa positio 1" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => i(2), children: "Kertaa positio 2" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: () => i(3), children: "Siirry positioon 3 →" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ o.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ o.jsx("p", { children: s === 4 ? "Positio 3 käytettävissä" : "🔒 Positio 3" }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Positio 3 avautuu, kun kirjaat yhdistämisharjoituksen suoritetuksi. Kahden position kertaus säilyy käytettävissä." })
    ] })
  ] });
}
const ms = "musiikin-kartta:skaalapolku:v1", Ua = "musiikin-kartta:skaalapolku:position-2:v1", eu = "musiikin-kartta:skaalapolku:position-3:v1", Ha = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Za = "musiikin-kartta:skaalapolku:active-position:v1", qf = "musiikin-kartta:skaalapolku:tempo:v1", yr = 75, Su = 40, Eu = 140;
function ry() {
  try {
    const r = localStorage.getItem(qf);
    if (r === null) return yr;
    const i = Number(r);
    return Number.isInteger(i) && i >= Su && i <= Eu && i % 5 === 0 ? i : yr;
  } catch {
    return yr;
  }
}
const tu = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Qh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Tn(r = ms) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function nu() {
  try {
    const r = localStorage.getItem(Za);
    return r === "3" && Tn(Ha) === 4 ? 3 : Tn(ms) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function sy() {
  try {
    return Tn(Ua) === 4 && localStorage.getItem(Za) === "bridge";
  } catch {
    return !1;
  }
}
function ay({ onBack: r }) {
  const [i, s] = _.useState(nu), [l, c] = _.useState(sy), [d, f] = _.useState(() => ({
    1: Tn(ms),
    2: Tn(Ua),
    3: Tn(eu)
  })), [m, k] = _.useState(() => Tn(nu() === 3 ? eu : nu() === 2 ? Ua : ms)), y = d[i], [v, g] = _.useState(!1), [x, E] = _.useState("roots"), [M, w] = _.useState(ry), [S, I] = _.useState(null), [F, R] = _.useState(null), [z, V] = _.useState(""), Y = _.useRef(new Ns()), D = _.useRef(0), A = _.useRef(null);
  function K(H) {
    const me = Math.max(Su, Math.min(Eu, H));
    w(me), Y.current.setLoopTempo(me);
    try {
      localStorage.setItem(qf, String(me));
    } catch {
    }
  }
  function Z() {
    A.current?.(), D.current++, Y.current.stop(), I(null), R(null);
  }
  _.useEffect(() => {
    const H = () => {
      document.hidden && (D.current++, Y.current.stop(), I(null), R(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), D.current++, Y.current.stop();
    };
  }, []);
  const re = Be.fingeringBoxes(9, Be.SCALES.mp, "pentatonic", [i])[0].positions[0], Ee = re.strings.flatMap((H, me) => H.map((Me) => We(me, Me))).sort((H, me) => H.midi - me.midi || me.string - H.string), W = [...Ee, ...Ee.slice(1, -1).reverse()], oe = F === null ? null : W[F], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], le = re.start, de = re.end, G = (H) => Ze(H) === 9, ue = (H) => m < 2 ? !0 : m === 2 ? v && G(H) : x === "scale" || x === "roots" && G(H), ee = Ee.filter((H) => ue(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && x === "scale" ? Fe(H.midi) : "A",
    kind: m < 2 && oe?.string === H.string && oe.fret === H.fret ? "playing" : G(H.midi) ? "answer" : "shape"
  }));
  async function T(H) {
    A.current?.();
    const me = ++D.current;
    Y.current.stop(), R(null), V(""), I(H);
    try {
      H === "phrase" ? await Y.current.play(U) : await Y.current.loop(W.map((Me) => Me.midi), (Me) => {
        me === D.current && R(Me);
      }, m === 2 ? M : yr);
    } catch (Me) {
      me === D.current && V(ro(Me));
    } finally {
      me === D.current && (I(null), R(null));
    }
  }
  function N() {
    Z();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), E("roots"), H > y) {
      f((Me) => ({ ...Me, [i]: H }));
      const me = i === 1 ? ms : i === 2 ? Ua : eu;
      try {
        localStorage.setItem(me, String(H));
      } catch {
      }
    }
  }
  function te(H) {
    H > y || (Z(), k(H), g(!1), E("roots"));
  }
  function fe(H) {
    if (!(H === 2 && d[1] < 4) && !(H === 3 && Tn(Ha) < 4)) {
      Z(), c(!1), s(H), k(d[H]), g(!1), E("roots"), V("");
      try {
        localStorage.setItem(Za, String(H));
      } catch {
      }
    }
  }
  function Te() {
    if (!(d[2] < 4)) {
      Z(), c(!0), g(!1), V("");
      try {
        localStorage.setItem(Za, "bridge");
      } catch {
      }
    }
  }
  return l ? /* @__PURE__ */ o.jsx(iy, { onBack: r, onPosition: fe }) : /* @__PURE__ */ o.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Z(), r();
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
      le,
      "–",
      de,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": i === 1, onClick: () => fe(1), children: "Positio 1" }),
      /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 2,
          disabled: d[1] < 4,
          onClick: () => fe(2),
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
          disabled: Tn(Ha) < 4,
          onClick: () => fe(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ o.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: tu.map((H, me) => /* @__PURE__ */ o.jsxs(
      "button",
      {
        type: "button",
        className: me === m ? "journey-step current" : "journey-step",
        "aria-current": me === m ? "step" : void 0,
        disabled: me > y,
        onClick: () => te(me),
        children: [
          /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: me > y ? "🔒" : me < y ? "✓" : me + 1 }),
          /* @__PURE__ */ o.jsx("span", { children: me === 4 ? `Positio ${i} harjoiteltu` : H.title })
        ]
      },
      H.title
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
              disabled: M <= Su,
              onClick: () => K(M - 5),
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
              disabled: M >= Eu,
              onClick: () => K(M + 5),
              children: "+ 5"
            }
          ),
          M !== yr && /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => K(yr),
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
              "aria-pressed": S === "loop",
              onClick: () => S === "loop" ? Z() : void T("loop"),
              children: S === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => S === "phrase" ? Z() : void T("phrase"), children: S === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: S === "loop" ? oe && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Fe(oe.midi, !1, !0)} · ${sn[oe.string]}-kieli, nauha ${oe.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        z && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: z }),
        m >= 1 && m <= 3 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          m === 2 && /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => te(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ o.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Qh.map((H) => /* @__PURE__ */ o.jsxs("label", { children: [
                /* @__PURE__ */ o.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: x === H.value,
                    onChange: () => E(H.value)
                  }
                ),
                /* @__PURE__ */ o.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ o.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: le, max: de, fixed: "box" }, marks: ee, disabled: !0, follow: "playing", playback: S, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ o.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Qh.find((H) => H.value === x).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: le, max: de, fixed: "box" }, marks: ee, disabled: !0, follow: "playing", playback: S, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ o.jsx(
          Iu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: A
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ o.jsx(Kf, {}, i),
        /* @__PURE__ */ o.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ o.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: N, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      m === 4 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ o.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ o.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => te(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: () => fe(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: Te, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => fe(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ o.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        d[1] < 4 ? "🔒 Positio 2" : d[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        d[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Tn(Ha) < 4 ? "🔒 Positio 3" : d[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const oy = ["ionian", "aeolian"], pr = {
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
}, em = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", tm = "musiikin-kartta:moodipolku:active:v1", ly = (r) => {
  const i = pr[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, uy = (r) => [...ly(r), pr[r].positions[0]], Yh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Wa(r) {
  try {
    const i = Number(localStorage.getItem(em(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Jh() {
  try {
    return localStorage.getItem(tm) === "aeolian" && Wa("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function cy({ onBack: r }) {
  const [i, s] = _.useState(Jh), [l, c] = _.useState(() => ({
    ionian: Wa("ionian"),
    aeolian: Wa("aeolian")
  })), [d, f] = _.useState(() => Wa(Jh())), [m, k] = _.useState(null), [y, v] = _.useState(null), [g, x] = _.useState(!1), [E, M] = _.useState("roots"), [w, S] = _.useState(""), [I, F] = _.useState(null), [R, z] = _.useState(null), V = _.useRef(new Ns()), Y = _.useRef(0), D = _.useRef(null), A = pr[i], K = uy(i), Z = m === "scale" && y !== null ? K[y] : null;
  function re() {
    D.current?.(), Y.current++, V.current.stop(), k(null), v(null);
  }
  _.useEffect(() => {
    const N = () => {
      document.hidden && (Y.current++, V.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", N), () => {
      document.removeEventListener("visibilitychange", N), Y.current++, V.current.stop();
    };
  }, []);
  async function Ee(N, te, fe = !1) {
    D.current?.();
    const Te = ++Y.current;
    V.current.stop(), v(null), S(""), k(N);
    try {
      const H = fe ? await V.current.loop(te, void 0, 75) : await V.current.play(te, (me) => {
        Te === Y.current && N === "scale" && v(me);
      });
      return Te === Y.current && H;
    } catch (H) {
      return Te === Y.current && S(ro(H)), !1;
    } finally {
      Te === Y.current && (k(null), v(null));
    }
  }
  function W(N) {
    N > l[i] || (re(), f(N), F(null), z(null), x(!1), M("roots"), S(""));
  }
  function oe() {
    re();
    const N = Math.min(5, d + 1);
    if (f(N), F(null), z(null), x(!1), M("roots"), N > l[i]) {
      c((te) => ({ ...te, [i]: N }));
      try {
        localStorage.setItem(em(i), String(N));
      } catch {
      }
    }
  }
  function U(N) {
    if (!(N === "aeolian" && l.ionian < 5)) {
      re(), s(N), f(l[N]), F(null), z(null), x(!1), M("roots"), S("");
      try {
        localStorage.setItem(tm, N);
      } catch {
      }
    }
  }
  async function le() {
    re(), z(null), F(null);
    const N = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Ee("comparison", pr[N].phrase) && F(N);
  }
  const de = (N) => Ze(N) === A.tonic, G = A.positions.filter((N) => d < 2 ? !0 : d === 2 ? g && de(N.midi) : d === 4 ? E === "all" || E === "roots" && de(N.midi) : !1).map((N) => ({
    ...N,
    label: d === 2 || d === 4 && E === "roots" ? A.tonicName : Fe(N.midi),
    kind: Z?.string === N.string && Z.fret === N.fret ? "playing" : de(N.midi) ? "answer" : "shape"
  })), ue = [...new Set(A.positions.map((N) => N.string))], ee = Math.min(...A.positions.map((N) => N.fret)), T = Math.max(...A.positions.map((N) => N.fret));
  return /* @__PURE__ */ o.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
      re(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ o.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      oy.indexOf(i) + 1,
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
      /* @__PURE__ */ o.jsx("button", { type: "button", "aria-pressed": i === "ionian", onClick: () => U("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": i === "aeolian",
          disabled: l.ionian < 5,
          onClick: () => U("aeolian"),
          children: [
            "2. A-aiolinen ",
            l.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ o.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      Yh.map((N, te) => /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: d === te ? "journey-step current" : "journey-step",
          "aria-current": d === te ? "step" : void 0,
          disabled: te > l[i],
          onClick: () => W(te),
          children: [
            /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: te > l[i] ? "🔒" : te < l[i] ? "✓" : te + 1 }),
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
          onClick: () => W(5),
          children: [
            /* @__PURE__ */ o.jsx("span", { className: "journey-index", children: l[i] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ o.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ o.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h3", { id: "mode-lesson-title", children: d === 5 ? "Moodi harjoiteltu" : Yh[d] }),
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
                le();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          I !== null && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
            Ee("comparison", pr[I].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        I !== null && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ o.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                disabled: R !== null || m !== null,
                onClick: () => z("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ o.jsx(
              "button",
              {
                type: "button",
                disabled: R !== null || m !== null,
                onClick: () => z("aeolian"),
                children: "A"
              }
            )
          ] }),
          R !== null && /* @__PURE__ */ o.jsxs("p", { role: "status", children: [
            R === I ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            pr[I].tonicName,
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
          ].map(([N, te]) => /* @__PURE__ */ o.jsxs("label", { children: [
            /* @__PURE__ */ o.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: N,
                checked: E === N,
                onChange: () => M(N)
              }
            ),
            /* @__PURE__ */ o.jsx("span", { children: te })
          ] }, N))
        ] })
      ] }),
      d === 2 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => x((N) => !N), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      d < 3 && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? re() : void Ee("scale", K.map((N) => N.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      d === 4 && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? re() : void Ee("accompaniment", A.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      d < 2 && m === "scale" && Z && /* @__PURE__ */ o.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Fe(Z.midi, !1, !0),
        " · ",
        sn[Z.string],
        "-kieli, nauha ",
        Z.fret,
        "."
      ] }),
      d !== 3 && d !== 5 && /* @__PURE__ */ o.jsx(
        mi,
        {
          area: { strings: ue, min: ee, max: T, fixed: "box" },
          marks: G,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: A.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (d === 1 || d === 2) && /* @__PURE__ */ o.jsx(
        Iu,
        {
          pieceId: "nooa",
          stage: d === 1 ? "fingering" : "memory",
          onBeforePlay: re,
          stopHandleRef: D
        },
        `nooa:${d}`
      ),
      w && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: w }),
      d < 5 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ o.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: oe, children: d === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      d === 5 && /* @__PURE__ */ o.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ o.jsxs("h3", { children: [
          A.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ o.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => W(2), children: "Kertaa muistiharjoitus" }),
        i === "ionian" && /* @__PURE__ */ o.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => U("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        i === "aeolian" && /* @__PURE__ */ o.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function dy({ onBack: r }) {
  const [i, s] = _.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ o.jsx(ay, { onBack: () => s(null) }) : i === "modes" ? /* @__PURE__ */ o.jsx(cy, { onBack: () => s(null) }) : /* @__PURE__ */ o.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT" }),
    /* @__PURE__ */ o.jsx("h2", { id: "scale-tracks-title", children: "Mitä haluat opetella?" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead", children: "Valitse pentatoniset tai moodit. Voit palata valintaan milloin tahansa. Kummankin polun eteneminen tallentuu erikseen." }),
    /* @__PURE__ */ o.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "learning-card", onClick: () => s("pentatonic"), children: [
        /* @__PURE__ */ o.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ o.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ o.jsx("strong", { children: "Pentatoniset" }),
          /* @__PURE__ */ o.jsx("span", { children: "A-mollipentatoninen: positiot 1–3, niiden yhdistäminen, kuuntelu ja improvisointi." }),
          /* @__PURE__ */ o.jsx("small", { children: "Jatka nykyistä harjoittelua" })
        ] }),
        /* @__PURE__ */ o.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ o.jsxs("button", { type: "button", className: "learning-card", onClick: () => s("modes"), children: [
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
const cs = [0, 2, 4, 5, 7, 9, 11], Fa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function hy({ onBack: r }) {
  const [i, s] = _.useState(0), [l, c] = _.useState([]), [d, f] = _.useState(!1), [m, k] = _.useState(""), [y, v] = _.useState(0), g = i >= cs.length, x = cs[Math.min(i, cs.length - 1)], E = Sr(Fa.strings, Fa.min, Fa.max).filter((V) => Ze(V.midi) === x), M = E.filter((V) => !l.includes(tt(V))), w = M.length === 0 && !g, S = !w && d ? M[0] : void 0, I = [
    ...E.filter((V) => l.includes(tt(V))).map((V) => ({ ...V, kind: "answer", label: Fe(V.midi) })),
    ...S ? [{ ...S, kind: "anchor", label: "?" }] : []
  ];
  function F(V) {
    if (g || w) return;
    const Y = tt(V);
    if (Ze(V.midi) !== x) {
      v((K) => K + 1), k(`Valitsit sävelen ${Fe(V.midi)}. Etsi ${Fe(x)}.`);
      return;
    }
    if (l.includes(Y)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const D = [...l, Y];
    c(D), f(!1);
    const A = E.length - D.length;
    k(A ? `Oikein! ${Fe(x)} löytyi ${sn[V.string]}-kieleltä (${Ii(V.fret)}). Vielä ${A}.` : `Löysit kaikki ${E.length} ${Fe(x)}-säveltä tällä alueella.`);
  }
  function R() {
    w && (s((V) => V + 1), c([]), f(!1), k(""));
  }
  function z() {
    s(0), c([]), f(!1), k(""), v(0);
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Harjoitusvalikko" }),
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
      /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: z, children: "Harjoittele uudelleen" }) })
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
          cs.length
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
        E.length
      ] }),
      /* @__PURE__ */ o.jsx(
        mi,
        {
          area: Fa,
          marks: I,
          onAnswer: F,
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
            onClick: () => f((V) => !V),
            children: d ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        w && /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: R, children: i === cs.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const fy = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, iu = ["C", "G", "D", "Em"], Xh = ["C", "G", "D", "Em", "Am", "E", "A"], my = { min: 0, max: 3, fixed: "" };
function Zh(r) {
  const i = [...r];
  for (let s = i.length - 1; s > 0; s--) {
    const l = Math.floor(Math.random() * (s + 1));
    [i[s], i[l]] = [i[l], i[s]];
  }
  return i;
}
function py({ onBack: r }) {
  const [i, s] = _.useState(4), [l, c] = _.useState(() => Zh(iu)), [d, f] = _.useState(0), [m, k] = _.useState(null), [y, v] = _.useState([]), [g, x] = _.useState(0), E = d >= l.length, M = fy[l[Math.min(d, l.length - 1)]], w = i === 4 ? iu : Xh, S = M.frets.flatMap((D, A) => D === null ? [] : [A]), I = M.frets.flatMap((D, A) => D === null ? [A] : []), F = { ...my, strings: S }, R = M.frets.flatMap((D, A) => D === null ? [] : [{
    ...We(A, D),
    kind: D === 0 ? "anchor" : "shape",
    label: D === 0 ? "○" : "●"
  }]);
  function z(D = i) {
    s(D), c(Zh(D === 4 ? iu : Xh)), f(0), k(null), v([]), x(0);
  }
  function V(D) {
    m || E || y.includes(D) || (D === M.name ? k(D) : (v((A) => [...A, D]), x((A) => A + 1)));
  }
  function Y() {
    m && (f((D) => D + 1), k(null), v([]));
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "chord-journey", "aria-labelledby": "chord-journey-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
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
            onChange: () => z(4)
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
            onChange: () => z(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "journey-lesson", children: E ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Tunnistit kaikki ",
        i,
        " sointua. ",
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: () => z(), children: "Harjoittele uudelleen" }) })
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
        mi,
        {
          area: F,
          marks: R,
          mutedStrings: I,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ o.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: w.map((D) => /* @__PURE__ */ o.jsx(
        "button",
        {
          type: "button",
          className: m === D ? "right" : y.includes(D) ? "wrong" : "",
          disabled: !!m || y.includes(D),
          "aria-pressed": m === D,
          onClick: () => V(D),
          children: D
        },
        D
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
      m && /* @__PURE__ */ o.jsx("div", { className: "action-row", children: /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", onClick: Y, children: d === l.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Se = (r, i) => ({ first: r, ...i ? { second: i } : {} }), gr = () => [
  Se("Gm", "F"),
  Se("Gm"),
  Se("B♭", "F"),
  Se("Gm"),
  Se("Gm", "F"),
  Se("Gm"),
  Se("E♭", "F"),
  Se("Gm")
], xr = () => [
  Se("B♭", "F"),
  Se("Gm", "Dm"),
  Se("E♭", "F"),
  Se("Gm", "Dm")
], jr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], nm = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], vy = [
  { id: "intro", title: "Intro", start: 0, bars: [Se("Gm", "F"), Se("Gm"), Se("B♭", "F"), Se("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: gr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...xr(), Se("E♭"), { ...Se("E♭"), passingBass: "F" }],
    lyrics: jr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Se("Gm", "F"), Se("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: gr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...xr(), Se("E♭"), Se("F")],
    lyrics: jr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [Se("Gm"), Se("Dm"), Se("F"), Se("C"), Se("Gm"), Se("Dm"), Se("E♭"), Se("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: gr(),
    lyrics: nm
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...xr(), Se("E♭", "F"), Se("Gm")],
    lyrics: jr
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      Se("E♭", "F"),
      { ...Se("Gm"), possibleChord: "Dm" },
      Se("E♭", "F"),
      Se("Gm", "F"),
      { ...Se("Gm"), possibleChord: "Dm" },
      Se("Gm", "F"),
      Se("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], ky = [
  { id: "intro", title: "Intro", start: 0, bars: [Se("Gm", "F"), Se("Gm"), Se("B♭", "F"), Se("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: gr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...xr(), Se("E♭"), Se("E♭")],
    lyrics: jr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: gr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...xr(), Se("E♭"), Se("F")],
    lyrics: jr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [Se("Gm"), Se("Dm"), Se("F"), Se("C"), Se("Gm"), Se("Dm"), Se("E♭"), Se("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: gr(),
    lyrics: nm
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...xr(), Se("B♭", "F"), Se("Gm"), Se("E♭", "F"), Se("Gm")],
    lyrics: jr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Se("E♭", "F"), Se("Gm", "F"), Se("E♭", "F"), Se("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], Er = {
  acoustic: vy,
  normal: ky
}, yy = "normal", Nu = "yksi-sointu-kaksi-askelta", Fu = {
  acoustic: Nu + "-akustinen",
  normal: Nu + "-normaali"
}, im = (r) => r === Nu || Object.values(Fu).includes(r ?? "");
function gy(r) {
  const i = Object.entries(Fu).find(([, s]) => s === r);
  return i ? i[0] : null;
}
const xy = (r) => Fu[r], qh = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function Du(r, i = "acoustic") {
  const s = Er[i], l = s[r], c = s[r + 1];
  return c ? (c.start - l.start) / l.bars.length : 240 / 69;
}
function Bu(r, i = "acoustic") {
  const s = Er[i], l = Math.max(0, Number.isFinite(r) ? r : 0);
  let c = 0;
  for (let g = 1; g < s.length && !(l < s[g].start); g++)
    c = g;
  const d = s[c];
  let f = 0;
  for (; f + 1 < d.bars.length && l >= js(c, f + 1, i); )
    f++;
  const m = js(c, f, i), k = Du(c, i) / 4;
  let y = 1;
  for (; y < 4 && l >= m + y * k; ) y++;
  const v = d.bars[f];
  return {
    section: d,
    sectionIndex: c,
    barIndex: f,
    beat: y,
    chord: v.second && y >= 3 ? v.second : v.first
  };
}
function js(r, i, s = "acoustic") {
  return Er[s][r].start + Du(r, s) * i;
}
function jy(r) {
  return Er[r].flatMap((i, s) => i.bars.flatMap((l, c) => {
    const d = js(s, c, r), f = { section: i, sectionIndex: s, barIndex: c, part: "first", chord: l.first, time: d };
    if (!l.second) return [f];
    const m = Du(s, r) / 2;
    return [f, { ...f, part: "second", chord: l.second, time: d + m }];
  }));
}
function wy(r, i = "acoustic", s = !1) {
  const l = Er[i], c = Bu(r, i), d = c.section.bars[c.barIndex], f = c.beat >= 3 && d.second ? "second" : "first", m = jy(i), k = m.findIndex((E) => E.sectionIndex === c.sectionIndex && E.barIndex === c.barIndex && E.part === f), v = [
    ...m.slice(k + 1).map((E) => ({ ...E, wrapped: !1 })),
    ...s ? m.slice(0, k + 1).map((E) => ({ ...E, wrapped: !0 })) : []
  ].find((E) => E.chord !== c.chord) ?? null;
  let g = null;
  const x = c.sectionIndex === l.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!x || s)) {
    const E = x ? 0 : c.sectionIndex + 1, M = l[E], w = M.bars[0].first;
    g = {
      section: M,
      sectionIndex: E,
      firstChord: w,
      wrapped: x,
      continues: w === (d.second ?? d.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function Sy(r) {
  const i = r.filter((m) => m.lyrics?.length), s = (m) => 1 + (m.lyrics?.length ?? 0), l = i.reduce((m, k) => m + s(k), 0);
  let c = 0, d = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(l - 2 * f);
    (k < d || k === d && f >= l - f) && (c = m, d = k), m < i.length && (f += s(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const Cu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], rm = "musiikin-kartta:kappale-sointuvihjeet:v1", Ga = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, ef = {
  showChords: !0,
  level: 0,
  fadeOrder: Ga
};
function Da(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function tf(r) {
  if (!r) return { ...ef, fadeOrder: { ...Ga } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const s = i, l = s.level, c = { ...Ga }, d = s.fadeOrder;
    if (d && typeof d == "object") {
      const f = d;
      for (const m of Cu)
        [1, 2, 3, 4].includes(f[m]) && (c[m] = f[m]);
    }
    return {
      showChords: typeof s.showChords == "boolean" ? s.showChords : !0,
      level: typeof l == "number" && [0, 1, 2, 3, 4].includes(l) ? l : 0,
      fadeOrder: c
    };
  } catch {
    return { ...ef, fadeOrder: { ...Ga } };
  }
}
function Ey() {
  try {
    return tf(localStorage.getItem(rm));
  } catch {
    return tf(null);
  }
}
const Ny = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Cy(r) {
  const i = Ny.exec(r.trim());
  if (!i) return r;
  const [, s, , l = "", c = ""] = i;
  return s + "5" + l + c;
}
const Ty = (r, i) => i === "power" ? Cy(r) : r, My = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], by = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function _y({ version: r, position: i, loop: s = !1, onSeek: l }) {
  const [c, d] = _.useState(Ey), [f, m] = _.useState(null), [k, y] = _.useState(!1), [v, g] = _.useState("full"), x = (U) => Ty(U, v), E = Er[r], M = Bu(i, r), { section: w, sectionIndex: S, barIndex: I, beat: F, chord: R } = M, z = F >= 3 && w.bars[I].second ? "second" : "first", V = (U, le, de) => `${r}:${U}:${le}:${de}`, Y = (U, le) => V(w.id, U, le), D = Y(I, z), A = Da(R, c), K = A && f === D, Z = (U, le, de) => !Da(U, c) || f === Y(le, de), re = c.showChords && c.level === 0, Ee = Cu.filter((U) => Da(U, c)).length, { nextSection: W } = wy(i, r, s), oe = !!W && Da(W.firstChord, c);
  return _.useEffect(() => {
    m(null);
  }, [D]), _.useEffect(() => {
    try {
      localStorage.setItem(rm, JSON.stringify(c));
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
            onChange: (U) => {
              d((le) => ({ ...le, showChords: U.target.checked })), m(null);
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
            checked: k,
            onChange: (U) => y(U.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ o.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ o.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([U, le]) => /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: U,
              checked: v === U,
              onChange: () => g(U)
            }
          ),
          /* @__PURE__ */ o.jsx("span", { children: le })
        ] }, U))
      ] }),
      /* @__PURE__ */ o.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ o.jsx(
          "select",
          {
            id: "song-hint-level",
            value: c.level,
            disabled: !c.showChords,
            onChange: (U) => {
              const le = Number(U.target.value);
              d((de) => ({ ...de, level: le })), m(null);
            },
            children: My.map((U) => /* @__PURE__ */ o.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ o.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Ee === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Ee}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ o.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ o.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ o.jsx("div", { className: "song-fade-order", children: Cu.map((U) => /* @__PURE__ */ o.jsxs("label", { children: [
        U,
        /* @__PURE__ */ o.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: c.fadeOrder[U],
            onChange: (le) => {
              const de = Number(le.target.value);
              d((G) => ({ ...G, fadeOrder: { ...G.fadeOrder, [U]: de } })), m(null);
            },
            children: by.map((le) => /* @__PURE__ */ o.jsx("option", { value: le.value, children: le.label }, le.value))
          }
        )
      ] }, U)) })
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ o.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ o.jsx(
          "select",
          {
            id: "song-section-jump",
            value: w.id,
            onChange: (U) => {
              const le = E.find((de) => de.id === U.target.value);
              le && l(le.start);
            },
            children: E.map((U) => /* @__PURE__ */ o.jsxs("option", { value: U.id, children: [
              qh(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ o.jsxs("p", { className: "song-current-chord", children: [
          A && !K ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ o.jsx("strong", { children: A && !K ? "?" : x(R) }),
          /* @__PURE__ */ o.jsxs("span", { children: [
            w.title,
            ", tahti ",
            I + 1,
            ", isku ",
            F,
            "/4"
          ] }),
          A && /* @__PURE__ */ o.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(K ? null : D),
              children: K ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        W && /* @__PURE__ */ o.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ o.jsx("strong", { children: oe ? "?" : x(W.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ o.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": w.title + ": tahdit", children: w.bars.map((U, le) => {
      const de = le === I, G = de && (F < 3 || !U.second), ue = de && F >= 3 && !!U.second, ee = Z(U.first, le, "first"), T = U.second ? Z(U.second, le, "second") : !1, N = (ee ? x(U.first) : "sointu piilossa") + (U.second ? " " + (T ? x(U.second) : "sointu piilossa") : "") + (re && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (re && U.possibleChord ? " (" + x(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ o.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (de ? " active" : ""),
          "aria-pressed": de,
          "aria-label": "Tahti " + (le + 1) + ": " + N + ". Siirry kohtaan " + qh(js(S, le, r)),
          onClick: () => l(js(S, le, r)),
          children: [
            /* @__PURE__ */ o.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              le + 1
            ] }),
            /* @__PURE__ */ o.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ o.jsx("strong", { className: G && ee ? "now" : "", children: ee ? x(U.first) : "?" }),
              U.second && /* @__PURE__ */ o.jsx("strong", { className: ue && T ? "now" : "", children: T ? x(U.second) : "?" })
            ] }),
            re && U.passingBass && /* @__PURE__ */ o.jsxs("small", { children: [
              "Basso: (",
              U.passingBass,
              "), isku 4"
            ] }),
            re && U.possibleChord && /* @__PURE__ */ o.jsxs("small", { children: [
              "Mahdollinen (",
              x(U.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        le
      );
    }) }),
    k ? /* @__PURE__ */ o.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ o.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ o.jsx("div", { className: "song-all-lyrics-grid", children: Sy(E).map((U, le) => /* @__PURE__ */ o.jsx("div", { className: "song-lyrics-column", children: U.map((de) => /* @__PURE__ */ o.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ o.jsx("h5", { children: de.title }),
        de.lyrics?.map((G, ue) => /* @__PURE__ */ o.jsx("p", { children: G }, ue))
      ] }, de.id)) }, le)) }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : w.lyrics && /* @__PURE__ */ o.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ o.jsxs("h4", { children: [
        w.title,
        ": sanat"
      ] }),
      w.lyrics.map((U, le) => /* @__PURE__ */ o.jsx("p", { children: U }, le))
    ] }),
    re && w.note && /* @__PURE__ */ o.jsx("p", { className: "song-chord-note", children: w.note })
  ] });
}
const qa = 7, Ay = { name: "bluesasteikko", base: Be.SCALES.mp.base, add: [[6, "♭5"]] }, ru = [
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
    scale: Ay,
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
function Py(r) {
  return Be.scaleNotes(r).map(([i, s]) => Be.noteName(qa, i, s));
}
const sm = (r) => r === "pentatonic" ? 5 : 7;
function Ry(r, i, s) {
  const l = i.filter((m) => m >= 1 && m <= sm(r.system)), c = Be.fingeringBoxes(qa, r.scale, r.system, l, s);
  if (r.id !== "blues") return c;
  const d = r.scale.add.map(([m]) => (qa + m) % 12), f = (m, k) => k >= 0 && k <= s && d.includes((Be.OPEN_PITCHES[m] + k) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const y = k.strings.map((g, x) => {
      if (!g.length) return g;
      const E = g[g.length - 1];
      return f(x, E + 1) ? [...g.slice(0, -1), E + 1] : g;
    }), v = y.flat();
    return { ...k, strings: y, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const nf = 17;
function Ly({ open: r }) {
  const [i, s] = _.useState("mp"), [l, c] = _.useState({ pentatonic: [], "3nps": [] }), [d, f] = _.useState(!1), [m, k] = _.useState(!1), y = _.useRef(null), v = ru.find((S) => S.id === i) ?? ru[0], g = l[v.system], x = Ry(v, g, nf), E = x.some((S) => S.positions.length > 0), M = Be.renderBoard(qa, v.scale, nf, {
    automatic: !0,
    boxes: x,
    onlyBoxNotes: E && d,
    label: v.title + (g.length ? ", " + g.map((S) => "boksi " + S).join(", ") : "")
  });
  _.useEffect(() => {
    const S = y.current;
    !S || !r || x.length === 1 && Be.revealPositions(S, ".box-highlight");
  }, [M, r]);
  function w(S, I) {
    c((F) => ({ ...F, [v.system]: I ? [...F[v.system], S].sort((R, z) => R - z) : F[v.system].filter((R) => R !== S) }));
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ o.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ o.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ o.jsx("select", { value: i, onChange: (S) => s(S.target.value), children: ru.map((S) => /* @__PURE__ */ o.jsx("option", { value: S.id, children: S.title }, S.id)) })
    ] }) }),
    /* @__PURE__ */ o.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ o.jsx("strong", { children: v.title }),
      /* @__PURE__ */ o.jsx("span", { children: Py(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "song-scale-note", children: v.note }),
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
      v.scale.add.length > 0 && /* @__PURE__ */ o.jsxs("span", { children: [
        /* @__PURE__ */ o.jsx("span", { className: "swatch", style: { background: "#f0a13c" } }),
        v.id === "blues" ? "Bluessävel D♭ (♭5)" : "Mollin lisäsävel"
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { className: "song-box-settings", open: m, children: [
      /* @__PURE__ */ o.jsx("summary", { onClick: (S) => {
        S.preventDefault(), k((I) => !I);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ o.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ o.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: sm(v.system) }, (S, I) => I + 1).map((S) => /* @__PURE__ */ o.jsxs("label", { className: "box-toggle", "data-box": S, children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "checkbox",
            value: S,
            checked: g.includes(S),
            onChange: (I) => w(S, I.target.checked)
          }
        ),
        " Boksi ",
        S
      ] }, v.system + S)) }),
      /* @__PURE__ */ o.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "checkbox",
            checked: E && d,
            disabled: !E,
            onChange: (S) => f(S.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: E ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const _t = ["backing", "guitar", "vocals"], Oy = 0.05, $y = 5e-3;
function Iy(r) {
  const i = globalThis.navigator?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
  const s = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!s) throw new Error("Web Audio API puuttuu");
  if (r)
    try {
      return new s(r);
    } catch {
    }
  return new s();
}
const di = 1152, Fy = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Dy = [44100, 48e3, 32e3];
function Qa(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const s = [];
  let l = 0, c = 0, d = i;
  for (; d + 4 <= r.length && r[d] === 255 && (r[d + 1] & 224) === 224; ) {
    const E = r[d + 1], M = r[d + 2], w = r[d + 3];
    if ((E >> 3 & 3) !== 3 || (E >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const S = Fy[M >> 4 & 15] * 1e3, I = Dy[M >> 2 & 3];
    if (!S || !I) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${d}`);
    const F = Math.floor(144 * S / I) + (M >> 1 & 1);
    if (d + F > r.length) break;
    if (!l)
      l = I, c = (w >> 6 & 3) === 3 ? 1 : 2;
    else if (I !== l) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    s.push(d), d += F;
  }
  if (!s.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, k = 0;
  const y = s[0] + 4 + (c === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(y, y + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const E = r[y + 7], M = y + 8 + (E & 1 ? 4 : 0) + (E & 2 ? 4 : 0) + (E & 4 ? 100 : 0) + (E & 8 ? 4 : 0), w = r.subarray(M, M + 4);
    if (M + 24 <= s[1] && w.length === 4 && [...w].every((S) => S >= 32 && S < 127)) {
      const S = M + 21;
      f = r[S] << 4 | r[S + 1] >> 4, m = (r[S + 1] & 15) << 8 | r[S + 2];
    }
  }
  const g = Uint32Array.from(s.slice(k)), x = Math.max(0, g.length * di - f - m);
  return { sampleRate: l, channels: c, frameOffsets: g, dataEnd: d, delay: f, padding: m, length: x };
}
const am = 2, By = 1;
function su(r, i, s, l = 0) {
  const c = i + r.delay, d = c + s, f = r.frameOffsets.length, m = Math.max(0, Math.floor(c / di) - am), k = Math.min(f, Math.ceil(d / di) + By + Math.ceil(l / di));
  return { firstFrame: m, endFrame: k, skip: c - m * di + l };
}
const zy = [[100, 160], [1e3, 1060], [3e3, 3060]], ps = 2048, Dn = (am + 1) * di;
function om(r) {
  if (r.length < Dn + ps) return !1;
  let i = 0;
  for (let s = Dn; s < Dn + ps; s++) i += r[s] * r[s];
  return i >= 1e-6;
}
function Vy(r, i, s, l, c = 1700) {
  if (!om(i)) return null;
  const d = l * di - s.delay;
  let f = null, m = 1 / 0;
  for (let y = 0; y <= c; y++) {
    const v = d - y;
    if (v + Dn < 0 || v + Dn + ps > r.length) continue;
    let g = 0;
    for (let x = Dn; x < Dn + ps && g < m; x += 8) g = Math.max(g, Math.abs(i[x] - r[v + x]));
    g < m && (m = g, f = y);
  }
  if (f === null) return null;
  let k = 0;
  for (let y = Dn; y < Dn + ps; y++) k = Math.max(k, Math.abs(i[y] - r[d - f + y]));
  return k <= 1e-4 ? f : null;
}
function au(r, i, s) {
  const l = s.endFrame < i.frameOffsets.length ? i.frameOffsets[s.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[s.firstFrame], l);
}
function Ky(r, i) {
  let s;
  try {
    s = Qa(r);
  } catch {
    return null;
  }
  const l = s.frameOffsets;
  if (l.length < 3) return null;
  const c = l[0], d = l[1] - c;
  for (let k = 2; k < l.length; k++) if (l[k] - l[k - 1] !== d) return null;
  const f = Math.floor((i - c) / d);
  if (f < l.length || c + f * d !== i) return null;
  const m = new Uint32Array(f);
  for (let k = 0; k < f; k++) m[k] = c + k * d;
  return { ...s, frameOffsets: m, dataEnd: i, length: Math.max(0, f * di - s.delay - s.padding) };
}
function Uy(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Hy {
  constructor(i, s) {
    this.total = i, this.now = s, this.bytes = new Uint8Array(i);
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
    const s = i.getReader();
    try {
      for (; ; ) {
        const { value: l, done: c } = await s.read();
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
        s.releaseLock();
      } catch {
      }
    }
  }
  /** Ennustettu rakenne käyttöön: tarkistetaan jo saapuneet ja jatkossa saapuvat kehysotsakkeet. */
  useLayout(i) {
    this.layout = i;
    const s = i.frameOffsets[0];
    this.headerKey = this.bytes[s + 1] << 8 | this.bytes[s + 2] & 254, this.verify();
  }
  verify() {
    const i = this.layout;
    if (!i || this.error) return;
    const s = i.frameOffsets;
    for (; this.verified < s.length && s[this.verified] + 4 <= this.received; ) {
      const l = s[this.verified], c = this.bytes[l + 1] << 8 | this.bytes[l + 2] & 254;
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
      for (const s of this.waiters.splice(0)) s.reject(i);
    }
  }
  notify() {
    const i = this.waiters.filter((s) => this.done || this.received >= s.need);
    this.waiters = this.waiters.filter((s) => !i.includes(s));
    for (const s of i) s.resolve();
  }
  /** Valmis, kun tavut [0, end) ovat saapuneet (ja ennustetun rakenteen kehysotsakkeet tarkistettu niiltä osin). */
  waitForBytes(i, s) {
    return s?.aborted ? Promise.reject(s.reason) : this.error ? Promise.reject(this.error) : this.done || this.received >= i ? Promise.resolve() : new Promise((l, c) => {
      const d = {
        need: i,
        resolve: () => {
          s?.removeEventListener("abort", f), l();
        },
        reject: (m) => {
          s?.removeEventListener("abort", f), c(m);
        }
      }, f = () => {
        this.waiters = this.waiters.filter((m) => m !== d), d.reject(s.reason);
      };
      this.waiters.push(d), s?.addEventListener("abort", f, { once: !0 });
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
const rf = 16, Wy = 0.8;
function Gy(r, i) {
  if (r.done) return !0;
  const s = r.layout;
  if (!s || i <= 0) return !1;
  const l = s.frameOffsets[0], c = (r.total - l) / i, d = l + c * rf + 4 * (s.frameOffsets[1] - l);
  if (r.received < d) return !1;
  const f = r.rate();
  if (f === null) return !1;
  const m = r.total - Wy * f * Math.max(0, i - rf);
  return r.received >= m;
}
const Qy = 10, sf = 4, Yy = 6, Jy = 1, Xy = 400, af = 256, ds = 100, Li = 128, Zy = 3, qy = 0.25, eg = 5, ou = 40, tg = 1, ng = 3, of = 4096, ig = 0.025, rg = 2048, sg = 480;
class lf extends Error {
}
class uf extends Error {
}
const lm = (r, i) => i ? lm(i, r % i) : r, cf = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class lu {
  constructor(i, s = {}) {
    this.context = i, this.fetchImpl = s.fetch ?? ((d, f) => fetch(d, f)), this.now = s.now ?? (() => performance.now()), this.setIntervalImpl = s.setInterval ?? ((d, f) => setInterval(d, f)), this.clearIntervalImpl = s.clearInterval ?? ((d) => clearInterval(d)), this.decoderFor = s.decoderFor, this.progressive = s.progressive ?? !1, this.sleep = s.sleep ?? ((d) => new Promise((f) => setTimeout(f, d))), this.yieldTask = s.yieldTask ?? (() => new Promise((d) => setTimeout(d, 1))), this.freshClockWait = s.freshClock ?? !0, this.clockProbeEnabled = s.clockProbe ?? !0, this.clockKind = s.clockKind ?? null, this.clockKind === "suora" && (this.clockBurst = s.clockBurst ?? Li);
    const l = {}, c = {};
    for (const d of _t)
      l[d] = i.createGain(), c[d] = i.createGain(), l[d].connect(c[d]), c[d].connect(i.destination);
    this.inputs = l, this.levels = c;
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
  fetchImpl;
  now;
  setIntervalImpl;
  clearIntervalImpl;
  decoderFor;
  record(i, s = {}) {
    this.events.push({ kind: i, ms: Math.round(this.now()), ...s }), this.events.length > 500 && this.events.shift();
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
    return this.slots.reduce((i, s) => i + _t.reduce((l, c) => {
      const d = s.buffers[c];
      return l + d.length * d.numberOfChannels * 4;
    }, 0), 0);
  }
  /** Ladatut pakatut MP3-tavut. */
  get compressedBytes() {
    return this.data ? _t.reduce((i, s) => i + this.data[s].bytes.byteLength, 0) : 0;
  }
  /** Lataa yhden version kolme MP3:a ja purkaa ensimmäisen palan valmiiksi. Edellinen versio vapautetaan ensin. */
  async load(i) {
    this.release();
    const s = ++this.loadToken, l = new AbortController();
    this.controller = l;
    const c = () => s === this.loadToken;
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
        const x = await Promise.all(_t.map(async (E) => {
          const M = await this.fetchImpl(i[E], { signal: l.signal });
          if (!M.ok) throw new Error(`${E}: HTTP ${M.status}`);
          const w = new Uint8Array(await M.arrayBuffer());
          return this.record("ladattu", { track: E, bytes: w.byteLength, kesto: Math.round(this.now() - d) }), w;
        }));
        if (!c()) return "peruttu";
        _t.forEach((E, M) => {
          f[E] = { bytes: x[M], layout: Qa(x[M]) };
        }), this.setState("puretaan");
      }
      if (new Set(_t.map((x) => f[x].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = f.backing.layout.sampleRate, y = Math.max(..._t.map((x) => f[x].layout.channels));
      (k !== this.rate || y !== this.channels) && (this.slots = []), this.rate = k, this.channels = y;
      const v = this.grid;
      if (v > sg) throw new uf(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(..._t.map((x) => f[x].layout.length)) / v) * v, this.data = f, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(f, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((x) => Gy(x, this.duration)); ) {
          const x = this.streams.find((E) => E.error);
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
        sampleRate: k
      }), this.setState("valmis"), "valmis";
    } catch (f) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = f instanceof Error ? f.message : String(f), this.errorKind = f instanceof lf ? "kalibrointi" : f instanceof uf ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    for (const s of this.slots)
      s.ready = !1, s.gen = -1;
    i && this.record("vapautettu"), this.state !== "tyhja" && this.setState("tyhja");
  }
  /** Vapauttaa kaiken, myös altaan ja raitojen tasosolmut. AudioContextin sulkee omistaja. */
  dispose() {
    this.release(), this.slots = [];
    for (const i of _t)
      this.inputs[i].disconnect(), this.levels[i].disconnect();
  }
  /**
   * Soittaa kaikki raidat kohdasta at. Jos kohdan pala on valmiina, ääni alkaa START_LEAD_SECONDS:n päästä,
   * muuten heti kun pala on purettu. Palauttaa false, jos kappaletta ei ole ladattu.
   */
  play(i = this.offset) {
    if (this.state !== "valmis" || this.length <= 0) return !1;
    this.stopSession();
    const s = this.grid, l = Math.max(0, Math.min(Math.round(i * this.rate / s) * s, this.length - s));
    return this.session = { id: ++this.sessionId, items: [], nextFrame: null, nextTimeline: l, ending: !1 }, this.offset = l / this.rate, this.timer = this.setIntervalImpl(() => {
      this.pump();
    }, Xy), this.pump(), !0;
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
    const s = this.session;
    if (!s) return;
    if (i) {
      s.ending = !1, this.pump();
      return;
    }
    const l = this.context.currentTime * this.context.sampleRate, c = s.items.findIndex((d, f) => f > 0 && d.timelineStart === 0 && d.frame > l);
    if (c > 0) {
      const d = s.items.splice(c);
      for (const f of d) this.stopItem(f);
      s.nextFrame = d[0].frame, s.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, s) {
    const l = this.levels[i].gain;
    typeof l.setTargetAtTime == "function" ? l.setTargetAtTime(s, this.context.currentTime, $y) : l.value = s;
  }
  level(i) {
    return this.levels[i].gain.value;
  }
  /** Aikajanan kohta kontekstin kellon hetkellä contextTime: se pala, jonka ajastettu alku on viimeksi ohitettu. */
  position(i = this.context.currentTime) {
    const s = this.session;
    if (!s || !s.items.length) return this.offset;
    const l = i * this.context.sampleRate;
    let c = s.items[0];
    for (const f of s.items)
      if (f.frame <= l) c = f;
      else break;
    if (l <= c.frame) return c.timelineStart / this.rate;
    const d = Math.min((l - c.frame) * this.rate / this.context.sampleRate, c.length);
    return Math.min(c.timelineStart + d, this.length) / this.rate;
  }
  /** Kuuluva kohta nyt (kuten D1): getOutputTimestamp, tai kontekstin kello miinus ilmoitetut viiveet. */
  audiblePosition(i = this.now()) {
    const s = this.context.getOutputTimestamp?.();
    let l;
    return s && typeof s.contextTime == "number" && typeof s.performanceTime == "number" && s.contextTime > 0 ? l = s.contextTime + (i - s.performanceTime) / 1e3 : l = this.context.currentTime - (this.context.outputLatency ?? 0) - (this.context.baseLatency ?? 0), this.position(Math.min(l, this.context.currentTime));
  }
  /** Purkaa aikajanan näytteet [start, start + length) uusiin taulukoihin (testejä ja tarkistuksia varten, ei altaaseen). */
  async readRange(i, s, l) {
    const c = this.data?.[i];
    if (!c) throw new Error("Kappaletta ei ole ladattu");
    const d = su(c.layout, s, l, this.decoderDelay ?? 0);
    await c.ready?.(cf(c.layout, d.endFrame));
    const f = await this.decoder().decodeAudioData(au(c.bytes, c.layout, d).buffer);
    return Array.from({ length: f.numberOfChannels }, (m, k) => f.getChannelData(k).slice(d.skip, d.skip + l));
  }
  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  async loadProgressive(i, s, l) {
    const c = new AbortController();
    this.streamController = c, s.signal.addEventListener("abort", () => c.abort(), { once: !0 });
    const d = [];
    this.streams = d;
    const f = await Promise.all(_t.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: c.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const y = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(y) || y <= 0) {
        const E = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: E.byteLength, kesto: Math.round(this.now() - l), virta: !1 }), [m, { bytes: E, layout: Qa(E) }];
      }
      const v = new Hy(y, this.now);
      d.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: y, kesto: Math.round((v.doneAt ?? this.now()) - l), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(y, Uy(v.bytes.subarray(0, v.received)) ?? y);
      await v.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - l) });
      let x = Ky(v.bytes.subarray(0, Math.max(g, v.received)), y);
      if (x || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(y), x = Qa(v.bytes)), v.useLayout(x), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: x, ready: (E, M) => v.waitForBytes(E, M), has: (E) => v.has(E) }];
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
      received: this.streams.reduce((s, l) => s + l.received, 0),
      total: i ? this.streams.reduce((s, l) => s + l.total, 0) : null,
      complete: this.streams.every((s) => s.done) && (i || this.data !== null)
    };
  }
  /** Ladattu osuus (0…1) virtalatauksessa; 1, kun kaikki on ladattu tai virtaa ei käytetä. */
  get downloadProgress() {
    if (!this.streams.length) return this.data ? 1 : 0;
    const i = this.streams.reduce((s, l) => s + l.total, 0);
    return this.streams.reduce((s, l) => s + l.received, 0) / i;
  }
  /**
   * Mittaa kerran, miten selaimen dekooderi kohdistaa raakakehysten purun aikajanaan (Apple 0, Chromiumin FFmpeg 529
   * näytettä). Kokeillaan ikkunoita ja raitoja, kunnes löytyy ääntä ja bittitarkka vastaavuus. Jos ei löydy, lataus
   * päättyy hallittuun virheeseen eikä viivettä arvata (väärä arvo siirtäisi koko kappaleen).
   */
  async calibrate(i, s) {
    const l = this.decoder(), c = [], d = [];
    for (const f of _t) {
      const m = i[f].layout.frameOffsets.length, k = zy.filter(([, y]) => m > y + 2);
      if (!k.length && m >= 16) {
        const y = Math.max(4, Math.floor(m / 3));
        k.push([y, Math.min(m - 2, y + 60)]);
      }
      for (const [y, v] of k) d.push([f, y, v]);
    }
    d.sort((f, m) => f[2] - m[2]);
    for (const [f, m, k] of d) {
      const { bytes: y, layout: v } = i[f];
      if (await i[f].ready?.(v.frameOffsets[k]), !s()) return;
      const g = await l.decodeAudioData(au(y, v, { firstFrame: m, endFrame: k }).buffer);
      if (!s()) return;
      if (!om(g.getChannelData(0))) {
        c.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const x = await l.decodeAudioData(y.slice(0, v.frameOffsets[k]).buffer);
      if (!s()) return;
      const E = Vy(x.getChannelData(0), g.getChannelData(0), v, m);
      if (E !== null) {
        this.decoderDelay = E, this.record("kalibroitu", { track: f, kehys: m, dekooderiviive: E });
        return;
      }
      c.push(`${f}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new lf("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / lm(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(Qy * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((l) => l.users === 0 && !l.filling), s = i.find((l) => !l.ready || l.gen !== this.gen);
    if (s) return s;
    if (i.length && this.slots.length >= sf) return i.reduce((l, c) => l.used <= c.used ? l : c);
    if (this.slots.length < sf) {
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
    const s = this.gen, l = this.slots.find((y) => y.ready && y.gen === s && i >= y.start && i < y.start + y.length);
    if (l)
      return l.used = ++this.useCounter, Promise.resolve(l);
    const c = this.pending.find((y) => y.gen === s && i >= y.start && i < y.start + y.length);
    if (c) return c.promise;
    const d = this.data, f = this.freeSlot();
    if (!f || !d) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: s, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(f, d, s, i, m).finally(() => {
      this.pending = this.pending.filter((y) => y !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, s, l, c, d) {
    Object.assign(i, { gen: l, start: c, length: d, ready: !1, filling: !0 });
    const f = this.now();
    try {
      const m = this.decoder(), k = this.missingBytes(s, c, d);
      if (k)
        try {
          await k();
        } catch (v) {
          if (l !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw v;
        }
      const y = await Promise.all(_t.map(async (v) => {
        const { bytes: g, layout: x } = s[v], E = su(x, c, d, this.decoderDelay ?? 0), M = await m.decodeAudioData(au(g, x, E).buffer);
        return { track: v, buffer: M, plan: E };
      }));
      if (i.filling = !1, l !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: x } of y) {
        const E = i.buffers[v];
        for (let M = 0; M < E.numberOfChannels; M++) {
          const w = g.getChannelData(Math.min(M, g.numberOfChannels - 1)).subarray(x.skip, x.skip + d);
          E.copyToChannel(w, M, 0), w.length < d && (E.copyToChannel(new Float32Array(d - w.length), M, w.length), this.record("pala-lyhyt", { track: v, start: c, puuttuu: d - w.length })), d < E.length && E.copyToChannel(new Float32Array(Math.min(rg, E.length - d)), M, d);
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: d / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, s, l) {
    const c = _t.map((d) => cf(i[d].layout, su(i[d].layout, s, l, this.decoderDelay ?? 0).endFrame));
    return _t.every((d, f) => i[d].has?.(c[f]) ?? !0) ? null : (d) => Promise.all(_t.map((f, m) => i[f].ready?.(c[m], d)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, s) {
    const l = this.data, c = this.gen, d = (k) => k.gen === c && s >= k.start && s < k.start + k.length;
    if (!l || this.slots.some((k) => k.ready && d(k)) || this.pending.some(d)) return !1;
    const f = this.missingBytes(l, s, Math.min(this.segmentLength, this.length - s));
    if (!f) return !1;
    const m = new AbortController();
    return i.byteWait = m, this.setWaiting(!0), f(m.signal).then(() => {
      this.session === i && (i.byteWait = void 0, i.afterByteWait = !0, this.setWaiting(!1), this.pump());
    }, (k) => {
      this.session === i && this.fail(k);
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
    if (i) {
      this.pumping = !0;
      try {
        for (; !i.ending && !i.byteWait; ) {
          const s = this.context.currentTime, l = this.now();
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Yy) return;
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
            this.record("allas-taynna");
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
          } else this.freshClockWait && this.freshNow() && (f = Math.min(ds / 1e3, this.fresh.step));
          this.schedule(i, d, c, this.clockLag(s, l), f);
        }
      } catch (s) {
        this.session === i && this.fail(s);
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
  nextToPrepare(i, s) {
    const l = i.start + i.length;
    if ((l - s) / this.rate >= Jy) return null;
    let c = l;
    if (c >= this.length) {
      if (!this.looping) return null;
      c = 0;
    }
    const d = this.data, f = this.gen;
    if (!d) return null;
    const m = (k) => k.gen === f && c >= k.start && c < k.start + k.length;
    return this.slots.some((k) => k.ready && m(k)) || !this.pending.some(m) && this.missingBytes(d, c, Math.min(this.segmentLength, this.length - c)) ? null : c;
  }
  /**
   * Purkaa seuraavan palan ennen istunnon aloitusta, jolloin molemmat ajastetaan samalla kierroksella ja saumat
   * pysyvät palarajoilla. Ensimmäisen palan paikka varataan odotuksen ajaksi, jottei seuraavan palan purku käytä
   * sitä. Palauttaa false, jos istunto vaihtui odotuksen aikana.
   */
  async prepareNext(i, s, l, c) {
    const d = this.now();
    s.users++;
    try {
      await this.obtain(c);
    } finally {
      s.users = Math.max(0, s.users - 1);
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
    const s = this.context.sampleRate, l = i.nextFrame - Math.ceil(this.context.currentTime * s);
    return this.clockKind === "suora" ? l < this.lateLimit() : l >= Math.max(qy * s, 2 * this.lateLimit()) ? !1 : !this.freshNow();
  }
  /** Onko viimeisin tuoreen kellon havainto yhä voimassa (kello ei ole muuttunut, havainnosta ≤ FRESH_VALID_MS). */
  freshNow() {
    const i = this.fresh;
    return i !== null && this.context.currentTime === i.clock && this.now() - i.wall <= eg;
  }
  /**
   * #225 / L5.3: kuinka monta kehystä renderöinti voi olla kontekstin kellon lukeman edellä. Pala, jonka ennakko on
   * tätä pienempi, ajastetaan tuoreena aloituksena (ilmoitettu alivuoto). Ks. SNAPSHOT_STEPS.
   */
  lateLimit() {
    if (this.clockKind === "suora") return Math.max(af, (this.clockBurst ?? Li) + 2 * Li);
    const i = this.context.sampleRate, s = this.fresh, l = s !== null && this.context.currentTime === s.clock, c = l && s.step > 0 ? s.step : ig, d = l ? (s.gap + Math.max(0, this.now() - s.wall)) / 1e3 : ds / 1e3;
    return af + Math.ceil((Zy * c + d) * i);
  }
  setClockKind(i, s, l) {
    this.clockKind = i, this.clockBurst = l, this.record("kello", { laji: i, ms: Math.round(s * 10) / 10, ...l !== null ? { purske: l } : {} });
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
    const s = this.context.sampleRate, l = this.now(), c = this.context.currentTime;
    if (this.spinUntilChange(c, l, ou) !== null) {
      let d = Math.round((this.settle(l) - c) * s);
      for (let f = 1; f < ng; f++) {
        const m = this.context.currentTime;
        if (this.spinUntilChange(m, l, 3 * ou) === null) break;
        d = Math.max(d, Math.round((this.settle(l) - m) * s));
      }
      this.setClockKind("suora", this.now() - l, Math.min(of, Math.max(Li, d)));
      return;
    }
    this.setClockKind("tilannekuva", this.now() - l, null);
  }
  /** Lukee kelloa synkronisesti, kunnes se poikkeaa arvosta clock (palauttaa uuden arvon) tai aika (ms kokeen alusta) loppuu. */
  spinUntilChange(i, s, l) {
    for (let c = 0; c < 1e7 && this.now() - s < l; c++) {
      const d = this.context.currentTime;
      if (d !== i) return d;
    }
    return null;
  }
  /** Lukee kelloa, kunnes se on pysynyt paikallaan BURST_GAP_MS (purske päättyi); palauttaa arvon. */
  settle(i) {
    let s = this.context.currentTime, l = this.now();
    for (let c = 0; c < 1e7; c++) {
      const d = this.context.currentTime, f = this.now();
      if (d !== s)
        s = d, l = f;
      else if (f - l >= tg) break;
      if (f - i >= 4 * ou) break;
    }
    return s;
  }
  /**
   * #225 / L5.2: odottaa, kunnes kontekstin kello päivittyy (enintään FRESH_CLOCK_MAX_MS), jolloin pääsäikeen kello on
   * tuore juuri ajastushetkellä. Palauttaa havaitun päivitysvälin sekunteina (0, jos kello ei päivittynyt; enintään
   * FRESH_CLOCK_MAX_MS) tai null, jos istunto vaihtui. Väli lisätään aloituksen ennakkoon: äänigraafi voi renderöidä
   * enintään yhden päivitysvälin pääsäikeen kellon edellä (Chromium 128 kehystä ≈ 3 ms, Firefox Linux-CI:ssä 2688).
   */
  async freshClock(i) {
    const s = await this.waitClockChange(i);
    return s === null ? null : s > 0 && this.clockKind === null && this.clockProbeEnabled && (this.probeClock(), this.clockKind === "tilannekuva") ? this.waitClockChange(i).then((l) => l === null ? null : Math.min(ds / 1e3, l)) : Math.min(ds / 1e3, s);
  }
  /** Odottaa kontekstin kellon päivitystä (enintään FRESH_CLOCK_MAX_MS) ja kirjaa havainnon; palauttaa harppauksen (s). */
  async waitClockChange(i) {
    const s = this.context.currentTime, l = this.now();
    let c = l;
    for (let m = 0; m < 100 && this.context.currentTime === s && this.now() - l < ds; m++)
      if (c = this.now(), await this.yieldTask(), this.session !== i) return null;
    if (this.session !== i) return null;
    const d = this.now(), f = Math.max(0, this.context.currentTime - s);
    return this.fresh = { clock: this.context.currentTime, wall: d, gap: f > 0 ? d - c : d - l, step: f }, f;
  }
  /**
   * #225 / L5.2: kuinka paljon kontekstin kello (pääsäikeen currentTime) jäi seinäkellosta jälkeen purun odotuksen
   * aikana. Firefoxin pääsäikeen kello voi purun jälkeen olla äänigraafia jäljessä kokonaisen kierroksen (Linux-CI:ssä
   * 2688 kehystä): 50 ms:n päähän ajastettu aloitus osui jo renderöityyn kierrokseen ja alkoi 288 kehystä myöhässä
   * (docs/qa/225-l52-saumakorjaus/). Tuore aloitus siirretään tämän verran myöhemmäksi. Chromiumissa ja WebKitissä
   * kello etenee odotuksen ajan, jolloin viive on noin 0.
   */
  clockLag(i, s) {
    return Math.max(0, (this.now() - s) / 1e3 - (this.context.currentTime - i));
  }
  /**
   * Ajastaa palan kaikki raidat samaan kehykseen. lag on purun aikainen kellon jälki (clockLag) ja step tuoreen kellon
   * havaittu päivitysväli (L5.2); ne siirtävät tuoretta aloitusta myöhemmäksi.
   */
  schedule(i, s, l, c = 0, d = 0) {
    const f = this.context.sampleRate, m = l - s.start, k = s.length - m, y = Math.round(k * f / this.rate);
    let v = this.createSources(s);
    const g = this.context.currentTime, x = this.lateLimit(), E = this.clockKind === "suora" ? { purske: this.clockBurst } : {}, M = (Y) => Math.ceil((Y + c + Math.max(Oy + d, x / f)) * f);
    let w = i.nextFrame ?? M(g), S = i.nextFrame === null;
    const I = i.afterByteWait === !0;
    i.afterByteWait = !1, i.nextFrame !== null && i.nextFrame < Math.ceil(g * f) + x && (this.underrun(i.nextFrame, g, x, c + d, { verkko: I, ...E }), w = M(g), S = !0);
    let F = 0;
    const R = this.startSources(v, w, y, m, S ? 0 : x);
    if (this.learnBurst(g), R !== null) {
      const Y = w - Math.ceil(this.context.currentTime * f);
      this.discardSources(v);
      const D = this.context.currentTime, A = R > 0 ? Math.max(0, Math.ceil(D * f) + Li - w) : 0;
      F = Math.min(k - this.grid, Math.ceil(A * this.rate / f / this.grid) * this.grid), this.underrun(w, D, x, c + d, { verkko: I, ...E, kilpailu: !0, raita: R, tarkistusEnnakko: Y, ohitettu: F }), w = M(this.context.currentTime), v = this.createSources(s), this.startSources(v, w, Math.round((k - F) * f / this.rate), m + F, 0);
    }
    const z = w / f, V = { slot: s, frame: w, timelineStart: l + F, length: k - F, sources: v, done: !1 };
    s.users++, v[0].onended = () => this.finished(i, V), i.items.push(V), i.items.length === 1 ? this.record("soitto", { when: z, offset: l / this.rate, contextTime: this.context.currentTime, kellonViive: Math.round((c + d) * 1e3) }) : this.record("pala-ajastettu", { when: z, offset: l / this.rate, pituus: k / this.rate }), i.nextFrame = w + Math.round((k - F) * f / this.rate), i.nextTimeline = l + k;
  }
  /**
   * #225 / L5.3: suora kello eteni ajastuksen aikana (kellon luvusta start()-kutsujen jälkeen) enemmän kuin mitattu
   * purske: arvio nostetaan havaittuun (renderöintijaksoon pyöristettynä, enintään MAX_BURST). Raja pysyy mitattuna,
   * vaikka kokeen purskeet olisivat olleet tavallista pienempiä.
   */
  learnBurst(i) {
    if (this.clockKind !== "suora" || this.clockBurst === null) return;
    const s = Math.ceil(Math.round((this.context.currentTime - i) * this.context.sampleRate) / Li) * Li;
    s <= this.clockBurst || (this.clockBurst = Math.min(of, s), this.record("purske", { purske: this.clockBurst }));
  }
  /** Kirjaa alivuodon diagnostiikkaan (kaikki alivuodot) ja ilmoittaa käyttöliittymälle (onUnderrun). */
  underrun(i, s, l, c, d) {
    const f = this.context.sampleRate, m = Math.round((s * f - i) / f * 1e3);
    this.record("alivuoto", {
      myohassa: m,
      kellonViive: Math.round(c * 1e3),
      ennakko: i - Math.ceil(s * f),
      kello: this.clockKind ?? "tuntematon",
      ...d,
      raja: l
    }), this.onUnderrun?.({ myohassa: m, verkko: d.verkko, kilpailu: d.kilpailu === !0 });
  }
  createSources(i) {
    return _t.map((s) => {
      const l = this.context.createBufferSource();
      return l.buffer = i.buffers[s], l.connect(this.inputs[s]), l;
    });
  }
  /**
   * Käynnistää raidat kehyksestä frame. guard > 0: ennen jokaista start()-kutsua tarkistetaan, että kello on yhä
   * vähintään guard kehystä palan alun edellä; muuten palautetaan raidan indeksi, jota ei käynnistetty (null: kaikki).
   */
  startSources(i, s, l, c, d) {
    const f = this.context.sampleRate;
    for (const [m, k] of i.entries()) {
      if (d > 0 && s - Math.ceil(this.context.currentTime * f) < d) return m;
      k.start(s / f, c / this.rate), k.stop((s + l) / f);
    }
    return null;
  }
  discardSources(i) {
    for (const s of i) {
      s.onended = null;
      try {
        s.stop();
      } catch {
      }
      s.disconnect();
    }
  }
  stopItem(i) {
    if (!i.done) {
      i.done = !0, i.slot.users = Math.max(0, i.slot.users - 1);
      for (const s of i.sources) {
        s.onended = null;
        try {
          s.stop();
        } catch {
        }
        s.disconnect();
      }
    }
  }
  finished(i, s) {
    if (s.done) return;
    s.done = !0, s.slot.users = Math.max(0, s.slot.users - 1);
    for (const c of s.sources)
      c.onended = null, c.disconnect();
    if (this.session !== i) return;
    const l = i.items.indexOf(s);
    l > 0 && i.items.splice(0, l), this.endIfFinished(i) || this.pump();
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
    for (const s of i?.items ?? []) this.stopItem(s);
  }
  fail(i) {
    const s = this.position();
    this.stopSession(), this.abortStreams(), this.offset = s, this.error = i instanceof Error ? i.message : String(i), this.record("virhe", { message: this.error }), this.setState("virhe"), this.onError?.(this.error);
  }
}
const ag = 250, og = 1e3, um = 0.5, lg = 2e3, ug = 4e3;
class cg {
  samples = [];
  /** contextSeconds = AudioContext.currentTime, wallMs = performance.now(). */
  sample(i, s) {
    const l = this.samples[this.samples.length - 1];
    l && s <= l.wall || (this.samples.push({ context: i, wall: s }), this.samples.length > 32 && this.samples.shift());
  }
  /** Nollaa näytteet (sivu piiloon tai näkyviin, uusi konteksti, palautus): piilossa kello saa pysähtyä. */
  reset() {
    this.samples = [];
  }
  /**
   * Uusinta näytettä verrataan uusimpaan vähintään minWindowMs vanhempaan näytteeseen.
   * 'unknown', jos vertailukohtaa ei ole.
   */
  status(i = ag) {
    const s = this.samples[this.samples.length - 1];
    if (!s) return "unknown";
    for (let l = this.samples.length - 2; l >= 0; l--) {
      const c = this.samples[l], d = s.wall - c.wall;
      if (d < i) continue;
      return (s.context - c.context) * 1e3 < um * d ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function Tu(r, i, s) {
  return new Promise((l, c) => {
    const d = setTimeout(() => c(new Error(`${s}: aikaraja ${i} ms`)), i);
    r.then((f) => {
      clearTimeout(d), l(f);
    }, (f) => {
      clearTimeout(d), c(f);
    });
  });
}
async function dg(r, i = ug) {
  try {
    await Tu(r.resume(), i, "resume");
  } catch {
  }
}
async function hg(r, i = lg) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await Tu(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await Tu(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (s) {
    const l = s instanceof DOMException || s instanceof Error ? s.name : "", c = s instanceof Error ? s.message : String(s);
    return { ok: !1, reason: l && l !== "Error" ? `${l}: ${c}` : c };
  }
}
async function fg(r, {
  ms: i = 300,
  now: s = () => performance.now(),
  wait: l = (c) => new Promise((d) => setTimeout(d, c))
} = {}) {
  const c = r(), d = s();
  await l(i);
  const f = (r() - c) * 1e3, m = s() - d;
  return f >= um * Math.max(i, m);
}
const mg = 2e3, uu = { visible: !1, text: "", percent: null, announce: "" };
function pg(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class vg {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, s, l) {
    if (!i || s === "tyhja" || s === "virhe")
      return this.reset(), uu;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = pg(i);
      if (c === null && s === "ladataan") return uu;
      this.sawIncomplete = !0;
      const d = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: d } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: d };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = l + mg, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : l < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : uu;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const kg = { visible: !1, text: "", percent: null, announce: "" }, yg = 1e3;
function gg({ read: r, state: i }) {
  const s = _.useRef(new vg()), [l, c] = _.useState(kg), d = _.useRef(r);
  d.current = r, _.useEffect(() => {
    const m = setInterval(() => {
      const k = d.current(), y = s.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((v) => v.visible === y.visible && v.text === y.text && v.percent === y.percent && (y.announce === "" || v.announce === y.announce) && (y.visible || v.announce === "") ? v : { ...y, announce: y.visible ? y.announce || v.announce : "" });
    }, yg);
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
const xg = _.memo(gg, (r, i) => r.state === i.state), zu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), jg = zu.get("soitin") === "vanha", rn = !jg, cm = rn && typeof navigator < "u" && navigator.webdriver === !0, wg = cm && zu.get("naytetaajuus") === "44100" ? 44100 : 48e3, Sg = 250, Eg = 3, Ng = 2e4, Cg = 6e3, Tg = rn && zu.get("lataus") !== "koko";
function Mg() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const bg = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let dm = null;
function _g() {
  return gy(new URLSearchParams(location.search).get("kappale")) ?? dm ?? yy;
}
function Ag(r) {
  dm = r;
  const i = new URL(location.href);
  im(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", xy(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const Pg = {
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
}, df = 1e-3;
function hf(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function ff(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Rg({ onBack: r }) {
  const i = _.useRef(null), s = _.useRef(null), l = _.useRef(null), c = _.useRef(0), d = _.useRef(new Vf()), f = _.useRef(null), m = _.useRef(null), k = _.useRef(0), y = _.useRef(new cg()), v = _.useRef(!1), g = _.useRef(!1), x = _.useRef(!1), [E, M] = _.useState(""), [w, S] = _.useState(!1), [I, F] = _.useState("tyhja"), [R, z] = _.useState(!1), [V, Y] = _.useState(""), D = _.useRef([]), A = _.useRef(null);
  _.useEffect(() => () => {
    A.current !== null && clearTimeout(A.current);
  }, []);
  const [K, Z] = _.useState(_g), re = Pg[K], [Ee, W] = _.useState(!1), [oe, U] = _.useState(!0), [le, de] = _.useState(!0), [G, ue] = _.useState(!1), [ee, T] = _.useState(!1), [N, te] = _.useState(!1), [fe, Te] = _.useState(ak), [H] = _.useState(() => xk()), me = _.useRef(null), [Me, De] = _.useState(""), [ie, ce] = _.useState(0), [ae, ge] = _.useState(0), [_e, se] = _.useState("");
  function ke(P = !1, Q, he) {
    const ye = i.current;
    if (ye)
      for (const Le of [s.current, l.current])
        Le && (!Q || Le === Q) && d.current.align(ye, Le, P, void 0, he);
  }
  function xe() {
    return [
      ["backing", i.current, !0],
      ["guitar", s.current, oe],
      ["vocals", l.current, le]
    ];
  }
  function be(P = fe, Q) {
    if (rn) {
      const he = m.current?.player;
      if (he) for (const [ye, , Le] of xe()) he.setLevel(ye, Ql(ye, P, Q?.[ye] ?? Le));
      return;
    }
    for (const [he, ye, Le] of xe()) {
      if (!ye) continue;
      const Ue = Ql(he, P, Q?.[he] ?? Le);
      if (H === "webaudio" && me.current?.routed(ye))
        me.current.setLevel(ye, Ue);
      else
        try {
          ye.volume = Ql(he, P);
        } catch {
        }
    }
  }
  function Re(P) {
    Te(P), ok(P), be(P);
  }
  function $e() {
    if (rn) {
      const P = m.current?.player;
      P?.playing && ce(P.pause());
    }
    c.current++, i.current?.pause(), s.current?.pause(), l.current?.pause(), W(!1);
  }
  function Ge(P) {
    if (P !== K) {
      rn && (k.current++, m.current?.player.release()), f.current = null, $e();
      for (const Q of [i.current, s.current, l.current])
        if (Q)
          try {
            Q.currentTime = 0;
          } catch {
          }
      ce(0), ge(0), se(""), S(!1), M(""), Z(P), Ag(P);
    }
  }
  function Ie(P) {
    if (rn) {
      const ye = m.current?.player, Le = Math.max(0, Math.min(P, ae > 0 ? ae : P));
      ce(Le), ye?.state === "valmis" ? (f.current = null, ye.seek(Le)) : f.current = Le;
      return;
    }
    const Q = i.current;
    if (!Q || !Number.isFinite(P)) return;
    const he = Math.max(0, Math.min(P, Number.isFinite(Q.duration) ? Q.duration : P));
    f.current = he, ce(he), hf(Q, he);
  }
  function Qe(P) {
    const Q = f.current;
    if (Q === null || P !== i.current || P.seeking) return;
    const he = Number.isFinite(P.duration) ? Math.min(Q, P.duration) : Q;
    if (he !== Q && (f.current = he, ce(he)), Math.abs(P.currentTime - he) < df) return;
    const ye = P.seekable;
    for (let Le = 0; Le < ye.length; Le++)
      if (ye.start(Le) <= he && he <= ye.end(Le)) {
        hf(P, he);
        return;
      }
  }
  function ot(P) {
    if (P !== i.current) return;
    const Q = f.current;
    if (Q === null)
      ce(P.currentTime);
    else if (P.readyState >= 1 && !P.seeking && Math.abs(P.currentTime - Q) < df) {
      f.current = null, ke(!0);
      return;
    }
    P.paused || ke();
  }
  function It() {
    if (m.current) return m.current;
    try {
      const P = Iy({ sampleRate: wg }), Q = new lu(P, { progressive: Tg });
      return Q.onStateChange = F, Q.onWaitingChange = z, Q.onUnderrun = ({ myohassa: he, verkko: ye }) => {
        const Le = performance.now();
        D.current = [...D.current.filter((Je) => Le - Je < Ng), Le], !(!(D.current.length >= Eg) && (ye || he < Sg)) && (Y(ye ? "Yhteys on hidas: toisto pysähtyy hetkittäin, kun kappaletta ladataan." : "Toisto katkesi hetkeksi, koska laite ei ehtinyt valmistella ääntä ajoissa."), A.current !== null && clearTimeout(A.current), A.current = setTimeout(() => {
          A.current = null, Y("");
        }, Cg));
      }, Q.onError = (he) => {
        const ye = Q.position();
        f.current = ye, W(!1), ce(ye), se(`Toisto keskeytyi (${he}). Paina Soita uudelleen.`);
      }, Q.onEnded = () => {
        W(!1), ce(Q.duration);
      }, P.onstatechange = () => {
        P.state === "interrupted" && (x.current = !0), P.state !== "running" && Q.playing && (ce(Q.pause()), W(!1));
      }, y.current.reset(), v.current = !1, m.current = { context: P, player: Q }, x.current = !1, be(), Q.setLoop(G), cm && (window.__kappaleD1 = { context: P, player: Q }), m.current;
    } catch (P) {
      return se("Web Audio ei ole käytettävissä tässä selaimessa. " + (P instanceof Error ? P.message : "")), S(!0), null;
    }
  }
  function it() {
    k.current++;
    const P = m.current;
    m.current = null, P && (P.context.onstatechange = null, P.player.dispose(), P.context.close().catch(() => {
    })), y.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function ze(P, Q) {
    g.current = !0, M("Palautetaan ääntä…");
    try {
      const he = await hg(P), ye = he.ok && await fg(() => P.currentTime);
      if (Q !== k.current) return !1;
      if (y.current.reset(), ye)
        return v.current = !1, !0;
      if (he.reason?.startsWith("NotAllowedError"))
        return se("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const Le = f.current ?? m.current?.player.position() ?? 0;
      return it(), f.current = Le, ce(Le), F("tyhja"), se("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, M("");
    }
  }
  function rt() {
    const P = m.current?.player, Q = f.current ?? (P?.state === "valmis" ? P.position() : ie);
    it(), f.current = Q > 0 ? Q : null, ce(Q), F("tyhja");
  }
  async function At() {
    if (g.current) return;
    M("");
    const P = m.current?.player;
    if (P && (P.state === "ladataan" || P.state === "puretaan")) {
      k.current++, P.cancel();
      return;
    }
    x.current && m.current && !Ee && rt();
    const Q = It();
    if (!Q) return;
    const { context: he, player: ye } = Q;
    if (Ee) {
      ce(ye.pause()), W(!1);
      return;
    }
    const Le = he.state === "running" ? Promise.resolve() : dg(he);
    se(""), S(!1);
    const Ue = ++k.current;
    if (ye.state !== "valmis") {
      const xt = await ye.load({ backing: re.backing, guitar: re.guitar, vocals: re.vocals });
      if (Ue !== k.current) return;
      if (xt === "virhe") {
        const ft = ye instanceof lu ? ye.errorKind : "lataus", an = ft === "kalibrointi" || ft === "naytetaajuus";
        se(an ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ye.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), S(an);
        return;
      }
      if (xt !== "valmis") return;
      ge(ye.duration);
    }
    if (await Le, Ue !== k.current) return;
    if (x.current) {
      M("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (he.state !== "running") {
      se(`Ääni ei käynnistynyt (Web Audio: ${he.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || y.current.status() === "stalled") {
      if (!await ze(he, Ue) || Ue !== k.current) return;
      if (x.current) {
        M("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    f.current !== null && (ye.seek(f.current), f.current = null);
    let Je = ye.position();
    if (Je >= ye.duration - 0.05 && (Je = 0), !ye.play(Je)) {
      se("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    ce(Je), W(!0);
  }
  async function Vt() {
    if (rn) {
      await At();
      return;
    }
    const P = i.current, Q = s.current, he = l.current;
    if (!P || !Q || !he) return;
    if (Ee) {
      $e();
      return;
    }
    se("");
    const ye = f.current ?? P.currentTime;
    if (Number.isFinite(P.duration) && ye >= P.duration - 0.05 && Ie(0), Qe(P), H === "webaudio") {
      const Je = me.current ??= new Sk(), xt = Je.unlock() && [P, Q, he].map((ft) => Je.route(ft)).every(Boolean);
      De(xt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Je.lastError);
    }
    be(), Q.muted = !oe, he.muted = !le, ke(!0, void 0, uk);
    const Le = ++c.current;
    oe || Q.pause(), le || he.pause();
    const Ue = [P, ...oe ? [Q] : [], ...le ? [he] : []];
    if (!zf(Ue)) {
      dk(Ue);
      const Je = await hk(Ue, ck, () => Le !== c.current);
      if (Je === "ohitettu" || Le !== c.current) return;
      if (Je === "virhe") {
        $e(), se("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (d.current.hold(performance.now() + Ph), await Promise.all(Ue.map((Je) => Je.play())), Le !== c.current) return;
      if (d.current.hold(performance.now() + Ph), ke(), W(!0), H === "webaudio" && me.current?.routed(P)) {
        const Je = me.current;
        setTimeout(() => {
          Le === c.current && Je.state !== "running" && se(`Ääni ei käynnistynyt (Web Audio: ${Je.state}). Pysäytä ja soita uudelleen.${Je.lastError ? " " + Je.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Le !== c.current) return;
      $e(), se("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function Pt(P, Q, he) {
    if (!P) return;
    if (P.muted = !Q, !Q) {
      P.pause();
      return;
    }
    !i.current || !Ee || (ke(!0, P), P.play().catch(() => se(he + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function Ve(P) {
    U(P), be(fe, { guitar: P }), Pt(s.current, P, "Kitararaita");
  }
  function Ye(P) {
    de(P), be(fe, { vocals: P }), Pt(l.current, P, "Lauluraita");
  }
  return _.useEffect(() => {
    const P = () => {
      document.hidden && $e();
    };
    return document.addEventListener("visibilitychange", P), () => {
      document.removeEventListener("visibilitychange", P), c.current++, i.current?.pause(), s.current?.pause(), l.current?.pause(), me.current?.close(), it();
    };
  }, []), _.useEffect(() => {
    if (!rn) return;
    const P = y.current, Q = () => {
      P.reset(), document.hidden && m.current && (x.current = !0);
    };
    document.addEventListener("visibilitychange", Q);
    const he = bg(), ye = () => {
      he?.state === "interrupted" && m.current && (x.current = !0);
    };
    he?.addEventListener?.("statechange", ye);
    const Le = setInterval(() => {
      const Ue = m.current;
      if (!Ue || document.hidden || Ue.context.state !== "running" || g.current) {
        P.reset();
        return;
      }
      P.sample(Ue.context.currentTime, performance.now()), !(!Ue.player.playing || P.status(og) !== "stalled") && (v.current = !0, ce(Ue.player.pause()), W(!1), se("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(Le), document.removeEventListener("visibilitychange", Q), he?.removeEventListener?.("statechange", ye);
    };
  }, []), _.useEffect(() => {
    be();
  }, [K]), _.useEffect(() => {
    m.current?.player.setLoop(G);
  }, [G]), _.useEffect(() => {
    if (!rn || !Ee) return;
    let P = 0, Q = "", he = 0;
    const ye = () => {
      const Le = m.current?.player;
      if (Le?.playing) {
        const Ue = Le.audiblePosition(), Je = Bu(Ue, K), xt = `${Je.sectionIndex}:${Je.barIndex}:${Je.beat}`, ft = performance.now();
        (xt !== Q || ft - he > 250) && (Q = xt, he = ft, ce(Ue));
      }
      P = requestAnimationFrame(ye);
    };
    return P = requestAnimationFrame(ye), () => cancelAnimationFrame(P);
  }, [Ee, K]), /* @__PURE__ */ o.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
    /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "KAPPALEHARJOITTELU · MALLIKAPPALE 01" }),
    /* @__PURE__ */ o.jsx("h2", { id: "song-journey-title", children: "Yksi sointu, kaksi askelta" }),
    /* @__PURE__ */ o.jsx("p", { className: "learning-lead song-lead", children: "Avaa sointukartta nähdäksesi soinnut ja sanat tai harjoitellaksesi sointuja muistista. Voit myös mykistää mallikitaran tai laulun ja toistaa kappaletta looppina." }),
    /* @__PURE__ */ o.jsxs("label", { className: "song-version", htmlFor: "song-version-select", children: [
      /* @__PURE__ */ o.jsx("span", { children: "Versio" }),
      /* @__PURE__ */ o.jsxs(
        "select",
        {
          id: "song-version-select",
          value: K,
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
          re.label,
          " · ",
          re.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          Vt();
        }, children: Ee ? "■ Tauko" : I === "ladataan" || I === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ o.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: ae > 0 ? ae : 1,
            step: 0.1,
            value: Math.min(ie, ae > 0 ? ae : 1),
            disabled: ae <= 0,
            onChange: (P) => Ie(Number(P.target.value))
          }
        ),
        /* @__PURE__ */ o.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          ff(ie),
          " / ",
          ff(ae)
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: oe,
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
              checked: le,
              onChange: (P) => Ye(P.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { children: [
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "checkbox",
              checked: G,
              onChange: (P) => ue(P.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ o.jsxs("label", { className: "song-volume", "data-volume-mode": H, children: [
          /* @__PURE__ */ o.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ o.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            fe > 0 && /* @__PURE__ */ o.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            fe > 50 && /* @__PURE__ */ o.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ o.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: fe,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": fe + " %",
              onChange: (P) => Re(Number(P.target.value))
            }
          ),
          /* @__PURE__ */ o.jsxs("output", { "aria-hidden": "true", children: [
            fe,
            " %"
          ] })
        ] })
      ] }),
      Me && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", children: Me }),
      /* @__PURE__ */ o.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ o.jsxs("a", { href: re.download, download: re.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ o.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ o.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ o.jsxs("span", { children: [
          re.label,
          ", koko kappale · ",
          re.downloadSize
        ] })
      ] }),
      _e && /* @__PURE__ */ o.jsxs("p", { className: "backing-error", role: "alert", children: [
        _e,
        w && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          " ",
          /* @__PURE__ */ o.jsx("a", { href: Mg(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      E && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", children: E }),
      rn && R && /* @__PURE__ */ o.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      rn && V && /* @__PURE__ */ o.jsx("p", { className: "tools-note song-interruption", role: "status", children: V }),
      rn && /* @__PURE__ */ o.jsx(xg, { state: I, read: () => {
        const P = m.current?.player;
        return P instanceof lu ? { status: P.downloadStatus, state: P.state } : null;
      } }),
      !rn && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx(
          "audio",
          {
            ref: i,
            src: re.backing,
            preload: "metadata",
            loop: G,
            onLoadedMetadata: (P) => {
              P.currentTarget === i.current && (ge(P.currentTarget.duration), Qe(P.currentTarget));
            },
            onProgress: (P) => Qe(P.currentTarget),
            onCanPlay: (P) => Qe(P.currentTarget),
            onTimeUpdate: (P) => ot(P.currentTarget),
            onEnded: (P) => {
              P.currentTarget !== i.current || P.currentTarget.loop || (f.current = null, s.current?.pause(), l.current?.pause(), W(!1), ce(P.currentTarget.duration));
            },
            onPause: (P) => {
              P.currentTarget === i.current && W(!1);
            },
            onError: () => se(re.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          K + "-backing"
        ),
        /* @__PURE__ */ o.jsx(
          "audio",
          {
            ref: s,
            src: re.guitar,
            preload: "metadata",
            muted: !oe,
            loop: G,
            onLoadedMetadata: () => {
              i.current?.paused && ke(!0);
            },
            onError: () => se(re.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          K + "-guitar"
        ),
        /* @__PURE__ */ o.jsx(
          "audio",
          {
            ref: l,
            src: re.vocals,
            preload: "metadata",
            muted: !le,
            loop: G,
            onLoadedMetadata: () => {
              i.current?.paused && ke(!0);
            },
            onError: () => se(re.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          K + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { className: "song-chart-collapse", open: ee, children: [
      /* @__PURE__ */ o.jsx("summary", { onClick: (P) => {
        P.preventDefault(), T((Q) => !Q);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ o.jsx(_y, { version: K, position: ie, loop: G, onSeek: Ie })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { className: "song-scales-collapse", open: N, children: [
      /* @__PURE__ */ o.jsx("summary", { onClick: (P) => {
        P.preventDefault(), te((Q) => !Q);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ o.jsx(Ly, { open: N })
    ] })
  ] });
}
const Mu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Ya = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), hm = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, bu = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function Lg(r, i, s, l) {
  if (l) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${bu(s)}. Vaihda laite Mikrofonin asetuksista.`,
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
function fm({ frame: r, threshold: i }) {
  const s = r?.rms ?? 0, l = wr(s), c = (r?.peak ?? 0) >= 0.98 ? "clip" : s >= i ? "over" : "under";
  return /* @__PURE__ */ o.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, l)),
      "aria-valuetext": `${Ya(Math.max(-60, l), 0)} desibeliä${s >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ o.jsx("div", { className: "meter-fill", style: { width: `${Ih(s) * 100}%` } }),
        /* @__PURE__ */ o.jsx("div", { className: "meter-threshold", style: { left: `${Ih(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Og({ mic: r, frame: i, heard: s, s: l, now: c }) {
  const d = Yf(r.phase, i), f = s && c - s.at < 1500 ? s : null, m = d === "pitch" || d === "untuned" || f ? f ? `Kuulen: ${Fe(f.midi, l.flats, !0)} · ${hm(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : d === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : d === "silent" ? "Kuuntelen… soita sävel" : Mu[d];
  return /* @__PURE__ */ o.jsxs("div", { className: `mic-live ${d}`, children: [
    /* @__PURE__ */ o.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ o.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ o.jsx(fm, { frame: i, threshold: l.minRms })
  ] });
}
function $g({ mic: r, frame: i, heard: s, accepted: l, now: c, s: d, change: f, devices: m, locked: k, calibrating: y, calibration: v, onTest: g, onStop: x, onCalibrate: E }) {
  const M = _.useId(), w = Yf(r.phase, i), S = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", I = r.phase === "on", F = s && c - s.at < 1500 ? s : null, R = F && (w === "pitch" || w === "untuned"), z = I && (i?.peak ?? 0) >= 0.98, V = r.phase === "error" ? [] : Lg(w, d, r.info, z), Y = !d.device || m.some((A) => A.deviceId === d.device), D = (A, K) => f({ ...d, [A]: K });
  return /* @__PURE__ */ o.jsxs("section", { className: "mic-panel", "aria-labelledby": `${M}-title`, children: [
    /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ o.jsx("h2", { id: `${M}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ o.jsx("span", { children: d.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ o.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ o.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : Mu[w],
      w === "pitch" && F ? ` ${Fe(F.midi, d.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ o.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${bu(r.info)}.` : r.phase === "error" ? r.error : Mu[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    I && /* @__PURE__ */ o.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ o.jsxs("dd", { "data-testid": "mic-device", children: [
          bu(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ o.jsxs("dd", { children: [
          /* @__PURE__ */ o.jsx(fm, { frame: i, threshold: d.minRms }),
          /* @__PURE__ */ o.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Ya(Math.max(-60, wr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: R ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ o.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: F ? Fe(F.midi, d.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: R ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ o.jsx("dd", { "data-testid": "mic-frequency", children: F ? `${Ya(F.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: R ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ o.jsx("dd", { "data-testid": "mic-cents", children: F ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          hm(F.cents),
          " senttiä",
          /* @__PURE__ */ o.jsx("span", { className: `cents ${F.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ o.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, F.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ o.jsxs("div", { className: R ? "" : "stale", children: [
        /* @__PURE__ */ o.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ o.jsx("dd", { "data-testid": "mic-clarity", children: F ? `${Math.round(F.clarity * 100)} %` : i?.clarity !== void 0 && w === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(d.clarity * 100)} %` : "–" })
      ] })
    ] }),
    I && l && c - l.timestamp < 4e3 && /* @__PURE__ */ o.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Fe(l.midi, d.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    V.length > 0 && I && /* @__PURE__ */ o.jsx("ul", { className: "mic-advice", children: V.map((A) => /* @__PURE__ */ o.jsx("li", { children: A }, A)) }),
    r.phase === "error" && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ o.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
      S ? /* @__PURE__ */ o.jsx("button", { type: "button", onClick: x, children: "Lopeta testi" }) : /* @__PURE__ */ o.jsx("button", { type: "button", className: d.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      S && I && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: y, onClick: E, children: y ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ o.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ o.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsx("label", { htmlFor: `${M}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ o.jsxs("select", { id: `${M}-device`, value: d.device, onChange: (A) => D("device", A.target.value), children: [
              /* @__PURE__ */ o.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !Y && /* @__PURE__ */ o.jsx("option", { value: d.device, children: "Aiemmin valittu laite" }),
              m.map((A, K) => /* @__PURE__ */ o.jsx("option", { value: A.deviceId, children: A.label || `Äänitulo ${K + 1}` }, A.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-rms`, children: [
              "Äänikynnys · ",
              Ya(wr(d.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: d.minRms, onChange: (A) => D("minRms", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(d.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: d.clarity, onChange: (A) => D("clarity", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-stability`, children: [
              "Vakaa sävel vähintään · ",
              d.stability,
              " ms"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-stability`, type: "range", min: "120", max: "800", step: "20", value: d.stability, onChange: (A) => D("stability", Number(A.target.value)) })
          ] }),
          /* @__PURE__ */ o.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ o.jsxs("label", { htmlFor: `${M}-cents`, children: [
              "Vireen toleranssi · ±",
              d.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ o.jsx("input", { id: `${M}-cents`, type: "range", min: "10", max: "45", step: "1", value: d.cents, onChange: (A) => D("cents", Number(A.target.value)) })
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
function Ig(r, i) {
  const s = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), l = URL.createObjectURL(s), c = document.createElement("a");
  c.href = l, c.download = r, c.click(), setTimeout(() => URL.revokeObjectURL(l), 1e3);
}
function Fg({ notice: r, label: i, file: s, actions: l, unknownRemoval: c, disabled: d = !1, changed: f }) {
  const { kept: m, ambiguous: k, unknown: y } = r, v = m.filter((S) => S.reason !== "tuntematon").length, g = m.length - v;
  if (!m.length && !k && !y) return null;
  const x = async () => Ig(s, await l.exportEvidence()), E = Mv(r), M = async () => {
    const I = [v === 1 ? "tallessa oleva eriävä kopio" : v > 1 ? `${v} tallessa olevaa eriävää kopiota` : "", k ? `epäselvän tallennuksen merkintä (revisio ${k.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${i}: poistetaanko ${I}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await l.forget(E), f?.());
  }, w = async () => {
    const S = y?.where === "peili" ? "yhteensopivuuskopion" : "tallenteen";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${S} (${i})? Alkuperäinen talletetaan tuntemattoman tallennusversion kopioksi, jonka voi ladata painikkeella Lataa eriävät kopiot. ${c} Lataa se ensin talteen, jos haluat varmasti säilyttää sen.`) && (await l.replace?.(), f?.());
  };
  return /* @__PURE__ */ o.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    y && /* @__PURE__ */ o.jsxs("p", { children: [
      y.where === "peili" ? `${i}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${i}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    v > 0 && /* @__PURE__ */ o.jsxs("p", { children: [
      i,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      v,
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
    k && /* @__PURE__ */ o.jsxs("p", { children: [
      i,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      k.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
        x();
      }, children: "Lataa eriävät kopiot" }),
      y && l.replace && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: d, onClick: () => {
        w();
      }, children: y.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (v > 0 || k) && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: d, onClick: () => {
        M();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const Dg = (r) => r.mode === "scale" ? Be.scaleNotes(Be.SCALES[r.scale]) : $i[r.mode === "caged" ? "maj" : r.chord].tones, mf = (r, i) => Dg(r).find(([s]) => s === i)?.[1], mm = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Bg = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function zg(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Vg(r, i, s, l, c) {
  return i.choices === "degree" ? `Oikein! ${vs(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : mm(r) ? `Oikein! ${i.degree}. aste on ${vs(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${Fe(i.reference, r.flats, !0)} → ${i.name} on ${ks[i.interval]} ${Bg(i)}.` : r.mode === "notes" ? s === "board" && c ? `Oikein! ${Fe(c.midi, r.flats)} on ${kf[c.string]}: ${Ii(c.fret)}.` : `Oikein! Soitit sävelen ${Fe(l, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Kg(r, i, s, l, c) {
  if (s === "note") return `Ei ${Fe(l, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (s === "degree") return `Ei ${mf(r, l) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const d = Ze(c.midi) === Ze(i.midi);
  if (r.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${sn[c.string]}-kieli. Etsi sävel ${Pu[i.position.string]}.` : d ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${Fe(c.midi, r.flats)}. Etsi ${i.name}.`;
  if (mm(r)) {
    const f = Ze(c.midi - r.root), m = mf(r, f), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? d && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : d ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${vs(r.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${Fe(c.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return d ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Fe(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Ug(r, i, s) {
  const l = Fe(s, r.flats, !0);
  return Ze(s) === Ze(i.midi) ? `Kuulin sävelen ${l}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${l}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function pm(r, i = !1) {
  const s = r.split(":"), l = (f) => Number(s[f]), c = (...f) => f.every((m) => Number.isInteger(l(m))), d = (f, m) => sn[f] ? `${sn[f]}-kieli, ${Ii(m)}` : null;
  switch (s[0]) {
    case "notes":
      return c(1, 2) ? d(l(1), l(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${Fe(l(1), i)}${s[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return s.length === 2 && c(1) ? `Kuule ja toista: ${Fe(l(1), i, !0)}` : c(1, 2) && d(l(1), l(2)) ? `Kuule ja toista: ${d(l(1), l(2))}` : null;
    case "interval":
      return c(1) && ks[l(1)] ? `${ks[l(1)]} ${s[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const f = s[2];
      if (!c(1, 3) || !$i[f]) return null;
      const m = $i[f].tones.find(([k]) => k === l(3))?.[1];
      return m ? `${yf(l(1), f)}: ${m}. aste${s[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const f = Be.SCALES[s[2]];
      if (!c(1) || !f) return null;
      const m = `${hi(l(1))}-${f.name}`;
      if (s.length === 5 && c(3)) {
        const k = Be.scaleNotes(f).find(([y]) => y === l(3))?.[1];
        return k ? `${m}: ${k}. aste${s[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && d(l(3), l(4)) ? `${m}: ${d(l(3), l(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(s[2] ?? "?")) return null;
      const f = `${hi(l(1))}-duuri, ${s[2]}-muoto`;
      if (s.length === 4 && c(3)) {
        const m = $i.maj.tones.find(([k]) => k === l(3))?.[1];
        return m ? `${f}: ${m}. aste` : null;
      }
      return c(3, 4) && d(l(3), l(4)) ? `${f}: ${d(l(3), l(4))}` : null;
    }
    default:
      return null;
  }
}
function pf(r) {
  return Object.entries(r).flatMap(([i, s]) => {
    const [l, c, d, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(d) ? [] : [{ key: i, input: l, check: c, guided: d === "guided", item: f.join(":"), mode: f[0], stat: s }];
  });
}
const _u = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Hg = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Wg(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${kr(r.mode)}${r.hints ? ` · ${no[r.hints].title}` : ""} · ${i} · keskimäärin ${_u(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
const Gg = "Kitaraharjoittelijassa kopio poistuu, kun poistat harjoitustulokset. Se poistuu myös, kun kolme uudempaa kopiota syrjäyttää sen tai kun sivuston tiedot poistetaan selaimesta.", Qg = {
  poistettu: "Harjoitustulokset poistettu.",
  "peili-odottaa": "Harjoitustulokset poistettiin selaintietokannasta, mutta selaimen yhteensopivuuskopiota ei voitu vielä päivittää. Vanhempi sivuversio voi näyttää poistetut tulokset, kunnes päivitys onnistuu. Valitse Tarkista selaintallennus uudelleen.",
  "ei-poistettu": "Tuloksia ei poistettu, koska selaintallennusta ei voitu lukea tai vahvistaa. Aiemmat tiedot ovat ennallaan. Voit yrittää nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta.",
  epavarma: "Nollausta ei voitu vahvistaa, eikä selaimesta voitu tarkistaa, poistettiinko tulokset. Näkyvät tiedot voivat olla vanhentuneita. Valitse Tarkista selaintallennus uudelleen ja yritä sitten nollausta uudelleen. Jos virhe toistuu, lataa käytettävissä olevista tiedoista varmuuskopio ja eriävät kopiot ennen kuin poistat sivuston tiedot selaimesta."
};
function vm(r, i) {
  const s = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), l = URL.createObjectURL(s), c = document.createElement("a");
  c.href = l, c.download = r, c.click(), setTimeout(() => URL.revokeObjectURL(l), 1e3);
}
function km({ store: r, warning: i = !1 }) {
  const s = r.unconfirmedResults;
  return s.length ? /* @__PURE__ */ o.jsxs("div", { children: [
    i && /* @__PURE__ */ o.jsx("p", { role: "status", children: r.warning }),
    /* @__PURE__ */ o.jsxs("p", { children: [
      s.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => vm(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: s }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function Yg({ store: r, s: i, locked: s, changed: l }) {
  const [c, d] = _.useState(""), [f, m] = _.useState(!1), k = _.useRef(null), { recent: y, sessions: v, stats: g } = r.data, x = Di(i), E = Tf(i), M = [...new Set(y.map((R) => R.mode))].map((R) => {
    const z = y.filter((V) => V.mode === R);
    return { mode: R, ...vu(z), last: Math.max(...z.map((V) => V.at)) };
  }).sort((R, z) => z.last - R.last), w = pf(g).filter((R) => !R.guided && R.mode === i.mode && R.input === x && R.check === E && R.stat.attempts >= 3).map((R) => ({ ...R, score: Ou(R.stat), text: pm(R.item, i.flats) })).filter((R) => R.text && R.score < 0.8).sort((R, z) => R.score - z.score).slice(0, 5), S = pf(g).reduce((R, z) => R + z.stat.attempts, 0);
  async function I(R) {
    if (R)
      try {
        const z = await R.text();
        if (S && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(z), d(r.warning ? "" : "Varmuuskopio palautettu."), m(!1), l();
      } catch {
        d("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio."), m(!0);
      } finally {
        k.current && (k.current.value = "");
      }
  }
  async function F() {
    const { kept: R, ambiguous: z } = r.evidence, V = R.filter((A) => A.reason === "tuntematon").length, Y = [
      R.length > V || z ? " Myös tallessa olevat eriävät kopiot poistetaan." : "",
      V ? ` Myös ${V === 1 ? "tallessa oleva tuntemattoman tallennusversion kopio poistetaan" : `${V} tallessa olevaa tuntemattoman tallennusversion kopiota poistetaan`}. Sen on voinut kirjoittaa uudempi sivuversio.` : "",
      R.length || z ? " Jos haluat säilyttää kopiot, valitse Peruuta ja lataa ne ensin painikkeella Lataa eriävät kopiot." : ""
    ].join("");
    if (!window.confirm(`Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät.${Y} Tätä ei voi perua.`)) return;
    const D = await r.clearProgress();
    d(Qg[D]), m(D !== "poistettu"), l();
  }
  return /* @__PURE__ */ o.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ o.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    S === 0 ? /* @__PURE__ */ o.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("p", { children: [
        S,
        " vastattua kysymystä · ",
        v.length,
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
        /* @__PURE__ */ o.jsx("tbody", { children: M.map((R) => /* @__PURE__ */ o.jsxs("tr", { children: [
          /* @__PURE__ */ o.jsx("th", { scope: "row", children: kr(R.mode) }),
          /* @__PURE__ */ o.jsx("td", { children: R.count }),
          /* @__PURE__ */ o.jsx("td", { children: R.solo ? `${R.soloFirst}/${R.solo} · ${Math.round(R.soloFirst / R.solo * 100)} %` : "–" }),
          /* @__PURE__ */ o.jsx("td", { children: R.guided }),
          /* @__PURE__ */ o.jsx("td", { children: _u(R.ms / R.count) })
        ] }, R.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ o.jsx("h3", { children: "Seuraavaksi" }),
    w.length ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        kr(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ o.jsx("ul", { children: w.map((R) => /* @__PURE__ */ o.jsxs("li", { children: [
        R.text,
        " · viime aikoina ",
        Math.round(gs(R.stat) * 100),
        " % heti oikein · ",
        _u(xs(R.stat))
      ] }, R.key)) })
    ] }) : /* @__PURE__ */ o.jsx("p", { children: S ? `Harjoituksessa ${kr(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ o.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Hg[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ o.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ o.jsx(Uv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: g, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      v.length ? /* @__PURE__ */ o.jsx("ul", { children: v.slice(-10).reverse().map((R) => /* @__PURE__ */ o.jsx("li", { children: Wg(R) }, R.id)) }) : /* @__PURE__ */ o.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ o.jsxs("details", { children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ o.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ o.jsx("button", { type: "button", disabled: r.loading, onClick: () => vm("musiikin-kartta-harjoittelu.json", r.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ o.jsx("button", { type: "button", disabled: s, onClick: () => k.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ o.jsx("input", { ref: k, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (R) => {
          I(R.target.files?.[0]);
        } }),
        /* @__PURE__ */ o.jsx("button", { type: "button", disabled: s || !S, onClick: F, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ o.jsx("p", { role: "status", className: f ? "error" : void 0, "data-testid": "progress-note", children: c })
    ] }),
    /* @__PURE__ */ o.jsx(
      Fg,
      {
        notice: r.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: s,
        unknownRemoval: Gg,
        changed: l,
        actions: {
          exportEvidence: () => r.evidenceExport(),
          forget: (R) => r.forgetEvidence(R),
          replace: r.evidence.unknown?.where === "peili" ? () => r.replaceUnknownMirror() : async () => {
            await r.replaceUnknownStored();
          }
        }
      }
    ),
    r.warning && /* @__PURE__ */ o.jsx("p", { role: "status", className: "error", children: r.warning }),
    r.warning && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: s, onClick: () => {
      r.retryStorage();
    }, children: "Tarkista selaintallennus uudelleen" }),
    /* @__PURE__ */ o.jsx(km, { store: r })
  ] });
}
function Jg() {
  try {
    return new Eh(localStorage, navigator.locks);
  } catch {
    return new Eh();
  }
}
const vf = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Xg = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Zg = [0, 2, 4, 5, 7, 9, 11];
function qg(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function e0() {
  const [r] = _.useState(Jg), [i, s] = _.useState(() => jh(location.search, r.data.settings)), [, l] = _.useReducer((O) => O + 1, 0);
  _.useEffect(() => {
    let O = !0;
    const pe = r.subscribe(l);
    return r.ready.then(() => {
      O && s(jh(location.search, r.data.settings));
    }), () => {
      O = !1, pe();
    };
  }, [r]);
  const c = _.useRef(null), d = _.useRef(new Qk()), f = _.useRef(new Ns()), m = _.useRef(0), k = _.useRef(), y = _.useRef(), v = _.useRef(null), g = _.useRef(0), x = _.useRef(null), E = _.useRef(i);
  E.current = i;
  const [M, w] = _.useState({ phase: "off", purpose: "none" }), S = _.useRef(M), I = (O) => {
    S.current = O, w(O);
  }, [F, R] = _.useState(null), [z, V] = _.useState(null), [Y, D] = _.useState(null), [A, K] = _.useState(0), [Z, re] = _.useState([]), [Ee, W] = _.useState(!1), [oe, U] = _.useState(!1), [le, de] = _.useState(""), [G, ue] = _.useState("info"), [ee, T] = _.useState(""), [N, te] = _.useState(0), [fe, Te] = _.useState([]), [H, me] = _.useState([]), [Me, De] = _.useState(null), [ie, ce] = _.useState(!1), [ae, ge] = _.useState(""), [_e, se] = _.useState(""), [ke, xe] = _.useState(() => {
    const O = new URLSearchParams(location.search);
    return O.has("tila") || O.has("vanha") ? "legacy" : im(O.get("kappale")) ? "songs" : tk(O.get("polku"));
  }), [be, Re] = _.useState(() => {
    const O = new URLSearchParams(location.search);
    return O.get("polku") === "otelauta" && O.get("harjoitus") === "savelten-etsinta";
  });
  function $e() {
    const O = new URL(location.href);
    O.searchParams.set("polku", "otelauta"), O.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", O.pathname + O.search + O.hash), Re(!0);
  }
  function Ge() {
    const O = new URL(location.href);
    O.searchParams.set("polku", "otelauta"), O.searchParams.delete("harjoitus"), history.replaceState(history.state, "", O.pathname + O.search + O.hash), Re(!1);
  }
  function Ie() {
    xe(null), Re(!1);
    const O = new URL(location.href);
    O.searchParams.delete("polku"), O.searchParams.delete("harjoitus"), history.replaceState(history.state, "", O.pathname + O.search + O.hash);
  }
  const Qe = () => {
    Pk().then(re).catch(() => {
    });
  };
  function ot() {
    clearTimeout(y.current), v.current = null, ce(!1);
  }
  function It() {
    R(null), V(null), D(null);
  }
  function it() {
    d.current.stop(), ot(), I({ phase: "off", purpose: "none" }), It();
  }
  async function ze(O) {
    if (d.current.active && S.current.phase === "on")
      return ot(), I({ ...S.current, purpose: O }), d.current.rearm(), !0;
    I({ phase: "requesting", purpose: O }), It();
    try {
      const pe = await d.current.start(E.current.device, {
        ...vf(E.current),
        onFrame: (et) => Pt.current.frame(et),
        onStableNote: (et) => Pt.current.stable(et)
      }, () => Pt.current.lost());
      return pe ? (I({ phase: "on", purpose: O, info: pe }), Qe(), !0) : !1;
    } catch (pe) {
      return I({ phase: "error", purpose: "none", error: Gk(pe) }), !1;
    }
  }
  function rt(O) {
    v.current?.push(O.rms);
    const pe = performance.now();
    pe - g.current < 66 || (g.current = pe, R(O), K(pe), O.midi !== void 0 && O.frequency !== void 0 && V({ midi: O.midi, frequency: O.frequency, cents: O.cents ?? 0, clarity: O.clarity ?? 0, tuned: O.status === "pitch", at: pe }));
  }
  function At(O) {
    S.current.purpose === "test" ? D(O) : S.current.purpose === "round" && ft(O.midi, "mic", void 0, O.heldMs);
  }
  function Vt() {
    const O = S.current.purpose === "round";
    ot(), It(), I({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const pe = c.current;
    O && pe && ["active", "feedback", "paused"].includes(pe.phase) && (he(), U(!1), pe.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), l());
  }
  const Pt = _.useRef({ frame: rt, stable: At, lost: Vt });
  Pt.current = { frame: rt, stable: At, lost: Vt };
  function Ve(O) {
    const pe = ys(O), et = pe.device !== E.current.device;
    r.settings(pe, E.current), E.current = pe, s(pe), T(""), d.current.active && (et && S.current.purpose === "test" ? (it(), ze("test")) : d.current.setOptions(vf(pe)));
  }
  function Ye(O) {
    se(""), c.current = null, Re(!1), xe(O);
  }
  function P() {
    ge(""), ze("test");
  }
  function Q() {
    S.current.phase !== "on" || S.current.purpose !== "test" || (ot(), v.current = [], ce(!0), ge("Mitataan taustakohinaa kolme sekuntia. Älä soita."), y.current = setTimeout(() => {
      const O = v.current ?? [];
      if (ot(), O.length < 10) {
        ge("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: pe, noise: et, loud: St } = Yk(O);
      Ve({ ...E.current, minRms: pe }), ge(`Taustakohina on ${Math.round(wr(et))} dB ja äänikynnys nyt ${Math.round(wr(pe))} dB. ${St ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function he() {
    m.current++, clearTimeout(k.current), f.current.stop();
  }
  function ye(O, pe) {
    const et = [...O.results], St = Date.now();
    return (at, Ct) => {
      const Un = Ct && new Set(Ct.map((Ki) => Ki.id)), jt = et.filter((Ki) => Ki.at > (at ?? -1) && (!Un || Un.has(Ki.id)));
      if (!jt.length) return null;
      const gi = vu(jt);
      return {
        id: O.id,
        mode: O.settings.mode,
        count: gi.count,
        first: gi.first,
        ms: gi.ms,
        solo: gi.solo,
        soloFirst: gi.soloFirst,
        hints: O.settings.hints,
        at: St,
        complete: pe
      };
    };
  }
  async function Le(O) {
    if (!O.question?.sound.length || O.phase !== "active") return;
    he();
    const pe = m.current;
    O.pause(), d.current.pause(), U(!0), ue("info"), de("Kuuntele…"), l();
    try {
      await f.current.play(O.question.sound);
    } catch {
      pe === m.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    pe !== m.current || c.current !== O || (O.resume(), d.current.resume(), U(!1), de(""), l());
  }
  async function Ue(O) {
    Te([]), me([]), De(null), T(""), te(O.hintLevel), d.current.rearm(), ue("info"), de(""), l(), O.question?.sound.length && await Le(O);
  }
  async function Je() {
    const O = E.current, pe = mu(O);
    if (pe) {
      T(pe);
      return;
    }
    he();
    const et = m.current;
    if (T(""), ge(""), se(""), Ia(O)) {
      W(!0);
      const at = await ze("round");
      if (et !== m.current) return;
      if (W(!1), !at) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else S.current.phase !== "off" && it();
    const St = new ek(
      O,
      () => r.data.stats,
      (at) => {
        r.record(at, ye(St, !1));
      }
    );
    try {
      St.start();
    } catch (at) {
      S.current.purpose === "round" && it(), T(at instanceof Error ? at.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = St, requestAnimationFrame(() => x.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Ue(St);
  }
  function xt() {
    he(), W(!1), it();
  }
  function ft(O, pe, et, St = 0) {
    const at = c.current, Ct = at?.question;
    if (!at || !Ct || at.phase !== "active") return;
    const Un = at.answer(O, pe, et, St);
    if (Un !== "ignored") {
      if (Un === "candidate")
        De(O), ue("bad"), de(Ug(at.settings, Ct, O));
      else if (Un === "wrong")
        et ? Te((jt) => [...jt, et]) : me((jt) => [...jt, O]), ue("bad"), de(Kg(at.settings, Ct, pe, O, et));
      else if (De(null), ue("good"), de(Vg(at.settings, Ct, pe, O, et)), at.settings.advance) {
        const jt = m.current;
        k.current = setTimeout(() => {
          jt === m.current && an();
        }, pe === "mic" ? 1800 : 1400);
      }
      l();
    }
  }
  async function an() {
    const O = c.current;
    if (!(!O || O.phase !== "feedback")) {
      he();
      try {
        O.next();
      } catch (pe) {
        vi(!1), T(pe instanceof Error ? pe.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (O.phase === "done") {
        vi(!0);
        return;
      }
      await Ue(O);
    }
  }
  function vi(O = !1) {
    he(), U(!1), W(!1), (S.current.purpose === "round" || S.current.phase === "requesting") && it();
    const pe = c.current, et = m.current;
    pe?.stop(), De(null), te(0), Te([]), me([]), T("");
    const St = () => {
      et === m.current && (se(O ? "complete" : "stopped"), ue("info"), de(""), l());
    }, at = pe && r.session(ye(pe, O));
    at ? at.then(St) : St();
  }
  function Nr() {
    const O = c.current;
    if (!O || !["active", "feedback", "paused"].includes(O.phase)) return;
    he(), U(!1), O.pause();
    const pe = S.current.purpose === "round";
    pe && it(), ue("info"), de(`Harjoitus on tauolla.${pe ? " Mikrofoni on suljettu." : ""}`), l();
  }
  async function Cs() {
    const O = c.current;
    if (!O || O.phase !== "paused" || oe) return;
    he();
    const pe = m.current;
    if (T(""), Ia(O.settings)) {
      W(!0);
      const et = await ze("round");
      if (pe !== m.current) return;
      if (W(!1), !et) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    O.resume(), ue("info"), de(""), l(), O.phase === "active" && (d.current.rearm(), O.question?.sound.length && await Le(O));
  }
  function Cr(O) {
    const pe = c.current;
    !pe || pe.phase !== "active" || (pe.useHint(O), te(O), l());
  }
  const ki = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  ki.current = {
    hidden: () => {
      const O = c.current;
      O && ["active", "feedback"].includes(O.phase) || oe ? Nr() : S.current.phase !== "off" && S.current.phase !== "error" && (he(), W(!1), it());
    },
    restored: () => {
      W(!1), U(!1), I({ phase: "off", purpose: "none" }), It(), l();
    }
  }, _.useEffect(() => {
    Qe();
    const O = () => Qe();
    navigator.mediaDevices?.addEventListener?.("devicechange", O);
    const pe = () => {
      m.current++, clearTimeout(k.current), clearTimeout(y.current), d.current.stop(), f.current.stop(), Wk(), c.current?.pause();
    }, et = () => {
      document.hidden && ki.current.hidden();
    }, St = (at) => {
      at.persisted && ki.current.restored();
    };
    return document.addEventListener("visibilitychange", et), window.addEventListener("pagehide", pe), window.addEventListener("pageshow", St), () => {
      pe(), navigator.mediaDevices?.removeEventListener?.("devicechange", O), document.removeEventListener("visibilitychange", et), window.removeEventListener("pagehide", pe), window.removeEventListener("pageshow", St);
    };
  }, []);
  const zi = _.useRef(null), yi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${oe}`;
  _.useEffect(() => {
    const O = c.current, pe = x.current, et = document.activeElement;
    !O || !pe || !(et === document.body || pe.contains(et)) || (O.phase === "feedback" ? zi.current?.focus({ preventScroll: !0 }) : O.phase === "active" && !oe && (et === document.body || et === zi.current) && pe.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [yi]);
  const He = c.current, st = !!He && ["active", "paused", "feedback"].includes(He.phase), ut = st ? He.settings : i, yt = st ? He.question : void 0, Wt = !!yt && !!He?.answered, mn = st && He.phase === "paused" && !oe && !Wt, zn = st && He.phase === "active" && !oe, Tr = st ? null : mu(i), Mr = st || Ee || r.loading, Ts = Bi(ut), bn = Wv(ut), Vn = yt && !Wt ? N : 0, Vi = yt ? qv(ut, yt, Wt ? 2 : Vn) : { marks: [], text: "" }, Ms = [...new Map([...Vi.marks, ...Wt ? [] : fe.map((O) => ({ ...O, label: Fe(O.midi, ut.flats), kind: "wrong" }))].map((O) => [tt(O), O])).values()], bs = st && Ia(ut), _s = !!yt && !mn && (yt.choices === "position" || Ms.length > 0), Rt = He ? vu(He.results) : null, As = !He || ut.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", Ps = He && !st ? He.results.filter((O) => O.errors > 0 || O.hint) : [], [so, mt] = qg(ut), Kn = /* @__PURE__ */ o.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ o.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ o.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ o.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), jn = r.data.notice === "hints-default" && /* @__PURE__ */ o.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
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
      r.dismissNotice(), l();
    }, children: "Selvä" })
  ] });
  return !st && ke === null ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ o.jsx(ik, { onSelect: Ye })
  ] }) : !st && ke === "scales" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ o.jsx(dy, { onBack: Ie })
  ] }) : !st && ke === "ear" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Kn,
    jn,
    be ? /* @__PURE__ */ o.jsx(hy, { onBack: Ge }) : /* @__PURE__ */ o.jsx(rk, { onBack: Ie, onNotes: $e })
  ] }) : !st && ke === "chords" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ o.jsx(py, { onBack: Ie })
  ] }) : !st && ke === "songs" ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ o.jsx(Rg, { onBack: Ie })
  ] }) : /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
    Kn,
    jn,
    /* @__PURE__ */ o.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ o.jsxs("a", { href: so, children: [
      "Lue tämän harjoituksen teoria: ",
      mt,
      " →"
    ] }) }),
    ke !== "legacy" && /* @__PURE__ */ o.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ o.jsx("button", { type: "button", className: "back-link", onClick: () => {
        st && vi(), Ie();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ o.jsx("h2", { children: ke === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ o.jsx("p", { children: ke === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    st ? /* @__PURE__ */ o.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ o.jsx("strong", { children: kr(ut.mode) }),
      " · ",
      Mh(ut)
    ] }) : ke === "legacy" ? /* @__PURE__ */ o.jsx(bh, { s: i, change: Ve, locked: Mr, problem: Tr }) : /* @__PURE__ */ o.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ o.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ o.jsx(bh, { s: i, change: Ve, locked: Mr, problem: Tr })
    ] }),
    !st && (ke === "legacy" || Ia(i)) && /* @__PURE__ */ o.jsx(
      $g,
      {
        mic: M,
        frame: F,
        heard: z,
        accepted: Y,
        now: A,
        s: i,
        change: Ve,
        devices: Z,
        locked: Ee || r.loading,
        calibrating: ie,
        calibration: ae,
        onTest: P,
        onStop: it,
        onCalibrate: Q
      }
    ),
    /* @__PURE__ */ o.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: x, onClickCapture: (O) => {
      O.detail > 1 && O.target.closest(".practice-board button, .answer-choices button") && O.stopPropagation();
    }, children: [
      /* @__PURE__ */ o.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ o.jsx("h2", { id: "session-title", children: kr(ut.mode) }),
        /* @__PURE__ */ o.jsx("span", { "data-testid": "round-status", children: st ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${no[ut.hints].title}${As}${He.phase === "paused" && !oe ? " · tauolla" : ""}` : _e === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !st && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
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
              /* @__PURE__ */ o.jsx("dd", { children: Xg(Rt.ms / Rt.count) })
            ] })
          ] }),
          Rt.solo === 0 && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          Ps.length > 0 && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            /* @__PURE__ */ o.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ o.jsx("ul", { children: [...new Set(Ps.map((O) => pm(O.item, i.flats)).filter(Boolean))].slice(0, 6).map((O) => /* @__PURE__ */ o.jsx("li", { children: O }, O)) })
          ] })
        ] }) : /* @__PURE__ */ o.jsx("p", { className: "question idle", children: Mh(i) }),
        /* @__PURE__ */ o.jsx("div", { className: "action-row", children: Ee ? /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: xt, children: "Peru" })
        ] }) : /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", disabled: r.loading || !!Tr, onClick: () => {
          Je();
        }, children: r.loading ? "Tarkistetaan selaintallennus…" : He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      st && yt && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
        /* @__PURE__ */ o.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: mn ? "Harjoitus on tauolla." : yt.prompt }),
        /* @__PURE__ */ o.jsx("p", { className: "how", "data-testid": "instruction", children: mn ? "Kysymys palaa näkyviin, kun jatkat." : oe ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : zg(ut, yt) }),
        He.hintLevel > 0 && !Wt && /* @__PURE__ */ o.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: ut.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        bs && /* @__PURE__ */ o.jsx(Og, { mic: M, frame: F, heard: z, s: ut, now: A }),
        yt.choices === "note" && !mn && /* @__PURE__ */ o.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (ut.accidentals ? Array.from({ length: 12 }, (O, pe) => pe) : Zg).map((O) => /* @__PURE__ */ o.jsx("button", { type: "button", className: H.includes(O) ? "wrong" : Wt && O === yt.midi % 12 ? "right" : "", disabled: !zn || H.includes(O), onClick: () => ft(O, "note"), children: Fe(O, ut.flats) }, O)) }),
        yt.choices === "degree" && !mn && /* @__PURE__ */ o.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (ut.mode === "scale" ? Be.scaleNotes(Be.SCALES[ut.scale]) : $i[ut.chord].tones).map(([O, pe]) => /* @__PURE__ */ o.jsx("button", { type: "button", className: H.includes(O) ? "wrong" : Wt && O === yt.interval ? "right" : "", disabled: !zn || H.includes(O), onClick: () => ft(O, "degree"), children: pe }, O)) }),
        _s && /* @__PURE__ */ o.jsx(
          mi,
          {
            area: bn,
            marks: Ms,
            disabled: !zn || yt.choices !== "position" || ut.input === "mic",
            onAnswer: (O) => ft(O.midi, "board", O),
            caption: Ts.fixed === "shape" ? `${ut.shape}-muodon alue` : Ts.fixed === "box" ? `Boksin ${ut.box} alue` : "Otelauta"
          }
        ),
        !Wt && !mn && Vn > 0 && Vi.text && /* @__PURE__ */ o.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Vi.text }),
        /* @__PURE__ */ o.jsx("p", { className: `feedback ${G}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: le }),
        Me !== null && He.phase === "active" && /* @__PURE__ */ o.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), de("Kirjattu virheeksi. Etsi sävel uudelleen."), l();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ o.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        ee && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: ee }),
        /* @__PURE__ */ o.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", ref: zi, onClick: () => {
            an();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Wt && !oe && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
            Vn === 0 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => Cr(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Vn === 1 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => Cr(2), children: "Näytä vastaus" }),
            Vn > 0 && /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => te(0), children: "Piilota vihje" })
          ] }),
          yt.sound.length > 0 && /* @__PURE__ */ o.jsx("button", { type: "button", disabled: !zn, onClick: () => {
            Le(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !oe ? /* @__PURE__ */ o.jsx("button", { type: "button", className: "primary", disabled: Ee, onClick: () => {
            Cs();
          }, children: Ee ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ o.jsx("button", { type: "button", onClick: Nr, children: "Tauko" }),
          /* @__PURE__ */ o.jsx("button", { type: "button", onClick: () => vi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && ut.advance && /* @__PURE__ */ o.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ o.jsx(km, { store: r, warning: !0 }),
        /* @__PURE__ */ o.jsx("p", { className: "tools-note", "data-testid": "tally", children: Rt?.count ? `Vastattu ${Rt.count} · itsenäisesti heti oikein ${Rt.soloFirst}/${Rt.solo}${Rt.guided ? ` · vihjeen kanssa ${Rt.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !st && ee && /* @__PURE__ */ o.jsx("p", { className: "error", role: "alert", children: ee })
    ] }),
    !st && /* @__PURE__ */ o.jsxs(o.Fragment, { children: [
      /* @__PURE__ */ o.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ o.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Be.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ o.jsx("a", { href: Pv(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ o.jsx(Yg, { store: r, s: i, locked: Mr, changed: () => {
        const O = ys(r.data.settings);
        E.current = O, s(O), l();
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
uv.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ o.jsx(e0, {}));
//# sourceMappingURL=app.js.map
