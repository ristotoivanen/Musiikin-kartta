function Wm(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var po = { exports: {} }, Qr = {}, vo = { exports: {} }, Oe = {};
var Nd;
function Qm() {
  if (Nd) return Oe;
  Nd = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), a = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), d = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), S = /* @__PURE__ */ Symbol.for("react.suspense"), M = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function C(N) {
    return N === null || typeof N != "object" ? null : (N = g && N[g] || N["@@iterator"], typeof N == "function" ? N : null);
  }
  var P = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, x = {};
  function w(N, y, ie) {
    this.props = N, this.context = y, this.refs = x, this.updater = ie || P;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(N, y) {
    if (typeof N != "object" && typeof N != "function" && N != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, N, y, "setState");
  }, w.prototype.forceUpdate = function(N) {
    this.updater.enqueueForceUpdate(this, N, "forceUpdate");
  };
  function V() {
  }
  V.prototype = w.prototype;
  function T(N, y, ie) {
    this.props = N, this.context = y, this.refs = x, this.updater = ie || P;
  }
  var U = T.prototype = new V();
  U.constructor = T, A(U, w.prototype), U.isPureReactComponent = !0;
  var B = Array.isArray, z = Object.prototype.hasOwnProperty, F = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(N, y, ie) {
    var fe, Se = {}, G = null, K = null;
    if (y != null) for (fe in y.ref !== void 0 && (K = y.ref), y.key !== void 0 && (G = "" + y.key), y) z.call(y, fe) && !O.hasOwnProperty(fe) && (Se[fe] = y[fe]);
    var te = arguments.length - 2;
    if (te === 1) Se.children = ie;
    else if (1 < te) {
      for (var X = Array(te), ve = 0; ve < te; ve++) X[ve] = arguments[ve + 2];
      Se.children = X;
    }
    if (N && N.defaultProps) for (fe in te = N.defaultProps, te) Se[fe] === void 0 && (Se[fe] = te[fe]);
    return { $$typeof: r, type: N, key: G, ref: K, props: Se, _owner: F.current };
  }
  function re(N, y) {
    return { $$typeof: r, type: N.type, key: y, ref: N.ref, props: N.props, _owner: N._owner };
  }
  function ee(N) {
    return typeof N == "object" && N !== null && N.$$typeof === r;
  }
  function xe(N) {
    var y = { "=": "=0", ":": "=2" };
    return "$" + N.replace(/[=:]/g, function(ie) {
      return y[ie];
    });
  }
  var Ee = /\/+/g;
  function J(N, y) {
    return typeof N == "object" && N !== null && N.key != null ? xe("" + N.key) : y.toString(36);
  }
  function ce(N, y, ie, fe, Se) {
    var G = typeof N;
    (G === "undefined" || G === "boolean") && (N = null);
    var K = !1;
    if (N === null) K = !0;
    else switch (G) {
      case "string":
      case "number":
        K = !0;
        break;
      case "object":
        switch (N.$$typeof) {
          case r:
          case a:
            K = !0;
        }
    }
    if (K) return K = N, Se = Se(K), N = fe === "" ? "." + J(K, 0) : fe, B(Se) ? (ie = "", N != null && (ie = N.replace(Ee, "$&/") + "/"), ce(Se, y, ie, "", function(ve) {
      return ve;
    })) : Se != null && (ee(Se) && (Se = re(Se, ie + (!Se.key || K && K.key === Se.key ? "" : ("" + Se.key).replace(Ee, "$&/") + "/") + N)), y.push(Se)), 1;
    if (K = 0, fe = fe === "" ? "." : fe + ":", B(N)) for (var te = 0; te < N.length; te++) {
      G = N[te];
      var X = fe + J(G, te);
      K += ce(G, y, ie, X, Se);
    }
    else if (X = C(N), typeof X == "function") for (N = X.call(N), te = 0; !(G = N.next()).done; ) G = G.value, X = fe + J(G, te++), K += ce(G, y, ie, X, Se);
    else if (G === "object") throw y = String(N), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
    return K;
  }
  function H(N, y, ie) {
    if (N == null) return N;
    var fe = [], Se = 0;
    return ce(N, fe, "", "", function(G) {
      return y.call(ie, G, Se++);
    }), fe;
  }
  function ue(N) {
    if (N._status === -1) {
      var y = N._result;
      y = y(), y.then(function(ie) {
        (N._status === 0 || N._status === -1) && (N._status = 1, N._result = ie);
      }, function(ie) {
        (N._status === 0 || N._status === -1) && (N._status = 2, N._result = ie);
      }), N._status === -1 && (N._status = 0, N._result = y);
    }
    if (N._status === 1) return N._result.default;
    throw N._result;
  }
  var le = { current: null }, W = { transition: null }, oe = { ReactCurrentDispatcher: le, ReactCurrentBatchConfig: W, ReactCurrentOwner: F };
  function q() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Oe.Children = { map: H, forEach: function(N, y, ie) {
    H(N, function() {
      y.apply(this, arguments);
    }, ie);
  }, count: function(N) {
    var y = 0;
    return H(N, function() {
      y++;
    }), y;
  }, toArray: function(N) {
    return H(N, function(y) {
      return y;
    }) || [];
  }, only: function(N) {
    if (!ee(N)) throw Error("React.Children.only expected to receive a single React element child.");
    return N;
  } }, Oe.Component = w, Oe.Fragment = o, Oe.Profiler = c, Oe.PureComponent = T, Oe.StrictMode = d, Oe.Suspense = S, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oe, Oe.act = q, Oe.cloneElement = function(N, y, ie) {
    if (N == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + N + ".");
    var fe = A({}, N.props), Se = N.key, G = N.ref, K = N._owner;
    if (y != null) {
      if (y.ref !== void 0 && (G = y.ref, K = F.current), y.key !== void 0 && (Se = "" + y.key), N.type && N.type.defaultProps) var te = N.type.defaultProps;
      for (X in y) z.call(y, X) && !O.hasOwnProperty(X) && (fe[X] = y[X] === void 0 && te !== void 0 ? te[X] : y[X]);
    }
    var X = arguments.length - 2;
    if (X === 1) fe.children = ie;
    else if (1 < X) {
      te = Array(X);
      for (var ve = 0; ve < X; ve++) te[ve] = arguments[ve + 2];
      fe.children = te;
    }
    return { $$typeof: r, type: N.type, key: Se, ref: G, props: fe, _owner: K };
  }, Oe.createContext = function(N) {
    return N = { $$typeof: p, _currentValue: N, _currentValue2: N, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, N.Provider = { $$typeof: f, _context: N }, N.Consumer = N;
  }, Oe.createElement = $, Oe.createFactory = function(N) {
    var y = $.bind(null, N);
    return y.type = N, y;
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(N) {
    return { $$typeof: m, render: N };
  }, Oe.isValidElement = ee, Oe.lazy = function(N) {
    return { $$typeof: v, _payload: { _status: -1, _result: N }, _init: ue };
  }, Oe.memo = function(N, y) {
    return { $$typeof: M, type: N, compare: y === void 0 ? null : y };
  }, Oe.startTransition = function(N) {
    var y = W.transition;
    W.transition = {};
    try {
      N();
    } finally {
      W.transition = y;
    }
  }, Oe.unstable_act = q, Oe.useCallback = function(N, y) {
    return le.current.useCallback(N, y);
  }, Oe.useContext = function(N) {
    return le.current.useContext(N);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(N) {
    return le.current.useDeferredValue(N);
  }, Oe.useEffect = function(N, y) {
    return le.current.useEffect(N, y);
  }, Oe.useId = function() {
    return le.current.useId();
  }, Oe.useImperativeHandle = function(N, y, ie) {
    return le.current.useImperativeHandle(N, y, ie);
  }, Oe.useInsertionEffect = function(N, y) {
    return le.current.useInsertionEffect(N, y);
  }, Oe.useLayoutEffect = function(N, y) {
    return le.current.useLayoutEffect(N, y);
  }, Oe.useMemo = function(N, y) {
    return le.current.useMemo(N, y);
  }, Oe.useReducer = function(N, y, ie) {
    return le.current.useReducer(N, y, ie);
  }, Oe.useRef = function(N) {
    return le.current.useRef(N);
  }, Oe.useState = function(N) {
    return le.current.useState(N);
  }, Oe.useSyncExternalStore = function(N, y, ie) {
    return le.current.useSyncExternalStore(N, y, ie);
  }, Oe.useTransition = function() {
    return le.current.useTransition();
  }, Oe.version = "18.3.1", Oe;
}
var Ed;
function Qo() {
  return Ed || (Ed = 1, vo.exports = Qm()), vo.exports;
}
var Cd;
function Ym() {
  if (Cd) return Qr;
  Cd = 1;
  var r = Qo(), a = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), d = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, S, M) {
    var v, g = {}, C = null, P = null;
    M !== void 0 && (C = "" + M), S.key !== void 0 && (C = "" + S.key), S.ref !== void 0 && (P = S.ref);
    for (v in S) d.call(S, v) && !f.hasOwnProperty(v) && (g[v] = S[v]);
    if (m && m.defaultProps) for (v in S = m.defaultProps, S) g[v] === void 0 && (g[v] = S[v]);
    return { $$typeof: a, type: m, key: C, ref: P, props: g, _owner: c.current };
  }
  return Qr.Fragment = o, Qr.jsx = p, Qr.jsxs = p, Qr;
}
var Td;
function Jm() {
  return Td || (Td = 1, po.exports = Ym()), po.exports;
}
var s = Jm(), _ = Qo(), ya = {}, ko = { exports: {} }, Ht = {}, yo = { exports: {} }, go = {};
var Md;
function Xm() {
  return Md || (Md = 1, (function(r) {
    function a(W, oe) {
      var q = W.length;
      W.push(oe);
      e: for (; 0 < q; ) {
        var N = q - 1 >>> 1, y = W[N];
        if (0 < c(y, oe)) W[N] = oe, W[q] = y, q = N;
        else break e;
      }
    }
    function o(W) {
      return W.length === 0 ? null : W[0];
    }
    function d(W) {
      if (W.length === 0) return null;
      var oe = W[0], q = W.pop();
      if (q !== oe) {
        W[0] = q;
        e: for (var N = 0, y = W.length, ie = y >>> 1; N < ie; ) {
          var fe = 2 * (N + 1) - 1, Se = W[fe], G = fe + 1, K = W[G];
          if (0 > c(Se, q)) G < y && 0 > c(K, Se) ? (W[N] = K, W[G] = q, N = G) : (W[N] = Se, W[fe] = q, N = fe);
          else if (G < y && 0 > c(K, q)) W[N] = K, W[G] = q, N = G;
          else break e;
        }
      }
      return oe;
    }
    function c(W, oe) {
      var q = W.sortIndex - oe.sortIndex;
      return q !== 0 ? q : W.id - oe.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      r.unstable_now = function() {
        return f.now();
      };
    } else {
      var p = Date, m = p.now();
      r.unstable_now = function() {
        return p.now() - m;
      };
    }
    var S = [], M = [], v = 1, g = null, C = 3, P = !1, A = !1, x = !1, w = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, T = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(W) {
      for (var oe = o(M); oe !== null; ) {
        if (oe.callback === null) d(M);
        else if (oe.startTime <= W) d(M), oe.sortIndex = oe.expirationTime, a(S, oe);
        else break;
        oe = o(M);
      }
    }
    function B(W) {
      if (x = !1, U(W), !A) if (o(S) !== null) A = !0, ue(z);
      else {
        var oe = o(M);
        oe !== null && le(B, oe.startTime - W);
      }
    }
    function z(W, oe) {
      A = !1, x && (x = !1, V($), $ = -1), P = !0;
      var q = C;
      try {
        for (U(oe), g = o(S); g !== null && (!(g.expirationTime > oe) || W && !xe()); ) {
          var N = g.callback;
          if (typeof N == "function") {
            g.callback = null, C = g.priorityLevel;
            var y = N(g.expirationTime <= oe);
            oe = r.unstable_now(), typeof y == "function" ? g.callback = y : g === o(S) && d(S), U(oe);
          } else d(S);
          g = o(S);
        }
        if (g !== null) var ie = !0;
        else {
          var fe = o(M);
          fe !== null && le(B, fe.startTime - oe), ie = !1;
        }
        return ie;
      } finally {
        g = null, C = q, P = !1;
      }
    }
    var F = !1, O = null, $ = -1, re = 5, ee = -1;
    function xe() {
      return !(r.unstable_now() - ee < re);
    }
    function Ee() {
      if (O !== null) {
        var W = r.unstable_now();
        ee = W;
        var oe = !0;
        try {
          oe = O(!0, W);
        } finally {
          oe ? J() : (F = !1, O = null);
        }
      } else F = !1;
    }
    var J;
    if (typeof T == "function") J = function() {
      T(Ee);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), H = ce.port2;
      ce.port1.onmessage = Ee, J = function() {
        H.postMessage(null);
      };
    } else J = function() {
      w(Ee, 0);
    };
    function ue(W) {
      O = W, F || (F = !0, J());
    }
    function le(W, oe) {
      $ = w(function() {
        W(r.unstable_now());
      }, oe);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, r.unstable_continueExecution = function() {
      A || P || (A = !0, ue(z));
    }, r.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < W ? Math.floor(1e3 / W) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(S);
    }, r.unstable_next = function(W) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var oe = 3;
          break;
        default:
          oe = C;
      }
      var q = C;
      C = oe;
      try {
        return W();
      } finally {
        C = q;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(W, oe) {
      switch (W) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          W = 3;
      }
      var q = C;
      C = W;
      try {
        return oe();
      } finally {
        C = q;
      }
    }, r.unstable_scheduleCallback = function(W, oe, q) {
      var N = r.unstable_now();
      switch (typeof q == "object" && q !== null ? (q = q.delay, q = typeof q == "number" && 0 < q ? N + q : N) : q = N, W) {
        case 1:
          var y = -1;
          break;
        case 2:
          y = 250;
          break;
        case 5:
          y = 1073741823;
          break;
        case 4:
          y = 1e4;
          break;
        default:
          y = 5e3;
      }
      return y = q + y, W = { id: v++, callback: oe, priorityLevel: W, startTime: q, expirationTime: y, sortIndex: -1 }, q > N ? (W.sortIndex = q, a(M, W), o(S) === null && W === o(M) && (x ? (V($), $ = -1) : x = !0, le(B, q - N))) : (W.sortIndex = y, a(S, W), A || P || (A = !0, ue(z))), W;
    }, r.unstable_shouldYield = xe, r.unstable_wrapCallback = function(W) {
      var oe = C;
      return function() {
        var q = C;
        C = oe;
        try {
          return W.apply(this, arguments);
        } finally {
          C = q;
        }
      };
    };
  })(go)), go;
}
var _d;
function Zm() {
  return _d || (_d = 1, yo.exports = Xm()), yo.exports;
}
var bd;
function qm() {
  if (bd) return Ht;
  bd = 1;
  var r = Qo(), a = Zm();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var d = /* @__PURE__ */ new Set(), c = {};
  function f(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) d.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), S = Object.prototype.hasOwnProperty, M = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function C(e) {
    return S.call(g, e) ? !0 : S.call(v, e) ? !1 : M.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function P(e, t, n, i) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return i ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function A(e, t, n, i) {
    if (t === null || typeof t > "u" || P(e, t, n, i)) return !0;
    if (i) return !1;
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
  function x(e, t, n, i, l, u, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = h;
  }
  var w = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    w[e] = new x(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    w[t] = new x(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    w[e] = new x(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    w[e] = new x(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    w[e] = new x(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    w[e] = new x(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    w[e] = new x(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    w[e] = new x(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    w[e] = new x(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var V = /[\-:]([a-z])/g;
  function T(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      V,
      T
    );
    w[t] = new x(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(V, T);
    w[t] = new x(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(V, T);
    w[t] = new x(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    w[e] = new x(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), w.xlinkHref = new x("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    w[e] = new x(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function U(e, t, n, i) {
    var l = w.hasOwnProperty(t) ? w[t] : null;
    (l !== null ? l.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, n, l, i) && (n = null), i || l === null ? C(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, i = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var B = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), F = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), $ = /* @__PURE__ */ Symbol.for("react.strict_mode"), re = /* @__PURE__ */ Symbol.for("react.profiler"), ee = /* @__PURE__ */ Symbol.for("react.provider"), xe = /* @__PURE__ */ Symbol.for("react.context"), Ee = /* @__PURE__ */ Symbol.for("react.forward_ref"), J = /* @__PURE__ */ Symbol.for("react.suspense"), ce = /* @__PURE__ */ Symbol.for("react.suspense_list"), H = /* @__PURE__ */ Symbol.for("react.memo"), ue = /* @__PURE__ */ Symbol.for("react.lazy"), le = /* @__PURE__ */ Symbol.for("react.offscreen"), W = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var q = Object.assign, N;
  function y(e) {
    if (N === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      N = t && t[1] || "";
    }
    return `
` + N + e;
  }
  var ie = !1;
  function fe(e, t) {
    if (!e || ie) return "";
    ie = !0;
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
        } catch (I) {
          var i = I;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (I) {
          i = I;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (I) {
          i = I;
        }
        e();
      }
    } catch (I) {
      if (I && i && typeof I.stack == "string") {
        for (var l = I.stack.split(`
`), u = i.stack.split(`
`), h = l.length - 1, k = u.length - 1; 1 <= h && 0 <= k && l[h] !== u[k]; ) k--;
        for (; 1 <= h && 0 <= k; h--, k--) if (l[h] !== u[k]) {
          if (h !== 1 || k !== 1)
            do
              if (h--, k--, 0 > k || l[h] !== u[k]) {
                var j = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
              }
            while (1 <= h && 0 <= k);
          break;
        }
      }
    } finally {
      ie = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? y(e) : "";
  }
  function Se(e) {
    switch (e.tag) {
      case 5:
        return y(e.type);
      case 16:
        return y("Lazy");
      case 13:
        return y("Suspense");
      case 19:
        return y("SuspenseList");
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
  function G(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case O:
        return "Fragment";
      case F:
        return "Portal";
      case re:
        return "Profiler";
      case $:
        return "StrictMode";
      case J:
        return "Suspense";
      case ce:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case xe:
        return (e.displayName || "Context") + ".Consumer";
      case ee:
        return (e._context.displayName || "Context") + ".Provider";
      case Ee:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case H:
        return t = e.displayName || null, t !== null ? t : G(e.type) || "Memo";
      case ue:
        t = e._payload, e = e._init;
        try {
          return G(e(t));
        } catch {
        }
    }
    return null;
  }
  function K(e) {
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
        return t === $ ? "StrictMode" : "Mode";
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
  function te(e) {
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
  function X(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ve(e) {
    var t = X(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), i = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, u = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(h) {
        i = "" + h, u.call(this, h);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return i;
      }, setValue: function(h) {
        i = "" + h;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function D(e) {
    e._valueTracker || (e._valueTracker = ve(e));
  }
  function ne(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = X(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  function ae(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function de(e, t) {
    var n = t.checked;
    return q({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Ne(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, i = t.checked != null ? t.checked : t.defaultChecked;
    n = te(t.value != null ? t.value : n), e._wrapperState = { initialChecked: i, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function we(e, t) {
    t = t.checked, t != null && U(e, "checked", t, !1);
  }
  function Le(e, t) {
    we(e, t);
    var n = te(t.value), i = t.type;
    if (n != null) i === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (i === "submit" || i === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? He(e, t.type, n) : t.hasOwnProperty("defaultValue") && He(e, t.type, te(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Xe(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var i = t.type;
      if (!(i !== "submit" && i !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function He(e, t, n) {
    (t !== "number" || ae(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var et = Array.isArray;
  function st(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + te(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, i && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function gt(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return q({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ye(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (et(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: te(n) };
  }
  function Ie(e, t) {
    var n = te(t.value), i = te(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), i != null && (e.defaultValue = "" + i);
  }
  function Ze(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function mt(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Zt(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? mt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var It, qt = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, i, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, i, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (It = It || document.createElement("div"), It.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = It.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Gt(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Lt = {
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
  }, gn = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Lt).forEach(function(e) {
    gn.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Lt[t] = Lt[e];
    });
  });
  function Ce(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Lt.hasOwnProperty(e) && Lt[e] ? ("" + t).trim() : t + "px";
  }
  function on(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var i = n.indexOf("--") === 0, l = Ce(n, t[n], i);
      n === "float" && (n = "cssFloat"), i ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var _e = q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function be(e, t) {
    if (t) {
      if (_e[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function Re(e, t) {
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
  var Ge = null;
  function at(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var un = null, Nt = null, Rt = null;
  function Tn(e) {
    if (e = Lr(e)) {
      if (typeof un != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Ls(t), un(e.stateNode, e.type, t));
    }
  }
  function cn(e) {
    Nt ? Rt ? Rt.push(e) : Rt = [e] : Nt = e;
  }
  function Mn() {
    if (Nt) {
      var e = Nt, t = Rt;
      if (Rt = Nt = null, Tn(e), t) for (e = 0; e < t.length; e++) Tn(t[e]);
    }
  }
  function os(e, t) {
    return e(t);
  }
  function fr() {
  }
  var di = !1;
  function Ai(e, t, n) {
    if (di) return e(t, n);
    di = !0;
    try {
      return os(e, t, n);
    } finally {
      di = !1, (Nt !== null || Rt !== null) && (fr(), Mn());
    }
  }
  function fi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = Ls(n);
    if (i === null) return null;
    n = i[t];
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(o(231, t, typeof n));
    return n;
  }
  var $e = !1;
  if (m) try {
    var Je = {};
    Object.defineProperty(Je, "passive", { get: function() {
      $e = !0;
    } }), window.addEventListener("test", Je, Je), window.removeEventListener("test", Je, Je);
  } catch {
    $e = !1;
  }
  function tt(e, t, n, i, l, u, h, k, j) {
    var I = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, I);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var dt = !1, Dt = null, dn = !1, Dn = null, hr = { onError: function(e) {
    dt = !0, Dt = e;
  } };
  function mr(e, t, n, i, l, u, h, k, j) {
    dt = !1, Dt = null, tt.apply(hr, arguments);
  }
  function us(e, t, n, i, l, u, h, k, j) {
    if (mr.apply(this, arguments), dt) {
      if (dt) {
        var I = Dt;
        dt = !1, Dt = null;
      } else throw Error(o(198));
      dn || (dn = !0, Dn = I);
    }
  }
  function _n(e) {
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
  function zn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Pi(e) {
    if (_n(e) !== e) throw Error(o(188));
  }
  function cs(e) {
    var t = e.alternate;
    if (!t) {
      if (t = _n(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (i = l.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === n) return Pi(l), e;
          if (u === i) return Pi(l), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== i.return) n = l, i = u;
      else {
        for (var h = !1, k = l.child; k; ) {
          if (k === n) {
            h = !0, n = l, i = u;
            break;
          }
          if (k === i) {
            h = !0, i = l, n = u;
            break;
          }
          k = k.sibling;
        }
        if (!h) {
          for (k = u.child; k; ) {
            if (k === n) {
              h = !0, n = u, i = l;
              break;
            }
            if (k === i) {
              h = !0, i = u, n = l;
              break;
            }
            k = k.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (n.alternate !== i) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function ds(e) {
    return e = cs(e), e !== null ? fs(e) : null;
  }
  function fs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = fs(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Et = a.unstable_scheduleCallback, hs = a.unstable_cancelCallback, ms = a.unstable_shouldYield, Ra = a.unstable_requestPaint, lt = a.unstable_now, Vn = a.unstable_getCurrentPriorityLevel, jn = a.unstable_ImmediatePriority, R = a.unstable_UserBlockingPriority, me = a.unstable_NormalPriority, Be = a.unstable_LowPriority, pt = a.unstable_IdlePriority, Qe = null, jt = null;
  function fn(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
      jt.onCommitFiberRoot(Qe, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var vt = Math.clz32 ? Math.clz32 : dh, uh = Math.log, ch = Math.LN2;
  function dh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (uh(e) / ch | 0) | 0;
  }
  var ps = 64, vs = 4194304;
  function pr(e) {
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
  function ks(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, l = e.suspendedLanes, u = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var k = h & ~l;
      k !== 0 ? i = pr(k) : (u &= h, u !== 0 && (i = pr(u)));
    } else h = n & ~l, h !== 0 ? i = pr(h) : u !== 0 && (i = pr(u));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & l) === 0 && (l = i & -i, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - vt(t), l = 1 << n, i |= e[n], t &= ~l;
    return i;
  }
  function fh(e, t) {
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
  function hh(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var h = 31 - vt(u), k = 1 << h, j = l[h];
      j === -1 ? ((k & n) === 0 || (k & i) !== 0) && (l[h] = fh(k, t)) : j <= t && (e.expiredLanes |= k), u &= ~k;
    }
  }
  function Oa(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function tu() {
    var e = ps;
    return ps <<= 1, (ps & 4194240) === 0 && (ps = 64), e;
  }
  function $a(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function vr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - vt(t), e[t] = n;
  }
  function mh(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - vt(n), u = 1 << l;
      t[l] = 0, i[l] = -1, e[l] = -1, n &= ~u;
    }
  }
  function Fa(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - vt(n), l = 1 << i;
      l & t | e[i] & t && (e[i] |= t), n &= ~l;
    }
  }
  var We = 0;
  function nu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var iu, Ia, ru, su, au, Da = !1, ys = [], Bn = null, Kn = null, Un = null, kr = /* @__PURE__ */ new Map(), yr = /* @__PURE__ */ new Map(), Hn = [], ph = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function lu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Bn = null;
        break;
      case "dragenter":
      case "dragleave":
        Kn = null;
        break;
      case "mouseover":
      case "mouseout":
        Un = null;
        break;
      case "pointerover":
      case "pointerout":
        kr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        yr.delete(t.pointerId);
    }
  }
  function gr(e, t, n, i, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: u, targetContainers: [l] }, t !== null && (t = Lr(t), t !== null && Ia(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function vh(e, t, n, i, l) {
    switch (t) {
      case "focusin":
        return Bn = gr(Bn, e, t, n, i, l), !0;
      case "dragenter":
        return Kn = gr(Kn, e, t, n, i, l), !0;
      case "mouseover":
        return Un = gr(Un, e, t, n, i, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return kr.set(u, gr(kr.get(u) || null, e, t, n, i, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, yr.set(u, gr(yr.get(u) || null, e, t, n, i, l)), !0;
    }
    return !1;
  }
  function ou(e) {
    var t = hi(e.target);
    if (t !== null) {
      var n = _n(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = zn(n), t !== null) {
            e.blockedOn = t, au(e.priority, function() {
              ru(n);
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
  function gs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Va(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        Ge = i, n.target.dispatchEvent(i), Ge = null;
      } else return t = Lr(n), t !== null && Ia(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function uu(e, t, n) {
    gs(e) && n.delete(t);
  }
  function kh() {
    Da = !1, Bn !== null && gs(Bn) && (Bn = null), Kn !== null && gs(Kn) && (Kn = null), Un !== null && gs(Un) && (Un = null), kr.forEach(uu), yr.forEach(uu);
  }
  function jr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Da || (Da = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, kh)));
  }
  function xr(e) {
    function t(l) {
      return jr(l, e);
    }
    if (0 < ys.length) {
      jr(ys[0], e);
      for (var n = 1; n < ys.length; n++) {
        var i = ys[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (Bn !== null && jr(Bn, e), Kn !== null && jr(Kn, e), Un !== null && jr(Un, e), kr.forEach(t), yr.forEach(t), n = 0; n < Hn.length; n++) i = Hn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < Hn.length && (n = Hn[0], n.blockedOn === null); ) ou(n), n.blockedOn === null && Hn.shift();
  }
  var Li = B.ReactCurrentBatchConfig, js = !0;
  function yh(e, t, n, i) {
    var l = We, u = Li.transition;
    Li.transition = null;
    try {
      We = 1, za(e, t, n, i);
    } finally {
      We = l, Li.transition = u;
    }
  }
  function gh(e, t, n, i) {
    var l = We, u = Li.transition;
    Li.transition = null;
    try {
      We = 4, za(e, t, n, i);
    } finally {
      We = l, Li.transition = u;
    }
  }
  function za(e, t, n, i) {
    if (js) {
      var l = Va(e, t, n, i);
      if (l === null) rl(e, t, i, xs, n), lu(e, i);
      else if (vh(l, e, t, n, i)) i.stopPropagation();
      else if (lu(e, i), t & 4 && -1 < ph.indexOf(e)) {
        for (; l !== null; ) {
          var u = Lr(l);
          if (u !== null && iu(u), u = Va(e, t, n, i), u === null && rl(e, t, i, xs, n), u === l) break;
          l = u;
        }
        l !== null && i.stopPropagation();
      } else rl(e, t, i, null, n);
    }
  }
  var xs = null;
  function Va(e, t, n, i) {
    if (xs = null, e = at(i), e = hi(e), e !== null) if (t = _n(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = zn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return xs = e, null;
  }
  function cu(e) {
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
        switch (Vn()) {
          case jn:
            return 1;
          case R:
            return 4;
          case me:
          case Be:
            return 16;
          case pt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Gn = null, Ba = null, Ss = null;
  function du() {
    if (Ss) return Ss;
    var e, t = Ba, n = t.length, i, l = "value" in Gn ? Gn.value : Gn.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === l[u - i]; i++) ;
    return Ss = l.slice(e, 1 < i ? 1 - i : void 0);
  }
  function ws(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ns() {
    return !0;
  }
  function fu() {
    return !1;
  }
  function Wt(e) {
    function t(n, i, l, u, h) {
      this._reactName = n, this._targetInst = l, this.type = i, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var k in e) e.hasOwnProperty(k) && (n = e[k], this[k] = n ? n(u) : u[k]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ns : fu, this.isPropagationStopped = fu, this;
    }
    return q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ns);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ns);
    }, persist: function() {
    }, isPersistent: Ns }), t;
  }
  var Ri = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ka = Wt(Ri), Sr = q({}, Ri, { view: 0, detail: 0 }), jh = Wt(Sr), Ua, Ha, wr, Es = q({}, Sr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Wa, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== wr && (wr && e.type === "mousemove" ? (Ua = e.screenX - wr.screenX, Ha = e.screenY - wr.screenY) : Ha = Ua = 0, wr = e), Ua);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ha;
  } }), hu = Wt(Es), xh = q({}, Es, { dataTransfer: 0 }), Sh = Wt(xh), wh = q({}, Sr, { relatedTarget: 0 }), Ga = Wt(wh), Nh = q({}, Ri, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Eh = Wt(Nh), Ch = q({}, Ri, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Th = Wt(Ch), Mh = q({}, Ri, { data: 0 }), mu = Wt(Mh), _h = {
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
  }, bh = {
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
  }, Ah = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Ph(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ah[e]) ? !!t[e] : !1;
  }
  function Wa() {
    return Ph;
  }
  var Lh = q({}, Sr, { key: function(e) {
    if (e.key) {
      var t = _h[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = ws(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? bh[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Wa, charCode: function(e) {
    return e.type === "keypress" ? ws(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? ws(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Rh = Wt(Lh), Oh = q({}, Es, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), pu = Wt(Oh), $h = q({}, Sr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Wa }), Fh = Wt($h), Ih = q({}, Ri, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Dh = Wt(Ih), zh = q({}, Es, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Vh = Wt(zh), Bh = [9, 13, 27, 32], Qa = m && "CompositionEvent" in window, Nr = null;
  m && "documentMode" in document && (Nr = document.documentMode);
  var Kh = m && "TextEvent" in window && !Nr, vu = m && (!Qa || Nr && 8 < Nr && 11 >= Nr), ku = " ", yu = !1;
  function gu(e, t) {
    switch (e) {
      case "keyup":
        return Bh.indexOf(t.keyCode) !== -1;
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
  function ju(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Oi = !1;
  function Uh(e, t) {
    switch (e) {
      case "compositionend":
        return ju(t);
      case "keypress":
        return t.which !== 32 ? null : (yu = !0, ku);
      case "textInput":
        return e = t.data, e === ku && yu ? null : e;
      default:
        return null;
    }
  }
  function Hh(e, t) {
    if (Oi) return e === "compositionend" || !Qa && gu(e, t) ? (e = du(), Ss = Ba = Gn = null, Oi = !1, e) : null;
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
        return vu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Gh = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function xu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Gh[e.type] : t === "textarea";
  }
  function Su(e, t, n, i) {
    cn(i), t = bs(t, "onChange"), 0 < t.length && (n = new Ka("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var Er = null, Cr = null;
  function Wh(e) {
    zu(e, 0);
  }
  function Cs(e) {
    var t = zi(e);
    if (ne(t)) return e;
  }
  function Qh(e, t) {
    if (e === "change") return t;
  }
  var wu = !1;
  if (m) {
    var Ya;
    if (m) {
      var Ja = "oninput" in document;
      if (!Ja) {
        var Nu = document.createElement("div");
        Nu.setAttribute("oninput", "return;"), Ja = typeof Nu.oninput == "function";
      }
      Ya = Ja;
    } else Ya = !1;
    wu = Ya && (!document.documentMode || 9 < document.documentMode);
  }
  function Eu() {
    Er && (Er.detachEvent("onpropertychange", Cu), Cr = Er = null);
  }
  function Cu(e) {
    if (e.propertyName === "value" && Cs(Cr)) {
      var t = [];
      Su(t, Cr, e, at(e)), Ai(Wh, t);
    }
  }
  function Yh(e, t, n) {
    e === "focusin" ? (Eu(), Er = t, Cr = n, Er.attachEvent("onpropertychange", Cu)) : e === "focusout" && Eu();
  }
  function Jh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Cs(Cr);
  }
  function Xh(e, t) {
    if (e === "click") return Cs(t);
  }
  function Zh(e, t) {
    if (e === "input" || e === "change") return Cs(t);
  }
  function qh(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : qh;
  function Tr(e, t) {
    if (hn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var l = n[i];
      if (!S.call(t, l) || !hn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Tu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Mu(e, t) {
    var n = Tu(e);
    e = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = e + n.textContent.length, e <= t && i >= t) return { node: n, offset: t - e };
        e = i;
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
      n = Tu(n);
    }
  }
  function _u(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? _u(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function bu() {
    for (var e = window, t = ae(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ae(e.document);
    }
    return t;
  }
  function Xa(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function em(e) {
    var t = bu(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && _u(n.ownerDocument.documentElement, n)) {
      if (i !== null && Xa(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, u = Math.min(i.start, l);
          i = i.end === void 0 ? u : Math.min(i.end, l), !e.extend && u > i && (l = i, i = u, u = l), l = Mu(n, u);
          var h = Mu(
            n,
            i
          );
          l && h && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), u > i ? (e.addRange(t), e.extend(h.node, h.offset)) : (t.setEnd(h.node, h.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var tm = m && "documentMode" in document && 11 >= document.documentMode, $i = null, Za = null, Mr = null, qa = !1;
  function Au(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    qa || $i == null || $i !== ae(i) || (i = $i, "selectionStart" in i && Xa(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), Mr && Tr(Mr, i) || (Mr = i, i = bs(Za, "onSelect"), 0 < i.length && (t = new Ka("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = $i)));
  }
  function Ts(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Fi = { animationend: Ts("Animation", "AnimationEnd"), animationiteration: Ts("Animation", "AnimationIteration"), animationstart: Ts("Animation", "AnimationStart"), transitionend: Ts("Transition", "TransitionEnd") }, el = {}, Pu = {};
  m && (Pu = document.createElement("div").style, "AnimationEvent" in window || (delete Fi.animationend.animation, delete Fi.animationiteration.animation, delete Fi.animationstart.animation), "TransitionEvent" in window || delete Fi.transitionend.transition);
  function Ms(e) {
    if (el[e]) return el[e];
    if (!Fi[e]) return e;
    var t = Fi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Pu) return el[e] = t[n];
    return e;
  }
  var Lu = Ms("animationend"), Ru = Ms("animationiteration"), Ou = Ms("animationstart"), $u = Ms("transitionend"), Fu = /* @__PURE__ */ new Map(), Iu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Wn(e, t) {
    Fu.set(e, t), f(t, [e]);
  }
  for (var tl = 0; tl < Iu.length; tl++) {
    var nl = Iu[tl], nm = nl.toLowerCase(), im = nl[0].toUpperCase() + nl.slice(1);
    Wn(nm, "on" + im);
  }
  Wn(Lu, "onAnimationEnd"), Wn(Ru, "onAnimationIteration"), Wn(Ou, "onAnimationStart"), Wn("dblclick", "onDoubleClick"), Wn("focusin", "onFocus"), Wn("focusout", "onBlur"), Wn($u, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var _r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), rm = new Set("cancel close invalid load scroll toggle".split(" ").concat(_r));
  function Du(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, us(i, t, void 0, e), e.currentTarget = null;
  }
  function zu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], l = i.event;
      i = i.listeners;
      e: {
        var u = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var k = i[h], j = k.instance, I = k.currentTarget;
          if (k = k.listener, j !== u && l.isPropagationStopped()) break e;
          Du(l, k, I), u = j;
        }
        else for (h = 0; h < i.length; h++) {
          if (k = i[h], j = k.instance, I = k.currentTarget, k = k.listener, j !== u && l.isPropagationStopped()) break e;
          Du(l, k, I), u = j;
        }
      }
    }
    if (dn) throw e = Dn, dn = !1, Dn = null, e;
  }
  function nt(e, t) {
    var n = t[cl];
    n === void 0 && (n = t[cl] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Vu(t, e, 2, !1), n.add(i));
  }
  function il(e, t, n) {
    var i = 0;
    t && (i |= 4), Vu(n, e, i, t);
  }
  var _s = "_reactListening" + Math.random().toString(36).slice(2);
  function br(e) {
    if (!e[_s]) {
      e[_s] = !0, d.forEach(function(n) {
        n !== "selectionchange" && (rm.has(n) || il(n, !1, e), il(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[_s] || (t[_s] = !0, il("selectionchange", !1, t));
    }
  }
  function Vu(e, t, n, i) {
    switch (cu(t)) {
      case 1:
        var l = yh;
        break;
      case 4:
        l = gh;
        break;
      default:
        l = za;
    }
    n = l.bind(null, t, n, e), l = void 0, !$e || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), i ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function rl(e, t, n, i, l) {
    var u = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var h = i.tag;
      if (h === 3 || h === 4) {
        var k = i.stateNode.containerInfo;
        if (k === l || k.nodeType === 8 && k.parentNode === l) break;
        if (h === 4) for (h = i.return; h !== null; ) {
          var j = h.tag;
          if ((j === 3 || j === 4) && (j = h.stateNode.containerInfo, j === l || j.nodeType === 8 && j.parentNode === l)) return;
          h = h.return;
        }
        for (; k !== null; ) {
          if (h = hi(k), h === null) return;
          if (j = h.tag, j === 5 || j === 6) {
            i = u = h;
            continue e;
          }
          k = k.parentNode;
        }
      }
      i = i.return;
    }
    Ai(function() {
      var I = u, Y = at(n), Z = [];
      e: {
        var Q = Fu.get(e);
        if (Q !== void 0) {
          var he = Ka, ke = e;
          switch (e) {
            case "keypress":
              if (ws(n) === 0) break e;
            case "keydown":
            case "keyup":
              he = Rh;
              break;
            case "focusin":
              ke = "focus", he = Ga;
              break;
            case "focusout":
              ke = "blur", he = Ga;
              break;
            case "beforeblur":
            case "afterblur":
              he = Ga;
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
              he = hu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              he = Sh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              he = Fh;
              break;
            case Lu:
            case Ru:
            case Ou:
              he = Eh;
              break;
            case $u:
              he = Dh;
              break;
            case "scroll":
              he = jh;
              break;
            case "wheel":
              he = Vh;
              break;
            case "copy":
            case "cut":
            case "paste":
              he = Th;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              he = pu;
          }
          var ge = (t & 4) !== 0, ft = !ge && e === "scroll", b = ge ? Q !== null ? Q + "Capture" : null : Q;
          ge = [];
          for (var E = I, L; E !== null; ) {
            L = E;
            var se = L.stateNode;
            if (L.tag === 5 && se !== null && (L = se, b !== null && (se = fi(E, b), se != null && ge.push(Ar(E, se, L)))), ft) break;
            E = E.return;
          }
          0 < ge.length && (Q = new he(Q, ke, null, n, Y), Z.push({ event: Q, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", he = e === "mouseout" || e === "pointerout", Q && n !== Ge && (ke = n.relatedTarget || n.fromElement) && (hi(ke) || ke[bn])) break e;
          if ((he || Q) && (Q = Y.window === Y ? Y : (Q = Y.ownerDocument) ? Q.defaultView || Q.parentWindow : window, he ? (ke = n.relatedTarget || n.toElement, he = I, ke = ke ? hi(ke) : null, ke !== null && (ft = _n(ke), ke !== ft || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (he = null, ke = I), he !== ke)) {
            if (ge = hu, se = "onMouseLeave", b = "onMouseEnter", E = "mouse", (e === "pointerout" || e === "pointerover") && (ge = pu, se = "onPointerLeave", b = "onPointerEnter", E = "pointer"), ft = he == null ? Q : zi(he), L = ke == null ? Q : zi(ke), Q = new ge(se, E + "leave", he, n, Y), Q.target = ft, Q.relatedTarget = L, se = null, hi(Y) === I && (ge = new ge(b, E + "enter", ke, n, Y), ge.target = L, ge.relatedTarget = ft, se = ge), ft = se, he && ke) t: {
              for (ge = he, b = ke, E = 0, L = ge; L; L = Ii(L)) E++;
              for (L = 0, se = b; se; se = Ii(se)) L++;
              for (; 0 < E - L; ) ge = Ii(ge), E--;
              for (; 0 < L - E; ) b = Ii(b), L--;
              for (; E--; ) {
                if (ge === b || b !== null && ge === b.alternate) break t;
                ge = Ii(ge), b = Ii(b);
              }
              ge = null;
            }
            else ge = null;
            he !== null && Bu(Z, Q, he, ge, !1), ke !== null && ft !== null && Bu(Z, ft, ke, ge, !0);
          }
        }
        e: {
          if (Q = I ? zi(I) : window, he = Q.nodeName && Q.nodeName.toLowerCase(), he === "select" || he === "input" && Q.type === "file") var je = Qh;
          else if (xu(Q)) if (wu) je = Zh;
          else {
            je = Jh;
            var Te = Yh;
          }
          else (he = Q.nodeName) && he.toLowerCase() === "input" && (Q.type === "checkbox" || Q.type === "radio") && (je = Xh);
          if (je && (je = je(e, I))) {
            Su(Z, je, n, Y);
            break e;
          }
          Te && Te(e, Q, I), e === "focusout" && (Te = Q._wrapperState) && Te.controlled && Q.type === "number" && He(Q, "number", Q.value);
        }
        switch (Te = I ? zi(I) : window, e) {
          case "focusin":
            (xu(Te) || Te.contentEditable === "true") && ($i = Te, Za = I, Mr = null);
            break;
          case "focusout":
            Mr = Za = $i = null;
            break;
          case "mousedown":
            qa = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            qa = !1, Au(Z, n, Y);
            break;
          case "selectionchange":
            if (tm) break;
          case "keydown":
          case "keyup":
            Au(Z, n, Y);
        }
        var Me;
        if (Qa) e: {
          switch (e) {
            case "compositionstart":
              var Ae = "onCompositionStart";
              break e;
            case "compositionend":
              Ae = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ae = "onCompositionUpdate";
              break e;
          }
          Ae = void 0;
        }
        else Oi ? gu(e, n) && (Ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (vu && n.locale !== "ko" && (Oi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Oi && (Me = du()) : (Gn = Y, Ba = "value" in Gn ? Gn.value : Gn.textContent, Oi = !0)), Te = bs(I, Ae), 0 < Te.length && (Ae = new mu(Ae, e, null, n, Y), Z.push({ event: Ae, listeners: Te }), Me ? Ae.data = Me : (Me = ju(n), Me !== null && (Ae.data = Me)))), (Me = Kh ? Uh(e, n) : Hh(e, n)) && (I = bs(I, "onBeforeInput"), 0 < I.length && (Y = new mu("onBeforeInput", "beforeinput", null, n, Y), Z.push({ event: Y, listeners: I }), Y.data = Me));
      }
      zu(Z, t);
    });
  }
  function Ar(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function bs(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = fi(e, n), u != null && i.unshift(Ar(e, u, l)), u = fi(e, t), u != null && i.push(Ar(e, u, l))), e = e.return;
    }
    return i;
  }
  function Ii(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Bu(e, t, n, i, l) {
    for (var u = t._reactName, h = []; n !== null && n !== i; ) {
      var k = n, j = k.alternate, I = k.stateNode;
      if (j !== null && j === i) break;
      k.tag === 5 && I !== null && (k = I, l ? (j = fi(n, u), j != null && h.unshift(Ar(n, j, k))) : l || (j = fi(n, u), j != null && h.push(Ar(n, j, k)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var sm = /\r\n?/g, am = /\u0000|\uFFFD/g;
  function Ku(e) {
    return (typeof e == "string" ? e : "" + e).replace(sm, `
`).replace(am, "");
  }
  function As(e, t, n) {
    if (t = Ku(t), Ku(e) !== t && n) throw Error(o(425));
  }
  function Ps() {
  }
  var sl = null, al = null;
  function ll(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ol = typeof setTimeout == "function" ? setTimeout : void 0, lm = typeof clearTimeout == "function" ? clearTimeout : void 0, Uu = typeof Promise == "function" ? Promise : void 0, om = typeof queueMicrotask == "function" ? queueMicrotask : typeof Uu < "u" ? function(e) {
    return Uu.resolve(null).then(e).catch(um);
  } : ol;
  function um(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ul(e, t) {
    var n = t, i = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (i === 0) {
          e.removeChild(l), xr(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = l;
    } while (n);
    xr(t);
  }
  function Qn(e) {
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
  function Hu(e) {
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
  var Di = Math.random().toString(36).slice(2), xn = "__reactFiber$" + Di, Pr = "__reactProps$" + Di, bn = "__reactContainer$" + Di, cl = "__reactEvents$" + Di, cm = "__reactListeners$" + Di, dm = "__reactHandles$" + Di;
  function hi(e) {
    var t = e[xn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bn] || n[xn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Hu(e); e !== null; ) {
          if (n = e[xn]) return n;
          e = Hu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Lr(e) {
    return e = e[xn] || e[bn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function zi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ls(e) {
    return e[Pr] || null;
  }
  var dl = [], Vi = -1;
  function Yn(e) {
    return { current: e };
  }
  function it(e) {
    0 > Vi || (e.current = dl[Vi], dl[Vi] = null, Vi--);
  }
  function qe(e, t) {
    Vi++, dl[Vi] = e.current, e.current = t;
  }
  var Jn = {}, _t = Yn(Jn), zt = Yn(!1), mi = Jn;
  function Bi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Jn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in n) l[u] = t[u];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Vt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Rs() {
    it(zt), it(_t);
  }
  function Gu(e, t, n) {
    if (_t.current !== Jn) throw Error(o(168));
    qe(_t, t), qe(zt, n);
  }
  function Wu(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var l in i) if (!(l in t)) throw Error(o(108, K(e) || "Unknown", l));
    return q({}, n, i);
  }
  function Os(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Jn, mi = _t.current, qe(_t, e), qe(zt, zt.current), !0;
  }
  function Qu(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = Wu(e, t, mi), i.__reactInternalMemoizedMergedChildContext = e, it(zt), it(_t), qe(_t, e)) : it(zt), qe(zt, n);
  }
  var An = null, $s = !1, fl = !1;
  function Yu(e) {
    An === null ? An = [e] : An.push(e);
  }
  function fm(e) {
    $s = !0, Yu(e);
  }
  function Xn() {
    if (!fl && An !== null) {
      fl = !0;
      var e = 0, t = We;
      try {
        var n = An;
        for (We = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        An = null, $s = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), Et(jn, Xn), l;
      } finally {
        We = t, fl = !1;
      }
    }
    return null;
  }
  var Ki = [], Ui = 0, Fs = null, Is = 0, en = [], tn = 0, pi = null, Pn = 1, Ln = "";
  function vi(e, t) {
    Ki[Ui++] = Is, Ki[Ui++] = Fs, Fs = e, Is = t;
  }
  function Ju(e, t, n) {
    en[tn++] = Pn, en[tn++] = Ln, en[tn++] = pi, pi = e;
    var i = Pn;
    e = Ln;
    var l = 32 - vt(i) - 1;
    i &= ~(1 << l), n += 1;
    var u = 32 - vt(t) + l;
    if (30 < u) {
      var h = l - l % 5;
      u = (i & (1 << h) - 1).toString(32), i >>= h, l -= h, Pn = 1 << 32 - vt(t) + l | n << l | i, Ln = u + e;
    } else Pn = 1 << u | n << l | i, Ln = e;
  }
  function hl(e) {
    e.return !== null && (vi(e, 1), Ju(e, 1, 0));
  }
  function ml(e) {
    for (; e === Fs; ) Fs = Ki[--Ui], Ki[Ui] = null, Is = Ki[--Ui], Ki[Ui] = null;
    for (; e === pi; ) pi = en[--tn], en[tn] = null, Ln = en[--tn], en[tn] = null, Pn = en[--tn], en[tn] = null;
  }
  var Qt = null, Yt = null, rt = !1, mn = null;
  function Xu(e, t) {
    var n = an(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Zu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = Qn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = pi !== null ? { id: Pn, overflow: Ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = an(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Qt = e, Yt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function pl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function vl(e) {
    if (rt) {
      var t = Yt;
      if (t) {
        var n = t;
        if (!Zu(e, t)) {
          if (pl(e)) throw Error(o(418));
          t = Qn(n.nextSibling);
          var i = Qt;
          t && Zu(e, t) ? Xu(i, n) : (e.flags = e.flags & -4097 | 2, rt = !1, Qt = e);
        }
      } else {
        if (pl(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, rt = !1, Qt = e;
      }
    }
  }
  function qu(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Qt = e;
  }
  function Ds(e) {
    if (e !== Qt) return !1;
    if (!rt) return qu(e), rt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ll(e.type, e.memoizedProps)), t && (t = Yt)) {
      if (pl(e)) throw ec(), Error(o(418));
      for (; t; ) Xu(e, t), t = Qn(t.nextSibling);
    }
    if (qu(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Yt = Qn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Yt = null;
      }
    } else Yt = Qt ? Qn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ec() {
    for (var e = Yt; e; ) e = Qn(e.nextSibling);
  }
  function Hi() {
    Yt = Qt = null, rt = !1;
  }
  function kl(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  var hm = B.ReactCurrentBatchConfig;
  function Rr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var i = n.stateNode;
        }
        if (!i) throw Error(o(147, e));
        var l = i, u = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === u ? t.ref : (t = function(h) {
          var k = l.refs;
          h === null ? delete k[u] : k[u] = h;
        }, t._stringRef = u, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function zs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function tc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function nc(e) {
    function t(b, E) {
      if (e) {
        var L = b.deletions;
        L === null ? (b.deletions = [E], b.flags |= 16) : L.push(E);
      }
    }
    function n(b, E) {
      if (!e) return null;
      for (; E !== null; ) t(b, E), E = E.sibling;
      return null;
    }
    function i(b, E) {
      for (b = /* @__PURE__ */ new Map(); E !== null; ) E.key !== null ? b.set(E.key, E) : b.set(E.index, E), E = E.sibling;
      return b;
    }
    function l(b, E) {
      return b = si(b, E), b.index = 0, b.sibling = null, b;
    }
    function u(b, E, L) {
      return b.index = L, e ? (L = b.alternate, L !== null ? (L = L.index, L < E ? (b.flags |= 2, E) : L) : (b.flags |= 2, E)) : (b.flags |= 1048576, E);
    }
    function h(b) {
      return e && b.alternate === null && (b.flags |= 2), b;
    }
    function k(b, E, L, se) {
      return E === null || E.tag !== 6 ? (E = oo(L, b.mode, se), E.return = b, E) : (E = l(E, L), E.return = b, E);
    }
    function j(b, E, L, se) {
      var je = L.type;
      return je === O ? Y(b, E, L.props.children, se, L.key) : E !== null && (E.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && tc(je) === E.type) ? (se = l(E, L.props), se.ref = Rr(b, E, L), se.return = b, se) : (se = ca(L.type, L.key, L.props, null, b.mode, se), se.ref = Rr(b, E, L), se.return = b, se);
    }
    function I(b, E, L, se) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== L.containerInfo || E.stateNode.implementation !== L.implementation ? (E = uo(L, b.mode, se), E.return = b, E) : (E = l(E, L.children || []), E.return = b, E);
    }
    function Y(b, E, L, se, je) {
      return E === null || E.tag !== 7 ? (E = Ni(L, b.mode, se, je), E.return = b, E) : (E = l(E, L), E.return = b, E);
    }
    function Z(b, E, L) {
      if (typeof E == "string" && E !== "" || typeof E == "number") return E = oo("" + E, b.mode, L), E.return = b, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case z:
            return L = ca(E.type, E.key, E.props, null, b.mode, L), L.ref = Rr(b, null, E), L.return = b, L;
          case F:
            return E = uo(E, b.mode, L), E.return = b, E;
          case ue:
            var se = E._init;
            return Z(b, se(E._payload), L);
        }
        if (et(E) || oe(E)) return E = Ni(E, b.mode, L, null), E.return = b, E;
        zs(b, E);
      }
      return null;
    }
    function Q(b, E, L, se) {
      var je = E !== null ? E.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number") return je !== null ? null : k(b, E, "" + L, se);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case z:
            return L.key === je ? j(b, E, L, se) : null;
          case F:
            return L.key === je ? I(b, E, L, se) : null;
          case ue:
            return je = L._init, Q(
              b,
              E,
              je(L._payload),
              se
            );
        }
        if (et(L) || oe(L)) return je !== null ? null : Y(b, E, L, se, null);
        zs(b, L);
      }
      return null;
    }
    function he(b, E, L, se, je) {
      if (typeof se == "string" && se !== "" || typeof se == "number") return b = b.get(L) || null, k(E, b, "" + se, je);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case z:
            return b = b.get(se.key === null ? L : se.key) || null, j(E, b, se, je);
          case F:
            return b = b.get(se.key === null ? L : se.key) || null, I(E, b, se, je);
          case ue:
            var Te = se._init;
            return he(b, E, L, Te(se._payload), je);
        }
        if (et(se) || oe(se)) return b = b.get(L) || null, Y(E, b, se, je, null);
        zs(E, se);
      }
      return null;
    }
    function ke(b, E, L, se) {
      for (var je = null, Te = null, Me = E, Ae = E = 0, wt = null; Me !== null && Ae < L.length; Ae++) {
        Me.index > Ae ? (wt = Me, Me = null) : wt = Me.sibling;
        var Ke = Q(b, Me, L[Ae], se);
        if (Ke === null) {
          Me === null && (Me = wt);
          break;
        }
        e && Me && Ke.alternate === null && t(b, Me), E = u(Ke, E, Ae), Te === null ? je = Ke : Te.sibling = Ke, Te = Ke, Me = wt;
      }
      if (Ae === L.length) return n(b, Me), rt && vi(b, Ae), je;
      if (Me === null) {
        for (; Ae < L.length; Ae++) Me = Z(b, L[Ae], se), Me !== null && (E = u(Me, E, Ae), Te === null ? je = Me : Te.sibling = Me, Te = Me);
        return rt && vi(b, Ae), je;
      }
      for (Me = i(b, Me); Ae < L.length; Ae++) wt = he(Me, b, Ae, L[Ae], se), wt !== null && (e && wt.alternate !== null && Me.delete(wt.key === null ? Ae : wt.key), E = u(wt, E, Ae), Te === null ? je = wt : Te.sibling = wt, Te = wt);
      return e && Me.forEach(function(ai) {
        return t(b, ai);
      }), rt && vi(b, Ae), je;
    }
    function ge(b, E, L, se) {
      var je = oe(L);
      if (typeof je != "function") throw Error(o(150));
      if (L = je.call(L), L == null) throw Error(o(151));
      for (var Te = je = null, Me = E, Ae = E = 0, wt = null, Ke = L.next(); Me !== null && !Ke.done; Ae++, Ke = L.next()) {
        Me.index > Ae ? (wt = Me, Me = null) : wt = Me.sibling;
        var ai = Q(b, Me, Ke.value, se);
        if (ai === null) {
          Me === null && (Me = wt);
          break;
        }
        e && Me && ai.alternate === null && t(b, Me), E = u(ai, E, Ae), Te === null ? je = ai : Te.sibling = ai, Te = ai, Me = wt;
      }
      if (Ke.done) return n(
        b,
        Me
      ), rt && vi(b, Ae), je;
      if (Me === null) {
        for (; !Ke.done; Ae++, Ke = L.next()) Ke = Z(b, Ke.value, se), Ke !== null && (E = u(Ke, E, Ae), Te === null ? je = Ke : Te.sibling = Ke, Te = Ke);
        return rt && vi(b, Ae), je;
      }
      for (Me = i(b, Me); !Ke.done; Ae++, Ke = L.next()) Ke = he(Me, b, Ae, Ke.value, se), Ke !== null && (e && Ke.alternate !== null && Me.delete(Ke.key === null ? Ae : Ke.key), E = u(Ke, E, Ae), Te === null ? je = Ke : Te.sibling = Ke, Te = Ke);
      return e && Me.forEach(function(Gm) {
        return t(b, Gm);
      }), rt && vi(b, Ae), je;
    }
    function ft(b, E, L, se) {
      if (typeof L == "object" && L !== null && L.type === O && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case z:
            e: {
              for (var je = L.key, Te = E; Te !== null; ) {
                if (Te.key === je) {
                  if (je = L.type, je === O) {
                    if (Te.tag === 7) {
                      n(b, Te.sibling), E = l(Te, L.props.children), E.return = b, b = E;
                      break e;
                    }
                  } else if (Te.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && tc(je) === Te.type) {
                    n(b, Te.sibling), E = l(Te, L.props), E.ref = Rr(b, Te, L), E.return = b, b = E;
                    break e;
                  }
                  n(b, Te);
                  break;
                } else t(b, Te);
                Te = Te.sibling;
              }
              L.type === O ? (E = Ni(L.props.children, b.mode, se, L.key), E.return = b, b = E) : (se = ca(L.type, L.key, L.props, null, b.mode, se), se.ref = Rr(b, E, L), se.return = b, b = se);
            }
            return h(b);
          case F:
            e: {
              for (Te = L.key; E !== null; ) {
                if (E.key === Te) if (E.tag === 4 && E.stateNode.containerInfo === L.containerInfo && E.stateNode.implementation === L.implementation) {
                  n(b, E.sibling), E = l(E, L.children || []), E.return = b, b = E;
                  break e;
                } else {
                  n(b, E);
                  break;
                }
                else t(b, E);
                E = E.sibling;
              }
              E = uo(L, b.mode, se), E.return = b, b = E;
            }
            return h(b);
          case ue:
            return Te = L._init, ft(b, E, Te(L._payload), se);
        }
        if (et(L)) return ke(b, E, L, se);
        if (oe(L)) return ge(b, E, L, se);
        zs(b, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" ? (L = "" + L, E !== null && E.tag === 6 ? (n(b, E.sibling), E = l(E, L), E.return = b, b = E) : (n(b, E), E = oo(L, b.mode, se), E.return = b, b = E), h(b)) : n(b, E);
    }
    return ft;
  }
  var Gi = nc(!0), ic = nc(!1), Vs = Yn(null), Bs = null, Wi = null, yl = null;
  function gl() {
    yl = Wi = Bs = null;
  }
  function jl(e) {
    var t = Vs.current;
    it(Vs), e._currentValue = t;
  }
  function xl(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Qi(e, t) {
    Bs = e, yl = Wi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Bt = !0), e.firstContext = null);
  }
  function nn(e) {
    var t = e._currentValue;
    if (yl !== e) if (e = { context: e, memoizedValue: t, next: null }, Wi === null) {
      if (Bs === null) throw Error(o(308));
      Wi = e, Bs.dependencies = { lanes: 0, firstContext: e };
    } else Wi = Wi.next = e;
    return t;
  }
  var ki = null;
  function Sl(e) {
    ki === null ? ki = [e] : ki.push(e);
  }
  function rc(e, t, n, i) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Sl(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, i);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Zn = !1;
  function wl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function sc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function qn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (ze & 2) !== 0) {
      var l = i.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), i.pending = t, Rn(e, n);
    }
    return l = i.interleaved, l === null ? (t.next = t, Sl(i)) : (t.next = l.next, l.next = t), i.interleaved = t, Rn(e, n);
  }
  function Ks(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Fa(e, n);
    }
  }
  function ac(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var l = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var h = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          u === null ? l = u = h : u = u.next = h, n = n.next;
        } while (n !== null);
        u === null ? l = u = t : u = u.next = t;
      } else l = u = t;
      n = { baseState: i.baseState, firstBaseUpdate: l, lastBaseUpdate: u, shared: i.shared, effects: i.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Us(e, t, n, i) {
    var l = e.updateQueue;
    Zn = !1;
    var u = l.firstBaseUpdate, h = l.lastBaseUpdate, k = l.shared.pending;
    if (k !== null) {
      l.shared.pending = null;
      var j = k, I = j.next;
      j.next = null, h === null ? u = I : h.next = I, h = j;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, k = Y.lastBaseUpdate, k !== h && (k === null ? Y.firstBaseUpdate = I : k.next = I, Y.lastBaseUpdate = j));
    }
    if (u !== null) {
      var Z = l.baseState;
      h = 0, Y = I = j = null, k = u;
      do {
        var Q = k.lane, he = k.eventTime;
        if ((i & Q) === Q) {
          Y !== null && (Y = Y.next = {
            eventTime: he,
            lane: 0,
            tag: k.tag,
            payload: k.payload,
            callback: k.callback,
            next: null
          });
          e: {
            var ke = e, ge = k;
            switch (Q = t, he = n, ge.tag) {
              case 1:
                if (ke = ge.payload, typeof ke == "function") {
                  Z = ke.call(he, Z, Q);
                  break e;
                }
                Z = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = ge.payload, Q = typeof ke == "function" ? ke.call(he, Z, Q) : ke, Q == null) break e;
                Z = q({}, Z, Q);
                break e;
              case 2:
                Zn = !0;
            }
          }
          k.callback !== null && k.lane !== 0 && (e.flags |= 64, Q = l.effects, Q === null ? l.effects = [k] : Q.push(k));
        } else he = { eventTime: he, lane: Q, tag: k.tag, payload: k.payload, callback: k.callback, next: null }, Y === null ? (I = Y = he, j = Z) : Y = Y.next = he, h |= Q;
        if (k = k.next, k === null) {
          if (k = l.shared.pending, k === null) break;
          Q = k, k = Q.next, Q.next = null, l.lastBaseUpdate = Q, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (j = Z), l.baseState = j, l.firstBaseUpdate = I, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else u === null && (l.shared.lanes = 0);
      ji |= h, e.lanes = h, e.memoizedState = Z;
    }
  }
  function lc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], l = i.callback;
      if (l !== null) {
        if (i.callback = null, i = n, typeof l != "function") throw Error(o(191, l));
        l.call(i);
      }
    }
  }
  var Or = {}, Sn = Yn(Or), $r = Yn(Or), Fr = Yn(Or);
  function yi(e) {
    if (e === Or) throw Error(o(174));
    return e;
  }
  function Nl(e, t) {
    switch (qe(Fr, t), qe($r, e), qe(Sn, Or), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Zt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Zt(t, e);
    }
    it(Sn), qe(Sn, t);
  }
  function Yi() {
    it(Sn), it($r), it(Fr);
  }
  function oc(e) {
    yi(Fr.current);
    var t = yi(Sn.current), n = Zt(t, e.type);
    t !== n && (qe($r, e), qe(Sn, n));
  }
  function El(e) {
    $r.current === e && (it(Sn), it($r));
  }
  var ot = Yn(0);
  function Hs(e) {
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
  var Cl = [];
  function Tl() {
    for (var e = 0; e < Cl.length; e++) Cl[e]._workInProgressVersionPrimary = null;
    Cl.length = 0;
  }
  var Gs = B.ReactCurrentDispatcher, Ml = B.ReactCurrentBatchConfig, gi = 0, ut = null, kt = null, xt = null, Ws = !1, Ir = !1, Dr = 0, mm = 0;
  function bt() {
    throw Error(o(321));
  }
  function _l(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!hn(e[n], t[n])) return !1;
    return !0;
  }
  function bl(e, t, n, i, l, u) {
    if (gi = u, ut = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Gs.current = e === null || e.memoizedState === null ? ym : gm, e = n(i, l), Ir) {
      u = 0;
      do {
        if (Ir = !1, Dr = 0, 25 <= u) throw Error(o(301));
        u += 1, xt = kt = null, t.updateQueue = null, Gs.current = jm, e = n(i, l);
      } while (Ir);
    }
    if (Gs.current = Js, t = kt !== null && kt.next !== null, gi = 0, xt = kt = ut = null, Ws = !1, t) throw Error(o(300));
    return e;
  }
  function Al() {
    var e = Dr !== 0;
    return Dr = 0, e;
  }
  function wn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return xt === null ? ut.memoizedState = xt = e : xt = xt.next = e, xt;
  }
  function rn() {
    if (kt === null) {
      var e = ut.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = kt.next;
    var t = xt === null ? ut.memoizedState : xt.next;
    if (t !== null) xt = t, kt = e;
    else {
      if (e === null) throw Error(o(310));
      kt = e, e = { memoizedState: kt.memoizedState, baseState: kt.baseState, baseQueue: kt.baseQueue, queue: kt.queue, next: null }, xt === null ? ut.memoizedState = xt = e : xt = xt.next = e;
    }
    return xt;
  }
  function zr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Pl(e) {
    var t = rn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = kt, l = i.baseQueue, u = n.pending;
    if (u !== null) {
      if (l !== null) {
        var h = l.next;
        l.next = u.next, u.next = h;
      }
      i.baseQueue = l = u, n.pending = null;
    }
    if (l !== null) {
      u = l.next, i = i.baseState;
      var k = h = null, j = null, I = u;
      do {
        var Y = I.lane;
        if ((gi & Y) === Y) j !== null && (j = j.next = { lane: 0, action: I.action, hasEagerState: I.hasEagerState, eagerState: I.eagerState, next: null }), i = I.hasEagerState ? I.eagerState : e(i, I.action);
        else {
          var Z = {
            lane: Y,
            action: I.action,
            hasEagerState: I.hasEagerState,
            eagerState: I.eagerState,
            next: null
          };
          j === null ? (k = j = Z, h = i) : j = j.next = Z, ut.lanes |= Y, ji |= Y;
        }
        I = I.next;
      } while (I !== null && I !== u);
      j === null ? h = i : j.next = k, hn(i, t.memoizedState) || (Bt = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = j, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        u = l.lane, ut.lanes |= u, ji |= u, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Ll(e) {
    var t = rn(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, l = n.pending, u = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var h = l = l.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== l);
      hn(u, t.memoizedState) || (Bt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, i];
  }
  function uc() {
  }
  function cc(e, t) {
    var n = ut, i = rn(), l = t(), u = !hn(i.memoizedState, l);
    if (u && (i.memoizedState = l, Bt = !0), i = i.queue, Rl(hc.bind(null, n, i, e), [e]), i.getSnapshot !== t || u || xt !== null && xt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Vr(9, fc.bind(null, n, i, l, t), void 0, null), St === null) throw Error(o(349));
      (gi & 30) !== 0 || dc(n, t, l);
    }
    return l;
  }
  function dc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function fc(e, t, n, i) {
    t.value = n, t.getSnapshot = i, mc(t) && pc(e);
  }
  function hc(e, t, n) {
    return n(function() {
      mc(t) && pc(e);
    });
  }
  function mc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !hn(e, n);
    } catch {
      return !0;
    }
  }
  function pc(e) {
    var t = Rn(e, 1);
    t !== null && yn(t, e, 1, -1);
  }
  function vc(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: zr, lastRenderedState: e }, t.queue = e, e = e.dispatch = km.bind(null, ut, e), [t.memoizedState, e];
  }
  function Vr(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function kc() {
    return rn().memoizedState;
  }
  function Qs(e, t, n, i) {
    var l = wn();
    ut.flags |= e, l.memoizedState = Vr(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function Ys(e, t, n, i) {
    var l = rn();
    i = i === void 0 ? null : i;
    var u = void 0;
    if (kt !== null) {
      var h = kt.memoizedState;
      if (u = h.destroy, i !== null && _l(i, h.deps)) {
        l.memoizedState = Vr(t, n, u, i);
        return;
      }
    }
    ut.flags |= e, l.memoizedState = Vr(1 | t, n, u, i);
  }
  function yc(e, t) {
    return Qs(8390656, 8, e, t);
  }
  function Rl(e, t) {
    return Ys(2048, 8, e, t);
  }
  function gc(e, t) {
    return Ys(4, 2, e, t);
  }
  function jc(e, t) {
    return Ys(4, 4, e, t);
  }
  function xc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Sc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ys(4, 4, xc.bind(null, t, e), n);
  }
  function Ol() {
  }
  function wc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && _l(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function Nc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && _l(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ec(e, t, n) {
    return (gi & 21) === 0 ? (e.baseState && (e.baseState = !1, Bt = !0), e.memoizedState = n) : (hn(n, t) || (n = tu(), ut.lanes |= n, ji |= n, e.baseState = !0), t);
  }
  function pm(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = Ml.transition;
    Ml.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Ml.transition = i;
    }
  }
  function Cc() {
    return rn().memoizedState;
  }
  function vm(e, t, n) {
    var i = ii(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, Tc(e)) Mc(t, n);
    else if (n = rc(e, t, n, i), n !== null) {
      var l = $t();
      yn(n, e, i, l), _c(n, t, i);
    }
  }
  function km(e, t, n) {
    var i = ii(e), l = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Tc(e)) Mc(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var h = t.lastRenderedState, k = u(h, n);
        if (l.hasEagerState = !0, l.eagerState = k, hn(k, h)) {
          var j = t.interleaved;
          j === null ? (l.next = l, Sl(t)) : (l.next = j.next, j.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = rc(e, t, l, i), n !== null && (l = $t(), yn(n, e, i, l), _c(n, t, i));
    }
  }
  function Tc(e) {
    var t = e.alternate;
    return e === ut || t !== null && t === ut;
  }
  function Mc(e, t) {
    Ir = Ws = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function _c(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Fa(e, n);
    }
  }
  var Js = { readContext: nn, useCallback: bt, useContext: bt, useEffect: bt, useImperativeHandle: bt, useInsertionEffect: bt, useLayoutEffect: bt, useMemo: bt, useReducer: bt, useRef: bt, useState: bt, useDebugValue: bt, useDeferredValue: bt, useTransition: bt, useMutableSource: bt, useSyncExternalStore: bt, useId: bt, unstable_isNewReconciler: !1 }, ym = { readContext: nn, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: nn, useEffect: yc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Qs(
      4194308,
      4,
      xc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Qs(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Qs(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = wn();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = vm.bind(null, ut, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: vc, useDebugValue: Ol, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = vc(!1), t = e[0];
    return e = pm.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = ut, l = wn();
    if (rt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), St === null) throw Error(o(349));
      (gi & 30) !== 0 || dc(i, t, n);
    }
    l.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return l.queue = u, yc(hc.bind(
      null,
      i,
      u,
      e
    ), [e]), i.flags |= 2048, Vr(9, fc.bind(null, i, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = St.identifierPrefix;
    if (rt) {
      var n = Ln, i = Pn;
      n = (i & ~(1 << 32 - vt(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Dr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = mm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, gm = {
    readContext: nn,
    useCallback: wc,
    useContext: nn,
    useEffect: Rl,
    useImperativeHandle: Sc,
    useInsertionEffect: gc,
    useLayoutEffect: jc,
    useMemo: Nc,
    useReducer: Pl,
    useRef: kc,
    useState: function() {
      return Pl(zr);
    },
    useDebugValue: Ol,
    useDeferredValue: function(e) {
      var t = rn();
      return Ec(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = Pl(zr)[0], t = rn().memoizedState;
      return [e, t];
    },
    useMutableSource: uc,
    useSyncExternalStore: cc,
    useId: Cc,
    unstable_isNewReconciler: !1
  }, jm = { readContext: nn, useCallback: wc, useContext: nn, useEffect: Rl, useImperativeHandle: Sc, useInsertionEffect: gc, useLayoutEffect: jc, useMemo: Nc, useReducer: Ll, useRef: kc, useState: function() {
    return Ll(zr);
  }, useDebugValue: Ol, useDeferredValue: function(e) {
    var t = rn();
    return kt === null ? t.memoizedState = e : Ec(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = Ll(zr)[0], t = rn().memoizedState;
    return [e, t];
  }, useMutableSource: uc, useSyncExternalStore: cc, useId: Cc, unstable_isNewReconciler: !1 };
  function pn(e, t) {
    if (e && e.defaultProps) {
      t = q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function $l(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Xs = { isMounted: function(e) {
    return (e = e._reactInternals) ? _n(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = $t(), l = ii(e), u = On(i, l);
    u.payload = t, n != null && (u.callback = n), t = qn(e, u, l), t !== null && (yn(t, e, l, i), Ks(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = $t(), l = ii(e), u = On(i, l);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = qn(e, u, l), t !== null && (yn(t, e, l, i), Ks(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = $t(), i = ii(e), l = On(n, i);
    l.tag = 2, t != null && (l.callback = t), t = qn(e, l, i), t !== null && (yn(t, e, i, n), Ks(t, e, i));
  } };
  function bc(e, t, n, i, l, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, u, h) : t.prototype && t.prototype.isPureReactComponent ? !Tr(n, i) || !Tr(l, u) : !0;
  }
  function Ac(e, t, n) {
    var i = !1, l = Jn, u = t.contextType;
    return typeof u == "object" && u !== null ? u = nn(u) : (l = Vt(t) ? mi : _t.current, i = t.contextTypes, u = (i = i != null) ? Bi(e, l) : Jn), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Xs, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function Pc(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && Xs.enqueueReplaceState(t, t.state, null);
  }
  function Fl(e, t, n, i) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, wl(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = nn(u) : (u = Vt(t) ? mi : _t.current, l.context = Bi(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && ($l(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Xs.enqueueReplaceState(l, l.state, null), Us(e, n, l, i), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Ji(e, t) {
    try {
      var n = "", i = t;
      do
        n += Se(i), i = i.return;
      while (i);
      var l = n;
    } catch (u) {
      l = `
Error generating stack: ` + u.message + `
` + u.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Il(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Dl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var xm = typeof WeakMap == "function" ? WeakMap : Map;
  function Lc(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      ra || (ra = !0, eo = i), Dl(e, t);
    }, n;
  }
  function Rc(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var l = t.value;
      n.payload = function() {
        return i(l);
      }, n.callback = function() {
        Dl(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      Dl(e, t), typeof i != "function" && (ti === null ? ti = /* @__PURE__ */ new Set([this]) : ti.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function Oc(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new xm();
      var l = /* @__PURE__ */ new Set();
      i.set(t, l);
    } else l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l));
    l.has(n) || (l.add(n), e = Om.bind(null, e, t, n), t.then(e, e));
  }
  function $c(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Fc(e, t, n, i, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, qn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Sm = B.ReactCurrentOwner, Bt = !1;
  function Ot(e, t, n, i) {
    t.child = e === null ? ic(t, null, n, i) : Gi(t, e.child, n, i);
  }
  function Ic(e, t, n, i, l) {
    n = n.render;
    var u = t.ref;
    return Qi(t, l), i = bl(e, t, n, i, u, l), n = Al(), e !== null && !Bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (rt && n && hl(t), t.flags |= 1, Ot(e, t, i, l), t.child);
  }
  function Dc(e, t, n, i, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !lo(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, zc(e, t, u, i, l)) : (e = ca(n.type, null, i, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Tr, n(h, i) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = si(u, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function zc(e, t, n, i, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Tr(u, i) && e.ref === t.ref) if (Bt = !1, t.pendingProps = i = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Bt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return zl(e, t, n, i, l);
  }
  function Vc(e, t, n) {
    var i = t.pendingProps, l = i.children, u = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(Zi, Jt), Jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, qe(Zi, Jt), Jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = u !== null ? u.baseLanes : n, qe(Zi, Jt), Jt |= i;
    }
    else u !== null ? (i = u.baseLanes | n, t.memoizedState = null) : i = n, qe(Zi, Jt), Jt |= i;
    return Ot(e, t, l, n), t.child;
  }
  function Bc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function zl(e, t, n, i, l) {
    var u = Vt(n) ? mi : _t.current;
    return u = Bi(t, u), Qi(t, l), n = bl(e, t, n, i, u, l), i = Al(), e !== null && !Bt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (rt && i && hl(t), t.flags |= 1, Ot(e, t, n, l), t.child);
  }
  function Kc(e, t, n, i, l) {
    if (Vt(n)) {
      var u = !0;
      Os(t);
    } else u = !1;
    if (Qi(t, l), t.stateNode === null) qs(e, t), Ac(t, n, i), Fl(t, n, i, l), i = !0;
    else if (e === null) {
      var h = t.stateNode, k = t.memoizedProps;
      h.props = k;
      var j = h.context, I = n.contextType;
      typeof I == "object" && I !== null ? I = nn(I) : (I = Vt(n) ? mi : _t.current, I = Bi(t, I));
      var Y = n.getDerivedStateFromProps, Z = typeof Y == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      Z || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (k !== i || j !== I) && Pc(t, h, i, I), Zn = !1;
      var Q = t.memoizedState;
      h.state = Q, Us(t, i, h, l), j = t.memoizedState, k !== i || Q !== j || zt.current || Zn ? (typeof Y == "function" && ($l(t, n, Y, i), j = t.memoizedState), (k = Zn || bc(t, n, k, i, Q, j, I)) ? (Z || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = j), h.props = i, h.state = j, h.context = I, i = k) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, sc(e, t), k = t.memoizedProps, I = t.type === t.elementType ? k : pn(t.type, k), h.props = I, Z = t.pendingProps, Q = h.context, j = n.contextType, typeof j == "object" && j !== null ? j = nn(j) : (j = Vt(n) ? mi : _t.current, j = Bi(t, j));
      var he = n.getDerivedStateFromProps;
      (Y = typeof he == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (k !== Z || Q !== j) && Pc(t, h, i, j), Zn = !1, Q = t.memoizedState, h.state = Q, Us(t, i, h, l);
      var ke = t.memoizedState;
      k !== Z || Q !== ke || zt.current || Zn ? (typeof he == "function" && ($l(t, n, he, i), ke = t.memoizedState), (I = Zn || bc(t, n, I, i, Q, ke, j) || !1) ? (Y || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, ke, j), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, ke, j)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = ke), h.props = i, h.state = ke, h.context = j, i = I) : (typeof h.componentDidUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return Vl(e, t, n, i, u, l);
  }
  function Vl(e, t, n, i, l, u) {
    Bc(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return l && Qu(t, n, !1), $n(e, t, u);
    i = t.stateNode, Sm.current = t;
    var k = h && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = Gi(t, e.child, null, u), t.child = Gi(t, null, k, u)) : Ot(e, t, k, u), t.memoizedState = i.state, l && Qu(t, n, !0), t.child;
  }
  function Uc(e) {
    var t = e.stateNode;
    t.pendingContext ? Gu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Gu(e, t.context, !1), Nl(e, t.containerInfo);
  }
  function Hc(e, t, n, i, l) {
    return Hi(), kl(l), t.flags |= 256, Ot(e, t, n, i), t.child;
  }
  var Bl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Kl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Gc(e, t, n) {
    var i = t.pendingProps, l = ot.current, u = !1, h = (t.flags & 128) !== 0, k;
    if ((k = h) || (k = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), k ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), qe(ot, l & 1), e === null)
      return vl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, u ? (i = t.mode, u = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = h) : u = da(h, i, 0, null), e = Ni(e, i, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = Kl(n), t.memoizedState = Bl, e) : Ul(t, h));
    if (l = e.memoizedState, l !== null && (k = l.dehydrated, k !== null)) return wm(e, t, h, i, k, l, n);
    if (u) {
      u = i.fallback, h = t.mode, l = e.child, k = l.sibling;
      var j = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== l ? (i = t.child, i.childLanes = 0, i.pendingProps = j, t.deletions = null) : (i = si(l, j), i.subtreeFlags = l.subtreeFlags & 14680064), k !== null ? u = si(k, u) : (u = Ni(u, h, n, null), u.flags |= 2), u.return = t, i.return = t, i.sibling = u, t.child = i, i = u, u = t.child, h = e.child.memoizedState, h = h === null ? Kl(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, u.memoizedState = h, u.childLanes = e.childLanes & ~n, t.memoizedState = Bl, i;
    }
    return u = e.child, e = u.sibling, i = si(u, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function Ul(e, t) {
    return t = da({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Zs(e, t, n, i) {
    return i !== null && kl(i), Gi(t, e.child, null, n), e = Ul(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function wm(e, t, n, i, l, u, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Il(Error(o(422))), Zs(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = i.fallback, l = t.mode, i = da({ mode: "visible", children: i.children }, l, 0, null), u = Ni(u, l, h, null), u.flags |= 2, i.return = t, u.return = t, i.sibling = u, t.child = i, (t.mode & 1) !== 0 && Gi(t, e.child, null, h), t.child.memoizedState = Kl(h), t.memoizedState = Bl, u);
    if ((t.mode & 1) === 0) return Zs(e, t, h, null);
    if (l.data === "$!") {
      if (i = l.nextSibling && l.nextSibling.dataset, i) var k = i.dgst;
      return i = k, u = Error(o(419)), i = Il(u, i, void 0), Zs(e, t, h, i);
    }
    if (k = (h & e.childLanes) !== 0, Bt || k) {
      if (i = St, i !== null) {
        switch (h & -h) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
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
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (i.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Rn(e, l), yn(i, e, l, -1));
      }
      return ao(), i = Il(Error(o(421))), Zs(e, t, h, i);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = $m.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, Yt = Qn(l.nextSibling), Qt = t, rt = !0, mn = null, e !== null && (en[tn++] = Pn, en[tn++] = Ln, en[tn++] = pi, Pn = e.id, Ln = e.overflow, pi = t), t = Ul(t, i.children), t.flags |= 4096, t);
  }
  function Wc(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), xl(e.return, t, n);
  }
  function Hl(e, t, n, i, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = i, u.tail = n, u.tailMode = l);
  }
  function Qc(e, t, n) {
    var i = t.pendingProps, l = i.revealOrder, u = i.tail;
    if (Ot(e, t, i.children, n), i = ot.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Wc(e, n, t);
        else if (e.tag === 19) Wc(e, n, t);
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
      i &= 1;
    }
    if (qe(ot, i), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Hs(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Hl(t, !1, l, n, u);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Hs(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Hl(t, !0, n, null, u);
        break;
      case "together":
        Hl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function qs(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), ji |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = si(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = si(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Nm(e, t, n) {
    switch (t.tag) {
      case 3:
        Uc(t), Hi();
        break;
      case 5:
        oc(t);
        break;
      case 1:
        Vt(t.type) && Os(t);
        break;
      case 4:
        Nl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, l = t.memoizedProps.value;
        qe(Vs, i._currentValue), i._currentValue = l;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (qe(ot, ot.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Gc(e, t, n) : (qe(ot, ot.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        qe(ot, ot.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return Qc(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), qe(ot, ot.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Vc(e, t, n);
    }
    return $n(e, t, n);
  }
  var Yc, Gl, Jc, Xc;
  Yc = function(e, t) {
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
  }, Gl = function() {
  }, Jc = function(e, t, n, i) {
    var l = e.memoizedProps;
    if (l !== i) {
      e = t.stateNode, yi(Sn.current);
      var u = null;
      switch (n) {
        case "input":
          l = de(e, l), i = de(e, i), u = [];
          break;
        case "select":
          l = q({}, l, { value: void 0 }), i = q({}, i, { value: void 0 }), u = [];
          break;
        case "textarea":
          l = gt(e, l), i = gt(e, i), u = [];
          break;
        default:
          typeof l.onClick != "function" && typeof i.onClick == "function" && (e.onclick = Ps);
      }
      be(n, i);
      var h;
      n = null;
      for (I in l) if (!i.hasOwnProperty(I) && l.hasOwnProperty(I) && l[I] != null) if (I === "style") {
        var k = l[I];
        for (h in k) k.hasOwnProperty(h) && (n || (n = {}), n[h] = "");
      } else I !== "dangerouslySetInnerHTML" && I !== "children" && I !== "suppressContentEditableWarning" && I !== "suppressHydrationWarning" && I !== "autoFocus" && (c.hasOwnProperty(I) ? u || (u = []) : (u = u || []).push(I, null));
      for (I in i) {
        var j = i[I];
        if (k = l?.[I], i.hasOwnProperty(I) && j !== k && (j != null || k != null)) if (I === "style") if (k) {
          for (h in k) !k.hasOwnProperty(h) || j && j.hasOwnProperty(h) || (n || (n = {}), n[h] = "");
          for (h in j) j.hasOwnProperty(h) && k[h] !== j[h] && (n || (n = {}), n[h] = j[h]);
        } else n || (u || (u = []), u.push(
          I,
          n
        )), n = j;
        else I === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, k = k ? k.__html : void 0, j != null && k !== j && (u = u || []).push(I, j)) : I === "children" ? typeof j != "string" && typeof j != "number" || (u = u || []).push(I, "" + j) : I !== "suppressContentEditableWarning" && I !== "suppressHydrationWarning" && (c.hasOwnProperty(I) ? (j != null && I === "onScroll" && nt("scroll", e), u || k === j || (u = [])) : (u = u || []).push(I, j));
      }
      n && (u = u || []).push("style", n);
      var I = u;
      (t.updateQueue = I) && (t.flags |= 4);
    }
  }, Xc = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function Br(e, t) {
    if (!rt) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var i = null; n !== null; ) n.alternate !== null && (i = n), n = n.sibling;
        i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
    }
  }
  function At(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, i |= l.subtreeFlags & 14680064, i |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, i |= l.subtreeFlags, i |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Em(e, t, n) {
    var i = t.pendingProps;
    switch (ml(t), t.tag) {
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
        return At(t), null;
      case 1:
        return Vt(t.type) && Rs(), At(t), null;
      case 3:
        return i = t.stateNode, Yi(), it(zt), it(_t), Tl(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Ds(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mn !== null && (io(mn), mn = null))), Gl(e, t), At(t), null;
      case 5:
        El(t);
        var l = yi(Fr.current);
        if (n = t.type, e !== null && t.stateNode != null) Jc(e, t, n, i, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return At(t), null;
          }
          if (e = yi(Sn.current), Ds(t)) {
            i = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (i[xn] = t, i[Pr] = u, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                nt("cancel", i), nt("close", i);
                break;
              case "iframe":
              case "object":
              case "embed":
                nt("load", i);
                break;
              case "video":
              case "audio":
                for (l = 0; l < _r.length; l++) nt(_r[l], i);
                break;
              case "source":
                nt("error", i);
                break;
              case "img":
              case "image":
              case "link":
                nt(
                  "error",
                  i
                ), nt("load", i);
                break;
              case "details":
                nt("toggle", i);
                break;
              case "input":
                Ne(i, u), nt("invalid", i);
                break;
              case "select":
                i._wrapperState = { wasMultiple: !!u.multiple }, nt("invalid", i);
                break;
              case "textarea":
                Ye(i, u), nt("invalid", i);
            }
            be(n, u), l = null;
            for (var h in u) if (u.hasOwnProperty(h)) {
              var k = u[h];
              h === "children" ? typeof k == "string" ? i.textContent !== k && (u.suppressHydrationWarning !== !0 && As(i.textContent, k, e), l = ["children", k]) : typeof k == "number" && i.textContent !== "" + k && (u.suppressHydrationWarning !== !0 && As(
                i.textContent,
                k,
                e
              ), l = ["children", "" + k]) : c.hasOwnProperty(h) && k != null && h === "onScroll" && nt("scroll", i);
            }
            switch (n) {
              case "input":
                D(i), Xe(i, u, !0);
                break;
              case "textarea":
                D(i), Ze(i);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof u.onClick == "function" && (i.onclick = Ps);
            }
            i = l, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = mt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(n, { is: i.is }) : (e = h.createElement(n), n === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, n), e[xn] = t, e[Pr] = i, Yc(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = Re(n, i), n) {
                case "dialog":
                  nt("cancel", e), nt("close", e), l = i;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  nt("load", e), l = i;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < _r.length; l++) nt(_r[l], e);
                  l = i;
                  break;
                case "source":
                  nt("error", e), l = i;
                  break;
                case "img":
                case "image":
                case "link":
                  nt(
                    "error",
                    e
                  ), nt("load", e), l = i;
                  break;
                case "details":
                  nt("toggle", e), l = i;
                  break;
                case "input":
                  Ne(e, i), l = de(e, i), nt("invalid", e);
                  break;
                case "option":
                  l = i;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!i.multiple }, l = q({}, i, { value: void 0 }), nt("invalid", e);
                  break;
                case "textarea":
                  Ye(e, i), l = gt(e, i), nt("invalid", e);
                  break;
                default:
                  l = i;
              }
              be(n, l), k = l;
              for (u in k) if (k.hasOwnProperty(u)) {
                var j = k[u];
                u === "style" ? on(e, j) : u === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, j != null && qt(e, j)) : u === "children" ? typeof j == "string" ? (n !== "textarea" || j !== "") && Gt(e, j) : typeof j == "number" && Gt(e, "" + j) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (c.hasOwnProperty(u) ? j != null && u === "onScroll" && nt("scroll", e) : j != null && U(e, u, j, h));
              }
              switch (n) {
                case "input":
                  D(e), Xe(e, i, !1);
                  break;
                case "textarea":
                  D(e), Ze(e);
                  break;
                case "option":
                  i.value != null && e.setAttribute("value", "" + te(i.value));
                  break;
                case "select":
                  e.multiple = !!i.multiple, u = i.value, u != null ? st(e, !!i.multiple, u, !1) : i.defaultValue != null && st(
                    e,
                    !!i.multiple,
                    i.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Ps);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  i = !!i.autoFocus;
                  break e;
                case "img":
                  i = !0;
                  break e;
                default:
                  i = !1;
              }
            }
            i && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return At(t), null;
      case 6:
        if (e && t.stateNode != null) Xc(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = yi(Fr.current), yi(Sn.current), Ds(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[xn] = t, (u = i.nodeValue !== n) && (e = Qt, e !== null)) switch (e.tag) {
              case 3:
                As(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && As(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[xn] = t, t.stateNode = i;
        }
        return At(t), null;
      case 13:
        if (it(ot), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (rt && Yt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) ec(), Hi(), t.flags |= 98560, u = !1;
          else if (u = Ds(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[xn] = t;
            } else Hi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            At(t), u = !1;
          } else mn !== null && (io(mn), mn = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ot.current & 1) !== 0 ? yt === 0 && (yt = 3) : ao())), t.updateQueue !== null && (t.flags |= 4), At(t), null);
      case 4:
        return Yi(), Gl(e, t), e === null && br(t.stateNode.containerInfo), At(t), null;
      case 10:
        return jl(t.type._context), At(t), null;
      case 17:
        return Vt(t.type) && Rs(), At(t), null;
      case 19:
        if (it(ot), u = t.memoizedState, u === null) return At(t), null;
        if (i = (t.flags & 128) !== 0, h = u.rendering, h === null) if (i) Br(u, !1);
        else {
          if (yt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = Hs(e), h !== null) {
              for (t.flags |= 128, Br(u, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) u = n, e = i, u.flags &= 14680066, h = u.alternate, h === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = h.childLanes, u.lanes = h.lanes, u.child = h.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = h.memoizedProps, u.memoizedState = h.memoizedState, u.updateQueue = h.updateQueue, u.type = h.type, e = h.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return qe(ot, ot.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && lt() > qi && (t.flags |= 128, i = !0, Br(u, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Hs(h), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Br(u, !0), u.tail === null && u.tailMode === "hidden" && !h.alternate && !rt) return At(t), null;
          } else 2 * lt() - u.renderingStartTime > qi && n !== 1073741824 && (t.flags |= 128, i = !0, Br(u, !1), t.lanes = 4194304);
          u.isBackwards ? (h.sibling = t.child, t.child = h) : (n = u.last, n !== null ? n.sibling = h : t.child = h, u.last = h);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = lt(), t.sibling = null, n = ot.current, qe(ot, i ? n & 1 | 2 : n & 1), t) : (At(t), null);
      case 22:
      case 23:
        return so(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (Jt & 1073741824) !== 0 && (At(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : At(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Cm(e, t) {
    switch (ml(t), t.tag) {
      case 1:
        return Vt(t.type) && Rs(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Yi(), it(zt), it(_t), Tl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return El(t), null;
      case 13:
        if (it(ot), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Hi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return it(ot), null;
      case 4:
        return Yi(), null;
      case 10:
        return jl(t.type._context), null;
      case 22:
      case 23:
        return so(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ea = !1, Pt = !1, Tm = typeof WeakSet == "function" ? WeakSet : Set, pe = null;
  function Xi(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      ct(e, t, i);
    }
    else n.current = null;
  }
  function Wl(e, t, n) {
    try {
      n();
    } catch (i) {
      ct(e, t, i);
    }
  }
  var Zc = !1;
  function Mm(e, t) {
    if (sl = js, e = bu(), Xa(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var l = i.anchorOffset, u = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType, u.nodeType;
          } catch {
            n = null;
            break e;
          }
          var h = 0, k = -1, j = -1, I = 0, Y = 0, Z = e, Q = null;
          t: for (; ; ) {
            for (var he; Z !== n || l !== 0 && Z.nodeType !== 3 || (k = h + l), Z !== u || i !== 0 && Z.nodeType !== 3 || (j = h + i), Z.nodeType === 3 && (h += Z.nodeValue.length), (he = Z.firstChild) !== null; )
              Q = Z, Z = he;
            for (; ; ) {
              if (Z === e) break t;
              if (Q === n && ++I === l && (k = h), Q === u && ++Y === i && (j = h), (he = Z.nextSibling) !== null) break;
              Z = Q, Q = Z.parentNode;
            }
            Z = he;
          }
          n = k === -1 || j === -1 ? null : { start: k, end: j };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (al = { focusedElem: e, selectionRange: n }, js = !1, pe = t; pe !== null; ) if (t = pe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, pe = e;
    else for (; pe !== null; ) {
      t = pe;
      try {
        var ke = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (ke !== null) {
              var ge = ke.memoizedProps, ft = ke.memoizedState, b = t.stateNode, E = b.getSnapshotBeforeUpdate(t.elementType === t.type ? ge : pn(t.type, ge), ft);
              b.__reactInternalSnapshotBeforeUpdate = E;
            }
            break;
          case 3:
            var L = t.stateNode.containerInfo;
            L.nodeType === 1 ? L.textContent = "" : L.nodeType === 9 && L.documentElement && L.removeChild(L.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(o(163));
        }
      } catch (se) {
        ct(t, t.return, se);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, pe = e;
        break;
      }
      pe = t.return;
    }
    return ke = Zc, Zc = !1, ke;
  }
  function Kr(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var l = i = i.next;
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          l.destroy = void 0, u !== void 0 && Wl(t, n, u);
        }
        l = l.next;
      } while (l !== i);
    }
  }
  function ta(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var i = n.create;
          n.destroy = i();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function Ql(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function qc(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, qc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xn], delete t[Pr], delete t[cl], delete t[cm], delete t[dm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function ed(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function td(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || ed(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Yl(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ps));
    else if (i !== 4 && (e = e.child, e !== null)) for (Yl(e, t, n), e = e.sibling; e !== null; ) Yl(e, t, n), e = e.sibling;
  }
  function Jl(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (Jl(e, t, n), e = e.sibling; e !== null; ) Jl(e, t, n), e = e.sibling;
  }
  var Ct = null, vn = !1;
  function ei(e, t, n) {
    for (n = n.child; n !== null; ) nd(e, t, n), n = n.sibling;
  }
  function nd(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
      jt.onCommitFiberUnmount(Qe, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Pt || Xi(n, t);
      case 6:
        var i = Ct, l = vn;
        Ct = null, ei(e, t, n), Ct = i, vn = l, Ct !== null && (vn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ct.removeChild(n.stateNode));
        break;
      case 18:
        Ct !== null && (vn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? ul(e.parentNode, n) : e.nodeType === 1 && ul(e, n), xr(e)) : ul(Ct, n.stateNode));
        break;
      case 4:
        i = Ct, l = vn, Ct = n.stateNode.containerInfo, vn = !0, ei(e, t, n), Ct = i, vn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Pt && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          l = i = i.next;
          do {
            var u = l, h = u.destroy;
            u = u.tag, h !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && Wl(n, t, h), l = l.next;
          } while (l !== i);
        }
        ei(e, t, n);
        break;
      case 1:
        if (!Pt && (Xi(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (k) {
          ct(n, t, k);
        }
        ei(e, t, n);
        break;
      case 21:
        ei(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Pt = (i = Pt) || n.memoizedState !== null, ei(e, t, n), Pt = i) : ei(e, t, n);
        break;
      default:
        ei(e, t, n);
    }
  }
  function id(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Tm()), t.forEach(function(i) {
        var l = Fm.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(l, l));
      });
    }
  }
  function kn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var i = 0; i < n.length; i++) {
      var l = n[i];
      try {
        var u = e, h = t, k = h;
        e: for (; k !== null; ) {
          switch (k.tag) {
            case 5:
              Ct = k.stateNode, vn = !1;
              break e;
            case 3:
              Ct = k.stateNode.containerInfo, vn = !0;
              break e;
            case 4:
              Ct = k.stateNode.containerInfo, vn = !0;
              break e;
          }
          k = k.return;
        }
        if (Ct === null) throw Error(o(160));
        nd(u, h, l), Ct = null, vn = !1;
        var j = l.alternate;
        j !== null && (j.return = null), l.return = null;
      } catch (I) {
        ct(l, t, I);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) rd(t, e), t = t.sibling;
  }
  function rd(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (kn(t, e), Nn(e), i & 4) {
          try {
            Kr(3, e, e.return), ta(3, e);
          } catch (ge) {
            ct(e, e.return, ge);
          }
          try {
            Kr(5, e, e.return);
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 1:
        kn(t, e), Nn(e), i & 512 && n !== null && Xi(n, n.return);
        break;
      case 5:
        if (kn(t, e), Nn(e), i & 512 && n !== null && Xi(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Gt(l, "");
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        if (i & 4 && (l = e.stateNode, l != null)) {
          var u = e.memoizedProps, h = n !== null ? n.memoizedProps : u, k = e.type, j = e.updateQueue;
          if (e.updateQueue = null, j !== null) try {
            k === "input" && u.type === "radio" && u.name != null && we(l, u), Re(k, h);
            var I = Re(k, u);
            for (h = 0; h < j.length; h += 2) {
              var Y = j[h], Z = j[h + 1];
              Y === "style" ? on(l, Z) : Y === "dangerouslySetInnerHTML" ? qt(l, Z) : Y === "children" ? Gt(l, Z) : U(l, Y, Z, I);
            }
            switch (k) {
              case "input":
                Le(l, u);
                break;
              case "textarea":
                Ie(l, u);
                break;
              case "select":
                var Q = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!u.multiple;
                var he = u.value;
                he != null ? st(l, !!u.multiple, he, !1) : Q !== !!u.multiple && (u.defaultValue != null ? st(
                  l,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : st(l, !!u.multiple, u.multiple ? [] : "", !1));
            }
            l[Pr] = u;
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 6:
        if (kn(t, e), Nn(e), i & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, u = e.memoizedProps;
          try {
            l.nodeValue = u;
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 3:
        if (kn(t, e), Nn(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          xr(t.containerInfo);
        } catch (ge) {
          ct(e, e.return, ge);
        }
        break;
      case 4:
        kn(t, e), Nn(e);
        break;
      case 13:
        kn(t, e), Nn(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (ql = lt())), i & 4 && id(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Pt = (I = Pt) || Y, kn(t, e), Pt = I) : kn(t, e), Nn(e), i & 8192) {
          if (I = e.memoizedState !== null, (e.stateNode.isHidden = I) && !Y && (e.mode & 1) !== 0) for (pe = e, Y = e.child; Y !== null; ) {
            for (Z = pe = Y; pe !== null; ) {
              switch (Q = pe, he = Q.child, Q.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Kr(4, Q, Q.return);
                  break;
                case 1:
                  Xi(Q, Q.return);
                  var ke = Q.stateNode;
                  if (typeof ke.componentWillUnmount == "function") {
                    i = Q, n = Q.return;
                    try {
                      t = i, ke.props = t.memoizedProps, ke.state = t.memoizedState, ke.componentWillUnmount();
                    } catch (ge) {
                      ct(i, n, ge);
                    }
                  }
                  break;
                case 5:
                  Xi(Q, Q.return);
                  break;
                case 22:
                  if (Q.memoizedState !== null) {
                    ld(Z);
                    continue;
                  }
              }
              he !== null ? (he.return = Q, pe = he) : ld(Z);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, Z = e; ; ) {
            if (Z.tag === 5) {
              if (Y === null) {
                Y = Z;
                try {
                  l = Z.stateNode, I ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (k = Z.stateNode, j = Z.memoizedProps.style, h = j != null && j.hasOwnProperty("display") ? j.display : null, k.style.display = Ce("display", h));
                } catch (ge) {
                  ct(e, e.return, ge);
                }
              }
            } else if (Z.tag === 6) {
              if (Y === null) try {
                Z.stateNode.nodeValue = I ? "" : Z.memoizedProps;
              } catch (ge) {
                ct(e, e.return, ge);
              }
            } else if ((Z.tag !== 22 && Z.tag !== 23 || Z.memoizedState === null || Z === e) && Z.child !== null) {
              Z.child.return = Z, Z = Z.child;
              continue;
            }
            if (Z === e) break e;
            for (; Z.sibling === null; ) {
              if (Z.return === null || Z.return === e) break e;
              Y === Z && (Y = null), Z = Z.return;
            }
            Y === Z && (Y = null), Z.sibling.return = Z.return, Z = Z.sibling;
          }
        }
        break;
      case 19:
        kn(t, e), Nn(e), i & 4 && id(e);
        break;
      case 21:
        break;
      default:
        kn(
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
            if (ed(n)) {
              var i = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (i.tag) {
          case 5:
            var l = i.stateNode;
            i.flags & 32 && (Gt(l, ""), i.flags &= -33);
            var u = td(e);
            Jl(e, u, l);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, k = td(e);
            Yl(e, k, h);
            break;
          default:
            throw Error(o(161));
        }
      } catch (j) {
        ct(e, e.return, j);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function _m(e, t, n) {
    pe = e, sd(e);
  }
  function sd(e, t, n) {
    for (var i = (e.mode & 1) !== 0; pe !== null; ) {
      var l = pe, u = l.child;
      if (l.tag === 22 && i) {
        var h = l.memoizedState !== null || ea;
        if (!h) {
          var k = l.alternate, j = k !== null && k.memoizedState !== null || Pt;
          k = ea;
          var I = Pt;
          if (ea = h, (Pt = j) && !I) for (pe = l; pe !== null; ) h = pe, j = h.child, h.tag === 22 && h.memoizedState !== null ? od(l) : j !== null ? (j.return = h, pe = j) : od(l);
          for (; u !== null; ) pe = u, sd(u), u = u.sibling;
          pe = l, ea = k, Pt = I;
        }
        ad(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, pe = u) : ad(e);
    }
  }
  function ad(e) {
    for (; pe !== null; ) {
      var t = pe;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Pt || ta(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !Pt) if (n === null) i.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : pn(t.type, n.memoizedProps);
                i.componentDidUpdate(l, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && lc(t, u, i);
              break;
            case 3:
              var h = t.updateQueue;
              if (h !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                lc(t, h, n);
              }
              break;
            case 5:
              var k = t.stateNode;
              if (n === null && t.flags & 4) {
                n = k;
                var j = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    j.autoFocus && n.focus();
                    break;
                  case "img":
                    j.src && (n.src = j.src);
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
                var I = t.alternate;
                if (I !== null) {
                  var Y = I.memoizedState;
                  if (Y !== null) {
                    var Z = Y.dehydrated;
                    Z !== null && xr(Z);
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
              throw Error(o(163));
          }
          Pt || t.flags & 512 && Ql(t);
        } catch (Q) {
          ct(t, t.return, Q);
        }
      }
      if (t === e) {
        pe = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, pe = n;
        break;
      }
      pe = t.return;
    }
  }
  function ld(e) {
    for (; pe !== null; ) {
      var t = pe;
      if (t === e) {
        pe = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, pe = n;
        break;
      }
      pe = t.return;
    }
  }
  function od(e) {
    for (; pe !== null; ) {
      var t = pe;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ta(4, t);
            } catch (j) {
              ct(t, n, j);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var l = t.return;
              try {
                i.componentDidMount();
              } catch (j) {
                ct(t, l, j);
              }
            }
            var u = t.return;
            try {
              Ql(t);
            } catch (j) {
              ct(t, u, j);
            }
            break;
          case 5:
            var h = t.return;
            try {
              Ql(t);
            } catch (j) {
              ct(t, h, j);
            }
        }
      } catch (j) {
        ct(t, t.return, j);
      }
      if (t === e) {
        pe = null;
        break;
      }
      var k = t.sibling;
      if (k !== null) {
        k.return = t.return, pe = k;
        break;
      }
      pe = t.return;
    }
  }
  var bm = Math.ceil, na = B.ReactCurrentDispatcher, Xl = B.ReactCurrentOwner, sn = B.ReactCurrentBatchConfig, ze = 0, St = null, ht = null, Tt = 0, Jt = 0, Zi = Yn(0), yt = 0, Ur = null, ji = 0, ia = 0, Zl = 0, Hr = null, Kt = null, ql = 0, qi = 1 / 0, Fn = null, ra = !1, eo = null, ti = null, sa = !1, ni = null, aa = 0, Gr = 0, to = null, la = -1, oa = 0;
  function $t() {
    return (ze & 6) !== 0 ? lt() : la !== -1 ? la : la = lt();
  }
  function ii(e) {
    return (e.mode & 1) === 0 ? 1 : (ze & 2) !== 0 && Tt !== 0 ? Tt & -Tt : hm.transition !== null ? (oa === 0 && (oa = tu()), oa) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : cu(e.type)), e);
  }
  function yn(e, t, n, i) {
    if (50 < Gr) throw Gr = 0, to = null, Error(o(185));
    vr(e, n, i), ((ze & 2) === 0 || e !== St) && (e === St && ((ze & 2) === 0 && (ia |= n), yt === 4 && ri(e, Tt)), Ut(e, i), n === 1 && ze === 0 && (t.mode & 1) === 0 && (qi = lt() + 500, $s && Xn()));
  }
  function Ut(e, t) {
    var n = e.callbackNode;
    hh(e, t);
    var i = ks(e, e === St ? Tt : 0);
    if (i === 0) n !== null && hs(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && hs(n), t === 1) e.tag === 0 ? fm(cd.bind(null, e)) : Yu(cd.bind(null, e)), om(function() {
        (ze & 6) === 0 && Xn();
      }), n = null;
      else {
        switch (nu(i)) {
          case 1:
            n = jn;
            break;
          case 4:
            n = R;
            break;
          case 16:
            n = me;
            break;
          case 536870912:
            n = pt;
            break;
          default:
            n = me;
        }
        n = yd(n, ud.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function ud(e, t) {
    if (la = -1, oa = 0, (ze & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (er() && e.callbackNode !== n) return null;
    var i = ks(e, e === St ? Tt : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = ua(e, i);
    else {
      t = i;
      var l = ze;
      ze |= 2;
      var u = fd();
      (St !== e || Tt !== t) && (Fn = null, qi = lt() + 500, Si(e, t));
      do
        try {
          Lm();
          break;
        } catch (k) {
          dd(e, k);
        }
      while (!0);
      gl(), na.current = u, ze = l, ht !== null ? t = 0 : (St = null, Tt = 0, t = yt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Oa(e), l !== 0 && (i = l, t = no(e, l))), t === 1) throw n = Ur, Si(e, 0), ri(e, i), Ut(e, lt()), n;
      if (t === 6) ri(e, i);
      else {
        if (l = e.current.alternate, (i & 30) === 0 && !Am(l) && (t = ua(e, i), t === 2 && (u = Oa(e), u !== 0 && (i = u, t = no(e, u))), t === 1)) throw n = Ur, Si(e, 0), ri(e, i), Ut(e, lt()), n;
        switch (e.finishedWork = l, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            wi(e, Kt, Fn);
            break;
          case 3:
            if (ri(e, i), (i & 130023424) === i && (t = ql + 500 - lt(), 10 < t)) {
              if (ks(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & i) !== i) {
                $t(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = ol(wi.bind(null, e, Kt, Fn), t);
              break;
            }
            wi(e, Kt, Fn);
            break;
          case 4:
            if (ri(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, l = -1; 0 < i; ) {
              var h = 31 - vt(i);
              u = 1 << h, h = t[h], h > l && (l = h), i &= ~u;
            }
            if (i = l, i = lt() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * bm(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = ol(wi.bind(null, e, Kt, Fn), i);
              break;
            }
            wi(e, Kt, Fn);
            break;
          case 5:
            wi(e, Kt, Fn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Ut(e, lt()), e.callbackNode === n ? ud.bind(null, e) : null;
  }
  function no(e, t) {
    var n = Hr;
    return e.current.memoizedState.isDehydrated && (Si(e, t).flags |= 256), e = ua(e, t), e !== 2 && (t = Kt, Kt = n, t !== null && io(t)), e;
  }
  function io(e) {
    Kt === null ? Kt = e : Kt.push.apply(Kt, e);
  }
  function Am(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var l = n[i], u = l.getSnapshot;
          l = l.value;
          try {
            if (!hn(u(), l)) return !1;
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
  function ri(e, t) {
    for (t &= ~Zl, t &= ~ia, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - vt(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function cd(e) {
    if ((ze & 6) !== 0) throw Error(o(327));
    er();
    var t = ks(e, 0);
    if ((t & 1) === 0) return Ut(e, lt()), null;
    var n = ua(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Oa(e);
      i !== 0 && (t = i, n = no(e, i));
    }
    if (n === 1) throw n = Ur, Si(e, 0), ri(e, t), Ut(e, lt()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, wi(e, Kt, Fn), Ut(e, lt()), null;
  }
  function ro(e, t) {
    var n = ze;
    ze |= 1;
    try {
      return e(t);
    } finally {
      ze = n, ze === 0 && (qi = lt() + 500, $s && Xn());
    }
  }
  function xi(e) {
    ni !== null && ni.tag === 0 && (ze & 6) === 0 && er();
    var t = ze;
    ze |= 1;
    var n = sn.transition, i = We;
    try {
      if (sn.transition = null, We = 1, e) return e();
    } finally {
      We = i, sn.transition = n, ze = t, (ze & 6) === 0 && Xn();
    }
  }
  function so() {
    Jt = Zi.current, it(Zi);
  }
  function Si(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, lm(n)), ht !== null) for (n = ht.return; n !== null; ) {
      var i = n;
      switch (ml(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && Rs();
          break;
        case 3:
          Yi(), it(zt), it(_t), Tl();
          break;
        case 5:
          El(i);
          break;
        case 4:
          Yi();
          break;
        case 13:
          it(ot);
          break;
        case 19:
          it(ot);
          break;
        case 10:
          jl(i.type._context);
          break;
        case 22:
        case 23:
          so();
      }
      n = n.return;
    }
    if (St = e, ht = e = si(e.current, null), Tt = Jt = t, yt = 0, Ur = null, Zl = ia = ji = 0, Kt = Hr = null, ki !== null) {
      for (t = 0; t < ki.length; t++) if (n = ki[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var l = i.next, u = n.pending;
        if (u !== null) {
          var h = u.next;
          u.next = l, i.next = h;
        }
        n.pending = i;
      }
      ki = null;
    }
    return e;
  }
  function dd(e, t) {
    do {
      var n = ht;
      try {
        if (gl(), Gs.current = Js, Ws) {
          for (var i = ut.memoizedState; i !== null; ) {
            var l = i.queue;
            l !== null && (l.pending = null), i = i.next;
          }
          Ws = !1;
        }
        if (gi = 0, xt = kt = ut = null, Ir = !1, Dr = 0, Xl.current = null, n === null || n.return === null) {
          yt = 1, Ur = t, ht = null;
          break;
        }
        e: {
          var u = e, h = n.return, k = n, j = t;
          if (t = Tt, k.flags |= 32768, j !== null && typeof j == "object" && typeof j.then == "function") {
            var I = j, Y = k, Z = Y.tag;
            if ((Y.mode & 1) === 0 && (Z === 0 || Z === 11 || Z === 15)) {
              var Q = Y.alternate;
              Q ? (Y.updateQueue = Q.updateQueue, Y.memoizedState = Q.memoizedState, Y.lanes = Q.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var he = $c(h);
            if (he !== null) {
              he.flags &= -257, Fc(he, h, k, u, t), he.mode & 1 && Oc(u, I, t), t = he, j = I;
              var ke = t.updateQueue;
              if (ke === null) {
                var ge = /* @__PURE__ */ new Set();
                ge.add(j), t.updateQueue = ge;
              } else ke.add(j);
              break e;
            } else {
              if ((t & 1) === 0) {
                Oc(u, I, t), ao();
                break e;
              }
              j = Error(o(426));
            }
          } else if (rt && k.mode & 1) {
            var ft = $c(h);
            if (ft !== null) {
              (ft.flags & 65536) === 0 && (ft.flags |= 256), Fc(ft, h, k, u, t), kl(Ji(j, k));
              break e;
            }
          }
          u = j = Ji(j, k), yt !== 4 && (yt = 2), Hr === null ? Hr = [u] : Hr.push(u), u = h;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var b = Lc(u, j, t);
                ac(u, b);
                break e;
              case 1:
                k = j;
                var E = u.type, L = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof E.getDerivedStateFromError == "function" || L !== null && typeof L.componentDidCatch == "function" && (ti === null || !ti.has(L)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var se = Rc(u, k, t);
                  ac(u, se);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        md(n);
      } catch (je) {
        t = je, ht === n && n !== null && (ht = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function fd() {
    var e = na.current;
    return na.current = Js, e === null ? Js : e;
  }
  function ao() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), St === null || (ji & 268435455) === 0 && (ia & 268435455) === 0 || ri(St, Tt);
  }
  function ua(e, t) {
    var n = ze;
    ze |= 2;
    var i = fd();
    (St !== e || Tt !== t) && (Fn = null, Si(e, t));
    do
      try {
        Pm();
        break;
      } catch (l) {
        dd(e, l);
      }
    while (!0);
    if (gl(), ze = n, na.current = i, ht !== null) throw Error(o(261));
    return St = null, Tt = 0, yt;
  }
  function Pm() {
    for (; ht !== null; ) hd(ht);
  }
  function Lm() {
    for (; ht !== null && !ms(); ) hd(ht);
  }
  function hd(e) {
    var t = kd(e.alternate, e, Jt);
    e.memoizedProps = e.pendingProps, t === null ? md(e) : ht = t, Xl.current = null;
  }
  function md(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Em(n, t, Jt), n !== null) {
          ht = n;
          return;
        }
      } else {
        if (n = Cm(n, t), n !== null) {
          n.flags &= 32767, ht = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          yt = 6, ht = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        ht = t;
        return;
      }
      ht = t = e;
    } while (t !== null);
    yt === 0 && (yt = 5);
  }
  function wi(e, t, n) {
    var i = We, l = sn.transition;
    try {
      sn.transition = null, We = 1, Rm(e, t, n, i);
    } finally {
      sn.transition = l, We = i;
    }
    return null;
  }
  function Rm(e, t, n, i) {
    do
      er();
    while (ni !== null);
    if ((ze & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (mh(e, u), e === St && (ht = St = null, Tt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || sa || (sa = !0, yd(me, function() {
      return er(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = sn.transition, sn.transition = null;
      var h = We;
      We = 1;
      var k = ze;
      ze |= 4, Xl.current = null, Mm(e, n), rd(n, e), em(al), js = !!sl, al = sl = null, e.current = n, _m(n), Ra(), ze = k, We = h, sn.transition = u;
    } else e.current = n;
    if (sa && (sa = !1, ni = e, aa = l), u = e.pendingLanes, u === 0 && (ti = null), fn(n.stateNode), Ut(e, lt()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], i(l.value, { componentStack: l.stack, digest: l.digest });
    if (ra) throw ra = !1, e = eo, eo = null, e;
    return (aa & 1) !== 0 && e.tag !== 0 && er(), u = e.pendingLanes, (u & 1) !== 0 ? e === to ? Gr++ : (Gr = 0, to = e) : Gr = 0, Xn(), null;
  }
  function er() {
    if (ni !== null) {
      var e = nu(aa), t = sn.transition, n = We;
      try {
        if (sn.transition = null, We = 16 > e ? 16 : e, ni === null) var i = !1;
        else {
          if (e = ni, ni = null, aa = 0, (ze & 6) !== 0) throw Error(o(331));
          var l = ze;
          for (ze |= 4, pe = e.current; pe !== null; ) {
            var u = pe, h = u.child;
            if ((pe.flags & 16) !== 0) {
              var k = u.deletions;
              if (k !== null) {
                for (var j = 0; j < k.length; j++) {
                  var I = k[j];
                  for (pe = I; pe !== null; ) {
                    var Y = pe;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Kr(8, Y, u);
                    }
                    var Z = Y.child;
                    if (Z !== null) Z.return = Y, pe = Z;
                    else for (; pe !== null; ) {
                      Y = pe;
                      var Q = Y.sibling, he = Y.return;
                      if (qc(Y), Y === I) {
                        pe = null;
                        break;
                      }
                      if (Q !== null) {
                        Q.return = he, pe = Q;
                        break;
                      }
                      pe = he;
                    }
                  }
                }
                var ke = u.alternate;
                if (ke !== null) {
                  var ge = ke.child;
                  if (ge !== null) {
                    ke.child = null;
                    do {
                      var ft = ge.sibling;
                      ge.sibling = null, ge = ft;
                    } while (ge !== null);
                  }
                }
                pe = u;
              }
            }
            if ((u.subtreeFlags & 2064) !== 0 && h !== null) h.return = u, pe = h;
            else e: for (; pe !== null; ) {
              if (u = pe, (u.flags & 2048) !== 0) switch (u.tag) {
                case 0:
                case 11:
                case 15:
                  Kr(9, u, u.return);
              }
              var b = u.sibling;
              if (b !== null) {
                b.return = u.return, pe = b;
                break e;
              }
              pe = u.return;
            }
          }
          var E = e.current;
          for (pe = E; pe !== null; ) {
            h = pe;
            var L = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && L !== null) L.return = h, pe = L;
            else e: for (h = E; pe !== null; ) {
              if (k = pe, (k.flags & 2048) !== 0) try {
                switch (k.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ta(9, k);
                }
              } catch (je) {
                ct(k, k.return, je);
              }
              if (k === h) {
                pe = null;
                break e;
              }
              var se = k.sibling;
              if (se !== null) {
                se.return = k.return, pe = se;
                break e;
              }
              pe = k.return;
            }
          }
          if (ze = l, Xn(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
            jt.onPostCommitFiberRoot(Qe, e);
          } catch {
          }
          i = !0;
        }
        return i;
      } finally {
        We = n, sn.transition = t;
      }
    }
    return !1;
  }
  function pd(e, t, n) {
    t = Ji(n, t), t = Lc(e, t, 1), e = qn(e, t, 1), t = $t(), e !== null && (vr(e, 1, t), Ut(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) pd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        pd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (ti === null || !ti.has(i))) {
          e = Ji(n, e), e = Rc(t, e, 1), t = qn(t, e, 1), e = $t(), t !== null && (vr(t, 1, e), Ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Om(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = $t(), e.pingedLanes |= e.suspendedLanes & n, St === e && (Tt & n) === n && (yt === 4 || yt === 3 && (Tt & 130023424) === Tt && 500 > lt() - ql ? Si(e, 0) : Zl |= n), Ut(e, t);
  }
  function vd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = vs, vs <<= 1, (vs & 130023424) === 0 && (vs = 4194304)));
    var n = $t();
    e = Rn(e, t), e !== null && (vr(e, t, n), Ut(e, n));
  }
  function $m(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), vd(e, n);
  }
  function Fm(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var i = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    i !== null && i.delete(t), vd(e, n);
  }
  var kd;
  kd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Bt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Bt = !1, Nm(e, t, n);
      Bt = (e.flags & 131072) !== 0;
    }
    else Bt = !1, rt && (t.flags & 1048576) !== 0 && Ju(t, Is, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        qs(e, t), e = t.pendingProps;
        var l = Bi(t, _t.current);
        Qi(t, n), l = bl(null, t, i, e, l, n);
        var u = Al();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Vt(i) ? (u = !0, Os(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, wl(t), l.updater = Xs, t.stateNode = l, l._reactInternals = t, Fl(t, i, e, n), t = Vl(null, t, i, !0, u, n)) : (t.tag = 0, rt && u && hl(t), Ot(null, t, l, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (qs(e, t), e = t.pendingProps, l = i._init, i = l(i._payload), t.type = i, l = t.tag = Dm(i), e = pn(i, e), l) {
            case 0:
              t = zl(null, t, i, e, n);
              break e;
            case 1:
              t = Kc(null, t, i, e, n);
              break e;
            case 11:
              t = Ic(null, t, i, e, n);
              break e;
            case 14:
              t = Dc(null, t, i, pn(i.type, e), n);
              break e;
          }
          throw Error(o(
            306,
            i,
            ""
          ));
        }
        return t;
      case 0:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), zl(e, t, i, l, n);
      case 1:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), Kc(e, t, i, l, n);
      case 3:
        e: {
          if (Uc(t), e === null) throw Error(o(387));
          i = t.pendingProps, u = t.memoizedState, l = u.element, sc(e, t), Us(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.element, u.isDehydrated) if (u = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = Ji(Error(o(423)), t), t = Hc(e, t, i, n, l);
            break e;
          } else if (i !== l) {
            l = Ji(Error(o(424)), t), t = Hc(e, t, i, n, l);
            break e;
          } else for (Yt = Qn(t.stateNode.containerInfo.firstChild), Qt = t, rt = !0, mn = null, n = ic(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Hi(), i === l) {
              t = $n(e, t, n);
              break e;
            }
            Ot(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return oc(t), e === null && vl(t), i = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, h = l.children, ll(i, l) ? h = null : u !== null && ll(i, u) && (t.flags |= 32), Bc(e, t), Ot(e, t, h, n), t.child;
      case 6:
        return e === null && vl(t), null;
      case 13:
        return Gc(e, t, n);
      case 4:
        return Nl(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Gi(t, null, i, n) : Ot(e, t, i, n), t.child;
      case 11:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), Ic(e, t, i, l, n);
      case 7:
        return Ot(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, l = t.pendingProps, u = t.memoizedProps, h = l.value, qe(Vs, i._currentValue), i._currentValue = h, u !== null) if (hn(u.value, h)) {
            if (u.children === l.children && !zt.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var k = u.dependencies;
            if (k !== null) {
              h = u.child;
              for (var j = k.firstContext; j !== null; ) {
                if (j.context === i) {
                  if (u.tag === 1) {
                    j = On(-1, n & -n), j.tag = 2;
                    var I = u.updateQueue;
                    if (I !== null) {
                      I = I.shared;
                      var Y = I.pending;
                      Y === null ? j.next = j : (j.next = Y.next, Y.next = j), I.pending = j;
                    }
                  }
                  u.lanes |= n, j = u.alternate, j !== null && (j.lanes |= n), xl(
                    u.return,
                    n,
                    t
                  ), k.lanes |= n;
                  break;
                }
                j = j.next;
              }
            } else if (u.tag === 10) h = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (h = u.return, h === null) throw Error(o(341));
              h.lanes |= n, k = h.alternate, k !== null && (k.lanes |= n), xl(h, n, t), h = u.sibling;
            } else h = u.child;
            if (h !== null) h.return = u;
            else for (h = u; h !== null; ) {
              if (h === t) {
                h = null;
                break;
              }
              if (u = h.sibling, u !== null) {
                u.return = h.return, h = u;
                break;
              }
              h = h.return;
            }
            u = h;
          }
          Ot(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, i = t.pendingProps.children, Qi(t, n), l = nn(l), i = i(l), t.flags |= 1, Ot(e, t, i, n), t.child;
      case 14:
        return i = t.type, l = pn(i, t.pendingProps), l = pn(i.type, l), Dc(e, t, i, l, n);
      case 15:
        return zc(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), qs(e, t), t.tag = 1, Vt(i) ? (e = !0, Os(t)) : e = !1, Qi(t, n), Ac(t, i, l), Fl(t, i, l, n), Vl(null, t, i, !0, e, n);
      case 19:
        return Qc(e, t, n);
      case 22:
        return Vc(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function yd(e, t) {
    return Et(e, t);
  }
  function Im(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function an(e, t, n, i) {
    return new Im(e, t, n, i);
  }
  function lo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Dm(e) {
    if (typeof e == "function") return lo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ee) return 11;
      if (e === H) return 14;
    }
    return 2;
  }
  function si(e, t) {
    var n = e.alternate;
    return n === null ? (n = an(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ca(e, t, n, i, l, u) {
    var h = 2;
    if (i = e, typeof e == "function") lo(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case O:
        return Ni(n.children, l, u, t);
      case $:
        h = 8, l |= 8;
        break;
      case re:
        return e = an(12, n, t, l | 2), e.elementType = re, e.lanes = u, e;
      case J:
        return e = an(13, n, t, l), e.elementType = J, e.lanes = u, e;
      case ce:
        return e = an(19, n, t, l), e.elementType = ce, e.lanes = u, e;
      case le:
        return da(n, l, u, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case ee:
            h = 10;
            break e;
          case xe:
            h = 9;
            break e;
          case Ee:
            h = 11;
            break e;
          case H:
            h = 14;
            break e;
          case ue:
            h = 16, i = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = an(h, n, t, l), t.elementType = e, t.type = i, t.lanes = u, t;
  }
  function Ni(e, t, n, i) {
    return e = an(7, e, i, t), e.lanes = n, e;
  }
  function da(e, t, n, i) {
    return e = an(22, e, i, t), e.elementType = le, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function oo(e, t, n) {
    return e = an(6, e, null, t), e.lanes = n, e;
  }
  function uo(e, t, n) {
    return t = an(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function zm(e, t, n, i, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = $a(0), this.expirationTimes = $a(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $a(0), this.identifierPrefix = i, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function co(e, t, n, i, l, u, h, k, j) {
    return e = new zm(e, t, n, k, j), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = an(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, wl(u), e;
  }
  function Vm(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: F, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function gd(e) {
    if (!e) return Jn;
    e = e._reactInternals;
    e: {
      if (_n(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Vt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(o(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Vt(n)) return Wu(e, n, t);
    }
    return t;
  }
  function jd(e, t, n, i, l, u, h, k, j) {
    return e = co(n, i, !0, e, l, u, h, k, j), e.context = gd(null), n = e.current, i = $t(), l = ii(n), u = On(i, l), u.callback = t ?? null, qn(n, u, l), e.current.lanes = l, vr(e, l, i), Ut(e, i), e;
  }
  function fa(e, t, n, i) {
    var l = t.current, u = $t(), h = ii(l);
    return n = gd(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(u, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = qn(l, t, h), e !== null && (yn(e, l, h, u), Ks(e, l, h)), h;
  }
  function ha(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function xd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function fo(e, t) {
    xd(e, t), (e = e.alternate) && xd(e, t);
  }
  function Bm() {
    return null;
  }
  var Sd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ho(e) {
    this._internalRoot = e;
  }
  ma.prototype.render = ho.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    fa(e, t, null, null);
  }, ma.prototype.unmount = ho.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      xi(function() {
        fa(null, e, null, null);
      }), t[bn] = null;
    }
  };
  function ma(e) {
    this._internalRoot = e;
  }
  ma.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = su();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Hn.length && t !== 0 && t < Hn[n].priority; n++) ;
      Hn.splice(n, 0, e), n === 0 && ou(e);
    }
  };
  function mo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function pa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function wd() {
  }
  function Km(e, t, n, i, l) {
    if (l) {
      if (typeof i == "function") {
        var u = i;
        i = function() {
          var I = ha(h);
          u.call(I);
        };
      }
      var h = jd(t, i, e, 0, null, !1, !1, "", wd);
      return e._reactRootContainer = h, e[bn] = h.current, br(e.nodeType === 8 ? e.parentNode : e), xi(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof i == "function") {
      var k = i;
      i = function() {
        var I = ha(j);
        k.call(I);
      };
    }
    var j = co(e, 0, !1, null, null, !1, !1, "", wd);
    return e._reactRootContainer = j, e[bn] = j.current, br(e.nodeType === 8 ? e.parentNode : e), xi(function() {
      fa(t, j, n, i);
    }), j;
  }
  function va(e, t, n, i, l) {
    var u = n._reactRootContainer;
    if (u) {
      var h = u;
      if (typeof l == "function") {
        var k = l;
        l = function() {
          var j = ha(h);
          k.call(j);
        };
      }
      fa(t, h, e, l);
    } else h = Km(n, t, e, l, i);
    return ha(h);
  }
  iu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = pr(t.pendingLanes);
          n !== 0 && (Fa(t, n | 1), Ut(t, lt()), (ze & 6) === 0 && (qi = lt() + 500, Xn()));
        }
        break;
      case 13:
        xi(function() {
          var i = Rn(e, 1);
          if (i !== null) {
            var l = $t();
            yn(i, e, 1, l);
          }
        }), fo(e, 1);
    }
  }, Ia = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = $t();
        yn(t, e, 134217728, n);
      }
      fo(e, 134217728);
    }
  }, ru = function(e) {
    if (e.tag === 13) {
      var t = ii(e), n = Rn(e, t);
      if (n !== null) {
        var i = $t();
        yn(n, e, t, i);
      }
      fo(e, t);
    }
  }, su = function() {
    return We;
  }, au = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, un = function(e, t, n) {
    switch (t) {
      case "input":
        if (Le(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var l = Ls(i);
              if (!l) throw Error(o(90));
              ne(i), Le(i, l);
            }
          }
        }
        break;
      case "textarea":
        Ie(e, n);
        break;
      case "select":
        t = n.value, t != null && st(e, !!n.multiple, t, !1);
    }
  }, os = ro, fr = xi;
  var Um = { usingClientEntryPoint: !1, Events: [Lr, zi, Ls, cn, Mn, ro] }, Wr = { findFiberByHostInstance: hi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Hm = { bundleType: Wr.bundleType, version: Wr.version, rendererPackageName: Wr.rendererPackageName, rendererConfig: Wr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = ds(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Wr.findFiberByHostInstance || Bm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ka = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ka.isDisabled && ka.supportsFiber) try {
      Qe = ka.inject(Hm), jt = ka;
    } catch {
    }
  }
  return Ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Um, Ht.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!mo(t)) throw Error(o(200));
    return Vm(e, t, null, n);
  }, Ht.createRoot = function(e, t) {
    if (!mo(e)) throw Error(o(299));
    var n = !1, i = "", l = Sd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = co(e, 1, !1, null, null, n, !1, i, l), e[bn] = t.current, br(e.nodeType === 8 ? e.parentNode : e), new ho(t);
  }, Ht.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = ds(t), e = e === null ? null : e.stateNode, e;
  }, Ht.flushSync = function(e) {
    return xi(e);
  }, Ht.hydrate = function(e, t, n) {
    if (!pa(t)) throw Error(o(200));
    return va(null, e, t, !0, n);
  }, Ht.hydrateRoot = function(e, t, n) {
    if (!mo(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, l = !1, u = "", h = Sd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = jd(t, null, e, 1, n ?? null, l, !1, u, h), e[bn] = t.current, br(e), i) for (e = 0; e < i.length; e++) n = i[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new ma(t);
  }, Ht.render = function(e, t, n) {
    if (!pa(t)) throw Error(o(200));
    return va(null, e, t, !1, n);
  }, Ht.unmountComponentAtNode = function(e) {
    if (!pa(e)) throw Error(o(40));
    return e._reactRootContainer ? (xi(function() {
      va(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bn] = null;
      });
    }), !0) : !1;
  }, Ht.unstable_batchedUpdates = ro, Ht.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!pa(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return va(e, t, n, !1, i);
  }, Ht.version = "18.3.1-next-f1338f8080-20240426", Ht;
}
var Ad;
function ep() {
  if (Ad) return ko.exports;
  Ad = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), ko.exports = qm(), ko.exports;
}
var Pd;
function tp() {
  if (Pd) return ya;
  Pd = 1;
  var r = ep();
  return ya.createRoot = r.createRoot, ya.hydrateRoot = r.hydrateRoot, ya;
}
var np = tp();
const ip = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], a = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], d = [64, 59, 55, 50, 45, 40], c = d.at(-1), f = { pentatonic: 15, "3nps": 17 }, p = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], S = ["e", "B", "G", "D", "A", "E"], M = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], C = {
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
  }, P = 26, A = 72, x = 30, w = 54, V = 34, T = 11, U = (P + A) / 2, B = x + (d.length - 1) * V + 30, z = (K) => A + K * w, F = (K) => K === 0 ? U : z(K) - w / 2, O = (K) => x + K * V;
  function $(K, te, X) {
    const ve = a.indexOf(r[K][0]) + Number(X.slice(-1)) - 1, D = ve % a.length, ne = o[D] + 12 * Math.floor(ve / a.length), ae = K + te - ne;
    return a[D] + (ae < 0 ? "♭" : "♯").repeat(Math.abs(ae));
  }
  function re(K) {
    return [...K.base, ...K.add].sort((te, X) => te[0] - X[0]);
  }
  function ee(K, te, X) {
    const ve = te + (X ? 1 : 0), D = m[ve % m.length], ne = Math.min(...D.map(([Le]) => Le)), ae = Math.max(...D.map(([, Le]) => Le));
    let we = (K - c % 12 + 12) % 12 - (X ? 8 : 5) + 12 * Math.floor(ve / m.length);
    return ne + we < 0 && (we += 12), ae + we > f.pentatonic && (we -= 12), {
      strings: D.map((Le) => Le.map((Xe) => Xe + we)),
      start: ne + we,
      end: ae + we
    };
  }
  function xe(K, te, X) {
    const ve = X[te], D = (K + ve - c % 12 + 12) % 12, ne = c + D - ve, ae = d.map((de, Ne) => {
      const we = te + (d.length - 1 - Ne) * 3;
      return [we, we + 1, we + 2].map((Le) => {
        const Xe = Math.floor(Le / X.length), He = X[Le % X.length];
        return ne + He + 12 * Xe - de;
      });
    });
    return {
      strings: ae,
      start: Math.min(...ae.map((de) => de[0])),
      end: Math.max(...ae.map((de) => de.at(-1)))
    };
  }
  function Ee(K, te) {
    const X = [], ve = Math.ceil(-K.end / 12) * 12;
    for (let ne = ve; K.start + ne <= te; ne += 12) {
      const ae = K.strings.map((Ne) => Ne.map((we) => we + ne).filter((we) => we >= 0 && we <= te)), de = ae.flat();
      X.push({
        strings: ae,
        start: Math.min(...de),
        end: Math.max(...de),
        partial: K.start + ne < 0 || K.end + ne > te
      });
    }
    const D = X.filter((ne) => !ne.partial);
    return D.length ? D : X;
  }
  function J(K) {
    return re(K).length === p;
  }
  function ce(K, te, X) {
    const ve = J(te);
    K.querySelector('[value="3nps"]').disabled = !ve, K.value = ve ? X ?? "3nps" : "pentatonic";
  }
  function H(K, te, X, ve, D) {
    const ne = re(te).map(([ae]) => ae);
    return ve.map((ae) => {
      const de = ae - 1, Ne = X === "3nps" ? xe(K, de, ne) : ee(K, de, te.base === g), we = D === void 0 ? [Ne] : Ee(Ne, D);
      return { number: ae, positions: we };
    });
  }
  function ue(K, te) {
    const X = K.getBoundingClientRect(), ve = K.querySelectorAll(te);
    let D = 1 / 0;
    ve.forEach((ne) => {
      const ae = ne.getBoundingClientRect();
      let de = 0;
      ae.left < X.left ? de = ae.left - X.left - 8 : ae.right > X.right && (de = ae.right - X.right + 8), Math.abs(de) < Math.abs(D) && (D = de);
    }), Number.isFinite(D) && (K.scrollLeft += D);
  }
  function le(K, te = !1) {
    const X = K === "3nps" ? p : m.length;
    return Array.from({ length: X }, (ve, D) => {
      const ne = D + 1;
      return '<label class="box-toggle" data-box="' + ne + '"><input type="checkbox" value="' + ne + '"' + (te && D === 0 ? " checked" : "") + "> Boksi " + ne + "</label>";
    }).join("");
  }
  function W(K, te) {
    const X = re(te), ve = new Map(X.map(([ne, ae]) => [ne, $(K, ne, ae)])), D = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return X.flatMap(([ne, ae]) => D.flatMap(({ suffix: de, base: Ne }) => {
      const we = Ne.map(([Le]) => ve.get((ne + Le) % 12));
      return we.every(Boolean) ? {
        root: (K + ne) % 12,
        degree: Number(String(ae).replace(/\D/g, "")),
        name: we[0] + de,
        notes: we,
        base: Ne,
        add: []
      } : [];
    }));
  }
  function oe(K, te) {
    const X = K.base.map(([ne]) => (K.root + ne) % 12), ve = d.map((ne) => {
      const ae = [];
      for (let de = 0; de <= te; de++) {
        const Ne = (ne + de) % 12;
        X.includes(Ne) && ae.push({ fret: de, pitch: Ne });
      }
      return ae;
    }), D = [];
    for (let ne = 0; ne <= ve.length - 3; ne++)
      for (const ae of ve[ne])
        for (const de of ve[ne + 1])
          if (ae.pitch !== de.pitch)
            for (const Ne of ve[ne + 2]) {
              if (Ne.pitch === ae.pitch || Ne.pitch === de.pitch) continue;
              const we = [ae.fret, de.fret, Ne.fret], Le = Math.min(...we), Xe = Math.max(...we);
              if (Xe - Le > 3) continue;
              const He = Array(d.length).fill(null);
              He.splice(ne, 3, ...we), D.push({ strings: He, low: Le, high: Xe });
            }
    return D.sort((ne, ae) => ne.high - ae.high || ne.low - ae.low);
  }
  const q = {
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
  }, N = [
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
  function y(K, te) {
    const X = q[K + ":" + te];
    if (X) return { frets: X, barre: null };
    let ve = null;
    return N.forEach(({ string: D, openPC: ne, shapes: ae }) => {
      const de = ae[te];
      if (!de) return;
      let Ne = (K - ne + 12) % 12;
      if (Ne + Math.min(...de.filter((Xe) => Xe !== null)) < 0 && (Ne += 12), ve && ve.fret <= Ne) return;
      const we = de.map((Xe) => Xe === null ? null : Ne + Xe), Le = Ne > 0 && de.at(-1) === 0 ? { fret: Ne, from: D, to: de.length - 1 } : null;
      ve = { fret: Ne, frets: we, barre: Le };
    }), ve && { frets: ve.frets, barre: ve.barre };
  }
  function ie(K, { frets: te, barre: X }, ve) {
    const we = [...d].reverse(), Le = te.filter((Ie) => Ie > 0), He = !Le.length || Math.max(...Le) <= 4 && (te.includes(0) || Math.min(...Le) === 1) ? 1 : Math.min(...Le), et = (Ie) => 24 + Ie * 14, st = (Ie) => 30 + (Ie - He) * 18 + 18 / 2, gt = 102;
    let Ye = '<svg class="chord-svg" viewBox="0 0 108 ' + (gt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ve + "-ote paksusta kielestä ohueen: " + te.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      Ye += '<line class="' + (Ie === 0 && He === 1 ? "nut" : "fret") + '" x1="' + et(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + et(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return te.forEach((Ie, Ze) => {
      Ye += '<line class="string" x1="' + et(Ze) + '" y1="30" x2="' + et(Ze) + '" y2="' + gt + '"/>';
    }), He > 1 && (Ye += '<text class="fret-label" x="15" y="' + (st(He) + 4) + '">' + He + "</text>"), X && (Ye += '<rect class="barre" x="' + (et(X.from) - 6.5) + '" y="' + (st(X.fret) - 6.5) + '" width="' + ((X.to - X.from) * 14 + 13) + '" height="13" rx="6.5"/>'), te.forEach((Ie, Ze) => {
      if (Ie === null) {
        Ye += '<text class="marker" x="' + et(Ze) + '" y="22">×</text>';
        return;
      }
      const mt = (we[Ze] + Ie) % 12 === K;
      if (Ie === 0) {
        Ye += '<circle class="open' + (mt ? " root-open" : "") + '" cx="' + et(Ze) + '" cy="18" r="4.5"/>';
        return;
      }
      X && Ie === X.fret && Ze >= X.from && Ze <= X.to && !mt || (Ye += '<circle class="' + (mt ? "root" : "tone") + '" cx="' + et(Ze) + '" cy="' + st(Ie) + '" r="6.5"/>');
    }), Ye + "</svg>";
  }
  function fe(K, te) {
    const X = new URLSearchParams(location.search), ve = r.indexOf(X.get("toonikka")), D = X.get("asteikko");
    return {
      rootPC: ve === -1 ? K : ve,
      scaleId: Object.hasOwn(C, D) ? D : te
    };
  }
  function Se(K, te, X) {
    return K + "?" + new URLSearchParams({ toonikka: r[te], asteikko: X });
  }
  function G(K, te, X, {
    boxes: ve = [],
    onlyBoxNotes: D = !1,
    automatic: ne = !0,
    focusDegree: ae = "",
    grip: de = null,
    barre: Ne = null,
    label: we = r[K] + " " + te.name,
    notes: Le = null,
    targets: Xe = !1,
    muteFret: He = null
  } = {}) {
    const et = z(X), st = et + 48, gt = st + 28, Ye = x - 14, Ie = O(d.length - 1) + 14, Ze = Ie - Ye, mt = ne ? 680 : Math.ceil(gt * 0.64), Zt = ve.flatMap((_e) => _e.positions), It = {};
    te.base.forEach(([_e, be]) => It[(K + _e) % 12] = { deg: be, added: !1 }), te.add.forEach(([_e, be]) => It[(K + _e) % 12] = { deg: be, added: !0 });
    const qt = d.map((_e, be) => !!de && de[be] === null), Gt = !!de && He !== null, Lt = M.filter((_e, be) => qt[be]).reverse(), gn = we + ". " + X + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Lt.length ? " Soittamatta jäävät kielet: " + Lt.join(", ") + "." : "");
    let Ce = '<svg viewBox="0 0 ' + gt + " " + B + '" style="min-width:' + mt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Xe ? "group" : "img") + '" aria-label="' + gn + '">';
    Ce += '<rect x="' + P + '" y="' + Ye + '" width="' + (A - P) + '" height="' + Ze + '" rx="6" fill="#2a2338"/>', Ce += '<rect x="' + A + '" y="' + Ye + '" width="' + (et - A) + '" height="' + Ze + '" fill="#231a12"/>', Ce += '<rect x="' + et + '" y="' + Ye + '" width="' + (gt - et - 4) + '" height="' + Ze + '" rx="8" fill="#32251e"/>';
    for (let _e = 1; _e <= X; _e++)
      Ce += '<line x1="' + z(_e) + '" y1="' + Ye + '" x2="' + z(_e) + '" y2="' + Ie + '" stroke="#6f5b47" stroke-width="2"/>';
    Ce += '<rect x="' + (A - 3) + '" y="' + Ye + '" width="6" height="' + Ze + '" rx="2" fill="#d8cbb6"/>', Ce += '<rect x="' + (st - 11) + '" y="' + (Ye + 3) + '" width="22" height="' + (Ze - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', Ce += '<rect x="' + (st - 4) + '" y="' + (Ye + 7) + '" width="3" height="' + (Ze - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const on = (Ye + Ie) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((_e) => _e <= X).forEach((_e) => Ce += '<circle cx="' + F(_e) + '" cy="' + on + '" r="5.5" fill="#7a6550"/>');
    for (let _e = 12; _e <= X; _e += 12)
      Ce += '<circle cx="' + F(_e) + '" cy="' + (on - V) + '" r="5.5" fill="#7a6550"/>', Ce += '<circle cx="' + F(_e) + '" cy="' + (on + V) + '" r="5.5" fill="#7a6550"/>';
    Ce += '<text x="' + U + '" y="' + (B - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', Ce += '<text x="' + A + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', Ce += '<text x="' + st + '" y="' + (B - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let _e = 1; _e <= X; _e++)
      Ce += '<text x="' + F(_e) + '" y="' + (B - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + _e + "</text>";
    if (ve.forEach(({ number: _e, positions: be }) => {
      be.forEach((Re) => {
        const Ge = Re.partial ? "box-highlight box-partial" : "box-highlight";
        Ce += '<g class="' + Ge + '" data-box="' + _e + '" aria-hidden="true">';
        const at = Re.strings.find((Nt) => Nt.length), un = (F(at[0]) + F(at.at(-1))) / 2;
        Ce += '<text class="box-number" x="' + un + '" y="12">' + _e + "</text>", Re.strings.forEach((Nt, Rt) => {
          if (!Nt.length) return;
          const Tn = F(Nt[0]) - 16, cn = F(Nt.at(-1)) - F(Nt[0]) + 32;
          Ce += '<rect class="box-band" x="' + Tn + '" y="' + (O(Rt) - 14) + '" width="' + cn + '" height="28" rx="14"/>';
        }), Ce += "</g>";
      });
    }), d.forEach((_e, be) => {
      const Re = 1 + be * 0.45, Ge = O(be), at = qt[be] && !Gt;
      at ? Ce += '<text class="muted-mark" x="' + U + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : qt[be] && He === 0 || (Ce += '<line x1="' + (P + 4) + '" y1="' + Ge + '" x2="' + (A - 4) + '" y2="' + Ge + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ce += "<g" + (at ? ' opacity=".35"' : "") + ">", Ce += '<line x1="' + A + '" y1="' + Ge + '" x2="' + (st + 5) + '" y2="' + Ge + '" stroke="#b9b9c4" stroke-width="' + Re.toFixed(2) + '"/>', Ce += '<circle cx="' + (st + 5) + '" cy="' + Ge + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', Ce += "</g>", Ce += '<text x="13" y="' + (Ge + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + S[be] + "</text>";
    }), de && Ne && Ne.fret >= 1 && Ne.fret <= X) {
      const _e = O(Ne.from), be = O(Ne.to), Re = Math.min(_e, be) - 6, Ge = Math.max(_e, be) + 6;
      Ce += '<rect class="barre-indicator" x="' + (F(Ne.fret) - 7) + '" y="' + Re + '" width="14" height="' + (Ge - Re) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Xe && (Ce += '<g class="fret-targets">', d.forEach((_e, be) => {
      for (let Re = 0; Re <= X; Re++) {
        const Ge = Re ? M[be] + "-kieli, " + Re + ". nauha" : "vapaa " + M[be] + "-kieli", at = Re ? w : A - P - 6;
        Ce += '<rect class="fret-target" role="button" tabindex="0" data-string="' + be + '" data-fret="' + Re + '" data-midi="' + (_e + Re) + '" aria-label="' + Ge + '" x="' + (F(Re) - at / 2) + '" y="' + (O(be) - V / 2) + '" width="' + at + '" height="' + V + '" fill="transparent"/>';
      }
    }), Ce += "</g>"), (Le ?? []).forEach(({ string: _e, fret: be, label: Re, kind: Ge }) => {
      Ce += '<g class="octave-note octave-' + Ge + '">', Ce += '<circle cx="' + F(be) + '" cy="' + O(_e) + '" r="' + T + '"/>', Ce += '<text x="' + F(be) + '" y="' + (O(_e) + 3.5) + '" font-size="' + (Re.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Re + "</text>", Ce += "</g>";
    }), de && (Ce += '<g class="grip-notes">'), (Le ? [] : d).forEach((_e, be) => {
      for (let Re = 0; Re <= X; Re++) {
        const Ge = (_e + Re) % 12;
        if (!(Ge in It) || de && de[be] !== Re || D && !Zt.some(({ strings: cn }) => {
          const Mn = cn[be];
          return Mn.length > 0 && Re >= Mn[0] && Re <= Mn.at(-1);
        })) continue;
        const at = It[Ge], un = at.deg === "1", Nt = at.added ? "#f0a13c" : un ? "#4b2fd6" : "#6d4aff", Rt = at.added ? "#1a1430" : "#fff";
        at.deg === ae && (Ce += '<circle class="focus-note" cx="' + F(Re) + '" cy="' + O(be) + '" r="14.5"/>');
        const Tn = de ? ' data-string="' + (be + 1) + '" data-fret="' + Re + '" data-degree="' + at.deg + '"' : "";
        Ce += "<circle" + Tn + ' cx="' + F(Re) + '" cy="' + O(be) + '" r="' + T + '" fill="' + Nt + '" stroke="' + (un ? "#fff" : "#1a1430") + '" stroke-width="' + (un ? 2.5 : 1) + '"/>', Ce += '<text x="' + F(Re) + '" y="' + (O(be) + 3.5) + '" font-size="' + (at.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Rt + '" text-anchor="middle">' + at.deg + "</text>";
      }
    }), de && (Ce += "</g>"), Gt && qt.forEach((_e, be) => {
      if (!_e) return;
      const Re = F(He), Ge = O(be);
      Ce += '<g class="muted-mark grip-mute" data-string="' + (be + 1) + '" data-fret="' + He + '">', Ce += '<circle cx="' + Re + '" cy="' + Ge + '" r="9" fill="' + (He === 0 ? "#2a2338" : "#231a12") + '"/>', Ce += '<text x="' + Re + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ce += "</g>";
    }), Ce += "</svg>", Ce;
  }
  return {
    CHROM: r,
    OPEN_PITCHES: d,
    PENT_MAJ: g,
    SCALES: C,
    noteName: $,
    scaleNotes: re,
    scaleTriads: W,
    triadGrips: oe,
    chordGrip: y,
    renderChordDiagram: ie,
    selectionFromURL: fe,
    selectionHref: Se,
    renderBoard: G,
    BOX_FRETS: f,
    supportsThreeNoteBoxes: J,
    syncBoxSystem: ce,
    fingeringBoxes: H,
    boxOptions: le,
    revealPositions: ue
  };
})();
globalThis.MusicMapFretboard = ip;
function jo(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function rp(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function sp(r) {
  const a = rp(r), o = Math.round(a), d = (a - o) * 100;
  return { midi: o, cents: d };
}
const De = globalThis.MusicMapFretboard, Ve = (r) => (r % 12 + 12) % 12, ap = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], lp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Pe = (r, a = !1, o = !1) => (a ? lp : ap)[Ve(r)] + (o ? Math.floor(r / 12) - 1 : ""), oi = (r) => De.CHROM[Ve(r)], qr = (r, a, o) => De.noteName(Ve(r), a, o);
function op(r, a) {
  const o = Math.floor(r / 12) - 1;
  return a[0] === "B" && Ve(r) < 2 ? o - 1 : a[0] === "C" && Ve(r) > 9 ? o + 1 : o;
}
const Xt = ["ohut E", "B", "G", "D", "A", "paksu E"], Yo = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Sf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], up = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Mi = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Fe = (r, a) => ({ string: r, fret: a, midi: De.OPEN_PITCHES[r] + a });
function cr(r, a, o) {
  return [...r].sort((d, c) => d - c).flatMap((d) => Array.from({ length: Math.max(0, o - a + 1) }, (c, f) => Fe(d, a + f)));
}
const Ue = (r) => `${r.string}:${r.fret}`, Ti = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, wf = (r, a) => a === "maj" ? `${oi(r)}-duurisointu` : a === "min" ? `${oi(r)}-mollisointu` : `${oi(r)}7-sointu`, es = [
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
], Ld = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Nf(r, a) {
  const o = Ld[a] ?? Ld.E, d = Ve(r - o.root);
  return o.frets.flatMap((c, f) => c === null ? [] : [Fe(f, c + d)]);
}
const ts = "writes", Ef = "writeRevision", Cf = 2e3, Tf = 2e3, cp = 5e3;
let Ei;
class Mf extends Error {
}
function dp() {
  if (Ei) return Ei;
  const r = new Promise((o, d) => {
    let c = !0;
    const f = () => {
      c = !1, clearTimeout(p);
    }, p = setTimeout(() => {
      f(), d(new Mf("Selaintietokanta ei vastannut."));
    }, Tf), m = () => {
      f(), o(null);
    };
    try {
      const S = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      S.onupgradeneeded = () => {
        c ? S.result.createObjectStore(ts) : S.transaction?.abort();
      }, S.onsuccess = () => {
        const M = S.result;
        if (!c) {
          M.close();
          return;
        }
        f(), M.onversionchange = M.onclose = () => {
          M.close(), Ei === r && (Ei = void 0);
        }, o(M);
      }, S.onerror = S.onblocked = m;
    } catch {
      m();
    }
  });
  Ei = r;
  const a = () => {
    Ei === r && (Ei = void 0);
  };
  return r.then((o) => {
    o || a();
  }, a), r;
}
function Ao(r) {
  try {
    const a = JSON.parse(r ?? "null"), o = a?.[Ef];
    return { version: a?.version, revision: Number.isSafeInteger(o) && o > 0 ? o : void 0 };
  } catch {
    return {};
  }
}
function fp(r, a) {
  return a === void 0 ? r : { ...r, [Ef]: a };
}
function hp(r, a, o) {
  setTimeout(() => {
    try {
      const c = r.transaction(ts, "readwrite").objectStore(ts), f = c.get(a);
      f.onsuccess = () => {
        f.result?.revision === o && c.delete(a);
      };
    } catch {
    }
  }, Cf);
}
function mp(r, a, o, d) {
  return new Promise((c, f) => {
    let p;
    try {
      p = r.transaction(ts, "readwrite");
    } catch {
      c(!1);
      return;
    }
    let m = !0, S = !1, M;
    const v = () => {
      m = !1, clearTimeout(C);
    }, g = () => {
      try {
        p.abort();
      } catch {
      }
    }, C = setTimeout(() => {
      v(), g(), f(new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa."));
    }, Tf);
    p.oncomplete = () => {
      m && (v(), M !== void 0 && hp(r, a, M), c(S));
    }, p.onabort = () => {
      m && (v(), S ? f(p.error ?? new Error("Kirjoituksen vahvistus keskeytyi.")) : c(!1));
    };
    try {
      const P = p.objectStore(ts), A = P.get(a);
      A.onsuccess = () => {
        if (m)
          try {
            const x = A.result, w = o(), { revision: V, version: T } = Ao(w), U = Date.now(), B = x && U >= x.writtenAt && U - x.writtenAt <= Cf, z = B && w !== null && (V === void 0 ? w === x.predecessor : V < x.revision && T === Ao(x.raw).version), F = Math.max(x?.revision ?? 0, V ?? 0) + 1;
            S = !0;
            const O = d(z ? x.raw : w, F);
            if (O !== void 0) {
              const $ = z ? x.predecessor : V === void 0 ? w ?? void 0 : void 0;
              P.put({ revision: F, raw: O, predecessor: $, writtenAt: U }, a), M = F;
            } else x && (!B || w === null) && P.delete(a);
          } catch (x) {
            v(), g(), f(x);
          }
      };
    } catch {
      v(), g(), c(!1);
    }
  });
}
async function pp(r, a, o, d) {
  async function c(S) {
    const M = await dp().catch((g) => {
      if (S && g instanceof Mf) return null;
      throw g;
    });
    if (M && await mp(M, r, a, o)) return;
    const v = a();
    o(v, (Ao(v).revision ?? 0) + 1);
  }
  if (!d) return c(!1);
  const f = new AbortController();
  let p = !1, m;
  try {
    await new Promise((S, M) => {
      m = setTimeout(() => {
        M(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), f.abort();
      }, cp), d.request(r, { signal: f.signal }, () => {
        if (!f.signal.aborted)
          return p = !0, clearTimeout(m), c(!0).then(S, M);
      }).catch(M);
    });
  } catch (S) {
    if (clearTimeout(m), p || f.signal.aborted) throw S;
    await c(!1);
  }
}
const Sa = {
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
}, Aa = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, li = (r, a, o, d) => typeof r == "number" && Number.isFinite(r) ? Math.max(a, Math.min(o, r)) : d, En = (r, a, o) => a.includes(r) ? r : o;
function ns(r) {
  const a = { ...Sa };
  a.mode = En(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], a.mode), a.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, d) => o - d) : a.strings, a.strings.length || (a.strings = [...Sa.strings]), a.min = Math.round(li(r.min, 0, 24, a.min)), a.max = Math.round(li(r.max, a.min, 24, Math.max(a.min, a.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (a[o] = r[o]);
  return a.check = En(r.check, ["class", "pitch"], a.check), a.input = En(r.input, ["mic", "board"], a.input), a.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : a.rounds, a.root = Math.round(li(r.root, 0, 11, a.root)), a.scale = typeof r.scale == "string" && Object.hasOwn(De.SCALES, r.scale) ? r.scale : a.scale, a.box = Math.round(li(r.box, 0, 5, a.box)), a.order = En(r.order, ["random", "up", "down"], a.order), a.chord = En(r.chord, ["maj", "min", "dom7"], a.chord), a.chordTone = En(r.chordTone, ["build", "random", "1", "3", "5", "7"], a.chordTone), a.chord !== "dom7" && a.chordTone === "7" && (a.chordTone = "build"), a.shape = En(r.shape, ["C", "A", "G", "E", "D"], a.shape), a.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, d) => o - d) : a.intervals, a.intervals.length || (a.intervals = [...Sa.intervals]), a.direction = En(r.direction, ["up", "down", "both"], a.direction), a.hints = En(r.hints, ["off", "always", "fade"], a.hints), a.activity = En(r.activity, ["play", "degree"], a.activity), a.minRms = li(r.minRms, 1e-3, 0.15, a.minRms), a.clarity = li(r.clarity, 0.85, 0.99, a.clarity), a.stability = li(r.stability, 120, 800, a.stability), a.cents = li(r.cents, 10, 45, a.cents), a.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", a;
}
function vp(r, a) {
  const o = new URLSearchParams(r), d = { ...a };
  for (const [c, f] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(d, { [f]: o.get(c) });
  for (const [c, f] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (d[f] = Number(o.get(c)));
  o.has("kielet") && (d.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (d.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, f] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (d[f] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), f = c.charAt(0).toUpperCase() + c.slice(1), p = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(De.CHROM.indexOf(f), p.indexOf(f), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(f));
    m >= 0 && (d.root = m);
  }
  return ns(d);
}
function kp(r) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: r.mode,
    toonikka: De.CHROM[r.root],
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
    kielet: r.strings.map((a) => a + 1).join(","),
    intervallit: r.intervals.join(","),
    kromaattinen: r.accidentals ? "1" : "0",
    alennukset: r.flats ? "1" : "0",
    kertaus: r.weak ? "1" : "0",
    vertailu: r.reference ? "1" : "0"
  });
}
const _i = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, In = (r) => r.mode === "scale" && r.order !== "random", _f = (r) => ["note", "degree"].includes(_i(r)) ? "class" : In(r) ? "pitch" : r.check, ga = (r) => _i(r) === "mic", xo = "musiikin-kartta:harjoittelu", bf = 3, Po = () => ({ version: bf, settings: { ...Sa }, stats: {}, recent: [], sessions: [] }), Af = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, ln = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function yp(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((a) => ln(r[a])) && r.correct <= r.attempts && (r.errors === void 0 || ln(r.errors)) && (r.ema === void 0 || ln(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || ln(r.emaMs));
}
function gp(r) {
  return !!r && typeof r.id == "string" && ln(r.count) && ln(r.first) && r.first <= r.count && ln(r.ms) && ln(r.at) && (r.solo === void 0 || ln(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || ln(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Rd(r) {
  if (!r) return Po();
  const a = JSON.parse(r);
  if (!a || ![1, 2, 3].includes(a.version) || !a.stats || typeof a.stats != "object" || Array.isArray(a.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(a.stats).some((p) => !yp(p))) throw new Error("Virheellisiä tilastoja");
  if (a.recent !== void 0 && (!Array.isArray(a.recent) || a.recent.some((p) => !p || typeof p.id != "string" || !ln(p.ms)))) throw new Error("Virheellisiä tuloksia");
  if (a.sessions !== void 0 && (!Array.isArray(a.sessions) || a.sessions.some((p) => !gp(p)))) throw new Error("Virheellisiä kierroksia");
  const o = a.version < 3, d = ns(a.settings ?? {}), c = o && a.settings?.hints !== "always" && a.settings?.hints !== "off";
  c && (d.hints = "off");
  const f = {
    version: bf,
    settings: d,
    stats: Object.fromEntries(Object.entries(a.stats).map(([p, m]) => [p, { ...m, errors: m.errors ?? 0 }])),
    recent: (a.recent ?? []).slice(-500),
    sessions: (a.sessions ?? []).slice(-200)
  };
  return (c || a.notice === "hints-default") && (f.notice = "hints-default"), ln(a.replacedAt) && (f.replacedAt = a.replacedAt), f;
}
const Od = 2500, jp = 8e3, $d = 0.3, is = (r) => r.ema ?? r.correct / r.attempts, rs = (r) => r.emaMs ?? r.totalMs / r.attempts;
function Jo(r) {
  if (!r?.attempts) return null;
  const a = Math.max(0, Math.min(1, 1 - (rs(r) - Od) / (jp - Od)));
  return is(r) * 0.65 + a * 0.35;
}
function xp(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - Jo(r)) * 3;
}
class Fd {
  constructor(a, o) {
    this.storage = a, this.locks = o, this.refresh();
  }
  storage;
  locks;
  data = Po();
  warning = "";
  writable = !0;
  saved = null;
  listeners = /* @__PURE__ */ new Set();
  subscribe(a) {
    return this.listeners.add(a), () => {
      this.listeners.delete(a);
    };
  }
  current() {
    try {
      return this.storage?.getItem(xo) ?? null;
    } catch {
      return this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.", this.saved;
    }
  }
  refresh(a = this.current()) {
    if (this.writable)
      try {
        a !== this.saved && (this.data = Rd(a), this.saved = a);
      } catch {
        this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.";
      }
  }
  save(a) {
    if (this.writable)
      try {
        if (!this.storage) throw new Error("Ei tallennusta");
        const o = JSON.stringify(fp(this.data, a));
        return this.storage.setItem(xo, o), this.saved = o, this.warning = "", o;
      } catch {
        this.warning = "Selaintallennus ei onnistu. Tämän käynnin tulokset säilyvät vain sivun aukiolon ajan. Voit ladata varmuuskopion.";
      }
  }
  edit(a) {
    const o = (d, c) => {
      this.refresh(d);
      const f = a() === !1 ? void 0 : this.save(c);
      return this.listeners.forEach((p) => p()), f;
    };
    if (!this.storage || !this.locks && typeof window > "u") {
      o(this.current());
      return;
    }
    return pp(xo, () => this.current(), o, this.locks).catch(() => {
      this.warning = "Selaintallennusta ei voitu vahvistaa. Tarkista harjoitustulokset ennen sivulta poistumista.", this.listeners.forEach((d) => d());
    });
  }
  settings(a, o = this.data.settings) {
    const d = Object.keys(a).filter((f) => JSON.stringify(a[f]) !== JSON.stringify(o[f])), c = Object.fromEntries(d.map((f) => [f, a[f]]));
    return this.edit(() => {
      this.data.settings = ns({ ...this.data.settings, ...c });
    });
  }
  dismissNotice() {
    return this.edit(() => {
      delete this.data.notice;
    });
  }
  record(a, o) {
    return this.edit(() => {
      if (a.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((m) => m.id === a.id)) return !1;
      const d = Af(a), c = this.data.stats[d] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, f = Number(a.first), p = {
        attempts: c.attempts + 1,
        correct: c.correct + f,
        errors: c.errors + a.errors,
        totalMs: c.totalMs + a.ms,
        lastSeen: a.at,
        ema: c.attempts ? is(c) + $d * (f - is(c)) : f,
        emaMs: c.attempts ? rs(c) + $d * (a.ms - rs(c)) : a.ms
      };
      Object.defineProperty(this.data.stats, d, { value: p, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, a].slice(-500), this.putSession(o?.(this.data.replacedAt));
    });
  }
  putSession(a) {
    return a ? (this.data.sessions = [...this.data.sessions.filter((o) => o.id !== a.id), a].slice(-200), !0) : !1;
  }
  session(a) {
    return this.edit(() => this.putSession(typeof a == "function" ? a(this.data.replacedAt) : a));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(a) {
    if (!a.trim()) throw new Error("Tyhjä tiedosto");
    const o = Rd(a);
    return this.edit(() => {
      this.data = { ...o, replacedAt: Date.now() }, this.writable = !0, this.warning = "";
    });
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    return this.edit(() => {
      this.data = { ...Po(), settings: this.data.settings, replacedAt: Date.now() }, this.writable = !0;
    });
  }
}
const Sp = 4e3, Id = 12, wp = 1500;
function Np(r, a) {
  const o = r.left + r.stickyLeft, d = r.right;
  let c = 0;
  if (a.left < o ? c = a.left - o - Id : a.right > d && (c = a.right - d + Id), c === 0) return null;
  const f = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(f - r.scrollLeft) < 1 ? null : f;
}
function Ep(r, a) {
  return a.right <= r.left + r.stickyLeft || a.left >= r.right;
}
function Pf(r, a, o, { stickySelector: d, enabled: c = !0, playback: f } = {}) {
  const p = _.useRef(0), m = _.useRef(!1), S = _.useRef(""), M = _.useRef(0), v = _.useRef(f);
  _.useEffect(() => {
    const g = r.current;
    if (!g || !c) return;
    const C = () => {
      p.current = Date.now() + Sp;
    }, P = () => {
      m.current = !0, C();
    }, A = () => {
      m.current && (m.current = !1, C());
    }, x = (w) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(w.key) && C();
    };
    return g.addEventListener("pointerdown", P, { passive: !0 }), g.addEventListener("touchstart", P, { passive: !0 }), g.addEventListener("wheel", C, { passive: !0 }), g.addEventListener("keydown", x), window.addEventListener("pointerup", A, { passive: !0 }), window.addEventListener("pointercancel", A, { passive: !0 }), window.addEventListener("touchend", A, { passive: !0 }), window.addEventListener("touchcancel", A, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", P), g.removeEventListener("touchstart", P), g.removeEventListener("wheel", C), g.removeEventListener("keydown", x), window.removeEventListener("pointerup", A), window.removeEventListener("pointercancel", A), window.removeEventListener("touchend", A), window.removeEventListener("touchcancel", A);
    };
  }, [r, c]), _.useLayoutEffect(() => {
    const g = f !== void 0 && !!f && f !== v.current;
    v.current = f, g && !m.current && (p.current = 0);
  }, [f]), _.useLayoutEffect(() => {
    f === void 0 && S.current === "" && o !== "" && Date.now() - M.current > wp && !m.current && (p.current = 0), S.current !== "" && o === "" && (M.current = Date.now()), S.current = o;
    const g = r.current;
    if (!g || !c || !o || m.current || Date.now() < p.current) return;
    const C = g.querySelector(a);
    if (!C) return;
    const P = g.getBoundingClientRect(), A = C.getBoundingClientRect(), x = d ? g.querySelector(d) : null, w = x && getComputedStyle(x).position === "sticky" ? x.getBoundingClientRect().width : 0, V = {
      left: P.left,
      right: P.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: w
    }, T = Np(V, A);
    if (T === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Ep(V, A);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: T, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = T;
  }, [r, a, o, d, c, f]);
}
const Cp = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), Tp = ["e", "B", "G", "D", "A", "E"];
function Lf({ string: r }) {
  return /* @__PURE__ */ s.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ s.jsx("strong", { children: Tp[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ s.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ s.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Rf = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Mp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Of({ min: r, max: a }) {
  return /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { children: [
    /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: a - r + 1 }, (o, d) => {
      const c = r + d;
      return /* @__PURE__ */ s.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ s.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Cp.has(c) ? /* @__PURE__ */ s.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function ui({ area: r, marks: a = [], mutedStrings: o = [], disabled: d = !1, onAnswer: c, caption: f = "Otelauta", follow: p = "hints", playback: m }) {
  const S = { "--cols": r.max - r.min + 1 }, { strings: M, min: v, max: g } = r, [C, P] = _.useState({ string: Math.min(...M), fret: v }), A = _.useRef(null), x = new Map(a.map((z) => [Ue(z), z])), w = a.map((z) => `${Ue(z)}${z.kind}`).join(",");
  _.useEffect(() => {
    if (p !== "hints") return;
    const z = A.current, F = z?.querySelector(".target, .anchor");
    z && F && (z.scrollLeft += F.getBoundingClientRect().left - z.getBoundingClientRect().left - z.clientWidth / 2 + F.clientWidth / 2);
  }, [w, p]), _.useEffect(() => {
    p === "playing" && A.current && (A.current.scrollLeft = 0);
  }, [p, v, g]);
  const V = a.find((z) => z.kind === "playing");
  Pf(A, ".playing", V ? Ue(V) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: m });
  const [T, U] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const z = A.current;
    if (!z) return;
    const F = () => {
      const $ = z.scrollLeft > 2, re = z.scrollLeft + z.clientWidth < z.scrollWidth - 2;
      U((ee) => ee.left === $ && ee.right === re ? ee : { left: $, right: re });
    };
    F(), z.addEventListener("scroll", F, { passive: !0 });
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(F);
    return O?.observe(z), () => {
      z.removeEventListener("scroll", F), O?.disconnect();
    };
  }, [w, v, g]);
  const B = M.includes(C.string) && C.fret >= v && C.fret <= g ? C : { string: Math.min(...M), fret: v };
  return /* @__PURE__ */ s.jsxs("div", { className: "fret-wrap" + (T.left ? " more-left" : "") + (T.right ? " more-right" : ""), children: [
    (T.left || T.right) && /* @__PURE__ */ s.jsxs("p", { className: "fret-scroll-hint", children: [
      T.left && /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      T.left && T.right ? "molemmilla puolilla" : T.right ? "oikealla" : "vasemmalla",
      T.right && /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ s.jsx("div", { ref: A, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ s.jsxs("table", { className: "practice-board", style: S, children: [
      /* @__PURE__ */ s.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ s.jsx(Of, { min: v, max: g }),
      /* @__PURE__ */ s.jsx("tbody", { children: De.OPEN_PITCHES.map((z, F) => /* @__PURE__ */ s.jsxs("tr", { className: M.includes(F) ? "" : "unused", style: Rf(F), children: [
        /* @__PURE__ */ s.jsxs("th", { scope: "row", "aria-label": `${F + 1}. kieli: ${Xt[F]}${o.includes(F) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ s.jsx(Lf, { string: F }),
          o.includes(F) && /* @__PURE__ */ s.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        cr([F], v, g).map((O) => {
          const $ = x.get(Ue(O)), re = `${Xt[F]}-kieli, ${Mi(O.fret)}`;
          return /* @__PURE__ */ s.jsx("td", { className: `${O.fret === 0 ? "open-fret " : ""}${$ ? $.kind === "answer" ? "target" : $.kind : ""}`, children: /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "data-string": F,
              "data-fret": O.fret,
              tabIndex: B.string === F && B.fret === O.fret ? 0 : -1,
              onFocus: () => P(O),
              onKeyDown: (ee) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) return;
                ee.preventDefault();
                const xe = [...M].sort((H, ue) => H - ue), Ee = xe.indexOf(F), J = ee.key === "ArrowUp" ? xe[Math.max(0, Ee - 1)] : ee.key === "ArrowDown" ? xe[Math.min(xe.length - 1, Ee + 1)] : F, ce = ee.key === "Home" ? v : ee.key === "End" ? g : Math.max(v, Math.min(g, O.fret + (ee.key === "ArrowRight" ? 1 : ee.key === "ArrowLeft" ? -1 : 0)));
                ee.currentTarget.closest("table")?.querySelector(`button[data-string="${J}"][data-fret="${ce}"]`)?.focus();
              },
              disabled: d || !M.includes(F),
              "aria-label": re + ($ ? `, ${Mp[$.kind]}${$.label ? " " + $.label : ""}` : ""),
              onClick: () => c?.(O),
              children: $ ? /* @__PURE__ */ s.jsx("span", { className: "dot", children: $.label || "●" }) : null
            }
          ) }, O.fret);
        })
      ] }, F)) })
    ] }) })
  ] });
}
function _p({ area: r, stats: a, input: o, check: d, flats: c }) {
  const { strings: f, min: p, max: m } = r, S = `${o}:${d}:solo:notes:`;
  return /* @__PURE__ */ s.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ s.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - p + 1 }, children: [
    /* @__PURE__ */ s.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ s.jsx(Of, { min: p, max: m }),
    /* @__PURE__ */ s.jsx("tbody", { children: De.OPEN_PITCHES.map((M, v) => /* @__PURE__ */ s.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: Rf(v), children: [
      /* @__PURE__ */ s.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${Xt[v]}`, children: /* @__PURE__ */ s.jsx(Lf, { string: v }) }),
      cr([v], p, m).map((g) => {
        const C = Object.hasOwn(a, S + Ue(g)) ? a[S + Ue(g)] : void 0, P = Jo(C), A = P === null ? "unseen" : C.attempts < 3 ? "few" : P >= 0.8 ? "strong" : P >= 0.5 ? "growing" : "weak", x = `${Xt[v]}-kieli, ${Mi(g.fret)}, ${Pe(g.midi, c)}`, w = C ? `${Math.round(P * 100)} %, ${C.correct}/${C.attempts} heti oikein, viime aikoina ${Math.round(is(C) * 100)} % ja ${(rs(C) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ s.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${A}`, title: `${x}: ${w}`, children: [
          /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: P === null ? "·" : C.attempts < 3 ? "?" : Math.round(P * 100) }),
          /* @__PURE__ */ s.jsxs("span", { className: "sr-only", children: [
            x,
            ": ",
            w
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const bp = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Pa = (r) => r.mode === "scale" ? De.scaleNotes(De.SCALES[r.scale]) : Ti[r.mode === "caged" ? "maj" : r.chord].tones, $f = (r) => De.fingeringBoxes(r.root, De.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function bi(r) {
  if (r.mode === "caged") {
    const a = Nf(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...a), max: Math.max(...a), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const a = $f(r);
    return { strings: r.strings, min: a.start, max: a.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function Ap(r) {
  const a = bi(r);
  return a.fixed ? { ...a, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, a.min - 1), max: Math.min(24, a.max + 1) } : a;
}
function as(r) {
  const a = bi(r), o = cr(a.strings, a.min, a.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((f) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ve(f.midi)));
  if (r.mode === "caged") {
    const f = new Set(Nf(r.root, r.shape).map(Ue));
    return o.filter((p) => f.has(Ue(p)));
  }
  if (r.mode === "interval") return o;
  const d = o.filter((f) => Pa(r).some(([p]) => Ve(f.midi - r.root) === p));
  if (r.mode !== "scale" || !r.box) return d;
  const c = $f(r);
  return d.filter((f) => {
    const p = c.strings[f.string];
    return p.length > 0 && f.fret >= p[0] && f.fret <= p.at(-1);
  });
}
function Ff(r, a) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((d) => r.intervals.map((c) => ({
    iv: c,
    direction: d,
    pairs: a.flatMap((f) => a.filter((p) => p.midi === f.midi + (d === "down" ? -c : c)).map((p) => ({ reference: f, target: p })))
  }))).filter((d) => d.pairs.length);
}
function Pp(r) {
  const a = Pa(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? a : a.filter(([, o]) => o.endsWith(r.chordTone));
}
function Lo(r) {
  const a = as(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!a.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const d = Pp(r).filter(([c]) => !a.some((f) => Ve(f.midi - r.root) === c));
  return d.length ? `Valitulta alueelta puuttuu soinnun ${d.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !Ff(r, a).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : In(r) && new Set(a.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Lp(r, a) {
  const o = [...new Map([...a].sort((d, c) => d.midi - c.midi || d.string - c.string).map((d) => [d.midi, d])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function If(r) {
  return In(r) ? new Set(as(r).map((a) => a.midi)).size : r.rounds;
}
function Rp(r, a) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? a <= 3 ? 2 : a <= 6 ? 1 : 0 : 0;
}
function tr(r, a, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const d = a.reduce((p, m) => p + m, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(d > 0)) return r[Math.floor(c * r.length)];
  let f = c * d;
  for (let p = 0; p < r.length; p++)
    if (f -= a[p], f < 0) return r[p];
  return r.at(-1);
}
const Dd = (r, a) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${a}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${a}:${r.activity}` : `scale:${r.root}:${r.scale}:${a}:${r.activity}`;
function Ci(r, a) {
  const o = r.filter((d) => !a(d));
  return o.length ? o : r;
}
function Op(r, a, o = {}, d, c = Math.random) {
  const f = Lo(r);
  if (f) throw new Error(f);
  const p = _f(r), m = _i(r), S = p === "pitch", M = (O) => r.weak ? xp(o[Af({ input: m, check: p, hint: !1, item: O })]) : 1, v = (O) => tr(O, O.map(() => 1), c), g = as(r), C = { check: p, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const O = Ci(g, (ee) => !!d && Ue(ee) === Ue(d.position)), $ = tr(O, O.map((ee) => M(`notes:${Ue(ee)}`)), c), re = Pe($.midi, r.flats, S);
    return {
      ...C,
      position: $,
      midi: $.midi,
      name: re,
      item: `notes:${Ue($)}`,
      prompt: `Etsi ${re} ${Yo[$.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const O = (xe) => `ear-note:${Ve(xe.midi)}${r.reference ? ":ref" : ""}`, $ = Ci(g, (xe) => !!d && Ve(xe.midi) === Ve(d.midi)), re = tr($, $.map((xe) => M(O(xe))), c), ee = r.reference ? 57 + 12 * Math.round((re.midi - 57) / 12) : void 0;
    return {
      ...C,
      position: re,
      midi: re.midi,
      name: Pe(re.midi, r.flats),
      item: O(re),
      choices: "note",
      reference: ee,
      sound: ee === void 0 ? [re.midi] : [ee, re.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const O = Ci(g, (re) => !!d && re.midi === d.midi), $ = tr(O, O.map((re) => M(`repeat:${re.midi}`)), c);
    return {
      ...C,
      position: $,
      midi: $.midi,
      name: Pe($.midi, r.flats, !0),
      item: `repeat:${$.midi}`,
      sound: [$.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const O = Ci(Ff(r, g), (ee) => d?.interval === ee.iv && d?.direction === ee.direction), $ = tr(O, O.map((ee) => M(`interval:${ee.iv}:${ee.direction}`)), c), re = v(Ci($.pairs, (ee) => d?.reference === ee.reference.midi));
    return {
      ...C,
      position: re.target,
      midi: re.target.midi,
      name: Pe(re.target.midi, r.flats, !0),
      item: `interval:${$.iv}:${$.direction}`,
      interval: $.iv,
      direction: $.direction,
      reference: re.reference.midi,
      sound: [re.reference.midi, re.target.midi],
      prompt: `Kuulet ${$.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Pe(re.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const P = Pa(r);
  let A, x = 0;
  if (In(r)) {
    const O = Lp(r, g);
    x = O.length, A = O[a % O.length];
  } else {
    const O = P.filter(([ee]) => g.some((xe) => Ve(xe.midi - r.root) === ee)), $ = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [P[a % P.length]] : P.filter(([, ee]) => ee.endsWith(r.chordTone)) : Ci(O, ([ee]) => d?.interval === ee), [re] = tr($, $.map(([ee]) => M(Dd(r, ee))), c);
    A = v(Ci(g.filter((ee) => Ve(ee.midi - r.root) === re), (ee) => !!d && Ue(ee) === Ue(d.position)));
  }
  const w = Ve(A.midi - r.root), V = P.find(([O]) => O === w)[1], T = qr(r.root, w, V), U = S ? T + op(A.midi, T) : T, B = r.mode === "scale" ? `${oi(r.root)}-${De.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${oi(r.root)}-duurisointu, ${r.shape}-muoto` : wf(r.root, r.chord), z = r.mode !== "caged" && r.activity === "degree", F = z ? `${B}: mikä aste on ${T}?` : x ? `${B} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${a % x + 1}/${x}: ${V}. aste (${U}).` : `${B}: etsi ${V}. aste${S ? ` (${U})` : ""}.`;
  return {
    ...C,
    position: A,
    midi: A.midi,
    name: U,
    item: Dd(r, w),
    prompt: F,
    degree: V,
    interval: w,
    choices: z ? "degree" : "position"
  };
}
function Ro(r, a, o) {
  return Number.isInteger(a) && (o === "class" ? Ve(r) === Ve(a) : r === a);
}
function Df(r, a, o) {
  return Ro(a.midi, o.midi, a.check) ? r.mode === "notes" ? o.string === a.position.string : bp(r) ? as(r).some((d) => Ue(d) === Ue(o)) : !0 : !1;
}
function $p(r, a) {
  const o = bi(r);
  return cr(o.strings, o.min, o.max).filter((d) => Df(r, a, d));
}
const Mt = (r, a, o) => ({ ...r, label: a, kind: o }), Fp = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function Ip(r, a, o) {
  if (o <= 0) return { marks: [], text: "" };
  const d = o >= 2, c = bi(r), f = cr(c.strings, c.min, c.max), p = $p(r, a);
  if (r.mode === "notes") {
    if (d) return { marks: p.map((V) => Mt(V, a.name, "answer")), text: `${a.name} on ${Sf[a.position.string]}: ${Mi(a.position.fret)}.` };
    const x = f.find((V) => V.string === a.position.string), w = Pe(x.midi, r.flats);
    return {
      marks: [Mt(x, w, "anchor")],
      text: `Apupiste: ${up[x.string]} ${x.fret === 0 ? "vapaa sävel" : x.fret + ". nauhan sävel"} on ${w}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return d ? { marks: [Mt(a.position, a.name, "answer")], text: `Sävel on ${a.name}.` } : { marks: [Mt(a.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${Xt[a.position.string]}-kieli, ${Mi(a.position.fret)}.` };
  if (r.mode === "repeat")
    return d ? { marks: p.map((x) => Mt(x, Pe(x.midi, r.flats, a.check === "pitch"), "answer")), text: `Sävel on ${a.name}.` } : { marks: [], text: `Sävel löytyy ${Yo[a.position.string]}.` };
  if (r.mode === "interval") {
    const x = Pe(a.reference, r.flats, !0), w = f.filter((V) => V.midi === a.reference).map((V) => Mt(V, x, "anchor"));
    return d ? {
      marks: [...w, ...p.map((V) => Mt(V, Pe(V.midi, r.flats, !0), "answer"))],
      text: `${Fp(es[a.interval])} ${a.direction === "up" ? "ylöspäin" : "alaspäin"}: ${x} → ${a.name}.`
    } : { marks: w, text: `Alkusävel ${x} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${a.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = as(r), S = Pa(r), M = (x) => S.find(([w]) => w === Ve(x.midi - r.root))?.[1] ?? "", v = qr(r.root, a.interval, a.degree), g = m.filter((x) => Ve(x.midi - r.root) === 0), C = (x) => p.some((w) => Ue(w) === Ue(x)), P = `${a.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return d ? { marks: m.map((x) => Mt(x, M(x), C(x) ? "answer" : "shape")), text: P } : { marks: m.map((x) => Mt(x, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${a.degree}. aste?` };
  const A = r.mode === "scale" ? "asteikon" : "soinnun";
  if (a.choices === "degree") {
    const x = m.filter((w) => Ve(w.midi) === Ve(a.midi));
    return d ? { marks: [...(a.interval === 0 ? [] : g).map((w) => Mt(w, "1", "anchor")), ...x.map((w) => Mt(w, a.degree, "answer"))], text: `${v} on ${a.degree}. aste.` } : a.interval === 0 ? { marks: x.map((w) => Mt(w, v, "shape")), text: `Katso ${A} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((w) => Mt(w, "1", "anchor")), ...x.map((w) => Mt(w, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return d ? { marks: [...g.filter((x) => !C(x)).map((x) => Mt(x, "1", "anchor")), ...p.map((x) => Mt(x, a.degree, "answer"))], text: P } : a.interval === 0 ? { marks: [], text: `1. aste on ${A} perussävel ${oi(r.root)}.` } : { marks: g.map((x) => Mt(x, "1", "anchor")), text: `Apupiste: perussävelet (1). ${a.degree}. aste on ${a.interval} puoliaskelta perussävelen yläpuolella.` };
}
class Dp {
  constructor(a, o, d, c = () => performance.now(), f = Math.random) {
    this.settings = a, this.stats = o, this.record = d, this.now = c, this.random = f, this.total = If(a);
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
      this.question = Op(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Rp(this.settings, this.index), this.started = this.now(), this.phase = "active";
    }
  }
  pause() {
    ["active", "feedback"].includes(this.phase) && (this.prior = this.phase, this.pausedAt = this.now(), this.phase = "paused");
  }
  resume() {
    this.phase === "paused" && (this.started += this.now() - this.pausedAt, this.phase = this.prior);
  }
  /** Vihjeen käyttö jää voimaan, vaikka vihje piilotettaisiin näkyvistä. */
  useHint(a) {
    this.phase === "active" && (this.hintLevel = Math.max(this.hintLevel, Math.min(2, Math.round(a))));
  }
  /** heldMs: kuinka kauan mikrofonin sävel oli soinut ennen hyväksymistä. Se ei kuulu vastausaikaan. */
  answer(a, o, d, c = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const f = this.question;
    if (!(o === "degree" ? a === f.interval : o === "note" ? Ro(f.midi, a, "class") : o === "board" ? !!d && Df(this.settings, f, d) : Ro(f.midi, a, f.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? d : void 0, S = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${Ue(m)}` : f.item,
      mode: this.settings.mode,
      input: o,
      check: f.check,
      expected: f.midi,
      played: a,
      first: this.errors === 0,
      errors: this.errors,
      ms: Math.max(0, this.now() - this.started - Math.max(0, c)),
      hint: this.hintLevel > 0,
      hintLevel: this.hintLevel,
      mismatches: this.mismatches,
      at: Date.now()
    };
    return m ? S.position = Ue(m) : this.settings.mode === "notes" && (S.position = Ue(f.position)), this.results.push(S), this.record(S), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function Oo(r) {
  const a = r.filter((o) => !o.hint);
  return {
    count: r.length,
    first: r.filter((o) => o.first).length,
    solo: a.length,
    soloFirst: a.filter((o) => o.first).length,
    guided: r.length - a.length,
    ms: r.reduce((o, d) => o + d.ms, 0)
  };
}
const $o = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], rr = (r) => $o.find(([a]) => a === r)?.[1] ?? r;
function Ft({ label: r, children: a }) {
  const o = _.useId();
  return /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ s.jsx("label", { htmlFor: o, children: r }),
    _.cloneElement(a, { id: o })
  ] });
}
function zd({ legend: r, name: a, value: o, options: d, onChange: c, disabled: f }) {
  return /* @__PURE__ */ s.jsxs("fieldset", { className: "choice", disabled: f, children: [
    /* @__PURE__ */ s.jsx("legend", { children: r }),
    /* @__PURE__ */ s.jsx("div", { className: "choice-row", children: d.map((p) => /* @__PURE__ */ s.jsxs("label", { className: p.value === o ? "selected" : "", children: [
      /* @__PURE__ */ s.jsx("input", { type: "radio", name: a, value: p.value, checked: p.value === o, onChange: () => c(p.value) }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx("strong", { children: p.title }),
        /* @__PURE__ */ s.jsx("small", { children: p.summary })
      ] })
    ] }, p.value)) })
  ] });
}
function Vd(r) {
  const a = bi(r), o = If(r), d = _i(r), c = d === "mic" ? "soita kitaralla" : d === "board" ? "vastaa otelaudalta" : d === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = a.fixed === "shape" ? `${r.shape}-muoto, nauhat ${a.min}–${a.max}` : a.fixed === "box" ? `boksi ${r.box}, nauhat ${a.min}–${a.max}` : `nauhat ${a.min}–${a.max}`, p = a.strings.length === 6 ? "" : ` · kielet ${a.strings.map((m) => m + 1).join(", ")}`;
  return `${Aa[r.hints].title} · ${c} · ${In(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${p}`;
}
function Bd({ s: r, change: a, locked: o, problem: d }) {
  const c = _.useId(), f = (v, g) => a({ ...r, [v]: g }), p = bi(r), m = _i(r) === "note" || _i(r) === "degree", S = ["scale", "chord", "caged"].includes(r.mode), M = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ s.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ s.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ s.jsx(Ft, { label: "Harjoitus", children: /* @__PURE__ */ s.jsx("select", { value: r.mode, onChange: (v) => f("mode", v.target.value), children: $o.map(([v, g]) => /* @__PURE__ */ s.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ s.jsx("p", { className: "mode-note", children: $o.find(([v]) => v === r.mode)[2] })
    ] }),
    S && /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ s.jsx(Ft, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ s.jsx("select", { value: r.root, onChange: (v) => f("root", Number(v.target.value)), children: De.CHROM.map((v, g) => /* @__PURE__ */ s.jsx("option", { value: g, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx(Ft, { label: "Asteikko", children: /* @__PURE__ */ s.jsx("select", { value: r.scale, onChange: (v) => f("scale", v.target.value), children: Object.entries(De.SCALES).map(([v, g]) => /* @__PURE__ */ s.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ s.jsx(Ft, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ s.jsxs("select", { value: r.box, onChange: (v) => f("box", Number(v.target.value)), children: [
          /* @__PURE__ */ s.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ s.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ s.jsx(Ft, { label: "Sävelten järjestys", children: /* @__PURE__ */ s.jsxs("select", { value: r.order, onChange: (v) => f("order", v.target.value), children: [
          /* @__PURE__ */ s.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ s.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ s.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx(Ft, { label: "Sointutyyppi", children: /* @__PURE__ */ s.jsx("select", { value: r.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(Ti).map(([v, g]) => /* @__PURE__ */ s.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ s.jsx(Ft, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ s.jsxs("select", { value: r.chordTone, onChange: (v) => f("chordTone", v.target.value), children: [
          /* @__PURE__ */ s.jsxs("option", { value: "build", children: [
            "Rakenna: 1 → 3 → 5",
            r.chord === "dom7" ? " → ♭7" : ""
          ] }),
          /* @__PURE__ */ s.jsx("option", { value: "random", children: "Satunnainen sointusävel" }),
          /* @__PURE__ */ s.jsx("option", { value: "1", children: "Perussävel · 1" }),
          /* @__PURE__ */ s.jsxs("option", { value: "3", children: [
            "Terssi · ",
            r.chord === "min" ? "♭3" : "3"
          ] }),
          /* @__PURE__ */ s.jsx("option", { value: "5", children: "Kvintti · 5" }),
          r.chord === "dom7" && /* @__PURE__ */ s.jsx("option", { value: "7", children: "Septimi · ♭7" })
        ] }) })
      ] }),
      r.mode === "caged" ? /* @__PURE__ */ s.jsx(Ft, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ s.jsx("select", { value: r.shape, onChange: (v) => f("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ s.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ s.jsx(Ft, { label: "Tehtävä", children: /* @__PURE__ */ s.jsxs("select", { value: r.activity, onChange: (v) => f("activity", v.target.value), children: [
        /* @__PURE__ */ s.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ s.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ s.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ s.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ s.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ s.jsxs("label", { children: [
        /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => f("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((C) => C !== v)) }),
        es[v]
      ] }, v)) }),
      /* @__PURE__ */ s.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ s.jsx(Ft, { label: "Intervallin suunta", children: /* @__PURE__ */ s.jsxs("select", { value: r.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ s.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ s.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ s.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ s.jsx(
      zd,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Aa[v] }))
      }
    ),
    m ? /* @__PURE__ */ s.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ s.jsx(zd, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => f("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ s.jsx(Ft, { label: "Kierroksen pituus", children: /* @__PURE__ */ s.jsxs("select", { value: r.rounds, disabled: In(r), onChange: (v) => f("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ s.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ s.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ s.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ s.jsx(Ft, { label: "Vastausten tarkistus", children: /* @__PURE__ */ s.jsxs("select", { value: In(r) ? "pitch" : r.check, disabled: In(r), onChange: (v) => f("check", v.target.value), children: [
          /* @__PURE__ */ s.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ s.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ s.jsx(Ft, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ s.jsxs("select", { value: String(r.flats), onChange: (v) => f("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ s.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ s.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      In(r) && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      p.fixed ? /* @__PURE__ */ s.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        p.fixed === "shape" ? `${r.shape}-muoto` : `Boksi ${r.box}`,
        " määrää harjoitusalueen: nauhat ",
        p.min,
        "–",
        p.max,
        "."
      ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ s.jsxs("button", { type: "button", "aria-pressed": r.min === 0 && r.max === v, onClick: () => a({ ...r, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ s.jsx(Ft, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ s.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => f("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ s.jsx(Ft, { label: "Viimeinen nauha", children: /* @__PURE__ */ s.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => f("max", Number(v.target.value)) }) })
        ] })
      ] }),
      p.fixed !== "shape" && /* @__PURE__ */ s.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ s.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ s.jsx("div", { className: "check-row", children: Xt.map((v, g) => /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (C) => f("strings", C.target.checked ? [...r.strings, g] : r.strings.filter((P) => P !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "check-row", children: [
        M && /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.accidentals, onChange: (v) => f("accidentals", v.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        r.mode === "ear-note" && /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.reference, onChange: (v) => f("reference", v.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.weak, onChange: (v) => f("weak", v.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.advance, onChange: (v) => f("advance", v.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    d && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: d })
  ] });
}
const Kd = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function zp(r) {
  return r && Object.hasOwn(Kd, r) ? Kd[r] : null;
}
const Vp = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function Bp({ onSelect: r }) {
  return /* @__PURE__ */ s.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ s.jsx("div", { className: "learning-grid", children: Vp.map((a) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(a.id), children: [
      /* @__PURE__ */ s.jsx("span", { className: "learning-number", "aria-hidden": "true", children: a.number }),
      /* @__PURE__ */ s.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ s.jsx("strong", { children: a.title }),
        /* @__PURE__ */ s.jsx("span", { children: a.description }),
        /* @__PURE__ */ s.jsx("small", { children: a.example })
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, a.id)) })
  ] });
}
function Kp({ onBack: r, onNotes: a }) {
  return /* @__PURE__ */ s.jsxs("section", { className: "learning-home ear-exercise-menu", "aria-labelledby": "ear-exercise-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ s.jsx("h2", { id: "ear-exercise-title", children: "Sävelkorva ja otelauta" }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Valitse harjoitus. Voit aloittaa sävelten paikoista tai opetella kuuntelemalla." }),
    /* @__PURE__ */ s.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "learning-card", onClick: a, children: [
        /* @__PURE__ */ s.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ s.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Sävelten etsintä" }),
          /* @__PURE__ */ s.jsx("span", { children: "Etsi seitsemän eri sävelen sijainnit kitaran otelaudalta. Aloita C-sävelestä." }),
          /* @__PURE__ */ s.jsx("small", { children: "Avaa harjoitus" })
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ s.jsxs("a", { className: "learning-card", href: "riffikaiku.html", children: [
        /* @__PURE__ */ s.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "02" }),
        /* @__PURE__ */ s.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Riffikaiku (beta)" }),
          /* @__PURE__ */ s.jsx("span", { children: "Kuuntele lyhyt kitarariffi ja toista se virtuaalikitaralla tai oikealla kitaralla." }),
          /* @__PURE__ */ s.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ s.jsxs("a", { className: "learning-card", href: "pelit/ensikeikka/", children: [
        /* @__PURE__ */ s.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "03" }),
        /* @__PURE__ */ s.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Ensikeikka (beta)" }),
          /* @__PURE__ */ s.jsx("span", { children: "Kuuntele kappaleita ja löydä melodian kotisävel viiden kappaleen ensikeikassa." }),
          /* @__PURE__ */ s.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const Up = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Fo = 100, zf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function Xo(r) {
  if (r === null || r.trim() === "") return Fo;
  const a = Number(r);
  return Number.isFinite(a) ? Math.round(Math.min(100, Math.max(0, a))) : Fo;
}
function Hp() {
  try {
    return Xo(localStorage.getItem(zf));
  } catch {
    return Fo;
  }
}
function Gp(r) {
  try {
    localStorage.setItem(zf, String(Xo(String(r))));
  } catch {
  }
}
function Ud(r, a, o = !0) {
  return o ? Up[r] * Xo(String(a)) / 100 : 0;
}
function Vf(r = () => new Audio()) {
  try {
    const a = r();
    return a.volume = 0.5, Math.abs(a.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Wp = 0.12, Qp = 2e3, Yp = 3;
function Jp(r, a = !1) {
  return a ? !0 : r.atLoopBoundary || r.drift <= Wp || r.seeking || r.readyState < Yp ? !1 : r.msSinceLastFix >= Qp;
}
const Xp = 1.5, Zp = 0.4, qp = 0.5;
let Io = null, ev = null;
function tv(r) {
  return Io !== null ? Io : (ev ??= Vf()) ? 0 : Zp;
}
class Bf {
  constructor(a = tv()) {
    this.latency = a;
  }
  latency;
  lastFix = /* @__PURE__ */ new WeakMap();
  /** Palauttaa true, jos raita kelattiin. force = toiston alku, käyttäjän kelaus tai raidan päälle kytkentä. */
  align(a, o, d = !1, c = performance.now()) {
    if (o.readyState < 1 || a.readyState < 1 || !d && (o.paused || a.paused)) return !1;
    const f = o.currentTime - a.currentTime, p = Math.abs(f), m = a.loop && Number.isFinite(a.duration) && Math.abs(p - a.duration) < 0.35, S = this.lastFix.get(o);
    if (!Jp({
      drift: p,
      atLoopBoundary: m,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: S === void 0 ? 1 / 0 : c - S
    }, d)) return !1;
    const M = !a.paused;
    !d && M && S !== void 0 && (this.latency = Math.min(Xp, Math.max(0, this.latency - qp * f)), Io = this.latency);
    let v = a.currentTime + (M ? this.latency : 0);
    Number.isFinite(o.duration) && (v = Math.min(v, Math.max(0, o.duration - 0.05)));
    try {
      o.currentTime = v;
    } catch {
      return !1;
    }
    return M ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function nv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function iv(r = nv(), a = () => Vf()) {
  return r ? "webaudio" : a() ? "element" : "webaudio";
}
function rv(r = globalThis.navigator) {
  const a = r?.audioSession;
  a && a.type !== "playback" && (a.type = "playback");
}
const sv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class av {
  constructor(a = sv, o = globalThis.navigator) {
    this.create = a, this.nav = o;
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
        rv(this.nav);
      } catch (a) {
        this.lastError = "Ääni-istunnon asetus epäonnistui: " + String(a);
      }
      return (!this.context || this.context.state === "closed") && (this.context = this.create(), this.gains = /* @__PURE__ */ new WeakMap()), this.context.state !== "running" && this.context.resume().catch((a) => {
        this.lastError = "Web Audio ei käynnistynyt: " + String(a);
      }), !0;
    } catch (a) {
      return this.lastError = "Web Audio ei ole käytettävissä: " + String(a), !1;
    }
  }
  /** Kytkee elementin yhden kerran: elementin oma ääni kulkee sen jälkeen vain GainNoden kautta. */
  route(a) {
    if (this.gains.has(a)) return !0;
    if (!this.context) return !1;
    try {
      const o = this.context.createMediaElementSource(a), d = this.context.createGain();
      return o.connect(d), d.connect(this.context.destination), this.gains.set(a, d), !0;
    } catch (o) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(o), !1;
    }
  }
  routed(a) {
    return !!a && this.gains.has(a);
  }
  setLevel(a, o) {
    const d = this.gains.get(a);
    d && (d.gain.value = o);
  }
  /** Raidan nykyinen GainNode-taso tai null, jos raitaa ei ole kytketty. */
  level(a) {
    const o = a ? this.gains.get(a) : void 0;
    return o ? o.gain.value : null;
  }
  close() {
    const a = this.context;
    this.context = null, this.gains = /* @__PURE__ */ new WeakMap(), a?.close().catch(() => {
    });
  }
}
const lv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", ov = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function Hd(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const a = Math.floor(r);
  return String(Math.floor(a / 60)) + ":" + String(a % 60).padStart(2, "0");
}
function Kf() {
  const r = _.useRef(null), a = _.useRef(null), [o, d] = _.useState(!1), [c, f] = _.useState(!1), [p, m] = _.useState(!1), [S, M] = _.useState(0), [v, g] = _.useState(0), [C, P] = _.useState(""), A = _.useRef(new Bf());
  function x(B = !1) {
    const z = r.current, F = a.current;
    !z || !F || !Number.isFinite(z.currentTime) || A.current.align(z, F, B);
  }
  function w() {
    r.current?.pause(), a.current?.pause(), d(!1);
  }
  async function V() {
    const B = r.current, z = a.current;
    if (!(!B || !z)) {
      if (o) {
        w();
        return;
      }
      P(""), z.muted = !c, z.volume = 0.55, B.volume = 0.75, x(!0);
      try {
        await Promise.all(c ? [B.play(), z.play()] : [B.play()]), x(), d(!0);
      } catch {
        w(), P("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function T(B) {
    const z = r.current, F = a.current;
    if (!(!z || !F || !Number.isFinite(B))) {
      z.currentTime = B;
      try {
        F.currentTime = B;
      } catch {
      }
      M(B);
    }
  }
  function U(B) {
    const z = r.current, F = a.current;
    if (f(B), !!F) {
      if (F.muted = !B, !B) {
        F.pause();
        return;
      }
      !z || !o || (x(!0), F.play().catch(() => P("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return _.useEffect(() => {
    const B = () => {
      document.hidden && (r.current?.pause(), a.current?.pause(), d(!1));
    };
    return document.addEventListener("visibilitychange", B), () => {
      document.removeEventListener("visibilitychange", B), r.current?.pause(), a.current?.pause();
    };
  }, []), /* @__PURE__ */ s.jsxs("div", { className: "backing-track-mixer", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "backing-track-heading", children: [
      /* @__PURE__ */ s.jsx("strong", { children: "Am-harjoitustausta" }),
      /* @__PURE__ */ s.jsxs("div", { className: "backing-track-toggles", children: [
        /* @__PURE__ */ s.jsxs("label", { className: "guitar-toggle", children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "checkbox",
              checked: c,
              onChange: (B) => U(B.target.checked)
            }
          ),
          /* @__PURE__ */ s.jsx("span", { children: "Kitara kuuluu" })
        ] }),
        /* @__PURE__ */ s.jsxs("label", { className: "guitar-toggle", children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "checkbox",
              checked: p,
              onChange: (B) => m(B.target.checked)
            }
          ),
          /* @__PURE__ */ s.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ s.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        V();
      }, children: o ? "■ Tauko" : "▶ Soita" }),
      /* @__PURE__ */ s.jsx(
        "input",
        {
          "aria-label": "Siirry kappaleessa",
          type: "range",
          min: 0,
          max: v > 0 ? v : 1,
          step: 0.1,
          value: Math.min(S, v > 0 ? v : 1),
          disabled: !v,
          onChange: (B) => T(Number(B.target.value))
        }
      ),
      /* @__PURE__ */ s.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        Hd(S),
        " / ",
        Hd(v)
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: lv,
        loop: p,
        onLoadedMetadata: (B) => g(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          M(B.currentTarget.currentTime), B.currentTarget.paused || x();
        },
        onEnded: () => {
          r.current?.loop || (a.current?.pause(), d(!1), M(v));
        },
        onPause: () => {
          a.current?.pause(), d(!1);
        },
        onError: () => P("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ s.jsx(
      "audio",
      {
        ref: a,
        preload: "metadata",
        src: ov,
        muted: !0,
        loop: p,
        onLoadedMetadata: () => {
          const B = r.current, z = a.current;
          B?.duration && z?.duration && Math.abs(B.duration - z.duration) > 0.15 && P("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => P("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    C && /* @__PURE__ */ s.jsx("p", { className: "backing-error", role: "alert", children: C }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const uv = 4e3;
class Gd extends Error {
  name = "MicSetupError";
}
async function cv(r, a) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Gd("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
  const o = {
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
  }, d = await navigator.mediaDevices.getUserMedia(o);
  let c;
  try {
    if (c = a ? a() : new AudioContext(), c.state !== "running") {
      let M;
      await Promise.race([
        c.resume(),
        new Promise((v, g) => {
          M = setTimeout(() => g(new Gd("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), uv);
        })
      ]).finally(() => clearTimeout(M));
    }
    const f = c.createMediaStreamSource(d), p = c, m = d.getAudioTracks?.()[0] ?? d.getTracks()[0], S = m?.getSettings?.() ?? {};
    return {
      context: c,
      source: f,
      stream: d,
      label: m?.label ?? "",
      deviceId: S.deviceId ?? "",
      channelCount: S.channelCount ?? 1,
      stop: () => {
        d.getTracks().forEach((M) => M.stop()), f.disconnect(), a || p.close().catch(() => {
        });
      }
    };
  } catch (f) {
    throw d.getTracks().forEach((p) => p.stop()), a || await c?.close().catch(() => {
    }), f;
  }
}
async function dv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((a) => a.kind === "audioinput" && a.deviceId) : [];
}
var So, Wd;
function fv() {
  if (Wd) return So;
  Wd = 1;
  function r(a) {
    if (this.size = a | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = a << 1;
    for (var o = new Array(this.size * 2), d = 0; d < o.length; d += 2) {
      const M = Math.PI * d / this.size;
      o[d] = Math.cos(M), o[d + 1] = -Math.sin(M);
    }
    this.table = o;
    for (var c = 0, f = 1; this.size > f; f <<= 1)
      c++;
    this._width = c % 2 === 0 ? c - 1 : c, this._bitrev = new Array(1 << this._width);
    for (var p = 0; p < this._bitrev.length; p++) {
      this._bitrev[p] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var S = this._width - m - 2;
        this._bitrev[p] |= (p >>> m & 3) << S;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return So = r, r.prototype.fromComplexArray = function(o, d) {
    for (var c = d || new Array(o.length >>> 1), f = 0; f < o.length; f += 2)
      c[f >>> 1] = o[f];
    return c;
  }, r.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var d = 0; d < o.length; d++)
      o[d] = 0;
    return o;
  }, r.prototype.toComplexArray = function(o, d) {
    for (var c = d || this.createComplexArray(), f = 0; f < c.length; f += 2)
      c[f] = o[f >>> 1], c[f + 1] = 0;
    return c;
  }, r.prototype.completeSpectrum = function(o) {
    for (var d = this._csize, c = d >>> 1, f = 2; f < c; f += 2)
      o[d - f] = o[f], o[d - f + 1] = -o[f + 1];
  }, r.prototype.transform = function(o, d) {
    if (o === d)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = d, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, r.prototype.realTransform = function(o, d) {
    if (o === d)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = d, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, r.prototype.inverseTransform = function(o, d) {
    if (o === d)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = d, this._inv = 1, this._transform4();
    for (var c = 0; c < o.length; c++)
      o[c] /= this.size;
    this._out = null, this._data = null;
  }, r.prototype._transform4 = function() {
    var o = this._out, d = this._csize, c = this._width, f = 1 << c, p = d / f << 1, m, S, M = this._bitrev;
    if (p === 4)
      for (m = 0, S = 0; m < d; m += p, S++) {
        const w = M[S];
        this._singleTransform2(m, w, f);
      }
    else
      for (m = 0, S = 0; m < d; m += p, S++) {
        const w = M[S];
        this._singleTransform4(m, w, f);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = d / f << 1;
      var C = p >>> 2;
      for (m = 0; m < d; m += p)
        for (var P = m + C, A = m, x = 0; A < P; A += 2, x += f) {
          const w = A, V = w + C, T = V + C, U = T + C, B = o[w], z = o[w + 1], F = o[V], O = o[V + 1], $ = o[T], re = o[T + 1], ee = o[U], xe = o[U + 1], Ee = B, J = z, ce = g[x], H = v * g[x + 1], ue = F * ce - O * H, le = F * H + O * ce, W = g[2 * x], oe = v * g[2 * x + 1], q = $ * W - re * oe, N = $ * oe + re * W, y = g[3 * x], ie = v * g[3 * x + 1], fe = ee * y - xe * ie, Se = ee * ie + xe * y, G = Ee + q, K = J + N, te = Ee - q, X = J - N, ve = ue + fe, D = le + Se, ne = v * (ue - fe), ae = v * (le - Se), de = G + ve, Ne = K + D, we = G - ve, Le = K - D, Xe = te + ae, He = X - ne, et = te - ae, st = X + ne;
          o[w] = de, o[w + 1] = Ne, o[V] = Xe, o[V + 1] = He, o[T] = we, o[T + 1] = Le, o[U] = et, o[U + 1] = st;
        }
    }
  }, r.prototype._singleTransform2 = function(o, d, c) {
    const f = this._out, p = this._data, m = p[d], S = p[d + 1], M = p[d + c], v = p[d + c + 1], g = m + M, C = S + v, P = m - M, A = S - v;
    f[o] = g, f[o + 1] = C, f[o + 2] = P, f[o + 3] = A;
  }, r.prototype._singleTransform4 = function(o, d, c) {
    const f = this._out, p = this._data, m = this._inv ? -1 : 1, S = c * 2, M = c * 3, v = p[d], g = p[d + 1], C = p[d + c], P = p[d + c + 1], A = p[d + S], x = p[d + S + 1], w = p[d + M], V = p[d + M + 1], T = v + A, U = g + x, B = v - A, z = g - x, F = C + w, O = P + V, $ = m * (C - w), re = m * (P - V), ee = T + F, xe = U + O, Ee = B + re, J = z - $, ce = T - F, H = U - O, ue = B - re, le = z + $;
    f[o] = ee, f[o + 1] = xe, f[o + 2] = Ee, f[o + 3] = J, f[o + 4] = ce, f[o + 5] = H, f[o + 6] = ue, f[o + 7] = le;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, d = this._csize, c = this._width, f = 1 << c, p = d / f << 1, m, S, M = this._bitrev;
    if (p === 4)
      for (m = 0, S = 0; m < d; m += p, S++) {
        const _e = M[S];
        this._singleRealTransform2(m, _e >>> 1, f >>> 1);
      }
    else
      for (m = 0, S = 0; m < d; m += p, S++) {
        const _e = M[S];
        this._singleRealTransform4(m, _e >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = d / f << 1;
      var C = p >>> 1, P = C >>> 1, A = P >>> 1;
      for (m = 0; m < d; m += p)
        for (var x = 0, w = 0; x <= A; x += 2, w += f) {
          var V = m + x, T = V + P, U = T + P, B = U + P, z = o[V], F = o[V + 1], O = o[T], $ = o[T + 1], re = o[U], ee = o[U + 1], xe = o[B], Ee = o[B + 1], J = z, ce = F, H = g[w], ue = v * g[w + 1], le = O * H - $ * ue, W = O * ue + $ * H, oe = g[2 * w], q = v * g[2 * w + 1], N = re * oe - ee * q, y = re * q + ee * oe, ie = g[3 * w], fe = v * g[3 * w + 1], Se = xe * ie - Ee * fe, G = xe * fe + Ee * ie, K = J + N, te = ce + y, X = J - N, ve = ce - y, D = le + Se, ne = W + G, ae = v * (le - Se), de = v * (W - G), Ne = K + D, we = te + ne, Le = X + de, Xe = ve - ae;
          if (o[V] = Ne, o[V + 1] = we, o[T] = Le, o[T + 1] = Xe, x === 0) {
            var He = K - D, et = te - ne;
            o[U] = He, o[U + 1] = et;
            continue;
          }
          if (x !== A) {
            var st = X, gt = -ve, Ye = K, Ie = -te, Ze = -v * de, mt = -v * ae, Zt = -v * ne, It = -v * D, qt = st + Ze, Gt = gt + mt, Lt = Ye + It, gn = Ie - Zt, Ce = m + P - x, on = m + C - x;
            o[Ce] = qt, o[Ce + 1] = Gt, o[on] = Lt, o[on + 1] = gn;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, d, c) {
    const f = this._out, p = this._data, m = p[d], S = p[d + c], M = m + S, v = m - S;
    f[o] = M, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, d, c) {
    const f = this._out, p = this._data, m = this._inv ? -1 : 1, S = c * 2, M = c * 3, v = p[d], g = p[d + c], C = p[d + S], P = p[d + M], A = v + C, x = v - C, w = g + P, V = m * (g - P), T = A + w, U = x, B = -V, z = A - w, F = x, O = V;
    f[o] = T, f[o + 1] = 0, f[o + 2] = U, f[o + 3] = B, f[o + 4] = z, f[o + 5] = 0, f[o + 6] = F, f[o + 7] = O;
  }, So;
}
var hv = fv();
const mv = /* @__PURE__ */ Wm(hv);
class Jr {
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
  static forFloat32Array(a) {
    return new Jr(
      a,
      (o) => new Float32Array(o)
    );
  }
  /**
   * A helper method to create an {@link Autocorrelator} using
   * {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {Autocorrelator<Float64Array>}
   */
  static forFloat64Array(a) {
    return new Jr(
      a,
      (o) => new Float64Array(o)
    );
  }
  /**
   * A helper method to create an {@link Autocorrelator} using `number[]`
   * buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {Autocorrelator<number[]>}
   */
  static forNumberArray(a) {
    return new Jr(a, (o) => Array(o));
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
  constructor(a, o) {
    if (a < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = a, this._fft = new mv(kv(2 * a)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(a, o = this._bufferSupplier(a.length)) {
    if (a.length !== this._inputLength)
      throw new Error(
        `Input must have length ${this._inputLength} but had length ${a.length}`
      );
    for (let c = 0; c < a.length; c++)
      this._paddedInputBuffer[c] = a[c];
    for (let c = a.length; c < this._paddedInputBuffer.length; c++)
      this._paddedInputBuffer[c] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const d = this._transformBuffer;
    for (let c = 0; c < d.length; c += 2)
      d[c] = d[c] * d[c] + d[c + 1] * d[c + 1], d[c + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let c = 0; c < a.length; c++)
      o[c] = this._inverseBuffer[2 * c];
    return o;
  }
}
function pv(r) {
  const a = [];
  let o = !1, d = -1 / 0, c = -1;
  for (let f = 1; f < r.length - 1; f++)
    r[f - 1] <= 0 && r[f] > 0 ? (o = !0, c = f, d = r[f]) : r[f - 1] > 0 && r[f] <= 0 ? (o = !1, c !== -1 && a.push(c)) : o && r[f] > d && (d = r[f], c = f);
  return a;
}
function vv(r, a) {
  const [o, d, c] = [r - 1, r, r + 1], [f, p, m] = [a[o], a[d], a[c]], S = f / 2 - p + m / 2, M = -(f / 2) * (d + c) + p * (o + c) - m / 2 * (o + d), v = f * d * c / 2 - p * o * c + m * o * d / 2, g = -M / (2 * S), C = S * g * g + M * g + v;
  return [g, C];
}
class Xr {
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
  static forFloat32Array(a) {
    return new Xr(a, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(a) {
    return new Xr(a, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(a) {
    return new Xr(a, (o) => Array(o));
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
  constructor(a, o) {
    this._autocorrelator = new Jr(a, o), this._nsdfBuffer = o(a);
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
  set clarityThreshold(a) {
    if (!Number.isFinite(a) || a <= 0 || a > 1)
      throw new Error("clarityThreshold must be a number in the range (0, 1]");
    this._clarityThreshold = a;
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
  set minVolumeAbsolute(a) {
    if (!Number.isFinite(a) || a < 0 || a > this._maxInputAmplitude)
      throw new Error(
        `minVolumeAbsolute must be a number in the range [0, ${this._maxInputAmplitude}]`
      );
    this._minVolumeAbsolute = a;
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
  set minVolumeDecibels(a) {
    if (!Number.isFinite(a) || a > 0)
      throw new Error("minVolumeDecibels must be a number <= 0");
    this._minVolumeAbsolute = this._maxInputAmplitude * 10 ** (a / 10);
  }
  /**
   * Sets the maximum amplitude of an input reading. Must be greater than 0.
   *
   * @param amplitude {number} the maximum amplitude (absolute value) of an input reading
   */
  set maxInputAmplitude(a) {
    if (!Number.isFinite(a) || a <= 0)
      throw new Error("maxInputAmplitude must be a number > 0");
    this._maxInputAmplitude = a;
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
  findPitch(a, o) {
    if (this._belowMinimumVolume(a)) return [0, 0];
    this._nsdf(a);
    const d = pv(this._nsdfBuffer);
    if (d.length === 0)
      return [0, 0];
    const c = Math.max(...d.map((S) => this._nsdfBuffer[S])), f = d.find(
      (S) => this._nsdfBuffer[S] >= this._clarityThreshold * c
    ), [p, m] = vv(
      // @ts-expect-error resultIndex is guaranteed to be defined
      f,
      this._nsdfBuffer
    );
    return [o / p, Math.min(m, 1)];
  }
  /**
   * Returns whether the input audio data is below the minimum volume allowed by
   * the pitch detector.
   *
   * @private
   * @param input {ArrayLike<number>}
   * @returns {boolean}
   */
  _belowMinimumVolume(a) {
    if (this._minVolumeAbsolute === 0) return !1;
    let o = 0;
    for (let d = 0; d < a.length; d++)
      o += a[d] ** 2;
    return Math.sqrt(o / a.length) < this._minVolumeAbsolute;
  }
  /**
   * Computes the NSDF of the input and stores it in the internal buffer. This
   * is equation (9) in the McLeod pitch method paper.
   *
   * @private
   * @param input {ArrayLike<number>}
   */
  _nsdf(a) {
    this._autocorrelator.autocorrelate(a, this._nsdfBuffer);
    let o = 2 * this._nsdfBuffer[0], d;
    for (d = 0; d < this._nsdfBuffer.length && o > 0; d++)
      this._nsdfBuffer[d] = 2 * this._nsdfBuffer[d] / o, o -= a[d] ** 2 + a[a.length - d - 1] ** 2;
    for (; d < this._nsdfBuffer.length; d++)
      this._nsdfBuffer[d] = 0;
  }
}
function kv(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function yv(r) {
  const a = r * 0.17;
  let o = 2048;
  for (; o < a && o < 32768; ) o *= 2;
  return o;
}
const gv = 0.05, jv = 1.5;
class xv {
  constructor(a, o = {}) {
    this.mic = a, this.opts = o;
    const d = a.context, c = yv(d.sampleRate), f = Math.max(1, Math.min(2, a.channelCount ?? 1));
    f > 1 && typeof d.createChannelSplitter == "function" && (this.splitter = d.createChannelSplitter(f), a.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? f : 1); p++) {
      const m = d.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, p) : a.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(d.sampleRate * gv))), this.detector = Xr.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Sv();
  onset = new wv();
  /** Kynnysten muuttaminen kesken kuuntelun, esimerkiksi mikrofonitestin liukusäätimistä. */
  setOptions(a) {
    Object.assign(this.opts, a);
  }
  start() {
    if (this.running) return;
    this.running = !0, this.gate.reset(), this.onset.reset();
    const a = () => {
      this.running && (this.paused || this.processFrame(performance.now()), this.rafId = requestAnimationFrame(a));
    };
    this.rafId = requestAnimationFrame(a);
  }
  stop() {
    this.running = !1, this.rafId !== null && cancelAnimationFrame(this.rafId), this.rafId = null, this.gate.reset(), this.onset.reset();
    for (const a of this.analysers) a.disconnect();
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
  processFrame(a) {
    const {
      minClarity: o = 0.9,
      minRms: d = 0.01,
      stabilityMs: c = 240,
      centsTolerance: f = 35,
      minFreq: p = 70,
      maxFreq: m = 1450,
      onFrame: S,
      onStableNote: M
    } = this.opts, v = this.analysers.map((O, $) => (O.getFloatTimeDomainData(this.buffers[$]), Qd(this.buffers[$], this.buffers[$].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * jv && (this.channel = g);
    const C = this.buffers[this.channel], P = v[this.channel], A = Nv(C, C.length - this.shortLength), x = { rms: P, peak: A, channel: this.channel, levels: v }, w = P < d, V = this.onset.feed(P, a, d);
    if (w && Qd(C, 0) < d) {
      this.gate.feed(null, a, c, !0, !1), S?.({ ...x, status: "silent" });
      return;
    }
    const [T, U] = this.detector.findPitch(C, this.mic.context.sampleRate);
    if (!isFinite(T) || U < o) {
      this.gate.feed(null, a, c, w, V), S?.({ ...x, status: w ? "silent" : "unclear", clarity: isFinite(U) ? U : 0 });
      return;
    }
    if (T < p || T > m) {
      this.gate.feed(null, a, c, w, V), S?.({ ...x, status: "out-of-range", frequency: T, clarity: U });
      return;
    }
    const { midi: B, cents: z } = sp(T);
    if (Math.abs(z) > f) {
      this.gate.feed(null, a, c, w, V), S?.({ ...x, status: "off-pitch", frequency: T, clarity: U, midi: B, cents: z });
      return;
    }
    S?.({ ...x, status: "pitch", frequency: T, clarity: U, midi: B, cents: z });
    const F = this.gate.feed(B, a, c, w, V);
    F !== null && M?.({ midi: B, frequency: T, cents: z, clarity: U, timestamp: a, heldMs: F.heldMs });
  }
}
class Sv {
  constructor(a = 120, o = 80) {
    this.releaseMs = a, this.gapMs = o;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(a, o, d, c, f) {
    if (c ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, f && (this.armed = !0, this.current = null)), a === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== a) && (this.current = { midi: a, since: o, seen: o }), this.current.seen = o;
    const p = o - this.current.since;
    return p < d ? null : (this.armed = !1, this.current = null, { midi: a, heldMs: p });
  }
}
class wv {
  constructor(a = 2, o = 300, d = 150) {
    this.ratio = a, this.windowMs = o, this.refractoryMs = d;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(a, o, d) {
    if (o - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: o, rms: a }], !1;
    for (; this.history.length && o - this.history[0].time > this.windowMs; ) this.history.shift();
    const c = this.history.length ? Math.min(...this.history.map((f) => f.rms)) : a;
    return this.history.push({ time: o, rms: a }), a < d * 1.5 || a < c * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: a }], !0);
  }
}
function Qd(r, a = 0) {
  const o = Math.max(0, a);
  let d = 0;
  for (let c = o; c < r.length; c++) d += r[c] * r[c];
  return Math.sqrt(d / Math.max(1, r.length - o));
}
function Nv(r, a = 0) {
  let o = 0;
  for (let d = Math.max(0, a); d < r.length; d++) {
    const c = Math.abs(r[d]);
    c > o && (o = c);
  }
  return o;
}
const ur = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let nr;
function Uf() {
  return (!nr || nr.state === "closed") && (nr = new AudioContext()), nr;
}
function Ev() {
  const r = nr;
  nr = void 0, r?.close().catch(() => {
  });
}
const Hf = (r) => r instanceof Error ? r.name : "";
function Cv(r) {
  const a = Hf(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(a) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : a === "NotFoundError" || a === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : a === "NotReadableError" || a === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : a === "MicSetupError" ? r.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Tv {
  constructor(a = (o) => cv(o, Uf)) {
    this.opener = a;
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
  async start(a, o, d) {
    this.stop();
    const c = this.generation;
    let f, p = !1;
    try {
      f = await this.opener(a || void 0);
    } catch (m) {
      if (!a || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Hf(m))) throw m;
      f = await this.opener(void 0), p = !0;
    }
    if (c !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new xv(f, { ...o });
      const m = () => {
        this.mic === f && (this.stop(), d());
      }, S = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((M) => M.addEventListener("ended", m, { once: !0, signal: S.signal })), f.context.addEventListener?.("statechange", () => {
        f.context.state !== "running" && m();
      }, { signal: S.signal }), this.loop.start(), { label: f.label, deviceId: f.deviceId, channels: f.channelCount, sampleRate: f.context.sampleRate, fallback: p };
    } catch (m) {
      throw this.stop(), m;
    }
  }
  setOptions(a) {
    this.loop?.setOptions(a);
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
function Gf(r, a) {
  return r !== "on" ? r : !a || a.status === "silent" ? "silent" : a.status === "pitch" ? "pitch" : a.status === "off-pitch" ? "untuned" : "noise";
}
const Yd = (r) => Math.max(0, Math.min(1, (ur(r) + 60) / 60));
function Mv(r) {
  const a = [...r].sort((d, c) => d - c), o = a[Math.min(a.length - 1, Math.floor(a.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function wo(r) {
  const a = () => r.state === "running";
  if (a()) return;
  let o;
  try {
    await Promise.race([
      r.resume(),
      new Promise((d, c) => {
        o = setTimeout(() => c(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!a()) throw new Error("reference-audio-not-running");
}
function La(r) {
  const a = r instanceof Error ? r.message : "";
  return a === "reference-audio-resume-timeout" || a === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class ls {
  constructor(a = Uf) {
    this.provide = a;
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
  async play(a, o) {
    this.stop();
    const d = this.token, c = this.provide();
    if (await wo(c), d !== this.token) return !1;
    const f = c.createGain();
    f.connect(c.destination), this.master = f;
    const p = Array.from({ length: 12 }, (M, v) => 1 / (v + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return a.forEach((M, v) => {
      const g = c.createOscillator(), C = c.createGain(), P = c.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = jo(M), C.gain.setValueAtTime(0, P), C.gain.linearRampToValueAtTime(0.22, P + 0.012), C.gain.exponentialRampToValueAtTime(1e-3, P + 0.7), g.connect(C), C.connect(f), g.start(P), g.stop(P + 0.72), o && this.noteTimers.push(setTimeout(() => {
        d === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((M) => {
      this.settle = M, this.timer = setTimeout(() => M(!0), a.length * 800 + 350);
    }) || d !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], f.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(a, o, d, c) {
    if (this.stop(), !a.length) return !1;
    const f = this.token, p = this.provide();
    if (await wo(p), f !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), S = p.createGain();
    S.connect(p.destination), this.master = S;
    const M = Array.from({ length: 12 }, (A, x) => 1 / (x + 1) ** 1.3), v = p.createPeriodicWave?.(
      new Float32Array([0, ...M.map(() => 0)]),
      new Float32Array([0, ...M])
    ), g = p.currentTime + 0.05;
    let C = 0;
    return a.forEach((A, x) => {
      if (!Number.isFinite(A.beat) || A.beat < 0 || !Number.isFinite(A.duration) || A.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const w = g + A.beat * m, V = A.duration * m, T = w + Math.max(0.08, V * 0.94), U = p.createOscillator(), B = p.createGain();
      v ? U.setPeriodicWave(v) : U.type = "triangle", U.frequency.value = jo(A.midi), B.gain.setValueAtTime(0, w), B.gain.linearRampToValueAtTime(0.22, w + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, T - 0.01), U.connect(B), B.connect(S), U.start(w), U.stop(T), d && this.noteTimers.push(setTimeout(() => {
        f === this.token && d(x);
      }, 50 + A.beat * m * 1e3));
      const z = a[x + 1]?.beat ?? 1 / 0;
      c && z > A.beat + A.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && c();
      }, 50 + A.beat * m * 1e3 + V * 1e3)), C = Math.max(C, A.beat + A.duration);
    }), !await new Promise((A) => {
      this.settle = A, this.timer = setTimeout(() => A(!0), 50 + C * m * 1e3 + 150);
    }) || f !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], S.disconnect(), this.master = void 0, !0);
  }
  /**
   * Yhtenäinen asteikkolooppi. Sävelet ajastetaan AudioContextin kellolla etukäteen,
   * ei toistokierroksen päättymistä odottavalla JavaScript-silmukalla.
   * onNote kertoo saman audiokellon mukaisen sävelindeksin otelautaa varten.
   * Toisto päättyy vain stop()-kutsuun (tai audioalustan virheeseen).
   */
  /** Muuta käynnissä olevan asteikkoloopin tempoa ilman äänivirran katkaisua. */
  setLoopTempo(a) {
    this.adjustLoopTempo?.(a);
  }
  async loop(a, o, d = 75) {
    if (this.stop(), !a.length) return !1;
    const c = this.token, f = this.provide();
    if (await wo(f), c !== this.token) return !1;
    const p = f.createGain();
    p.connect(f.destination), this.master = p;
    const m = Array.from({ length: 12 }, (x, w) => 1 / (w + 1) ** 1.3), S = f.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let M = 60 / Math.max(40, Math.min(140, d));
    this.adjustLoopTempo = (x) => {
      c === this.token && Number.isFinite(x) && (M = 60 / Math.max(40, Math.min(140, x)));
    };
    const v = 1.6;
    let g = f.currentTime + 0.05, C = 0;
    const P = [], A = () => {
      if (c === this.token) {
        if (g < f.currentTime - 0.02) {
          const x = Math.ceil((f.currentTime - g) / M);
          g += x * M, C = (C + x) % a.length, P.length = 0;
        }
        for (; g < f.currentTime + v; ) {
          const x = a[C], w = C, V = g, T = f.createOscillator(), U = f.createGain();
          S ? T.setPeriodicWave(S) : T.type = "triangle", T.frequency.value = jo(x), U.gain.setValueAtTime(0, V), U.gain.linearRampToValueAtTime(0.22, V + 0.012), U.gain.exponentialRampToValueAtTime(1e-3, V + M * 0.975), T.connect(U), U.connect(p), T.start(V), T.stop(V + M * 0.985), P.push({ at: V, index: w }), g += M, C = (C + 1) % a.length;
        }
        for (; P.length && P[0].at <= f.currentTime + 0.01; ) {
          const x = P.shift();
          o?.(x.index);
        }
      }
    };
    return A(), this.loopTick = setInterval(A, 25), new Promise((x) => {
      this.settle = x;
    });
  }
}
function ci(r, a) {
  let o = 0;
  const d = a.map(([c, f, p]) => {
    const S = { position: c === null || f === null ? null : Fe(c, f), beat: o, duration: p };
    return o += p, S;
  });
  return { label: r, events: d, beats: o };
}
function No(r, ...a) {
  let o = 0;
  const d = a.flatMap((c) => {
    const f = c.events.map((p) => ({ ...p, beat: p.beat + o }));
    return o += c.beats, f;
  });
  return { label: r, events: d, beats: o };
}
const Jd = ci("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), Xd = ci("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), _v = ci("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Zd = ci("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), qd = ci("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), bv = ci("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), ef = ci("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), tf = ci("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Av = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [Jd, Xd],
    whole: No("Melodia · A + B + C", Jd, Xd, _v),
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
    fragments: [Zd, qd],
    whole: No("Ukko Nooa · A + B", Zd, qd),
    bonus: bv,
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
    fragments: [ef, tf],
    whole: No("Siirtymämelodia · A + B", ef, tf),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Pv(r) {
  return r.events.filter((a) => a.position !== null).map((a) => ({ midi: a.position.midi, beat: a.beat, duration: a.duration }));
}
const nf = ["e", "B", "G", "D", "A", "E"];
function Zo({ pieceId: r, stage: a, onBeforePlay: o, stopHandleRef: d }) {
  const c = Av[r], [f, p] = _.useState(a === "fingering" ? "a" : "whole"), [m, S] = _.useState(c.tempo), [M, v] = _.useState(!1), [g, C] = _.useState(!1), [P, A] = _.useState(a !== "memory"), [x, w] = _.useState(!1), [V, T] = _.useState(null), [U, B] = _.useState(""), z = _.useRef(new ls()), F = _.useRef(0);
  function O() {
    F.current++, z.current.stop(), w(!1), T(null);
  }
  _.useEffect(() => {
    d && (d.current = O);
    const y = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", y), () => {
      document.removeEventListener("visibilitychange", y), F.current++, z.current.stop(), d && (d.current = null);
    };
  }, [d]);
  const $ = a === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], re = $.find((y) => y.id === f) ?? $[0], ee = re.clip, xe = Pv(ee), Ee = V === null ? null : xe[V]?.beat ?? null, J = Ee === null ? null : ee.events.find((y) => y.beat === Ee)?.position ?? null, ce = _.useRef(null);
  Pf(ce, ".melody-playing", x && Ee !== null ? String(Ee) : "", { enabled: M && g, playback: x });
  const H = ee.beats / 4, ue = [...new Map(ee.events.filter((y) => y.position).map((y) => [Ue(y.position), y.position])).values()], le = ue.map((y) => y.fret), W = ue.filter((y) => P || J?.string === y.string && J.fret === y.fret).map((y) => ({
    ...y,
    label: Pe(y.midi),
    kind: J?.string === y.string && J.fret === y.fret ? "playing" : Ve(y.midi) === c.tonic ? "answer" : "shape"
  })), oe = {
    strings: [...new Set(ue.map((y) => y.string))],
    min: Math.min(...le),
    max: Math.max(...le),
    fixed: "box"
  };
  async function q() {
    if (x) {
      O();
      return;
    }
    o?.();
    const y = ++F.current;
    z.current.stop(), w(!0), T(null), B("");
    try {
      await z.current.playTimed(xe, m, (ie) => {
        y === F.current && T(ie);
      }, () => {
        y === F.current && T(null);
      });
    } catch (ie) {
      y === F.current && B(La(ie));
    } finally {
      y === F.current && (w(!1), T(null));
    }
  }
  function N(y) {
    O(), B(""), p(y);
  }
  return /* @__PURE__ */ s.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ s.jsxs("details", { onToggle: (y) => {
    const ie = y.currentTarget.open;
    v(ie), ie || O();
  }, children: [
    /* @__PURE__ */ s.jsx("summary", { children: a === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    M && /* @__PURE__ */ s.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: a === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ s.jsx("h4", { children: c.title }),
      /* @__PURE__ */ s.jsxs("p", { className: "melody-subtitle", children: [
        c.qualifier,
        " · 4/4 · ",
        H.toString().replace(".", ","),
        " tahtia ",
        a === "memory" ? "yhdistetyssä melodiassa" : "valitussa osassa"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "melody-instruction", children: a === "fingering" ? "Kokeile osia A ja B erikseen. Kuuntele ja seuraa keltaisella korostettua säveltä otelaudalla." : "Yhdistä aiemmin harjoitellut osat ja soita koko melodia alusta loppuun muistista. Sävelvihjeet ja tabulatuuri ovat aluksi piilossa. Kuunnellessa soiva sävel korostuu otelaudalla. Siirry tämän jälkeen improvisoimaan." }),
      a === "fingering" && c.bonus && /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
        "Oma B → C -lisä on ",
        /* @__PURE__ */ s.jsx("strong", { children: "erillinen harjoitus" }),
        ", ei osa ",
        c.title,
        " -sävelmää."
      ] }),
      a !== "memory" && /* @__PURE__ */ s.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: $.map((y) => /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": re.id === y.id,
          onClick: () => N(y.id),
          children: y.name
        },
        y.id
      )) }),
      /* @__PURE__ */ s.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": x, onClick: () => {
          q();
        }, children: x ? "■ Pysäytä melodia" : a === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ s.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ s.jsx("select", { value: m, onChange: (y) => {
            O(), S(Number(y.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((y, ie) => y - ie).filter((y, ie, fe) => fe.indexOf(y) === ie).map((y) => /* @__PURE__ */ s.jsxs("option", { value: y, children: [
            y,
            " BPM"
          ] }, y)) })
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": g, onClick: () => C((y) => !y), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      U && /* @__PURE__ */ s.jsx("p", { role: "alert", className: "error", children: U }),
      /* @__PURE__ */ s.jsx("p", { className: "melody-now", "aria-live": "polite", children: x && V !== null ? `Nyt soi ${Pe(xe[V].midi)} · ${nf[J.string]}-kieli, ${J.fret}. nauha` : x ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ s.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ s.jsx(ui, { area: oe, marks: W, disabled: !0, follow: "playing", playback: x, caption: `${c.title}, ${re.name}` }),
        /* @__PURE__ */ s.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": P,
              onClick: () => A((y) => !y),
              children: P ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ s.jsxs("div", { ref: ce, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ s.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${re.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { children: [
            /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Kieli" }),
            ee.events.map((y, ie) => /* @__PURE__ */ s.jsxs("th", { scope: "col", className: y.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ s.jsx("span", { className: "melody-bar", children: y.beat % 4 === 0 ? `T${Math.floor(y.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ s.jsx("span", { className: "melody-duration", children: y.duration === 1 ? "♩" : `${y.duration} iskua` })
            ] }, ie))
          ] }) }),
          /* @__PURE__ */ s.jsx("tbody", { children: nf.map((y, ie) => /* @__PURE__ */ s.jsxs("tr", { children: [
            /* @__PURE__ */ s.jsx("th", { scope: "row", children: y }),
            ee.events.map((fe, Se) => {
              const G = fe.position?.string === ie, K = G && Ee === fe.beat;
              return /* @__PURE__ */ s.jsx(
                "td",
                {
                  className: `${fe.beat % 4 === 0 ? "bar-start " : ""}${K ? "melody-playing " : ""}${G && Ve(fe.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": G ? `${y}-kieli, ${fe.position.fret}. nauha, ${Pe(fe.position.midi)}` : void 0,
                  children: G ? fe.position.fret : "—"
                },
                Se
              );
            })
          ] }, ie)) })
        ] }),
        /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: c.note }),
      c.source && /* @__PURE__ */ s.jsx("p", { className: "melody-source", children: /* @__PURE__ */ s.jsx("a", { href: c.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const Do = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [1, 2]), Wf = [...new Map(Do.flatMap((r) => r.positions[0].strings.flatMap((a, o) => a.map((d) => {
  const c = Fe(o, d);
  return [Ue(c), c];
})))).values()].sort((r, a) => r.midi - a.midi || a.string - r.string), Ma = [5, 4, 3, 2, 1, 0].flatMap((r) => Wf.filter((a) => a.string === r).sort((a, o) => a.fret - o.fret)), zo = [
  ...Ma,
  ...Ma.slice(1, -1).reverse()
], Lv = [...zo, Ma[0]], rf = new Set(
  Do[0].positions[0].strings.flatMap((r, a) => r.map((o) => {
    const d = Fe(a, o);
    return Ue(d);
  })).filter((r) => Do[1].positions[0].strings.flatMap((a, o) => a.map((d) => Ue(Fe(o, d)))).includes(r))
), Rv = [
  Fe(5, 5),
  Fe(5, 8),
  Fe(5, 10),
  Fe(4, 7),
  Fe(4, 10),
  Fe(3, 7),
  Fe(3, 10),
  Fe(3, 7),
  Fe(4, 10),
  Fe(4, 7),
  Fe(5, 10),
  Fe(5, 8),
  Fe(5, 5)
], Qf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Yf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Eo = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], sf = (r) => Ve(r) === 9;
function af() {
  try {
    const r = Number(localStorage.getItem(Qf));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Ov() {
  try {
    const r = Number(localStorage.getItem(Yf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function $v({ onBack: r, onPosition: a }) {
  const [o, d] = _.useState(af), [c, f] = _.useState(af), [p, m] = _.useState(!1), [S, M] = _.useState("roots"), [v, g] = _.useState(Ov), [C, P] = _.useState(null), [A, x] = _.useState(null), [w, V] = _.useState(""), T = _.useRef(new ls()), U = _.useRef(0), B = _.useRef(null), z = A === null ? null : zo[A];
  function F() {
    B.current?.(), U.current++, T.current.stop(), P(null), x(null);
  }
  _.useEffect(() => {
    const J = () => {
      document.hidden && (U.current++, T.current.stop(), P(null), x(null));
    };
    return document.addEventListener("visibilitychange", J), () => {
      document.removeEventListener("visibilitychange", J), U.current++, T.current.stop();
    };
  }, []);
  async function O(J) {
    B.current?.();
    const ce = ++U.current;
    T.current.stop(), x(null), V(""), P(J);
    try {
      J === "transition" ? await T.current.play(Rv.map((H) => H.midi)) : J === "once" ? await T.current.play(Lv.map((H) => H.midi)) : await T.current.loop(zo.map((H) => H.midi), (H) => {
        ce === U.current && x(H);
      }, v);
    } catch (H) {
      ce === U.current && V(La(H));
    } finally {
      ce === U.current && (P(null), x(null));
    }
  }
  function $(J) {
    const ce = Math.max(40, Math.min(140, J));
    g(ce), T.current.setLoopTempo(ce);
    try {
      localStorage.setItem(Yf, String(ce));
    } catch {
    }
  }
  function re(J) {
    J > o || (F(), f(J), m(!1), M("roots"));
  }
  function ee() {
    F();
    const J = Math.min(4, c + 1);
    if (f(J), m(!1), M("roots"), J > o) {
      d(J);
      try {
        localStorage.setItem(Qf, String(J));
      } catch {
      }
    }
  }
  const xe = (J, ce) => c < 2 || c === 2 && p && rf.has(ce) || c === 3 && (S === "all" || S === "roots" && sf(J)), Ee = Wf.filter((J) => xe(J.midi, Ue(J))).map((J) => ({
    ...J,
    label: c < 2 || c === 2 && p || c === 3 && S === "all" ? Pe(J.midi) : "A",
    kind: c < 2 && z?.string === J.string && z?.fret === J.fret ? "playing" : sf(J.midi) ? "answer" : rf.has(Ue(J)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ s.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
      F(), r();
    }, children: "← Oppimispolut" }),
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT · VAIHE 3" }),
    /* @__PURE__ */ s.jsx("h2", { id: "scale-path-title", children: "A-mollipentatoninen · positioiden 1 ja 2 yhdistäminen" }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Opettele liikkumaan kahden tutun boksin välillä, älä vain muistamaan kahta erillistä kuviota." }),
    /* @__PURE__ */ s.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ s.jsx("strong", { children: "A · C · D · E · G" }),
      " · Nauhat 5–10 · 6 kieltä"
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
        F(), a(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
        F(), a(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => re(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ s.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Eo.map((J, ce) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        className: ce === c ? "journey-step current" : "journey-step",
        "aria-current": ce === c ? "step" : void 0,
        disabled: ce > o,
        onClick: () => re(ce),
        children: [
          /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: ce > o ? "🔒" : ce < o ? "✓" : ce + 1 }),
          /* @__PURE__ */ s.jsx("span", { children: J.title })
        ]
      },
      J.title
    )) }),
    /* @__PURE__ */ s.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { id: "lesson-title", children: Eo[c].title }),
        /* @__PURE__ */ s.jsx("span", { children: c === 4 ? "Valmis" : `Harjoitus ${c + 1} / 4` })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: Eo[c].detail }),
      c < 4 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        c === 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("p", { children: "Kummassakin positiossa on 12 sävelpaikkaa, mutta yhteisiä paikkoja on kuusi. Niinpä näet yhteensä 18 erillistä paikkaa, et 24:ää. Koko asteikon mallisoitto käy nämä kaikki läpi kuudella kielellä ylös ja alas." }),
          /* @__PURE__ */ s.jsxs("p", { children: [
            /* @__PURE__ */ s.jsx("strong", { children: "Violetit reunustetut sävelet" }),
            " kuuluvat molempiin bokseihin. Vihreät A:t ovat pohjasäveliä. D-kielen 7. nauha on sekä yhteinen sävel että A-pohjasävel. Koko yhdistetyllä otelaudalla on neljä A-pohjasävelpaikkaa."
          ] })
        ] }),
        c === 1 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsxs("p", { children: [
            "Soita ensin koko yhdistetty asteikko paksulta E-kieleltä ohuelle e-kielelle. Jokaisella kielellä on kolme eri nauhapaikkaa, yhteensä ",
            /* @__PURE__ */ s.jsxs("strong", { children: [
              Ma.length,
              " paikkaa"
            ] }),
            ". Palaa samaa reittiä alas. Yhteiset sävelet muodostavat kohdat, joista pääset positiosta toiseen."
          ] }),
          /* @__PURE__ */ s.jsxs("p", { children: [
            "Erillisessä lyhyessä siirtymäfraasissa harjoittelet paksulla E-kielellä ",
            /* @__PURE__ */ s.jsx("strong", { children: "5 (A) → 8 (C) → 10 (D)" }),
            " sekä sen jälkeen A- ja D-kieliä. Se on vain käsiaseman vaihdon harjoitus, ei koko asteikko. Vaihda käsiasemaa rauhallisesti, älä venytä sormia väkisin."
          ] }),
          /* @__PURE__ */ s.jsx("p", { children: "Osa sävelkorkeuksista toistuu eri kielillä. Se on tarkoituksellista: harjoittelet myös niiden paikkojen löytämistä otelaudalta." })
        ] }),
        c === 2 && /* @__PURE__ */ s.jsx("p", { children: "Soita koko yhdistetty 18 paikan asteikko kuudella kielellä ylös ja alas muistista. Sävelet eivät näy oletuksena. Voit pyytää näkyviin vain molempien boksien kuusi yhteistä sävelpaikkaa. Palaa edelliseen vaiheeseen, jos tarvitset koko kuvion." }),
        c === 3 && /* @__PURE__ */ s.jsx("p", { children: "Kuuntele ensin koko yhdistetty asteikko tai lyhyt siirtymäfraasi. Soita Am-taustan päälle sitten kahden tahdin fraasi 1. positiosta ja vastaa siihen 2. positiosta. Käytä samoja yhteisiä säveliä siirtymäkohtina. Kokeile lopettaa A-säveleen ja pidä fraasien välissä taukoja." }),
        c === 2 && /* @__PURE__ */ s.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Siirtymäharjoituksen tempo", children: [
          /* @__PURE__ */ s.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => $(v - 5), children: "− 5" }),
          /* @__PURE__ */ s.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => $(v + 5), children: "+ 5" }),
          /* @__PURE__ */ s.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        c < 3 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C === "whole",
              onClick: () => C === "whole" ? F() : void O("whole"),
              children: C === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C === "once",
              onClick: () => C === "once" ? F() : void O("once"),
              children: C === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C === "transition",
              onClick: () => C === "transition" ? F() : void O("transition"),
              children: C === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": p, onClick: () => m((J) => !J), children: p ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => re(1), children: "← Palaa sormitukseen" })
        ] }),
        c === 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ s.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((J) => /* @__PURE__ */ s.jsxs("label", { children: [
              /* @__PURE__ */ s.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: J.value,
                  checked: S === J.value,
                  onChange: () => M(J.value)
                }
              ),
              /* @__PURE__ */ s.jsx("span", { children: J.name })
            ] }, J.value))
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => C === "once" ? F() : void O("once"), children: C === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => C === "transition" ? F() : void O("transition"), children: C === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: C === "whole" ? z && c < 2 ? `Nyt soi ${Pe(z.midi, !1, !0)} · ${Xt[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : C === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : C === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        w && /* @__PURE__ */ s.jsx("p", { role: "alert", className: "error", children: w }),
        /* @__PURE__ */ s.jsx(
          ui,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: C,
            marks: Ee,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
          c === 2 ? p ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? S === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : S === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ s.jsx(
          Zo,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: F,
            stopHandleRef: B
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ s.jsx(Kf, {}),
        /* @__PURE__ */ s.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ s.jsx("p", { children: c === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : c === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : c === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: ee, children: c === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      c === 4 && /* @__PURE__ */ s.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ s.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ s.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => re(2), children: "Kertaa muistiharjoitus" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => a(1), children: "Kertaa positio 1" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => a(2), children: "Kertaa positio 2" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => a(3), children: "Siirry positioon 3 →" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ s.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ s.jsx("p", { children: o === 4 ? "Positio 3 käytettävissä" : "🔒 Positio 3" }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Positio 3 avautuu, kun kirjaat yhdistämisharjoituksen suoritetuksi. Kahden position kertaus säilyy käytettävissä." })
    ] })
  ] });
}
const Zr = "musiikin-kartta:skaalapolku:v1", wa = "musiikin-kartta:skaalapolku:position-2:v1", Co = "musiikin-kartta:skaalapolku:position-3:v1", Na = "musiikin-kartta:skaalapolku:bridge-1-2:v1", _a = "musiikin-kartta:skaalapolku:active-position:v1", Jf = "musiikin-kartta:skaalapolku:tempo:v1", sr = 75, Vo = 40, Bo = 140;
function Fv() {
  try {
    const r = localStorage.getItem(Jf);
    if (r === null) return sr;
    const a = Number(r);
    return Number.isInteger(a) && a >= Vo && a <= Bo && a % 5 === 0 ? a : sr;
  } catch {
    return sr;
  }
}
const To = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], lf = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Cn(r = Zr) {
  try {
    const a = Number(localStorage.getItem(r));
    return Number.isInteger(a) ? Math.max(0, Math.min(4, a)) : 0;
  } catch {
    return 0;
  }
}
function Mo() {
  try {
    const r = localStorage.getItem(_a);
    return r === "3" && Cn(Na) === 4 ? 3 : Cn(Zr) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function Iv() {
  try {
    return Cn(wa) === 4 && localStorage.getItem(_a) === "bridge";
  } catch {
    return !1;
  }
}
function Dv({ onBack: r }) {
  const [a, o] = _.useState(Mo), [d, c] = _.useState(Iv), [f, p] = _.useState(() => ({
    1: Cn(Zr),
    2: Cn(wa),
    3: Cn(Co)
  })), [m, S] = _.useState(() => Cn(Mo() === 3 ? Co : Mo() === 2 ? wa : Zr)), M = f[a], [v, g] = _.useState(!1), [C, P] = _.useState("roots"), [A, x] = _.useState(Fv), [w, V] = _.useState(null), [T, U] = _.useState(null), [B, z] = _.useState(""), F = _.useRef(new ls()), O = _.useRef(0), $ = _.useRef(null);
  function re(G) {
    const K = Math.max(Vo, Math.min(Bo, G));
    x(K), F.current.setLoopTempo(K);
    try {
      localStorage.setItem(Jf, String(K));
    } catch {
    }
  }
  function ee() {
    $.current?.(), O.current++, F.current.stop(), V(null), U(null);
  }
  _.useEffect(() => {
    const G = () => {
      document.hidden && (O.current++, F.current.stop(), V(null), U(null));
    };
    return document.addEventListener("visibilitychange", G), () => {
      document.removeEventListener("visibilitychange", G), O.current++, F.current.stop();
    };
  }, []);
  const xe = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [a])[0].positions[0], Ee = xe.strings.flatMap((G, K) => G.map((te) => Fe(K, te))).sort((G, K) => G.midi - K.midi || K.string - G.string), J = [...Ee, ...Ee.slice(1, -1).reverse()], ce = T === null ? null : J[T], H = a === 1 ? [69, 72, 69, 67, 64, 67, 69] : a === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], ue = xe.start, le = xe.end, W = (G) => Ve(G) === 9, oe = (G) => m < 2 ? !0 : m === 2 ? v && W(G) : C === "scale" || C === "roots" && W(G), q = Ee.filter((G) => oe(G.midi)).map((G) => ({
    ...G,
    label: m < 2 || m === 3 && C === "scale" ? Pe(G.midi) : "A",
    kind: m < 2 && ce?.string === G.string && ce.fret === G.fret ? "playing" : W(G.midi) ? "answer" : "shape"
  }));
  async function N(G) {
    $.current?.();
    const K = ++O.current;
    F.current.stop(), U(null), z(""), V(G);
    try {
      G === "phrase" ? await F.current.play(H) : await F.current.loop(J.map((te) => te.midi), (te) => {
        K === O.current && U(te);
      }, m === 2 ? A : sr);
    } catch (te) {
      K === O.current && z(La(te));
    } finally {
      K === O.current && (V(null), U(null));
    }
  }
  function y() {
    ee();
    const G = Math.min(4, m + 1);
    if (S(G), g(!1), P("roots"), G > M) {
      p((te) => ({ ...te, [a]: G }));
      const K = a === 1 ? Zr : a === 2 ? wa : Co;
      try {
        localStorage.setItem(K, String(G));
      } catch {
      }
    }
  }
  function ie(G) {
    G > M || (ee(), S(G), g(!1), P("roots"));
  }
  function fe(G) {
    if (!(G === 2 && f[1] < 4) && !(G === 3 && Cn(Na) < 4)) {
      ee(), c(!1), o(G), S(f[G]), g(!1), P("roots"), z("");
      try {
        localStorage.setItem(_a, String(G));
      } catch {
      }
    }
  }
  function Se() {
    if (!(f[2] < 4)) {
      ee(), c(!0), g(!1), z("");
      try {
        localStorage.setItem(_a, "bridge");
      } catch {
      }
    }
  }
  return d ? /* @__PURE__ */ s.jsx($v, { onBack: r, onPosition: fe }) : /* @__PURE__ */ s.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
      ee(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ s.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · VAIHE ",
      a
    ] }),
    /* @__PURE__ */ s.jsxs("h2", { id: "scale-path-title", children: [
      "A-mollipentatoninen · positio ",
      a
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsx("a", { href: "book/osa-8.html#pentatoniikka", children: "Lue tämän harjoituksen teoria: Pentatoniikka →" }) }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Yksi asteikko, yksi positio. Kuuntele, opettele, soita muistista ja kokeile sitten omia melodioita." }),
    /* @__PURE__ */ s.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ s.jsx("strong", { children: "A · C · D · E · G" }),
      " · Nauhat ",
      ue,
      "–",
      le,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": a === 1, onClick: () => fe(1), children: "Positio 1" }),
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": a === 2,
          disabled: f[1] < 4,
          onClick: () => fe(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          disabled: f[2] < 4,
          onClick: Se,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": a === 3,
          disabled: Cn(Na) < 4,
          onClick: () => fe(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx("nav", { className: "journey-steps", "aria-label": `Position ${a} harjoitukset`, children: To.map((G, K) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        className: K === m ? "journey-step current" : "journey-step",
        "aria-current": K === m ? "step" : void 0,
        disabled: K > M,
        onClick: () => ie(K),
        children: [
          /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: K > M ? "🔒" : K < M ? "✓" : K + 1 }),
          /* @__PURE__ */ s.jsx("span", { children: K === 4 ? `Positio ${a} harjoiteltu` : G.title })
        ]
      },
      G.title
    )) }),
    /* @__PURE__ */ s.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${a} harjoiteltu` : To[m].title }),
        /* @__PURE__ */ s.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: To[m].detail }),
      m < 4 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        m === 0 && /* @__PURE__ */ s.jsxs("p", { children: [
          "Toista asteikkoa jatkuvasti ja seuraa, miten juuri soiva sävel korostuu otelaudalla. Asteikko jatkuu tauotta ylös ja alas, kunnes pysäytät sen. ",
          a === 1 ? "Tässä vaiheessa keskitytään vain asteikon säveliin." : "Kuuntele myös lyhyt mallifraasi.",
          " Ääni on syntetisoitu."
        ] }),
        m === 0 && a === 2 && /* @__PURE__ */ s.jsx("p", { children: "Positio 2 alkaa paksun E-kielen C-sävelestä (8. nauha), ei A:sta. A-pohjasävelet löytyvät D-kielen 7. ja B-kielen 10. nauhalta. Huomaa, miten kuvio jatkuu position 1 yläreunasta." }),
        m === 0 && a === 3 && /* @__PURE__ */ s.jsx("p", { children: "Positio 3 alkaa paksun E-kielen D-sävelestä 10. nauhalta ja jatkuu nauhoille 9–13. B-kielen 10. ja A-kielen 12. nauha ovat A-pohjasäveliä. Position 2 ylimmät sävelet ovat tämän position alempia säveliä, joten voit liikkua tutun yhteisen sävelen kautta ilman sävellajin vaihtumista." }),
        m === 1 && /* @__PURE__ */ s.jsx("p", { children: "Soita paksulta E-kieleltä alkaen jokaisen kielen alempi ja ylempi sävel, kunnes saavut ohuelle E-kielelle. Palaa samaa reittiä alas. Jatkuva mallisoitto etenee tasaisessa sykkeessä, ja otelauta näyttää juuri soivan sävelen. Soita mukana ja pysäytä toisto tarvittaessa." }),
        m === 2 && /* @__PURE__ */ s.jsx("p", { children: "Soita positio ylös ja alas ulkomuistista. Otelauta on aluksi ilman merkintöjä. Säädä mallisoiton tempo itsellesi sopivaksi. Jos tarvitset apua, näytä vain A-pohjasävelet. Jos koko kuvio unohtui, palaa edelliseen opetukseen." }),
        m === 3 && /* @__PURE__ */ s.jsxs("p", { children: [
          a === 1 ? "Käytä aiemmin muistista soitettua melodiaa omien fraasien lähtökohtana. " : "Kuuntele mallifraasi. ",
          "Käynnistä sitten Am-tausta ilman sähkökitaraa ja soita aluksi vain 2–3 eri säveltä. Halutessasi voit kytkeä mallikitaran mukaan kesken toiston. Kokeile taukoja, toistoa ja pitkää lopetussäveltä A."
        ] }),
        m === 2 && /* @__PURE__ */ s.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Asteikon toiston tempo", children: [
          /* @__PURE__ */ s.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Hidasta tempoa 5 BPM",
              disabled: A <= Vo,
              onClick: () => re(A - 5),
              children: "− 5"
            }
          ),
          /* @__PURE__ */ s.jsxs("output", { "aria-live": "polite", "aria-label": "Nykyinen tempo", children: [
            A,
            " BPM"
          ] }),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Nopeuta tempoa 5 BPM",
              disabled: A >= Bo,
              onClick: () => re(A + 5),
              children: "+ 5"
            }
          ),
          A !== sr && /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => re(sr),
              children: "Palauta 75 BPM"
            }
          ),
          /* @__PURE__ */ s.jsx("small", { children: "Yksi sävel / isku. Voit säätää myös toiston aikana." })
        ] }),
        m !== 3 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": w === "loop",
              onClick: () => w === "loop" ? ee() : void N("loop"),
              children: w === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          a !== 1 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => w === "phrase" ? ee() : void N("phrase"), children: w === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: w === "loop" ? ce && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Pe(ce.midi, !1, !0)} · ${Xt[ce.string]}-kieli, nauha ${ce.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: B }),
        m >= 1 && m <= 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          m === 2 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((G) => !G), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ie(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ s.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              lf.map((G) => /* @__PURE__ */ s.jsxs("label", { children: [
                /* @__PURE__ */ s.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: G.value,
                    checked: C === G.value,
                    onChange: () => P(G.value)
                  }
                ),
                /* @__PURE__ */ s.jsx("span", { children: G.label })
              ] }, G.value))
            ] }),
            a !== 1 && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
              N("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ s.jsx(ui, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: w, caption: `A-mollipentatoninen, positio ${a}` }),
          /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? lf.find((G) => G.value === C).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(ui, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: w, caption: `Position ${a} sävelet` }),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        a === 1 && (m === 1 || m === 2) && /* @__PURE__ */ s.jsx(
          Zo,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: ee,
            stopHandleRef: $
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ s.jsx(Kf, {}, a),
        /* @__PURE__ */ s.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ s.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: y, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      m === 4 && /* @__PURE__ */ s.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ s.jsx("h3", { children: a === 1 ? "Valmis seuraavaan positioon" : a === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ s.jsx("p", { children: a === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : a === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ie(2), children: "Kertaa muistiharjoitus" }),
        a === 1 ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => fe(2), children: "Siirry positioon 2 →" }) : a === 2 ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: Se, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => fe(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ s.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        f[1] < 4 ? "🔒 Positio 2" : f[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        f[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Cn(Na) < 4 ? "🔒 Positio 3" : f[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const zv = ["ionian", "aeolian"], ir = {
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
      Fe(4, 3),
      Fe(4, 5),
      Fe(3, 2),
      Fe(3, 3),
      Fe(3, 5),
      Fe(2, 2),
      Fe(2, 4),
      Fe(2, 5)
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
      Fe(5, 5),
      Fe(5, 7),
      Fe(5, 8),
      Fe(4, 5),
      Fe(4, 7),
      Fe(4, 8),
      Fe(3, 5),
      Fe(3, 7)
    ],
    phrase: [45, 48, 52, 55, 57, 55, 52, 48, 45],
    accompaniment: [45, 48, 52, 48]
  }
}, Xf = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", Zf = "musiikin-kartta:moodipolku:active:v1", Vv = (r) => {
  const a = ir[r].positions;
  return [...a, ...a.slice(1, -1).reverse()];
}, Bv = (r) => [...Vv(r), ir[r].positions[0]], of = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ea(r) {
  try {
    const a = Number(localStorage.getItem(Xf(r)));
    return Number.isInteger(a) ? Math.max(0, Math.min(5, a)) : 0;
  } catch {
    return 0;
  }
}
function uf() {
  try {
    return localStorage.getItem(Zf) === "aeolian" && Ea("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function Kv({ onBack: r }) {
  const [a, o] = _.useState(uf), [d, c] = _.useState(() => ({
    ionian: Ea("ionian"),
    aeolian: Ea("aeolian")
  })), [f, p] = _.useState(() => Ea(uf())), [m, S] = _.useState(null), [M, v] = _.useState(null), [g, C] = _.useState(!1), [P, A] = _.useState("roots"), [x, w] = _.useState(""), [V, T] = _.useState(null), [U, B] = _.useState(null), z = _.useRef(new ls()), F = _.useRef(0), O = _.useRef(null), $ = ir[a], re = Bv(a), ee = m === "scale" && M !== null ? re[M] : null;
  function xe() {
    O.current?.(), F.current++, z.current.stop(), S(null), v(null);
  }
  _.useEffect(() => {
    const y = () => {
      document.hidden && (F.current++, z.current.stop(), S(null), v(null));
    };
    return document.addEventListener("visibilitychange", y), () => {
      document.removeEventListener("visibilitychange", y), F.current++, z.current.stop();
    };
  }, []);
  async function Ee(y, ie, fe = !1) {
    O.current?.();
    const Se = ++F.current;
    z.current.stop(), v(null), w(""), S(y);
    try {
      const G = fe ? await z.current.loop(ie, void 0, 75) : await z.current.play(ie, (K) => {
        Se === F.current && y === "scale" && v(K);
      });
      return Se === F.current && G;
    } catch (G) {
      return Se === F.current && w(La(G)), !1;
    } finally {
      Se === F.current && (S(null), v(null));
    }
  }
  function J(y) {
    y > d[a] || (xe(), p(y), T(null), B(null), C(!1), A("roots"), w(""));
  }
  function ce() {
    xe();
    const y = Math.min(5, f + 1);
    if (p(y), T(null), B(null), C(!1), A("roots"), y > d[a]) {
      c((ie) => ({ ...ie, [a]: y }));
      try {
        localStorage.setItem(Xf(a), String(y));
      } catch {
      }
    }
  }
  function H(y) {
    if (!(y === "aeolian" && d.ionian < 5)) {
      xe(), o(y), p(d[y]), T(null), B(null), C(!1), A("roots"), w("");
      try {
        localStorage.setItem(Zf, y);
      } catch {
      }
    }
  }
  async function ue() {
    xe(), B(null), T(null);
    const y = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Ee("comparison", ir[y].phrase) && T(y);
  }
  const le = (y) => Ve(y) === $.tonic, W = $.positions.filter((y) => f < 2 ? !0 : f === 2 ? g && le(y.midi) : f === 4 ? P === "all" || P === "roots" && le(y.midi) : !1).map((y) => ({
    ...y,
    label: f === 2 || f === 4 && P === "roots" ? $.tonicName : Pe(y.midi),
    kind: ee?.string === y.string && ee.fret === y.fret ? "playing" : le(y.midi) ? "answer" : "shape"
  })), oe = [...new Set($.positions.map((y) => y.string))], q = Math.min(...$.positions.map((y) => y.fret)), N = Math.max(...$.positions.map((y) => y.fret));
  return /* @__PURE__ */ s.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
      xe(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ s.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      zv.indexOf(a) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ s.jsxs("h2", { id: "mode-path-title", children: [
      $.title,
      " · ",
      $.alias
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: $.explanation }),
    /* @__PURE__ */ s.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ s.jsx("strong", { children: $.noteNames }),
      " · Pohjasävel ",
      $.tonicName,
      " · Yksi oktaavi"
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava moodi", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": a === "ionian", onClick: () => H("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": a === "aeolian",
          disabled: d.ionian < 5,
          onClick: () => H("aeolian"),
          children: [
            "2. A-aiolinen ",
            d.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ s.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      of.map((y, ie) => /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: f === ie ? "journey-step current" : "journey-step",
          "aria-current": f === ie ? "step" : void 0,
          disabled: ie > d[a],
          onClick: () => J(ie),
          children: [
            /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: ie > d[a] ? "🔒" : ie < d[a] ? "✓" : ie + 1 }),
            /* @__PURE__ */ s.jsx("span", { children: y })
          ]
        },
        y
      )),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: f === 5 ? "journey-step current" : "journey-step",
          disabled: d[a] < 5,
          "aria-current": f === 5 ? "step" : void 0,
          onClick: () => J(5),
          children: [
            /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: d[a] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ s.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { id: "mode-lesson-title", children: f === 5 ? "Moodi harjoiteltu" : of[f] }),
        /* @__PURE__ */ s.jsx("span", { children: f === 5 ? "Valmis" : "Harjoitus " + (f + 1) + " / 5" })
      ] }),
      f === 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          $.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ s.jsxs("p", { children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          $.contrast
        ] })
      ] }),
      f === 1 && /* @__PURE__ */ s.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      f === 2 && /* @__PURE__ */ s.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        $.tonicName,
        "-pohjasävelen, jos tarvitset vihjettä."
      ] }),
      f === 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("p", { children: [
          "Kuuntele satunnainen fraasi. Sen sävelet kuuluvat samaan C-duurin ja A-mollin säveljoukkoon. Päättele, ",
          /* @__PURE__ */ s.jsx("strong", { children: "päättyykö fraasi C:hen vai A:han" }),
          ". Tämä harjoittaa sävelkeskuksen kuulemista, ei vielä koko moodin automaattista tunnistusta."
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              disabled: m !== null,
              onClick: () => {
                ue();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          V !== null && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            Ee("comparison", ir[V].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        V !== null && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ s.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ s.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || m !== null,
                onClick: () => B("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ s.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || m !== null,
                onClick: () => B("aeolian"),
                children: "A"
              }
            )
          ] }),
          U !== null && /* @__PURE__ */ s.jsxs("p", { role: "status", children: [
            U === V ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            ir[V].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("p", { children: [
          "Soita ",
          $.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          $.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          $.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ s.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ s.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([y, ie]) => /* @__PURE__ */ s.jsxs("label", { children: [
            /* @__PURE__ */ s.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: y,
                checked: P === y,
                onChange: () => A(y)
              }
            ),
            /* @__PURE__ */ s.jsx("span", { children: ie })
          ] }, y))
        ] })
      ] }),
      f === 2 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => C((y) => !y), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      f < 3 && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? xe() : void Ee("scale", re.map((y) => y.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      f === 4 && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? xe() : void Ee("accompaniment", $.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      f < 2 && m === "scale" && ee && /* @__PURE__ */ s.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        Pe(ee.midi, !1, !0),
        " · ",
        Xt[ee.string],
        "-kieli, nauha ",
        ee.fret,
        "."
      ] }),
      f !== 3 && f !== 5 && /* @__PURE__ */ s.jsx(
        ui,
        {
          area: { strings: oe, min: q, max: N, fixed: "box" },
          marks: W,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: $.title + " – yhden oktaavin sormitus"
        }
      ),
      a === "ionian" && (f === 1 || f === 2) && /* @__PURE__ */ s.jsx(
        Zo,
        {
          pieceId: "nooa",
          stage: f === 1 ? "fingering" : "memory",
          onBeforePlay: xe,
          stopHandleRef: O
        },
        `nooa:${f}`
      ),
      x && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: x }),
      f < 5 && /* @__PURE__ */ s.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ s.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: ce, children: f === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      f === 5 && /* @__PURE__ */ s.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          $.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ s.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => J(2), children: "Kertaa muistiharjoitus" }),
        a === "ionian" && /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => H("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        a === "aeolian" && /* @__PURE__ */ s.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function Uv({ onBack: r }) {
  const [a, o] = _.useState(null);
  return a === "pentatonic" ? /* @__PURE__ */ s.jsx(Dv, { onBack: () => o(null) }) : a === "modes" ? /* @__PURE__ */ s.jsx(Kv, { onBack: () => o(null) }) : /* @__PURE__ */ s.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT" }),
    /* @__PURE__ */ s.jsx("h2", { id: "scale-tracks-title", children: "Mitä haluat opetella?" }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Valitse pentatoniset tai moodit. Voit palata valintaan milloin tahansa. Kummankin polun eteneminen tallentuu erikseen." }),
    /* @__PURE__ */ s.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "learning-card", onClick: () => o("pentatonic"), children: [
        /* @__PURE__ */ s.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ s.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Pentatoniset" }),
          /* @__PURE__ */ s.jsx("span", { children: "A-mollipentatoninen: positiot 1–3, niiden yhdistäminen, kuuntelu ja improvisointi." }),
          /* @__PURE__ */ s.jsx("small", { children: "Jatka nykyistä harjoittelua" })
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ s.jsxs("button", { type: "button", className: "learning-card", onClick: () => o("modes"), children: [
        /* @__PURE__ */ s.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "02" }),
        /* @__PURE__ */ s.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Moodit" }),
          /* @__PURE__ */ s.jsx("span", { children: "Opettele tunnistamaan sävelkeskus, soittamaan yksi oktaavi ja improvisoimaan." }),
          /* @__PURE__ */ s.jsx("small", { children: "Aloita C-joonisesta; seuraavaksi A-aiolinen" })
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const Yr = [0, 2, 4, 5, 7, 9, 11], ja = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function Hv({ onBack: r }) {
  const [a, o] = _.useState(0), [d, c] = _.useState([]), [f, p] = _.useState(!1), [m, S] = _.useState(""), [M, v] = _.useState(0), g = a >= Yr.length, C = Yr[Math.min(a, Yr.length - 1)], P = cr(ja.strings, ja.min, ja.max).filter((z) => Ve(z.midi) === C), A = P.filter((z) => !d.includes(Ue(z))), x = A.length === 0 && !g, w = !x && f ? A[0] : void 0, V = [
    ...P.filter((z) => d.includes(Ue(z))).map((z) => ({ ...z, kind: "answer", label: Pe(z.midi) })),
    ...w ? [{ ...w, kind: "anchor", label: "?" }] : []
  ];
  function T(z) {
    if (g || x) return;
    const F = Ue(z);
    if (Ve(z.midi) !== C) {
      v((re) => re + 1), S(`Valitsit sävelen ${Pe(z.midi)}. Etsi ${Pe(C)}.`);
      return;
    }
    if (d.includes(F)) {
      S("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...d, F];
    c(O), p(!1);
    const $ = P.length - O.length;
    S($ ? `Oikein! ${Pe(C)} löytyi ${Xt[z.string]}-kieleltä (${Mi(z.fret)}). Vielä ${$}.` : `Löysit kaikki ${P.length} ${Pe(C)}-säveltä tällä alueella.`);
  }
  function U() {
    x && (o((z) => z + 1), c([]), p(!1), S(""));
  }
  function B() {
    o(0), c([]), p(!1), S(""), v(0);
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Harjoitusvalikko" }),
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "SÄVELKORVA JA OTELAUTA · VAIHE 1" }),
    /* @__PURE__ */ s.jsx("h2", { id: "note-journey-title", children: "Etsi sävelet otelaudalta" }),
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsx("a", { href: "book/osa-5.html#otelauta", children: "Lue tämän harjoituksen teoria: Otelauta ja sävelet →" }) }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Etsi kaikkien seitsemän luonnollisen sävelen sijainnit nauhoilta 0–5. Aloita C-sävelestä." }),
    /* @__PURE__ */ s.jsx("div", { className: "journey-lesson", children: g ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        M ? `Vääriä valintoja yhteensä ${M}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: B, children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          "Etsi kaikki ",
          Pe(C),
          "-sävelet"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          "Sävel ",
          a + 1,
          " / ",
          Yr.length
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        Pe(C),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ s.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        d.length,
        " / ",
        P.length
      ] }),
      /* @__PURE__ */ s.jsx(
        ui,
        {
          area: ja,
          marks: V,
          onAnswer: T,
          disabled: x,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ s.jsx(
        "p",
        {
          className: x ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: m
        }
      ),
      /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
        !x && /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": f,
            onClick: () => p((z) => !z),
            children: f ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        x && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: U, children: a === Yr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const Gv = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, _o = ["C", "G", "D", "Em"], cf = ["C", "G", "D", "Em", "Am", "E", "A"], Wv = { min: 0, max: 3, fixed: "" };
function df(r) {
  const a = [...r];
  for (let o = a.length - 1; o > 0; o--) {
    const d = Math.floor(Math.random() * (o + 1));
    [a[o], a[d]] = [a[d], a[o]];
  }
  return a;
}
function Qv({ onBack: r }) {
  const [a, o] = _.useState(4), [d, c] = _.useState(() => df(_o)), [f, p] = _.useState(0), [m, S] = _.useState(null), [M, v] = _.useState([]), [g, C] = _.useState(0), P = f >= d.length, A = Gv[d[Math.min(f, d.length - 1)]], x = a === 4 ? _o : cf, w = A.frets.flatMap((O, $) => O === null ? [] : [$]), V = A.frets.flatMap((O, $) => O === null ? [$] : []), T = { ...Wv, strings: w }, U = A.frets.flatMap((O, $) => O === null ? [] : [{
    ...Fe($, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function B(O = a) {
    o(O), c(df(O === 4 ? _o : cf)), p(0), S(null), v([]), C(0);
  }
  function z(O) {
    m || P || M.includes(O) || (O === A.name ? S(O) : (v(($) => [...$, O]), C(($) => $ + 1)));
  }
  function F() {
    m && (p((O) => O + 1), S(null), v([]));
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "chord-journey", "aria-labelledby": "chord-journey-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "SOINNUT JA MUSIIKIN RAKENNE · VAIHE 1" }),
    /* @__PURE__ */ s.jsx("h2", { id: "chord-journey-title", children: "Tunnista avoin sointu" }),
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsx("a", { href: "book/osa-6.html#caged", children: "Lue tämän harjoituksen teoria: Avoimet sointumuodot →" }) }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Katso otelaudalla näkyvää avointa sointuotetta ja valitse oikea soinnun nimi. Tässä harjoituksessa ei tarvitse kuunnella tai soittaa." }),
    /* @__PURE__ */ s.jsxs("fieldset", { className: "chord-difficulty", children: [
      /* @__PURE__ */ s.jsx("legend", { children: "Tunnistettavat soinnut" }),
      /* @__PURE__ */ s.jsxs("label", { children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "radio",
            name: "chord-count",
            checked: a === 4,
            onChange: () => B(4)
          }
        ),
        " 4 sointua (C, G, D, Em)"
      ] }),
      /* @__PURE__ */ s.jsxs("label", { children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "radio",
            name: "chord-count",
            checked: a === 7,
            onChange: () => B(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "journey-lesson", children: P ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Tunnistit kaikki ",
        a,
        " sointua. ",
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => B(), children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { children: "Mikä avoin sointu?" }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          "Sointu ",
          f + 1,
          " / ",
          d.length
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ s.jsx(
        ui,
        {
          area: T,
          marks: U,
          mutedStrings: V,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ s.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: x.map((O) => /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          className: m === O ? "right" : M.includes(O) ? "wrong" : "",
          disabled: !!m || M.includes(O),
          "aria-pressed": m === O,
          onClick: () => z(O),
          children: O
        },
        O
      )) }),
      /* @__PURE__ */ s.jsx(
        "p",
        {
          className: m ? "feedback good" : M.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: m ? `Oikein! Tämä on ${A.name}-sointu.` : M.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: F, children: f === d.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const ye = (r, a) => ({ first: r, ...a ? { second: a } : {} }), ar = () => [
  ye("Gm", "F"),
  ye("Gm"),
  ye("B♭", "F"),
  ye("Gm"),
  ye("Gm", "F"),
  ye("Gm"),
  ye("E♭", "F"),
  ye("Gm")
], lr = () => [
  ye("B♭", "F"),
  ye("Gm", "Dm"),
  ye("E♭", "F"),
  ye("Gm", "Dm")
], or = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], qf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Yv = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ar(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...lr(), ye("E♭"), { ...ye("E♭"), passingBass: "F" }],
    lyrics: or,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [ye("Gm", "F"), ye("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: ar(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...lr(), ye("E♭"), ye("F")],
    lyrics: or
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [ye("Gm"), ye("Dm"), ye("F"), ye("C"), ye("Gm"), ye("Dm"), ye("E♭"), ye("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: ar(),
    lyrics: qf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...lr(), ye("E♭", "F"), ye("Gm")],
    lyrics: or
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      ye("E♭", "F"),
      { ...ye("Gm"), possibleChord: "Dm" },
      ye("E♭", "F"),
      ye("Gm", "F"),
      { ...ye("Gm"), possibleChord: "Dm" },
      ye("Gm", "F"),
      ye("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], Jv = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ar(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...lr(), ye("E♭"), ye("E♭")],
    lyrics: or
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: ar(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...lr(), ye("E♭"), ye("F")],
    lyrics: or
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [ye("Gm"), ye("Dm"), ye("F"), ye("C"), ye("Gm"), ye("Dm"), ye("E♭"), ye("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: ar(),
    lyrics: qf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...lr(), ye("B♭", "F"), ye("Gm"), ye("E♭", "F"), ye("Gm")],
    lyrics: or
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [ye("E♭", "F"), ye("Gm", "F"), ye("E♭", "F"), ye("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], dr = {
  acoustic: Yv,
  normal: Jv
}, Xv = "normal", Ko = "yksi-sointu-kaksi-askelta", qo = {
  acoustic: Ko + "-akustinen",
  normal: Ko + "-normaali"
}, eh = (r) => r === Ko || Object.values(qo).includes(r ?? "");
function Zv(r) {
  const a = Object.entries(qo).find(([, o]) => o === r);
  return a ? a[0] : null;
}
const qv = (r) => qo[r], ff = (r) => {
  const a = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
};
function eu(r, a = "acoustic") {
  const o = dr[a], d = o[r], c = o[r + 1];
  return c ? (c.start - d.start) / d.bars.length : 240 / 69;
}
function th(r, a = "acoustic") {
  const o = dr[a], d = Math.max(0, Number.isFinite(r) ? r : 0);
  let c = 0;
  for (let g = 1; g < o.length && !(d < o[g].start); g++)
    c = g;
  const f = o[c];
  let p = 0;
  for (; p + 1 < f.bars.length && d >= ss(c, p + 1, a); )
    p++;
  const m = ss(c, p, a), S = eu(c, a) / 4;
  let M = 1;
  for (; M < 4 && d >= m + M * S; ) M++;
  const v = f.bars[p];
  return {
    section: f,
    sectionIndex: c,
    barIndex: p,
    beat: M,
    chord: v.second && M >= 3 ? v.second : v.first
  };
}
function ss(r, a, o = "acoustic") {
  return dr[o][r].start + eu(r, o) * a;
}
function ek(r) {
  return dr[r].flatMap((a, o) => a.bars.flatMap((d, c) => {
    const f = ss(o, c, r), p = { section: a, sectionIndex: o, barIndex: c, part: "first", chord: d.first, time: f };
    if (!d.second) return [p];
    const m = eu(o, r) / 2;
    return [p, { ...p, part: "second", chord: d.second, time: f + m }];
  }));
}
function tk(r, a = "acoustic", o = !1) {
  const d = dr[a], c = th(r, a), f = c.section.bars[c.barIndex], p = c.beat >= 3 && f.second ? "second" : "first", m = ek(a), S = m.findIndex((P) => P.sectionIndex === c.sectionIndex && P.barIndex === c.barIndex && P.part === p), v = [
    ...m.slice(S + 1).map((P) => ({ ...P, wrapped: !1 })),
    ...o ? m.slice(0, S + 1).map((P) => ({ ...P, wrapped: !0 })) : []
  ].find((P) => P.chord !== c.chord) ?? null;
  let g = null;
  const C = c.sectionIndex === d.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!C || o)) {
    const P = C ? 0 : c.sectionIndex + 1, A = d[P], x = A.bars[0].first;
    g = {
      section: A,
      sectionIndex: P,
      firstChord: x,
      wrapped: C,
      continues: x === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function nk(r) {
  const a = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), d = a.reduce((m, S) => m + o(S), 0);
  let c = 0, f = 1 / 0, p = 0;
  for (let m = 0; m <= a.length; m++) {
    const S = Math.abs(d - 2 * p);
    (S < f || S === f && p >= d - p) && (c = m, f = S), m < a.length && (p += o(a[m]));
  }
  return [a.slice(0, c), a.slice(c)];
}
const Uo = ["Gm", "F", "B♭", "E♭", "Dm", "C"], nh = "musiikin-kartta:kappale-sointuvihjeet:v1", Ca = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, hf = {
  showChords: !0,
  level: 0,
  fadeOrder: Ca
};
function xa(r, a) {
  return !a.showChords || a.level >= a.fadeOrder[r];
}
function mf(r) {
  if (!r) return { ...hf, fadeOrder: { ...Ca } };
  try {
    const a = JSON.parse(r);
    if (!a || typeof a != "object") throw new Error("Invalid settings");
    const o = a, d = o.level, c = { ...Ca }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const p = f;
      for (const m of Uo)
        [1, 2, 3, 4].includes(p[m]) && (c[m] = p[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof d == "number" && [0, 1, 2, 3, 4].includes(d) ? d : 0,
      fadeOrder: c
    };
  } catch {
    return { ...hf, fadeOrder: { ...Ca } };
  }
}
function ik() {
  try {
    return mf(localStorage.getItem(nh));
  } catch {
    return mf(null);
  }
}
const rk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function sk(r) {
  const a = rk.exec(r.trim());
  if (!a) return r;
  const [, o, , d = "", c = ""] = a;
  return o + "5" + d + c;
}
const ak = (r, a) => a === "power" ? sk(r) : r, lk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], ok = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function uk({ version: r, position: a, loop: o = !1, onSeek: d }) {
  const [c, f] = _.useState(ik), [p, m] = _.useState(null), [S, M] = _.useState(!1), [v, g] = _.useState("full"), C = (H) => ak(H, v), P = dr[r], A = th(a, r), { section: x, sectionIndex: w, barIndex: V, beat: T, chord: U } = A, B = T >= 3 && x.bars[V].second ? "second" : "first", z = (H, ue, le) => `${r}:${H}:${ue}:${le}`, F = (H, ue) => z(x.id, H, ue), O = F(V, B), $ = xa(U, c), re = $ && p === O, ee = (H, ue, le) => !xa(H, c) || p === F(ue, le), xe = c.showChords && c.level === 0, Ee = Uo.filter((H) => xa(H, c)).length, { nextSection: J } = tk(a, r, o), ce = !!J && xa(J.firstChord, c);
  return _.useEffect(() => {
    m(null);
  }, [O]), _.useEffect(() => {
    try {
      localStorage.setItem(nh, JSON.stringify(c));
    } catch {
    }
  }, [c]), /* @__PURE__ */ s.jsxs("section", { className: "song-chord-panel", "aria-labelledby": "song-chord-heading", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ s.jsx("h3", { id: "song-chord-heading", children: "Harjoituskartta" }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        c.showChords && c.level === 0 ? "G-molli · " : "",
        "4/4 · noin 69 BPM"
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "song-hint-controls", role: "group", "aria-label": "Sointujen ja sanojen asetukset", children: [
      /* @__PURE__ */ s.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            checked: c.showChords,
            onChange: (H) => {
              f((ue) => ({ ...ue, showChords: H.target.checked })), m(null);
            }
          }
        ),
        "Näytä soinnut"
      ] }),
      /* @__PURE__ */ s.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            checked: S,
            onChange: (H) => M(H.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ s.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ s.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([H, ue]) => /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: H,
              checked: v === H,
              onChange: () => g(H)
            }
          ),
          /* @__PURE__ */ s.jsx("span", { children: ue })
        ] }, H))
      ] }),
      /* @__PURE__ */ s.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ s.jsx(
          "select",
          {
            id: "song-hint-level",
            value: c.level,
            disabled: !c.showChords,
            onChange: (H) => {
              const ue = Number(H.target.value);
              f((le) => ({ ...le, level: ue })), m(null);
            },
            children: lk.map((H) => /* @__PURE__ */ s.jsx("option", { value: H.value, children: H.label }, H.value))
          }
        )
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Ee === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Ee}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ s.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ s.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ s.jsx("div", { className: "song-fade-order", children: Uo.map((H) => /* @__PURE__ */ s.jsxs("label", { children: [
        H,
        /* @__PURE__ */ s.jsx(
          "select",
          {
            "aria-label": H + ": piilotusvaihe",
            value: c.fadeOrder[H],
            onChange: (ue) => {
              const le = Number(ue.target.value);
              f((W) => ({ ...W, fadeOrder: { ...W.fadeOrder, [H]: le } })), m(null);
            },
            children: ok.map((ue) => /* @__PURE__ */ s.jsx("option", { value: ue.value, children: ue.label }, ue.value))
          }
        )
      ] }, H)) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ s.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ s.jsx(
          "select",
          {
            id: "song-section-jump",
            value: x.id,
            onChange: (H) => {
              const ue = P.find((le) => le.id === H.target.value);
              ue && d(ue.start);
            },
            children: P.map((H) => /* @__PURE__ */ s.jsxs("option", { value: H.id, children: [
              ff(H.start),
              " · ",
              H.title
            ] }, H.id))
          }
        )
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ s.jsxs("p", { className: "song-current-chord", children: [
          $ && !re ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ s.jsx("strong", { children: $ && !re ? "?" : C(U) }),
          /* @__PURE__ */ s.jsxs("span", { children: [
            x.title,
            ", tahti ",
            V + 1,
            ", isku ",
            T,
            "/4"
          ] }),
          $ && /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(re ? null : O),
              children: re ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        J && /* @__PURE__ */ s.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ s.jsx("strong", { children: ce ? "?" : C(J.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": x.title + ": tahdit", children: x.bars.map((H, ue) => {
      const le = ue === V, W = le && (T < 3 || !H.second), oe = le && T >= 3 && !!H.second, q = ee(H.first, ue, "first"), N = H.second ? ee(H.second, ue, "second") : !1, y = (q ? C(H.first) : "sointu piilossa") + (H.second ? " " + (N ? C(H.second) : "sointu piilossa") : "") + (xe && H.passingBass ? " (basson kulku " + H.passingBass + ")" : "") + (xe && H.possibleChord ? " (" + C(H.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (le ? " active" : ""),
          "aria-pressed": le,
          "aria-label": "Tahti " + (ue + 1) + ": " + y + ". Siirry kohtaan " + ff(ss(w, ue, r)),
          onClick: () => d(ss(w, ue, r)),
          children: [
            /* @__PURE__ */ s.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              ue + 1
            ] }),
            /* @__PURE__ */ s.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ s.jsx("strong", { className: W && q ? "now" : "", children: q ? C(H.first) : "?" }),
              H.second && /* @__PURE__ */ s.jsx("strong", { className: oe && N ? "now" : "", children: N ? C(H.second) : "?" })
            ] }),
            xe && H.passingBass && /* @__PURE__ */ s.jsxs("small", { children: [
              "Basso: (",
              H.passingBass,
              "), isku 4"
            ] }),
            xe && H.possibleChord && /* @__PURE__ */ s.jsxs("small", { children: [
              "Mahdollinen (",
              C(H.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        ue
      );
    }) }),
    S ? /* @__PURE__ */ s.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ s.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ s.jsx("div", { className: "song-all-lyrics-grid", children: nk(P).map((H, ue) => /* @__PURE__ */ s.jsx("div", { className: "song-lyrics-column", children: H.map((le) => /* @__PURE__ */ s.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ s.jsx("h5", { children: le.title }),
        le.lyrics?.map((W, oe) => /* @__PURE__ */ s.jsx("p", { children: W }, oe))
      ] }, le.id)) }, ue)) }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : x.lyrics && /* @__PURE__ */ s.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ s.jsxs("h4", { children: [
        x.title,
        ": sanat"
      ] }),
      x.lyrics.map((H, ue) => /* @__PURE__ */ s.jsx("p", { children: H }, ue))
    ] }),
    xe && x.note && /* @__PURE__ */ s.jsx("p", { className: "song-chord-note", children: x.note })
  ] });
}
const ba = 7, ck = { name: "bluesasteikko", base: De.SCALES.mp.base, add: [[6, "♭5"]] }, bo = [
  {
    id: "mp",
    title: "G-mollipentatoninen",
    scale: De.SCALES.mp,
    system: "pentatonic",
    note: "G-mollipentatoninen on hyvä lähtökohta kappaleen improvisointiin. Kuuntele, miten eri sävelet sopivat kulloinkin soivaan sointuun."
  },
  {
    id: "blues",
    title: "G-bluesasteikko",
    scale: ck,
    system: "pentatonic",
    note: "Bluesille ominainen lisäsävel D♭ (♭5) on jännite- ja ohitussävel: soita se ohimennen C:n ja D:n välissä, älä jää siihen pitkäksi kohdesäveleksi."
  },
  {
    id: "aeolian",
    title: "G-luonnollinen molli (aiolinen)",
    scale: De.SCALES.aeolian,
    system: "3nps",
    note: "Kappaleen mollisävellajin kaikki seitsemän säveltä. Kitarasoolon C-soinnun aikana E♭ hankaa soinnun E-säveltä vastaan."
  }
];
function dk(r) {
  return De.scaleNotes(r).map(([a, o]) => De.noteName(ba, a, o));
}
const ih = (r) => r === "pentatonic" ? 5 : 7;
function fk(r, a, o) {
  const d = a.filter((m) => m >= 1 && m <= ih(r.system)), c = De.fingeringBoxes(ba, r.scale, r.system, d, o);
  if (r.id !== "blues") return c;
  const f = r.scale.add.map(([m]) => (ba + m) % 12), p = (m, S) => S >= 0 && S <= o && f.includes((De.OPEN_PITCHES[m] + S) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((S) => {
    const M = S.strings.map((g, C) => {
      if (!g.length) return g;
      const P = g[g.length - 1];
      return p(C, P + 1) ? [...g.slice(0, -1), P + 1] : g;
    }), v = M.flat();
    return { ...S, strings: M, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const pf = 17;
function hk({ open: r }) {
  const [a, o] = _.useState("mp"), [d, c] = _.useState({ pentatonic: [], "3nps": [] }), [f, p] = _.useState(!1), [m, S] = _.useState(!1), M = _.useRef(null), v = bo.find((w) => w.id === a) ?? bo[0], g = d[v.system], C = fk(v, g, pf), P = C.some((w) => w.positions.length > 0), A = De.renderBoard(ba, v.scale, pf, {
    automatic: !0,
    boxes: C,
    onlyBoxNotes: P && f,
    label: v.title + (g.length ? ", " + g.map((w) => "boksi " + w).join(", ") : "")
  });
  _.useEffect(() => {
    const w = M.current;
    !w || !r || C.length === 1 && De.revealPositions(w, ".box-highlight");
  }, [A, r]);
  function x(w, V) {
    c((T) => ({ ...T, [v.system]: V ? [...T[v.system], w].sort((U, B) => U - B) : T[v.system].filter((U) => U !== w) }));
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ s.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ s.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ s.jsx("select", { value: a, onChange: (w) => o(w.target.value), children: bo.map((w) => /* @__PURE__ */ s.jsx("option", { value: w.id, children: w.title }, w.id)) })
    ] }) }),
    /* @__PURE__ */ s.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ s.jsx("strong", { children: v.title }),
      /* @__PURE__ */ s.jsx("span", { children: dk(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ s.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: M,
        role: "region",
        tabIndex: 0,
        "aria-label": "Asteikko otelaudalla",
        dangerouslySetInnerHTML: { __html: A }
      }
    ),
    /* @__PURE__ */ s.jsxs("div", { className: "legend", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: "#4b2fd6", border: "2px solid #fff" } }),
        "Juurisävel G (1)"
      ] }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: "#6d4aff" } }),
        "Asteikon sävel"
      ] }),
      v.scale.add.length > 0 && /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx("span", { className: "swatch", style: { background: "#f0a13c" } }),
        v.id === "blues" ? "Bluessävel D♭ (♭5)" : "Mollin lisäsävel"
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { className: "song-box-settings", open: m, children: [
      /* @__PURE__ */ s.jsx("summary", { onClick: (w) => {
        w.preventDefault(), S((V) => !V);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ s.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ s.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: ih(v.system) }, (w, V) => V + 1).map((w) => /* @__PURE__ */ s.jsxs("label", { className: "box-toggle", "data-box": w, children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            value: w,
            checked: g.includes(w),
            onChange: (V) => x(w, V.target.checked)
          }
        ),
        " Boksi ",
        w
      ] }, v.system + w)) }),
      /* @__PURE__ */ s.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            checked: P && f,
            disabled: !P,
            onChange: (w) => p(w.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: P ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
let rh = null;
function mk() {
  return Zv(new URLSearchParams(location.search).get("kappale")) ?? rh ?? Xv;
}
function pk(r) {
  rh = r;
  const a = new URL(location.href);
  eh(a.searchParams.get("kappale")) && (a.searchParams.set("kappale", qv(r)), history.replaceState(history.state, "", a.pathname + a.search + a.hash));
}
const vk = {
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
function kf(r, a) {
  try {
    r.currentTime = a;
  } catch {
  }
}
function yf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const a = Math.floor(r);
  return String(Math.floor(a / 60)) + ":" + String(a % 60).padStart(2, "0");
}
function kk({ onBack: r }) {
  const a = _.useRef(null), o = _.useRef(null), d = _.useRef(null), c = _.useRef(0), f = _.useRef(new Bf()), p = _.useRef(null), [m, S] = _.useState(mk), M = vk[m], [v, g] = _.useState(!1), [C, P] = _.useState(!0), [A, x] = _.useState(!0), [w, V] = _.useState(!1), [T, U] = _.useState(!1), [B, z] = _.useState(!1), [F, O] = _.useState(Hp), [$] = _.useState(() => iv()), re = _.useRef(null), [ee, xe] = _.useState(""), [Ee, J] = _.useState(0), [ce, H] = _.useState(0), [ue, le] = _.useState("");
  function W(D = !1, ne) {
    const ae = a.current;
    if (ae)
      for (const de of [o.current, d.current])
        de && (!ne || de === ne) && f.current.align(ae, de, D);
  }
  function oe() {
    return [
      ["backing", a.current, !0],
      ["guitar", o.current, C],
      ["vocals", d.current, A]
    ];
  }
  function q(D = F, ne) {
    for (const [ae, de, Ne] of oe()) {
      if (!de) continue;
      const we = Ud(ae, D, ne?.[ae] ?? Ne);
      if ($ === "webaudio" && re.current?.routed(de))
        re.current.setLevel(de, we);
      else
        try {
          de.volume = Ud(ae, D);
        } catch {
        }
    }
  }
  function N(D) {
    O(D), Gp(D), q(D);
  }
  function y() {
    c.current++, a.current?.pause(), o.current?.pause(), d.current?.pause(), g(!1);
  }
  function ie(D) {
    if (D !== m) {
      p.current = null, y();
      for (const ne of [a.current, o.current, d.current])
        if (ne)
          try {
            ne.currentTime = 0;
          } catch {
          }
      J(0), H(0), le(""), S(D), pk(D);
    }
  }
  function fe(D) {
    const ne = a.current;
    if (!ne || !Number.isFinite(D)) return;
    const ae = Math.max(0, Math.min(D, Number.isFinite(ne.duration) ? ne.duration : D));
    p.current = ae, J(ae), kf(ne, ae);
  }
  function Se(D) {
    const ne = p.current;
    if (ne === null || D !== a.current || D.seeking) return;
    const ae = Number.isFinite(D.duration) ? Math.min(ne, D.duration) : ne;
    if (ae !== ne && (p.current = ae, J(ae)), Math.abs(D.currentTime - ae) < vf) return;
    const de = D.seekable;
    for (let Ne = 0; Ne < de.length; Ne++)
      if (de.start(Ne) <= ae && ae <= de.end(Ne)) {
        kf(D, ae);
        return;
      }
  }
  function G(D) {
    if (D !== a.current) return;
    const ne = p.current;
    if (ne === null)
      J(D.currentTime);
    else if (D.readyState >= 1 && !D.seeking && Math.abs(D.currentTime - ne) < vf) {
      p.current = null, W(!0);
      return;
    }
    D.paused || W();
  }
  async function K() {
    const D = a.current, ne = o.current, ae = d.current;
    if (!D || !ne || !ae) return;
    if (v) {
      y();
      return;
    }
    le("");
    const de = p.current ?? D.currentTime;
    if (Number.isFinite(D.duration) && de >= D.duration - 0.05 && fe(0), Se(D), $ === "webaudio") {
      const we = re.current ??= new av(), Le = we.unlock() && [D, ne, ae].map((Xe) => we.route(Xe)).every(Boolean);
      xe(Le ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + we.lastError);
    }
    q(), ne.muted = !C, ae.muted = !A, W(!0);
    const Ne = ++c.current;
    try {
      C || ne.pause(), A || ae.pause();
      const we = [D.play(), ...C ? [ne.play()] : [], ...A ? [ae.play()] : []];
      if (await Promise.all(we), Ne !== c.current) return;
      if (W(), g(!0), $ === "webaudio" && re.current?.routed(D)) {
        const Le = re.current;
        setTimeout(() => {
          Ne === c.current && Le.state !== "running" && le(`Ääni ei käynnistynyt (Web Audio: ${Le.state}). Pysäytä ja soita uudelleen.${Le.lastError ? " " + Le.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Ne !== c.current) return;
      y(), le("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function te(D, ne, ae) {
    if (!D) return;
    if (D.muted = !ne, !ne) {
      D.pause();
      return;
    }
    !a.current || !v || (W(!0, D), D.play().catch(() => le(ae + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function X(D) {
    P(D), q(F, { guitar: D }), te(o.current, D, "Kitararaita");
  }
  function ve(D) {
    x(D), q(F, { vocals: D }), te(d.current, D, "Lauluraita");
  }
  return _.useEffect(() => {
    const D = () => {
      document.hidden && y();
    };
    return document.addEventListener("visibilitychange", D), () => {
      document.removeEventListener("visibilitychange", D), c.current++, a.current?.pause(), o.current?.pause(), d.current?.pause(), re.current?.close();
    };
  }, []), _.useEffect(() => {
    q();
  }, [m]), /* @__PURE__ */ s.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "KAPPALEHARJOITTELU · MALLIKAPPALE 01" }),
    /* @__PURE__ */ s.jsx("h2", { id: "song-journey-title", children: "Yksi sointu, kaksi askelta" }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead song-lead", children: "Avaa sointukartta nähdäksesi soinnut ja sanat tai harjoitellaksesi sointuja muistista. Voit myös mykistää mallikitaran tai laulun ja toistaa kappaletta looppina." }),
    /* @__PURE__ */ s.jsxs("label", { className: "song-version", htmlFor: "song-version-select", children: [
      /* @__PURE__ */ s.jsx("span", { children: "Versio" }),
      /* @__PURE__ */ s.jsxs(
        "select",
        {
          id: "song-version-select",
          value: m,
          onChange: (D) => ie(D.target.value),
          children: [
            /* @__PURE__ */ s.jsx("option", { value: "normal", children: "Normaali versio" }),
            /* @__PURE__ */ s.jsx("option", { value: "acoustic", children: "Akustinen versio" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "journey-lesson song-player", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { children: "Kappaleen soitin" }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          M.label,
          " · ",
          M.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          K();
        }, children: v ? "■ Tauko" : "▶ Soita kappale" }),
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: ce > 0 ? ce : 1,
            step: 0.1,
            value: Math.min(Ee, ce > 0 ? ce : 1),
            disabled: ce <= 0,
            onChange: (D) => fe(Number(D.target.value))
          }
        ),
        /* @__PURE__ */ s.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          yf(Ee),
          " / ",
          yf(ce)
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "checkbox",
              checked: C,
              onChange: (D) => X(D.target.checked)
            }
          ),
          " Kitara kuuluu"
        ] }),
        /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "checkbox",
              checked: A,
              onChange: (D) => ve(D.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "checkbox",
              checked: w,
              onChange: (D) => V(D.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ s.jsxs("label", { className: "song-volume", "data-volume-mode": $, children: [
          /* @__PURE__ */ s.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ s.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            F > 0 && /* @__PURE__ */ s.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            F > 50 && /* @__PURE__ */ s.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: F,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": F + " %",
              onChange: (D) => N(Number(D.target.value))
            }
          ),
          /* @__PURE__ */ s.jsxs("output", { "aria-hidden": "true", children: [
            F,
            " %"
          ] })
        ] })
      ] }),
      ee && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", children: ee }),
      /* @__PURE__ */ s.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ s.jsxs("a", { href: M.download, download: M.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ s.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ s.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          M.label,
          ", koko kappale · ",
          M.downloadSize
        ] })
      ] }),
      ue && /* @__PURE__ */ s.jsx("p", { className: "backing-error", role: "alert", children: ue }),
      /* @__PURE__ */ s.jsx(
        "audio",
        {
          ref: a,
          src: M.backing,
          preload: "metadata",
          loop: w,
          onLoadedMetadata: (D) => {
            D.currentTarget === a.current && (H(D.currentTarget.duration), Se(D.currentTarget));
          },
          onProgress: (D) => Se(D.currentTarget),
          onCanPlay: (D) => Se(D.currentTarget),
          onTimeUpdate: (D) => G(D.currentTarget),
          onEnded: (D) => {
            D.currentTarget !== a.current || D.currentTarget.loop || (p.current = null, o.current?.pause(), d.current?.pause(), g(!1), J(D.currentTarget.duration));
          },
          onPause: (D) => {
            D.currentTarget === a.current && g(!1);
          },
          onError: () => le(M.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
        },
        m + "-backing"
      ),
      /* @__PURE__ */ s.jsx(
        "audio",
        {
          ref: o,
          src: M.guitar,
          preload: "metadata",
          muted: !C,
          loop: w,
          onLoadedMetadata: () => {
            a.current?.paused && W(!0);
          },
          onError: () => le(M.label + ": kitararaita puuttuu tai ei lataudu.")
        },
        m + "-guitar"
      ),
      /* @__PURE__ */ s.jsx(
        "audio",
        {
          ref: d,
          src: M.vocals,
          preload: "metadata",
          muted: !A,
          loop: w,
          onLoadedMetadata: () => {
            a.current?.paused && W(!0);
          },
          onError: () => le(M.label + ": lauluraita puuttuu tai ei lataudu.")
        },
        m + "-vocals"
      )
    ] }),
    /* @__PURE__ */ s.jsxs("details", { className: "song-chart-collapse", open: T, children: [
      /* @__PURE__ */ s.jsx("summary", { onClick: (D) => {
        D.preventDefault(), U((ne) => !ne);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ s.jsx(uk, { version: m, position: Ee, loop: w, onSeek: fe })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { className: "song-scales-collapse", open: B, children: [
      /* @__PURE__ */ s.jsx("summary", { onClick: (D) => {
        D.preventDefault(), z((ne) => !ne);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ s.jsx(hk, { open: B })
    ] })
  ] });
}
const Ho = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Ta = (r, a = 1) => r.toFixed(a).replace(".", ",").replace("-", "−"), sh = (r) => {
  const a = Math.round(r);
  return (a > 0 ? "+" : a < 0 ? "−" : "±") + Math.abs(a);
}, Go = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function yk(r, a, o, d) {
  if (d) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${Go(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
      return [`Viritä kitara. Sävel hyväksytään, kun poikkeama on enintään ±${a.cents} senttiä.`];
    case "pitch":
      return [`Mikrofoni toimii. Harjoituksessa sävel hyväksytään, kun se soi vakaana ${a.stability} ms.`];
    default:
      return [];
  }
}
function ah({ frame: r, threshold: a }) {
  const o = r?.rms ?? 0, d = ur(o), c = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= a ? "over" : "under";
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, d)),
      "aria-valuetext": `${Ta(Math.max(-60, d), 0)} desibeliä${o >= a ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "meter-fill", style: { width: `${Yd(o) * 100}%` } }),
        /* @__PURE__ */ s.jsx("div", { className: "meter-threshold", style: { left: `${Yd(a) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function gk({ mic: r, frame: a, heard: o, s: d, now: c }) {
  const f = Gf(r.phase, a), p = o && c - o.at < 1500 ? o : null, m = f === "pitch" || f === "untuned" || p ? p ? `Kuulen: ${Pe(p.midi, d.flats, !0)} · ${sh(p.cents)} senttiä${p.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : Ho[f];
  return /* @__PURE__ */ s.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ s.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ s.jsx(ah, { frame: a, threshold: d.minRms })
  ] });
}
function jk({ mic: r, frame: a, heard: o, accepted: d, now: c, s: f, change: p, devices: m, locked: S, calibrating: M, calibration: v, onTest: g, onStop: C, onCalibrate: P }) {
  const A = _.useId(), x = Gf(r.phase, a), w = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", V = r.phase === "on", T = o && c - o.at < 1500 ? o : null, U = T && (x === "pitch" || x === "untuned"), B = V && (a?.peak ?? 0) >= 0.98, z = r.phase === "error" ? [] : yk(x, f, r.info, B), F = !f.device || m.some(($) => $.deviceId === f.device), O = ($, re) => p({ ...f, [$]: re });
  return /* @__PURE__ */ s.jsxs("section", { className: "mic-panel", "aria-labelledby": `${A}-title`, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ s.jsx("h2", { id: `${A}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ s.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ s.jsxs("p", { className: `mic-state ${x}`, "data-testid": "mic-state", "data-reading": x, children: [
      /* @__PURE__ */ s.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : Ho[x],
      x === "pitch" && T ? ` ${Pe(T.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${Go(r.info)}.` : r.phase === "error" ? r.error : Ho[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    V && /* @__PURE__ */ s.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ s.jsxs("dd", { "data-testid": "mic-device", children: [
          Go(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(a?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          /* @__PURE__ */ s.jsx(ah, { frame: a, threshold: f.minRms }),
          /* @__PURE__ */ s.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Ta(Math.max(-60, ur(a?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ s.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: T ? Pe(T.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-frequency", children: T ? `${Ta(T.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-cents", children: T ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          sh(T.cents),
          " senttiä",
          /* @__PURE__ */ s.jsx("span", { className: `cents ${T.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, T.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-clarity", children: T ? `${Math.round(T.clarity * 100)} %` : a?.clarity !== void 0 && x === "noise" ? `${Math.round(a.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    V && d && c - d.timestamp < 4e3 && /* @__PURE__ */ s.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Pe(d.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && V && /* @__PURE__ */ s.jsx("ul", { className: "mic-advice", children: z.map(($) => /* @__PURE__ */ s.jsx("li", { children: $ }, $)) }),
    r.phase === "error" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
      w ? /* @__PURE__ */ s.jsx("button", { type: "button", onClick: C, children: "Lopeta testi" }) : /* @__PURE__ */ s.jsx("button", { type: "button", className: f.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: S, onClick: g, children: "Testaa mikrofoni" }),
      w && V && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: M, onClick: P, children: M ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    S && r.purpose !== "test" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ s.jsxs("fieldset", { className: "plain", disabled: S, children: [
        /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsx("label", { htmlFor: `${A}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ s.jsxs("select", { id: `${A}-device`, value: f.device, onChange: ($) => O("device", $.target.value), children: [
              /* @__PURE__ */ s.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !F && /* @__PURE__ */ s.jsx("option", { value: f.device, children: "Aiemmin valittu laite" }),
              m.map(($, re) => /* @__PURE__ */ s.jsx("option", { value: $.deviceId, children: $.label || `Äänitulo ${re + 1}` }, $.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-rms`, children: [
              "Äänikynnys · ",
              Ta(ur(f.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: f.minRms, onChange: ($) => O("minRms", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(f.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: f.clarity, onChange: ($) => O("clarity", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-stability`, children: [
              "Vakaa sävel vähintään · ",
              f.stability,
              " ms"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-stability`, type: "range", min: "120", max: "800", step: "20", value: f.stability, onChange: ($) => O("stability", Number($.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-cents`, children: [
              "Vireen toleranssi · ±",
              f.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-cents`, type: "range", min: "10", max: "45", step: "1", value: f.cents, onChange: ($) => O("cents", Number($.target.value)) })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
          m.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
const xk = (r) => r.mode === "scale" ? De.scaleNotes(De.SCALES[r.scale]) : Ti[r.mode === "caged" ? "maj" : r.chord].tones, gf = (r, a) => xk(r).find(([o]) => o === a)?.[1], lh = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Sk = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function wk(r, a) {
  return a.choices === "note" ? "Valitse sävelnimi." : a.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Nk(r, a, o, d, c) {
  return a.choices === "degree" ? `Oikein! ${qr(r.root, a.interval, a.degree)} on ${a.degree}. aste.` : lh(r) ? `Oikein! ${a.degree}. aste on ${qr(r.root, a.interval, a.degree)}.` : r.mode === "interval" ? `Oikein! ${Pe(a.reference, r.flats, !0)} → ${a.name} on ${es[a.interval]} ${Sk(a)}.` : r.mode === "notes" ? o === "board" && c ? `Oikein! ${Pe(c.midi, r.flats)} on ${Sf[c.string]}: ${Mi(c.fret)}.` : `Oikein! Soitit sävelen ${Pe(d, r.flats, !0)}.` : `Oikein! Sävel oli ${a.name}.`;
}
function Ek(r, a, o, d, c) {
  if (o === "note") return `Ei ${Pe(d, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${gf(r, d) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Ve(c.midi) === Ve(a.midi);
  if (r.mode === "notes")
    return c.string !== a.position.string ? `Tuo on ${Xt[c.string]}-kieli. Etsi sävel ${Yo[a.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${a.name}.` : `Tuo on ${Pe(c.midi, r.flats)}. Etsi ${a.name}.`;
  if (lh(r)) {
    const p = Ve(c.midi - r.root), m = gf(r, p), S = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? f && a.check === "pitch" && c.midi !== a.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${a.name}.` : f ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${a.degree}. aste sen sisältä.` : `Tuo on ${qr(r.root, p, m)} eli ${m}. aste. Etsi ${a.degree}. aste.` : `Tuo on ${Pe(c.midi, r.flats)}, joka ei kuulu ${S}. Etsi ${a.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Pe(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Ck(r, a, o) {
  const d = Pe(o, r.flats, !0);
  return Ve(o) === Ve(a.midi) ? `Kuulin sävelen ${d}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${d}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function oh(r, a = !1) {
  const o = r.split(":"), d = (p) => Number(o[p]), c = (...p) => p.every((m) => Number.isInteger(d(m))), f = (p, m) => Xt[p] ? `${Xt[p]}-kieli, ${Mi(m)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? f(d(1), d(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${Pe(d(1), a)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${Pe(d(1), a, !0)}` : c(1, 2) && f(d(1), d(2)) ? `Kuule ja toista: ${f(d(1), d(2))}` : null;
    case "interval":
      return c(1) && es[d(1)] ? `${es[d(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const p = o[2];
      if (!c(1, 3) || !Ti[p]) return null;
      const m = Ti[p].tones.find(([S]) => S === d(3))?.[1];
      return m ? `${wf(d(1), p)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const p = De.SCALES[o[2]];
      if (!c(1) || !p) return null;
      const m = `${oi(d(1))}-${p.name}`;
      if (o.length === 5 && c(3)) {
        const S = De.scaleNotes(p).find(([M]) => M === d(3))?.[1];
        return S ? `${m}: ${S}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && f(d(3), d(4)) ? `${m}: ${f(d(3), d(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const p = `${oi(d(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && c(3)) {
        const m = Ti.maj.tones.find(([S]) => S === d(3))?.[1];
        return m ? `${p}: ${m}. aste` : null;
      }
      return c(3, 4) && f(d(3), d(4)) ? `${p}: ${f(d(3), d(4))}` : null;
    }
    default:
      return null;
  }
}
function jf(r) {
  return Object.entries(r).flatMap(([a, o]) => {
    const [d, c, f, ...p] = a.split(":");
    return !p.length || !["solo", "guided"].includes(f) ? [] : [{ key: a, input: d, check: c, guided: f === "guided", item: p.join(":"), mode: p[0], stat: o }];
  });
}
const Wo = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Tk = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Mk(r) {
  const a = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${rr(r.mode)}${r.hints ? ` · ${Aa[r.hints].title}` : ""} · ${a} · keskimäärin ${Wo(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function _k({ store: r, s: a, locked: o, changed: d }) {
  const [c, f] = _.useState(""), p = _.useRef(null), { recent: m, sessions: S, stats: M } = r.data, v = _i(a), g = _f(a), C = [...new Set(m.map((T) => T.mode))].map((T) => {
    const U = m.filter((B) => B.mode === T);
    return { mode: T, ...Oo(U), last: Math.max(...U.map((B) => B.at)) };
  }).sort((T, U) => U.last - T.last), P = jf(M).filter((T) => !T.guided && T.mode === a.mode && T.input === v && T.check === g && T.stat.attempts >= 3).map((T) => ({ ...T, score: Jo(T.stat), text: oh(T.item, a.flats) })).filter((T) => T.text && T.score < 0.8).sort((T, U) => T.score - U.score).slice(0, 5), A = jf(M).reduce((T, U) => T + U.stat.attempts, 0);
  function x() {
    const T = new Blob([JSON.stringify(r.data, null, 2)], { type: "application/json" }), U = URL.createObjectURL(T), B = document.createElement("a");
    B.href = U, B.download = "musiikin-kartta-harjoittelu.json", B.click(), setTimeout(() => URL.revokeObjectURL(U), 1e3);
  }
  async function w(T) {
    if (T)
      try {
        const U = await T.text();
        if (A && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(U), f(r.warning ? "" : "Varmuuskopio palautettu."), d();
      } catch {
        f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        p.current && (p.current.value = "");
      }
  }
  async function V() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (await r.clearProgress(), f(r.warning ? "" : "Harjoitustulokset poistettu."), d());
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    A === 0 ? /* @__PURE__ */ s.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { children: [
        A,
        " vastattua kysymystä · ",
        S.length,
        " harjoituskertaa. ",
        /* @__PURE__ */ s.jsx("strong", { children: "Itsenäisesti" }),
        " tarkoittaa vastausta ilman vihjettä, ",
        /* @__PURE__ */ s.jsx("strong", { children: "heti oikein" }),
        " oikeaa vastausta ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "fret-scroll", children: /* @__PURE__ */ s.jsxs("table", { className: "summary-table", children: [
        /* @__PURE__ */ s.jsx("caption", { children: "Viimeisimmät vastaukset harjoituksittain" }),
        /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { children: [
          /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Harjoitus" }),
          /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Vastauksia" }),
          /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Itsenäisesti heti oikein" }),
          /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Vihjeen kanssa" }),
          /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Keskiaika" })
        ] }) }),
        /* @__PURE__ */ s.jsx("tbody", { children: C.map((T) => /* @__PURE__ */ s.jsxs("tr", { children: [
          /* @__PURE__ */ s.jsx("th", { scope: "row", children: rr(T.mode) }),
          /* @__PURE__ */ s.jsx("td", { children: T.count }),
          /* @__PURE__ */ s.jsx("td", { children: T.solo ? `${T.soloFirst}/${T.solo} · ${Math.round(T.soloFirst / T.solo * 100)} %` : "–" }),
          /* @__PURE__ */ s.jsx("td", { children: T.guided }),
          /* @__PURE__ */ s.jsx("td", { children: Wo(T.ms / T.count) })
        ] }, T.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ s.jsx("h3", { children: "Seuraavaksi" }),
    P.length ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        rr(a.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ s.jsx("ul", { children: P.map((T) => /* @__PURE__ */ s.jsxs("li", { children: [
        T.text,
        " · viime aikoina ",
        Math.round(is(T.stat) * 100),
        " % heti oikein · ",
        Wo(rs(T.stat))
      ] }, T.key)) })
    ] }) : /* @__PURE__ */ s.jsx("p", { children: A ? `Harjoituksessa ${rr(a.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Tk[a.input],
        ") ja tarkistuksella (",
        a.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ s.jsx(_p, { area: { strings: a.strings, min: a.min, max: a.max, fixed: "" }, stats: M, input: a.input, check: a.check, flats: a.flats })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      S.length ? /* @__PURE__ */ s.jsx("ul", { children: S.slice(-10).reverse().map((T) => /* @__PURE__ */ s.jsx("li", { children: Mk(T) }, T.id)) }) : /* @__PURE__ */ s.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ s.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", onClick: x, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", disabled: o, onClick: () => p.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ s.jsx("input", { ref: p, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (T) => {
          w(T.target.files?.[0]);
        } }),
        /* @__PURE__ */ s.jsx("button", { type: "button", disabled: o || !A, onClick: V, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ s.jsx("p", { role: "status", children: c })
    ] }),
    r.warning && /* @__PURE__ */ s.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function bk() {
  try {
    return new Fd(localStorage, navigator.locks);
  } catch {
    return new Fd();
  }
}
const xf = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Ak = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Pk = [0, 2, 4, 5, 7, 9, 11];
function Lk(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Rk() {
  const [r] = _.useState(bk), [a, o] = _.useState(() => vp(location.search, r.data.settings)), [, d] = _.useReducer((R) => R + 1, 0);
  _.useEffect(() => r.subscribe(d), [r]);
  const c = _.useRef(null), f = _.useRef(new Tv()), p = _.useRef(new ls()), m = _.useRef(0), S = _.useRef(), M = _.useRef(), v = _.useRef(null), g = _.useRef(0), C = _.useRef(null), P = _.useRef(a);
  P.current = a;
  const [A, x] = _.useState({ phase: "off", purpose: "none" }), w = _.useRef(A), V = (R) => {
    w.current = R, x(R);
  }, [T, U] = _.useState(null), [B, z] = _.useState(null), [F, O] = _.useState(null), [$, re] = _.useState(0), [ee, xe] = _.useState([]), [Ee, J] = _.useState(!1), [ce, H] = _.useState(!1), [ue, le] = _.useState(""), [W, oe] = _.useState("info"), [q, N] = _.useState(""), [y, ie] = _.useState(0), [fe, Se] = _.useState([]), [G, K] = _.useState([]), [te, X] = _.useState(null), [ve, D] = _.useState(!1), [ne, ae] = _.useState(""), [de, Ne] = _.useState(""), [we, Le] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : eh(R.get("kappale")) ? "songs" : zp(R.get("polku"));
  }), [Xe, He] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.get("polku") === "otelauta" && R.get("harjoitus") === "savelten-etsinta";
  });
  function et() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), He(!0);
  }
  function st() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), He(!1);
  }
  function gt() {
    Le(null), He(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Ye = () => {
    dv().then(xe).catch(() => {
    });
  };
  function Ie() {
    clearTimeout(M.current), v.current = null, D(!1);
  }
  function Ze() {
    U(null), z(null), O(null);
  }
  function mt() {
    f.current.stop(), Ie(), V({ phase: "off", purpose: "none" }), Ze();
  }
  async function Zt(R) {
    if (f.current.active && w.current.phase === "on")
      return Ie(), V({ ...w.current, purpose: R }), f.current.rearm(), !0;
    V({ phase: "requesting", purpose: R }), Ze();
    try {
      const me = await f.current.start(P.current.device, {
        ...xf(P.current),
        onFrame: (Be) => Lt.current.frame(Be),
        onStableNote: (Be) => Lt.current.stable(Be)
      }, () => Lt.current.lost());
      return me ? (V({ phase: "on", purpose: R, info: me }), Ye(), !0) : !1;
    } catch (me) {
      return V({ phase: "error", purpose: "none", error: Cv(me) }), !1;
    }
  }
  function It(R) {
    v.current?.push(R.rms);
    const me = performance.now();
    me - g.current < 66 || (g.current = me, U(R), re(me), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: me }));
  }
  function qt(R) {
    w.current.purpose === "test" ? O(R) : w.current.purpose === "round" && Rt(R.midi, "mic", void 0, R.heldMs);
  }
  function Gt() {
    const R = w.current.purpose === "round";
    Ie(), Ze(), V({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const me = c.current;
    R && me && ["active", "feedback", "paused"].includes(me.phase) && (be(), H(!1), me.pause(), N("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), d());
  }
  const Lt = _.useRef({ frame: It, stable: qt, lost: Gt });
  Lt.current = { frame: It, stable: qt, lost: Gt };
  function gn(R) {
    const me = ns(R), Be = me.device !== P.current.device;
    r.settings(me, P.current), P.current = me, o(me), N(""), f.current.active && (Be && w.current.purpose === "test" ? (mt(), Zt("test")) : f.current.setOptions(xf(me)));
  }
  function Ce(R) {
    Ne(""), c.current = null, He(!1), Le(R);
  }
  function on() {
    ae(""), Zt("test");
  }
  function _e() {
    w.current.phase !== "on" || w.current.purpose !== "test" || (Ie(), v.current = [], D(!0), ae("Mitataan taustakohinaa kolme sekuntia. Älä soita."), M.current = setTimeout(() => {
      const R = v.current ?? [];
      if (Ie(), R.length < 10) {
        ae("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: me, noise: Be, loud: pt } = Mv(R);
      gn({ ...P.current, minRms: me }), ae(`Taustakohina on ${Math.round(ur(Be))} dB ja äänikynnys nyt ${Math.round(ur(me))} dB. ${pt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function be() {
    m.current++, clearTimeout(S.current), p.current.stop();
  }
  function Re(R, me) {
    const Be = [...R.results], pt = Date.now();
    return (Qe) => {
      const jt = Qe === void 0 ? Be : Be.filter((vt) => vt.at > Qe);
      if (!jt.length) return null;
      const fn = Oo(jt);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: fn.count,
        first: fn.first,
        ms: fn.ms,
        solo: fn.solo,
        soloFirst: fn.soloFirst,
        hints: R.settings.hints,
        at: pt,
        complete: me
      };
    };
  }
  async function Ge(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    be();
    const me = m.current;
    R.pause(), f.current.pause(), H(!0), oe("info"), le("Kuuntele…"), d();
    try {
      await p.current.play(R.question.sound);
    } catch {
      me === m.current && N("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    me !== m.current || c.current !== R || (R.resume(), f.current.resume(), H(!1), le(""), d());
  }
  async function at(R) {
    Se([]), K([]), X(null), N(""), ie(R.hintLevel), f.current.rearm(), oe("info"), le(""), d(), R.question?.sound.length && await Ge(R);
  }
  async function un() {
    const R = P.current, me = Lo(R);
    if (me) {
      N(me);
      return;
    }
    be();
    const Be = m.current;
    if (N(""), ae(""), Ne(""), ga(R)) {
      J(!0);
      const Qe = await Zt("round");
      if (Be !== m.current) return;
      if (J(!1), !Qe) {
        N("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else w.current.phase !== "off" && mt();
    const pt = new Dp(
      R,
      () => r.data.stats,
      (Qe) => {
        r.record(Qe, Re(pt, !1));
      }
    );
    try {
      pt.start();
    } catch (Qe) {
      w.current.purpose === "round" && mt(), N(Qe instanceof Error ? Qe.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = pt, requestAnimationFrame(() => C.current?.scrollIntoView({ block: "start", behavior: "auto" })), await at(pt);
  }
  function Nt() {
    be(), J(!1), mt();
  }
  function Rt(R, me, Be, pt = 0) {
    const Qe = c.current, jt = Qe?.question;
    if (!Qe || !jt || Qe.phase !== "active") return;
    const fn = Qe.answer(R, me, Be, pt);
    if (fn !== "ignored") {
      if (fn === "candidate")
        X(R), oe("bad"), le(Ck(Qe.settings, jt, R));
      else if (fn === "wrong")
        Be ? Se((vt) => [...vt, Be]) : K((vt) => [...vt, R]), oe("bad"), le(Ek(Qe.settings, jt, me, R, Be));
      else if (X(null), oe("good"), le(Nk(Qe.settings, jt, me, R, Be)), Qe.settings.advance) {
        const vt = m.current;
        S.current = setTimeout(() => {
          vt === m.current && Tn();
        }, me === "mic" ? 1800 : 1400);
      }
      d();
    }
  }
  async function Tn() {
    const R = c.current;
    if (!(!R || R.phase !== "feedback")) {
      be();
      try {
        R.next();
      } catch (me) {
        cn(!1), N(me instanceof Error ? me.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        cn(!0);
        return;
      }
      await at(R);
    }
  }
  function cn(R = !1) {
    be(), H(!1), J(!1), (w.current.purpose === "round" || w.current.phase === "requesting") && mt();
    const me = c.current, Be = m.current;
    me?.stop(), X(null), ie(0), Se([]), K([]), N("");
    const pt = () => {
      Be === m.current && (Ne(R ? "complete" : "stopped"), oe("info"), le(""), d());
    }, Qe = me && r.session(Re(me, R));
    Qe ? Qe.then(pt) : pt();
  }
  function Mn() {
    const R = c.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    be(), H(!1), R.pause();
    const me = w.current.purpose === "round";
    me && mt(), oe("info"), le(`Harjoitus on tauolla.${me ? " Mikrofoni on suljettu." : ""}`), d();
  }
  async function os() {
    const R = c.current;
    if (!R || R.phase !== "paused" || ce) return;
    be();
    const me = m.current;
    if (N(""), ga(R.settings)) {
      J(!0);
      const Be = await Zt("round");
      if (me !== m.current) return;
      if (J(!1), !Be) {
        N("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), oe("info"), le(""), d(), R.phase === "active" && (f.current.rearm(), R.question?.sound.length && await Ge(R));
  }
  function fr(R) {
    const me = c.current;
    !me || me.phase !== "active" || (me.useHint(R), ie(R), d());
  }
  const di = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  di.current = {
    hidden: () => {
      const R = c.current;
      R && ["active", "feedback"].includes(R.phase) || ce ? Mn() : w.current.phase !== "off" && w.current.phase !== "error" && (be(), J(!1), mt());
    },
    restored: () => {
      J(!1), H(!1), V({ phase: "off", purpose: "none" }), Ze(), d();
    }
  }, _.useEffect(() => {
    Ye();
    const R = () => Ye();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const me = () => {
      m.current++, clearTimeout(S.current), clearTimeout(M.current), f.current.stop(), p.current.stop(), Ev(), c.current?.pause();
    }, Be = () => {
      document.hidden && di.current.hidden();
    }, pt = (Qe) => {
      Qe.persisted && di.current.restored();
    };
    return document.addEventListener("visibilitychange", Be), window.addEventListener("pagehide", me), window.addEventListener("pageshow", pt), () => {
      me(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Be), window.removeEventListener("pagehide", me), window.removeEventListener("pageshow", pt);
    };
  }, []);
  const Ai = _.useRef(null), fi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${ce}`;
  _.useEffect(() => {
    const R = c.current, me = C.current, Be = document.activeElement;
    !R || !me || !(Be === document.body || me.contains(Be)) || (R.phase === "feedback" ? Ai.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !ce && (Be === document.body || Be === Ai.current) && me.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [fi]);
  const $e = c.current, Je = !!$e && ["active", "paused", "feedback"].includes($e.phase), tt = Je ? $e.settings : a, dt = Je ? $e.question : void 0, Dt = !!dt && !!$e?.answered, dn = Je && $e.phase === "paused" && !ce && !Dt, Dn = Je && $e.phase === "active" && !ce, hr = Je ? null : Lo(a), mr = Je || Ee, us = bi(tt), _n = Ap(tt), zn = dt && !Dt ? y : 0, Pi = dt ? Ip(tt, dt, Dt ? 2 : zn) : { marks: [], text: "" }, cs = [...new Map([...Pi.marks, ...Dt ? [] : fe.map((R) => ({ ...R, label: Pe(R.midi, tt.flats), kind: "wrong" }))].map((R) => [Ue(R), R])).values()], ds = Je && ga(tt), fs = !!dt && !dn && (dt.choices === "position" || cs.length > 0), Et = $e ? Oo($e.results) : null, hs = !$e || tt.hints !== "fade" ? "" : $e.index <= 3 ? " · vastaus näkyy" : $e.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", ms = $e && !Je ? $e.results.filter((R) => R.errors > 0 || R.hint) : [], [Ra, lt] = Lk(tt), Vn = /* @__PURE__ */ s.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ s.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ s.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), jn = r.data.notice === "hints-default" && /* @__PURE__ */ s.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
    /* @__PURE__ */ s.jsxs("p", { children: [
      /* @__PURE__ */ s.jsx("strong", { children: "Harjoittelutapa on muuttunut." }),
      " Oikea kohta ei enää näy heti kysymyksen alussa: tapa on nyt ",
      /* @__PURE__ */ s.jsx("em", { children: "Testaa osaamistasi" }),
      ", ja vihjeen saa pyytämällä. Aiemmat tuloksesi ja muut asetuksesi ovat tallessa. Jos haluat vihjeet takaisin, valitse ",
      /* @__PURE__ */ s.jsx("em", { children: "Opettele" }),
      " tai ",
      /* @__PURE__ */ s.jsx("em", { children: "Vähennä vihjeitä" }),
      "."
    ] }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
      r.dismissNotice(), d();
    }, children: "Selvä" })
  ] });
  return !Je && we === null ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(Bp, { onSelect: Ce })
  ] }) : !Je && we === "scales" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(Uv, { onBack: gt })
  ] }) : !Je && we === "ear" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    Xe ? /* @__PURE__ */ s.jsx(Hv, { onBack: st }) : /* @__PURE__ */ s.jsx(Kp, { onBack: gt, onNotes: et })
  ] }) : !Je && we === "chords" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(Qv, { onBack: gt })
  ] }) : !Je && we === "songs" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(kk, { onBack: gt })
  ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsxs("a", { href: Ra, children: [
      "Lue tämän harjoituksen teoria: ",
      lt,
      " →"
    ] }) }),
    we !== "legacy" && /* @__PURE__ */ s.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
        Je && cn(), gt();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ s.jsx("h2", { children: we === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ s.jsx("p", { children: we === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    Je ? /* @__PURE__ */ s.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ s.jsx("strong", { children: rr(tt.mode) }),
      " · ",
      Vd(tt)
    ] }) : we === "legacy" ? /* @__PURE__ */ s.jsx(Bd, { s: a, change: gn, locked: mr, problem: hr }) : /* @__PURE__ */ s.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ s.jsx(Bd, { s: a, change: gn, locked: mr, problem: hr })
    ] }),
    !Je && (we === "legacy" || ga(a)) && /* @__PURE__ */ s.jsx(
      jk,
      {
        mic: A,
        frame: T,
        heard: B,
        accepted: F,
        now: $,
        s: a,
        change: gn,
        devices: ee,
        locked: Ee,
        calibrating: ve,
        calibration: ne,
        onTest: on,
        onStop: mt,
        onCalibrate: _e
      }
    ),
    /* @__PURE__ */ s.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: C, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h2", { id: "session-title", children: rr(tt.mode) }),
        /* @__PURE__ */ s.jsx("span", { "data-testid": "round-status", children: Je ? `Kysymys ${$e.index}${$e.total ? " / " + $e.total : " · vapaa harjoittelu"} · ${Aa[tt.hints].title}${hs}${$e.phase === "paused" && !ce ? " · tauolla" : ""}` : de === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !Je && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        $e && $e.results.length > 0 && Et ? /* @__PURE__ */ s.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ s.jsx("h3", { children: de === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
          /* @__PURE__ */ s.jsxs("dl", { children: [
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx("dt", { children: "Itsenäisesti heti oikein" }),
              /* @__PURE__ */ s.jsx("dd", { "data-testid": "summary-solo", children: Et.solo ? `${Et.soloFirst} / ${Et.solo}` : "–" })
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx("dt", { children: "Vihjeen kanssa" }),
              /* @__PURE__ */ s.jsx("dd", { "data-testid": "summary-guided", children: Et.guided })
            ] }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsx("dt", { children: "Keskimääräinen aika" }),
              /* @__PURE__ */ s.jsx("dd", { children: Ak(Et.ms / Et.count) })
            ] })
          ] }),
          Et.solo === 0 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          ms.length > 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ s.jsx("ul", { children: [...new Set(ms.map((R) => oh(R.item, a.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ s.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ s.jsx("p", { className: "question idle", children: Vd(a) }),
        /* @__PURE__ */ s.jsx("div", { className: "action-row", children: Ee ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Nt, children: "Peru" })
        ] }) : /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !!hr, onClick: () => {
          un();
        }, children: $e?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !$e && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      Je && dt && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : dt.prompt }),
        /* @__PURE__ */ s.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : ce ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : wk(tt, dt) }),
        $e.hintLevel > 0 && !Dt && /* @__PURE__ */ s.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: tt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        ds && /* @__PURE__ */ s.jsx(gk, { mic: A, frame: T, heard: B, s: tt, now: $ }),
        dt.choices === "note" && !dn && /* @__PURE__ */ s.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (tt.accidentals ? Array.from({ length: 12 }, (R, me) => me) : Pk).map((R) => /* @__PURE__ */ s.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Dt && R === dt.midi % 12 ? "right" : "", disabled: !Dn || G.includes(R), onClick: () => Rt(R, "note"), children: Pe(R, tt.flats) }, R)) }),
        dt.choices === "degree" && !dn && /* @__PURE__ */ s.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (tt.mode === "scale" ? De.scaleNotes(De.SCALES[tt.scale]) : Ti[tt.chord].tones).map(([R, me]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Dt && R === dt.interval ? "right" : "", disabled: !Dn || G.includes(R), onClick: () => Rt(R, "degree"), children: me }, R)) }),
        fs && /* @__PURE__ */ s.jsx(
          ui,
          {
            area: _n,
            marks: cs,
            disabled: !Dn || dt.choices !== "position" || tt.input === "mic",
            onAnswer: (R) => Rt(R.midi, "board", R),
            caption: us.fixed === "shape" ? `${tt.shape}-muodon alue` : us.fixed === "box" ? `Boksin ${tt.box} alue` : "Otelauta"
          }
        ),
        !Dt && !dn && zn > 0 && Pi.text && /* @__PURE__ */ s.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Pi.text }),
        /* @__PURE__ */ s.jsx("p", { className: `feedback ${W}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: ue }),
        te !== null && $e.phase === "active" && /* @__PURE__ */ s.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            $e.confirmWrong(), X(null), le("Kirjattu virheeksi. Etsi sävel uudelleen."), d();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ s.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        q && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: q }),
        /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          $e.phase === "feedback" && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", ref: Ai, onClick: () => {
            Tn();
          }, children: $e.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          $e.phase === "active" && !Dt && !ce && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            zn === 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => fr(Math.max(1, $e.hintLevel)), children: $e.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            zn === 1 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => fr(2), children: "Näytä vastaus" }),
            zn > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ie(0), children: "Piilota vihje" })
          ] }),
          dt.sound.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: !Dn, onClick: () => {
            Ge($e);
          }, children: "Kuuntele uudelleen" }),
          $e.phase === "paused" && !ce ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: Ee, onClick: () => {
            os();
          }, children: Ee ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Mn, children: "Tauko" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => cn(), children: "Lopeta harjoitus" })
        ] }),
        $e.phase === "feedback" && tt.advance && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ s.jsx("p", { className: "tools-note", "data-testid": "tally", children: Et?.count ? `Vastattu ${Et.count} · itsenäisesti heti oikein ${Et.soloFirst}/${Et.solo}${Et.guided ? ` · vihjeen kanssa ${Et.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !Je && q && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: q })
    ] }),
    !Je && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { className: "link-row", children: [
        a.mode === "scale" && /* @__PURE__ */ s.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(De.CHROM[a.root])}&asteikko=${a.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ s.jsx("a", { href: kp(a), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ s.jsx(_k, { store: r, s: a, locked: mr, changed: () => {
        const R = ns(r.data.settings);
        P.current = R, o(R), d();
      } }),
      /* @__PURE__ */ s.jsxs("details", { className: "privacy", children: [
        /* @__PURE__ */ s.jsx("summary", { children: "Miten tunnistus ja tallennus toimivat?" }),
        /* @__PURE__ */ s.jsx("p", { children: "Mikrofoni käynnistyy vain, kun painat Testaa mikrofoni tai aloitat harjoituksen, jossa vastaat soittamalla. Ääntä ei tallenneta eikä lähetetä palvelimelle. Mikrofoni on auki kierroksen ajan ja sulkeutuu tauolla, kierroksen lopussa, testin lopettamisessa, välilehden piilottamisessa ja sivulta poistuttaessa." }),
        /* @__PURE__ */ s.jsx("p", { children: "Mikrofoni tunnistaa sävelkorkeuden, ei kieltä, nauhaa tai kokonaista sointuotetta. Sävel hyväksytään vastaukseksi, kun sen voimakkuus, selkeys, vire ja vakaus ylittävät asetetut rajat. Uusi vastaus vaatii uuden näppäyksen tai kielten vaimentamisen. Tehtävästä eriävää havaintoa ei kirjata virheeksi ilman omaa vahvistustasi, koska se voi olla ylä-ääni tai toisen kielen resonanssi." }),
        /* @__PURE__ */ s.jsx("p", { children: "Tulokset ja asetukset ovat vain tämän selaimen localStorage-tallennuksessa. Selaintietojen tyhjentäminen poistaa ne. Oppaan lukumerkinnät säilyvät erillisinä. Mikrofoni tarvitsee HTTPS-yhteyden tai paikallisen localhost-osoitteen." }),
        /* @__PURE__ */ s.jsxs("p", { children: [
          "Tunnistus on sovitettu ",
          /* @__PURE__ */ s.jsx("a", { href: "https://github.com/dmb1107/fretecho", children: "FretEchosta" }),
          " (MIT) ja käyttää Pitchyä. ",
          /* @__PURE__ */ s.jsx("a", { href: "harjoittelija/vendor/FretEcho-LICENSE.txt", children: "FretEchon lisenssi" }),
          " · ",
          /* @__PURE__ */ s.jsx("a", { href: "assets/harjoittelija/THIRD-PARTY-NOTICES.txt", children: "Riippuvuuksien lisenssit" }),
          "."
        ] })
      ] })
    ] })
  ] });
}
np.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ s.jsx(Rk, {}));
//# sourceMappingURL=app.js.map
