function gp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var jl = { exports: {} }, Zr = {}, Sl = { exports: {} }, Ue = {};
var Dd;
function xp() {
  if (Dd) return Ue;
  Dd = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), m = /* @__PURE__ */ Symbol.for("react.context"), f = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function j(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var C = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, _ = Object.assign, w = {};
  function E(T, S, ee) {
    this.props = T, this.context = S, this.refs = w, this.updater = ee || C;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(T, S) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, S, "setState");
  }, E.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function D() {
  }
  D.prototype = E.prototype;
  function A(T, S, ee) {
    this.props = T, this.context = S, this.refs = w, this.updater = ee || C;
  }
  var V = A.prototype = new D();
  V.constructor = A, _(V, E.prototype), V.isPureReactComponent = !0;
  var B = Array.isArray, z = Object.prototype.hasOwnProperty, Y = { current: null }, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function P(T, S, ee) {
    var ve, _e = {}, H = null, ie = null;
    if (S != null) for (ve in S.ref !== void 0 && (ie = S.ref), S.key !== void 0 && (H = "" + S.key), S) z.call(S, ve) && !O.hasOwnProperty(ve) && (_e[ve] = S[ve]);
    var be = arguments.length - 2;
    if (be === 1) _e.children = ee;
    else if (1 < be) {
      for (var De = Array(be), ne = 0; ne < be; ne++) De[ne] = arguments[ne + 2];
      _e.children = De;
    }
    if (T && T.defaultProps) for (ve in be = T.defaultProps, be) _e[ve] === void 0 && (_e[ve] = be[ve]);
    return { $$typeof: r, type: T, key: H, ref: ie, props: _e, _owner: Y.current };
  }
  function K(T, S) {
    return { $$typeof: r, type: T.type, key: S, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function G(T) {
    return typeof T == "object" && T !== null && T.$$typeof === r;
  }
  function me(T) {
    var S = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ee) {
      return S[ee];
    });
  }
  var Te = /\/+/g;
  function Z(T, S) {
    return typeof T == "object" && T !== null && T.key != null ? me("" + T.key) : S.toString(36);
  }
  function re(T, S, ee, ve, _e) {
    var H = typeof T;
    (H === "undefined" || H === "boolean") && (T = null);
    var ie = !1;
    if (T === null) ie = !0;
    else switch (H) {
      case "string":
      case "number":
        ie = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case r:
          case i:
            ie = !0;
        }
    }
    if (ie) return ie = T, _e = _e(ie), T = ve === "" ? "." + Z(ie, 0) : ve, B(_e) ? (ee = "", T != null && (ee = T.replace(Te, "$&/") + "/"), re(_e, S, ee, "", function(ne) {
      return ne;
    })) : _e != null && (G(_e) && (_e = K(_e, ee + (!_e.key || ie && ie.key === _e.key ? "" : ("" + _e.key).replace(Te, "$&/") + "/") + T)), S.push(_e)), 1;
    if (ie = 0, ve = ve === "" ? "." : ve + ":", B(T)) for (var be = 0; be < T.length; be++) {
      H = T[be];
      var De = ve + Z(H, be);
      ie += re(H, S, ee, De, _e);
    }
    else if (De = j(T), typeof De == "function") for (T = De.call(T), be = 0; !(H = T.next()).done; ) H = H.value, De = ve + Z(H, be++), ie += re(H, S, ee, De, _e);
    else if (H === "object") throw S = String(T), Error("Objects are not valid as a React child (found: " + (S === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : S) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function U(T, S, ee) {
    if (T == null) return T;
    var ve = [], _e = 0;
    return re(T, ve, "", "", function(H) {
      return S.call(ee, H, _e++);
    }), ve;
  }
  function de(T) {
    if (T._status === -1) {
      var S = T._result;
      S = S(), S.then(function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ee);
      }, function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ee);
      }), T._status === -1 && (T._status = 0, T._result = S);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var ce = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Q, ReactCurrentOwner: Y };
  function X() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: U, forEach: function(T, S, ee) {
    U(T, function() {
      S.apply(this, arguments);
    }, ee);
  }, count: function(T) {
    var S = 0;
    return U(T, function() {
      S++;
    }), S;
  }, toArray: function(T) {
    return U(T, function(S) {
      return S;
    }) || [];
  }, only: function(T) {
    if (!G(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ue.Component = E, Ue.Fragment = o, Ue.Profiler = d, Ue.PureComponent = A, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = X, Ue.cloneElement = function(T, S, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ve = _({}, T.props), _e = T.key, H = T.ref, ie = T._owner;
    if (S != null) {
      if (S.ref !== void 0 && (H = S.ref, ie = Y.current), S.key !== void 0 && (_e = "" + S.key), T.type && T.type.defaultProps) var be = T.type.defaultProps;
      for (De in S) z.call(S, De) && !O.hasOwnProperty(De) && (ve[De] = S[De] === void 0 && be !== void 0 ? be[De] : S[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) ve.children = ee;
    else if (1 < De) {
      be = Array(De);
      for (var ne = 0; ne < De; ne++) be[ne] = arguments[ne + 2];
      ve.children = be;
    }
    return { $$typeof: r, type: T.type, key: _e, ref: H, props: ve, _owner: ie };
  }, Ue.createContext = function(T) {
    return T = { $$typeof: m, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: h, _context: T }, T.Consumer = T;
  }, Ue.createElement = P, Ue.createFactory = function(T) {
    var S = P.bind(null, T);
    return S.type = T, S;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(T) {
    return { $$typeof: f, render: T };
  }, Ue.isValidElement = G, Ue.lazy = function(T) {
    return { $$typeof: v, _payload: { _status: -1, _result: T }, _init: de };
  }, Ue.memo = function(T, S) {
    return { $$typeof: x, type: T, compare: S === void 0 ? null : S };
  }, Ue.startTransition = function(T) {
    var S = Q.transition;
    Q.transition = {};
    try {
      T();
    } finally {
      Q.transition = S;
    }
  }, Ue.unstable_act = X, Ue.useCallback = function(T, S) {
    return ce.current.useCallback(T, S);
  }, Ue.useContext = function(T) {
    return ce.current.useContext(T);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(T) {
    return ce.current.useDeferredValue(T);
  }, Ue.useEffect = function(T, S) {
    return ce.current.useEffect(T, S);
  }, Ue.useId = function() {
    return ce.current.useId();
  }, Ue.useImperativeHandle = function(T, S, ee) {
    return ce.current.useImperativeHandle(T, S, ee);
  }, Ue.useInsertionEffect = function(T, S) {
    return ce.current.useInsertionEffect(T, S);
  }, Ue.useLayoutEffect = function(T, S) {
    return ce.current.useLayoutEffect(T, S);
  }, Ue.useMemo = function(T, S) {
    return ce.current.useMemo(T, S);
  }, Ue.useReducer = function(T, S, ee) {
    return ce.current.useReducer(T, S, ee);
  }, Ue.useRef = function(T) {
    return ce.current.useRef(T);
  }, Ue.useState = function(T) {
    return ce.current.useState(T);
  }, Ue.useSyncExternalStore = function(T, S, ee) {
    return ce.current.useSyncExternalStore(T, S, ee);
  }, Ue.useTransition = function() {
    return ce.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var Bd;
function ou() {
  return Bd || (Bd = 1, Sl.exports = xp()), Sl.exports;
}
var zd;
function jp() {
  if (zd) return Zr;
  zd = 1;
  var r = ou(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(f, k, x) {
    var v, g = {}, j = null, C = null;
    x !== void 0 && (j = "" + x), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (C = k.ref);
    for (v in k) u.call(k, v) && !h.hasOwnProperty(v) && (g[v] = k[v]);
    if (f && f.defaultProps) for (v in k = f.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: f, key: j, ref: C, props: g, _owner: d.current };
  }
  return Zr.Fragment = o, Zr.jsx = m, Zr.jsxs = m, Zr;
}
var Vd;
function Sp() {
  return Vd || (Vd = 1, jl.exports = jp()), jl.exports;
}
var a = Sp(), b = ou(), wa = {}, wl = { exports: {} }, Jt = {}, El = { exports: {} }, Nl = {};
var Kd;
function wp() {
  return Kd || (Kd = 1, (function(r) {
    function i(Q, le) {
      var X = Q.length;
      Q.push(le);
      e: for (; 0 < X; ) {
        var T = X - 1 >>> 1, S = Q[T];
        if (0 < d(S, le)) Q[T] = le, Q[X] = S, X = T;
        else break e;
      }
    }
    function o(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function u(Q) {
      if (Q.length === 0) return null;
      var le = Q[0], X = Q.pop();
      if (X !== le) {
        Q[0] = X;
        e: for (var T = 0, S = Q.length, ee = S >>> 1; T < ee; ) {
          var ve = 2 * (T + 1) - 1, _e = Q[ve], H = ve + 1, ie = Q[H];
          if (0 > d(_e, X)) H < S && 0 > d(ie, _e) ? (Q[T] = ie, Q[H] = X, T = H) : (Q[T] = _e, Q[ve] = X, T = ve);
          else if (H < S && 0 > d(ie, X)) Q[T] = ie, Q[H] = X, T = H;
          else break e;
        }
      }
      return le;
    }
    function d(Q, le) {
      var X = Q.sortIndex - le.sortIndex;
      return X !== 0 ? X : Q.id - le.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      r.unstable_now = function() {
        return h.now();
      };
    } else {
      var m = Date, f = m.now();
      r.unstable_now = function() {
        return m.now() - f;
      };
    }
    var k = [], x = [], v = 1, g = null, j = 3, C = !1, _ = !1, w = !1, E = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function V(Q) {
      for (var le = o(x); le !== null; ) {
        if (le.callback === null) u(x);
        else if (le.startTime <= Q) u(x), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = o(x);
      }
    }
    function B(Q) {
      if (w = !1, V(Q), !_) if (o(k) !== null) _ = !0, de(z);
      else {
        var le = o(x);
        le !== null && ce(B, le.startTime - Q);
      }
    }
    function z(Q, le) {
      _ = !1, w && (w = !1, D(P), P = -1), C = !0;
      var X = j;
      try {
        for (V(le), g = o(k); g !== null && (!(g.expirationTime > le) || Q && !me()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, j = g.priorityLevel;
            var S = T(g.expirationTime <= le);
            le = r.unstable_now(), typeof S == "function" ? g.callback = S : g === o(k) && u(k), V(le);
          } else u(k);
          g = o(k);
        }
        if (g !== null) var ee = !0;
        else {
          var ve = o(x);
          ve !== null && ce(B, ve.startTime - le), ee = !1;
        }
        return ee;
      } finally {
        g = null, j = X, C = !1;
      }
    }
    var Y = !1, O = null, P = -1, K = 5, G = -1;
    function me() {
      return !(r.unstable_now() - G < K);
    }
    function Te() {
      if (O !== null) {
        var Q = r.unstable_now();
        G = Q;
        var le = !0;
        try {
          le = O(!0, Q);
        } finally {
          le ? Z() : (Y = !1, O = null);
        }
      } else Y = !1;
    }
    var Z;
    if (typeof A == "function") Z = function() {
      A(Te);
    };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), U = re.port2;
      re.port1.onmessage = Te, Z = function() {
        U.postMessage(null);
      };
    } else Z = function() {
      E(Te, 0);
    };
    function de(Q) {
      O = Q, Y || (Y = !0, Z());
    }
    function ce(Q, le) {
      P = E(function() {
        Q(r.unstable_now());
      }, le);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, r.unstable_continueExecution = function() {
      _ || C || (_ = !0, de(z));
    }, r.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, r.unstable_next = function(Q) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var le = 3;
          break;
        default:
          le = j;
      }
      var X = j;
      j = le;
      try {
        return Q();
      } finally {
        j = X;
      }
    }, r.unstable_pauseExecution = function() {
    }, r.unstable_requestPaint = function() {
    }, r.unstable_runWithPriority = function(Q, le) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var X = j;
      j = Q;
      try {
        return le();
      } finally {
        j = X;
      }
    }, r.unstable_scheduleCallback = function(Q, le, X) {
      var T = r.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? T + X : T) : X = T, Q) {
        case 1:
          var S = -1;
          break;
        case 2:
          S = 250;
          break;
        case 5:
          S = 1073741823;
          break;
        case 4:
          S = 1e4;
          break;
        default:
          S = 5e3;
      }
      return S = X + S, Q = { id: v++, callback: le, priorityLevel: Q, startTime: X, expirationTime: S, sortIndex: -1 }, X > T ? (Q.sortIndex = X, i(x, Q), o(k) === null && Q === o(x) && (w ? (D(P), P = -1) : w = !0, ce(B, X - T))) : (Q.sortIndex = S, i(k, Q), _ || C || (_ = !0, de(z))), Q;
    }, r.unstable_shouldYield = me, r.unstable_wrapCallback = function(Q) {
      var le = j;
      return function() {
        var X = j;
        j = le;
        try {
          return Q.apply(this, arguments);
        } finally {
          j = X;
        }
      };
    };
  })(Nl)), Nl;
}
var Ud;
function Ep() {
  return Ud || (Ud = 1, El.exports = wp()), El.exports;
}
var Hd;
function Np() {
  if (Hd) return Jt;
  Hd = 1;
  var r = ou(), i = Ep();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), d = {};
  function h(e, t) {
    m(e, t), m(e + "Capture", t);
  }
  function m(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var f = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, x = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function j(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : x.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function C(e, t, n, s) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return s ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function _(e, t, n, s) {
    if (t === null || typeof t > "u" || C(e, t, n, s)) return !0;
    if (s) return !1;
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
  function w(e, t, n, s, l, c, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = c, this.removeEmptyString = p;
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
  var D = /[\-:]([a-z])/g;
  function A(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      A
    );
    E[t] = new w(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, A);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, A);
    E[t] = new w(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), E.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    E[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function V(e, t, n, s) {
    var l = E.hasOwnProperty(t) ? E[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (_(t, n, l, s) && (n = null), s || l === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var B = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), Y = /* @__PURE__ */ Symbol.for("react.portal"), O = /* @__PURE__ */ Symbol.for("react.fragment"), P = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), G = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), Z = /* @__PURE__ */ Symbol.for("react.suspense"), re = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var X = Object.assign, T;
  function S(e) {
    if (T === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      T = t && t[1] || "";
    }
    return `
` + T + e;
  }
  var ee = !1;
  function ve(e, t) {
    if (!e || ee) return "";
    ee = !0;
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
        } catch (F) {
          var s = F;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (F) {
          s = F;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (F) {
          s = F;
        }
        e();
      }
    } catch (F) {
      if (F && s && typeof F.stack == "string") {
        for (var l = F.stack.split(`
`), c = s.stack.split(`
`), p = l.length - 1, y = c.length - 1; 1 <= p && 0 <= y && l[p] !== c[y]; ) y--;
        for (; 1 <= p && 0 <= y; p--, y--) if (l[p] !== c[y]) {
          if (p !== 1 || y !== 1)
            do
              if (p--, y--, 0 > y || l[p] !== c[y]) {
                var N = `
` + l[p].replace(" at new ", " at ");
                return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
              }
            while (1 <= p && 0 <= y);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? S(e) : "";
  }
  function _e(e) {
    switch (e.tag) {
      case 5:
        return S(e.type);
      case 16:
        return S("Lazy");
      case 13:
        return S("Suspense");
      case 19:
        return S("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = ve(e.type, !1), e;
      case 11:
        return e = ve(e.type.render, !1), e;
      case 1:
        return e = ve(e.type, !0), e;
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
      case Y:
        return "Portal";
      case K:
        return "Profiler";
      case P:
        return "StrictMode";
      case Z:
        return "Suspense";
      case re:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case me:
        return (e.displayName || "Context") + ".Consumer";
      case G:
        return (e._context.displayName || "Context") + ".Provider";
      case Te:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case U:
        return t = e.displayName || null, t !== null ? t : H(e.type) || "Memo";
      case de:
        t = e._payload, e = e._init;
        try {
          return H(e(t));
        } catch {
        }
    }
    return null;
  }
  function ie(e) {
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
        return t === P ? "StrictMode" : "Mode";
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
  function be(e) {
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
  function ne(e) {
    var t = De(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, c = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(p) {
        s = "" + p, c.call(this, p);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return s;
      }, setValue: function(p) {
        s = "" + p;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function ae(e) {
    e._valueTracker || (e._valueTracker = ne(e));
  }
  function oe(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), s = "";
    return e && (s = De(e) ? e.checked ? "true" : "false" : e.value), e = s, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Se(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ae(e, t) {
    var n = t.checked;
    return X({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ye(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    n = be(t.value != null ? t.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && V(e, "checked", t, !1);
  }
  function we(e, t) {
    ge(e, t);
    var n = be(t.value), s = t.type;
    if (n != null) s === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && Pe(e, t.type, be(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function $e(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var s = t.type;
      if (!(s !== "submit" && s !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Pe(e, t, n) {
    (t !== "number" || Se(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Be = Array.isArray;
  function We(e, t, n, s) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && s && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + be(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, s && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Fe(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(o(91));
    return X({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Je(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(o(92));
        if (Be(n)) {
          if (1 < n.length) throw Error(o(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: be(n) };
  }
  function st(e, t) {
    var n = be(t.value), s = be(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), s != null && (e.defaultValue = "" + s);
  }
  function Ot(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function at(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ve(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? at(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var it, _t = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, s, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (it = it || document.createElement("div"), it.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = it.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function I(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var he = {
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
  }, se = ["Webkit", "ms", "Moz", "O"];
  Object.keys(he).forEach(function(e) {
    se.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), he[t] = he[e];
    });
  });
  function ue(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || he.hasOwnProperty(e) && he[e] ? ("" + t).trim() : t + "px";
  }
  function fe(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var s = n.indexOf("--") === 0, l = ue(n, t[n], s);
      n === "float" && (n = "cssFloat"), s ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var xe = X({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Oe(e, t) {
    if (t) {
      if (xe[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(o(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(o(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(o(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(o(62));
    }
  }
  function tt(e, t) {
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
  var vt = null;
  function Et(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Tn = null, nn = null, Bt = null;
  function Mn(e) {
    if (e = Ir(e)) {
      if (typeof Tn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Fs(t), Tn(e.stateNode, e.type, t));
    }
  }
  function fi(e) {
    nn ? Bt ? Bt.push(e) : Bt = [e] : nn = e;
  }
  function pr() {
    if (nn) {
      var e = nn, t = Bt;
      if (Bt = nn = null, Mn(e), t) for (e = 0; e < t.length; e++) Mn(t[e]);
    }
  }
  function fs(e, t) {
    return e(t);
  }
  function vr() {
  }
  var mi = !1;
  function Li(e, t, n) {
    if (mi) return e(t, n);
    mi = !0;
    try {
      return fs(e, t, n);
    } finally {
      mi = !1, (nn !== null || Bt !== null) && (vr(), pr());
    }
  }
  function pi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Fs(n);
    if (s === null) return null;
    n = s[t];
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
        (s = !s.disabled) || (e = e.type, s = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !s;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(o(231, t, typeof n));
    return n;
  }
  var He = !1;
  if (f) try {
    var rt = {};
    Object.defineProperty(rt, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", rt, rt), window.removeEventListener("test", rt, rt);
  } catch {
    He = !1;
  }
  function lt(e, t, n, s, l, c, p, y, N) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (J) {
      this.onError(J);
    }
  }
  var kt = !1, Ut = null, hn = !1, Bn = null, kr = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function yr(e, t, n, s, l, c, p, y, N) {
    kt = !1, Ut = null, lt.apply(kr, arguments);
  }
  function ms(e, t, n, s, l, c, p, y, N) {
    if (yr.apply(this, arguments), kt) {
      if (kt) {
        var F = Ut;
        kt = !1, Ut = null;
      } else throw Error(o(198));
      hn || (hn = !0, Bn = F);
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
  function zn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Ri(e) {
    if (bn(e) !== e) throw Error(o(188));
  }
  function ps(e) {
    var t = e.alternate;
    if (!t) {
      if (t = bn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, s = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var c = l.alternate;
      if (c === null) {
        if (s = l.return, s !== null) {
          n = s;
          continue;
        }
        break;
      }
      if (l.child === c.child) {
        for (c = l.child; c; ) {
          if (c === n) return Ri(l), e;
          if (c === s) return Ri(l), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = c;
      else {
        for (var p = !1, y = l.child; y; ) {
          if (y === n) {
            p = !0, n = l, s = c;
            break;
          }
          if (y === s) {
            p = !0, s = l, n = c;
            break;
          }
          y = y.sibling;
        }
        if (!p) {
          for (y = c.child; y; ) {
            if (y === n) {
              p = !0, n = c, s = l;
              break;
            }
            if (y === s) {
              p = !0, s = c, n = l;
              break;
            }
            y = y.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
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
  var At = i.unstable_scheduleCallback, ys = i.unstable_cancelCallback, gs = i.unstable_shouldYield, Ba = i.unstable_requestPaint, ht = i.unstable_now, Vn = i.unstable_getCurrentPriorityLevel, xn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, ke = i.unstable_NormalPriority, Xe = i.unstable_LowPriority, xt = i.unstable_IdlePriority, nt = null, Nt = null;
  function fn(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(nt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : If, Of = Math.log, $f = Math.LN2;
  function If(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Of(e) / $f | 0) | 0;
  }
  var xs = 64, js = 4194304;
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
    var s = 0, l = e.suspendedLanes, c = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var y = p & ~l;
      y !== 0 ? s = gr(y) : (c &= p, c !== 0 && (s = gr(c)));
    } else p = n & ~l, p !== 0 ? s = gr(p) : c !== 0 && (s = gr(c));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - jt(t), l = 1 << n, s |= e[n], t &= ~l;
    return s;
  }
  function Ff(e, t) {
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
  function Df(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var p = 31 - jt(c), y = 1 << p, N = l[p];
      N === -1 ? ((y & n) === 0 || (y & s) !== 0) && (l[p] = Ff(y, t)) : N <= t && (e.expiredLanes |= y), c &= ~y;
    }
  }
  function za(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function vu() {
    var e = xs;
    return xs <<= 1, (xs & 4194240) === 0 && (xs = 64), e;
  }
  function Va(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function xr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - jt(t), e[t] = n;
  }
  function Bf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - jt(n), c = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~c;
    }
  }
  function Ka(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - jt(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var et = 0;
  function ku(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var yu, Ua, gu, xu, ju, Ha = !1, ws = [], Kn = null, Un = null, Hn = null, jr = /* @__PURE__ */ new Map(), Sr = /* @__PURE__ */ new Map(), Gn = [], zf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Su(e, t) {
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
        jr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Sr.delete(t.pointerId);
    }
  }
  function wr(e, t, n, s, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: c, targetContainers: [l] }, t !== null && (t = Ir(t), t !== null && Ua(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Vf(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Kn = wr(Kn, e, t, n, s, l), !0;
      case "dragenter":
        return Un = wr(Un, e, t, n, s, l), !0;
      case "mouseover":
        return Hn = wr(Hn, e, t, n, s, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return jr.set(c, wr(jr.get(c) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, Sr.set(c, wr(Sr.get(c) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function wu(e) {
    var t = vi(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = zn(n), t !== null) {
            e.blockedOn = t, ju(e.priority, function() {
              gu(n);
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
  function Es(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Wa(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        vt = s, n.target.dispatchEvent(s), vt = null;
      } else return t = Ir(n), t !== null && Ua(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Eu(e, t, n) {
    Es(e) && n.delete(t);
  }
  function Kf() {
    Ha = !1, Kn !== null && Es(Kn) && (Kn = null), Un !== null && Es(Un) && (Un = null), Hn !== null && Es(Hn) && (Hn = null), jr.forEach(Eu), Sr.forEach(Eu);
  }
  function Er(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ha || (Ha = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Kf)));
  }
  function Nr(e) {
    function t(l) {
      return Er(l, e);
    }
    if (0 < ws.length) {
      Er(ws[0], e);
      for (var n = 1; n < ws.length; n++) {
        var s = ws[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Kn !== null && Er(Kn, e), Un !== null && Er(Un, e), Hn !== null && Er(Hn, e), jr.forEach(t), Sr.forEach(t), n = 0; n < Gn.length; n++) s = Gn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Gn.length && (n = Gn[0], n.blockedOn === null); ) wu(n), n.blockedOn === null && Gn.shift();
  }
  var Oi = B.ReactCurrentBatchConfig, Ns = !0;
  function Uf(e, t, n, s) {
    var l = et, c = Oi.transition;
    Oi.transition = null;
    try {
      et = 1, Ga(e, t, n, s);
    } finally {
      et = l, Oi.transition = c;
    }
  }
  function Hf(e, t, n, s) {
    var l = et, c = Oi.transition;
    Oi.transition = null;
    try {
      et = 4, Ga(e, t, n, s);
    } finally {
      et = l, Oi.transition = c;
    }
  }
  function Ga(e, t, n, s) {
    if (Ns) {
      var l = Wa(e, t, n, s);
      if (l === null) co(e, t, s, Cs, n), Su(e, s);
      else if (Vf(l, e, t, n, s)) s.stopPropagation();
      else if (Su(e, s), t & 4 && -1 < zf.indexOf(e)) {
        for (; l !== null; ) {
          var c = Ir(l);
          if (c !== null && yu(c), c = Wa(e, t, n, s), c === null && co(e, t, s, Cs, n), c === l) break;
          l = c;
        }
        l !== null && s.stopPropagation();
      } else co(e, t, s, null, n);
    }
  }
  var Cs = null;
  function Wa(e, t, n, s) {
    if (Cs = null, e = Et(s), e = vi(e), e !== null) if (t = bn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = zn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Cs = e, null;
  }
  function Nu(e) {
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
          case xn:
            return 1;
          case R:
            return 4;
          case ke:
          case Xe:
            return 16;
          case xt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Wn = null, Qa = null, Ts = null;
  function Cu() {
    if (Ts) return Ts;
    var e, t = Qa, n = t.length, s, l = "value" in Wn ? Wn.value : Wn.textContent, c = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[c - s]; s++) ;
    return Ts = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Ms(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function bs() {
    return !0;
  }
  function Tu() {
    return !1;
  }
  function Xt(e) {
    function t(n, s, l, c, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(c) : c[y]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? bs : Tu, this.isPropagationStopped = Tu, this;
    }
    return X(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = bs);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = bs);
    }, persist: function() {
    }, isPersistent: bs }), t;
  }
  var $i = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ya = Xt($i), Cr = X({}, $i, { view: 0, detail: 0 }), Gf = Xt(Cr), Ja, Xa, Tr, _s = X({}, Cr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: qa, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Tr && (Tr && e.type === "mousemove" ? (Ja = e.screenX - Tr.screenX, Xa = e.screenY - Tr.screenY) : Xa = Ja = 0, Tr = e), Ja);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Xa;
  } }), Mu = Xt(_s), Wf = X({}, _s, { dataTransfer: 0 }), Qf = Xt(Wf), Yf = X({}, Cr, { relatedTarget: 0 }), Za = Xt(Yf), Jf = X({}, $i, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Xf = Xt(Jf), Zf = X({}, $i, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), qf = Xt(Zf), em = X({}, $i, { data: 0 }), bu = Xt(em), tm = {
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
  }, nm = {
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
  }, im = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function rm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = im[e]) ? !!t[e] : !1;
  }
  function qa() {
    return rm;
  }
  var sm = X({}, Cr, { key: function(e) {
    if (e.key) {
      var t = tm[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ms(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? nm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: qa, charCode: function(e) {
    return e.type === "keypress" ? Ms(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ms(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), am = Xt(sm), om = X({}, _s, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), _u = Xt(om), lm = X({}, Cr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: qa }), um = Xt(lm), cm = X({}, $i, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), dm = Xt(cm), hm = X({}, _s, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fm = Xt(hm), mm = [9, 13, 27, 32], eo = f && "CompositionEvent" in window, Mr = null;
  f && "documentMode" in document && (Mr = document.documentMode);
  var pm = f && "TextEvent" in window && !Mr, Au = f && (!eo || Mr && 8 < Mr && 11 >= Mr), Pu = " ", Lu = !1;
  function Ru(e, t) {
    switch (e) {
      case "keyup":
        return mm.indexOf(t.keyCode) !== -1;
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
  function Ou(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ii = !1;
  function vm(e, t) {
    switch (e) {
      case "compositionend":
        return Ou(t);
      case "keypress":
        return t.which !== 32 ? null : (Lu = !0, Pu);
      case "textInput":
        return e = t.data, e === Pu && Lu ? null : e;
      default:
        return null;
    }
  }
  function km(e, t) {
    if (Ii) return e === "compositionend" || !eo && Ru(e, t) ? (e = Cu(), Ts = Qa = Wn = null, Ii = !1, e) : null;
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
        return Au && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ym = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function $u(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ym[e.type] : t === "textarea";
  }
  function Iu(e, t, n, s) {
    fi(s), t = Os(t, "onChange"), 0 < t.length && (n = new Ya("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var br = null, _r = null;
  function gm(e) {
    tc(e, 0);
  }
  function As(e) {
    var t = Vi(e);
    if (oe(t)) return e;
  }
  function xm(e, t) {
    if (e === "change") return t;
  }
  var Fu = !1;
  if (f) {
    var to;
    if (f) {
      var no = "oninput" in document;
      if (!no) {
        var Du = document.createElement("div");
        Du.setAttribute("oninput", "return;"), no = typeof Du.oninput == "function";
      }
      to = no;
    } else to = !1;
    Fu = to && (!document.documentMode || 9 < document.documentMode);
  }
  function Bu() {
    br && (br.detachEvent("onpropertychange", zu), _r = br = null);
  }
  function zu(e) {
    if (e.propertyName === "value" && As(_r)) {
      var t = [];
      Iu(t, _r, e, Et(e)), Li(gm, t);
    }
  }
  function jm(e, t, n) {
    e === "focusin" ? (Bu(), br = t, _r = n, br.attachEvent("onpropertychange", zu)) : e === "focusout" && Bu();
  }
  function Sm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return As(_r);
  }
  function wm(e, t) {
    if (e === "click") return As(t);
  }
  function Em(e, t) {
    if (e === "input" || e === "change") return As(t);
  }
  function Nm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : Nm;
  function Ar(e, t) {
    if (mn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), s = Object.keys(t);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var l = n[s];
      if (!k.call(t, l) || !mn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Vu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ku(e, t) {
    var n = Vu(e);
    e = 0;
    for (var s; n; ) {
      if (n.nodeType === 3) {
        if (s = e + n.textContent.length, e <= t && s >= t) return { node: n, offset: t - e };
        e = s;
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
      n = Vu(n);
    }
  }
  function Uu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Uu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Hu() {
    for (var e = window, t = Se(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Se(e.document);
    }
    return t;
  }
  function io(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Cm(e) {
    var t = Hu(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Uu(n.ownerDocument.documentElement, n)) {
      if (s !== null && io(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, c = Math.min(s.start, l);
          s = s.end === void 0 ? c : Math.min(s.end, l), !e.extend && c > s && (l = s, s = c, c = l), l = Ku(n, c);
          var p = Ku(
            n,
            s
          );
          l && p && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), c > s ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Tm = f && "documentMode" in document && 11 >= document.documentMode, Fi = null, ro = null, Pr = null, so = !1;
  function Gu(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    so || Fi == null || Fi !== Se(s) || (s = Fi, "selectionStart" in s && io(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Pr && Ar(Pr, s) || (Pr = s, s = Os(ro, "onSelect"), 0 < s.length && (t = new Ya("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Fi)));
  }
  function Ps(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Di = { animationend: Ps("Animation", "AnimationEnd"), animationiteration: Ps("Animation", "AnimationIteration"), animationstart: Ps("Animation", "AnimationStart"), transitionend: Ps("Transition", "TransitionEnd") }, ao = {}, Wu = {};
  f && (Wu = document.createElement("div").style, "AnimationEvent" in window || (delete Di.animationend.animation, delete Di.animationiteration.animation, delete Di.animationstart.animation), "TransitionEvent" in window || delete Di.transitionend.transition);
  function Ls(e) {
    if (ao[e]) return ao[e];
    if (!Di[e]) return e;
    var t = Di[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Wu) return ao[e] = t[n];
    return e;
  }
  var Qu = Ls("animationend"), Yu = Ls("animationiteration"), Ju = Ls("animationstart"), Xu = Ls("transitionend"), Zu = /* @__PURE__ */ new Map(), qu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Qn(e, t) {
    Zu.set(e, t), h(t, [e]);
  }
  for (var oo = 0; oo < qu.length; oo++) {
    var lo = qu[oo], Mm = lo.toLowerCase(), bm = lo[0].toUpperCase() + lo.slice(1);
    Qn(Mm, "on" + bm);
  }
  Qn(Qu, "onAnimationEnd"), Qn(Yu, "onAnimationIteration"), Qn(Ju, "onAnimationStart"), Qn("dblclick", "onDoubleClick"), Qn("focusin", "onFocus"), Qn("focusout", "onBlur"), Qn(Xu, "onTransitionEnd"), m("onMouseEnter", ["mouseout", "mouseover"]), m("onMouseLeave", ["mouseout", "mouseover"]), m("onPointerEnter", ["pointerout", "pointerover"]), m("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Lr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), _m = new Set("cancel close invalid load scroll toggle".split(" ").concat(Lr));
  function ec(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, ms(s, t, void 0, e), e.currentTarget = null;
  }
  function tc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var y = s[p], N = y.instance, F = y.currentTarget;
          if (y = y.listener, N !== c && l.isPropagationStopped()) break e;
          ec(l, y, F), c = N;
        }
        else for (p = 0; p < s.length; p++) {
          if (y = s[p], N = y.instance, F = y.currentTarget, y = y.listener, N !== c && l.isPropagationStopped()) break e;
          ec(l, y, F), c = N;
        }
      }
    }
    if (hn) throw e = Bn, hn = !1, Bn = null, e;
  }
  function ut(e, t) {
    var n = t[ko];
    n === void 0 && (n = t[ko] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (nc(t, e, 2, !1), n.add(s));
  }
  function uo(e, t, n) {
    var s = 0;
    t && (s |= 4), nc(n, e, s, t);
  }
  var Rs = "_reactListening" + Math.random().toString(36).slice(2);
  function Rr(e) {
    if (!e[Rs]) {
      e[Rs] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (_m.has(n) || uo(n, !1, e), uo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Rs] || (t[Rs] = !0, uo("selectionchange", !1, t));
    }
  }
  function nc(e, t, n, s) {
    switch (Nu(t)) {
      case 1:
        var l = Uf;
        break;
      case 4:
        l = Hf;
        break;
      default:
        l = Ga;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function co(e, t, n, s, l) {
    var c = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var p = s.tag;
      if (p === 3 || p === 4) {
        var y = s.stateNode.containerInfo;
        if (y === l || y.nodeType === 8 && y.parentNode === l) break;
        if (p === 4) for (p = s.return; p !== null; ) {
          var N = p.tag;
          if ((N === 3 || N === 4) && (N = p.stateNode.containerInfo, N === l || N.nodeType === 8 && N.parentNode === l)) return;
          p = p.return;
        }
        for (; y !== null; ) {
          if (p = vi(y), p === null) return;
          if (N = p.tag, N === 5 || N === 6) {
            s = c = p;
            continue e;
          }
          y = y.parentNode;
        }
      }
      s = s.return;
    }
    Li(function() {
      var F = c, J = Et(n), q = [];
      e: {
        var W = Zu.get(e);
        if (W !== void 0) {
          var pe = Ya, Ee = e;
          switch (e) {
            case "keypress":
              if (Ms(n) === 0) break e;
            case "keydown":
            case "keyup":
              pe = am;
              break;
            case "focusin":
              Ee = "focus", pe = Za;
              break;
            case "focusout":
              Ee = "blur", pe = Za;
              break;
            case "beforeblur":
            case "afterblur":
              pe = Za;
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
              pe = Mu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              pe = Qf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              pe = um;
              break;
            case Qu:
            case Yu:
            case Ju:
              pe = Xf;
              break;
            case Xu:
              pe = dm;
              break;
            case "scroll":
              pe = Gf;
              break;
            case "wheel":
              pe = fm;
              break;
            case "copy":
            case "cut":
            case "paste":
              pe = qf;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              pe = _u;
          }
          var Ce = (t & 4) !== 0, yt = !Ce && e === "scroll", L = Ce ? W !== null ? W + "Capture" : null : W;
          Ce = [];
          for (var M = F, $; M !== null; ) {
            $ = M;
            var te = $.stateNode;
            if ($.tag === 5 && te !== null && ($ = te, L !== null && (te = pi(M, L), te != null && Ce.push(Or(M, te, $)))), yt) break;
            M = M.return;
          }
          0 < Ce.length && (W = new pe(W, Ee, null, n, J), q.push({ event: W, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (W = e === "mouseover" || e === "pointerover", pe = e === "mouseout" || e === "pointerout", W && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (vi(Ee) || Ee[_n])) break e;
          if ((pe || W) && (W = J.window === J ? J : (W = J.ownerDocument) ? W.defaultView || W.parentWindow : window, pe ? (Ee = n.relatedTarget || n.toElement, pe = F, Ee = Ee ? vi(Ee) : null, Ee !== null && (yt = bn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (pe = null, Ee = F), pe !== Ee)) {
            if (Ce = Mu, te = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = _u, te = "onPointerLeave", L = "onPointerEnter", M = "pointer"), yt = pe == null ? W : Vi(pe), $ = Ee == null ? W : Vi(Ee), W = new Ce(te, M + "leave", pe, n, J), W.target = yt, W.relatedTarget = $, te = null, vi(J) === F && (Ce = new Ce(L, M + "enter", Ee, n, J), Ce.target = $, Ce.relatedTarget = yt, te = Ce), yt = te, pe && Ee) t: {
              for (Ce = pe, L = Ee, M = 0, $ = Ce; $; $ = Bi($)) M++;
              for ($ = 0, te = L; te; te = Bi(te)) $++;
              for (; 0 < M - $; ) Ce = Bi(Ce), M--;
              for (; 0 < $ - M; ) L = Bi(L), $--;
              for (; M--; ) {
                if (Ce === L || L !== null && Ce === L.alternate) break t;
                Ce = Bi(Ce), L = Bi(L);
              }
              Ce = null;
            }
            else Ce = null;
            pe !== null && ic(q, W, pe, Ce, !1), Ee !== null && yt !== null && ic(q, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (W = F ? Vi(F) : window, pe = W.nodeName && W.nodeName.toLowerCase(), pe === "select" || pe === "input" && W.type === "file") var Me = xm;
          else if ($u(W)) if (Fu) Me = Em;
          else {
            Me = Sm;
            var Le = jm;
          }
          else (pe = W.nodeName) && pe.toLowerCase() === "input" && (W.type === "checkbox" || W.type === "radio") && (Me = wm);
          if (Me && (Me = Me(e, F))) {
            Iu(q, Me, n, J);
            break e;
          }
          Le && Le(e, W, F), e === "focusout" && (Le = W._wrapperState) && Le.controlled && W.type === "number" && Pe(W, "number", W.value);
        }
        switch (Le = F ? Vi(F) : window, e) {
          case "focusin":
            ($u(Le) || Le.contentEditable === "true") && (Fi = Le, ro = F, Pr = null);
            break;
          case "focusout":
            Pr = ro = Fi = null;
            break;
          case "mousedown":
            so = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            so = !1, Gu(q, n, J);
            break;
          case "selectionchange":
            if (Tm) break;
          case "keydown":
          case "keyup":
            Gu(q, n, J);
        }
        var Re;
        if (eo) e: {
          switch (e) {
            case "compositionstart":
              var Ie = "onCompositionStart";
              break e;
            case "compositionend":
              Ie = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ie = "onCompositionUpdate";
              break e;
          }
          Ie = void 0;
        }
        else Ii ? Ru(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (Au && n.locale !== "ko" && (Ii || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && Ii && (Re = Cu()) : (Wn = J, Qa = "value" in Wn ? Wn.value : Wn.textContent, Ii = !0)), Le = Os(F, Ie), 0 < Le.length && (Ie = new bu(Ie, e, null, n, J), q.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = Ou(n), Re !== null && (Ie.data = Re)))), (Re = pm ? vm(e, n) : km(e, n)) && (F = Os(F, "onBeforeInput"), 0 < F.length && (J = new bu("onBeforeInput", "beforeinput", null, n, J), q.push({ event: J, listeners: F }), J.data = Re));
      }
      tc(q, t);
    });
  }
  function Or(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Os(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = pi(e, n), c != null && s.unshift(Or(e, c, l)), c = pi(e, t), c != null && s.push(Or(e, c, l))), e = e.return;
    }
    return s;
  }
  function Bi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ic(e, t, n, s, l) {
    for (var c = t._reactName, p = []; n !== null && n !== s; ) {
      var y = n, N = y.alternate, F = y.stateNode;
      if (N !== null && N === s) break;
      y.tag === 5 && F !== null && (y = F, l ? (N = pi(n, c), N != null && p.unshift(Or(n, N, y))) : l || (N = pi(n, c), N != null && p.push(Or(n, N, y)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Am = /\r\n?/g, Pm = /\u0000|\uFFFD/g;
  function rc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Am, `
`).replace(Pm, "");
  }
  function $s(e, t, n) {
    if (t = rc(t), rc(e) !== t && n) throw Error(o(425));
  }
  function Is() {
  }
  var ho = null, fo = null;
  function mo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var po = typeof setTimeout == "function" ? setTimeout : void 0, Lm = typeof clearTimeout == "function" ? clearTimeout : void 0, sc = typeof Promise == "function" ? Promise : void 0, Rm = typeof queueMicrotask == "function" ? queueMicrotask : typeof sc < "u" ? function(e) {
    return sc.resolve(null).then(e).catch(Om);
  } : po;
  function Om(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function vo(e, t) {
    var n = t, s = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (s === 0) {
          e.removeChild(l), Nr(t);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
      n = l;
    } while (n);
    Nr(t);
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
  function ac(e) {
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
  var zi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + zi, $r = "__reactProps$" + zi, _n = "__reactContainer$" + zi, ko = "__reactEvents$" + zi, $m = "__reactListeners$" + zi, Im = "__reactHandles$" + zi;
  function vi(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ac(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = ac(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Ir(e) {
    return e = e[jn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Vi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Fs(e) {
    return e[$r] || null;
  }
  var yo = [], Ki = -1;
  function Jn(e) {
    return { current: e };
  }
  function ct(e) {
    0 > Ki || (e.current = yo[Ki], yo[Ki] = null, Ki--);
  }
  function ot(e, t) {
    Ki++, yo[Ki] = e.current, e.current = t;
  }
  var Xn = {}, $t = Jn(Xn), Ht = Jn(!1), ki = Xn;
  function Ui(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Xn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in n) l[c] = t[c];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Gt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ds() {
    ct(Ht), ct($t);
  }
  function oc(e, t, n) {
    if ($t.current !== Xn) throw Error(o(168));
    ot($t, t), ot(Ht, n);
  }
  function lc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return X({}, n, s);
  }
  function Bs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Xn, ki = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function uc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = lc(e, t, ki), s.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var An = null, zs = !1, go = !1;
  function cc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Fm(e) {
    zs = !0, cc(e);
  }
  function Zn() {
    if (!go && An !== null) {
      go = !0;
      var e = 0, t = et;
      try {
        var n = An;
        for (et = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        An = null, zs = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), At(xn, Zn), l;
      } finally {
        et = t, go = !1;
      }
    }
    return null;
  }
  var Hi = [], Gi = 0, Vs = null, Ks = 0, rn = [], sn = 0, yi = null, Pn = 1, Ln = "";
  function gi(e, t) {
    Hi[Gi++] = Ks, Hi[Gi++] = Vs, Vs = e, Ks = t;
  }
  function dc(e, t, n) {
    rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = yi, yi = e;
    var s = Pn;
    e = Ln;
    var l = 32 - jt(s) - 1;
    s &= ~(1 << l), n += 1;
    var c = 32 - jt(t) + l;
    if (30 < c) {
      var p = l - l % 5;
      c = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, Pn = 1 << 32 - jt(t) + l | n << l | s, Ln = c + e;
    } else Pn = 1 << c | n << l | s, Ln = e;
  }
  function xo(e) {
    e.return !== null && (gi(e, 1), dc(e, 1, 0));
  }
  function jo(e) {
    for (; e === Vs; ) Vs = Hi[--Gi], Hi[Gi] = null, Ks = Hi[--Gi], Hi[Gi] = null;
    for (; e === yi; ) yi = rn[--sn], rn[sn] = null, Ln = rn[--sn], rn[sn] = null, Pn = rn[--sn], rn[sn] = null;
  }
  var Zt = null, qt = null, dt = !1, pn = null;
  function hc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function fc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = Yn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = yi !== null ? { id: Pn, overflow: Ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Zt = e, qt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function So(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function wo(e) {
    if (dt) {
      var t = qt;
      if (t) {
        var n = t;
        if (!fc(e, t)) {
          if (So(e)) throw Error(o(418));
          t = Yn(n.nextSibling);
          var s = Zt;
          t && fc(e, t) ? hc(s, n) : (e.flags = e.flags & -4097 | 2, dt = !1, Zt = e);
        }
      } else {
        if (So(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, Zt = e;
      }
    }
  }
  function mc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function Us(e) {
    if (e !== Zt) return !1;
    if (!dt) return mc(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !mo(e.type, e.memoizedProps)), t && (t = qt)) {
      if (So(e)) throw pc(), Error(o(418));
      for (; t; ) hc(e, t), t = Yn(t.nextSibling);
    }
    if (mc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                qt = Yn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        qt = null;
      }
    } else qt = Zt ? Yn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function pc() {
    for (var e = qt; e; ) e = Yn(e.nextSibling);
  }
  function Wi() {
    qt = Zt = null, dt = !1;
  }
  function Eo(e) {
    pn === null ? pn = [e] : pn.push(e);
  }
  var Dm = B.ReactCurrentBatchConfig;
  function Fr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, c = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === c ? t.ref : (t = function(p) {
          var y = l.refs;
          p === null ? delete y[c] : y[c] = p;
        }, t._stringRef = c, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Hs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function vc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function kc(e) {
    function t(L, M) {
      if (e) {
        var $ = L.deletions;
        $ === null ? (L.deletions = [M], L.flags |= 16) : $.push(M);
      }
    }
    function n(L, M) {
      if (!e) return null;
      for (; M !== null; ) t(L, M), M = M.sibling;
      return null;
    }
    function s(L, M) {
      for (L = /* @__PURE__ */ new Map(); M !== null; ) M.key !== null ? L.set(M.key, M) : L.set(M.index, M), M = M.sibling;
      return L;
    }
    function l(L, M) {
      return L = ai(L, M), L.index = 0, L.sibling = null, L;
    }
    function c(L, M, $) {
      return L.index = $, e ? ($ = L.alternate, $ !== null ? ($ = $.index, $ < M ? (L.flags |= 2, M) : $) : (L.flags |= 2, M)) : (L.flags |= 1048576, M);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function y(L, M, $, te) {
      return M === null || M.tag !== 6 ? (M = pl($, L.mode, te), M.return = L, M) : (M = l(M, $), M.return = L, M);
    }
    function N(L, M, $, te) {
      var Me = $.type;
      return Me === O ? J(L, M, $.props.children, te, $.key) : M !== null && (M.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && vc(Me) === M.type) ? (te = l(M, $.props), te.ref = Fr(L, M, $), te.return = L, te) : (te = pa($.type, $.key, $.props, null, L.mode, te), te.ref = Fr(L, M, $), te.return = L, te);
    }
    function F(L, M, $, te) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== $.containerInfo || M.stateNode.implementation !== $.implementation ? (M = vl($, L.mode, te), M.return = L, M) : (M = l(M, $.children || []), M.return = L, M);
    }
    function J(L, M, $, te, Me) {
      return M === null || M.tag !== 7 ? (M = Ti($, L.mode, te, Me), M.return = L, M) : (M = l(M, $), M.return = L, M);
    }
    function q(L, M, $) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = pl("" + M, L.mode, $), M.return = L, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case z:
            return $ = pa(M.type, M.key, M.props, null, L.mode, $), $.ref = Fr(L, null, M), $.return = L, $;
          case Y:
            return M = vl(M, L.mode, $), M.return = L, M;
          case de:
            var te = M._init;
            return q(L, te(M._payload), $);
        }
        if (Be(M) || le(M)) return M = Ti(M, L.mode, $, null), M.return = L, M;
        Hs(L, M);
      }
      return null;
    }
    function W(L, M, $, te) {
      var Me = M !== null ? M.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number") return Me !== null ? null : y(L, M, "" + $, te);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case z:
            return $.key === Me ? N(L, M, $, te) : null;
          case Y:
            return $.key === Me ? F(L, M, $, te) : null;
          case de:
            return Me = $._init, W(
              L,
              M,
              Me($._payload),
              te
            );
        }
        if (Be($) || le($)) return Me !== null ? null : J(L, M, $, te, null);
        Hs(L, $);
      }
      return null;
    }
    function pe(L, M, $, te, Me) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return L = L.get($) || null, y(M, L, "" + te, Me);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case z:
            return L = L.get(te.key === null ? $ : te.key) || null, N(M, L, te, Me);
          case Y:
            return L = L.get(te.key === null ? $ : te.key) || null, F(M, L, te, Me);
          case de:
            var Le = te._init;
            return pe(L, M, $, Le(te._payload), Me);
        }
        if (Be(te) || le(te)) return L = L.get($) || null, J(M, L, te, Me, null);
        Hs(M, te);
      }
      return null;
    }
    function Ee(L, M, $, te) {
      for (var Me = null, Le = null, Re = M, Ie = M = 0, Mt = null; Re !== null && Ie < $.length; Ie++) {
        Re.index > Ie ? (Mt = Re, Re = null) : Mt = Re.sibling;
        var Ze = W(L, Re, $[Ie], te);
        if (Ze === null) {
          Re === null && (Re = Mt);
          break;
        }
        e && Re && Ze.alternate === null && t(L, Re), M = c(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze, Re = Mt;
      }
      if (Ie === $.length) return n(L, Re), dt && gi(L, Ie), Me;
      if (Re === null) {
        for (; Ie < $.length; Ie++) Re = q(L, $[Ie], te), Re !== null && (M = c(Re, M, Ie), Le === null ? Me = Re : Le.sibling = Re, Le = Re);
        return dt && gi(L, Ie), Me;
      }
      for (Re = s(L, Re); Ie < $.length; Ie++) Mt = pe(Re, L, Ie, $[Ie], te), Mt !== null && (e && Mt.alternate !== null && Re.delete(Mt.key === null ? Ie : Mt.key), M = c(Mt, M, Ie), Le === null ? Me = Mt : Le.sibling = Mt, Le = Mt);
      return e && Re.forEach(function(oi) {
        return t(L, oi);
      }), dt && gi(L, Ie), Me;
    }
    function Ce(L, M, $, te) {
      var Me = le($);
      if (typeof Me != "function") throw Error(o(150));
      if ($ = Me.call($), $ == null) throw Error(o(151));
      for (var Le = Me = null, Re = M, Ie = M = 0, Mt = null, Ze = $.next(); Re !== null && !Ze.done; Ie++, Ze = $.next()) {
        Re.index > Ie ? (Mt = Re, Re = null) : Mt = Re.sibling;
        var oi = W(L, Re, Ze.value, te);
        if (oi === null) {
          Re === null && (Re = Mt);
          break;
        }
        e && Re && oi.alternate === null && t(L, Re), M = c(oi, M, Ie), Le === null ? Me = oi : Le.sibling = oi, Le = oi, Re = Mt;
      }
      if (Ze.done) return n(
        L,
        Re
      ), dt && gi(L, Ie), Me;
      if (Re === null) {
        for (; !Ze.done; Ie++, Ze = $.next()) Ze = q(L, Ze.value, te), Ze !== null && (M = c(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
        return dt && gi(L, Ie), Me;
      }
      for (Re = s(L, Re); !Ze.done; Ie++, Ze = $.next()) Ze = pe(Re, L, Ie, Ze.value, te), Ze !== null && (e && Ze.alternate !== null && Re.delete(Ze.key === null ? Ie : Ze.key), M = c(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
      return e && Re.forEach(function(yp) {
        return t(L, yp);
      }), dt && gi(L, Ie), Me;
    }
    function yt(L, M, $, te) {
      if (typeof $ == "object" && $ !== null && $.type === O && $.key === null && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case z:
            e: {
              for (var Me = $.key, Le = M; Le !== null; ) {
                if (Le.key === Me) {
                  if (Me = $.type, Me === O) {
                    if (Le.tag === 7) {
                      n(L, Le.sibling), M = l(Le, $.props.children), M.return = L, L = M;
                      break e;
                    }
                  } else if (Le.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && vc(Me) === Le.type) {
                    n(L, Le.sibling), M = l(Le, $.props), M.ref = Fr(L, Le, $), M.return = L, L = M;
                    break e;
                  }
                  n(L, Le);
                  break;
                } else t(L, Le);
                Le = Le.sibling;
              }
              $.type === O ? (M = Ti($.props.children, L.mode, te, $.key), M.return = L, L = M) : (te = pa($.type, $.key, $.props, null, L.mode, te), te.ref = Fr(L, M, $), te.return = L, L = te);
            }
            return p(L);
          case Y:
            e: {
              for (Le = $.key; M !== null; ) {
                if (M.key === Le) if (M.tag === 4 && M.stateNode.containerInfo === $.containerInfo && M.stateNode.implementation === $.implementation) {
                  n(L, M.sibling), M = l(M, $.children || []), M.return = L, L = M;
                  break e;
                } else {
                  n(L, M);
                  break;
                }
                else t(L, M);
                M = M.sibling;
              }
              M = vl($, L.mode, te), M.return = L, L = M;
            }
            return p(L);
          case de:
            return Le = $._init, yt(L, M, Le($._payload), te);
        }
        if (Be($)) return Ee(L, M, $, te);
        if (le($)) return Ce(L, M, $, te);
        Hs(L, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" ? ($ = "" + $, M !== null && M.tag === 6 ? (n(L, M.sibling), M = l(M, $), M.return = L, L = M) : (n(L, M), M = pl($, L.mode, te), M.return = L, L = M), p(L)) : n(L, M);
    }
    return yt;
  }
  var Qi = kc(!0), yc = kc(!1), Gs = Jn(null), Ws = null, Yi = null, No = null;
  function Co() {
    No = Yi = Ws = null;
  }
  function To(e) {
    var t = Gs.current;
    ct(Gs), e._currentValue = t;
  }
  function Mo(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ji(e, t) {
    Ws = e, No = Yi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Wt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (No !== e) if (e = { context: e, memoizedValue: t, next: null }, Yi === null) {
      if (Ws === null) throw Error(o(308));
      Yi = e, Ws.dependencies = { lanes: 0, firstContext: e };
    } else Yi = Yi.next = e;
    return t;
  }
  var xi = null;
  function bo(e) {
    xi === null ? xi = [e] : xi.push(e);
  }
  function gc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, bo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, s);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var qn = !1;
  function _o(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function xc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ei(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Qe & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Rn(e, n);
    }
    return l = s.interleaved, l === null ? (t.next = t, bo(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Rn(e, n);
  }
  function Qs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ka(e, n);
    }
  }
  function jc(e, t) {
    var n = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, n === s)) {
      var l = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          c === null ? l = c = p : c = c.next = p, n = n.next;
        } while (n !== null);
        c === null ? l = c = t : c = c.next = t;
      } else l = c = t;
      n = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: c, shared: s.shared, effects: s.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Ys(e, t, n, s) {
    var l = e.updateQueue;
    qn = !1;
    var c = l.firstBaseUpdate, p = l.lastBaseUpdate, y = l.shared.pending;
    if (y !== null) {
      l.shared.pending = null;
      var N = y, F = N.next;
      N.next = null, p === null ? c = F : p.next = F, p = N;
      var J = e.alternate;
      J !== null && (J = J.updateQueue, y = J.lastBaseUpdate, y !== p && (y === null ? J.firstBaseUpdate = F : y.next = F, J.lastBaseUpdate = N));
    }
    if (c !== null) {
      var q = l.baseState;
      p = 0, J = F = N = null, y = c;
      do {
        var W = y.lane, pe = y.eventTime;
        if ((s & W) === W) {
          J !== null && (J = J.next = {
            eventTime: pe,
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          });
          e: {
            var Ee = e, Ce = y;
            switch (W = t, pe = n, Ce.tag) {
              case 1:
                if (Ee = Ce.payload, typeof Ee == "function") {
                  q = Ee.call(pe, q, W);
                  break e;
                }
                q = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Ce.payload, W = typeof Ee == "function" ? Ee.call(pe, q, W) : Ee, W == null) break e;
                q = X({}, q, W);
                break e;
              case 2:
                qn = !0;
            }
          }
          y.callback !== null && y.lane !== 0 && (e.flags |= 64, W = l.effects, W === null ? l.effects = [y] : W.push(y));
        } else pe = { eventTime: pe, lane: W, tag: y.tag, payload: y.payload, callback: y.callback, next: null }, J === null ? (F = J = pe, N = q) : J = J.next = pe, p |= W;
        if (y = y.next, y === null) {
          if (y = l.shared.pending, y === null) break;
          W = y, y = W.next, W.next = null, l.lastBaseUpdate = W, l.shared.pending = null;
        }
      } while (!0);
      if (J === null && (N = q), l.baseState = N, l.firstBaseUpdate = F, l.lastBaseUpdate = J, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      wi |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function Sc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = n, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Dr = {}, Sn = Jn(Dr), Br = Jn(Dr), zr = Jn(Dr);
  function ji(e) {
    if (e === Dr) throw Error(o(174));
    return e;
  }
  function Ao(e, t) {
    switch (ot(zr, t), ot(Br, e), ot(Sn, Dr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ve(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ve(t, e);
    }
    ct(Sn), ot(Sn, t);
  }
  function Xi() {
    ct(Sn), ct(Br), ct(zr);
  }
  function wc(e) {
    ji(zr.current);
    var t = ji(Sn.current), n = Ve(t, e.type);
    t !== n && (ot(Br, e), ot(Sn, n));
  }
  function Po(e) {
    Br.current === e && (ct(Sn), ct(Br));
  }
  var ft = Jn(0);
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
  var Lo = [];
  function Ro() {
    for (var e = 0; e < Lo.length; e++) Lo[e]._workInProgressVersionPrimary = null;
    Lo.length = 0;
  }
  var Xs = B.ReactCurrentDispatcher, Oo = B.ReactCurrentBatchConfig, Si = 0, mt = null, St = null, Ct = null, Zs = !1, Vr = !1, Kr = 0, Bm = 0;
  function It() {
    throw Error(o(321));
  }
  function $o(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!mn(e[n], t[n])) return !1;
    return !0;
  }
  function Io(e, t, n, s, l, c) {
    if (Si = c, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Xs.current = e === null || e.memoizedState === null ? Um : Hm, e = n(s, l), Vr) {
      c = 0;
      do {
        if (Vr = !1, Kr = 0, 25 <= c) throw Error(o(301));
        c += 1, Ct = St = null, t.updateQueue = null, Xs.current = Gm, e = n(s, l);
      } while (Vr);
    }
    if (Xs.current = ta, t = St !== null && St.next !== null, Si = 0, Ct = St = mt = null, Zs = !1, t) throw Error(o(300));
    return e;
  }
  function Fo() {
    var e = Kr !== 0;
    return Kr = 0, e;
  }
  function wn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ct === null ? mt.memoizedState = Ct = e : Ct = Ct.next = e, Ct;
  }
  function on() {
    if (St === null) {
      var e = mt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = St.next;
    var t = Ct === null ? mt.memoizedState : Ct.next;
    if (t !== null) Ct = t, St = e;
    else {
      if (e === null) throw Error(o(310));
      St = e, e = { memoizedState: St.memoizedState, baseState: St.baseState, baseQueue: St.baseQueue, queue: St.queue, next: null }, Ct === null ? mt.memoizedState = Ct = e : Ct = Ct.next = e;
    }
    return Ct;
  }
  function Ur(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Do(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = St, l = s.baseQueue, c = n.pending;
    if (c !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = c.next, c.next = p;
      }
      s.baseQueue = l = c, n.pending = null;
    }
    if (l !== null) {
      c = l.next, s = s.baseState;
      var y = p = null, N = null, F = c;
      do {
        var J = F.lane;
        if ((Si & J) === J) N !== null && (N = N.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), s = F.hasEagerState ? F.eagerState : e(s, F.action);
        else {
          var q = {
            lane: J,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          N === null ? (y = N = q, p = s) : N = N.next = q, mt.lanes |= J, wi |= J;
        }
        F = F.next;
      } while (F !== null && F !== c);
      N === null ? p = s : N.next = y, mn(s, t.memoizedState) || (Wt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = N, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, mt.lanes |= c, wi |= c, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Bo(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, l = n.pending, c = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var p = l = l.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== l);
      mn(c, t.memoizedState) || (Wt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, s];
  }
  function Ec() {
  }
  function Nc(e, t) {
    var n = mt, s = on(), l = t(), c = !mn(s.memoizedState, l);
    if (c && (s.memoizedState = l, Wt = !0), s = s.queue, zo(Mc.bind(null, n, s, e), [e]), s.getSnapshot !== t || c || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, Hr(9, Tc.bind(null, n, s, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || Cc(n, t, l);
    }
    return l;
  }
  function Cc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Tc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, bc(t) && _c(e);
  }
  function Mc(e, t, n) {
    return n(function() {
      bc(t) && _c(e);
    });
  }
  function bc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !mn(e, n);
    } catch {
      return !0;
    }
  }
  function _c(e) {
    var t = Rn(e, 1);
    t !== null && gn(t, e, 1, -1);
  }
  function Ac(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ur, lastRenderedState: e }, t.queue = e, e = e.dispatch = Km.bind(null, mt, e), [t.memoizedState, e];
  }
  function Hr(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Pc() {
    return on().memoizedState;
  }
  function qs(e, t, n, s) {
    var l = wn();
    mt.flags |= e, l.memoizedState = Hr(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function ea(e, t, n, s) {
    var l = on();
    s = s === void 0 ? null : s;
    var c = void 0;
    if (St !== null) {
      var p = St.memoizedState;
      if (c = p.destroy, s !== null && $o(s, p.deps)) {
        l.memoizedState = Hr(t, n, c, s);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = Hr(1 | t, n, c, s);
  }
  function Lc(e, t) {
    return qs(8390656, 8, e, t);
  }
  function zo(e, t) {
    return ea(2048, 8, e, t);
  }
  function Rc(e, t) {
    return ea(4, 2, e, t);
  }
  function Oc(e, t) {
    return ea(4, 4, e, t);
  }
  function $c(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Ic(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ea(4, 4, $c.bind(null, t, e), n);
  }
  function Vo() {
  }
  function Fc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && $o(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Dc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && $o(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Bc(e, t, n) {
    return (Si & 21) === 0 ? (e.baseState && (e.baseState = !1, Wt = !0), e.memoizedState = n) : (mn(n, t) || (n = vu(), mt.lanes |= n, wi |= n, e.baseState = !0), t);
  }
  function zm(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Oo.transition;
    Oo.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, Oo.transition = s;
    }
  }
  function zc() {
    return on().memoizedState;
  }
  function Vm(e, t, n) {
    var s = ri(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, Vc(e)) Kc(t, n);
    else if (n = gc(e, t, n, s), n !== null) {
      var l = Vt();
      gn(n, e, s, l), Uc(n, t, s);
    }
  }
  function Km(e, t, n) {
    var s = ri(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Vc(e)) Kc(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var p = t.lastRenderedState, y = c(p, n);
        if (l.hasEagerState = !0, l.eagerState = y, mn(y, p)) {
          var N = t.interleaved;
          N === null ? (l.next = l, bo(t)) : (l.next = N.next, N.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = gc(e, t, l, s), n !== null && (l = Vt(), gn(n, e, s, l), Uc(n, t, s));
    }
  }
  function Vc(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function Kc(e, t) {
    Vr = Zs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Uc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ka(e, n);
    }
  }
  var ta = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, Um = { readContext: an, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: Lc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, qs(
      4194308,
      4,
      $c.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return qs(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return qs(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = wn();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = Vm.bind(null, mt, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Ac, useDebugValue: Vo, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = Ac(!1), t = e[0];
    return e = zm.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = mt, l = wn();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || Cc(s, t, n);
    }
    l.memoizedState = n;
    var c = { value: n, getSnapshot: t };
    return l.queue = c, Lc(Mc.bind(
      null,
      s,
      c,
      e
    ), [e]), s.flags |= 2048, Hr(9, Tc.bind(null, s, c, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Ln, s = Pn;
      n = (s & ~(1 << 32 - jt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Kr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Bm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Hm = {
    readContext: an,
    useCallback: Fc,
    useContext: an,
    useEffect: zo,
    useImperativeHandle: Ic,
    useInsertionEffect: Rc,
    useLayoutEffect: Oc,
    useMemo: Dc,
    useReducer: Do,
    useRef: Pc,
    useState: function() {
      return Do(Ur);
    },
    useDebugValue: Vo,
    useDeferredValue: function(e) {
      var t = on();
      return Bc(t, St.memoizedState, e);
    },
    useTransition: function() {
      var e = Do(Ur)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Ec,
    useSyncExternalStore: Nc,
    useId: zc,
    unstable_isNewReconciler: !1
  }, Gm = { readContext: an, useCallback: Fc, useContext: an, useEffect: zo, useImperativeHandle: Ic, useInsertionEffect: Rc, useLayoutEffect: Oc, useMemo: Dc, useReducer: Bo, useRef: Pc, useState: function() {
    return Bo(Ur);
  }, useDebugValue: Vo, useDeferredValue: function(e) {
    var t = on();
    return St === null ? t.memoizedState = e : Bc(t, St.memoizedState, e);
  }, useTransition: function() {
    var e = Bo(Ur)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Ec, useSyncExternalStore: Nc, useId: zc, unstable_isNewReconciler: !1 };
  function vn(e, t) {
    if (e && e.defaultProps) {
      t = X({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Ko(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : X({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var na = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ri(e), c = On(s, l);
    c.payload = t, n != null && (c.callback = n), t = ei(e, c, l), t !== null && (gn(t, e, l, s), Qs(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ri(e), c = On(s, l);
    c.tag = 1, c.payload = t, n != null && (c.callback = n), t = ei(e, c, l), t !== null && (gn(t, e, l, s), Qs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), s = ri(e), l = On(n, s);
    l.tag = 2, t != null && (l.callback = t), t = ei(e, l, s), t !== null && (gn(t, e, s, n), Qs(t, e, s));
  } };
  function Hc(e, t, n, s, l, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, p) : t.prototype && t.prototype.isPureReactComponent ? !Ar(n, s) || !Ar(l, c) : !0;
  }
  function Gc(e, t, n) {
    var s = !1, l = Xn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = an(c) : (l = Gt(t) ? ki : $t.current, s = t.contextTypes, c = (s = s != null) ? Ui(e, l) : Xn), t = new t(n, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = na, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Wc(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && na.enqueueReplaceState(t, t.state, null);
  }
  function Uo(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, _o(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = an(c) : (c = Gt(t) ? ki : $t.current, l.context = Ui(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Ko(e, t, c, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && na.enqueueReplaceState(l, l.state, null), Ys(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Zi(e, t) {
    try {
      var n = "", s = t;
      do
        n += _e(s), s = s.return;
      while (s);
      var l = n;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ho(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Go(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Wm = typeof WeakMap == "function" ? WeakMap : Map;
  function Qc(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      ua || (ua = !0, ol = s), Go(e, t);
    }, n;
  }
  function Yc(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        Go(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (n.callback = function() {
      Go(e, t), typeof s != "function" && (ni === null ? ni = /* @__PURE__ */ new Set([this]) : ni.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function Jc(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Wm();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = op.bind(null, e, t, n), t.then(e, e));
  }
  function Xc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Zc(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ei(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Qm = B.ReactCurrentOwner, Wt = !1;
  function zt(e, t, n, s) {
    t.child = e === null ? yc(t, null, n, s) : Qi(t, e.child, n, s);
  }
  function qc(e, t, n, s, l) {
    n = n.render;
    var c = t.ref;
    return Ji(t, l), s = Io(e, t, n, s, c, l), n = Fo(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && n && xo(t), t.flags |= 1, zt(e, t, s, l), t.child);
  }
  function ed(e, t, n, s, l) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !ml(c) && c.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = c, td(e, t, c, s, l)) : (e = pa(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var p = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ar, n(p, s) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = ai(c, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function td(e, t, n, s, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Ar(c, s) && e.ref === t.ref) if (Wt = !1, t.pendingProps = s = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Wt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return Wo(e, t, n, s, l);
  }
  function nd(e, t, n) {
    var s = t.pendingProps, l = s.children, c = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(er, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = c !== null ? c.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(er, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = c !== null ? c.baseLanes : n, ot(er, en), en |= s;
    }
    else c !== null ? (s = c.baseLanes | n, t.memoizedState = null) : s = n, ot(er, en), en |= s;
    return zt(e, t, l, n), t.child;
  }
  function id(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Wo(e, t, n, s, l) {
    var c = Gt(n) ? ki : $t.current;
    return c = Ui(t, c), Ji(t, l), n = Io(e, t, n, s, c, l), s = Fo(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && s && xo(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function rd(e, t, n, s, l) {
    if (Gt(n)) {
      var c = !0;
      Bs(t);
    } else c = !1;
    if (Ji(t, l), t.stateNode === null) ra(e, t), Gc(t, n, s), Uo(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, y = t.memoizedProps;
      p.props = y;
      var N = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Gt(n) ? ki : $t.current, F = Ui(t, F));
      var J = n.getDerivedStateFromProps, q = typeof J == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== s || N !== F) && Wc(t, p, s, F), qn = !1;
      var W = t.memoizedState;
      p.state = W, Ys(t, s, p, l), N = t.memoizedState, y !== s || W !== N || Ht.current || qn ? (typeof J == "function" && (Ko(t, n, J, s), N = t.memoizedState), (y = qn || Hc(t, n, y, s, W, N, F)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = N), p.props = s, p.state = N, p.context = F, s = y) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, xc(e, t), y = t.memoizedProps, F = t.type === t.elementType ? y : vn(t.type, y), p.props = F, q = t.pendingProps, W = p.context, N = n.contextType, typeof N == "object" && N !== null ? N = an(N) : (N = Gt(n) ? ki : $t.current, N = Ui(t, N));
      var pe = n.getDerivedStateFromProps;
      (J = typeof pe == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== q || W !== N) && Wc(t, p, s, N), qn = !1, W = t.memoizedState, p.state = W, Ys(t, s, p, l);
      var Ee = t.memoizedState;
      y !== q || W !== Ee || Ht.current || qn ? (typeof pe == "function" && (Ko(t, n, pe, s), Ee = t.memoizedState), (F = qn || Hc(t, n, F, s, W, Ee, N) || !1) ? (J || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Ee, N), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Ee, N)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Ee), p.props = s, p.state = Ee, p.context = N, s = F) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Qo(e, t, n, s, c, l);
  }
  function Qo(e, t, n, s, l, c) {
    id(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && uc(t, n, !1), $n(e, t, c);
    s = t.stateNode, Qm.current = t;
    var y = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = Qi(t, e.child, null, c), t.child = Qi(t, null, y, c)) : zt(e, t, y, c), t.memoizedState = s.state, l && uc(t, n, !0), t.child;
  }
  function sd(e) {
    var t = e.stateNode;
    t.pendingContext ? oc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && oc(e, t.context, !1), Ao(e, t.containerInfo);
  }
  function ad(e, t, n, s, l) {
    return Wi(), Eo(l), t.flags |= 256, zt(e, t, n, s), t.child;
  }
  var Yo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Jo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function od(e, t, n) {
    var s = t.pendingProps, l = ft.current, c = !1, p = (t.flags & 128) !== 0, y;
    if ((y = p) || (y = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), y ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ft, l & 1), e === null)
      return wo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, c ? (s = t.mode, c = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = p) : c = va(p, s, 0, null), e = Ti(e, s, n, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Jo(n), t.memoizedState = Yo, e) : Xo(t, p));
    if (l = e.memoizedState, l !== null && (y = l.dehydrated, y !== null)) return Ym(e, t, p, s, y, l, n);
    if (c) {
      c = s.fallback, p = t.mode, l = e.child, y = l.sibling;
      var N = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = N, t.deletions = null) : (s = ai(l, N), s.subtreeFlags = l.subtreeFlags & 14680064), y !== null ? c = ai(y, c) : (c = Ti(c, p, n, null), c.flags |= 2), c.return = t, s.return = t, s.sibling = c, t.child = s, s = c, c = t.child, p = e.child.memoizedState, p = p === null ? Jo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, c.memoizedState = p, c.childLanes = e.childLanes & ~n, t.memoizedState = Yo, s;
    }
    return c = e.child, e = c.sibling, s = ai(c, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Xo(e, t) {
    return t = va({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ia(e, t, n, s) {
    return s !== null && Eo(s), Qi(t, e.child, null, n), e = Xo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ym(e, t, n, s, l, c, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = Ho(Error(o(422))), ia(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = s.fallback, l = t.mode, s = va({ mode: "visible", children: s.children }, l, 0, null), c = Ti(c, l, p, null), c.flags |= 2, s.return = t, c.return = t, s.sibling = c, t.child = s, (t.mode & 1) !== 0 && Qi(t, e.child, null, p), t.child.memoizedState = Jo(p), t.memoizedState = Yo, c);
    if ((t.mode & 1) === 0) return ia(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var y = s.dgst;
      return s = y, c = Error(o(419)), s = Ho(c, s, void 0), ia(e, t, p, s);
    }
    if (y = (p & e.childLanes) !== 0, Wt || y) {
      if (s = Tt, s !== null) {
        switch (p & -p) {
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
        l = (l & (s.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, Rn(e, l), gn(s, e, l, -1));
      }
      return fl(), s = Ho(Error(o(421))), ia(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = lp.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, qt = Yn(l.nextSibling), Zt = t, dt = !0, pn = null, e !== null && (rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = yi, Pn = e.id, Ln = e.overflow, yi = t), t = Xo(t, s.children), t.flags |= 4096, t);
  }
  function ld(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Mo(e.return, t, n);
  }
  function Zo(e, t, n, s, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = s, c.tail = n, c.tailMode = l);
  }
  function ud(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, c = s.tail;
    if (zt(e, t, s.children, n), s = ft.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && ld(e, n, t);
        else if (e.tag === 19) ld(e, n, t);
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
      s &= 1;
    }
    if (ot(ft, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Js(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Zo(t, !1, l, n, c);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Js(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Zo(t, !0, n, null, c);
        break;
      case "together":
        Zo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ra(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function $n(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), wi |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = ai(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = ai(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Jm(e, t, n) {
    switch (t.tag) {
      case 3:
        sd(t), Wi();
        break;
      case 5:
        wc(t);
        break;
      case 1:
        Gt(t.type) && Bs(t);
        break;
      case 4:
        Ao(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        ot(Gs, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (ot(ft, ft.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? od(e, t, n) : (ot(ft, ft.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        ot(ft, ft.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return ud(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ft, ft.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, nd(e, t, n);
    }
    return $n(e, t, n);
  }
  var cd, qo, dd, hd;
  cd = function(e, t) {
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
  }, qo = function() {
  }, dd = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, ji(Sn.current);
      var c = null;
      switch (n) {
        case "input":
          l = Ae(e, l), s = Ae(e, s), c = [];
          break;
        case "select":
          l = X({}, l, { value: void 0 }), s = X({}, s, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = Fe(e, l), s = Fe(e, s), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Is);
      }
      Oe(n, s);
      var p;
      n = null;
      for (F in l) if (!s.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var y = l[F];
        for (p in y) y.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (d.hasOwnProperty(F) ? c || (c = []) : (c = c || []).push(F, null));
      for (F in s) {
        var N = s[F];
        if (y = l?.[F], s.hasOwnProperty(F) && N !== y && (N != null || y != null)) if (F === "style") if (y) {
          for (p in y) !y.hasOwnProperty(p) || N && N.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in N) N.hasOwnProperty(p) && y[p] !== N[p] && (n || (n = {}), n[p] = N[p]);
        } else n || (c || (c = []), c.push(
          F,
          n
        )), n = N;
        else F === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, y = y ? y.__html : void 0, N != null && y !== N && (c = c || []).push(F, N)) : F === "children" ? typeof N != "string" && typeof N != "number" || (c = c || []).push(F, "" + N) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (d.hasOwnProperty(F) ? (N != null && F === "onScroll" && ut("scroll", e), c || y === N || (c = [])) : (c = c || []).push(F, N));
      }
      n && (c = c || []).push("style", n);
      var F = c;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, hd = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function Gr(e, t) {
    if (!dt) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var s = null; n !== null; ) n.alternate !== null && (s = n), n = n.sibling;
        s === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : s.sibling = null;
    }
  }
  function Ft(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, s = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags & 14680064, s |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags, s |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= s, e.childLanes = n, t;
  }
  function Xm(e, t, n) {
    var s = t.pendingProps;
    switch (jo(t), t.tag) {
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
        return Ft(t), null;
      case 1:
        return Gt(t.type) && Ds(), Ft(t), null;
      case 3:
        return s = t.stateNode, Xi(), ct(Ht), ct($t), Ro(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Us(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pn !== null && (cl(pn), pn = null))), qo(e, t), Ft(t), null;
      case 5:
        Po(t);
        var l = ji(zr.current);
        if (n = t.type, e !== null && t.stateNode != null) dd(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = ji(Sn.current), Us(t)) {
            s = t.stateNode, n = t.type;
            var c = t.memoizedProps;
            switch (s[jn] = t, s[$r] = c, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                ut("cancel", s), ut("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                ut("load", s);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Lr.length; l++) ut(Lr[l], s);
                break;
              case "source":
                ut("error", s);
                break;
              case "img":
              case "image":
              case "link":
                ut(
                  "error",
                  s
                ), ut("load", s);
                break;
              case "details":
                ut("toggle", s);
                break;
              case "input":
                ye(s, c), ut("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!c.multiple }, ut("invalid", s);
                break;
              case "textarea":
                Je(s, c), ut("invalid", s);
            }
            Oe(n, c), l = null;
            for (var p in c) if (c.hasOwnProperty(p)) {
              var y = c[p];
              p === "children" ? typeof y == "string" ? s.textContent !== y && (c.suppressHydrationWarning !== !0 && $s(s.textContent, y, e), l = ["children", y]) : typeof y == "number" && s.textContent !== "" + y && (c.suppressHydrationWarning !== !0 && $s(
                s.textContent,
                y,
                e
              ), l = ["children", "" + y]) : d.hasOwnProperty(p) && y != null && p === "onScroll" && ut("scroll", s);
            }
            switch (n) {
              case "input":
                ae(s), $e(s, c, !0);
                break;
              case "textarea":
                ae(s), Ot(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (s.onclick = Is);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[jn] = t, e[$r] = s, cd(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = tt(n, s), n) {
                case "dialog":
                  ut("cancel", e), ut("close", e), l = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  ut("load", e), l = s;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Lr.length; l++) ut(Lr[l], e);
                  l = s;
                  break;
                case "source":
                  ut("error", e), l = s;
                  break;
                case "img":
                case "image":
                case "link":
                  ut(
                    "error",
                    e
                  ), ut("load", e), l = s;
                  break;
                case "details":
                  ut("toggle", e), l = s;
                  break;
                case "input":
                  ye(e, s), l = Ae(e, s), ut("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = X({}, s, { value: void 0 }), ut("invalid", e);
                  break;
                case "textarea":
                  Je(e, s), l = Fe(e, s), ut("invalid", e);
                  break;
                default:
                  l = s;
              }
              Oe(n, l), y = l;
              for (c in y) if (y.hasOwnProperty(c)) {
                var N = y[c];
                c === "style" ? fe(e, N) : c === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, N != null && _t(e, N)) : c === "children" ? typeof N == "string" ? (n !== "textarea" || N !== "") && I(e, N) : typeof N == "number" && I(e, "" + N) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? N != null && c === "onScroll" && ut("scroll", e) : N != null && V(e, c, N, p));
              }
              switch (n) {
                case "input":
                  ae(e), $e(e, s, !1);
                  break;
                case "textarea":
                  ae(e), Ot(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + be(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, c = s.value, c != null ? We(e, !!s.multiple, c, !1) : s.defaultValue != null && We(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Is);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s = !!s.autoFocus;
                  break e;
                case "img":
                  s = !0;
                  break e;
                default:
                  s = !1;
              }
            }
            s && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Ft(t), null;
      case 6:
        if (e && t.stateNode != null) hd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = ji(zr.current), ji(Sn.current), Us(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[jn] = t, (c = s.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                $s(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && $s(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[jn] = t, t.stateNode = s;
        }
        return Ft(t), null;
      case 13:
        if (ct(ft), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && qt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) pc(), Wi(), t.flags |= 98560, c = !1;
          else if (c = Us(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(o(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
              c[jn] = t;
            } else Wi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), c = !1;
          } else pn !== null && (cl(pn), pn = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ft.current & 1) !== 0 ? wt === 0 && (wt = 3) : fl())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return Xi(), qo(e, t), e === null && Rr(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return To(t.type._context), Ft(t), null;
      case 17:
        return Gt(t.type) && Ds(), Ft(t), null;
      case 19:
        if (ct(ft), c = t.memoizedState, c === null) return Ft(t), null;
        if (s = (t.flags & 128) !== 0, p = c.rendering, p === null) if (s) Gr(c, !1);
        else {
          if (wt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Js(e), p !== null) {
              for (t.flags |= 128, Gr(c, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) c = n, e = s, c.flags &= 14680066, p = c.alternate, p === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = p.childLanes, c.lanes = p.lanes, c.child = p.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = p.memoizedProps, c.memoizedState = p.memoizedState, c.updateQueue = p.updateQueue, c.type = p.type, e = p.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ft, ft.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && ht() > tr && (t.flags |= 128, s = !0, Gr(c, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = Js(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Gr(c, !0), c.tail === null && c.tailMode === "hidden" && !p.alternate && !dt) return Ft(t), null;
          } else 2 * ht() - c.renderingStartTime > tr && n !== 1073741824 && (t.flags |= 128, s = !0, Gr(c, !1), t.lanes = 4194304);
          c.isBackwards ? (p.sibling = t.child, t.child = p) : (n = c.last, n !== null ? n.sibling = p : t.child = p, c.last = p);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = ht(), t.sibling = null, n = ft.current, ot(ft, s ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return hl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Zm(e, t) {
    switch (jo(t), t.tag) {
      case 1:
        return Gt(t.type) && Ds(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xi(), ct(Ht), ct($t), Ro(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Po(t), null;
      case 13:
        if (ct(ft), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Wi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(ft), null;
      case 4:
        return Xi(), null;
      case 10:
        return To(t.type._context), null;
      case 22:
      case 23:
        return hl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var sa = !1, Dt = !1, qm = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function qi(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      pt(e, t, s);
    }
    else n.current = null;
  }
  function el(e, t, n) {
    try {
      n();
    } catch (s) {
      pt(e, t, s);
    }
  }
  var fd = !1;
  function ep(e, t) {
    if (ho = Ns, e = Hu(), io(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var l = s.anchorOffset, c = s.focusNode;
          s = s.focusOffset;
          try {
            n.nodeType, c.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, y = -1, N = -1, F = 0, J = 0, q = e, W = null;
          t: for (; ; ) {
            for (var pe; q !== n || l !== 0 && q.nodeType !== 3 || (y = p + l), q !== c || s !== 0 && q.nodeType !== 3 || (N = p + s), q.nodeType === 3 && (p += q.nodeValue.length), (pe = q.firstChild) !== null; )
              W = q, q = pe;
            for (; ; ) {
              if (q === e) break t;
              if (W === n && ++F === l && (y = p), W === c && ++J === s && (N = p), (pe = q.nextSibling) !== null) break;
              q = W, W = q.parentNode;
            }
            q = pe;
          }
          n = y === -1 || N === -1 ? null : { start: y, end: N };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (fo = { focusedElem: e, selectionRange: n }, Ns = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
    else for (; je !== null; ) {
      t = je;
      try {
        var Ee = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Ee !== null) {
              var Ce = Ee.memoizedProps, yt = Ee.memoizedState, L = t.stateNode, M = L.getSnapshotBeforeUpdate(t.elementType === t.type ? Ce : vn(t.type, Ce), yt);
              L.__reactInternalSnapshotBeforeUpdate = M;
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
            throw Error(o(163));
        }
      } catch (te) {
        pt(t, t.return, te);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, je = e;
        break;
      }
      je = t.return;
    }
    return Ee = fd, fd = !1, Ee;
  }
  function Wr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && el(t, n, c);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function aa(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var s = n.create;
          n.destroy = s();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function tl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function md(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, md(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[$r], delete t[ko], delete t[$m], delete t[Im])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function pd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function vd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || pd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function nl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Is));
    else if (s !== 4 && (e = e.child, e !== null)) for (nl(e, t, n), e = e.sibling; e !== null; ) nl(e, t, n), e = e.sibling;
  }
  function il(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (il(e, t, n), e = e.sibling; e !== null; ) il(e, t, n), e = e.sibling;
  }
  var Pt = null, kn = !1;
  function ti(e, t, n) {
    for (n = n.child; n !== null; ) kd(e, t, n), n = n.sibling;
  }
  function kd(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(nt, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || qi(n, t);
      case 6:
        var s = Pt, l = kn;
        Pt = null, ti(e, t, n), Pt = s, kn = l, Pt !== null && (kn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (kn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? vo(e.parentNode, n) : e.nodeType === 1 && vo(e, n), Nr(e)) : vo(Pt, n.stateNode));
        break;
      case 4:
        s = Pt, l = kn, Pt = n.stateNode.containerInfo, kn = !0, ti(e, t, n), Pt = s, kn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var c = l, p = c.destroy;
            c = c.tag, p !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && el(n, t, p), l = l.next;
          } while (l !== s);
        }
        ti(e, t, n);
        break;
      case 1:
        if (!Dt && (qi(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (y) {
          pt(n, t, y);
        }
        ti(e, t, n);
        break;
      case 21:
        ti(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Dt = (s = Dt) || n.memoizedState !== null, ti(e, t, n), Dt = s) : ti(e, t, n);
        break;
      default:
        ti(e, t, n);
    }
  }
  function yd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new qm()), t.forEach(function(s) {
        var l = up.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function yn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var c = e, p = t, y = p;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 5:
              Pt = y.stateNode, kn = !1;
              break e;
            case 3:
              Pt = y.stateNode.containerInfo, kn = !0;
              break e;
            case 4:
              Pt = y.stateNode.containerInfo, kn = !0;
              break e;
          }
          y = y.return;
        }
        if (Pt === null) throw Error(o(160));
        kd(c, p, l), Pt = null, kn = !1;
        var N = l.alternate;
        N !== null && (N.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) gd(t, e), t = t.sibling;
  }
  function gd(e, t) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (yn(t, e), En(e), s & 4) {
          try {
            Wr(3, e, e.return), aa(3, e);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
          try {
            Wr(5, e, e.return);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 1:
        yn(t, e), En(e), s & 512 && n !== null && qi(n, n.return);
        break;
      case 5:
        if (yn(t, e), En(e), s & 512 && n !== null && qi(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            I(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, p = n !== null ? n.memoizedProps : c, y = e.type, N = e.updateQueue;
          if (e.updateQueue = null, N !== null) try {
            y === "input" && c.type === "radio" && c.name != null && ge(l, c), tt(y, p);
            var F = tt(y, c);
            for (p = 0; p < N.length; p += 2) {
              var J = N[p], q = N[p + 1];
              J === "style" ? fe(l, q) : J === "dangerouslySetInnerHTML" ? _t(l, q) : J === "children" ? I(l, q) : V(l, J, q, F);
            }
            switch (y) {
              case "input":
                we(l, c);
                break;
              case "textarea":
                st(l, c);
                break;
              case "select":
                var W = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!c.multiple;
                var pe = c.value;
                pe != null ? We(l, !!c.multiple, pe, !1) : W !== !!c.multiple && (c.defaultValue != null ? We(
                  l,
                  !!c.multiple,
                  c.defaultValue,
                  !0
                ) : We(l, !!c.multiple, c.multiple ? [] : "", !1));
            }
            l[$r] = c;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (yn(t, e), En(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, c = e.memoizedProps;
          try {
            l.nodeValue = c;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 3:
        if (yn(t, e), En(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Nr(t.containerInfo);
        } catch (Ce) {
          pt(e, e.return, Ce);
        }
        break;
      case 4:
        yn(t, e), En(e);
        break;
      case 13:
        yn(t, e), En(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (al = ht())), s & 4 && yd(e);
        break;
      case 22:
        if (J = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (F = Dt) || J, yn(t, e), Dt = F) : yn(t, e), En(e), s & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !J && (e.mode & 1) !== 0) for (je = e, J = e.child; J !== null; ) {
            for (q = je = J; je !== null; ) {
              switch (W = je, pe = W.child, W.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Wr(4, W, W.return);
                  break;
                case 1:
                  qi(W, W.return);
                  var Ee = W.stateNode;
                  if (typeof Ee.componentWillUnmount == "function") {
                    s = W, n = W.return;
                    try {
                      t = s, Ee.props = t.memoizedProps, Ee.state = t.memoizedState, Ee.componentWillUnmount();
                    } catch (Ce) {
                      pt(s, n, Ce);
                    }
                  }
                  break;
                case 5:
                  qi(W, W.return);
                  break;
                case 22:
                  if (W.memoizedState !== null) {
                    Sd(q);
                    continue;
                  }
              }
              pe !== null ? (pe.return = W, je = pe) : Sd(q);
            }
            J = J.sibling;
          }
          e: for (J = null, q = e; ; ) {
            if (q.tag === 5) {
              if (J === null) {
                J = q;
                try {
                  l = q.stateNode, F ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (y = q.stateNode, N = q.memoizedProps.style, p = N != null && N.hasOwnProperty("display") ? N.display : null, y.style.display = ue("display", p));
                } catch (Ce) {
                  pt(e, e.return, Ce);
                }
              }
            } else if (q.tag === 6) {
              if (J === null) try {
                q.stateNode.nodeValue = F ? "" : q.memoizedProps;
              } catch (Ce) {
                pt(e, e.return, Ce);
              }
            } else if ((q.tag !== 22 && q.tag !== 23 || q.memoizedState === null || q === e) && q.child !== null) {
              q.child.return = q, q = q.child;
              continue;
            }
            if (q === e) break e;
            for (; q.sibling === null; ) {
              if (q.return === null || q.return === e) break e;
              J === q && (J = null), q = q.return;
            }
            J === q && (J = null), q.sibling.return = q.return, q = q.sibling;
          }
        }
        break;
      case 19:
        yn(t, e), En(e), s & 4 && yd(e);
        break;
      case 21:
        break;
      default:
        yn(
          t,
          e
        ), En(e);
    }
  }
  function En(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (pd(n)) {
              var s = n;
              break e;
            }
            n = n.return;
          }
          throw Error(o(160));
        }
        switch (s.tag) {
          case 5:
            var l = s.stateNode;
            s.flags & 32 && (I(l, ""), s.flags &= -33);
            var c = vd(e);
            il(e, c, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, y = vd(e);
            nl(e, y, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (N) {
        pt(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function tp(e, t, n) {
    je = e, xd(e);
  }
  function xd(e, t, n) {
    for (var s = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, c = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || sa;
        if (!p) {
          var y = l.alternate, N = y !== null && y.memoizedState !== null || Dt;
          y = sa;
          var F = Dt;
          if (sa = p, (Dt = N) && !F) for (je = l; je !== null; ) p = je, N = p.child, p.tag === 22 && p.memoizedState !== null ? wd(l) : N !== null ? (N.return = p, je = N) : wd(l);
          for (; c !== null; ) je = c, xd(c), c = c.sibling;
          je = l, sa = y, Dt = F;
        }
        jd(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, je = c) : jd(e);
    }
  }
  function jd(e) {
    for (; je !== null; ) {
      var t = je;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Dt || aa(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Dt) if (n === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : vn(t.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && Sc(t, c, s);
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
                Sc(t, p, n);
              }
              break;
            case 5:
              var y = t.stateNode;
              if (n === null && t.flags & 4) {
                n = y;
                var N = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    N.autoFocus && n.focus();
                    break;
                  case "img":
                    N.src && (n.src = N.src);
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
                var F = t.alternate;
                if (F !== null) {
                  var J = F.memoizedState;
                  if (J !== null) {
                    var q = J.dehydrated;
                    q !== null && Nr(q);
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
          Dt || t.flags & 512 && tl(t);
        } catch (W) {
          pt(t, t.return, W);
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
  function Sd(e) {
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
  function wd(e) {
    for (; je !== null; ) {
      var t = je;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              aa(4, t);
            } catch (N) {
              pt(t, n, N);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (N) {
                pt(t, l, N);
              }
            }
            var c = t.return;
            try {
              tl(t);
            } catch (N) {
              pt(t, c, N);
            }
            break;
          case 5:
            var p = t.return;
            try {
              tl(t);
            } catch (N) {
              pt(t, p, N);
            }
        }
      } catch (N) {
        pt(t, t.return, N);
      }
      if (t === e) {
        je = null;
        break;
      }
      var y = t.sibling;
      if (y !== null) {
        y.return = t.return, je = y;
        break;
      }
      je = t.return;
    }
  }
  var np = Math.ceil, oa = B.ReactCurrentDispatcher, rl = B.ReactCurrentOwner, ln = B.ReactCurrentBatchConfig, Qe = 0, Tt = null, gt = null, Lt = 0, en = 0, er = Jn(0), wt = 0, Qr = null, wi = 0, la = 0, sl = 0, Yr = null, Qt = null, al = 0, tr = 1 / 0, In = null, ua = !1, ol = null, ni = null, ca = !1, ii = null, da = 0, Jr = 0, ll = null, ha = -1, fa = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ht() : ha !== -1 ? ha : ha = ht();
  }
  function ri(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Lt !== 0 ? Lt & -Lt : Dm.transition !== null ? (fa === 0 && (fa = vu()), fa) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Nu(e.type)), e);
  }
  function gn(e, t, n, s) {
    if (50 < Jr) throw Jr = 0, ll = null, Error(o(185));
    xr(e, n, s), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (la |= n), wt === 4 && si(e, Lt)), Yt(e, s), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (tr = ht() + 500, zs && Zn()));
  }
  function Yt(e, t) {
    var n = e.callbackNode;
    Df(e, t);
    var s = Ss(e, e === Tt ? Lt : 0);
    if (s === 0) n !== null && ys(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && ys(n), t === 1) e.tag === 0 ? Fm(Nd.bind(null, e)) : cc(Nd.bind(null, e)), Rm(function() {
        (Qe & 6) === 0 && Zn();
      }), n = null;
      else {
        switch (ku(s)) {
          case 1:
            n = xn;
            break;
          case 4:
            n = R;
            break;
          case 16:
            n = ke;
            break;
          case 536870912:
            n = xt;
            break;
          default:
            n = ke;
        }
        n = Ld(n, Ed.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Ed(e, t) {
    if (ha = -1, fa = 0, (Qe & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (nr() && e.callbackNode !== n) return null;
    var s = Ss(e, e === Tt ? Lt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = ma(e, s);
    else {
      t = s;
      var l = Qe;
      Qe |= 2;
      var c = Td();
      (Tt !== e || Lt !== t) && (In = null, tr = ht() + 500, Ni(e, t));
      do
        try {
          sp();
          break;
        } catch (y) {
          Cd(e, y);
        }
      while (!0);
      Co(), oa.current = c, Qe = l, gt !== null ? t = 0 : (Tt = null, Lt = 0, t = wt);
    }
    if (t !== 0) {
      if (t === 2 && (l = za(e), l !== 0 && (s = l, t = ul(e, l))), t === 1) throw n = Qr, Ni(e, 0), si(e, s), Yt(e, ht()), n;
      if (t === 6) si(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !ip(l) && (t = ma(e, s), t === 2 && (c = za(e), c !== 0 && (s = c, t = ul(e, c))), t === 1)) throw n = Qr, Ni(e, 0), si(e, s), Yt(e, ht()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ci(e, Qt, In);
            break;
          case 3:
            if (si(e, s), (s & 130023424) === s && (t = al + 500 - ht(), 10 < t)) {
              if (Ss(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Vt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = po(Ci.bind(null, e, Qt, In), t);
              break;
            }
            Ci(e, Qt, In);
            break;
          case 4:
            if (si(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - jt(s);
              c = 1 << p, p = t[p], p > l && (l = p), s &= ~c;
            }
            if (s = l, s = ht() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * np(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = po(Ci.bind(null, e, Qt, In), s);
              break;
            }
            Ci(e, Qt, In);
            break;
          case 5:
            Ci(e, Qt, In);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Yt(e, ht()), e.callbackNode === n ? Ed.bind(null, e) : null;
  }
  function ul(e, t) {
    var n = Yr;
    return e.current.memoizedState.isDehydrated && (Ni(e, t).flags |= 256), e = ma(e, t), e !== 2 && (t = Qt, Qt = n, t !== null && cl(t)), e;
  }
  function cl(e) {
    Qt === null ? Qt = e : Qt.push.apply(Qt, e);
  }
  function ip(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var l = n[s], c = l.getSnapshot;
          l = l.value;
          try {
            if (!mn(c(), l)) return !1;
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
    for (t &= ~sl, t &= ~la, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - jt(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function Nd(e) {
    if ((Qe & 6) !== 0) throw Error(o(327));
    nr();
    var t = Ss(e, 0);
    if ((t & 1) === 0) return Yt(e, ht()), null;
    var n = ma(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = za(e);
      s !== 0 && (t = s, n = ul(e, s));
    }
    if (n === 1) throw n = Qr, Ni(e, 0), si(e, t), Yt(e, ht()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ci(e, Qt, In), Yt(e, ht()), null;
  }
  function dl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (tr = ht() + 500, zs && Zn());
    }
  }
  function Ei(e) {
    ii !== null && ii.tag === 0 && (Qe & 6) === 0 && nr();
    var t = Qe;
    Qe |= 1;
    var n = ln.transition, s = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = s, ln.transition = n, Qe = t, (Qe & 6) === 0 && Zn();
    }
  }
  function hl() {
    en = er.current, ct(er);
  }
  function Ni(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Lm(n)), gt !== null) for (n = gt.return; n !== null; ) {
      var s = n;
      switch (jo(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Ds();
          break;
        case 3:
          Xi(), ct(Ht), ct($t), Ro();
          break;
        case 5:
          Po(s);
          break;
        case 4:
          Xi();
          break;
        case 13:
          ct(ft);
          break;
        case 19:
          ct(ft);
          break;
        case 10:
          To(s.type._context);
          break;
        case 22:
        case 23:
          hl();
      }
      n = n.return;
    }
    if (Tt = e, gt = e = ai(e.current, null), Lt = en = t, wt = 0, Qr = null, sl = la = wi = 0, Qt = Yr = null, xi !== null) {
      for (t = 0; t < xi.length; t++) if (n = xi[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, c = n.pending;
        if (c !== null) {
          var p = c.next;
          c.next = l, s.next = p;
        }
        n.pending = s;
      }
      xi = null;
    }
    return e;
  }
  function Cd(e, t) {
    do {
      var n = gt;
      try {
        if (Co(), Xs.current = ta, Zs) {
          for (var s = mt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          Zs = !1;
        }
        if (Si = 0, Ct = St = mt = null, Vr = !1, Kr = 0, rl.current = null, n === null || n.return === null) {
          wt = 1, Qr = t, gt = null;
          break;
        }
        e: {
          var c = e, p = n.return, y = n, N = t;
          if (t = Lt, y.flags |= 32768, N !== null && typeof N == "object" && typeof N.then == "function") {
            var F = N, J = y, q = J.tag;
            if ((J.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var W = J.alternate;
              W ? (J.updateQueue = W.updateQueue, J.memoizedState = W.memoizedState, J.lanes = W.lanes) : (J.updateQueue = null, J.memoizedState = null);
            }
            var pe = Xc(p);
            if (pe !== null) {
              pe.flags &= -257, Zc(pe, p, y, c, t), pe.mode & 1 && Jc(c, F, t), t = pe, N = F;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(N), t.updateQueue = Ce;
              } else Ee.add(N);
              break e;
            } else {
              if ((t & 1) === 0) {
                Jc(c, F, t), fl();
                break e;
              }
              N = Error(o(426));
            }
          } else if (dt && y.mode & 1) {
            var yt = Xc(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), Zc(yt, p, y, c, t), Eo(Zi(N, y));
              break e;
            }
          }
          c = N = Zi(N, y), wt !== 4 && (wt = 2), Yr === null ? Yr = [c] : Yr.push(c), c = p;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var L = Qc(c, N, t);
                jc(c, L);
                break e;
              case 1:
                y = N;
                var M = c.type, $ = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || $ !== null && typeof $.componentDidCatch == "function" && (ni === null || !ni.has($)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var te = Yc(c, y, t);
                  jc(c, te);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        bd(n);
      } catch (Me) {
        t = Me, gt === n && n !== null && (gt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Td() {
    var e = oa.current;
    return oa.current = ta, e === null ? ta : e;
  }
  function fl() {
    (wt === 0 || wt === 3 || wt === 2) && (wt = 4), Tt === null || (wi & 268435455) === 0 && (la & 268435455) === 0 || si(Tt, Lt);
  }
  function ma(e, t) {
    var n = Qe;
    Qe |= 2;
    var s = Td();
    (Tt !== e || Lt !== t) && (In = null, Ni(e, t));
    do
      try {
        rp();
        break;
      } catch (l) {
        Cd(e, l);
      }
    while (!0);
    if (Co(), Qe = n, oa.current = s, gt !== null) throw Error(o(261));
    return Tt = null, Lt = 0, wt;
  }
  function rp() {
    for (; gt !== null; ) Md(gt);
  }
  function sp() {
    for (; gt !== null && !gs(); ) Md(gt);
  }
  function Md(e) {
    var t = Pd(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? bd(e) : gt = t, rl.current = null;
  }
  function bd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Xm(n, t, en), n !== null) {
          gt = n;
          return;
        }
      } else {
        if (n = Zm(n, t), n !== null) {
          n.flags &= 32767, gt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          wt = 6, gt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        gt = t;
        return;
      }
      gt = t = e;
    } while (t !== null);
    wt === 0 && (wt = 5);
  }
  function Ci(e, t, n) {
    var s = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, ap(e, t, n, s);
    } finally {
      ln.transition = l, et = s;
    }
    return null;
  }
  function ap(e, t, n, s) {
    do
      nr();
    while (ii !== null);
    if ((Qe & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = n.lanes | n.childLanes;
    if (Bf(e, c), e === Tt && (gt = Tt = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ca || (ca = !0, Ld(ke, function() {
      return nr(), null;
    })), c = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || c) {
      c = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var y = Qe;
      Qe |= 4, rl.current = null, ep(e, n), gd(n, e), Cm(fo), Ns = !!ho, fo = ho = null, e.current = n, tp(n), Ba(), Qe = y, et = p, ln.transition = c;
    } else e.current = n;
    if (ca && (ca = !1, ii = e, da = l), c = e.pendingLanes, c === 0 && (ni = null), fn(n.stateNode), Yt(e, ht()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (ua) throw ua = !1, e = ol, ol = null, e;
    return (da & 1) !== 0 && e.tag !== 0 && nr(), c = e.pendingLanes, (c & 1) !== 0 ? e === ll ? Jr++ : (Jr = 0, ll = e) : Jr = 0, Zn(), null;
  }
  function nr() {
    if (ii !== null) {
      var e = ku(da), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ii === null) var s = !1;
        else {
          if (e = ii, ii = null, da = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, je = e.current; je !== null; ) {
            var c = je, p = c.child;
            if ((je.flags & 16) !== 0) {
              var y = c.deletions;
              if (y !== null) {
                for (var N = 0; N < y.length; N++) {
                  var F = y[N];
                  for (je = F; je !== null; ) {
                    var J = je;
                    switch (J.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Wr(8, J, c);
                    }
                    var q = J.child;
                    if (q !== null) q.return = J, je = q;
                    else for (; je !== null; ) {
                      J = je;
                      var W = J.sibling, pe = J.return;
                      if (md(J), J === F) {
                        je = null;
                        break;
                      }
                      if (W !== null) {
                        W.return = pe, je = W;
                        break;
                      }
                      je = pe;
                    }
                  }
                }
                var Ee = c.alternate;
                if (Ee !== null) {
                  var Ce = Ee.child;
                  if (Ce !== null) {
                    Ee.child = null;
                    do {
                      var yt = Ce.sibling;
                      Ce.sibling = null, Ce = yt;
                    } while (Ce !== null);
                  }
                }
                je = c;
              }
            }
            if ((c.subtreeFlags & 2064) !== 0 && p !== null) p.return = c, je = p;
            else e: for (; je !== null; ) {
              if (c = je, (c.flags & 2048) !== 0) switch (c.tag) {
                case 0:
                case 11:
                case 15:
                  Wr(9, c, c.return);
              }
              var L = c.sibling;
              if (L !== null) {
                L.return = c.return, je = L;
                break e;
              }
              je = c.return;
            }
          }
          var M = e.current;
          for (je = M; je !== null; ) {
            p = je;
            var $ = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && $ !== null) $.return = p, je = $;
            else e: for (p = M; je !== null; ) {
              if (y = je, (y.flags & 2048) !== 0) try {
                switch (y.tag) {
                  case 0:
                  case 11:
                  case 15:
                    aa(9, y);
                }
              } catch (Me) {
                pt(y, y.return, Me);
              }
              if (y === p) {
                je = null;
                break e;
              }
              var te = y.sibling;
              if (te !== null) {
                te.return = y.return, je = te;
                break e;
              }
              je = y.return;
            }
          }
          if (Qe = l, Zn(), Nt && typeof Nt.onPostCommitFiberRoot == "function") try {
            Nt.onPostCommitFiberRoot(nt, e);
          } catch {
          }
          s = !0;
        }
        return s;
      } finally {
        et = n, ln.transition = t;
      }
    }
    return !1;
  }
  function _d(e, t, n) {
    t = Zi(n, t), t = Qc(e, t, 1), e = ei(e, t, 1), t = Vt(), e !== null && (xr(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) _d(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        _d(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ni === null || !ni.has(s))) {
          e = Zi(n, e), e = Yc(t, e, 1), t = ei(t, e, 1), e = Vt(), t !== null && (xr(t, 1, e), Yt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function op(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Lt & n) === n && (wt === 4 || wt === 3 && (Lt & 130023424) === Lt && 500 > ht() - al ? Ni(e, 0) : sl |= n), Yt(e, t);
  }
  function Ad(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = js, js <<= 1, (js & 130023424) === 0 && (js = 4194304)));
    var n = Vt();
    e = Rn(e, t), e !== null && (xr(e, t, n), Yt(e, n));
  }
  function lp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ad(e, n);
  }
  function up(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var s = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        s = e.stateNode;
        break;
      default:
        throw Error(o(314));
    }
    s !== null && s.delete(t), Ad(e, n);
  }
  var Pd;
  Pd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Wt = !1, Jm(e, t, n);
      Wt = (e.flags & 131072) !== 0;
    }
    else Wt = !1, dt && (t.flags & 1048576) !== 0 && dc(t, Ks, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ra(e, t), e = t.pendingProps;
        var l = Ui(t, $t.current);
        Ji(t, n), l = Io(null, t, s, e, l, n);
        var c = Fo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Gt(s) ? (c = !0, Bs(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, _o(t), l.updater = na, t.stateNode = l, l._reactInternals = t, Uo(t, s, e, n), t = Qo(null, t, s, !0, c, n)) : (t.tag = 0, dt && c && xo(t), zt(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ra(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = dp(s), e = vn(s, e), l) {
            case 0:
              t = Wo(null, t, s, e, n);
              break e;
            case 1:
              t = rd(null, t, s, e, n);
              break e;
            case 11:
              t = qc(null, t, s, e, n);
              break e;
            case 14:
              t = ed(null, t, s, vn(s.type, e), n);
              break e;
          }
          throw Error(o(
            306,
            s,
            ""
          ));
        }
        return t;
      case 0:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), Wo(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), rd(e, t, s, l, n);
      case 3:
        e: {
          if (sd(t), e === null) throw Error(o(387));
          s = t.pendingProps, c = t.memoizedState, l = c.element, xc(e, t), Ys(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, c.isDehydrated) if (c = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = Zi(Error(o(423)), t), t = ad(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = Zi(Error(o(424)), t), t = ad(e, t, s, n, l);
            break e;
          } else for (qt = Yn(t.stateNode.containerInfo.firstChild), Zt = t, dt = !0, pn = null, n = yc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Wi(), s === l) {
              t = $n(e, t, n);
              break e;
            }
            zt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return wc(t), e === null && wo(t), s = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, p = l.children, mo(s, l) ? p = null : c !== null && mo(s, c) && (t.flags |= 32), id(e, t), zt(e, t, p, n), t.child;
      case 6:
        return e === null && wo(t), null;
      case 13:
        return od(e, t, n);
      case 4:
        return Ao(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = Qi(t, null, s, n) : zt(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), qc(e, t, s, l, n);
      case 7:
        return zt(e, t, t.pendingProps, n), t.child;
      case 8:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, c = t.memoizedProps, p = l.value, ot(Gs, s._currentValue), s._currentValue = p, c !== null) if (mn(c.value, p)) {
            if (c.children === l.children && !Ht.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var y = c.dependencies;
            if (y !== null) {
              p = c.child;
              for (var N = y.firstContext; N !== null; ) {
                if (N.context === s) {
                  if (c.tag === 1) {
                    N = On(-1, n & -n), N.tag = 2;
                    var F = c.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var J = F.pending;
                      J === null ? N.next = N : (N.next = J.next, J.next = N), F.pending = N;
                    }
                  }
                  c.lanes |= n, N = c.alternate, N !== null && (N.lanes |= n), Mo(
                    c.return,
                    n,
                    t
                  ), y.lanes |= n;
                  break;
                }
                N = N.next;
              }
            } else if (c.tag === 10) p = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (p = c.return, p === null) throw Error(o(341));
              p.lanes |= n, y = p.alternate, y !== null && (y.lanes |= n), Mo(p, n, t), p = c.sibling;
            } else p = c.child;
            if (p !== null) p.return = c;
            else for (p = c; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (c = p.sibling, c !== null) {
                c.return = p.return, p = c;
                break;
              }
              p = p.return;
            }
            c = p;
          }
          zt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, Ji(t, n), l = an(l), s = s(l), t.flags |= 1, zt(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = vn(s, t.pendingProps), l = vn(s.type, l), ed(e, t, s, l, n);
      case 15:
        return td(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), ra(e, t), t.tag = 1, Gt(s) ? (e = !0, Bs(t)) : e = !1, Ji(t, n), Gc(t, s, l), Uo(t, s, l, n), Qo(null, t, s, !0, e, n);
      case 19:
        return ud(e, t, n);
      case 22:
        return nd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Ld(e, t) {
    return At(e, t);
  }
  function cp(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, s) {
    return new cp(e, t, n, s);
  }
  function ml(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function dp(e) {
    if (typeof e == "function") return ml(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Te) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function ai(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function pa(e, t, n, s, l, c) {
    var p = 2;
    if (s = e, typeof e == "function") ml(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case O:
        return Ti(n.children, l, c, t);
      case P:
        p = 8, l |= 8;
        break;
      case K:
        return e = un(12, n, t, l | 2), e.elementType = K, e.lanes = c, e;
      case Z:
        return e = un(13, n, t, l), e.elementType = Z, e.lanes = c, e;
      case re:
        return e = un(19, n, t, l), e.elementType = re, e.lanes = c, e;
      case ce:
        return va(n, l, c, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case G:
            p = 10;
            break e;
          case me:
            p = 9;
            break e;
          case Te:
            p = 11;
            break e;
          case U:
            p = 14;
            break e;
          case de:
            p = 16, s = null;
            break e;
        }
        throw Error(o(130, e == null ? e : typeof e, ""));
    }
    return t = un(p, n, t, l), t.elementType = e, t.type = s, t.lanes = c, t;
  }
  function Ti(e, t, n, s) {
    return e = un(7, e, s, t), e.lanes = n, e;
  }
  function va(e, t, n, s) {
    return e = un(22, e, s, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function pl(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function vl(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function hp(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Va(0), this.expirationTimes = Va(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Va(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function kl(e, t, n, s, l, c, p, y, N) {
    return e = new hp(e, t, n, y, N), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = un(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, _o(c), e;
  }
  function fp(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Y, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function Rd(e) {
    if (!e) return Xn;
    e = e._reactInternals;
    e: {
      if (bn(e) !== e || e.tag !== 1) throw Error(o(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Gt(t.type)) {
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
      if (Gt(n)) return lc(e, n, t);
    }
    return t;
  }
  function Od(e, t, n, s, l, c, p, y, N) {
    return e = kl(n, s, !0, e, l, c, p, y, N), e.context = Rd(null), n = e.current, s = Vt(), l = ri(n), c = On(s, l), c.callback = t ?? null, ei(n, c, l), e.current.lanes = l, xr(e, l, s), Yt(e, s), e;
  }
  function ka(e, t, n, s) {
    var l = t.current, c = Vt(), p = ri(l);
    return n = Rd(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(c, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ei(l, t, p), e !== null && (gn(e, l, p, c), Qs(e, l, p)), p;
  }
  function ya(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function $d(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function yl(e, t) {
    $d(e, t), (e = e.alternate) && $d(e, t);
  }
  function mp() {
    return null;
  }
  var Id = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function gl(e) {
    this._internalRoot = e;
  }
  ga.prototype.render = gl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ka(e, t, null, null);
  }, ga.prototype.unmount = gl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ei(function() {
        ka(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function ga(e) {
    this._internalRoot = e;
  }
  ga.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = xu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gn.length && t !== 0 && t < Gn[n].priority; n++) ;
      Gn.splice(n, 0, e), n === 0 && wu(e);
    }
  };
  function xl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function xa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Fd() {
  }
  function pp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var c = s;
        s = function() {
          var F = ya(p);
          c.call(F);
        };
      }
      var p = Od(t, s, e, 0, null, !1, !1, "", Fd);
      return e._reactRootContainer = p, e[_n] = p.current, Rr(e.nodeType === 8 ? e.parentNode : e), Ei(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var y = s;
      s = function() {
        var F = ya(N);
        y.call(F);
      };
    }
    var N = kl(e, 0, !1, null, null, !1, !1, "", Fd);
    return e._reactRootContainer = N, e[_n] = N.current, Rr(e.nodeType === 8 ? e.parentNode : e), Ei(function() {
      ka(t, N, n, s);
    }), N;
  }
  function ja(e, t, n, s, l) {
    var c = n._reactRootContainer;
    if (c) {
      var p = c;
      if (typeof l == "function") {
        var y = l;
        l = function() {
          var N = ya(p);
          y.call(N);
        };
      }
      ka(t, p, e, l);
    } else p = pp(n, t, e, l, s);
    return ya(p);
  }
  yu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = gr(t.pendingLanes);
          n !== 0 && (Ka(t, n | 1), Yt(t, ht()), (Qe & 6) === 0 && (tr = ht() + 500, Zn()));
        }
        break;
      case 13:
        Ei(function() {
          var s = Rn(e, 1);
          if (s !== null) {
            var l = Vt();
            gn(s, e, 1, l);
          }
        }), yl(e, 1);
    }
  }, Ua = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = Vt();
        gn(t, e, 134217728, n);
      }
      yl(e, 134217728);
    }
  }, gu = function(e) {
    if (e.tag === 13) {
      var t = ri(e), n = Rn(e, t);
      if (n !== null) {
        var s = Vt();
        gn(n, e, t, s);
      }
      yl(e, t);
    }
  }, xu = function() {
    return et;
  }, ju = function(e, t) {
    var n = et;
    try {
      return et = e, t();
    } finally {
      et = n;
    }
  }, Tn = function(e, t, n) {
    switch (t) {
      case "input":
        if (we(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var s = n[t];
            if (s !== e && s.form === e.form) {
              var l = Fs(s);
              if (!l) throw Error(o(90));
              oe(s), we(s, l);
            }
          }
        }
        break;
      case "textarea":
        st(e, n);
        break;
      case "select":
        t = n.value, t != null && We(e, !!n.multiple, t, !1);
    }
  }, fs = dl, vr = Ei;
  var vp = { usingClientEntryPoint: !1, Events: [Ir, Vi, Fs, fi, pr, dl] }, Xr = { findFiberByHostInstance: vi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, kp = { bundleType: Xr.bundleType, version: Xr.version, rendererPackageName: Xr.rendererPackageName, rendererConfig: Xr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = vs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Xr.findFiberByHostInstance || mp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Sa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Sa.isDisabled && Sa.supportsFiber) try {
      nt = Sa.inject(kp), Nt = Sa;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = vp, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!xl(t)) throw Error(o(200));
    return fp(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!xl(e)) throw Error(o(299));
    var n = !1, s = "", l = Id;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = kl(e, 1, !1, null, null, n, !1, s, l), e[_n] = t.current, Rr(e.nodeType === 8 ? e.parentNode : e), new gl(t);
  }, Jt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = vs(t), e = e === null ? null : e.stateNode, e;
  }, Jt.flushSync = function(e) {
    return Ei(e);
  }, Jt.hydrate = function(e, t, n) {
    if (!xa(t)) throw Error(o(200));
    return ja(null, e, t, !0, n);
  }, Jt.hydrateRoot = function(e, t, n) {
    if (!xl(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, c = "", p = Id;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Od(t, null, e, 1, n ?? null, l, !1, c, p), e[_n] = t.current, Rr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new ga(t);
  }, Jt.render = function(e, t, n) {
    if (!xa(t)) throw Error(o(200));
    return ja(null, e, t, !1, n);
  }, Jt.unmountComponentAtNode = function(e) {
    if (!xa(e)) throw Error(o(40));
    return e._reactRootContainer ? (Ei(function() {
      ja(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Jt.unstable_batchedUpdates = dl, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!xa(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ja(e, t, n, !1, s);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var Gd;
function Cp() {
  if (Gd) return wl.exports;
  Gd = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), wl.exports = Np(), wl.exports;
}
var Wd;
function Tp() {
  if (Wd) return wa;
  Wd = 1;
  var r = Cp();
  return wa.createRoot = r.createRoot, wa.hydrateRoot = r.hydrateRoot, wa;
}
var Mp = Tp();
const bp = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, m = 7, f = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], x = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], j = {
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
  }, C = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, _ = 0, w = C.rail, E = 42, D = 54, A = 34, V = 11, B = (_ + w) / 2, z = E + (u.length - 1) * A + 30, Y = (ne) => w + ne * D, O = (ne) => ne === 0 ? B : Y(ne) - D / 2, P = (ne) => E + ne * A;
  let K = 0;
  function G({ count: ne, cell: ae, row: oe, firstY: Se, dimmed: Ae = [] }) {
    const ye = C.rail, ge = ye + ne * ae, we = Se - oe * 0.46, $e = Se + oe * 5.46, Pe = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++K;
    let We = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${C.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${C.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${we}" width="${ne * ae}" height="${$e - we}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Je = ye + Fe * ae, st = Fe % 12 === 0;
      We += `<text x="${Pe(Fe)}" y="${we - 10}" fill="${st ? "#e7c78e" : "#afc1c9"}" font-size="${st ? 13 : 12}" font-weight="${st ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Je}" y1="${we}" x2="${Je}" y2="${$e}" stroke="${C.wire}" stroke-width="2" opacity=".57"/>`;
    }
    We += `<rect x="${ye}" y="${we}" width="4" height="${$e - we}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of C.markers.filter((Je) => Je <= ne))
      for (const Je of Fe % 12 ? [2.5] : [1.5, 3.5])
        We += `<circle cx="${Pe(Fe)}" cy="${Se + Je * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Je) => {
      const st = Se + Je * oe;
      We += `<line x1="${ye}" x2="${ge}" y1="${st}" y2="${st}" stroke="${C.string}" stroke-width="${1 + Je * 0.32}" opacity="${Ae[Je] ? ".35" : 0.49 + Je * 0.06}"/>`;
    }), We;
  }
  function me(ne, ae, oe) {
    const Se = i.indexOf(r[ne][0]) + Number(oe.slice(-1)) - 1, Ae = Se % i.length, ye = o[Ae] + 12 * Math.floor(Se / i.length), ge = ne + ae - ye;
    return i[Ae] + (ge < 0 ? "♭" : "♯").repeat(Math.abs(ge));
  }
  function Te(ne) {
    return [...ne.base, ...ne.add].sort((ae, oe) => ae[0] - oe[0]);
  }
  function Z(ne, ae, oe) {
    const Se = ae + (oe ? 1 : 0), Ae = f[Se % f.length], ye = Math.min(...Ae.map(([Be]) => Be)), ge = Math.max(...Ae.map(([, Be]) => Be));
    let Pe = (ne - d % 12 + 12) % 12 - (oe ? 8 : 5) + 12 * Math.floor(Se / f.length);
    return ye + Pe < 0 && (Pe += 12), ge + Pe > h.pentatonic && (Pe -= 12), {
      strings: Ae.map((Be) => Be.map((We) => We + Pe)),
      start: ye + Pe,
      end: ge + Pe
    };
  }
  function re(ne, ae, oe) {
    const Se = oe[ae], Ae = (ne + Se - d % 12 + 12) % 12, ye = d + Ae - Se, ge = u.map((we, $e) => {
      const Pe = ae + (u.length - 1 - $e) * 3;
      return [Pe, Pe + 1, Pe + 2].map((Be) => {
        const We = Math.floor(Be / oe.length), Fe = oe[Be % oe.length];
        return ye + Fe + 12 * We - we;
      });
    });
    return {
      strings: ge,
      start: Math.min(...ge.map((we) => we[0])),
      end: Math.max(...ge.map((we) => we.at(-1)))
    };
  }
  function U(ne, ae) {
    const oe = [], Se = Math.ceil(-ne.end / 12) * 12;
    for (let ye = Se; ne.start + ye <= ae; ye += 12) {
      const ge = ne.strings.map(($e) => $e.map((Pe) => Pe + ye).filter((Pe) => Pe >= 0 && Pe <= ae)), we = ge.flat();
      oe.push({
        strings: ge,
        start: Math.min(...we),
        end: Math.max(...we),
        partial: ne.start + ye < 0 || ne.end + ye > ae
      });
    }
    const Ae = oe.filter((ye) => !ye.partial);
    return Ae.length ? Ae : oe;
  }
  function de(ne) {
    return Te(ne).length === m;
  }
  function ce(ne, ae, oe) {
    const Se = de(ae);
    ne.querySelector('[value="3nps"]').disabled = !Se, ne.value = Se ? oe ?? "3nps" : "pentatonic";
  }
  function Q(ne, ae, oe, Se, Ae) {
    const ye = Te(ae).map(([ge]) => ge);
    return Se.map((ge) => {
      const we = ge - 1, $e = oe === "3nps" ? re(ne, we, ye) : Z(ne, we, ae.base === g), Pe = Ae === void 0 ? [$e] : U($e, Ae);
      return { number: ge, positions: Pe };
    });
  }
  function le(ne, ae) {
    const oe = ne.getBoundingClientRect(), Se = ne.querySelectorAll(ae);
    let Ae = 1 / 0;
    Se.forEach((ye) => {
      const ge = ye.getBoundingClientRect();
      let we = 0;
      ge.left < oe.left ? we = ge.left - oe.left - 8 : ge.right > oe.right && (we = ge.right - oe.right + 8), Math.abs(we) < Math.abs(Ae) && (Ae = we);
    }), Number.isFinite(Ae) && (ne.scrollLeft += Ae);
  }
  function X(ne, ae = !1) {
    const oe = ne === "3nps" ? m : f.length;
    return Array.from({ length: oe }, (Se, Ae) => {
      const ye = Ae + 1;
      return '<label class="box-toggle" data-box="' + ye + '"><input type="checkbox" value="' + ye + '"' + (ae && Ae === 0 ? " checked" : "") + "> Boksi " + ye + "</label>";
    }).join("");
  }
  function T(ne, ae) {
    const oe = Te(ae), Se = new Map(oe.map(([ye, ge]) => [ye, me(ne, ye, ge)])), Ae = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return oe.flatMap(([ye, ge]) => Ae.flatMap(({ suffix: we, base: $e }) => {
      const Pe = $e.map(([Be]) => Se.get((ye + Be) % 12));
      return Pe.every(Boolean) ? {
        root: (ne + ye) % 12,
        degree: Number(String(ge).replace(/\D/g, "")),
        name: Pe[0] + we,
        notes: Pe,
        base: $e,
        add: []
      } : [];
    }));
  }
  function S(ne, ae) {
    const oe = ne.base.map(([ye]) => (ne.root + ye) % 12), Se = u.map((ye) => {
      const ge = [];
      for (let we = 0; we <= ae; we++) {
        const $e = (ye + we) % 12;
        oe.includes($e) && ge.push({ fret: we, pitch: $e });
      }
      return ge;
    }), Ae = [];
    for (let ye = 0; ye <= Se.length - 3; ye++)
      for (const ge of Se[ye])
        for (const we of Se[ye + 1])
          if (ge.pitch !== we.pitch)
            for (const $e of Se[ye + 2]) {
              if ($e.pitch === ge.pitch || $e.pitch === we.pitch) continue;
              const Pe = [ge.fret, we.fret, $e.fret], Be = Math.min(...Pe), We = Math.max(...Pe);
              if (We - Be > 3) continue;
              const Fe = Array(u.length).fill(null);
              Fe.splice(ye, 3, ...Pe), Ae.push({ strings: Fe, low: Be, high: We });
            }
    return Ae.sort((ye, ge) => ye.high - ge.high || ye.low - ge.low);
  }
  const ee = {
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
  }, ve = [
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
  function _e(ne, ae) {
    const oe = ee[ne + ":" + ae];
    if (oe) return { frets: oe, barre: null };
    let Se = null;
    return ve.forEach(({ string: Ae, openPC: ye, shapes: ge }) => {
      const we = ge[ae];
      if (!we) return;
      let $e = (ne - ye + 12) % 12;
      if ($e + Math.min(...we.filter((We) => We !== null)) < 0 && ($e += 12), Se && Se.fret <= $e) return;
      const Pe = we.map((We) => We === null ? null : $e + We), Be = $e > 0 && we.at(-1) === 0 ? { fret: $e, from: Ae, to: we.length - 1 } : null;
      Se = { fret: $e, frets: Pe, barre: Be };
    }), Se && { frets: Se.frets, barre: Se.barre };
  }
  function H(ne, { frets: ae, barre: oe }, Se) {
    const Pe = [...u].reverse(), Be = ae.filter((Ve) => Ve > 0), Fe = !Be.length || Math.max(...Be) <= 4 && (ae.includes(0) || Math.min(...Be) === 1) ? 1 : Math.min(...Be), Je = (Ve) => 24 + Ve * 14, st = (Ve) => 30 + (Ve - Fe) * 18 + 18 / 2, Ot = 102;
    let at = '<svg class="chord-svg" viewBox="0 0 108 ' + (Ot + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + Se + "-ote paksusta kielestä ohueen: " + ae.map((Ve) => Ve ?? "x").join(" ") + '">';
    for (let Ve = 0; Ve <= 4; Ve++)
      at += '<line class="' + (Ve === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + Je(0) + '" y1="' + (30 + Ve * 18) + '" x2="' + Je(5) + '" y2="' + (30 + Ve * 18) + '"/>';
    return ae.forEach((Ve, it) => {
      at += '<line class="string" x1="' + Je(it) + '" y1="30" x2="' + Je(it) + '" y2="' + Ot + '"/>';
    }), Fe > 1 && (at += '<text class="fret-label" x="15" y="' + (st(Fe) + 4) + '">' + Fe + "</text>"), oe && (at += '<rect class="barre" x="' + (Je(oe.from) - 6.5) + '" y="' + (st(oe.fret) - 6.5) + '" width="' + ((oe.to - oe.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ae.forEach((Ve, it) => {
      if (Ve === null) {
        at += '<text class="marker" x="' + Je(it) + '" y="22">×</text>';
        return;
      }
      const _t = (Pe[it] + Ve) % 12 === ne;
      if (Ve === 0) {
        at += '<circle class="open' + (_t ? " root-open" : "") + '" cx="' + Je(it) + '" cy="18" r="4.5"/>';
        return;
      }
      oe && Ve === oe.fret && it >= oe.from && it <= oe.to && !_t || (at += '<circle class="' + (_t ? "root" : "tone") + '" cx="' + Je(it) + '" cy="' + st(Ve) + '" r="6.5"/>');
    }), at + "</svg>";
  }
  function ie(ne, ae) {
    const oe = new URLSearchParams(location.search), Se = r.indexOf(oe.get("toonikka")), Ae = oe.get("asteikko");
    return {
      rootPC: Se === -1 ? ne : Se,
      scaleId: Object.hasOwn(j, Ae) ? Ae : ae
    };
  }
  function be(ne, ae, oe) {
    return ne + "?" + new URLSearchParams({ toonikka: r[ae], asteikko: oe });
  }
  function De(ne, ae, oe, {
    boxes: Se = [],
    onlyBoxNotes: Ae = !1,
    automatic: ye = !0,
    focusDegree: ge = "",
    grip: we = null,
    barre: $e = null,
    label: Pe = r[ne] + " " + ae.name,
    notes: Be = null,
    targets: We = !1,
    muteFret: Fe = null
  } = {}) {
    const st = Y(oe) + 2, Ot = ye ? 680 : Math.ceil(st * 0.64), at = Se.flatMap((ue) => ue.positions), Ve = {};
    ae.base.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !1 }), ae.add.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !0 });
    const it = u.map((ue, fe) => !!we && we[fe] === null), _t = !!we && Fe !== null, I = x.filter((ue, fe) => it[fe]).reverse(), he = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
    let se = '<svg viewBox="0 0 ' + st + " " + z + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (We ? "group" : "img") + '" aria-label="' + he + '">';
    if (se += G({
      count: oe,
      cell: D,
      row: A,
      firstY: E,
      dimmed: it.map((ue) => ue && !_t)
    }), Se.forEach(({ number: ue, positions: fe }) => {
      fe.forEach((xe) => {
        const Oe = xe.partial ? "box-highlight box-partial" : "box-highlight";
        se += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = xe.strings.find((Et) => Et.length), vt = (O(tt[0]) + O(tt.at(-1))) / 2;
        se += '<text class="box-number" x="' + vt + '" y="' + (z - 2) + '">' + ue + "</text>", xe.strings.forEach((Et, Tn) => {
          if (!Et.length) return;
          const nn = O(Et[0]) - 16, Bt = O(Et.at(-1)) - O(Et[0]) + 32;
          se += '<rect class="box-band" x="' + nn + '" y="' + (P(Tn) - 14) + '" width="' + Bt + '" height="28" rx="14"/>';
        }), se += "</g>";
      });
    }), u.forEach((ue, fe) => {
      const xe = P(fe);
      it[fe] && !_t ? se += '<text class="muted-mark" x="' + B + '" y="' + (xe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : it[fe] && Fe === 0 || (se += '<line x1="' + (_ + 4) + '" y1="' + xe + '" x2="' + (w - 4) + '" y2="' + xe + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), se += '<text x="7" y="' + (xe + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[fe] + "</text>";
    }), we && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = P($e.from), fe = P($e.to), xe = Math.min(ue, fe) - 6, Oe = Math.max(ue, fe) + 6;
      se += '<rect class="barre-indicator" x="' + (O($e.fret) - 7) + '" y="' + xe + '" width="14" height="' + (Oe - xe) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return We && (se += '<g class="fret-targets">', u.forEach((ue, fe) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = xe ? x[fe] + "-kieli, " + xe + ". nauha" : "vapaa " + x[fe] + "-kieli", tt = xe ? D : w;
        se += '<rect class="fret-target" role="button" tabindex="0" data-string="' + fe + '" data-fret="' + xe + '" data-midi="' + (ue + xe) + '" aria-label="' + Oe + '" x="' + (O(xe) - tt / 2) + '" y="' + (P(fe) - A / 2) + '" width="' + tt + '" height="' + A + '" fill="transparent"/>';
      }
    }), se += "</g>"), (Be ?? []).forEach(({ string: ue, fret: fe, label: xe, kind: Oe }) => {
      se += '<g class="octave-note octave-' + Oe + '">', se += '<circle cx="' + O(fe) + '" cy="' + P(ue) + '" r="' + V + '"/>', se += '<text x="' + O(fe) + '" y="' + (P(ue) + 3.5) + '" font-size="' + (xe.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + xe + "</text>", se += "</g>";
    }), we && (se += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, fe) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = (ue + xe) % 12;
        if (!(Oe in Ve) || we && we[fe] !== xe || Ae && !at.some(({ strings: Bt }) => {
          const Mn = Bt[fe];
          return Mn.length > 0 && xe >= Mn[0] && xe <= Mn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", Et = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Tn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (se += '<circle class="focus-note" cx="' + O(xe) + '" cy="' + P(fe) + '" r="14.5"/>');
        const nn = we ? ' data-string="' + (fe + 1) + '" data-fret="' + xe + '" data-degree="' + tt.deg + '"' : "";
        se += "<circle" + nn + ' cx="' + O(xe) + '" cy="' + P(fe) + '" r="' + V + '" fill="' + Et + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', se += '<text x="' + O(xe) + '" y="' + (P(fe) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Tn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), we && (se += "</g>"), _t && it.forEach((ue, fe) => {
      if (!ue) return;
      const xe = O(Fe), Oe = P(fe);
      se += '<g class="muted-mark grip-mute" data-string="' + (fe + 1) + '" data-fret="' + Fe + '">', se += '<circle cx="' + xe + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', se += '<text x="' + xe + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', se += "</g>";
    }), se += "</svg>", se;
  }
  return {
    neckStyle: C,
    neckSurface: G,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: j,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: T,
    triadGrips: S,
    chordGrip: _e,
    renderChordDiagram: H,
    selectionFromURL: ie,
    selectionHref: be,
    renderBoard: De,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: de,
    syncBoxSystem: ce,
    fingeringBoxes: Q,
    boxOptions: X,
    revealPositions: le
  };
})();
globalThis.MusicMapFretboard = bp;
function Cl(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function _p(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function Ap(r) {
  const i = _p(r), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Ye = (r) => (r % 12 + 12) % 12, Pp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Lp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (r, i = !1, o = !1) => (i ? Lp : Pp)[Ye(r)] + (o ? Math.floor(r / 12) - 1 : ""), ci = (r) => Ke.CHROM[Ye(r)], rs = (r, i, o) => Ke.noteName(Ye(r), i, o);
function Rp(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ye(r) < 2 ? o - 1 : i[0] === "C" && Ye(r) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], lu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Vh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Op = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], _i = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Ge = (r, i) => ({ string: r, fret: i, midi: Ke.OPEN_PITCHES[r] + i });
function fr(r, i, o) {
  return [...r].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (d, h) => Ge(u, i + h)));
}
const qe = (r) => `${r.string}:${r.fret}`, bi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Kh = (r, i) => i === "maj" ? `${ci(r)}-duurisointu` : i === "min" ? `${ci(r)}-mollisointu` : `${ci(r)}7-sointu`, ss = [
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
], Qd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Uh(r, i) {
  const o = Qd[i] ?? Qd.E, u = Ye(r - o.root);
  return o.frets.flatMap((d, h) => d === null ? [] : [Ge(h, d + u)]);
}
const as = "writes", Hh = "writeRevision", Gh = 2e3;
let ir;
function $p() {
  if (ir) return ir;
  const r = new Promise((i) => {
    try {
      const o = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      let u = !1;
      o.onupgradeneeded = () => o.result.createObjectStore(as), o.onsuccess = () => {
        const d = o.result;
        if (u) {
          d.close();
          return;
        }
        d.onversionchange = d.onclose = () => {
          d.close(), ir = void 0;
        }, i(d);
      }, o.onerror = () => i(null), o.onblocked = () => {
        u = !0, i(null);
      };
    } catch {
      i(null);
    }
  });
  return ir = r, r.then((i) => {
    !i && ir === r && (ir = void 0);
  }), r;
}
function Tl(r) {
  try {
    const i = JSON.parse(r ?? "null"), o = i?.[Hh];
    return { version: i?.version, revision: Number.isSafeInteger(o) && o > 0 ? o : void 0 };
  } catch {
    return {};
  }
}
function Ip(r, i) {
  return i === void 0 ? r : { ...r, [Hh]: i };
}
function Fp(r, i, o) {
  setTimeout(() => {
    try {
      const d = r.transaction(as, "readwrite").objectStore(as), h = d.get(i);
      h.onsuccess = () => {
        h.result?.revision === o && d.delete(i);
      };
    } catch {
    }
  }, Gh);
}
async function Dp(r, i, o, u) {
  let d = !1, h = !1;
  function m(k, x) {
    return h = !0, o(k, x);
  }
  async function f() {
    d = !0;
    const k = await $p();
    if (k && await new Promise((x, v) => {
      try {
        const g = k.transaction(as, "readwrite");
        let j;
        g.oncomplete = () => {
          j !== void 0 && Fp(k, r, j), x();
        }, g.onabort = () => x();
        const C = g.objectStore(as), _ = C.get(r);
        _.onsuccess = () => {
          try {
            const w = _.result, E = i(), { revision: D, version: A } = Tl(E), V = Date.now(), B = w && V >= w.writtenAt && V - w.writtenAt <= Gh, z = B && E !== null && (D === void 0 ? E === w.predecessor : D < w.revision && A === Tl(w.raw).version), Y = Math.max(w?.revision ?? 0, D ?? 0) + 1, O = m(z ? w.raw : E, Y);
            if (O !== void 0) {
              const P = z ? w.predecessor : D === void 0 ? E ?? void 0 : void 0;
              C.put({ revision: Y, raw: O, predecessor: P, writtenAt: V }, r), j = Y;
            } else w && (!B || E === null) && C.delete(r);
          } catch (w) {
            v(w), g.abort();
          }
        };
      } catch {
        x();
      }
    }), !h) {
      const x = i();
      m(x, (Tl(x).revision ?? 0) + 1);
    }
  }
  if (!u) return f();
  try {
    await u.request(r, f);
  } catch (k) {
    if (d) throw k;
    await f();
  }
}
const Ta = {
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
}, Ia = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, li = (r, i, o, u) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(o, r)) : u, Nn = (r, i, o) => i.includes(r) ? r : o;
function os(r) {
  const i = { ...Ta };
  i.mode = Nn(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...Ta.strings]), i.min = Math.round(li(r.min, 0, 24, i.min)), i.max = Math.round(li(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (i[o] = r[o]);
  return i.check = Nn(r.check, ["class", "pitch"], i.check), i.input = Nn(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(li(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Ke.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(li(r.box, 0, 5, i.box)), i.order = Nn(r.order, ["random", "up", "down"], i.order), i.chord = Nn(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = Nn(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = Nn(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...Ta.intervals]), i.direction = Nn(r.direction, ["up", "down", "both"], i.direction), i.hints = Nn(r.hints, ["off", "always", "fade"], i.hints), i.activity = Nn(r.activity, ["play", "degree"], i.activity), i.minRms = li(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = li(r.clarity, 0.85, 0.99, i.clarity), i.stability = li(r.stability, 120, 800, i.stability), i.cents = li(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function Bp(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [d, h] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(d) && Object.assign(u, { [h]: o.get(d) });
  for (const [d, h] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(d) && (u[h] = Number(o.get(d)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((d) => Number(d) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [d, h] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(d) && (u[h] = o.get(d) === "1");
  if (o.has("toonikka")) {
    const d = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), h = d.charAt(0).toUpperCase() + d.slice(1), m = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], f = Math.max(Ke.CHROM.indexOf(h), m.indexOf(h), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(h));
    f >= 0 && (u.root = f);
  }
  return os(u);
}
function zp(r) {
  return "kitaraharjoittelija.html?" + new URLSearchParams({
    tila: r.mode,
    toonikka: Ke.CHROM[r.root],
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
const Ai = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Dn = (r) => r.mode === "scale" && r.order !== "random", Wh = (r) => ["note", "degree"].includes(Ai(r)) ? "class" : Dn(r) ? "pitch" : r.check, Ea = (r) => Ai(r) === "mic", Ml = "musiikin-kartta:harjoittelu", Qh = 3, Kl = () => ({ version: Qh, settings: { ...Ta }, stats: {}, recent: [], sessions: [] }), Yh = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, dn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function Vp(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => dn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || dn(r.errors)) && (r.ema === void 0 || dn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || dn(r.emaMs));
}
function Kp(r) {
  return !!r && typeof r.id == "string" && dn(r.count) && dn(r.first) && r.first <= r.count && dn(r.ms) && dn(r.at) && (r.solo === void 0 || dn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || dn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Yd(r) {
  if (!r) return Kl();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((m) => !Vp(m))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((m) => !m || typeof m.id != "string" || !dn(m.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((m) => !Kp(m)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = os(i.settings ?? {}), d = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  d && (u.hints = "off");
  const h = {
    version: Qh,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([m, f]) => [m, { ...f, errors: f.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (d || i.notice === "hints-default") && (h.notice = "hints-default"), dn(i.replacedAt) && (h.replacedAt = i.replacedAt), h;
}
const Jd = 2500, Up = 8e3, Xd = 0.3, ls = (r) => r.ema ?? r.correct / r.attempts, us = (r) => r.emaMs ?? r.totalMs / r.attempts;
function uu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (us(r) - Jd) / (Up - Jd)));
  return ls(r) * 0.65 + i * 0.35;
}
function Hp(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - uu(r)) * 3;
}
class Zd {
  constructor(i, o) {
    this.storage = i, this.locks = o, this.refresh();
  }
  storage;
  locks;
  data = Kl();
  warning = "";
  writable = !0;
  saved = null;
  listeners = /* @__PURE__ */ new Set();
  subscribe(i) {
    return this.listeners.add(i), () => {
      this.listeners.delete(i);
    };
  }
  current() {
    try {
      return this.storage?.getItem(Ml) ?? null;
    } catch {
      return this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.", this.saved;
    }
  }
  refresh(i = this.current()) {
    if (this.writable)
      try {
        i !== this.saved && (this.data = Yd(i), this.saved = i);
      } catch {
        this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.";
      }
  }
  save(i) {
    if (this.writable)
      try {
        if (!this.storage) throw new Error("Ei tallennusta");
        const o = JSON.stringify(Ip(this.data, i));
        return this.storage.setItem(Ml, o), this.saved = o, this.warning = "", o;
      } catch {
        this.warning = "Selaintallennus ei onnistu. Tämän käynnin tulokset säilyvät vain sivun aukiolon ajan. Voit ladata varmuuskopion.";
      }
  }
  edit(i) {
    const o = (u, d) => {
      this.refresh(u);
      const h = i() === !1 ? void 0 : this.save(d);
      return this.listeners.forEach((m) => m()), h;
    };
    if (!this.storage || !this.locks && typeof window > "u") {
      o(this.current());
      return;
    }
    return Dp(Ml, () => this.current(), o, this.locks).catch(() => {
      this.warning = "Selaintallennusta ei voitu vahvistaa. Tarkista harjoitustulokset ennen sivulta poistumista.", this.listeners.forEach((u) => u());
    });
  }
  settings(i, o = this.data.settings) {
    const u = Object.keys(i).filter((h) => JSON.stringify(i[h]) !== JSON.stringify(o[h])), d = Object.fromEntries(u.map((h) => [h, i[h]]));
    return this.edit(() => {
      this.data.settings = os({ ...this.data.settings, ...d });
    });
  }
  dismissNotice() {
    return this.edit(() => {
      delete this.data.notice;
    });
  }
  record(i, o) {
    return this.edit(() => {
      if (i.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((f) => f.id === i.id)) return !1;
      const u = Yh(i), d = this.data.stats[u] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, h = Number(i.first), m = {
        attempts: d.attempts + 1,
        correct: d.correct + h,
        errors: d.errors + i.errors,
        totalMs: d.totalMs + i.ms,
        lastSeen: i.at,
        ema: d.attempts ? ls(d) + Xd * (h - ls(d)) : h,
        emaMs: d.attempts ? us(d) + Xd * (i.ms - us(d)) : i.ms
      };
      Object.defineProperty(this.data.stats, u, { value: m, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, i].slice(-500), this.putSession(o?.(this.data.replacedAt));
    });
  }
  putSession(i) {
    return i ? (this.data.sessions = [...this.data.sessions.filter((o) => o.id !== i.id), i].slice(-200), !0) : !1;
  }
  session(i) {
    return this.edit(() => this.putSession(typeof i == "function" ? i(this.data.replacedAt) : i));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(i) {
    if (!i.trim()) throw new Error("Tyhjä tiedosto");
    const o = Yd(i);
    return this.edit(() => {
      this.data = { ...o, replacedAt: Date.now() }, this.writable = !0, this.warning = "";
    });
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    return this.edit(() => {
      this.data = { ...Kl(), settings: this.data.settings, replacedAt: Date.now() }, this.writable = !0;
    });
  }
}
const Gp = 4e3, qd = 12, Wp = 1500;
function Qp(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let d = 0;
  if (i.left < o ? d = i.left - o - qd : i.right > u && (d = i.right - u + qd), d === 0) return null;
  const h = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + d));
  return Math.abs(h - r.scrollLeft) < 1 ? null : h;
}
function Yp(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function Jh(r, i, o, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const m = b.useRef(0), f = b.useRef(!1), k = b.useRef(""), x = b.useRef(0), v = b.useRef(h);
  b.useEffect(() => {
    const g = r.current;
    if (!g || !d) return;
    const j = () => {
      m.current = Date.now() + Gp;
    }, C = () => {
      f.current = !0, j();
    }, _ = () => {
      f.current && (f.current = !1, j());
    }, w = (E) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(E.key) && j();
    };
    return g.addEventListener("pointerdown", C, { passive: !0 }), g.addEventListener("touchstart", C, { passive: !0 }), g.addEventListener("wheel", j, { passive: !0 }), g.addEventListener("keydown", w), window.addEventListener("pointerup", _, { passive: !0 }), window.addEventListener("pointercancel", _, { passive: !0 }), window.addEventListener("touchend", _, { passive: !0 }), window.addEventListener("touchcancel", _, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", C), g.removeEventListener("touchstart", C), g.removeEventListener("wheel", j), g.removeEventListener("keydown", w), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("touchend", _), window.removeEventListener("touchcancel", _);
    };
  }, [r, d]), b.useLayoutEffect(() => {
    const g = h !== void 0 && !!h && h !== v.current;
    v.current = h, g && !f.current && (m.current = 0);
  }, [h]), b.useLayoutEffect(() => {
    h === void 0 && k.current === "" && o !== "" && Date.now() - x.current > Wp && !f.current && (m.current = 0), k.current !== "" && o === "" && (x.current = Date.now()), k.current = o;
    const g = r.current;
    if (!g || !d || !o || f.current || Date.now() < m.current) return;
    const j = g.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const C = g.getBoundingClientRect(), _ = j.getBoundingClientRect(), w = u ? g.querySelector(u) : null, E = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, D = {
      left: C.left,
      right: C.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: E
    }, A = Qp(D, _);
    if (A === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Yp(D, _);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: A, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = A;
  }, [r, i, o, u, d, h]);
}
const Jp = new Set(Ke.neckStyle.markers), Xp = Ke.STRING_NAMES;
function Ul({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Xp[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Xh = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Zp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Zh({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (o, u) => {
      const d = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Jp.has(d) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function di({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: m = "hints", playback: f }) {
  const { strings: k, min: x, max: v } = r, g = Math.max(1, x), j = Math.max(0, v - g + 1), C = b.useMemo(() => {
    if (!j) return "";
    const P = 46, K = Ke.neckStyle.rail + (g - 1) * P, G = Ke.neckSurface({ count: v, cell: P, row: P, firstY: P / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${j * P} ${6 * P}" preserveAspectRatio="none">${G}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [g, j, v]), _ = { "--cols": j, "--neck-surface": C }, [w, E] = b.useState({ string: Math.min(...k), fret: x }), D = b.useRef(null), A = new Map(i.map((P) => [qe(P), P])), V = i.map((P) => `${qe(P)}${P.kind}`).join(",");
  b.useEffect(() => {
    if (m !== "hints") return;
    const P = D.current, K = P?.querySelector(".target, .anchor");
    P && K && !K.matches("th.open-fret") && (P.scrollLeft += K.getBoundingClientRect().left - P.getBoundingClientRect().left - P.clientWidth / 2 + K.clientWidth / 2);
  }, [V, m]), b.useEffect(() => {
    m === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [m, x, v]);
  const B = i.find((P) => P.kind === "playing");
  Jh(D, ".playing", B ? qe(B) : "", { stickySelector: "tbody th", enabled: m === "playing", playback: f });
  const [z, Y] = b.useState({ left: !1, right: !1 });
  b.useEffect(() => {
    const P = D.current;
    if (!P) return;
    const K = () => {
      const me = P.scrollLeft > 2, Te = P.scrollLeft + P.clientWidth < P.scrollWidth - 2;
      Y((Z) => Z.left === me && Z.right === Te ? Z : { left: me, right: Te });
    };
    K(), P.addEventListener("scroll", K, { passive: !0 });
    const G = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return G?.observe(P), () => {
      P.removeEventListener("scroll", K), G?.disconnect();
    };
  }, [V, x, v]);
  const O = k.includes(w.string) && w.fret >= x && w.fret <= v ? w : { string: Math.min(...k), fret: x };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (z.left ? " more-left" : "") + (z.right ? " more-right" : ""), children: [
    (z.left || z.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      z.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      z.left && z.right ? "molemmilla puolilla" : z.right ? "oikealla" : "vasemmalla",
      z.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: D, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: _, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Zh, { min: g, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((P, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: Xh(K), children: [
        x > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${tn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(Ul, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        fr([K], x, v).map((G) => {
          const me = A.get(qe(G)), Te = `${tn[K]}-kieli, ${_i(G.fret)}`, Z = G.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(Z, { scope: G.fret === 0 ? "row" : void 0, className: `${G.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": G.fret,
              tabIndex: O.string === K && O.fret === G.fret ? 0 : -1,
              onFocus: () => E(G),
              onKeyDown: (re) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(re.key)) return;
                re.preventDefault();
                const U = [...k].sort((le, X) => le - X), de = U.indexOf(K), ce = re.key === "ArrowUp" ? U[Math.max(0, de - 1)] : re.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : K, Q = re.key === "Home" ? x : re.key === "End" ? v : Math.max(x, Math.min(v, G.fret + (re.key === "ArrowRight" ? 1 : re.key === "ArrowLeft" ? -1 : 0)));
                re.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Te + (me ? `, ${Zp[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => d?.(G),
              children: [
                G.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(Ul, { string: K }),
                  o.includes(K) && " ×"
                ] }),
                me ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: me.label || "●" }) : null
              ]
            }
          ) }, G.fret);
        })
      ] }, K)) })
    ] }) })
  ] });
}
function qp({ area: r, stats: i, input: o, check: u, flats: d }) {
  const { strings: h, min: m, max: f } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": f - m + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Zh, { min: m, max: f }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((x, v) => /* @__PURE__ */ a.jsxs("tr", { className: h.includes(v) ? "" : "unused", style: Xh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(Ul, { string: v }) }),
      fr([v], m, f).map((g) => {
        const j = Object.hasOwn(i, k + qe(g)) ? i[k + qe(g)] : void 0, C = uu(j), _ = C === null ? "unseen" : j.attempts < 3 ? "few" : C >= 0.8 ? "strong" : C >= 0.5 ? "growing" : "weak", w = `${tn[v]}-kieli, ${_i(g.fret)}, ${ze(g.midi, d)}`, E = j ? `${Math.round(C * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(ls(j) * 100)} % ja ${(us(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${_}`, title: `${w}: ${E}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: C === null ? "·" : j.attempts < 3 ? "?" : Math.round(C * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            w,
            ": ",
            E
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const ev = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Fa = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : bi[r.mode === "caged" ? "maj" : r.chord].tones, qh = (r) => Ke.fingeringBoxes(r.root, Ke.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Pi(r) {
  if (r.mode === "caged") {
    const i = Uh(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = qh(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function tv(r) {
  const i = Pi(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function ds(r) {
  const i = Pi(r), o = fr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((h) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ye(h.midi)));
  if (r.mode === "caged") {
    const h = new Set(Uh(r.root, r.shape).map(qe));
    return o.filter((m) => h.has(qe(m)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((h) => Fa(r).some(([m]) => Ye(h.midi - r.root) === m));
  if (r.mode !== "scale" || !r.box) return u;
  const d = qh(r);
  return u.filter((h) => {
    const m = d.strings[h.string];
    return m.length > 0 && h.fret >= m[0] && h.fret <= m.at(-1);
  });
}
function ef(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((d) => ({
    iv: d,
    direction: u,
    pairs: i.flatMap((h) => i.filter((m) => m.midi === h.midi + (u === "down" ? -d : d)).map((m) => ({ reference: h, target: m })))
  }))).filter((u) => u.pairs.length);
}
function nv(r) {
  const i = Fa(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(r.chordTone));
}
function Hl(r) {
  const i = ds(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = nv(r).filter(([d]) => !i.some((h) => Ye(h.midi - r.root) === d));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !ef(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Dn(r) && new Set(i.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function iv(r, i) {
  const o = [...new Map([...i].sort((u, d) => u.midi - d.midi || u.string - d.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function tf(r) {
  return Dn(r) ? new Set(ds(r).map((i) => i.midi)).size : r.rounds;
}
function rv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function rr(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((m, f) => m + f, 0), d = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(d * r.length)];
  let h = d * u;
  for (let m = 0; m < r.length; m++)
    if (h -= i[m], h < 0) return r[m];
  return r.at(-1);
}
const eh = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function Mi(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function sv(r, i, o = {}, u, d = Math.random) {
  const h = Hl(r);
  if (h) throw new Error(h);
  const m = Wh(r), f = Ai(r), k = m === "pitch", x = (O) => r.weak ? Hp(o[Yh({ input: f, check: m, hint: !1, item: O })]) : 1, v = (O) => rr(O, O.map(() => 1), d), g = ds(r), j = { check: m, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const O = Mi(g, (G) => !!u && qe(G) === qe(u.position)), P = rr(O, O.map((G) => x(`notes:${qe(G)}`)), d), K = ze(P.midi, r.flats, k);
    return {
      ...j,
      position: P,
      midi: P.midi,
      name: K,
      item: `notes:${qe(P)}`,
      prompt: `Etsi ${K} ${lu[P.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const O = (me) => `ear-note:${Ye(me.midi)}${r.reference ? ":ref" : ""}`, P = Mi(g, (me) => !!u && Ye(me.midi) === Ye(u.midi)), K = rr(P, P.map((me) => x(O(me))), d), G = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...j,
      position: K,
      midi: K.midi,
      name: ze(K.midi, r.flats),
      item: O(K),
      choices: "note",
      reference: G,
      sound: G === void 0 ? [K.midi] : [G, K.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const O = Mi(g, (K) => !!u && K.midi === u.midi), P = rr(O, O.map((K) => x(`repeat:${K.midi}`)), d);
    return {
      ...j,
      position: P,
      midi: P.midi,
      name: ze(P.midi, r.flats, !0),
      item: `repeat:${P.midi}`,
      sound: [P.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const O = Mi(ef(r, g), (G) => u?.interval === G.iv && u?.direction === G.direction), P = rr(O, O.map((G) => x(`interval:${G.iv}:${G.direction}`)), d), K = v(Mi(P.pairs, (G) => u?.reference === G.reference.midi));
    return {
      ...j,
      position: K.target,
      midi: K.target.midi,
      name: ze(K.target.midi, r.flats, !0),
      item: `interval:${P.iv}:${P.direction}`,
      interval: P.iv,
      direction: P.direction,
      reference: K.reference.midi,
      sound: [K.reference.midi, K.target.midi],
      prompt: `Kuulet ${P.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${ze(K.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const C = Fa(r);
  let _, w = 0;
  if (Dn(r)) {
    const O = iv(r, g);
    w = O.length, _ = O[i % O.length];
  } else {
    const O = C.filter(([G]) => g.some((me) => Ye(me.midi - r.root) === G)), P = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [C[i % C.length]] : C.filter(([, G]) => G.endsWith(r.chordTone)) : Mi(O, ([G]) => u?.interval === G), [K] = rr(P, P.map(([G]) => x(eh(r, G))), d);
    _ = v(Mi(g.filter((G) => Ye(G.midi - r.root) === K), (G) => !!u && qe(G) === qe(u.position)));
  }
  const E = Ye(_.midi - r.root), D = C.find(([O]) => O === E)[1], A = rs(r.root, E, D), V = k ? A + Rp(_.midi, A) : A, B = r.mode === "scale" ? `${ci(r.root)}-${Ke.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${ci(r.root)}-duurisointu, ${r.shape}-muoto` : Kh(r.root, r.chord), z = r.mode !== "caged" && r.activity === "degree", Y = z ? `${B}: mikä aste on ${A}?` : w ? `${B} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % w + 1}/${w}: ${D}. aste (${V}).` : `${B}: etsi ${D}. aste${k ? ` (${V})` : ""}.`;
  return {
    ...j,
    position: _,
    midi: _.midi,
    name: V,
    item: eh(r, E),
    prompt: Y,
    degree: D,
    interval: E,
    choices: z ? "degree" : "position"
  };
}
function Gl(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(r) === Ye(i) : r === i);
}
function nf(r, i, o) {
  return Gl(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : ev(r) ? ds(r).some((u) => qe(u) === qe(o)) : !0 : !1;
}
function av(r, i) {
  const o = Pi(r);
  return fr(o.strings, o.min, o.max).filter((u) => nf(r, i, u));
}
const Rt = (r, i, o) => ({ ...r, label: i, kind: o }), ov = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function lv(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, d = Pi(r), h = fr(d.strings, d.min, d.max), m = av(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: m.map((D) => Rt(D, i.name, "answer")), text: `${i.name} on ${Vh[i.position.string]}: ${_i(i.position.fret)}.` };
    const w = h.find((D) => D.string === i.position.string), E = ze(w.midi, r.flats);
    return {
      marks: [Rt(w, E, "anchor")],
      text: `Apupiste: ${Op[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${E}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Rt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Rt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${_i(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: m.map((w) => Rt(w, ze(w.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${lu[i.position.string]}.` };
  if (r.mode === "interval") {
    const w = ze(i.reference, r.flats, !0), E = h.filter((D) => D.midi === i.reference).map((D) => Rt(D, w, "anchor"));
    return u ? {
      marks: [...E, ...m.map((D) => Rt(D, ze(D.midi, r.flats, !0), "answer"))],
      text: `${ov(ss[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${i.name}.`
    } : { marks: E, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const f = ds(r), k = Fa(r), x = (w) => k.find(([E]) => E === Ye(w.midi - r.root))?.[1] ?? "", v = rs(r.root, i.interval, i.degree), g = f.filter((w) => Ye(w.midi - r.root) === 0), j = (w) => m.some((E) => qe(E) === qe(w)), C = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: f.map((w) => Rt(w, x(w), j(w) ? "answer" : "shape")), text: C } : { marks: f.map((w) => Rt(w, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const _ = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const w = f.filter((E) => Ye(E.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((E) => Rt(E, "1", "anchor")), ...w.map((E) => Rt(E, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: w.map((E) => Rt(E, v, "shape")), text: `Katso ${_} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((E) => Rt(E, "1", "anchor")), ...w.map((E) => Rt(E, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((w) => !j(w)).map((w) => Rt(w, "1", "anchor")), ...m.map((w) => Rt(w, i.degree, "answer"))], text: C } : i.interval === 0 ? { marks: [], text: `1. aste on ${_} perussävel ${ci(r.root)}.` } : { marks: g.map((w) => Rt(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class uv {
  constructor(i, o, u, d = () => performance.now(), h = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = d, this.random = h, this.total = tf(i);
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
      this.question = sv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = rv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
  answer(i, o, u, d = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const h = this.question;
    if (!(o === "degree" ? i === h.interval : o === "note" ? Gl(h.midi, i, "class") : o === "board" ? !!u && nf(this.settings, h, u) : Gl(h.midi, i, h.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const f = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: f && this.settings.mode === "notes" ? `notes:${qe(f)}` : h.item,
      mode: this.settings.mode,
      input: o,
      check: h.check,
      expected: h.midi,
      played: i,
      first: this.errors === 0,
      errors: this.errors,
      ms: Math.max(0, this.now() - this.started - Math.max(0, d)),
      hint: this.hintLevel > 0,
      hintLevel: this.hintLevel,
      mismatches: this.mismatches,
      at: Date.now()
    };
    return f ? k.position = qe(f) : this.settings.mode === "notes" && (k.position = qe(h.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function Wl(r) {
  const i = r.filter((o) => !o.hint);
  return {
    count: r.length,
    first: r.filter((o) => o.first).length,
    solo: i.length,
    soloFirst: i.filter((o) => o.first).length,
    guided: r.length - i.length,
    ms: r.reduce((o, u) => o + u.ms, 0)
  };
}
const Ql = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], or = (r) => Ql.find(([i]) => i === r)?.[1] ?? r;
function Kt({ label: r, children: i }) {
  const o = b.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    b.cloneElement(i, { id: o })
  ] });
}
function th({ legend: r, name: i, value: o, options: u, onChange: d, disabled: h }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: h, children: [
    /* @__PURE__ */ a.jsx("legend", { children: r }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((m) => /* @__PURE__ */ a.jsxs("label", { className: m.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: m.value, checked: m.value === o, onChange: () => d(m.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: m.title }),
        /* @__PURE__ */ a.jsx("small", { children: m.summary })
      ] })
    ] }, m.value)) })
  ] });
}
function nh(r) {
  const i = Pi(r), o = tf(r), u = Ai(r), d = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", h = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, m = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((f) => f + 1).join(", ")}`;
  return `${Ia[r.hints].title} · ${d} · ${Dn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${h}${m}`;
}
function ih({ s: r, change: i, locked: o, problem: u }) {
  const d = b.useId(), h = (v, g) => i({ ...r, [v]: g }), m = Pi(r), f = Ai(r) === "note" || Ai(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), x = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => h("mode", v.target.value), children: Ql.map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: Ql.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => h("root", Number(v.target.value)), children: Ke.CHROM.map((v, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => h("scale", v.target.value), children: Object.entries(Ke.SCALES).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: r.box, onChange: (v) => h("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: r.order, onChange: (v) => h("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => h("chord", v.target.value), children: Object.entries(bi).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: r.chordTone, onChange: (v) => h("chordTone", v.target.value), children: [
          /* @__PURE__ */ a.jsxs("option", { value: "build", children: [
            "Rakenna: 1 → 3 → 5",
            r.chord === "dom7" ? " → ♭7" : ""
          ] }),
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen sointusävel" }),
          /* @__PURE__ */ a.jsx("option", { value: "1", children: "Perussävel · 1" }),
          /* @__PURE__ */ a.jsxs("option", { value: "3", children: [
            "Terssi · ",
            r.chord === "min" ? "♭3" : "3"
          ] }),
          /* @__PURE__ */ a.jsx("option", { value: "5", children: "Kvintti · 5" }),
          r.chord === "dom7" && /* @__PURE__ */ a.jsx("option", { value: "7", children: "Septimi · ♭7" })
        ] }) })
      ] }),
      r.mode === "caged" ? /* @__PURE__ */ a.jsx(Kt, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: r.shape, onChange: (v) => h("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Kt, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: r.activity, onChange: (v) => h("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => h("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((j) => j !== v)) }),
        ss[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => h("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      th,
      {
        legend: "Harjoittelutapa",
        name: `${d}-way`,
        value: r.hints,
        onChange: (v) => h("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Ia[v] }))
      }
    ),
    f ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(th, { legend: "Vastaustapa", name: `${d}-input`, value: r.input, onChange: (v) => h("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: r.rounds, disabled: Dn(r), onChange: (v) => h("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !f && /* @__PURE__ */ a.jsx(Kt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Dn(r) ? "pitch" : r.check, disabled: Dn(r), onChange: (v) => h("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => h("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Dn(r) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      m.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        m.fixed === "shape" ? `${r.shape}-muoto` : `Boksi ${r.box}`,
        " määrää harjoitusalueen: nauhat ",
        m.min,
        "–",
        m.max,
        "."
      ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": r.min === 0 && r.max === v, onClick: () => i({ ...r, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsx(Kt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => h("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Kt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => h("max", Number(v.target.value)) }) })
        ] })
      ] }),
      m.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (j) => h("strings", j.target.checked ? [...r.strings, g] : r.strings.filter((C) => C !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        x && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.accidentals, onChange: (v) => h("accidentals", v.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        r.mode === "ear-note" && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.reference, onChange: (v) => h("reference", v.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.weak, onChange: (v) => h("weak", v.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.advance, onChange: (v) => h("advance", v.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    u && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: u })
  ] });
}
const rh = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function cv(r) {
  return r && Object.hasOwn(rh, r) ? rh[r] : null;
}
const dv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function hv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: dv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
      /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: i.number }),
      /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
        /* @__PURE__ */ a.jsx("strong", { children: i.title }),
        /* @__PURE__ */ a.jsx("span", { children: i.description }),
        /* @__PURE__ */ a.jsx("small", { children: i.example })
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
    ] }, i.id)) })
  ] });
}
function fv({ onBack: r, onNotes: i }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home ear-exercise-menu", "aria-labelledby": "ear-exercise-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("h2", { id: "ear-exercise-title", children: "Sävelkorva ja otelauta" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse harjoitus. Voit aloittaa sävelten paikoista tai opetella kuuntelemalla." }),
    /* @__PURE__ */ a.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: i, children: [
        /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Sävelten etsintä" }),
          /* @__PURE__ */ a.jsx("span", { children: "Etsi seitsemän eri sävelen sijainnit kitaran otelaudalta. Aloita C-sävelestä." }),
          /* @__PURE__ */ a.jsx("small", { children: "Avaa harjoitus" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ a.jsxs("a", { className: "learning-card", href: "riffikaiku.html", children: [
        /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "02" }),
        /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Riffikaiku (beta)" }),
          /* @__PURE__ */ a.jsx("span", { children: "Kuuntele lyhyt kitarariffi ja toista se virtuaalikitaralla tai oikealla kitaralla." }),
          /* @__PURE__ */ a.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ a.jsxs("a", { className: "learning-card", href: "pelit/ensikeikka/", children: [
        /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "03" }),
        /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Ensikeikka (beta)" }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            "Kuuntele pelin ",
            9,
            " kappaletta ja löydä melodian kotisävel."
          ] }),
          /* @__PURE__ */ a.jsx("small", { children: "Avaa peli" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const mv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Yl = 100, rf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function cu(r) {
  if (r === null || r.trim() === "") return Yl;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : Yl;
}
function pv() {
  try {
    return cu(localStorage.getItem(rf));
  } catch {
    return Yl;
  }
}
function vv(r) {
  try {
    localStorage.setItem(rf, String(cu(String(r))));
  } catch {
  }
}
function bl(r, i, o = !0) {
  return o ? mv[r] * cu(String(i)) / 100 : 0;
}
function sf(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const af = 0.12, kv = 2e3, of = 3, sh = 1e-3, yv = af, ah = 1500, gv = 4e3;
function lf(r) {
  return r.readyState >= of && !r.seeking;
}
function uf(r) {
  return r.every(lf);
}
function xv(r) {
  let i = 0;
  for (const o of r)
    if (!lf(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function jv(r, i, o, u = {
  set: (d, h) => setTimeout(d, h),
  clear: (d) => clearTimeout(d)
}) {
  return new Promise((d) => {
    const h = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let m = !1, f = null;
    const k = u.set(() => x("aikakatkaisu"), i);
    function x(j) {
      if (!m) {
        m = !0, u.clear(k), f !== null && u.clear(f);
        for (const C of r) for (const _ of h) C.removeEventListener(_, v);
        d(j);
      }
    }
    function v() {
      o() ? x("ohitettu") : r.some((j) => j.error) ? x("virhe") : uf(r) && x("valmis");
    }
    const g = () => {
      v(), m || (f = u.set(g, 50));
    };
    for (const j of r) for (const C of h) j.addEventListener(C, v);
    v(), m || (f = u.set(g, 50));
  });
}
function Sv(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= af || r.seeking || r.readyState < of ? !1 : r.msSinceLastFix >= kv;
}
const wv = 1.5, Ev = 0.4, Nv = 0.5;
let Jl = null, Cv = null;
function Tv(r) {
  return Jl !== null ? Jl : (Cv ??= sf()) ? 0 : Ev;
}
class cf {
  constructor(i = Tv()) {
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
  align(i, o, u = !1, d = performance.now(), h = sh) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && d < this.holdUntil) return !1;
    const m = o.currentTime - i.currentTime, f = Math.abs(m), k = i.loop && Number.isFinite(i.duration) && Math.abs(f - i.duration) < 0.35, x = this.lastFix.get(o);
    if (!Sv({
      drift: f,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: x === void 0 ? 1 / 0 : d - x
    }, u)) return !1;
    const v = !i.paused;
    !u && v && x !== void 0 && (this.latency = Math.min(wv, Math.max(0, this.latency - Nv * m)), Jl = this.latency);
    let g = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(o.duration) && (g = Math.min(g, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - g) < Math.max(h, sh)) return !1;
    try {
      o.currentTime = g;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(o, d) : this.lastFix.delete(o), !0;
  }
}
function Mv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function bv(r = Mv(), i = () => sf()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function _v(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Av = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class Pv {
  constructor(i = Av, o = globalThis.navigator) {
    this.create = i, this.nav = o;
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
        _v(this.nav);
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
      const o = this.context.createMediaElementSource(i), u = this.context.createGain();
      return o.connect(u), u.connect(this.context.destination), this.gains.set(i, u), !0;
    } catch (o) {
      return this.lastError = "Raidan kytkentä äänenvoimakkuussäätimeen epäonnistui: " + String(o), !1;
    }
  }
  routed(i) {
    return !!i && this.gains.has(i);
  }
  setLevel(i, o) {
    const u = this.gains.get(i);
    u && (u.gain.value = o);
  }
  /** Raidan nykyinen GainNode-taso tai null, jos raitaa ei ole kytketty. */
  level(i) {
    const o = i ? this.gains.get(i) : void 0;
    return o ? o.gain.value : null;
  }
  close() {
    const i = this.context;
    this.context = null, this.gains = /* @__PURE__ */ new WeakMap(), i?.close().catch(() => {
    });
  }
}
const Lv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Rv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function oh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function df() {
  const r = b.useRef(null), i = b.useRef(null), [o, u] = b.useState(!1), [d, h] = b.useState(!1), [m, f] = b.useState(!1), [k, x] = b.useState(0), [v, g] = b.useState(0), [j, C] = b.useState(""), _ = b.useRef(new cf());
  function w(B = !1) {
    const z = r.current, Y = i.current;
    !z || !Y || !Number.isFinite(z.currentTime) || _.current.align(z, Y, B);
  }
  function E() {
    r.current?.pause(), i.current?.pause(), u(!1);
  }
  async function D() {
    const B = r.current, z = i.current;
    if (!(!B || !z)) {
      if (o) {
        E();
        return;
      }
      C(""), z.muted = !d, z.volume = 0.55, B.volume = 0.75, w(!0);
      try {
        await Promise.all(d ? [B.play(), z.play()] : [B.play()]), w(), u(!0);
      } catch {
        E(), C("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function A(B) {
    const z = r.current, Y = i.current;
    if (!(!z || !Y || !Number.isFinite(B))) {
      z.currentTime = B;
      try {
        Y.currentTime = B;
      } catch {
      }
      x(B);
    }
  }
  function V(B) {
    const z = r.current, Y = i.current;
    if (h(B), !!Y) {
      if (Y.muted = !B, !B) {
        Y.pause();
        return;
      }
      !z || !o || (w(!0), Y.play().catch(() => C("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return b.useEffect(() => {
    const B = () => {
      document.hidden && (r.current?.pause(), i.current?.pause(), u(!1));
    };
    return document.addEventListener("visibilitychange", B), () => {
      document.removeEventListener("visibilitychange", B), r.current?.pause(), i.current?.pause();
    };
  }, []), /* @__PURE__ */ a.jsxs("div", { className: "backing-track-mixer", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "backing-track-heading", children: [
      /* @__PURE__ */ a.jsx("strong", { children: "Am-harjoitustausta" }),
      /* @__PURE__ */ a.jsxs("div", { className: "backing-track-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { className: "guitar-toggle", children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: d,
              onChange: (B) => V(B.target.checked)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: "Kitara kuuluu" })
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "guitar-toggle", children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: m,
              onChange: (B) => f(B.target.checked)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ a.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        D();
      }, children: o ? "■ Tauko" : "▶ Soita" }),
      /* @__PURE__ */ a.jsx(
        "input",
        {
          "aria-label": "Siirry kappaleessa",
          type: "range",
          min: 0,
          max: v > 0 ? v : 1,
          step: 0.1,
          value: Math.min(k, v > 0 ? v : 1),
          disabled: !v,
          onChange: (B) => A(Number(B.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        oh(k),
        " / ",
        oh(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: Lv,
        loop: m,
        onLoadedMetadata: (B) => g(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          x(B.currentTarget.currentTime), B.currentTarget.paused || w();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), x(v));
        },
        onPause: () => {
          i.current?.pause(), u(!1);
        },
        onError: () => C("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: Rv,
        muted: !0,
        loop: m,
        onLoadedMetadata: () => {
          const B = r.current, z = i.current;
          B?.duration && z?.duration && Math.abs(B.duration - z.duration) > 0.15 && C("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => C("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    j && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: j }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Ov = 4e3;
class lh extends Error {
  name = "MicSetupError";
}
async function $v(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new lh("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = await navigator.mediaDevices.getUserMedia(o);
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let x;
      await Promise.race([
        d.resume(),
        new Promise((v, g) => {
          x = setTimeout(() => g(new lh("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Ov);
        })
      ]).finally(() => clearTimeout(x));
    }
    const h = d.createMediaStreamSource(u), m = d, f = u.getAudioTracks?.()[0] ?? u.getTracks()[0], k = f?.getSettings?.() ?? {};
    return {
      context: d,
      source: h,
      stream: u,
      label: f?.label ?? "",
      deviceId: k.deviceId ?? "",
      channelCount: k.channelCount ?? 1,
      stop: () => {
        u.getTracks().forEach((x) => x.stop()), h.disconnect(), i || m.close().catch(() => {
        });
      }
    };
  } catch (h) {
    throw u.getTracks().forEach((m) => m.stop()), i || await d?.close().catch(() => {
    }), h;
  }
}
async function Iv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var _l, uh;
function Fv() {
  if (uh) return _l;
  uh = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const x = Math.PI * u / this.size;
      o[u] = Math.cos(x), o[u + 1] = -Math.sin(x);
    }
    this.table = o;
    for (var d = 0, h = 1; this.size > h; h <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var m = 0; m < this._bitrev.length; m++) {
      this._bitrev[m] = 0;
      for (var f = 0; f < this._width; f += 2) {
        var k = this._width - f - 2;
        this._bitrev[m] |= (m >>> f & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return _l = r, r.prototype.fromComplexArray = function(o, u) {
    for (var d = u || new Array(o.length >>> 1), h = 0; h < o.length; h += 2)
      d[h >>> 1] = o[h];
    return d;
  }, r.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, r.prototype.toComplexArray = function(o, u) {
    for (var d = u || this.createComplexArray(), h = 0; h < d.length; h += 2)
      d[h] = o[h >>> 1], d[h + 1] = 0;
    return d;
  }, r.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, d = u >>> 1, h = 2; h < d; h += 2)
      o[u - h] = o[h], o[u - h + 1] = -o[h + 1];
  }, r.prototype.transform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._transform4(), this._out = null, this._data = null;
  }, r.prototype.realTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 0, this._realTransform4(), this._out = null, this._data = null;
  }, r.prototype.inverseTransform = function(o, u) {
    if (o === u)
      throw new Error("Input and output buffers must be different");
    this._out = o, this._data = u, this._inv = 1, this._transform4();
    for (var d = 0; d < o.length; d++)
      o[d] /= this.size;
    this._out = null, this._data = null;
  }, r.prototype._transform4 = function() {
    var o = this._out, u = this._csize, d = this._width, h = 1 << d, m = u / h << 1, f, k, x = this._bitrev;
    if (m === 4)
      for (f = 0, k = 0; f < u; f += m, k++) {
        const E = x[k];
        this._singleTransform2(f, E, h);
      }
    else
      for (f = 0, k = 0; f < u; f += m, k++) {
        const E = x[k];
        this._singleTransform4(f, E, h);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      m = u / h << 1;
      var j = m >>> 2;
      for (f = 0; f < u; f += m)
        for (var C = f + j, _ = f, w = 0; _ < C; _ += 2, w += h) {
          const E = _, D = E + j, A = D + j, V = A + j, B = o[E], z = o[E + 1], Y = o[D], O = o[D + 1], P = o[A], K = o[A + 1], G = o[V], me = o[V + 1], Te = B, Z = z, re = g[w], U = v * g[w + 1], de = Y * re - O * U, ce = Y * U + O * re, Q = g[2 * w], le = v * g[2 * w + 1], X = P * Q - K * le, T = P * le + K * Q, S = g[3 * w], ee = v * g[3 * w + 1], ve = G * S - me * ee, _e = G * ee + me * S, H = Te + X, ie = Z + T, be = Te - X, De = Z - T, ne = de + ve, ae = ce + _e, oe = v * (de - ve), Se = v * (ce - _e), Ae = H + ne, ye = ie + ae, ge = H - ne, we = ie - ae, $e = be + Se, Pe = De - oe, Be = be - Se, We = De + oe;
          o[E] = Ae, o[E + 1] = ye, o[D] = $e, o[D + 1] = Pe, o[A] = ge, o[A + 1] = we, o[V] = Be, o[V + 1] = We;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, d) {
    const h = this._out, m = this._data, f = m[u], k = m[u + 1], x = m[u + d], v = m[u + d + 1], g = f + x, j = k + v, C = f - x, _ = k - v;
    h[o] = g, h[o + 1] = j, h[o + 2] = C, h[o + 3] = _;
  }, r.prototype._singleTransform4 = function(o, u, d) {
    const h = this._out, m = this._data, f = this._inv ? -1 : 1, k = d * 2, x = d * 3, v = m[u], g = m[u + 1], j = m[u + d], C = m[u + d + 1], _ = m[u + k], w = m[u + k + 1], E = m[u + x], D = m[u + x + 1], A = v + _, V = g + w, B = v - _, z = g - w, Y = j + E, O = C + D, P = f * (j - E), K = f * (C - D), G = A + Y, me = V + O, Te = B + K, Z = z - P, re = A - Y, U = V - O, de = B - K, ce = z + P;
    h[o] = G, h[o + 1] = me, h[o + 2] = Te, h[o + 3] = Z, h[o + 4] = re, h[o + 5] = U, h[o + 6] = de, h[o + 7] = ce;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, d = this._width, h = 1 << d, m = u / h << 1, f, k, x = this._bitrev;
    if (m === 4)
      for (f = 0, k = 0; f < u; f += m, k++) {
        const xe = x[k];
        this._singleRealTransform2(f, xe >>> 1, h >>> 1);
      }
    else
      for (f = 0, k = 0; f < u; f += m, k++) {
        const xe = x[k];
        this._singleRealTransform4(f, xe >>> 1, h >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      m = u / h << 1;
      var j = m >>> 1, C = j >>> 1, _ = C >>> 1;
      for (f = 0; f < u; f += m)
        for (var w = 0, E = 0; w <= _; w += 2, E += h) {
          var D = f + w, A = D + C, V = A + C, B = V + C, z = o[D], Y = o[D + 1], O = o[A], P = o[A + 1], K = o[V], G = o[V + 1], me = o[B], Te = o[B + 1], Z = z, re = Y, U = g[E], de = v * g[E + 1], ce = O * U - P * de, Q = O * de + P * U, le = g[2 * E], X = v * g[2 * E + 1], T = K * le - G * X, S = K * X + G * le, ee = g[3 * E], ve = v * g[3 * E + 1], _e = me * ee - Te * ve, H = me * ve + Te * ee, ie = Z + T, be = re + S, De = Z - T, ne = re - S, ae = ce + _e, oe = Q + H, Se = v * (ce - _e), Ae = v * (Q - H), ye = ie + ae, ge = be + oe, we = De + Ae, $e = ne - Se;
          if (o[D] = ye, o[D + 1] = ge, o[A] = we, o[A + 1] = $e, w === 0) {
            var Pe = ie - ae, Be = be - oe;
            o[V] = Pe, o[V + 1] = Be;
            continue;
          }
          if (w !== _) {
            var We = De, Fe = -ne, Je = ie, st = -be, Ot = -v * Ae, at = -v * Se, Ve = -v * oe, it = -v * ae, _t = We + Ot, I = Fe + at, he = Je + it, se = st - Ve, ue = f + C - w, fe = f + j - w;
            o[ue] = _t, o[ue + 1] = I, o[fe] = he, o[fe + 1] = se;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, d) {
    const h = this._out, m = this._data, f = m[u], k = m[u + d], x = f + k, v = f - k;
    h[o] = x, h[o + 1] = 0, h[o + 2] = v, h[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, d) {
    const h = this._out, m = this._data, f = this._inv ? -1 : 1, k = d * 2, x = d * 3, v = m[u], g = m[u + d], j = m[u + k], C = m[u + x], _ = v + j, w = v - j, E = g + C, D = f * (g - C), A = _ + E, V = w, B = -D, z = _ - E, Y = w, O = D;
    h[o] = A, h[o + 1] = 0, h[o + 2] = V, h[o + 3] = B, h[o + 4] = z, h[o + 5] = 0, h[o + 6] = Y, h[o + 7] = O;
  }, _l;
}
var Dv = Fv();
const Bv = /* @__PURE__ */ gp(Dv);
class es {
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
    return new es(
      i,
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
  static forFloat64Array(i) {
    return new es(
      i,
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
  static forNumberArray(i) {
    return new es(i, (o) => Array(o));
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
  constructor(i, o) {
    if (i < 1)
      throw new Error("Input length must be at least one");
    this._inputLength = i, this._fft = new Bv(Kv(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
  autocorrelate(i, o = this._bufferSupplier(i.length)) {
    if (i.length !== this._inputLength)
      throw new Error(
        `Input must have length ${this._inputLength} but had length ${i.length}`
      );
    for (let d = 0; d < i.length; d++)
      this._paddedInputBuffer[d] = i[d];
    for (let d = i.length; d < this._paddedInputBuffer.length; d++)
      this._paddedInputBuffer[d] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const u = this._transformBuffer;
    for (let d = 0; d < u.length; d += 2)
      u[d] = u[d] * u[d] + u[d + 1] * u[d + 1], u[d + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let d = 0; d < i.length; d++)
      o[d] = this._inverseBuffer[2 * d];
    return o;
  }
}
function zv(r) {
  const i = [];
  let o = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < r.length - 1; h++)
    r[h - 1] <= 0 && r[h] > 0 ? (o = !0, d = h, u = r[h]) : r[h - 1] > 0 && r[h] <= 0 ? (o = !1, d !== -1 && i.push(d)) : o && r[h] > u && (u = r[h], d = h);
  return i;
}
function Vv(r, i) {
  const [o, u, d] = [r - 1, r, r + 1], [h, m, f] = [i[o], i[u], i[d]], k = h / 2 - m + f / 2, x = -(h / 2) * (u + d) + m * (o + d) - f / 2 * (o + u), v = h * u * d / 2 - m * o * d + f * o * u / 2, g = -x / (2 * k), j = k * g * g + x * g + v;
  return [g, j];
}
class ts {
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
    return new ts(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new ts(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new ts(i, (o) => Array(o));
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
  constructor(i, o) {
    this._autocorrelator = new es(i, o), this._nsdfBuffer = o(i);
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
  findPitch(i, o) {
    if (this._belowMinimumVolume(i)) return [0, 0];
    this._nsdf(i);
    const u = zv(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [m, f] = Vv(
      // @ts-expect-error resultIndex is guaranteed to be defined
      h,
      this._nsdfBuffer
    );
    return [o / m, Math.min(f, 1)];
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
    let o = 0;
    for (let u = 0; u < i.length; u++)
      o += i[u] ** 2;
    return Math.sqrt(o / i.length) < this._minVolumeAbsolute;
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
    let o = 2 * this._nsdfBuffer[0], u;
    for (u = 0; u < this._nsdfBuffer.length && o > 0; u++)
      this._nsdfBuffer[u] = 2 * this._nsdfBuffer[u] / o, o -= i[u] ** 2 + i[i.length - u - 1] ** 2;
    for (; u < this._nsdfBuffer.length; u++)
      this._nsdfBuffer[u] = 0;
  }
}
function Kv(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function Uv(r) {
  const i = r * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const Hv = 0.05, Gv = 1.5;
class Wv {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, d = Uv(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let m = 0; m < (this.splitter ? h : 1); m++) {
      const f = u.createAnalyser();
      f.fftSize = d, f.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(f, m) : i.source.connect(f), this.analysers.push(f), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * Hv))), this.detector = ts.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Qv();
  onset = new Yv();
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
      minClarity: o = 0.9,
      minRms: u = 0.01,
      stabilityMs: d = 240,
      centsTolerance: h = 35,
      minFreq: m = 70,
      maxFreq: f = 1450,
      onFrame: k,
      onStableNote: x
    } = this.opts, v = this.analysers.map((O, P) => (O.getFloatTimeDomainData(this.buffers[P]), ch(this.buffers[P], this.buffers[P].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * Gv && (this.channel = g);
    const j = this.buffers[this.channel], C = v[this.channel], _ = Jv(j, j.length - this.shortLength), w = { rms: C, peak: _, channel: this.channel, levels: v }, E = C < u, D = this.onset.feed(C, i, u);
    if (E && ch(j, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), k?.({ ...w, status: "silent" });
      return;
    }
    const [A, V] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(A) || V < o) {
      this.gate.feed(null, i, d, E, D), k?.({ ...w, status: E ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if (A < m || A > f) {
      this.gate.feed(null, i, d, E, D), k?.({ ...w, status: "out-of-range", frequency: A, clarity: V });
      return;
    }
    const { midi: B, cents: z } = Ap(A);
    if (Math.abs(z) > h) {
      this.gate.feed(null, i, d, E, D), k?.({ ...w, status: "off-pitch", frequency: A, clarity: V, midi: B, cents: z });
      return;
    }
    k?.({ ...w, status: "pitch", frequency: A, clarity: V, midi: B, cents: z });
    const Y = this.gate.feed(B, i, d, E, D);
    Y !== null && x?.({ midi: B, frequency: A, cents: z, clarity: V, timestamp: i, heldMs: Y.heldMs });
  }
}
class Qv {
  constructor(i = 120, o = 80) {
    this.releaseMs = i, this.gapMs = o;
  }
  releaseMs;
  gapMs;
  armed = !1;
  quietSince = null;
  current = null;
  reset() {
    this.armed = !1, this.quietSince = null, this.current = null;
  }
  feed(i, o, u, d, h) {
    if (d ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, h && (this.armed = !0, this.current = null)), i === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: o, seen: o }), this.current.seen = o;
    const m = o - this.current.since;
    return m < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: m });
  }
}
class Yv {
  constructor(i = 2, o = 300, u = 150) {
    this.ratio = i, this.windowMs = o, this.refractoryMs = u;
  }
  ratio;
  windowMs;
  refractoryMs;
  history = [];
  lastOnset = -1 / 0;
  reset() {
    this.history = [], this.lastOnset = -1 / 0;
  }
  feed(i, o, u) {
    if (o - this.lastOnset < this.refractoryMs)
      return this.history = [{ time: o, rms: i }], !1;
    for (; this.history.length && o - this.history[0].time > this.windowMs; ) this.history.shift();
    const d = this.history.length ? Math.min(...this.history.map((h) => h.rms)) : i;
    return this.history.push({ time: o, rms: i }), i < u * 1.5 || i < d * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: i }], !0);
  }
}
function ch(r, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let d = o; d < r.length; d++) u += r[d] * r[d];
  return Math.sqrt(u / Math.max(1, r.length - o));
}
function Jv(r, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const d = Math.abs(r[u]);
    d > o && (o = d);
  }
  return o;
}
const hr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let sr;
function hf() {
  return (!sr || sr.state === "closed") && (sr = new AudioContext()), sr;
}
function Xv() {
  const r = sr;
  sr = void 0, r?.close().catch(() => {
  });
}
const ff = (r) => r instanceof Error ? r.name : "";
function Zv(r) {
  const i = ff(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class qv {
  constructor(i = (o) => $v(o, hf)) {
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
  async start(i, o, u) {
    this.stop();
    const d = this.generation;
    let h, m = !1;
    try {
      h = await this.opener(i || void 0);
    } catch (f) {
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(ff(f))) throw f;
      h = await this.opener(void 0), m = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new Wv(h, { ...o });
      const f = () => {
        this.mic === h && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((x) => x.addEventListener("ended", f, { once: !0, signal: k.signal })), h.context.addEventListener?.("statechange", () => {
        h.context.state !== "running" && f();
      }, { signal: k.signal }), this.loop.start(), { label: h.label, deviceId: h.deviceId, channels: h.channelCount, sampleRate: h.context.sampleRate, fallback: m };
    } catch (f) {
      throw this.stop(), f;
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
function mf(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const dh = (r) => Math.max(0, Math.min(1, (hr(r) + 60) / 60));
function ek(r) {
  const i = [...r].sort((u, d) => u - d), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function Al(r) {
  const i = () => r.state === "running";
  if (i()) return;
  let o;
  try {
    await Promise.race([
      r.resume(),
      new Promise((u, d) => {
        o = setTimeout(() => d(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function Da(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class hs {
  constructor(i = hf) {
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
  async play(i, o) {
    this.stop();
    const u = this.token, d = this.provide();
    if (await Al(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const m = Array.from({ length: 12 }, (x, v) => 1 / (v + 1) ** 1.3), f = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    return i.forEach((x, v) => {
      const g = d.createOscillator(), j = d.createGain(), C = d.currentTime + 0.05 + v * 0.8;
      f ? g.setPeriodicWave(f) : g.type = "triangle", g.frequency.value = Cl(x), j.gain.setValueAtTime(0, C), j.gain.linearRampToValueAtTime(0.22, C + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, C + 0.7), g.connect(j), j.connect(h), g.start(C), g.stop(C + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((x) => {
      this.settle = x, this.timer = setTimeout(() => x(!0), i.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], h.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, o, u, d) {
    if (this.stop(), !i.length) return !1;
    const h = this.token, m = this.provide();
    if (await Al(m), h !== this.token) return !1;
    const f = 60 / Math.max(40, Math.min(140, o)), k = m.createGain();
    k.connect(m.destination), this.master = k;
    const x = Array.from({ length: 12 }, (_, w) => 1 / (w + 1) ** 1.3), v = m.createPeriodicWave?.(
      new Float32Array([0, ...x.map(() => 0)]),
      new Float32Array([0, ...x])
    ), g = m.currentTime + 0.05;
    let j = 0;
    return i.forEach((_, w) => {
      if (!Number.isFinite(_.beat) || _.beat < 0 || !Number.isFinite(_.duration) || _.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const E = g + _.beat * f, D = _.duration * f, A = E + Math.max(0.08, D * 0.94), V = m.createOscillator(), B = m.createGain();
      v ? V.setPeriodicWave(v) : V.type = "triangle", V.frequency.value = Cl(_.midi), B.gain.setValueAtTime(0, E), B.gain.linearRampToValueAtTime(0.22, E + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, A - 0.01), V.connect(B), B.connect(k), V.start(E), V.stop(A), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(w);
      }, 50 + _.beat * f * 1e3));
      const z = i[w + 1]?.beat ?? 1 / 0;
      d && z > _.beat + _.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
      }, 50 + _.beat * f * 1e3 + D * 1e3)), j = Math.max(j, _.beat + _.duration);
    }), !await new Promise((_) => {
      this.settle = _, this.timer = setTimeout(() => _(!0), 50 + j * f * 1e3 + 150);
    }) || h !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], k.disconnect(), this.master = void 0, !0);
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
  async loop(i, o, u = 75) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, h = this.provide();
    if (await Al(h), d !== this.token) return !1;
    const m = h.createGain();
    m.connect(h.destination), this.master = m;
    const f = Array.from({ length: 12 }, (w, E) => 1 / (E + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    let x = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (w) => {
      d === this.token && Number.isFinite(w) && (x = 60 / Math.max(40, Math.min(140, w)));
    };
    const v = 1.6;
    let g = h.currentTime + 0.05, j = 0;
    const C = [], _ = () => {
      if (d === this.token) {
        if (g < h.currentTime - 0.02) {
          const w = Math.ceil((h.currentTime - g) / x);
          g += w * x, j = (j + w) % i.length, C.length = 0;
        }
        for (; g < h.currentTime + v; ) {
          const w = i[j], E = j, D = g, A = h.createOscillator(), V = h.createGain();
          k ? A.setPeriodicWave(k) : A.type = "triangle", A.frequency.value = Cl(w), V.gain.setValueAtTime(0, D), V.gain.linearRampToValueAtTime(0.22, D + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, D + x * 0.975), A.connect(V), V.connect(m), A.start(D), A.stop(D + x * 0.985), C.push({ at: D, index: E }), g += x, j = (j + 1) % i.length;
        }
        for (; C.length && C[0].at <= h.currentTime + 0.01; ) {
          const w = C.shift();
          o?.(w.index);
        }
      }
    };
    return _(), this.loopTick = setInterval(_, 25), new Promise((w) => {
      this.settle = w;
    });
  }
}
function hi(r, i) {
  let o = 0;
  const u = i.map(([d, h, m]) => {
    const k = { position: d === null || h === null ? null : Ge(d, h), beat: o, duration: m };
    return o += m, k;
  });
  return { label: r, events: u, beats: o };
}
function Pl(r, ...i) {
  let o = 0;
  const u = i.flatMap((d) => {
    const h = d.events.map((m) => ({ ...m, beat: m.beat + o }));
    return o += d.beats, h;
  });
  return { label: r, events: u, beats: o };
}
const hh = hi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), fh = hi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), tk = hi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), mh = hi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), ph = hi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), nk = hi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), vh = hi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), kh = hi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), ik = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [hh, fh],
    whole: Pl("Melodia · A + B + C", hh, fh, tk),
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
    fragments: [mh, ph],
    whole: Pl("Ukko Nooa · A + B", mh, ph),
    bonus: nk,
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
    fragments: [vh, kh],
    whole: Pl("Siirtymämelodia · A + B", vh, kh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function rk(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const yh = ["e", "B", "G", "D", "A", "E"];
function du({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const d = ik[r], [h, m] = b.useState(i === "fingering" ? "a" : "whole"), [f, k] = b.useState(d.tempo), [x, v] = b.useState(!1), [g, j] = b.useState(!1), [C, _] = b.useState(i !== "memory"), [w, E] = b.useState(!1), [D, A] = b.useState(null), [V, B] = b.useState(""), z = b.useRef(new hs()), Y = b.useRef(0);
  function O() {
    Y.current++, z.current.stop(), E(!1), A(null);
  }
  b.useEffect(() => {
    u && (u.current = O);
    const S = () => {
      document.hidden && O();
    };
    return document.addEventListener("visibilitychange", S), () => {
      document.removeEventListener("visibilitychange", S), Y.current++, z.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const P = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], K = P.find((S) => S.id === h) ?? P[0], G = K.clip, me = rk(G), Te = D === null ? null : me[D]?.beat ?? null, Z = Te === null ? null : G.events.find((S) => S.beat === Te)?.position ?? null, re = b.useRef(null);
  Jh(re, ".melody-playing", w && Te !== null ? String(Te) : "", { enabled: x && g, playback: w });
  const U = G.beats / 4, de = [...new Map(G.events.filter((S) => S.position).map((S) => [qe(S.position), S.position])).values()], ce = de.map((S) => S.fret), Q = de.filter((S) => C || Z?.string === S.string && Z.fret === S.fret).map((S) => ({
    ...S,
    label: ze(S.midi),
    kind: Z?.string === S.string && Z.fret === S.fret ? "playing" : Ye(S.midi) === d.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(de.map((S) => S.string))],
    min: Math.min(...ce),
    max: Math.max(...ce),
    fixed: "box"
  };
  async function X() {
    if (w) {
      O();
      return;
    }
    o?.();
    const S = ++Y.current;
    z.current.stop(), E(!0), A(null), B("");
    try {
      await z.current.playTimed(me, f, (ee) => {
        S === Y.current && A(ee);
      }, () => {
        S === Y.current && A(null);
      });
    } catch (ee) {
      S === Y.current && B(Da(ee));
    } finally {
      S === Y.current && (E(!1), A(null));
    }
  }
  function T(S) {
    O(), B(""), m(S);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (S) => {
    const ee = S.currentTarget.open;
    v(ee), ee || O();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${d.title}` : `Valinnainen melodiaharjoitus · ${d.title}` }),
    x && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: i === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: d.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        d.qualifier,
        " · 4/4 · ",
        U.toString().replace(".", ","),
        " tahtia ",
        i === "memory" ? "yhdistetyssä melodiassa" : "valitussa osassa"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-instruction", children: i === "fingering" ? "Kokeile osia A ja B erikseen. Kuuntele ja seuraa keltaisella korostettua säveltä otelaudalla." : "Yhdistä aiemmin harjoitellut osat ja soita koko melodia alusta loppuun muistista. Sävelvihjeet ja tabulatuuri ovat aluksi piilossa. Kuunnellessa soiva sävel korostuu otelaudalla. Siirry tämän jälkeen improvisoimaan." }),
      i === "fingering" && d.bonus && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
        "Oma B → C -lisä on ",
        /* @__PURE__ */ a.jsx("strong", { children: "erillinen harjoitus" }),
        ", ei osa ",
        d.title,
        " -sävelmää."
      ] }),
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: P.map((S) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": K.id === S.id,
          onClick: () => T(S.id),
          children: S.name
        },
        S.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          X();
        }, children: w ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: f, onChange: (S) => {
            O(), k(Number(S.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((S, ee) => S - ee).filter((S, ee, ve) => ve.indexOf(S) === ee).map((S) => /* @__PURE__ */ a.jsxs("option", { value: S, children: [
            S,
            " BPM"
          ] }, S)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => j((S) => !S), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      V && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: V }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && D !== null ? `Nyt soi ${ze(me[D].midi)} · ${yh[Z.string]}-kieli, ${Z.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(di, { area: le, marks: Q, disabled: !0, follow: "playing", playback: w, caption: `${d.title}, ${K.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": C,
              onClick: () => _((S) => !S),
              children: C ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: re, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            G.events.map((S, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: S.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: S.beat % 4 === 0 ? `T${Math.floor(S.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: S.duration === 1 ? "♩" : `${S.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: yh.map((S, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: S }),
            G.events.map((ve, _e) => {
              const H = ve.position?.string === ee, ie = H && Te === ve.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ve.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${H && Ye(ve.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${S}-kieli, ${ve.position.fret}. nauha, ${ze(ve.position.midi)}` : void 0,
                  children: H ? ve.position.fret : "—"
                },
                _e
              );
            })
          ] }, ee)) })
        ] }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: d.note }),
      d.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: d.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const Xl = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), pf = [...new Map(Xl.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const d = Ge(o, u);
  return [qe(d), d];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), Ra = [5, 4, 3, 2, 1, 0].flatMap((r) => pf.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), Zl = [
  ...Ra,
  ...Ra.slice(1, -1).reverse()
], sk = [...Zl, Ra[0]], gh = new Set(
  Xl[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = Ge(i, o);
    return qe(u);
  })).filter((r) => Xl[1].positions[0].strings.flatMap((i, o) => i.map((u) => qe(Ge(o, u)))).includes(r))
), ak = [
  Ge(5, 5),
  Ge(5, 8),
  Ge(5, 10),
  Ge(4, 7),
  Ge(4, 10),
  Ge(3, 7),
  Ge(3, 10),
  Ge(3, 7),
  Ge(4, 10),
  Ge(4, 7),
  Ge(5, 10),
  Ge(5, 8),
  Ge(5, 5)
], vf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", kf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Ll = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], xh = (r) => Ye(r) === 9;
function jh() {
  try {
    const r = Number(localStorage.getItem(vf));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function ok() {
  try {
    const r = Number(localStorage.getItem(kf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function lk({ onBack: r, onPosition: i }) {
  const [o, u] = b.useState(jh), [d, h] = b.useState(jh), [m, f] = b.useState(!1), [k, x] = b.useState("roots"), [v, g] = b.useState(ok), [j, C] = b.useState(null), [_, w] = b.useState(null), [E, D] = b.useState(""), A = b.useRef(new hs()), V = b.useRef(0), B = b.useRef(null), z = _ === null ? null : Zl[_];
  function Y() {
    B.current?.(), V.current++, A.current.stop(), C(null), w(null);
  }
  b.useEffect(() => {
    const Z = () => {
      document.hidden && (V.current++, A.current.stop(), C(null), w(null));
    };
    return document.addEventListener("visibilitychange", Z), () => {
      document.removeEventListener("visibilitychange", Z), V.current++, A.current.stop();
    };
  }, []);
  async function O(Z) {
    B.current?.();
    const re = ++V.current;
    A.current.stop(), w(null), D(""), C(Z);
    try {
      Z === "transition" ? await A.current.play(ak.map((U) => U.midi)) : Z === "once" ? await A.current.play(sk.map((U) => U.midi)) : await A.current.loop(Zl.map((U) => U.midi), (U) => {
        re === V.current && w(U);
      }, v);
    } catch (U) {
      re === V.current && D(Da(U));
    } finally {
      re === V.current && (C(null), w(null));
    }
  }
  function P(Z) {
    const re = Math.max(40, Math.min(140, Z));
    g(re), A.current.setLoopTempo(re);
    try {
      localStorage.setItem(kf, String(re));
    } catch {
    }
  }
  function K(Z) {
    Z > o || (Y(), h(Z), f(!1), x("roots"));
  }
  function G() {
    Y();
    const Z = Math.min(4, d + 1);
    if (h(Z), f(!1), x("roots"), Z > o) {
      u(Z);
      try {
        localStorage.setItem(vf, String(Z));
      } catch {
      }
    }
  }
  const me = (Z, re) => d < 2 || d === 2 && m && gh.has(re) || d === 3 && (k === "all" || k === "roots" && xh(Z)), Te = pf.filter((Z) => me(Z.midi, qe(Z))).map((Z) => ({
    ...Z,
    label: d < 2 || d === 2 && m || d === 3 && k === "all" ? ze(Z.midi) : "A",
    kind: d < 2 && z?.string === Z.string && z?.fret === Z.fret ? "playing" : xh(Z.midi) ? "answer" : gh.has(qe(Z)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Y(), r();
    }, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT · VAIHE 3" }),
    /* @__PURE__ */ a.jsx("h2", { id: "scale-path-title", children: "A-mollipentatoninen · positioiden 1 ja 2 yhdistäminen" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Opettele liikkumaan kahden tutun boksin välillä, älä vain muistamaan kahta erillistä kuviota." }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: "A · C · D · E · G" }),
      " · Nauhat 5–10 · 6 kieltä"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        Y(), i(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        Y(), i(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => K(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Ll.map((Z, re) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: re === d ? "journey-step current" : "journey-step",
        "aria-current": re === d ? "step" : void 0,
        disabled: re > o,
        onClick: () => K(re),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: re > o ? "🔒" : re < o ? "✓" : re + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: Z.title })
        ]
      },
      Z.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Ll[d].title }),
        /* @__PURE__ */ a.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Ll[d].detail }),
      d < 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        d === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Kummassakin positiossa on 12 sävelpaikkaa, mutta yhteisiä paikkoja on kuusi. Niinpä näet yhteensä 18 erillistä paikkaa, et 24:ää. Koko asteikon mallisoitto käy nämä kaikki läpi kuudella kielellä ylös ja alas." }),
          /* @__PURE__ */ a.jsxs("p", { children: [
            /* @__PURE__ */ a.jsx("strong", { children: "Violetit reunustetut sävelet" }),
            " kuuluvat molempiin bokseihin. Vihreät A:t ovat pohjasäveliä. D-kielen 7. nauha on sekä yhteinen sävel että A-pohjasävel. Koko yhdistetyllä otelaudalla on neljä A-pohjasävelpaikkaa."
          ] })
        ] }),
        d === 1 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("p", { children: [
            "Soita ensin koko yhdistetty asteikko paksulta E-kieleltä ohuelle e-kielelle. Jokaisella kielellä on kolme eri nauhapaikkaa, yhteensä ",
            /* @__PURE__ */ a.jsxs("strong", { children: [
              Ra.length,
              " paikkaa"
            ] }),
            ". Palaa samaa reittiä alas. Yhteiset sävelet muodostavat kohdat, joista pääset positiosta toiseen."
          ] }),
          /* @__PURE__ */ a.jsxs("p", { children: [
            "Erillisessä lyhyessä siirtymäfraasissa harjoittelet paksulla E-kielellä ",
            /* @__PURE__ */ a.jsx("strong", { children: "5 (A) → 8 (C) → 10 (D)" }),
            " sekä sen jälkeen A- ja D-kieliä. Se on vain käsiaseman vaihdon harjoitus, ei koko asteikko. Vaihda käsiasemaa rauhallisesti, älä venytä sormia väkisin."
          ] }),
          /* @__PURE__ */ a.jsx("p", { children: "Osa sävelkorkeuksista toistuu eri kielillä. Se on tarkoituksellista: harjoittelet myös niiden paikkojen löytämistä otelaudalta." })
        ] }),
        d === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita koko yhdistetty 18 paikan asteikko kuudella kielellä ylös ja alas muistista. Sävelet eivät näy oletuksena. Voit pyytää näkyviin vain molempien boksien kuusi yhteistä sävelpaikkaa. Palaa edelliseen vaiheeseen, jos tarvitset koko kuvion." }),
        d === 3 && /* @__PURE__ */ a.jsx("p", { children: "Kuuntele ensin koko yhdistetty asteikko tai lyhyt siirtymäfraasi. Soita Am-taustan päälle sitten kahden tahdin fraasi 1. positiosta ja vastaa siihen 2. positiosta. Käytä samoja yhteisiä säveliä siirtymäkohtina. Kokeile lopettaa A-säveleen ja pidä fraasien välissä taukoja." }),
        d === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Siirtymäharjoituksen tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => P(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => P(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        d < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "whole",
              onClick: () => j === "whole" ? Y() : void O("whole"),
              children: j === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "once",
              onClick: () => j === "once" ? Y() : void O("once"),
              children: j === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "transition",
              onClick: () => j === "transition" ? Y() : void O("transition"),
              children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        d === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": m, onClick: () => f((Z) => !Z), children: m ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => K(1), children: "← Palaa sormitukseen" })
        ] }),
        d === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((Z) => /* @__PURE__ */ a.jsxs("label", { children: [
              /* @__PURE__ */ a.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: Z.value,
                  checked: k === Z.value,
                  onChange: () => x(Z.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: Z.name })
            ] }, Z.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "once" ? Y() : void O("once"), children: j === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "transition" ? Y() : void O("transition"), children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: j === "whole" ? z && d < 2 ? `Nyt soi ${ze(z.midi, !1, !0)} · ${tn[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : j === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : j === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        E && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: E }),
        /* @__PURE__ */ a.jsx(
          di,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: j,
            marks: Te,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          d === 2 ? m ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
          du,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: Y,
            stopHandleRef: B
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ a.jsx(df, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: d === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : d === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : d === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: G, children: d === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Hallussa: kaksi positiota" }),
        /* @__PURE__ */ a.jsx("p", { children: "Olet harjoitellut kahden boksin yhdistämistä. Kolmas positio on nyt käytettävissä. Voit myös palata muistiharjoitukseen ja kerrata kumpaa tahansa aikaisempaa positiota." }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => K(2), children: "Kertaa muistiharjoitus" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => i(1), children: "Kertaa positio 1" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => i(2), children: "Kertaa positio 2" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => i(3), children: "Siirry positioon 3 →" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsx("p", { children: o === 4 ? "Positio 3 käytettävissä" : "🔒 Positio 3" }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 3 avautuu, kun kirjaat yhdistämisharjoituksen suoritetuksi. Kahden position kertaus säilyy käytettävissä." })
    ] })
  ] });
}
const ns = "musiikin-kartta:skaalapolku:v1", Ma = "musiikin-kartta:skaalapolku:position-2:v1", Rl = "musiikin-kartta:skaalapolku:position-3:v1", ba = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Oa = "musiikin-kartta:skaalapolku:active-position:v1", yf = "musiikin-kartta:skaalapolku:tempo:v1", lr = 75, ql = 40, eu = 140;
function uk() {
  try {
    const r = localStorage.getItem(yf);
    if (r === null) return lr;
    const i = Number(r);
    return Number.isInteger(i) && i >= ql && i <= eu && i % 5 === 0 ? i : lr;
  } catch {
    return lr;
  }
}
const Ol = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Sh = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Cn(r = ns) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function $l() {
  try {
    const r = localStorage.getItem(Oa);
    return r === "3" && Cn(ba) === 4 ? 3 : Cn(ns) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function ck() {
  try {
    return Cn(Ma) === 4 && localStorage.getItem(Oa) === "bridge";
  } catch {
    return !1;
  }
}
function dk({ onBack: r }) {
  const [i, o] = b.useState($l), [u, d] = b.useState(ck), [h, m] = b.useState(() => ({
    1: Cn(ns),
    2: Cn(Ma),
    3: Cn(Rl)
  })), [f, k] = b.useState(() => Cn($l() === 3 ? Rl : $l() === 2 ? Ma : ns)), x = h[i], [v, g] = b.useState(!1), [j, C] = b.useState("roots"), [_, w] = b.useState(uk), [E, D] = b.useState(null), [A, V] = b.useState(null), [B, z] = b.useState(""), Y = b.useRef(new hs()), O = b.useRef(0), P = b.useRef(null);
  function K(H) {
    const ie = Math.max(ql, Math.min(eu, H));
    w(ie), Y.current.setLoopTempo(ie);
    try {
      localStorage.setItem(yf, String(ie));
    } catch {
    }
  }
  function G() {
    P.current?.(), O.current++, Y.current.stop(), D(null), V(null);
  }
  b.useEffect(() => {
    const H = () => {
      document.hidden && (O.current++, Y.current.stop(), D(null), V(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), O.current++, Y.current.stop();
    };
  }, []);
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((be) => Ge(ie, be))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), Z = [...Te, ...Te.slice(1, -1).reverse()], re = A === null ? null : Z[A], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Ye(H) === 9, le = (H) => f < 2 ? !0 : f === 2 ? v && Q(H) : j === "scale" || j === "roots" && Q(H), X = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: f < 2 || f === 3 && j === "scale" ? ze(H.midi) : "A",
    kind: f < 2 && re?.string === H.string && re.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function T(H) {
    P.current?.();
    const ie = ++O.current;
    Y.current.stop(), V(null), z(""), D(H);
    try {
      H === "phrase" ? await Y.current.play(U) : await Y.current.loop(Z.map((be) => be.midi), (be) => {
        ie === O.current && V(be);
      }, f === 2 ? _ : lr);
    } catch (be) {
      ie === O.current && z(Da(be));
    } finally {
      ie === O.current && (D(null), V(null));
    }
  }
  function S() {
    G();
    const H = Math.min(4, f + 1);
    if (k(H), g(!1), C("roots"), H > x) {
      m((be) => ({ ...be, [i]: H }));
      const ie = i === 1 ? ns : i === 2 ? Ma : Rl;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > x || (G(), k(H), g(!1), C("roots"));
  }
  function ve(H) {
    if (!(H === 2 && h[1] < 4) && !(H === 3 && Cn(ba) < 4)) {
      G(), d(!1), o(H), k(h[H]), g(!1), C("roots"), z("");
      try {
        localStorage.setItem(Oa, String(H));
      } catch {
      }
    }
  }
  function _e() {
    if (!(h[2] < 4)) {
      G(), d(!0), g(!1), z("");
      try {
        localStorage.setItem(Oa, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(lk, { onBack: r, onPosition: ve }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      G(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · VAIHE ",
      i
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "scale-path-title", children: [
      "A-mollipentatoninen · positio ",
      i
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-8.html#pentatoniikka", children: "Lue tämän harjoituksen teoria: Pentatoniikka →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Yksi asteikko, yksi positio. Kuuntele, opettele, soita muistista ja kokeile sitten omia melodioita." }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: "A · C · D · E · G" }),
      " · Nauhat ",
      de,
      "–",
      ce,
      " · 6 kieltä"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava positio", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === 1, onClick: () => ve(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 2,
          disabled: h[1] < 4,
          onClick: () => ve(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          disabled: h[2] < 4,
          onClick: _e,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 3,
          disabled: Cn(ba) < 4,
          onClick: () => ve(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Ol.map((H, ie) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ie === f ? "journey-step current" : "journey-step",
        "aria-current": ie === f ? "step" : void 0,
        disabled: ie > x,
        onClick: () => ee(ie),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ie > x ? "🔒" : ie < x ? "✓" : ie + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: ie === 4 ? `Positio ${i} harjoiteltu` : H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: f === 4 ? `Positio ${i} harjoiteltu` : Ol[f].title }),
        /* @__PURE__ */ a.jsx("span", { children: f === 4 ? "Valmis" : `Harjoitus ${f + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Ol[f].detail }),
      f < 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        f === 0 && /* @__PURE__ */ a.jsxs("p", { children: [
          "Toista asteikkoa jatkuvasti ja seuraa, miten juuri soiva sävel korostuu otelaudalla. Asteikko jatkuu tauotta ylös ja alas, kunnes pysäytät sen. ",
          i === 1 ? "Tässä vaiheessa keskitytään vain asteikon säveliin." : "Kuuntele myös lyhyt mallifraasi.",
          " Ääni on syntetisoitu."
        ] }),
        f === 0 && i === 2 && /* @__PURE__ */ a.jsx("p", { children: "Positio 2 alkaa paksun E-kielen C-sävelestä (8. nauha), ei A:sta. A-pohjasävelet löytyvät D-kielen 7. ja B-kielen 10. nauhalta. Huomaa, miten kuvio jatkuu position 1 yläreunasta." }),
        f === 0 && i === 3 && /* @__PURE__ */ a.jsx("p", { children: "Positio 3 alkaa paksun E-kielen D-sävelestä 10. nauhalta ja jatkuu nauhoille 9–13. B-kielen 10. ja A-kielen 12. nauha ovat A-pohjasäveliä. Position 2 ylimmät sävelet ovat tämän position alempia säveliä, joten voit liikkua tutun yhteisen sävelen kautta ilman sävellajin vaihtumista." }),
        f === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita paksulta E-kieleltä alkaen jokaisen kielen alempi ja ylempi sävel, kunnes saavut ohuelle E-kielelle. Palaa samaa reittiä alas. Jatkuva mallisoitto etenee tasaisessa sykkeessä, ja otelauta näyttää juuri soivan sävelen. Soita mukana ja pysäytä toisto tarvittaessa." }),
        f === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita positio ylös ja alas ulkomuistista. Otelauta on aluksi ilman merkintöjä. Säädä mallisoiton tempo itsellesi sopivaksi. Jos tarvitset apua, näytä vain A-pohjasävelet. Jos koko kuvio unohtui, palaa edelliseen opetukseen." }),
        f === 3 && /* @__PURE__ */ a.jsxs("p", { children: [
          i === 1 ? "Käytä aiemmin muistista soitettua melodiaa omien fraasien lähtökohtana. " : "Kuuntele mallifraasi. ",
          "Käynnistä sitten Am-tausta ilman sähkökitaraa ja soita aluksi vain 2–3 eri säveltä. Halutessasi voit kytkeä mallikitaran mukaan kesken toiston. Kokeile taukoja, toistoa ja pitkää lopetussäveltä A."
        ] }),
        f === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Asteikon toiston tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Hidasta tempoa 5 BPM",
              disabled: _ <= ql,
              onClick: () => K(_ - 5),
              children: "− 5"
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-live": "polite", "aria-label": "Nykyinen tempo", children: [
            _,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Nopeuta tempoa 5 BPM",
              disabled: _ >= eu,
              onClick: () => K(_ + 5),
              children: "+ 5"
            }
          ),
          _ !== lr && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => K(lr),
              children: "Palauta 75 BPM"
            }
          ),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit säätää myös toiston aikana." })
        ] }),
        f !== 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": E === "loop",
              onClick: () => E === "loop" ? G() : void T("loop"),
              children: E === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => E === "phrase" ? G() : void T("phrase"), children: E === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        f !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: E === "loop" ? re && f < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(re.midi, !1, !0)} · ${tn[re.string]}-kieli, nauha ${re.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: B }),
        f >= 1 && f <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          f === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          f === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Sh.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: j === H.value,
                    onChange: () => C(H.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(di, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: X, disabled: !0, follow: "playing", playback: E, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            f < 2 ? "Vihreällä merkitty A on pohjasävel." : f === 3 ? Sh.find((H) => H.value === j).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        f === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(di, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: X, disabled: !0, follow: "playing", playback: E, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (f === 1 || f === 2) && /* @__PURE__ */ a.jsx(
          du,
          {
            pieceId: "wayfaring",
            stage: f === 1 ? "fingering" : "memory",
            onBeforePlay: G,
            stopHandleRef: P
          },
          `wayfaring:${f}`
        ),
        f === 3 && /* @__PURE__ */ a.jsx(df, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: f === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : f === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : f === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: S, children: f === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => ve(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: _e, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ve(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        h[1] < 4 ? "🔒 Positio 2" : h[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        h[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Cn(ba) < 4 ? "🔒 Positio 3" : h[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const hk = ["ionian", "aeolian"], ar = {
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
      Ge(4, 3),
      Ge(4, 5),
      Ge(3, 2),
      Ge(3, 3),
      Ge(3, 5),
      Ge(2, 2),
      Ge(2, 4),
      Ge(2, 5)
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
      Ge(5, 5),
      Ge(5, 7),
      Ge(5, 8),
      Ge(4, 5),
      Ge(4, 7),
      Ge(4, 8),
      Ge(3, 5),
      Ge(3, 7)
    ],
    phrase: [45, 48, 52, 55, 57, 55, 52, 48, 45],
    accompaniment: [45, 48, 52, 48]
  }
}, gf = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", xf = "musiikin-kartta:moodipolku:active:v1", fk = (r) => {
  const i = ar[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, mk = (r) => [...fk(r), ar[r].positions[0]], wh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function _a(r) {
  try {
    const i = Number(localStorage.getItem(gf(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Eh() {
  try {
    return localStorage.getItem(xf) === "aeolian" && _a("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function pk({ onBack: r }) {
  const [i, o] = b.useState(Eh), [u, d] = b.useState(() => ({
    ionian: _a("ionian"),
    aeolian: _a("aeolian")
  })), [h, m] = b.useState(() => _a(Eh())), [f, k] = b.useState(null), [x, v] = b.useState(null), [g, j] = b.useState(!1), [C, _] = b.useState("roots"), [w, E] = b.useState(""), [D, A] = b.useState(null), [V, B] = b.useState(null), z = b.useRef(new hs()), Y = b.useRef(0), O = b.useRef(null), P = ar[i], K = mk(i), G = f === "scale" && x !== null ? K[x] : null;
  function me() {
    O.current?.(), Y.current++, z.current.stop(), k(null), v(null);
  }
  b.useEffect(() => {
    const S = () => {
      document.hidden && (Y.current++, z.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", S), () => {
      document.removeEventListener("visibilitychange", S), Y.current++, z.current.stop();
    };
  }, []);
  async function Te(S, ee, ve = !1) {
    O.current?.();
    const _e = ++Y.current;
    z.current.stop(), v(null), E(""), k(S);
    try {
      const H = ve ? await z.current.loop(ee, void 0, 75) : await z.current.play(ee, (ie) => {
        _e === Y.current && S === "scale" && v(ie);
      });
      return _e === Y.current && H;
    } catch (H) {
      return _e === Y.current && E(Da(H)), !1;
    } finally {
      _e === Y.current && (k(null), v(null));
    }
  }
  function Z(S) {
    S > u[i] || (me(), m(S), A(null), B(null), j(!1), _("roots"), E(""));
  }
  function re() {
    me();
    const S = Math.min(5, h + 1);
    if (m(S), A(null), B(null), j(!1), _("roots"), S > u[i]) {
      d((ee) => ({ ...ee, [i]: S }));
      try {
        localStorage.setItem(gf(i), String(S));
      } catch {
      }
    }
  }
  function U(S) {
    if (!(S === "aeolian" && u.ionian < 5)) {
      me(), o(S), m(u[S]), A(null), B(null), j(!1), _("roots"), E("");
      try {
        localStorage.setItem(xf, S);
      } catch {
      }
    }
  }
  async function de() {
    me(), B(null), A(null);
    const S = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", ar[S].phrase) && A(S);
  }
  const ce = (S) => Ye(S) === P.tonic, Q = P.positions.filter((S) => h < 2 ? !0 : h === 2 ? g && ce(S.midi) : h === 4 ? C === "all" || C === "roots" && ce(S.midi) : !1).map((S) => ({
    ...S,
    label: h === 2 || h === 4 && C === "roots" ? P.tonicName : ze(S.midi),
    kind: G?.string === S.string && G.fret === S.fret ? "playing" : ce(S.midi) ? "answer" : "shape"
  })), le = [...new Set(P.positions.map((S) => S.string))], X = Math.min(...P.positions.map((S) => S.fret)), T = Math.max(...P.positions.map((S) => S.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      me(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      hk.indexOf(i) + 1,
      " / 7"
    ] }),
    /* @__PURE__ */ a.jsxs("h2", { id: "mode-path-title", children: [
      P.title,
      " · ",
      P.alias
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-11.html#moodit", children: "Lue moodien teoria →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: P.explanation }),
    /* @__PURE__ */ a.jsxs("p", { className: "scale-fact", children: [
      "Sävelet: ",
      /* @__PURE__ */ a.jsx("strong", { children: P.noteNames }),
      " · Pohjasävel ",
      P.tonicName,
      " · Yksi oktaavi"
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse opeteltava moodi", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === "ionian", onClick: () => U("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": i === "aeolian",
          disabled: u.ionian < 5,
          onClick: () => U("aeolian"),
          children: [
            "2. A-aiolinen ",
            u.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ a.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      wh.map((S, ee) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: h === ee ? "journey-step current" : "journey-step",
          "aria-current": h === ee ? "step" : void 0,
          disabled: ee > u[i],
          onClick: () => Z(ee),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ee > u[i] ? "🔒" : ee < u[i] ? "✓" : ee + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: S })
          ]
        },
        S
      )),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: h === 5 ? "journey-step current" : "journey-step",
          disabled: u[i] < 5,
          "aria-current": h === 5 ? "step" : void 0,
          onClick: () => Z(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: u[i] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ a.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: h === 5 ? "Moodi harjoiteltu" : wh[h] }),
        /* @__PURE__ */ a.jsx("span", { children: h === 5 ? "Valmis" : "Harjoitus " + (h + 1) + " / 5" })
      ] }),
      h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Kuuntele asteikko ensin ylös ja sitten alas. Toisto päättyy ",
          P.tonicName,
          "-pohjasäveleen eikä ala automaattisesti uudelleen. Uuden kierroksen saat painamalla soittopainiketta uudestaan. Malliääni on syntetisoitu."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Vertailun idea:" }),
          " ",
          P.contrast
        ] })
      ] }),
      h === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      h === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        P.tonicName,
        "-pohjasävelen, jos tarvitset vihjettä."
      ] }),
      h === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Kuuntele satunnainen fraasi. Sen sävelet kuuluvat samaan C-duurin ja A-mollin säveljoukkoon. Päättele, ",
          /* @__PURE__ */ a.jsx("strong", { children: "päättyykö fraasi C:hen vai A:han" }),
          ". Tämä harjoittaa sävelkeskuksen kuulemista, ei vielä koko moodin automaattista tunnistusta."
        ] }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              disabled: f !== null,
              onClick: () => {
                de();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          D !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Te("comparison", ar[D].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        D !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: V !== null || f !== null,
                onClick: () => B("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: V !== null || f !== null,
                onClick: () => B("aeolian"),
                children: "A"
              }
            )
          ] }),
          V !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            V === D ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            ar[D].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Soita ",
          P.chord,
          "-sointupulssin päälle 2–3 sävelen fraaseja. Lopeta välillä ",
          P.tonicName,
          "-säveleen. Tausta on yksinkertainen syntetisoitu sointuarpeggio, ei valmis kitarabacking track."
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          "Tämä säilyttää kuultavan ",
          P.tonicName,
          "-sävelkeskuksen. Vertaa myöhemmin, miten samat sävelet kuulostavat toisen moodin sointupulssin päällä."
        ] }),
        /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
          /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet" }),
          [
            ["roots", "Vain pohjasävelet"],
            ["all", "Kaikki sävelet"],
            ["none", "Ei vihjeitä"]
          ].map(([S, ee]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: S,
                checked: C === S,
                onChange: () => _(S)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ee })
          ] }, S))
        ] })
      ] }),
      h === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j((S) => !S), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      h < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": f === "scale",
          onClick: () => f === "scale" ? me() : void Te("scale", K.map((S) => S.midi)),
          children: f === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      h === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": f === "accompaniment",
          onClick: () => f === "accompaniment" ? me() : void Te("accompaniment", P.accompaniment, !0),
          children: f === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      h < 2 && f === "scale" && G && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(G.midi, !1, !0),
        " · ",
        tn[G.string],
        "-kieli, nauha ",
        G.fret,
        "."
      ] }),
      h !== 3 && h !== 5 && /* @__PURE__ */ a.jsx(
        di,
        {
          area: { strings: le, min: X, max: T, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: f,
          disabled: !0,
          caption: P.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
        du,
        {
          pieceId: "nooa",
          stage: h === 1 ? "fingering" : "memory",
          onBeforePlay: me,
          stopHandleRef: O
        },
        `nooa:${h}`
      ),
      w && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: w }),
      h < 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ a.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: re, children: h === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      h === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          P.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Z(2), children: "Kertaa muistiharjoitus" }),
        i === "ionian" && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            className: "primary",
            onClick: () => U("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        i === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function vk({ onBack: r }) {
  const [i, o] = b.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(dk, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(pk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SKAALAT JA MOODIT" }),
    /* @__PURE__ */ a.jsx("h2", { id: "scale-tracks-title", children: "Mitä haluat opetella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse pentatoniset tai moodit. Voit palata valintaan milloin tahansa. Kummankin polun eteneminen tallentuu erikseen." }),
    /* @__PURE__ */ a.jsxs("div", { className: "learning-grid", children: [
      /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => o("pentatonic"), children: [
        /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "01" }),
        /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Pentatoniset" }),
          /* @__PURE__ */ a.jsx("span", { children: "A-mollipentatoninen: positiot 1–3, niiden yhdistäminen, kuuntelu ja improvisointi." }),
          /* @__PURE__ */ a.jsx("small", { children: "Jatka nykyistä harjoittelua" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] }),
      /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => o("modes"), children: [
        /* @__PURE__ */ a.jsx("span", { className: "learning-number", "aria-hidden": "true", children: "02" }),
        /* @__PURE__ */ a.jsxs("span", { className: "learning-card-body", children: [
          /* @__PURE__ */ a.jsx("strong", { children: "Moodit" }),
          /* @__PURE__ */ a.jsx("span", { children: "Opettele tunnistamaan sävelkeskus, soittamaan yksi oktaavi ja improvisoimaan." }),
          /* @__PURE__ */ a.jsx("small", { children: "Aloita C-joonisesta; seuraavaksi A-aiolinen" })
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "learning-arrow", "aria-hidden": "true", children: "→" })
      ] })
    ] })
  ] });
}
const qr = [0, 2, 4, 5, 7, 9, 11], Na = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function kk({ onBack: r }) {
  const [i, o] = b.useState(0), [u, d] = b.useState([]), [h, m] = b.useState(!1), [f, k] = b.useState(""), [x, v] = b.useState(0), g = i >= qr.length, j = qr[Math.min(i, qr.length - 1)], C = fr(Na.strings, Na.min, Na.max).filter((z) => Ye(z.midi) === j), _ = C.filter((z) => !u.includes(qe(z))), w = _.length === 0 && !g, E = !w && h ? _[0] : void 0, D = [
    ...C.filter((z) => u.includes(qe(z))).map((z) => ({ ...z, kind: "answer", label: ze(z.midi) })),
    ...E ? [{ ...E, kind: "anchor", label: "?" }] : []
  ];
  function A(z) {
    if (g || w) return;
    const Y = qe(z);
    if (Ye(z.midi) !== j) {
      v((K) => K + 1), k(`Valitsit sävelen ${ze(z.midi)}. Etsi ${ze(j)}.`);
      return;
    }
    if (u.includes(Y)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const O = [...u, Y];
    d(O), m(!1);
    const P = C.length - O.length;
    k(P ? `Oikein! ${ze(j)} löytyi ${tn[z.string]}-kieleltä (${_i(z.fret)}). Vielä ${P}.` : `Löysit kaikki ${C.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function V() {
    w && (o((z) => z + 1), d([]), m(!1), k(""));
  }
  function B() {
    o(0), d([]), m(!1), k(""), v(0);
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Harjoitusvalikko" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SÄVELKORVA JA OTELAUTA · VAIHE 1" }),
    /* @__PURE__ */ a.jsx("h2", { id: "note-journey-title", children: "Etsi sävelet otelaudalta" }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-5.html#otelauta", children: "Lue tämän harjoituksen teoria: Otelauta ja sävelet →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Etsi kaikkien seitsemän luonnollisen sävelen sijainnit nauhoilta 0–5. Aloita C-sävelestä." }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: g ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        x ? `Vääriä valintoja yhteensä ${x}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: B, children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          "Etsi kaikki ",
          ze(j),
          "-sävelet"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sävel ",
          i + 1,
          " / ",
          qr.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        ze(j),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ a.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        u.length,
        " / ",
        C.length
      ] }),
      /* @__PURE__ */ a.jsx(
        di,
        {
          area: Na,
          marks: D,
          onAnswer: A,
          disabled: w,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: w ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: f
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !w && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": h,
            onClick: () => m((z) => !z),
            children: h ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        w && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: V, children: i === qr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const yk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Il = ["C", "G", "D", "Em"], Nh = ["C", "G", "D", "Em", "Am", "E", "A"], gk = { min: 0, max: 3, fixed: "" };
function Ch(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function xk({ onBack: r }) {
  const [i, o] = b.useState(4), [u, d] = b.useState(() => Ch(Il)), [h, m] = b.useState(0), [f, k] = b.useState(null), [x, v] = b.useState([]), [g, j] = b.useState(0), C = h >= u.length, _ = yk[u[Math.min(h, u.length - 1)]], w = i === 4 ? Il : Nh, E = _.frets.flatMap((O, P) => O === null ? [] : [P]), D = _.frets.flatMap((O, P) => O === null ? [P] : []), A = { ...gk, strings: E }, V = _.frets.flatMap((O, P) => O === null ? [] : [{
    ...Ge(P, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function B(O = i) {
    o(O), d(Ch(O === 4 ? Il : Nh)), m(0), k(null), v([]), j(0);
  }
  function z(O) {
    f || C || x.includes(O) || (O === _.name ? k(O) : (v((P) => [...P, O]), j((P) => P + 1)));
  }
  function Y() {
    f && (m((O) => O + 1), k(null), v([]));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "chord-journey", "aria-labelledby": "chord-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SOINNUT JA MUSIIKIN RAKENNE · VAIHE 1" }),
    /* @__PURE__ */ a.jsx("h2", { id: "chord-journey-title", children: "Tunnista avoin sointu" }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-6.html#caged", children: "Lue tämän harjoituksen teoria: Avoimet sointumuodot →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Katso otelaudalla näkyvää avointa sointuotetta ja valitse oikea soinnun nimi. Tässä harjoituksessa ei tarvitse kuunnella tai soittaa." }),
    /* @__PURE__ */ a.jsxs("fieldset", { className: "chord-difficulty", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Tunnistettavat soinnut" }),
      /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx(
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
      /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx(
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
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: C ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Tunnistit kaikki ",
        i,
        " sointua. ",
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => B(), children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Mikä avoin sointu?" }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sointu ",
          h + 1,
          " / ",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ a.jsx(
        di,
        {
          area: A,
          marks: V,
          mutedStrings: D,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: w.map((O) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: f === O ? "right" : x.includes(O) ? "wrong" : "",
          disabled: !!f || x.includes(O),
          "aria-pressed": f === O,
          onClick: () => z(O),
          children: O
        },
        O
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: f ? "feedback good" : x.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: f ? `Oikein! Tämä on ${_.name}-sointu.` : x.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      f && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Y, children: h === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ne = (r, i) => ({ first: r, ...i ? { second: i } : {} }), ur = () => [
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("B♭", "F"),
  Ne("Gm"),
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("E♭", "F"),
  Ne("Gm")
], cr = () => [
  Ne("B♭", "F"),
  Ne("Gm", "Dm"),
  Ne("E♭", "F"),
  Ne("Gm", "Dm")
], dr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], jf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], jk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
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
    bars: [...cr(), Ne("E♭"), { ...Ne("E♭"), passingBass: "F" }],
    lyrics: dr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ne("Gm", "F"), Ne("Gm")] },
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
    bars: [...cr(), Ne("E♭"), Ne("F")],
    lyrics: dr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 122,
    bars: [Ne("Gm"), Ne("Dm"), Ne("F"), Ne("C"), Ne("Gm"), Ne("Dm"), Ne("E♭"), Ne("F")]
  },
  {
    id: "verse3",
    title: "Väliosa (laulu)",
    start: 151,
    bars: ur(),
    lyrics: jf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...cr(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: dr
  },
  {
    id: "outro",
    title: "Outro",
    start: 201,
    bars: [
      Ne("E♭", "F"),
      { ...Ne("Gm"), possibleChord: "Dm" },
      Ne("E♭", "F"),
      Ne("Gm", "F"),
      { ...Ne("Gm"), possibleChord: "Dm" },
      Ne("Gm", "F"),
      Ne("Gm")
    ],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Merkintä Dm? on epävarma kitaran sävelistä tehty tulkinta, ei vahvistettu sointu."
  }
], Sk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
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
    bars: [...cr(), Ne("E♭"), Ne("E♭")],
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
    bars: [...cr(), Ne("E♭"), Ne("F")],
    lyrics: dr
  },
  {
    id: "bridge",
    title: "Kitarasoolo",
    start: 111,
    bars: [Ne("Gm"), Ne("Dm"), Ne("F"), Ne("C"), Ne("Gm"), Ne("Dm"), Ne("E♭"), Ne("F")]
  },
  // Tekninen huomio (ei näytetä käyttäjälle): basso on tauolla noin 2:23–2:44,
  // ja laulu sijoittuu tämän kitaravetoisen jakson päälle.
  {
    id: "verse3",
    title: "Väliosa (laulu, kitara)",
    start: 139,
    bars: ur(),
    lyrics: jf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...cr(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: dr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ne("E♭", "F"), Ne("Gm", "F"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], mr = {
  acoustic: jk,
  normal: Sk
}, wk = "normal", tu = "yksi-sointu-kaksi-askelta", hu = {
  acoustic: tu + "-akustinen",
  normal: tu + "-normaali"
}, Sf = (r) => r === tu || Object.values(hu).includes(r ?? "");
function Ek(r) {
  const i = Object.entries(hu).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const Nk = (r) => hu[r], Th = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function fu(r, i = "acoustic") {
  const o = mr[i], u = o[r], d = o[r + 1];
  return d ? (d.start - u.start) / u.bars.length : 240 / 69;
}
function mu(r, i = "acoustic") {
  const o = mr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let d = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    d = g;
  const h = o[d];
  let m = 0;
  for (; m + 1 < h.bars.length && u >= cs(d, m + 1, i); )
    m++;
  const f = cs(d, m, i), k = fu(d, i) / 4;
  let x = 1;
  for (; x < 4 && u >= f + x * k; ) x++;
  const v = h.bars[m];
  return {
    section: h,
    sectionIndex: d,
    barIndex: m,
    beat: x,
    chord: v.second && x >= 3 ? v.second : v.first
  };
}
function cs(r, i, o = "acoustic") {
  return mr[o][r].start + fu(r, o) * i;
}
function Ck(r) {
  return mr[r].flatMap((i, o) => i.bars.flatMap((u, d) => {
    const h = cs(o, d, r), m = { section: i, sectionIndex: o, barIndex: d, part: "first", chord: u.first, time: h };
    if (!u.second) return [m];
    const f = fu(o, r) / 2;
    return [m, { ...m, part: "second", chord: u.second, time: h + f }];
  }));
}
function Tk(r, i = "acoustic", o = !1) {
  const u = mr[i], d = mu(r, i), h = d.section.bars[d.barIndex], m = d.beat >= 3 && h.second ? "second" : "first", f = Ck(i), k = f.findIndex((C) => C.sectionIndex === d.sectionIndex && C.barIndex === d.barIndex && C.part === m), v = [
    ...f.slice(k + 1).map((C) => ({ ...C, wrapped: !1 })),
    ...o ? f.slice(0, k + 1).map((C) => ({ ...C, wrapped: !0 })) : []
  ].find((C) => C.chord !== d.chord) ?? null;
  let g = null;
  const j = d.sectionIndex === u.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!j || o)) {
    const C = j ? 0 : d.sectionIndex + 1, _ = u[C], w = _.bars[0].first;
    g = {
      section: _,
      sectionIndex: C,
      firstChord: w,
      wrapped: j,
      continues: w === (h.second ?? h.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function Mk(r) {
  const i = r.filter((f) => f.lyrics?.length), o = (f) => 1 + (f.lyrics?.length ?? 0), u = i.reduce((f, k) => f + o(k), 0);
  let d = 0, h = 1 / 0, m = 0;
  for (let f = 0; f <= i.length; f++) {
    const k = Math.abs(u - 2 * m);
    (k < h || k === h && m >= u - m) && (d = f, h = k), f < i.length && (m += o(i[f]));
  }
  return [i.slice(0, d), i.slice(d)];
}
const nu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], wf = "musiikin-kartta:kappale-sointuvihjeet:v1", Aa = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Mh = {
  showChords: !0,
  level: 0,
  fadeOrder: Aa
};
function Ca(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function bh(r) {
  if (!r) return { ...Mh, fadeOrder: { ...Aa } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, d = { ...Aa }, h = o.fadeOrder;
    if (h && typeof h == "object") {
      const m = h;
      for (const f of nu)
        [1, 2, 3, 4].includes(m[f]) && (d[f] = m[f]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: d
    };
  } catch {
    return { ...Mh, fadeOrder: { ...Aa } };
  }
}
function bk() {
  try {
    return bh(localStorage.getItem(wf));
  } catch {
    return bh(null);
  }
}
const _k = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Ak(r) {
  const i = _k.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", d = ""] = i;
  return o + "5" + u + d;
}
const Pk = (r, i) => i === "power" ? Ak(r) : r, Lk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Rk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Ok({ version: r, position: i, loop: o = !1, onSeek: u }) {
  const [d, h] = b.useState(bk), [m, f] = b.useState(null), [k, x] = b.useState(!1), [v, g] = b.useState("full"), j = (U) => Pk(U, v), C = mr[r], _ = mu(i, r), { section: w, sectionIndex: E, barIndex: D, beat: A, chord: V } = _, B = A >= 3 && w.bars[D].second ? "second" : "first", z = (U, de, ce) => `${r}:${U}:${de}:${ce}`, Y = (U, de) => z(w.id, U, de), O = Y(D, B), P = Ca(V, d), K = P && m === O, G = (U, de, ce) => !Ca(U, d) || m === Y(de, ce), me = d.showChords && d.level === 0, Te = nu.filter((U) => Ca(U, d)).length, { nextSection: Z } = Tk(i, r, o), re = !!Z && Ca(Z.firstChord, d);
  return b.useEffect(() => {
    f(null);
  }, [O]), b.useEffect(() => {
    try {
      localStorage.setItem(wf, JSON.stringify(d));
    } catch {
    }
  }, [d]), /* @__PURE__ */ a.jsxs("section", { className: "song-chord-panel", "aria-labelledby": "song-chord-heading", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h3", { id: "song-chord-heading", children: "Harjoituskartta" }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        d.showChords && d.level === 0 ? "G-molli · " : "",
        "4/4 · noin 69 BPM"
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "song-hint-controls", role: "group", "aria-label": "Sointujen ja sanojen asetukset", children: [
      /* @__PURE__ */ a.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: d.showChords,
            onChange: (U) => {
              h((de) => ({ ...de, showChords: U.target.checked })), f(null);
            }
          }
        ),
        "Näytä soinnut"
      ] }),
      /* @__PURE__ */ a.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: k,
            onChange: (U) => x(U.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([U, de]) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: U,
              checked: v === U,
              onChange: () => g(U)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: de })
        ] }, U))
      ] }),
      /* @__PURE__ */ a.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-hint-level",
            value: d.level,
            disabled: !d.showChords,
            onChange: (U) => {
              const de = Number(U.target.value);
              h((ce) => ({ ...ce, level: de })), f(null);
            },
            children: Lk.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: nu.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
        U,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: d.fadeOrder[U],
            onChange: (de) => {
              const ce = Number(de.target.value);
              h((Q) => ({ ...Q, fadeOrder: { ...Q.fadeOrder, [U]: ce } })), f(null);
            },
            children: Rk.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
          }
        )
      ] }, U)) })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ a.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-section-jump",
            value: w.id,
            onChange: (U) => {
              const de = C.find((ce) => ce.id === U.target.value);
              de && u(de.start);
            },
            children: C.map((U) => /* @__PURE__ */ a.jsxs("option", { value: U.id, children: [
              Th(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          P && !K ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: P && !K ? "?" : j(V) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            w.title,
            ", tahti ",
            D + 1,
            ", isku ",
            A,
            "/4"
          ] }),
          P && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => f(K ? null : O),
              children: K ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        Z && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: re ? "?" : j(Z.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": w.title + ": tahdit", children: w.bars.map((U, de) => {
      const ce = de === D, Q = ce && (A < 3 || !U.second), le = ce && A >= 3 && !!U.second, X = G(U.first, de, "first"), T = U.second ? G(U.second, de, "second") : !1, S = (X ? j(U.first) : "sointu piilossa") + (U.second ? " " + (T ? j(U.second) : "sointu piilossa") : "") + (me && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (me && U.possibleChord ? " (" + j(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + S + ". Siirry kohtaan " + Th(cs(E, de, r)),
          onClick: () => u(cs(E, de, r)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              de + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && X ? "now" : "", children: X ? j(U.first) : "?" }),
              U.second && /* @__PURE__ */ a.jsx("strong", { className: le && T ? "now" : "", children: T ? j(U.second) : "?" })
            ] }),
            me && U.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              U.passingBass,
              "), isku 4"
            ] }),
            me && U.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              j(U.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        de
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Mk(C).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: ce.title }),
        ce.lyrics?.map((Q, le) => /* @__PURE__ */ a.jsx("p", { children: Q }, le))
      ] }, ce.id)) }, de)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : w.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        w.title,
        ": sanat"
      ] }),
      w.lyrics.map((U, de) => /* @__PURE__ */ a.jsx("p", { children: U }, de))
    ] }),
    me && w.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: w.note })
  ] });
}
const $a = 7, $k = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, Fl = [
  {
    id: "mp",
    title: "G-mollipentatoninen",
    scale: Ke.SCALES.mp,
    system: "pentatonic",
    note: "G-mollipentatoninen on hyvä lähtökohta kappaleen improvisointiin. Kuuntele, miten eri sävelet sopivat kulloinkin soivaan sointuun."
  },
  {
    id: "blues",
    title: "G-bluesasteikko",
    scale: $k,
    system: "pentatonic",
    note: "Bluesille ominainen lisäsävel D♭ (♭5) on jännite- ja ohitussävel: soita se ohimennen C:n ja D:n välissä, älä jää siihen pitkäksi kohdesäveleksi."
  },
  {
    id: "aeolian",
    title: "G-luonnollinen molli (aiolinen)",
    scale: Ke.SCALES.aeolian,
    system: "3nps",
    note: "Kappaleen mollisävellajin kaikki seitsemän säveltä. Kitarasoolon C-soinnun aikana E♭ hankaa soinnun E-säveltä vastaan."
  }
];
function Ik(r) {
  return Ke.scaleNotes(r).map(([i, o]) => Ke.noteName($a, i, o));
}
const Ef = (r) => r === "pentatonic" ? 5 : 7;
function Fk(r, i, o) {
  const u = i.filter((f) => f >= 1 && f <= Ef(r.system)), d = Ke.fingeringBoxes($a, r.scale, r.system, u, o);
  if (r.id !== "blues") return d;
  const h = r.scale.add.map(([f]) => ($a + f) % 12), m = (f, k) => k >= 0 && k <= o && h.includes((Ke.OPEN_PITCHES[f] + k) % 12);
  return d.map((f) => ({ ...f, positions: f.positions.map((k) => {
    const x = k.strings.map((g, j) => {
      if (!g.length) return g;
      const C = g[g.length - 1];
      return m(j, C + 1) ? [...g.slice(0, -1), C + 1] : g;
    }), v = x.flat();
    return { ...k, strings: x, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const _h = 17;
function Dk({ open: r }) {
  const [i, o] = b.useState("mp"), [u, d] = b.useState({ pentatonic: [], "3nps": [] }), [h, m] = b.useState(!1), [f, k] = b.useState(!1), x = b.useRef(null), v = Fl.find((E) => E.id === i) ?? Fl[0], g = u[v.system], j = Fk(v, g, _h), C = j.some((E) => E.positions.length > 0), _ = Ke.renderBoard($a, v.scale, _h, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: C && h,
    label: v.title + (g.length ? ", " + g.map((E) => "boksi " + E).join(", ") : "")
  });
  b.useEffect(() => {
    const E = x.current;
    !E || !r || j.length === 1 && Ke.revealPositions(E, ".box-highlight");
  }, [_, r]);
  function w(E, D) {
    d((A) => ({ ...A, [v.system]: D ? [...A[v.system], E].sort((V, B) => V - B) : A[v.system].filter((V) => V !== E) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (E) => o(E.target.value), children: Fl.map((E) => /* @__PURE__ */ a.jsx("option", { value: E.id, children: E.title }, E.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Ik(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: x,
        role: "region",
        tabIndex: 0,
        "aria-label": "Asteikko otelaudalla",
        dangerouslySetInnerHTML: { __html: _ }
      }
    ),
    /* @__PURE__ */ a.jsxs("div", { className: "legend", children: [
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("span", { className: "swatch", style: { background: "#4b2fd6", border: "2px solid #fff" } }),
        "Juurisävel G (1)"
      ] }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("span", { className: "swatch", style: { background: "#6d4aff" } }),
        "Asteikon sävel"
      ] }),
      v.scale.add.length > 0 && /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("span", { className: "swatch", style: { background: "#f0a13c" } }),
        v.id === "blues" ? "Bluessävel D♭ (♭5)" : "Mollin lisäsävel"
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-box-settings", open: f, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (E) => {
        E.preventDefault(), k((D) => !D);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Ef(v.system) }, (E, D) => D + 1).map((E) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": E, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: E,
            checked: g.includes(E),
            onChange: (D) => w(E, D.target.checked)
          }
        ),
        " Boksi ",
        E
      ] }, v.system + E)) }),
      /* @__PURE__ */ a.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: C && h,
            disabled: !C,
            onChange: (E) => m(E.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: C ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const bt = ["backing", "guitar", "vocals"], Bk = 0.05, zk = 5e-3;
function Vk(r) {
  const i = globalThis.navigator?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
  const o = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!o) throw new Error("Web Audio API puuttuu");
  if (r)
    try {
      return new o(r);
    } catch {
    }
  return new o();
}
const ui = 1152, Kk = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Uk = [44100, 48e3, 32e3];
function Pa(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, d = 0, h = i;
  for (; h + 4 <= r.length && r[h] === 255 && (r[h + 1] & 224) === 224; ) {
    const C = r[h + 1], _ = r[h + 2], w = r[h + 3];
    if ((C >> 3 & 3) !== 3 || (C >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const E = Kk[_ >> 4 & 15] * 1e3, D = Uk[_ >> 2 & 3];
    if (!E || !D) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${h}`);
    const A = Math.floor(144 * E / D) + (_ >> 1 & 1);
    if (h + A > r.length) break;
    if (!u)
      u = D, d = (w >> 6 & 3) === 3 ? 1 : 2;
    else if (D !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(h), h += A;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let m = 0, f = 0, k = 0;
  const x = o[0] + 4 + (d === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(x, x + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const C = r[x + 7], _ = x + 8 + (C & 1 ? 4 : 0) + (C & 2 ? 4 : 0) + (C & 4 ? 100 : 0) + (C & 8 ? 4 : 0), w = r.subarray(_, _ + 4);
    if (_ + 24 <= o[1] && w.length === 4 && [...w].every((E) => E >= 32 && E < 127)) {
      const E = _ + 21;
      m = r[E] << 4 | r[E + 1] >> 4, f = (r[E + 1] & 15) << 8 | r[E + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), j = Math.max(0, g.length * ui - m - f);
  return { sampleRate: u, channels: d, frameOffsets: g, dataEnd: h, delay: m, padding: f, length: j };
}
const Nf = 2, Hk = 1;
function Dl(r, i, o, u = 0) {
  const d = i + r.delay, h = d + o, m = r.frameOffsets.length, f = Math.max(0, Math.floor(d / ui) - Nf), k = Math.min(m, Math.ceil(h / ui) + Hk + Math.ceil(u / ui));
  return { firstFrame: f, endFrame: k, skip: d - f * ui + u };
}
const Gk = [[100, 160], [1e3, 1060], [3e3, 3060]], is = 2048, Fn = (Nf + 1) * ui;
function Cf(r) {
  if (r.length < Fn + is) return !1;
  let i = 0;
  for (let o = Fn; o < Fn + is; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function Wk(r, i, o, u, d = 1700) {
  if (!Cf(i)) return null;
  const h = u * ui - o.delay;
  let m = null, f = 1 / 0;
  for (let x = 0; x <= d; x++) {
    const v = h - x;
    if (v + Fn < 0 || v + Fn + is > r.length) continue;
    let g = 0;
    for (let j = Fn; j < Fn + is && g < f; j += 8) g = Math.max(g, Math.abs(i[j] - r[v + j]));
    g < f && (f = g, m = x);
  }
  if (m === null) return null;
  let k = 0;
  for (let x = Fn; x < Fn + is; x++) k = Math.max(k, Math.abs(i[x] - r[h - m + x]));
  return k <= 1e-4 ? m : null;
}
function Bl(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function Qk(r, i) {
  let o;
  try {
    o = Pa(r);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const d = u[0], h = u[1] - d;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== h) return null;
  const m = Math.floor((i - d) / h);
  if (m < u.length || d + m * h !== i) return null;
  const f = new Uint32Array(m);
  for (let k = 0; k < m; k++) f[k] = d + k * h;
  return { ...o, frameOffsets: f, dataEnd: i, length: Math.max(0, m * ui - o.delay - o.padding) };
}
function Yk(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Jk {
  constructor(i, o) {
    this.total = i, this.now = o, this.bytes = new Uint8Array(i);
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
    const o = i.getReader();
    try {
      for (; ; ) {
        const { value: u, done: d } = await o.read();
        if (d) break;
        if (u?.length) {
          if (this.received + u.length > this.total) throw new Error("MP3-virta on pidempi kuin Content-Length");
          this.bytes.set(u, this.received), this.received += u.length, this.firstByteAt ??= this.now(), this.verify(), this.notify();
        }
      }
      if (this.received !== this.total) throw new Error(`MP3-virta katkesi (${this.received}/${this.total} tavua)`);
      this.done = !0, this.doneAt = this.now(), this.notify();
    } catch (u) {
      this.fail(u instanceof Error ? u : new Error(String(u)));
      try {
        o.releaseLock();
      } catch {
      }
    }
  }
  /** Ennustettu rakenne käyttöön: tarkistetaan jo saapuneet ja jatkossa saapuvat kehysotsakkeet. */
  useLayout(i) {
    this.layout = i;
    const o = i.frameOffsets[0];
    this.headerKey = this.bytes[o + 1] << 8 | this.bytes[o + 2] & 254, this.verify();
  }
  verify() {
    const i = this.layout;
    if (!i || this.error) return;
    const o = i.frameOffsets;
    for (; this.verified < o.length && o[this.verified] + 4 <= this.received; ) {
      const u = o[this.verified], d = this.bytes[u + 1] << 8 | this.bytes[u + 2] & 254;
      if (this.bytes[u] !== 255 || d !== this.headerKey) {
        this.fail(new Error(`MP3-kehys ${this.verified} ei vastaa ennustettua rakennetta`));
        return;
      }
      this.verified++;
    }
  }
  fail(i) {
    if (!(this.error || this.done)) {
      this.error = i;
      for (const o of this.waiters.splice(0)) o.reject(i);
    }
  }
  notify() {
    const i = this.waiters.filter((o) => this.done || this.received >= o.need);
    this.waiters = this.waiters.filter((o) => !i.includes(o));
    for (const o of i) o.resolve();
  }
  /** Valmis, kun tavut [0, end) ovat saapuneet (ja ennustetun rakenteen kehysotsakkeet tarkistettu niiltä osin). */
  waitForBytes(i, o) {
    return o?.aborted ? Promise.reject(o.reason) : this.error ? Promise.reject(this.error) : this.done || this.received >= i ? Promise.resolve() : new Promise((u, d) => {
      const h = {
        need: i,
        resolve: () => {
          o?.removeEventListener("abort", m), u();
        },
        reject: (f) => {
          o?.removeEventListener("abort", m), d(f);
        }
      }, m = () => {
        this.waiters = this.waiters.filter((f) => f !== h), h.reject(o.reason);
      };
      this.waiters.push(h), o?.addEventListener("abort", m, { once: !0 });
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
const Ah = 16, Xk = 0.8;
function Zk(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], d = (r.total - u) / i, h = u + d * Ah + 4 * (o.frameOffsets[1] - u);
  if (r.received < h) return !1;
  const m = r.rate();
  if (m === null) return !1;
  const f = r.total - Xk * m * Math.max(0, i - Ah);
  return r.received >= f;
}
const qk = 10, Ph = 4, ey = 6, ty = 400, ny = 256, iy = 480;
class Lh extends Error {
}
class Rh extends Error {
}
const Tf = (r, i) => i ? Tf(i, r % i) : r, Oh = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class zl {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((h, m) => fetch(h, m)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((h, m) => setInterval(h, m)), this.clearIntervalImpl = o.clearInterval ?? ((h) => clearInterval(h)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((h) => new Promise((m) => setTimeout(m, h)));
    const u = {}, d = {};
    for (const h of bt)
      u[h] = i.createGain(), d[h] = i.createGain(), u[h].connect(d[h]), d[h].connect(i.destination);
    this.inputs = u, this.levels = d;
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
  waiting = !1;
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
  pumping = !1;
  pumpQueued = !1;
  timer = null;
  fetchImpl;
  now;
  setIntervalImpl;
  clearIntervalImpl;
  decoderFor;
  record(i, o = {}) {
    this.events.push({ kind: i, ms: Math.round(this.now()), ...o }), this.events.length > 500 && this.events.shift();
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
    return this.slots.reduce((i, o) => i + bt.reduce((u, d) => {
      const h = o.buffers[d];
      return u + h.length * h.numberOfChannels * 4;
    }, 0), 0);
  }
  /** Ladatut pakatut MP3-tavut. */
  get compressedBytes() {
    return this.data ? bt.reduce((i, o) => i + this.data[o].bytes.byteLength, 0) : 0;
  }
  /** Lataa yhden version kolme MP3:a ja purkaa ensimmäisen palan valmiiksi. Edellinen versio vapautetaan ensin. */
  async load(i) {
    this.release();
    const o = ++this.loadToken, u = new AbortController();
    this.controller = u;
    const d = () => o === this.loadToken;
    this.error = "", this.errorKind = null, this.setState("ladataan");
    const h = this.now();
    this.record("lataus-alku");
    try {
      const m = {};
      if (this.progressive) {
        const j = await this.loadProgressive(i, u, h);
        if (!d()) return "peruttu";
        Object.assign(m, j);
      } else {
        const j = await Promise.all(bt.map(async (C) => {
          const _ = await this.fetchImpl(i[C], { signal: u.signal });
          if (!_.ok) throw new Error(`${C}: HTTP ${_.status}`);
          const w = new Uint8Array(await _.arrayBuffer());
          return this.record("ladattu", { track: C, bytes: w.byteLength, kesto: Math.round(this.now() - h) }), w;
        }));
        if (!d()) return "peruttu";
        bt.forEach((C, _) => {
          m[C] = { bytes: j[_], layout: Pa(j[_]) };
        }), this.setState("puretaan");
      }
      if (new Set(bt.map((j) => m[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = m.backing.layout.sampleRate, x = Math.max(...bt.map((j) => m[j].layout.channels));
      (k !== this.rate || x !== this.channels) && (this.slots = []), this.rate = k, this.channels = x;
      const v = this.grid;
      if (v > iy) throw new Rh(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...bt.map((j) => m[j].layout.length)) / v) * v, this.data = m, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(m, d), !d()) return "peruttu";
      const g = await this.obtain(0);
      if (!d()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => Zk(j, this.duration)); ) {
          const j = this.streams.find((C) => C.error);
          if (j) throw j.error;
          if (await this.sleep(100), !d()) return "peruttu";
        }
        this.record("alku-valmis", { tavut: this.streams.map((j) => j.received), kesto: Math.round(this.now() - h) });
      }
      return this.controller = null, this.record("valmis", {
        kesto: Math.round(this.now() - h),
        bytes: this.bufferBytes,
        compressed: this.compressedBytes,
        duration: this.duration,
        sampleRate: k
      }), this.setState("valmis"), "valmis";
    } catch (m) {
      return d() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = m instanceof Error ? m.message : String(m), this.errorKind = m instanceof Lh ? "kalibrointi" : m instanceof Rh ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    for (const o of this.slots)
      o.ready = !1, o.gen = -1;
    i && this.record("vapautettu"), this.state !== "tyhja" && this.setState("tyhja");
  }
  /** Vapauttaa kaiken, myös altaan ja raitojen tasosolmut. AudioContextin sulkee omistaja. */
  dispose() {
    this.release(), this.slots = [];
    for (const i of bt)
      this.inputs[i].disconnect(), this.levels[i].disconnect();
  }
  /**
   * Soittaa kaikki raidat kohdasta at. Jos kohdan pala on valmiina, ääni alkaa START_LEAD_SECONDS:n päästä,
   * muuten heti kun pala on purettu. Palauttaa false, jos kappaletta ei ole ladattu.
   */
  play(i = this.offset) {
    if (this.state !== "valmis" || this.length <= 0) return !1;
    this.stopSession();
    const o = this.grid, u = Math.max(0, Math.min(Math.round(i * this.rate / o) * o, this.length - o));
    return this.session = { id: ++this.sessionId, items: [], nextFrame: null, nextTimeline: u, ending: !1 }, this.offset = u / this.rate, this.timer = this.setIntervalImpl(() => {
      this.pump();
    }, ty), this.pump(), !0;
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
    const o = this.session;
    if (!o) return;
    if (i) {
      o.ending = !1, this.pump();
      return;
    }
    const u = this.context.currentTime * this.context.sampleRate, d = o.items.findIndex((h, m) => m > 0 && h.timelineStart === 0 && h.frame > u);
    if (d > 0) {
      const h = o.items.splice(d);
      for (const m of h) this.stopItem(m);
      o.nextFrame = h[0].frame, o.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, o) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, zk) : u.value = o;
  }
  level(i) {
    return this.levels[i].gain.value;
  }
  /** Aikajanan kohta kontekstin kellon hetkellä contextTime: se pala, jonka ajastettu alku on viimeksi ohitettu. */
  position(i = this.context.currentTime) {
    const o = this.session;
    if (!o || !o.items.length) return this.offset;
    const u = i * this.context.sampleRate;
    let d = o.items[0];
    for (const m of o.items)
      if (m.frame <= u) d = m;
      else break;
    if (u <= d.frame) return d.timelineStart / this.rate;
    const h = Math.min((u - d.frame) * this.rate / this.context.sampleRate, d.length);
    return Math.min(d.timelineStart + h, this.length) / this.rate;
  }
  /** Kuuluva kohta nyt (kuten D1): getOutputTimestamp, tai kontekstin kello miinus ilmoitetut viiveet. */
  audiblePosition(i = this.now()) {
    const o = this.context.getOutputTimestamp?.();
    let u;
    return o && typeof o.contextTime == "number" && typeof o.performanceTime == "number" && o.contextTime > 0 ? u = o.contextTime + (i - o.performanceTime) / 1e3 : u = this.context.currentTime - (this.context.outputLatency ?? 0) - (this.context.baseLatency ?? 0), this.position(Math.min(u, this.context.currentTime));
  }
  /** Purkaa aikajanan näytteet [start, start + length) uusiin taulukoihin (testejä ja tarkistuksia varten, ei altaaseen). */
  async readRange(i, o, u) {
    const d = this.data?.[i];
    if (!d) throw new Error("Kappaletta ei ole ladattu");
    const h = Dl(d.layout, o, u, this.decoderDelay ?? 0);
    await d.ready?.(Oh(d.layout, h.endFrame));
    const m = await this.decoder().decodeAudioData(Bl(d.bytes, d.layout, h).buffer);
    return Array.from({ length: m.numberOfChannels }, (f, k) => m.getChannelData(k).slice(h.skip, h.skip + u));
  }
  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  async loadProgressive(i, o, u) {
    const d = new AbortController();
    this.streamController = d, o.signal.addEventListener("abort", () => d.abort(), { once: !0 });
    const h = [];
    this.streams = h;
    const m = await Promise.all(bt.map(async (f) => {
      const k = await this.fetchImpl(i[f], { signal: d.signal });
      if (!k.ok) throw new Error(`${f}: HTTP ${k.status}`);
      const x = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(x) || x <= 0) {
        const C = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: f, bytes: C.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [f, { bytes: C, layout: Pa(C) }];
      }
      const v = new Jk(x, this.now);
      h.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: f, bytes: x, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(x, Yk(v.bytes.subarray(0, v.received)) ?? x);
      await v.waitForBytes(g), this.record("ensitavut", { track: f, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let j = Qk(v.bytes.subarray(0, Math.max(g, v.received)), x);
      if (j || (this.record("virta-ei-ennustetta", { track: f }), await v.waitForBytes(x), j = Pa(v.bytes)), v.useLayout(j), v.error) throw v.error;
      return [f, { bytes: v.bytes, layout: j, ready: (C, _) => v.waitForBytes(C, _), has: (C) => v.has(C) }];
    }));
    return Object.fromEntries(m);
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
    const i = this.streams.length === bt.length;
    return {
      received: this.streams.reduce((o, u) => o + u.received, 0),
      total: i ? this.streams.reduce((o, u) => o + u.total, 0) : null,
      complete: this.streams.every((o) => o.done) && (i || this.data !== null)
    };
  }
  /** Ladattu osuus (0…1) virtalatauksessa; 1, kun kaikki on ladattu tai virtaa ei käytetä. */
  get downloadProgress() {
    if (!this.streams.length) return this.data ? 1 : 0;
    const i = this.streams.reduce((o, u) => o + u.total, 0);
    return this.streams.reduce((o, u) => o + u.received, 0) / i;
  }
  /**
   * Mittaa kerran, miten selaimen dekooderi kohdistaa raakakehysten purun aikajanaan (Apple 0, Chromiumin FFmpeg 529
   * näytettä). Kokeillaan ikkunoita ja raitoja, kunnes löytyy ääntä ja bittitarkka vastaavuus. Jos ei löydy, lataus
   * päättyy hallittuun virheeseen eikä viivettä arvata (väärä arvo siirtäisi koko kappaleen).
   */
  async calibrate(i, o) {
    const u = this.decoder(), d = [], h = [];
    for (const m of bt) {
      const f = i[m].layout.frameOffsets.length, k = Gk.filter(([, x]) => f > x + 2);
      if (!k.length && f >= 16) {
        const x = Math.max(4, Math.floor(f / 3));
        k.push([x, Math.min(f - 2, x + 60)]);
      }
      for (const [x, v] of k) h.push([m, x, v]);
    }
    h.sort((m, f) => m[2] - f[2]);
    for (const [m, f, k] of h) {
      const { bytes: x, layout: v } = i[m];
      if (await i[m].ready?.(v.frameOffsets[k]), !o()) return;
      const g = await u.decodeAudioData(Bl(x, v, { firstFrame: f, endFrame: k }).buffer);
      if (!o()) return;
      if (!Cf(g.getChannelData(0))) {
        d.push(`${m}@${f}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(x.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const C = Wk(j.getChannelData(0), g.getChannelData(0), v, f);
      if (C !== null) {
        this.decoderDelay = C, this.record("kalibroitu", { track: m, kehys: f, dekooderiviive: C });
        return;
      }
      d.push(`${m}@${f}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: d }), new Lh("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / Tf(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(qk * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= Ph) return i.reduce((u, d) => u.used <= d.used ? u : d);
    if (this.slots.length < Ph) {
      const u = {};
      for (const h of bt) u[h] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
      const d = { buffers: u, gen: -1, start: 0, length: 0, ready: !1, filling: !1, users: 0, used: 0 };
      return this.slots.push(d), this.record("allas", { paikat: this.slots.length, bytes: this.bufferBytes }), d;
    }
    return i.length ? i.reduce((u, d) => u.used <= d.used ? u : d) : null;
  }
  /**
   * Pala, joka sisältää aikajanan näytteen start: valmis paikka altaasta, kesken oleva purku samalle kohdalle
   * (ei kahta purkua samasta palasta) tai uusi purku alkaen kohdasta start.
   */
  obtain(i) {
    const o = this.gen, u = this.slots.find((x) => x.ready && x.gen === o && i >= x.start && i < x.start + x.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const d = this.pending.find((x) => x.gen === o && i >= x.start && i < x.start + x.length);
    if (d) return d.promise;
    const h = this.data, m = this.freeSlot();
    if (!m || !h) return Promise.resolve(null);
    const f = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: f, promise: Promise.resolve(null) };
    return k.promise = this.fill(m, h, o, i, f).finally(() => {
      this.pending = this.pending.filter((x) => x !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, d, h) {
    Object.assign(i, { gen: u, start: d, length: h, ready: !1, filling: !0 });
    const m = this.now();
    try {
      const f = this.decoder(), k = this.missingBytes(o, d, h);
      if (k)
        try {
          await k();
        } catch (v) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw v;
        }
      const x = await Promise.all(bt.map(async (v) => {
        const { bytes: g, layout: j } = o[v], C = Dl(j, d, h, this.decoderDelay ?? 0), _ = await f.decodeAudioData(Bl(g, j, C).buffer);
        return { track: v, buffer: _, plan: C };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: j } of x) {
        const C = i.buffers[v];
        for (let _ = 0; _ < C.numberOfChannels; _++) {
          const w = g.getChannelData(Math.min(_, g.numberOfChannels - 1)).subarray(j.skip, j.skip + h);
          C.copyToChannel(w, _, 0), w.length < h && (C.copyToChannel(new Float32Array(h - w.length), _, w.length), this.record("pala-lyhyt", { track: v, start: d, puuttuu: h - w.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: d / this.rate, length: h / this.rate, kesto: Math.round(this.now() - m) }), i;
    } catch (f) {
      throw i.filling = !1, i.gen = -1, f;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const d = bt.map((h) => Oh(i[h].layout, Dl(i[h].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return bt.every((h, m) => i[h].has?.(d[m]) ?? !0) ? null : (h) => Promise.all(bt.map((m, f) => i[m].ready?.(d[f], h)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, d = this.gen, h = (k) => k.gen === d && o >= k.start && o < k.start + k.length;
    if (!u || this.slots.some((k) => k.ready && h(k)) || this.pending.some(h)) return !1;
    const m = this.missingBytes(u, o, Math.min(this.segmentLength, this.length - o));
    if (!m) return !1;
    const f = new AbortController();
    return i.byteWait = f, this.setWaiting(!0), m(f.signal).then(() => {
      this.session === i && (i.byteWait = void 0, this.setWaiting(!1), this.pump());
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= ey) return;
          let o = i.nextTimeline;
          if (o >= this.length) {
            if (!this.looping) {
              i.ending = !0, this.obtain(0).catch(() => this.record("alku-esipurku-virhe")), this.endIfFinished(i);
              return;
            }
            o = 0;
          }
          if (this.awaitBytes(i, o)) return;
          const u = await this.obtain(o);
          if (this.session !== i) return;
          if (!u) {
            this.record("allas-taynna");
            return;
          }
          if (o === 0 && i.nextTimeline >= this.length && !this.looping) {
            i.ending = !0, this.endIfFinished(i);
            return;
          }
          this.schedule(i, u, o);
        }
      } catch (o) {
        this.session === i && this.fail(o);
      } finally {
        this.pumping = !1, this.pumpQueued && (this.pumpQueued = !1, this.pump());
      }
    }
  }
  schedule(i, o, u) {
    const d = this.context.sampleRate, h = u - o.start, m = o.length - h, f = Math.ceil((this.context.currentTime + Bk) * d);
    let k = i.nextFrame ?? f;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * d) + ny && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * d - i.nextFrame) / d * 1e3) }), k = f);
    const x = k / d, v = Math.round(m * d / this.rate), g = bt.map((C) => {
      const _ = this.context.createBufferSource();
      return _.buffer = o.buffers[C], _.connect(this.inputs[C]), _.start(x, h / this.rate), _.stop((k + v) / d), _;
    }), j = { slot: o, frame: k, timelineStart: u, length: m, sources: g, done: !1 };
    o.users++, g[0].onended = () => this.finished(i, j), i.items.push(j), i.items.length === 1 ? this.record("soitto", { when: x, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: x, offset: u / this.rate, pituus: m / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + m;
  }
  stopItem(i) {
    if (!i.done) {
      i.done = !0, i.slot.users = Math.max(0, i.slot.users - 1);
      for (const o of i.sources) {
        o.onended = null;
        try {
          o.stop();
        } catch {
        }
        o.disconnect();
      }
    }
  }
  finished(i, o) {
    if (o.done) return;
    o.done = !0, o.slot.users = Math.max(0, o.slot.users - 1);
    for (const d of o.sources)
      d.onended = null, d.disconnect();
    if (this.session !== i) return;
    const u = i.items.indexOf(o);
    u > 0 && i.items.splice(0, u), this.endIfFinished(i) || this.pump();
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
    for (const o of i?.items ?? []) this.stopItem(o);
  }
  fail(i) {
    const o = this.position();
    this.stopSession(), this.abortStreams(), this.offset = o, this.error = i instanceof Error ? i.message : String(i), this.record("virhe", { message: this.error }), this.setState("virhe"), this.onError?.(this.error);
  }
}
const ry = 250, sy = 1e3, Mf = 0.5, ay = 2e3, oy = 4e3;
class ly {
  samples = [];
  /** contextSeconds = AudioContext.currentTime, wallMs = performance.now(). */
  sample(i, o) {
    const u = this.samples[this.samples.length - 1];
    u && o <= u.wall || (this.samples.push({ context: i, wall: o }), this.samples.length > 32 && this.samples.shift());
  }
  /** Nollaa näytteet (sivu piiloon tai näkyviin, uusi konteksti, palautus): piilossa kello saa pysähtyä. */
  reset() {
    this.samples = [];
  }
  /**
   * Uusinta näytettä verrataan uusimpaan vähintään minWindowMs vanhempaan näytteeseen.
   * 'unknown', jos vertailukohtaa ei ole.
   */
  status(i = ry) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const d = this.samples[u], h = o.wall - d.wall;
      if (h < i) continue;
      return (o.context - d.context) * 1e3 < Mf * h ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function iu(r, i, o) {
  return new Promise((u, d) => {
    const h = setTimeout(() => d(new Error(`${o}: aikaraja ${i} ms`)), i);
    r.then((m) => {
      clearTimeout(h), u(m);
    }, (m) => {
      clearTimeout(h), d(m);
    });
  });
}
async function uy(r, i = oy) {
  try {
    await iu(r.resume(), i, "resume");
  } catch {
  }
}
async function cy(r, i = ay) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await iu(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await iu(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", d = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${d}` : d };
  }
}
async function dy(r, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (d) => new Promise((h) => setTimeout(h, d))
} = {}) {
  const d = r(), h = o();
  await u(i);
  const m = (r() - d) * 1e3, f = o() - h;
  return m >= Mf * Math.max(i, f);
}
const hy = 2e3, Vl = { visible: !1, text: "", percent: null, announce: "" };
function fy(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class my {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), Vl;
    if (!i.complete) {
      this.doneUntil = 0;
      const d = fy(i);
      if (d === null && o === "ladataan") return Vl;
      this.sawIncomplete = !0;
      const h = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, d === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: h } : { visible: !0, text: `Ladattu ${d} %`, percent: d, announce: h };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + hy, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : Vl;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const py = { visible: !1, text: "", percent: null, announce: "" }, vy = 1e3;
function ky({ read: r, state: i }) {
  const o = b.useRef(new my()), [u, d] = b.useState(py), h = b.useRef(r);
  h.current = r, b.useEffect(() => {
    const f = setInterval(() => {
      const k = h.current(), x = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      d((v) => v.visible === x.visible && v.text === x.text && v.percent === x.percent && (x.announce === "" || v.announce === x.announce) && (x.visible || v.announce === "") ? v : { ...x, announce: x.visible ? x.announce || v.announce : "" });
    }, vy);
    return () => clearInterval(f);
  }, []);
  const m = i === "ladataan" || i === "puretaan";
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    m && !(u.visible && u.percent !== null) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: i === "ladataan" ? "Ladataan kappaleen raitoja…" : "Valmistellaan raitoja soittoa varten…" }),
    u.visible && /* @__PURE__ */ a.jsxs("div", { className: "song-load", children: [
      /* @__PURE__ */ a.jsx("span", { id: "song-load-label", children: u.text }),
      u.percent !== null && /* @__PURE__ */ a.jsx("progress", { max: 100, value: u.percent, "aria-labelledby": "song-load-label" })
    ] }),
    /* @__PURE__ */ a.jsx("span", { className: "sr-only", role: "status", children: u.announce })
  ] });
}
const yy = b.memo(ky, (r, i) => r.state === i.state), pu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), gy = pu.get("soitin") === "vanha", cn = !gy, bf = cn && typeof navigator < "u" && navigator.webdriver === !0, xy = bf && pu.get("naytetaajuus") === "44100" ? 44100 : 48e3, jy = cn && pu.get("lataus") !== "koko";
function Sy() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const wy = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let _f = null;
function Ey() {
  return Ek(new URLSearchParams(location.search).get("kappale")) ?? _f ?? wk;
}
function Ny(r) {
  _f = r;
  const i = new URL(location.href);
  Sf(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", Nk(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const Cy = {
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
}, $h = 1e-3;
function Ih(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function Fh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Ty({ onBack: r }) {
  const i = b.useRef(null), o = b.useRef(null), u = b.useRef(null), d = b.useRef(0), h = b.useRef(new cf()), m = b.useRef(null), f = b.useRef(null), k = b.useRef(0), x = b.useRef(new ly()), v = b.useRef(!1), g = b.useRef(!1), j = b.useRef(!1), [C, _] = b.useState(""), [w, E] = b.useState(!1), [D, A] = b.useState("tyhja"), [V, B] = b.useState(!1), [z, Y] = b.useState(Ey), O = Cy[z], [P, K] = b.useState(!1), [G, me] = b.useState(!0), [Te, Z] = b.useState(!0), [re, U] = b.useState(!1), [de, ce] = b.useState(!1), [Q, le] = b.useState(!1), [X, T] = b.useState(pv), [S] = b.useState(() => bv()), ee = b.useRef(null), [ve, _e] = b.useState(""), [H, ie] = b.useState(0), [be, De] = b.useState(0), [ne, ae] = b.useState("");
  function oe(I = !1, he, se) {
    const ue = i.current;
    if (ue)
      for (const fe of [o.current, u.current])
        fe && (!he || fe === he) && h.current.align(ue, fe, I, void 0, se);
  }
  function Se() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, G],
      ["vocals", u.current, Te]
    ];
  }
  function Ae(I = X, he) {
    if (cn) {
      const se = f.current?.player;
      if (se) for (const [ue, , fe] of Se()) se.setLevel(ue, bl(ue, I, he?.[ue] ?? fe));
      return;
    }
    for (const [se, ue, fe] of Se()) {
      if (!ue) continue;
      const xe = bl(se, I, he?.[se] ?? fe);
      if (S === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, xe);
      else
        try {
          ue.volume = bl(se, I);
        } catch {
        }
    }
  }
  function ye(I) {
    T(I), vv(I), Ae(I);
  }
  function ge() {
    if (cn) {
      const I = f.current?.player;
      I?.playing && ie(I.pause());
    }
    d.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), K(!1);
  }
  function we(I) {
    if (I !== z) {
      cn && (k.current++, f.current?.player.release()), m.current = null, ge();
      for (const he of [i.current, o.current, u.current])
        if (he)
          try {
            he.currentTime = 0;
          } catch {
          }
      ie(0), De(0), ae(""), E(!1), _(""), Y(I), Ny(I);
    }
  }
  function $e(I) {
    if (cn) {
      const ue = f.current?.player, fe = Math.max(0, Math.min(I, be > 0 ? be : I));
      ie(fe), ue?.state === "valmis" ? (m.current = null, ue.seek(fe)) : m.current = fe;
      return;
    }
    const he = i.current;
    if (!he || !Number.isFinite(I)) return;
    const se = Math.max(0, Math.min(I, Number.isFinite(he.duration) ? he.duration : I));
    m.current = se, ie(se), Ih(he, se);
  }
  function Pe(I) {
    const he = m.current;
    if (he === null || I !== i.current || I.seeking) return;
    const se = Number.isFinite(I.duration) ? Math.min(he, I.duration) : he;
    if (se !== he && (m.current = se, ie(se)), Math.abs(I.currentTime - se) < $h) return;
    const ue = I.seekable;
    for (let fe = 0; fe < ue.length; fe++)
      if (ue.start(fe) <= se && se <= ue.end(fe)) {
        Ih(I, se);
        return;
      }
  }
  function Be(I) {
    if (I !== i.current) return;
    const he = m.current;
    if (he === null)
      ie(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - he) < $h) {
      m.current = null, oe(!0);
      return;
    }
    I.paused || oe();
  }
  function We() {
    if (f.current) return f.current;
    try {
      const I = Vk({ sampleRate: xy }), he = new zl(I, { progressive: jy });
      return he.onStateChange = A, he.onWaitingChange = B, he.onError = (se) => {
        const ue = he.position();
        m.current = ue, K(!1), ie(ue), ae(`Toisto keskeytyi (${se}). Paina Soita uudelleen.`);
      }, he.onEnded = () => {
        K(!1), ie(he.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (j.current = !0), I.state !== "running" && he.playing && (ie(he.pause()), K(!1));
      }, x.current.reset(), v.current = !1, f.current = { context: I, player: he }, j.current = !1, Ae(), he.setLoop(re), bf && (window.__kappaleD1 = { context: I, player: he }), f.current;
    } catch (I) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), E(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = f.current;
    f.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), x.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Je(I, he) {
    g.current = !0, _("Palautetaan ääntä…");
    try {
      const se = await cy(I), ue = se.ok && await dy(() => I.currentTime);
      if (he !== k.current) return !1;
      if (x.current.reset(), ue)
        return v.current = !1, !0;
      if (se.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const fe = m.current ?? f.current?.player.position() ?? 0;
      return Fe(), m.current = fe, ie(fe), A("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, _("");
    }
  }
  function st() {
    const I = f.current?.player, he = m.current ?? (I?.state === "valmis" ? I.position() : H);
    Fe(), m.current = he > 0 ? he : null, ie(he), A("tyhja");
  }
  async function Ot() {
    if (g.current) return;
    _("");
    const I = f.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    j.current && f.current && !P && st();
    const he = We();
    if (!he) return;
    const { context: se, player: ue } = he;
    if (P) {
      ie(ue.pause()), K(!1);
      return;
    }
    const fe = se.state === "running" ? Promise.resolve() : uy(se);
    ae(""), E(!1);
    const xe = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: O.backing, guitar: O.guitar, vocals: O.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof zl ? ue.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
        ae(Et ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ue.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), E(Et);
        return;
      }
      if (tt !== "valmis") return;
      De(ue.duration);
    }
    if (await fe, xe !== k.current) return;
    if (j.current) {
      _("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (se.state !== "running") {
      ae(`Ääni ei käynnistynyt (Web Audio: ${se.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || x.current.status() === "stalled") {
      if (!await Je(se, xe) || xe !== k.current) return;
      if (j.current) {
        _("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    m.current !== null && (ue.seek(m.current), m.current = null);
    let Oe = ue.position();
    if (Oe >= ue.duration - 0.05 && (Oe = 0), !ue.play(Oe)) {
      ae("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    ie(Oe), K(!0);
  }
  async function at() {
    if (cn) {
      await Ot();
      return;
    }
    const I = i.current, he = o.current, se = u.current;
    if (!I || !he || !se) return;
    if (P) {
      ge();
      return;
    }
    ae("");
    const ue = m.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && ue >= I.duration - 0.05 && $e(0), Pe(I), S === "webaudio") {
      const Oe = ee.current ??= new Pv(), tt = Oe.unlock() && [I, he, se].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), he.muted = !G, se.muted = !Te, oe(!0, void 0, yv);
    const fe = ++d.current;
    G || he.pause(), Te || se.pause();
    const xe = [I, ...G ? [he] : [], ...Te ? [se] : []];
    if (!uf(xe)) {
      xv(xe);
      const Oe = await jv(xe, gv, () => fe !== d.current);
      if (Oe === "ohitettu" || fe !== d.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (h.current.hold(performance.now() + ah), await Promise.all(xe.map((Oe) => Oe.play())), fe !== d.current) return;
      if (h.current.hold(performance.now() + ah), oe(), K(!0), S === "webaudio" && ee.current?.routed(I)) {
        const Oe = ee.current;
        setTimeout(() => {
          fe === d.current && Oe.state !== "running" && ae(`Ääni ei käynnistynyt (Web Audio: ${Oe.state}). Pysäytä ja soita uudelleen.${Oe.lastError ? " " + Oe.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (fe !== d.current) return;
      ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function Ve(I, he, se) {
    if (!I) return;
    if (I.muted = !he, !he) {
      I.pause();
      return;
    }
    !i.current || !P || (oe(!0, I), I.play().catch(() => ae(se + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function it(I) {
    me(I), Ae(X, { guitar: I }), Ve(o.current, I, "Kitararaita");
  }
  function _t(I) {
    Z(I), Ae(X, { vocals: I }), Ve(u.current, I, "Lauluraita");
  }
  return b.useEffect(() => {
    const I = () => {
      document.hidden && ge();
    };
    return document.addEventListener("visibilitychange", I), () => {
      document.removeEventListener("visibilitychange", I), d.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), ee.current?.close(), Fe();
    };
  }, []), b.useEffect(() => {
    if (!cn) return;
    const I = x.current, he = () => {
      I.reset(), document.hidden && f.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", he);
    const se = wy(), ue = () => {
      se?.state === "interrupted" && f.current && (j.current = !0);
    };
    se?.addEventListener?.("statechange", ue);
    const fe = setInterval(() => {
      const xe = f.current;
      if (!xe || document.hidden || xe.context.state !== "running" || g.current) {
        I.reset();
        return;
      }
      I.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || I.status(sy) !== "stalled") && (v.current = !0, ie(xe.player.pause()), K(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(fe), document.removeEventListener("visibilitychange", he), se?.removeEventListener?.("statechange", ue);
    };
  }, []), b.useEffect(() => {
    Ae();
  }, [z]), b.useEffect(() => {
    f.current?.player.setLoop(re);
  }, [re]), b.useEffect(() => {
    if (!cn || !P) return;
    let I = 0, he = "", se = 0;
    const ue = () => {
      const fe = f.current?.player;
      if (fe?.playing) {
        const xe = fe.audiblePosition(), Oe = mu(xe, z), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== he || vt - se > 250) && (he = tt, se = vt, ie(xe));
      }
      I = requestAnimationFrame(ue);
    };
    return I = requestAnimationFrame(ue), () => cancelAnimationFrame(I);
  }, [P, z]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Oppimispolut" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "KAPPALEHARJOITTELU · MALLIKAPPALE 01" }),
    /* @__PURE__ */ a.jsx("h2", { id: "song-journey-title", children: "Yksi sointu, kaksi askelta" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead song-lead", children: "Avaa sointukartta nähdäksesi soinnut ja sanat tai harjoitellaksesi sointuja muistista. Voit myös mykistää mallikitaran tai laulun ja toistaa kappaletta looppina." }),
    /* @__PURE__ */ a.jsxs("label", { className: "song-version", htmlFor: "song-version-select", children: [
      /* @__PURE__ */ a.jsx("span", { children: "Versio" }),
      /* @__PURE__ */ a.jsxs(
        "select",
        {
          id: "song-version-select",
          value: z,
          onChange: (I) => we(I.target.value),
          children: [
            /* @__PURE__ */ a.jsx("option", { value: "normal", children: "Normaali versio" }),
            /* @__PURE__ */ a.jsx("option", { value: "acoustic", children: "Akustinen versio" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-lesson song-player", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Kappaleen soitin" }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          O.label,
          " · ",
          O.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          at();
        }, children: P ? "■ Tauko" : D === "ladataan" || D === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: be > 0 ? be : 1,
            step: 0.1,
            value: Math.min(H, be > 0 ? be : 1),
            disabled: be <= 0,
            onChange: (I) => $e(Number(I.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          Fh(H),
          " / ",
          Fh(be)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: G,
              onChange: (I) => it(I.target.checked)
            }
          ),
          " Kitara kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: Te,
              onChange: (I) => _t(I.target.checked)
            }
          ),
          " Laulu kuuluu"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: re,
              onChange: (I) => U(I.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": S, children: [
          /* @__PURE__ */ a.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ a.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            X > 0 && /* @__PURE__ */ a.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            X > 50 && /* @__PURE__ */ a.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: X,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": X + " %",
              onChange: (I) => ye(Number(I.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            X,
            " %"
          ] })
        ] })
      ] }),
      ve && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: ve }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: O.download, download: O.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          O.label,
          ", koko kappale · ",
          O.downloadSize
        ] })
      ] }),
      ne && /* @__PURE__ */ a.jsxs("p", { className: "backing-error", role: "alert", children: [
        ne,
        w && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: Sy(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      C && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: C }),
      cn && V && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(yy, { state: D, read: () => {
        const I = f.current?.player;
        return I instanceof zl ? { status: I.downloadStatus, state: I.state } : null;
      } }),
      !cn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: O.backing,
            preload: "metadata",
            loop: re,
            onLoadedMetadata: (I) => {
              I.currentTarget === i.current && (De(I.currentTarget.duration), Pe(I.currentTarget));
            },
            onProgress: (I) => Pe(I.currentTarget),
            onCanPlay: (I) => Pe(I.currentTarget),
            onTimeUpdate: (I) => Be(I.currentTarget),
            onEnded: (I) => {
              I.currentTarget !== i.current || I.currentTarget.loop || (m.current = null, o.current?.pause(), u.current?.pause(), K(!1), ie(I.currentTarget.duration));
            },
            onPause: (I) => {
              I.currentTarget === i.current && K(!1);
            },
            onError: () => ae(O.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          z + "-backing"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: o,
            src: O.guitar,
            preload: "metadata",
            muted: !G,
            loop: re,
            onLoadedMetadata: () => {
              i.current?.paused && oe(!0);
            },
            onError: () => ae(O.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          z + "-guitar"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: u,
            src: O.vocals,
            preload: "metadata",
            muted: !Te,
            loop: re,
            onLoadedMetadata: () => {
              i.current?.paused && oe(!0);
            },
            onError: () => ae(O.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          z + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: de, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), ce((he) => !he);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Ok, { version: z, position: H, loop: re, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((he) => !he);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Dk, { open: Q })
    ] })
  ] });
}
const ru = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, La = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), Af = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, su = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function My(r, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${su(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function Pf({ frame: r, threshold: i }) {
  const o = r?.rms ?? 0, u = hr(o), d = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${La(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${dh(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${dh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function by({ mic: r, frame: i, heard: o, s: u, now: d }) {
  const h = mf(r.phase, i), m = o && d - o.at < 1500 ? o : null, f = h === "pitch" || h === "untuned" || m ? m ? `Kuulen: ${ze(m.midi, u.flats, !0)} · ${Af(m.cents)} senttiä${m.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : h === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : h === "silent" ? "Kuuntelen… soita sävel" : ru[h];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${h}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: f }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(Pf, { frame: i, threshold: u.minRms })
  ] });
}
function _y({ mic: r, frame: i, heard: o, accepted: u, now: d, s: h, change: m, devices: f, locked: k, calibrating: x, calibration: v, onTest: g, onStop: j, onCalibrate: C }) {
  const _ = b.useId(), w = mf(r.phase, i), E = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", D = r.phase === "on", A = o && d - o.at < 1500 ? o : null, V = A && (w === "pitch" || w === "untuned"), B = D && (i?.peak ?? 0) >= 0.98, z = r.phase === "error" ? [] : My(w, h, r.info, B), Y = !h.device || f.some((P) => P.deviceId === h.device), O = (P, K) => m({ ...h, [P]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${_}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${_}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: h.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : ru[w],
      w === "pitch" && A ? ` ${ze(A.midi, h.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${su(r.info)}.` : r.phase === "error" ? r.error : ru[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    D && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          su(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Pf, { frame: i, threshold: h.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            La(Math.max(-60, hr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: A ? ze(A.midi, h.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: A ? `${La(A.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: A ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Af(A.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${A.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, A.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: A ? `${Math.round(A.clarity * 100)} %` : i?.clarity !== void 0 && w === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(h.clarity * 100)} %` : "–" })
      ] })
    ] }),
    D && u && d - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, h.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && D && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: z.map((P) => /* @__PURE__ */ a.jsx("li", { children: P }, P)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      E ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: j, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: h.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      E && D && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: x, onClick: C, children: x ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${_}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${_}-device`, value: h.device, onChange: (P) => O("device", P.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !Y && /* @__PURE__ */ a.jsx("option", { value: h.device, children: "Aiemmin valittu laite" }),
              f.map((P, K) => /* @__PURE__ */ a.jsx("option", { value: P.deviceId, children: P.label || `Äänitulo ${K + 1}` }, P.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-rms`, children: [
              "Äänikynnys · ",
              La(hr(h.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: h.minRms, onChange: (P) => O("minRms", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(h.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: h.clarity, onChange: (P) => O("clarity", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-stability`, children: [
              "Vakaa sävel vähintään · ",
              h.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-stability`, type: "range", min: "120", max: "800", step: "20", value: h.stability, onChange: (P) => O("stability", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${_}-cents`, children: [
              "Vireen toleranssi · ±",
              h.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${_}-cents`, type: "range", min: "10", max: "45", step: "1", value: h.cents, onChange: (P) => O("cents", Number(P.target.value)) })
          ] })
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          f.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
const Ay = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : bi[r.mode === "caged" ? "maj" : r.chord].tones, Dh = (r, i) => Ay(r).find(([o]) => o === i)?.[1], Lf = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Py = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function Ly(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Ry(r, i, o, u, d) {
  return i.choices === "degree" ? `Oikein! ${rs(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : Lf(r) ? `Oikein! ${i.degree}. aste on ${rs(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${ze(i.reference, r.flats, !0)} → ${i.name} on ${ss[i.interval]} ${Py(i)}.` : r.mode === "notes" ? o === "board" && d ? `Oikein! ${ze(d.midi, r.flats)} on ${Vh[d.string]}: ${_i(d.fret)}.` : `Oikein! Soitit sävelen ${ze(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Oy(r, i, o, u, d) {
  if (o === "note") return `Ei ${ze(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Dh(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const h = Ye(d.midi) === Ye(i.midi);
  if (r.mode === "notes")
    return d.string !== i.position.string ? `Tuo on ${tn[d.string]}-kieli. Etsi sävel ${lu[i.position.string]}.` : h ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(d.midi, r.flats)}. Etsi ${i.name}.`;
  if (Lf(r)) {
    const m = Ye(d.midi - r.root), f = Dh(r, m), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return f ? h && i.check === "pitch" && d.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : h ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${rs(r.root, m, f)} eli ${f}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(d.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return h ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(d.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function $y(r, i, o) {
  const u = ze(o, r.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function Rf(r, i = !1) {
  const o = r.split(":"), u = (m) => Number(o[m]), d = (...m) => m.every((f) => Number.isInteger(u(f))), h = (m, f) => tn[m] ? `${tn[m]}-kieli, ${_i(f)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? h(u(1), u(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : d(1, 2) && h(u(1), u(2)) ? `Kuule ja toista: ${h(u(1), u(2))}` : null;
    case "interval":
      return d(1) && ss[u(1)] ? `${ss[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const m = o[2];
      if (!d(1, 3) || !bi[m]) return null;
      const f = bi[m].tones.find(([k]) => k === u(3))?.[1];
      return f ? `${Kh(u(1), m)}: ${f}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const m = Ke.SCALES[o[2]];
      if (!d(1) || !m) return null;
      const f = `${ci(u(1))}-${m.name}`;
      if (o.length === 5 && d(3)) {
        const k = Ke.scaleNotes(m).find(([x]) => x === u(3))?.[1];
        return k ? `${f}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return d(3, 4) && h(u(3), u(4)) ? `${f}: ${h(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!d(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const m = `${ci(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && d(3)) {
        const f = bi.maj.tones.find(([k]) => k === u(3))?.[1];
        return f ? `${m}: ${f}. aste` : null;
      }
      return d(3, 4) && h(u(3), u(4)) ? `${m}: ${h(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function Bh(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, d, h, ...m] = i.split(":");
    return !m.length || !["solo", "guided"].includes(h) ? [] : [{ key: i, input: u, check: d, guided: h === "guided", item: m.join(":"), mode: m[0], stat: o }];
  });
}
const au = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Iy = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Fy(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${or(r.mode)}${r.hints ? ` · ${Ia[r.hints].title}` : ""} · ${i} · keskimäärin ${au(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function Dy({ store: r, s: i, locked: o, changed: u }) {
  const [d, h] = b.useState(""), m = b.useRef(null), { recent: f, sessions: k, stats: x } = r.data, v = Ai(i), g = Wh(i), j = [...new Set(f.map((A) => A.mode))].map((A) => {
    const V = f.filter((B) => B.mode === A);
    return { mode: A, ...Wl(V), last: Math.max(...V.map((B) => B.at)) };
  }).sort((A, V) => V.last - A.last), C = Bh(x).filter((A) => !A.guided && A.mode === i.mode && A.input === v && A.check === g && A.stat.attempts >= 3).map((A) => ({ ...A, score: uu(A.stat), text: Rf(A.item, i.flats) })).filter((A) => A.text && A.score < 0.8).sort((A, V) => A.score - V.score).slice(0, 5), _ = Bh(x).reduce((A, V) => A + V.stat.attempts, 0);
  function w() {
    const A = new Blob([JSON.stringify(r.data, null, 2)], { type: "application/json" }), V = URL.createObjectURL(A), B = document.createElement("a");
    B.href = V, B.download = "musiikin-kartta-harjoittelu.json", B.click(), setTimeout(() => URL.revokeObjectURL(V), 1e3);
  }
  async function E(A) {
    if (A)
      try {
        const V = await A.text();
        if (_ && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(V), h(r.warning ? "" : "Varmuuskopio palautettu."), u();
      } catch {
        h("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        m.current && (m.current.value = "");
      }
  }
  async function D() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (await r.clearProgress(), h(r.warning ? "" : "Harjoitustulokset poistettu."), u());
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    _ === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        _,
        " vastattua kysymystä · ",
        k.length,
        " harjoituskertaa. ",
        /* @__PURE__ */ a.jsx("strong", { children: "Itsenäisesti" }),
        " tarkoittaa vastausta ilman vihjettä, ",
        /* @__PURE__ */ a.jsx("strong", { children: "heti oikein" }),
        " oikeaa vastausta ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", children: /* @__PURE__ */ a.jsxs("table", { className: "summary-table", children: [
        /* @__PURE__ */ a.jsx("caption", { children: "Viimeisimmät vastaukset harjoituksittain" }),
        /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Harjoitus" }),
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Vastauksia" }),
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Itsenäisesti heti oikein" }),
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Vihjeen kanssa" }),
          /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Keskiaika" })
        ] }) }),
        /* @__PURE__ */ a.jsx("tbody", { children: j.map((A) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: or(A.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: A.count }),
          /* @__PURE__ */ a.jsx("td", { children: A.solo ? `${A.soloFirst}/${A.solo} · ${Math.round(A.soloFirst / A.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: A.guided }),
          /* @__PURE__ */ a.jsx("td", { children: au(A.ms / A.count) })
        ] }, A.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    C.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        or(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: C.map((A) => /* @__PURE__ */ a.jsxs("li", { children: [
        A.text,
        " · viime aikoina ",
        Math.round(ls(A.stat) * 100),
        " % heti oikein · ",
        au(us(A.stat))
      ] }, A.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: _ ? `Harjoituksessa ${or(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Iy[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(qp, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: x, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((A) => /* @__PURE__ */ a.jsx("li", { children: Fy(A) }, A.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: w, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => m.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: m, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (A) => {
          E(A.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !_, onClick: D, children: "Poista harjoitustulokset" })
      ] }),
      d && /* @__PURE__ */ a.jsx("p", { role: "status", children: d })
    ] }),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function By() {
  try {
    return new Zd(localStorage, navigator.locks);
  } catch {
    return new Zd();
  }
}
const zh = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), zy = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Vy = [0, 2, 4, 5, 7, 9, 11];
function Ky(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Uy() {
  const [r] = b.useState(By), [i, o] = b.useState(() => Bp(location.search, r.data.settings)), [, u] = b.useReducer((R) => R + 1, 0);
  b.useEffect(() => r.subscribe(u), [r]);
  const d = b.useRef(null), h = b.useRef(new qv()), m = b.useRef(new hs()), f = b.useRef(0), k = b.useRef(), x = b.useRef(), v = b.useRef(null), g = b.useRef(0), j = b.useRef(null), C = b.useRef(i);
  C.current = i;
  const [_, w] = b.useState({ phase: "off", purpose: "none" }), E = b.useRef(_), D = (R) => {
    E.current = R, w(R);
  }, [A, V] = b.useState(null), [B, z] = b.useState(null), [Y, O] = b.useState(null), [P, K] = b.useState(0), [G, me] = b.useState([]), [Te, Z] = b.useState(!1), [re, U] = b.useState(!1), [de, ce] = b.useState(""), [Q, le] = b.useState("info"), [X, T] = b.useState(""), [S, ee] = b.useState(0), [ve, _e] = b.useState([]), [H, ie] = b.useState([]), [be, De] = b.useState(null), [ne, ae] = b.useState(!1), [oe, Se] = b.useState(""), [Ae, ye] = b.useState(""), [ge, we] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : Sf(R.get("kappale")) ? "songs" : cv(R.get("polku"));
  }), [$e, Pe] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.get("polku") === "otelauta" && R.get("harjoitus") === "savelten-etsinta";
  });
  function Be() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.set("harjoitus", "savelten-etsinta"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), Pe(!0);
  }
  function We() {
    const R = new URL(location.href);
    R.searchParams.set("polku", "otelauta"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash), Pe(!1);
  }
  function Fe() {
    we(null), Pe(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Je = () => {
    Iv().then(me).catch(() => {
    });
  };
  function st() {
    clearTimeout(x.current), v.current = null, ae(!1);
  }
  function Ot() {
    V(null), z(null), O(null);
  }
  function at() {
    h.current.stop(), st(), D({ phase: "off", purpose: "none" }), Ot();
  }
  async function Ve(R) {
    if (h.current.active && E.current.phase === "on")
      return st(), D({ ...E.current, purpose: R }), h.current.rearm(), !0;
    D({ phase: "requesting", purpose: R }), Ot();
    try {
      const ke = await h.current.start(C.current.device, {
        ...zh(C.current),
        onFrame: (Xe) => he.current.frame(Xe),
        onStableNote: (Xe) => he.current.stable(Xe)
      }, () => he.current.lost());
      return ke ? (D({ phase: "on", purpose: R, info: ke }), Je(), !0) : !1;
    } catch (ke) {
      return D({ phase: "error", purpose: "none", error: Zv(ke) }), !1;
    }
  }
  function it(R) {
    v.current?.push(R.rms);
    const ke = performance.now();
    ke - g.current < 66 || (g.current = ke, V(R), K(ke), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: ke }));
  }
  function _t(R) {
    E.current.purpose === "test" ? O(R) : E.current.purpose === "round" && Bt(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = E.current.purpose === "round";
    st(), Ot(), D({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ke = d.current;
    R && ke && ["active", "feedback", "paused"].includes(ke.phase) && (Oe(), U(!1), ke.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const he = b.useRef({ frame: it, stable: _t, lost: I });
  he.current = { frame: it, stable: _t, lost: I };
  function se(R) {
    const ke = os(R), Xe = ke.device !== C.current.device;
    r.settings(ke, C.current), C.current = ke, o(ke), T(""), h.current.active && (Xe && E.current.purpose === "test" ? (at(), Ve("test")) : h.current.setOptions(zh(ke)));
  }
  function ue(R) {
    ye(""), d.current = null, Pe(!1), we(R);
  }
  function fe() {
    Se(""), Ve("test");
  }
  function xe() {
    E.current.phase !== "on" || E.current.purpose !== "test" || (st(), v.current = [], ae(!0), Se("Mitataan taustakohinaa kolme sekuntia. Älä soita."), x.current = setTimeout(() => {
      const R = v.current ?? [];
      if (st(), R.length < 10) {
        Se("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ke, noise: Xe, loud: xt } = ek(R);
      se({ ...C.current, minRms: ke }), Se(`Taustakohina on ${Math.round(hr(Xe))} dB ja äänikynnys nyt ${Math.round(hr(ke))} dB. ${xt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    f.current++, clearTimeout(k.current), m.current.stop();
  }
  function tt(R, ke) {
    const Xe = [...R.results], xt = Date.now();
    return (nt) => {
      const Nt = nt === void 0 ? Xe : Xe.filter((jt) => jt.at > nt);
      if (!Nt.length) return null;
      const fn = Wl(Nt);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: fn.count,
        first: fn.first,
        ms: fn.ms,
        solo: fn.solo,
        soloFirst: fn.soloFirst,
        hints: R.settings.hints,
        at: xt,
        complete: ke
      };
    };
  }
  async function vt(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    Oe();
    const ke = f.current;
    R.pause(), h.current.pause(), U(!0), le("info"), ce("Kuuntele…"), u();
    try {
      await m.current.play(R.question.sound);
    } catch {
      ke === f.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ke !== f.current || d.current !== R || (R.resume(), h.current.resume(), U(!1), ce(""), u());
  }
  async function Et(R) {
    _e([]), ie([]), De(null), T(""), ee(R.hintLevel), h.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Tn() {
    const R = C.current, ke = Hl(R);
    if (ke) {
      T(ke);
      return;
    }
    Oe();
    const Xe = f.current;
    if (T(""), Se(""), ye(""), Ea(R)) {
      Z(!0);
      const nt = await Ve("round");
      if (Xe !== f.current) return;
      if (Z(!1), !nt) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else E.current.phase !== "off" && at();
    const xt = new uv(
      R,
      () => r.data.stats,
      (nt) => {
        r.record(nt, tt(xt, !1));
      }
    );
    try {
      xt.start();
    } catch (nt) {
      E.current.purpose === "round" && at(), T(nt instanceof Error ? nt.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = xt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(xt);
  }
  function nn() {
    Oe(), Z(!1), at();
  }
  function Bt(R, ke, Xe, xt = 0) {
    const nt = d.current, Nt = nt?.question;
    if (!nt || !Nt || nt.phase !== "active") return;
    const fn = nt.answer(R, ke, Xe, xt);
    if (fn !== "ignored") {
      if (fn === "candidate")
        De(R), le("bad"), ce($y(nt.settings, Nt, R));
      else if (fn === "wrong")
        Xe ? _e((jt) => [...jt, Xe]) : ie((jt) => [...jt, R]), le("bad"), ce(Oy(nt.settings, Nt, ke, R, Xe));
      else if (De(null), le("good"), ce(Ry(nt.settings, Nt, ke, R, Xe)), nt.settings.advance) {
        const jt = f.current;
        k.current = setTimeout(() => {
          jt === f.current && Mn();
        }, ke === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function Mn() {
    const R = d.current;
    if (!(!R || R.phase !== "feedback")) {
      Oe();
      try {
        R.next();
      } catch (ke) {
        fi(!1), T(ke instanceof Error ? ke.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        fi(!0);
        return;
      }
      await Et(R);
    }
  }
  function fi(R = !1) {
    Oe(), U(!1), Z(!1), (E.current.purpose === "round" || E.current.phase === "requesting") && at();
    const ke = d.current, Xe = f.current;
    ke?.stop(), De(null), ee(0), _e([]), ie([]), T("");
    const xt = () => {
      Xe === f.current && (ye(R ? "complete" : "stopped"), le("info"), ce(""), u());
    }, nt = ke && r.session(tt(ke, R));
    nt ? nt.then(xt) : xt();
  }
  function pr() {
    const R = d.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), U(!1), R.pause();
    const ke = E.current.purpose === "round";
    ke && at(), le("info"), ce(`Harjoitus on tauolla.${ke ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function fs() {
    const R = d.current;
    if (!R || R.phase !== "paused" || re) return;
    Oe();
    const ke = f.current;
    if (T(""), Ea(R.settings)) {
      Z(!0);
      const Xe = await Ve("round");
      if (ke !== f.current) return;
      if (Z(!1), !Xe) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), ce(""), u(), R.phase === "active" && (h.current.rearm(), R.question?.sound.length && await vt(R));
  }
  function vr(R) {
    const ke = d.current;
    !ke || ke.phase !== "active" || (ke.useHint(R), ee(R), u());
  }
  const mi = b.useRef({ hidden: () => {
  }, restored: () => {
  } });
  mi.current = {
    hidden: () => {
      const R = d.current;
      R && ["active", "feedback"].includes(R.phase) || re ? pr() : E.current.phase !== "off" && E.current.phase !== "error" && (Oe(), Z(!1), at());
    },
    restored: () => {
      Z(!1), U(!1), D({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, b.useEffect(() => {
    Je();
    const R = () => Je();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const ke = () => {
      f.current++, clearTimeout(k.current), clearTimeout(x.current), h.current.stop(), m.current.stop(), Xv(), d.current?.pause();
    }, Xe = () => {
      document.hidden && mi.current.hidden();
    }, xt = (nt) => {
      nt.persisted && mi.current.restored();
    };
    return document.addEventListener("visibilitychange", Xe), window.addEventListener("pagehide", ke), window.addEventListener("pageshow", xt), () => {
      ke(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Xe), window.removeEventListener("pagehide", ke), window.removeEventListener("pageshow", xt);
    };
  }, []);
  const Li = b.useRef(null), pi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${re}`;
  b.useEffect(() => {
    const R = d.current, ke = j.current, Xe = document.activeElement;
    !R || !ke || !(Xe === document.body || ke.contains(Xe)) || (R.phase === "feedback" ? Li.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !re && (Xe === document.body || Xe === Li.current) && ke.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [pi]);
  const He = d.current, rt = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = rt ? He.settings : i, kt = rt ? He.question : void 0, Ut = !!kt && !!He?.answered, hn = rt && He.phase === "paused" && !re && !Ut, Bn = rt && He.phase === "active" && !re, kr = rt ? null : Hl(i), yr = rt || Te, ms = Pi(lt), bn = tv(lt), zn = kt && !Ut ? S : 0, Ri = kt ? lv(lt, kt, Ut ? 2 : zn) : { marks: [], text: "" }, ps = [...new Map([...Ri.marks, ...Ut ? [] : ve.map((R) => ({ ...R, label: ze(R.midi, lt.flats), kind: "wrong" }))].map((R) => [qe(R), R])).values()], vs = rt && Ea(lt), ks = !!kt && !hn && (kt.choices === "position" || ps.length > 0), At = He ? Wl(He.results) : null, ys = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", gs = He && !rt ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [Ba, ht] = Ky(lt), Vn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ a.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ a.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), xn = r.data.notice === "hints-default" && /* @__PURE__ */ a.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
    /* @__PURE__ */ a.jsxs("p", { children: [
      /* @__PURE__ */ a.jsx("strong", { children: "Harjoittelutapa on muuttunut." }),
      " Oikea kohta ei enää näy heti kysymyksen alussa: tapa on nyt ",
      /* @__PURE__ */ a.jsx("em", { children: "Testaa osaamistasi" }),
      ", ja vihjeen saa pyytämällä. Aiemmat tuloksesi ja muut asetuksesi ovat tallessa. Jos haluat vihjeet takaisin, valitse ",
      /* @__PURE__ */ a.jsx("em", { children: "Opettele" }),
      " tai ",
      /* @__PURE__ */ a.jsx("em", { children: "Vähennä vihjeitä" }),
      "."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
      r.dismissNotice(), u();
    }, children: "Selvä" })
  ] });
  return !rt && ge === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx(hv, { onSelect: ue })
  ] }) : !rt && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx(vk, { onBack: Fe })
  ] }) : !rt && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    $e ? /* @__PURE__ */ a.jsx(kk, { onBack: We }) : /* @__PURE__ */ a.jsx(fv, { onBack: Fe, onNotes: Be })
  ] }) : !rt && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx(xk, { onBack: Fe })
  ] }) : !rt && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx(Ty, { onBack: Fe })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Ba, children: [
      "Lue tämän harjoituksen teoria: ",
      ht,
      " →"
    ] }) }),
    ge !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        rt && fi(), Fe();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: ge === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: ge === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    rt ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: or(lt.mode) }),
      " · ",
      nh(lt)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(ih, { s: i, change: se, locked: yr, problem: kr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(ih, { s: i, change: se, locked: yr, problem: kr })
    ] }),
    !rt && (ge === "legacy" || Ea(i)) && /* @__PURE__ */ a.jsx(
      _y,
      {
        mic: _,
        frame: A,
        heard: B,
        accepted: Y,
        now: P,
        s: i,
        change: se,
        devices: G,
        locked: Te,
        calibrating: ne,
        calibration: oe,
        onTest: fe,
        onStop: at,
        onCalibrate: xe
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: j, onClickCapture: (R) => {
      R.detail > 1 && R.target.closest(".practice-board button, .answer-choices button") && R.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: or(lt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: rt ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${Ia[lt.hints].title}${ys}${He.phase === "paused" && !re ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !rt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        He && He.results.length > 0 && At ? /* @__PURE__ */ a.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ a.jsx("h3", { children: Ae === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
          /* @__PURE__ */ a.jsxs("dl", { children: [
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Itsenäisesti heti oikein" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-solo", children: At.solo ? `${At.soloFirst} / ${At.solo}` : "–" })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Vihjeen kanssa" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-guided", children: At.guided })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Keskimääräinen aika" }),
              /* @__PURE__ */ a.jsx("dd", { children: zy(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          gs.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(gs.map((R) => Rf(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: nh(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !!kr, onClick: () => {
          Tn();
        }, children: He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      rt && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: hn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: hn ? "Kysymys palaa näkyviin, kun jatkat." : re ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Ly(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        vs && /* @__PURE__ */ a.jsx(by, { mic: _, frame: A, heard: B, s: lt, now: P }),
        kt.choices === "note" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (R, ke) => ke) : Vy).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !Bn || H.includes(R), onClick: () => Bt(R, "note"), children: ze(R, lt.flats) }, R)) }),
        kt.choices === "degree" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : bi[lt.chord].tones).map(([R, ke]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !Bn || H.includes(R), onClick: () => Bt(R, "degree"), children: ke }, R)) }),
        ks && /* @__PURE__ */ a.jsx(
          di,
          {
            area: bn,
            marks: ps,
            disabled: !Bn || kt.choices !== "position" || lt.input === "mic",
            onAnswer: (R) => Bt(R.midi, "board", R),
            caption: ms.fixed === "shape" ? `${lt.shape}-muodon alue` : ms.fixed === "box" ? `Boksin ${lt.box} alue` : "Otelauta"
          }
        ),
        !Ut && !hn && zn > 0 && Ri.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Ri.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: de }),
        be !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), ce("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        X && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: X }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Li, onClick: () => {
            Mn();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Ut && !re && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            zn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => vr(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            zn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => vr(2), children: "Näytä vastaus" }),
            zn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Bn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !re ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Te, onClick: () => {
            fs();
          }, children: Te ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: pr, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => fi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && lt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: At?.count ? `Vastattu ${At.count} · itsenäisesti heti oikein ${At.soloFirst}/${At.solo}${At.guided ? ` · vihjeen kanssa ${At.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !rt && X && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: X })
    ] }),
    !rt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: zp(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(Dy, { store: r, s: i, locked: yr, changed: () => {
        const R = os(r.data.settings);
        C.current = R, o(R), u();
      } }),
      /* @__PURE__ */ a.jsxs("details", { className: "privacy", children: [
        /* @__PURE__ */ a.jsx("summary", { children: "Miten tunnistus ja tallennus toimivat?" }),
        /* @__PURE__ */ a.jsx("p", { children: "Mikrofoni käynnistyy vain, kun painat Testaa mikrofoni tai aloitat harjoituksen, jossa vastaat soittamalla. Ääntä ei tallenneta eikä lähetetä palvelimelle. Mikrofoni on auki kierroksen ajan ja sulkeutuu tauolla, kierroksen lopussa, testin lopettamisessa, välilehden piilottamisessa ja sivulta poistuttaessa." }),
        /* @__PURE__ */ a.jsx("p", { children: "Mikrofoni tunnistaa sävelkorkeuden, ei kieltä, nauhaa tai kokonaista sointuotetta. Sävel hyväksytään vastaukseksi, kun sen voimakkuus, selkeys, vire ja vakaus ylittävät asetetut rajat. Uusi vastaus vaatii uuden näppäyksen tai kielten vaimentamisen. Tehtävästä eriävää havaintoa ei kirjata virheeksi ilman omaa vahvistustasi, koska se voi olla ylä-ääni tai toisen kielen resonanssi." }),
        /* @__PURE__ */ a.jsx("p", { children: "Tulokset ja asetukset ovat vain tämän selaimen localStorage-tallennuksessa. Selaintietojen tyhjentäminen poistaa ne. Oppaan lukumerkinnät säilyvät erillisinä. Mikrofoni tarvitsee HTTPS-yhteyden tai paikallisen localhost-osoitteen." }),
        /* @__PURE__ */ a.jsxs("p", { children: [
          "Tunnistus on sovitettu ",
          /* @__PURE__ */ a.jsx("a", { href: "https://github.com/dmb1107/fretecho", children: "FretEchosta" }),
          " (MIT) ja käyttää Pitchyä. ",
          /* @__PURE__ */ a.jsx("a", { href: "harjoittelija/vendor/FretEcho-LICENSE.txt", children: "FretEchon lisenssi" }),
          " · ",
          /* @__PURE__ */ a.jsx("a", { href: "assets/harjoittelija/THIRD-PARTY-NOTICES.txt", children: "Riippuvuuksien lisenssit" }),
          "."
        ] })
      ] })
    ] })
  ] });
}
Mp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Uy, {}));
//# sourceMappingURL=app.js.map
