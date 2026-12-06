function Xm(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var go = { exports: {} }, Jr = {}, jo = { exports: {} }, Oe = {};
var Md;
function Zm() {
  if (Md) return Oe;
  Md = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), a = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), p = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), T = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), j = Symbol.iterator;
  function E(S) {
    return S === null || typeof S != "object" ? null : (S = j && S[j] || S["@@iterator"], typeof S == "function" ? S : null);
  }
  var _ = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, w = {};
  function N(S, y, ie) {
    this.props = S, this.context = y, this.refs = w, this.updater = ie || _;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(S, y) {
    if (typeof S != "object" && typeof S != "function" && S != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, S, y, "setState");
  }, N.prototype.forceUpdate = function(S) {
    this.updater.enqueueForceUpdate(this, S, "forceUpdate");
  };
  function B() {
  }
  B.prototype = N.prototype;
  function M(S, y, ie) {
    this.props = S, this.context = y, this.refs = w, this.updater = ie || _;
  }
  var U = M.prototype = new B();
  U.constructor = M, b(U, N.prototype), U.isPureReactComponent = !0;
  var V = Array.isArray, z = Object.prototype.hasOwnProperty, I = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function F(S, y, ie) {
    var fe, Se = {}, G = null, K = null;
    if (y != null) for (fe in y.ref !== void 0 && (K = y.ref), y.key !== void 0 && (G = "" + y.key), y) z.call(y, fe) && !O.hasOwnProperty(fe) && (Se[fe] = y[fe]);
    var te = arguments.length - 2;
    if (te === 1) Se.children = ie;
    else if (1 < te) {
      for (var X = Array(te), ve = 0; ve < te; ve++) X[ve] = arguments[ve + 2];
      Se.children = X;
    }
    if (S && S.defaultProps) for (fe in te = S.defaultProps, te) Se[fe] === void 0 && (Se[fe] = te[fe]);
    return { $$typeof: r, type: S, key: G, ref: K, props: Se, _owner: I.current };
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
    var G = typeof S;
    (G === "undefined" || G === "boolean") && (S = null);
    var K = !1;
    if (S === null) K = !0;
    else switch (G) {
      case "string":
      case "number":
        K = !0;
        break;
      case "object":
        switch (S.$$typeof) {
          case r:
          case a:
            K = !0;
        }
    }
    if (K) return K = S, Se = Se(K), S = fe === "" ? "." + J(K, 0) : fe, V(Se) ? (ie = "", S != null && (ie = S.replace(Ee, "$&/") + "/"), ce(Se, y, ie, "", function(ve) {
      return ve;
    })) : Se != null && (ee(Se) && (Se = re(Se, ie + (!Se.key || K && K.key === Se.key ? "" : ("" + Se.key).replace(Ee, "$&/") + "/") + S)), y.push(Se)), 1;
    if (K = 0, fe = fe === "" ? "." : fe + ":", V(S)) for (var te = 0; te < S.length; te++) {
      G = S[te];
      var X = fe + J(G, te);
      K += ce(G, y, ie, X, Se);
    }
    else if (X = E(S), typeof X == "function") for (S = X.call(S), te = 0; !(G = S.next()).done; ) G = G.value, X = fe + J(G, te++), K += ce(G, y, ie, X, Se);
    else if (G === "object") throw y = String(S), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(S).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
    return K;
  }
  function H(S, y, ie) {
    if (S == null) return S;
    var fe = [], Se = 0;
    return ce(S, fe, "", "", function(G) {
      return y.call(ie, G, Se++);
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
  return Oe.Children = { map: H, forEach: function(S, y, ie) {
    H(S, function() {
      y.apply(this, arguments);
    }, ie);
  }, count: function(S) {
    var y = 0;
    return H(S, function() {
      y++;
    }), y;
  }, toArray: function(S) {
    return H(S, function(y) {
      return y;
    }) || [];
  }, only: function(S) {
    if (!ee(S)) throw Error("React.Children.only expected to receive a single React element child.");
    return S;
  } }, Oe.Component = N, Oe.Fragment = o, Oe.Profiler = d, Oe.PureComponent = M, Oe.StrictMode = c, Oe.Suspense = g, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oe, Oe.act = q, Oe.cloneElement = function(S, y, ie) {
    if (S == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + S + ".");
    var fe = b({}, S.props), Se = S.key, G = S.ref, K = S._owner;
    if (y != null) {
      if (y.ref !== void 0 && (G = y.ref, K = I.current), y.key !== void 0 && (Se = "" + y.key), S.type && S.type.defaultProps) var te = S.type.defaultProps;
      for (X in y) z.call(y, X) && !O.hasOwnProperty(X) && (fe[X] = y[X] === void 0 && te !== void 0 ? te[X] : y[X]);
    }
    var X = arguments.length - 2;
    if (X === 1) fe.children = ie;
    else if (1 < X) {
      te = Array(X);
      for (var ve = 0; ve < X; ve++) te[ve] = arguments[ve + 2];
      fe.children = te;
    }
    return { $$typeof: r, type: S.type, key: Se, ref: G, props: fe, _owner: K };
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
var _d;
function Zo() {
  return _d || (_d = 1, jo.exports = Zm()), jo.exports;
}
var bd;
function qm() {
  if (bd) return Jr;
  bd = 1;
  var r = Zo(), a = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function p(m, g, T) {
    var v, j = {}, E = null, _ = null;
    T !== void 0 && (E = "" + T), g.key !== void 0 && (E = "" + g.key), g.ref !== void 0 && (_ = g.ref);
    for (v in g) c.call(g, v) && !f.hasOwnProperty(v) && (j[v] = g[v]);
    if (m && m.defaultProps) for (v in g = m.defaultProps, g) j[v] === void 0 && (j[v] = g[v]);
    return { $$typeof: a, type: m, key: E, ref: _, props: j, _owner: d.current };
  }
  return Jr.Fragment = o, Jr.jsx = p, Jr.jsxs = p, Jr;
}
var Ad;
function ep() {
  return Ad || (Ad = 1, go.exports = qm()), go.exports;
}
var s = ep(), A = Zo(), ga = {}, xo = { exports: {} }, Ht = {}, So = { exports: {} }, wo = {};
var Pd;
function tp() {
  return Pd || (Pd = 1, (function(r) {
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
          var fe = 2 * (S + 1) - 1, Se = W[fe], G = fe + 1, K = W[G];
          if (0 > d(Se, q)) G < y && 0 > d(K, Se) ? (W[S] = K, W[G] = q, S = G) : (W[S] = Se, W[fe] = q, S = fe);
          else if (G < y && 0 > d(K, q)) W[S] = K, W[G] = q, S = G;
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
    var g = [], T = [], v = 1, j = null, E = 3, _ = !1, b = !1, w = !1, N = typeof setTimeout == "function" ? setTimeout : null, B = typeof clearTimeout == "function" ? clearTimeout : null, M = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(W) {
      for (var oe = o(T); oe !== null; ) {
        if (oe.callback === null) c(T);
        else if (oe.startTime <= W) c(T), oe.sortIndex = oe.expirationTime, a(g, oe);
        else break;
        oe = o(T);
      }
    }
    function V(W) {
      if (w = !1, U(W), !b) if (o(g) !== null) b = !0, ue(z);
      else {
        var oe = o(T);
        oe !== null && le(V, oe.startTime - W);
      }
    }
    function z(W, oe) {
      b = !1, w && (w = !1, B(F), F = -1), _ = !0;
      var q = E;
      try {
        for (U(oe), j = o(g); j !== null && (!(j.expirationTime > oe) || W && !xe()); ) {
          var S = j.callback;
          if (typeof S == "function") {
            j.callback = null, E = j.priorityLevel;
            var y = S(j.expirationTime <= oe);
            oe = r.unstable_now(), typeof y == "function" ? j.callback = y : j === o(g) && c(g), U(oe);
          } else c(g);
          j = o(g);
        }
        if (j !== null) var ie = !0;
        else {
          var fe = o(T);
          fe !== null && le(V, fe.startTime - oe), ie = !1;
        }
        return ie;
      } finally {
        j = null, E = q, _ = !1;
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
    if (typeof M == "function") J = function() {
      M(Ee);
    };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), H = ce.port2;
      ce.port1.onmessage = Ee, J = function() {
        H.postMessage(null);
      };
    } else J = function() {
      N(Ee, 0);
    };
    function ue(W) {
      O = W, I || (I = !0, J());
    }
    function le(W, oe) {
      F = N(function() {
        W(r.unstable_now());
      }, oe);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(W) {
      W.callback = null;
    }, r.unstable_continueExecution = function() {
      b || _ || (b = !0, ue(z));
    }, r.unstable_forceFrameRate = function(W) {
      0 > W || 125 < W ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : re = 0 < W ? Math.floor(1e3 / W) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(g);
    }, r.unstable_next = function(W) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var oe = 3;
          break;
        default:
          oe = E;
      }
      var q = E;
      E = oe;
      try {
        return W();
      } finally {
        E = q;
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
      var q = E;
      E = W;
      try {
        return oe();
      } finally {
        E = q;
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
      return y = q + y, W = { id: v++, callback: oe, priorityLevel: W, startTime: q, expirationTime: y, sortIndex: -1 }, q > S ? (W.sortIndex = q, a(T, W), o(g) === null && W === o(T) && (w ? (B(F), F = -1) : w = !0, le(V, q - S))) : (W.sortIndex = y, a(g, W), b || _ || (b = !0, ue(z))), W;
    }, r.unstable_shouldYield = xe, r.unstable_wrapCallback = function(W) {
      var oe = E;
      return function() {
        var q = E;
        E = oe;
        try {
          return W.apply(this, arguments);
        } finally {
          E = q;
        }
      };
    };
  })(wo)), wo;
}
var Ld;
function np() {
  return Ld || (Ld = 1, So.exports = tp()), So.exports;
}
var Rd;
function ip() {
  if (Rd) return Ht;
  Rd = 1;
  var r = Zo(), a = np();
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
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, T = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, j = {};
  function E(e) {
    return g.call(j, e) ? !0 : g.call(v, e) ? !1 : T.test(e) ? j[e] = !0 : (v[e] = !0, !1);
  }
  function _(e, t, n, i) {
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
  function b(e, t, n, i) {
    if (t === null || typeof t > "u" || _(e, t, n, i)) return !0;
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
  function w(e, t, n, i, l, u, h) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = i, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = u, this.removeEmptyString = h;
  }
  var N = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    N[e] = new w(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    N[t] = new w(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    N[e] = new w(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    N[e] = new w(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    N[e] = new w(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    N[e] = new w(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    N[e] = new w(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    N[e] = new w(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    N[e] = new w(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var B = /[\-:]([a-z])/g;
  function M(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      B,
      M
    );
    N[t] = new w(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(B, M);
    N[t] = new w(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(B, M);
    N[t] = new w(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    N[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), N.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    N[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function U(e, t, n, i) {
    var l = N.hasOwnProperty(t) ? N[t] : null;
    (l !== null ? l.type !== 0 : i || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, i) && (n = null), i || l === null ? E(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, i = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, i ? e.setAttributeNS(i, t, n) : e.setAttribute(t, n))));
  }
  var V = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), I = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), F = /* @__PURE__ */ Symbol.for("react.strict_mode"), re = /* @__PURE__ */ Symbol.for("react.profiler"), ee = /* @__PURE__ */ Symbol.for("react.provider"), xe = /* @__PURE__ */ Symbol.for("react.context"), Ee = /* @__PURE__ */ Symbol.for("react.forward_ref"), J = /* @__PURE__ */ Symbol.for("react.suspense"), ce = /* @__PURE__ */ Symbol.for("react.suspense_list"), H = /* @__PURE__ */ Symbol.for("react.memo"), ue = /* @__PURE__ */ Symbol.for("react.lazy"), le = /* @__PURE__ */ Symbol.for("react.offscreen"), W = Symbol.iterator;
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
  function G(e) {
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
    if (e = Or(e)) {
      if (typeof un != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Rs(t), un(e.stateNode, e.type, t));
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
  function us(e, t) {
    return e(t);
  }
  function mr() {
  }
  var fi = !1;
  function Pi(e, t, n) {
    if (fi) return e(t, n);
    fi = !0;
    try {
      return us(e, t, n);
    } finally {
      fi = !1, (Nt !== null || Rt !== null) && (mr(), Mn());
    }
  }
  function hi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = Rs(n);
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
  function tt(e, t, n, i, l, u, h, k, x) {
    var $ = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, $);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var dt = !1, Dt = null, dn = !1, zn = null, pr = { onError: function(e) {
    dt = !0, Dt = e;
  } };
  function vr(e, t, n, i, l, u, h, k, x) {
    dt = !1, Dt = null, tt.apply(pr, arguments);
  }
  function cs(e, t, n, i, l, u, h, k, x) {
    if (vr.apply(this, arguments), dt) {
      if (dt) {
        var $ = Dt;
        dt = !1, Dt = null;
      } else throw Error(o(198));
      dn || (dn = !0, zn = $);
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
  function Bn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Li(e) {
    if (_n(e) !== e) throw Error(o(188));
  }
  function ds(e) {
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
  function fs(e) {
    return e = ds(e), e !== null ? hs(e) : null;
  }
  function hs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = hs(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Et = a.unstable_scheduleCallback, ms = a.unstable_cancelCallback, ps = a.unstable_shouldYield, Ia = a.unstable_requestPaint, lt = a.unstable_now, Vn = a.unstable_getCurrentPriorityLevel, jn = a.unstable_ImmediatePriority, R = a.unstable_UserBlockingPriority, me = a.unstable_NormalPriority, Ve = a.unstable_LowPriority, pt = a.unstable_IdlePriority, Qe = null, jt = null;
  function fn(e) {
    if (jt && typeof jt.onCommitFiberRoot == "function") try {
      jt.onCommitFiberRoot(Qe, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var vt = Math.clz32 ? Math.clz32 : ph, hh = Math.log, mh = Math.LN2;
  function ph(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (hh(e) / mh | 0) | 0;
  }
  var vs = 64, ks = 4194304;
  function kr(e) {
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
  function ys(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var i = 0, l = e.suspendedLanes, u = e.pingedLanes, h = n & 268435455;
    if (h !== 0) {
      var k = h & ~l;
      k !== 0 ? i = kr(k) : (u &= h, u !== 0 && (i = kr(u)));
    } else h = n & ~l, h !== 0 ? i = kr(h) : u !== 0 && (i = kr(u));
    if (i === 0) return 0;
    if (t !== 0 && t !== i && (t & l) === 0 && (l = i & -i, u = t & -t, l >= u || l === 16 && (u & 4194240) !== 0)) return t;
    if ((i & 4) !== 0 && (i |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= i; 0 < t; ) n = 31 - vt(t), l = 1 << n, i |= e[n], t &= ~l;
    return i;
  }
  function vh(e, t) {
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
  function kh(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes; 0 < u; ) {
      var h = 31 - vt(u), k = 1 << h, x = l[h];
      x === -1 ? ((k & n) === 0 || (k & i) !== 0) && (l[h] = vh(k, t)) : x <= t && (e.expiredLanes |= k), u &= ~k;
    }
  }
  function Da(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function su() {
    var e = vs;
    return vs <<= 1, (vs & 4194240) === 0 && (vs = 64), e;
  }
  function za(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function yr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - vt(t), e[t] = n;
  }
  function yh(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var i = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - vt(n), u = 1 << l;
      t[l] = 0, i[l] = -1, e[l] = -1, n &= ~u;
    }
  }
  function Ba(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - vt(n), l = 1 << i;
      l & t | e[i] & t && (e[i] |= t), n &= ~l;
    }
  }
  var We = 0;
  function au(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var lu, Va, ou, uu, cu, Ka = !1, gs = [], Kn = null, Un = null, Hn = null, gr = /* @__PURE__ */ new Map(), jr = /* @__PURE__ */ new Map(), Gn = [], gh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function du(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Kn = null;
        break;
      case "dragenter":
      case "dragleave":
        Un = null;
        break;
      case "mouseover":
      case "mouseout":
        Hn = null;
        break;
      case "pointerover":
      case "pointerout":
        gr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        jr.delete(t.pointerId);
    }
  }
  function xr(e, t, n, i, l, u) {
    return e === null || e.nativeEvent !== u ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: i, nativeEvent: u, targetContainers: [l] }, t !== null && (t = Or(t), t !== null && Va(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function jh(e, t, n, i, l) {
    switch (t) {
      case "focusin":
        return Kn = xr(Kn, e, t, n, i, l), !0;
      case "dragenter":
        return Un = xr(Un, e, t, n, i, l), !0;
      case "mouseover":
        return Hn = xr(Hn, e, t, n, i, l), !0;
      case "pointerover":
        var u = l.pointerId;
        return gr.set(u, xr(gr.get(u) || null, e, t, n, i, l)), !0;
      case "gotpointercapture":
        return u = l.pointerId, jr.set(u, xr(jr.get(u) || null, e, t, n, i, l)), !0;
    }
    return !1;
  }
  function fu(e) {
    var t = mi(e.target);
    if (t !== null) {
      var n = _n(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Bn(n), t !== null) {
            e.blockedOn = t, cu(e.priority, function() {
              ou(n);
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
  function js(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ha(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(n.type, n);
        Ge = i, n.target.dispatchEvent(i), Ge = null;
      } else return t = Or(n), t !== null && Va(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function hu(e, t, n) {
    js(e) && n.delete(t);
  }
  function xh() {
    Ka = !1, Kn !== null && js(Kn) && (Kn = null), Un !== null && js(Un) && (Un = null), Hn !== null && js(Hn) && (Hn = null), gr.forEach(hu), jr.forEach(hu);
  }
  function Sr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ka || (Ka = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, xh)));
  }
  function wr(e) {
    function t(l) {
      return Sr(l, e);
    }
    if (0 < gs.length) {
      Sr(gs[0], e);
      for (var n = 1; n < gs.length; n++) {
        var i = gs[n];
        i.blockedOn === e && (i.blockedOn = null);
      }
    }
    for (Kn !== null && Sr(Kn, e), Un !== null && Sr(Un, e), Hn !== null && Sr(Hn, e), gr.forEach(t), jr.forEach(t), n = 0; n < Gn.length; n++) i = Gn[n], i.blockedOn === e && (i.blockedOn = null);
    for (; 0 < Gn.length && (n = Gn[0], n.blockedOn === null); ) fu(n), n.blockedOn === null && Gn.shift();
  }
  var Ri = V.ReactCurrentBatchConfig, xs = !0;
  function Sh(e, t, n, i) {
    var l = We, u = Ri.transition;
    Ri.transition = null;
    try {
      We = 1, Ua(e, t, n, i);
    } finally {
      We = l, Ri.transition = u;
    }
  }
  function wh(e, t, n, i) {
    var l = We, u = Ri.transition;
    Ri.transition = null;
    try {
      We = 4, Ua(e, t, n, i);
    } finally {
      We = l, Ri.transition = u;
    }
  }
  function Ua(e, t, n, i) {
    if (xs) {
      var l = Ha(e, t, n, i);
      if (l === null) ol(e, t, i, Ss, n), du(e, i);
      else if (jh(l, e, t, n, i)) i.stopPropagation();
      else if (du(e, i), t & 4 && -1 < gh.indexOf(e)) {
        for (; l !== null; ) {
          var u = Or(l);
          if (u !== null && lu(u), u = Ha(e, t, n, i), u === null && ol(e, t, i, Ss, n), u === l) break;
          l = u;
        }
        l !== null && i.stopPropagation();
      } else ol(e, t, i, null, n);
    }
  }
  var Ss = null;
  function Ha(e, t, n, i) {
    if (Ss = null, e = at(i), e = mi(e), e !== null) if (t = _n(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Ss = e, null;
  }
  function mu(e) {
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
          case Ve:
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
  var Wn = null, Ga = null, ws = null;
  function pu() {
    if (ws) return ws;
    var e, t = Ga, n = t.length, i, l = "value" in Wn ? Wn.value : Wn.textContent, u = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === l[u - i]; i++) ;
    return ws = l.slice(e, 1 < i ? 1 - i : void 0);
  }
  function Ns(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Es() {
    return !0;
  }
  function vu() {
    return !1;
  }
  function Wt(e) {
    function t(n, i, l, u, h) {
      this._reactName = n, this._targetInst = l, this.type = i, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var k in e) e.hasOwnProperty(k) && (n = e[k], this[k] = n ? n(u) : u[k]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Es : vu, this.isPropagationStopped = vu, this;
    }
    return q(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Es);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Es);
    }, persist: function() {
    }, isPersistent: Es }), t;
  }
  var Oi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Wa = Wt(Oi), Nr = q({}, Oi, { view: 0, detail: 0 }), Nh = Wt(Nr), Qa, Ya, Er, Cs = q({}, Nr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Xa, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Er && (Er && e.type === "mousemove" ? (Qa = e.screenX - Er.screenX, Ya = e.screenY - Er.screenY) : Ya = Qa = 0, Er = e), Qa);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ya;
  } }), ku = Wt(Cs), Eh = q({}, Cs, { dataTransfer: 0 }), Ch = Wt(Eh), Th = q({}, Nr, { relatedTarget: 0 }), Ja = Wt(Th), Mh = q({}, Oi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), _h = Wt(Mh), bh = q({}, Oi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ah = Wt(bh), Ph = q({}, Oi, { data: 0 }), yu = Wt(Ph), Lh = {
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
  }, Rh = {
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
  }, Oh = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function $h(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Oh[e]) ? !!t[e] : !1;
  }
  function Xa() {
    return $h;
  }
  var Fh = q({}, Nr, { key: function(e) {
    if (e.key) {
      var t = Lh[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ns(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Rh[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Xa, charCode: function(e) {
    return e.type === "keypress" ? Ns(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ns(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Ih = Wt(Fh), Dh = q({}, Cs, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), gu = Wt(Dh), zh = q({}, Nr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Xa }), Bh = Wt(zh), Vh = q({}, Oi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Kh = Wt(Vh), Uh = q({}, Cs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Hh = Wt(Uh), Gh = [9, 13, 27, 32], Za = m && "CompositionEvent" in window, Cr = null;
  m && "documentMode" in document && (Cr = document.documentMode);
  var Wh = m && "TextEvent" in window && !Cr, ju = m && (!Za || Cr && 8 < Cr && 11 >= Cr), xu = " ", Su = !1;
  function wu(e, t) {
    switch (e) {
      case "keyup":
        return Gh.indexOf(t.keyCode) !== -1;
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
  function Nu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var $i = !1;
  function Qh(e, t) {
    switch (e) {
      case "compositionend":
        return Nu(t);
      case "keypress":
        return t.which !== 32 ? null : (Su = !0, xu);
      case "textInput":
        return e = t.data, e === xu && Su ? null : e;
      default:
        return null;
    }
  }
  function Yh(e, t) {
    if ($i) return e === "compositionend" || !Za && wu(e, t) ? (e = pu(), ws = Ga = Wn = null, $i = !1, e) : null;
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
        return ju && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Jh = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Eu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Jh[e.type] : t === "textarea";
  }
  function Cu(e, t, n, i) {
    cn(i), t = As(t, "onChange"), 0 < t.length && (n = new Wa("onChange", "change", null, n, i), e.push({ event: n, listeners: t }));
  }
  var Tr = null, Mr = null;
  function Xh(e) {
    Uu(e, 0);
  }
  function Ts(e) {
    var t = Bi(e);
    if (ne(t)) return e;
  }
  function Zh(e, t) {
    if (e === "change") return t;
  }
  var Tu = !1;
  if (m) {
    var qa;
    if (m) {
      var el = "oninput" in document;
      if (!el) {
        var Mu = document.createElement("div");
        Mu.setAttribute("oninput", "return;"), el = typeof Mu.oninput == "function";
      }
      qa = el;
    } else qa = !1;
    Tu = qa && (!document.documentMode || 9 < document.documentMode);
  }
  function _u() {
    Tr && (Tr.detachEvent("onpropertychange", bu), Mr = Tr = null);
  }
  function bu(e) {
    if (e.propertyName === "value" && Ts(Mr)) {
      var t = [];
      Cu(t, Mr, e, at(e)), Pi(Xh, t);
    }
  }
  function qh(e, t, n) {
    e === "focusin" ? (_u(), Tr = t, Mr = n, Tr.attachEvent("onpropertychange", bu)) : e === "focusout" && _u();
  }
  function em(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ts(Mr);
  }
  function tm(e, t) {
    if (e === "click") return Ts(t);
  }
  function nm(e, t) {
    if (e === "input" || e === "change") return Ts(t);
  }
  function im(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : im;
  function _r(e, t) {
    if (hn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var l = n[i];
      if (!g.call(t, l) || !hn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Au(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Pu(e, t) {
    var n = Au(e);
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
      n = Au(n);
    }
  }
  function Lu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ru() {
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
  function tl(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function rm(e) {
    var t = Ru(), n = e.focusedElem, i = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Lu(n.ownerDocument.documentElement, n)) {
      if (i !== null && tl(n)) {
        if (t = i.start, e = i.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, u = Math.min(i.start, l);
          i = i.end === void 0 ? u : Math.min(i.end, l), !e.extend && u > i && (l = i, i = u, u = l), l = Pu(n, u);
          var h = Pu(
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
  var sm = m && "documentMode" in document && 11 >= document.documentMode, Fi = null, nl = null, br = null, il = !1;
  function Ou(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    il || Fi == null || Fi !== ae(i) || (i = Fi, "selectionStart" in i && tl(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = { anchorNode: i.anchorNode, anchorOffset: i.anchorOffset, focusNode: i.focusNode, focusOffset: i.focusOffset }), br && _r(br, i) || (br = i, i = As(nl, "onSelect"), 0 < i.length && (t = new Wa("onSelect", "select", null, t, n), e.push({ event: t, listeners: i }), t.target = Fi)));
  }
  function Ms(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ii = { animationend: Ms("Animation", "AnimationEnd"), animationiteration: Ms("Animation", "AnimationIteration"), animationstart: Ms("Animation", "AnimationStart"), transitionend: Ms("Transition", "TransitionEnd") }, rl = {}, $u = {};
  m && ($u = document.createElement("div").style, "AnimationEvent" in window || (delete Ii.animationend.animation, delete Ii.animationiteration.animation, delete Ii.animationstart.animation), "TransitionEvent" in window || delete Ii.transitionend.transition);
  function _s(e) {
    if (rl[e]) return rl[e];
    if (!Ii[e]) return e;
    var t = Ii[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in $u) return rl[e] = t[n];
    return e;
  }
  var Fu = _s("animationend"), Iu = _s("animationiteration"), Du = _s("animationstart"), zu = _s("transitionend"), Bu = /* @__PURE__ */ new Map(), Vu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Qn(e, t) {
    Bu.set(e, t), f(t, [e]);
  }
  for (var sl = 0; sl < Vu.length; sl++) {
    var al = Vu[sl], am = al.toLowerCase(), lm = al[0].toUpperCase() + al.slice(1);
    Qn(am, "on" + lm);
  }
  Qn(Fu, "onAnimationEnd"), Qn(Iu, "onAnimationIteration"), Qn(Du, "onAnimationStart"), Qn("dblclick", "onDoubleClick"), Qn("focusin", "onFocus"), Qn("focusout", "onBlur"), Qn(zu, "onTransitionEnd"), p("onMouseEnter", ["mouseout", "mouseover"]), p("onMouseLeave", ["mouseout", "mouseover"]), p("onPointerEnter", ["pointerout", "pointerover"]), p("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ar = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), om = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ar));
  function Ku(e, t, n) {
    var i = e.type || "unknown-event";
    e.currentTarget = n, cs(i, t, void 0, e), e.currentTarget = null;
  }
  function Uu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], l = i.event;
      i = i.listeners;
      e: {
        var u = void 0;
        if (t) for (var h = i.length - 1; 0 <= h; h--) {
          var k = i[h], x = k.instance, $ = k.currentTarget;
          if (k = k.listener, x !== u && l.isPropagationStopped()) break e;
          Ku(l, k, $), u = x;
        }
        else for (h = 0; h < i.length; h++) {
          if (k = i[h], x = k.instance, $ = k.currentTarget, k = k.listener, x !== u && l.isPropagationStopped()) break e;
          Ku(l, k, $), u = x;
        }
      }
    }
    if (dn) throw e = zn, dn = !1, zn = null, e;
  }
  function nt(e, t) {
    var n = t[ml];
    n === void 0 && (n = t[ml] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (Hu(t, e, 2, !1), n.add(i));
  }
  function ll(e, t, n) {
    var i = 0;
    t && (i |= 4), Hu(n, e, i, t);
  }
  var bs = "_reactListening" + Math.random().toString(36).slice(2);
  function Pr(e) {
    if (!e[bs]) {
      e[bs] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (om.has(n) || ll(n, !1, e), ll(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[bs] || (t[bs] = !0, ll("selectionchange", !1, t));
    }
  }
  function Hu(e, t, n, i) {
    switch (mu(t)) {
      case 1:
        var l = Sh;
        break;
      case 4:
        l = wh;
        break;
      default:
        l = Ua;
    }
    n = l.bind(null, t, n, e), l = void 0, !$e || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), i ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function ol(e, t, n, i, l) {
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
    Pi(function() {
      var $ = u, Y = at(n), Z = [];
      e: {
        var Q = Bu.get(e);
        if (Q !== void 0) {
          var he = Wa, ke = e;
          switch (e) {
            case "keypress":
              if (Ns(n) === 0) break e;
            case "keydown":
            case "keyup":
              he = Ih;
              break;
            case "focusin":
              ke = "focus", he = Ja;
              break;
            case "focusout":
              ke = "blur", he = Ja;
              break;
            case "beforeblur":
            case "afterblur":
              he = Ja;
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
              he = ku;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              he = Ch;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              he = Bh;
              break;
            case Fu:
            case Iu:
            case Du:
              he = _h;
              break;
            case zu:
              he = Kh;
              break;
            case "scroll":
              he = Nh;
              break;
            case "wheel":
              he = Hh;
              break;
            case "copy":
            case "cut":
            case "paste":
              he = Ah;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              he = gu;
          }
          var ge = (t & 4) !== 0, ft = !ge && e === "scroll", P = ge ? Q !== null ? Q + "Capture" : null : Q;
          ge = [];
          for (var C = $, L; C !== null; ) {
            L = C;
            var se = L.stateNode;
            if (L.tag === 5 && se !== null && (L = se, P !== null && (se = hi(C, P), se != null && ge.push(Lr(C, se, L)))), ft) break;
            C = C.return;
          }
          0 < ge.length && (Q = new he(Q, ke, null, n, Y), Z.push({ event: Q, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (Q = e === "mouseover" || e === "pointerover", he = e === "mouseout" || e === "pointerout", Q && n !== Ge && (ke = n.relatedTarget || n.fromElement) && (mi(ke) || ke[bn])) break e;
          if ((he || Q) && (Q = Y.window === Y ? Y : (Q = Y.ownerDocument) ? Q.defaultView || Q.parentWindow : window, he ? (ke = n.relatedTarget || n.toElement, he = $, ke = ke ? mi(ke) : null, ke !== null && (ft = _n(ke), ke !== ft || ke.tag !== 5 && ke.tag !== 6) && (ke = null)) : (he = null, ke = $), he !== ke)) {
            if (ge = ku, se = "onMouseLeave", P = "onMouseEnter", C = "mouse", (e === "pointerout" || e === "pointerover") && (ge = gu, se = "onPointerLeave", P = "onPointerEnter", C = "pointer"), ft = he == null ? Q : Bi(he), L = ke == null ? Q : Bi(ke), Q = new ge(se, C + "leave", he, n, Y), Q.target = ft, Q.relatedTarget = L, se = null, mi(Y) === $ && (ge = new ge(P, C + "enter", ke, n, Y), ge.target = L, ge.relatedTarget = ft, se = ge), ft = se, he && ke) t: {
              for (ge = he, P = ke, C = 0, L = ge; L; L = Di(L)) C++;
              for (L = 0, se = P; se; se = Di(se)) L++;
              for (; 0 < C - L; ) ge = Di(ge), C--;
              for (; 0 < L - C; ) P = Di(P), L--;
              for (; C--; ) {
                if (ge === P || P !== null && ge === P.alternate) break t;
                ge = Di(ge), P = Di(P);
              }
              ge = null;
            }
            else ge = null;
            he !== null && Gu(Z, Q, he, ge, !1), ke !== null && ft !== null && Gu(Z, ft, ke, ge, !0);
          }
        }
        e: {
          if (Q = $ ? Bi($) : window, he = Q.nodeName && Q.nodeName.toLowerCase(), he === "select" || he === "input" && Q.type === "file") var je = Zh;
          else if (Eu(Q)) if (Tu) je = nm;
          else {
            je = em;
            var Te = qh;
          }
          else (he = Q.nodeName) && he.toLowerCase() === "input" && (Q.type === "checkbox" || Q.type === "radio") && (je = tm);
          if (je && (je = je(e, $))) {
            Cu(Z, je, n, Y);
            break e;
          }
          Te && Te(e, Q, $), e === "focusout" && (Te = Q._wrapperState) && Te.controlled && Q.type === "number" && He(Q, "number", Q.value);
        }
        switch (Te = $ ? Bi($) : window, e) {
          case "focusin":
            (Eu(Te) || Te.contentEditable === "true") && (Fi = Te, nl = $, br = null);
            break;
          case "focusout":
            br = nl = Fi = null;
            break;
          case "mousedown":
            il = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            il = !1, Ou(Z, n, Y);
            break;
          case "selectionchange":
            if (sm) break;
          case "keydown":
          case "keyup":
            Ou(Z, n, Y);
        }
        var Me;
        if (Za) e: {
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
        else $i ? wu(e, n) && (Ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (ju && n.locale !== "ko" && ($i || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && $i && (Me = pu()) : (Wn = Y, Ga = "value" in Wn ? Wn.value : Wn.textContent, $i = !0)), Te = As($, Ae), 0 < Te.length && (Ae = new yu(Ae, e, null, n, Y), Z.push({ event: Ae, listeners: Te }), Me ? Ae.data = Me : (Me = Nu(n), Me !== null && (Ae.data = Me)))), (Me = Wh ? Qh(e, n) : Yh(e, n)) && ($ = As($, "onBeforeInput"), 0 < $.length && (Y = new yu("onBeforeInput", "beforeinput", null, n, Y), Z.push({ event: Y, listeners: $ }), Y.data = Me));
      }
      Uu(Z, t);
    });
  }
  function Lr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function As(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var l = e, u = l.stateNode;
      l.tag === 5 && u !== null && (l = u, u = hi(e, n), u != null && i.unshift(Lr(e, u, l)), u = hi(e, t), u != null && i.push(Lr(e, u, l))), e = e.return;
    }
    return i;
  }
  function Di(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Gu(e, t, n, i, l) {
    for (var u = t._reactName, h = []; n !== null && n !== i; ) {
      var k = n, x = k.alternate, $ = k.stateNode;
      if (x !== null && x === i) break;
      k.tag === 5 && $ !== null && (k = $, l ? (x = hi(n, u), x != null && h.unshift(Lr(n, x, k))) : l || (x = hi(n, u), x != null && h.push(Lr(n, x, k)))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var um = /\r\n?/g, cm = /\u0000|\uFFFD/g;
  function Wu(e) {
    return (typeof e == "string" ? e : "" + e).replace(um, `
`).replace(cm, "");
  }
  function Ps(e, t, n) {
    if (t = Wu(t), Wu(e) !== t && n) throw Error(o(425));
  }
  function Ls() {
  }
  var ul = null, cl = null;
  function dl(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var fl = typeof setTimeout == "function" ? setTimeout : void 0, dm = typeof clearTimeout == "function" ? clearTimeout : void 0, Qu = typeof Promise == "function" ? Promise : void 0, fm = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qu < "u" ? function(e) {
    return Qu.resolve(null).then(e).catch(hm);
  } : fl;
  function hm(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function hl(e, t) {
    var n = t, i = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (i === 0) {
          e.removeChild(l), wr(t);
          return;
        }
        i--;
      } else n !== "$" && n !== "$?" && n !== "$!" || i++;
      n = l;
    } while (n);
    wr(t);
  }
  function Yn(e) {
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
  function Yu(e) {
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
  var zi = Math.random().toString(36).slice(2), xn = "__reactFiber$" + zi, Rr = "__reactProps$" + zi, bn = "__reactContainer$" + zi, ml = "__reactEvents$" + zi, mm = "__reactListeners$" + zi, pm = "__reactHandles$" + zi;
  function mi(e) {
    var t = e[xn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bn] || n[xn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Yu(e); e !== null; ) {
          if (n = e[xn]) return n;
          e = Yu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Or(e) {
    return e = e[xn] || e[bn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Bi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Rs(e) {
    return e[Rr] || null;
  }
  var pl = [], Vi = -1;
  function Jn(e) {
    return { current: e };
  }
  function it(e) {
    0 > Vi || (e.current = pl[Vi], pl[Vi] = null, Vi--);
  }
  function qe(e, t) {
    Vi++, pl[Vi] = e.current, e.current = t;
  }
  var Xn = {}, _t = Jn(Xn), zt = Jn(!1), pi = Xn;
  function Ki(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Xn;
    var i = e.stateNode;
    if (i && i.__reactInternalMemoizedUnmaskedChildContext === t) return i.__reactInternalMemoizedMaskedChildContext;
    var l = {}, u;
    for (u in n) l[u] = t[u];
    return i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Bt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Os() {
    it(zt), it(_t);
  }
  function Ju(e, t, n) {
    if (_t.current !== Xn) throw Error(o(168));
    qe(_t, t), qe(zt, n);
  }
  function Xu(e, t, n) {
    var i = e.stateNode;
    if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
    i = i.getChildContext();
    for (var l in i) if (!(l in t)) throw Error(o(108, K(e) || "Unknown", l));
    return q({}, n, i);
  }
  function $s(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Xn, pi = _t.current, qe(_t, e), qe(zt, zt.current), !0;
  }
  function Zu(e, t, n) {
    var i = e.stateNode;
    if (!i) throw Error(o(169));
    n ? (e = Xu(e, t, pi), i.__reactInternalMemoizedMergedChildContext = e, it(zt), it(_t), qe(_t, e)) : it(zt), qe(zt, n);
  }
  var An = null, Fs = !1, vl = !1;
  function qu(e) {
    An === null ? An = [e] : An.push(e);
  }
  function vm(e) {
    Fs = !0, qu(e);
  }
  function Zn() {
    if (!vl && An !== null) {
      vl = !0;
      var e = 0, t = We;
      try {
        var n = An;
        for (We = 1; e < n.length; e++) {
          var i = n[e];
          do
            i = i(!0);
          while (i !== null);
        }
        An = null, Fs = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), Et(jn, Zn), l;
      } finally {
        We = t, vl = !1;
      }
    }
    return null;
  }
  var Ui = [], Hi = 0, Is = null, Ds = 0, en = [], tn = 0, vi = null, Pn = 1, Ln = "";
  function ki(e, t) {
    Ui[Hi++] = Ds, Ui[Hi++] = Is, Is = e, Ds = t;
  }
  function ec(e, t, n) {
    en[tn++] = Pn, en[tn++] = Ln, en[tn++] = vi, vi = e;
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
  function kl(e) {
    e.return !== null && (ki(e, 1), ec(e, 1, 0));
  }
  function yl(e) {
    for (; e === Is; ) Is = Ui[--Hi], Ui[Hi] = null, Ds = Ui[--Hi], Ui[Hi] = null;
    for (; e === vi; ) vi = en[--tn], en[tn] = null, Ln = en[--tn], en[tn] = null, Pn = en[--tn], en[tn] = null;
  }
  var Qt = null, Yt = null, rt = !1, mn = null;
  function tc(e, t) {
    var n = an(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function nc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = Yn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Qt = e, Yt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = vi !== null ? { id: Pn, overflow: Ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = an(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Qt = e, Yt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function gl(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function jl(e) {
    if (rt) {
      var t = Yt;
      if (t) {
        var n = t;
        if (!nc(e, t)) {
          if (gl(e)) throw Error(o(418));
          t = Yn(n.nextSibling);
          var i = Qt;
          t && nc(e, t) ? tc(i, n) : (e.flags = e.flags & -4097 | 2, rt = !1, Qt = e);
        }
      } else {
        if (gl(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, rt = !1, Qt = e;
      }
    }
  }
  function ic(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Qt = e;
  }
  function zs(e) {
    if (e !== Qt) return !1;
    if (!rt) return ic(e), rt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !dl(e.type, e.memoizedProps)), t && (t = Yt)) {
      if (gl(e)) throw rc(), Error(o(418));
      for (; t; ) tc(e, t), t = Yn(t.nextSibling);
    }
    if (ic(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                Yt = Yn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        Yt = null;
      }
    } else Yt = Qt ? Yn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function rc() {
    for (var e = Yt; e; ) e = Yn(e.nextSibling);
  }
  function Gi() {
    Yt = Qt = null, rt = !1;
  }
  function xl(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  var km = V.ReactCurrentBatchConfig;
  function $r(e, t, n) {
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
  function Bs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function sc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function ac(e) {
    function t(P, C) {
      if (e) {
        var L = P.deletions;
        L === null ? (P.deletions = [C], P.flags |= 16) : L.push(C);
      }
    }
    function n(P, C) {
      if (!e) return null;
      for (; C !== null; ) t(P, C), C = C.sibling;
      return null;
    }
    function i(P, C) {
      for (P = /* @__PURE__ */ new Map(); C !== null; ) C.key !== null ? P.set(C.key, C) : P.set(C.index, C), C = C.sibling;
      return P;
    }
    function l(P, C) {
      return P = ai(P, C), P.index = 0, P.sibling = null, P;
    }
    function u(P, C, L) {
      return P.index = L, e ? (L = P.alternate, L !== null ? (L = L.index, L < C ? (P.flags |= 2, C) : L) : (P.flags |= 2, C)) : (P.flags |= 1048576, C);
    }
    function h(P) {
      return e && P.alternate === null && (P.flags |= 2), P;
    }
    function k(P, C, L, se) {
      return C === null || C.tag !== 6 ? (C = ho(L, P.mode, se), C.return = P, C) : (C = l(C, L), C.return = P, C);
    }
    function x(P, C, L, se) {
      var je = L.type;
      return je === O ? Y(P, C, L.props.children, se, L.key) : C !== null && (C.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && sc(je) === C.type) ? (se = l(C, L.props), se.ref = $r(P, C, L), se.return = P, se) : (se = da(L.type, L.key, L.props, null, P.mode, se), se.ref = $r(P, C, L), se.return = P, se);
    }
    function $(P, C, L, se) {
      return C === null || C.tag !== 4 || C.stateNode.containerInfo !== L.containerInfo || C.stateNode.implementation !== L.implementation ? (C = mo(L, P.mode, se), C.return = P, C) : (C = l(C, L.children || []), C.return = P, C);
    }
    function Y(P, C, L, se, je) {
      return C === null || C.tag !== 7 ? (C = Ei(L, P.mode, se, je), C.return = P, C) : (C = l(C, L), C.return = P, C);
    }
    function Z(P, C, L) {
      if (typeof C == "string" && C !== "" || typeof C == "number") return C = ho("" + C, P.mode, L), C.return = P, C;
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case z:
            return L = da(C.type, C.key, C.props, null, P.mode, L), L.ref = $r(P, null, C), L.return = P, L;
          case I:
            return C = mo(C, P.mode, L), C.return = P, C;
          case ue:
            var se = C._init;
            return Z(P, se(C._payload), L);
        }
        if (et(C) || oe(C)) return C = Ei(C, P.mode, L, null), C.return = P, C;
        Bs(P, C);
      }
      return null;
    }
    function Q(P, C, L, se) {
      var je = C !== null ? C.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number") return je !== null ? null : k(P, C, "" + L, se);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case z:
            return L.key === je ? x(P, C, L, se) : null;
          case I:
            return L.key === je ? $(P, C, L, se) : null;
          case ue:
            return je = L._init, Q(
              P,
              C,
              je(L._payload),
              se
            );
        }
        if (et(L) || oe(L)) return je !== null ? null : Y(P, C, L, se, null);
        Bs(P, L);
      }
      return null;
    }
    function he(P, C, L, se, je) {
      if (typeof se == "string" && se !== "" || typeof se == "number") return P = P.get(L) || null, k(C, P, "" + se, je);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case z:
            return P = P.get(se.key === null ? L : se.key) || null, x(C, P, se, je);
          case I:
            return P = P.get(se.key === null ? L : se.key) || null, $(C, P, se, je);
          case ue:
            var Te = se._init;
            return he(P, C, L, Te(se._payload), je);
        }
        if (et(se) || oe(se)) return P = P.get(L) || null, Y(C, P, se, je, null);
        Bs(C, se);
      }
      return null;
    }
    function ke(P, C, L, se) {
      for (var je = null, Te = null, Me = C, Ae = C = 0, wt = null; Me !== null && Ae < L.length; Ae++) {
        Me.index > Ae ? (wt = Me, Me = null) : wt = Me.sibling;
        var Ke = Q(P, Me, L[Ae], se);
        if (Ke === null) {
          Me === null && (Me = wt);
          break;
        }
        e && Me && Ke.alternate === null && t(P, Me), C = u(Ke, C, Ae), Te === null ? je = Ke : Te.sibling = Ke, Te = Ke, Me = wt;
      }
      if (Ae === L.length) return n(P, Me), rt && ki(P, Ae), je;
      if (Me === null) {
        for (; Ae < L.length; Ae++) Me = Z(P, L[Ae], se), Me !== null && (C = u(Me, C, Ae), Te === null ? je = Me : Te.sibling = Me, Te = Me);
        return rt && ki(P, Ae), je;
      }
      for (Me = i(P, Me); Ae < L.length; Ae++) wt = he(Me, P, Ae, L[Ae], se), wt !== null && (e && wt.alternate !== null && Me.delete(wt.key === null ? Ae : wt.key), C = u(wt, C, Ae), Te === null ? je = wt : Te.sibling = wt, Te = wt);
      return e && Me.forEach(function(li) {
        return t(P, li);
      }), rt && ki(P, Ae), je;
    }
    function ge(P, C, L, se) {
      var je = oe(L);
      if (typeof je != "function") throw Error(o(150));
      if (L = je.call(L), L == null) throw Error(o(151));
      for (var Te = je = null, Me = C, Ae = C = 0, wt = null, Ke = L.next(); Me !== null && !Ke.done; Ae++, Ke = L.next()) {
        Me.index > Ae ? (wt = Me, Me = null) : wt = Me.sibling;
        var li = Q(P, Me, Ke.value, se);
        if (li === null) {
          Me === null && (Me = wt);
          break;
        }
        e && Me && li.alternate === null && t(P, Me), C = u(li, C, Ae), Te === null ? je = li : Te.sibling = li, Te = li, Me = wt;
      }
      if (Ke.done) return n(
        P,
        Me
      ), rt && ki(P, Ae), je;
      if (Me === null) {
        for (; !Ke.done; Ae++, Ke = L.next()) Ke = Z(P, Ke.value, se), Ke !== null && (C = u(Ke, C, Ae), Te === null ? je = Ke : Te.sibling = Ke, Te = Ke);
        return rt && ki(P, Ae), je;
      }
      for (Me = i(P, Me); !Ke.done; Ae++, Ke = L.next()) Ke = he(Me, P, Ae, Ke.value, se), Ke !== null && (e && Ke.alternate !== null && Me.delete(Ke.key === null ? Ae : Ke.key), C = u(Ke, C, Ae), Te === null ? je = Ke : Te.sibling = Ke, Te = Ke);
      return e && Me.forEach(function(Jm) {
        return t(P, Jm);
      }), rt && ki(P, Ae), je;
    }
    function ft(P, C, L, se) {
      if (typeof L == "object" && L !== null && L.type === O && L.key === null && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case z:
            e: {
              for (var je = L.key, Te = C; Te !== null; ) {
                if (Te.key === je) {
                  if (je = L.type, je === O) {
                    if (Te.tag === 7) {
                      n(P, Te.sibling), C = l(Te, L.props.children), C.return = P, P = C;
                      break e;
                    }
                  } else if (Te.elementType === je || typeof je == "object" && je !== null && je.$$typeof === ue && sc(je) === Te.type) {
                    n(P, Te.sibling), C = l(Te, L.props), C.ref = $r(P, Te, L), C.return = P, P = C;
                    break e;
                  }
                  n(P, Te);
                  break;
                } else t(P, Te);
                Te = Te.sibling;
              }
              L.type === O ? (C = Ei(L.props.children, P.mode, se, L.key), C.return = P, P = C) : (se = da(L.type, L.key, L.props, null, P.mode, se), se.ref = $r(P, C, L), se.return = P, P = se);
            }
            return h(P);
          case I:
            e: {
              for (Te = L.key; C !== null; ) {
                if (C.key === Te) if (C.tag === 4 && C.stateNode.containerInfo === L.containerInfo && C.stateNode.implementation === L.implementation) {
                  n(P, C.sibling), C = l(C, L.children || []), C.return = P, P = C;
                  break e;
                } else {
                  n(P, C);
                  break;
                }
                else t(P, C);
                C = C.sibling;
              }
              C = mo(L, P.mode, se), C.return = P, P = C;
            }
            return h(P);
          case ue:
            return Te = L._init, ft(P, C, Te(L._payload), se);
        }
        if (et(L)) return ke(P, C, L, se);
        if (oe(L)) return ge(P, C, L, se);
        Bs(P, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" ? (L = "" + L, C !== null && C.tag === 6 ? (n(P, C.sibling), C = l(C, L), C.return = P, P = C) : (n(P, C), C = ho(L, P.mode, se), C.return = P, P = C), h(P)) : n(P, C);
    }
    return ft;
  }
  var Wi = ac(!0), lc = ac(!1), Vs = Jn(null), Ks = null, Qi = null, Sl = null;
  function wl() {
    Sl = Qi = Ks = null;
  }
  function Nl(e) {
    var t = Vs.current;
    it(Vs), e._currentValue = t;
  }
  function El(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Yi(e, t) {
    Ks = e, Sl = Qi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Vt = !0), e.firstContext = null);
  }
  function nn(e) {
    var t = e._currentValue;
    if (Sl !== e) if (e = { context: e, memoizedValue: t, next: null }, Qi === null) {
      if (Ks === null) throw Error(o(308));
      Qi = e, Ks.dependencies = { lanes: 0, firstContext: e };
    } else Qi = Qi.next = e;
    return t;
  }
  var yi = null;
  function Cl(e) {
    yi === null ? yi = [e] : yi.push(e);
  }
  function oc(e, t, n, i) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Cl(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, i);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var qn = !1;
  function Tl(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function uc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ei(e, t, n) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (ze & 2) !== 0) {
      var l = i.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), i.pending = t, Rn(e, n);
    }
    return l = i.interleaved, l === null ? (t.next = t, Cl(i)) : (t.next = l.next, l.next = t), i.interleaved = t, Rn(e, n);
  }
  function Us(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ba(e, n);
    }
  }
  function cc(e, t) {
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
  function Hs(e, t, n, i) {
    var l = e.updateQueue;
    qn = !1;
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
                qn = !0;
            }
          }
          k.callback !== null && k.lane !== 0 && (e.flags |= 64, Q = l.effects, Q === null ? l.effects = [k] : Q.push(k));
        } else he = { eventTime: he, lane: Q, tag: k.tag, payload: k.payload, callback: k.callback, next: null }, Y === null ? ($ = Y = he, x = Z) : Y = Y.next = he, h |= Q;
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
  function dc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var i = e[t], l = i.callback;
      if (l !== null) {
        if (i.callback = null, i = n, typeof l != "function") throw Error(o(191, l));
        l.call(i);
      }
    }
  }
  var Fr = {}, Sn = Jn(Fr), Ir = Jn(Fr), Dr = Jn(Fr);
  function gi(e) {
    if (e === Fr) throw Error(o(174));
    return e;
  }
  function Ml(e, t) {
    switch (qe(Dr, t), qe(Ir, e), qe(Sn, Fr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Zt(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Zt(t, e);
    }
    it(Sn), qe(Sn, t);
  }
  function Ji() {
    it(Sn), it(Ir), it(Dr);
  }
  function fc(e) {
    gi(Dr.current);
    var t = gi(Sn.current), n = Zt(t, e.type);
    t !== n && (qe(Ir, e), qe(Sn, n));
  }
  function _l(e) {
    Ir.current === e && (it(Sn), it(Ir));
  }
  var ot = Jn(0);
  function Gs(e) {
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
  var bl = [];
  function Al() {
    for (var e = 0; e < bl.length; e++) bl[e]._workInProgressVersionPrimary = null;
    bl.length = 0;
  }
  var Ws = V.ReactCurrentDispatcher, Pl = V.ReactCurrentBatchConfig, ji = 0, ut = null, kt = null, xt = null, Qs = !1, zr = !1, Br = 0, ym = 0;
  function bt() {
    throw Error(o(321));
  }
  function Ll(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!hn(e[n], t[n])) return !1;
    return !0;
  }
  function Rl(e, t, n, i, l, u) {
    if (ji = u, ut = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Ws.current = e === null || e.memoizedState === null ? Sm : wm, e = n(i, l), zr) {
      u = 0;
      do {
        if (zr = !1, Br = 0, 25 <= u) throw Error(o(301));
        u += 1, xt = kt = null, t.updateQueue = null, Ws.current = Nm, e = n(i, l);
      } while (zr);
    }
    if (Ws.current = Xs, t = kt !== null && kt.next !== null, ji = 0, xt = kt = ut = null, Qs = !1, t) throw Error(o(300));
    return e;
  }
  function Ol() {
    var e = Br !== 0;
    return Br = 0, e;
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
  function Vr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function $l(e) {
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
      x === null ? h = i : x.next = k, hn(i, t.memoizedState) || (Vt = !0), t.memoizedState = i, t.baseState = h, t.baseQueue = x, n.lastRenderedState = i;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        u = l.lane, ut.lanes |= u, xi |= u, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Fl(e) {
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
      hn(u, t.memoizedState) || (Vt = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), n.lastRenderedState = u;
    }
    return [u, i];
  }
  function hc() {
  }
  function mc(e, t) {
    var n = ut, i = rn(), l = t(), u = !hn(i.memoizedState, l);
    if (u && (i.memoizedState = l, Vt = !0), i = i.queue, Il(kc.bind(null, n, i, e), [e]), i.getSnapshot !== t || u || xt !== null && xt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Kr(9, vc.bind(null, n, i, l, t), void 0, null), St === null) throw Error(o(349));
      (ji & 30) !== 0 || pc(n, t, l);
    }
    return l;
  }
  function pc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function vc(e, t, n, i) {
    t.value = n, t.getSnapshot = i, yc(t) && gc(e);
  }
  function kc(e, t, n) {
    return n(function() {
      yc(t) && gc(e);
    });
  }
  function yc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !hn(e, n);
    } catch {
      return !0;
    }
  }
  function gc(e) {
    var t = Rn(e, 1);
    t !== null && yn(t, e, 1, -1);
  }
  function jc(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vr, lastRenderedState: e }, t.queue = e, e = e.dispatch = xm.bind(null, ut, e), [t.memoizedState, e];
  }
  function Kr(e, t, n, i) {
    return e = { tag: e, create: t, destroy: n, deps: i, next: null }, t = ut.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ut.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e)), e;
  }
  function xc() {
    return rn().memoizedState;
  }
  function Ys(e, t, n, i) {
    var l = wn();
    ut.flags |= e, l.memoizedState = Kr(1 | t, n, void 0, i === void 0 ? null : i);
  }
  function Js(e, t, n, i) {
    var l = rn();
    i = i === void 0 ? null : i;
    var u = void 0;
    if (kt !== null) {
      var h = kt.memoizedState;
      if (u = h.destroy, i !== null && Ll(i, h.deps)) {
        l.memoizedState = Kr(t, n, u, i);
        return;
      }
    }
    ut.flags |= e, l.memoizedState = Kr(1 | t, n, u, i);
  }
  function Sc(e, t) {
    return Ys(8390656, 8, e, t);
  }
  function Il(e, t) {
    return Js(2048, 8, e, t);
  }
  function wc(e, t) {
    return Js(4, 2, e, t);
  }
  function Nc(e, t) {
    return Js(4, 4, e, t);
  }
  function Ec(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Cc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Js(4, 4, Ec.bind(null, t, e), n);
  }
  function Dl() {
  }
  function Tc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Ll(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function Mc(e, t) {
    var n = rn();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return i !== null && t !== null && Ll(t, i[1]) ? i[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function _c(e, t, n) {
    return (ji & 21) === 0 ? (e.baseState && (e.baseState = !1, Vt = !0), e.memoizedState = n) : (hn(n, t) || (n = su(), ut.lanes |= n, xi |= n, e.baseState = !0), t);
  }
  function gm(e, t) {
    var n = We;
    We = n !== 0 && 4 > n ? n : 4, e(!0);
    var i = Pl.transition;
    Pl.transition = {};
    try {
      e(!1), t();
    } finally {
      We = n, Pl.transition = i;
    }
  }
  function bc() {
    return rn().memoizedState;
  }
  function jm(e, t, n) {
    var i = ri(e);
    if (n = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null }, Ac(e)) Pc(t, n);
    else if (n = oc(e, t, n, i), n !== null) {
      var l = $t();
      yn(n, e, i, l), Lc(n, t, i);
    }
  }
  function xm(e, t, n) {
    var i = ri(e), l = { lane: i, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Ac(e)) Pc(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null)) try {
        var h = t.lastRenderedState, k = u(h, n);
        if (l.hasEagerState = !0, l.eagerState = k, hn(k, h)) {
          var x = t.interleaved;
          x === null ? (l.next = l, Cl(t)) : (l.next = x.next, x.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = oc(e, t, l, i), n !== null && (l = $t(), yn(n, e, i, l), Lc(n, t, i));
    }
  }
  function Ac(e) {
    var t = e.alternate;
    return e === ut || t !== null && t === ut;
  }
  function Pc(e, t) {
    zr = Qs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Lc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Ba(e, n);
    }
  }
  var Xs = { readContext: nn, useCallback: bt, useContext: bt, useEffect: bt, useImperativeHandle: bt, useInsertionEffect: bt, useLayoutEffect: bt, useMemo: bt, useReducer: bt, useRef: bt, useState: bt, useDebugValue: bt, useDeferredValue: bt, useTransition: bt, useMutableSource: bt, useSyncExternalStore: bt, useId: bt, unstable_isNewReconciler: !1 }, Sm = { readContext: nn, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: nn, useEffect: Sc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Ys(
      4194308,
      4,
      Ec.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Ys(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Ys(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var i = wn();
    return t = n !== void 0 ? n(t) : t, i.memoizedState = i.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, i.queue = e, e = e.dispatch = jm.bind(null, ut, e), [i.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: jc, useDebugValue: Dl, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = jc(!1), t = e[0];
    return e = gm.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var i = ut, l = wn();
    if (rt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), St === null) throw Error(o(349));
      (ji & 30) !== 0 || pc(i, t, n);
    }
    l.memoizedState = n;
    var u = { value: n, getSnapshot: t };
    return l.queue = u, Sc(kc.bind(
      null,
      i,
      u,
      e
    ), [e]), i.flags |= 2048, Kr(9, vc.bind(null, i, u, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = St.identifierPrefix;
    if (rt) {
      var n = Ln, i = Pn;
      n = (i & ~(1 << 32 - vt(i) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Br++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = ym++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, wm = {
    readContext: nn,
    useCallback: Tc,
    useContext: nn,
    useEffect: Il,
    useImperativeHandle: Cc,
    useInsertionEffect: wc,
    useLayoutEffect: Nc,
    useMemo: Mc,
    useReducer: $l,
    useRef: xc,
    useState: function() {
      return $l(Vr);
    },
    useDebugValue: Dl,
    useDeferredValue: function(e) {
      var t = rn();
      return _c(t, kt.memoizedState, e);
    },
    useTransition: function() {
      var e = $l(Vr)[0], t = rn().memoizedState;
      return [e, t];
    },
    useMutableSource: hc,
    useSyncExternalStore: mc,
    useId: bc,
    unstable_isNewReconciler: !1
  }, Nm = { readContext: nn, useCallback: Tc, useContext: nn, useEffect: Il, useImperativeHandle: Cc, useInsertionEffect: wc, useLayoutEffect: Nc, useMemo: Mc, useReducer: Fl, useRef: xc, useState: function() {
    return Fl(Vr);
  }, useDebugValue: Dl, useDeferredValue: function(e) {
    var t = rn();
    return kt === null ? t.memoizedState = e : _c(t, kt.memoizedState, e);
  }, useTransition: function() {
    var e = Fl(Vr)[0], t = rn().memoizedState;
    return [e, t];
  }, useMutableSource: hc, useSyncExternalStore: mc, useId: bc, unstable_isNewReconciler: !1 };
  function pn(e, t) {
    if (e && e.defaultProps) {
      t = q({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function zl(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Zs = { isMounted: function(e) {
    return (e = e._reactInternals) ? _n(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var i = $t(), l = ri(e), u = On(i, l);
    u.payload = t, n != null && (u.callback = n), t = ei(e, u, l), t !== null && (yn(t, e, l, i), Us(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var i = $t(), l = ri(e), u = On(i, l);
    u.tag = 1, u.payload = t, n != null && (u.callback = n), t = ei(e, u, l), t !== null && (yn(t, e, l, i), Us(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = $t(), i = ri(e), l = On(n, i);
    l.tag = 2, t != null && (l.callback = t), t = ei(e, l, i), t !== null && (yn(t, e, i, n), Us(t, e, i));
  } };
  function Rc(e, t, n, i, l, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, u, h) : t.prototype && t.prototype.isPureReactComponent ? !_r(n, i) || !_r(l, u) : !0;
  }
  function Oc(e, t, n) {
    var i = !1, l = Xn, u = t.contextType;
    return typeof u == "object" && u !== null ? u = nn(u) : (l = Bt(t) ? pi : _t.current, i = t.contextTypes, u = (i = i != null) ? Ki(e, l) : Xn), t = new t(n, u), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Zs, e.stateNode = t, t._reactInternals = e, i && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = u), t;
  }
  function $c(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && Zs.enqueueReplaceState(t, t.state, null);
  }
  function Bl(e, t, n, i) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Tl(e);
    var u = t.contextType;
    typeof u == "object" && u !== null ? l.context = nn(u) : (u = Bt(t) ? pi : _t.current, l.context = Ki(e, u)), l.state = e.memoizedState, u = t.getDerivedStateFromProps, typeof u == "function" && (zl(e, t, u, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Zs.enqueueReplaceState(l, l.state, null), Hs(e, n, l, i), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xi(e, t) {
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
  function Vl(e, t, n) {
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
  var Em = typeof WeakMap == "function" ? WeakMap : Map;
  function Fc(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var i = t.value;
    return n.callback = function() {
      sa || (sa = !0, ro = i), Kl(e, t);
    }, n;
  }
  function Ic(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var i = e.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var l = t.value;
      n.payload = function() {
        return i(l);
      }, n.callback = function() {
        Kl(e, t);
      };
    }
    var u = e.stateNode;
    return u !== null && typeof u.componentDidCatch == "function" && (n.callback = function() {
      Kl(e, t), typeof i != "function" && (ni === null ? ni = /* @__PURE__ */ new Set([this]) : ni.add(this));
      var h = t.stack;
      this.componentDidCatch(t.value, { componentStack: h !== null ? h : "" });
    }), n;
  }
  function Dc(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Em();
      var l = /* @__PURE__ */ new Set();
      i.set(t, l);
    } else l = i.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), i.set(t, l));
    l.has(n) || (l.add(n), e = Dm.bind(null, e, t, n), t.then(e, e));
  }
  function zc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Bc(e, t, n, i, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ei(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Cm = V.ReactCurrentOwner, Vt = !1;
  function Ot(e, t, n, i) {
    t.child = e === null ? lc(t, null, n, i) : Wi(t, e.child, n, i);
  }
  function Vc(e, t, n, i, l) {
    n = n.render;
    var u = t.ref;
    return Yi(t, l), i = Rl(e, t, n, i, u, l), n = Ol(), e !== null && !Vt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (rt && n && kl(t), t.flags |= 1, Ot(e, t, i, l), t.child);
  }
  function Kc(e, t, n, i, l) {
    if (e === null) {
      var u = n.type;
      return typeof u == "function" && !fo(u) && u.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = u, Uc(e, t, u, i, l)) : (e = da(n.type, null, i, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, (e.lanes & l) === 0) {
      var h = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : _r, n(h, i) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = ai(u, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Uc(e, t, n, i, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (_r(u, i) && e.ref === t.ref) if (Vt = !1, t.pendingProps = i = u, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Vt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return Ul(e, t, n, i, l);
  }
  function Hc(e, t, n) {
    var i = t.pendingProps, l = i.children, u = e !== null ? e.memoizedState : null;
    if (i.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(qi, Jt), Jt |= n;
    else {
      if ((n & 1073741824) === 0) return e = u !== null ? u.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, qe(qi, Jt), Jt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, i = u !== null ? u.baseLanes : n, qe(qi, Jt), Jt |= i;
    }
    else u !== null ? (i = u.baseLanes | n, t.memoizedState = null) : i = n, qe(qi, Jt), Jt |= i;
    return Ot(e, t, l, n), t.child;
  }
  function Gc(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Ul(e, t, n, i, l) {
    var u = Bt(n) ? pi : _t.current;
    return u = Ki(t, u), Yi(t, l), n = Rl(e, t, n, i, u, l), i = Ol(), e !== null && !Vt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (rt && i && kl(t), t.flags |= 1, Ot(e, t, n, l), t.child);
  }
  function Wc(e, t, n, i, l) {
    if (Bt(n)) {
      var u = !0;
      $s(t);
    } else u = !1;
    if (Yi(t, l), t.stateNode === null) ea(e, t), Oc(t, n, i), Bl(t, n, i, l), i = !0;
    else if (e === null) {
      var h = t.stateNode, k = t.memoizedProps;
      h.props = k;
      var x = h.context, $ = n.contextType;
      typeof $ == "object" && $ !== null ? $ = nn($) : ($ = Bt(n) ? pi : _t.current, $ = Ki(t, $));
      var Y = n.getDerivedStateFromProps, Z = typeof Y == "function" || typeof h.getSnapshotBeforeUpdate == "function";
      Z || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (k !== i || x !== $) && $c(t, h, i, $), qn = !1;
      var Q = t.memoizedState;
      h.state = Q, Hs(t, i, h, l), x = t.memoizedState, k !== i || Q !== x || zt.current || qn ? (typeof Y == "function" && (zl(t, n, Y, i), x = t.memoizedState), (k = qn || Rc(t, n, k, i, Q, x, $)) ? (Z || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = x), h.props = i, h.state = x, h.context = $, i = k) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      h = t.stateNode, uc(e, t), k = t.memoizedProps, $ = t.type === t.elementType ? k : pn(t.type, k), h.props = $, Z = t.pendingProps, Q = h.context, x = n.contextType, typeof x == "object" && x !== null ? x = nn(x) : (x = Bt(n) ? pi : _t.current, x = Ki(t, x));
      var he = n.getDerivedStateFromProps;
      (Y = typeof he == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (k !== Z || Q !== x) && $c(t, h, i, x), qn = !1, Q = t.memoizedState, h.state = Q, Hs(t, i, h, l);
      var ke = t.memoizedState;
      k !== Z || Q !== ke || zt.current || qn ? (typeof he == "function" && (zl(t, n, he, i), ke = t.memoizedState), ($ = qn || Rc(t, n, $, i, Q, ke, x) || !1) ? (Y || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(i, ke, x), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(i, ke, x)), typeof h.componentDidUpdate == "function" && (t.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = ke), h.props = i, h.state = ke, h.context = x, i = $) : (typeof h.componentDidUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || k === e.memoizedProps && Q === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return Hl(e, t, n, i, u, l);
  }
  function Hl(e, t, n, i, l, u) {
    Gc(e, t);
    var h = (t.flags & 128) !== 0;
    if (!i && !h) return l && Zu(t, n, !1), $n(e, t, u);
    i = t.stateNode, Cm.current = t;
    var k = h && typeof n.getDerivedStateFromError != "function" ? null : i.render();
    return t.flags |= 1, e !== null && h ? (t.child = Wi(t, e.child, null, u), t.child = Wi(t, null, k, u)) : Ot(e, t, k, u), t.memoizedState = i.state, l && Zu(t, n, !0), t.child;
  }
  function Qc(e) {
    var t = e.stateNode;
    t.pendingContext ? Ju(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ju(e, t.context, !1), Ml(e, t.containerInfo);
  }
  function Yc(e, t, n, i, l) {
    return Gi(), xl(l), t.flags |= 256, Ot(e, t, n, i), t.child;
  }
  var Gl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Wl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Jc(e, t, n) {
    var i = t.pendingProps, l = ot.current, u = !1, h = (t.flags & 128) !== 0, k;
    if ((k = h) || (k = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), k ? (u = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), qe(ot, l & 1), e === null)
      return jl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (h = i.children, e = i.fallback, u ? (i = t.mode, u = t.child, h = { mode: "hidden", children: h }, (i & 1) === 0 && u !== null ? (u.childLanes = 0, u.pendingProps = h) : u = fa(h, i, 0, null), e = Ei(e, i, n, null), u.return = t, e.return = t, u.sibling = e, t.child = u, t.child.memoizedState = Wl(n), t.memoizedState = Gl, e) : Ql(t, h));
    if (l = e.memoizedState, l !== null && (k = l.dehydrated, k !== null)) return Tm(e, t, h, i, k, l, n);
    if (u) {
      u = i.fallback, h = t.mode, l = e.child, k = l.sibling;
      var x = { mode: "hidden", children: i.children };
      return (h & 1) === 0 && t.child !== l ? (i = t.child, i.childLanes = 0, i.pendingProps = x, t.deletions = null) : (i = ai(l, x), i.subtreeFlags = l.subtreeFlags & 14680064), k !== null ? u = ai(k, u) : (u = Ei(u, h, n, null), u.flags |= 2), u.return = t, i.return = t, i.sibling = u, t.child = i, i = u, u = t.child, h = e.child.memoizedState, h = h === null ? Wl(n) : { baseLanes: h.baseLanes | n, cachePool: null, transitions: h.transitions }, u.memoizedState = h, u.childLanes = e.childLanes & ~n, t.memoizedState = Gl, i;
    }
    return u = e.child, e = u.sibling, i = ai(u, { mode: "visible", children: i.children }), (t.mode & 1) === 0 && (i.lanes = n), i.return = t, i.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = i, t.memoizedState = null, i;
  }
  function Ql(e, t) {
    return t = fa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function qs(e, t, n, i) {
    return i !== null && xl(i), Wi(t, e.child, null, n), e = Ql(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Tm(e, t, n, i, l, u, h) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, i = Vl(Error(o(422))), qs(e, t, h, i)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (u = i.fallback, l = t.mode, i = fa({ mode: "visible", children: i.children }, l, 0, null), u = Ei(u, l, h, null), u.flags |= 2, i.return = t, u.return = t, i.sibling = u, t.child = i, (t.mode & 1) !== 0 && Wi(t, e.child, null, h), t.child.memoizedState = Wl(h), t.memoizedState = Gl, u);
    if ((t.mode & 1) === 0) return qs(e, t, h, null);
    if (l.data === "$!") {
      if (i = l.nextSibling && l.nextSibling.dataset, i) var k = i.dgst;
      return i = k, u = Error(o(419)), i = Vl(u, i, void 0), qs(e, t, h, i);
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
        l = (l & (i.suspendedLanes | h)) !== 0 ? 0 : l, l !== 0 && l !== u.retryLane && (u.retryLane = l, Rn(e, l), yn(i, e, l, -1));
      }
      return co(), i = Vl(Error(o(421))), qs(e, t, h, i);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = zm.bind(null, e), l._reactRetry = t, null) : (e = u.treeContext, Yt = Yn(l.nextSibling), Qt = t, rt = !0, mn = null, e !== null && (en[tn++] = Pn, en[tn++] = Ln, en[tn++] = vi, Pn = e.id, Ln = e.overflow, vi = t), t = Ql(t, i.children), t.flags |= 4096, t);
  }
  function Xc(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), El(e.return, t, n);
  }
  function Yl(e, t, n, i, l) {
    var u = e.memoizedState;
    u === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: i, tail: n, tailMode: l } : (u.isBackwards = t, u.rendering = null, u.renderingStartTime = 0, u.last = i, u.tail = n, u.tailMode = l);
  }
  function Zc(e, t, n) {
    var i = t.pendingProps, l = i.revealOrder, u = i.tail;
    if (Ot(e, t, i.children, n), i = ot.current, (i & 2) !== 0) i = i & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Xc(e, n, t);
        else if (e.tag === 19) Xc(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Gs(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Yl(t, !1, l, n, u);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Gs(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Yl(t, !0, n, null, u);
        break;
      case "together":
        Yl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ea(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), xi |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = ai(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = ai(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Mm(e, t, n) {
    switch (t.tag) {
      case 3:
        Qc(t), Gi();
        break;
      case 5:
        fc(t);
        break;
      case 1:
        Bt(t.type) && $s(t);
        break;
      case 4:
        Ml(t, t.stateNode.containerInfo);
        break;
      case 10:
        var i = t.type._context, l = t.memoizedProps.value;
        qe(Vs, i._currentValue), i._currentValue = l;
        break;
      case 13:
        if (i = t.memoizedState, i !== null)
          return i.dehydrated !== null ? (qe(ot, ot.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Jc(e, t, n) : (qe(ot, ot.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        qe(ot, ot.current & 1);
        break;
      case 19:
        if (i = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (i) return Zc(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), qe(ot, ot.current), i) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Hc(e, t, n);
    }
    return $n(e, t, n);
  }
  var qc, Jl, ed, td;
  qc = function(e, t) {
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
  }, ed = function(e, t, n, i) {
    var l = e.memoizedProps;
    if (l !== i) {
      e = t.stateNode, gi(Sn.current);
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
          typeof l.onClick != "function" && typeof i.onClick == "function" && (e.onclick = Ls);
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
  }, td = function(e, t, n, i) {
    n !== i && (t.flags |= 4);
  };
  function Ur(e, t) {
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
  function _m(e, t, n) {
    var i = t.pendingProps;
    switch (yl(t), t.tag) {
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
        return Bt(t.type) && Os(), At(t), null;
      case 3:
        return i = t.stateNode, Ji(), it(zt), it(_t), Al(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (zs(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mn !== null && (lo(mn), mn = null))), Jl(e, t), At(t), null;
      case 5:
        _l(t);
        var l = gi(Dr.current);
        if (n = t.type, e !== null && t.stateNode != null) ed(e, t, n, i, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!i) {
            if (t.stateNode === null) throw Error(o(166));
            return At(t), null;
          }
          if (e = gi(Sn.current), zs(t)) {
            i = t.stateNode, n = t.type;
            var u = t.memoizedProps;
            switch (i[xn] = t, i[Rr] = u, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Ar.length; l++) nt(Ar[l], i);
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
              h === "children" ? typeof k == "string" ? i.textContent !== k && (u.suppressHydrationWarning !== !0 && Ps(i.textContent, k, e), l = ["children", k]) : typeof k == "number" && i.textContent !== "" + k && (u.suppressHydrationWarning !== !0 && Ps(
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
                typeof u.onClick == "function" && (i.onclick = Ls);
            }
            i = l, t.updateQueue = i, i !== null && (t.flags |= 4);
          } else {
            h = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = mt(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = h.createElement(n, { is: i.is }) : (e = h.createElement(n), n === "select" && (h = e, i.multiple ? h.multiple = !0 : i.size && (h.size = i.size))) : e = h.createElementNS(e, n), e[xn] = t, e[Rr] = i, qc(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < Ar.length; l++) nt(Ar[l], e);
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
                var x = k[u];
                u === "style" ? on(e, x) : u === "dangerouslySetInnerHTML" ? (x = x ? x.__html : void 0, x != null && qt(e, x)) : u === "children" ? typeof x == "string" ? (n !== "textarea" || x !== "") && Gt(e, x) : typeof x == "number" && Gt(e, "" + x) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (d.hasOwnProperty(u) ? x != null && u === "onScroll" && nt("scroll", e) : x != null && U(e, u, x, h));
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
                  typeof l.onClick == "function" && (e.onclick = Ls);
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
        if (e && t.stateNode != null) td(e, t, e.memoizedProps, i);
        else {
          if (typeof i != "string" && t.stateNode === null) throw Error(o(166));
          if (n = gi(Dr.current), gi(Sn.current), zs(t)) {
            if (i = t.stateNode, n = t.memoizedProps, i[xn] = t, (u = i.nodeValue !== n) && (e = Qt, e !== null)) switch (e.tag) {
              case 3:
                Ps(i.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ps(i.nodeValue, n, (e.mode & 1) !== 0);
            }
            u && (t.flags |= 4);
          } else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[xn] = t, t.stateNode = i;
        }
        return At(t), null;
      case 13:
        if (it(ot), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (rt && Yt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) rc(), Gi(), t.flags |= 98560, u = !1;
          else if (u = zs(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[xn] = t;
            } else Gi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            At(t), u = !1;
          } else mn !== null && (lo(mn), mn = null), u = !0;
          if (!u) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ot.current & 1) !== 0 ? yt === 0 && (yt = 3) : co())), t.updateQueue !== null && (t.flags |= 4), At(t), null);
      case 4:
        return Ji(), Jl(e, t), e === null && Pr(t.stateNode.containerInfo), At(t), null;
      case 10:
        return Nl(t.type._context), At(t), null;
      case 17:
        return Bt(t.type) && Os(), At(t), null;
      case 19:
        if (it(ot), u = t.memoizedState, u === null) return At(t), null;
        if (i = (t.flags & 128) !== 0, h = u.rendering, h === null) if (i) Ur(u, !1);
        else {
          if (yt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (h = Gs(e), h !== null) {
              for (t.flags |= 128, Ur(u, !1), i = h.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null; ) u = n, e = i, u.flags &= 14680066, h = u.alternate, h === null ? (u.childLanes = 0, u.lanes = e, u.child = null, u.subtreeFlags = 0, u.memoizedProps = null, u.memoizedState = null, u.updateQueue = null, u.dependencies = null, u.stateNode = null) : (u.childLanes = h.childLanes, u.lanes = h.lanes, u.child = h.child, u.subtreeFlags = 0, u.deletions = null, u.memoizedProps = h.memoizedProps, u.memoizedState = h.memoizedState, u.updateQueue = h.updateQueue, u.type = h.type, e = h.dependencies, u.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return qe(ot, ot.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          u.tail !== null && lt() > er && (t.flags |= 128, i = !0, Ur(u, !1), t.lanes = 4194304);
        }
        else {
          if (!i) if (e = Gs(h), e !== null) {
            if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Ur(u, !0), u.tail === null && u.tailMode === "hidden" && !h.alternate && !rt) return At(t), null;
          } else 2 * lt() - u.renderingStartTime > er && n !== 1073741824 && (t.flags |= 128, i = !0, Ur(u, !1), t.lanes = 4194304);
          u.isBackwards ? (h.sibling = t.child, t.child = h) : (n = u.last, n !== null ? n.sibling = h : t.child = h, u.last = h);
        }
        return u.tail !== null ? (t = u.tail, u.rendering = t, u.tail = t.sibling, u.renderingStartTime = lt(), t.sibling = null, n = ot.current, qe(ot, i ? n & 1 | 2 : n & 1), t) : (At(t), null);
      case 22:
      case 23:
        return uo(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && (t.mode & 1) !== 0 ? (Jt & 1073741824) !== 0 && (At(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : At(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function bm(e, t) {
    switch (yl(t), t.tag) {
      case 1:
        return Bt(t.type) && Os(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ji(), it(zt), it(_t), Al(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return _l(t), null;
      case 13:
        if (it(ot), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Gi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return it(ot), null;
      case 4:
        return Ji(), null;
      case 10:
        return Nl(t.type._context), null;
      case 22:
      case 23:
        return uo(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ta = !1, Pt = !1, Am = typeof WeakSet == "function" ? WeakSet : Set, pe = null;
  function Zi(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (i) {
      ct(e, t, i);
    }
    else n.current = null;
  }
  function Xl(e, t, n) {
    try {
      n();
    } catch (i) {
      ct(e, t, i);
    }
  }
  var nd = !1;
  function Pm(e, t) {
    if (ul = xs, e = Ru(), tl(e)) {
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
            for (var he; Z !== n || l !== 0 && Z.nodeType !== 3 || (k = h + l), Z !== u || i !== 0 && Z.nodeType !== 3 || (x = h + i), Z.nodeType === 3 && (h += Z.nodeValue.length), (he = Z.firstChild) !== null; )
              Q = Z, Z = he;
            for (; ; ) {
              if (Z === e) break t;
              if (Q === n && ++$ === l && (k = h), Q === u && ++Y === i && (x = h), (he = Z.nextSibling) !== null) break;
              Z = Q, Q = Z.parentNode;
            }
            Z = he;
          }
          n = k === -1 || x === -1 ? null : { start: k, end: x };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (cl = { focusedElem: e, selectionRange: n }, xs = !1, pe = t; pe !== null; ) if (t = pe, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, pe = e;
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
              var ge = ke.memoizedProps, ft = ke.memoizedState, P = t.stateNode, C = P.getSnapshotBeforeUpdate(t.elementType === t.type ? ge : pn(t.type, ge), ft);
              P.__reactInternalSnapshotBeforeUpdate = C;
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
    return ke = nd, nd = !1, ke;
  }
  function Hr(e, t, n) {
    var i = t.updateQueue;
    if (i = i !== null ? i.lastEffect : null, i !== null) {
      var l = i = i.next;
      do {
        if ((l.tag & e) === e) {
          var u = l.destroy;
          l.destroy = void 0, u !== void 0 && Xl(t, n, u);
        }
        l = l.next;
      } while (l !== i);
    }
  }
  function na(e, t) {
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
  function Zl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function id(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, id(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xn], delete t[Rr], delete t[ml], delete t[mm], delete t[pm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function rd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function sd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || rd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ql(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Ls));
    else if (i !== 4 && (e = e.child, e !== null)) for (ql(e, t, n), e = e.sibling; e !== null; ) ql(e, t, n), e = e.sibling;
  }
  function eo(e, t, n) {
    var i = e.tag;
    if (i === 5 || i === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (i !== 4 && (e = e.child, e !== null)) for (eo(e, t, n), e = e.sibling; e !== null; ) eo(e, t, n), e = e.sibling;
  }
  var Ct = null, vn = !1;
  function ti(e, t, n) {
    for (n = n.child; n !== null; ) ad(e, t, n), n = n.sibling;
  }
  function ad(e, t, n) {
    if (jt && typeof jt.onCommitFiberUnmount == "function") try {
      jt.onCommitFiberUnmount(Qe, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Pt || Zi(n, t);
      case 6:
        var i = Ct, l = vn;
        Ct = null, ti(e, t, n), Ct = i, vn = l, Ct !== null && (vn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ct.removeChild(n.stateNode));
        break;
      case 18:
        Ct !== null && (vn ? (e = Ct, n = n.stateNode, e.nodeType === 8 ? hl(e.parentNode, n) : e.nodeType === 1 && hl(e, n), wr(e)) : hl(Ct, n.stateNode));
        break;
      case 4:
        i = Ct, l = vn, Ct = n.stateNode.containerInfo, vn = !0, ti(e, t, n), Ct = i, vn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Pt && (i = n.updateQueue, i !== null && (i = i.lastEffect, i !== null))) {
          l = i = i.next;
          do {
            var u = l, h = u.destroy;
            u = u.tag, h !== void 0 && ((u & 2) !== 0 || (u & 4) !== 0) && Xl(n, t, h), l = l.next;
          } while (l !== i);
        }
        ti(e, t, n);
        break;
      case 1:
        if (!Pt && (Zi(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function")) try {
          i.props = n.memoizedProps, i.state = n.memoizedState, i.componentWillUnmount();
        } catch (k) {
          ct(n, t, k);
        }
        ti(e, t, n);
        break;
      case 21:
        ti(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Pt = (i = Pt) || n.memoizedState !== null, ti(e, t, n), Pt = i) : ti(e, t, n);
        break;
      default:
        ti(e, t, n);
    }
  }
  function ld(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Am()), t.forEach(function(i) {
        var l = Bm.bind(null, e, i);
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
        ad(u, h, l), Ct = null, vn = !1;
        var x = l.alternate;
        x !== null && (x.return = null), l.return = null;
      } catch ($) {
        ct(l, t, $);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) od(t, e), t = t.sibling;
  }
  function od(e, t) {
    var n = e.alternate, i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (kn(t, e), Nn(e), i & 4) {
          try {
            Hr(3, e, e.return), na(3, e);
          } catch (ge) {
            ct(e, e.return, ge);
          }
          try {
            Hr(5, e, e.return);
          } catch (ge) {
            ct(e, e.return, ge);
          }
        }
        break;
      case 1:
        kn(t, e), Nn(e), i & 512 && n !== null && Zi(n, n.return);
        break;
      case 5:
        if (kn(t, e), Nn(e), i & 512 && n !== null && Zi(n, n.return), e.flags & 32) {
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
            k === "input" && u.type === "radio" && u.name != null && we(l, u), Re(k, h);
            var $ = Re(k, u);
            for (h = 0; h < x.length; h += 2) {
              var Y = x[h], Z = x[h + 1];
              Y === "style" ? on(l, Z) : Y === "dangerouslySetInnerHTML" ? qt(l, Z) : Y === "children" ? Gt(l, Z) : U(l, Y, Z, $);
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
            l[Rr] = u;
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
          wr(t.containerInfo);
        } catch (ge) {
          ct(e, e.return, ge);
        }
        break;
      case 4:
        kn(t, e), Nn(e);
        break;
      case 13:
        kn(t, e), Nn(e), l = e.child, l.flags & 8192 && (u = l.memoizedState !== null, l.stateNode.isHidden = u, !u || l.alternate !== null && l.alternate.memoizedState !== null || (io = lt())), i & 4 && ld(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Pt = ($ = Pt) || Y, kn(t, e), Pt = $) : kn(t, e), Nn(e), i & 8192) {
          if ($ = e.memoizedState !== null, (e.stateNode.isHidden = $) && !Y && (e.mode & 1) !== 0) for (pe = e, Y = e.child; Y !== null; ) {
            for (Z = pe = Y; pe !== null; ) {
              switch (Q = pe, he = Q.child, Q.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Hr(4, Q, Q.return);
                  break;
                case 1:
                  Zi(Q, Q.return);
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
                  Zi(Q, Q.return);
                  break;
                case 22:
                  if (Q.memoizedState !== null) {
                    dd(Z);
                    continue;
                  }
              }
              he !== null ? (he.return = Q, pe = he) : dd(Z);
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
        kn(t, e), Nn(e), i & 4 && ld(e);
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
            if (rd(n)) {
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
            var u = sd(e);
            eo(e, u, l);
            break;
          case 3:
          case 4:
            var h = i.stateNode.containerInfo, k = sd(e);
            ql(e, k, h);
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
  function Lm(e, t, n) {
    pe = e, ud(e);
  }
  function ud(e, t, n) {
    for (var i = (e.mode & 1) !== 0; pe !== null; ) {
      var l = pe, u = l.child;
      if (l.tag === 22 && i) {
        var h = l.memoizedState !== null || ta;
        if (!h) {
          var k = l.alternate, x = k !== null && k.memoizedState !== null || Pt;
          k = ta;
          var $ = Pt;
          if (ta = h, (Pt = x) && !$) for (pe = l; pe !== null; ) h = pe, x = h.child, h.tag === 22 && h.memoizedState !== null ? fd(l) : x !== null ? (x.return = h, pe = x) : fd(l);
          for (; u !== null; ) pe = u, ud(u), u = u.sibling;
          pe = l, ta = k, Pt = $;
        }
        cd(e);
      } else (l.subtreeFlags & 8772) !== 0 && u !== null ? (u.return = l, pe = u) : cd(e);
    }
  }
  function cd(e) {
    for (; pe !== null; ) {
      var t = pe;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Pt || na(5, t);
              break;
            case 1:
              var i = t.stateNode;
              if (t.flags & 4 && !Pt) if (n === null) i.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : pn(t.type, n.memoizedProps);
                i.componentDidUpdate(l, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
              }
              var u = t.updateQueue;
              u !== null && dc(t, u, i);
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
                dc(t, h, n);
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
                    Z !== null && wr(Z);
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
          Pt || t.flags & 512 && Zl(t);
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
  function dd(e) {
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
  function fd(e) {
    for (; pe !== null; ) {
      var t = pe;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              na(4, t);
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
              Zl(t);
            } catch (x) {
              ct(t, u, x);
            }
            break;
          case 5:
            var h = t.return;
            try {
              Zl(t);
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
  var Rm = Math.ceil, ia = V.ReactCurrentDispatcher, to = V.ReactCurrentOwner, sn = V.ReactCurrentBatchConfig, ze = 0, St = null, ht = null, Tt = 0, Jt = 0, qi = Jn(0), yt = 0, Gr = null, xi = 0, ra = 0, no = 0, Wr = null, Kt = null, io = 0, er = 1 / 0, Fn = null, sa = !1, ro = null, ni = null, aa = !1, ii = null, la = 0, Qr = 0, so = null, oa = -1, ua = 0;
  function $t() {
    return (ze & 6) !== 0 ? lt() : oa !== -1 ? oa : oa = lt();
  }
  function ri(e) {
    return (e.mode & 1) === 0 ? 1 : (ze & 2) !== 0 && Tt !== 0 ? Tt & -Tt : km.transition !== null ? (ua === 0 && (ua = su()), ua) : (e = We, e !== 0 || (e = window.event, e = e === void 0 ? 16 : mu(e.type)), e);
  }
  function yn(e, t, n, i) {
    if (50 < Qr) throw Qr = 0, so = null, Error(o(185));
    yr(e, n, i), ((ze & 2) === 0 || e !== St) && (e === St && ((ze & 2) === 0 && (ra |= n), yt === 4 && si(e, Tt)), Ut(e, i), n === 1 && ze === 0 && (t.mode & 1) === 0 && (er = lt() + 500, Fs && Zn()));
  }
  function Ut(e, t) {
    var n = e.callbackNode;
    kh(e, t);
    var i = ys(e, e === St ? Tt : 0);
    if (i === 0) n !== null && ms(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = i & -i, e.callbackPriority !== t) {
      if (n != null && ms(n), t === 1) e.tag === 0 ? vm(md.bind(null, e)) : qu(md.bind(null, e)), fm(function() {
        (ze & 6) === 0 && Zn();
      }), n = null;
      else {
        switch (au(i)) {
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
        n = Sd(n, hd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function hd(e, t) {
    if (oa = -1, ua = 0, (ze & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (tr() && e.callbackNode !== n) return null;
    var i = ys(e, e === St ? Tt : 0);
    if (i === 0) return null;
    if ((i & 30) !== 0 || (i & e.expiredLanes) !== 0 || t) t = ca(e, i);
    else {
      t = i;
      var l = ze;
      ze |= 2;
      var u = vd();
      (St !== e || Tt !== t) && (Fn = null, er = lt() + 500, wi(e, t));
      do
        try {
          Fm();
          break;
        } catch (k) {
          pd(e, k);
        }
      while (!0);
      wl(), ia.current = u, ze = l, ht !== null ? t = 0 : (St = null, Tt = 0, t = yt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Da(e), l !== 0 && (i = l, t = ao(e, l))), t === 1) throw n = Gr, wi(e, 0), si(e, i), Ut(e, lt()), n;
      if (t === 6) si(e, i);
      else {
        if (l = e.current.alternate, (i & 30) === 0 && !Om(l) && (t = ca(e, i), t === 2 && (u = Da(e), u !== 0 && (i = u, t = ao(e, u))), t === 1)) throw n = Gr, wi(e, 0), si(e, i), Ut(e, lt()), n;
        switch (e.finishedWork = l, e.finishedLanes = i, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ni(e, Kt, Fn);
            break;
          case 3:
            if (si(e, i), (i & 130023424) === i && (t = io + 500 - lt(), 10 < t)) {
              if (ys(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & i) !== i) {
                $t(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = fl(Ni.bind(null, e, Kt, Fn), t);
              break;
            }
            Ni(e, Kt, Fn);
            break;
          case 4:
            if (si(e, i), (i & 4194240) === i) break;
            for (t = e.eventTimes, l = -1; 0 < i; ) {
              var h = 31 - vt(i);
              u = 1 << h, h = t[h], h > l && (l = h), i &= ~u;
            }
            if (i = l, i = lt() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * Rm(i / 1960)) - i, 10 < i) {
              e.timeoutHandle = fl(Ni.bind(null, e, Kt, Fn), i);
              break;
            }
            Ni(e, Kt, Fn);
            break;
          case 5:
            Ni(e, Kt, Fn);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Ut(e, lt()), e.callbackNode === n ? hd.bind(null, e) : null;
  }
  function ao(e, t) {
    var n = Wr;
    return e.current.memoizedState.isDehydrated && (wi(e, t).flags |= 256), e = ca(e, t), e !== 2 && (t = Kt, Kt = n, t !== null && lo(t)), e;
  }
  function lo(e) {
    Kt === null ? Kt = e : Kt.push.apply(Kt, e);
  }
  function Om(e) {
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
  function si(e, t) {
    for (t &= ~no, t &= ~ra, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - vt(t), i = 1 << n;
      e[n] = -1, t &= ~i;
    }
  }
  function md(e) {
    if ((ze & 6) !== 0) throw Error(o(327));
    tr();
    var t = ys(e, 0);
    if ((t & 1) === 0) return Ut(e, lt()), null;
    var n = ca(e, t);
    if (e.tag !== 0 && n === 2) {
      var i = Da(e);
      i !== 0 && (t = i, n = ao(e, i));
    }
    if (n === 1) throw n = Gr, wi(e, 0), si(e, t), Ut(e, lt()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ni(e, Kt, Fn), Ut(e, lt()), null;
  }
  function oo(e, t) {
    var n = ze;
    ze |= 1;
    try {
      return e(t);
    } finally {
      ze = n, ze === 0 && (er = lt() + 500, Fs && Zn());
    }
  }
  function Si(e) {
    ii !== null && ii.tag === 0 && (ze & 6) === 0 && tr();
    var t = ze;
    ze |= 1;
    var n = sn.transition, i = We;
    try {
      if (sn.transition = null, We = 1, e) return e();
    } finally {
      We = i, sn.transition = n, ze = t, (ze & 6) === 0 && Zn();
    }
  }
  function uo() {
    Jt = qi.current, it(qi);
  }
  function wi(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, dm(n)), ht !== null) for (n = ht.return; n !== null; ) {
      var i = n;
      switch (yl(i), i.tag) {
        case 1:
          i = i.type.childContextTypes, i != null && Os();
          break;
        case 3:
          Ji(), it(zt), it(_t), Al();
          break;
        case 5:
          _l(i);
          break;
        case 4:
          Ji();
          break;
        case 13:
          it(ot);
          break;
        case 19:
          it(ot);
          break;
        case 10:
          Nl(i.type._context);
          break;
        case 22:
        case 23:
          uo();
      }
      n = n.return;
    }
    if (St = e, ht = e = ai(e.current, null), Tt = Jt = t, yt = 0, Gr = null, no = ra = xi = 0, Kt = Wr = null, yi !== null) {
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
  function pd(e, t) {
    do {
      var n = ht;
      try {
        if (wl(), Ws.current = Xs, Qs) {
          for (var i = ut.memoizedState; i !== null; ) {
            var l = i.queue;
            l !== null && (l.pending = null), i = i.next;
          }
          Qs = !1;
        }
        if (ji = 0, xt = kt = ut = null, zr = !1, Br = 0, to.current = null, n === null || n.return === null) {
          yt = 1, Gr = t, ht = null;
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
            var he = zc(h);
            if (he !== null) {
              he.flags &= -257, Bc(he, h, k, u, t), he.mode & 1 && Dc(u, $, t), t = he, x = $;
              var ke = t.updateQueue;
              if (ke === null) {
                var ge = /* @__PURE__ */ new Set();
                ge.add(x), t.updateQueue = ge;
              } else ke.add(x);
              break e;
            } else {
              if ((t & 1) === 0) {
                Dc(u, $, t), co();
                break e;
              }
              x = Error(o(426));
            }
          } else if (rt && k.mode & 1) {
            var ft = zc(h);
            if (ft !== null) {
              (ft.flags & 65536) === 0 && (ft.flags |= 256), Bc(ft, h, k, u, t), xl(Xi(x, k));
              break e;
            }
          }
          u = x = Xi(x, k), yt !== 4 && (yt = 2), Wr === null ? Wr = [u] : Wr.push(u), u = h;
          do {
            switch (u.tag) {
              case 3:
                u.flags |= 65536, t &= -t, u.lanes |= t;
                var P = Fc(u, x, t);
                cc(u, P);
                break e;
              case 1:
                k = x;
                var C = u.type, L = u.stateNode;
                if ((u.flags & 128) === 0 && (typeof C.getDerivedStateFromError == "function" || L !== null && typeof L.componentDidCatch == "function" && (ni === null || !ni.has(L)))) {
                  u.flags |= 65536, t &= -t, u.lanes |= t;
                  var se = Ic(u, k, t);
                  cc(u, se);
                  break e;
                }
            }
            u = u.return;
          } while (u !== null);
        }
        yd(n);
      } catch (je) {
        t = je, ht === n && n !== null && (ht = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function vd() {
    var e = ia.current;
    return ia.current = Xs, e === null ? Xs : e;
  }
  function co() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), St === null || (xi & 268435455) === 0 && (ra & 268435455) === 0 || si(St, Tt);
  }
  function ca(e, t) {
    var n = ze;
    ze |= 2;
    var i = vd();
    (St !== e || Tt !== t) && (Fn = null, wi(e, t));
    do
      try {
        $m();
        break;
      } catch (l) {
        pd(e, l);
      }
    while (!0);
    if (wl(), ze = n, ia.current = i, ht !== null) throw Error(o(261));
    return St = null, Tt = 0, yt;
  }
  function $m() {
    for (; ht !== null; ) kd(ht);
  }
  function Fm() {
    for (; ht !== null && !ps(); ) kd(ht);
  }
  function kd(e) {
    var t = xd(e.alternate, e, Jt);
    e.memoizedProps = e.pendingProps, t === null ? yd(e) : ht = t, to.current = null;
  }
  function yd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = _m(n, t, Jt), n !== null) {
          ht = n;
          return;
        }
      } else {
        if (n = bm(n, t), n !== null) {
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
  function Ni(e, t, n) {
    var i = We, l = sn.transition;
    try {
      sn.transition = null, We = 1, Im(e, t, n, i);
    } finally {
      sn.transition = l, We = i;
    }
    return null;
  }
  function Im(e, t, n, i) {
    do
      tr();
    while (ii !== null);
    if ((ze & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var u = n.lanes | n.childLanes;
    if (yh(e, u), e === St && (ht = St = null, Tt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || aa || (aa = !0, Sd(me, function() {
      return tr(), null;
    })), u = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || u) {
      u = sn.transition, sn.transition = null;
      var h = We;
      We = 1;
      var k = ze;
      ze |= 4, to.current = null, Pm(e, n), od(n, e), rm(cl), xs = !!ul, cl = ul = null, e.current = n, Lm(n), Ia(), ze = k, We = h, sn.transition = u;
    } else e.current = n;
    if (aa && (aa = !1, ii = e, la = l), u = e.pendingLanes, u === 0 && (ni = null), fn(n.stateNode), Ut(e, lt()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], i(l.value, { componentStack: l.stack, digest: l.digest });
    if (sa) throw sa = !1, e = ro, ro = null, e;
    return (la & 1) !== 0 && e.tag !== 0 && tr(), u = e.pendingLanes, (u & 1) !== 0 ? e === so ? Qr++ : (Qr = 0, so = e) : Qr = 0, Zn(), null;
  }
  function tr() {
    if (ii !== null) {
      var e = au(la), t = sn.transition, n = We;
      try {
        if (sn.transition = null, We = 16 > e ? 16 : e, ii === null) var i = !1;
        else {
          if (e = ii, ii = null, la = 0, (ze & 6) !== 0) throw Error(o(331));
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
                        Hr(8, Y, u);
                    }
                    var Z = Y.child;
                    if (Z !== null) Z.return = Y, pe = Z;
                    else for (; pe !== null; ) {
                      Y = pe;
                      var Q = Y.sibling, he = Y.return;
                      if (id(Y), Y === $) {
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
                  Hr(9, u, u.return);
              }
              var P = u.sibling;
              if (P !== null) {
                P.return = u.return, pe = P;
                break e;
              }
              pe = u.return;
            }
          }
          var C = e.current;
          for (pe = C; pe !== null; ) {
            h = pe;
            var L = h.child;
            if ((h.subtreeFlags & 2064) !== 0 && L !== null) L.return = h, pe = L;
            else e: for (h = C; pe !== null; ) {
              if (k = pe, (k.flags & 2048) !== 0) try {
                switch (k.tag) {
                  case 0:
                  case 11:
                  case 15:
                    na(9, k);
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
          if (ze = l, Zn(), jt && typeof jt.onPostCommitFiberRoot == "function") try {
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
  function gd(e, t, n) {
    t = Xi(n, t), t = Fc(e, t, 1), e = ei(e, t, 1), t = $t(), e !== null && (yr(e, 1, t), Ut(e, t));
  }
  function ct(e, t, n) {
    if (e.tag === 3) gd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        gd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var i = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (ni === null || !ni.has(i))) {
          e = Xi(n, e), e = Ic(t, e, 1), t = ei(t, e, 1), e = $t(), t !== null && (yr(t, 1, e), Ut(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Dm(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), t = $t(), e.pingedLanes |= e.suspendedLanes & n, St === e && (Tt & n) === n && (yt === 4 || yt === 3 && (Tt & 130023424) === Tt && 500 > lt() - io ? wi(e, 0) : no |= n), Ut(e, t);
  }
  function jd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ks, ks <<= 1, (ks & 130023424) === 0 && (ks = 4194304)));
    var n = $t();
    e = Rn(e, t), e !== null && (yr(e, t, n), Ut(e, n));
  }
  function zm(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), jd(e, n);
  }
  function Bm(e, t) {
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
    i !== null && i.delete(t), jd(e, n);
  }
  var xd;
  xd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || zt.current) Vt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Vt = !1, Mm(e, t, n);
      Vt = (e.flags & 131072) !== 0;
    }
    else Vt = !1, rt && (t.flags & 1048576) !== 0 && ec(t, Ds, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var i = t.type;
        ea(e, t), e = t.pendingProps;
        var l = Ki(t, _t.current);
        Yi(t, n), l = Rl(null, t, i, e, l, n);
        var u = Ol();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Bt(i) ? (u = !0, $s(t)) : u = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Tl(t), l.updater = Zs, t.stateNode = l, l._reactInternals = t, Bl(t, i, e, n), t = Hl(null, t, i, !0, u, n)) : (t.tag = 0, rt && u && kl(t), Ot(null, t, l, n), t = t.child), t;
      case 16:
        i = t.elementType;
        e: {
          switch (ea(e, t), e = t.pendingProps, l = i._init, i = l(i._payload), t.type = i, l = t.tag = Km(i), e = pn(i, e), l) {
            case 0:
              t = Ul(null, t, i, e, n);
              break e;
            case 1:
              t = Wc(null, t, i, e, n);
              break e;
            case 11:
              t = Vc(null, t, i, e, n);
              break e;
            case 14:
              t = Kc(null, t, i, pn(i.type, e), n);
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
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), Ul(e, t, i, l, n);
      case 1:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), Wc(e, t, i, l, n);
      case 3:
        e: {
          if (Qc(t), e === null) throw Error(o(387));
          i = t.pendingProps, u = t.memoizedState, l = u.element, uc(e, t), Hs(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.element, u.isDehydrated) if (u = { element: i, isDehydrated: !1, cache: h.cache, pendingSuspenseBoundaries: h.pendingSuspenseBoundaries, transitions: h.transitions }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
            l = Xi(Error(o(423)), t), t = Yc(e, t, i, n, l);
            break e;
          } else if (i !== l) {
            l = Xi(Error(o(424)), t), t = Yc(e, t, i, n, l);
            break e;
          } else for (Yt = Yn(t.stateNode.containerInfo.firstChild), Qt = t, rt = !0, mn = null, n = lc(t, null, i, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Gi(), i === l) {
              t = $n(e, t, n);
              break e;
            }
            Ot(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return fc(t), e === null && jl(t), i = t.type, l = t.pendingProps, u = e !== null ? e.memoizedProps : null, h = l.children, dl(i, l) ? h = null : u !== null && dl(i, u) && (t.flags |= 32), Gc(e, t), Ot(e, t, h, n), t.child;
      case 6:
        return e === null && jl(t), null;
      case 13:
        return Jc(e, t, n);
      case 4:
        return Ml(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Wi(t, null, i, n) : Ot(e, t, i, n), t.child;
      case 11:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), Vc(e, t, i, l, n);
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
              for (var x = k.firstContext; x !== null; ) {
                if (x.context === i) {
                  if (u.tag === 1) {
                    x = On(-1, n & -n), x.tag = 2;
                    var $ = u.updateQueue;
                    if ($ !== null) {
                      $ = $.shared;
                      var Y = $.pending;
                      Y === null ? x.next = x : (x.next = Y.next, Y.next = x), $.pending = x;
                    }
                  }
                  u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), El(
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
              h.lanes |= n, k = h.alternate, k !== null && (k.lanes |= n), El(h, n, t), h = u.sibling;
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
        return l = t.type, i = t.pendingProps.children, Yi(t, n), l = nn(l), i = i(l), t.flags |= 1, Ot(e, t, i, n), t.child;
      case 14:
        return i = t.type, l = pn(i, t.pendingProps), l = pn(i.type, l), Kc(e, t, i, l, n);
      case 15:
        return Uc(e, t, t.type, t.pendingProps, n);
      case 17:
        return i = t.type, l = t.pendingProps, l = t.elementType === i ? l : pn(i, l), ea(e, t), t.tag = 1, Bt(i) ? (e = !0, $s(t)) : e = !1, Yi(t, n), Oc(t, i, l), Bl(t, i, l, n), Hl(null, t, i, !0, e, n);
      case 19:
        return Zc(e, t, n);
      case 22:
        return Hc(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Sd(e, t) {
    return Et(e, t);
  }
  function Vm(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function an(e, t, n, i) {
    return new Vm(e, t, n, i);
  }
  function fo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Km(e) {
    if (typeof e == "function") return fo(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Ee) return 11;
      if (e === H) return 14;
    }
    return 2;
  }
  function ai(e, t) {
    var n = e.alternate;
    return n === null ? (n = an(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function da(e, t, n, i, l, u) {
    var h = 2;
    if (i = e, typeof e == "function") fo(e) && (h = 1);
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
        return fa(n, l, u, t);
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
  function Ei(e, t, n, i) {
    return e = an(7, e, i, t), e.lanes = n, e;
  }
  function fa(e, t, n, i) {
    return e = an(22, e, i, t), e.elementType = le, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ho(e, t, n) {
    return e = an(6, e, null, t), e.lanes = n, e;
  }
  function mo(e, t, n) {
    return t = an(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Um(e, t, n, i, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = za(0), this.expirationTimes = za(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = za(0), this.identifierPrefix = i, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function po(e, t, n, i, l, u, h, k, x) {
    return e = new Um(e, t, n, k, x), t === 1 ? (t = 1, u === !0 && (t |= 8)) : t = 0, u = an(3, null, null, t), e.current = u, u.stateNode = e, u.memoizedState = { element: i, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Tl(u), e;
  }
  function Hm(e, t, n) {
    var i = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: I, key: i == null ? null : "" + i, children: e, containerInfo: t, implementation: n };
  }
  function wd(e) {
    if (!e) return Xn;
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
      if (Bt(n)) return Xu(e, n, t);
    }
    return t;
  }
  function Nd(e, t, n, i, l, u, h, k, x) {
    return e = po(n, i, !0, e, l, u, h, k, x), e.context = wd(null), n = e.current, i = $t(), l = ri(n), u = On(i, l), u.callback = t ?? null, ei(n, u, l), e.current.lanes = l, yr(e, l, i), Ut(e, i), e;
  }
  function ha(e, t, n, i) {
    var l = t.current, u = $t(), h = ri(l);
    return n = wd(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(u, h), t.payload = { element: e }, i = i === void 0 ? null : i, i !== null && (t.callback = i), e = ei(l, t, h), e !== null && (yn(e, l, h, u), Us(e, l, h)), h;
  }
  function ma(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Ed(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function vo(e, t) {
    Ed(e, t), (e = e.alternate) && Ed(e, t);
  }
  function Gm() {
    return null;
  }
  var Cd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ko(e) {
    this._internalRoot = e;
  }
  pa.prototype.render = ko.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ha(e, t, null, null);
  }, pa.prototype.unmount = ko.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Si(function() {
        ha(null, e, null, null);
      }), t[bn] = null;
    }
  };
  function pa(e) {
    this._internalRoot = e;
  }
  pa.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = uu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gn.length && t !== 0 && t < Gn[n].priority; n++) ;
      Gn.splice(n, 0, e), n === 0 && fu(e);
    }
  };
  function yo(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function va(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Td() {
  }
  function Wm(e, t, n, i, l) {
    if (l) {
      if (typeof i == "function") {
        var u = i;
        i = function() {
          var $ = ma(h);
          u.call($);
        };
      }
      var h = Nd(t, i, e, 0, null, !1, !1, "", Td);
      return e._reactRootContainer = h, e[bn] = h.current, Pr(e.nodeType === 8 ? e.parentNode : e), Si(), h;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof i == "function") {
      var k = i;
      i = function() {
        var $ = ma(x);
        k.call($);
      };
    }
    var x = po(e, 0, !1, null, null, !1, !1, "", Td);
    return e._reactRootContainer = x, e[bn] = x.current, Pr(e.nodeType === 8 ? e.parentNode : e), Si(function() {
      ha(t, x, n, i);
    }), x;
  }
  function ka(e, t, n, i, l) {
    var u = n._reactRootContainer;
    if (u) {
      var h = u;
      if (typeof l == "function") {
        var k = l;
        l = function() {
          var x = ma(h);
          k.call(x);
        };
      }
      ha(t, h, e, l);
    } else h = Wm(n, t, e, l, i);
    return ma(h);
  }
  lu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = kr(t.pendingLanes);
          n !== 0 && (Ba(t, n | 1), Ut(t, lt()), (ze & 6) === 0 && (er = lt() + 500, Zn()));
        }
        break;
      case 13:
        Si(function() {
          var i = Rn(e, 1);
          if (i !== null) {
            var l = $t();
            yn(i, e, 1, l);
          }
        }), vo(e, 1);
    }
  }, Va = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = $t();
        yn(t, e, 134217728, n);
      }
      vo(e, 134217728);
    }
  }, ou = function(e) {
    if (e.tag === 13) {
      var t = ri(e), n = Rn(e, t);
      if (n !== null) {
        var i = $t();
        yn(n, e, t, i);
      }
      vo(e, t);
    }
  }, uu = function() {
    return We;
  }, cu = function(e, t) {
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
              var l = Rs(i);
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
  }, us = oo, mr = Si;
  var Qm = { usingClientEntryPoint: !1, Events: [Or, Bi, Rs, cn, Mn, oo] }, Yr = { findFiberByHostInstance: mi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Ym = { bundleType: Yr.bundleType, version: Yr.version, rendererPackageName: Yr.rendererPackageName, rendererConfig: Yr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: V.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = fs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Yr.findFiberByHostInstance || Gm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ya = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ya.isDisabled && ya.supportsFiber) try {
      Qe = ya.inject(Ym), jt = ya;
    } catch {
    }
  }
  return Ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Qm, Ht.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!yo(t)) throw Error(o(200));
    return Hm(e, t, null, n);
  }, Ht.createRoot = function(e, t) {
    if (!yo(e)) throw Error(o(299));
    var n = !1, i = "", l = Cd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = po(e, 1, !1, null, null, n, !1, i, l), e[bn] = t.current, Pr(e.nodeType === 8 ? e.parentNode : e), new ko(t);
  }, Ht.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = fs(t), e = e === null ? null : e.stateNode, e;
  }, Ht.flushSync = function(e) {
    return Si(e);
  }, Ht.hydrate = function(e, t, n) {
    if (!va(t)) throw Error(o(200));
    return ka(null, e, t, !0, n);
  }, Ht.hydrateRoot = function(e, t, n) {
    if (!yo(e)) throw Error(o(405));
    var i = n != null && n.hydratedSources || null, l = !1, u = "", h = Cd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onRecoverableError !== void 0 && (h = n.onRecoverableError)), t = Nd(t, null, e, 1, n ?? null, l, !1, u, h), e[bn] = t.current, Pr(e), i) for (e = 0; e < i.length; e++) n = i[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new pa(t);
  }, Ht.render = function(e, t, n) {
    if (!va(t)) throw Error(o(200));
    return ka(null, e, t, !1, n);
  }, Ht.unmountComponentAtNode = function(e) {
    if (!va(e)) throw Error(o(40));
    return e._reactRootContainer ? (Si(function() {
      ka(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bn] = null;
      });
    }), !0) : !1;
  }, Ht.unstable_batchedUpdates = oo, Ht.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
    if (!va(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ka(e, t, n, !1, i);
  }, Ht.version = "18.3.1-next-f1338f8080-20240426", Ht;
}
var Od;
function rp() {
  if (Od) return xo.exports;
  Od = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), xo.exports = ip(), xo.exports;
}
var $d;
function sp() {
  if ($d) return ga;
  $d = 1;
  var r = rp();
  return ga.createRoot = r.createRoot, ga.hydrateRoot = r.hydrateRoot, ga;
}
var ap = sp();
const lp = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], a = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], c = [64, 59, 55, 50, 45, 40], d = c.at(-1), f = { pentatonic: 15, "3nps": 17 }, p = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], g = ["e", "B", "G", "D", "A", "E"], T = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], j = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], E = {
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
      base: j,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: j,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: j,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: j,
      add: [[5, "4"], [10, "♭7"]],
      hint: "Alennettu 7. aste on tuttu bluesista ja rockista."
    }
  }, _ = 26, b = 72, w = 30, N = 54, B = 34, M = 11, U = (_ + b) / 2, V = w + (c.length - 1) * B + 30, z = (K) => b + K * N, I = (K) => K === 0 ? U : z(K) - N / 2, O = (K) => w + K * B;
  function F(K, te, X) {
    const ve = a.indexOf(r[K][0]) + Number(X.slice(-1)) - 1, D = ve % a.length, ne = o[D] + 12 * Math.floor(ve / a.length), ae = K + te - ne;
    return a[D] + (ae < 0 ? "♭" : "♯").repeat(Math.abs(ae));
  }
  function re(K) {
    return [...K.base, ...K.add].sort((te, X) => te[0] - X[0]);
  }
  function ee(K, te, X) {
    const ve = te + (X ? 1 : 0), D = m[ve % m.length], ne = Math.min(...D.map(([Le]) => Le)), ae = Math.max(...D.map(([, Le]) => Le));
    let we = (K - d % 12 + 12) % 12 - (X ? 8 : 5) + 12 * Math.floor(ve / m.length);
    return ne + we < 0 && (we += 12), ae + we > f.pentatonic && (we -= 12), {
      strings: D.map((Le) => Le.map((Xe) => Xe + we)),
      start: ne + we,
      end: ae + we
    };
  }
  function xe(K, te, X) {
    const ve = X[te], D = (K + ve - d % 12 + 12) % 12, ne = d + D - ve, ae = c.map((de, Ne) => {
      const we = te + (c.length - 1 - Ne) * 3;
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
      const de = ae - 1, Ne = X === "3nps" ? xe(K, de, ne) : ee(K, de, te.base === j), we = D === void 0 ? [Ne] : Ee(Ne, D);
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
    const X = re(te), ve = new Map(X.map(([ne, ae]) => [ne, F(K, ne, ae)])), D = [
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
    const X = K.base.map(([ne]) => (K.root + ne) % 12), ve = c.map((ne) => {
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
              const He = Array(c.length).fill(null);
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
  function y(K, te) {
    const X = q[K + ":" + te];
    if (X) return { frets: X, barre: null };
    let ve = null;
    return S.forEach(({ string: D, openPC: ne, shapes: ae }) => {
      const de = ae[te];
      if (!de) return;
      let Ne = (K - ne + 12) % 12;
      if (Ne + Math.min(...de.filter((Xe) => Xe !== null)) < 0 && (Ne += 12), ve && ve.fret <= Ne) return;
      const we = de.map((Xe) => Xe === null ? null : Ne + Xe), Le = Ne > 0 && de.at(-1) === 0 ? { fret: Ne, from: D, to: de.length - 1 } : null;
      ve = { fret: Ne, frets: we, barre: Le };
    }), ve && { frets: ve.frets, barre: ve.barre };
  }
  function ie(K, { frets: te, barre: X }, ve) {
    const we = [...c].reverse(), Le = te.filter((Ie) => Ie > 0), He = !Le.length || Math.max(...Le) <= 4 && (te.includes(0) || Math.min(...Le) === 1) ? 1 : Math.min(...Le), et = (Ie) => 24 + Ie * 14, st = (Ie) => 30 + (Ie - He) * 18 + 18 / 2, gt = 102;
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
      scaleId: Object.hasOwn(E, D) ? D : te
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
    const et = z(X), st = et + 48, gt = st + 28, Ye = w - 14, Ie = O(c.length - 1) + 14, Ze = Ie - Ye, mt = ne ? 680 : Math.ceil(gt * 0.64), Zt = ve.flatMap((_e) => _e.positions), It = {};
    te.base.forEach(([_e, be]) => It[(K + _e) % 12] = { deg: be, added: !1 }), te.add.forEach(([_e, be]) => It[(K + _e) % 12] = { deg: be, added: !0 });
    const qt = c.map((_e, be) => !!de && de[be] === null), Gt = !!de && He !== null, Lt = T.filter((_e, be) => qt[be]).reverse(), gn = we + ". " + X + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (Lt.length ? " Soittamatta jäävät kielet: " + Lt.join(", ") + "." : "");
    let Ce = '<svg viewBox="0 0 ' + gt + " " + V + '" style="min-width:' + mt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (Xe ? "group" : "img") + '" aria-label="' + gn + '">';
    Ce += '<rect x="' + _ + '" y="' + Ye + '" width="' + (b - _) + '" height="' + Ze + '" rx="6" fill="#2a2338"/>', Ce += '<rect x="' + b + '" y="' + Ye + '" width="' + (et - b) + '" height="' + Ze + '" fill="#231a12"/>', Ce += '<rect x="' + et + '" y="' + Ye + '" width="' + (gt - et - 4) + '" height="' + Ze + '" rx="8" fill="#32251e"/>';
    for (let _e = 1; _e <= X; _e++)
      Ce += '<line x1="' + z(_e) + '" y1="' + Ye + '" x2="' + z(_e) + '" y2="' + Ie + '" stroke="#6f5b47" stroke-width="2"/>';
    Ce += '<rect x="' + (b - 3) + '" y="' + Ye + '" width="6" height="' + Ze + '" rx="2" fill="#d8cbb6"/>', Ce += '<rect x="' + (st - 11) + '" y="' + (Ye + 3) + '" width="22" height="' + (Ze - 6) + '" rx="7" fill="#49434f" stroke="#a49b9d"/>', Ce += '<rect x="' + (st - 4) + '" y="' + (Ye + 7) + '" width="3" height="' + (Ze - 14) + '" rx="1.5" fill="#d8cbb6"/>';
    const on = (Ye + Ie) / 2;
    [3, 5, 7, 9, 15, 17, 19, 21].filter((_e) => _e <= X).forEach((_e) => Ce += '<circle cx="' + I(_e) + '" cy="' + on + '" r="5.5" fill="#7a6550"/>');
    for (let _e = 12; _e <= X; _e += 12)
      Ce += '<circle cx="' + I(_e) + '" cy="' + (on - B) + '" r="5.5" fill="#7a6550"/>', Ce += '<circle cx="' + I(_e) + '" cy="' + (on + B) + '" r="5.5" fill="#7a6550"/>';
    Ce += '<text x="' + U + '" y="' + (V - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Vapaa</text>', Ce += '<text x="' + b + '" y="12" font-size="12" fill="#a89fc4" text-anchor="middle">Satula</text>', Ce += '<text x="' + st + '" y="' + (V - 6) + '" font-size="12" fill="#a89fc4" text-anchor="middle">Talla</text>';
    for (let _e = 1; _e <= X; _e++)
      Ce += '<text x="' + I(_e) + '" y="' + (V - 6) + '" font-size="11" fill="#a89fc4" text-anchor="middle">' + _e + "</text>";
    if (ve.forEach(({ number: _e, positions: be }) => {
      be.forEach((Re) => {
        const Ge = Re.partial ? "box-highlight box-partial" : "box-highlight";
        Ce += '<g class="' + Ge + '" data-box="' + _e + '" aria-hidden="true">';
        const at = Re.strings.find((Nt) => Nt.length), un = (I(at[0]) + I(at.at(-1))) / 2;
        Ce += '<text class="box-number" x="' + un + '" y="12">' + _e + "</text>", Re.strings.forEach((Nt, Rt) => {
          if (!Nt.length) return;
          const Tn = I(Nt[0]) - 16, cn = I(Nt.at(-1)) - I(Nt[0]) + 32;
          Ce += '<rect class="box-band" x="' + Tn + '" y="' + (O(Rt) - 14) + '" width="' + cn + '" height="28" rx="14"/>';
        }), Ce += "</g>";
      });
    }), c.forEach((_e, be) => {
      const Re = 1 + be * 0.45, Ge = O(be), at = qt[be] && !Gt;
      at ? Ce += '<text class="muted-mark" x="' + U + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : qt[be] && He === 0 || (Ce += '<line x1="' + (_ + 4) + '" y1="' + Ge + '" x2="' + (b - 4) + '" y2="' + Ge + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), Ce += "<g" + (at ? ' opacity=".35"' : "") + ">", Ce += '<line x1="' + b + '" y1="' + Ge + '" x2="' + (st + 5) + '" y2="' + Ge + '" stroke="#b9b9c4" stroke-width="' + Re.toFixed(2) + '"/>', Ce += '<circle cx="' + (st + 5) + '" cy="' + Ge + '" r="3" fill="#211c26" stroke="#b9b9c4"/>', Ce += "</g>", Ce += '<text x="13" y="' + (Ge + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + g[be] + "</text>";
    }), de && Ne && Ne.fret >= 1 && Ne.fret <= X) {
      const _e = O(Ne.from), be = O(Ne.to), Re = Math.min(_e, be) - 6, Ge = Math.max(_e, be) + 6;
      Ce += '<rect class="barre-indicator" x="' + (I(Ne.fret) - 7) + '" y="' + Re + '" width="14" height="' + (Ge - Re) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return Xe && (Ce += '<g class="fret-targets">', c.forEach((_e, be) => {
      for (let Re = 0; Re <= X; Re++) {
        const Ge = Re ? T[be] + "-kieli, " + Re + ". nauha" : "vapaa " + T[be] + "-kieli", at = Re ? N : b - _ - 6;
        Ce += '<rect class="fret-target" role="button" tabindex="0" data-string="' + be + '" data-fret="' + Re + '" data-midi="' + (_e + Re) + '" aria-label="' + Ge + '" x="' + (I(Re) - at / 2) + '" y="' + (O(be) - B / 2) + '" width="' + at + '" height="' + B + '" fill="transparent"/>';
      }
    }), Ce += "</g>"), (Le ?? []).forEach(({ string: _e, fret: be, label: Re, kind: Ge }) => {
      Ce += '<g class="octave-note octave-' + Ge + '">', Ce += '<circle cx="' + I(be) + '" cy="' + O(_e) + '" r="' + M + '"/>', Ce += '<text x="' + I(be) + '" y="' + (O(_e) + 3.5) + '" font-size="' + (Re.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + Re + "</text>", Ce += "</g>";
    }), de && (Ce += '<g class="grip-notes">'), (Le ? [] : c).forEach((_e, be) => {
      for (let Re = 0; Re <= X; Re++) {
        const Ge = (_e + Re) % 12;
        if (!(Ge in It) || de && de[be] !== Re || D && !Zt.some(({ strings: cn }) => {
          const Mn = cn[be];
          return Mn.length > 0 && Re >= Mn[0] && Re <= Mn.at(-1);
        })) continue;
        const at = It[Ge], un = at.deg === "1", Nt = at.added ? "#f0a13c" : un ? "#4b2fd6" : "#6d4aff", Rt = at.added ? "#1a1430" : "#fff";
        at.deg === ae && (Ce += '<circle class="focus-note" cx="' + I(Re) + '" cy="' + O(be) + '" r="14.5"/>');
        const Tn = de ? ' data-string="' + (be + 1) + '" data-fret="' + Re + '" data-degree="' + at.deg + '"' : "";
        Ce += "<circle" + Tn + ' cx="' + I(Re) + '" cy="' + O(be) + '" r="' + M + '" fill="' + Nt + '" stroke="' + (un ? "#fff" : "#1a1430") + '" stroke-width="' + (un ? 2.5 : 1) + '"/>', Ce += '<text x="' + I(Re) + '" y="' + (O(be) + 3.5) + '" font-size="' + (at.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Rt + '" text-anchor="middle">' + at.deg + "</text>";
      }
    }), de && (Ce += "</g>"), Gt && qt.forEach((_e, be) => {
      if (!_e) return;
      const Re = I(He), Ge = O(be);
      Ce += '<g class="muted-mark grip-mute" data-string="' + (be + 1) + '" data-fret="' + He + '">', Ce += '<circle cx="' + Re + '" cy="' + Ge + '" r="9" fill="' + (He === 0 ? "#2a2338" : "#231a12") + '"/>', Ce += '<text x="' + Re + '" y="' + (Ge + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', Ce += "</g>";
    }), Ce += "</svg>", Ce;
  }
  return {
    CHROM: r,
    OPEN_PITCHES: c,
    PENT_MAJ: j,
    SCALES: E,
    noteName: F,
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
globalThis.MusicMapFretboard = lp;
function No(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function op(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function up(r) {
  const a = op(r), o = Math.round(a), c = (a - o) * 100;
  return { midi: o, cents: c };
}
const De = globalThis.MusicMapFretboard, Be = (r) => (r % 12 + 12) % 12, cp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], dp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], Pe = (r, a = !1, o = !1) => (a ? dp : cp)[Be(r)] + (o ? Math.floor(r / 12) - 1 : ""), ui = (r) => De.CHROM[Be(r)], ts = (r, a, o) => De.noteName(Be(r), a, o);
function fp(r, a) {
  const o = Math.floor(r / 12) - 1;
  return a[0] === "B" && Be(r) < 2 ? o - 1 : a[0] === "C" && Be(r) > 9 ? o + 1 : o;
}
const Xt = ["ohut E", "B", "G", "D", "A", "paksu E"], qo = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Tf = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], hp = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], _i = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Fe = (r, a) => ({ string: r, fret: a, midi: De.OPEN_PITCHES[r] + a });
function fr(r, a, o) {
  return [...r].sort((c, d) => c - d).flatMap((c) => Array.from({ length: Math.max(0, o - a + 1) }, (d, f) => Fe(c, a + f)));
}
const Ue = (r) => `${r.string}:${r.fret}`, Mi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Mf = (r, a) => a === "maj" ? `${ui(r)}-duurisointu` : a === "min" ? `${ui(r)}-mollisointu` : `${ui(r)}7-sointu`, ns = [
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
], Fd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function _f(r, a) {
  const o = Fd[a] ?? Fd.E, c = Be(r - o.root);
  return o.frets.flatMap((d, f) => d === null ? [] : [Fe(f, d + c)]);
}
const Oo = "writes", bf = "writeRevision", Af = "writeId", Pf = 2e3, ba = 2e3, mp = 5e3;
let Ci;
function pp() {
  if (Ci) return Ci;
  const r = new Promise((a, o) => {
    let c = !0;
    const d = () => {
      c = !1, clearTimeout(p);
    }, f = (g) => {
      d(), o(new Error(g));
    }, p = setTimeout(() => f("Selaintietokanta ei vastannut."), ba), m = () => f("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const g = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      g.onupgradeneeded = () => {
        c ? g.result.createObjectStore(Oo) : g.transaction?.abort();
      }, g.onsuccess = () => {
        const T = g.result;
        if (!c) {
          T.close();
          return;
        }
        d(), T.onversionchange = T.onclose = () => {
          T.close(), Ci === r && (Ci = void 0);
        }, a(T);
      }, g.onerror = g.onblocked = m;
    } catch {
      m();
    }
  });
  return Ci = r, r.catch(() => {
    Ci === r && (Ci = void 0);
  }), r;
}
function ir(r) {
  try {
    const a = JSON.parse(r ?? "null"), o = a?.[bf];
    return {
      version: a?.version,
      id: a?.[Af],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function vp(r, a, o) {
  return a === void 0 ? r : { ...r, [bf]: a, [Af]: o };
}
function kp(r) {
  return r ? "revision" in r ? { last: { ...r, version: ir(r.raw ?? null).version } } : r : {};
}
function Aa(r, a) {
  return r.revision === a.revision && r.id === a.id;
}
function In() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function wa(r, a, o, c) {
  return new Promise((d, f) => {
    const p = o - Date.now();
    if (p <= 0) {
      f(In());
      return;
    }
    const m = r.transaction(Oo, "readwrite", { durability: "strict" });
    let g = !0, T;
    const v = () => {
      g = !1, clearTimeout(E);
    }, j = (_) => {
      if (g) {
        v();
        try {
          m.abort();
        } catch {
        }
        f(_);
      }
    }, E = setTimeout(() => j(In()), p);
    m.oncomplete = () => {
      g && (v(), d(T));
    }, m.onabort = () => {
      g && (v(), f(m.error ?? In()));
    };
    try {
      const _ = m.objectStore(Oo), b = _.get(a);
      b.onsuccess = () => {
        if (g) {
          if (Date.now() >= o) {
            j(In());
            return;
          }
          try {
            T = c(kp(b.result), _);
          } catch (w) {
            j(w);
          }
        }
      };
    } catch (_) {
      j(_);
    }
  });
}
function yp(r) {
  return { revision: r.revision, id: r.id, version: r.version, writtenAt: r.writtenAt };
}
function gp(r, a, o) {
  setTimeout(() => {
    wa(r, a, Date.now() + ba, (c, d) => {
      c.last && Aa(c.last, o) && d.put({ ...c, last: yp(c.last) }, a);
    }).catch(() => {
    });
  }, Pf);
}
function Id(r, a) {
  if (!a) return r;
  if (r === null) return;
  const o = ir(r);
  if (!(o.revision === void 0 ? r === a.predecessor : o.revision < a.revision || o.revision === a.revision && !Aa(a, o))) return r;
  if (o.version !== a.version) return;
  const d = Date.now() - a.writtenAt;
  if (a.raw !== void 0 && d >= 0 && d <= Pf) return a.raw;
}
async function jp(r, a, o, c) {
  const d = Date.now() + ba, f = crypto.randomUUID();
  let p;
  for (; !p; )
    p = await wa(r, a, d, (g, T) => {
      const v = o(), j = ir(v);
      let E = g.last;
      if (g.intent) {
        if (!Aa(g.intent, j)) return;
        E = { ...g.intent, version: j.version, writtenAt: Date.now() };
      }
      const _ = Id(v, E);
      if (_ === void 0) return;
      const b = Math.max(E?.revision ?? 0, ir(_).revision ?? 0) + 1;
      if (!Number.isSafeInteger(b)) throw In();
      const w = { revision: b, id: f };
      return T.put({ last: E, intent: w }, a), w;
    }), p || await new Promise((g) => setTimeout(g, 25));
  let m = !1;
  try {
    const g = await wa(r, a, d, (T, v) => {
      if (T.intent?.id !== p.id) throw In();
      const j = o(), E = Id(j, T.last);
      if (E === void 0) throw In();
      const _ = ir(E);
      if ((_.revision ?? 0) >= p.revision) throw In();
      m = !0;
      const b = c(E, p.revision, p.id);
      if (b === void 0) {
        v.put({ last: T.last }, a);
        return;
      }
      const w = ir(b);
      if (!Aa(p, w)) throw In();
      const N = E !== j ? T.last?.predecessor : _.revision === void 0 ? j ?? void 0 : void 0, B = { ...p, raw: b, predecessor: N, version: w.version, writtenAt: Date.now() };
      return v.put({ last: B }, a), B;
    });
    g && gp(r, a, g);
  } catch (g) {
    throw m || wa(r, a, Date.now() + ba, (T, v) => {
      T.intent?.id === p.id && v.put({ last: T.last }, a);
    }).catch(() => {
    }), g;
  }
}
async function xp(r, a, o, c) {
  async function d() {
    await jp(await pp(), r, a, o);
  }
  if (!c) return d();
  const f = new AbortController();
  let p = !1, m;
  try {
    await new Promise((g, T) => {
      m = setTimeout(() => {
        T(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), f.abort();
      }, mp), c.request(r, { signal: f.signal }, () => {
        if (!f.signal.aborted)
          return p = !0, clearTimeout(m), d().then(g, T);
      }).catch(T);
    });
  } catch (g) {
    if (clearTimeout(m), p || f.signal.aborted) throw g;
    await d();
  }
}
const Na = {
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
}, Oa = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, oi = (r, a, o, c) => typeof r == "number" && Number.isFinite(r) ? Math.max(a, Math.min(o, r)) : c, En = (r, a, o) => a.includes(r) ? r : o;
function is(r) {
  const a = { ...Na };
  a.mode = En(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], a.mode), a.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, c) => o - c) : a.strings, a.strings.length || (a.strings = [...Na.strings]), a.min = Math.round(oi(r.min, 0, 24, a.min)), a.max = Math.round(oi(r.max, a.min, 24, Math.max(a.min, a.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (a[o] = r[o]);
  return a.check = En(r.check, ["class", "pitch"], a.check), a.input = En(r.input, ["mic", "board"], a.input), a.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : a.rounds, a.root = Math.round(oi(r.root, 0, 11, a.root)), a.scale = typeof r.scale == "string" && Object.hasOwn(De.SCALES, r.scale) ? r.scale : a.scale, a.box = Math.round(oi(r.box, 0, 5, a.box)), a.order = En(r.order, ["random", "up", "down"], a.order), a.chord = En(r.chord, ["maj", "min", "dom7"], a.chord), a.chordTone = En(r.chordTone, ["build", "random", "1", "3", "5", "7"], a.chordTone), a.chord !== "dom7" && a.chordTone === "7" && (a.chordTone = "build"), a.shape = En(r.shape, ["C", "A", "G", "E", "D"], a.shape), a.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, c) => o - c) : a.intervals, a.intervals.length || (a.intervals = [...Na.intervals]), a.direction = En(r.direction, ["up", "down", "both"], a.direction), a.hints = En(r.hints, ["off", "always", "fade"], a.hints), a.activity = En(r.activity, ["play", "degree"], a.activity), a.minRms = oi(r.minRms, 1e-3, 0.15, a.minRms), a.clarity = oi(r.clarity, 0.85, 0.99, a.clarity), a.stability = oi(r.stability, 120, 800, a.stability), a.cents = oi(r.cents, 10, 45, a.cents), a.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", a;
}
function Sp(r, a) {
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
  return is(c);
}
function wp(r) {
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
const bi = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Dn = (r) => r.mode === "scale" && r.order !== "random", Lf = (r) => ["note", "degree"].includes(bi(r)) ? "class" : Dn(r) ? "pitch" : r.check, ja = (r) => bi(r) === "mic", Eo = "musiikin-kartta:harjoittelu", Rf = 3, $o = () => ({ version: Rf, settings: { ...Na }, stats: {}, recent: [], sessions: [] }), Of = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, ln = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function Np(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((a) => ln(r[a])) && r.correct <= r.attempts && (r.errors === void 0 || ln(r.errors)) && (r.ema === void 0 || ln(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || ln(r.emaMs));
}
function Ep(r) {
  return !!r && typeof r.id == "string" && ln(r.count) && ln(r.first) && r.first <= r.count && ln(r.ms) && ln(r.at) && (r.solo === void 0 || ln(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || ln(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Dd(r) {
  if (!r) return $o();
  const a = JSON.parse(r);
  if (!a || ![1, 2, 3].includes(a.version) || !a.stats || typeof a.stats != "object" || Array.isArray(a.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(a.stats).some((p) => !Np(p))) throw new Error("Virheellisiä tilastoja");
  if (a.recent !== void 0 && (!Array.isArray(a.recent) || a.recent.some((p) => !p || typeof p.id != "string" || !ln(p.ms)))) throw new Error("Virheellisiä tuloksia");
  if (a.sessions !== void 0 && (!Array.isArray(a.sessions) || a.sessions.some((p) => !Ep(p)))) throw new Error("Virheellisiä kierroksia");
  const o = a.version < 3, c = is(a.settings ?? {}), d = o && a.settings?.hints !== "always" && a.settings?.hints !== "off";
  d && (c.hints = "off");
  const f = {
    version: Rf,
    settings: c,
    stats: Object.fromEntries(Object.entries(a.stats).map(([p, m]) => [p, { ...m, errors: m.errors ?? 0 }])),
    recent: (a.recent ?? []).slice(-500),
    sessions: (a.sessions ?? []).slice(-200)
  };
  return (d || a.notice === "hints-default") && (f.notice = "hints-default"), ln(a.replacedAt) && (f.replacedAt = a.replacedAt), f;
}
const zd = 2500, Cp = 8e3, Bd = 0.3, rs = (r) => r.ema ?? r.correct / r.attempts, ss = (r) => r.emaMs ?? r.totalMs / r.attempts;
function eu(r) {
  if (!r?.attempts) return null;
  const a = Math.max(0, Math.min(1, 1 - (ss(r) - zd) / (Cp - zd)));
  return rs(r) * 0.65 + a * 0.35;
}
function Tp(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - eu(r)) * 3;
}
class Vd {
  constructor(a, o) {
    this.storage = a, this.locks = o, this.refresh();
  }
  storage;
  locks;
  data = $o();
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
      return this.storage?.getItem(Eo) ?? null;
    } catch {
      return this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.", this.saved;
    }
  }
  refresh(a = this.current()) {
    if (this.writable)
      try {
        a !== this.saved && (this.data = Dd(a), this.saved = a);
      } catch {
        this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.";
      }
  }
  save(a, o) {
    if (this.writable)
      try {
        if (!this.storage) throw new Error("Ei tallennusta");
        const c = JSON.stringify(vp(this.data, a, o));
        return this.storage.setItem(Eo, c), this.saved = c, this.warning = "", c;
      } catch {
        this.warning = "Selaintallennus ei onnistu. Tämän käynnin tulokset säilyvät vain sivun aukiolon ajan. Voit ladata varmuuskopion.";
      }
  }
  edit(a) {
    const o = (c, d, f) => {
      this.refresh(c);
      const p = a() === !1 ? void 0 : this.save(d, f);
      return this.listeners.forEach((m) => m()), p;
    };
    if (!this.storage || !this.locks && typeof window > "u") {
      o(this.current());
      return;
    }
    return xp(Eo, () => this.current(), o, this.locks).catch(() => {
      this.warning = "Selaintallennusta ei voitu vahvistaa. Tarkista harjoitustulokset ennen sivulta poistumista.", this.listeners.forEach((c) => c());
    });
  }
  settings(a, o = this.data.settings) {
    const c = Object.keys(a).filter((f) => JSON.stringify(a[f]) !== JSON.stringify(o[f])), d = Object.fromEntries(c.map((f) => [f, a[f]]));
    return this.edit(() => {
      this.data.settings = is({ ...this.data.settings, ...d });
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
      const c = Of(a), d = this.data.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, f = Number(a.first), p = {
        attempts: d.attempts + 1,
        correct: d.correct + f,
        errors: d.errors + a.errors,
        totalMs: d.totalMs + a.ms,
        lastSeen: a.at,
        ema: d.attempts ? rs(d) + Bd * (f - rs(d)) : f,
        emaMs: d.attempts ? ss(d) + Bd * (a.ms - ss(d)) : a.ms
      };
      Object.defineProperty(this.data.stats, c, { value: p, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, a].slice(-500), this.putSession(o?.(this.data.replacedAt));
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
    const o = Dd(a);
    return this.edit(() => {
      this.data = { ...o, replacedAt: Date.now() }, this.writable = !0, this.warning = "";
    });
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    return this.edit(() => {
      this.data = { ...$o(), settings: this.data.settings, replacedAt: Date.now() }, this.writable = !0;
    });
  }
}
const Mp = 4e3, Kd = 12, _p = 1500;
function bp(r, a) {
  const o = r.left + r.stickyLeft, c = r.right;
  let d = 0;
  if (a.left < o ? d = a.left - o - Kd : a.right > c && (d = a.right - c + Kd), d === 0) return null;
  const f = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + d));
  return Math.abs(f - r.scrollLeft) < 1 ? null : f;
}
function Ap(r, a) {
  return a.right <= r.left + r.stickyLeft || a.left >= r.right;
}
function $f(r, a, o, { stickySelector: c, enabled: d = !0, playback: f } = {}) {
  const p = A.useRef(0), m = A.useRef(!1), g = A.useRef(""), T = A.useRef(0), v = A.useRef(f);
  A.useEffect(() => {
    const j = r.current;
    if (!j || !d) return;
    const E = () => {
      p.current = Date.now() + Mp;
    }, _ = () => {
      m.current = !0, E();
    }, b = () => {
      m.current && (m.current = !1, E());
    }, w = (N) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(N.key) && E();
    };
    return j.addEventListener("pointerdown", _, { passive: !0 }), j.addEventListener("touchstart", _, { passive: !0 }), j.addEventListener("wheel", E, { passive: !0 }), j.addEventListener("keydown", w), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      j.removeEventListener("pointerdown", _), j.removeEventListener("touchstart", _), j.removeEventListener("wheel", E), j.removeEventListener("keydown", w), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [r, d]), A.useLayoutEffect(() => {
    const j = f !== void 0 && !!f && f !== v.current;
    v.current = f, j && !m.current && (p.current = 0);
  }, [f]), A.useLayoutEffect(() => {
    f === void 0 && g.current === "" && o !== "" && Date.now() - T.current > _p && !m.current && (p.current = 0), g.current !== "" && o === "" && (T.current = Date.now()), g.current = o;
    const j = r.current;
    if (!j || !d || !o || m.current || Date.now() < p.current) return;
    const E = j.querySelector(a);
    if (!E) return;
    const _ = j.getBoundingClientRect(), b = E.getBoundingClientRect(), w = c ? j.querySelector(c) : null, N = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, B = {
      left: _.left,
      right: _.left + j.clientWidth,
      scrollLeft: j.scrollLeft,
      maxScroll: j.scrollWidth - j.clientWidth,
      stickyLeft: N
    }, M = bp(B, b);
    if (M === null) return;
    const V = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Ap(B, b);
    typeof j.scrollTo == "function" ? j.scrollTo({ left: M, behavior: V ? "auto" : "smooth" }) : j.scrollLeft = M;
  }, [r, a, o, c, d, f]);
}
const Pp = /* @__PURE__ */ new Set([3, 5, 7, 9, 15, 17, 19, 21]), Lp = ["e", "B", "G", "D", "A", "E"];
function Ff({ string: r }) {
  return /* @__PURE__ */ s.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ s.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ s.jsx("strong", { children: Lp[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ s.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ s.jsx("small", { children: "paksuin" }) : null
  ] });
}
const If = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Rp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Df({ min: r, max: a }) {
  return /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { children: [
    /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: a - r + 1 }, (o, c) => {
      const d = r + c;
      return /* @__PURE__ */ s.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ s.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Pp.has(d) ? /* @__PURE__ */ s.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function ci({ area: r, marks: a = [], mutedStrings: o = [], disabled: c = !1, onAnswer: d, caption: f = "Otelauta", follow: p = "hints", playback: m }) {
  const g = { "--cols": r.max - r.min + 1 }, { strings: T, min: v, max: j } = r, [E, _] = A.useState({ string: Math.min(...T), fret: v }), b = A.useRef(null), w = new Map(a.map((z) => [Ue(z), z])), N = a.map((z) => `${Ue(z)}${z.kind}`).join(",");
  A.useEffect(() => {
    if (p !== "hints") return;
    const z = b.current, I = z?.querySelector(".target, .anchor");
    z && I && (z.scrollLeft += I.getBoundingClientRect().left - z.getBoundingClientRect().left - z.clientWidth / 2 + I.clientWidth / 2);
  }, [N, p]), A.useEffect(() => {
    p === "playing" && b.current && (b.current.scrollLeft = 0);
  }, [p, v, j]);
  const B = a.find((z) => z.kind === "playing");
  $f(b, ".playing", B ? Ue(B) : "", { stickySelector: "tbody th", enabled: p === "playing", playback: m });
  const [M, U] = A.useState({ left: !1, right: !1 });
  A.useEffect(() => {
    const z = b.current;
    if (!z) return;
    const I = () => {
      const F = z.scrollLeft > 2, re = z.scrollLeft + z.clientWidth < z.scrollWidth - 2;
      U((ee) => ee.left === F && ee.right === re ? ee : { left: F, right: re });
    };
    I(), z.addEventListener("scroll", I, { passive: !0 });
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(I);
    return O?.observe(z), () => {
      z.removeEventListener("scroll", I), O?.disconnect();
    };
  }, [N, v, j]);
  const V = T.includes(E.string) && E.fret >= v && E.fret <= j ? E : { string: Math.min(...T), fret: v };
  return /* @__PURE__ */ s.jsxs("div", { className: "fret-wrap" + (M.left ? " more-left" : "") + (M.right ? " more-right" : ""), children: [
    (M.left || M.right) && /* @__PURE__ */ s.jsxs("p", { className: "fret-scroll-hint", children: [
      M.left && /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      M.left && M.right ? "molemmilla puolilla" : M.right ? "oikealla" : "vasemmalla",
      M.right && /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ s.jsx("div", { ref: b, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ s.jsxs("table", { className: "practice-board", style: g, children: [
      /* @__PURE__ */ s.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ s.jsx(Df, { min: v, max: j }),
      /* @__PURE__ */ s.jsx("tbody", { children: De.OPEN_PITCHES.map((z, I) => /* @__PURE__ */ s.jsxs("tr", { className: T.includes(I) ? "" : "unused", style: If(I), children: [
        /* @__PURE__ */ s.jsxs("th", { scope: "row", "aria-label": `${I + 1}. kieli: ${Xt[I]}${o.includes(I) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ s.jsx(Ff, { string: I }),
          o.includes(I) && /* @__PURE__ */ s.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        fr([I], v, j).map((O) => {
          const F = w.get(Ue(O)), re = `${Xt[I]}-kieli, ${_i(O.fret)}`;
          return /* @__PURE__ */ s.jsx("td", { className: `${O.fret === 0 ? "open-fret " : ""}${F ? F.kind === "answer" ? "target" : F.kind : ""}`, children: /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "data-string": I,
              "data-fret": O.fret,
              tabIndex: V.string === I && V.fret === O.fret ? 0 : -1,
              onFocus: () => _(O),
              onKeyDown: (ee) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) return;
                ee.preventDefault();
                const xe = [...T].sort((H, ue) => H - ue), Ee = xe.indexOf(I), J = ee.key === "ArrowUp" ? xe[Math.max(0, Ee - 1)] : ee.key === "ArrowDown" ? xe[Math.min(xe.length - 1, Ee + 1)] : I, ce = ee.key === "Home" ? v : ee.key === "End" ? j : Math.max(v, Math.min(j, O.fret + (ee.key === "ArrowRight" ? 1 : ee.key === "ArrowLeft" ? -1 : 0)));
                ee.currentTarget.closest("table")?.querySelector(`button[data-string="${J}"][data-fret="${ce}"]`)?.focus();
              },
              disabled: c || !T.includes(I),
              "aria-label": re + (F ? `, ${Rp[F.kind]}${F.label ? " " + F.label : ""}` : ""),
              onClick: () => d?.(O),
              children: F ? /* @__PURE__ */ s.jsx("span", { className: "dot", children: F.label || "●" }) : null
            }
          ) }, O.fret);
        })
      ] }, I)) })
    ] }) })
  ] });
}
function Op({ area: r, stats: a, input: o, check: c, flats: d }) {
  const { strings: f, min: p, max: m } = r, g = `${o}:${c}:solo:notes:`;
  return /* @__PURE__ */ s.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ s.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - p + 1 }, children: [
    /* @__PURE__ */ s.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ s.jsx(Df, { min: p, max: m }),
    /* @__PURE__ */ s.jsx("tbody", { children: De.OPEN_PITCHES.map((T, v) => /* @__PURE__ */ s.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: If(v), children: [
      /* @__PURE__ */ s.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${Xt[v]}`, children: /* @__PURE__ */ s.jsx(Ff, { string: v }) }),
      fr([v], p, m).map((j) => {
        const E = Object.hasOwn(a, g + Ue(j)) ? a[g + Ue(j)] : void 0, _ = eu(E), b = _ === null ? "unseen" : E.attempts < 3 ? "few" : _ >= 0.8 ? "strong" : _ >= 0.5 ? "growing" : "weak", w = `${Xt[v]}-kieli, ${_i(j.fret)}, ${Pe(j.midi, d)}`, N = E ? `${Math.round(_ * 100)} %, ${E.correct}/${E.attempts} heti oikein, viime aikoina ${Math.round(rs(E) * 100)} % ja ${(ss(E) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ s.jsxs("td", { className: `${j.fret === 0 ? "open-fret " : ""}${b}`, title: `${w}: ${N}`, children: [
          /* @__PURE__ */ s.jsx("span", { "aria-hidden": "true", children: _ === null ? "·" : E.attempts < 3 ? "?" : Math.round(_ * 100) }),
          /* @__PURE__ */ s.jsxs("span", { className: "sr-only", children: [
            w,
            ": ",
            N
          ] })
        ] }, j.fret);
      })
    ] }, v)) })
  ] }) });
}
const $p = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", $a = (r) => r.mode === "scale" ? De.scaleNotes(De.SCALES[r.scale]) : Mi[r.mode === "caged" ? "maj" : r.chord].tones, zf = (r) => De.fingeringBoxes(r.root, De.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Ai(r) {
  if (r.mode === "caged") {
    const a = _f(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...a), max: Math.max(...a), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const a = zf(r);
    return { strings: r.strings, min: a.start, max: a.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function Fp(r) {
  const a = Ai(r);
  return a.fixed ? { ...a, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, a.min - 1), max: Math.min(24, a.max + 1) } : a;
}
function ls(r) {
  const a = Ai(r), o = fr(a.strings, a.min, a.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((f) => r.accidentals || ![1, 3, 6, 8, 10].includes(Be(f.midi)));
  if (r.mode === "caged") {
    const f = new Set(_f(r.root, r.shape).map(Ue));
    return o.filter((p) => f.has(Ue(p)));
  }
  if (r.mode === "interval") return o;
  const c = o.filter((f) => $a(r).some(([p]) => Be(f.midi - r.root) === p));
  if (r.mode !== "scale" || !r.box) return c;
  const d = zf(r);
  return c.filter((f) => {
    const p = d.strings[f.string];
    return p.length > 0 && f.fret >= p[0] && f.fret <= p.at(-1);
  });
}
function Bf(r, a) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((c) => r.intervals.map((d) => ({
    iv: d,
    direction: c,
    pairs: a.flatMap((f) => a.filter((p) => p.midi === f.midi + (c === "down" ? -d : d)).map((p) => ({ reference: f, target: p })))
  }))).filter((c) => c.pairs.length);
}
function Ip(r) {
  const a = $a(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? a : a.filter(([, o]) => o.endsWith(r.chordTone));
}
function Fo(r) {
  const a = ls(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!a.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const c = Ip(r).filter(([d]) => !a.some((f) => Be(f.midi - r.root) === d));
  return c.length ? `Valitulta alueelta puuttuu soinnun ${c.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !Bf(r, a).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Dn(r) && new Set(a.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Dp(r, a) {
  const o = [...new Map([...a].sort((c, d) => c.midi - d.midi || c.string - d.string).map((c) => [c.midi, c])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function Vf(r) {
  return Dn(r) ? new Set(ls(r).map((a) => a.midi)).size : r.rounds;
}
function zp(r, a) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? a <= 3 ? 2 : a <= 6 ? 1 : 0 : 0;
}
function nr(r, a, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const c = a.reduce((p, m) => p + m, 0), d = Math.min(0.999999999, Math.max(0, o()));
  if (!(c > 0)) return r[Math.floor(d * r.length)];
  let f = d * c;
  for (let p = 0; p < r.length; p++)
    if (f -= a[p], f < 0) return r[p];
  return r.at(-1);
}
const Ud = (r, a) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${a}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${a}:${r.activity}` : `scale:${r.root}:${r.scale}:${a}:${r.activity}`;
function Ti(r, a) {
  const o = r.filter((c) => !a(c));
  return o.length ? o : r;
}
function Bp(r, a, o = {}, c, d = Math.random) {
  const f = Fo(r);
  if (f) throw new Error(f);
  const p = Lf(r), m = bi(r), g = p === "pitch", T = (O) => r.weak ? Tp(o[Of({ input: m, check: p, hint: !1, item: O })]) : 1, v = (O) => nr(O, O.map(() => 1), d), j = ls(r), E = { check: p, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const O = Ti(j, (ee) => !!c && Ue(ee) === Ue(c.position)), F = nr(O, O.map((ee) => T(`notes:${Ue(ee)}`)), d), re = Pe(F.midi, r.flats, g);
    return {
      ...E,
      position: F,
      midi: F.midi,
      name: re,
      item: `notes:${Ue(F)}`,
      prompt: `Etsi ${re} ${qo[F.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const O = (xe) => `ear-note:${Be(xe.midi)}${r.reference ? ":ref" : ""}`, F = Ti(j, (xe) => !!c && Be(xe.midi) === Be(c.midi)), re = nr(F, F.map((xe) => T(O(xe))), d), ee = r.reference ? 57 + 12 * Math.round((re.midi - 57) / 12) : void 0;
    return {
      ...E,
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
    const O = Ti(j, (re) => !!c && re.midi === c.midi), F = nr(O, O.map((re) => T(`repeat:${re.midi}`)), d);
    return {
      ...E,
      position: F,
      midi: F.midi,
      name: Pe(F.midi, r.flats, !0),
      item: `repeat:${F.midi}`,
      sound: [F.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const O = Ti(Bf(r, j), (ee) => c?.interval === ee.iv && c?.direction === ee.direction), F = nr(O, O.map((ee) => T(`interval:${ee.iv}:${ee.direction}`)), d), re = v(Ti(F.pairs, (ee) => c?.reference === ee.reference.midi));
    return {
      ...E,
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
  const _ = $a(r);
  let b, w = 0;
  if (Dn(r)) {
    const O = Dp(r, j);
    w = O.length, b = O[a % O.length];
  } else {
    const O = _.filter(([ee]) => j.some((xe) => Be(xe.midi - r.root) === ee)), F = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [_[a % _.length]] : _.filter(([, ee]) => ee.endsWith(r.chordTone)) : Ti(O, ([ee]) => c?.interval === ee), [re] = nr(F, F.map(([ee]) => T(Ud(r, ee))), d);
    b = v(Ti(j.filter((ee) => Be(ee.midi - r.root) === re), (ee) => !!c && Ue(ee) === Ue(c.position)));
  }
  const N = Be(b.midi - r.root), B = _.find(([O]) => O === N)[1], M = ts(r.root, N, B), U = g ? M + fp(b.midi, M) : M, V = r.mode === "scale" ? `${ui(r.root)}-${De.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${ui(r.root)}-duurisointu, ${r.shape}-muoto` : Mf(r.root, r.chord), z = r.mode !== "caged" && r.activity === "degree", I = z ? `${V}: mikä aste on ${M}?` : w ? `${V} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${a % w + 1}/${w}: ${B}. aste (${U}).` : `${V}: etsi ${B}. aste${g ? ` (${U})` : ""}.`;
  return {
    ...E,
    position: b,
    midi: b.midi,
    name: U,
    item: Ud(r, N),
    prompt: I,
    degree: B,
    interval: N,
    choices: z ? "degree" : "position"
  };
}
function Io(r, a, o) {
  return Number.isInteger(a) && (o === "class" ? Be(r) === Be(a) : r === a);
}
function Kf(r, a, o) {
  return Io(a.midi, o.midi, a.check) ? r.mode === "notes" ? o.string === a.position.string : $p(r) ? ls(r).some((c) => Ue(c) === Ue(o)) : !0 : !1;
}
function Vp(r, a) {
  const o = Ai(r);
  return fr(o.strings, o.min, o.max).filter((c) => Kf(r, a, c));
}
const Mt = (r, a, o) => ({ ...r, label: a, kind: o }), Kp = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function Up(r, a, o) {
  if (o <= 0) return { marks: [], text: "" };
  const c = o >= 2, d = Ai(r), f = fr(d.strings, d.min, d.max), p = Vp(r, a);
  if (r.mode === "notes") {
    if (c) return { marks: p.map((B) => Mt(B, a.name, "answer")), text: `${a.name} on ${Tf[a.position.string]}: ${_i(a.position.fret)}.` };
    const w = f.find((B) => B.string === a.position.string), N = Pe(w.midi, r.flats);
    return {
      marks: [Mt(w, N, "anchor")],
      text: `Apupiste: ${hp[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${N}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return c ? { marks: [Mt(a.position, a.name, "answer")], text: `Sävel on ${a.name}.` } : { marks: [Mt(a.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${Xt[a.position.string]}-kieli, ${_i(a.position.fret)}.` };
  if (r.mode === "repeat")
    return c ? { marks: p.map((w) => Mt(w, Pe(w.midi, r.flats, a.check === "pitch"), "answer")), text: `Sävel on ${a.name}.` } : { marks: [], text: `Sävel löytyy ${qo[a.position.string]}.` };
  if (r.mode === "interval") {
    const w = Pe(a.reference, r.flats, !0), N = f.filter((B) => B.midi === a.reference).map((B) => Mt(B, w, "anchor"));
    return c ? {
      marks: [...N, ...p.map((B) => Mt(B, Pe(B.midi, r.flats, !0), "answer"))],
      text: `${Kp(ns[a.interval])} ${a.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${a.name}.`
    } : { marks: N, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${a.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = ls(r), g = $a(r), T = (w) => g.find(([N]) => N === Be(w.midi - r.root))?.[1] ?? "", v = ts(r.root, a.interval, a.degree), j = m.filter((w) => Be(w.midi - r.root) === 0), E = (w) => p.some((N) => Ue(N) === Ue(w)), _ = `${a.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return c ? { marks: m.map((w) => Mt(w, T(w), E(w) ? "answer" : "shape")), text: _ } : { marks: m.map((w) => Mt(w, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${a.degree}. aste?` };
  const b = r.mode === "scale" ? "asteikon" : "soinnun";
  if (a.choices === "degree") {
    const w = m.filter((N) => Be(N.midi) === Be(a.midi));
    return c ? { marks: [...(a.interval === 0 ? [] : j).map((N) => Mt(N, "1", "anchor")), ...w.map((N) => Mt(N, a.degree, "answer"))], text: `${v} on ${a.degree}. aste.` } : a.interval === 0 ? { marks: w.map((N) => Mt(N, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...j.map((N) => Mt(N, "1", "anchor")), ...w.map((N) => Mt(N, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return c ? { marks: [...j.filter((w) => !E(w)).map((w) => Mt(w, "1", "anchor")), ...p.map((w) => Mt(w, a.degree, "answer"))], text: _ } : a.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${ui(r.root)}.` } : { marks: j.map((w) => Mt(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${a.degree}. aste on ${a.interval} puoliaskelta perussävelen yläpuolella.` };
}
class Hp {
  constructor(a, o, c, d = () => performance.now(), f = Math.random) {
    this.settings = a, this.stats = o, this.record = c, this.now = d, this.random = f, this.total = Vf(a);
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
      this.question = Bp(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = zp(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    if (!(o === "degree" ? a === f.interval : o === "note" ? Io(f.midi, a, "class") : o === "board" ? !!c && Kf(this.settings, f, c) : Io(f.midi, a, f.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? c : void 0, g = {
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
    return m ? g.position = Ue(m) : this.settings.mode === "notes" && (g.position = Ue(f.position)), this.results.push(g), this.record(g), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function Do(r) {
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
const zo = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], ar = (r) => zo.find(([a]) => a === r)?.[1] ?? r;
function Ft({ label: r, children: a }) {
  const o = A.useId();
  return /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ s.jsx("label", { htmlFor: o, children: r }),
    A.cloneElement(a, { id: o })
  ] });
}
function Hd({ legend: r, name: a, value: o, options: c, onChange: d, disabled: f }) {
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
function Gd(r) {
  const a = Ai(r), o = Vf(r), c = bi(r), d = c === "mic" ? "soita kitaralla" : c === "board" ? "vastaa otelaudalta" : c === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = a.fixed === "shape" ? `${r.shape}-muoto, nauhat ${a.min}–${a.max}` : a.fixed === "box" ? `boksi ${r.box}, nauhat ${a.min}–${a.max}` : `nauhat ${a.min}–${a.max}`, p = a.strings.length === 6 ? "" : ` · kielet ${a.strings.map((m) => m + 1).join(", ")}`;
  return `${Oa[r.hints].title} · ${d} · ${Dn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${p}`;
}
function Wd({ s: r, change: a, locked: o, problem: c }) {
  const d = A.useId(), f = (v, j) => a({ ...r, [v]: j }), p = Ai(r), m = bi(r) === "note" || bi(r) === "degree", g = ["scale", "chord", "caged"].includes(r.mode), T = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ s.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ s.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ s.jsx(Ft, { label: "Harjoitus", children: /* @__PURE__ */ s.jsx("select", { value: r.mode, onChange: (v) => f("mode", v.target.value), children: zo.map(([v, j]) => /* @__PURE__ */ s.jsx("option", { value: v, children: j }, v)) }) }),
      /* @__PURE__ */ s.jsx("p", { className: "mode-note", children: zo.find(([v]) => v === r.mode)[2] })
    ] }),
    g && /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ s.jsx(Ft, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ s.jsx("select", { value: r.root, onChange: (v) => f("root", Number(v.target.value)), children: De.CHROM.map((v, j) => /* @__PURE__ */ s.jsx("option", { value: j, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx(Ft, { label: "Asteikko", children: /* @__PURE__ */ s.jsx("select", { value: r.scale, onChange: (v) => f("scale", v.target.value), children: Object.entries(De.SCALES).map(([v, j]) => /* @__PURE__ */ s.jsx("option", { value: v, children: j.name }, v)) }) }),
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
        /* @__PURE__ */ s.jsx(Ft, { label: "Sointutyyppi", children: /* @__PURE__ */ s.jsx("select", { value: r.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(Mi).map(([v, j]) => /* @__PURE__ */ s.jsx("option", { value: v, children: j.name }, v)) }) }),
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
        /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (j) => f("intervals", j.target.checked ? [...r.intervals, v] : r.intervals.filter((E) => E !== v)) }),
        ns[v]
      ] }, v)) }),
      /* @__PURE__ */ s.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ s.jsx(Ft, { label: "Intervallin suunta", children: /* @__PURE__ */ s.jsxs("select", { value: r.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ s.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ s.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ s.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ s.jsx(
      Hd,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: r.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Oa[v] }))
      }
    ),
    m ? /* @__PURE__ */ s.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ s.jsx(Hd, { legend: "Vastaustapa", name: `${d}-input`, value: r.input, onChange: (v) => f("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ s.jsx(Ft, { label: "Kierroksen pituus", children: /* @__PURE__ */ s.jsxs("select", { value: r.rounds, disabled: Dn(r), onChange: (v) => f("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ s.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ s.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ s.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ s.jsx(Ft, { label: "Vastausten tarkistus", children: /* @__PURE__ */ s.jsxs("select", { value: Dn(r) ? "pitch" : r.check, disabled: Dn(r), onChange: (v) => f("check", v.target.value), children: [
          /* @__PURE__ */ s.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ s.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ s.jsx(Ft, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ s.jsxs("select", { value: String(r.flats), onChange: (v) => f("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ s.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ s.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Dn(r) && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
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
        /* @__PURE__ */ s.jsx("div", { className: "check-row", children: Xt.map((v, j) => /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx("input", { type: "checkbox", checked: r.strings.includes(j), onChange: (E) => f("strings", E.target.checked ? [...r.strings, j] : r.strings.filter((_) => _ !== j)) }),
          j + 1,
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
const Qd = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function Gp(r) {
  return r && Object.hasOwn(Qd, r) ? Qd[r] : null;
}
const Wp = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function Qp({ onSelect: r }) {
  return /* @__PURE__ */ s.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ s.jsx("div", { className: "learning-grid", children: Wp.map((a) => /* @__PURE__ */ s.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(a.id), children: [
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
function Yp({ onBack: r, onNotes: a }) {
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
const Jp = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Bo = 100, Uf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function tu(r) {
  if (r === null || r.trim() === "") return Bo;
  const a = Number(r);
  return Number.isFinite(a) ? Math.round(Math.min(100, Math.max(0, a))) : Bo;
}
function Xp() {
  try {
    return tu(localStorage.getItem(Uf));
  } catch {
    return Bo;
  }
}
function Zp(r) {
  try {
    localStorage.setItem(Uf, String(tu(String(r))));
  } catch {
  }
}
function Yd(r, a, o = !0) {
  return o ? Jp[r] * tu(String(a)) / 100 : 0;
}
function Hf(r = () => new Audio()) {
  try {
    const a = r();
    return a.volume = 0.5, Math.abs(a.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const qp = 0.12, ev = 2e3, tv = 3;
function nv(r, a = !1) {
  return a ? !0 : r.atLoopBoundary || r.drift <= qp || r.seeking || r.readyState < tv ? !1 : r.msSinceLastFix >= ev;
}
const iv = 1.5, rv = 0.4, sv = 0.5;
let Vo = null, av = null;
function lv(r) {
  return Vo !== null ? Vo : (av ??= Hf()) ? 0 : rv;
}
class Gf {
  constructor(a = lv()) {
    this.latency = a;
  }
  latency;
  lastFix = /* @__PURE__ */ new WeakMap();
  /** Palauttaa true, jos raita kelattiin. force = toiston alku, käyttäjän kelaus tai raidan päälle kytkentä. */
  align(a, o, c = !1, d = performance.now()) {
    if (o.readyState < 1 || a.readyState < 1 || !c && (o.paused || a.paused)) return !1;
    const f = o.currentTime - a.currentTime, p = Math.abs(f), m = a.loop && Number.isFinite(a.duration) && Math.abs(p - a.duration) < 0.35, g = this.lastFix.get(o);
    if (!nv({
      drift: p,
      atLoopBoundary: m,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: g === void 0 ? 1 / 0 : d - g
    }, c)) return !1;
    const T = !a.paused;
    !c && T && g !== void 0 && (this.latency = Math.min(iv, Math.max(0, this.latency - sv * f)), Vo = this.latency);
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
function ov(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function uv(r = ov(), a = () => Hf()) {
  return r ? "webaudio" : a() ? "element" : "webaudio";
}
function cv(r = globalThis.navigator) {
  const a = r?.audioSession;
  a && a.type !== "playback" && (a.type = "playback");
}
const dv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class fv {
  constructor(a = dv, o = globalThis.navigator) {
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
        cv(this.nav);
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
const hv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", mv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function Jd(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const a = Math.floor(r);
  return String(Math.floor(a / 60)) + ":" + String(a % 60).padStart(2, "0");
}
function Wf() {
  const r = A.useRef(null), a = A.useRef(null), [o, c] = A.useState(!1), [d, f] = A.useState(!1), [p, m] = A.useState(!1), [g, T] = A.useState(0), [v, j] = A.useState(0), [E, _] = A.useState(""), b = A.useRef(new Gf());
  function w(V = !1) {
    const z = r.current, I = a.current;
    !z || !I || !Number.isFinite(z.currentTime) || b.current.align(z, I, V);
  }
  function N() {
    r.current?.pause(), a.current?.pause(), c(!1);
  }
  async function B() {
    const V = r.current, z = a.current;
    if (!(!V || !z)) {
      if (o) {
        N();
        return;
      }
      _(""), z.muted = !d, z.volume = 0.55, V.volume = 0.75, w(!0);
      try {
        await Promise.all(d ? [V.play(), z.play()] : [V.play()]), w(), c(!0);
      } catch {
        N(), _("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function M(V) {
    const z = r.current, I = a.current;
    if (!(!z || !I || !Number.isFinite(V))) {
      z.currentTime = V;
      try {
        I.currentTime = V;
      } catch {
      }
      T(V);
    }
  }
  function U(V) {
    const z = r.current, I = a.current;
    if (f(V), !!I) {
      if (I.muted = !V, !V) {
        I.pause();
        return;
      }
      !z || !o || (w(!0), I.play().catch(() => _("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return A.useEffect(() => {
    const V = () => {
      document.hidden && (r.current?.pause(), a.current?.pause(), c(!1));
    };
    return document.addEventListener("visibilitychange", V), () => {
      document.removeEventListener("visibilitychange", V), r.current?.pause(), a.current?.pause();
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
              onChange: (V) => U(V.target.checked)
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
              onChange: (V) => m(V.target.checked)
            }
          ),
          /* @__PURE__ */ s.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ s.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        B();
      }, children: o ? "■ Tauko" : "▶ Soita" }),
      /* @__PURE__ */ s.jsx(
        "input",
        {
          "aria-label": "Siirry kappaleessa",
          type: "range",
          min: 0,
          max: v > 0 ? v : 1,
          step: 0.1,
          value: Math.min(g, v > 0 ? v : 1),
          disabled: !v,
          onChange: (V) => M(Number(V.target.value))
        }
      ),
      /* @__PURE__ */ s.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        Jd(g),
        " / ",
        Jd(v)
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: hv,
        loop: p,
        onLoadedMetadata: (V) => j(V.currentTarget.duration),
        onTimeUpdate: (V) => {
          T(V.currentTarget.currentTime), V.currentTarget.paused || w();
        },
        onEnded: () => {
          r.current?.loop || (a.current?.pause(), c(!1), T(v));
        },
        onPause: () => {
          a.current?.pause(), c(!1);
        },
        onError: () => _("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ s.jsx(
      "audio",
      {
        ref: a,
        preload: "metadata",
        src: mv,
        muted: !0,
        loop: p,
        onLoadedMetadata: () => {
          const V = r.current, z = a.current;
          V?.duration && z?.duration && Math.abs(V.duration - z.duration) > 0.15 && _("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => _("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    E && /* @__PURE__ */ s.jsx("p", { className: "backing-error", role: "alert", children: E }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const pv = 4e3;
class Xd extends Error {
  name = "MicSetupError";
}
async function vv(r, a) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Xd("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
        new Promise((v, j) => {
          T = setTimeout(() => j(new Xd("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), pv);
        })
      ]).finally(() => clearTimeout(T));
    }
    const f = d.createMediaStreamSource(c), p = d, m = c.getAudioTracks?.()[0] ?? c.getTracks()[0], g = m?.getSettings?.() ?? {};
    return {
      context: d,
      source: f,
      stream: c,
      label: m?.label ?? "",
      deviceId: g.deviceId ?? "",
      channelCount: g.channelCount ?? 1,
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
async function kv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((a) => a.kind === "audioinput" && a.deviceId) : [];
}
var Co, Zd;
function yv() {
  if (Zd) return Co;
  Zd = 1;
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
        var g = this._width - m - 2;
        this._bitrev[p] |= (p >>> m & 3) << g;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Co = r, r.prototype.fromComplexArray = function(o, c) {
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
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, m, g, T = this._bitrev;
    if (p === 4)
      for (m = 0, g = 0; m < c; m += p, g++) {
        const N = T[g];
        this._singleTransform2(m, N, f);
      }
    else
      for (m = 0, g = 0; m < c; m += p, g++) {
        const N = T[g];
        this._singleTransform4(m, N, f);
      }
    var v = this._inv ? -1 : 1, j = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var E = p >>> 2;
      for (m = 0; m < c; m += p)
        for (var _ = m + E, b = m, w = 0; b < _; b += 2, w += f) {
          const N = b, B = N + E, M = B + E, U = M + E, V = o[N], z = o[N + 1], I = o[B], O = o[B + 1], F = o[M], re = o[M + 1], ee = o[U], xe = o[U + 1], Ee = V, J = z, ce = j[w], H = v * j[w + 1], ue = I * ce - O * H, le = I * H + O * ce, W = j[2 * w], oe = v * j[2 * w + 1], q = F * W - re * oe, S = F * oe + re * W, y = j[3 * w], ie = v * j[3 * w + 1], fe = ee * y - xe * ie, Se = ee * ie + xe * y, G = Ee + q, K = J + S, te = Ee - q, X = J - S, ve = ue + fe, D = le + Se, ne = v * (ue - fe), ae = v * (le - Se), de = G + ve, Ne = K + D, we = G - ve, Le = K - D, Xe = te + ae, He = X - ne, et = te - ae, st = X + ne;
          o[N] = de, o[N + 1] = Ne, o[B] = Xe, o[B + 1] = He, o[M] = we, o[M + 1] = Le, o[U] = et, o[U + 1] = st;
        }
    }
  }, r.prototype._singleTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, m = p[c], g = p[c + 1], T = p[c + d], v = p[c + d + 1], j = m + T, E = g + v, _ = m - T, b = g - v;
    f[o] = j, f[o + 1] = E, f[o + 2] = _, f[o + 3] = b;
  }, r.prototype._singleTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, m = this._inv ? -1 : 1, g = d * 2, T = d * 3, v = p[c], j = p[c + 1], E = p[c + d], _ = p[c + d + 1], b = p[c + g], w = p[c + g + 1], N = p[c + T], B = p[c + T + 1], M = v + b, U = j + w, V = v - b, z = j - w, I = E + N, O = _ + B, F = m * (E - N), re = m * (_ - B), ee = M + I, xe = U + O, Ee = V + re, J = z - F, ce = M - I, H = U - O, ue = V - re, le = z + F;
    f[o] = ee, f[o + 1] = xe, f[o + 2] = Ee, f[o + 3] = J, f[o + 4] = ce, f[o + 5] = H, f[o + 6] = ue, f[o + 7] = le;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, c = this._csize, d = this._width, f = 1 << d, p = c / f << 1, m, g, T = this._bitrev;
    if (p === 4)
      for (m = 0, g = 0; m < c; m += p, g++) {
        const _e = T[g];
        this._singleRealTransform2(m, _e >>> 1, f >>> 1);
      }
    else
      for (m = 0, g = 0; m < c; m += p, g++) {
        const _e = T[g];
        this._singleRealTransform4(m, _e >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, j = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      p = c / f << 1;
      var E = p >>> 1, _ = E >>> 1, b = _ >>> 1;
      for (m = 0; m < c; m += p)
        for (var w = 0, N = 0; w <= b; w += 2, N += f) {
          var B = m + w, M = B + _, U = M + _, V = U + _, z = o[B], I = o[B + 1], O = o[M], F = o[M + 1], re = o[U], ee = o[U + 1], xe = o[V], Ee = o[V + 1], J = z, ce = I, H = j[N], ue = v * j[N + 1], le = O * H - F * ue, W = O * ue + F * H, oe = j[2 * N], q = v * j[2 * N + 1], S = re * oe - ee * q, y = re * q + ee * oe, ie = j[3 * N], fe = v * j[3 * N + 1], Se = xe * ie - Ee * fe, G = xe * fe + Ee * ie, K = J + S, te = ce + y, X = J - S, ve = ce - y, D = le + Se, ne = W + G, ae = v * (le - Se), de = v * (W - G), Ne = K + D, we = te + ne, Le = X + de, Xe = ve - ae;
          if (o[B] = Ne, o[B + 1] = we, o[M] = Le, o[M + 1] = Xe, w === 0) {
            var He = K - D, et = te - ne;
            o[U] = He, o[U + 1] = et;
            continue;
          }
          if (w !== b) {
            var st = X, gt = -ve, Ye = K, Ie = -te, Ze = -v * de, mt = -v * ae, Zt = -v * ne, It = -v * D, qt = st + Ze, Gt = gt + mt, Lt = Ye + It, gn = Ie - Zt, Ce = m + _ - w, on = m + E - w;
            o[Ce] = qt, o[Ce + 1] = Gt, o[on] = Lt, o[on + 1] = gn;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, c, d) {
    const f = this._out, p = this._data, m = p[c], g = p[c + d], T = m + g, v = m - g;
    f[o] = T, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, c, d) {
    const f = this._out, p = this._data, m = this._inv ? -1 : 1, g = d * 2, T = d * 3, v = p[c], j = p[c + d], E = p[c + g], _ = p[c + T], b = v + E, w = v - E, N = j + _, B = m * (j - _), M = b + N, U = w, V = -B, z = b - N, I = w, O = B;
    f[o] = M, f[o + 1] = 0, f[o + 2] = U, f[o + 3] = V, f[o + 4] = z, f[o + 5] = 0, f[o + 6] = I, f[o + 7] = O;
  }, Co;
}
var gv = yv();
const jv = /* @__PURE__ */ Xm(gv);
class Zr {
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
    return new Zr(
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
    return new Zr(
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
    return new Zr(a, (o) => Array(o));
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
    this._inputLength = a, this._fft = new jv(wv(2 * a)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function xv(r) {
  const a = [];
  let o = !1, c = -1 / 0, d = -1;
  for (let f = 1; f < r.length - 1; f++)
    r[f - 1] <= 0 && r[f] > 0 ? (o = !0, d = f, c = r[f]) : r[f - 1] > 0 && r[f] <= 0 ? (o = !1, d !== -1 && a.push(d)) : o && r[f] > c && (c = r[f], d = f);
  return a;
}
function Sv(r, a) {
  const [o, c, d] = [r - 1, r, r + 1], [f, p, m] = [a[o], a[c], a[d]], g = f / 2 - p + m / 2, T = -(f / 2) * (c + d) + p * (o + d) - m / 2 * (o + c), v = f * c * d / 2 - p * o * d + m * o * c / 2, j = -T / (2 * g), E = g * j * j + T * j + v;
  return [j, E];
}
class qr {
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
    return new qr(a, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(a) {
    return new qr(a, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(a) {
    return new qr(a, (o) => Array(o));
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
    this._autocorrelator = new Zr(a, o), this._nsdfBuffer = o(a);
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
    const c = xv(this._nsdfBuffer);
    if (c.length === 0)
      return [0, 0];
    const d = Math.max(...c.map((g) => this._nsdfBuffer[g])), f = c.find(
      (g) => this._nsdfBuffer[g] >= this._clarityThreshold * d
    ), [p, m] = Sv(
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
function wv(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function Nv(r) {
  const a = r * 0.17;
  let o = 2048;
  for (; o < a && o < 32768; ) o *= 2;
  return o;
}
const Ev = 0.05, Cv = 1.5;
class Tv {
  constructor(a, o = {}) {
    this.mic = a, this.opts = o;
    const c = a.context, d = Nv(c.sampleRate), f = Math.max(1, Math.min(2, a.channelCount ?? 1));
    f > 1 && typeof c.createChannelSplitter == "function" && (this.splitter = c.createChannelSplitter(f), a.source.connect(this.splitter));
    for (let p = 0; p < (this.splitter ? f : 1); p++) {
      const m = c.createAnalyser();
      m.fftSize = d, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, p) : a.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(c.sampleRate * Ev))), this.detector = qr.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Mv();
  onset = new _v();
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
      onFrame: g,
      onStableNote: T
    } = this.opts, v = this.analysers.map((O, F) => (O.getFloatTimeDomainData(this.buffers[F]), qd(this.buffers[F], this.buffers[F].length - this.shortLength))), j = v.indexOf(Math.max(...v));
    j !== this.channel && v[j] > (v[this.channel] ?? 0) * Cv && (this.channel = j);
    const E = this.buffers[this.channel], _ = v[this.channel], b = bv(E, E.length - this.shortLength), w = { rms: _, peak: b, channel: this.channel, levels: v }, N = _ < c, B = this.onset.feed(_, a, c);
    if (N && qd(E, 0) < c) {
      this.gate.feed(null, a, d, !0, !1), g?.({ ...w, status: "silent" });
      return;
    }
    const [M, U] = this.detector.findPitch(E, this.mic.context.sampleRate);
    if (!isFinite(M) || U < o) {
      this.gate.feed(null, a, d, N, B), g?.({ ...w, status: N ? "silent" : "unclear", clarity: isFinite(U) ? U : 0 });
      return;
    }
    if (M < p || M > m) {
      this.gate.feed(null, a, d, N, B), g?.({ ...w, status: "out-of-range", frequency: M, clarity: U });
      return;
    }
    const { midi: V, cents: z } = up(M);
    if (Math.abs(z) > f) {
      this.gate.feed(null, a, d, N, B), g?.({ ...w, status: "off-pitch", frequency: M, clarity: U, midi: V, cents: z });
      return;
    }
    g?.({ ...w, status: "pitch", frequency: M, clarity: U, midi: V, cents: z });
    const I = this.gate.feed(V, a, d, N, B);
    I !== null && T?.({ midi: V, frequency: M, cents: z, clarity: U, timestamp: a, heldMs: I.heldMs });
  }
}
class Mv {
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
class _v {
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
function qd(r, a = 0) {
  const o = Math.max(0, a);
  let c = 0;
  for (let d = o; d < r.length; d++) c += r[d] * r[d];
  return Math.sqrt(c / Math.max(1, r.length - o));
}
function bv(r, a = 0) {
  let o = 0;
  for (let c = Math.max(0, a); c < r.length; c++) {
    const d = Math.abs(r[c]);
    d > o && (o = d);
  }
  return o;
}
const dr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let rr;
function Qf() {
  return (!rr || rr.state === "closed") && (rr = new AudioContext()), rr;
}
function Av() {
  const r = rr;
  rr = void 0, r?.close().catch(() => {
  });
}
const Yf = (r) => r instanceof Error ? r.name : "";
function Pv(r) {
  const a = Yf(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(a) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : a === "NotFoundError" || a === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : a === "NotReadableError" || a === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : a === "MicSetupError" ? r.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Lv {
  constructor(a = (o) => vv(o, Qf)) {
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
      if (!a || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Yf(m))) throw m;
      f = await this.opener(void 0), p = !0;
    }
    if (d !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new Tv(f, { ...o });
      const m = () => {
        this.mic === f && (this.stop(), c());
      }, g = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((T) => T.addEventListener("ended", m, { once: !0, signal: g.signal })), f.context.addEventListener?.("statechange", () => {
        f.context.state !== "running" && m();
      }, { signal: g.signal }), this.loop.start(), { label: f.label, deviceId: f.deviceId, channels: f.channelCount, sampleRate: f.context.sampleRate, fallback: p };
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
function Jf(r, a) {
  return r !== "on" ? r : !a || a.status === "silent" ? "silent" : a.status === "pitch" ? "pitch" : a.status === "off-pitch" ? "untuned" : "noise";
}
const ef = (r) => Math.max(0, Math.min(1, (dr(r) + 60) / 60));
function Rv(r) {
  const a = [...r].sort((c, d) => c - d), o = a[Math.min(a.length - 1, Math.floor(a.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function To(r) {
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
function Fa(r) {
  const a = r instanceof Error ? r.message : "";
  return a === "reference-audio-resume-timeout" || a === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class os {
  constructor(a = Qf) {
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
    if (await To(d), c !== this.token) return !1;
    const f = d.createGain();
    f.connect(d.destination), this.master = f;
    const p = Array.from({ length: 12 }, (T, v) => 1 / (v + 1) ** 1.3), m = d.createPeriodicWave?.(new Float32Array([0, ...p.map(() => 0)]), new Float32Array([0, ...p]));
    return a.forEach((T, v) => {
      const j = d.createOscillator(), E = d.createGain(), _ = d.currentTime + 0.05 + v * 0.8;
      m ? j.setPeriodicWave(m) : j.type = "triangle", j.frequency.value = No(T), E.gain.setValueAtTime(0, _), E.gain.linearRampToValueAtTime(0.22, _ + 0.012), E.gain.exponentialRampToValueAtTime(1e-3, _ + 0.7), j.connect(E), E.connect(f), j.start(_), j.stop(_ + 0.72), o && this.noteTimers.push(setTimeout(() => {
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
    if (await To(p), f !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), g = p.createGain();
    g.connect(p.destination), this.master = g;
    const T = Array.from({ length: 12 }, (b, w) => 1 / (w + 1) ** 1.3), v = p.createPeriodicWave?.(
      new Float32Array([0, ...T.map(() => 0)]),
      new Float32Array([0, ...T])
    ), j = p.currentTime + 0.05;
    let E = 0;
    return a.forEach((b, w) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const N = j + b.beat * m, B = b.duration * m, M = N + Math.max(0.08, B * 0.94), U = p.createOscillator(), V = p.createGain();
      v ? U.setPeriodicWave(v) : U.type = "triangle", U.frequency.value = No(b.midi), V.gain.setValueAtTime(0, N), V.gain.linearRampToValueAtTime(0.22, N + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, M - 0.01), U.connect(V), V.connect(g), U.start(N), U.stop(M), c && this.noteTimers.push(setTimeout(() => {
        f === this.token && c(w);
      }, 50 + b.beat * m * 1e3));
      const z = a[w + 1]?.beat ?? 1 / 0;
      d && z > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && d();
      }, 50 + b.beat * m * 1e3 + B * 1e3)), E = Math.max(E, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + E * m * 1e3 + 150);
    }) || f !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], g.disconnect(), this.master = void 0, !0);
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
    if (await To(f), d !== this.token) return !1;
    const p = f.createGain();
    p.connect(f.destination), this.master = p;
    const m = Array.from({ length: 12 }, (w, N) => 1 / (N + 1) ** 1.3), g = f.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let T = 60 / Math.max(40, Math.min(140, c));
    this.adjustLoopTempo = (w) => {
      d === this.token && Number.isFinite(w) && (T = 60 / Math.max(40, Math.min(140, w)));
    };
    const v = 1.6;
    let j = f.currentTime + 0.05, E = 0;
    const _ = [], b = () => {
      if (d === this.token) {
        if (j < f.currentTime - 0.02) {
          const w = Math.ceil((f.currentTime - j) / T);
          j += w * T, E = (E + w) % a.length, _.length = 0;
        }
        for (; j < f.currentTime + v; ) {
          const w = a[E], N = E, B = j, M = f.createOscillator(), U = f.createGain();
          g ? M.setPeriodicWave(g) : M.type = "triangle", M.frequency.value = No(w), U.gain.setValueAtTime(0, B), U.gain.linearRampToValueAtTime(0.22, B + 0.012), U.gain.exponentialRampToValueAtTime(1e-3, B + T * 0.975), M.connect(U), U.connect(p), M.start(B), M.stop(B + T * 0.985), _.push({ at: B, index: N }), j += T, E = (E + 1) % a.length;
        }
        for (; _.length && _[0].at <= f.currentTime + 0.01; ) {
          const w = _.shift();
          o?.(w.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((w) => {
      this.settle = w;
    });
  }
}
function di(r, a) {
  let o = 0;
  const c = a.map(([d, f, p]) => {
    const g = { position: d === null || f === null ? null : Fe(d, f), beat: o, duration: p };
    return o += p, g;
  });
  return { label: r, events: c, beats: o };
}
function Mo(r, ...a) {
  let o = 0;
  const c = a.flatMap((d) => {
    const f = d.events.map((p) => ({ ...p, beat: p.beat + o }));
    return o += d.beats, f;
  });
  return { label: r, events: c, beats: o };
}
const tf = di("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), nf = di("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Ov = di("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), rf = di("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), sf = di("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), $v = di("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), af = di("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), lf = di("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Fv = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [tf, nf],
    whole: Mo("Melodia · A + B + C", tf, nf, Ov),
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
    fragments: [rf, sf],
    whole: Mo("Ukko Nooa · A + B", rf, sf),
    bonus: $v,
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
    fragments: [af, lf],
    whole: Mo("Siirtymämelodia · A + B", af, lf),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Iv(r) {
  return r.events.filter((a) => a.position !== null).map((a) => ({ midi: a.position.midi, beat: a.beat, duration: a.duration }));
}
const of = ["e", "B", "G", "D", "A", "E"];
function nu({ pieceId: r, stage: a, onBeforePlay: o, stopHandleRef: c }) {
  const d = Fv[r], [f, p] = A.useState(a === "fingering" ? "a" : "whole"), [m, g] = A.useState(d.tempo), [T, v] = A.useState(!1), [j, E] = A.useState(!1), [_, b] = A.useState(a !== "memory"), [w, N] = A.useState(!1), [B, M] = A.useState(null), [U, V] = A.useState(""), z = A.useRef(new os()), I = A.useRef(0);
  function O() {
    I.current++, z.current.stop(), N(!1), M(null);
  }
  A.useEffect(() => {
    c && (c.current = O);
    const y = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", y), () => {
      document.removeEventListener("visibilitychange", y), I.current++, z.current.stop(), c && (c.current = null);
    };
  }, [c]);
  const F = a === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], re = F.find((y) => y.id === f) ?? F[0], ee = re.clip, xe = Iv(ee), Ee = B === null ? null : xe[B]?.beat ?? null, J = Ee === null ? null : ee.events.find((y) => y.beat === Ee)?.position ?? null, ce = A.useRef(null);
  $f(ce, ".melody-playing", w && Ee !== null ? String(Ee) : "", { enabled: T && j, playback: w });
  const H = ee.beats / 4, ue = [...new Map(ee.events.filter((y) => y.position).map((y) => [Ue(y.position), y.position])).values()], le = ue.map((y) => y.fret), W = ue.filter((y) => _ || J?.string === y.string && J.fret === y.fret).map((y) => ({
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
    if (w) {
      O();
      return;
    }
    o?.();
    const y = ++I.current;
    z.current.stop(), N(!0), M(null), V("");
    try {
      await z.current.playTimed(xe, m, (ie) => {
        y === I.current && M(ie);
      }, () => {
        y === I.current && M(null);
      });
    } catch (ie) {
      y === I.current && V(Fa(ie));
    } finally {
      y === I.current && (N(!1), M(null));
    }
  }
  function S(y) {
    O(), V(""), p(y);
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
        H.toString().replace(".", ","),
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
        /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          q();
        }, children: w ? "■ Pysäytä melodia" : a === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ s.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ s.jsx("select", { value: m, onChange: (y) => {
            O(), g(Number(y.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((y, ie) => y - ie).filter((y, ie, fe) => fe.indexOf(y) === ie).map((y) => /* @__PURE__ */ s.jsxs("option", { value: y, children: [
            y,
            " BPM"
          ] }, y)) })
        ] }),
        /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": j, onClick: () => E((y) => !y), children: j ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      U && /* @__PURE__ */ s.jsx("p", { role: "alert", className: "error", children: U }),
      /* @__PURE__ */ s.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && B !== null ? `Nyt soi ${Pe(xe[B].midi)} · ${of[J.string]}-kieli, ${J.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ s.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ s.jsx(ci, { area: oe, marks: W, disabled: !0, follow: "playing", playback: w, caption: `${d.title}, ${re.name}` }),
        /* @__PURE__ */ s.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": _,
              onClick: () => b((y) => !y),
              children: _ ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      j && /* @__PURE__ */ s.jsxs("div", { ref: ce, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ s.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${re.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { children: [
            /* @__PURE__ */ s.jsx("th", { scope: "col", children: "Kieli" }),
            ee.events.map((y, ie) => /* @__PURE__ */ s.jsxs("th", { scope: "col", className: y.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ s.jsx("span", { className: "melody-bar", children: y.beat % 4 === 0 ? `T${Math.floor(y.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ s.jsx("span", { className: "melody-duration", children: y.duration === 1 ? "♩" : `${y.duration} iskua` })
            ] }, ie))
          ] }) }),
          /* @__PURE__ */ s.jsx("tbody", { children: of.map((y, ie) => /* @__PURE__ */ s.jsxs("tr", { children: [
            /* @__PURE__ */ s.jsx("th", { scope: "row", children: y }),
            ee.events.map((fe, Se) => {
              const G = fe.position?.string === ie, K = G && Ee === fe.beat;
              return /* @__PURE__ */ s.jsx(
                "td",
                {
                  className: `${fe.beat % 4 === 0 ? "bar-start " : ""}${K ? "melody-playing " : ""}${G && Be(fe.position.midi) === d.tonic ? "melody-root" : ""}`,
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
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: d.note }),
      d.source && /* @__PURE__ */ s.jsx("p", { className: "melody-source", children: /* @__PURE__ */ s.jsx("a", { href: d.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const Ko = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [1, 2]), Xf = [...new Map(Ko.flatMap((r) => r.positions[0].strings.flatMap((a, o) => a.map((c) => {
  const d = Fe(o, c);
  return [Ue(d), d];
})))).values()].sort((r, a) => r.midi - a.midi || a.string - r.string), Pa = [5, 4, 3, 2, 1, 0].flatMap((r) => Xf.filter((a) => a.string === r).sort((a, o) => a.fret - o.fret)), Uo = [
  ...Pa,
  ...Pa.slice(1, -1).reverse()
], Dv = [...Uo, Pa[0]], uf = new Set(
  Ko[0].positions[0].strings.flatMap((r, a) => r.map((o) => {
    const c = Fe(a, o);
    return Ue(c);
  })).filter((r) => Ko[1].positions[0].strings.flatMap((a, o) => a.map((c) => Ue(Fe(o, c)))).includes(r))
), zv = [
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
], Zf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", qf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", _o = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], cf = (r) => Be(r) === 9;
function df() {
  try {
    const r = Number(localStorage.getItem(Zf));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Bv() {
  try {
    const r = Number(localStorage.getItem(qf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function Vv({ onBack: r, onPosition: a }) {
  const [o, c] = A.useState(df), [d, f] = A.useState(df), [p, m] = A.useState(!1), [g, T] = A.useState("roots"), [v, j] = A.useState(Bv), [E, _] = A.useState(null), [b, w] = A.useState(null), [N, B] = A.useState(""), M = A.useRef(new os()), U = A.useRef(0), V = A.useRef(null), z = b === null ? null : Uo[b];
  function I() {
    V.current?.(), U.current++, M.current.stop(), _(null), w(null);
  }
  A.useEffect(() => {
    const J = () => {
      document.hidden && (U.current++, M.current.stop(), _(null), w(null));
    };
    return document.addEventListener("visibilitychange", J), () => {
      document.removeEventListener("visibilitychange", J), U.current++, M.current.stop();
    };
  }, []);
  async function O(J) {
    V.current?.();
    const ce = ++U.current;
    M.current.stop(), w(null), B(""), _(J);
    try {
      J === "transition" ? await M.current.play(zv.map((H) => H.midi)) : J === "once" ? await M.current.play(Dv.map((H) => H.midi)) : await M.current.loop(Uo.map((H) => H.midi), (H) => {
        ce === U.current && w(H);
      }, v);
    } catch (H) {
      ce === U.current && B(Fa(H));
    } finally {
      ce === U.current && (_(null), w(null));
    }
  }
  function F(J) {
    const ce = Math.max(40, Math.min(140, J));
    j(ce), M.current.setLoopTempo(ce);
    try {
      localStorage.setItem(qf, String(ce));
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
        localStorage.setItem(Zf, String(J));
      } catch {
      }
    }
  }
  const xe = (J, ce) => d < 2 || d === 2 && p && uf.has(ce) || d === 3 && (g === "all" || g === "roots" && cf(J)), Ee = Xf.filter((J) => xe(J.midi, Ue(J))).map((J) => ({
    ...J,
    label: d < 2 || d === 2 && p || d === 3 && g === "all" ? Pe(J.midi) : "A",
    kind: d < 2 && z?.string === J.string && z?.fret === J.fret ? "playing" : cf(J.midi) ? "answer" : uf.has(Ue(J)) ? "anchor" : "shape"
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
    /* @__PURE__ */ s.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: _o.map((J, ce) => /* @__PURE__ */ s.jsxs(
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
        /* @__PURE__ */ s.jsx("h3", { id: "lesson-title", children: _o[d].title }),
        /* @__PURE__ */ s.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: _o[d].detail }),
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
              Pa.length,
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
              "aria-pressed": E === "whole",
              onClick: () => E === "whole" ? I() : void O("whole"),
              children: E === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": E === "once",
              onClick: () => E === "once" ? I() : void O("once"),
              children: E === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": E === "transition",
              onClick: () => E === "transition" ? I() : void O("transition"),
              children: E === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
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
                  checked: g === J.value,
                  onChange: () => T(J.value)
                }
              ),
              /* @__PURE__ */ s.jsx("span", { children: J.name })
            ] }, J.value))
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => E === "once" ? I() : void O("once"), children: E === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => E === "transition" ? I() : void O("transition"), children: E === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: E === "whole" ? z && d < 2 ? `Nyt soi ${Pe(z.midi, !1, !0)} · ${Xt[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : E === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : E === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        N && /* @__PURE__ */ s.jsx("p", { role: "alert", className: "error", children: N }),
        /* @__PURE__ */ s.jsx(
          ci,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: E,
            marks: Ee,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
          d === 2 ? p ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? g === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : g === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ s.jsx(
          nu,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: I,
            stopHandleRef: V
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ s.jsx(Wf, {}),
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
const es = "musiikin-kartta:skaalapolku:v1", Ea = "musiikin-kartta:skaalapolku:position-2:v1", bo = "musiikin-kartta:skaalapolku:position-3:v1", Ca = "musiikin-kartta:skaalapolku:bridge-1-2:v1", La = "musiikin-kartta:skaalapolku:active-position:v1", eh = "musiikin-kartta:skaalapolku:tempo:v1", lr = 75, Ho = 40, Go = 140;
function Kv() {
  try {
    const r = localStorage.getItem(eh);
    if (r === null) return lr;
    const a = Number(r);
    return Number.isInteger(a) && a >= Ho && a <= Go && a % 5 === 0 ? a : lr;
  } catch {
    return lr;
  }
}
const Ao = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], ff = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Cn(r = es) {
  try {
    const a = Number(localStorage.getItem(r));
    return Number.isInteger(a) ? Math.max(0, Math.min(4, a)) : 0;
  } catch {
    return 0;
  }
}
function Po() {
  try {
    const r = localStorage.getItem(La);
    return r === "3" && Cn(Ca) === 4 ? 3 : Cn(es) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function Uv() {
  try {
    return Cn(Ea) === 4 && localStorage.getItem(La) === "bridge";
  } catch {
    return !1;
  }
}
function Hv({ onBack: r }) {
  const [a, o] = A.useState(Po), [c, d] = A.useState(Uv), [f, p] = A.useState(() => ({
    1: Cn(es),
    2: Cn(Ea),
    3: Cn(bo)
  })), [m, g] = A.useState(() => Cn(Po() === 3 ? bo : Po() === 2 ? Ea : es)), T = f[a], [v, j] = A.useState(!1), [E, _] = A.useState("roots"), [b, w] = A.useState(Kv), [N, B] = A.useState(null), [M, U] = A.useState(null), [V, z] = A.useState(""), I = A.useRef(new os()), O = A.useRef(0), F = A.useRef(null);
  function re(G) {
    const K = Math.max(Ho, Math.min(Go, G));
    w(K), I.current.setLoopTempo(K);
    try {
      localStorage.setItem(eh, String(K));
    } catch {
    }
  }
  function ee() {
    F.current?.(), O.current++, I.current.stop(), B(null), U(null);
  }
  A.useEffect(() => {
    const G = () => {
      document.hidden && (O.current++, I.current.stop(), B(null), U(null));
    };
    return document.addEventListener("visibilitychange", G), () => {
      document.removeEventListener("visibilitychange", G), O.current++, I.current.stop();
    };
  }, []);
  const xe = De.fingeringBoxes(9, De.SCALES.mp, "pentatonic", [a])[0].positions[0], Ee = xe.strings.flatMap((G, K) => G.map((te) => Fe(K, te))).sort((G, K) => G.midi - K.midi || K.string - G.string), J = [...Ee, ...Ee.slice(1, -1).reverse()], ce = M === null ? null : J[M], H = a === 1 ? [69, 72, 69, 67, 64, 67, 69] : a === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], ue = xe.start, le = xe.end, W = (G) => Be(G) === 9, oe = (G) => m < 2 ? !0 : m === 2 ? v && W(G) : E === "scale" || E === "roots" && W(G), q = Ee.filter((G) => oe(G.midi)).map((G) => ({
    ...G,
    label: m < 2 || m === 3 && E === "scale" ? Pe(G.midi) : "A",
    kind: m < 2 && ce?.string === G.string && ce.fret === G.fret ? "playing" : W(G.midi) ? "answer" : "shape"
  }));
  async function S(G) {
    F.current?.();
    const K = ++O.current;
    I.current.stop(), U(null), z(""), B(G);
    try {
      G === "phrase" ? await I.current.play(H) : await I.current.loop(J.map((te) => te.midi), (te) => {
        K === O.current && U(te);
      }, m === 2 ? b : lr);
    } catch (te) {
      K === O.current && z(Fa(te));
    } finally {
      K === O.current && (B(null), U(null));
    }
  }
  function y() {
    ee();
    const G = Math.min(4, m + 1);
    if (g(G), j(!1), _("roots"), G > T) {
      p((te) => ({ ...te, [a]: G }));
      const K = a === 1 ? es : a === 2 ? Ea : bo;
      try {
        localStorage.setItem(K, String(G));
      } catch {
      }
    }
  }
  function ie(G) {
    G > T || (ee(), g(G), j(!1), _("roots"));
  }
  function fe(G) {
    if (!(G === 2 && f[1] < 4) && !(G === 3 && Cn(Ca) < 4)) {
      ee(), d(!1), o(G), g(f[G]), j(!1), _("roots"), z("");
      try {
        localStorage.setItem(La, String(G));
      } catch {
      }
    }
  }
  function Se() {
    if (!(f[2] < 4)) {
      ee(), d(!0), j(!1), z("");
      try {
        localStorage.setItem(La, "bridge");
      } catch {
      }
    }
  }
  return c ? /* @__PURE__ */ s.jsx(Vv, { onBack: r, onPosition: fe }) : /* @__PURE__ */ s.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
          disabled: Cn(Ca) < 4,
          onClick: () => fe(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx("nav", { className: "journey-steps", "aria-label": `Position ${a} harjoitukset`, children: Ao.map((G, K) => /* @__PURE__ */ s.jsxs(
      "button",
      {
        type: "button",
        className: K === m ? "journey-step current" : "journey-step",
        "aria-current": K === m ? "step" : void 0,
        disabled: K > T,
        onClick: () => ie(K),
        children: [
          /* @__PURE__ */ s.jsx("span", { className: "journey-index", children: K > T ? "🔒" : K < T ? "✓" : K + 1 }),
          /* @__PURE__ */ s.jsx("span", { children: K === 4 ? `Positio ${a} harjoiteltu` : G.title })
        ]
      },
      G.title
    )) }),
    /* @__PURE__ */ s.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${a} harjoiteltu` : Ao[m].title }),
        /* @__PURE__ */ s.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: Ao[m].detail }),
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
              disabled: b <= Ho,
              onClick: () => re(b - 5),
              children: "− 5"
            }
          ),
          /* @__PURE__ */ s.jsxs("output", { "aria-live": "polite", "aria-label": "Nykyinen tempo", children: [
            b,
            " BPM"
          ] }),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Nopeuta tempoa 5 BPM",
              disabled: b >= Go,
              onClick: () => re(b + 5),
              children: "+ 5"
            }
          ),
          b !== lr && /* @__PURE__ */ s.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => re(lr),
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
              "aria-pressed": N === "loop",
              onClick: () => N === "loop" ? ee() : void S("loop"),
              children: N === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          a !== 1 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => N === "phrase" ? ee() : void S("phrase"), children: N === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: N === "loop" ? ce && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${Pe(ce.midi, !1, !0)} · ${Xt[ce.string]}-kieli, nauha ${ce.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        V && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: V }),
        m >= 1 && m <= 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          m === 2 && /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": v, onClick: () => j((G) => !G), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ie(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ s.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              ff.map((G) => /* @__PURE__ */ s.jsxs("label", { children: [
                /* @__PURE__ */ s.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: G.value,
                    checked: E === G.value,
                    onChange: () => _(G.value)
                  }
                ),
                /* @__PURE__ */ s.jsx("span", { children: G.label })
              ] }, G.value))
            ] }),
            a !== 1 && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
              S("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ s.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: N, caption: `A-mollipentatoninen, positio ${a}` }),
          /* @__PURE__ */ s.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? ff.find((G) => G.value === E).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: ue, max: le, fixed: "box" }, marks: q, disabled: !0, follow: "playing", playback: N, caption: `Position ${a} sävelet` }),
          /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        a === 1 && (m === 1 || m === 2) && /* @__PURE__ */ s.jsx(
          nu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: ee,
            stopHandleRef: F
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ s.jsx(Wf, {}, a),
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
        Cn(Ca) < 4 ? "🔒 Positio 3" : f[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const Gv = ["ionian", "aeolian"], sr = {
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
}, th = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", nh = "musiikin-kartta:moodipolku:active:v1", Wv = (r) => {
  const a = sr[r].positions;
  return [...a, ...a.slice(1, -1).reverse()];
}, Qv = (r) => [...Wv(r), sr[r].positions[0]], hf = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ta(r) {
  try {
    const a = Number(localStorage.getItem(th(r)));
    return Number.isInteger(a) ? Math.max(0, Math.min(5, a)) : 0;
  } catch {
    return 0;
  }
}
function mf() {
  try {
    return localStorage.getItem(nh) === "aeolian" && Ta("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function Yv({ onBack: r }) {
  const [a, o] = A.useState(mf), [c, d] = A.useState(() => ({
    ionian: Ta("ionian"),
    aeolian: Ta("aeolian")
  })), [f, p] = A.useState(() => Ta(mf())), [m, g] = A.useState(null), [T, v] = A.useState(null), [j, E] = A.useState(!1), [_, b] = A.useState("roots"), [w, N] = A.useState(""), [B, M] = A.useState(null), [U, V] = A.useState(null), z = A.useRef(new os()), I = A.useRef(0), O = A.useRef(null), F = sr[a], re = Qv(a), ee = m === "scale" && T !== null ? re[T] : null;
  function xe() {
    O.current?.(), I.current++, z.current.stop(), g(null), v(null);
  }
  A.useEffect(() => {
    const y = () => {
      document.hidden && (I.current++, z.current.stop(), g(null), v(null));
    };
    return document.addEventListener("visibilitychange", y), () => {
      document.removeEventListener("visibilitychange", y), I.current++, z.current.stop();
    };
  }, []);
  async function Ee(y, ie, fe = !1) {
    O.current?.();
    const Se = ++I.current;
    z.current.stop(), v(null), N(""), g(y);
    try {
      const G = fe ? await z.current.loop(ie, void 0, 75) : await z.current.play(ie, (K) => {
        Se === I.current && y === "scale" && v(K);
      });
      return Se === I.current && G;
    } catch (G) {
      return Se === I.current && N(Fa(G)), !1;
    } finally {
      Se === I.current && (g(null), v(null));
    }
  }
  function J(y) {
    y > c[a] || (xe(), p(y), M(null), V(null), E(!1), b("roots"), N(""));
  }
  function ce() {
    xe();
    const y = Math.min(5, f + 1);
    if (p(y), M(null), V(null), E(!1), b("roots"), y > c[a]) {
      d((ie) => ({ ...ie, [a]: y }));
      try {
        localStorage.setItem(th(a), String(y));
      } catch {
      }
    }
  }
  function H(y) {
    if (!(y === "aeolian" && c.ionian < 5)) {
      xe(), o(y), p(c[y]), M(null), V(null), E(!1), b("roots"), N("");
      try {
        localStorage.setItem(nh, y);
      } catch {
      }
    }
  }
  async function ue() {
    xe(), V(null), M(null);
    const y = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Ee("comparison", sr[y].phrase) && M(y);
  }
  const le = (y) => Be(y) === F.tonic, W = F.positions.filter((y) => f < 2 ? !0 : f === 2 ? j && le(y.midi) : f === 4 ? _ === "all" || _ === "roots" && le(y.midi) : !1).map((y) => ({
    ...y,
    label: f === 2 || f === 4 && _ === "roots" ? F.tonicName : Pe(y.midi),
    kind: ee?.string === y.string && ee.fret === y.fret ? "playing" : le(y.midi) ? "answer" : "shape"
  })), oe = [...new Set(F.positions.map((y) => y.string))], q = Math.min(...F.positions.map((y) => y.fret)), S = Math.max(...F.positions.map((y) => y.fret));
  return /* @__PURE__ */ s.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: () => {
      xe(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ s.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      Gv.indexOf(a) + 1,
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
      /* @__PURE__ */ s.jsx("button", { type: "button", "aria-pressed": a === "ionian", onClick: () => H("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": a === "aeolian",
          disabled: c.ionian < 5,
          onClick: () => H("aeolian"),
          children: [
            "2. A-aiolinen ",
            c.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ s.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      hf.map((y, ie) => /* @__PURE__ */ s.jsxs(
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
        /* @__PURE__ */ s.jsx("h3", { id: "mode-lesson-title", children: f === 5 ? "Moodi harjoiteltu" : hf[f] }),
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
          B !== null && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            Ee("comparison", sr[B].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        B !== null && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ s.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ s.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || m !== null,
                onClick: () => V("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ s.jsx(
              "button",
              {
                type: "button",
                disabled: U !== null || m !== null,
                onClick: () => V("aeolian"),
                children: "A"
              }
            )
          ] }),
          U !== null && /* @__PURE__ */ s.jsxs("p", { role: "status", children: [
            U === B ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            sr[B].tonicName,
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
                checked: _ === y,
                onChange: () => b(y)
              }
            ),
            /* @__PURE__ */ s.jsx("span", { children: ie })
          ] }, y))
        ] })
      ] }),
      f === 2 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => E((y) => !y), children: j ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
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
        ci,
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
        nu,
        {
          pieceId: "nooa",
          stage: f === 1 ? "fingering" : "memory",
          onBeforePlay: xe,
          stopHandleRef: O
        },
        `nooa:${f}`
      ),
      w && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: w }),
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
            onClick: () => H("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        a === "aeolian" && /* @__PURE__ */ s.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function Jv({ onBack: r }) {
  const [a, o] = A.useState(null);
  return a === "pentatonic" ? /* @__PURE__ */ s.jsx(Hv, { onBack: () => o(null) }) : a === "modes" ? /* @__PURE__ */ s.jsx(Yv, { onBack: () => o(null) }) : /* @__PURE__ */ s.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const Xr = [0, 2, 4, 5, 7, 9, 11], xa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function Xv({ onBack: r }) {
  const [a, o] = A.useState(0), [c, d] = A.useState([]), [f, p] = A.useState(!1), [m, g] = A.useState(""), [T, v] = A.useState(0), j = a >= Xr.length, E = Xr[Math.min(a, Xr.length - 1)], _ = fr(xa.strings, xa.min, xa.max).filter((z) => Be(z.midi) === E), b = _.filter((z) => !c.includes(Ue(z))), w = b.length === 0 && !j, N = !w && f ? b[0] : void 0, B = [
    ..._.filter((z) => c.includes(Ue(z))).map((z) => ({ ...z, kind: "answer", label: Pe(z.midi) })),
    ...N ? [{ ...N, kind: "anchor", label: "?" }] : []
  ];
  function M(z) {
    if (j || w) return;
    const I = Ue(z);
    if (Be(z.midi) !== E) {
      v((re) => re + 1), g(`Valitsit sävelen ${Pe(z.midi)}. Etsi ${Pe(E)}.`);
      return;
    }
    if (c.includes(I)) {
      g("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...c, I];
    d(O), p(!1);
    const F = _.length - O.length;
    g(F ? `Oikein! ${Pe(E)} löytyi ${Xt[z.string]}-kieleltä (${_i(z.fret)}). Vielä ${F}.` : `Löysit kaikki ${_.length} ${Pe(E)}-säveltä tällä alueella.`);
  }
  function U() {
    w && (o((z) => z + 1), d([]), p(!1), g(""));
  }
  function V() {
    o(0), d([]), p(!1), g(""), v(0);
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ s.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Harjoitusvalikko" }),
    /* @__PURE__ */ s.jsx("p", { className: "eyebrow", children: "SÄVELKORVA JA OTELAUTA · VAIHE 1" }),
    /* @__PURE__ */ s.jsx("h2", { id: "note-journey-title", children: "Etsi sävelet otelaudalta" }),
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsx("a", { href: "book/osa-5.html#otelauta", children: "Lue tämän harjoituksen teoria: Otelauta ja sävelet →" }) }),
    /* @__PURE__ */ s.jsx("p", { className: "learning-lead", children: "Etsi kaikkien seitsemän luonnollisen sävelen sijainnit nauhoilta 0–5. Aloita C-sävelestä." }),
    /* @__PURE__ */ s.jsx("div", { className: "journey-lesson", children: j ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        T ? `Vääriä valintoja yhteensä ${T}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: V, children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsxs("h3", { children: [
          "Etsi kaikki ",
          Pe(E),
          "-sävelet"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { children: [
          "Sävel ",
          a + 1,
          " / ",
          Xr.length
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        Pe(E),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ s.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        c.length,
        " / ",
        _.length
      ] }),
      /* @__PURE__ */ s.jsx(
        ci,
        {
          area: xa,
          marks: B,
          onAnswer: M,
          disabled: w,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ s.jsx(
        "p",
        {
          className: w ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: m
        }
      ),
      /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
        !w && /* @__PURE__ */ s.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": f,
            onClick: () => p((z) => !z),
            children: f ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        w && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: U, children: a === Xr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const Zv = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Lo = ["C", "G", "D", "Em"], pf = ["C", "G", "D", "Em", "Am", "E", "A"], qv = { min: 0, max: 3, fixed: "" };
function vf(r) {
  const a = [...r];
  for (let o = a.length - 1; o > 0; o--) {
    const c = Math.floor(Math.random() * (o + 1));
    [a[o], a[c]] = [a[c], a[o]];
  }
  return a;
}
function ek({ onBack: r }) {
  const [a, o] = A.useState(4), [c, d] = A.useState(() => vf(Lo)), [f, p] = A.useState(0), [m, g] = A.useState(null), [T, v] = A.useState([]), [j, E] = A.useState(0), _ = f >= c.length, b = Zv[c[Math.min(f, c.length - 1)]], w = a === 4 ? Lo : pf, N = b.frets.flatMap((O, F) => O === null ? [] : [F]), B = b.frets.flatMap((O, F) => O === null ? [F] : []), M = { ...qv, strings: N }, U = b.frets.flatMap((O, F) => O === null ? [] : [{
    ...Fe(F, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function V(O = a) {
    o(O), d(vf(O === 4 ? Lo : pf)), p(0), g(null), v([]), E(0);
  }
  function z(O) {
    m || _ || T.includes(O) || (O === b.name ? g(O) : (v((F) => [...F, O]), E((F) => F + 1)));
  }
  function I() {
    m && (p((O) => O + 1), g(null), v([]));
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
            onChange: () => V(4)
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
            onChange: () => V(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "journey-lesson", children: _ ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Tunnistit kaikki ",
        a,
        " sointua. ",
        j ? `Vääriä valintoja yhteensä ${j}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: () => V(), children: "Harjoittele uudelleen" }) })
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
        ci,
        {
          area: M,
          marks: U,
          mutedStrings: B,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ s.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: w.map((O) => /* @__PURE__ */ s.jsx(
        "button",
        {
          type: "button",
          className: m === O ? "right" : T.includes(O) ? "wrong" : "",
          disabled: !!m || T.includes(O),
          "aria-pressed": m === O,
          onClick: () => z(O),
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
          children: m ? `Oikein! Tämä on ${b.name}-sointu.` : T.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ s.jsx("div", { className: "action-row", children: /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", onClick: I, children: f === c.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const ye = (r, a) => ({ first: r, ...a ? { second: a } : {} }), or = () => [
  ye("Gm", "F"),
  ye("Gm"),
  ye("B♭", "F"),
  ye("Gm"),
  ye("Gm", "F"),
  ye("Gm"),
  ye("E♭", "F"),
  ye("Gm")
], ur = () => [
  ye("B♭", "F"),
  ye("Gm", "Dm"),
  ye("E♭", "F"),
  ye("Gm", "Dm")
], cr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], ih = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], tk = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: or(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...ur(), ye("E♭"), { ...ye("E♭"), passingBass: "F" }],
    lyrics: cr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [ye("Gm", "F"), ye("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: or(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...ur(), ye("E♭"), ye("F")],
    lyrics: cr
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
    bars: or(),
    lyrics: ih
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...ur(), ye("E♭", "F"), ye("Gm")],
    lyrics: cr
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
], nk = [
  { id: "intro", title: "Intro", start: 0, bars: [ye("Gm", "F"), ye("Gm"), ye("B♭", "F"), ye("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: or(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...ur(), ye("E♭"), ye("E♭")],
    lyrics: cr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: or(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...ur(), ye("E♭"), ye("F")],
    lyrics: cr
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
    bars: or(),
    lyrics: ih
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...ur(), ye("B♭", "F"), ye("Gm"), ye("E♭", "F"), ye("Gm")],
    lyrics: cr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [ye("E♭", "F"), ye("Gm", "F"), ye("E♭", "F"), ye("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], hr = {
  acoustic: tk,
  normal: nk
}, ik = "normal", Wo = "yksi-sointu-kaksi-askelta", iu = {
  acoustic: Wo + "-akustinen",
  normal: Wo + "-normaali"
}, rh = (r) => r === Wo || Object.values(iu).includes(r ?? "");
function rk(r) {
  const a = Object.entries(iu).find(([, o]) => o === r);
  return a ? a[0] : null;
}
const sk = (r) => iu[r], kf = (r) => {
  const a = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
};
function ru(r, a = "acoustic") {
  const o = hr[a], c = o[r], d = o[r + 1];
  return d ? (d.start - c.start) / c.bars.length : 240 / 69;
}
function sh(r, a = "acoustic") {
  const o = hr[a], c = Math.max(0, Number.isFinite(r) ? r : 0);
  let d = 0;
  for (let j = 1; j < o.length && !(c < o[j].start); j++)
    d = j;
  const f = o[d];
  let p = 0;
  for (; p + 1 < f.bars.length && c >= as(d, p + 1, a); )
    p++;
  const m = as(d, p, a), g = ru(d, a) / 4;
  let T = 1;
  for (; T < 4 && c >= m + T * g; ) T++;
  const v = f.bars[p];
  return {
    section: f,
    sectionIndex: d,
    barIndex: p,
    beat: T,
    chord: v.second && T >= 3 ? v.second : v.first
  };
}
function as(r, a, o = "acoustic") {
  return hr[o][r].start + ru(r, o) * a;
}
function ak(r) {
  return hr[r].flatMap((a, o) => a.bars.flatMap((c, d) => {
    const f = as(o, d, r), p = { section: a, sectionIndex: o, barIndex: d, part: "first", chord: c.first, time: f };
    if (!c.second) return [p];
    const m = ru(o, r) / 2;
    return [p, { ...p, part: "second", chord: c.second, time: f + m }];
  }));
}
function lk(r, a = "acoustic", o = !1) {
  const c = hr[a], d = sh(r, a), f = d.section.bars[d.barIndex], p = d.beat >= 3 && f.second ? "second" : "first", m = ak(a), g = m.findIndex((_) => _.sectionIndex === d.sectionIndex && _.barIndex === d.barIndex && _.part === p), v = [
    ...m.slice(g + 1).map((_) => ({ ..._, wrapped: !1 })),
    ...o ? m.slice(0, g + 1).map((_) => ({ ..._, wrapped: !0 })) : []
  ].find((_) => _.chord !== d.chord) ?? null;
  let j = null;
  const E = d.sectionIndex === c.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!E || o)) {
    const _ = E ? 0 : d.sectionIndex + 1, b = c[_], w = b.bars[0].first;
    j = {
      section: b,
      sectionIndex: _,
      firstChord: w,
      wrapped: E,
      continues: w === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: j };
}
function ok(r) {
  const a = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), c = a.reduce((m, g) => m + o(g), 0);
  let d = 0, f = 1 / 0, p = 0;
  for (let m = 0; m <= a.length; m++) {
    const g = Math.abs(c - 2 * p);
    (g < f || g === f && p >= c - p) && (d = m, f = g), m < a.length && (p += o(a[m]));
  }
  return [a.slice(0, d), a.slice(d)];
}
const Qo = ["Gm", "F", "B♭", "E♭", "Dm", "C"], ah = "musiikin-kartta:kappale-sointuvihjeet:v1", Ma = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, yf = {
  showChords: !0,
  level: 0,
  fadeOrder: Ma
};
function Sa(r, a) {
  return !a.showChords || a.level >= a.fadeOrder[r];
}
function gf(r) {
  if (!r) return { ...yf, fadeOrder: { ...Ma } };
  try {
    const a = JSON.parse(r);
    if (!a || typeof a != "object") throw new Error("Invalid settings");
    const o = a, c = o.level, d = { ...Ma }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const p = f;
      for (const m of Qo)
        [1, 2, 3, 4].includes(p[m]) && (d[m] = p[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof c == "number" && [0, 1, 2, 3, 4].includes(c) ? c : 0,
      fadeOrder: d
    };
  } catch {
    return { ...yf, fadeOrder: { ...Ma } };
  }
}
function uk() {
  try {
    return gf(localStorage.getItem(ah));
  } catch {
    return gf(null);
  }
}
const ck = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function dk(r) {
  const a = ck.exec(r.trim());
  if (!a) return r;
  const [, o, , c = "", d = ""] = a;
  return o + "5" + c + d;
}
const fk = (r, a) => a === "power" ? dk(r) : r, hk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], mk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function pk({ version: r, position: a, loop: o = !1, onSeek: c }) {
  const [d, f] = A.useState(uk), [p, m] = A.useState(null), [g, T] = A.useState(!1), [v, j] = A.useState("full"), E = (H) => fk(H, v), _ = hr[r], b = sh(a, r), { section: w, sectionIndex: N, barIndex: B, beat: M, chord: U } = b, V = M >= 3 && w.bars[B].second ? "second" : "first", z = (H, ue, le) => `${r}:${H}:${ue}:${le}`, I = (H, ue) => z(w.id, H, ue), O = I(B, V), F = Sa(U, d), re = F && p === O, ee = (H, ue, le) => !Sa(H, d) || p === I(ue, le), xe = d.showChords && d.level === 0, Ee = Qo.filter((H) => Sa(H, d)).length, { nextSection: J } = lk(a, r, o), ce = !!J && Sa(J.firstChord, d);
  return A.useEffect(() => {
    m(null);
  }, [O]), A.useEffect(() => {
    try {
      localStorage.setItem(ah, JSON.stringify(d));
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
            checked: g,
            onChange: (H) => T(H.target.checked)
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
              onChange: () => j(H)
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
            value: d.level,
            disabled: !d.showChords,
            onChange: (H) => {
              const ue = Number(H.target.value);
              f((le) => ({ ...le, level: ue })), m(null);
            },
            children: hk.map((H) => /* @__PURE__ */ s.jsx("option", { value: H.value, children: H.label }, H.value))
          }
        )
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Ee === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Ee}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ s.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ s.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ s.jsx("div", { className: "song-fade-order", children: Qo.map((H) => /* @__PURE__ */ s.jsxs("label", { children: [
        H,
        /* @__PURE__ */ s.jsx(
          "select",
          {
            "aria-label": H + ": piilotusvaihe",
            value: d.fadeOrder[H],
            onChange: (ue) => {
              const le = Number(ue.target.value);
              f((W) => ({ ...W, fadeOrder: { ...W.fadeOrder, [H]: le } })), m(null);
            },
            children: mk.map((ue) => /* @__PURE__ */ s.jsx("option", { value: ue.value, children: ue.label }, ue.value))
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
            value: w.id,
            onChange: (H) => {
              const ue = _.find((le) => le.id === H.target.value);
              ue && c(ue.start);
            },
            children: _.map((H) => /* @__PURE__ */ s.jsxs("option", { value: H.id, children: [
              kf(H.start),
              " · ",
              H.title
            ] }, H.id))
          }
        )
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ s.jsxs("p", { className: "song-current-chord", children: [
          F && !re ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ s.jsx("strong", { children: F && !re ? "?" : E(U) }),
          /* @__PURE__ */ s.jsxs("span", { children: [
            w.title,
            ", tahti ",
            B + 1,
            ", isku ",
            M,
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
          /* @__PURE__ */ s.jsx("strong", { children: ce ? "?" : E(J.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": w.title + ": tahdit", children: w.bars.map((H, ue) => {
      const le = ue === B, W = le && (M < 3 || !H.second), oe = le && M >= 3 && !!H.second, q = ee(H.first, ue, "first"), S = H.second ? ee(H.second, ue, "second") : !1, y = (q ? E(H.first) : "sointu piilossa") + (H.second ? " " + (S ? E(H.second) : "sointu piilossa") : "") + (xe && H.passingBass ? " (basson kulku " + H.passingBass + ")" : "") + (xe && H.possibleChord ? " (" + E(H.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ s.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (le ? " active" : ""),
          "aria-pressed": le,
          "aria-label": "Tahti " + (ue + 1) + ": " + y + ". Siirry kohtaan " + kf(as(N, ue, r)),
          onClick: () => c(as(N, ue, r)),
          children: [
            /* @__PURE__ */ s.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              ue + 1
            ] }),
            /* @__PURE__ */ s.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ s.jsx("strong", { className: W && q ? "now" : "", children: q ? E(H.first) : "?" }),
              H.second && /* @__PURE__ */ s.jsx("strong", { className: oe && S ? "now" : "", children: S ? E(H.second) : "?" })
            ] }),
            xe && H.passingBass && /* @__PURE__ */ s.jsxs("small", { children: [
              "Basso: (",
              H.passingBass,
              "), isku 4"
            ] }),
            xe && H.possibleChord && /* @__PURE__ */ s.jsxs("small", { children: [
              "Mahdollinen (",
              E(H.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        ue
      );
    }) }),
    g ? /* @__PURE__ */ s.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ s.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ s.jsx("div", { className: "song-all-lyrics-grid", children: ok(_).map((H, ue) => /* @__PURE__ */ s.jsx("div", { className: "song-lyrics-column", children: H.map((le) => /* @__PURE__ */ s.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ s.jsx("h5", { children: le.title }),
        le.lyrics?.map((W, oe) => /* @__PURE__ */ s.jsx("p", { children: W }, oe))
      ] }, le.id)) }, ue)) }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : w.lyrics && /* @__PURE__ */ s.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ s.jsxs("h4", { children: [
        w.title,
        ": sanat"
      ] }),
      w.lyrics.map((H, ue) => /* @__PURE__ */ s.jsx("p", { children: H }, ue))
    ] }),
    xe && w.note && /* @__PURE__ */ s.jsx("p", { className: "song-chord-note", children: w.note })
  ] });
}
const Ra = 7, vk = { name: "bluesasteikko", base: De.SCALES.mp.base, add: [[6, "♭5"]] }, Ro = [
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
    scale: vk,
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
function kk(r) {
  return De.scaleNotes(r).map(([a, o]) => De.noteName(Ra, a, o));
}
const lh = (r) => r === "pentatonic" ? 5 : 7;
function yk(r, a, o) {
  const c = a.filter((m) => m >= 1 && m <= lh(r.system)), d = De.fingeringBoxes(Ra, r.scale, r.system, c, o);
  if (r.id !== "blues") return d;
  const f = r.scale.add.map(([m]) => (Ra + m) % 12), p = (m, g) => g >= 0 && g <= o && f.includes((De.OPEN_PITCHES[m] + g) % 12);
  return d.map((m) => ({ ...m, positions: m.positions.map((g) => {
    const T = g.strings.map((j, E) => {
      if (!j.length) return j;
      const _ = j[j.length - 1];
      return p(E, _ + 1) ? [...j.slice(0, -1), _ + 1] : j;
    }), v = T.flat();
    return { ...g, strings: T, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const jf = 17;
function gk({ open: r }) {
  const [a, o] = A.useState("mp"), [c, d] = A.useState({ pentatonic: [], "3nps": [] }), [f, p] = A.useState(!1), [m, g] = A.useState(!1), T = A.useRef(null), v = Ro.find((N) => N.id === a) ?? Ro[0], j = c[v.system], E = yk(v, j, jf), _ = E.some((N) => N.positions.length > 0), b = De.renderBoard(Ra, v.scale, jf, {
    automatic: !0,
    boxes: E,
    onlyBoxNotes: _ && f,
    label: v.title + (j.length ? ", " + j.map((N) => "boksi " + N).join(", ") : "")
  });
  A.useEffect(() => {
    const N = T.current;
    !N || !r || E.length === 1 && De.revealPositions(N, ".box-highlight");
  }, [b, r]);
  function w(N, B) {
    d((M) => ({ ...M, [v.system]: B ? [...M[v.system], N].sort((U, V) => U - V) : M[v.system].filter((U) => U !== N) }));
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ s.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ s.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ s.jsx("select", { value: a, onChange: (N) => o(N.target.value), children: Ro.map((N) => /* @__PURE__ */ s.jsx("option", { value: N.id, children: N.title }, N.id)) })
    ] }) }),
    /* @__PURE__ */ s.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ s.jsx("strong", { children: v.title }),
      /* @__PURE__ */ s.jsx("span", { children: kk(v.scale).join(" · ") })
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
        dangerouslySetInnerHTML: { __html: b }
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
      /* @__PURE__ */ s.jsx("summary", { onClick: (N) => {
        N.preventDefault(), g((B) => !B);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ s.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ s.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: lh(v.system) }, (N, B) => B + 1).map((N) => /* @__PURE__ */ s.jsxs("label", { className: "box-toggle", "data-box": N, children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            value: N,
            checked: j.includes(N),
            onChange: (B) => w(N, B.target.checked)
          }
        ),
        " Boksi ",
        N
      ] }, v.system + N)) }),
      /* @__PURE__ */ s.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ s.jsx(
          "input",
          {
            type: "checkbox",
            checked: _ && f,
            disabled: !_,
            onChange: (N) => p(N.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: _ ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
let oh = null;
function jk() {
  return rk(new URLSearchParams(location.search).get("kappale")) ?? oh ?? ik;
}
function xk(r) {
  oh = r;
  const a = new URL(location.href);
  rh(a.searchParams.get("kappale")) && (a.searchParams.set("kappale", sk(r)), history.replaceState(history.state, "", a.pathname + a.search + a.hash));
}
const Sk = {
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
}, xf = 1e-3;
function Sf(r, a) {
  try {
    r.currentTime = a;
  } catch {
  }
}
function wf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const a = Math.floor(r);
  return String(Math.floor(a / 60)) + ":" + String(a % 60).padStart(2, "0");
}
function wk({ onBack: r }) {
  const a = A.useRef(null), o = A.useRef(null), c = A.useRef(null), d = A.useRef(0), f = A.useRef(new Gf()), p = A.useRef(null), [m, g] = A.useState(jk), T = Sk[m], [v, j] = A.useState(!1), [E, _] = A.useState(!0), [b, w] = A.useState(!0), [N, B] = A.useState(!1), [M, U] = A.useState(!1), [V, z] = A.useState(!1), [I, O] = A.useState(Xp), [F] = A.useState(() => uv()), re = A.useRef(null), [ee, xe] = A.useState(""), [Ee, J] = A.useState(0), [ce, H] = A.useState(0), [ue, le] = A.useState("");
  function W(D = !1, ne) {
    const ae = a.current;
    if (ae)
      for (const de of [o.current, c.current])
        de && (!ne || de === ne) && f.current.align(ae, de, D);
  }
  function oe() {
    return [
      ["backing", a.current, !0],
      ["guitar", o.current, E],
      ["vocals", c.current, b]
    ];
  }
  function q(D = I, ne) {
    for (const [ae, de, Ne] of oe()) {
      if (!de) continue;
      const we = Yd(ae, D, ne?.[ae] ?? Ne);
      if (F === "webaudio" && re.current?.routed(de))
        re.current.setLevel(de, we);
      else
        try {
          de.volume = Yd(ae, D);
        } catch {
        }
    }
  }
  function S(D) {
    O(D), Zp(D), q(D);
  }
  function y() {
    d.current++, a.current?.pause(), o.current?.pause(), c.current?.pause(), j(!1);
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
      J(0), H(0), le(""), g(D), xk(D);
    }
  }
  function fe(D) {
    const ne = a.current;
    if (!ne || !Number.isFinite(D)) return;
    const ae = Math.max(0, Math.min(D, Number.isFinite(ne.duration) ? ne.duration : D));
    p.current = ae, J(ae), Sf(ne, ae);
  }
  function Se(D) {
    const ne = p.current;
    if (ne === null || D !== a.current || D.seeking) return;
    const ae = Number.isFinite(D.duration) ? Math.min(ne, D.duration) : ne;
    if (ae !== ne && (p.current = ae, J(ae)), Math.abs(D.currentTime - ae) < xf) return;
    const de = D.seekable;
    for (let Ne = 0; Ne < de.length; Ne++)
      if (de.start(Ne) <= ae && ae <= de.end(Ne)) {
        Sf(D, ae);
        return;
      }
  }
  function G(D) {
    if (D !== a.current) return;
    const ne = p.current;
    if (ne === null)
      J(D.currentTime);
    else if (D.readyState >= 1 && !D.seeking && Math.abs(D.currentTime - ne) < xf) {
      p.current = null, W(!0);
      return;
    }
    D.paused || W();
  }
  async function K() {
    const D = a.current, ne = o.current, ae = c.current;
    if (!D || !ne || !ae) return;
    if (v) {
      y();
      return;
    }
    le("");
    const de = p.current ?? D.currentTime;
    if (Number.isFinite(D.duration) && de >= D.duration - 0.05 && fe(0), Se(D), F === "webaudio") {
      const we = re.current ??= new fv(), Le = we.unlock() && [D, ne, ae].map((Xe) => we.route(Xe)).every(Boolean);
      xe(Le ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + we.lastError);
    }
    q(), ne.muted = !E, ae.muted = !b, W(!0);
    const Ne = ++d.current;
    try {
      E || ne.pause(), b || ae.pause();
      const we = [D.play(), ...E ? [ne.play()] : [], ...b ? [ae.play()] : []];
      if (await Promise.all(we), Ne !== d.current) return;
      if (W(), j(!0), F === "webaudio" && re.current?.routed(D)) {
        const Le = re.current;
        setTimeout(() => {
          Ne === d.current && Le.state !== "running" && le(`Ääni ei käynnistynyt (Web Audio: ${Le.state}). Pysäytä ja soita uudelleen.${Le.lastError ? " " + Le.lastError : ""}`);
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
    _(D), q(I, { guitar: D }), te(o.current, D, "Kitararaita");
  }
  function ve(D) {
    w(D), q(I, { vocals: D }), te(c.current, D, "Lauluraita");
  }
  return A.useEffect(() => {
    const D = () => {
      document.hidden && y();
    };
    return document.addEventListener("visibilitychange", D), () => {
      document.removeEventListener("visibilitychange", D), d.current++, a.current?.pause(), o.current?.pause(), c.current?.pause(), re.current?.close();
    };
  }, []), A.useEffect(() => {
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
          wf(Ee),
          " / ",
          wf(ce)
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "checkbox",
              checked: E,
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
              checked: b,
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
              checked: N,
              onChange: (D) => B(D.target.checked)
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
          loop: N,
          onLoadedMetadata: (D) => {
            D.currentTarget === a.current && (H(D.currentTarget.duration), Se(D.currentTarget));
          },
          onProgress: (D) => Se(D.currentTarget),
          onCanPlay: (D) => Se(D.currentTarget),
          onTimeUpdate: (D) => G(D.currentTarget),
          onEnded: (D) => {
            D.currentTarget !== a.current || D.currentTarget.loop || (p.current = null, o.current?.pause(), c.current?.pause(), j(!1), J(D.currentTarget.duration));
          },
          onPause: (D) => {
            D.currentTarget === a.current && j(!1);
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
          muted: !E,
          loop: N,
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
          muted: !b,
          loop: N,
          onLoadedMetadata: () => {
            a.current?.paused && W(!0);
          },
          onError: () => le(T.label + ": lauluraita puuttuu tai ei lataudu.")
        },
        m + "-vocals"
      )
    ] }),
    /* @__PURE__ */ s.jsxs("details", { className: "song-chart-collapse", open: M, children: [
      /* @__PURE__ */ s.jsx("summary", { onClick: (D) => {
        D.preventDefault(), U((ne) => !ne);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ s.jsx(pk, { version: m, position: Ee, loop: N, onSeek: fe })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { className: "song-scales-collapse", open: V, children: [
      /* @__PURE__ */ s.jsx("summary", { onClick: (D) => {
        D.preventDefault(), z((ne) => !ne);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ s.jsx(gk, { open: V })
    ] })
  ] });
}
const Yo = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, _a = (r, a = 1) => r.toFixed(a).replace(".", ",").replace("-", "−"), uh = (r) => {
  const a = Math.round(r);
  return (a > 0 ? "+" : a < 0 ? "−" : "±") + Math.abs(a);
}, Jo = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function Nk(r, a, o, c) {
  if (c) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${Jo(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function ch({ frame: r, threshold: a }) {
  const o = r?.rms ?? 0, c = dr(o), d = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= a ? "over" : "under";
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, c)),
      "aria-valuetext": `${_a(Math.max(-60, c), 0)} desibeliä${o >= a ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "meter-fill", style: { width: `${ef(o) * 100}%` } }),
        /* @__PURE__ */ s.jsx("div", { className: "meter-threshold", style: { left: `${ef(a) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Ek({ mic: r, frame: a, heard: o, s: c, now: d }) {
  const f = Jf(r.phase, a), p = o && d - o.at < 1500 ? o : null, m = f === "pitch" || f === "untuned" || p ? p ? `Kuulen: ${Pe(p.midi, c.flats, !0)} · ${uh(p.cents)} senttiä${p.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : Yo[f];
  return /* @__PURE__ */ s.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ s.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ s.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ s.jsx(ch, { frame: a, threshold: c.minRms })
  ] });
}
function Ck({ mic: r, frame: a, heard: o, accepted: c, now: d, s: f, change: p, devices: m, locked: g, calibrating: T, calibration: v, onTest: j, onStop: E, onCalibrate: _ }) {
  const b = A.useId(), w = Jf(r.phase, a), N = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", B = r.phase === "on", M = o && d - o.at < 1500 ? o : null, U = M && (w === "pitch" || w === "untuned"), V = B && (a?.peak ?? 0) >= 0.98, z = r.phase === "error" ? [] : Nk(w, f, r.info, V), I = !f.device || m.some((F) => F.deviceId === f.device), O = (F, re) => p({ ...f, [F]: re });
  return /* @__PURE__ */ s.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ s.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ s.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ s.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ s.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : Yo[w],
      w === "pitch" && M ? ` ${Pe(M.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ s.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${Jo(r.info)}.` : r.phase === "error" ? r.error : Yo[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    B && /* @__PURE__ */ s.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ s.jsxs("dd", { "data-testid": "mic-device", children: [
          Jo(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(a?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ s.jsxs("dd", { children: [
          /* @__PURE__ */ s.jsx(ch, { frame: a, threshold: f.minRms }),
          /* @__PURE__ */ s.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            _a(Math.max(-60, dr(a?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ s.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: M ? Pe(M.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-frequency", children: M ? `${_a(M.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-cents", children: M ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          uh(M.cents),
          " senttiä",
          /* @__PURE__ */ s.jsx("span", { className: `cents ${M.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ s.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, M.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: U ? "" : "stale", children: [
        /* @__PURE__ */ s.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ s.jsx("dd", { "data-testid": "mic-clarity", children: M ? `${Math.round(M.clarity * 100)} %` : a?.clarity !== void 0 && w === "noise" ? `${Math.round(a.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    B && c && d - c.timestamp < 4e3 && /* @__PURE__ */ s.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      Pe(c.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && B && /* @__PURE__ */ s.jsx("ul", { className: "mic-advice", children: z.map((F) => /* @__PURE__ */ s.jsx("li", { children: F }, F)) }),
    r.phase === "error" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ s.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
      N ? /* @__PURE__ */ s.jsx("button", { type: "button", onClick: E, children: "Lopeta testi" }) : /* @__PURE__ */ s.jsx("button", { type: "button", className: f.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: g, onClick: j, children: "Testaa mikrofoni" }),
      N && B && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: T, onClick: _, children: T ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    g && r.purpose !== "test" && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ s.jsxs("fieldset", { className: "plain", disabled: g, children: [
        /* @__PURE__ */ s.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ s.jsxs("select", { id: `${b}-device`, value: f.device, onChange: (F) => O("device", F.target.value), children: [
              /* @__PURE__ */ s.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !I && /* @__PURE__ */ s.jsx("option", { value: f.device, children: "Aiemmin valittu laite" }),
              m.map((F, re) => /* @__PURE__ */ s.jsx("option", { value: F.deviceId, children: F.label || `Äänitulo ${re + 1}` }, F.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              _a(dr(f.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${b}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: f.minRms, onChange: (F) => O("minRms", Number(F.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${b}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(f.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${b}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: f.clarity, onChange: (F) => O("clarity", Number(F.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${b}-stability`, children: [
              "Vakaa sävel vähintään · ",
              f.stability,
              " ms"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${b}-stability`, type: "range", min: "120", max: "800", step: "20", value: f.stability, onChange: (F) => O("stability", Number(F.target.value)) })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ s.jsxs("label", { htmlFor: `${b}-cents`, children: [
              "Vireen toleranssi · ±",
              f.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ s.jsx("input", { id: `${b}-cents`, type: "range", min: "10", max: "45", step: "1", value: f.cents, onChange: (F) => O("cents", Number(F.target.value)) })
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
const Tk = (r) => r.mode === "scale" ? De.scaleNotes(De.SCALES[r.scale]) : Mi[r.mode === "caged" ? "maj" : r.chord].tones, Nf = (r, a) => Tk(r).find(([o]) => o === a)?.[1], dh = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Mk = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function _k(r, a) {
  return a.choices === "note" ? "Valitse sävelnimi." : a.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function bk(r, a, o, c, d) {
  return a.choices === "degree" ? `Oikein! ${ts(r.root, a.interval, a.degree)} on ${a.degree}. aste.` : dh(r) ? `Oikein! ${a.degree}. aste on ${ts(r.root, a.interval, a.degree)}.` : r.mode === "interval" ? `Oikein! ${Pe(a.reference, r.flats, !0)} → ${a.name} on ${ns[a.interval]} ${Mk(a)}.` : r.mode === "notes" ? o === "board" && d ? `Oikein! ${Pe(d.midi, r.flats)} on ${Tf[d.string]}: ${_i(d.fret)}.` : `Oikein! Soitit sävelen ${Pe(c, r.flats, !0)}.` : `Oikein! Sävel oli ${a.name}.`;
}
function Ak(r, a, o, c, d) {
  if (o === "note") return `Ei ${Pe(c, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Nf(r, c) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Be(d.midi) === Be(a.midi);
  if (r.mode === "notes")
    return d.string !== a.position.string ? `Tuo on ${Xt[d.string]}-kieli. Etsi sävel ${qo[a.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${a.name}.` : `Tuo on ${Pe(d.midi, r.flats)}. Etsi ${a.name}.`;
  if (dh(r)) {
    const p = Be(d.midi - r.root), m = Nf(r, p), g = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? f && a.check === "pitch" && d.midi !== a.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${a.name}.` : f ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${a.degree}. aste sen sisältä.` : `Tuo on ${ts(r.root, p, m)} eli ${m}. aste. Etsi ${a.degree}. aste.` : `Tuo on ${Pe(d.midi, r.flats)}, joka ei kuulu ${g}. Etsi ${a.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${Pe(d.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Pk(r, a, o) {
  const c = Pe(o, r.flats, !0);
  return Be(o) === Be(a.midi) ? `Kuulin sävelen ${c}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${c}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function fh(r, a = !1) {
  const o = r.split(":"), c = (p) => Number(o[p]), d = (...p) => p.every((m) => Number.isInteger(c(m))), f = (p, m) => Xt[p] ? `${Xt[p]}-kieli, ${_i(m)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? f(c(1), c(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${Pe(c(1), a)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${Pe(c(1), a, !0)}` : d(1, 2) && f(c(1), c(2)) ? `Kuule ja toista: ${f(c(1), c(2))}` : null;
    case "interval":
      return d(1) && ns[c(1)] ? `${ns[c(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const p = o[2];
      if (!d(1, 3) || !Mi[p]) return null;
      const m = Mi[p].tones.find(([g]) => g === c(3))?.[1];
      return m ? `${Mf(c(1), p)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const p = De.SCALES[o[2]];
      if (!d(1) || !p) return null;
      const m = `${ui(c(1))}-${p.name}`;
      if (o.length === 5 && d(3)) {
        const g = De.scaleNotes(p).find(([T]) => T === c(3))?.[1];
        return g ? `${m}: ${g}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${m}: ${f(c(3), c(4))}` : null;
    }
    case "caged": {
      if (!d(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const p = `${ui(c(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && d(3)) {
        const m = Mi.maj.tones.find(([g]) => g === c(3))?.[1];
        return m ? `${p}: ${m}. aste` : null;
      }
      return d(3, 4) && f(c(3), c(4)) ? `${p}: ${f(c(3), c(4))}` : null;
    }
    default:
      return null;
  }
}
function Ef(r) {
  return Object.entries(r).flatMap(([a, o]) => {
    const [c, d, f, ...p] = a.split(":");
    return !p.length || !["solo", "guided"].includes(f) ? [] : [{ key: a, input: c, check: d, guided: f === "guided", item: p.join(":"), mode: p[0], stat: o }];
  });
}
const Xo = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Lk = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Rk(r) {
  const a = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${ar(r.mode)}${r.hints ? ` · ${Oa[r.hints].title}` : ""} · ${a} · keskimäärin ${Xo(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function Ok({ store: r, s: a, locked: o, changed: c }) {
  const [d, f] = A.useState(""), p = A.useRef(null), { recent: m, sessions: g, stats: T } = r.data, v = bi(a), j = Lf(a), E = [...new Set(m.map((M) => M.mode))].map((M) => {
    const U = m.filter((V) => V.mode === M);
    return { mode: M, ...Do(U), last: Math.max(...U.map((V) => V.at)) };
  }).sort((M, U) => U.last - M.last), _ = Ef(T).filter((M) => !M.guided && M.mode === a.mode && M.input === v && M.check === j && M.stat.attempts >= 3).map((M) => ({ ...M, score: eu(M.stat), text: fh(M.item, a.flats) })).filter((M) => M.text && M.score < 0.8).sort((M, U) => M.score - U.score).slice(0, 5), b = Ef(T).reduce((M, U) => M + U.stat.attempts, 0);
  function w() {
    const M = new Blob([JSON.stringify(r.data, null, 2)], { type: "application/json" }), U = URL.createObjectURL(M), V = document.createElement("a");
    V.href = U, V.download = "musiikin-kartta-harjoittelu.json", V.click(), setTimeout(() => URL.revokeObjectURL(U), 1e3);
  }
  async function N(M) {
    if (M)
      try {
        const U = await M.text();
        if (b && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(U), f(r.warning ? "" : "Varmuuskopio palautettu."), c();
      } catch {
        f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        p.current && (p.current.value = "");
      }
  }
  async function B() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (await r.clearProgress(), f(r.warning ? "" : "Harjoitustulokset poistettu."), c());
  }
  return /* @__PURE__ */ s.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ s.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    b === 0 ? /* @__PURE__ */ s.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { children: [
        b,
        " vastattua kysymystä · ",
        g.length,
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
        /* @__PURE__ */ s.jsx("tbody", { children: E.map((M) => /* @__PURE__ */ s.jsxs("tr", { children: [
          /* @__PURE__ */ s.jsx("th", { scope: "row", children: ar(M.mode) }),
          /* @__PURE__ */ s.jsx("td", { children: M.count }),
          /* @__PURE__ */ s.jsx("td", { children: M.solo ? `${M.soloFirst}/${M.solo} · ${Math.round(M.soloFirst / M.solo * 100)} %` : "–" }),
          /* @__PURE__ */ s.jsx("td", { children: M.guided }),
          /* @__PURE__ */ s.jsx("td", { children: Xo(M.ms / M.count) })
        ] }, M.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ s.jsx("h3", { children: "Seuraavaksi" }),
    _.length ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        ar(a.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ s.jsx("ul", { children: _.map((M) => /* @__PURE__ */ s.jsxs("li", { children: [
        M.text,
        " · viime aikoina ",
        Math.round(rs(M.stat) * 100),
        " % heti oikein · ",
        Xo(ss(M.stat))
      ] }, M.key)) })
    ] }) : /* @__PURE__ */ s.jsx("p", { children: b ? `Harjoituksessa ${ar(a.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ s.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Lk[a.input],
        ") ja tarkistuksella (",
        a.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ s.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ s.jsx(Op, { area: { strings: a.strings, min: a.min, max: a.max, fixed: "" }, stats: T, input: a.input, check: a.check, flats: a.flats })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      g.length ? /* @__PURE__ */ s.jsx("ul", { children: g.slice(-10).reverse().map((M) => /* @__PURE__ */ s.jsx("li", { children: Rk(M) }, M.id)) }) : /* @__PURE__ */ s.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ s.jsxs("details", { children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ s.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ s.jsx("button", { type: "button", onClick: w, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ s.jsx("button", { type: "button", disabled: o, onClick: () => p.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ s.jsx("input", { ref: p, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (M) => {
          N(M.target.files?.[0]);
        } }),
        /* @__PURE__ */ s.jsx("button", { type: "button", disabled: o || !b, onClick: B, children: "Poista harjoitustulokset" })
      ] }),
      d && /* @__PURE__ */ s.jsx("p", { role: "status", children: d })
    ] }),
    r.warning && /* @__PURE__ */ s.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function $k() {
  try {
    return new Vd(localStorage, navigator.locks);
  } catch {
    return new Vd();
  }
}
const Cf = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Fk = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Ik = [0, 2, 4, 5, 7, 9, 11];
function Dk(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function zk() {
  const [r] = A.useState($k), [a, o] = A.useState(() => Sp(location.search, r.data.settings)), [, c] = A.useReducer((R) => R + 1, 0);
  A.useEffect(() => r.subscribe(c), [r]);
  const d = A.useRef(null), f = A.useRef(new Lv()), p = A.useRef(new os()), m = A.useRef(0), g = A.useRef(), T = A.useRef(), v = A.useRef(null), j = A.useRef(0), E = A.useRef(null), _ = A.useRef(a);
  _.current = a;
  const [b, w] = A.useState({ phase: "off", purpose: "none" }), N = A.useRef(b), B = (R) => {
    N.current = R, w(R);
  }, [M, U] = A.useState(null), [V, z] = A.useState(null), [I, O] = A.useState(null), [F, re] = A.useState(0), [ee, xe] = A.useState([]), [Ee, J] = A.useState(!1), [ce, H] = A.useState(!1), [ue, le] = A.useState(""), [W, oe] = A.useState("info"), [q, S] = A.useState(""), [y, ie] = A.useState(0), [fe, Se] = A.useState([]), [G, K] = A.useState([]), [te, X] = A.useState(null), [ve, D] = A.useState(!1), [ne, ae] = A.useState(""), [de, Ne] = A.useState(""), [we, Le] = A.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : rh(R.get("kappale")) ? "songs" : Gp(R.get("polku"));
  }), [Xe, He] = A.useState(() => {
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
    kv().then(xe).catch(() => {
    });
  };
  function Ie() {
    clearTimeout(T.current), v.current = null, D(!1);
  }
  function Ze() {
    U(null), z(null), O(null);
  }
  function mt() {
    f.current.stop(), Ie(), B({ phase: "off", purpose: "none" }), Ze();
  }
  async function Zt(R) {
    if (f.current.active && N.current.phase === "on")
      return Ie(), B({ ...N.current, purpose: R }), f.current.rearm(), !0;
    B({ phase: "requesting", purpose: R }), Ze();
    try {
      const me = await f.current.start(_.current.device, {
        ...Cf(_.current),
        onFrame: (Ve) => Lt.current.frame(Ve),
        onStableNote: (Ve) => Lt.current.stable(Ve)
      }, () => Lt.current.lost());
      return me ? (B({ phase: "on", purpose: R, info: me }), Ye(), !0) : !1;
    } catch (me) {
      return B({ phase: "error", purpose: "none", error: Pv(me) }), !1;
    }
  }
  function It(R) {
    v.current?.push(R.rms);
    const me = performance.now();
    me - j.current < 66 || (j.current = me, U(R), re(me), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: me }));
  }
  function qt(R) {
    N.current.purpose === "test" ? O(R) : N.current.purpose === "round" && Rt(R.midi, "mic", void 0, R.heldMs);
  }
  function Gt() {
    const R = N.current.purpose === "round";
    Ie(), Ze(), B({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const me = d.current;
    R && me && ["active", "feedback", "paused"].includes(me.phase) && (be(), H(!1), me.pause(), S("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), c());
  }
  const Lt = A.useRef({ frame: It, stable: qt, lost: Gt });
  Lt.current = { frame: It, stable: qt, lost: Gt };
  function gn(R) {
    const me = is(R), Ve = me.device !== _.current.device;
    r.settings(me, _.current), _.current = me, o(me), S(""), f.current.active && (Ve && N.current.purpose === "test" ? (mt(), Zt("test")) : f.current.setOptions(Cf(me)));
  }
  function Ce(R) {
    Ne(""), d.current = null, He(!1), Le(R);
  }
  function on() {
    ae(""), Zt("test");
  }
  function _e() {
    N.current.phase !== "on" || N.current.purpose !== "test" || (Ie(), v.current = [], D(!0), ae("Mitataan taustakohinaa kolme sekuntia. Älä soita."), T.current = setTimeout(() => {
      const R = v.current ?? [];
      if (Ie(), R.length < 10) {
        ae("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: me, noise: Ve, loud: pt } = Rv(R);
      gn({ ..._.current, minRms: me }), ae(`Taustakohina on ${Math.round(dr(Ve))} dB ja äänikynnys nyt ${Math.round(dr(me))} dB. ${pt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function be() {
    m.current++, clearTimeout(g.current), p.current.stop();
  }
  function Re(R, me) {
    const Ve = [...R.results], pt = Date.now();
    return (Qe) => {
      const jt = Qe === void 0 ? Ve : Ve.filter((vt) => vt.at > Qe);
      if (!jt.length) return null;
      const fn = Do(jt);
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
    R.pause(), f.current.pause(), H(!0), oe("info"), le("Kuuntele…"), c();
    try {
      await p.current.play(R.question.sound);
    } catch {
      me === m.current && S("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    me !== m.current || d.current !== R || (R.resume(), f.current.resume(), H(!1), le(""), c());
  }
  async function at(R) {
    Se([]), K([]), X(null), S(""), ie(R.hintLevel), f.current.rearm(), oe("info"), le(""), c(), R.question?.sound.length && await Ge(R);
  }
  async function un() {
    const R = _.current, me = Fo(R);
    if (me) {
      S(me);
      return;
    }
    be();
    const Ve = m.current;
    if (S(""), ae(""), Ne(""), ja(R)) {
      J(!0);
      const Qe = await Zt("round");
      if (Ve !== m.current) return;
      if (J(!1), !Qe) {
        S("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else N.current.phase !== "off" && mt();
    const pt = new Hp(
      R,
      () => r.data.stats,
      (Qe) => {
        r.record(Qe, Re(pt, !1));
      }
    );
    try {
      pt.start();
    } catch (Qe) {
      N.current.purpose === "round" && mt(), S(Qe instanceof Error ? Qe.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = pt, requestAnimationFrame(() => E.current?.scrollIntoView({ block: "start", behavior: "auto" })), await at(pt);
  }
  function Nt() {
    be(), J(!1), mt();
  }
  function Rt(R, me, Ve, pt = 0) {
    const Qe = d.current, jt = Qe?.question;
    if (!Qe || !jt || Qe.phase !== "active") return;
    const fn = Qe.answer(R, me, Ve, pt);
    if (fn !== "ignored") {
      if (fn === "candidate")
        X(R), oe("bad"), le(Pk(Qe.settings, jt, R));
      else if (fn === "wrong")
        Ve ? Se((vt) => [...vt, Ve]) : K((vt) => [...vt, R]), oe("bad"), le(Ak(Qe.settings, jt, me, R, Ve));
      else if (X(null), oe("good"), le(bk(Qe.settings, jt, me, R, Ve)), Qe.settings.advance) {
        const vt = m.current;
        g.current = setTimeout(() => {
          vt === m.current && Tn();
        }, me === "mic" ? 1800 : 1400);
      }
      c();
    }
  }
  async function Tn() {
    const R = d.current;
    if (!(!R || R.phase !== "feedback")) {
      be();
      try {
        R.next();
      } catch (me) {
        cn(!1), S(me instanceof Error ? me.message : "Seuraavaa kysymystä ei voitu muodostaa.");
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
    be(), H(!1), J(!1), (N.current.purpose === "round" || N.current.phase === "requesting") && mt();
    const me = d.current, Ve = m.current;
    me?.stop(), X(null), ie(0), Se([]), K([]), S("");
    const pt = () => {
      Ve === m.current && (Ne(R ? "complete" : "stopped"), oe("info"), le(""), c());
    }, Qe = me && r.session(Re(me, R));
    Qe ? Qe.then(pt) : pt();
  }
  function Mn() {
    const R = d.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    be(), H(!1), R.pause();
    const me = N.current.purpose === "round";
    me && mt(), oe("info"), le(`Harjoitus on tauolla.${me ? " Mikrofoni on suljettu." : ""}`), c();
  }
  async function us() {
    const R = d.current;
    if (!R || R.phase !== "paused" || ce) return;
    be();
    const me = m.current;
    if (S(""), ja(R.settings)) {
      J(!0);
      const Ve = await Zt("round");
      if (me !== m.current) return;
      if (J(!1), !Ve) {
        S("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), oe("info"), le(""), c(), R.phase === "active" && (f.current.rearm(), R.question?.sound.length && await Ge(R));
  }
  function mr(R) {
    const me = d.current;
    !me || me.phase !== "active" || (me.useHint(R), ie(R), c());
  }
  const fi = A.useRef({ hidden: () => {
  }, restored: () => {
  } });
  fi.current = {
    hidden: () => {
      const R = d.current;
      R && ["active", "feedback"].includes(R.phase) || ce ? Mn() : N.current.phase !== "off" && N.current.phase !== "error" && (be(), J(!1), mt());
    },
    restored: () => {
      J(!1), H(!1), B({ phase: "off", purpose: "none" }), Ze(), c();
    }
  }, A.useEffect(() => {
    Ye();
    const R = () => Ye();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const me = () => {
      m.current++, clearTimeout(g.current), clearTimeout(T.current), f.current.stop(), p.current.stop(), Av(), d.current?.pause();
    }, Ve = () => {
      document.hidden && fi.current.hidden();
    }, pt = (Qe) => {
      Qe.persisted && fi.current.restored();
    };
    return document.addEventListener("visibilitychange", Ve), window.addEventListener("pagehide", me), window.addEventListener("pageshow", pt), () => {
      me(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Ve), window.removeEventListener("pagehide", me), window.removeEventListener("pageshow", pt);
    };
  }, []);
  const Pi = A.useRef(null), hi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${ce}`;
  A.useEffect(() => {
    const R = d.current, me = E.current, Ve = document.activeElement;
    !R || !me || !(Ve === document.body || me.contains(Ve)) || (R.phase === "feedback" ? Pi.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !ce && (Ve === document.body || Ve === Pi.current) && me.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [hi]);
  const $e = d.current, Je = !!$e && ["active", "paused", "feedback"].includes($e.phase), tt = Je ? $e.settings : a, dt = Je ? $e.question : void 0, Dt = !!dt && !!$e?.answered, dn = Je && $e.phase === "paused" && !ce && !Dt, zn = Je && $e.phase === "active" && !ce, pr = Je ? null : Fo(a), vr = Je || Ee, cs = Ai(tt), _n = Fp(tt), Bn = dt && !Dt ? y : 0, Li = dt ? Up(tt, dt, Dt ? 2 : Bn) : { marks: [], text: "" }, ds = [...new Map([...Li.marks, ...Dt ? [] : fe.map((R) => ({ ...R, label: Pe(R.midi, tt.flats), kind: "wrong" }))].map((R) => [Ue(R), R])).values()], fs = Je && ja(tt), hs = !!dt && !dn && (dt.choices === "position" || ds.length > 0), Et = $e ? Do($e.results) : null, ms = !$e || tt.hints !== "fade" ? "" : $e.index <= 3 ? " · vastaus näkyy" : $e.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", ps = $e && !Je ? $e.results.filter((R) => R.errors > 0 || R.hint) : [], [Ia, lt] = Dk(tt), Vn = /* @__PURE__ */ s.jsxs("div", { className: "intro", children: [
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
      r.dismissNotice(), c();
    }, children: "Selvä" })
  ] });
  return !Je && we === null ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(Qp, { onSelect: Ce })
  ] }) : !Je && we === "scales" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(Jv, { onBack: gt })
  ] }) : !Je && we === "ear" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    Xe ? /* @__PURE__ */ s.jsx(Xv, { onBack: st }) : /* @__PURE__ */ s.jsx(Yp, { onBack: gt, onNotes: et })
  ] }) : !Je && we === "chords" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(ek, { onBack: gt })
  ] }) : !Je && we === "songs" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx(wk, { onBack: gt })
  ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    Vn,
    jn,
    /* @__PURE__ */ s.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ s.jsxs("a", { href: Ia, children: [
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
      /* @__PURE__ */ s.jsx("strong", { children: ar(tt.mode) }),
      " · ",
      Gd(tt)
    ] }) : we === "legacy" ? /* @__PURE__ */ s.jsx(Wd, { s: a, change: gn, locked: vr, problem: pr }) : /* @__PURE__ */ s.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ s.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ s.jsx(Wd, { s: a, change: gn, locked: vr, problem: pr })
    ] }),
    !Je && (we === "legacy" || ja(a)) && /* @__PURE__ */ s.jsx(
      Ck,
      {
        mic: b,
        frame: M,
        heard: V,
        accepted: I,
        now: F,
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
    /* @__PURE__ */ s.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: E, children: [
      /* @__PURE__ */ s.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ s.jsx("h2", { id: "session-title", children: ar(tt.mode) }),
        /* @__PURE__ */ s.jsx("span", { "data-testid": "round-status", children: Je ? `Kysymys ${$e.index}${$e.total ? " / " + $e.total : " · vapaa harjoittelu"} · ${Oa[tt.hints].title}${ms}${$e.phase === "paused" && !ce ? " · tauolla" : ""}` : de === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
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
              /* @__PURE__ */ s.jsx("dd", { children: Fk(Et.ms / Et.count) })
            ] })
          ] }),
          Et.solo === 0 && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          ps.length > 0 && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            /* @__PURE__ */ s.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ s.jsx("ul", { children: [...new Set(ps.map((R) => fh(R.item, a.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ s.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ s.jsx("p", { className: "question idle", children: Gd(a) }),
        /* @__PURE__ */ s.jsx("div", { className: "action-row", children: Ee ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: Nt, children: "Peru" })
        ] }) : /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: !!pr, onClick: () => {
          un();
        }, children: $e?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !$e && /* @__PURE__ */ s.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      Je && dt && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : dt.prompt }),
        /* @__PURE__ */ s.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : ce ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : _k(tt, dt) }),
        $e.hintLevel > 0 && !Dt && /* @__PURE__ */ s.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: tt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        fs && /* @__PURE__ */ s.jsx(Ek, { mic: b, frame: M, heard: V, s: tt, now: F }),
        dt.choices === "note" && !dn && /* @__PURE__ */ s.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (tt.accidentals ? Array.from({ length: 12 }, (R, me) => me) : Ik).map((R) => /* @__PURE__ */ s.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Dt && R === dt.midi % 12 ? "right" : "", disabled: !zn || G.includes(R), onClick: () => Rt(R, "note"), children: Pe(R, tt.flats) }, R)) }),
        dt.choices === "degree" && !dn && /* @__PURE__ */ s.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (tt.mode === "scale" ? De.scaleNotes(De.SCALES[tt.scale]) : Mi[tt.chord].tones).map(([R, me]) => /* @__PURE__ */ s.jsx("button", { type: "button", className: G.includes(R) ? "wrong" : Dt && R === dt.interval ? "right" : "", disabled: !zn || G.includes(R), onClick: () => Rt(R, "degree"), children: me }, R)) }),
        hs && /* @__PURE__ */ s.jsx(
          ci,
          {
            area: _n,
            marks: ds,
            disabled: !zn || dt.choices !== "position" || tt.input === "mic",
            onAnswer: (R) => Rt(R.midi, "board", R),
            caption: cs.fixed === "shape" ? `${tt.shape}-muodon alue` : cs.fixed === "box" ? `Boksin ${tt.box} alue` : "Otelauta"
          }
        ),
        !Dt && !dn && Bn > 0 && Li.text && /* @__PURE__ */ s.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Li.text }),
        /* @__PURE__ */ s.jsx("p", { className: `feedback ${W}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: ue }),
        te !== null && $e.phase === "active" && /* @__PURE__ */ s.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => {
            $e.confirmWrong(), X(null), le("Kirjattu virheeksi. Etsi sävel uudelleen."), c();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ s.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        q && /* @__PURE__ */ s.jsx("p", { className: "error", role: "alert", children: q }),
        /* @__PURE__ */ s.jsxs("div", { className: "action-row", children: [
          $e.phase === "feedback" && /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", ref: Pi, onClick: () => {
            Tn();
          }, children: $e.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          $e.phase === "active" && !Dt && !ce && /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
            Bn === 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => mr(Math.max(1, $e.hintLevel)), children: $e.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Bn === 1 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => mr(2), children: "Näytä vastaus" }),
            Bn > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", onClick: () => ie(0), children: "Piilota vihje" })
          ] }),
          dt.sound.length > 0 && /* @__PURE__ */ s.jsx("button", { type: "button", disabled: !zn, onClick: () => {
            Ge($e);
          }, children: "Kuuntele uudelleen" }),
          $e.phase === "paused" && !ce ? /* @__PURE__ */ s.jsx("button", { type: "button", className: "primary", disabled: Ee, onClick: () => {
            us();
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
        /* @__PURE__ */ s.jsx("a", { href: wp(a), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ s.jsx(Ok, { store: r, s: a, locked: vr, changed: () => {
        const R = is(r.data.settings);
        _.current = R, o(R), c();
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
ap.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ s.jsx(zk, {}));
//# sourceMappingURL=app.js.map
