function sp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var xo = { exports: {} }, Zr = {}, So = { exports: {} }, Oe = {};
var Ld;
function ap() {
  if (Ld) return Oe;
  Ld = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), a = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), j = /* @__PURE__ */ Symbol.for("react.suspense"), T = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function C(S) {
    return S === null || typeof S != "object" ? null : (S = g && S[g] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var M = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, N = {};
  function w(S, y, ie) {
    this.props = S, this.context = y, this.refs = N, this.updater = ie || M;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(S, y) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, y, "setState");
  }, w.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function _() {
  }
  _.prototype = w.prototype;
  function z(S, y, ie) {
    this.props = S, this.context = y, this.refs = N, this.updater = ie || M;
  }
  var G = z.prototype = new _();
  G.constructor = z, A(G, w.prototype), G.isPureReactComponent = !0;
  var K = Array.isArray, B = Object.prototype.hasOwnProperty, I = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function F(S, y, ie) {
    var fe, Se = {}, H = null, V = null;
    if (y != null) for (fe in y.ref !== void 0 && (V = y.ref), y.key !== void 0 && (H = "" + y.key), y) B.call(y, fe) && !O.hasOwnProperty(fe) && (Se[fe] = y[fe]);
    var te = arguments.length - 2;
    if (te === 1) Se.children = ie;
    else if (1 < te) {
      for (var X = Array(te), ve = 0; ve < te; ve++) X[ve] = arguments[ve + 2];
      Se.children = X;
    }
    if (S && S.defaultProps) for (fe in te = S.defaultProps, te) Se[fe] === void 0 && (Se[fe] = te[fe]);
    return { $$typeof: r, type: S, key: H, ref: V, props: Se, _owner: I.current };
  }
  function re(S, y) {
    return { $$typeof: r, type: S.type, key: y, ref: S.ref, props: S.props, _owner: S._owner };
  }
  function ee(S) {
    return typeof S == "object" && S !== null && S.$$typeof === r;
  }
  function xe(S) {
    var y = { "=": "=0", ":": "=2" };
    return "$" + S.replace(/[=:]/g, function(ie) {
      return y[ie];
    });
  }
  var Ee = /\/+/g;
  function J(S, y) {
    return typeof S == "object" && S !== null && S.key != null ? xe("" + S.key) : y.toString(36);
  }
  function ce(S, y, ie, fe, Se) {
    var H = typeof S;
    (H === "undefined" || H === "boolean") && (S = null);
    var V = !1;
    if (S === null) V = !0;
    else switch (H) {
      case "string":
      case "number":
        V = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case r:
          case a:
            V = !0;
        }
    }
    if (V) return V = S, Se = Se(V), S = fe === "" ? "." + J(V, 0) : fe, K(Se) ? (ie = "", S != null && (ie = S.replace(Ee, "$&/") + "/"), ce(Se, y, ie, "", function(ve) {
      return ve;
    })) : Se != null && (ee(Se) && (Se = re(Se, ie + (!Se.key || V && V.key === Se.key ? "" : ("" + Se.key).replace(Ee, "$&/") + "/") + S)), y.push(Se)), 1;
    if (V = 0, fe = fe === "" ? "." : fe + ":", K(S)) for (var te = 0; te < S.length; te++) {
      H = S[te];
      var X = fe + J(H, te);
      V += ce(H, y, ie, X, Se);
    }
    else if (X = C(S), typeof X == "function") for (S = X.call(S), te = 0; !(H = S.next()).done; ) H = H.value, X = fe + J(H, te++), V += ce(H, y, ie, X, Se);
    else if (H === "object") throw y = String(S), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
    return V;
  }
  function U(S, y, ie) {
    if (S == null) return S;
    var fe = [], Se = 0;
    return ce(S, fe, "", "", function(H) {
      return y.call(ie, H, Se++);
    }), fe;
  }
  function ue(S) {
    if (S._status === -1) {
      var y = S._result;
      y = y(), y.then(function(ie) {
        (S._status === 0 || S._status === -1) && (S._status = 1, S._result = ie);
      }, function(ie) {
        (S._status === 0 || S._status === -1) && (S._status = 2, S._result = ie);
      }), S._status === -1 && (S._status = 0, S._result = y);
    }
    if (S._status === 1) return S._result.default;
    throw S._result;
  }
  var le = { current: null }, W = { transition: null }, oe = { ReactCurrentDispatcher: le, ReactCurrentBatchConfig: W, ReactCurrentOwner: I };
  function q() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Oe.Children = { map: U, forEach: function(S, y, ie) {
    U(S, function() {
      y.apply(this, arguments);
    }, ie);
  }, count: function(S) {
    var y = 0;
    return U(S, function() {
      y++;
    }), y;
  }, toArray: function(S) {
    return U(S, function(y) {
      return y;
    }) || [];
  }, only: function(S) {
    if (!ee(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, Oe.Component = w, Oe.Fragment = o, Oe.Profiler = d, Oe.PureComponent = z, Oe.StrictMode = c, Oe.Suspense = j, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oe, Oe.act = q, Oe.cloneElement = function(S, y, ie) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var fe = A({}, S.props), Se = S.key, H = S.ref, V = S._owner;
    if (y != null) {
      if (y.ref !== void 0 && (H = y.ref, V = I.current), y.key !== void 0 && (Se = "" + y.key), S.type && S.type.defaultProps) var te = S.type.defaultProps;
      for (X in y) B.call(y, X) && !O.hasOwnProperty(X) && (fe[X] = y[X] === void 0 && te !== void 0 ? te[X] : y[X]);
    }
    var X = arguments.length - 2;
    if (X === 1) fe.children = ie;
    else if (1 < X) {
      te = Array(X);
      for (var ve = 0; ve < X; ve++) te[ve] = arguments[ve + 2];
      fe.children = te;
    }
    return { $$typeof: r, type: S.type, key: Se, ref: H, props: fe, _owner: V };
  }, Oe.createContext = function(S) {
    return S = { $$typeof: p, _currentValue: S, _currentValue2: S, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, S.Provider = { $$typeof: f, _context: S }, S.Consumer = S;
  }, Oe.createElement = F, Oe.createFactory = function(S) {
    var y = F.bind(null, S);
    return y.type = S, y;
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(S) {
    return { $$typeof: m, render: S };
  }, Oe.isValidElement = ee, Oe.lazy = function(S) {
    return { $$typeof: v, _payload: { _status: -1, _result: S }, _init: ue };
  }, Oe.memo = function(S, y) {
    return { $$typeof: T, type: S, compare: y === void 0 ? null : y };
  }, Oe.startTransition = function(S) {
    var y = W.transition;
    W.transition = {};
    try {
      S();
    } finally {
      W.transition = y;
    }
  }, Oe.unstable_act = q, Oe.useCallback = function(S, y) {
    return le.current.useCallback(S, y);
  }, Oe.useContext = function(S) {
    return le.current.useContext(S);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(S) {
    return le.current.useDeferredValue(S);
  }, Oe.useEffect = function(S, y) {
    return le.current.useEffect(S, y);
  }, Oe.useId = function() {
    return le.current.useId();
  }, Oe.useImperativeHandle = function(S, y, ie) {
    return le.current.useImperativeHandle(S, y, ie);
  }, Oe.useInsertionEffect = function(S, y) {
    return le.current.useInsertionEffect(S, y);
  }, Oe.useLayoutEffect = function(S, y) {
    return le.current.useLayoutEffect(S, y);
  }, Oe.useMemo = function(S, y) {
    return le.current.useMemo(S, y);
  }, Oe.useReducer = function(S, y, ie) {
    return le.current.useReducer(S, y, ie);
  }, Oe.useRef = function(S) {
    return le.current.useRef(S);
  }, Oe.useState = function(S) {
    return le.current.useState(S);
  }, Oe.useSyncExternalStore = function(S, y, ie) {
    return le.current.useSyncExternalStore(S, y, ie);
  }, Oe.useTransition = function() {
    return le.current.useTransition();
  }, Oe.version = "18.3.1", Oe;
}
var Od;
function nu() {
  return Od || (Od = 1, So.exports = ap()), So.exports;
}
var $d;
function lp() {
  if ($d) return Zr;
  $d = 1;
  var r = nu(), a = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, j, T) {
    var v, g = {}, C = null, M = null;
    T !== void 0 && (C = "" + T), j.key !== void 0 && (C = "" + j.key), j.ref !== void 0 && (M = j.ref);
    for (v in j) c.call(j, v) && !f.hasOwnProperty(v) && (g[v] = j[v]);
    if (m && m.defaultProps) for (v in j = m.defaultProps, j) g[v] === void 0 && (g[v] = j[v]);
    return { $$typeof: a, type: m, key: C, ref: M, props: g, _owner: d.current };
  }
  return Zr.Fragment = o, Zr.jsx = p, Zr.jsxs = p, Zr;
}
var Fd;
function op() {
  return Fd || (Fd = 1, xo.exports = lp()), xo.exports;
}
var s = op(), b = nu(), wa = {}, wo = { exports: {} }, Ht = {}, No = { exports: {} }, Eo = {};
var Id;
function up() {
  return Id || (Id = 1, (function(r) {
    function a(W, oe) {
      var q = W.length;
      W.push(oe);
      e: for (; 0 < q; ) {
        var S = q - 1 >>> 1, y = W[S];
        if (0 < d(y, oe)) W[S] = oe, W[q] = y, q = S;
        else break e;
      }
    }
    function o(W) {
      return W.length === 0 ? null : W[0];
    }
    function c(W) {
      if (W.length === 0) return null;
      var oe = W[0], q = W.pop();
      if (q !== oe) {
        W[0] = q;
        e: for (var S = 0, y = W.length, ie = y >>> 1; S < ie; ) {
          var fe = 2 * (S + 1) - 1, Se = W[fe], H = fe + 1, V = W[H];
          if (0 > d(Se, q)) H < y && 0 > d(V, Se) ? (W[S] = V, W[H] = q, S = H) : (W[S] = Se, W[fe] = q, S = fe);
          else if (H < y && 0 > d(V, q)) W[S] = V, W[H] = q, S = H;
          else break e;
        }
      }
      return oe;
    }
    function d(W, oe) {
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
    var j = [], T = [], v = 1, g = null, C = 3, M = !1, A = !1, N = !1, w = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, z = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function G(W) {
      for (var oe = o(T); oe !== null; ) {
        if (oe.callback === null) c(T);
        else if (oe.startTime <= W) c(T), oe.sortIndex = oe.expirationTime, a(j, oe);
        else break;
        oe = o(T);
      }
    }
    function K(W) {
      if (N = !1, G(W), !A) if (o(j) !== null) A = !0, ue(B);
      else {
        var oe = o(T);
        oe !== null && le(K, oe.startTime - W);
      }
    }
    function B(W, oe) {
      A = !1, N && (N = !1, _(F), F = -1), M = !0;
      var q = C;
      try {
        for (G(oe), g = o(j); g !== null && (!(g.expirationTime > oe) || W && !xe()); ) {
          var S = g.callback;
          if (typeof S == "function") {
            g.callback = null, C = g.priorityLevel;
            var y = S(g.expirationTime <= oe);
            oe = r.unstable_now(), typeof y == "function" ? g.callback = y : g === o(j) && c(j), G(oe);
          } else c(j);
          g = o(j);
        }
        if (g !== null) var ie = !0;
        else {
          var fe = o(T);
          fe !== null && le(K, fe.startTime - oe), ie = !1;
        }
        return ie;
      } finally {
        g = null, C = q, M = !1;
      }
    }
    var I = !1, O = null, F = -1, re = 5, ee = -1;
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
          oe ? J() : (I = !1, O = null);
        }
      } else I = !1;
    }
    var J;
    if (typeof z == "function") J = function() {
      z(Ee);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), U = ce.port2;
      ce.port1.onmessage = Ee, J = function() {
        U.postMessage(null);
      };
    } else J = function() {
      w(Ee, 0);
    };
    function ue(W) {
      O = W, I || (I = !0, J());
    }
    function le(W, oe) {
      F = w(function() {
        W(r.unstable_now());
      }, oe);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, r.unstable_continueExecution = function() {
      A || M || (A = !0, ue(B));
    }, r.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < W ? Math.floor(1e3 / W) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(j);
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
      var S = r.unstable_now();
      switch (typeof q == "object" && q !== null ? (q = q.delay, q = typeof q == "number" && 0 < q ? S + q : S) : q = S, W) {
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
      return y = q + y, W = { id: v++, callback: oe, priorityLevel: W, startTime: q, expirationTime: y, sortIndex: -1 }, q > S ? (W.sortIndex = q, a(T, W), o(j) === null && W === o(T) && (N ? (_(F), F = -1) : N = !0, le(K, q - S))) : (W.sortIndex = y, a(j, W), A || M || (A = !0, ue(B))), W;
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
  })(Eo)), Eo;
}
var Dd;
function cp() {
  return Dd || (Dd = 1, No.exports = up()), No.exports;
}
var zd;
function dp() {
  if (zd) return Ht;
  zd = 1;
  var r = nu(), a = cp();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var c = /* @__PURE__ */ new Set(), d = {};
  function f(e, t) {
    p(e, t), p(e + "Capture", t);
  }
  function p(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), j = Object.prototype.hasOwnProperty, T = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function C(e) {
    return j.call(g, e) ? !0 : j.call(v, e) ? !1 : T.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function M(e, t, n, i) {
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
    if (t === null || typeof t > "u" || M(e, t, n, i)) return !0;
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
  function N(e, t, n, i, l, u, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = h;
  }
  var w = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    w[e] = new N(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    w[t] = new N(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    w[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    w[e] = new N(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    w[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    w[e] = new N(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    w[e] = new N(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    w[e] = new N(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    w[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var _ = /[\-:]([a-z])/g;
  function z(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      _,
      z
    );
    w[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(_, z);
    w[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(_, z);
    w[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    w[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), w.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    w[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function G(e, t, n, i) {
    var l = w.hasOwnProperty(t) ? w[t] : null;
    (l !== null ? l.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (A(t, n, l, i) && (n = null), i || l === null ? C(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, i = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var K = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, B = /* @__PURE__ */ Symbol.for("react.element"), I = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), F = /* @__PURE__ */ Symbol.for("react.strict_mode"), re = /* @__PURE__ */ Symbol.for("react.profiler"), ee = /* @__PURE__ */ Symbol.for("react.provider"), xe = /* @__PURE__ */ Symbol.for("react.context"), Ee = /* @__PURE__ */ Symbol.for("react.forward_ref"), J = /* @__PURE__ */ Symbol.for("react.suspense"), ce = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), ue = /* @__PURE__ */ Symbol.for("react.lazy"), le = /* @__PURE__ */ Symbol.for("react.offscreen"), W = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = W && e[W] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var q = Object.assign, S;
  function y(e) {
    if (S === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      S = t && t[1] || "";
    }
    return `
` + S + e;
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
        } catch ($) {
          var i = $;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch ($) {
          i = $;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch ($) {
          i = $;
        }
        e();
      }
    } catch ($) {
      if ($ && i && typeof $.stack == "string") {
        for (var l = $.stack.split(`
`), u = i.stack.split(`
`), h = l.length - 1, k = u.length - 1; 1 <= h && 0 <= k && l[h] !== u[k]; ) k--;
        for (; 1 <= h && 0 <= k; h--, k--) if (l[h] !== u[k]) {
          if (h !== 1 || k !== 1)
            do
              if (h--, k--, 0 > k || l[h] !== u[k]) {
                var x = `
` + l[h].replace(" at new ", " at ");
                return e.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", e.displayName)), x;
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
  function H(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case O:
        return "Fragment";
      case I:
        return "Portal";
      case re:
        return "Profiler";
      case F:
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
      case U:
        return t = e.displayName || null, t !== null ? t : H(e.type) || "Memo";
      case ue:
        t = e._payload, e = e._init;
        try {
          return H(e(t));
        } catch {
        }
    }
    return null;
  }
  function V(e) {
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
        return t === F ? "StrictMode" : "Mode";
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
    t = t.checked, t != null && G(e, "checked", t, !1);
  }
  function Re(e, t) {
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
  function Qe(e, t) {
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
  function pt(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? pt(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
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
  var Rt = {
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
  }, yn = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Rt).forEach(function(e) {
    yn.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Rt[t] = Rt[e];
    });
  });
  function Ce(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Rt.hasOwnProperty(e) && Rt[e] ? ("" + t).trim() : t + "px";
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
  function Le(e, t) {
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
  var un = null, Nt = null, Lt = null;
  function Cn(e) {
    if (e = Fr(e)) {
      if (typeof un != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Is(t), un(e.stateNode, e.type, t));
    }
  }
  function cn(e) {
    Nt ? Lt ? Lt.push(e) : Lt = [e] : Nt = e;
  }
  function Tn() {
    if (Nt) {
      var e = Nt, t = Lt;
      if (Lt = Nt = null, Cn(e), t) for (e = 0; e < t.length; e++) Cn(t[e]);
    }
  }
  function hs(e, t) {
    return e(t);
  }
  function vr() {
  }
  var di = !1;
  function Ri(e, t, n) {
    if (di) return e(t, n);
    di = !0;
    try {
      return hs(e, t, n);
    } finally {
      di = !1, (Nt !== null || Lt !== null) && (vr(), Tn());
    }
  }
  function fi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = Is(n);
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
    var Ye = {};
    Object.defineProperty(Ye, "passive", { get: function() {
      $e = !0;
    } }), window.addEventListener("test", Ye, Ye), window.removeEventListener("test", Ye, Ye);
  } catch {
    $e = !1;
  }
  function tt(e, t, n, i, l, u, h, k, x) {
    var $ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, $);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var dt = !1, Dt = null, dn = !1, In = null, kr = { onError: function(e) {
    dt = !0, Dt = e;
  } };
  function yr(e, t, n, i, l, u, h, k, x) {
    dt = !1, Dt = null, tt.apply(kr, arguments);
  }
  function ms(e, t, n, i, l, u, h, k, x) {
    if (yr.apply(this, arguments), dt) {
      if (dt) {
        var $ = Dt;
        dt = !1, Dt = null;
      } else throw Error(o(198));
      dn || (dn = !0, In = $);
    }
  }
  function Mn(e) {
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
  function Dn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Li(e) {
    if (Mn(e) !== e) throw Error(o(188));
  }
  function ps(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Mn(e), t === null) throw Error(o(188));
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
          if (u === n) return Li(l), e;
          if (u === i) return Li(l), t;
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
  function vs(e) {
    return e = ps(e), e !== null ? ks(e) : null;
  }
  function ks(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ks(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Et = a.unstable_scheduleCallback, ys = a.unstable_cancelCallback, gs = a.unstable_shouldYield, za = a.unstable_requestPaint, lt = a.unstable_now, zn = a.unstable_getCurrentPriorityLevel, gn = a.unstable_ImmediatePriority, R = a.unstable_UserBlockingPriority, he = a.unstable_NormalPriority, Ke = a.unstable_LowPriority, vt = a.unstable_IdlePriority, Je = null, jt = null;
  function Bn(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
      jt.onCommitFiberRoot(Je, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var ht = Math.clz32 ? Math.clz32 : wh, hi = Math.log, Oi = Math.LN2;
  function wh(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (hi(e) / Oi | 0) | 0;
  }
  var js = 64, xs = 4194304;
  function gr(e) {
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
  function Ss(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, l = e.suspendedLanes, u = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var k = h & ~l;
      k !== 0 ? i = gr(k) : (u &= h, u !== 0 && (i = gr(u)));
    } else h = n & ~l, h !== 0 ? i = gr(h) : u !== 0 && (i = gr(u));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & l) === 0 && (l = i & -i, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - ht(t), l = 1 << n, i |= e[n], t &= ~l;
    return i;
  }
  function Nh(e, t) {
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
  function Eh(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var h = 31 - ht(u), k = 1 << h, x = l[h];
      x === -1 ? ((k & n) === 0 || (k & i) !== 0) && (l[h] = Nh(k, t)) : x <= t && (e.expiredLanes |= k), u &= ~k;
    }
  }
  function Ba(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function du() {
    var e = js;
    return js <<= 1, (js & 4194240) === 0 && (js = 64), e;
  }
  function Va(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function jr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ht(t), e[t] = n;
  }
  function Ch(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - ht(n), u = 1 << l;
      t[l] = 0, i[l] = -1, e[l] = -1, n &= ~u;
    }
  }
  function Ka(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - ht(n), l = 1 << i;
      l & t | e[i] & t && (e[i] |= t), n &= ~l;
    }
  }
  var We = 0;
  function fu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var hu, Ua, mu, pu, vu, Ha = !1, ws = [], Vn = null, Kn = null, Un = null, xr = /* @__PURE__ */ new Map(), Sr = /* @__PURE__ */ new Map(), Hn = [], Th = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ku(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Vn = null;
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
        xr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Sr.delete(t.pointerId);
    }
  }
  function wr(e, t, n, i, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: u, targetContainers: [l] }, t !== null && (t = Fr(t), t !== null && Ua(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Mh(e, t, n, i, l) {
    switch (t) {
      case "focusin":
        return Vn = wr(Vn, e, t, n, i, l), !0;
      case "dragenter":
        return Kn = wr(Kn, e, t, n, i, l), !0;
      case "mouseover":
        return Un = wr(Un, e, t, n, i, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return xr.set(u, wr(xr.get(u) || null, e, t, n, i, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, Sr.set(u, wr(Sr.get(u) || null, e, t, n, i, l)), !0;
    }
    return !1;
  }
  function yu(e) {
    var t = mi(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Dn(n), t !== null) {
            e.blockedOn = t, vu(e.priority, function() {
              mu(n);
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
  function Ns(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Wa(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        Ge = i, n.target.dispatchEvent(i), Ge = null;
      } else return t = Fr(n), t !== null && Ua(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function gu(e, t, n) {
    Ns(e) && n.delete(t);
  }
  function _h() {
    Ha = !1, Vn !== null && Ns(Vn) && (Vn = null), Kn !== null && Ns(Kn) && (Kn = null), Un !== null && Ns(Un) && (Un = null), xr.forEach(gu), Sr.forEach(gu);
  }
  function Nr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ha || (Ha = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, _h)));
  }
  function Er(e) {
    function t(l) {
      return Nr(l, e);
    }
    if (0 < ws.length) {
      Nr(ws[0], e);
      for (var n = 1; n < ws.length; n++) {
        var i = ws[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (Vn !== null && Nr(Vn, e), Kn !== null && Nr(Kn, e), Un !== null && Nr(Un, e), xr.forEach(t), Sr.forEach(t), n = 0; n < Hn.length; n++) i = Hn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < Hn.length && (n = Hn[0], n.blockedOn === null); ) yu(n), n.blockedOn === null && Hn.shift();
  }
  var $i = K.ReactCurrentBatchConfig, Es = !0;
  function bh(e, t, n, i) {
    var l = We, u = $i.transition;
    $i.transition = null;
    try {
      We = 1, Ga(e, t, n, i);
    } finally {
      We = l, $i.transition = u;
    }
  }
  function Ah(e, t, n, i) {
    var l = We, u = $i.transition;
    $i.transition = null;
    try {
      We = 4, Ga(e, t, n, i);
    } finally {
      We = l, $i.transition = u;
    }
  }
  function Ga(e, t, n, i) {
    if (Es) {
      var l = Wa(e, t, n, i);
      if (l === null) cl(e, t, i, Cs, n), ku(e, i);
      else if (Mh(l, e, t, n, i)) i.stopPropagation();
      else if (ku(e, i), t & 4 && -1 < Th.indexOf(e)) {
        for (; l !== null; ) {
          var u = Fr(l);
          if (u !== null && hu(u), u = Wa(e, t, n, i), u === null && cl(e, t, i, Cs, n), u === l) break;
          l = u;
        }
        l !== null && i.stopPropagation();
      } else cl(e, t, i, null, n);
    }
  }
  var Cs = null;
  function Wa(e, t, n, i) {
    if (Cs = null, e = at(i), e = mi(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Dn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Cs = e, null;
  }
  function ju(e) {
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
        switch (zn()) {
          case gn:
            return 1;
          case R:
            return 4;
          case he:
          case Ke:
            return 16;
          case vt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Gn = null, Qa = null, Ts = null;
  function xu() {
    if (Ts) return Ts;
    var e, t = Qa, n = t.length, i, l = "value" in Gn ? Gn.value : Gn.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === l[u - i]; i++) ;
    return Ts = l.slice(e, 1 < i ? 1 - i : void 0);
  }
  function Ms(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function _s() {
    return !0;
  }
  function Su() {
    return !1;
  }
  function Wt(e) {
    function t(n, i, l, u, h) {
      this._reactName = n, this._targetInst = l, this.type = i, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var k in e) e.hasOwnProperty(k) && (n = e[k], this[k] = n ? n(u) : u[k]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? _s : Su, this.isPropagationStopped = Su, this;
    }
    return q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = _s);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = _s);
    }, persist: function() {
    }, isPersistent: _s }), t;
  }
  var Fi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ya = Wt(Fi), Cr = q({}, Fi, { view: 0, detail: 0 }), Ph = Wt(Cr), Ja, Xa, Tr, bs = q({}, Cr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: qa, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Tr && (Tr && e.type === "mousemove" ? (Ja = e.screenX - Tr.screenX, Xa = e.screenY - Tr.screenY) : Xa = Ja = 0, Tr = e), Ja);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Xa;
  } }), wu = Wt(bs), Rh = q({}, bs, { dataTransfer: 0 }), Lh = Wt(Rh), Oh = q({}, Cr, { relatedTarget: 0 }), Za = Wt(Oh), $h = q({}, Fi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Fh = Wt($h), Ih = q({}, Fi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Dh = Wt(Ih), zh = q({}, Fi, { data: 0 }), Nu = Wt(zh), Bh = {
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
  }, Vh = {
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
  }, Kh = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Uh(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Kh[e]) ? !!t[e] : !1;
  }
  function qa() {
    return Uh;
  }
  var Hh = q({}, Cr, { key: function(e) {
    if (e.key) {
      var t = Bh[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ms(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Vh[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: qa, charCode: function(e) {
    return e.type === "keypress" ? Ms(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ms(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Gh = Wt(Hh), Wh = q({}, bs, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Eu = Wt(Wh), Qh = q({}, Cr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: qa }), Yh = Wt(Qh), Jh = q({}, Fi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xh = Wt(Jh), Zh = q({}, bs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), qh = Wt(Zh), em = [9, 13, 27, 32], el = m && "CompositionEvent" in window, Mr = null;
  m && "documentMode" in document && (Mr = document.documentMode);
  var tm = m && "TextEvent" in window && !Mr, Cu = m && (!el || Mr && 8 < Mr && 11 >= Mr), Tu = " ", Mu = !1;
  function _u(e, t) {
    switch (e) {
      case "keyup":
        return em.indexOf(t.keyCode) !== -1;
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
  function bu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ii = !1;
  function nm(e, t) {
    switch (e) {
      case "compositionend":
        return bu(t);
      case "keypress":
        return t.which !== 32 ? null : (Mu = !0, Tu);
      case "textInput":
        return e = t.data, e === Tu && Mu ? null : e;
      default:
        return null;
    }
  }
  function im(e, t) {
    if (Ii) return e === "compositionend" || !el && _u(e, t) ? (e = xu(), Ts = Qa = Gn = null, Ii = !1, e) : null;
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
        return Cu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var rm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Au(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!rm[e.type] : t === "textarea";
  }
  function Pu(e, t, n, i) {
    cn(i), t = Os(t, "onChange"), 0 < t.length && (n = new Ya("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var _r = null, br = null;
  function sm(e) {
    Ju(e, 0);
  }
  function As(e) {
    var t = Ki(e);
    if (ne(t)) return e;
  }
  function am(e, t) {
    if (e === "change") return t;
  }
  var Ru = !1;
  if (m) {
    var tl;
    if (m) {
      var nl = "oninput" in document;
      if (!nl) {
        var Lu = document.createElement("div");
        Lu.setAttribute("oninput", "return;"), nl = typeof Lu.oninput == "function";
      }
      tl = nl;
    } else tl = !1;
    Ru = tl && (!document.documentMode || 9 < document.documentMode);
  }
  function Ou() {
    _r && (_r.detachEvent("onpropertychange", $u), br = _r = null);
  }
  function $u(e) {
    if (e.propertyName === "value" && As(br)) {
      var t = [];
      Pu(t, br, e, at(e)), Ri(sm, t);
    }
  }
  function lm(e, t, n) {
    e === "focusin" ? (Ou(), _r = t, br = n, _r.attachEvent("onpropertychange", $u)) : e === "focusout" && Ou();
  }
  function om(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return As(br);
  }
  function um(e, t) {
    if (e === "click") return As(t);
  }
  function cm(e, t) {
    if (e === "input" || e === "change") return As(t);
  }
  function dm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var fn = typeof Object.is == "function" ? Object.is : dm;
  function Ar(e, t) {
    if (fn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var l = n[i];
      if (!j.call(t, l) || !fn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Fu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Iu(e, t) {
    var n = Fu(e);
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
      n = Fu(n);
    }
  }
  function Du(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Du(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function zu() {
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
  function il(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function fm(e) {
    var t = zu(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Du(n.ownerDocument.documentElement, n)) {
      if (i !== null && il(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, u = Math.min(i.start, l);
          i = i.end === void 0 ? u : Math.min(i.end, l), !e.extend && u > i && (l = i, i = u, u = l), l = Iu(n, u);
          var h = Iu(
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
  var hm = m && "documentMode" in document && 11 >= document.documentMode, Di = null, rl = null, Pr = null, sl = !1;
  function Bu(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    sl || Di == null || Di !== ae(i) || (i = Di, "selectionStart" in i && il(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), Pr && Ar(Pr, i) || (Pr = i, i = Os(rl, "onSelect"), 0 < i.length && (t = new Ya("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = Di)));
  }
  function Ps(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var zi = { animationend: Ps("Animation", "AnimationEnd"), animationiteration: Ps("Animation", "AnimationIteration"), animationstart: Ps("Animation", "AnimationStart"), transitionend: Ps("Transition", "TransitionEnd") }, al = {}, Vu = {};
  m && (Vu = document.createElement("div").style, "AnimationEvent" in window || (delete zi.animationend.animation, delete zi.animationiteration.animation, delete zi.animationstart.animation), "TransitionEvent" in window || delete zi.transitionend.transition);
  function Rs(e) {
    if (al[e]) return al[e];
    if (!zi[e]) return e;
    var t = zi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Vu) return al[e] = t[n];
    return e;
  }
  var Ku = Rs("animationend"), Uu = Rs("animationiteration"), Hu = Rs("animationstart"), Gu = Rs("transitionend"), Wu = /* @__PURE__ */ new Map(), Qu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Wn(e, t) {
    Wu.set(e, t), f(t, [e]);
  }
  for (var ll = 0; ll < Qu.length; ll++) {
    var ol = Qu[ll], mm = ol.toLowerCase(), pm = ol[0].toUpperCase() + ol.slice(1);
    Wn(mm, "on" + pm);
  }
  Wn(Ku, "onAnimationEnd"), Wn(Uu, "onAnimationIteration"), Wn(Hu, "onAnimationStart"), Wn("dblclick", "onDoubleClick"), Wn("focusin", "onFocus"), Wn("focusout", "onBlur"), Wn(Gu, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));
  function Yu(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, ms(i, t, void 0, e), e.currentTarget = null;
  }
  function Ju(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], l = i.event;
      i = i.listeners;
      e: {
        var u = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var k = i[h], x = k.instance, $ = k.currentTarget;
          if (k = k.listener, x !== u && l.isPropagationStopped()) break e;
          Yu(l, k, $), u = x;
        }
        else for (h = 0; h < i.length; h++) {
          if (k = i[h], x = k.instance, $ = k.currentTarget, k = k.listener, x !== u && l.isPropagationStopped()) break e;
          Yu(l, k, $), u = x;
        }
      }
    }
    if (dn) throw e = In, dn = !1, In = null, e;
  }
  function nt(e, t) {
    var n = t[vl];
    n === void 0 && (n = t[vl] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Xu(t, e, 2, !1), n.add(i));
  }
  function ul(e, t, n) {
    var i = 0;
    t && (i |= 4), Xu(n, e, i, t);
  }
  var Ls = "_reactListening" + Math.random().toString(36).slice(2);
  function Lr(e) {
    if (!e[Ls]) {
      e[Ls] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (vm.has(n) || ul(n, !1, e), ul(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ls] || (t[Ls] = !0, ul("selectionchange", !1, t));
    }
  }
  function Xu(e, t, n, i) {
    switch (ju(t)) {
      case 1:
        var l = bh;
        break;
      case 4:
        l = Ah;
        break;
      default:
        l = Ga;
    }
    n = l.bind(null, t, n, e), l = void 0, !$e || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), i ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function cl(e, t, n, i, l) {
    var u = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null) e: for (; ; ) {
      if (i === null) return;
      var h = i.tag;
      if (h === 3 || h === 4) {
        var k = i.stateNode.containerInfo;
        if (k === l || k.nodeType === 8 && k.parentNode === l) break;
        if (h === 4) for (h = i.return; h !== null; ) {
          var x = h.tag;
          if ((x === 3 || x === 4) && (x = h.stateNode.containerInfo, x === l || x.nodeType === 8 && x.parentNode === l)) return;
          h = h.return;
        }
        for (; k !== null; ) {
          if (h = mi(k), h === null) return;
          if (x = h.tag, x === 5 || x === 6) {
            i = u = h;
            continue e;
          }
          k = k.parentNode;
        }
      }
      i = i.return;
    }
    Ri(function() {
      var $ = u, Y = at(n), Z = [];
      e: {
        var Q = Wu.get(e);
        if (Q !== void 0) {
          var me = Ya, ke = e;
          switch (e) {
            case "keypress":
              if (Ms(n) === 0) break e;
            case "keydown":
            case "keyup":
              me = Gh;
              break;
            case "focusin":
              ke = "focus", me = Za;
              break;
            case "focusout":
              ke = "blur", me = Za;
              break;
            case "beforeblur":
            case "afterblur":
              me = Za;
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
              me = wu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              me = Lh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              me = Yh;
              break;
            case Ku:
            case Uu:
            case Hu:
              me = Fh;
              break;
            case Gu:
              me = Xh;
              break;
            case "scroll":
              me = Ph;
              break;
            case "wheel":
              me = qh;
              break;
            case "copy":
            case "cut":
            case "paste":
              me = Dh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              me = Eu;
          }
          var ge = (t & 4) !== 0, ft = !ge && e === "scroll", P = ge ? Q !== null ? Q + "Capture" : null : Q;
          ge = [];
          for (var E = $, L; E !== null; ) {
            L = E;
            var se = L.stateNode;
            if (L.tag === 5 && se !== null && (L = se, P !== null && (se = fi(E, P), se != null && ge.push(Or(E, se, L)))), ft) break;
            E = E.return;
          }
          0 < ge.length && (Q = new me(Q, ke, null, n, Y), Z.push({ event: Q, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", me = e === "mouseout" || e === "pointerout", Q && n !== Ge && (ke = n.relatedTarget || n.fromElement) && (mi(ke) || ke[_n])) break e;
          if ((me || Q) && (Q = Y.window === Y ? Y : (Q = Y.ownerDocument) ? Q.defaultView || Q.parentWindow : window, me ? (ke = n.relatedTarget || n.toElement, me = $, ke = ke ? mi(ke) : null, ke !== null && (ft = Mn(ke), ke !== ft || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (me = null, ke = $), me !== ke)) {
            if (ge = wu, se = "onMouseLeave", P = "onMouseEnter", E = "mouse", (e === "pointerout" || e === "pointerover") && (ge = Eu, se = "onPointerLeave", P = "onPointerEnter", E = "pointer"), ft = me == null ? Q : Ki(me), L = ke == null ? Q : Ki(ke), Q = new ge(se, E + "leave", me, n, Y), Q.target = ft, Q.relatedTarget = L, se = null, mi(Y) === $ && (ge = new ge(P, E + "enter", ke, n, Y), ge.target = L, ge.relatedTarget = ft, se = ge), ft = se, me && ke) t: {
              for (ge = me, P = ke, E = 0, L = ge; L; L = Bi(L)) E++;
              for (L = 0, se = P; se; se = Bi(se)) L++;
              for (; 0 < E - L; ) ge = Bi(ge), E--;
              for (; 0 < L - E; ) P = Bi(P), L--;
              for (; E--; ) {
                if (ge === P || P !== null && ge === P.alternate) break t;
                ge = Bi(ge), P = Bi(P);
              }
              ge = null;
            }
            else ge = null;
            me !== null && Zu(Z, Q, me, ge, !1), ke !== null && ft !== null && Zu(Z, ft, ke, ge, !0);
          }
        }
        e: {
          if (Q = $ ? Ki($) : window, me = Q.nodeName && Q.nodeName.toLowerCase(), me === "select" || me === "input" && Q.type === "file") var je = am;
          else if (Au(Q)) if (Ru) je = cm;
          else {
            je = om;
            var Te = lm;
          }
          else (me = Q.nodeName) && me.toLowerCase() === "input" && (Q.type === "checkbox" || Q.type === "radio") && (je = um);
          if (je && (je = je(e, $))) {
            Pu(Z, je, n, Y);
            break e;
          }
          Te && Te(e, Q, $), e === "focusout" && (Te = Q._wrapperState) && Te.controlled && Q.type === "number" && He(Q, "number", Q.value);
        }
        switch (Te = $ ? Ki($) : window, e) {
          case "focusin":
            (Au(Te) || Te.contentEditable === "true") && (Di = Te, rl = $, Pr = null);
            break;
          case "focusout":
            Pr = rl = Di = null;
            break;
          case "mousedown":
            sl = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            sl = !1, Bu(Z, n, Y);
            break;
          case "selectionchange":
            if (hm) break;
          case "keydown":
          case "keyup":
            Bu(Z, n, Y);
        }
        var Me;
        if (el) e: {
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
        else Ii ? _u(e, n) && (Ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (Cu && n.locale !== "ko" && (Ii || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Ii && (Me = xu()) : (Gn = Y, Qa = "value" in Gn ? Gn.value : Gn.textContent, Ii = !0)), Te = Os($, Ae), 0 < Te.length && (Ae = new Nu(Ae, e, null, n, Y), Z.push({ event: Ae, listeners: Te }), Me ? Ae.data = Me : (Me = bu(n), Me !== null && (Ae.data = Me)))), (Me = tm ? nm(e, n) : im(e, n)) && ($ = Os($, "onBeforeInput"), 0 < $.length && (Y = new Nu("onBeforeInput", "beforeinput", null, n, Y), Z.push({ event: Y, listeners: $ }), Y.data = Me));
      }
      Ju(Z, t);
    });
  }
  function Or(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Os(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = fi(e, n), u != null && i.unshift(Or(e, u, l)), u = fi(e, t), u != null && i.push(Or(e, u, l))), e = e.return;
    }
    return i;
  }
  function Bi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Zu(e, t, n, i, l) {
    for (var u = t._reactName, h = []; n !== null && n !== i; ) {
      var k = n, x = k.alternate, $ = k.stateNode;
      if (x !== null && x === i) break;
      k.tag === 5 && $ !== null && (k = $, l ? (x = fi(n, u), x != null && h.unshift(Or(n, x, k))) : l || (x = fi(n, u), x != null && h.push(Or(n, x, k)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var km = /\r\n?/g, ym = /\u0000|\uFFFD/g;
  function qu(e) {
    return (typeof e == "string" ? e : "" + e).replace(km, `
`).replace(ym, "");
  }
  function $s(e, t, n) {
    if (t = qu(t), qu(e) !== t && n) throw Error(o(425));
  }
  function Fs() {
  }
  var dl = null, fl = null;
  function hl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ml = typeof setTimeout == "function" ? setTimeout : void 0, gm = typeof clearTimeout == "function" ? clearTimeout : void 0, ec = typeof Promise == "function" ? Promise : void 0, jm = typeof queueMicrotask == "function" ? queueMicrotask : typeof ec < "u" ? function(e) {
    return ec.resolve(null).then(e).catch(xm);
  } : ml;
  function xm(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function pl(e, t) {
    var n = t, i = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (i === 0) {
          e.removeChild(l), Er(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = l;
    } while (n);
    Er(t);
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
  function tc(e) {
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
  var Vi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Vi, $r = "__reactProps$" + Vi, _n = "__reactContainer$" + Vi, vl = "__reactEvents$" + Vi, Sm = "__reactListeners$" + Vi, wm = "__reactHandles$" + Vi;
  function mi(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = tc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = tc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Fr(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ki(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Is(e) {
    return e[$r] || null;
  }
  var kl = [], Ui = -1;
  function Yn(e) {
    return { current: e };
  }
  function it(e) {
    0 > Ui || (e.current = kl[Ui], kl[Ui] = null, Ui--);
  }
  function qe(e, t) {
    Ui++, kl[Ui] = e.current, e.current = t;
  }
  var Jn = {}, _t = Yn(Jn), zt = Yn(!1), pi = Jn;
  function Hi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Jn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in n) l[u] = t[u];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Bt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ds() {
    it(zt), it(_t);
  }
  function nc(e, t, n) {
    if (_t.current !== Jn) throw Error(o(168));
    qe(_t, t), qe(zt, n);
  }
  function ic(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var l in i) if (!(l in t)) throw Error(o(108, V(e) || "Unknown", l));
    return q({}, n, i);
  }
  function zs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Jn, pi = _t.current, qe(_t, e), qe(zt, zt.current), !0;
  }
  function rc(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = ic(e, t, pi), i.__reactInternalMemoizedMergedChildContext = e, it(zt), it(_t), qe(_t, e)) : it(zt), qe(zt, n);
  }
  var bn = null, Bs = !1, yl = !1;
  function sc(e) {
    bn === null ? bn = [e] : bn.push(e);
  }
  function Nm(e) {
    Bs = !0, sc(e);
  }
  function Xn() {
    if (!yl && bn !== null) {
      yl = !0;
      var e = 0, t = We;
      try {
        var n = bn;
        for (We = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        bn = null, Bs = !1;
      } catch (l) {
        throw bn !== null && (bn = bn.slice(e + 1)), Et(gn, Xn), l;
      } finally {
        We = t, yl = !1;
      }
    }
    return null;
  }
  var Gi = [], Wi = 0, Vs = null, Ks = 0, en = [], tn = 0, vi = null, An = 1, Pn = "";
  function ki(e, t) {
    Gi[Wi++] = Ks, Gi[Wi++] = Vs, Vs = e, Ks = t;
  }
  function ac(e, t, n) {
    en[tn++] = An, en[tn++] = Pn, en[tn++] = vi, vi = e;
    var i = An;
    e = Pn;
    var l = 32 - ht(i) - 1;
    i &= ~(1 << l), n += 1;
    var u = 32 - ht(t) + l;
    if (30 < u) {
      var h = l - l % 5;
      u = (i & (1 << h) - 1).toString(32), i >>= h, l -= h, An = 1 << 32 - ht(t) + l | n << l | i, Pn = u + e;
    } else An = 1 << u | n << l | i, Pn = e;
  }
  function gl(e) {
    e.return !== null && (ki(e, 1), ac(e, 1, 0));
  }
  function jl(e) {
    for (; e === Vs; ) Vs = Gi[--Wi], Gi[Wi] = null, Ks = Gi[--Wi], Gi[Wi] = null;
    for (; e === vi; ) vi = en[--tn], en[tn] = null, Pn = en[--tn], en[tn] = null, An = en[--tn], en[tn] = null;
  }
  var Qt = null, Yt = null, rt = !1, hn = null;
  function lc(e, t) {
    var n = an(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function oc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = Qn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = vi !== null ? { id: An, overflow: Pn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = an(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Qt = e, Yt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function xl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Sl(e) {
    if (rt) {
      var t = Yt;
      if (t) {
        var n = t;
        if (!oc(e, t)) {
          if (xl(e)) throw Error(o(418));
          t = Qn(n.nextSibling);
          var i = Qt;
          t && oc(e, t) ? lc(i, n) : (e.flags = e.flags & -4097 | 2, rt = !1, Qt = e);
        }
      } else {
        if (xl(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, rt = !1, Qt = e;
      }
    }
  }
  function uc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Qt = e;
  }
  function Us(e) {
    if (e !== Qt) return !1;
    if (!rt) return uc(e), rt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !hl(e.type, e.memoizedProps)), t && (t = Yt)) {
      if (xl(e)) throw cc(), Error(o(418));
      for (; t; ) lc(e, t), t = Qn(t.nextSibling);
    }
    if (uc(e), e.tag === 13) {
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
  function cc() {
    for (var e = Yt; e; ) e = Qn(e.nextSibling);
  }
  function Qi() {
    Yt = Qt = null, rt = !1;
  }
  function wl(e) {
    hn === null ? hn = [e] : hn.push(e);
  }
  var Em = K.ReactCurrentBatchConfig;
  function Ir(e, t, n) {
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
  function Hs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function dc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function fc(e) {
    function t(P, E) {
      if (e) {
        var L = P.deletions;
        L === null ? (P.deletions = [E], P.flags |= 16) : L.push(E);
      }
    }
    function n(P, E) {
      if (!e) return null;
      for (; E !== null; ) t(P, E), E = E.sibling;
      return null;
    }
    function i(P, E) {
      for (P = /* @__PURE__ */ new Map(); E !== null; ) E.key !== null ? P.set(E.key, E) : P.set(E.index, E), E = E.sibling;
      return P;
    }
    function l(P, E) {
      return P = si(P, E), P.index = 0, P.sibling = null, P;
    }
    function u(P, E, L) {
      return P.index = L, e ? (L = P.alternate, L !== null ? (L = L.index, L < E ? (P.flags |= 2, E) : L) : (P.flags |= 2, E)) : (P.flags |= 1048576, E);
    }
    function h(P) {
      return e && P.alternate === null && (P.flags |= 2), P;
    }
    function k(P, E, L, se) {
      return E === null || E.tag !== 6 ? (E = po(L, P.mode, se), E.return = P, E) : (E = l(E, L), E.return = P, E);
    }
    function x(P, E, L, se) {
      var je = L.type;
      return je === O ? Y(P, E, L.props.children, se, L.key) : E !== null && (E.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && dc(je) === E.type) ? (se = l(E, L.props), se.ref = Ir(P, E, L), se.return = P, se) : (se = pa(L.type, L.key, L.props, null, P.mode, se), se.ref = Ir(P, E, L), se.return = P, se);
    }
    function $(P, E, L, se) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== L.containerInfo || E.stateNode.implementation !== L.implementation ? (E = vo(L, P.mode, se), E.return = P, E) : (E = l(E, L.children || []), E.return = P, E);
    }
    function Y(P, E, L, se, je) {
      return E === null || E.tag !== 7 ? (E = Ei(L, P.mode, se, je), E.return = P, E) : (E = l(E, L), E.return = P, E);
    }
    function Z(P, E, L) {
      if (typeof E == "string" && E !== "" || typeof E == "number") return E = po("" + E, P.mode, L), E.return = P, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case B:
            return L = pa(E.type, E.key, E.props, null, P.mode, L), L.ref = Ir(P, null, E), L.return = P, L;
          case I:
            return E = vo(E, P.mode, L), E.return = P, E;
          case ue:
            var se = E._init;
            return Z(P, se(E._payload), L);
        }
        if (et(E) || oe(E)) return E = Ei(E, P.mode, L, null), E.return = P, E;
        Hs(P, E);
      }
      return null;
    }
    function Q(P, E, L, se) {
      var je = E !== null ? E.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number") return je !== null ? null : k(P, E, "" + L, se);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case B:
            return L.key === je ? x(P, E, L, se) : null;
          case I:
            return L.key === je ? $(P, E, L, se) : null;
          case ue:
            return je = L._init, Q(
              P,
              E,
              je(L._payload),
              se
            );
        }
        if (et(L) || oe(L)) return je !== null ? null : Y(P, E, L, se, null);
        Hs(P, L);
      }
      return null;
    }
    function me(P, E, L, se, je) {
      if (typeof se == "string" && se !== "" || typeof se == "number") return P = P.get(L) || null, k(E, P, "" + se, je);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case B:
            return P = P.get(se.key === null ? L : se.key) || null, x(E, P, se, je);
          case I:
            return P = P.get(se.key === null ? L : se.key) || null, $(E, P, se, je);
          case ue:
            var Te = se._init;
            return me(P, E, L, Te(se._payload), je);
        }
        if (et(se) || oe(se)) return P = P.get(L) || null, Y(E, P, se, je, null);
        Hs(E, se);
      }
      return null;
    }
    function ke(P, E, L, se) {
      for (var je = null, Te = null, Me = E, Ae = E = 0, wt = null; Me !== null && Ae < L.length; Ae++) {
        Me.index > Ae ? (wt = Me, Me = null) : wt = Me.sibling;
        var Ve = Q(P, Me, L[Ae], se);
        if (Ve === null) {
          Me === null && (Me = wt);
          break;
        }
        e && Me && Ve.alternate === null && t(P, Me), E = u(Ve, E, Ae), Te === null ? je = Ve : Te.sibling = Ve, Te = Ve, Me = wt;
      }
      if (Ae === L.length) return n(P, Me), rt && ki(P, Ae), je;
      if (Me === null) {
        for (; Ae < L.length; Ae++) Me = Z(P, L[Ae], se), Me !== null && (E = u(Me, E, Ae), Te === null ? je = Me : Te.sibling = Me, Te = Me);
        return rt && ki(P, Ae), je;
      }
      for (Me = i(P, Me); Ae < L.length; Ae++) wt = me(Me, P, Ae, L[Ae], se), wt !== null && (e && wt.alternate !== null && Me.delete(wt.key === null ? Ae : wt.key), E = u(wt, E, Ae), Te === null ? je = wt : Te.sibling = wt, Te = wt);
      return e && Me.forEach(function(ai) {
        return t(P, ai);
      }), rt && ki(P, Ae), je;
    }
    function ge(P, E, L, se) {
      var je = oe(L);
      if (typeof je != "function") throw Error(o(150));
      if (L = je.call(L), L == null) throw Error(o(151));
      for (var Te = je = null, Me = E, Ae = E = 0, wt = null, Ve = L.next(); Me !== null && !Ve.done; Ae++, Ve = L.next()) {
        Me.index > Ae ? (wt = Me, Me = null) : wt = Me.sibling;
        var ai = Q(P, Me, Ve.value, se);
        if (ai === null) {
          Me === null && (Me = wt);
          break;
        }
        e && Me && ai.alternate === null && t(P, Me), E = u(ai, E, Ae), Te === null ? je = ai : Te.sibling = ai, Te = ai, Me = wt;
      }
      if (Ve.done) return n(
        P,
        Me
      ), rt && ki(P, Ae), je;
      if (Me === null) {
        for (; !Ve.done; Ae++, Ve = L.next()) Ve = Z(P, Ve.value, se), Ve !== null && (E = u(Ve, E, Ae), Te === null ? je = Ve : Te.sibling = Ve, Te = Ve);
        return rt && ki(P, Ae), je;
      }
      for (Me = i(P, Me); !Ve.done; Ae++, Ve = L.next()) Ve = me(Me, P, Ae, Ve.value, se), Ve !== null && (e && Ve.alternate !== null && Me.delete(Ve.key === null ? Ae : Ve.key), E = u(Ve, E, Ae), Te === null ? je = Ve : Te.sibling = Ve, Te = Ve);
      return e && Me.forEach(function(rp) {
        return t(P, rp);
      }), rt && ki(P, Ae), je;
    }
    function ft(P, E, L, se) {
      if (typeof L == "object" && L !== null && L.type === O && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case B:
            e: {
              for (var je = L.key, Te = E; Te !== null; ) {
                if (Te.key === je) {
                  if (je = L.type, je === O) {
                    if (Te.tag === 7) {
                      n(P, Te.sibling), E = l(Te, L.props.children), E.return = P, P = E;
                      break e;
                    }
                  } else if (Te.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && dc(je) === Te.type) {
                    n(P, Te.sibling), E = l(Te, L.props), E.ref = Ir(P, Te, L), E.return = P, P = E;
                    break e;
                  }
                  n(P, Te);
                  break;
                } else t(P, Te);
                Te = Te.sibling;
              }
              L.type === O ? (E = Ei(L.props.children, P.mode, se, L.key), E.return = P, P = E) : (se = pa(L.type, L.key, L.props, null, P.mode, se), se.ref = Ir(P, E, L), se.return = P, P = se);
            }
            return h(P);
          case I:
            e: {
              for (Te = L.key; E !== null; ) {
                if (E.key === Te) if (E.tag === 4 && E.stateNode.containerInfo === L.containerInfo && E.stateNode.implementation === L.implementation) {
                  n(P, E.sibling), E = l(E, L.children || []), E.return = P, P = E;
                  break e;
                } else {
                  n(P, E);
                  break;
                }
                else t(P, E);
                E = E.sibling;
              }
              E = vo(L, P.mode, se), E.return = P, P = E;
            }
            return h(P);
          case ue:
            return Te = L._init, ft(P, E, Te(L._payload), se);
        }
        if (et(L)) return ke(P, E, L, se);
        if (oe(L)) return ge(P, E, L, se);
        Hs(P, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" ? (L = "" + L, E !== null && E.tag === 6 ? (n(P, E.sibling), E = l(E, L), E.return = P, P = E) : (n(P, E), E = po(L, P.mode, se), E.return = P, P = E), h(P)) : n(P, E);
    }
    return ft;
  }
  var Yi = fc(!0), hc = fc(!1), Gs = Yn(null), Ws = null, Ji = null, Nl = null;
  function El() {
    Nl = Ji = Ws = null;
  }
  function Cl(e) {
    var t = Gs.current;
    it(Gs), e._currentValue = t;
  }
  function Tl(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Xi(e, t) {
    Ws = e, Nl = Ji = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Vt = !0), e.firstContext = null);
  }
  function nn(e) {
    var t = e._currentValue;
    if (Nl !== e) if (e = { context: e, memoizedValue: t, next: null }, Ji === null) {
      if (Ws === null) throw Error(o(308));
      Ji = e, Ws.dependencies = { lanes: 0, firstContext: e };
    } else Ji = Ji.next = e;
    return t;
  }
  var yi = null;
  function Ml(e) {
    yi === null ? yi = [e] : yi.push(e);
  }
  function mc(e, t, n, i) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Ml(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, i);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Zn = !1;
  function _l(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function pc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Ln(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function qn(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (ze & 2) !== 0) {
      var l = i.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), i.pending = t, Rn(e, n);
    }
    return l = i.interleaved, l === null ? (t.next = t, Ml(i)) : (t.next = l.next, l.next = t), i.interleaved = t, Rn(e, n);
  }
  function Qs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ka(e, n);
    }
  }
  function vc(e, t) {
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
  function Ys(e, t, n, i) {
    var l = e.updateQueue;
    Zn = !1;
    var u = l.firstBaseUpdate, h = l.lastBaseUpdate, k = l.shared.pending;
    if (k !== null) {
      l.shared.pending = null;
      var x = k, $ = x.next;
      x.next = null, h === null ? u = $ : h.next = $, h = x;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, k = Y.lastBaseUpdate, k !== h && (k === null ? Y.firstBaseUpdate = $ : k.next = $, Y.lastBaseUpdate = x));
    }
    if (u !== null) {
      var Z = l.baseState;
      h = 0, Y = $ = x = null, k = u;
      do {
        var Q = k.lane, me = k.eventTime;
        if ((i & Q) === Q) {
          Y !== null && (Y = Y.next = {
            eventTime: me,
            lane: 0,
            tag: k.tag,
            payload: k.payload,
            callback: k.callback,
            next: null
          });
          e: {
            var ke = e, ge = k;
            switch (Q = t, me = n, ge.tag) {
              case 1:
                if (ke = ge.payload, typeof ke == "function") {
                  Z = ke.call(me, Z, Q);
                  break e;
                }
                Z = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = ge.payload, Q = typeof ke == "function" ? ke.call(me, Z, Q) : ke, Q == null) break e;
                Z = q({}, Z, Q);
                break e;
              case 2:
                Zn = !0;
            }
          }
          k.callback !== null && k.lane !== 0 && (e.flags |= 64, Q = l.effects, Q === null ? l.effects = [k] : Q.push(k));
        } else me = { eventTime: me, lane: Q, tag: k.tag, payload: k.payload, callback: k.callback, next: null }, Y === null ? ($ = Y = me, x = Z) : Y = Y.next = me, h |= Q;
        if (k = k.next, k === null) {
          if (k = l.shared.pending, k === null) break;
          Q = k, k = Q.next, Q.next = null, l.lastBaseUpdate = Q, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (x = Z), l.baseState = x, l.firstBaseUpdate = $, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          h |= l.lane, l = l.next;
        while (l !== t);
      } else u === null && (l.shared.lanes = 0);
      xi |= h, e.lanes = h, e.memoizedState = Z;
    }
  }
  function kc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], l = i.callback;
      if (l !== null) {
        if (i.callback = null, i = n, typeof l != "function") throw Error(o(191, l));
        l.call(i);
      }
    }
  }
  var Dr = {}, xn = Yn(Dr), zr = Yn(Dr), Br = Yn(Dr);
  function gi(e) {
    if (e === Dr) throw Error(o(174));
    return e;
  }
  function bl(e, t) {
    switch (qe(Br, t), qe(zr, e), qe(xn, Dr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Zt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Zt(t, e);
    }
    it(xn), qe(xn, t);
  }
  function Zi() {
    it(xn), it(zr), it(Br);
  }
  function yc(e) {
    gi(Br.current);
    var t = gi(xn.current), n = Zt(t, e.type);
    t !== n && (qe(zr, e), qe(xn, n));
  }
  function Al(e) {
    zr.current === e && (it(xn), it(zr));
  }
  var ot = Yn(0);
  function Js(e) {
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
  function Rl() {
    for (var e = 0; e < Pl.length; e++) Pl[e]._workInProgressVersionPrimary = null;
    Pl.length = 0;
  }
  var Xs = K.ReactCurrentDispatcher, Ll = K.ReactCurrentBatchConfig, ji = 0, ut = null, kt = null, xt = null, Zs = !1, Vr = !1, Kr = 0, Cm = 0;
  function bt() {
    throw Error(o(321));
  }
  function Ol(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!fn(e[n], t[n])) return !1;
    return !0;
  }
  function $l(e, t, n, i, l, u) {
    if (ji = u, ut = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Xs.current = e === null || e.memoizedState === null ? bm : Am, e = n(i, l), Vr) {
      u = 0;
      do {
        if (Vr = !1, Kr = 0, 25 <= u) throw Error(o(301));
        u += 1, xt = kt = null, t.updateQueue = null, Xs.current = Pm, e = n(i, l);
      } while (Vr);
    }
    if (Xs.current = ta, t = kt !== null && kt.next !== null, ji = 0, xt = kt = ut = null, Zs = !1, t) throw Error(o(300));
    return e;
  }
  function Fl() {
    var e = Kr !== 0;
    return Kr = 0, e;
  }
  function Sn() {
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
  function Ur(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Il(e) {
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
      var k = h = null, x = null, $ = u;
      do {
        var Y = $.lane;
        if ((ji & Y) === Y) x !== null && (x = x.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), i = $.hasEagerState ? $.eagerState : e(i, $.action);
        else {
          var Z = {
            lane: Y,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          };
          x === null ? (k = x = Z, h = i) : x = x.next = Z, ut.lanes |= Y, xi |= Y;
        }
        $ = $.next;
      } while ($ !== null && $ !== u);
      x === null ? h = i : x.next = k, fn(i, t.memoizedState) || (Vt = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = x, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        u = l.lane, ut.lanes |= u, xi |= u, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Dl(e) {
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
      fn(u, t.memoizedState) || (Vt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, i];
  }
  function gc() {
  }
  function jc(e, t) {
    var n = ut, i = rn(), l = t(), u = !fn(i.memoizedState, l);
    if (u && (i.memoizedState = l, Vt = !0), i = i.queue, zl(wc.bind(null, n, i, e), [e]), i.getSnapshot !== t || u || xt !== null && xt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Hr(9, Sc.bind(null, n, i, l, t), void 0, null), St === null) throw Error(o(349));
      (ji & 30) !== 0 || xc(n, t, l);
    }
    return l;
  }
  function xc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Sc(e, t, n, i) {
    t.value = n, t.getSnapshot = i, Nc(t) && Ec(e);
  }
  function wc(e, t, n) {
    return n(function() {
      Nc(t) && Ec(e);
    });
  }
  function Nc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !fn(e, n);
    } catch {
      return !0;
    }
  }
  function Ec(e) {
    var t = Rn(e, 1);
    t !== null && kn(t, e, 1, -1);
  }
  function Cc(e) {
    var t = Sn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ur, lastRenderedState: e }, t.queue = e, e = e.dispatch = _m.bind(null, ut, e), [t.memoizedState, e];
  }
  function Hr(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function Tc() {
    return rn().memoizedState;
  }
  function qs(e, t, n, i) {
    var l = Sn();
    ut.flags |= e, l.memoizedState = Hr(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function ea(e, t, n, i) {
    var l = rn();
    i = i === void 0 ? null : i;
    var u = void 0;
    if (kt !== null) {
      var h = kt.memoizedState;
      if (u = h.destroy, i !== null && Ol(i, h.deps)) {
        l.memoizedState = Hr(t, n, u, i);
        return;
      }
    }
    ut.flags |= e, l.memoizedState = Hr(1 | t, n, u, i);
  }
  function Mc(e, t) {
    return qs(8390656, 8, e, t);
  }
  function zl(e, t) {
    return ea(2048, 8, e, t);
  }
  function _c(e, t) {
    return ea(4, 2, e, t);
  }
  function bc(e, t) {
    return ea(4, 4, e, t);
  }
  function Ac(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Pc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ea(4, 4, Ac.bind(null, t, e), n);
  }
  function Bl() {
  }
  function Rc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Ol(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function Lc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Ol(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Oc(e, t, n) {
    return (ji & 21) === 0 ? (e.baseState && (e.baseState = !1, Vt = !0), e.memoizedState = n) : (fn(n, t) || (n = du(), ut.lanes |= n, xi |= n, e.baseState = !0), t);
  }
  function Tm(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = Ll.transition;
    Ll.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Ll.transition = i;
    }
  }
  function $c() {
    return rn().memoizedState;
  }
  function Mm(e, t, n) {
    var i = ii(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, Fc(e)) Ic(t, n);
    else if (n = mc(e, t, n, i), n !== null) {
      var l = $t();
      kn(n, e, i, l), Dc(n, t, i);
    }
  }
  function _m(e, t, n) {
    var i = ii(e), l = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Fc(e)) Ic(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var h = t.lastRenderedState, k = u(h, n);
        if (l.hasEagerState = !0, l.eagerState = k, fn(k, h)) {
          var x = t.interleaved;
          x === null ? (l.next = l, Ml(t)) : (l.next = x.next, x.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = mc(e, t, l, i), n !== null && (l = $t(), kn(n, e, i, l), Dc(n, t, i));
    }
  }
  function Fc(e) {
    var t = e.alternate;
    return e === ut || t !== null && t === ut;
  }
  function Ic(e, t) {
    Vr = Zs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Dc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ka(e, n);
    }
  }
  var ta = { readContext: nn, useCallback: bt, useContext: bt, useEffect: bt, useImperativeHandle: bt, useInsertionEffect: bt, useLayoutEffect: bt, useMemo: bt, useReducer: bt, useRef: bt, useState: bt, useDebugValue: bt, useDeferredValue: bt, useTransition: bt, useMutableSource: bt, useSyncExternalStore: bt, useId: bt, unstable_isNewReconciler: !1 }, bm = { readContext: nn, useCallback: function(e, t) {
    return Sn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: nn, useEffect: Mc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, qs(
      4194308,
      4,
      Ac.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return qs(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return qs(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Sn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = Sn();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = Mm.bind(null, ut, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = Sn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Cc, useDebugValue: Bl, useDeferredValue: function(e) {
    return Sn().memoizedState = e;
  }, useTransition: function() {
    var e = Cc(!1), t = e[0];
    return e = Tm.bind(null, e[1]), Sn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = ut, l = Sn();
    if (rt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), St === null) throw Error(o(349));
      (ji & 30) !== 0 || xc(i, t, n);
    }
    l.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return l.queue = u, Mc(wc.bind(
      null,
      i,
      u,
      e
    ), [e]), i.flags |= 2048, Hr(9, Sc.bind(null, i, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = Sn(), t = St.identifierPrefix;
    if (rt) {
      var n = Pn, i = An;
      n = (i & ~(1 << 32 - ht(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Kr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Cm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Am = {
    readContext: nn,
    useCallback: Rc,
    useContext: nn,
    useEffect: zl,
    useImperativeHandle: Pc,
    useInsertionEffect: _c,
    useLayoutEffect: bc,
    useMemo: Lc,
    useReducer: Il,
    useRef: Tc,
    useState: function() {
      return Il(Ur);
    },
    useDebugValue: Bl,
    useDeferredValue: function(e) {
      var t = rn();
      return Oc(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = Il(Ur)[0], t = rn().memoizedState;
      return [e, t];
    },
    useMutableSource: gc,
    useSyncExternalStore: jc,
    useId: $c,
    unstable_isNewReconciler: !1
  }, Pm = { readContext: nn, useCallback: Rc, useContext: nn, useEffect: zl, useImperativeHandle: Pc, useInsertionEffect: _c, useLayoutEffect: bc, useMemo: Lc, useReducer: Dl, useRef: Tc, useState: function() {
    return Dl(Ur);
  }, useDebugValue: Bl, useDeferredValue: function(e) {
    var t = rn();
    return kt === null ? t.memoizedState = e : Oc(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = Dl(Ur)[0], t = rn().memoizedState;
    return [e, t];
  }, useMutableSource: gc, useSyncExternalStore: jc, useId: $c, unstable_isNewReconciler: !1 };
  function mn(e, t) {
    if (e && e.defaultProps) {
      t = q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Vl(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var na = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = $t(), l = ii(e), u = Ln(i, l);
    u.payload = t, n != null && (u.callback = n), t = qn(e, u, l), t !== null && (kn(t, e, l, i), Qs(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = $t(), l = ii(e), u = Ln(i, l);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = qn(e, u, l), t !== null && (kn(t, e, l, i), Qs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = $t(), i = ii(e), l = Ln(n, i);
    l.tag = 2, t != null && (l.callback = t), t = qn(e, l, i), t !== null && (kn(t, e, i, n), Qs(t, e, i));
  } };
  function zc(e, t, n, i, l, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, u, h) : t.prototype && t.prototype.isPureReactComponent ? !Ar(n, i) || !Ar(l, u) : !0;
  }
  function Bc(e, t, n) {
    var i = !1, l = Jn, u = t.contextType;
    return typeof u == "object" && u !== null ? u = nn(u) : (l = Bt(t) ? pi : _t.current, i = t.contextTypes, u = (i = i != null) ? Hi(e, l) : Jn), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = na, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function Vc(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && na.enqueueReplaceState(t, t.state, null);
  }
  function Kl(e, t, n, i) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, _l(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = nn(u) : (u = Bt(t) ? pi : _t.current, l.context = Hi(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (Vl(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && na.enqueueReplaceState(l, l.state, null), Ys(e, n, l, i), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function qi(e, t) {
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
  function Ul(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Hl(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Rm = typeof WeakMap == "function" ? WeakMap : Map;
  function Kc(e, t, n) {
    n = Ln(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      ua || (ua = !0, ao = i), Hl(e, t);
    }, n;
  }
  function Uc(e, t, n) {
    n = Ln(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var l = t.value;
      n.payload = function() {
        return i(l);
      }, n.callback = function() {
        Hl(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      Hl(e, t), typeof i != "function" && (ti === null ? ti = /* @__PURE__ */ new Set([this]) : ti.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function Hc(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Rm();
      var l = /* @__PURE__ */ new Set();
      i.set(t, l);
    } else l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l));
    l.has(n) || (l.add(n), e = Wm.bind(null, e, t, n), t.then(e, e));
  }
  function Gc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Wc(e, t, n, i, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ln(-1, 1), t.tag = 2, qn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Lm = K.ReactCurrentOwner, Vt = !1;
  function Ot(e, t, n, i) {
    t.child = e === null ? hc(t, null, n, i) : Yi(t, e.child, n, i);
  }
  function Qc(e, t, n, i, l) {
    n = n.render;
    var u = t.ref;
    return Xi(t, l), i = $l(e, t, n, i, u, l), n = Fl(), e !== null && !Vt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (rt && n && gl(t), t.flags |= 1, Ot(e, t, i, l), t.child);
  }
  function Yc(e, t, n, i, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !mo(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, Jc(e, t, u, i, l)) : (e = pa(n.type, null, i, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ar, n(h, i) && e.ref === t.ref) return On(e, t, l);
    }
    return t.flags |= 1, e = si(u, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Jc(e, t, n, i, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (Ar(u, i) && e.ref === t.ref) if (Vt = !1, t.pendingProps = i = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Vt = !0);
      else return t.lanes = e.lanes, On(e, t, l);
    }
    return Gl(e, t, n, i, l);
  }
  function Xc(e, t, n) {
    var i = t.pendingProps, l = i.children, u = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(tr, Jt), Jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, qe(tr, Jt), Jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = u !== null ? u.baseLanes : n, qe(tr, Jt), Jt |= i;
    }
    else u !== null ? (i = u.baseLanes | n, t.memoizedState = null) : i = n, qe(tr, Jt), Jt |= i;
    return Ot(e, t, l, n), t.child;
  }
  function Zc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Gl(e, t, n, i, l) {
    var u = Bt(n) ? pi : _t.current;
    return u = Hi(t, u), Xi(t, l), n = $l(e, t, n, i, u, l), i = Fl(), e !== null && !Vt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (rt && i && gl(t), t.flags |= 1, Ot(e, t, n, l), t.child);
  }
  function qc(e, t, n, i, l) {
    if (Bt(n)) {
      var u = !0;
      zs(t);
    } else u = !1;
    if (Xi(t, l), t.stateNode === null) ra(e, t), Bc(t, n, i), Kl(t, n, i, l), i = !0;
    else if (e === null) {
      var h = t.stateNode, k = t.memoizedProps;
      h.props = k;
      var x = h.context, $ = n.contextType;
      typeof $ == "object" && $ !== null ? $ = nn($) : ($ = Bt(n) ? pi : _t.current, $ = Hi(t, $));
      var Y = n.getDerivedStateFromProps, Z = typeof Y == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      Z || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (k !== i || x !== $) && Vc(t, h, i, $), Zn = !1;
      var Q = t.memoizedState;
      h.state = Q, Ys(t, i, h, l), x = t.memoizedState, k !== i || Q !== x || zt.current || Zn ? (typeof Y == "function" && (Vl(t, n, Y, i), x = t.memoizedState), (k = Zn || zc(t, n, k, i, Q, x, $)) ? (Z || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = x), h.props = i, h.state = x, h.context = $, i = k) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, pc(e, t), k = t.memoizedProps, $ = t.type === t.elementType ? k : mn(t.type, k), h.props = $, Z = t.pendingProps, Q = h.context, x = n.contextType, typeof x == "object" && x !== null ? x = nn(x) : (x = Bt(n) ? pi : _t.current, x = Hi(t, x));
      var me = n.getDerivedStateFromProps;
      (Y = typeof me == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (k !== Z || Q !== x) && Vc(t, h, i, x), Zn = !1, Q = t.memoizedState, h.state = Q, Ys(t, i, h, l);
      var ke = t.memoizedState;
      k !== Z || Q !== ke || zt.current || Zn ? (typeof me == "function" && (Vl(t, n, me, i), ke = t.memoizedState), ($ = Zn || zc(t, n, $, i, Q, ke, x) || !1) ? (Y || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, ke, x), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, ke, x)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = ke), h.props = i, h.state = ke, h.context = x, i = $) : (typeof h.componentDidUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return Wl(e, t, n, i, u, l);
  }
  function Wl(e, t, n, i, l, u) {
    Zc(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return l && rc(t, n, !1), On(e, t, u);
    i = t.stateNode, Lm.current = t;
    var k = h && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = Yi(t, e.child, null, u), t.child = Yi(t, null, k, u)) : Ot(e, t, k, u), t.memoizedState = i.state, l && rc(t, n, !0), t.child;
  }
  function ed(e) {
    var t = e.stateNode;
    t.pendingContext ? nc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && nc(e, t.context, !1), bl(e, t.containerInfo);
  }
  function td(e, t, n, i, l) {
    return Qi(), wl(l), t.flags |= 256, Ot(e, t, n, i), t.child;
  }
  var Ql = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Yl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function nd(e, t, n) {
    var i = t.pendingProps, l = ot.current, u = !1, h = (t.flags & 128) !== 0, k;
    if ((k = h) || (k = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), k ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), qe(ot, l & 1), e === null)
      return Sl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, u ? (i = t.mode, u = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = h) : u = va(h, i, 0, null), e = Ei(e, i, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = Yl(n), t.memoizedState = Ql, e) : Jl(t, h));
    if (l = e.memoizedState, l !== null && (k = l.dehydrated, k !== null)) return Om(e, t, h, i, k, l, n);
    if (u) {
      u = i.fallback, h = t.mode, l = e.child, k = l.sibling;
      var x = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== l ? (i = t.child, i.childLanes = 0, i.pendingProps = x, t.deletions = null) : (i = si(l, x), i.subtreeFlags = l.subtreeFlags & 14680064), k !== null ? u = si(k, u) : (u = Ei(u, h, n, null), u.flags |= 2), u.return = t, i.return = t, i.sibling = u, t.child = i, i = u, u = t.child, h = e.child.memoizedState, h = h === null ? Yl(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, u.memoizedState = h, u.childLanes = e.childLanes & ~n, t.memoizedState = Ql, i;
    }
    return u = e.child, e = u.sibling, i = si(u, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function Jl(e, t) {
    return t = va({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ia(e, t, n, i) {
    return i !== null && wl(i), Yi(t, e.child, null, n), e = Jl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Om(e, t, n, i, l, u, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Ul(Error(o(422))), ia(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = i.fallback, l = t.mode, i = va({ mode: "visible", children: i.children }, l, 0, null), u = Ei(u, l, h, null), u.flags |= 2, i.return = t, u.return = t, i.sibling = u, t.child = i, (t.mode & 1) !== 0 && Yi(t, e.child, null, h), t.child.memoizedState = Yl(h), t.memoizedState = Ql, u);
    if ((t.mode & 1) === 0) return ia(e, t, h, null);
    if (l.data === "$!") {
      if (i = l.nextSibling && l.nextSibling.dataset, i) var k = i.dgst;
      return i = k, u = Error(o(419)), i = Ul(u, i, void 0), ia(e, t, h, i);
    }
    if (k = (h & e.childLanes) !== 0, Vt || k) {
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
        l = (l & (i.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Rn(e, l), kn(i, e, l, -1));
      }
      return ho(), i = Ul(Error(o(421))), ia(e, t, h, i);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Qm.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, Yt = Qn(l.nextSibling), Qt = t, rt = !0, hn = null, e !== null && (en[tn++] = An, en[tn++] = Pn, en[tn++] = vi, An = e.id, Pn = e.overflow, vi = t), t = Jl(t, i.children), t.flags |= 4096, t);
  }
  function id(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Tl(e.return, t, n);
  }
  function Xl(e, t, n, i, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = i, u.tail = n, u.tailMode = l);
  }
  function rd(e, t, n) {
    var i = t.pendingProps, l = i.revealOrder, u = i.tail;
    if (Ot(e, t, i.children, n), i = ot.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && id(e, n, t);
        else if (e.tag === 19) id(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Js(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Xl(t, !1, l, n, u);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Js(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Xl(t, !0, n, null, u);
        break;
      case "together":
        Xl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ra(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function On(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), xi |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = si(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = si(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function $m(e, t, n) {
    switch (t.tag) {
      case 3:
        ed(t), Qi();
        break;
      case 5:
        yc(t);
        break;
      case 1:
        Bt(t.type) && zs(t);
        break;
      case 4:
        bl(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, l = t.memoizedProps.value;
        qe(Gs, i._currentValue), i._currentValue = l;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (qe(ot, ot.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? nd(e, t, n) : (qe(ot, ot.current & 1), e = On(e, t, n), e !== null ? e.sibling : null);
        qe(ot, ot.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return rd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), qe(ot, ot.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Xc(e, t, n);
    }
    return On(e, t, n);
  }
  var sd, Zl, ad, ld;
  sd = function(e, t) {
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
  }, Zl = function() {
  }, ad = function(e, t, n, i) {
    var l = e.memoizedProps;
    if (l !== i) {
      e = t.stateNode, gi(xn.current);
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
          typeof l.onClick != "function" && typeof i.onClick == "function" && (e.onclick = Fs);
      }
      be(n, i);
      var h;
      n = null;
      for ($ in l) if (!i.hasOwnProperty($) && l.hasOwnProperty($) && l[$] != null) if ($ === "style") {
        var k = l[$];
        for (h in k) k.hasOwnProperty(h) && (n || (n = {}), n[h] = "");
      } else $ !== "dangerouslySetInnerHTML" && $ !== "children" && $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && $ !== "autoFocus" && (d.hasOwnProperty($) ? u || (u = []) : (u = u || []).push($, null));
      for ($ in i) {
        var x = i[$];
        if (k = l?.[$], i.hasOwnProperty($) && x !== k && (x != null || k != null)) if ($ === "style") if (k) {
          for (h in k) !k.hasOwnProperty(h) || x && x.hasOwnProperty(h) || (n || (n = {}), n[h] = "");
          for (h in x) x.hasOwnProperty(h) && k[h] !== x[h] && (n || (n = {}), n[h] = x[h]);
        } else n || (u || (u = []), u.push(
          $,
          n
        )), n = x;
        else $ === "dangerouslySetInnerHTML" ? (x = x ? x.__html : void 0, k = k ? k.__html : void 0, x != null && k !== x && (u = u || []).push($, x)) : $ === "children" ? typeof x != "string" && typeof x != "number" || (u = u || []).push($, "" + x) : $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && (d.hasOwnProperty($) ? (x != null && $ === "onScroll" && nt("scroll", e), u || k === x || (u = [])) : (u = u || []).push($, x));
      }
      n && (u = u || []).push("style", n);
      var $ = u;
      (t.updateQueue = $) && (t.flags |= 4);
    }
  }, ld = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function Gr(e, t) {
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
  function Fm(e, t, n) {
    var i = t.pendingProps;
    switch (jl(t), t.tag) {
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
        return Bt(t.type) && Ds(), At(t), null;
      case 3:
        return i = t.stateNode, Zi(), it(zt), it(_t), Rl(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Us(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, hn !== null && (uo(hn), hn = null))), Zl(e, t), At(t), null;
      case 5:
        Al(t);
        var l = gi(Br.current);
        if (n = t.type, e !== null && t.stateNode != null) ad(e, t, n, i, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return At(t), null;
          }
          if (e = gi(xn.current), Us(t)) {
            i = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (i[jn] = t, i[$r] = u, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Rr.length; l++) nt(Rr[l], i);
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
                Qe(i, u), nt("invalid", i);
            }
            be(n, u), l = null;
            for (var h in u) if (u.hasOwnProperty(h)) {
              var k = u[h];
              h === "children" ? typeof k == "string" ? i.textContent !== k && (u.suppressHydrationWarning !== !0 && $s(i.textContent, k, e), l = ["children", k]) : typeof k == "number" && i.textContent !== "" + k && (u.suppressHydrationWarning !== !0 && $s(
                i.textContent,
                k,
                e
              ), l = ["children", "" + k]) : d.hasOwnProperty(h) && k != null && h === "onScroll" && nt("scroll", i);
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
                typeof u.onClick == "function" && (i.onclick = Fs);
            }
            i = l, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = pt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(n, { is: i.is }) : (e = h.createElement(n), n === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, n), e[jn] = t, e[$r] = i, sd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (h = Le(n, i), n) {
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
                  for (l = 0; l < Rr.length; l++) nt(Rr[l], e);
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
                  Qe(e, i), l = gt(e, i), nt("invalid", e);
                  break;
                default:
                  l = i;
              }
              be(n, l), k = l;
              for (u in k) if (k.hasOwnProperty(u)) {
                var x = k[u];
                u === "style" ? on(e, x) : u === "dangerouslySetInnerHTML" ? (x = x ? x.__html : void 0, x != null && qt(e, x)) : u === "children" ? typeof x == "string" ? (n !== "textarea" || x !== "") && Gt(e, x) : typeof x == "number" && Gt(e, "" + x) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (d.hasOwnProperty(u) ? x != null && u === "onScroll" && nt("scroll", e) : x != null && G(e, u, x, h));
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
                  typeof l.onClick == "function" && (e.onclick = Fs);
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
        if (e && t.stateNode != null) ld(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = gi(Br.current), gi(xn.current), Us(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[jn] = t, (u = i.nodeValue !== n) && (e = Qt, e !== null)) switch (e.tag) {
              case 3:
                $s(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && $s(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[jn] = t, t.stateNode = i;
        }
        return At(t), null;
      case 13:
        if (it(ot), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (rt && Yt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) cc(), Qi(), t.flags |= 98560, u = !1;
          else if (u = Us(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[jn] = t;
            } else Qi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            At(t), u = !1;
          } else hn !== null && (uo(hn), hn = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ot.current & 1) !== 0 ? yt === 0 && (yt = 3) : ho())), t.updateQueue !== null && (t.flags |= 4), At(t), null);
      case 4:
        return Zi(), Zl(e, t), e === null && Lr(t.stateNode.containerInfo), At(t), null;
      case 10:
        return Cl(t.type._context), At(t), null;
      case 17:
        return Bt(t.type) && Ds(), At(t), null;
      case 19:
        if (it(ot), u = t.memoizedState, u === null) return At(t), null;
        if (i = (t.flags & 128) !== 0, h = u.rendering, h === null) if (i) Gr(u, !1);
        else {
          if (yt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = Js(e), h !== null) {
              for (t.flags |= 128, Gr(u, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) u = n, e = i, u.flags &= 14680066, h = u.alternate, h === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = h.childLanes, u.lanes = h.lanes, u.child = h.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = h.memoizedProps, u.memoizedState = h.memoizedState, u.updateQueue = h.updateQueue, u.type = h.type, e = h.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return qe(ot, ot.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && lt() > nr && (t.flags |= 128, i = !0, Gr(u, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Js(h), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Gr(u, !0), u.tail === null && u.tailMode === "hidden" && !h.alternate && !rt) return At(t), null;
          } else 2 * lt() - u.renderingStartTime > nr && n !== 1073741824 && (t.flags |= 128, i = !0, Gr(u, !1), t.lanes = 4194304);
          u.isBackwards ? (h.sibling = t.child, t.child = h) : (n = u.last, n !== null ? n.sibling = h : t.child = h, u.last = h);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = lt(), t.sibling = null, n = ot.current, qe(ot, i ? n & 1 | 2 : n & 1), t) : (At(t), null);
      case 22:
      case 23:
        return fo(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (Jt & 1073741824) !== 0 && (At(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : At(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Im(e, t) {
    switch (jl(t), t.tag) {
      case 1:
        return Bt(t.type) && Ds(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zi(), it(zt), it(_t), Rl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Al(t), null;
      case 13:
        if (it(ot), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Qi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return it(ot), null;
      case 4:
        return Zi(), null;
      case 10:
        return Cl(t.type._context), null;
      case 22:
      case 23:
        return fo(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var sa = !1, Pt = !1, Dm = typeof WeakSet == "function" ? WeakSet : Set, pe = null;
  function er(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      ct(e, t, i);
    }
    else n.current = null;
  }
  function ql(e, t, n) {
    try {
      n();
    } catch (i) {
      ct(e, t, i);
    }
  }
  var od = !1;
  function zm(e, t) {
    if (dl = Es, e = zu(), il(e)) {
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
          var h = 0, k = -1, x = -1, $ = 0, Y = 0, Z = e, Q = null;
          t: for (; ; ) {
            for (var me; Z !== n || l !== 0 && Z.nodeType !== 3 || (k = h + l), Z !== u || i !== 0 && Z.nodeType !== 3 || (x = h + i), Z.nodeType === 3 && (h += Z.nodeValue.length), (me = Z.firstChild) !== null; )
              Q = Z, Z = me;
            for (; ; ) {
              if (Z === e) break t;
              if (Q === n && ++$ === l && (k = h), Q === u && ++Y === i && (x = h), (me = Z.nextSibling) !== null) break;
              Z = Q, Q = Z.parentNode;
            }
            Z = me;
          }
          n = k === -1 || x === -1 ? null : { start: k, end: x };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (fl = { focusedElem: e, selectionRange: n }, Es = !1, pe = t; pe !== null; ) if (t = pe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, pe = e;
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
              var ge = ke.memoizedProps, ft = ke.memoizedState, P = t.stateNode, E = P.getSnapshotBeforeUpdate(t.elementType === t.type ? ge : mn(t.type, ge), ft);
              P.__reactInternalSnapshotBeforeUpdate = E;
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
    return ke = od, od = !1, ke;
  }
  function Wr(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var l = i = i.next;
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          l.destroy = void 0, u !== void 0 && ql(t, n, u);
        }
        l = l.next;
      } while (l !== i);
    }
  }
  function aa(e, t) {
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
  function eo(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function ud(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ud(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[$r], delete t[vl], delete t[Sm], delete t[wm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function cd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function dd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || cd(e.return)) return null;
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
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Fs));
    else if (i !== 4 && (e = e.child, e !== null)) for (to(e, t, n), e = e.sibling; e !== null; ) to(e, t, n), e = e.sibling;
  }
  function no(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (no(e, t, n), e = e.sibling; e !== null; ) no(e, t, n), e = e.sibling;
  }
  var Ct = null, pn = !1;
  function ei(e, t, n) {
    for (n = n.child; n !== null; ) fd(e, t, n), n = n.sibling;
  }
  function fd(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
      jt.onCommitFiberUnmount(Je, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Pt || er(n, t);
      case 6:
        var i = Ct, l = pn;
        Ct = null, ei(e, t, n), Ct = i, pn = l, Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ct.removeChild(n.stateNode));
        break;
      case 18:
        Ct !== null && (pn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? pl(e.parentNode, n) : e.nodeType === 1 && pl(e, n), Er(e)) : pl(Ct, n.stateNode));
        break;
      case 4:
        i = Ct, l = pn, Ct = n.stateNode.containerInfo, pn = !0, ei(e, t, n), Ct = i, pn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Pt && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          l = i = i.next;
          do {
            var u = l, h = u.destroy;
            u = u.tag, h !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && ql(n, t, h), l = l.next;
          } while (l !== i);
        }
        ei(e, t, n);
        break;
      case 1:
        if (!Pt && (er(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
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
  function hd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Dm()), t.forEach(function(i) {
        var l = Ym.bind(null, e, i);
        n.has(i) || (n.add(i), i.then(l, l));
      });
    }
  }
  function vn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var i = 0; i < n.length; i++) {
      var l = n[i];
      try {
        var u = e, h = t, k = h;
        e: for (; k !== null; ) {
          switch (k.tag) {
            case 5:
              Ct = k.stateNode, pn = !1;
              break e;
            case 3:
              Ct = k.stateNode.containerInfo, pn = !0;
              break e;
            case 4:
              Ct = k.stateNode.containerInfo, pn = !0;
              break e;
          }
          k = k.return;
        }
        if (Ct === null) throw Error(o(160));
        fd(u, h, l), Ct = null, pn = !1;
        var x = l.alternate;
        x !== null && (x.return = null), l.return = null;
      } catch ($) {
        ct(l, t, $);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) md(t, e), t = t.sibling;
  }
  function md(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (vn(t, e), wn(e), i & 4) {
          try {
            Wr(3, e, e.return), aa(3, e);
          } catch (ge) {
            ct(e, e.return, ge);
          }
          try {
            Wr(5, e, e.return);
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 1:
        vn(t, e), wn(e), i & 512 && n !== null && er(n, n.return);
        break;
      case 5:
        if (vn(t, e), wn(e), i & 512 && n !== null && er(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Gt(l, "");
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        if (i & 4 && (l = e.stateNode, l != null)) {
          var u = e.memoizedProps, h = n !== null ? n.memoizedProps : u, k = e.type, x = e.updateQueue;
          if (e.updateQueue = null, x !== null) try {
            k === "input" && u.type === "radio" && u.name != null && we(l, u), Le(k, h);
            var $ = Le(k, u);
            for (h = 0; h < x.length; h += 2) {
              var Y = x[h], Z = x[h + 1];
              Y === "style" ? on(l, Z) : Y === "dangerouslySetInnerHTML" ? qt(l, Z) : Y === "children" ? Gt(l, Z) : G(l, Y, Z, $);
            }
            switch (k) {
              case "input":
                Re(l, u);
                break;
              case "textarea":
                Ie(l, u);
                break;
              case "select":
                var Q = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!u.multiple;
                var me = u.value;
                me != null ? st(l, !!u.multiple, me, !1) : Q !== !!u.multiple && (u.defaultValue != null ? st(
                  l,
                  !!u.multiple,
                  u.defaultValue,
                  !0
                ) : st(l, !!u.multiple, u.multiple ? [] : "", !1));
            }
            l[$r] = u;
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 6:
        if (vn(t, e), wn(e), i & 4) {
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
        if (vn(t, e), wn(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Er(t.containerInfo);
        } catch (ge) {
          ct(e, e.return, ge);
        }
        break;
      case 4:
        vn(t, e), wn(e);
        break;
      case 13:
        vn(t, e), wn(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (so = lt())), i & 4 && hd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Pt = ($ = Pt) || Y, vn(t, e), Pt = $) : vn(t, e), wn(e), i & 8192) {
          if ($ = e.memoizedState !== null, (e.stateNode.isHidden = $) && !Y && (e.mode & 1) !== 0) for (pe = e, Y = e.child; Y !== null; ) {
            for (Z = pe = Y; pe !== null; ) {
              switch (Q = pe, me = Q.child, Q.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Wr(4, Q, Q.return);
                  break;
                case 1:
                  er(Q, Q.return);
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
                  er(Q, Q.return);
                  break;
                case 22:
                  if (Q.memoizedState !== null) {
                    kd(Z);
                    continue;
                  }
              }
              me !== null ? (me.return = Q, pe = me) : kd(Z);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, Z = e; ; ) {
            if (Z.tag === 5) {
              if (Y === null) {
                Y = Z;
                try {
                  l = Z.stateNode, $ ? (u = l.style, typeof u.setProperty == "function" ? u.setProperty("display", "none", "important") : u.display = "none") : (k = Z.stateNode, x = Z.memoizedProps.style, h = x != null && x.hasOwnProperty("display") ? x.display : null, k.style.display = Ce("display", h));
                } catch (ge) {
                  ct(e, e.return, ge);
                }
              }
            } else if (Z.tag === 6) {
              if (Y === null) try {
                Z.stateNode.nodeValue = $ ? "" : Z.memoizedProps;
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
        vn(t, e), wn(e), i & 4 && hd(e);
        break;
      case 21:
        break;
      default:
        vn(
          t,
          e
        ), wn(e);
    }
  }
  function wn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (cd(n)) {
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
            var u = dd(e);
            no(e, u, l);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, k = dd(e);
            to(e, k, h);
            break;
          default:
            throw Error(o(161));
        }
      } catch (x) {
        ct(e, e.return, x);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Bm(e, t, n) {
    pe = e, pd(e);
  }
  function pd(e, t, n) {
    for (var i = (e.mode & 1) !== 0; pe !== null; ) {
      var l = pe, u = l.child;
      if (l.tag === 22 && i) {
        var h = l.memoizedState !== null || sa;
        if (!h) {
          var k = l.alternate, x = k !== null && k.memoizedState !== null || Pt;
          k = sa;
          var $ = Pt;
          if (sa = h, (Pt = x) && !$) for (pe = l; pe !== null; ) h = pe, x = h.child, h.tag === 22 && h.memoizedState !== null ? yd(l) : x !== null ? (x.return = h, pe = x) : yd(l);
          for (; u !== null; ) pe = u, pd(u), u = u.sibling;
          pe = l, sa = k, Pt = $;
        }
        vd(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, pe = u) : vd(e);
    }
  }
  function vd(e) {
    for (; pe !== null; ) {
      var t = pe;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Pt || aa(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !Pt) if (n === null) i.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : mn(t.type, n.memoizedProps);
                i.componentDidUpdate(l, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && kc(t, u, i);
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
                kc(t, h, n);
              }
              break;
            case 5:
              var k = t.stateNode;
              if (n === null && t.flags & 4) {
                n = k;
                var x = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    x.autoFocus && n.focus();
                    break;
                  case "img":
                    x.src && (n.src = x.src);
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
                var $ = t.alternate;
                if ($ !== null) {
                  var Y = $.memoizedState;
                  if (Y !== null) {
                    var Z = Y.dehydrated;
                    Z !== null && Er(Z);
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
          Pt || t.flags & 512 && eo(t);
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
  function kd(e) {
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
  function yd(e) {
    for (; pe !== null; ) {
      var t = pe;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              aa(4, t);
            } catch (x) {
              ct(t, n, x);
            }
            break;
          case 1:
            var i = t.stateNode;
            if (typeof i.componentDidMount == "function") {
              var l = t.return;
              try {
                i.componentDidMount();
              } catch (x) {
                ct(t, l, x);
              }
            }
            var u = t.return;
            try {
              eo(t);
            } catch (x) {
              ct(t, u, x);
            }
            break;
          case 5:
            var h = t.return;
            try {
              eo(t);
            } catch (x) {
              ct(t, h, x);
            }
        }
      } catch (x) {
        ct(t, t.return, x);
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
  var Vm = Math.ceil, la = K.ReactCurrentDispatcher, io = K.ReactCurrentOwner, sn = K.ReactCurrentBatchConfig, ze = 0, St = null, mt = null, Tt = 0, Jt = 0, tr = Yn(0), yt = 0, Qr = null, xi = 0, oa = 0, ro = 0, Yr = null, Kt = null, so = 0, nr = 1 / 0, $n = null, ua = !1, ao = null, ti = null, ca = !1, ni = null, da = 0, Jr = 0, lo = null, fa = -1, ha = 0;
  function $t() {
    return (ze & 6) !== 0 ? lt() : fa !== -1 ? fa : fa = lt();
  }
  function ii(e) {
    return (e.mode & 1) === 0 ? 1 : (ze & 2) !== 0 && Tt !== 0 ? Tt & -Tt : Em.transition !== null ? (ha === 0 && (ha = du()), ha) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : ju(e.type)), e);
  }
  function kn(e, t, n, i) {
    if (50 < Jr) throw Jr = 0, lo = null, Error(o(185));
    jr(e, n, i), ((ze & 2) === 0 || e !== St) && (e === St && ((ze & 2) === 0 && (oa |= n), yt === 4 && ri(e, Tt)), Ut(e, i), n === 1 && ze === 0 && (t.mode & 1) === 0 && (nr = lt() + 500, Bs && Xn()));
  }
  function Ut(e, t) {
    var n = e.callbackNode;
    Eh(e, t);
    var i = Ss(e, e === St ? Tt : 0);
    if (i === 0) n !== null && ys(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && ys(n), t === 1) e.tag === 0 ? Nm(jd.bind(null, e)) : sc(jd.bind(null, e)), jm(function() {
        (ze & 6) === 0 && Xn();
      }), n = null;
      else {
        switch (fu(i)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = R;
            break;
          case 16:
            n = he;
            break;
          case 536870912:
            n = vt;
            break;
          default:
            n = he;
        }
        n = Md(n, gd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function gd(e, t) {
    if (fa = -1, ha = 0, (ze & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (ir() && e.callbackNode !== n) return null;
    var i = Ss(e, e === St ? Tt : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = ma(e, i);
    else {
      t = i;
      var l = ze;
      ze |= 2;
      var u = Sd();
      (St !== e || Tt !== t) && ($n = null, nr = lt() + 500, wi(e, t));
      do
        try {
          Hm();
          break;
        } catch (k) {
          xd(e, k);
        }
      while (!0);
      El(), la.current = u, ze = l, mt !== null ? t = 0 : (St = null, Tt = 0, t = yt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ba(e), l !== 0 && (i = l, t = oo(e, l))), t === 1) throw n = Qr, wi(e, 0), ri(e, i), Ut(e, lt()), n;
      if (t === 6) ri(e, i);
      else {
        if (l = e.current.alternate, (i & 30) === 0 && !Km(l) && (t = ma(e, i), t === 2 && (u = Ba(e), u !== 0 && (i = u, t = oo(e, u))), t === 1)) throw n = Qr, wi(e, 0), ri(e, i), Ut(e, lt()), n;
        switch (e.finishedWork = l, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ni(e, Kt, $n);
            break;
          case 3:
            if (ri(e, i), (i & 130023424) === i && (t = so + 500 - lt(), 10 < t)) {
              if (Ss(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & i) !== i) {
                $t(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = ml(Ni.bind(null, e, Kt, $n), t);
              break;
            }
            Ni(e, Kt, $n);
            break;
          case 4:
            if (ri(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, l = -1; 0 < i; ) {
              var h = 31 - ht(i);
              u = 1 << h, h = t[h], h > l && (l = h), i &= ~u;
            }
            if (i = l, i = lt() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Vm(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = ml(Ni.bind(null, e, Kt, $n), i);
              break;
            }
            Ni(e, Kt, $n);
            break;
          case 5:
            Ni(e, Kt, $n);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Ut(e, lt()), e.callbackNode === n ? gd.bind(null, e) : null;
  }
  function oo(e, t) {
    var n = Yr;
    return e.current.memoizedState.isDehydrated && (wi(e, t).flags |= 256), e = ma(e, t), e !== 2 && (t = Kt, Kt = n, t !== null && uo(t)), e;
  }
  function uo(e) {
    Kt === null ? Kt = e : Kt.push.apply(Kt, e);
  }
  function Km(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var i = 0; i < n.length; i++) {
          var l = n[i], u = l.getSnapshot;
          l = l.value;
          try {
            if (!fn(u(), l)) return !1;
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
    for (t &= ~ro, t &= ~oa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - ht(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function jd(e) {
    if ((ze & 6) !== 0) throw Error(o(327));
    ir();
    var t = Ss(e, 0);
    if ((t & 1) === 0) return Ut(e, lt()), null;
    var n = ma(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Ba(e);
      i !== 0 && (t = i, n = oo(e, i));
    }
    if (n === 1) throw n = Qr, wi(e, 0), ri(e, t), Ut(e, lt()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ni(e, Kt, $n), Ut(e, lt()), null;
  }
  function co(e, t) {
    var n = ze;
    ze |= 1;
    try {
      return e(t);
    } finally {
      ze = n, ze === 0 && (nr = lt() + 500, Bs && Xn());
    }
  }
  function Si(e) {
    ni !== null && ni.tag === 0 && (ze & 6) === 0 && ir();
    var t = ze;
    ze |= 1;
    var n = sn.transition, i = We;
    try {
      if (sn.transition = null, We = 1, e) return e();
    } finally {
      We = i, sn.transition = n, ze = t, (ze & 6) === 0 && Xn();
    }
  }
  function fo() {
    Jt = tr.current, it(tr);
  }
  function wi(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, gm(n)), mt !== null) for (n = mt.return; n !== null; ) {
      var i = n;
      switch (jl(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && Ds();
          break;
        case 3:
          Zi(), it(zt), it(_t), Rl();
          break;
        case 5:
          Al(i);
          break;
        case 4:
          Zi();
          break;
        case 13:
          it(ot);
          break;
        case 19:
          it(ot);
          break;
        case 10:
          Cl(i.type._context);
          break;
        case 22:
        case 23:
          fo();
      }
      n = n.return;
    }
    if (St = e, mt = e = si(e.current, null), Tt = Jt = t, yt = 0, Qr = null, ro = oa = xi = 0, Kt = Yr = null, yi !== null) {
      for (t = 0; t < yi.length; t++) if (n = yi[t], i = n.interleaved, i !== null) {
        n.interleaved = null;
        var l = i.next, u = n.pending;
        if (u !== null) {
          var h = u.next;
          u.next = l, i.next = h;
        }
        n.pending = i;
      }
      yi = null;
    }
    return e;
  }
  function xd(e, t) {
    do {
      var n = mt;
      try {
        if (El(), Xs.current = ta, Zs) {
          for (var i = ut.memoizedState; i !== null; ) {
            var l = i.queue;
            l !== null && (l.pending = null), i = i.next;
          }
          Zs = !1;
        }
        if (ji = 0, xt = kt = ut = null, Vr = !1, Kr = 0, io.current = null, n === null || n.return === null) {
          yt = 1, Qr = t, mt = null;
          break;
        }
        e: {
          var u = e, h = n.return, k = n, x = t;
          if (t = Tt, k.flags |= 32768, x !== null && typeof x == "object" && typeof x.then == "function") {
            var $ = x, Y = k, Z = Y.tag;
            if ((Y.mode & 1) === 0 && (Z === 0 || Z === 11 || Z === 15)) {
              var Q = Y.alternate;
              Q ? (Y.updateQueue = Q.updateQueue, Y.memoizedState = Q.memoizedState, Y.lanes = Q.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var me = Gc(h);
            if (me !== null) {
              me.flags &= -257, Wc(me, h, k, u, t), me.mode & 1 && Hc(u, $, t), t = me, x = $;
              var ke = t.updateQueue;
              if (ke === null) {
                var ge = /* @__PURE__ */ new Set();
                ge.add(x), t.updateQueue = ge;
              } else ke.add(x);
              break e;
            } else {
              if ((t & 1) === 0) {
                Hc(u, $, t), ho();
                break e;
              }
              x = Error(o(426));
            }
          } else if (rt && k.mode & 1) {
            var ft = Gc(h);
            if (ft !== null) {
              (ft.flags & 65536) === 0 && (ft.flags |= 256), Wc(ft, h, k, u, t), wl(qi(x, k));
              break e;
            }
          }
          u = x = qi(x, k), yt !== 4 && (yt = 2), Yr === null ? Yr = [u] : Yr.push(u), u = h;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var P = Kc(u, x, t);
                vc(u, P);
                break e;
              case 1:
                k = x;
                var E = u.type, L = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof E.getDerivedStateFromError == "function" || L !== null && typeof L.componentDidCatch == "function" && (ti === null || !ti.has(L)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var se = Uc(u, k, t);
                  vc(u, se);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        Nd(n);
      } catch (je) {
        t = je, mt === n && n !== null && (mt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Sd() {
    var e = la.current;
    return la.current = ta, e === null ? ta : e;
  }
  function ho() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), St === null || (xi & 268435455) === 0 && (oa & 268435455) === 0 || ri(St, Tt);
  }
  function ma(e, t) {
    var n = ze;
    ze |= 2;
    var i = Sd();
    (St !== e || Tt !== t) && ($n = null, wi(e, t));
    do
      try {
        Um();
        break;
      } catch (l) {
        xd(e, l);
      }
    while (!0);
    if (El(), ze = n, la.current = i, mt !== null) throw Error(o(261));
    return St = null, Tt = 0, yt;
  }
  function Um() {
    for (; mt !== null; ) wd(mt);
  }
  function Hm() {
    for (; mt !== null && !gs(); ) wd(mt);
  }
  function wd(e) {
    var t = Td(e.alternate, e, Jt);
    e.memoizedProps = e.pendingProps, t === null ? Nd(e) : mt = t, io.current = null;
  }
  function Nd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Fm(n, t, Jt), n !== null) {
          mt = n;
          return;
        }
      } else {
        if (n = Im(n, t), n !== null) {
          n.flags &= 32767, mt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          yt = 6, mt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        mt = t;
        return;
      }
      mt = t = e;
    } while (t !== null);
    yt === 0 && (yt = 5);
  }
  function Ni(e, t, n) {
    var i = We, l = sn.transition;
    try {
      sn.transition = null, We = 1, Gm(e, t, n, i);
    } finally {
      sn.transition = l, We = i;
    }
    return null;
  }
  function Gm(e, t, n, i) {
    do
      ir();
    while (ni !== null);
    if ((ze & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (Ch(e, u), e === St && (mt = St = null, Tt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ca || (ca = !0, Md(he, function() {
      return ir(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = sn.transition, sn.transition = null;
      var h = We;
      We = 1;
      var k = ze;
      ze |= 4, io.current = null, zm(e, n), md(n, e), fm(fl), Es = !!dl, fl = dl = null, e.current = n, Bm(n), za(), ze = k, We = h, sn.transition = u;
    } else e.current = n;
    if (ca && (ca = !1, ni = e, da = l), u = e.pendingLanes, u === 0 && (ti = null), Bn(n.stateNode), Ut(e, lt()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], i(l.value, { componentStack: l.stack, digest: l.digest });
    if (ua) throw ua = !1, e = ao, ao = null, e;
    return (da & 1) !== 0 && e.tag !== 0 && ir(), u = e.pendingLanes, (u & 1) !== 0 ? e === lo ? Jr++ : (Jr = 0, lo = e) : Jr = 0, Xn(), null;
  }
  function ir() {
    if (ni !== null) {
      var e = fu(da), t = sn.transition, n = We;
      try {
        if (sn.transition = null, We = 16 > e ? 16 : e, ni === null) var i = !1;
        else {
          if (e = ni, ni = null, da = 0, (ze & 6) !== 0) throw Error(o(331));
          var l = ze;
          for (ze |= 4, pe = e.current; pe !== null; ) {
            var u = pe, h = u.child;
            if ((pe.flags & 16) !== 0) {
              var k = u.deletions;
              if (k !== null) {
                for (var x = 0; x < k.length; x++) {
                  var $ = k[x];
                  for (pe = $; pe !== null; ) {
                    var Y = pe;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Wr(8, Y, u);
                    }
                    var Z = Y.child;
                    if (Z !== null) Z.return = Y, pe = Z;
                    else for (; pe !== null; ) {
                      Y = pe;
                      var Q = Y.sibling, me = Y.return;
                      if (ud(Y), Y === $) {
                        pe = null;
                        break;
                      }
                      if (Q !== null) {
                        Q.return = me, pe = Q;
                        break;
                      }
                      pe = me;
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
                  Wr(9, u, u.return);
              }
              var P = u.sibling;
              if (P !== null) {
                P.return = u.return, pe = P;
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
                    aa(9, k);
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
            jt.onPostCommitFiberRoot(Je, e);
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
  function Ed(e, t, n) {
    t = qi(n, t), t = Kc(e, t, 1), e = qn(e, t, 1), t = $t(), e !== null && (jr(e, 1, t), Ut(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) Ed(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Ed(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (ti === null || !ti.has(i))) {
          e = qi(n, e), e = Uc(t, e, 1), t = qn(t, e, 1), e = $t(), t !== null && (jr(t, 1, e), Ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Wm(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = $t(), e.pingedLanes |= e.suspendedLanes & n, St === e && (Tt & n) === n && (yt === 4 || yt === 3 && (Tt & 130023424) === Tt && 500 > lt() - so ? wi(e, 0) : ro |= n), Ut(e, t);
  }
  function Cd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = xs, xs <<= 1, (xs & 130023424) === 0 && (xs = 4194304)));
    var n = $t();
    e = Rn(e, t), e !== null && (jr(e, t, n), Ut(e, n));
  }
  function Qm(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Cd(e, n);
  }
  function Ym(e, t) {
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
    i !== null && i.delete(t), Cd(e, n);
  }
  var Td;
  Td = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Vt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Vt = !1, $m(e, t, n);
      Vt = (e.flags & 131072) !== 0;
    }
    else Vt = !1, rt && (t.flags & 1048576) !== 0 && ac(t, Ks, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        ra(e, t), e = t.pendingProps;
        var l = Hi(t, _t.current);
        Xi(t, n), l = $l(null, t, i, e, l, n);
        var u = Fl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Bt(i) ? (u = !0, zs(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, _l(t), l.updater = na, t.stateNode = l, l._reactInternals = t, Kl(t, i, e, n), t = Wl(null, t, i, !0, u, n)) : (t.tag = 0, rt && u && gl(t), Ot(null, t, l, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (ra(e, t), e = t.pendingProps, l = i._init, i = l(i._payload), t.type = i, l = t.tag = Xm(i), e = mn(i, e), l) {
            case 0:
              t = Gl(null, t, i, e, n);
              break e;
            case 1:
              t = qc(null, t, i, e, n);
              break e;
            case 11:
              t = Qc(null, t, i, e, n);
              break e;
            case 14:
              t = Yc(null, t, i, mn(i.type, e), n);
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
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : mn(i, l), Gl(e, t, i, l, n);
      case 1:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : mn(i, l), qc(e, t, i, l, n);
      case 3:
        e: {
          if (ed(t), e === null) throw Error(o(387));
          i = t.pendingProps, u = t.memoizedState, l = u.element, pc(e, t), Ys(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.element, u.isDehydrated) if (u = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = qi(Error(o(423)), t), t = td(e, t, i, n, l);
            break e;
          } else if (i !== l) {
            l = qi(Error(o(424)), t), t = td(e, t, i, n, l);
            break e;
          } else for (Yt = Qn(t.stateNode.containerInfo.firstChild), Qt = t, rt = !0, hn = null, n = hc(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Qi(), i === l) {
              t = On(e, t, n);
              break e;
            }
            Ot(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return yc(t), e === null && Sl(t), i = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, h = l.children, hl(i, l) ? h = null : u !== null && hl(i, u) && (t.flags |= 32), Zc(e, t), Ot(e, t, h, n), t.child;
      case 6:
        return e === null && Sl(t), null;
      case 13:
        return nd(e, t, n);
      case 4:
        return bl(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Yi(t, null, i, n) : Ot(e, t, i, n), t.child;
      case 11:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : mn(i, l), Qc(e, t, i, l, n);
      case 7:
        return Ot(e, t, t.pendingProps, n), t.child;
      case 8:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Ot(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (i = t.type._context, l = t.pendingProps, u = t.memoizedProps, h = l.value, qe(Gs, i._currentValue), i._currentValue = h, u !== null) if (fn(u.value, h)) {
            if (u.children === l.children && !zt.current) {
              t = On(e, t, n);
              break e;
            }
          } else for (u = t.child, u !== null && (u.return = t); u !== null; ) {
            var k = u.dependencies;
            if (k !== null) {
              h = u.child;
              for (var x = k.firstContext; x !== null; ) {
                if (x.context === i) {
                  if (u.tag === 1) {
                    x = Ln(-1, n & -n), x.tag = 2;
                    var $ = u.updateQueue;
                    if ($ !== null) {
                      $ = $.shared;
                      var Y = $.pending;
                      Y === null ? x.next = x : (x.next = Y.next, Y.next = x), $.pending = x;
                    }
                  }
                  u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), Tl(
                    u.return,
                    n,
                    t
                  ), k.lanes |= n;
                  break;
                }
                x = x.next;
              }
            } else if (u.tag === 10) h = u.type === t.type ? null : u.child;
            else if (u.tag === 18) {
              if (h = u.return, h === null) throw Error(o(341));
              h.lanes |= n, k = h.alternate, k !== null && (k.lanes |= n), Tl(h, n, t), h = u.sibling;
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
        return l = t.type, i = t.pendingProps.children, Xi(t, n), l = nn(l), i = i(l), t.flags |= 1, Ot(e, t, i, n), t.child;
      case 14:
        return i = t.type, l = mn(i, t.pendingProps), l = mn(i.type, l), Yc(e, t, i, l, n);
      case 15:
        return Jc(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : mn(i, l), ra(e, t), t.tag = 1, Bt(i) ? (e = !0, zs(t)) : e = !1, Xi(t, n), Bc(t, i, l), Kl(t, i, l, n), Wl(null, t, i, !0, e, n);
      case 19:
        return rd(e, t, n);
      case 22:
        return Xc(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Md(e, t) {
    return Et(e, t);
  }
  function Jm(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function an(e, t, n, i) {
    return new Jm(e, t, n, i);
  }
  function mo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Xm(e) {
    if (typeof e == "function") return mo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ee) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function si(e, t) {
    var n = e.alternate;
    return n === null ? (n = an(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function pa(e, t, n, i, l, u) {
    var h = 2;
    if (i = e, typeof e == "function") mo(e) && (h = 1);
    else if (typeof e == "string") h = 5;
    else e: switch (e) {
      case O:
        return Ei(n.children, l, u, t);
      case F:
        h = 8, l |= 8;
        break;
      case re:
        return e = an(12, n, t, l | 2), e.elementType = re, e.lanes = u, e;
      case J:
        return e = an(13, n, t, l), e.elementType = J, e.lanes = u, e;
      case ce:
        return e = an(19, n, t, l), e.elementType = ce, e.lanes = u, e;
      case le:
        return va(n, l, u, t);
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
          case U:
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
  function Ei(e, t, n, i) {
    return e = an(7, e, i, t), e.lanes = n, e;
  }
  function va(e, t, n, i) {
    return e = an(22, e, i, t), e.elementType = le, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function po(e, t, n) {
    return e = an(6, e, null, t), e.lanes = n, e;
  }
  function vo(e, t, n) {
    return t = an(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Zm(e, t, n, i, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Va(0), this.expirationTimes = Va(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Va(0), this.identifierPrefix = i, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function ko(e, t, n, i, l, u, h, k, x) {
    return e = new Zm(e, t, n, k, x), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = an(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, _l(u), e;
  }
  function qm(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: I, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function _d(e) {
    if (!e) return Jn;
    e = e._reactInternals;
    e: {
      if (Mn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Bt(t.type)) {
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
      if (Bt(n)) return ic(e, n, t);
    }
    return t;
  }
  function bd(e, t, n, i, l, u, h, k, x) {
    return e = ko(n, i, !0, e, l, u, h, k, x), e.context = _d(null), n = e.current, i = $t(), l = ii(n), u = Ln(i, l), u.callback = t ?? null, qn(n, u, l), e.current.lanes = l, jr(e, l, i), Ut(e, i), e;
  }
  function ka(e, t, n, i) {
    var l = t.current, u = $t(), h = ii(l);
    return n = _d(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ln(u, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = qn(l, t, h), e !== null && (kn(e, l, h, u), Qs(e, l, h)), h;
  }
  function ya(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Ad(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function yo(e, t) {
    Ad(e, t), (e = e.alternate) && Ad(e, t);
  }
  function ep() {
    return null;
  }
  var Pd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function go(e) {
    this._internalRoot = e;
  }
  ga.prototype.render = go.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ka(e, t, null, null);
  }, ga.prototype.unmount = go.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Si(function() {
        ka(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function ga(e) {
    this._internalRoot = e;
  }
  ga.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = pu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Hn.length && t !== 0 && t < Hn[n].priority; n++) ;
      Hn.splice(n, 0, e), n === 0 && yu(e);
    }
  };
  function jo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ja(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Rd() {
  }
  function tp(e, t, n, i, l) {
    if (l) {
      if (typeof i == "function") {
        var u = i;
        i = function() {
          var $ = ya(h);
          u.call($);
        };
      }
      var h = bd(t, i, e, 0, null, !1, !1, "", Rd);
      return e._reactRootContainer = h, e[_n] = h.current, Lr(e.nodeType === 8 ? e.parentNode : e), Si(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof i == "function") {
      var k = i;
      i = function() {
        var $ = ya(x);
        k.call($);
      };
    }
    var x = ko(e, 0, !1, null, null, !1, !1, "", Rd);
    return e._reactRootContainer = x, e[_n] = x.current, Lr(e.nodeType === 8 ? e.parentNode : e), Si(function() {
      ka(t, x, n, i);
    }), x;
  }
  function xa(e, t, n, i, l) {
    var u = n._reactRootContainer;
    if (u) {
      var h = u;
      if (typeof l == "function") {
        var k = l;
        l = function() {
          var x = ya(h);
          k.call(x);
        };
      }
      ka(t, h, e, l);
    } else h = tp(n, t, e, l, i);
    return ya(h);
  }
  hu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = gr(t.pendingLanes);
          n !== 0 && (Ka(t, n | 1), Ut(t, lt()), (ze & 6) === 0 && (nr = lt() + 500, Xn()));
        }
        break;
      case 13:
        Si(function() {
          var i = Rn(e, 1);
          if (i !== null) {
            var l = $t();
            kn(i, e, 1, l);
          }
        }), yo(e, 1);
    }
  }, Ua = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = $t();
        kn(t, e, 134217728, n);
      }
      yo(e, 134217728);
    }
  }, mu = function(e) {
    if (e.tag === 13) {
      var t = ii(e), n = Rn(e, t);
      if (n !== null) {
        var i = $t();
        kn(n, e, t, i);
      }
      yo(e, t);
    }
  }, pu = function() {
    return We;
  }, vu = function(e, t) {
    var n = We;
    try {
      return We = e, t();
    } finally {
      We = n;
    }
  }, un = function(e, t, n) {
    switch (t) {
      case "input":
        if (Re(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var i = n[t];
            if (i !== e && i.form === e.form) {
              var l = Is(i);
              if (!l) throw Error(o(90));
              ne(i), Re(i, l);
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
  }, hs = co, vr = Si;
  var np = { usingClientEntryPoint: !1, Events: [Fr, Ki, Is, cn, Tn, co] }, Xr = { findFiberByHostInstance: mi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, ip = { bundleType: Xr.bundleType, version: Xr.version, rendererPackageName: Xr.rendererPackageName, rendererConfig: Xr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: K.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = vs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Xr.findFiberByHostInstance || ep, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Sa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Sa.isDisabled && Sa.supportsFiber) try {
      Je = Sa.inject(ip), jt = Sa;
    } catch {
    }
  }
  return Ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = np, Ht.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!jo(t)) throw Error(o(200));
    return qm(e, t, null, n);
  }, Ht.createRoot = function(e, t) {
    if (!jo(e)) throw Error(o(299));
    var n = !1, i = "", l = Pd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = ko(e, 1, !1, null, null, n, !1, i, l), e[_n] = t.current, Lr(e.nodeType === 8 ? e.parentNode : e), new go(t);
  }, Ht.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = vs(t), e = e === null ? null : e.stateNode, e;
  }, Ht.flushSync = function(e) {
    return Si(e);
  }, Ht.hydrate = function(e, t, n) {
    if (!ja(t)) throw Error(o(200));
    return xa(null, e, t, !0, n);
  }, Ht.hydrateRoot = function(e, t, n) {
    if (!jo(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, l = !1, u = "", h = Pd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = bd(t, null, e, 1, n ?? null, l, !1, u, h), e[_n] = t.current, Lr(e), i) for (e = 0; e < i.length; e++) n = i[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new ga(t);
  }, Ht.render = function(e, t, n) {
    if (!ja(t)) throw Error(o(200));
    return xa(null, e, t, !1, n);
  }, Ht.unmountComponentAtNode = function(e) {
    if (!ja(e)) throw Error(o(40));
    return e._reactRootContainer ? (Si(function() {
      xa(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Ht.unstable_batchedUpdates = co, Ht.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!ja(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return xa(e, t, n, !1, i);
  }, Ht.version = "18.3.1-next-f1338f8080-20240426", Ht;
}
var Bd;
function fp() {
  if (Bd) return wo.exports;
  Bd = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), wo.exports = dp(), wo.exports;
}
var Vd;
function hp() {
  if (Vd) return wa;
  Vd = 1;
  var r = fp();
  return wa.createRoot = r.createRoot, wa.hydrateRoot = r.hydrateRoot, wa;
}
var mp = hp();
const pp = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], a = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], c = [64, 59, 55, 50, 45, 40], d = c.at(-1), f = { pentatonic: 15, "3nps": 17 }, p = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], j = ["e", "B", "G", "D", "A", "E"], T = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], C = {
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
  }, M = 26, A = 72, N = 30, w = 54, _ = 34, z = 11, G = (M + A) / 2, K = N + (c.length - 1) * _ + 30, B = (V) => A + V * w, I = (V) => V === 0 ? G : B(V) - w / 2, O = (V) => N + V * _;
  function F(V, te, X) {
    const ve = a.indexOf(r[V][0]) + Number(X.slice(-1)) - 1, D = ve % a.length, ne = o[D] + 12 * Math.floor(ve / a.length), ae = V + te - ne;
    return a[D] + (ae < 0 ? "♭" : "♯").repeat(Math.abs(ae));
  }
  function re(V) {
    return [...V.base, ...V.add].sort((te, X) => te[0] - X[0]);
  }
  function ee(V, te, X) {
    const ve = te + (X ? 1 : 0), D = m[ve % m.length], ne = Math.min(...D.map(([Re]) => Re)), ae = Math.max(...D.map(([, Re]) => Re));
    let we = (V - d % 12 + 12) % 12 - (X ? 8 : 5) + 12 * Math.floor(ve / m.length);
    return ne + we < 0 && (we += 12), ae + we > f.pentatonic && (we -= 12), {
      strings: D.map((Re) => Re.map((Xe) => Xe + we)),
      start: ne + we,
      end: ae + we
    };
  }
  function xe(V, te, X) {
    const ve = X[te], D = (V + ve - d % 12 + 12) % 12, ne = d + D - ve, ae = c.map((de, Ne) => {
      const we = te + (c.length - 1 - Ne) * 3;
      return [we, we + 1, we + 2].map((Re) => {
        const Xe = Math.floor(Re / X.length), He = X[Re % X.length];
        return ne + He + 12 * Xe - de;
      });
    });
    return {
      strings: ae,
      start: Math.min(...ae.map((de) => de[0])),
      end: Math.max(...ae.map((de) => de.at(-1)))
    };
  }
  function Ee(V, te) {
    const X = [], ve = Math.ceil(-V.end / 12) * 12;
    for (let ne = ve; V.start + ne <= te; ne += 12) {
      const ae = V.strings.map((Ne) => Ne.map((we) => we + ne).filter((we) => we >= 0 && we <= te)), de = ae.flat();
      X.push({
        strings: ae,
        start: Math.min(...de),
        end: Math.max(...de),
        partial: V.start + ne < 0 || V.end + ne > te
      });
    }
    const D = X.filter((ne) => !ne.partial);
    return D.length ? D : X;
  }
  function J(V) {
    return re(V).length === p;
  }
  function ce(V, te, X) {
    const ve = J(te);
    V.querySelector('[value="3nps"]').disabled = !ve, V.value = ve ? X ?? "3nps" : "pentatonic";
  }
  function U(V, te, X, ve, D) {
    const ne = re(te).map(([ae]) => ae);
    return ve.map((ae) => {
      const de = ae - 1, Ne = X === "3nps" ? xe(V, de, ne) : ee(V, de, te.base === g), we = D === void 0 ? [Ne] : Ee(Ne, D);
      return { number: ae, positions: we };
    });
  }
  function ue(V, te) {
    const X = V.getBoundingClientRect(), ve = V.querySelectorAll(te);
    let D = 1 / 0;
    ve.forEach((ne) => {
      const ae = ne.getBoundingClientRect();
      let de = 0;
      ae.left < X.left ? de = ae.left - X.left - 8 : ae.right > X.right && (de = ae.right - X.right + 8), Math.abs(de) < Math.abs(D) && (D = de);
    }), Number.isFinite(D) && (V.scrollLeft += D);
  }
  function le(V, te = !1) {
    const X = V === "3nps" ? p : m.length;
    return Array.from({ length: X }, (ve, D) => {
      const ne = D + 1;
      return '<label class="box-toggle" data-box="' + ne + '"><input type="checkbox" value="' + ne + '"' + (te && D === 0 ? " checked" : "") + "> Boksi " + ne + "</label>";
    }).join("");
  }
  function W(V, te) {
    const X = re(te), ve = new Map(X.map(([ne, ae]) => [ne, F(V, ne, ae)])), D = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return X.flatMap(([ne, ae]) => D.flatMap(({ suffix: de, base: Ne }) => {
      const we = Ne.map(([Re]) => ve.get((ne + Re) % 12));
      return we.every(Boolean) ? {
        root: (V + ne) % 12,
        degree: Number(String(ae).replace(/\D/g, "")),
        name: we[0] + de,
        notes: we,
        base: Ne,
        add: []
      } : [];
    }));
  }
  function oe(V, te) {
    const X = V.base.map(([ne]) => (V.root + ne) % 12), ve = c.map((ne) => {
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
              const we = [ae.fret, de.fret, Ne.fret], Re = Math.min(...we), Xe = Math.max(...we);
              if (Xe - Re > 3) continue;
              const He = Array(c.length).fill(null);
              He.splice(ne, 3, ...we), D.push({ strings: He, low: Re, high: Xe });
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
  }, S = [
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
  function y(V, te) {
    const X = q[V + ":" + te];
    if (X) return { frets: X, barre: null };
    let ve = null;
    return S.forEach(({ string: D, openPC: ne, shapes: ae }) => {
      const de = ae[te];
      if (!de) return;
      let Ne = (V - ne + 12) % 12;
      if (Ne + Math.min(...de.filter((Xe) => Xe !== null)) < 0 && (Ne += 12), ve && ve.fret <= Ne) return;
      const we = de.map((Xe) => Xe === null ? null : Ne + Xe), Re = Ne > 0 && de.at(-1) === 0 ? { fret: Ne, from: D, to: de.length - 1 } : null;
      ve = { fret: Ne, frets: we, barre: Re };
    }), ve && { frets: ve.frets, barre: ve.barre };
  }
  function ie(V, { frets: te, barre: X }, ve) {
    const we = [...c].reverse(), Re = te.filter((Ie) => Ie > 0), He = !Re.length || Math.max(...Re) <= 4 && (te.includes(0) || Math.min(...Re) === 1) ? 1 : Math.min(...Re), et = (Ie) => 24 + Ie * 14, st = (Ie) => 30 + (Ie - He) * 18 + 18 / 2, gt = 102;
    let Qe = '<svg class="chord-svg" viewBox="0 0 108 ' + (gt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + ve + "-ote paksusta kielestä ohueen: " + te.map((Ie) => Ie ?? "x").join(" ") + '">';
    for (let Ie = 0; Ie <= 4; Ie++)
      Qe += '<line class="' + (Ie === 0 && He === 1 ? "nut" : "fret") + '" x1="' + et(0) + '" y1="' + (30 + Ie * 18) + '" x2="' + et(5) + '" y2="' + (30 + Ie * 18) + '"/>';
    return te.forEach((Ie, Ze) => {
      Qe += '<line class="string" x1="' + et(Ze) + '" y1="30" x2="' + et(Ze) + '" y2="' + gt + '"/>';
    }), He > 1 && (Qe += '<text class="fret-label" x="15" y="' + (st(He) + 4) + '">' + He + "</text>"), X && (Qe += '<rect class="barre" x="' + (et(X.from) - 6.5) + '" y="' + (st(X.fret) - 6.5) + '" width="' + ((X.to - X.from) * 14 + 13) + '" height="13" rx="6.5"/>'), te.forEach((Ie, Ze) => {
      if (Ie === null) {
        Qe += '<text class="marker" x="' + et(Ze) + '" y="22">×</text>';
        return;
      }
      const pt = (we[Ze] + Ie) % 12 === V;
      if (Ie === 0) {
        Qe += '<circle class="open' + (pt ? " root-open" : "") + '" cx="' + et(Ze) + '" cy="18" r="4.5"/>';
        return;
      }
      X && Ie === X.fret && Ze >= X.from && Ze <= X.to && !pt || (Qe += '<circle class="' + (pt ? "root" : "tone") + '" cx="' + et(Ze) + '" cy="' + st(Ie) + '" r="6.5"/>');
    }), Qe + "</svg>";
  }
  function fe(V, te) {
    const X = new URLSearchParams(location.search), ve = r.indexOf(X.get("toonikka")), D = X.get("asteikko");
    return {
      rootPC: ve === -1 ? V : ve,
      scaleId: Object.hasOwn(C, D) ? D : te
    };
  }
  function Se(V, te, X) {
    return V + "?" + new URLSearchParams({ toonikka: r[te], asteikko: X });
  }
  function H(V, te, X, {
    boxes: ve = [],
    onlyBoxNotes: D = !1,
    automatic: ne = !0,
    focusDegree: ae = "",
    grip: de = null,
    barre: Ne = null,
    label: we = r[V] + " " + te.name,
    notes: Re = null,
    targets: Xe = !1,
    muteFret: He = null
  } = {}) {
    const et = B(X), st = et + 48, gt = st + 28, Qe = N - 14, Ie = O(c.length - 1) + 14, Ze = Ie - Qe, pt = ne ? 680 : Math.ceil(gt * 0.64), Zt = ve.flatMap((_e) => _e.positions), It = {};
    te.base.forEach(([_e, be]) => It[(V + _e) % 12] = { deg: be, added: !1 }), te.add.forEach(([_e, be]) => It[(V + _e) % 12] = { deg: be, added: !0 });
    const qt = c.map((_e, be) => !!de && de[be] === null), Gt = !!de && He !== null, Rt = T.filter((_e, be) => qt[be]).reverse(), yn = we + ". " + X + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Rt.length ? " Soittamatta jäävät kielet: " + Rt.join(", ") + "." : "");
    let Ce = '<svg viewBox="0 0 ' + gt + " " + K + '" style="min-width:' + pt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Xe ? "group" : "img") + '" aria-label="' + yn + '">';
    Ce += '<rect x="' + M + '" y="' + Qe + '" width="' + (A - M) + '" height="' + Ze + '" rx="6" fill="#2a2338"/>', Ce += '<rect x="' + A + '" y="' + Qe + '" width="' + (et - A) + '" height="' + Ze + '" fill="#231a12"/>', Ce += '<rect x="' + et + '" y="' + Qe + '" width="' + (gt - et - 4) + '" height="' + Ze + '" rx="8" fill="#32251e"/>';
    for (let _e = 1; _e <= X; _e++)
      Ce += '<line x1="' + B(_e) + '" y1="' + Qe + '" x2="' + B(_e) + '" y2="' + Ie + '" stroke="#6f5b47" stroke-width="2"/>';
    Ce += '<rect x="' + (A - 3) + '" y="' + Qe + '" width="6" height="' + Ze + '" rx="2" fill="#d8cbb6"/>', Ce += '<rect x="' + (st - 11) + '" y="' + (Qe + 3) + '" width="22" height="' + (Ze - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', Ce += '<rect x="' + (st - 4) + '" y="' + (Qe + 7) + '" width="3" height="' + (Ze - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const on = (Qe + Ie) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((_e) => _e <= X).forEach((_e) => Ce += '<circle cx="' + I(_e) + '" cy="' + on + '" r="5.5" fill="#7a6550"/>');
    for (let _e = 12; _e <= X; _e += 12)
      Ce += '<circle cx="' + I(_e) + '" cy="' + (on - _) + '" r="5.5" fill="#7a6550"/>', Ce += '<circle cx="' + I(_e) + '" cy="' + (on + _) + '" r="5.5" fill="#7a6550"/>';
    Ce += '<text x="' + G + '" y="' + (K - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', Ce += '<text x="' + A + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', Ce += '<text x="' + st + '" y="' + (K - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let _e = 1; _e <= X; _e++)
      Ce += '<text x="' + I(_e) + '" y="' + (K - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + _e + "</text>";
    if (ve.forEach(({ number: _e, positions: be }) => {
      be.forEach((Le) => {
        const Ge = Le.partial ? "box-highlight box-partial" : "box-highlight";
        Ce += '<g class="' + Ge + '" data-box="' + _e + '" aria-hidden="true">';
        const at = Le.strings.find((Nt) => Nt.length), un = (I(at[0]) + I(at.at(-1))) / 2;
        Ce += '<text class="box-number" x="' + un + '" y="12">' + _e + "</text>", Le.strings.forEach((Nt, Lt) => {
          if (!Nt.length) return;
          const Cn = I(Nt[0]) - 16, cn = I(Nt.at(-1)) - I(Nt[0]) + 32;
          Ce += '<rect class="box-band" x="' + Cn + '" y="' + (O(Lt) - 14) + '" width="' + cn + '" height="28" rx="14"/>';
        }), Ce += "</g>";
      });
    }), c.forEach((_e, be) => {
      const Le = 1 + be * 0.45, Ge = O(be), at = qt[be] && !Gt;
      at ? Ce += '<text class="muted-mark" x="' + G + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : qt[be] && He === 0 || (Ce += '<line x1="' + (M + 4) + '" y1="' + Ge + '" x2="' + (A - 4) + '" y2="' + Ge + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ce += "<g" + (at ? ' opacity=".35"' : "") + ">", Ce += '<line x1="' + A + '" y1="' + Ge + '" x2="' + (st + 5) + '" y2="' + Ge + '" stroke="#b9b9c4" stroke-width="' + Le.toFixed(2) + '"/>', Ce += '<circle cx="' + (st + 5) + '" cy="' + Ge + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', Ce += "</g>", Ce += '<text x="13" y="' + (Ge + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + j[be] + "</text>";
    }), de && Ne && Ne.fret >= 1 && Ne.fret <= X) {
      const _e = O(Ne.from), be = O(Ne.to), Le = Math.min(_e, be) - 6, Ge = Math.max(_e, be) + 6;
      Ce += '<rect class="barre-indicator" x="' + (I(Ne.fret) - 7) + '" y="' + Le + '" width="14" height="' + (Ge - Le) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Xe && (Ce += '<g class="fret-targets">', c.forEach((_e, be) => {
      for (let Le = 0; Le <= X; Le++) {
        const Ge = Le ? T[be] + "-kieli, " + Le + ". nauha" : "vapaa " + T[be] + "-kieli", at = Le ? w : A - M - 6;
        Ce += '<rect class="fret-target" role="button" tabindex="0" data-string="' + be + '" data-fret="' + Le + '" data-midi="' + (_e + Le) + '" aria-label="' + Ge + '" x="' + (I(Le) - at / 2) + '" y="' + (O(be) - _ / 2) + '" width="' + at + '" height="' + _ + '" fill="transparent"/>';
      }
    }), Ce += "</g>"), (Re ?? []).forEach(({ string: _e, fret: be, label: Le, kind: Ge }) => {
      Ce += '<g class="octave-note octave-' + Ge + '">', Ce += '<circle cx="' + I(be) + '" cy="' + O(_e) + '" r="' + z + '"/>', Ce += '<text x="' + I(be) + '" y="' + (O(_e) + 3.5) + '" font-size="' + (Le.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Le + "</text>", Ce += "</g>";
    }), de && (Ce += '<g class="grip-notes">'), (Re ? [] : c).forEach((_e, be) => {
      for (let Le = 0; Le <= X; Le++) {
        const Ge = (_e + Le) % 12;
        if (!(Ge in It) || de && de[be] !== Le || D && !Zt.some(({ strings: cn }) => {
          const Tn = cn[be];
          return Tn.length > 0 && Le >= Tn[0] && Le <= Tn.at(-1);
        })) continue;
        const at = It[Ge], un = at.deg === "1", Nt = at.added ? "#f0a13c" : un ? "#4b2fd6" : "#6d4aff", Lt = at.added ? "#1a1430" : "#fff";
        at.deg === ae && (Ce += '<circle class="focus-note" cx="' + I(Le) + '" cy="' + O(be) + '" r="14.5"/>');
        const Cn = de ? ' data-string="' + (be + 1) + '" data-fret="' + Le + '" data-degree="' + at.deg + '"' : "";
        Ce += "<circle" + Cn + ' cx="' + I(Le) + '" cy="' + O(be) + '" r="' + z + '" fill="' + Nt + '" stroke="' + (un ? "#fff" : "#1a1430") + '" stroke-width="' + (un ? 2.5 : 1) + '"/>', Ce += '<text x="' + I(Le) + '" y="' + (O(be) + 3.5) + '" font-size="' + (at.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Lt + '" text-anchor="middle">' + at.deg + "</text>";
      }
    }), de && (Ce += "</g>"), Gt && qt.forEach((_e, be) => {
      if (!_e) return;
      const Le = I(He), Ge = O(be);
      Ce += '<g class="muted-mark grip-mute" data-string="' + (be + 1) + '" data-fret="' + He + '">', Ce += '<circle cx="' + Le + '" cy="' + Ge + '" r="9" fill="' + (He === 0 ? "#2a2338" : "#231a12") + '"/>', Ce += '<text x="' + Le + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ce += "</g>";
    }), Ce += "</svg>", Ce;
  }
  return {
    CHROM: r,
    OPEN_PITCHES: c,
    PENT_MAJ: g,
    SCALES: C,
    noteName: F,
    scaleNotes: re,
    scaleTriads: W,
    triadGrips: oe,
    chordGrip: y,
    renderChordDiagram: ie,
    selectionFromURL: fe,
    selectionHref: Se,
    renderBoard: H,
    BOX_FRETS: f,
    supportsThreeNoteBoxes: J,
    syncBoxSystem: ce,
    fingeringBoxes: U,
    boxOptions: le,
    revealPositions: ue
  };
})();
globalThis.MusicMapFretboard = pp;
function Co(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function vp(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function kp(r) {
  const a = vp(r), o = Math.round(a), c = (a - o) * 100;
  return { midi: o, cents: c };
}
const De = globalThis.MusicMapFretboard, Be = (r) => (r % 12 + 12) % 12, yp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], gp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Pe = (r, a = !1, o = !1) => (a ? gp : yp)[Be(r)] + (o ? Math.floor(r / 12) - 1 : ""), oi = (r) => De.CHROM[Be(r)], rs = (r, a, o) => De.noteName(Be(r), a, o);
function jp(r, a) {
  const o = Math.floor(r / 12) - 1;
  return a[0] === "B" && Be(r) < 2 ? o - 1 : a[0] === "C" && Be(r) > 9 ? o + 1 : o;
}
const Xt = ["ohut E", "B", "G", "D", "A", "paksu E"], iu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Pf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], xp = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], bi = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Fe = (r, a) => ({ string: r, fret: a, midi: De.OPEN_PITCHES[r] + a });
function mr(r, a, o) {
  return [...r].sort((c, d) => c - d).flatMap((c) => Array.from({ length: Math.max(0, o - a + 1) }, (d, f) => Fe(c, a + f)));
}
const Ue = (r) => `${r.string}:${r.fret}`, _i = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Rf = (r, a) => a === "maj" ? `${oi(r)}-duurisointu` : a === "min" ? `${oi(r)}-mollisointu` : `${oi(r)}7-sointu`, ss = [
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
], Kd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Lf(r, a) {
  const o = Kd[a] ?? Kd.E, c = Be(r - o.root);
  return o.frets.flatMap((d, f) => d === null ? [] : [Fe(f, d + c)]);
}
const Fo = "writes", Of = "writeRevision", $f = "writeId", ru = 2e3, Sp = 5e3;
let Ci;
function Ff() {
  if (Ci) return Ci;
  const r = new Promise((a, o) => {
    let c = !0;
    const d = () => {
      c = !1, clearTimeout(p);
    }, f = (j) => {
      d(), o(new Error(j));
    }, p = setTimeout(() => f("Selaintietokanta ei vastannut."), ru), m = () => f("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const j = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      j.onupgradeneeded = (T) => {
        c ? T.oldVersion === 0 && j.result.createObjectStore(Fo) : j.transaction?.abort();
      }, j.onsuccess = () => {
        const T = j.result;
        if (!c) {
          T.close();
          return;
        }
        d(), T.onversionchange = T.onclose = () => {
          T.close(), Ci === r && (Ci = void 0);
        }, a(T);
      }, j.onerror = j.onblocked = m;
    } catch {
      m();
    }
  });
  return Ci = r, r.catch(() => {
    Ci === r && (Ci = void 0);
  }), r;
}
function as(r) {
  try {
    const a = JSON.parse(r ?? "null"), o = a?.[Of];
    return {
      version: a?.version,
      id: a?.[$f],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function wp(r, a, o) {
  return a === void 0 ? r : { ...r, [Of]: a, [$f]: o };
}
function Np(r) {
  return r ? "revision" in r ? { last: { ...r, version: as(r.raw ?? null).version } } : r : {};
}
function Ta(r, a) {
  return r.revision === a.revision && r.id === a.id;
}
function Mi() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function If(r, a, o, c) {
  return new Promise((d, f) => {
    const p = o - Date.now();
    if (p <= 0) {
      f(Mi());
      return;
    }
    const m = r.transaction(Fo, "readwrite", { durability: "strict" });
    let j = !0, T;
    const v = () => {
      j = !1, clearTimeout(C);
    }, g = (M) => {
      if (j) {
        v();
        try {
          m.abort();
        } catch {
        }
        f(M);
      }
    }, C = setTimeout(() => g(Mi()), p);
    m.oncomplete = () => {
      j && (v(), d(T));
    }, m.onabort = () => {
      j && (v(), f(m.error ?? Mi()));
    };
    try {
      const M = m.objectStore(Fo), A = M.get(a);
      A.onsuccess = () => {
        if (j) {
          if (Date.now() >= o) {
            g(Mi());
            return;
          }
          try {
            T = c(Np(A.result), M);
          } catch (N) {
            g(N);
          }
        }
      };
    } catch (M) {
      g(M);
    }
  });
}
class fr extends Error {
}
async function Df(r, a) {
  const o = r.getItem(a);
  if (o === null) return { raw: o, digest: null };
  const c = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(o)), d = Array.from(new Uint8Array(c), (f) => f.toString(16).padStart(2, "0")).join("");
  return { raw: o, digest: d };
}
function zf(r, a) {
  const o = as(a);
  if (r.intent) {
    if (Ta(r.intent, o)) return a;
    throw new fr();
  }
  const c = r.last;
  if (!c || Ta(c, o)) return a;
  if (c.raw !== void 0 && Ta(c, as(c.raw)) && a === c.predecessor) return c.raw;
  throw new fr();
}
function Ep(r, a, o) {
  return a === r.raw || a === null || o === r.predecessor;
}
async function Io(r, a) {
  for (; ; )
    try {
      return await a();
    } catch (o) {
      if (!(o instanceof fr)) throw o;
      if (Date.now() + 25 >= r)
        throw new Error("Selaintallennuksen tilaa ei voitu varmistaa. Eriävää kopiota ei korvattu.");
      await new Promise((c) => setTimeout(c, 25));
    }
}
async function Do(r, a, o, c) {
  const d = await Df(o, a).catch(() => {
  });
  return If(r, a, c, (f, p) => {
    const m = f.confirmed;
    if (!m) {
      if (!d) throw Mi();
      const v = o.getItem(a), g = zf(f, v);
      return { raw: g, mirrored: g === v };
    }
    const j = { raw: m.raw, mirrored: !1 };
    if (!d) return j;
    const T = o.getItem(a);
    if (T !== m.raw) {
      if (T !== d.raw) throw new fr();
      if (!Ep(m, T, d.digest)) return j;
      try {
        o.setItem(a, m.raw);
      } catch {
        return j;
      }
    }
    return m.mirrored || p.put({ confirmed: { ...m, mirrored: !0 } }, a), { ...j, mirrored: !0 };
  });
}
function Cp(r, a, o) {
  return Bf(r, async () => {
    const c = await Ff(), d = Date.now() + ru;
    return Io(d, () => Do(c, r, a, d));
  }, o);
}
function Tp(r, a, o, c) {
  return Bf(r, async () => {
    const d = await Ff(), f = Date.now() + ru, p = crypto.randomUUID(), m = await Io(f, async () => {
      const j = await Df(a, r), T = await If(d, r, f, (v, g) => {
        const C = a.getItem(r);
        if (C !== j.raw) throw new fr();
        const M = v.confirmed;
        if (M && C !== M.raw) return;
        const A = M ? M.raw : zf(v, C), N = Math.max(M?.revision ?? 0, v.last?.revision ?? 0, as(A).revision ?? 0) + 1;
        if (!Number.isSafeInteger(N)) throw Mi();
        const w = o(A, N, p);
        if (w === void 0) return { raw: A };
        if (!Ta({ revision: N, id: p }, as(w))) throw Mi();
        return g.put({ confirmed: { revision: N, id: p, raw: w, predecessor: j.digest, mirrored: !1 } }, r), { raw: w };
      });
      if (T) return T.raw;
      throw await Do(d, r, a, f), new fr();
    });
    try {
      return await Io(f, () => Do(d, r, a, f));
    } catch {
      return { raw: m, mirrored: !1 };
    }
  }, c);
}
async function Bf(r, a, o) {
  if (!o) return a();
  const c = new AbortController();
  let d = !1, f;
  try {
    return await new Promise((p, m) => {
      f = setTimeout(() => {
        m(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), c.abort();
      }, Sp), o.request(r, { signal: c.signal }, () => {
        if (!c.signal.aborted)
          return d = !0, clearTimeout(f), a().then(p, m);
      }).catch(m);
    });
  } catch (p) {
    if (clearTimeout(f), d || c.signal.aborted) throw p;
    return a();
  }
}
const Ma = {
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
}, Fa = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, li = (r, a, o, c) => typeof r == "number" && Number.isFinite(r) ? Math.max(a, Math.min(o, r)) : c, Nn = (r, a, o) => a.includes(r) ? r : o;
function ls(r) {
  const a = { ...Ma };
  a.mode = Nn(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], a.mode), a.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, c) => o - c) : a.strings, a.strings.length || (a.strings = [...Ma.strings]), a.min = Math.round(li(r.min, 0, 24, a.min)), a.max = Math.round(li(r.max, a.min, 24, Math.max(a.min, a.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (a[o] = r[o]);
  return a.check = Nn(r.check, ["class", "pitch"], a.check), a.input = Nn(r.input, ["mic", "board"], a.input), a.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : a.rounds, a.root = Math.round(li(r.root, 0, 11, a.root)), a.scale = typeof r.scale == "string" && Object.hasOwn(De.SCALES, r.scale) ? r.scale : a.scale, a.box = Math.round(li(r.box, 0, 5, a.box)), a.order = Nn(r.order, ["random", "up", "down"], a.order), a.chord = Nn(r.chord, ["maj", "min", "dom7"], a.chord), a.chordTone = Nn(r.chordTone, ["build", "random", "1", "3", "5", "7"], a.chordTone), a.chord !== "dom7" && a.chordTone === "7" && (a.chordTone = "build"), a.shape = Nn(r.shape, ["C", "A", "G", "E", "D"], a.shape), a.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, c) => o - c) : a.intervals, a.intervals.length || (a.intervals = [...Ma.intervals]), a.direction = Nn(r.direction, ["up", "down", "both"], a.direction), a.hints = Nn(r.hints, ["off", "always", "fade"], a.hints), a.activity = Nn(r.activity, ["play", "degree"], a.activity), a.minRms = li(r.minRms, 1e-3, 0.15, a.minRms), a.clarity = li(r.clarity, 0.85, 0.99, a.clarity), a.stability = li(r.stability, 120, 800, a.stability), a.cents = li(r.cents, 10, 45, a.cents), a.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", a;
}
function Ud(r, a) {
  const o = new URLSearchParams(r), c = { ...a };
  for (const [d, f] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(d) && Object.assign(c, { [f]: o.get(d) });
  for (const [d, f] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(d) && (c[f] = Number(o.get(d)));
  o.has("kielet") && (c.strings = o.get("kielet").split(",").map((d) => Number(d) - 1)), o.has("intervallit") && (c.intervals = o.get("intervallit").split(",").map(Number));
  for (const [d, f] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(d) && (c[f] = o.get(d) === "1");
  if (o.has("toonikka")) {
    const d = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), f = d.charAt(0).toUpperCase() + d.slice(1), p = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(De.CHROM.indexOf(f), p.indexOf(f), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(f));
    m >= 0 && (c.root = m);
  }
  return ls(c);
}
function Mp(r) {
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
const Ai = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Fn = (r) => r.mode === "scale" && r.order !== "random", Vf = (r) => ["note", "degree"].includes(Ai(r)) ? "class" : Fn(r) ? "pitch" : r.check, Na = (r) => Ai(r) === "mic", qr = "musiikin-kartta:harjoittelu", su = 3, zo = () => ({ version: su, settings: { ...Ma }, stats: {}, recent: [], sessions: [] }), Kf = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, ln = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function _p(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((a) => ln(r[a])) && r.correct <= r.attempts && (r.errors === void 0 || ln(r.errors)) && (r.ema === void 0 || ln(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || ln(r.emaMs));
}
function bp(r) {
  return !!r && typeof r.id == "string" && ln(r.count) && ln(r.first) && r.first <= r.count && ln(r.ms) && ln(r.at) && (r.solo === void 0 || ln(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || ln(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function To(r) {
  if (!r) return zo();
  const a = JSON.parse(r);
  if (!a || ![1, 2, 3].includes(a.version) || !a.stats || typeof a.stats != "object" || Array.isArray(a.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(a.stats).some((p) => !_p(p))) throw new Error("Virheellisiä tilastoja");
  if (a.recent !== void 0 && (!Array.isArray(a.recent) || a.recent.some((p) => !p || typeof p.id != "string" || !ln(p.ms)))) throw new Error("Virheellisiä tuloksia");
  if (a.sessions !== void 0 && (!Array.isArray(a.sessions) || a.sessions.some((p) => !bp(p)))) throw new Error("Virheellisiä kierroksia");
  const o = a.version < 3, c = ls(a.settings ?? {}), d = o && a.settings?.hints !== "always" && a.settings?.hints !== "off";
  d && (c.hints = "off");
  const f = {
    version: su,
    settings: c,
    stats: Object.fromEntries(Object.entries(a.stats).map(([p, m]) => [p, { ...m, errors: m.errors ?? 0 }])),
    recent: (a.recent ?? []).slice(-500),
    sessions: (a.sessions ?? []).slice(-200)
  };
  return (d || a.notice === "hints-default") && (f.notice = "hints-default"), ln(a.replacedAt) && (f.replacedAt = a.replacedAt), f;
}
const Hd = 2500, Ap = 8e3, Gd = 0.3, os = (r) => r.ema ?? r.correct / r.attempts, us = (r) => r.emaMs ?? r.totalMs / r.attempts;
function au(r) {
  if (!r?.attempts) return null;
  const a = Math.max(0, Math.min(1, 1 - (us(r) - Hd) / (Ap - Hd)));
  return os(r) * 0.65 + a * 0.35;
}
function Pp(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - au(r)) * 3;
}
class Wd {
  constructor(a, o) {
    this.storage = a, this.locks = o;
    try {
      this.show(a?.getItem(qr) ?? null);
    } catch {
      this.warn();
    }
    this.loading = this.ordered, this.ready = this.loading ? this.recover().finally(() => {
      this.loading = !1, this.notify();
    }) : Promise.resolve();
  }
  storage;
  locks;
  data = zo();
  warning = "";
  cached = null;
  listeners = /* @__PURE__ */ new Set();
  pending = /* @__PURE__ */ new Map();
  queue = Promise.resolve();
  ready;
  loading = !1;
  get ordered() {
    return !!this.storage && (!!this.locks || typeof window < "u");
  }
  notify() {
    this.listeners.forEach((a) => a());
  }
  warn() {
    this.warning = "Selaintallennusta ei voitu vahvistaa. Auki olevan kierroksen vahvistamattomat vastaukset voi ladata erikseen.";
  }
  subscribe(a) {
    return this.listeners.add(a), () => {
      this.listeners.delete(a);
    };
  }
  get unconfirmedResults() {
    return [...this.pending.values()].filter(({ failed: a, result: o }) => a && o.at > (this.data.replacedAt ?? -1) && !this.data.recent.some((c) => c.id === o.id)).map(({ result: a, session: o }) => ({ result: a, session: o }));
  }
  show(a) {
    this.data = To(a), this.cached = a;
  }
  applyResult(a) {
    this.show(a.raw);
    for (const [o, c] of this.pending)
      (c.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((d) => d.id === o)) && this.pending.delete(o);
    this.warning = a.mirrored ? "" : "Selaintallennusta ei voitu vahvistaa. Sisältö on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  async recover() {
    try {
      this.storage && this.applyResult(await Cp(qr, this.storage, this.locks));
    } catch {
      this.warn();
    }
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(a, o, c = !1) {
    const d = () => {
      const m = o && this.pending.get(o);
      m && (m.failed = !0), this.warn();
    }, f = (m, j, T) => {
      let v;
      try {
        v = To(m);
      } catch (C) {
        if (!c) throw C;
        let M;
        try {
          M = JSON.parse(m ?? "null")?.version;
        } catch {
        }
        if (M !== void 0 && M !== 1 && M !== 2 && M !== su) throw C;
        v = this.data;
      }
      const g = a(v);
      return g && JSON.stringify(wp(g, j, T));
    };
    if (!this.ordered || !this.storage) {
      try {
        const m = f(this.storage?.getItem(qr) ?? this.cached);
        m !== void 0 && this.storage ? (this.storage.setItem(qr, m), this.show(m)) : m !== void 0 && typeof window > "u" ? this.show(m) : !this.storage && typeof window < "u" && d(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
      } catch {
        d();
      }
      this.notify();
      return;
    }
    const p = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await Tp(qr, p, f, this.locks)), o && this.pending.delete(o);
      } catch {
        d();
      }
      this.notify();
    }), this.queue;
  }
  settings(a, o = this.data.settings) {
    const c = Object.keys(a).filter((f) => JSON.stringify(a[f]) !== JSON.stringify(o[f])), d = Object.fromEntries(c.map((f) => [f, a[f]]));
    return this.edit((f) => ({ ...f, settings: ls({ ...f.settings, ...d }) }));
  }
  dismissNotice() {
    return this.edit((a) => (delete a.notice, a));
  }
  record(a, o) {
    return this.pending.set(a.id, { result: a, session: o?.(this.data.replacedAt) ?? null, failed: !1 }), this.notify(), this.edit((c) => {
      if (a.at <= (c.replacedAt ?? -1) || c.recent.some((j) => j.id === a.id)) return;
      const d = Kf(a), f = c.stats[d] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, p = Number(a.first), m = {
        attempts: f.attempts + 1,
        correct: f.correct + p,
        errors: f.errors + a.errors,
        totalMs: f.totalMs + a.ms,
        lastSeen: a.at,
        ema: f.attempts ? os(f) + Gd * (p - os(f)) : p,
        emaMs: f.attempts ? us(f) + Gd * (a.ms - us(f)) : a.ms
      };
      return Object.defineProperty(c.stats, d, { value: m, writable: !0, configurable: !0, enumerable: !0 }), c.recent = [...c.recent, a].slice(-500), this.putSession(c, o?.(c.replacedAt, c.recent)), c;
    }, a.id);
  }
  putSession(a, o) {
    if (o)
      return a.sessions = [...a.sessions.filter((c) => c.id !== o.id), o].slice(-200), a;
  }
  session(a) {
    return this.edit((o) => this.putSession(o, typeof a == "function" ? a(o.replacedAt, o.recent) : a));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(a) {
    if (!a.trim()) throw new Error("Tyhjä tiedosto");
    const o = To(a), c = Date.now();
    return this.edit(() => ({ ...o, replacedAt: c }), void 0, !0);
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    const a = Date.now();
    return this.edit((o) => ({ ...zo(), settings: o.settings, replacedAt: a }), void 0, !0);
  }
}
const Rp = 4e3, Qd = 12, Lp = 1500;
function Op(r, a) {
  const o = r.left + r.stickyLeft, c = r.right;
  let d = 0;
  if (a.left < o ? d = a.left - o - Qd : a.right > c && (d = a.right - c + Qd), d === 0) return null;
  const f = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + d));
  return Math.abs(f - r.scrollLeft) < 1 ? null : f;
}
function $p(r, a) {
  return a.right <= r.left + r.stickyLeft || a.left >= r.right;
}
function Uf(r, a, o, { stickySelector: c, enabled: d = !0, playback: f } = {}) {
  const p = b.useRef(0), m = b.useRef(!1), j = b.useRef(""), T = b.useRef(0), v = b.useRef(f);
  b.useEffect(() => {
    const g = r.current;
    if (!g || !d) return;
    const C = () => {
      p.current = Date.now() + Rp;
    }, M = () => {
      m.current = !0, C();
    }, A = () => {
      m.current && (m.current = !1, C());
    }, N = (w) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(w.key) && C();
    };
    return g.addEventListener("pointerdown", M, { passive: !0 }), g.addEventListener("touchstart", M, { passive: !0 }), g.addEventListener("wheel", C, { passive: !0 }), g.addEventListener("keydown", N), window.addEventListener("pointerup", A, { passive: !0 }), window.addEventListener("pointercancel", A, { passive: !0 }), window.addEventListener("touchend", A, { passive: !0 }), window.addEventListener("touchcancel", A, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", M), g.removeEventListener("touchstart", M), g.removeEventListener("wheel", C), g.removeEventListener("keydown", N), window.removeEventListener("pointerup", A), window.removeEventListener("pointercancel", A), window.removeEventListener("touchend", A), window.removeEventListener("touchcancel", A);
    };
  }, [r, d]), b.useLayoutEffect(() => {
    const g = f !== void 0 && !!f && f !== v.current;
    v.current = f, g && !m.current && (p.current = 0);
  }, [f]), b.useLayoutEffect(() => {
    f === void 0 && j.current === "" && o !== "" && Date.now() - T.current > Lp && !m.current && (p.current = 0), j.current !== "" && o === "" && (T.current = Date.now()), j.current = o;
    const g = r.current;
    if (!g || !d || !o || m.current || Date.now() < p.current) return;
    const C = g.querySelector(a);
    if (!C) return;
    const M = g.getBoundingClientRect(), A = C.getBoundingClientRect(), N = c ? g.querySelector(c) : null, w = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, _ = {
      left: M.left,
      right: M.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: w
    }, z = Op(_, A);
    if (z === null) return;
    const K = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || $p(_, A);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: z, behavior: K ? "auto" : "smooth" }) : g.scrollLeft = z;
  }, [r, a, o, c, d, f]);
}
const Fp = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), Ip = ["e", "B", "G", "D", "A", "E"];
function Hf({ string: r }) {
  return /* @__PURE__ */ s.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ s.jsx("strong", { children: Ip[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ s.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ s.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Gf = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Dp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Wf({ min: r, max: a }) {
  return /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { children: [
    /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: a - r + 1 }, (o, c) => {
      const d = r + c;
      return /* @__PURE__ */ s.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ s.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Fp.has(d) ? /* @__PURE__ */ s.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function ui({ area: r, marks: a = [], mutedStrings: o = [], disabled: c = !1, onAnswer: d, caption: f = "Otelauta", follow: p = "hints", playback: m }) {
  const j = { "--cols": r.max - r.min + 1 }, { strings: T, min: v, max: g } = r, [C, M] = b.useState({ string: Math.min(...T), fret: v }), A = b.useRef(null), N = new Map(a.map((B) => [Ue(B), B])), w = a.map((B) => `${Ue(B)}${B.kind}`).join(",");
  b.useEffect(() => {
    if (p !== "hints") return;
    const B = A.current, I = B?.querySelector(".target, .anchor");
    B && I && (B.scrollLeft += I.getBoundingClientRect().left - B.getBoundingClientRect().left - B.clientWidth / 2 + I.clientWidth / 2);
  }, [w, p]), b.useEffect(() => {
    p === "playing" && A.current && (A.current.scrollLeft = 0);
  }, [p, v, g]);
  const _ = a.find((B) => B.kind === "playing");
  Uf(A, ".playing", _ ? Ue(_) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: m });
  const [z, G] = b.useState({ left: !1, right: !1 });
  b.useEffect(() => {
    const B = A.current;
    if (!B) return;
    const I = () => {
      const F = B.scrollLeft > 2, re = B.scrollLeft + B.clientWidth < B.scrollWidth - 2;
      G((ee) => ee.left === F && ee.right === re ? ee : { left: F, right: re });
    };
    I(), B.addEventListener("scroll", I, { passive: !0 });
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(I);
    return O?.observe(B), () => {
      B.removeEventListener("scroll", I), O?.disconnect();
    };
  }, [w, v, g]);
  const K = T.includes(C.string) && C.fret >= v && C.fret <= g ? C : { string: Math.min(...T), fret: v };
  return /* @__PURE__ */ s.jsxs("div", { className: "fret-wrap" + (z.left ? " more-left" : "") + (z.right ? " more-right" : ""), children: [
    (z.left || z.right) && /* @__PURE__ */ s.jsxs("p", { className: "fret-scroll-hint", children: [
      z.left && /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      z.left && z.right ? "molemmilla puolilla" : z.right ? "oikealla" : "vasemmalla",
      z.right && /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ s.jsx("div", { ref: A, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ s.jsxs("table", { className: "practice-board", style: j, children: [
      /* @__PURE__ */ s.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ s.jsx(Wf, { min: v, max: g }),
      /* @__PURE__ */ s.jsx("tbody", { children: De.OPEN_PITCHES.map((B, I) => /* @__PURE__ */ s.jsxs("tr", { className: T.includes(I) ? "" : "unused", style: Gf(I), children: [
        /* @__PURE__ */ s.jsxs("th", { scope: "row", "aria-label": `${I + 1}. kieli: ${Xt[I]}${o.includes(I) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ s.jsx(Hf, { string: I }),
          o.includes(I) && /* @__PURE__ */ s.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        mr([I], v, g).map((O) => {
          const F = N.get(Ue(O)), re = `${Xt[I]}-kieli, ${bi(O.fret)}`;
          return /* @__PURE__ */ s.jsx("td", { className: `${O.fret === 0 ? "open-fret " : ""}${F ? F.kind === "answer" ? "target" : F.kind : ""}`, children: /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "data-string": I,
              "data-fret": O.fret,
              tabIndex: K.string === I && K.fret === O.fret ? 0 : -1,
              onFocus: () => M(O),
              onKeyDown: (ee) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) return;
                ee.preventDefault();
                const xe = [...T].sort((U, ue) => U - ue), Ee = xe.indexOf(I), J = ee.key === "ArrowUp" ? xe[Math.max(0, Ee - 1)] : ee.key === "ArrowDown" ? xe[Math.min(xe.length - 1, Ee + 1)] : I, ce = ee.key === "Home" ? v : ee.key === "End" ? g : Math.max(v, Math.min(g, O.fret + (ee.key === "ArrowRight" ? 1 : ee.key === "ArrowLeft" ? -1 : 0)));
                ee.currentTarget.closest("table")?.querySelector(`button[data-string="${J}"][data-fret="${ce}"]`)?.focus();
              },
              disabled: c || !T.includes(I),
              "aria-label": re + (F ? `, ${Dp[F.kind]}${F.label ? " " + F.label : ""}` : ""),
              onClick: () => d?.(O),
              children: F ? /* @__PURE__ */ s.jsx("span", { className: "dot", children: F.label || "●" }) : null
            }
          ) }, O.fret);
        })
      ] }, I)) })
    ] }) })
  ] });
}
function zp({ area: r, stats: a, input: o, check: c, flats: d }) {
  const { strings: f, min: p, max: m } = r, j = `${o}:${c}:solo:notes:`;
  return /* @__PURE__ */ s.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ s.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - p + 1 }, children: [
    /* @__PURE__ */ s.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ s.jsx(Wf, { min: p, max: m }),
    /* @__PURE__ */ s.jsx("tbody", { children: De.OPEN_PITCHES.map((T, v) => /* @__PURE__ */ s.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: Gf(v), children: [
      /* @__PURE__ */ s.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${Xt[v]}`, children: /* @__PURE__ */ s.jsx(Hf, { string: v }) }),
      mr([v], p, m).map((g) => {
        const C = Object.hasOwn(a, j + Ue(g)) ? a[j + Ue(g)] : void 0, M = au(C), A = M === null ? "unseen" : C.attempts < 3 ? "few" : M >= 0.8 ? "strong" : M >= 0.5 ? "growing" : "weak", N = `${Xt[v]}-kieli, ${bi(g.fret)}, ${Pe(g.midi, d)}`, w = C ? `${Math.round(M * 100)} %, ${C.correct}/${C.attempts} heti oikein, viime aikoina ${Math.round(os(C) * 100)} % ja ${(us(C) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ s.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${A}`, title: `${N}: ${w}`, children: [
          /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: M === null ? "·" : C.attempts < 3 ? "?" : Math.round(M * 100) }),
          /* @__PURE__ */ s.jsxs("span", { className: "sr-only", children: [
            N,
            ": ",
            w
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const Bp = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Ia = (r) => r.mode === "scale" ? De.scaleNotes(De.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, Qf = (r) => De.fingeringBoxes(r.root, De.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Pi(r) {
  if (r.mode === "caged") {
    const a = Lf(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...a), max: Math.max(...a), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const a = Qf(r);
    return { strings: r.strings, min: a.start, max: a.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function Vp(r) {
  const a = Pi(r);
  return a.fixed ? { ...a, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, a.min - 1), max: Math.min(24, a.max + 1) } : a;
}
function ds(r) {
  const a = Pi(r), o = mr(a.strings, a.min, a.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((f) => r.accidentals || ![1, 3, 6, 8, 10].includes(Be(f.midi)));
  if (r.mode === "caged") {
    const f = new Set(Lf(r.root, r.shape).map(Ue));
    return o.filter((p) => f.has(Ue(p)));
  }
  if (r.mode === "interval") return o;
  const c = o.filter((f) => Ia(r).some(([p]) => Be(f.midi - r.root) === p));
  if (r.mode !== "scale" || !r.box) return c;
  const d = Qf(r);
  return c.filter((f) => {
    const p = d.strings[f.string];
    return p.length > 0 && f.fret >= p[0] && f.fret <= p.at(-1);
  });
}
function Yf(r, a) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((c) => r.intervals.map((d) => ({
    iv: d,
    direction: c,
    pairs: a.flatMap((f) => a.filter((p) => p.midi === f.midi + (c === "down" ? -d : d)).map((p) => ({ reference: f, target: p })))
  }))).filter((c) => c.pairs.length);
}
function Kp(r) {
  const a = Ia(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? a : a.filter(([, o]) => o.endsWith(r.chordTone));
}
function Bo(r) {
  const a = ds(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!a.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const c = Kp(r).filter(([d]) => !a.some((f) => Be(f.midi - r.root) === d));
  return c.length ? `Valitulta alueelta puuttuu soinnun ${c.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !Yf(r, a).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Fn(r) && new Set(a.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Up(r, a) {
  const o = [...new Map([...a].sort((c, d) => c.midi - d.midi || c.string - d.string).map((c) => [c.midi, c])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function Jf(r) {
  return Fn(r) ? new Set(ds(r).map((a) => a.midi)).size : r.rounds;
}
function Hp(r, a) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? a <= 3 ? 2 : a <= 6 ? 1 : 0 : 0;
}
function rr(r, a, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const c = a.reduce((p, m) => p + m, 0), d = Math.min(0.999999999, Math.max(0, o()));
  if (!(c > 0)) return r[Math.floor(d * r.length)];
  let f = d * c;
  for (let p = 0; p < r.length; p++)
    if (f -= a[p], f < 0) return r[p];
  return r.at(-1);
}
const Yd = (r, a) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${a}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${a}:${r.activity}` : `scale:${r.root}:${r.scale}:${a}:${r.activity}`;
function Ti(r, a) {
  const o = r.filter((c) => !a(c));
  return o.length ? o : r;
}
function Gp(r, a, o = {}, c, d = Math.random) {
  const f = Bo(r);
  if (f) throw new Error(f);
  const p = Vf(r), m = Ai(r), j = p === "pitch", T = (O) => r.weak ? Pp(o[Kf({ input: m, check: p, hint: !1, item: O })]) : 1, v = (O) => rr(O, O.map(() => 1), d), g = ds(r), C = { check: p, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const O = Ti(g, (ee) => !!c && Ue(ee) === Ue(c.position)), F = rr(O, O.map((ee) => T(`notes:${Ue(ee)}`)), d), re = Pe(F.midi, r.flats, j);
    return {
      ...C,
      position: F,
      midi: F.midi,
      name: re,
      item: `notes:${Ue(F)}`,
      prompt: `Etsi ${re} ${iu[F.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const O = (xe) => `ear-note:${Be(xe.midi)}${r.reference ? ":ref" : ""}`, F = Ti(g, (xe) => !!c && Be(xe.midi) === Be(c.midi)), re = rr(F, F.map((xe) => T(O(xe))), d), ee = r.reference ? 57 + 12 * Math.round((re.midi - 57) / 12) : void 0;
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
    const O = Ti(g, (re) => !!c && re.midi === c.midi), F = rr(O, O.map((re) => T(`repeat:${re.midi}`)), d);
    return {
      ...C,
      position: F,
      midi: F.midi,
      name: Pe(F.midi, r.flats, !0),
      item: `repeat:${F.midi}`,
      sound: [F.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const O = Ti(Yf(r, g), (ee) => c?.interval === ee.iv && c?.direction === ee.direction), F = rr(O, O.map((ee) => T(`interval:${ee.iv}:${ee.direction}`)), d), re = v(Ti(F.pairs, (ee) => c?.reference === ee.reference.midi));
    return {
      ...C,
      position: re.target,
      midi: re.target.midi,
      name: Pe(re.target.midi, r.flats, !0),
      item: `interval:${F.iv}:${F.direction}`,
      interval: F.iv,
      direction: F.direction,
      reference: re.reference.midi,
      sound: [re.reference.midi, re.target.midi],
      prompt: `Kuulet ${F.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${Pe(re.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const M = Ia(r);
  let A, N = 0;
  if (Fn(r)) {
    const O = Up(r, g);
    N = O.length, A = O[a % O.length];
  } else {
    const O = M.filter(([ee]) => g.some((xe) => Be(xe.midi - r.root) === ee)), F = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [M[a % M.length]] : M.filter(([, ee]) => ee.endsWith(r.chordTone)) : Ti(O, ([ee]) => c?.interval === ee), [re] = rr(F, F.map(([ee]) => T(Yd(r, ee))), d);
    A = v(Ti(g.filter((ee) => Be(ee.midi - r.root) === re), (ee) => !!c && Ue(ee) === Ue(c.position)));
  }
  const w = Be(A.midi - r.root), _ = M.find(([O]) => O === w)[1], z = rs(r.root, w, _), G = j ? z + jp(A.midi, z) : z, K = r.mode === "scale" ? `${oi(r.root)}-${De.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${oi(r.root)}-duurisointu, ${r.shape}-muoto` : Rf(r.root, r.chord), B = r.mode !== "caged" && r.activity === "degree", I = B ? `${K}: mikä aste on ${z}?` : N ? `${K} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${a % N + 1}/${N}: ${_}. aste (${G}).` : `${K}: etsi ${_}. aste${j ? ` (${G})` : ""}.`;
  return {
    ...C,
    position: A,
    midi: A.midi,
    name: G,
    item: Yd(r, w),
    prompt: I,
    degree: _,
    interval: w,
    choices: B ? "degree" : "position"
  };
}
function Vo(r, a, o) {
  return Number.isInteger(a) && (o === "class" ? Be(r) === Be(a) : r === a);
}
function Xf(r, a, o) {
  return Vo(a.midi, o.midi, a.check) ? r.mode === "notes" ? o.string === a.position.string : Bp(r) ? ds(r).some((c) => Ue(c) === Ue(o)) : !0 : !1;
}
function Wp(r, a) {
  const o = Pi(r);
  return mr(o.strings, o.min, o.max).filter((c) => Xf(r, a, c));
}
const Mt = (r, a, o) => ({ ...r, label: a, kind: o }), Qp = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function Yp(r, a, o) {
  if (o <= 0) return { marks: [], text: "" };
  const c = o >= 2, d = Pi(r), f = mr(d.strings, d.min, d.max), p = Wp(r, a);
  if (r.mode === "notes") {
    if (c) return { marks: p.map((_) => Mt(_, a.name, "answer")), text: `${a.name} on ${Pf[a.position.string]}: ${bi(a.position.fret)}.` };
    const N = f.find((_) => _.string === a.position.string), w = Pe(N.midi, r.flats);
    return {
      marks: [Mt(N, w, "anchor")],
      text: `Apupiste: ${xp[N.string]} ${N.fret === 0 ? "vapaa sävel" : N.fret + ". nauhan sävel"} on ${w}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return c ? { marks: [Mt(a.position, a.name, "answer")], text: `Sävel on ${a.name}.` } : { marks: [Mt(a.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${Xt[a.position.string]}-kieli, ${bi(a.position.fret)}.` };
  if (r.mode === "repeat")
    return c ? { marks: p.map((N) => Mt(N, Pe(N.midi, r.flats, a.check === "pitch"), "answer")), text: `Sävel on ${a.name}.` } : { marks: [], text: `Sävel löytyy ${iu[a.position.string]}.` };
  if (r.mode === "interval") {
    const N = Pe(a.reference, r.flats, !0), w = f.filter((_) => _.midi === a.reference).map((_) => Mt(_, N, "anchor"));
    return c ? {
      marks: [...w, ...p.map((_) => Mt(_, Pe(_.midi, r.flats, !0), "answer"))],
      text: `${Qp(ss[a.interval])} ${a.direction === "up" ? "ylöspäin" : "alaspäin"}: ${N} → ${a.name}.`
    } : { marks: w, text: `Alkusävel ${N} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${a.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = ds(r), j = Ia(r), T = (N) => j.find(([w]) => w === Be(N.midi - r.root))?.[1] ?? "", v = rs(r.root, a.interval, a.degree), g = m.filter((N) => Be(N.midi - r.root) === 0), C = (N) => p.some((w) => Ue(w) === Ue(N)), M = `${a.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return c ? { marks: m.map((N) => Mt(N, T(N), C(N) ? "answer" : "shape")), text: M } : { marks: m.map((N) => Mt(N, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${a.degree}. aste?` };
  const A = r.mode === "scale" ? "asteikon" : "soinnun";
  if (a.choices === "degree") {
    const N = m.filter((w) => Be(w.midi) === Be(a.midi));
    return c ? { marks: [...(a.interval === 0 ? [] : g).map((w) => Mt(w, "1", "anchor")), ...N.map((w) => Mt(w, a.degree, "answer"))], text: `${v} on ${a.degree}. aste.` } : a.interval === 0 ? { marks: N.map((w) => Mt(w, v, "shape")), text: `Katso ${A} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((w) => Mt(w, "1", "anchor")), ...N.map((w) => Mt(w, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return c ? { marks: [...g.filter((N) => !C(N)).map((N) => Mt(N, "1", "anchor")), ...p.map((N) => Mt(N, a.degree, "answer"))], text: M } : a.interval === 0 ? { marks: [], text: `1. aste on ${A} perussävel ${oi(r.root)}.` } : { marks: g.map((N) => Mt(N, "1", "anchor")), text: `Apupiste: perussävelet (1). ${a.degree}. aste on ${a.interval} puoliaskelta perussävelen yläpuolella.` };
}
class Jp {
  constructor(a, o, c, d = () => performance.now(), f = Math.random) {
    this.settings = a, this.stats = o, this.record = c, this.now = d, this.random = f, this.total = Jf(a);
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
      this.question = Gp(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Hp(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
  answer(a, o, c, d = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const f = this.question;
    if (!(o === "degree" ? a === f.interval : o === "note" ? Vo(f.midi, a, "class") : o === "board" ? !!c && Xf(this.settings, f, c) : Vo(f.midi, a, f.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? c : void 0, j = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${Ue(m)}` : f.item,
      mode: this.settings.mode,
      input: o,
      check: f.check,
      expected: f.midi,
      played: a,
      first: this.errors === 0,
      errors: this.errors,
      ms: Math.max(0, this.now() - this.started - Math.max(0, d)),
      hint: this.hintLevel > 0,
      hintLevel: this.hintLevel,
      mismatches: this.mismatches,
      at: Date.now()
    };
    return m ? j.position = Ue(m) : this.settings.mode === "notes" && (j.position = Ue(f.position)), this.results.push(j), this.record(j), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function Ko(r) {
  const a = r.filter((o) => !o.hint);
  return {
    count: r.length,
    first: r.filter((o) => o.first).length,
    solo: a.length,
    soloFirst: a.filter((o) => o.first).length,
    guided: r.length - a.length,
    ms: r.reduce((o, c) => o + c.ms, 0)
  };
}
const Uo = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], lr = (r) => Uo.find(([a]) => a === r)?.[1] ?? r;
function Ft({ label: r, children: a }) {
  const o = b.useId();
  return /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ s.jsx("label", { htmlFor: o, children: r }),
    b.cloneElement(a, { id: o })
  ] });
}
function Jd({ legend: r, name: a, value: o, options: c, onChange: d, disabled: f }) {
  return /* @__PURE__ */ s.jsxs("fieldset", { className: "choice", disabled: f, children: [
    /* @__PURE__ */ s.jsx("legend", { children: r }),
    /* @__PURE__ */ s.jsx("div", { className: "choice-row", children: c.map((p) => /* @__PURE__ */ s.jsxs("label", { className: p.value === o ? "selected" : "", children: [
      /* @__PURE__ */ s.jsx("input", { type: "radio", name: a, value: p.value, checked: p.value === o, onChange: () => d(p.value) }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        /* @__PURE__ */ s.jsx("strong", { children: p.title }),
        /* @__PURE__ */ s.jsx("small", { children: p.summary })
      ] })
    ] }, p.value)) })
  ] });
}
function Xd(r) {
  const a = Pi(r), o = Jf(r), c = Ai(r), d = c === "mic" ? "soita kitaralla" : c === "board" ? "vastaa otelaudalta" : c === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = a.fixed === "shape" ? `${r.shape}-muoto, nauhat ${a.min}–${a.max}` : a.fixed === "box" ? `boksi ${r.box}, nauhat ${a.min}–${a.max}` : `nauhat ${a.min}–${a.max}`, p = a.strings.length === 6 ? "" : ` · kielet ${a.strings.map((m) => m + 1).join(", ")}`;
  return `${Fa[r.hints].title} · ${d} · ${Fn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${p}`;
}
function Zd({ s: r, change: a, locked: o, problem: c }) {
  const d = b.useId(), f = (v, g) => a({ ...r, [v]: g }), p = Pi(r), m = Ai(r) === "note" || Ai(r) === "degree", j = ["scale", "chord", "caged"].includes(r.mode), T = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ s.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ s.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ s.jsx(Ft, { label: "Harjoitus", children: /* @__PURE__ */ s.jsx("select", { value: r.mode, onChange: (v) => f("mode", v.target.value), children: Uo.map(([v, g]) => /* @__PURE__ */ s.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ s.jsx("p", { className: "mode-note", children: Uo.find(([v]) => v === r.mode)[2] })
    ] }),
    j && /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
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
        /* @__PURE__ */ s.jsx(Ft, { label: "Sointutyyppi", children: /* @__PURE__ */ s.jsx("select", { value: r.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(_i).map(([v, g]) => /* @__PURE__ */ s.jsx("option", { value: v, children: g.name }, v)) }) }),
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
        ss[v]
      ] }, v)) }),
      /* @__PURE__ */ s.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ s.jsx(Ft, { label: "Intervallin suunta", children: /* @__PURE__ */ s.jsxs("select", { value: r.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ s.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ s.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ s.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ s.jsx(
      Jd,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: r.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Fa[v] }))
      }
    ),
    m ? /* @__PURE__ */ s.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ s.jsx(Jd, { legend: "Vastaustapa", name: `${d}-input`, value: r.input, onChange: (v) => f("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ s.jsx(Ft, { label: "Kierroksen pituus", children: /* @__PURE__ */ s.jsxs("select", { value: r.rounds, disabled: Fn(r), onChange: (v) => f("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ s.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ s.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ s.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ s.jsx(Ft, { label: "Vastausten tarkistus", children: /* @__PURE__ */ s.jsxs("select", { value: Fn(r) ? "pitch" : r.check, disabled: Fn(r), onChange: (v) => f("check", v.target.value), children: [
          /* @__PURE__ */ s.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ s.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ s.jsx(Ft, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ s.jsxs("select", { value: String(r.flats), onChange: (v) => f("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ s.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ s.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Fn(r) && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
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
          /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (C) => f("strings", C.target.checked ? [...r.strings, g] : r.strings.filter((M) => M !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "check-row", children: [
        T && /* @__PURE__ */ s.jsxs("label", { children: [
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
    c && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: c })
  ] });
}
const qd = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function Xp(r) {
  return r && Object.hasOwn(qd, r) ? qd[r] : null;
}
const Zp = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function qp({ onSelect: r }) {
  return /* @__PURE__ */ s.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ s.jsx("div", { className: "learning-grid", children: Zp.map((a) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(a.id), children: [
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
function ev({ onBack: r, onNotes: a }) {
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
const tv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Ho = 100, Zf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function lu(r) {
  if (r === null || r.trim() === "") return Ho;
  const a = Number(r);
  return Number.isFinite(a) ? Math.round(Math.min(100, Math.max(0, a))) : Ho;
}
function nv() {
  try {
    return lu(localStorage.getItem(Zf));
  } catch {
    return Ho;
  }
}
function iv(r) {
  try {
    localStorage.setItem(Zf, String(lu(String(r))));
  } catch {
  }
}
function ef(r, a, o = !0) {
  return o ? tv[r] * lu(String(a)) / 100 : 0;
}
function qf(r = () => new Audio()) {
  try {
    const a = r();
    return a.volume = 0.5, Math.abs(a.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const rv = 0.12, sv = 2e3, av = 3;
function lv(r, a = !1) {
  return a ? !0 : r.atLoopBoundary || r.drift <= rv || r.seeking || r.readyState < av ? !1 : r.msSinceLastFix >= sv;
}
const ov = 1.5, uv = 0.4, cv = 0.5;
let Go = null, dv = null;
function fv(r) {
  return Go !== null ? Go : (dv ??= qf()) ? 0 : uv;
}
class eh {
  constructor(a = fv()) {
    this.latency = a;
  }
  latency;
  lastFix = /* @__PURE__ */ new WeakMap();
  /** Palauttaa true, jos raita kelattiin. force = toiston alku, käyttäjän kelaus tai raidan päälle kytkentä. */
  align(a, o, c = !1, d = performance.now()) {
    if (o.readyState < 1 || a.readyState < 1 || !c && (o.paused || a.paused)) return !1;
    const f = o.currentTime - a.currentTime, p = Math.abs(f), m = a.loop && Number.isFinite(a.duration) && Math.abs(p - a.duration) < 0.35, j = this.lastFix.get(o);
    if (!lv({
      drift: p,
      atLoopBoundary: m,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: j === void 0 ? 1 / 0 : d - j
    }, c)) return !1;
    const T = !a.paused;
    !c && T && j !== void 0 && (this.latency = Math.min(ov, Math.max(0, this.latency - cv * f)), Go = this.latency);
    let v = a.currentTime + (T ? this.latency : 0);
    Number.isFinite(o.duration) && (v = Math.min(v, Math.max(0, o.duration - 0.05)));
    try {
      o.currentTime = v;
    } catch {
      return !1;
    }
    return T ? this.lastFix.set(o, d) : this.lastFix.delete(o), !0;
  }
}
function hv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function mv(r = hv(), a = () => qf()) {
  return r ? "webaudio" : a() ? "element" : "webaudio";
}
function pv(r = globalThis.navigator) {
  const a = r?.audioSession;
  a && a.type !== "playback" && (a.type = "playback");
}
const vv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class kv {
  constructor(a = vv, o = globalThis.navigator) {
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
        pv(this.nav);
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
      const o = this.context.createMediaElementSource(a), c = this.context.createGain();
      return o.connect(c), c.connect(this.context.destination), this.gains.set(a, c), !0;
    } catch (o) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(o), !1;
    }
  }
  routed(a) {
    return !!a && this.gains.has(a);
  }
  setLevel(a, o) {
    const c = this.gains.get(a);
    c && (c.gain.value = o);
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
const yv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", gv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function tf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const a = Math.floor(r);
  return String(Math.floor(a / 60)) + ":" + String(a % 60).padStart(2, "0");
}
function th() {
  const r = b.useRef(null), a = b.useRef(null), [o, c] = b.useState(!1), [d, f] = b.useState(!1), [p, m] = b.useState(!1), [j, T] = b.useState(0), [v, g] = b.useState(0), [C, M] = b.useState(""), A = b.useRef(new eh());
  function N(K = !1) {
    const B = r.current, I = a.current;
    !B || !I || !Number.isFinite(B.currentTime) || A.current.align(B, I, K);
  }
  function w() {
    r.current?.pause(), a.current?.pause(), c(!1);
  }
  async function _() {
    const K = r.current, B = a.current;
    if (!(!K || !B)) {
      if (o) {
        w();
        return;
      }
      M(""), B.muted = !d, B.volume = 0.55, K.volume = 0.75, N(!0);
      try {
        await Promise.all(d ? [K.play(), B.play()] : [K.play()]), N(), c(!0);
      } catch {
        w(), M("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function z(K) {
    const B = r.current, I = a.current;
    if (!(!B || !I || !Number.isFinite(K))) {
      B.currentTime = K;
      try {
        I.currentTime = K;
      } catch {
      }
      T(K);
    }
  }
  function G(K) {
    const B = r.current, I = a.current;
    if (f(K), !!I) {
      if (I.muted = !K, !K) {
        I.pause();
        return;
      }
      !B || !o || (N(!0), I.play().catch(() => M("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return b.useEffect(() => {
    const K = () => {
      document.hidden && (r.current?.pause(), a.current?.pause(), c(!1));
    };
    return document.addEventListener("visibilitychange", K), () => {
      document.removeEventListener("visibilitychange", K), r.current?.pause(), a.current?.pause();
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
              checked: d,
              onChange: (K) => G(K.target.checked)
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
              onChange: (K) => m(K.target.checked)
            }
          ),
          /* @__PURE__ */ s.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ s.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        _();
      }, children: o ? "■ Tauko" : "▶ Soita" }),
      /* @__PURE__ */ s.jsx(
        "input",
        {
          "aria-label": "Siirry kappaleessa",
          type: "range",
          min: 0,
          max: v > 0 ? v : 1,
          step: 0.1,
          value: Math.min(j, v > 0 ? v : 1),
          disabled: !v,
          onChange: (K) => z(Number(K.target.value))
        }
      ),
      /* @__PURE__ */ s.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        tf(j),
        " / ",
        tf(v)
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: yv,
        loop: p,
        onLoadedMetadata: (K) => g(K.currentTarget.duration),
        onTimeUpdate: (K) => {
          T(K.currentTarget.currentTime), K.currentTarget.paused || N();
        },
        onEnded: () => {
          r.current?.loop || (a.current?.pause(), c(!1), T(v));
        },
        onPause: () => {
          a.current?.pause(), c(!1);
        },
        onError: () => M("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ s.jsx(
      "audio",
      {
        ref: a,
        preload: "metadata",
        src: gv,
        muted: !0,
        loop: p,
        onLoadedMetadata: () => {
          const K = r.current, B = a.current;
          K?.duration && B?.duration && Math.abs(K.duration - B.duration) > 0.15 && M("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => M("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    C && /* @__PURE__ */ s.jsx("p", { className: "backing-error", role: "alert", children: C }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const jv = 4e3;
class nf extends Error {
  name = "MicSetupError";
}
async function xv(r, a) {
  if (!navigator.mediaDevices?.getUserMedia) throw new nf("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, c = await navigator.mediaDevices.getUserMedia(o);
  let d;
  try {
    if (d = a ? a() : new AudioContext(), d.state !== "running") {
      let T;
      await Promise.race([
        d.resume(),
        new Promise((v, g) => {
          T = setTimeout(() => g(new nf("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), jv);
        })
      ]).finally(() => clearTimeout(T));
    }
    const f = d.createMediaStreamSource(c), p = d, m = c.getAudioTracks?.()[0] ?? c.getTracks()[0], j = m?.getSettings?.() ?? {};
    return {
      context: d,
      source: f,
      stream: c,
      label: m?.label ?? "",
      deviceId: j.deviceId ?? "",
      channelCount: j.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((T) => T.stop()), f.disconnect(), a || p.close().catch(() => {
        });
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((p) => p.stop()), a || await d?.close().catch(() => {
    }), f;
  }
}
async function Sv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((a) => a.kind === "audioinput" && a.deviceId) : [];
}
var Mo, rf;
function wv() {
  if (rf) return Mo;
  rf = 1;
  function r(a) {
    if (this.size = a | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = a << 1;
    for (var o = new Array(this.size * 2), c = 0; c < o.length; c += 2) {
      const T = Math.PI * c / this.size;
      o[c] = Math.cos(T), o[c + 1] = -Math.sin(T);
    }
    this.table = o;
    for (var d = 0, f = 1; this.size > f; f <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var p = 0; p < this._bitrev.length; p++) {
      this._bitrev[p] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var j = this._width - m - 2;
        this._bitrev[p] |= (p >>> m & 3) << j;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Mo = r, r.prototype.fromComplexArray = function(o, c) {
    for (var d = c || new Array(o.length >>> 1), f = 0; f < o.length; f += 2)
      d[f >>> 1] = o[f];
    return d;
  }, r.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var c = 0; c < o.length; c++)
      o[c] = 0;
    return o;
  }, r.prototype.toComplexArray = function(o, c) {
    for (var d = c || this.createComplexArray(), f = 0; f < d.length; f += 2)
      d[f] = o[f >>> 1], d[f + 1] = 0;
    return d;
  }, r.prototype.completeSpectrum = function(o) {
    for (var c = this._csize, d = c >>> 1, f = 2; f < d; f += 2)
      o[c - f] = o[f], o[c - f + 1] = -o[f + 1];
  }, r.prototype.transform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, r.prototype.realTransform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, r.prototype.inverseTransform = function(o, c) {
    if (o === c)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = c, this._inv = 1, this._transform4();
    for (var d = 0; d < o.length; d++)
      o[d] /= this.size;
    this._out = null, this._data = null;
  }, r.prototype._transform4 = function() {
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, m, j, T = this._bitrev;
    if (p === 4)
      for (m = 0, j = 0; m < c; m += p, j++) {
        const w = T[j];
        this._singleTransform2(m, w, f);
      }
    else
      for (m = 0, j = 0; m < c; m += p, j++) {
        const w = T[j];
        this._singleTransform4(m, w, f);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var C = p >>> 2;
      for (m = 0; m < c; m += p)
        for (var M = m + C, A = m, N = 0; A < M; A += 2, N += f) {
          const w = A, _ = w + C, z = _ + C, G = z + C, K = o[w], B = o[w + 1], I = o[_], O = o[_ + 1], F = o[z], re = o[z + 1], ee = o[G], xe = o[G + 1], Ee = K, J = B, ce = g[N], U = v * g[N + 1], ue = I * ce - O * U, le = I * U + O * ce, W = g[2 * N], oe = v * g[2 * N + 1], q = F * W - re * oe, S = F * oe + re * W, y = g[3 * N], ie = v * g[3 * N + 1], fe = ee * y - xe * ie, Se = ee * ie + xe * y, H = Ee + q, V = J + S, te = Ee - q, X = J - S, ve = ue + fe, D = le + Se, ne = v * (ue - fe), ae = v * (le - Se), de = H + ve, Ne = V + D, we = H - ve, Re = V - D, Xe = te + ae, He = X - ne, et = te - ae, st = X + ne;
          o[w] = de, o[w + 1] = Ne, o[_] = Xe, o[_ + 1] = He, o[z] = we, o[z + 1] = Re, o[G] = et, o[G + 1] = st;
        }
    }
  }, r.prototype._singleTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, m = p[c], j = p[c + 1], T = p[c + d], v = p[c + d + 1], g = m + T, C = j + v, M = m - T, A = j - v;
    f[o] = g, f[o + 1] = C, f[o + 2] = M, f[o + 3] = A;
  }, r.prototype._singleTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, m = this._inv ? -1 : 1, j = d * 2, T = d * 3, v = p[c], g = p[c + 1], C = p[c + d], M = p[c + d + 1], A = p[c + j], N = p[c + j + 1], w = p[c + T], _ = p[c + T + 1], z = v + A, G = g + N, K = v - A, B = g - N, I = C + w, O = M + _, F = m * (C - w), re = m * (M - _), ee = z + I, xe = G + O, Ee = K + re, J = B - F, ce = z - I, U = G - O, ue = K - re, le = B + F;
    f[o] = ee, f[o + 1] = xe, f[o + 2] = Ee, f[o + 3] = J, f[o + 4] = ce, f[o + 5] = U, f[o + 6] = ue, f[o + 7] = le;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, m, j, T = this._bitrev;
    if (p === 4)
      for (m = 0, j = 0; m < c; m += p, j++) {
        const _e = T[j];
        this._singleRealTransform2(m, _e >>> 1, f >>> 1);
      }
    else
      for (m = 0, j = 0; m < c; m += p, j++) {
        const _e = T[j];
        this._singleRealTransform4(m, _e >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var C = p >>> 1, M = C >>> 1, A = M >>> 1;
      for (m = 0; m < c; m += p)
        for (var N = 0, w = 0; N <= A; N += 2, w += f) {
          var _ = m + N, z = _ + M, G = z + M, K = G + M, B = o[_], I = o[_ + 1], O = o[z], F = o[z + 1], re = o[G], ee = o[G + 1], xe = o[K], Ee = o[K + 1], J = B, ce = I, U = g[w], ue = v * g[w + 1], le = O * U - F * ue, W = O * ue + F * U, oe = g[2 * w], q = v * g[2 * w + 1], S = re * oe - ee * q, y = re * q + ee * oe, ie = g[3 * w], fe = v * g[3 * w + 1], Se = xe * ie - Ee * fe, H = xe * fe + Ee * ie, V = J + S, te = ce + y, X = J - S, ve = ce - y, D = le + Se, ne = W + H, ae = v * (le - Se), de = v * (W - H), Ne = V + D, we = te + ne, Re = X + de, Xe = ve - ae;
          if (o[_] = Ne, o[_ + 1] = we, o[z] = Re, o[z + 1] = Xe, N === 0) {
            var He = V - D, et = te - ne;
            o[G] = He, o[G + 1] = et;
            continue;
          }
          if (N !== A) {
            var st = X, gt = -ve, Qe = V, Ie = -te, Ze = -v * de, pt = -v * ae, Zt = -v * ne, It = -v * D, qt = st + Ze, Gt = gt + pt, Rt = Qe + It, yn = Ie - Zt, Ce = m + M - N, on = m + C - N;
            o[Ce] = qt, o[Ce + 1] = Gt, o[on] = Rt, o[on + 1] = yn;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, m = p[c], j = p[c + d], T = m + j, v = m - j;
    f[o] = T, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, m = this._inv ? -1 : 1, j = d * 2, T = d * 3, v = p[c], g = p[c + d], C = p[c + j], M = p[c + T], A = v + C, N = v - C, w = g + M, _ = m * (g - M), z = A + w, G = N, K = -_, B = A - w, I = N, O = _;
    f[o] = z, f[o + 1] = 0, f[o + 2] = G, f[o + 3] = K, f[o + 4] = B, f[o + 5] = 0, f[o + 6] = I, f[o + 7] = O;
  }, Mo;
}
var Nv = wv();
const Ev = /* @__PURE__ */ sp(Nv);
class ts {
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
    return new ts(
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
    return new ts(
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
    return new ts(a, (o) => Array(o));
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
    this._inputLength = a, this._fft = new Ev(Mv(2 * a)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
    for (let d = 0; d < a.length; d++)
      this._paddedInputBuffer[d] = a[d];
    for (let d = a.length; d < this._paddedInputBuffer.length; d++)
      this._paddedInputBuffer[d] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const c = this._transformBuffer;
    for (let d = 0; d < c.length; d += 2)
      c[d] = c[d] * c[d] + c[d + 1] * c[d + 1], c[d + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let d = 0; d < a.length; d++)
      o[d] = this._inverseBuffer[2 * d];
    return o;
  }
}
function Cv(r) {
  const a = [];
  let o = !1, c = -1 / 0, d = -1;
  for (let f = 1; f < r.length - 1; f++)
    r[f - 1] <= 0 && r[f] > 0 ? (o = !0, d = f, c = r[f]) : r[f - 1] > 0 && r[f] <= 0 ? (o = !1, d !== -1 && a.push(d)) : o && r[f] > c && (c = r[f], d = f);
  return a;
}
function Tv(r, a) {
  const [o, c, d] = [r - 1, r, r + 1], [f, p, m] = [a[o], a[c], a[d]], j = f / 2 - p + m / 2, T = -(f / 2) * (c + d) + p * (o + d) - m / 2 * (o + c), v = f * c * d / 2 - p * o * d + m * o * c / 2, g = -T / (2 * j), C = j * g * g + T * g + v;
  return [g, C];
}
class ns {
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
    return new ns(a, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(a) {
    return new ns(a, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(a) {
    return new ns(a, (o) => Array(o));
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
    this._autocorrelator = new ts(a, o), this._nsdfBuffer = o(a);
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
    const c = Cv(this._nsdfBuffer);
    if (c.length === 0)
      return [0, 0];
    const d = Math.max(...c.map((j) => this._nsdfBuffer[j])), f = c.find(
      (j) => this._nsdfBuffer[j] >= this._clarityThreshold * d
    ), [p, m] = Tv(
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
    for (let c = 0; c < a.length; c++)
      o += a[c] ** 2;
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
    let o = 2 * this._nsdfBuffer[0], c;
    for (c = 0; c < this._nsdfBuffer.length && o > 0; c++)
      this._nsdfBuffer[c] = 2 * this._nsdfBuffer[c] / o, o -= a[c] ** 2 + a[a.length - c - 1] ** 2;
    for (; c < this._nsdfBuffer.length; c++)
      this._nsdfBuffer[c] = 0;
  }
}
function Mv(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function _v(r) {
  const a = r * 0.17;
  let o = 2048;
  for (; o < a && o < 32768; ) o *= 2;
  return o;
}
const bv = 0.05, Av = 1.5;
class Pv {
  constructor(a, o = {}) {
    this.mic = a, this.opts = o;
    const c = a.context, d = _v(c.sampleRate), f = Math.max(1, Math.min(2, a.channelCount ?? 1));
    f > 1 && typeof c.createChannelSplitter == "function" && (this.splitter = c.createChannelSplitter(f), a.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? f : 1); p++) {
      const m = c.createAnalyser();
      m.fftSize = d, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, p) : a.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(c.sampleRate * bv))), this.detector = ns.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Rv();
  onset = new Lv();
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
      minRms: c = 0.01,
      stabilityMs: d = 240,
      centsTolerance: f = 35,
      minFreq: p = 70,
      maxFreq: m = 1450,
      onFrame: j,
      onStableNote: T
    } = this.opts, v = this.analysers.map((O, F) => (O.getFloatTimeDomainData(this.buffers[F]), sf(this.buffers[F], this.buffers[F].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * Av && (this.channel = g);
    const C = this.buffers[this.channel], M = v[this.channel], A = Ov(C, C.length - this.shortLength), N = { rms: M, peak: A, channel: this.channel, levels: v }, w = M < c, _ = this.onset.feed(M, a, c);
    if (w && sf(C, 0) < c) {
      this.gate.feed(null, a, d, !0, !1), j?.({ ...N, status: "silent" });
      return;
    }
    const [z, G] = this.detector.findPitch(C, this.mic.context.sampleRate);
    if (!isFinite(z) || G < o) {
      this.gate.feed(null, a, d, w, _), j?.({ ...N, status: w ? "silent" : "unclear", clarity: isFinite(G) ? G : 0 });
      return;
    }
    if (z < p || z > m) {
      this.gate.feed(null, a, d, w, _), j?.({ ...N, status: "out-of-range", frequency: z, clarity: G });
      return;
    }
    const { midi: K, cents: B } = kp(z);
    if (Math.abs(B) > f) {
      this.gate.feed(null, a, d, w, _), j?.({ ...N, status: "off-pitch", frequency: z, clarity: G, midi: K, cents: B });
      return;
    }
    j?.({ ...N, status: "pitch", frequency: z, clarity: G, midi: K, cents: B });
    const I = this.gate.feed(K, a, d, w, _);
    I !== null && T?.({ midi: K, frequency: z, cents: B, clarity: G, timestamp: a, heldMs: I.heldMs });
  }
}
class Rv {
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
  feed(a, o, c, d, f) {
    if (d ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, f && (this.armed = !0, this.current = null)), a === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== a) && (this.current = { midi: a, since: o, seen: o }), this.current.seen = o;
    const p = o - this.current.since;
    return p < c ? null : (this.armed = !1, this.current = null, { midi: a, heldMs: p });
  }
}
class Lv {
  constructor(a = 2, o = 300, c = 150) {
    this.ratio = a, this.windowMs = o, this.refractoryMs = c;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(a, o, c) {
    if (o - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: o, rms: a }], !1;
    for (; this.history.length && o - this.history[0].time > this.windowMs; ) this.history.shift();
    const d = this.history.length ? Math.min(...this.history.map((f) => f.rms)) : a;
    return this.history.push({ time: o, rms: a }), a < c * 1.5 || a < d * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: a }], !0);
  }
}
function sf(r, a = 0) {
  const o = Math.max(0, a);
  let c = 0;
  for (let d = o; d < r.length; d++) c += r[d] * r[d];
  return Math.sqrt(c / Math.max(1, r.length - o));
}
function Ov(r, a = 0) {
  let o = 0;
  for (let c = Math.max(0, a); c < r.length; c++) {
    const d = Math.abs(r[c]);
    d > o && (o = d);
  }
  return o;
}
const hr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let sr;
function nh() {
  return (!sr || sr.state === "closed") && (sr = new AudioContext()), sr;
}
function $v() {
  const r = sr;
  sr = void 0, r?.close().catch(() => {
  });
}
const ih = (r) => r instanceof Error ? r.name : "";
function Fv(r) {
  const a = ih(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(a) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : a === "NotFoundError" || a === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : a === "NotReadableError" || a === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : a === "MicSetupError" ? r.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Iv {
  constructor(a = (o) => xv(o, nh)) {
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
  async start(a, o, c) {
    this.stop();
    const d = this.generation;
    let f, p = !1;
    try {
      f = await this.opener(a || void 0);
    } catch (m) {
      if (!a || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(ih(m))) throw m;
      f = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new Pv(f, { ...o });
      const m = () => {
        this.mic === f && (this.stop(), c());
      }, j = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((T) => T.addEventListener("ended", m, { once: !0, signal: j.signal })), f.context.addEventListener?.("statechange", () => {
        f.context.state !== "running" && m();
      }, { signal: j.signal }), this.loop.start(), { label: f.label, deviceId: f.deviceId, channels: f.channelCount, sampleRate: f.context.sampleRate, fallback: p };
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
function rh(r, a) {
  return r !== "on" ? r : !a || a.status === "silent" ? "silent" : a.status === "pitch" ? "pitch" : a.status === "off-pitch" ? "untuned" : "noise";
}
const af = (r) => Math.max(0, Math.min(1, (hr(r) + 60) / 60));
function Dv(r) {
  const a = [...r].sort((c, d) => c - d), o = a[Math.min(a.length - 1, Math.floor(a.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function _o(r) {
  const a = () => r.state === "running";
  if (a()) return;
  let o;
  try {
    await Promise.race([
      r.resume(),
      new Promise((c, d) => {
        o = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!a()) throw new Error("reference-audio-not-running");
}
function Da(r) {
  const a = r instanceof Error ? r.message : "";
  return a === "reference-audio-resume-timeout" || a === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class fs {
  constructor(a = nh) {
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
    const c = this.token, d = this.provide();
    if (await _o(d), c !== this.token) return !1;
    const f = d.createGain();
    f.connect(d.destination), this.master = f;
    const p = Array.from({ length: 12 }, (T, v) => 1 / (v + 1) ** 1.3), m = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return a.forEach((T, v) => {
      const g = d.createOscillator(), C = d.createGain(), M = d.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Co(T), C.gain.setValueAtTime(0, M), C.gain.linearRampToValueAtTime(0.22, M + 0.012), C.gain.exponentialRampToValueAtTime(1e-3, M + 0.7), g.connect(C), C.connect(f), g.start(M), g.stop(M + 0.72), o && this.noteTimers.push(setTimeout(() => {
        c === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((T) => {
      this.settle = T, this.timer = setTimeout(() => T(!0), a.length * 800 + 350);
    }) || c !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], f.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(a, o, c, d) {
    if (this.stop(), !a.length) return !1;
    const f = this.token, p = this.provide();
    if (await _o(p), f !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), j = p.createGain();
    j.connect(p.destination), this.master = j;
    const T = Array.from({ length: 12 }, (A, N) => 1 / (N + 1) ** 1.3), v = p.createPeriodicWave?.(
      new Float32Array([0, ...T.map(() => 0)]),
      new Float32Array([0, ...T])
    ), g = p.currentTime + 0.05;
    let C = 0;
    return a.forEach((A, N) => {
      if (!Number.isFinite(A.beat) || A.beat < 0 || !Number.isFinite(A.duration) || A.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const w = g + A.beat * m, _ = A.duration * m, z = w + Math.max(0.08, _ * 0.94), G = p.createOscillator(), K = p.createGain();
      v ? G.setPeriodicWave(v) : G.type = "triangle", G.frequency.value = Co(A.midi), K.gain.setValueAtTime(0, w), K.gain.linearRampToValueAtTime(0.22, w + 0.012), K.gain.exponentialRampToValueAtTime(1e-3, z - 0.01), G.connect(K), K.connect(j), G.start(w), G.stop(z), c && this.noteTimers.push(setTimeout(() => {
        f === this.token && c(N);
      }, 50 + A.beat * m * 1e3));
      const B = a[N + 1]?.beat ?? 1 / 0;
      d && B > A.beat + A.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && d();
      }, 50 + A.beat * m * 1e3 + _ * 1e3)), C = Math.max(C, A.beat + A.duration);
    }), !await new Promise((A) => {
      this.settle = A, this.timer = setTimeout(() => A(!0), 50 + C * m * 1e3 + 150);
    }) || f !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], j.disconnect(), this.master = void 0, !0);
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
  async loop(a, o, c = 75) {
    if (this.stop(), !a.length) return !1;
    const d = this.token, f = this.provide();
    if (await _o(f), d !== this.token) return !1;
    const p = f.createGain();
    p.connect(f.destination), this.master = p;
    const m = Array.from({ length: 12 }, (N, w) => 1 / (w + 1) ** 1.3), j = f.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let T = 60 / Math.max(40, Math.min(140, c));
    this.adjustLoopTempo = (N) => {
      d === this.token && Number.isFinite(N) && (T = 60 / Math.max(40, Math.min(140, N)));
    };
    const v = 1.6;
    let g = f.currentTime + 0.05, C = 0;
    const M = [], A = () => {
      if (d === this.token) {
        if (g < f.currentTime - 0.02) {
          const N = Math.ceil((f.currentTime - g) / T);
          g += N * T, C = (C + N) % a.length, M.length = 0;
        }
        for (; g < f.currentTime + v; ) {
          const N = a[C], w = C, _ = g, z = f.createOscillator(), G = f.createGain();
          j ? z.setPeriodicWave(j) : z.type = "triangle", z.frequency.value = Co(N), G.gain.setValueAtTime(0, _), G.gain.linearRampToValueAtTime(0.22, _ + 0.012), G.gain.exponentialRampToValueAtTime(1e-3, _ + T * 0.975), z.connect(G), G.connect(p), z.start(_), z.stop(_ + T * 0.985), M.push({ at: _, index: w }), g += T, C = (C + 1) % a.length;
        }
        for (; M.length && M[0].at <= f.currentTime + 0.01; ) {
          const N = M.shift();
          o?.(N.index);
        }
      }
    };
    return A(), this.loopTick = setInterval(A, 25), new Promise((N) => {
      this.settle = N;
    });
  }
}
function ci(r, a) {
  let o = 0;
  const c = a.map(([d, f, p]) => {
    const j = { position: d === null || f === null ? null : Fe(d, f), beat: o, duration: p };
    return o += p, j;
  });
  return { label: r, events: c, beats: o };
}
function bo(r, ...a) {
  let o = 0;
  const c = a.flatMap((d) => {
    const f = d.events.map((p) => ({ ...p, beat: p.beat + o }));
    return o += d.beats, f;
  });
  return { label: r, events: c, beats: o };
}
const lf = ci("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), of = ci("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), zv = ci("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), uf = ci("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), cf = ci("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Bv = ci("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), df = ci("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), ff = ci("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Vv = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [lf, of],
    whole: bo("Melodia · A + B + C", lf, of, zv),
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
    fragments: [uf, cf],
    whole: bo("Ukko Nooa · A + B", uf, cf),
    bonus: Bv,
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
    fragments: [df, ff],
    whole: bo("Siirtymämelodia · A + B", df, ff),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Kv(r) {
  return r.events.filter((a) => a.position !== null).map((a) => ({ midi: a.position.midi, beat: a.beat, duration: a.duration }));
}
const hf = ["e", "B", "G", "D", "A", "E"];
function ou({ pieceId: r, stage: a, onBeforePlay: o, stopHandleRef: c }) {
  const d = Vv[r], [f, p] = b.useState(a === "fingering" ? "a" : "whole"), [m, j] = b.useState(d.tempo), [T, v] = b.useState(!1), [g, C] = b.useState(!1), [M, A] = b.useState(a !== "memory"), [N, w] = b.useState(!1), [_, z] = b.useState(null), [G, K] = b.useState(""), B = b.useRef(new fs()), I = b.useRef(0);
  function O() {
    I.current++, B.current.stop(), w(!1), z(null);
  }
  b.useEffect(() => {
    c && (c.current = O);
    const y = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", y), () => {
      document.removeEventListener("visibilitychange", y), I.current++, B.current.stop(), c && (c.current = null);
    };
  }, [c]);
  const F = a === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], re = F.find((y) => y.id === f) ?? F[0], ee = re.clip, xe = Kv(ee), Ee = _ === null ? null : xe[_]?.beat ?? null, J = Ee === null ? null : ee.events.find((y) => y.beat === Ee)?.position ?? null, ce = b.useRef(null);
  Uf(ce, ".melody-playing", N && Ee !== null ? String(Ee) : "", { enabled: T && g, playback: N });
  const U = ee.beats / 4, ue = [...new Map(ee.events.filter((y) => y.position).map((y) => [Ue(y.position), y.position])).values()], le = ue.map((y) => y.fret), W = ue.filter((y) => M || J?.string === y.string && J.fret === y.fret).map((y) => ({
    ...y,
    label: Pe(y.midi),
    kind: J?.string === y.string && J.fret === y.fret ? "playing" : Be(y.midi) === d.tonic ? "answer" : "shape"
  })), oe = {
    strings: [...new Set(ue.map((y) => y.string))],
    min: Math.min(...le),
    max: Math.max(...le),
    fixed: "box"
  };
  async function q() {
    if (N) {
      O();
      return;
    }
    o?.();
    const y = ++I.current;
    B.current.stop(), w(!0), z(null), K("");
    try {
      await B.current.playTimed(xe, m, (ie) => {
        y === I.current && z(ie);
      }, () => {
        y === I.current && z(null);
      });
    } catch (ie) {
      y === I.current && K(Da(ie));
    } finally {
      y === I.current && (w(!1), z(null));
    }
  }
  function S(y) {
    O(), K(""), p(y);
  }
  return /* @__PURE__ */ s.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ s.jsxs("details", { onToggle: (y) => {
    const ie = y.currentTarget.open;
    v(ie), ie || O();
  }, children: [
    /* @__PURE__ */ s.jsx("summary", { children: a === "memory" ? `Valinnainen: pidempi melodia muistista · ${d.title}` : `Valinnainen melodiaharjoitus · ${d.title}` }),
    T && /* @__PURE__ */ s.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: a === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ s.jsx("h4", { children: d.title }),
      /* @__PURE__ */ s.jsxs("p", { className: "melody-subtitle", children: [
        d.qualifier,
        " · 4/4 · ",
        U.toString().replace(".", ","),
        " tahtia ",
        a === "memory" ? "yhdistetyssä melodiassa" : "valitussa osassa"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "melody-instruction", children: a === "fingering" ? "Kokeile osia A ja B erikseen. Kuuntele ja seuraa keltaisella korostettua säveltä otelaudalla." : "Yhdistä aiemmin harjoitellut osat ja soita koko melodia alusta loppuun muistista. Sävelvihjeet ja tabulatuuri ovat aluksi piilossa. Kuunnellessa soiva sävel korostuu otelaudalla. Siirry tämän jälkeen improvisoimaan." }),
      a === "fingering" && d.bonus && /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
        "Oma B → C -lisä on ",
        /* @__PURE__ */ s.jsx("strong", { children: "erillinen harjoitus" }),
        ", ei osa ",
        d.title,
        " -sävelmää."
      ] }),
      a !== "memory" && /* @__PURE__ */ s.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: F.map((y) => /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": re.id === y.id,
          onClick: () => S(y.id),
          children: y.name
        },
        y.id
      )) }),
      /* @__PURE__ */ s.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": N, onClick: () => {
          q();
        }, children: N ? "■ Pysäytä melodia" : a === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ s.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ s.jsx("select", { value: m, onChange: (y) => {
            O(), j(Number(y.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((y, ie) => y - ie).filter((y, ie, fe) => fe.indexOf(y) === ie).map((y) => /* @__PURE__ */ s.jsxs("option", { value: y, children: [
            y,
            " BPM"
          ] }, y)) })
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": g, onClick: () => C((y) => !y), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      G && /* @__PURE__ */ s.jsx("p", { role: "alert", className: "error", children: G }),
      /* @__PURE__ */ s.jsx("p", { className: "melody-now", "aria-live": "polite", children: N && _ !== null ? `Nyt soi ${Pe(xe[_].midi)} · ${hf[J.string]}-kieli, ${J.fret}. nauha` : N ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ s.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ s.jsx(ui, { area: oe, marks: W, disabled: !0, follow: "playing", playback: N, caption: `${d.title}, ${re.name}` }),
        /* @__PURE__ */ s.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": M,
              onClick: () => A((y) => !y),
              children: M ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ s.jsxs("div", { ref: ce, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ s.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${re.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { children: [
            /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Kieli" }),
            ee.events.map((y, ie) => /* @__PURE__ */ s.jsxs("th", { scope: "col", className: y.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ s.jsx("span", { className: "melody-bar", children: y.beat % 4 === 0 ? `T${Math.floor(y.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ s.jsx("span", { className: "melody-duration", children: y.duration === 1 ? "♩" : `${y.duration} iskua` })
            ] }, ie))
          ] }) }),
          /* @__PURE__ */ s.jsx("tbody", { children: hf.map((y, ie) => /* @__PURE__ */ s.jsxs("tr", { children: [
            /* @__PURE__ */ s.jsx("th", { scope: "row", children: y }),
            ee.events.map((fe, Se) => {
              const H = fe.position?.string === ie, V = H && Ee === fe.beat;
              return /* @__PURE__ */ s.jsx(
                "td",
                {
                  className: `${fe.beat % 4 === 0 ? "bar-start " : ""}${V ? "melody-playing " : ""}${H && Be(fe.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${y}-kieli, ${fe.position.fret}. nauha, ${Pe(fe.position.midi)}` : void 0,
                  children: H ? fe.position.fret : "—"
                },
                Se
              );
            })
          ] }, ie)) })
        ] }),
        /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: d.note }),
      d.source && /* @__PURE__ */ s.jsx("p", { className: "melody-source", children: /* @__PURE__ */ s.jsx("a", { href: d.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const Wo = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [1, 2]), sh = [...new Map(Wo.flatMap((r) => r.positions[0].strings.flatMap((a, o) => a.map((c) => {
  const d = Fe(o, c);
  return [Ue(d), d];
})))).values()].sort((r, a) => r.midi - a.midi || a.string - r.string), La = [5, 4, 3, 2, 1, 0].flatMap((r) => sh.filter((a) => a.string === r).sort((a, o) => a.fret - o.fret)), Qo = [
  ...La,
  ...La.slice(1, -1).reverse()
], Uv = [...Qo, La[0]], mf = new Set(
  Wo[0].positions[0].strings.flatMap((r, a) => r.map((o) => {
    const c = Fe(a, o);
    return Ue(c);
  })).filter((r) => Wo[1].positions[0].strings.flatMap((a, o) => a.map((c) => Ue(Fe(o, c)))).includes(r))
), Hv = [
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
], ah = "musiikin-kartta:skaalapolku:bridge-1-2:v1", lh = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Ao = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], pf = (r) => Be(r) === 9;
function vf() {
  try {
    const r = Number(localStorage.getItem(ah));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Gv() {
  try {
    const r = Number(localStorage.getItem(lh));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function Wv({ onBack: r, onPosition: a }) {
  const [o, c] = b.useState(vf), [d, f] = b.useState(vf), [p, m] = b.useState(!1), [j, T] = b.useState("roots"), [v, g] = b.useState(Gv), [C, M] = b.useState(null), [A, N] = b.useState(null), [w, _] = b.useState(""), z = b.useRef(new fs()), G = b.useRef(0), K = b.useRef(null), B = A === null ? null : Qo[A];
  function I() {
    K.current?.(), G.current++, z.current.stop(), M(null), N(null);
  }
  b.useEffect(() => {
    const J = () => {
      document.hidden && (G.current++, z.current.stop(), M(null), N(null));
    };
    return document.addEventListener("visibilitychange", J), () => {
      document.removeEventListener("visibilitychange", J), G.current++, z.current.stop();
    };
  }, []);
  async function O(J) {
    K.current?.();
    const ce = ++G.current;
    z.current.stop(), N(null), _(""), M(J);
    try {
      J === "transition" ? await z.current.play(Hv.map((U) => U.midi)) : J === "once" ? await z.current.play(Uv.map((U) => U.midi)) : await z.current.loop(Qo.map((U) => U.midi), (U) => {
        ce === G.current && N(U);
      }, v);
    } catch (U) {
      ce === G.current && _(Da(U));
    } finally {
      ce === G.current && (M(null), N(null));
    }
  }
  function F(J) {
    const ce = Math.max(40, Math.min(140, J));
    g(ce), z.current.setLoopTempo(ce);
    try {
      localStorage.setItem(lh, String(ce));
    } catch {
    }
  }
  function re(J) {
    J > o || (I(), f(J), m(!1), T("roots"));
  }
  function ee() {
    I();
    const J = Math.min(4, d + 1);
    if (f(J), m(!1), T("roots"), J > o) {
      c(J);
      try {
        localStorage.setItem(ah, String(J));
      } catch {
      }
    }
  }
  const xe = (J, ce) => d < 2 || d === 2 && p && mf.has(ce) || d === 3 && (j === "all" || j === "roots" && pf(J)), Ee = sh.filter((J) => xe(J.midi, Ue(J))).map((J) => ({
    ...J,
    label: d < 2 || d === 2 && p || d === 3 && j === "all" ? Pe(J.midi) : "A",
    kind: d < 2 && B?.string === J.string && B?.fret === J.fret ? "playing" : pf(J.midi) ? "answer" : mf.has(Ue(J)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ s.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
      I(), r();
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
        I(), a(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
        I(), a(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => re(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ s.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Ao.map((J, ce) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        className: ce === d ? "journey-step current" : "journey-step",
        "aria-current": ce === d ? "step" : void 0,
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
        /* @__PURE__ */ s.jsx("h3", { id: "lesson-title", children: Ao[d].title }),
        /* @__PURE__ */ s.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: Ao[d].detail }),
      d < 4 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        d === 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("p", { children: "Kummassakin positiossa on 12 sävelpaikkaa, mutta yhteisiä paikkoja on kuusi. Niinpä näet yhteensä 18 erillistä paikkaa, et 24:ää. Koko asteikon mallisoitto käy nämä kaikki läpi kuudella kielellä ylös ja alas." }),
          /* @__PURE__ */ s.jsxs("p", { children: [
            /* @__PURE__ */ s.jsx("strong", { children: "Violetit reunustetut sävelet" }),
            " kuuluvat molempiin bokseihin. Vihreät A:t ovat pohjasäveliä. D-kielen 7. nauha on sekä yhteinen sävel että A-pohjasävel. Koko yhdistetyllä otelaudalla on neljä A-pohjasävelpaikkaa."
          ] })
        ] }),
        d === 1 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsxs("p", { children: [
            "Soita ensin koko yhdistetty asteikko paksulta E-kieleltä ohuelle e-kielelle. Jokaisella kielellä on kolme eri nauhapaikkaa, yhteensä ",
            /* @__PURE__ */ s.jsxs("strong", { children: [
              La.length,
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
        d === 2 && /* @__PURE__ */ s.jsx("p", { children: "Soita koko yhdistetty 18 paikan asteikko kuudella kielellä ylös ja alas muistista. Sävelet eivät näy oletuksena. Voit pyytää näkyviin vain molempien boksien kuusi yhteistä sävelpaikkaa. Palaa edelliseen vaiheeseen, jos tarvitset koko kuvion." }),
        d === 3 && /* @__PURE__ */ s.jsx("p", { children: "Kuuntele ensin koko yhdistetty asteikko tai lyhyt siirtymäfraasi. Soita Am-taustan päälle sitten kahden tahdin fraasi 1. positiosta ja vastaa siihen 2. positiosta. Käytä samoja yhteisiä säveliä siirtymäkohtina. Kokeile lopettaa A-säveleen ja pidä fraasien välissä taukoja." }),
        d === 2 && /* @__PURE__ */ s.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Siirtymäharjoituksen tempo", children: [
          /* @__PURE__ */ s.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => F(v - 5), children: "− 5" }),
          /* @__PURE__ */ s.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ s.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => F(v + 5), children: "+ 5" }),
          /* @__PURE__ */ s.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        d < 3 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C === "whole",
              onClick: () => C === "whole" ? I() : void O("whole"),
              children: C === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C === "once",
              onClick: () => C === "once" ? I() : void O("once"),
              children: C === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C === "transition",
              onClick: () => C === "transition" ? I() : void O("transition"),
              children: C === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        d === 2 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": p, onClick: () => m((J) => !J), children: p ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => re(1), children: "← Palaa sormitukseen" })
        ] }),
        d === 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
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
                  checked: j === J.value,
                  onChange: () => T(J.value)
                }
              ),
              /* @__PURE__ */ s.jsx("span", { children: J.name })
            ] }, J.value))
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => C === "once" ? I() : void O("once"), children: C === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => C === "transition" ? I() : void O("transition"), children: C === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: C === "whole" ? B && d < 2 ? `Nyt soi ${Pe(B.midi, !1, !0)} · ${Xt[B.string]}-kieli, nauha ${B.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : C === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : C === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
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
          d === 2 ? p ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? j === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : j === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ s.jsx(
          ou,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: I,
            stopHandleRef: K
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ s.jsx(th, {}),
        /* @__PURE__ */ s.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ s.jsx("p", { children: d === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : d === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : d === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: ee, children: d === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ s.jsxs("div", { className: "journey-next", role: "status", children: [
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
const is = "musiikin-kartta:skaalapolku:v1", _a = "musiikin-kartta:skaalapolku:position-2:v1", Po = "musiikin-kartta:skaalapolku:position-3:v1", ba = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Oa = "musiikin-kartta:skaalapolku:active-position:v1", oh = "musiikin-kartta:skaalapolku:tempo:v1", or = 75, Yo = 40, Jo = 140;
function Qv() {
  try {
    const r = localStorage.getItem(oh);
    if (r === null) return or;
    const a = Number(r);
    return Number.isInteger(a) && a >= Yo && a <= Jo && a % 5 === 0 ? a : or;
  } catch {
    return or;
  }
}
const Ro = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], kf = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function En(r = is) {
  try {
    const a = Number(localStorage.getItem(r));
    return Number.isInteger(a) ? Math.max(0, Math.min(4, a)) : 0;
  } catch {
    return 0;
  }
}
function Lo() {
  try {
    const r = localStorage.getItem(Oa);
    return r === "3" && En(ba) === 4 ? 3 : En(is) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function Yv() {
  try {
    return En(_a) === 4 && localStorage.getItem(Oa) === "bridge";
  } catch {
    return !1;
  }
}
function Jv({ onBack: r }) {
  const [a, o] = b.useState(Lo), [c, d] = b.useState(Yv), [f, p] = b.useState(() => ({
    1: En(is),
    2: En(_a),
    3: En(Po)
  })), [m, j] = b.useState(() => En(Lo() === 3 ? Po : Lo() === 2 ? _a : is)), T = f[a], [v, g] = b.useState(!1), [C, M] = b.useState("roots"), [A, N] = b.useState(Qv), [w, _] = b.useState(null), [z, G] = b.useState(null), [K, B] = b.useState(""), I = b.useRef(new fs()), O = b.useRef(0), F = b.useRef(null);
  function re(H) {
    const V = Math.max(Yo, Math.min(Jo, H));
    N(V), I.current.setLoopTempo(V);
    try {
      localStorage.setItem(oh, String(V));
    } catch {
    }
  }
  function ee() {
    F.current?.(), O.current++, I.current.stop(), _(null), G(null);
  }
  b.useEffect(() => {
    const H = () => {
      document.hidden && (O.current++, I.current.stop(), _(null), G(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), O.current++, I.current.stop();
    };
  }, []);
  const xe = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [a])[0].positions[0], Ee = xe.strings.flatMap((H, V) => H.map((te) => Fe(V, te))).sort((H, V) => H.midi - V.midi || V.string - H.string), J = [...Ee, ...Ee.slice(1, -1).reverse()], ce = z === null ? null : J[z], U = a === 1 ? [69, 72, 69, 67, 64, 67, 69] : a === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], ue = xe.start, le = xe.end, W = (H) => Be(H) === 9, oe = (H) => m < 2 ? !0 : m === 2 ? v && W(H) : C === "scale" || C === "roots" && W(H), q = Ee.filter((H) => oe(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && C === "scale" ? Pe(H.midi) : "A",
    kind: m < 2 && ce?.string === H.string && ce.fret === H.fret ? "playing" : W(H.midi) ? "answer" : "shape"
  }));
  async function S(H) {
    F.current?.();
    const V = ++O.current;
    I.current.stop(), G(null), B(""), _(H);
    try {
      H === "phrase" ? await I.current.play(U) : await I.current.loop(J.map((te) => te.midi), (te) => {
        V === O.current && G(te);
      }, m === 2 ? A : or);
    } catch (te) {
      V === O.current && B(Da(te));
    } finally {
      V === O.current && (_(null), G(null));
    }
  }
  function y() {
    ee();
    const H = Math.min(4, m + 1);
    if (j(H), g(!1), M("roots"), H > T) {
      p((te) => ({ ...te, [a]: H }));
      const V = a === 1 ? is : a === 2 ? _a : Po;
      try {
        localStorage.setItem(V, String(H));
      } catch {
      }
    }
  }
  function ie(H) {
    H > T || (ee(), j(H), g(!1), M("roots"));
  }
  function fe(H) {
    if (!(H === 2 && f[1] < 4) && !(H === 3 && En(ba) < 4)) {
      ee(), d(!1), o(H), j(f[H]), g(!1), M("roots"), B("");
      try {
        localStorage.setItem(Oa, String(H));
      } catch {
      }
    }
  }
  function Se() {
    if (!(f[2] < 4)) {
      ee(), d(!0), g(!1), B("");
      try {
        localStorage.setItem(Oa, "bridge");
      } catch {
      }
    }
  }
  return c ? /* @__PURE__ */ s.jsx(Wv, { onBack: r, onPosition: fe }) : /* @__PURE__ */ s.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
          disabled: En(ba) < 4,
          onClick: () => fe(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx("nav", { className: "journey-steps", "aria-label": `Position ${a} harjoitukset`, children: Ro.map((H, V) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        className: V === m ? "journey-step current" : "journey-step",
        "aria-current": V === m ? "step" : void 0,
        disabled: V > T,
        onClick: () => ie(V),
        children: [
          /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: V > T ? "🔒" : V < T ? "✓" : V + 1 }),
          /* @__PURE__ */ s.jsx("span", { children: V === 4 ? `Positio ${a} harjoiteltu` : H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ s.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${a} harjoiteltu` : Ro[m].title }),
        /* @__PURE__ */ s.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: Ro[m].detail }),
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
              disabled: A <= Yo,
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
              disabled: A >= Jo,
              onClick: () => re(A + 5),
              children: "+ 5"
            }
          ),
          A !== or && /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => re(or),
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
              onClick: () => w === "loop" ? ee() : void S("loop"),
              children: w === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          a !== 1 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => w === "phrase" ? ee() : void S("phrase"), children: w === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: w === "loop" ? ce && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Pe(ce.midi, !1, !0)} · ${Xt[ce.string]}-kieli, nauha ${ce.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        K && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: K }),
        m >= 1 && m <= 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          m === 2 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ie(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ s.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              kf.map((H) => /* @__PURE__ */ s.jsxs("label", { children: [
                /* @__PURE__ */ s.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: C === H.value,
                    onChange: () => M(H.value)
                  }
                ),
                /* @__PURE__ */ s.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            a !== 1 && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
              S("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ s.jsx(ui, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: w, caption: `A-mollipentatoninen, positio ${a}` }),
          /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? kf.find((H) => H.value === C).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(ui, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: w, caption: `Position ${a} sävelet` }),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        a === 1 && (m === 1 || m === 2) && /* @__PURE__ */ s.jsx(
          ou,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: ee,
            stopHandleRef: F
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ s.jsx(th, {}, a),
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
        En(ba) < 4 ? "🔒 Positio 3" : f[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const Xv = ["ionian", "aeolian"], ar = {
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
}, uh = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", ch = "musiikin-kartta:moodipolku:active:v1", Zv = (r) => {
  const a = ar[r].positions;
  return [...a, ...a.slice(1, -1).reverse()];
}, qv = (r) => [...Zv(r), ar[r].positions[0]], yf = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Aa(r) {
  try {
    const a = Number(localStorage.getItem(uh(r)));
    return Number.isInteger(a) ? Math.max(0, Math.min(5, a)) : 0;
  } catch {
    return 0;
  }
}
function gf() {
  try {
    return localStorage.getItem(ch) === "aeolian" && Aa("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function ek({ onBack: r }) {
  const [a, o] = b.useState(gf), [c, d] = b.useState(() => ({
    ionian: Aa("ionian"),
    aeolian: Aa("aeolian")
  })), [f, p] = b.useState(() => Aa(gf())), [m, j] = b.useState(null), [T, v] = b.useState(null), [g, C] = b.useState(!1), [M, A] = b.useState("roots"), [N, w] = b.useState(""), [_, z] = b.useState(null), [G, K] = b.useState(null), B = b.useRef(new fs()), I = b.useRef(0), O = b.useRef(null), F = ar[a], re = qv(a), ee = m === "scale" && T !== null ? re[T] : null;
  function xe() {
    O.current?.(), I.current++, B.current.stop(), j(null), v(null);
  }
  b.useEffect(() => {
    const y = () => {
      document.hidden && (I.current++, B.current.stop(), j(null), v(null));
    };
    return document.addEventListener("visibilitychange", y), () => {
      document.removeEventListener("visibilitychange", y), I.current++, B.current.stop();
    };
  }, []);
  async function Ee(y, ie, fe = !1) {
    O.current?.();
    const Se = ++I.current;
    B.current.stop(), v(null), w(""), j(y);
    try {
      const H = fe ? await B.current.loop(ie, void 0, 75) : await B.current.play(ie, (V) => {
        Se === I.current && y === "scale" && v(V);
      });
      return Se === I.current && H;
    } catch (H) {
      return Se === I.current && w(Da(H)), !1;
    } finally {
      Se === I.current && (j(null), v(null));
    }
  }
  function J(y) {
    y > c[a] || (xe(), p(y), z(null), K(null), C(!1), A("roots"), w(""));
  }
  function ce() {
    xe();
    const y = Math.min(5, f + 1);
    if (p(y), z(null), K(null), C(!1), A("roots"), y > c[a]) {
      d((ie) => ({ ...ie, [a]: y }));
      try {
        localStorage.setItem(uh(a), String(y));
      } catch {
      }
    }
  }
  function U(y) {
    if (!(y === "aeolian" && c.ionian < 5)) {
      xe(), o(y), p(c[y]), z(null), K(null), C(!1), A("roots"), w("");
      try {
        localStorage.setItem(ch, y);
      } catch {
      }
    }
  }
  async function ue() {
    xe(), K(null), z(null);
    const y = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Ee("comparison", ar[y].phrase) && z(y);
  }
  const le = (y) => Be(y) === F.tonic, W = F.positions.filter((y) => f < 2 ? !0 : f === 2 ? g && le(y.midi) : f === 4 ? M === "all" || M === "roots" && le(y.midi) : !1).map((y) => ({
    ...y,
    label: f === 2 || f === 4 && M === "roots" ? F.tonicName : Pe(y.midi),
    kind: ee?.string === y.string && ee.fret === y.fret ? "playing" : le(y.midi) ? "answer" : "shape"
  })), oe = [...new Set(F.positions.map((y) => y.string))], q = Math.min(...F.positions.map((y) => y.fret)), S = Math.max(...F.positions.map((y) => y.fret));
  return /* @__PURE__ */ s.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
      xe(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ s.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      Xv.indexOf(a) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ s.jsxs("h2", { id: "mode-path-title", children: [
      F.title,
      " · ",
      F.alias
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: F.explanation }),
    /* @__PURE__ */ s.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ s.jsx("strong", { children: F.noteNames }),
      " · Pohjasävel ",
      F.tonicName,
      " · Yksi oktaavi"
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava moodi", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": a === "ionian", onClick: () => U("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": a === "aeolian",
          disabled: c.ionian < 5,
          onClick: () => U("aeolian"),
          children: [
            "2. A-aiolinen ",
            c.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ s.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      yf.map((y, ie) => /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: f === ie ? "journey-step current" : "journey-step",
          "aria-current": f === ie ? "step" : void 0,
          disabled: ie > c[a],
          onClick: () => J(ie),
          children: [
            /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: ie > c[a] ? "🔒" : ie < c[a] ? "✓" : ie + 1 }),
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
          disabled: c[a] < 5,
          "aria-current": f === 5 ? "step" : void 0,
          onClick: () => J(5),
          children: [
            /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: c[a] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ s.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { id: "mode-lesson-title", children: f === 5 ? "Moodi harjoiteltu" : yf[f] }),
        /* @__PURE__ */ s.jsx("span", { children: f === 5 ? "Valmis" : "Harjoitus " + (f + 1) + " / 5" })
      ] }),
      f === 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          F.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ s.jsxs("p", { children: [
          /* @__PURE__ */ s.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          F.contrast
        ] })
      ] }),
      f === 1 && /* @__PURE__ */ s.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      f === 2 && /* @__PURE__ */ s.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        F.tonicName,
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
          _ !== null && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            Ee("comparison", ar[_].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        _ !== null && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ s.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ s.jsx(
              "button",
              {
                type: "button",
                disabled: G !== null || m !== null,
                onClick: () => K("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ s.jsx(
              "button",
              {
                type: "button",
                disabled: G !== null || m !== null,
                onClick: () => K("aeolian"),
                children: "A"
              }
            )
          ] }),
          G !== null && /* @__PURE__ */ s.jsxs("p", { role: "status", children: [
            G === _ ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            ar[_].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsxs("p", { children: [
          "Soita ",
          F.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          F.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          F.tonicName,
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
                checked: M === y,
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
          onClick: () => m === "accompaniment" ? xe() : void Ee("accompaniment", F.accompaniment, !0),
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
          area: { strings: oe, min: q, max: S, fixed: "box" },
          marks: W,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: F.title + " – yhden oktaavin sormitus"
        }
      ),
      a === "ionian" && (f === 1 || f === 2) && /* @__PURE__ */ s.jsx(
        ou,
        {
          pieceId: "nooa",
          stage: f === 1 ? "fingering" : "memory",
          onBeforePlay: xe,
          stopHandleRef: O
        },
        `nooa:${f}`
      ),
      N && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: N }),
      f < 5 && /* @__PURE__ */ s.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ s.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: ce, children: f === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      f === 5 && /* @__PURE__ */ s.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          F.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ s.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => J(2), children: "Kertaa muistiharjoitus" }),
        a === "ionian" && /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => U("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        a === "aeolian" && /* @__PURE__ */ s.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function tk({ onBack: r }) {
  const [a, o] = b.useState(null);
  return a === "pentatonic" ? /* @__PURE__ */ s.jsx(Jv, { onBack: () => o(null) }) : a === "modes" ? /* @__PURE__ */ s.jsx(ek, { onBack: () => o(null) }) : /* @__PURE__ */ s.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const es = [0, 2, 4, 5, 7, 9, 11], Ea = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function nk({ onBack: r }) {
  const [a, o] = b.useState(0), [c, d] = b.useState([]), [f, p] = b.useState(!1), [m, j] = b.useState(""), [T, v] = b.useState(0), g = a >= es.length, C = es[Math.min(a, es.length - 1)], M = mr(Ea.strings, Ea.min, Ea.max).filter((B) => Be(B.midi) === C), A = M.filter((B) => !c.includes(Ue(B))), N = A.length === 0 && !g, w = !N && f ? A[0] : void 0, _ = [
    ...M.filter((B) => c.includes(Ue(B))).map((B) => ({ ...B, kind: "answer", label: Pe(B.midi) })),
    ...w ? [{ ...w, kind: "anchor", label: "?" }] : []
  ];
  function z(B) {
    if (g || N) return;
    const I = Ue(B);
    if (Be(B.midi) !== C) {
      v((re) => re + 1), j(`Valitsit sävelen ${Pe(B.midi)}. Etsi ${Pe(C)}.`);
      return;
    }
    if (c.includes(I)) {
      j("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...c, I];
    d(O), p(!1);
    const F = M.length - O.length;
    j(F ? `Oikein! ${Pe(C)} löytyi ${Xt[B.string]}-kieleltä (${bi(B.fret)}). Vielä ${F}.` : `Löysit kaikki ${M.length} ${Pe(C)}-säveltä tällä alueella.`);
  }
  function G() {
    N && (o((B) => B + 1), d([]), p(!1), j(""));
  }
  function K() {
    o(0), d([]), p(!1), j(""), v(0);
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
        T ? `Vääriä valintoja yhteensä ${T}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: K, children: "Harjoittele uudelleen" }) })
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
          es.length
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        Pe(C),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ s.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        c.length,
        " / ",
        M.length
      ] }),
      /* @__PURE__ */ s.jsx(
        ui,
        {
          area: Ea,
          marks: _,
          onAnswer: z,
          disabled: N,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ s.jsx(
        "p",
        {
          className: N ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: m
        }
      ),
      /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
        !N && /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": f,
            onClick: () => p((B) => !B),
            children: f ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        N && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: G, children: a === es.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const ik = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Oo = ["C", "G", "D", "Em"], jf = ["C", "G", "D", "Em", "Am", "E", "A"], rk = { min: 0, max: 3, fixed: "" };
function xf(r) {
  const a = [...r];
  for (let o = a.length - 1; o > 0; o--) {
    const c = Math.floor(Math.random() * (o + 1));
    [a[o], a[c]] = [a[c], a[o]];
  }
  return a;
}
function sk({ onBack: r }) {
  const [a, o] = b.useState(4), [c, d] = b.useState(() => xf(Oo)), [f, p] = b.useState(0), [m, j] = b.useState(null), [T, v] = b.useState([]), [g, C] = b.useState(0), M = f >= c.length, A = ik[c[Math.min(f, c.length - 1)]], N = a === 4 ? Oo : jf, w = A.frets.flatMap((O, F) => O === null ? [] : [F]), _ = A.frets.flatMap((O, F) => O === null ? [F] : []), z = { ...rk, strings: w }, G = A.frets.flatMap((O, F) => O === null ? [] : [{
    ...Fe(F, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function K(O = a) {
    o(O), d(xf(O === 4 ? Oo : jf)), p(0), j(null), v([]), C(0);
  }
  function B(O) {
    m || M || T.includes(O) || (O === A.name ? j(O) : (v((F) => [...F, O]), C((F) => F + 1)));
  }
  function I() {
    m && (p((O) => O + 1), j(null), v([]));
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
            onChange: () => K(4)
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
            onChange: () => K(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "journey-lesson", children: M ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Tunnistit kaikki ",
        a,
        " sointua. ",
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => K(), children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { children: "Mikä avoin sointu?" }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          "Sointu ",
          f + 1,
          " / ",
          c.length
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ s.jsx(
        ui,
        {
          area: z,
          marks: G,
          mutedStrings: _,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ s.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: N.map((O) => /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          className: m === O ? "right" : T.includes(O) ? "wrong" : "",
          disabled: !!m || T.includes(O),
          "aria-pressed": m === O,
          onClick: () => B(O),
          children: O
        },
        O
      )) }),
      /* @__PURE__ */ s.jsx(
        "p",
        {
          className: m ? "feedback good" : T.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: m ? `Oikein! Tämä on ${A.name}-sointu.` : T.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: I, children: f === c.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const ye = (r, a) => ({ first: r, ...a ? { second: a } : {} }), ur = () => [
  ye("Gm", "F"),
  ye("Gm"),
  ye("B♭", "F"),
  ye("Gm"),
  ye("Gm", "F"),
  ye("Gm"),
  ye("E♭", "F"),
  ye("Gm")
], cr = () => [
  ye("B♭", "F"),
  ye("Gm", "Dm"),
  ye("E♭", "F"),
  ye("Gm", "Dm")
], dr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], dh = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], ak = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ur(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...cr(), ye("E♭"), { ...ye("E♭"), passingBass: "F" }],
    lyrics: dr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [ye("Gm", "F"), ye("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: ur(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...cr(), ye("E♭"), ye("F")],
    lyrics: dr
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
    bars: ur(),
    lyrics: dh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...cr(), ye("E♭", "F"), ye("Gm")],
    lyrics: dr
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
], lk = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: ur(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...cr(), ye("E♭"), ye("E♭")],
    lyrics: dr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: ur(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...cr(), ye("E♭"), ye("F")],
    lyrics: dr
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
    bars: ur(),
    lyrics: dh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...cr(), ye("B♭", "F"), ye("Gm"), ye("E♭", "F"), ye("Gm")],
    lyrics: dr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [ye("E♭", "F"), ye("Gm", "F"), ye("E♭", "F"), ye("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], pr = {
  acoustic: ak,
  normal: lk
}, ok = "normal", Xo = "yksi-sointu-kaksi-askelta", uu = {
  acoustic: Xo + "-akustinen",
  normal: Xo + "-normaali"
}, fh = (r) => r === Xo || Object.values(uu).includes(r ?? "");
function uk(r) {
  const a = Object.entries(uu).find(([, o]) => o === r);
  return a ? a[0] : null;
}
const ck = (r) => uu[r], Sf = (r) => {
  const a = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
};
function cu(r, a = "acoustic") {
  const o = pr[a], c = o[r], d = o[r + 1];
  return d ? (d.start - c.start) / c.bars.length : 240 / 69;
}
function hh(r, a = "acoustic") {
  const o = pr[a], c = Math.max(0, Number.isFinite(r) ? r : 0);
  let d = 0;
  for (let g = 1; g < o.length && !(c < o[g].start); g++)
    d = g;
  const f = o[d];
  let p = 0;
  for (; p + 1 < f.bars.length && c >= cs(d, p + 1, a); )
    p++;
  const m = cs(d, p, a), j = cu(d, a) / 4;
  let T = 1;
  for (; T < 4 && c >= m + T * j; ) T++;
  const v = f.bars[p];
  return {
    section: f,
    sectionIndex: d,
    barIndex: p,
    beat: T,
    chord: v.second && T >= 3 ? v.second : v.first
  };
}
function cs(r, a, o = "acoustic") {
  return pr[o][r].start + cu(r, o) * a;
}
function dk(r) {
  return pr[r].flatMap((a, o) => a.bars.flatMap((c, d) => {
    const f = cs(o, d, r), p = { section: a, sectionIndex: o, barIndex: d, part: "first", chord: c.first, time: f };
    if (!c.second) return [p];
    const m = cu(o, r) / 2;
    return [p, { ...p, part: "second", chord: c.second, time: f + m }];
  }));
}
function fk(r, a = "acoustic", o = !1) {
  const c = pr[a], d = hh(r, a), f = d.section.bars[d.barIndex], p = d.beat >= 3 && f.second ? "second" : "first", m = dk(a), j = m.findIndex((M) => M.sectionIndex === d.sectionIndex && M.barIndex === d.barIndex && M.part === p), v = [
    ...m.slice(j + 1).map((M) => ({ ...M, wrapped: !1 })),
    ...o ? m.slice(0, j + 1).map((M) => ({ ...M, wrapped: !0 })) : []
  ].find((M) => M.chord !== d.chord) ?? null;
  let g = null;
  const C = d.sectionIndex === c.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!C || o)) {
    const M = C ? 0 : d.sectionIndex + 1, A = c[M], N = A.bars[0].first;
    g = {
      section: A,
      sectionIndex: M,
      firstChord: N,
      wrapped: C,
      continues: N === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function hk(r) {
  const a = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), c = a.reduce((m, j) => m + o(j), 0);
  let d = 0, f = 1 / 0, p = 0;
  for (let m = 0; m <= a.length; m++) {
    const j = Math.abs(c - 2 * p);
    (j < f || j === f && p >= c - p) && (d = m, f = j), m < a.length && (p += o(a[m]));
  }
  return [a.slice(0, d), a.slice(d)];
}
const Zo = ["Gm", "F", "B♭", "E♭", "Dm", "C"], mh = "musiikin-kartta:kappale-sointuvihjeet:v1", Pa = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, wf = {
  showChords: !0,
  level: 0,
  fadeOrder: Pa
};
function Ca(r, a) {
  return !a.showChords || a.level >= a.fadeOrder[r];
}
function Nf(r) {
  if (!r) return { ...wf, fadeOrder: { ...Pa } };
  try {
    const a = JSON.parse(r);
    if (!a || typeof a != "object") throw new Error("Invalid settings");
    const o = a, c = o.level, d = { ...Pa }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const p = f;
      for (const m of Zo)
        [1, 2, 3, 4].includes(p[m]) && (d[m] = p[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof c == "number" && [0, 1, 2, 3, 4].includes(c) ? c : 0,
      fadeOrder: d
    };
  } catch {
    return { ...wf, fadeOrder: { ...Pa } };
  }
}
function mk() {
  try {
    return Nf(localStorage.getItem(mh));
  } catch {
    return Nf(null);
  }
}
const pk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function vk(r) {
  const a = pk.exec(r.trim());
  if (!a) return r;
  const [, o, , c = "", d = ""] = a;
  return o + "5" + c + d;
}
const kk = (r, a) => a === "power" ? vk(r) : r, yk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], gk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function jk({ version: r, position: a, loop: o = !1, onSeek: c }) {
  const [d, f] = b.useState(mk), [p, m] = b.useState(null), [j, T] = b.useState(!1), [v, g] = b.useState("full"), C = (U) => kk(U, v), M = pr[r], A = hh(a, r), { section: N, sectionIndex: w, barIndex: _, beat: z, chord: G } = A, K = z >= 3 && N.bars[_].second ? "second" : "first", B = (U, ue, le) => `${r}:${U}:${ue}:${le}`, I = (U, ue) => B(N.id, U, ue), O = I(_, K), F = Ca(G, d), re = F && p === O, ee = (U, ue, le) => !Ca(U, d) || p === I(ue, le), xe = d.showChords && d.level === 0, Ee = Zo.filter((U) => Ca(U, d)).length, { nextSection: J } = fk(a, r, o), ce = !!J && Ca(J.firstChord, d);
  return b.useEffect(() => {
    m(null);
  }, [O]), b.useEffect(() => {
    try {
      localStorage.setItem(mh, JSON.stringify(d));
    } catch {
    }
  }, [d]), /* @__PURE__ */ s.jsxs("section", { className: "song-chord-panel", "aria-labelledby": "song-chord-heading", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ s.jsx("h3", { id: "song-chord-heading", children: "Harjoituskartta" }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        d.showChords && d.level === 0 ? "G-molli · " : "",
        "4/4 · noin 69 BPM"
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "song-hint-controls", role: "group", "aria-label": "Sointujen ja sanojen asetukset", children: [
      /* @__PURE__ */ s.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            checked: d.showChords,
            onChange: (U) => {
              f((ue) => ({ ...ue, showChords: U.target.checked })), m(null);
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
            checked: j,
            onChange: (U) => T(U.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ s.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ s.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([U, ue]) => /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: U,
              checked: v === U,
              onChange: () => g(U)
            }
          ),
          /* @__PURE__ */ s.jsx("span", { children: ue })
        ] }, U))
      ] }),
      /* @__PURE__ */ s.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ s.jsx(
          "select",
          {
            id: "song-hint-level",
            value: d.level,
            disabled: !d.showChords,
            onChange: (U) => {
              const ue = Number(U.target.value);
              f((le) => ({ ...le, level: ue })), m(null);
            },
            children: yk.map((U) => /* @__PURE__ */ s.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Ee === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Ee}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ s.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ s.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ s.jsx("div", { className: "song-fade-order", children: Zo.map((U) => /* @__PURE__ */ s.jsxs("label", { children: [
        U,
        /* @__PURE__ */ s.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: d.fadeOrder[U],
            onChange: (ue) => {
              const le = Number(ue.target.value);
              f((W) => ({ ...W, fadeOrder: { ...W.fadeOrder, [U]: le } })), m(null);
            },
            children: gk.map((ue) => /* @__PURE__ */ s.jsx("option", { value: ue.value, children: ue.label }, ue.value))
          }
        )
      ] }, U)) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ s.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ s.jsx(
          "select",
          {
            id: "song-section-jump",
            value: N.id,
            onChange: (U) => {
              const ue = M.find((le) => le.id === U.target.value);
              ue && c(ue.start);
            },
            children: M.map((U) => /* @__PURE__ */ s.jsxs("option", { value: U.id, children: [
              Sf(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ s.jsxs("p", { className: "song-current-chord", children: [
          F && !re ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ s.jsx("strong", { children: F && !re ? "?" : C(G) }),
          /* @__PURE__ */ s.jsxs("span", { children: [
            N.title,
            ", tahti ",
            _ + 1,
            ", isku ",
            z,
            "/4"
          ] }),
          F && /* @__PURE__ */ s.jsx(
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
    /* @__PURE__ */ s.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": N.title + ": tahdit", children: N.bars.map((U, ue) => {
      const le = ue === _, W = le && (z < 3 || !U.second), oe = le && z >= 3 && !!U.second, q = ee(U.first, ue, "first"), S = U.second ? ee(U.second, ue, "second") : !1, y = (q ? C(U.first) : "sointu piilossa") + (U.second ? " " + (S ? C(U.second) : "sointu piilossa") : "") + (xe && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (xe && U.possibleChord ? " (" + C(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (le ? " active" : ""),
          "aria-pressed": le,
          "aria-label": "Tahti " + (ue + 1) + ": " + y + ". Siirry kohtaan " + Sf(cs(w, ue, r)),
          onClick: () => c(cs(w, ue, r)),
          children: [
            /* @__PURE__ */ s.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              ue + 1
            ] }),
            /* @__PURE__ */ s.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ s.jsx("strong", { className: W && q ? "now" : "", children: q ? C(U.first) : "?" }),
              U.second && /* @__PURE__ */ s.jsx("strong", { className: oe && S ? "now" : "", children: S ? C(U.second) : "?" })
            ] }),
            xe && U.passingBass && /* @__PURE__ */ s.jsxs("small", { children: [
              "Basso: (",
              U.passingBass,
              "), isku 4"
            ] }),
            xe && U.possibleChord && /* @__PURE__ */ s.jsxs("small", { children: [
              "Mahdollinen (",
              C(U.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        ue
      );
    }) }),
    j ? /* @__PURE__ */ s.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ s.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ s.jsx("div", { className: "song-all-lyrics-grid", children: hk(M).map((U, ue) => /* @__PURE__ */ s.jsx("div", { className: "song-lyrics-column", children: U.map((le) => /* @__PURE__ */ s.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ s.jsx("h5", { children: le.title }),
        le.lyrics?.map((W, oe) => /* @__PURE__ */ s.jsx("p", { children: W }, oe))
      ] }, le.id)) }, ue)) }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : N.lyrics && /* @__PURE__ */ s.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ s.jsxs("h4", { children: [
        N.title,
        ": sanat"
      ] }),
      N.lyrics.map((U, ue) => /* @__PURE__ */ s.jsx("p", { children: U }, ue))
    ] }),
    xe && N.note && /* @__PURE__ */ s.jsx("p", { className: "song-chord-note", children: N.note })
  ] });
}
const $a = 7, xk = { name: "bluesasteikko", base: De.SCALES.mp.base, add: [[6, "♭5"]] }, $o = [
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
    scale: xk,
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
function Sk(r) {
  return De.scaleNotes(r).map(([a, o]) => De.noteName($a, a, o));
}
const ph = (r) => r === "pentatonic" ? 5 : 7;
function wk(r, a, o) {
  const c = a.filter((m) => m >= 1 && m <= ph(r.system)), d = De.fingeringBoxes($a, r.scale, r.system, c, o);
  if (r.id !== "blues") return d;
  const f = r.scale.add.map(([m]) => ($a + m) % 12), p = (m, j) => j >= 0 && j <= o && f.includes((De.OPEN_PITCHES[m] + j) % 12);
  return d.map((m) => ({ ...m, positions: m.positions.map((j) => {
    const T = j.strings.map((g, C) => {
      if (!g.length) return g;
      const M = g[g.length - 1];
      return p(C, M + 1) ? [...g.slice(0, -1), M + 1] : g;
    }), v = T.flat();
    return { ...j, strings: T, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Ef = 17;
function Nk({ open: r }) {
  const [a, o] = b.useState("mp"), [c, d] = b.useState({ pentatonic: [], "3nps": [] }), [f, p] = b.useState(!1), [m, j] = b.useState(!1), T = b.useRef(null), v = $o.find((w) => w.id === a) ?? $o[0], g = c[v.system], C = wk(v, g, Ef), M = C.some((w) => w.positions.length > 0), A = De.renderBoard($a, v.scale, Ef, {
    automatic: !0,
    boxes: C,
    onlyBoxNotes: M && f,
    label: v.title + (g.length ? ", " + g.map((w) => "boksi " + w).join(", ") : "")
  });
  b.useEffect(() => {
    const w = T.current;
    !w || !r || C.length === 1 && De.revealPositions(w, ".box-highlight");
  }, [A, r]);
  function N(w, _) {
    d((z) => ({ ...z, [v.system]: _ ? [...z[v.system], w].sort((G, K) => G - K) : z[v.system].filter((G) => G !== w) }));
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ s.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ s.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ s.jsx("select", { value: a, onChange: (w) => o(w.target.value), children: $o.map((w) => /* @__PURE__ */ s.jsx("option", { value: w.id, children: w.title }, w.id)) })
    ] }) }),
    /* @__PURE__ */ s.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ s.jsx("strong", { children: v.title }),
      /* @__PURE__ */ s.jsx("span", { children: Sk(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ s.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: T,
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
        w.preventDefault(), j((_) => !_);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ s.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ s.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: ph(v.system) }, (w, _) => _ + 1).map((w) => /* @__PURE__ */ s.jsxs("label", { className: "box-toggle", "data-box": w, children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            value: w,
            checked: g.includes(w),
            onChange: (_) => N(w, _.target.checked)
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
            checked: M && f,
            disabled: !M,
            onChange: (w) => p(w.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: M ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
let vh = null;
function Ek() {
  return uk(new URLSearchParams(location.search).get("kappale")) ?? vh ?? ok;
}
function Ck(r) {
  vh = r;
  const a = new URL(location.href);
  fh(a.searchParams.get("kappale")) && (a.searchParams.set("kappale", ck(r)), history.replaceState(history.state, "", a.pathname + a.search + a.hash));
}
const Tk = {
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
}, Cf = 1e-3;
function Tf(r, a) {
  try {
    r.currentTime = a;
  } catch {
  }
}
function Mf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const a = Math.floor(r);
  return String(Math.floor(a / 60)) + ":" + String(a % 60).padStart(2, "0");
}
function Mk({ onBack: r }) {
  const a = b.useRef(null), o = b.useRef(null), c = b.useRef(null), d = b.useRef(0), f = b.useRef(new eh()), p = b.useRef(null), [m, j] = b.useState(Ek), T = Tk[m], [v, g] = b.useState(!1), [C, M] = b.useState(!0), [A, N] = b.useState(!0), [w, _] = b.useState(!1), [z, G] = b.useState(!1), [K, B] = b.useState(!1), [I, O] = b.useState(nv), [F] = b.useState(() => mv()), re = b.useRef(null), [ee, xe] = b.useState(""), [Ee, J] = b.useState(0), [ce, U] = b.useState(0), [ue, le] = b.useState("");
  function W(D = !1, ne) {
    const ae = a.current;
    if (ae)
      for (const de of [o.current, c.current])
        de && (!ne || de === ne) && f.current.align(ae, de, D);
  }
  function oe() {
    return [
      ["backing", a.current, !0],
      ["guitar", o.current, C],
      ["vocals", c.current, A]
    ];
  }
  function q(D = I, ne) {
    for (const [ae, de, Ne] of oe()) {
      if (!de) continue;
      const we = ef(ae, D, ne?.[ae] ?? Ne);
      if (F === "webaudio" && re.current?.routed(de))
        re.current.setLevel(de, we);
      else
        try {
          de.volume = ef(ae, D);
        } catch {
        }
    }
  }
  function S(D) {
    O(D), iv(D), q(D);
  }
  function y() {
    d.current++, a.current?.pause(), o.current?.pause(), c.current?.pause(), g(!1);
  }
  function ie(D) {
    if (D !== m) {
      p.current = null, y();
      for (const ne of [a.current, o.current, c.current])
        if (ne)
          try {
            ne.currentTime = 0;
          } catch {
          }
      J(0), U(0), le(""), j(D), Ck(D);
    }
  }
  function fe(D) {
    const ne = a.current;
    if (!ne || !Number.isFinite(D)) return;
    const ae = Math.max(0, Math.min(D, Number.isFinite(ne.duration) ? ne.duration : D));
    p.current = ae, J(ae), Tf(ne, ae);
  }
  function Se(D) {
    const ne = p.current;
    if (ne === null || D !== a.current || D.seeking) return;
    const ae = Number.isFinite(D.duration) ? Math.min(ne, D.duration) : ne;
    if (ae !== ne && (p.current = ae, J(ae)), Math.abs(D.currentTime - ae) < Cf) return;
    const de = D.seekable;
    for (let Ne = 0; Ne < de.length; Ne++)
      if (de.start(Ne) <= ae && ae <= de.end(Ne)) {
        Tf(D, ae);
        return;
      }
  }
  function H(D) {
    if (D !== a.current) return;
    const ne = p.current;
    if (ne === null)
      J(D.currentTime);
    else if (D.readyState >= 1 && !D.seeking && Math.abs(D.currentTime - ne) < Cf) {
      p.current = null, W(!0);
      return;
    }
    D.paused || W();
  }
  async function V() {
    const D = a.current, ne = o.current, ae = c.current;
    if (!D || !ne || !ae) return;
    if (v) {
      y();
      return;
    }
    le("");
    const de = p.current ?? D.currentTime;
    if (Number.isFinite(D.duration) && de >= D.duration - 0.05 && fe(0), Se(D), F === "webaudio") {
      const we = re.current ??= new kv(), Re = we.unlock() && [D, ne, ae].map((Xe) => we.route(Xe)).every(Boolean);
      xe(Re ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + we.lastError);
    }
    q(), ne.muted = !C, ae.muted = !A, W(!0);
    const Ne = ++d.current;
    try {
      C || ne.pause(), A || ae.pause();
      const we = [D.play(), ...C ? [ne.play()] : [], ...A ? [ae.play()] : []];
      if (await Promise.all(we), Ne !== d.current) return;
      if (W(), g(!0), F === "webaudio" && re.current?.routed(D)) {
        const Re = re.current;
        setTimeout(() => {
          Ne === d.current && Re.state !== "running" && le(`Ääni ei käynnistynyt (Web Audio: ${Re.state}). Pysäytä ja soita uudelleen.${Re.lastError ? " " + Re.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (Ne !== d.current) return;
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
    M(D), q(I, { guitar: D }), te(o.current, D, "Kitararaita");
  }
  function ve(D) {
    N(D), q(I, { vocals: D }), te(c.current, D, "Lauluraita");
  }
  return b.useEffect(() => {
    const D = () => {
      document.hidden && y();
    };
    return document.addEventListener("visibilitychange", D), () => {
      document.removeEventListener("visibilitychange", D), d.current++, a.current?.pause(), o.current?.pause(), c.current?.pause(), re.current?.close();
    };
  }, []), b.useEffect(() => {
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
          T.label,
          " · ",
          T.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          V();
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
          Mf(Ee),
          " / ",
          Mf(ce)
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
              onChange: (D) => _(D.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ s.jsxs("label", { className: "song-volume", "data-volume-mode": F, children: [
          /* @__PURE__ */ s.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ s.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            I > 0 && /* @__PURE__ */ s.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            I > 50 && /* @__PURE__ */ s.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: I,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": I + " %",
              onChange: (D) => S(Number(D.target.value))
            }
          ),
          /* @__PURE__ */ s.jsxs("output", { "aria-hidden": "true", children: [
            I,
            " %"
          ] })
        ] })
      ] }),
      ee && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", children: ee }),
      /* @__PURE__ */ s.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ s.jsxs("a", { href: T.download, download: T.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ s.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ s.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          T.label,
          ", koko kappale · ",
          T.downloadSize
        ] })
      ] }),
      ue && /* @__PURE__ */ s.jsx("p", { className: "backing-error", role: "alert", children: ue }),
      /* @__PURE__ */ s.jsx(
        "audio",
        {
          ref: a,
          src: T.backing,
          preload: "metadata",
          loop: w,
          onLoadedMetadata: (D) => {
            D.currentTarget === a.current && (U(D.currentTarget.duration), Se(D.currentTarget));
          },
          onProgress: (D) => Se(D.currentTarget),
          onCanPlay: (D) => Se(D.currentTarget),
          onTimeUpdate: (D) => H(D.currentTarget),
          onEnded: (D) => {
            D.currentTarget !== a.current || D.currentTarget.loop || (p.current = null, o.current?.pause(), c.current?.pause(), g(!1), J(D.currentTarget.duration));
          },
          onPause: (D) => {
            D.currentTarget === a.current && g(!1);
          },
          onError: () => le(T.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
        },
        m + "-backing"
      ),
      /* @__PURE__ */ s.jsx(
        "audio",
        {
          ref: o,
          src: T.guitar,
          preload: "metadata",
          muted: !C,
          loop: w,
          onLoadedMetadata: () => {
            a.current?.paused && W(!0);
          },
          onError: () => le(T.label + ": kitararaita puuttuu tai ei lataudu.")
        },
        m + "-guitar"
      ),
      /* @__PURE__ */ s.jsx(
        "audio",
        {
          ref: c,
          src: T.vocals,
          preload: "metadata",
          muted: !A,
          loop: w,
          onLoadedMetadata: () => {
            a.current?.paused && W(!0);
          },
          onError: () => le(T.label + ": lauluraita puuttuu tai ei lataudu.")
        },
        m + "-vocals"
      )
    ] }),
    /* @__PURE__ */ s.jsxs("details", { className: "song-chart-collapse", open: z, children: [
      /* @__PURE__ */ s.jsx("summary", { onClick: (D) => {
        D.preventDefault(), G((ne) => !ne);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ s.jsx(jk, { version: m, position: Ee, loop: w, onSeek: fe })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { className: "song-scales-collapse", open: K, children: [
      /* @__PURE__ */ s.jsx("summary", { onClick: (D) => {
        D.preventDefault(), B((ne) => !ne);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ s.jsx(Nk, { open: K })
    ] })
  ] });
}
const qo = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Ra = (r, a = 1) => r.toFixed(a).replace(".", ",").replace("-", "−"), kh = (r) => {
  const a = Math.round(r);
  return (a > 0 ? "+" : a < 0 ? "−" : "±") + Math.abs(a);
}, eu = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function _k(r, a, o, c) {
  if (c) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${eu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function yh({ frame: r, threshold: a }) {
  const o = r?.rms ?? 0, c = hr(o), d = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= a ? "over" : "under";
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, c)),
      "aria-valuetext": `${Ra(Math.max(-60, c), 0)} desibeliä${o >= a ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "meter-fill", style: { width: `${af(o) * 100}%` } }),
        /* @__PURE__ */ s.jsx("div", { className: "meter-threshold", style: { left: `${af(a) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function bk({ mic: r, frame: a, heard: o, s: c, now: d }) {
  const f = rh(r.phase, a), p = o && d - o.at < 1500 ? o : null, m = f === "pitch" || f === "untuned" || p ? p ? `Kuulen: ${Pe(p.midi, c.flats, !0)} · ${kh(p.cents)} senttiä${p.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : qo[f];
  return /* @__PURE__ */ s.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ s.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ s.jsx(yh, { frame: a, threshold: c.minRms })
  ] });
}
function Ak({ mic: r, frame: a, heard: o, accepted: c, now: d, s: f, change: p, devices: m, locked: j, calibrating: T, calibration: v, onTest: g, onStop: C, onCalibrate: M }) {
  const A = b.useId(), N = rh(r.phase, a), w = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", _ = r.phase === "on", z = o && d - o.at < 1500 ? o : null, G = z && (N === "pitch" || N === "untuned"), K = _ && (a?.peak ?? 0) >= 0.98, B = r.phase === "error" ? [] : _k(N, f, r.info, K), I = !f.device || m.some((F) => F.deviceId === f.device), O = (F, re) => p({ ...f, [F]: re });
  return /* @__PURE__ */ s.jsxs("section", { className: "mic-panel", "aria-labelledby": `${A}-title`, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ s.jsx("h2", { id: `${A}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ s.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ s.jsxs("p", { className: `mic-state ${N}`, "data-testid": "mic-state", "data-reading": N, children: [
      /* @__PURE__ */ s.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : qo[N],
      N === "pitch" && z ? ` ${Pe(z.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${eu(r.info)}.` : r.phase === "error" ? r.error : qo[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    _ && /* @__PURE__ */ s.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ s.jsxs("dd", { "data-testid": "mic-device", children: [
          eu(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(a?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          /* @__PURE__ */ s.jsx(yh, { frame: a, threshold: f.minRms }),
          /* @__PURE__ */ s.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Ra(Math.max(-60, hr(a?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: G ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ s.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: z ? Pe(z.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: G ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-frequency", children: z ? `${Ra(z.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: G ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-cents", children: z ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          kh(z.cents),
          " senttiä",
          /* @__PURE__ */ s.jsx("span", { className: `cents ${z.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, z.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: G ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-clarity", children: z ? `${Math.round(z.clarity * 100)} %` : a?.clarity !== void 0 && N === "noise" ? `${Math.round(a.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    _ && c && d - c.timestamp < 4e3 && /* @__PURE__ */ s.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Pe(c.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    B.length > 0 && _ && /* @__PURE__ */ s.jsx("ul", { className: "mic-advice", children: B.map((F) => /* @__PURE__ */ s.jsx("li", { children: F }, F)) }),
    r.phase === "error" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
      w ? /* @__PURE__ */ s.jsx("button", { type: "button", onClick: C, children: "Lopeta testi" }) : /* @__PURE__ */ s.jsx("button", { type: "button", className: f.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: j, onClick: g, children: "Testaa mikrofoni" }),
      w && _ && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: T, onClick: M, children: T ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    j && r.purpose !== "test" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ s.jsxs("fieldset", { className: "plain", disabled: j, children: [
        /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsx("label", { htmlFor: `${A}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ s.jsxs("select", { id: `${A}-device`, value: f.device, onChange: (F) => O("device", F.target.value), children: [
              /* @__PURE__ */ s.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !I && /* @__PURE__ */ s.jsx("option", { value: f.device, children: "Aiemmin valittu laite" }),
              m.map((F, re) => /* @__PURE__ */ s.jsx("option", { value: F.deviceId, children: F.label || `Äänitulo ${re + 1}` }, F.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-rms`, children: [
              "Äänikynnys · ",
              Ra(hr(f.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: f.minRms, onChange: (F) => O("minRms", Number(F.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(f.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: f.clarity, onChange: (F) => O("clarity", Number(F.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-stability`, children: [
              "Vakaa sävel vähintään · ",
              f.stability,
              " ms"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-stability`, type: "range", min: "120", max: "800", step: "20", value: f.stability, onChange: (F) => O("stability", Number(F.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${A}-cents`, children: [
              "Vireen toleranssi · ±",
              f.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${A}-cents`, type: "range", min: "10", max: "45", step: "1", value: f.cents, onChange: (F) => O("cents", Number(F.target.value)) })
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
const Pk = (r) => r.mode === "scale" ? De.scaleNotes(De.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, _f = (r, a) => Pk(r).find(([o]) => o === a)?.[1], gh = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Rk = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function Lk(r, a) {
  return a.choices === "note" ? "Valitse sävelnimi." : a.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Ok(r, a, o, c, d) {
  return a.choices === "degree" ? `Oikein! ${rs(r.root, a.interval, a.degree)} on ${a.degree}. aste.` : gh(r) ? `Oikein! ${a.degree}. aste on ${rs(r.root, a.interval, a.degree)}.` : r.mode === "interval" ? `Oikein! ${Pe(a.reference, r.flats, !0)} → ${a.name} on ${ss[a.interval]} ${Rk(a)}.` : r.mode === "notes" ? o === "board" && d ? `Oikein! ${Pe(d.midi, r.flats)} on ${Pf[d.string]}: ${bi(d.fret)}.` : `Oikein! Soitit sävelen ${Pe(c, r.flats, !0)}.` : `Oikein! Sävel oli ${a.name}.`;
}
function $k(r, a, o, c, d) {
  if (o === "note") return `Ei ${Pe(c, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${_f(r, c) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Be(d.midi) === Be(a.midi);
  if (r.mode === "notes")
    return d.string !== a.position.string ? `Tuo on ${Xt[d.string]}-kieli. Etsi sävel ${iu[a.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${a.name}.` : `Tuo on ${Pe(d.midi, r.flats)}. Etsi ${a.name}.`;
  if (gh(r)) {
    const p = Be(d.midi - r.root), m = _f(r, p), j = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? f && a.check === "pitch" && d.midi !== a.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${a.name}.` : f ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${a.degree}. aste sen sisältä.` : `Tuo on ${rs(r.root, p, m)} eli ${m}. aste. Etsi ${a.degree}. aste.` : `Tuo on ${Pe(d.midi, r.flats)}, joka ei kuulu ${j}. Etsi ${a.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Pe(d.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Fk(r, a, o) {
  const c = Pe(o, r.flats, !0);
  return Be(o) === Be(a.midi) ? `Kuulin sävelen ${c}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${c}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function jh(r, a = !1) {
  const o = r.split(":"), c = (p) => Number(o[p]), d = (...p) => p.every((m) => Number.isInteger(c(m))), f = (p, m) => Xt[p] ? `${Xt[p]}-kieli, ${bi(m)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? f(c(1), c(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${Pe(c(1), a)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${Pe(c(1), a, !0)}` : d(1, 2) && f(c(1), c(2)) ? `Kuule ja toista: ${f(c(1), c(2))}` : null;
    case "interval":
      return d(1) && ss[c(1)] ? `${ss[c(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const p = o[2];
      if (!d(1, 3) || !_i[p]) return null;
      const m = _i[p].tones.find(([j]) => j === c(3))?.[1];
      return m ? `${Rf(c(1), p)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const p = De.SCALES[o[2]];
      if (!d(1) || !p) return null;
      const m = `${oi(c(1))}-${p.name}`;
      if (o.length === 5 && d(3)) {
        const j = De.scaleNotes(p).find(([T]) => T === c(3))?.[1];
        return j ? `${m}: ${j}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${m}: ${f(c(3), c(4))}` : null;
    }
    case "caged": {
      if (!d(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const p = `${oi(c(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && d(3)) {
        const m = _i.maj.tones.find(([j]) => j === c(3))?.[1];
        return m ? `${p}: ${m}. aste` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${p}: ${f(c(3), c(4))}` : null;
    }
    default:
      return null;
  }
}
function bf(r) {
  return Object.entries(r).flatMap(([a, o]) => {
    const [c, d, f, ...p] = a.split(":");
    return !p.length || !["solo", "guided"].includes(f) ? [] : [{ key: a, input: c, check: d, guided: f === "guided", item: p.join(":"), mode: p[0], stat: o }];
  });
}
const tu = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Ik = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Dk(r) {
  const a = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${lr(r.mode)}${r.hints ? ` · ${Fa[r.hints].title}` : ""} · ${a} · keskimäärin ${tu(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function xh(r, a) {
  const o = new Blob([JSON.stringify(a, null, 2)], { type: "application/json" }), c = URL.createObjectURL(o), d = document.createElement("a");
  d.href = c, d.download = r, d.click(), setTimeout(() => URL.revokeObjectURL(c), 1e3);
}
function Sh({ store: r, warning: a = !1 }) {
  const o = r.unconfirmedResults;
  return o.length ? /* @__PURE__ */ s.jsxs("div", { children: [
    a && /* @__PURE__ */ s.jsx("p", { role: "status", children: r.warning }),
    /* @__PURE__ */ s.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => xh(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function zk({ store: r, s: a, locked: o, changed: c }) {
  const [d, f] = b.useState(""), p = b.useRef(null), { recent: m, sessions: j, stats: T } = r.data, v = Ai(a), g = Vf(a), C = [...new Set(m.map((_) => _.mode))].map((_) => {
    const z = m.filter((G) => G.mode === _);
    return { mode: _, ...Ko(z), last: Math.max(...z.map((G) => G.at)) };
  }).sort((_, z) => z.last - _.last), M = bf(T).filter((_) => !_.guided && _.mode === a.mode && _.input === v && _.check === g && _.stat.attempts >= 3).map((_) => ({ ..._, score: au(_.stat), text: jh(_.item, a.flats) })).filter((_) => _.text && _.score < 0.8).sort((_, z) => _.score - z.score).slice(0, 5), A = bf(T).reduce((_, z) => _ + z.stat.attempts, 0);
  async function N(_) {
    if (_)
      try {
        const z = await _.text();
        if (A && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(z), f(r.warning ? "" : "Varmuuskopio palautettu."), c();
      } catch {
        f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        p.current && (p.current.value = "");
      }
  }
  async function w() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (await r.clearProgress(), f(r.warning ? "" : "Harjoitustulokset poistettu."), c());
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    A === 0 ? /* @__PURE__ */ s.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { children: [
        A,
        " vastattua kysymystä · ",
        j.length,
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
        /* @__PURE__ */ s.jsx("tbody", { children: C.map((_) => /* @__PURE__ */ s.jsxs("tr", { children: [
          /* @__PURE__ */ s.jsx("th", { scope: "row", children: lr(_.mode) }),
          /* @__PURE__ */ s.jsx("td", { children: _.count }),
          /* @__PURE__ */ s.jsx("td", { children: _.solo ? `${_.soloFirst}/${_.solo} · ${Math.round(_.soloFirst / _.solo * 100)} %` : "–" }),
          /* @__PURE__ */ s.jsx("td", { children: _.guided }),
          /* @__PURE__ */ s.jsx("td", { children: tu(_.ms / _.count) })
        ] }, _.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ s.jsx("h3", { children: "Seuraavaksi" }),
    M.length ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        lr(a.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ s.jsx("ul", { children: M.map((_) => /* @__PURE__ */ s.jsxs("li", { children: [
        _.text,
        " · viime aikoina ",
        Math.round(os(_.stat) * 100),
        " % heti oikein · ",
        tu(us(_.stat))
      ] }, _.key)) })
    ] }) : /* @__PURE__ */ s.jsx("p", { children: A ? `Harjoituksessa ${lr(a.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Ik[a.input],
        ") ja tarkistuksella (",
        a.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ s.jsx(zp, { area: { strings: a.strings, min: a.min, max: a.max, fixed: "" }, stats: T, input: a.input, check: a.check, flats: a.flats })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      j.length ? /* @__PURE__ */ s.jsx("ul", { children: j.slice(-10).reverse().map((_) => /* @__PURE__ */ s.jsx("li", { children: Dk(_) }, _.id)) }) : /* @__PURE__ */ s.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ s.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", disabled: r.loading, onClick: () => xh("musiikin-kartta-harjoittelu.json", r.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", disabled: o, onClick: () => p.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ s.jsx("input", { ref: p, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (_) => {
          N(_.target.files?.[0]);
        } }),
        /* @__PURE__ */ s.jsx("button", { type: "button", disabled: o || !A, onClick: w, children: "Poista harjoitustulokset" })
      ] }),
      d && /* @__PURE__ */ s.jsx("p", { role: "status", children: d })
    ] }),
    r.warning && /* @__PURE__ */ s.jsx("p", { role: "status", className: "error", children: r.warning }),
    r.warning && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: o, onClick: () => {
      r.retryStorage();
    }, children: "Tarkista selaintallennus uudelleen" }),
    /* @__PURE__ */ s.jsx(Sh, { store: r })
  ] });
}
function Bk() {
  try {
    return new Wd(localStorage, navigator.locks);
  } catch {
    return new Wd();
  }
}
const Af = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Vk = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Kk = [0, 2, 4, 5, 7, 9, 11];
function Uk(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Hk() {
  const [r] = b.useState(Bk), [a, o] = b.useState(() => Ud(location.search, r.data.settings)), [, c] = b.useReducer((R) => R + 1, 0);
  b.useEffect(() => {
    let R = !0;
    const he = r.subscribe(c);
    return r.ready.then(() => {
      R && o(Ud(location.search, r.data.settings));
    }), () => {
      R = !1, he();
    };
  }, [r]);
  const d = b.useRef(null), f = b.useRef(new Iv()), p = b.useRef(new fs()), m = b.useRef(0), j = b.useRef(), T = b.useRef(), v = b.useRef(null), g = b.useRef(0), C = b.useRef(null), M = b.useRef(a);
  M.current = a;
  const [A, N] = b.useState({ phase: "off", purpose: "none" }), w = b.useRef(A), _ = (R) => {
    w.current = R, N(R);
  }, [z, G] = b.useState(null), [K, B] = b.useState(null), [I, O] = b.useState(null), [F, re] = b.useState(0), [ee, xe] = b.useState([]), [Ee, J] = b.useState(!1), [ce, U] = b.useState(!1), [ue, le] = b.useState(""), [W, oe] = b.useState("info"), [q, S] = b.useState(""), [y, ie] = b.useState(0), [fe, Se] = b.useState([]), [H, V] = b.useState([]), [te, X] = b.useState(null), [ve, D] = b.useState(!1), [ne, ae] = b.useState(""), [de, Ne] = b.useState(""), [we, Re] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : fh(R.get("kappale")) ? "songs" : Xp(R.get("polku"));
  }), [Xe, He] = b.useState(() => {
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
    Re(null), He(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Qe = () => {
    Sv().then(xe).catch(() => {
    });
  };
  function Ie() {
    clearTimeout(T.current), v.current = null, D(!1);
  }
  function Ze() {
    G(null), B(null), O(null);
  }
  function pt() {
    f.current.stop(), Ie(), _({ phase: "off", purpose: "none" }), Ze();
  }
  async function Zt(R) {
    if (f.current.active && w.current.phase === "on")
      return Ie(), _({ ...w.current, purpose: R }), f.current.rearm(), !0;
    _({ phase: "requesting", purpose: R }), Ze();
    try {
      const he = await f.current.start(M.current.device, {
        ...Af(M.current),
        onFrame: (Ke) => Rt.current.frame(Ke),
        onStableNote: (Ke) => Rt.current.stable(Ke)
      }, () => Rt.current.lost());
      return he ? (_({ phase: "on", purpose: R, info: he }), Qe(), !0) : !1;
    } catch (he) {
      return _({ phase: "error", purpose: "none", error: Fv(he) }), !1;
    }
  }
  function It(R) {
    v.current?.push(R.rms);
    const he = performance.now();
    he - g.current < 66 || (g.current = he, G(R), re(he), R.midi !== void 0 && R.frequency !== void 0 && B({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: he }));
  }
  function qt(R) {
    w.current.purpose === "test" ? O(R) : w.current.purpose === "round" && Lt(R.midi, "mic", void 0, R.heldMs);
  }
  function Gt() {
    const R = w.current.purpose === "round";
    Ie(), Ze(), _({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const he = d.current;
    R && he && ["active", "feedback", "paused"].includes(he.phase) && (be(), U(!1), he.pause(), S("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), c());
  }
  const Rt = b.useRef({ frame: It, stable: qt, lost: Gt });
  Rt.current = { frame: It, stable: qt, lost: Gt };
  function yn(R) {
    const he = ls(R), Ke = he.device !== M.current.device;
    r.settings(he, M.current), M.current = he, o(he), S(""), f.current.active && (Ke && w.current.purpose === "test" ? (pt(), Zt("test")) : f.current.setOptions(Af(he)));
  }
  function Ce(R) {
    Ne(""), d.current = null, He(!1), Re(R);
  }
  function on() {
    ae(""), Zt("test");
  }
  function _e() {
    w.current.phase !== "on" || w.current.purpose !== "test" || (Ie(), v.current = [], D(!0), ae("Mitataan taustakohinaa kolme sekuntia. Älä soita."), T.current = setTimeout(() => {
      const R = v.current ?? [];
      if (Ie(), R.length < 10) {
        ae("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: he, noise: Ke, loud: vt } = Dv(R);
      yn({ ...M.current, minRms: he }), ae(`Taustakohina on ${Math.round(hr(Ke))} dB ja äänikynnys nyt ${Math.round(hr(he))} dB. ${vt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function be() {
    m.current++, clearTimeout(j.current), p.current.stop();
  }
  function Le(R, he) {
    const Ke = [...R.results], vt = Date.now();
    return (Je, jt) => {
      const Bn = jt && new Set(jt.map((Oi) => Oi.id)), ht = Ke.filter((Oi) => Oi.at > (Je ?? -1) && (!Bn || Bn.has(Oi.id)));
      if (!ht.length) return null;
      const hi = Ko(ht);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: hi.count,
        first: hi.first,
        ms: hi.ms,
        solo: hi.solo,
        soloFirst: hi.soloFirst,
        hints: R.settings.hints,
        at: vt,
        complete: he
      };
    };
  }
  async function Ge(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    be();
    const he = m.current;
    R.pause(), f.current.pause(), U(!0), oe("info"), le("Kuuntele…"), c();
    try {
      await p.current.play(R.question.sound);
    } catch {
      he === m.current && S("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    he !== m.current || d.current !== R || (R.resume(), f.current.resume(), U(!1), le(""), c());
  }
  async function at(R) {
    Se([]), V([]), X(null), S(""), ie(R.hintLevel), f.current.rearm(), oe("info"), le(""), c(), R.question?.sound.length && await Ge(R);
  }
  async function un() {
    const R = M.current, he = Bo(R);
    if (he) {
      S(he);
      return;
    }
    be();
    const Ke = m.current;
    if (S(""), ae(""), Ne(""), Na(R)) {
      J(!0);
      const Je = await Zt("round");
      if (Ke !== m.current) return;
      if (J(!1), !Je) {
        S("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else w.current.phase !== "off" && pt();
    const vt = new Jp(
      R,
      () => r.data.stats,
      (Je) => {
        r.record(Je, Le(vt, !1));
      }
    );
    try {
      vt.start();
    } catch (Je) {
      w.current.purpose === "round" && pt(), S(Je instanceof Error ? Je.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = vt, requestAnimationFrame(() => C.current?.scrollIntoView({ block: "start", behavior: "auto" })), await at(vt);
  }
  function Nt() {
    be(), J(!1), pt();
  }
  function Lt(R, he, Ke, vt = 0) {
    const Je = d.current, jt = Je?.question;
    if (!Je || !jt || Je.phase !== "active") return;
    const Bn = Je.answer(R, he, Ke, vt);
    if (Bn !== "ignored") {
      if (Bn === "candidate")
        X(R), oe("bad"), le(Fk(Je.settings, jt, R));
      else if (Bn === "wrong")
        Ke ? Se((ht) => [...ht, Ke]) : V((ht) => [...ht, R]), oe("bad"), le($k(Je.settings, jt, he, R, Ke));
      else if (X(null), oe("good"), le(Ok(Je.settings, jt, he, R, Ke)), Je.settings.advance) {
        const ht = m.current;
        j.current = setTimeout(() => {
          ht === m.current && Cn();
        }, he === "mic" ? 1800 : 1400);
      }
      c();
    }
  }
  async function Cn() {
    const R = d.current;
    if (!(!R || R.phase !== "feedback")) {
      be();
      try {
        R.next();
      } catch (he) {
        cn(!1), S(he instanceof Error ? he.message : "Seuraavaa kysymystä ei voitu muodostaa.");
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
    be(), U(!1), J(!1), (w.current.purpose === "round" || w.current.phase === "requesting") && pt();
    const he = d.current, Ke = m.current;
    he?.stop(), X(null), ie(0), Se([]), V([]), S("");
    const vt = () => {
      Ke === m.current && (Ne(R ? "complete" : "stopped"), oe("info"), le(""), c());
    }, Je = he && r.session(Le(he, R));
    Je ? Je.then(vt) : vt();
  }
  function Tn() {
    const R = d.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    be(), U(!1), R.pause();
    const he = w.current.purpose === "round";
    he && pt(), oe("info"), le(`Harjoitus on tauolla.${he ? " Mikrofoni on suljettu." : ""}`), c();
  }
  async function hs() {
    const R = d.current;
    if (!R || R.phase !== "paused" || ce) return;
    be();
    const he = m.current;
    if (S(""), Na(R.settings)) {
      J(!0);
      const Ke = await Zt("round");
      if (he !== m.current) return;
      if (J(!1), !Ke) {
        S("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), oe("info"), le(""), c(), R.phase === "active" && (f.current.rearm(), R.question?.sound.length && await Ge(R));
  }
  function vr(R) {
    const he = d.current;
    !he || he.phase !== "active" || (he.useHint(R), ie(R), c());
  }
  const di = b.useRef({ hidden: () => {
  }, restored: () => {
  } });
  di.current = {
    hidden: () => {
      const R = d.current;
      R && ["active", "feedback"].includes(R.phase) || ce ? Tn() : w.current.phase !== "off" && w.current.phase !== "error" && (be(), J(!1), pt());
    },
    restored: () => {
      J(!1), U(!1), _({ phase: "off", purpose: "none" }), Ze(), c();
    }
  }, b.useEffect(() => {
    Qe();
    const R = () => Qe();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const he = () => {
      m.current++, clearTimeout(j.current), clearTimeout(T.current), f.current.stop(), p.current.stop(), $v(), d.current?.pause();
    }, Ke = () => {
      document.hidden && di.current.hidden();
    }, vt = (Je) => {
      Je.persisted && di.current.restored();
    };
    return document.addEventListener("visibilitychange", Ke), window.addEventListener("pagehide", he), window.addEventListener("pageshow", vt), () => {
      he(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Ke), window.removeEventListener("pagehide", he), window.removeEventListener("pageshow", vt);
    };
  }, []);
  const Ri = b.useRef(null), fi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${ce}`;
  b.useEffect(() => {
    const R = d.current, he = C.current, Ke = document.activeElement;
    !R || !he || !(Ke === document.body || he.contains(Ke)) || (R.phase === "feedback" ? Ri.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !ce && (Ke === document.body || Ke === Ri.current) && he.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [fi]);
  const $e = d.current, Ye = !!$e && ["active", "paused", "feedback"].includes($e.phase), tt = Ye ? $e.settings : a, dt = Ye ? $e.question : void 0, Dt = !!dt && !!$e?.answered, dn = Ye && $e.phase === "paused" && !ce && !Dt, In = Ye && $e.phase === "active" && !ce, kr = Ye ? null : Bo(a), yr = Ye || Ee || r.loading, ms = Pi(tt), Mn = Vp(tt), Dn = dt && !Dt ? y : 0, Li = dt ? Yp(tt, dt, Dt ? 2 : Dn) : { marks: [], text: "" }, ps = [...new Map([...Li.marks, ...Dt ? [] : fe.map((R) => ({ ...R, label: Pe(R.midi, tt.flats), kind: "wrong" }))].map((R) => [Ue(R), R])).values()], vs = Ye && Na(tt), ks = !!dt && !dn && (dt.choices === "position" || ps.length > 0), Et = $e ? Ko($e.results) : null, ys = !$e || tt.hints !== "fade" ? "" : $e.index <= 3 ? " · vastaus näkyy" : $e.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", gs = $e && !Ye ? $e.results.filter((R) => R.errors > 0 || R.hint) : [], [za, lt] = Uk(tt), zn = /* @__PURE__ */ s.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ s.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ s.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), gn = r.data.notice === "hints-default" && /* @__PURE__ */ s.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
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
      r.dismissNotice(), c();
    }, children: "Selvä" })
  ] });
  return !Ye && we === null ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ s.jsx(qp, { onSelect: Ce })
  ] }) : !Ye && we === "scales" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ s.jsx(tk, { onBack: gt })
  ] }) : !Ye && we === "ear" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    zn,
    gn,
    Xe ? /* @__PURE__ */ s.jsx(nk, { onBack: st }) : /* @__PURE__ */ s.jsx(ev, { onBack: gt, onNotes: et })
  ] }) : !Ye && we === "chords" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ s.jsx(sk, { onBack: gt })
  ] }) : !Ye && we === "songs" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ s.jsx(Mk, { onBack: gt })
  ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsxs("a", { href: za, children: [
      "Lue tämän harjoituksen teoria: ",
      lt,
      " →"
    ] }) }),
    we !== "legacy" && /* @__PURE__ */ s.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
        Ye && cn(), gt();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ s.jsx("h2", { children: we === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ s.jsx("p", { children: we === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    Ye ? /* @__PURE__ */ s.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ s.jsx("strong", { children: lr(tt.mode) }),
      " · ",
      Xd(tt)
    ] }) : we === "legacy" ? /* @__PURE__ */ s.jsx(Zd, { s: a, change: yn, locked: yr, problem: kr }) : /* @__PURE__ */ s.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ s.jsx(Zd, { s: a, change: yn, locked: yr, problem: kr })
    ] }),
    !Ye && (we === "legacy" || Na(a)) && /* @__PURE__ */ s.jsx(
      Ak,
      {
        mic: A,
        frame: z,
        heard: K,
        accepted: I,
        now: F,
        s: a,
        change: yn,
        devices: ee,
        locked: Ee,
        calibrating: ve,
        calibration: ne,
        onTest: on,
        onStop: pt,
        onCalibrate: _e
      }
    ),
    /* @__PURE__ */ s.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: C, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h2", { id: "session-title", children: lr(tt.mode) }),
        /* @__PURE__ */ s.jsx("span", { "data-testid": "round-status", children: Ye ? `Kysymys ${$e.index}${$e.total ? " / " + $e.total : " · vapaa harjoittelu"} · ${Fa[tt.hints].title}${ys}${$e.phase === "paused" && !ce ? " · tauolla" : ""}` : de === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !Ye && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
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
              /* @__PURE__ */ s.jsx("dd", { children: Vk(Et.ms / Et.count) })
            ] })
          ] }),
          Et.solo === 0 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          gs.length > 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ s.jsx("ul", { children: [...new Set(gs.map((R) => jh(R.item, a.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ s.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ s.jsx("p", { className: "question idle", children: Xd(a) }),
        /* @__PURE__ */ s.jsx("div", { className: "action-row", children: Ee ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Nt, children: "Peru" })
        ] }) : /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: r.loading || !!kr, onClick: () => {
          un();
        }, children: $e?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !$e && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      Ye && dt && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : dt.prompt }),
        /* @__PURE__ */ s.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : ce ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Lk(tt, dt) }),
        $e.hintLevel > 0 && !Dt && /* @__PURE__ */ s.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: tt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        vs && /* @__PURE__ */ s.jsx(bk, { mic: A, frame: z, heard: K, s: tt, now: F }),
        dt.choices === "note" && !dn && /* @__PURE__ */ s.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (tt.accidentals ? Array.from({ length: 12 }, (R, he) => he) : Kk).map((R) => /* @__PURE__ */ s.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Dt && R === dt.midi % 12 ? "right" : "", disabled: !In || H.includes(R), onClick: () => Lt(R, "note"), children: Pe(R, tt.flats) }, R)) }),
        dt.choices === "degree" && !dn && /* @__PURE__ */ s.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (tt.mode === "scale" ? De.scaleNotes(De.SCALES[tt.scale]) : _i[tt.chord].tones).map(([R, he]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Dt && R === dt.interval ? "right" : "", disabled: !In || H.includes(R), onClick: () => Lt(R, "degree"), children: he }, R)) }),
        ks && /* @__PURE__ */ s.jsx(
          ui,
          {
            area: Mn,
            marks: ps,
            disabled: !In || dt.choices !== "position" || tt.input === "mic",
            onAnswer: (R) => Lt(R.midi, "board", R),
            caption: ms.fixed === "shape" ? `${tt.shape}-muodon alue` : ms.fixed === "box" ? `Boksin ${tt.box} alue` : "Otelauta"
          }
        ),
        !Dt && !dn && Dn > 0 && Li.text && /* @__PURE__ */ s.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Li.text }),
        /* @__PURE__ */ s.jsx("p", { className: `feedback ${W}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: ue }),
        te !== null && $e.phase === "active" && /* @__PURE__ */ s.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            $e.confirmWrong(), X(null), le("Kirjattu virheeksi. Etsi sävel uudelleen."), c();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ s.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        q && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: q }),
        /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          $e.phase === "feedback" && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", ref: Ri, onClick: () => {
            Cn();
          }, children: $e.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          $e.phase === "active" && !Dt && !ce && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            Dn === 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => vr(Math.max(1, $e.hintLevel)), children: $e.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Dn === 1 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => vr(2), children: "Näytä vastaus" }),
            Dn > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ie(0), children: "Piilota vihje" })
          ] }),
          dt.sound.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: !In, onClick: () => {
            Ge($e);
          }, children: "Kuuntele uudelleen" }),
          $e.phase === "paused" && !ce ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: Ee, onClick: () => {
            hs();
          }, children: Ee ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Tn, children: "Tauko" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => cn(), children: "Lopeta harjoitus" })
        ] }),
        $e.phase === "feedback" && tt.advance && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ s.jsx(Sh, { store: r, warning: !0 }),
        /* @__PURE__ */ s.jsx("p", { className: "tools-note", "data-testid": "tally", children: Et?.count ? `Vastattu ${Et.count} · itsenäisesti heti oikein ${Et.soloFirst}/${Et.solo}${Et.guided ? ` · vihjeen kanssa ${Et.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !Ye && q && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: q })
    ] }),
    !Ye && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { className: "link-row", children: [
        a.mode === "scale" && /* @__PURE__ */ s.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(De.CHROM[a.root])}&asteikko=${a.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ s.jsx("a", { href: Mp(a), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ s.jsx(zk, { store: r, s: a, locked: yr, changed: () => {
        const R = ls(r.data.settings);
        M.current = R, o(R), c();
      } }),
      /* @__PURE__ */ s.jsxs("details", { className: "privacy", children: [
        /* @__PURE__ */ s.jsx("summary", { children: "Miten tunnistus ja tallennus toimivat?" }),
        /* @__PURE__ */ s.jsx("p", { children: "Mikrofoni käynnistyy vain, kun painat Testaa mikrofoni tai aloitat harjoituksen, jossa vastaat soittamalla. Ääntä ei tallenneta eikä lähetetä palvelimelle. Mikrofoni on auki kierroksen ajan ja sulkeutuu tauolla, kierroksen lopussa, testin lopettamisessa, välilehden piilottamisessa ja sivulta poistuttaessa." }),
        /* @__PURE__ */ s.jsx("p", { children: "Mikrofoni tunnistaa sävelkorkeuden, ei kieltä, nauhaa tai kokonaista sointuotetta. Sävel hyväksytään vastaukseksi, kun sen voimakkuus, selkeys, vire ja vakaus ylittävät asetetut rajat. Uusi vastaus vaatii uuden näppäyksen tai kielten vaimentamisen. Tehtävästä eriävää havaintoa ei kirjata virheeksi ilman omaa vahvistustasi, koska se voi olla ylä-ääni tai toisen kielen resonanssi." }),
        /* @__PURE__ */ s.jsx("p", { children: "Tulokset ja asetukset tallennetaan tämän selaimen tietokantaan (IndexedDB) ja yhteensopivuuskopioksi LocalStorageen. Tietoihin voi kuulua valitun äänitulon selaintunniste. Sivustotietojen tyhjentäminen poistaa molemmat tallenteet. Oppaan lukumerkinnät säilyvät erillisinä. Mikrofoni tarvitsee HTTPS-yhteyden tai paikallisen localhost-osoitteen." }),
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
mp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ s.jsx(Hk, {}));
//# sourceMappingURL=app.js.map
