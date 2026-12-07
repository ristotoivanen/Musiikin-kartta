function Yp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Fl = { exports: {} }, os = {}, Dl = { exports: {} }, Ue = {};
var uf;
function Jp() {
  if (uf) return Ue;
  uf = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.provider"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function x(T) {
    return T === null || typeof T != "object" ? null : (T = g && T[g] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var w = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, N = {};
  function E(T, S, ee) {
    this.props = T, this.context = S, this.refs = N, this.updater = ee || w;
  }
  E.prototype.isReactComponent = {}, E.prototype.setState = function(T, S) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, S, "setState");
  }, E.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function M() {
  }
  M.prototype = E.prototype;
  function $(T, S, ee) {
    this.props = T, this.context = S, this.refs = N, this.updater = ee || w;
  }
  var V = $.prototype = new M();
  V.constructor = $, b(V, E.prototype), V.isPureReactComponent = !0;
  var B = Array.isArray, z = Object.prototype.hasOwnProperty, Z = { current: null }, I = { key: !0, ref: !0, __self: !0, __source: !0 };
  function P(T, S, ee) {
    var ke, _e = {}, H = null, ie = null;
    if (S != null) for (ke in S.ref !== void 0 && (ie = S.ref), S.key !== void 0 && (H = "" + S.key), S) z.call(S, ke) && !I.hasOwnProperty(ke) && (_e[ke] = S[ke]);
    var Me = arguments.length - 2;
    if (Me === 1) _e.children = ee;
    else if (1 < Me) {
      for (var De = Array(Me), ne = 0; ne < Me; ne++) De[ne] = arguments[ne + 2];
      _e.children = De;
    }
    if (T && T.defaultProps) for (ke in Me = T.defaultProps, Me) _e[ke] === void 0 && (_e[ke] = Me[ke]);
    return { $$typeof: r, type: T, key: H, ref: ie, props: _e, _owner: Z.current };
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
  function X(T, S) {
    return typeof T == "object" && T !== null && T.key != null ? me("" + T.key) : S.toString(36);
  }
  function re(T, S, ee, ke, _e) {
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
    if (ie) return ie = T, _e = _e(ie), T = ke === "" ? "." + X(ie, 0) : ke, B(_e) ? (ee = "", T != null && (ee = T.replace(Te, "$&/") + "/"), re(_e, S, ee, "", function(ne) {
      return ne;
    })) : _e != null && (G(_e) && (_e = K(_e, ee + (!_e.key || ie && ie.key === _e.key ? "" : ("" + _e.key).replace(Te, "$&/") + "/") + T)), S.push(_e)), 1;
    if (ie = 0, ke = ke === "" ? "." : ke + ":", B(T)) for (var Me = 0; Me < T.length; Me++) {
      H = T[Me];
      var De = ke + X(H, Me);
      ie += re(H, S, ee, De, _e);
    }
    else if (De = x(T), typeof De == "function") for (T = De.call(T), Me = 0; !(H = T.next()).done; ) H = H.value, De = ke + X(H, Me++), ie += re(H, S, ee, De, _e);
    else if (H === "object") throw S = String(T), Error("Objects are not valid as a React child (found: " + (S === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : S) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function U(T, S, ee) {
    if (T == null) return T;
    var ke = [], _e = 0;
    return re(T, ke, "", "", function(H) {
      return S.call(ee, H, _e++);
    }), ke;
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
  var ce = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Q, ReactCurrentOwner: Z };
  function J() {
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
  } }, Ue.Component = E, Ue.Fragment = o, Ue.Profiler = c, Ue.PureComponent = $, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = J, Ue.cloneElement = function(T, S, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ke = b({}, T.props), _e = T.key, H = T.ref, ie = T._owner;
    if (S != null) {
      if (S.ref !== void 0 && (H = S.ref, ie = Z.current), S.key !== void 0 && (_e = "" + S.key), T.type && T.type.defaultProps) var Me = T.type.defaultProps;
      for (De in S) z.call(S, De) && !I.hasOwnProperty(De) && (ke[De] = S[De] === void 0 && Me !== void 0 ? Me[De] : S[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) ke.children = ee;
    else if (1 < De) {
      Me = Array(De);
      for (var ne = 0; ne < De; ne++) Me[ne] = arguments[ne + 2];
      ke.children = Me;
    }
    return { $$typeof: r, type: T.type, key: _e, ref: H, props: ke, _owner: ie };
  }, Ue.createContext = function(T) {
    return T = { $$typeof: h, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: d, _context: T }, T.Consumer = T;
  }, Ue.createElement = P, Ue.createFactory = function(T) {
    var S = P.bind(null, T);
    return S.type = T, S;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Ue.isValidElement = G, Ue.lazy = function(T) {
    return { $$typeof: v, _payload: { _status: -1, _result: T }, _init: de };
  }, Ue.memo = function(T, S) {
    return { $$typeof: y, type: T, compare: S === void 0 ? null : S };
  }, Ue.startTransition = function(T) {
    var S = Q.transition;
    Q.transition = {};
    try {
      T();
    } finally {
      Q.transition = S;
    }
  }, Ue.unstable_act = J, Ue.useCallback = function(T, S) {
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
var cf;
function bu() {
  return cf || (cf = 1, Dl.exports = Jp()), Dl.exports;
}
var df;
function Xp() {
  if (df) return os;
  df = 1;
  var r = bu(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, d = { key: !0, ref: !0, __self: !0, __source: !0 };
  function h(m, k, y) {
    var v, g = {}, x = null, w = null;
    y !== void 0 && (x = "" + y), k.key !== void 0 && (x = "" + k.key), k.ref !== void 0 && (w = k.ref);
    for (v in k) u.call(k, v) && !d.hasOwnProperty(v) && (g[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: m, key: x, ref: w, props: g, _owner: c.current };
  }
  return os.Fragment = o, os.jsx = h, os.jsxs = h, os;
}
var ff;
function Zp() {
  return ff || (ff = 1, Fl.exports = Xp()), Fl.exports;
}
var a = Zp(), A = bu(), Ra = {}, Bl = { exports: {} }, Jt = {}, zl = { exports: {} }, Vl = {};
var hf;
function qp() {
  return hf || (hf = 1, (function(r) {
    function i(Q, le) {
      var J = Q.length;
      Q.push(le);
      e: for (; 0 < J; ) {
        var T = J - 1 >>> 1, S = Q[T];
        if (0 < c(S, le)) Q[T] = le, Q[J] = S, J = T;
        else break e;
      }
    }
    function o(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function u(Q) {
      if (Q.length === 0) return null;
      var le = Q[0], J = Q.pop();
      if (J !== le) {
        Q[0] = J;
        e: for (var T = 0, S = Q.length, ee = S >>> 1; T < ee; ) {
          var ke = 2 * (T + 1) - 1, _e = Q[ke], H = ke + 1, ie = Q[H];
          if (0 > c(_e, J)) H < S && 0 > c(ie, _e) ? (Q[T] = ie, Q[H] = J, T = H) : (Q[T] = _e, Q[ke] = J, T = ke);
          else if (H < S && 0 > c(ie, J)) Q[T] = ie, Q[H] = J, T = H;
          else break e;
        }
      }
      return le;
    }
    function c(Q, le) {
      var J = Q.sortIndex - le.sortIndex;
      return J !== 0 ? J : Q.id - le.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      r.unstable_now = function() {
        return d.now();
      };
    } else {
      var h = Date, m = h.now();
      r.unstable_now = function() {
        return h.now() - m;
      };
    }
    var k = [], y = [], v = 1, g = null, x = 3, w = !1, b = !1, N = !1, E = typeof setTimeout == "function" ? setTimeout : null, M = typeof clearTimeout == "function" ? clearTimeout : null, $ = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function V(Q) {
      for (var le = o(y); le !== null; ) {
        if (le.callback === null) u(y);
        else if (le.startTime <= Q) u(y), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = o(y);
      }
    }
    function B(Q) {
      if (N = !1, V(Q), !b) if (o(k) !== null) b = !0, de(z);
      else {
        var le = o(y);
        le !== null && ce(B, le.startTime - Q);
      }
    }
    function z(Q, le) {
      b = !1, N && (N = !1, M(P), P = -1), w = !0;
      var J = x;
      try {
        for (V(le), g = o(k); g !== null && (!(g.expirationTime > le) || Q && !me()); ) {
          var T = g.callback;
          if (typeof T == "function") {
            g.callback = null, x = g.priorityLevel;
            var S = T(g.expirationTime <= le);
            le = r.unstable_now(), typeof S == "function" ? g.callback = S : g === o(k) && u(k), V(le);
          } else u(k);
          g = o(k);
        }
        if (g !== null) var ee = !0;
        else {
          var ke = o(y);
          ke !== null && ce(B, ke.startTime - le), ee = !1;
        }
        return ee;
      } finally {
        g = null, x = J, w = !1;
      }
    }
    var Z = !1, I = null, P = -1, K = 5, G = -1;
    function me() {
      return !(r.unstable_now() - G < K);
    }
    function Te() {
      if (I !== null) {
        var Q = r.unstable_now();
        G = Q;
        var le = !0;
        try {
          le = I(!0, Q);
        } finally {
          le ? X() : (Z = !1, I = null);
        }
      } else Z = !1;
    }
    var X;
    if (typeof $ == "function") X = function() {
      $(Te);
    };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), U = re.port2;
      re.port1.onmessage = Te, X = function() {
        U.postMessage(null);
      };
    } else X = function() {
      E(Te, 0);
    };
    function de(Q) {
      I = Q, Z || (Z = !0, X());
    }
    function ce(Q, le) {
      P = E(function() {
        Q(r.unstable_now());
      }, le);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, r.unstable_continueExecution = function() {
      b || w || (b = !0, de(z));
    }, r.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, r.unstable_getFirstCallbackNode = function() {
      return o(k);
    }, r.unstable_next = function(Q) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var le = 3;
          break;
        default:
          le = x;
      }
      var J = x;
      x = le;
      try {
        return Q();
      } finally {
        x = J;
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
      var J = x;
      x = Q;
      try {
        return le();
      } finally {
        x = J;
      }
    }, r.unstable_scheduleCallback = function(Q, le, J) {
      var T = r.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? T + J : T) : J = T, Q) {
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
      return S = J + S, Q = { id: v++, callback: le, priorityLevel: Q, startTime: J, expirationTime: S, sortIndex: -1 }, J > T ? (Q.sortIndex = J, i(y, Q), o(k) === null && Q === o(y) && (N ? (M(P), P = -1) : N = !0, ce(B, J - T))) : (Q.sortIndex = S, i(k, Q), b || w || (b = !0, de(z))), Q;
    }, r.unstable_shouldYield = me, r.unstable_wrapCallback = function(Q) {
      var le = x;
      return function() {
        var J = x;
        x = le;
        try {
          return Q.apply(this, arguments);
        } finally {
          x = J;
        }
      };
    };
  })(Vl)), Vl;
}
var mf;
function ev() {
  return mf || (mf = 1, zl.exports = qp()), zl.exports;
}
var pf;
function tv() {
  if (pf) return Jt;
  pf = 1;
  var r = bu(), i = ev();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function d(e, t) {
    h(e, t), h(e + "Capture", t);
  }
  function h(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, y = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function x(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : y.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function w(e, t, n, s) {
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
  function b(e, t, n, s) {
    if (t === null || typeof t > "u" || w(e, t, n, s)) return !0;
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
  function N(e, t, n, s, l, f, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = f, this.removeEmptyString = p;
  }
  var E = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    E[e] = new N(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    E[t] = new N(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    E[e] = new N(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    E[e] = new N(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    E[e] = new N(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    E[e] = new N(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    E[e] = new N(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    E[e] = new N(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    E[e] = new N(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var M = /[\-:]([a-z])/g;
  function $(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      M,
      $
    );
    E[t] = new N(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(M, $);
    E[t] = new N(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(M, $);
    E[t] = new N(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    E[e] = new N(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), E.xlinkHref = new N("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    E[e] = new N(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function V(e, t, n, s) {
    var l = E.hasOwnProperty(t) ? E[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, s) && (n = null), s || l === null ? x(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var B = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), I = /* @__PURE__ */ Symbol.for("react.fragment"), P = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), G = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), X = /* @__PURE__ */ Symbol.for("react.suspense"), re = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Object.assign, T;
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
  function ke(e, t) {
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
        } catch (D) {
          var s = D;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (D) {
          s = D;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (D) {
          s = D;
        }
        e();
      }
    } catch (D) {
      if (D && s && typeof D.stack == "string") {
        for (var l = D.stack.split(`
`), f = s.stack.split(`
`), p = l.length - 1, j = f.length - 1; 1 <= p && 0 <= j && l[p] !== f[j]; ) j--;
        for (; 1 <= p && 0 <= j; p--, j--) if (l[p] !== f[j]) {
          if (p !== 1 || j !== 1)
            do
              if (p--, j--, 0 > j || l[p] !== f[j]) {
                var C = `
` + l[p].replace(" at new ", " at ");
                return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
              }
            while (1 <= p && 0 <= j);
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
        return e = ke(e.type, !1), e;
      case 11:
        return e = ke(e.type.render, !1), e;
      case 1:
        return e = ke(e.type, !0), e;
      default:
        return "";
    }
  }
  function H(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case I:
        return "Fragment";
      case Z:
        return "Portal";
      case K:
        return "Profiler";
      case P:
        return "StrictMode";
      case X:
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
  function ne(e) {
    var t = De(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), s = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, f = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(p) {
        s = "" + p, f.call(this, p);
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
  function we(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Ae(e, t) {
    var n = t.checked;
    return J({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ye(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    n = Me(t.value != null ? t.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && V(e, "checked", t, !1);
  }
  function Se(e, t) {
    ge(e, t);
    var n = Me(t.value), s = t.type;
    if (n != null) s === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && Pe(e, t.type, Me(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
    (t !== "number" || we(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Be = Array.isArray;
  function We(e, t, n, s) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && s && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Me(n), t = null, l = 0; l < e.length; l++) {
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
    return J({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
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
    e._wrapperState = { initialValue: Me(n) };
  }
  function st(e, t) {
    var n = Me(t.value), s = Me(t.defaultValue);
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
  var nt, _t = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, s, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, s, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (nt = nt || document.createElement("div"), nt.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = nt.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function F(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var fe = {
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
  Object.keys(fe).forEach(function(e) {
    se.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), fe[t] = fe[e];
    });
  });
  function ue(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || fe.hasOwnProperty(e) && fe[e] ? ("" + t).trim() : t + "px";
  }
  function he(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var s = n.indexOf("--") === 0, l = ue(n, t[n], s);
      n === "float" && (n = "cssFloat"), s ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var xe = J({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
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
  function bn(e) {
    if (e = Gr(e)) {
      if (typeof Tn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Ys(t), Tn(e.stateNode, e.type, t));
    }
  }
  function vi(e) {
    nn ? Bt ? Bt.push(e) : Bt = [e] : nn = e;
  }
  function Er() {
    if (nn) {
      var e = nn, t = Bt;
      if (Bt = nn = null, bn(e), t) for (e = 0; e < t.length; e++) bn(t[e]);
    }
  }
  function Es(e, t) {
    return e(t);
  }
  function Nr() {
  }
  var ki = !1;
  function Bi(e, t, n) {
    if (ki) return e(t, n);
    ki = !0;
    try {
      return Es(e, t, n);
    } finally {
      ki = !1, (nn !== null || Bt !== null) && (Nr(), Er());
    }
  }
  function yi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Ys(n);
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
  if (m) try {
    var it = {};
    Object.defineProperty(it, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", it, it), window.removeEventListener("test", it, it);
  } catch {
    He = !1;
  }
  function lt(e, t, n, s, l, f, p, j, C) {
    var D = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, D);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Ut = null, fn = !1, zn = null, Cr = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function Tr(e, t, n, s, l, f, p, j, C) {
    kt = !1, Ut = null, lt.apply(Cr, arguments);
  }
  function Ns(e, t, n, s, l, f, p, j, C) {
    if (Tr.apply(this, arguments), kt) {
      if (kt) {
        var D = Ut;
        kt = !1, Ut = null;
      } else throw Error(o(198));
      fn || (fn = !0, zn = D);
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
  function Vn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function zi(e) {
    if (Mn(e) !== e) throw Error(o(188));
  }
  function Cs(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Mn(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, s = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var f = l.alternate;
      if (f === null) {
        if (s = l.return, s !== null) {
          n = s;
          continue;
        }
        break;
      }
      if (l.child === f.child) {
        for (f = l.child; f; ) {
          if (f === n) return zi(l), e;
          if (f === s) return zi(l), t;
          f = f.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = f;
      else {
        for (var p = !1, j = l.child; j; ) {
          if (j === n) {
            p = !0, n = l, s = f;
            break;
          }
          if (j === s) {
            p = !0, s = l, n = f;
            break;
          }
          j = j.sibling;
        }
        if (!p) {
          for (j = f.child; j; ) {
            if (j === n) {
              p = !0, n = f, s = l;
              break;
            }
            if (j === s) {
              p = !0, s = f, n = l;
              break;
            }
            j = j.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function Ts(e) {
    return e = Cs(e), e !== null ? bs(e) : null;
  }
  function bs(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = bs(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var At = i.unstable_scheduleCallback, Ms = i.unstable_cancelCallback, _s = i.unstable_shouldYield, io = i.unstable_requestPaint, ft = i.unstable_now, Kn = i.unstable_getCurrentPriorityLevel, gn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, pe = i.unstable_NormalPriority, Ze = i.unstable_LowPriority, jt = i.unstable_IdlePriority, rt = null, Nt = null;
  function Un(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(rt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var gt = Math.clz32 ? Math.clz32 : hm, gi = Math.log, Vi = Math.LN2;
  function hm(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (gi(e) / Vi | 0) | 0;
  }
  var As = 64, Ps = 4194304;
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
  function Ls(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0, l = e.suspendedLanes, f = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var j = p & ~l;
      j !== 0 ? s = br(j) : (f &= p, f !== 0 && (s = br(f)));
    } else p = n & ~l, p !== 0 ? s = br(p) : f !== 0 && (s = br(f));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, f = t & -t, l >= f || l === 16 && (f & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - gt(t), l = 1 << n, s |= e[n], t &= ~l;
    return s;
  }
  function mm(e, t) {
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
  function pm(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, f = e.pendingLanes; 0 < f; ) {
      var p = 31 - gt(f), j = 1 << p, C = l[p];
      C === -1 ? ((j & n) === 0 || (j & s) !== 0) && (l[p] = mm(j, t)) : C <= t && (e.expiredLanes |= j), f &= ~j;
    }
  }
  function ro(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function Du() {
    var e = As;
    return As <<= 1, (As & 4194240) === 0 && (As = 64), e;
  }
  function so(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Mr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - gt(t), e[t] = n;
  }
  function vm(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - gt(n), f = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~f;
    }
  }
  function ao(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - gt(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var et = 0;
  function Bu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var zu, oo, Vu, Ku, Uu, lo = !1, Rs = [], Hn = null, Gn = null, Wn = null, _r = /* @__PURE__ */ new Map(), Ar = /* @__PURE__ */ new Map(), Qn = [], km = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Hu(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Hn = null;
        break;
      case "dragenter":
      case "dragleave":
        Gn = null;
        break;
      case "mouseover":
      case "mouseout":
        Wn = null;
        break;
      case "pointerover":
      case "pointerout":
        _r.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ar.delete(t.pointerId);
    }
  }
  function Pr(e, t, n, s, l, f) {
    return e === null || e.nativeEvent !== f ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: f, targetContainers: [l] }, t !== null && (t = Gr(t), t !== null && oo(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function ym(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Hn = Pr(Hn, e, t, n, s, l), !0;
      case "dragenter":
        return Gn = Pr(Gn, e, t, n, s, l), !0;
      case "mouseover":
        return Wn = Pr(Wn, e, t, n, s, l), !0;
      case "pointerover":
        var f = l.pointerId;
        return _r.set(f, Pr(_r.get(f) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return f = l.pointerId, Ar.set(f, Pr(Ar.get(f) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function Gu(e) {
    var t = xi(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Vn(n), t !== null) {
            e.blockedOn = t, Uu(e.priority, function() {
              Vu(n);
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
  function Os(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = co(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        vt = s, n.target.dispatchEvent(s), vt = null;
      } else return t = Gr(n), t !== null && oo(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Wu(e, t, n) {
    Os(e) && n.delete(t);
  }
  function gm() {
    lo = !1, Hn !== null && Os(Hn) && (Hn = null), Gn !== null && Os(Gn) && (Gn = null), Wn !== null && Os(Wn) && (Wn = null), _r.forEach(Wu), Ar.forEach(Wu);
  }
  function Lr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, lo || (lo = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, gm)));
  }
  function Rr(e) {
    function t(l) {
      return Lr(l, e);
    }
    if (0 < Rs.length) {
      Lr(Rs[0], e);
      for (var n = 1; n < Rs.length; n++) {
        var s = Rs[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Hn !== null && Lr(Hn, e), Gn !== null && Lr(Gn, e), Wn !== null && Lr(Wn, e), _r.forEach(t), Ar.forEach(t), n = 0; n < Qn.length; n++) s = Qn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Qn.length && (n = Qn[0], n.blockedOn === null); ) Gu(n), n.blockedOn === null && Qn.shift();
  }
  var Ki = B.ReactCurrentBatchConfig, $s = !0;
  function xm(e, t, n, s) {
    var l = et, f = Ki.transition;
    Ki.transition = null;
    try {
      et = 1, uo(e, t, n, s);
    } finally {
      et = l, Ki.transition = f;
    }
  }
  function jm(e, t, n, s) {
    var l = et, f = Ki.transition;
    Ki.transition = null;
    try {
      et = 4, uo(e, t, n, s);
    } finally {
      et = l, Ki.transition = f;
    }
  }
  function uo(e, t, n, s) {
    if ($s) {
      var l = co(e, t, n, s);
      if (l === null) bo(e, t, s, Is, n), Hu(e, s);
      else if (ym(l, e, t, n, s)) s.stopPropagation();
      else if (Hu(e, s), t & 4 && -1 < km.indexOf(e)) {
        for (; l !== null; ) {
          var f = Gr(l);
          if (f !== null && zu(f), f = co(e, t, n, s), f === null && bo(e, t, s, Is, n), f === l) break;
          l = f;
        }
        l !== null && s.stopPropagation();
      } else bo(e, t, s, null, n);
    }
  }
  var Is = null;
  function co(e, t, n, s) {
    if (Is = null, e = Et(s), e = xi(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Vn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Is = e, null;
  }
  function Qu(e) {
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
          case gn:
            return 1;
          case R:
            return 4;
          case pe:
          case Ze:
            return 16;
          case jt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Yn = null, fo = null, Fs = null;
  function Yu() {
    if (Fs) return Fs;
    var e, t = fo, n = t.length, s, l = "value" in Yn ? Yn.value : Yn.textContent, f = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[f - s]; s++) ;
    return Fs = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Ds(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Bs() {
    return !0;
  }
  function Ju() {
    return !1;
  }
  function Xt(e) {
    function t(n, s, l, f, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = f, this.target = p, this.currentTarget = null;
      for (var j in e) e.hasOwnProperty(j) && (n = e[j], this[j] = n ? n(f) : f[j]);
      return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? Bs : Ju, this.isPropagationStopped = Ju, this;
    }
    return J(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Bs);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Bs);
    }, persist: function() {
    }, isPersistent: Bs }), t;
  }
  var Ui = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ho = Xt(Ui), Or = J({}, Ui, { view: 0, detail: 0 }), wm = Xt(Or), mo, po, $r, zs = J({}, Or, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ko, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== $r && ($r && e.type === "mousemove" ? (mo = e.screenX - $r.screenX, po = e.screenY - $r.screenY) : po = mo = 0, $r = e), mo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : po;
  } }), Xu = Xt(zs), Sm = J({}, zs, { dataTransfer: 0 }), Em = Xt(Sm), Nm = J({}, Or, { relatedTarget: 0 }), vo = Xt(Nm), Cm = J({}, Ui, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Tm = Xt(Cm), bm = J({}, Ui, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Mm = Xt(bm), _m = J({}, Ui, { data: 0 }), Zu = Xt(_m), Am = {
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
  }, Pm = {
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
  }, Lm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Rm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Lm[e]) ? !!t[e] : !1;
  }
  function ko() {
    return Rm;
  }
  var Om = J({}, Or, { key: function(e) {
    if (e.key) {
      var t = Am[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ds(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Pm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ko, charCode: function(e) {
    return e.type === "keypress" ? Ds(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ds(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), $m = Xt(Om), Im = J({}, zs, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), qu = Xt(Im), Fm = J({}, Or, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ko }), Dm = Xt(Fm), Bm = J({}, Ui, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), zm = Xt(Bm), Vm = J({}, zs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Km = Xt(Vm), Um = [9, 13, 27, 32], yo = m && "CompositionEvent" in window, Ir = null;
  m && "documentMode" in document && (Ir = document.documentMode);
  var Hm = m && "TextEvent" in window && !Ir, ec = m && (!yo || Ir && 8 < Ir && 11 >= Ir), tc = " ", nc = !1;
  function ic(e, t) {
    switch (e) {
      case "keyup":
        return Um.indexOf(t.keyCode) !== -1;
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
  function rc(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Hi = !1;
  function Gm(e, t) {
    switch (e) {
      case "compositionend":
        return rc(t);
      case "keypress":
        return t.which !== 32 ? null : (nc = !0, tc);
      case "textInput":
        return e = t.data, e === tc && nc ? null : e;
      default:
        return null;
    }
  }
  function Wm(e, t) {
    if (Hi) return e === "compositionend" || !yo && ic(e, t) ? (e = Yu(), Fs = fo = Yn = null, Hi = !1, e) : null;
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
        return ec && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Qm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function sc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Qm[e.type] : t === "textarea";
  }
  function ac(e, t, n, s) {
    vi(s), t = Gs(t, "onChange"), 0 < t.length && (n = new ho("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var Fr = null, Dr = null;
  function Ym(e) {
    Ec(e, 0);
  }
  function Vs(e) {
    var t = Ji(e);
    if (oe(t)) return e;
  }
  function Jm(e, t) {
    if (e === "change") return t;
  }
  var oc = !1;
  if (m) {
    var go;
    if (m) {
      var xo = "oninput" in document;
      if (!xo) {
        var lc = document.createElement("div");
        lc.setAttribute("oninput", "return;"), xo = typeof lc.oninput == "function";
      }
      go = xo;
    } else go = !1;
    oc = go && (!document.documentMode || 9 < document.documentMode);
  }
  function uc() {
    Fr && (Fr.detachEvent("onpropertychange", cc), Dr = Fr = null);
  }
  function cc(e) {
    if (e.propertyName === "value" && Vs(Dr)) {
      var t = [];
      ac(t, Dr, e, Et(e)), Bi(Ym, t);
    }
  }
  function Xm(e, t, n) {
    e === "focusin" ? (uc(), Fr = t, Dr = n, Fr.attachEvent("onpropertychange", cc)) : e === "focusout" && uc();
  }
  function Zm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Vs(Dr);
  }
  function qm(e, t) {
    if (e === "click") return Vs(t);
  }
  function ep(e, t) {
    if (e === "input" || e === "change") return Vs(t);
  }
  function tp(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : tp;
  function Br(e, t) {
    if (hn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), s = Object.keys(t);
    if (n.length !== s.length) return !1;
    for (s = 0; s < n.length; s++) {
      var l = n[s];
      if (!k.call(t, l) || !hn(e[l], t[l])) return !1;
    }
    return !0;
  }
  function dc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function fc(e, t) {
    var n = dc(e);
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
      n = dc(n);
    }
  }
  function hc(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? hc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function mc() {
    for (var e = window, t = we(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = we(e.document);
    }
    return t;
  }
  function jo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function np(e) {
    var t = mc(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && hc(n.ownerDocument.documentElement, n)) {
      if (s !== null && jo(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, f = Math.min(s.start, l);
          s = s.end === void 0 ? f : Math.min(s.end, l), !e.extend && f > s && (l = s, s = f, f = l), l = fc(n, f);
          var p = fc(
            n,
            s
          );
          l && p && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), f > s ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var ip = m && "documentMode" in document && 11 >= document.documentMode, Gi = null, wo = null, zr = null, So = !1;
  function pc(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    So || Gi == null || Gi !== we(s) || (s = Gi, "selectionStart" in s && jo(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), zr && Br(zr, s) || (zr = s, s = Gs(wo, "onSelect"), 0 < s.length && (t = new ho("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Gi)));
  }
  function Ks(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Wi = { animationend: Ks("Animation", "AnimationEnd"), animationiteration: Ks("Animation", "AnimationIteration"), animationstart: Ks("Animation", "AnimationStart"), transitionend: Ks("Transition", "TransitionEnd") }, Eo = {}, vc = {};
  m && (vc = document.createElement("div").style, "AnimationEvent" in window || (delete Wi.animationend.animation, delete Wi.animationiteration.animation, delete Wi.animationstart.animation), "TransitionEvent" in window || delete Wi.transitionend.transition);
  function Us(e) {
    if (Eo[e]) return Eo[e];
    if (!Wi[e]) return e;
    var t = Wi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in vc) return Eo[e] = t[n];
    return e;
  }
  var kc = Us("animationend"), yc = Us("animationiteration"), gc = Us("animationstart"), xc = Us("transitionend"), jc = /* @__PURE__ */ new Map(), wc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Jn(e, t) {
    jc.set(e, t), d(t, [e]);
  }
  for (var No = 0; No < wc.length; No++) {
    var Co = wc[No], rp = Co.toLowerCase(), sp = Co[0].toUpperCase() + Co.slice(1);
    Jn(rp, "on" + sp);
  }
  Jn(kc, "onAnimationEnd"), Jn(yc, "onAnimationIteration"), Jn(gc, "onAnimationStart"), Jn("dblclick", "onDoubleClick"), Jn("focusin", "onFocus"), Jn("focusout", "onBlur"), Jn(xc, "onTransitionEnd"), h("onMouseEnter", ["mouseout", "mouseover"]), h("onMouseLeave", ["mouseout", "mouseover"]), h("onPointerEnter", ["pointerout", "pointerover"]), h("onPointerLeave", ["pointerout", "pointerover"]), d("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), d("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), d("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), d("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), d("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Vr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), ap = new Set("cancel close invalid load scroll toggle".split(" ").concat(Vr));
  function Sc(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, Ns(s, t, void 0, e), e.currentTarget = null;
  }
  function Ec(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var f = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var j = s[p], C = j.instance, D = j.currentTarget;
          if (j = j.listener, C !== f && l.isPropagationStopped()) break e;
          Sc(l, j, D), f = C;
        }
        else for (p = 0; p < s.length; p++) {
          if (j = s[p], C = j.instance, D = j.currentTarget, j = j.listener, C !== f && l.isPropagationStopped()) break e;
          Sc(l, j, D), f = C;
        }
      }
    }
    if (fn) throw e = zn, fn = !1, zn = null, e;
  }
  function ut(e, t) {
    var n = t[Ro];
    n === void 0 && (n = t[Ro] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (Nc(t, e, 2, !1), n.add(s));
  }
  function To(e, t, n) {
    var s = 0;
    t && (s |= 4), Nc(n, e, s, t);
  }
  var Hs = "_reactListening" + Math.random().toString(36).slice(2);
  function Kr(e) {
    if (!e[Hs]) {
      e[Hs] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (ap.has(n) || To(n, !1, e), To(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Hs] || (t[Hs] = !0, To("selectionchange", !1, t));
    }
  }
  function Nc(e, t, n, s) {
    switch (Qu(t)) {
      case 1:
        var l = xm;
        break;
      case 4:
        l = jm;
        break;
      default:
        l = uo;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function bo(e, t, n, s, l) {
    var f = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var p = s.tag;
      if (p === 3 || p === 4) {
        var j = s.stateNode.containerInfo;
        if (j === l || j.nodeType === 8 && j.parentNode === l) break;
        if (p === 4) for (p = s.return; p !== null; ) {
          var C = p.tag;
          if ((C === 3 || C === 4) && (C = p.stateNode.containerInfo, C === l || C.nodeType === 8 && C.parentNode === l)) return;
          p = p.return;
        }
        for (; j !== null; ) {
          if (p = xi(j), p === null) return;
          if (C = p.tag, C === 5 || C === 6) {
            s = f = p;
            continue e;
          }
          j = j.parentNode;
        }
      }
      s = s.return;
    }
    Bi(function() {
      var D = f, Y = Et(n), q = [];
      e: {
        var W = jc.get(e);
        if (W !== void 0) {
          var ve = ho, Ee = e;
          switch (e) {
            case "keypress":
              if (Ds(n) === 0) break e;
            case "keydown":
            case "keyup":
              ve = $m;
              break;
            case "focusin":
              Ee = "focus", ve = vo;
              break;
            case "focusout":
              Ee = "blur", ve = vo;
              break;
            case "beforeblur":
            case "afterblur":
              ve = vo;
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
              ve = Xu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ve = Em;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ve = Dm;
              break;
            case kc:
            case yc:
            case gc:
              ve = Tm;
              break;
            case xc:
              ve = zm;
              break;
            case "scroll":
              ve = wm;
              break;
            case "wheel":
              ve = Km;
              break;
            case "copy":
            case "cut":
            case "paste":
              ve = Mm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ve = qu;
          }
          var Ce = (t & 4) !== 0, yt = !Ce && e === "scroll", L = Ce ? W !== null ? W + "Capture" : null : W;
          Ce = [];
          for (var _ = D, O; _ !== null; ) {
            O = _;
            var te = O.stateNode;
            if (O.tag === 5 && te !== null && (O = te, L !== null && (te = yi(_, L), te != null && Ce.push(Ur(_, te, O)))), yt) break;
            _ = _.return;
          }
          0 < Ce.length && (W = new ve(W, Ee, null, n, Y), q.push({ event: W, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (W = e === "mouseover" || e === "pointerover", ve = e === "mouseout" || e === "pointerout", W && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (xi(Ee) || Ee[_n])) break e;
          if ((ve || W) && (W = Y.window === Y ? Y : (W = Y.ownerDocument) ? W.defaultView || W.parentWindow : window, ve ? (Ee = n.relatedTarget || n.toElement, ve = D, Ee = Ee ? xi(Ee) : null, Ee !== null && (yt = Mn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (ve = null, Ee = D), ve !== Ee)) {
            if (Ce = Xu, te = "onMouseLeave", L = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = qu, te = "onPointerLeave", L = "onPointerEnter", _ = "pointer"), yt = ve == null ? W : Ji(ve), O = Ee == null ? W : Ji(Ee), W = new Ce(te, _ + "leave", ve, n, Y), W.target = yt, W.relatedTarget = O, te = null, xi(Y) === D && (Ce = new Ce(L, _ + "enter", Ee, n, Y), Ce.target = O, Ce.relatedTarget = yt, te = Ce), yt = te, ve && Ee) t: {
              for (Ce = ve, L = Ee, _ = 0, O = Ce; O; O = Qi(O)) _++;
              for (O = 0, te = L; te; te = Qi(te)) O++;
              for (; 0 < _ - O; ) Ce = Qi(Ce), _--;
              for (; 0 < O - _; ) L = Qi(L), O--;
              for (; _--; ) {
                if (Ce === L || L !== null && Ce === L.alternate) break t;
                Ce = Qi(Ce), L = Qi(L);
              }
              Ce = null;
            }
            else Ce = null;
            ve !== null && Cc(q, W, ve, Ce, !1), Ee !== null && yt !== null && Cc(q, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (W = D ? Ji(D) : window, ve = W.nodeName && W.nodeName.toLowerCase(), ve === "select" || ve === "input" && W.type === "file") var be = Jm;
          else if (sc(W)) if (oc) be = ep;
          else {
            be = Zm;
            var Le = Xm;
          }
          else (ve = W.nodeName) && ve.toLowerCase() === "input" && (W.type === "checkbox" || W.type === "radio") && (be = qm);
          if (be && (be = be(e, D))) {
            ac(q, be, n, Y);
            break e;
          }
          Le && Le(e, W, D), e === "focusout" && (Le = W._wrapperState) && Le.controlled && W.type === "number" && Pe(W, "number", W.value);
        }
        switch (Le = D ? Ji(D) : window, e) {
          case "focusin":
            (sc(Le) || Le.contentEditable === "true") && (Gi = Le, wo = D, zr = null);
            break;
          case "focusout":
            zr = wo = Gi = null;
            break;
          case "mousedown":
            So = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            So = !1, pc(q, n, Y);
            break;
          case "selectionchange":
            if (ip) break;
          case "keydown":
          case "keyup":
            pc(q, n, Y);
        }
        var Re;
        if (yo) e: {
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
        else Hi ? ic(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (ec && n.locale !== "ko" && (Hi || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && Hi && (Re = Yu()) : (Yn = Y, fo = "value" in Yn ? Yn.value : Yn.textContent, Hi = !0)), Le = Gs(D, Ie), 0 < Le.length && (Ie = new Zu(Ie, e, null, n, Y), q.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = rc(n), Re !== null && (Ie.data = Re)))), (Re = Hm ? Gm(e, n) : Wm(e, n)) && (D = Gs(D, "onBeforeInput"), 0 < D.length && (Y = new Zu("onBeforeInput", "beforeinput", null, n, Y), q.push({ event: Y, listeners: D }), Y.data = Re));
      }
      Ec(q, t);
    });
  }
  function Ur(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Gs(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, f = l.stateNode;
      l.tag === 5 && f !== null && (l = f, f = yi(e, n), f != null && s.unshift(Ur(e, f, l)), f = yi(e, t), f != null && s.push(Ur(e, f, l))), e = e.return;
    }
    return s;
  }
  function Qi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Cc(e, t, n, s, l) {
    for (var f = t._reactName, p = []; n !== null && n !== s; ) {
      var j = n, C = j.alternate, D = j.stateNode;
      if (C !== null && C === s) break;
      j.tag === 5 && D !== null && (j = D, l ? (C = yi(n, f), C != null && p.unshift(Ur(n, C, j))) : l || (C = yi(n, f), C != null && p.push(Ur(n, C, j)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var op = /\r\n?/g, lp = /\u0000|\uFFFD/g;
  function Tc(e) {
    return (typeof e == "string" ? e : "" + e).replace(op, `
`).replace(lp, "");
  }
  function Ws(e, t, n) {
    if (t = Tc(t), Tc(e) !== t && n) throw Error(o(425));
  }
  function Qs() {
  }
  var Mo = null, _o = null;
  function Ao(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Po = typeof setTimeout == "function" ? setTimeout : void 0, up = typeof clearTimeout == "function" ? clearTimeout : void 0, bc = typeof Promise == "function" ? Promise : void 0, cp = typeof queueMicrotask == "function" ? queueMicrotask : typeof bc < "u" ? function(e) {
    return bc.resolve(null).then(e).catch(dp);
  } : Po;
  function dp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Lo(e, t) {
    var n = t, s = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (s === 0) {
          e.removeChild(l), Rr(t);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
      n = l;
    } while (n);
    Rr(t);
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
  function Mc(e) {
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
  var Yi = Math.random().toString(36).slice(2), xn = "__reactFiber$" + Yi, Hr = "__reactProps$" + Yi, _n = "__reactContainer$" + Yi, Ro = "__reactEvents$" + Yi, fp = "__reactListeners$" + Yi, hp = "__reactHandles$" + Yi;
  function xi(e) {
    var t = e[xn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[xn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Mc(e); e !== null; ) {
          if (n = e[xn]) return n;
          e = Mc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Gr(e) {
    return e = e[xn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ji(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ys(e) {
    return e[Hr] || null;
  }
  var Oo = [], Xi = -1;
  function Zn(e) {
    return { current: e };
  }
  function ct(e) {
    0 > Xi || (e.current = Oo[Xi], Oo[Xi] = null, Xi--);
  }
  function ot(e, t) {
    Xi++, Oo[Xi] = e.current, e.current = t;
  }
  var qn = {}, $t = Zn(qn), Ht = Zn(!1), ji = qn;
  function Zi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return qn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, f;
    for (f in n) l[f] = t[f];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Gt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Js() {
    ct(Ht), ct($t);
  }
  function _c(e, t, n) {
    if ($t.current !== qn) throw Error(o(168));
    ot($t, t), ot(Ht, n);
  }
  function Ac(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return J({}, n, s);
  }
  function Xs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || qn, ji = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function Pc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = Ac(e, t, ji), s.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var An = null, Zs = !1, $o = !1;
  function Lc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function mp(e) {
    Zs = !0, Lc(e);
  }
  function ei() {
    if (!$o && An !== null) {
      $o = !0;
      var e = 0, t = et;
      try {
        var n = An;
        for (et = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        An = null, Zs = !1;
      } catch (l) {
        throw An !== null && (An = An.slice(e + 1)), At(gn, ei), l;
      } finally {
        et = t, $o = !1;
      }
    }
    return null;
  }
  var qi = [], er = 0, qs = null, ea = 0, rn = [], sn = 0, wi = null, Pn = 1, Ln = "";
  function Si(e, t) {
    qi[er++] = ea, qi[er++] = qs, qs = e, ea = t;
  }
  function Rc(e, t, n) {
    rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = wi, wi = e;
    var s = Pn;
    e = Ln;
    var l = 32 - gt(s) - 1;
    s &= ~(1 << l), n += 1;
    var f = 32 - gt(t) + l;
    if (30 < f) {
      var p = l - l % 5;
      f = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, Pn = 1 << 32 - gt(t) + l | n << l | s, Ln = f + e;
    } else Pn = 1 << f | n << l | s, Ln = e;
  }
  function Io(e) {
    e.return !== null && (Si(e, 1), Rc(e, 1, 0));
  }
  function Fo(e) {
    for (; e === qs; ) qs = qi[--er], qi[er] = null, ea = qi[--er], qi[er] = null;
    for (; e === wi; ) wi = rn[--sn], rn[sn] = null, Ln = rn[--sn], rn[sn] = null, Pn = rn[--sn], rn[sn] = null;
  }
  var Zt = null, qt = null, dt = !1, mn = null;
  function Oc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function $c(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = Xn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = wi !== null ? { id: Pn, overflow: Ln } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Zt = e, qt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Do(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Bo(e) {
    if (dt) {
      var t = qt;
      if (t) {
        var n = t;
        if (!$c(e, t)) {
          if (Do(e)) throw Error(o(418));
          t = Xn(n.nextSibling);
          var s = Zt;
          t && $c(e, t) ? Oc(s, n) : (e.flags = e.flags & -4097 | 2, dt = !1, Zt = e);
        }
      } else {
        if (Do(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, Zt = e;
      }
    }
  }
  function Ic(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function ta(e) {
    if (e !== Zt) return !1;
    if (!dt) return Ic(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ao(e.type, e.memoizedProps)), t && (t = qt)) {
      if (Do(e)) throw Fc(), Error(o(418));
      for (; t; ) Oc(e, t), t = Xn(t.nextSibling);
    }
    if (Ic(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                qt = Xn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        qt = null;
      }
    } else qt = Zt ? Xn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Fc() {
    for (var e = qt; e; ) e = Xn(e.nextSibling);
  }
  function tr() {
    qt = Zt = null, dt = !1;
  }
  function zo(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  var pp = B.ReactCurrentBatchConfig;
  function Wr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, f = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === f ? t.ref : (t = function(p) {
          var j = l.refs;
          p === null ? delete j[f] : j[f] = p;
        }, t._stringRef = f, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function na(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function Dc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Bc(e) {
    function t(L, _) {
      if (e) {
        var O = L.deletions;
        O === null ? (L.deletions = [_], L.flags |= 16) : O.push(_);
      }
    }
    function n(L, _) {
      if (!e) return null;
      for (; _ !== null; ) t(L, _), _ = _.sibling;
      return null;
    }
    function s(L, _) {
      for (L = /* @__PURE__ */ new Map(); _ !== null; ) _.key !== null ? L.set(_.key, _) : L.set(_.index, _), _ = _.sibling;
      return L;
    }
    function l(L, _) {
      return L = li(L, _), L.index = 0, L.sibling = null, L;
    }
    function f(L, _, O) {
      return L.index = O, e ? (O = L.alternate, O !== null ? (O = O.index, O < _ ? (L.flags |= 2, _) : O) : (L.flags |= 2, _)) : (L.flags |= 1048576, _);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function j(L, _, O, te) {
      return _ === null || _.tag !== 6 ? (_ = Pl(O, L.mode, te), _.return = L, _) : (_ = l(_, O), _.return = L, _);
    }
    function C(L, _, O, te) {
      var be = O.type;
      return be === I ? Y(L, _, O.props.children, te, O.key) : _ !== null && (_.elementType === be || typeof be == "object" && be !== null && be.$$typeof === de && Dc(be) === _.type) ? (te = l(_, O.props), te.ref = Wr(L, _, O), te.return = L, te) : (te = Ca(O.type, O.key, O.props, null, L.mode, te), te.ref = Wr(L, _, O), te.return = L, te);
    }
    function D(L, _, O, te) {
      return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== O.containerInfo || _.stateNode.implementation !== O.implementation ? (_ = Ll(O, L.mode, te), _.return = L, _) : (_ = l(_, O.children || []), _.return = L, _);
    }
    function Y(L, _, O, te, be) {
      return _ === null || _.tag !== 7 ? (_ = Ai(O, L.mode, te, be), _.return = L, _) : (_ = l(_, O), _.return = L, _);
    }
    function q(L, _, O) {
      if (typeof _ == "string" && _ !== "" || typeof _ == "number") return _ = Pl("" + _, L.mode, O), _.return = L, _;
      if (typeof _ == "object" && _ !== null) {
        switch (_.$$typeof) {
          case z:
            return O = Ca(_.type, _.key, _.props, null, L.mode, O), O.ref = Wr(L, null, _), O.return = L, O;
          case Z:
            return _ = Ll(_, L.mode, O), _.return = L, _;
          case de:
            var te = _._init;
            return q(L, te(_._payload), O);
        }
        if (Be(_) || le(_)) return _ = Ai(_, L.mode, O, null), _.return = L, _;
        na(L, _);
      }
      return null;
    }
    function W(L, _, O, te) {
      var be = _ !== null ? _.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return be !== null ? null : j(L, _, "" + O, te);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            return O.key === be ? C(L, _, O, te) : null;
          case Z:
            return O.key === be ? D(L, _, O, te) : null;
          case de:
            return be = O._init, W(
              L,
              _,
              be(O._payload),
              te
            );
        }
        if (Be(O) || le(O)) return be !== null ? null : Y(L, _, O, te, null);
        na(L, O);
      }
      return null;
    }
    function ve(L, _, O, te, be) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return L = L.get(O) || null, j(_, L, "" + te, be);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case z:
            return L = L.get(te.key === null ? O : te.key) || null, C(_, L, te, be);
          case Z:
            return L = L.get(te.key === null ? O : te.key) || null, D(_, L, te, be);
          case de:
            var Le = te._init;
            return ve(L, _, O, Le(te._payload), be);
        }
        if (Be(te) || le(te)) return L = L.get(O) || null, Y(_, L, te, be, null);
        na(_, te);
      }
      return null;
    }
    function Ee(L, _, O, te) {
      for (var be = null, Le = null, Re = _, Ie = _ = 0, bt = null; Re !== null && Ie < O.length; Ie++) {
        Re.index > Ie ? (bt = Re, Re = null) : bt = Re.sibling;
        var Xe = W(L, Re, O[Ie], te);
        if (Xe === null) {
          Re === null && (Re = bt);
          break;
        }
        e && Re && Xe.alternate === null && t(L, Re), _ = f(Xe, _, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe, Re = bt;
      }
      if (Ie === O.length) return n(L, Re), dt && Si(L, Ie), be;
      if (Re === null) {
        for (; Ie < O.length; Ie++) Re = q(L, O[Ie], te), Re !== null && (_ = f(Re, _, Ie), Le === null ? be = Re : Le.sibling = Re, Le = Re);
        return dt && Si(L, Ie), be;
      }
      for (Re = s(L, Re); Ie < O.length; Ie++) bt = ve(Re, L, Ie, O[Ie], te), bt !== null && (e && bt.alternate !== null && Re.delete(bt.key === null ? Ie : bt.key), _ = f(bt, _, Ie), Le === null ? be = bt : Le.sibling = bt, Le = bt);
      return e && Re.forEach(function(ui) {
        return t(L, ui);
      }), dt && Si(L, Ie), be;
    }
    function Ce(L, _, O, te) {
      var be = le(O);
      if (typeof be != "function") throw Error(o(150));
      if (O = be.call(O), O == null) throw Error(o(151));
      for (var Le = be = null, Re = _, Ie = _ = 0, bt = null, Xe = O.next(); Re !== null && !Xe.done; Ie++, Xe = O.next()) {
        Re.index > Ie ? (bt = Re, Re = null) : bt = Re.sibling;
        var ui = W(L, Re, Xe.value, te);
        if (ui === null) {
          Re === null && (Re = bt);
          break;
        }
        e && Re && ui.alternate === null && t(L, Re), _ = f(ui, _, Ie), Le === null ? be = ui : Le.sibling = ui, Le = ui, Re = bt;
      }
      if (Xe.done) return n(
        L,
        Re
      ), dt && Si(L, Ie), be;
      if (Re === null) {
        for (; !Xe.done; Ie++, Xe = O.next()) Xe = q(L, Xe.value, te), Xe !== null && (_ = f(Xe, _, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe);
        return dt && Si(L, Ie), be;
      }
      for (Re = s(L, Re); !Xe.done; Ie++, Xe = O.next()) Xe = ve(Re, L, Ie, Xe.value, te), Xe !== null && (e && Xe.alternate !== null && Re.delete(Xe.key === null ? Ie : Xe.key), _ = f(Xe, _, Ie), Le === null ? be = Xe : Le.sibling = Xe, Le = Xe);
      return e && Re.forEach(function(Qp) {
        return t(L, Qp);
      }), dt && Si(L, Ie), be;
    }
    function yt(L, _, O, te) {
      if (typeof O == "object" && O !== null && O.type === I && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            e: {
              for (var be = O.key, Le = _; Le !== null; ) {
                if (Le.key === be) {
                  if (be = O.type, be === I) {
                    if (Le.tag === 7) {
                      n(L, Le.sibling), _ = l(Le, O.props.children), _.return = L, L = _;
                      break e;
                    }
                  } else if (Le.elementType === be || typeof be == "object" && be !== null && be.$$typeof === de && Dc(be) === Le.type) {
                    n(L, Le.sibling), _ = l(Le, O.props), _.ref = Wr(L, Le, O), _.return = L, L = _;
                    break e;
                  }
                  n(L, Le);
                  break;
                } else t(L, Le);
                Le = Le.sibling;
              }
              O.type === I ? (_ = Ai(O.props.children, L.mode, te, O.key), _.return = L, L = _) : (te = Ca(O.type, O.key, O.props, null, L.mode, te), te.ref = Wr(L, _, O), te.return = L, L = te);
            }
            return p(L);
          case Z:
            e: {
              for (Le = O.key; _ !== null; ) {
                if (_.key === Le) if (_.tag === 4 && _.stateNode.containerInfo === O.containerInfo && _.stateNode.implementation === O.implementation) {
                  n(L, _.sibling), _ = l(_, O.children || []), _.return = L, L = _;
                  break e;
                } else {
                  n(L, _);
                  break;
                }
                else t(L, _);
                _ = _.sibling;
              }
              _ = Ll(O, L.mode, te), _.return = L, L = _;
            }
            return p(L);
          case de:
            return Le = O._init, yt(L, _, Le(O._payload), te);
        }
        if (Be(O)) return Ee(L, _, O, te);
        if (le(O)) return Ce(L, _, O, te);
        na(L, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, _ !== null && _.tag === 6 ? (n(L, _.sibling), _ = l(_, O), _.return = L, L = _) : (n(L, _), _ = Pl(O, L.mode, te), _.return = L, L = _), p(L)) : n(L, _);
    }
    return yt;
  }
  var nr = Bc(!0), zc = Bc(!1), ia = Zn(null), ra = null, ir = null, Vo = null;
  function Ko() {
    Vo = ir = ra = null;
  }
  function Uo(e) {
    var t = ia.current;
    ct(ia), e._currentValue = t;
  }
  function Ho(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function rr(e, t) {
    ra = e, Vo = ir = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Wt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Vo !== e) if (e = { context: e, memoizedValue: t, next: null }, ir === null) {
      if (ra === null) throw Error(o(308));
      ir = e, ra.dependencies = { lanes: 0, firstContext: e };
    } else ir = ir.next = e;
    return t;
  }
  var Ei = null;
  function Go(e) {
    Ei === null ? Ei = [e] : Ei.push(e);
  }
  function Vc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Go(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, s);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var ti = !1;
  function Wo(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Kc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function On(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ni(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Qe & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Rn(e, n);
    }
    return l = s.interleaved, l === null ? (t.next = t, Go(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Rn(e, n);
  }
  function sa(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, ao(e, n);
    }
  }
  function Uc(e, t) {
    var n = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, n === s)) {
      var l = null, f = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          f === null ? l = f = p : f = f.next = p, n = n.next;
        } while (n !== null);
        f === null ? l = f = t : f = f.next = t;
      } else l = f = t;
      n = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: f, shared: s.shared, effects: s.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function aa(e, t, n, s) {
    var l = e.updateQueue;
    ti = !1;
    var f = l.firstBaseUpdate, p = l.lastBaseUpdate, j = l.shared.pending;
    if (j !== null) {
      l.shared.pending = null;
      var C = j, D = C.next;
      C.next = null, p === null ? f = D : p.next = D, p = C;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, j = Y.lastBaseUpdate, j !== p && (j === null ? Y.firstBaseUpdate = D : j.next = D, Y.lastBaseUpdate = C));
    }
    if (f !== null) {
      var q = l.baseState;
      p = 0, Y = D = C = null, j = f;
      do {
        var W = j.lane, ve = j.eventTime;
        if ((s & W) === W) {
          Y !== null && (Y = Y.next = {
            eventTime: ve,
            lane: 0,
            tag: j.tag,
            payload: j.payload,
            callback: j.callback,
            next: null
          });
          e: {
            var Ee = e, Ce = j;
            switch (W = t, ve = n, Ce.tag) {
              case 1:
                if (Ee = Ce.payload, typeof Ee == "function") {
                  q = Ee.call(ve, q, W);
                  break e;
                }
                q = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Ce.payload, W = typeof Ee == "function" ? Ee.call(ve, q, W) : Ee, W == null) break e;
                q = J({}, q, W);
                break e;
              case 2:
                ti = !0;
            }
          }
          j.callback !== null && j.lane !== 0 && (e.flags |= 64, W = l.effects, W === null ? l.effects = [j] : W.push(j));
        } else ve = { eventTime: ve, lane: W, tag: j.tag, payload: j.payload, callback: j.callback, next: null }, Y === null ? (D = Y = ve, C = q) : Y = Y.next = ve, p |= W;
        if (j = j.next, j === null) {
          if (j = l.shared.pending, j === null) break;
          W = j, j = W.next, W.next = null, l.lastBaseUpdate = W, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (C = q), l.baseState = C, l.firstBaseUpdate = D, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else f === null && (l.shared.lanes = 0);
      Ti |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function Hc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = n, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Qr = {}, jn = Zn(Qr), Yr = Zn(Qr), Jr = Zn(Qr);
  function Ni(e) {
    if (e === Qr) throw Error(o(174));
    return e;
  }
  function Qo(e, t) {
    switch (ot(Jr, t), ot(Yr, e), ot(jn, Qr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ve(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ve(t, e);
    }
    ct(jn), ot(jn, t);
  }
  function sr() {
    ct(jn), ct(Yr), ct(Jr);
  }
  function Gc(e) {
    Ni(Jr.current);
    var t = Ni(jn.current), n = Ve(t, e.type);
    t !== n && (ot(Yr, e), ot(jn, n));
  }
  function Yo(e) {
    Yr.current === e && (ct(jn), ct(Yr));
  }
  var ht = Zn(0);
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
  var Jo = [];
  function Xo() {
    for (var e = 0; e < Jo.length; e++) Jo[e]._workInProgressVersionPrimary = null;
    Jo.length = 0;
  }
  var la = B.ReactCurrentDispatcher, Zo = B.ReactCurrentBatchConfig, Ci = 0, mt = null, wt = null, Ct = null, ua = !1, Xr = !1, Zr = 0, vp = 0;
  function It() {
    throw Error(o(321));
  }
  function qo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!hn(e[n], t[n])) return !1;
    return !0;
  }
  function el(e, t, n, s, l, f) {
    if (Ci = f, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, la.current = e === null || e.memoizedState === null ? xp : jp, e = n(s, l), Xr) {
      f = 0;
      do {
        if (Xr = !1, Zr = 0, 25 <= f) throw Error(o(301));
        f += 1, Ct = wt = null, t.updateQueue = null, la.current = wp, e = n(s, l);
      } while (Xr);
    }
    if (la.current = fa, t = wt !== null && wt.next !== null, Ci = 0, Ct = wt = mt = null, ua = !1, t) throw Error(o(300));
    return e;
  }
  function tl() {
    var e = Zr !== 0;
    return Zr = 0, e;
  }
  function wn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ct === null ? mt.memoizedState = Ct = e : Ct = Ct.next = e, Ct;
  }
  function on() {
    if (wt === null) {
      var e = mt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = wt.next;
    var t = Ct === null ? mt.memoizedState : Ct.next;
    if (t !== null) Ct = t, wt = e;
    else {
      if (e === null) throw Error(o(310));
      wt = e, e = { memoizedState: wt.memoizedState, baseState: wt.baseState, baseQueue: wt.baseQueue, queue: wt.queue, next: null }, Ct === null ? mt.memoizedState = Ct = e : Ct = Ct.next = e;
    }
    return Ct;
  }
  function qr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function nl(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = wt, l = s.baseQueue, f = n.pending;
    if (f !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = f.next, f.next = p;
      }
      s.baseQueue = l = f, n.pending = null;
    }
    if (l !== null) {
      f = l.next, s = s.baseState;
      var j = p = null, C = null, D = f;
      do {
        var Y = D.lane;
        if ((Ci & Y) === Y) C !== null && (C = C.next = { lane: 0, action: D.action, hasEagerState: D.hasEagerState, eagerState: D.eagerState, next: null }), s = D.hasEagerState ? D.eagerState : e(s, D.action);
        else {
          var q = {
            lane: Y,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          };
          C === null ? (j = C = q, p = s) : C = C.next = q, mt.lanes |= Y, Ti |= Y;
        }
        D = D.next;
      } while (D !== null && D !== f);
      C === null ? p = s : C.next = j, hn(s, t.memoizedState) || (Wt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = C, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        f = l.lane, mt.lanes |= f, Ti |= f, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function il(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, l = n.pending, f = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var p = l = l.next;
      do
        f = e(f, p.action), p = p.next;
      while (p !== l);
      hn(f, t.memoizedState) || (Wt = !0), t.memoizedState = f, t.baseQueue === null && (t.baseState = f), n.lastRenderedState = f;
    }
    return [f, s];
  }
  function Wc() {
  }
  function Qc(e, t) {
    var n = mt, s = on(), l = t(), f = !hn(s.memoizedState, l);
    if (f && (s.memoizedState = l, Wt = !0), s = s.queue, rl(Xc.bind(null, n, s, e), [e]), s.getSnapshot !== t || f || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, es(9, Jc.bind(null, n, s, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Ci & 30) !== 0 || Yc(n, t, l);
    }
    return l;
  }
  function Yc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Jc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, Zc(t) && qc(e);
  }
  function Xc(e, t, n) {
    return n(function() {
      Zc(t) && qc(e);
    });
  }
  function Zc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !hn(e, n);
    } catch {
      return !0;
    }
  }
  function qc(e) {
    var t = Rn(e, 1);
    t !== null && yn(t, e, 1, -1);
  }
  function ed(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: qr, lastRenderedState: e }, t.queue = e, e = e.dispatch = gp.bind(null, mt, e), [t.memoizedState, e];
  }
  function es(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function td() {
    return on().memoizedState;
  }
  function ca(e, t, n, s) {
    var l = wn();
    mt.flags |= e, l.memoizedState = es(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function da(e, t, n, s) {
    var l = on();
    s = s === void 0 ? null : s;
    var f = void 0;
    if (wt !== null) {
      var p = wt.memoizedState;
      if (f = p.destroy, s !== null && qo(s, p.deps)) {
        l.memoizedState = es(t, n, f, s);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = es(1 | t, n, f, s);
  }
  function nd(e, t) {
    return ca(8390656, 8, e, t);
  }
  function rl(e, t) {
    return da(2048, 8, e, t);
  }
  function id(e, t) {
    return da(4, 2, e, t);
  }
  function rd(e, t) {
    return da(4, 4, e, t);
  }
  function sd(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function ad(e, t, n) {
    return n = n != null ? n.concat([e]) : null, da(4, 4, sd.bind(null, t, e), n);
  }
  function sl() {
  }
  function od(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && qo(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function ld(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && qo(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function ud(e, t, n) {
    return (Ci & 21) === 0 ? (e.baseState && (e.baseState = !1, Wt = !0), e.memoizedState = n) : (hn(n, t) || (n = Du(), mt.lanes |= n, Ti |= n, e.baseState = !0), t);
  }
  function kp(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Zo.transition;
    Zo.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, Zo.transition = s;
    }
  }
  function cd() {
    return on().memoizedState;
  }
  function yp(e, t, n) {
    var s = ai(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, dd(e)) fd(t, n);
    else if (n = Vc(e, t, n, s), n !== null) {
      var l = Vt();
      yn(n, e, s, l), hd(n, t, s);
    }
  }
  function gp(e, t, n) {
    var s = ai(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (dd(e)) fd(t, l);
    else {
      var f = e.alternate;
      if (e.lanes === 0 && (f === null || f.lanes === 0) && (f = t.lastRenderedReducer, f !== null)) try {
        var p = t.lastRenderedState, j = f(p, n);
        if (l.hasEagerState = !0, l.eagerState = j, hn(j, p)) {
          var C = t.interleaved;
          C === null ? (l.next = l, Go(t)) : (l.next = C.next, C.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Vc(e, t, l, s), n !== null && (l = Vt(), yn(n, e, s, l), hd(n, t, s));
    }
  }
  function dd(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function fd(e, t) {
    Xr = ua = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function hd(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, ao(e, n);
    }
  }
  var fa = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, xp = { readContext: an, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: nd, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ca(
      4194308,
      4,
      sd.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ca(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ca(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = wn();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = yp.bind(null, mt, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: ed, useDebugValue: sl, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = ed(!1), t = e[0];
    return e = kp.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = mt, l = wn();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(o(349));
      (Ci & 30) !== 0 || Yc(s, t, n);
    }
    l.memoizedState = n;
    var f = { value: n, getSnapshot: t };
    return l.queue = f, nd(Xc.bind(
      null,
      s,
      f,
      e
    ), [e]), s.flags |= 2048, es(9, Jc.bind(null, s, f, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Ln, s = Pn;
      n = (s & ~(1 << 32 - gt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Zr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = vp++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, jp = {
    readContext: an,
    useCallback: od,
    useContext: an,
    useEffect: rl,
    useImperativeHandle: ad,
    useInsertionEffect: id,
    useLayoutEffect: rd,
    useMemo: ld,
    useReducer: nl,
    useRef: td,
    useState: function() {
      return nl(qr);
    },
    useDebugValue: sl,
    useDeferredValue: function(e) {
      var t = on();
      return ud(t, wt.memoizedState, e);
    },
    useTransition: function() {
      var e = nl(qr)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Wc,
    useSyncExternalStore: Qc,
    useId: cd,
    unstable_isNewReconciler: !1
  }, wp = { readContext: an, useCallback: od, useContext: an, useEffect: rl, useImperativeHandle: ad, useInsertionEffect: id, useLayoutEffect: rd, useMemo: ld, useReducer: il, useRef: td, useState: function() {
    return il(qr);
  }, useDebugValue: sl, useDeferredValue: function(e) {
    var t = on();
    return wt === null ? t.memoizedState = e : ud(t, wt.memoizedState, e);
  }, useTransition: function() {
    var e = il(qr)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Wc, useSyncExternalStore: Qc, useId: cd, unstable_isNewReconciler: !1 };
  function pn(e, t) {
    if (e && e.defaultProps) {
      t = J({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function al(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : J({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var ha = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ai(e), f = On(s, l);
    f.payload = t, n != null && (f.callback = n), t = ni(e, f, l), t !== null && (yn(t, e, l, s), sa(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ai(e), f = On(s, l);
    f.tag = 1, f.payload = t, n != null && (f.callback = n), t = ni(e, f, l), t !== null && (yn(t, e, l, s), sa(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), s = ai(e), l = On(n, s);
    l.tag = 2, t != null && (l.callback = t), t = ni(e, l, s), t !== null && (yn(t, e, s, n), sa(t, e, s));
  } };
  function md(e, t, n, s, l, f, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, f, p) : t.prototype && t.prototype.isPureReactComponent ? !Br(n, s) || !Br(l, f) : !0;
  }
  function pd(e, t, n) {
    var s = !1, l = qn, f = t.contextType;
    return typeof f == "object" && f !== null ? f = an(f) : (l = Gt(t) ? ji : $t.current, s = t.contextTypes, f = (s = s != null) ? Zi(e, l) : qn), t = new t(n, f), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ha, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = f), t;
  }
  function vd(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && ha.enqueueReplaceState(t, t.state, null);
  }
  function ol(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Wo(e);
    var f = t.contextType;
    typeof f == "object" && f !== null ? l.context = an(f) : (f = Gt(t) ? ji : $t.current, l.context = Zi(e, f)), l.state = e.memoizedState, f = t.getDerivedStateFromProps, typeof f == "function" && (al(e, t, f, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ha.enqueueReplaceState(l, l.state, null), aa(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function ar(e, t) {
    try {
      var n = "", s = t;
      do
        n += _e(s), s = s.return;
      while (s);
      var l = n;
    } catch (f) {
      l = `
Error generating stack: ` + f.message + `
` + f.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function ll(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function ul(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Sp = typeof WeakMap == "function" ? WeakMap : Map;
  function kd(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      xa || (xa = !0, El = s), ul(e, t);
    }, n;
  }
  function yd(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        ul(e, t);
      };
    }
    var f = e.stateNode;
    return f !== null && typeof f.componentDidCatch == "function" && (n.callback = function() {
      ul(e, t), typeof s != "function" && (ri === null ? ri = /* @__PURE__ */ new Set([this]) : ri.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function gd(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Sp();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = Ip.bind(null, e, t, n), t.then(e, e));
  }
  function xd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function jd(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ni(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Ep = B.ReactCurrentOwner, Wt = !1;
  function zt(e, t, n, s) {
    t.child = e === null ? zc(t, null, n, s) : nr(t, e.child, n, s);
  }
  function wd(e, t, n, s, l) {
    n = n.render;
    var f = t.ref;
    return rr(t, l), s = el(e, t, n, s, f, l), n = tl(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && n && Io(t), t.flags |= 1, zt(e, t, s, l), t.child);
  }
  function Sd(e, t, n, s, l) {
    if (e === null) {
      var f = n.type;
      return typeof f == "function" && !Al(f) && f.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = f, Ed(e, t, f, s, l)) : (e = Ca(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (f = e.child, (e.lanes & l) === 0) {
      var p = f.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Br, n(p, s) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = li(f, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ed(e, t, n, s, l) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (Br(f, s) && e.ref === t.ref) if (Wt = !1, t.pendingProps = s = f, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Wt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return cl(e, t, n, s, l);
  }
  function Nd(e, t, n) {
    var s = t.pendingProps, l = s.children, f = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(lr, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = f !== null ? f.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(lr, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = f !== null ? f.baseLanes : n, ot(lr, en), en |= s;
    }
    else f !== null ? (s = f.baseLanes | n, t.memoizedState = null) : s = n, ot(lr, en), en |= s;
    return zt(e, t, l, n), t.child;
  }
  function Cd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function cl(e, t, n, s, l) {
    var f = Gt(n) ? ji : $t.current;
    return f = Zi(t, f), rr(t, l), n = el(e, t, n, s, f, l), s = tl(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && s && Io(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function Td(e, t, n, s, l) {
    if (Gt(n)) {
      var f = !0;
      Xs(t);
    } else f = !1;
    if (rr(t, l), t.stateNode === null) pa(e, t), pd(t, n, s), ol(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, j = t.memoizedProps;
      p.props = j;
      var C = p.context, D = n.contextType;
      typeof D == "object" && D !== null ? D = an(D) : (D = Gt(n) ? ji : $t.current, D = Zi(t, D));
      var Y = n.getDerivedStateFromProps, q = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (j !== s || C !== D) && vd(t, p, s, D), ti = !1;
      var W = t.memoizedState;
      p.state = W, aa(t, s, p, l), C = t.memoizedState, j !== s || W !== C || Ht.current || ti ? (typeof Y == "function" && (al(t, n, Y, s), C = t.memoizedState), (j = ti || md(t, n, j, s, W, C, D)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = C), p.props = s, p.state = C, p.context = D, s = j) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, Kc(e, t), j = t.memoizedProps, D = t.type === t.elementType ? j : pn(t.type, j), p.props = D, q = t.pendingProps, W = p.context, C = n.contextType, typeof C == "object" && C !== null ? C = an(C) : (C = Gt(n) ? ji : $t.current, C = Zi(t, C));
      var ve = n.getDerivedStateFromProps;
      (Y = typeof ve == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (j !== q || W !== C) && vd(t, p, s, C), ti = !1, W = t.memoizedState, p.state = W, aa(t, s, p, l);
      var Ee = t.memoizedState;
      j !== q || W !== Ee || Ht.current || ti ? (typeof ve == "function" && (al(t, n, ve, s), Ee = t.memoizedState), (D = ti || md(t, n, D, s, W, Ee, C) || !1) ? (Y || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Ee, C), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Ee, C)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || j === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || j === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Ee), p.props = s, p.state = Ee, p.context = C, s = D) : (typeof p.componentDidUpdate != "function" || j === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || j === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return dl(e, t, n, s, f, l);
  }
  function dl(e, t, n, s, l, f) {
    Cd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && Pc(t, n, !1), $n(e, t, f);
    s = t.stateNode, Ep.current = t;
    var j = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = nr(t, e.child, null, f), t.child = nr(t, null, j, f)) : zt(e, t, j, f), t.memoizedState = s.state, l && Pc(t, n, !0), t.child;
  }
  function bd(e) {
    var t = e.stateNode;
    t.pendingContext ? _c(e, t.pendingContext, t.pendingContext !== t.context) : t.context && _c(e, t.context, !1), Qo(e, t.containerInfo);
  }
  function Md(e, t, n, s, l) {
    return tr(), zo(l), t.flags |= 256, zt(e, t, n, s), t.child;
  }
  var fl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function hl(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function _d(e, t, n) {
    var s = t.pendingProps, l = ht.current, f = !1, p = (t.flags & 128) !== 0, j;
    if ((j = p) || (j = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), j ? (f = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ht, l & 1), e === null)
      return Bo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, f ? (s = t.mode, f = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && f !== null ? (f.childLanes = 0, f.pendingProps = p) : f = Ta(p, s, 0, null), e = Ai(e, s, n, null), f.return = t, e.return = t, f.sibling = e, t.child = f, t.child.memoizedState = hl(n), t.memoizedState = fl, e) : ml(t, p));
    if (l = e.memoizedState, l !== null && (j = l.dehydrated, j !== null)) return Np(e, t, p, s, j, l, n);
    if (f) {
      f = s.fallback, p = t.mode, l = e.child, j = l.sibling;
      var C = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = C, t.deletions = null) : (s = li(l, C), s.subtreeFlags = l.subtreeFlags & 14680064), j !== null ? f = li(j, f) : (f = Ai(f, p, n, null), f.flags |= 2), f.return = t, s.return = t, s.sibling = f, t.child = s, s = f, f = t.child, p = e.child.memoizedState, p = p === null ? hl(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, f.memoizedState = p, f.childLanes = e.childLanes & ~n, t.memoizedState = fl, s;
    }
    return f = e.child, e = f.sibling, s = li(f, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function ml(e, t) {
    return t = Ta({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ma(e, t, n, s) {
    return s !== null && zo(s), nr(t, e.child, null, n), e = ml(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Np(e, t, n, s, l, f, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = ll(Error(o(422))), ma(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (f = s.fallback, l = t.mode, s = Ta({ mode: "visible", children: s.children }, l, 0, null), f = Ai(f, l, p, null), f.flags |= 2, s.return = t, f.return = t, s.sibling = f, t.child = s, (t.mode & 1) !== 0 && nr(t, e.child, null, p), t.child.memoizedState = hl(p), t.memoizedState = fl, f);
    if ((t.mode & 1) === 0) return ma(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var j = s.dgst;
      return s = j, f = Error(o(419)), s = ll(f, s, void 0), ma(e, t, p, s);
    }
    if (j = (p & e.childLanes) !== 0, Wt || j) {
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
        l = (l & (s.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== f.retryLane && (f.retryLane = l, Rn(e, l), yn(s, e, l, -1));
      }
      return _l(), s = ll(Error(o(421))), ma(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Fp.bind(null, e), l._reactRetry = t, null) : (e = f.treeContext, qt = Xn(l.nextSibling), Zt = t, dt = !0, mn = null, e !== null && (rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = wi, Pn = e.id, Ln = e.overflow, wi = t), t = ml(t, s.children), t.flags |= 4096, t);
  }
  function Ad(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Ho(e.return, t, n);
  }
  function pl(e, t, n, s, l) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = s, f.tail = n, f.tailMode = l);
  }
  function Pd(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, f = s.tail;
    if (zt(e, t, s.children, n), s = ht.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ad(e, n, t);
        else if (e.tag === 19) Ad(e, n, t);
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
    if (ot(ht, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && oa(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), pl(t, !1, l, n, f);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && oa(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        pl(t, !0, n, null, f);
        break;
      case "together":
        pl(t, !1, null, null, void 0);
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
    if (e !== null && (t.dependencies = e.dependencies), Ti |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = li(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = li(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Cp(e, t, n) {
    switch (t.tag) {
      case 3:
        bd(t), tr();
        break;
      case 5:
        Gc(t);
        break;
      case 1:
        Gt(t.type) && Xs(t);
        break;
      case 4:
        Qo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        ot(ia, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (ot(ht, ht.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? _d(e, t, n) : (ot(ht, ht.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        ot(ht, ht.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return Pd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ht, ht.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Nd(e, t, n);
    }
    return $n(e, t, n);
  }
  var Ld, vl, Rd, Od;
  Ld = function(e, t) {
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
  }, vl = function() {
  }, Rd = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, Ni(jn.current);
      var f = null;
      switch (n) {
        case "input":
          l = Ae(e, l), s = Ae(e, s), f = [];
          break;
        case "select":
          l = J({}, l, { value: void 0 }), s = J({}, s, { value: void 0 }), f = [];
          break;
        case "textarea":
          l = Fe(e, l), s = Fe(e, s), f = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Qs);
      }
      Oe(n, s);
      var p;
      n = null;
      for (D in l) if (!s.hasOwnProperty(D) && l.hasOwnProperty(D) && l[D] != null) if (D === "style") {
        var j = l[D];
        for (p in j) j.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else D !== "dangerouslySetInnerHTML" && D !== "children" && D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && D !== "autoFocus" && (c.hasOwnProperty(D) ? f || (f = []) : (f = f || []).push(D, null));
      for (D in s) {
        var C = s[D];
        if (j = l?.[D], s.hasOwnProperty(D) && C !== j && (C != null || j != null)) if (D === "style") if (j) {
          for (p in j) !j.hasOwnProperty(p) || C && C.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in C) C.hasOwnProperty(p) && j[p] !== C[p] && (n || (n = {}), n[p] = C[p]);
        } else n || (f || (f = []), f.push(
          D,
          n
        )), n = C;
        else D === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, j = j ? j.__html : void 0, C != null && j !== C && (f = f || []).push(D, C)) : D === "children" ? typeof C != "string" && typeof C != "number" || (f = f || []).push(D, "" + C) : D !== "suppressContentEditableWarning" && D !== "suppressHydrationWarning" && (c.hasOwnProperty(D) ? (C != null && D === "onScroll" && ut("scroll", e), f || j === C || (f = [])) : (f = f || []).push(D, C));
      }
      n && (f = f || []).push("style", n);
      var D = f;
      (t.updateQueue = D) && (t.flags |= 4);
    }
  }, Od = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function ts(e, t) {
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
  function Tp(e, t, n) {
    var s = t.pendingProps;
    switch (Fo(t), t.tag) {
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
        return Gt(t.type) && Js(), Ft(t), null;
      case 3:
        return s = t.stateNode, sr(), ct(Ht), ct($t), Xo(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (ta(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mn !== null && (Tl(mn), mn = null))), vl(e, t), Ft(t), null;
      case 5:
        Yo(t);
        var l = Ni(Jr.current);
        if (n = t.type, e !== null && t.stateNode != null) Rd(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = Ni(jn.current), ta(t)) {
            s = t.stateNode, n = t.type;
            var f = t.memoizedProps;
            switch (s[xn] = t, s[Hr] = f, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Vr.length; l++) ut(Vr[l], s);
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
                ye(s, f), ut("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!f.multiple }, ut("invalid", s);
                break;
              case "textarea":
                Je(s, f), ut("invalid", s);
            }
            Oe(n, f), l = null;
            for (var p in f) if (f.hasOwnProperty(p)) {
              var j = f[p];
              p === "children" ? typeof j == "string" ? s.textContent !== j && (f.suppressHydrationWarning !== !0 && Ws(s.textContent, j, e), l = ["children", j]) : typeof j == "number" && s.textContent !== "" + j && (f.suppressHydrationWarning !== !0 && Ws(
                s.textContent,
                j,
                e
              ), l = ["children", "" + j]) : c.hasOwnProperty(p) && j != null && p === "onScroll" && ut("scroll", s);
            }
            switch (n) {
              case "input":
                ae(s), $e(s, f, !0);
                break;
              case "textarea":
                ae(s), Ot(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof f.onClick == "function" && (s.onclick = Qs);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[xn] = t, e[Hr] = s, Ld(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < Vr.length; l++) ut(Vr[l], e);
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
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = J({}, s, { value: void 0 }), ut("invalid", e);
                  break;
                case "textarea":
                  Je(e, s), l = Fe(e, s), ut("invalid", e);
                  break;
                default:
                  l = s;
              }
              Oe(n, l), j = l;
              for (f in j) if (j.hasOwnProperty(f)) {
                var C = j[f];
                f === "style" ? he(e, C) : f === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && _t(e, C)) : f === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && F(e, C) : typeof C == "number" && F(e, "" + C) : f !== "suppressContentEditableWarning" && f !== "suppressHydrationWarning" && f !== "autoFocus" && (c.hasOwnProperty(f) ? C != null && f === "onScroll" && ut("scroll", e) : C != null && V(e, f, C, p));
              }
              switch (n) {
                case "input":
                  ae(e), $e(e, s, !1);
                  break;
                case "textarea":
                  ae(e), Ot(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + Me(s.value));
                  break;
                case "select":
                  e.multiple = !!s.multiple, f = s.value, f != null ? We(e, !!s.multiple, f, !1) : s.defaultValue != null && We(
                    e,
                    !!s.multiple,
                    s.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Qs);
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
        if (e && t.stateNode != null) Od(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = Ni(Jr.current), Ni(jn.current), ta(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[xn] = t, (f = s.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                Ws(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ws(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            f && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[xn] = t, t.stateNode = s;
        }
        return Ft(t), null;
      case 13:
        if (ct(ht), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && qt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Fc(), tr(), t.flags |= 98560, f = !1;
          else if (f = ta(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!f) throw Error(o(318));
              if (f = t.memoizedState, f = f !== null ? f.dehydrated : null, !f) throw Error(o(317));
              f[xn] = t;
            } else tr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), f = !1;
          } else mn !== null && (Tl(mn), mn = null), f = !0;
          if (!f) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ht.current & 1) !== 0 ? St === 0 && (St = 3) : _l())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return sr(), vl(e, t), e === null && Kr(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Uo(t.type._context), Ft(t), null;
      case 17:
        return Gt(t.type) && Js(), Ft(t), null;
      case 19:
        if (ct(ht), f = t.memoizedState, f === null) return Ft(t), null;
        if (s = (t.flags & 128) !== 0, p = f.rendering, p === null) if (s) ts(f, !1);
        else {
          if (St !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = oa(e), p !== null) {
              for (t.flags |= 128, ts(f, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) f = n, e = s, f.flags &= 14680066, p = f.alternate, p === null ? (f.childLanes = 0, f.lanes = e, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = p.childLanes, f.lanes = p.lanes, f.child = p.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = p.memoizedProps, f.memoizedState = p.memoizedState, f.updateQueue = p.updateQueue, f.type = p.type, e = p.dependencies, f.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ht, ht.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          f.tail !== null && ft() > ur && (t.flags |= 128, s = !0, ts(f, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = oa(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), ts(f, !0), f.tail === null && f.tailMode === "hidden" && !p.alternate && !dt) return Ft(t), null;
          } else 2 * ft() - f.renderingStartTime > ur && n !== 1073741824 && (t.flags |= 128, s = !0, ts(f, !1), t.lanes = 4194304);
          f.isBackwards ? (p.sibling = t.child, t.child = p) : (n = f.last, n !== null ? n.sibling = p : t.child = p, f.last = p);
        }
        return f.tail !== null ? (t = f.tail, f.rendering = t, f.tail = t.sibling, f.renderingStartTime = ft(), t.sibling = null, n = ht.current, ot(ht, s ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return Ml(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function bp(e, t) {
    switch (Fo(t), t.tag) {
      case 1:
        return Gt(t.type) && Js(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return sr(), ct(Ht), ct($t), Xo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Yo(t), null;
      case 13:
        if (ct(ht), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          tr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(ht), null;
      case 4:
        return sr(), null;
      case 10:
        return Uo(t.type._context), null;
      case 22:
      case 23:
        return Ml(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var va = !1, Dt = !1, Mp = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function or(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      pt(e, t, s);
    }
    else n.current = null;
  }
  function kl(e, t, n) {
    try {
      n();
    } catch (s) {
      pt(e, t, s);
    }
  }
  var $d = !1;
  function _p(e, t) {
    if (Mo = $s, e = mc(), jo(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var l = s.anchorOffset, f = s.focusNode;
          s = s.focusOffset;
          try {
            n.nodeType, f.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, j = -1, C = -1, D = 0, Y = 0, q = e, W = null;
          t: for (; ; ) {
            for (var ve; q !== n || l !== 0 && q.nodeType !== 3 || (j = p + l), q !== f || s !== 0 && q.nodeType !== 3 || (C = p + s), q.nodeType === 3 && (p += q.nodeValue.length), (ve = q.firstChild) !== null; )
              W = q, q = ve;
            for (; ; ) {
              if (q === e) break t;
              if (W === n && ++D === l && (j = p), W === f && ++Y === s && (C = p), (ve = q.nextSibling) !== null) break;
              q = W, W = q.parentNode;
            }
            q = ve;
          }
          n = j === -1 || C === -1 ? null : { start: j, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (_o = { focusedElem: e, selectionRange: n }, $s = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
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
              var Ce = Ee.memoizedProps, yt = Ee.memoizedState, L = t.stateNode, _ = L.getSnapshotBeforeUpdate(t.elementType === t.type ? Ce : pn(t.type, Ce), yt);
              L.__reactInternalSnapshotBeforeUpdate = _;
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
    return Ee = $d, $d = !1, Ee;
  }
  function ns(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var f = l.destroy;
          l.destroy = void 0, f !== void 0 && kl(t, n, f);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function ka(e, t) {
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
  function yl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Id(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Id(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xn], delete t[Hr], delete t[Ro], delete t[fp], delete t[hp])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Fd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Dd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Fd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Qs));
    else if (s !== 4 && (e = e.child, e !== null)) for (gl(e, t, n), e = e.sibling; e !== null; ) gl(e, t, n), e = e.sibling;
  }
  function xl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (xl(e, t, n), e = e.sibling; e !== null; ) xl(e, t, n), e = e.sibling;
  }
  var Pt = null, vn = !1;
  function ii(e, t, n) {
    for (n = n.child; n !== null; ) Bd(e, t, n), n = n.sibling;
  }
  function Bd(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(rt, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || or(n, t);
      case 6:
        var s = Pt, l = vn;
        Pt = null, ii(e, t, n), Pt = s, vn = l, Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? Lo(e.parentNode, n) : e.nodeType === 1 && Lo(e, n), Rr(e)) : Lo(Pt, n.stateNode));
        break;
      case 4:
        s = Pt, l = vn, Pt = n.stateNode.containerInfo, vn = !0, ii(e, t, n), Pt = s, vn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var f = l, p = f.destroy;
            f = f.tag, p !== void 0 && ((f & 2) !== 0 || (f & 4) !== 0) && kl(n, t, p), l = l.next;
          } while (l !== s);
        }
        ii(e, t, n);
        break;
      case 1:
        if (!Dt && (or(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (j) {
          pt(n, t, j);
        }
        ii(e, t, n);
        break;
      case 21:
        ii(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Dt = (s = Dt) || n.memoizedState !== null, ii(e, t, n), Dt = s) : ii(e, t, n);
        break;
      default:
        ii(e, t, n);
    }
  }
  function zd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Mp()), t.forEach(function(s) {
        var l = Dp.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function kn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var f = e, p = t, j = p;
        e: for (; j !== null; ) {
          switch (j.tag) {
            case 5:
              Pt = j.stateNode, vn = !1;
              break e;
            case 3:
              Pt = j.stateNode.containerInfo, vn = !0;
              break e;
            case 4:
              Pt = j.stateNode.containerInfo, vn = !0;
              break e;
          }
          j = j.return;
        }
        if (Pt === null) throw Error(o(160));
        Bd(f, p, l), Pt = null, vn = !1;
        var C = l.alternate;
        C !== null && (C.return = null), l.return = null;
      } catch (D) {
        pt(l, t, D);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Vd(t, e), t = t.sibling;
  }
  function Vd(e, t) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (kn(t, e), Sn(e), s & 4) {
          try {
            ns(3, e, e.return), ka(3, e);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
          try {
            ns(5, e, e.return);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 1:
        kn(t, e), Sn(e), s & 512 && n !== null && or(n, n.return);
        break;
      case 5:
        if (kn(t, e), Sn(e), s & 512 && n !== null && or(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            F(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var f = e.memoizedProps, p = n !== null ? n.memoizedProps : f, j = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            j === "input" && f.type === "radio" && f.name != null && ge(l, f), tt(j, p);
            var D = tt(j, f);
            for (p = 0; p < C.length; p += 2) {
              var Y = C[p], q = C[p + 1];
              Y === "style" ? he(l, q) : Y === "dangerouslySetInnerHTML" ? _t(l, q) : Y === "children" ? F(l, q) : V(l, Y, q, D);
            }
            switch (j) {
              case "input":
                Se(l, f);
                break;
              case "textarea":
                st(l, f);
                break;
              case "select":
                var W = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!f.multiple;
                var ve = f.value;
                ve != null ? We(l, !!f.multiple, ve, !1) : W !== !!f.multiple && (f.defaultValue != null ? We(
                  l,
                  !!f.multiple,
                  f.defaultValue,
                  !0
                ) : We(l, !!f.multiple, f.multiple ? [] : "", !1));
            }
            l[Hr] = f;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (kn(t, e), Sn(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, f = e.memoizedProps;
          try {
            l.nodeValue = f;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 3:
        if (kn(t, e), Sn(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Rr(t.containerInfo);
        } catch (Ce) {
          pt(e, e.return, Ce);
        }
        break;
      case 4:
        kn(t, e), Sn(e);
        break;
      case 13:
        kn(t, e), Sn(e), l = e.child, l.flags & 8192 && (f = l.memoizedState !== null, l.stateNode.isHidden = f, !f || l.alternate !== null && l.alternate.memoizedState !== null || (Sl = ft())), s & 4 && zd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (D = Dt) || Y, kn(t, e), Dt = D) : kn(t, e), Sn(e), s & 8192) {
          if (D = e.memoizedState !== null, (e.stateNode.isHidden = D) && !Y && (e.mode & 1) !== 0) for (je = e, Y = e.child; Y !== null; ) {
            for (q = je = Y; je !== null; ) {
              switch (W = je, ve = W.child, W.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  ns(4, W, W.return);
                  break;
                case 1:
                  or(W, W.return);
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
                  or(W, W.return);
                  break;
                case 22:
                  if (W.memoizedState !== null) {
                    Hd(q);
                    continue;
                  }
              }
              ve !== null ? (ve.return = W, je = ve) : Hd(q);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, q = e; ; ) {
            if (q.tag === 5) {
              if (Y === null) {
                Y = q;
                try {
                  l = q.stateNode, D ? (f = l.style, typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none") : (j = q.stateNode, C = q.memoizedProps.style, p = C != null && C.hasOwnProperty("display") ? C.display : null, j.style.display = ue("display", p));
                } catch (Ce) {
                  pt(e, e.return, Ce);
                }
              }
            } else if (q.tag === 6) {
              if (Y === null) try {
                q.stateNode.nodeValue = D ? "" : q.memoizedProps;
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
              Y === q && (Y = null), q = q.return;
            }
            Y === q && (Y = null), q.sibling.return = q.return, q = q.sibling;
          }
        }
        break;
      case 19:
        kn(t, e), Sn(e), s & 4 && zd(e);
        break;
      case 21:
        break;
      default:
        kn(
          t,
          e
        ), Sn(e);
    }
  }
  function Sn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Fd(n)) {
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
            s.flags & 32 && (F(l, ""), s.flags &= -33);
            var f = Dd(e);
            xl(e, f, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, j = Dd(e);
            gl(e, j, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (C) {
        pt(e, e.return, C);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ap(e, t, n) {
    je = e, Kd(e);
  }
  function Kd(e, t, n) {
    for (var s = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, f = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || va;
        if (!p) {
          var j = l.alternate, C = j !== null && j.memoizedState !== null || Dt;
          j = va;
          var D = Dt;
          if (va = p, (Dt = C) && !D) for (je = l; je !== null; ) p = je, C = p.child, p.tag === 22 && p.memoizedState !== null ? Gd(l) : C !== null ? (C.return = p, je = C) : Gd(l);
          for (; f !== null; ) je = f, Kd(f), f = f.sibling;
          je = l, va = j, Dt = D;
        }
        Ud(e);
      } else (l.subtreeFlags & 8772) !== 0 && f !== null ? (f.return = l, je = f) : Ud(e);
    }
  }
  function Ud(e) {
    for (; je !== null; ) {
      var t = je;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Dt || ka(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Dt) if (n === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : pn(t.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var f = t.updateQueue;
              f !== null && Hc(t, f, s);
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
                Hc(t, p, n);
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
                  var Y = D.memoizedState;
                  if (Y !== null) {
                    var q = Y.dehydrated;
                    q !== null && Rr(q);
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
          Dt || t.flags & 512 && yl(t);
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
  function Hd(e) {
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
  function Gd(e) {
    for (; je !== null; ) {
      var t = je;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ka(4, t);
            } catch (C) {
              pt(t, n, C);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (C) {
                pt(t, l, C);
              }
            }
            var f = t.return;
            try {
              yl(t);
            } catch (C) {
              pt(t, f, C);
            }
            break;
          case 5:
            var p = t.return;
            try {
              yl(t);
            } catch (C) {
              pt(t, p, C);
            }
        }
      } catch (C) {
        pt(t, t.return, C);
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
  var Pp = Math.ceil, ya = B.ReactCurrentDispatcher, jl = B.ReactCurrentOwner, ln = B.ReactCurrentBatchConfig, Qe = 0, Tt = null, xt = null, Lt = 0, en = 0, lr = Zn(0), St = 0, is = null, Ti = 0, ga = 0, wl = 0, rs = null, Qt = null, Sl = 0, ur = 1 / 0, In = null, xa = !1, El = null, ri = null, ja = !1, si = null, wa = 0, ss = 0, Nl = null, Sa = -1, Ea = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ft() : Sa !== -1 ? Sa : Sa = ft();
  }
  function ai(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Lt !== 0 ? Lt & -Lt : pp.transition !== null ? (Ea === 0 && (Ea = Du()), Ea) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Qu(e.type)), e);
  }
  function yn(e, t, n, s) {
    if (50 < ss) throw ss = 0, Nl = null, Error(o(185));
    Mr(e, n, s), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (ga |= n), St === 4 && oi(e, Lt)), Yt(e, s), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (ur = ft() + 500, Zs && ei()));
  }
  function Yt(e, t) {
    var n = e.callbackNode;
    pm(e, t);
    var s = Ls(e, e === Tt ? Lt : 0);
    if (s === 0) n !== null && Ms(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && Ms(n), t === 1) e.tag === 0 ? mp(Qd.bind(null, e)) : Lc(Qd.bind(null, e)), cp(function() {
        (Qe & 6) === 0 && ei();
      }), n = null;
      else {
        switch (Bu(s)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = R;
            break;
          case 16:
            n = pe;
            break;
          case 536870912:
            n = jt;
            break;
          default:
            n = pe;
        }
        n = nf(n, Wd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Wd(e, t) {
    if (Sa = -1, Ea = 0, (Qe & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (cr() && e.callbackNode !== n) return null;
    var s = Ls(e, e === Tt ? Lt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = Na(e, s);
    else {
      t = s;
      var l = Qe;
      Qe |= 2;
      var f = Jd();
      (Tt !== e || Lt !== t) && (In = null, ur = ft() + 500, Mi(e, t));
      do
        try {
          Op();
          break;
        } catch (j) {
          Yd(e, j);
        }
      while (!0);
      Ko(), ya.current = f, Qe = l, xt !== null ? t = 0 : (Tt = null, Lt = 0, t = St);
    }
    if (t !== 0) {
      if (t === 2 && (l = ro(e), l !== 0 && (s = l, t = Cl(e, l))), t === 1) throw n = is, Mi(e, 0), oi(e, s), Yt(e, ft()), n;
      if (t === 6) oi(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !Lp(l) && (t = Na(e, s), t === 2 && (f = ro(e), f !== 0 && (s = f, t = Cl(e, f))), t === 1)) throw n = is, Mi(e, 0), oi(e, s), Yt(e, ft()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            _i(e, Qt, In);
            break;
          case 3:
            if (oi(e, s), (s & 130023424) === s && (t = Sl + 500 - ft(), 10 < t)) {
              if (Ls(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Vt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Po(_i.bind(null, e, Qt, In), t);
              break;
            }
            _i(e, Qt, In);
            break;
          case 4:
            if (oi(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - gt(s);
              f = 1 << p, p = t[p], p > l && (l = p), s &= ~f;
            }
            if (s = l, s = ft() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * Pp(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = Po(_i.bind(null, e, Qt, In), s);
              break;
            }
            _i(e, Qt, In);
            break;
          case 5:
            _i(e, Qt, In);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Yt(e, ft()), e.callbackNode === n ? Wd.bind(null, e) : null;
  }
  function Cl(e, t) {
    var n = rs;
    return e.current.memoizedState.isDehydrated && (Mi(e, t).flags |= 256), e = Na(e, t), e !== 2 && (t = Qt, Qt = n, t !== null && Tl(t)), e;
  }
  function Tl(e) {
    Qt === null ? Qt = e : Qt.push.apply(Qt, e);
  }
  function Lp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var l = n[s], f = l.getSnapshot;
          l = l.value;
          try {
            if (!hn(f(), l)) return !1;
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
    for (t &= ~wl, t &= ~ga, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - gt(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function Qd(e) {
    if ((Qe & 6) !== 0) throw Error(o(327));
    cr();
    var t = Ls(e, 0);
    if ((t & 1) === 0) return Yt(e, ft()), null;
    var n = Na(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = ro(e);
      s !== 0 && (t = s, n = Cl(e, s));
    }
    if (n === 1) throw n = is, Mi(e, 0), oi(e, t), Yt(e, ft()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, _i(e, Qt, In), Yt(e, ft()), null;
  }
  function bl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (ur = ft() + 500, Zs && ei());
    }
  }
  function bi(e) {
    si !== null && si.tag === 0 && (Qe & 6) === 0 && cr();
    var t = Qe;
    Qe |= 1;
    var n = ln.transition, s = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = s, ln.transition = n, Qe = t, (Qe & 6) === 0 && ei();
    }
  }
  function Ml() {
    en = lr.current, ct(lr);
  }
  function Mi(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, up(n)), xt !== null) for (n = xt.return; n !== null; ) {
      var s = n;
      switch (Fo(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Js();
          break;
        case 3:
          sr(), ct(Ht), ct($t), Xo();
          break;
        case 5:
          Yo(s);
          break;
        case 4:
          sr();
          break;
        case 13:
          ct(ht);
          break;
        case 19:
          ct(ht);
          break;
        case 10:
          Uo(s.type._context);
          break;
        case 22:
        case 23:
          Ml();
      }
      n = n.return;
    }
    if (Tt = e, xt = e = li(e.current, null), Lt = en = t, St = 0, is = null, wl = ga = Ti = 0, Qt = rs = null, Ei !== null) {
      for (t = 0; t < Ei.length; t++) if (n = Ei[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, f = n.pending;
        if (f !== null) {
          var p = f.next;
          f.next = l, s.next = p;
        }
        n.pending = s;
      }
      Ei = null;
    }
    return e;
  }
  function Yd(e, t) {
    do {
      var n = xt;
      try {
        if (Ko(), la.current = fa, ua) {
          for (var s = mt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          ua = !1;
        }
        if (Ci = 0, Ct = wt = mt = null, Xr = !1, Zr = 0, jl.current = null, n === null || n.return === null) {
          St = 1, is = t, xt = null;
          break;
        }
        e: {
          var f = e, p = n.return, j = n, C = t;
          if (t = Lt, j.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var D = C, Y = j, q = Y.tag;
            if ((Y.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var W = Y.alternate;
              W ? (Y.updateQueue = W.updateQueue, Y.memoizedState = W.memoizedState, Y.lanes = W.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var ve = xd(p);
            if (ve !== null) {
              ve.flags &= -257, jd(ve, p, j, f, t), ve.mode & 1 && gd(f, D, t), t = ve, C = D;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(C), t.updateQueue = Ce;
              } else Ee.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                gd(f, D, t), _l();
                break e;
              }
              C = Error(o(426));
            }
          } else if (dt && j.mode & 1) {
            var yt = xd(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), jd(yt, p, j, f, t), zo(ar(C, j));
              break e;
            }
          }
          f = C = ar(C, j), St !== 4 && (St = 2), rs === null ? rs = [f] : rs.push(f), f = p;
          do {
            switch (f.tag) {
              case 3:
                f.flags |= 65536, t &= -t, f.lanes |= t;
                var L = kd(f, C, t);
                Uc(f, L);
                break e;
              case 1:
                j = C;
                var _ = f.type, O = f.stateNode;
                if ((f.flags & 128) === 0 && (typeof _.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (ri === null || !ri.has(O)))) {
                  f.flags |= 65536, t &= -t, f.lanes |= t;
                  var te = yd(f, j, t);
                  Uc(f, te);
                  break e;
                }
            }
            f = f.return;
          } while (f !== null);
        }
        Zd(n);
      } catch (be) {
        t = be, xt === n && n !== null && (xt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Jd() {
    var e = ya.current;
    return ya.current = fa, e === null ? fa : e;
  }
  function _l() {
    (St === 0 || St === 3 || St === 2) && (St = 4), Tt === null || (Ti & 268435455) === 0 && (ga & 268435455) === 0 || oi(Tt, Lt);
  }
  function Na(e, t) {
    var n = Qe;
    Qe |= 2;
    var s = Jd();
    (Tt !== e || Lt !== t) && (In = null, Mi(e, t));
    do
      try {
        Rp();
        break;
      } catch (l) {
        Yd(e, l);
      }
    while (!0);
    if (Ko(), Qe = n, ya.current = s, xt !== null) throw Error(o(261));
    return Tt = null, Lt = 0, St;
  }
  function Rp() {
    for (; xt !== null; ) Xd(xt);
  }
  function Op() {
    for (; xt !== null && !_s(); ) Xd(xt);
  }
  function Xd(e) {
    var t = tf(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Zd(e) : xt = t, jl.current = null;
  }
  function Zd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Tp(n, t, en), n !== null) {
          xt = n;
          return;
        }
      } else {
        if (n = bp(n, t), n !== null) {
          n.flags &= 32767, xt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          St = 6, xt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        xt = t;
        return;
      }
      xt = t = e;
    } while (t !== null);
    St === 0 && (St = 5);
  }
  function _i(e, t, n) {
    var s = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, $p(e, t, n, s);
    } finally {
      ln.transition = l, et = s;
    }
    return null;
  }
  function $p(e, t, n, s) {
    do
      cr();
    while (si !== null);
    if ((Qe & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var f = n.lanes | n.childLanes;
    if (vm(e, f), e === Tt && (xt = Tt = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ja || (ja = !0, nf(pe, function() {
      return cr(), null;
    })), f = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || f) {
      f = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var j = Qe;
      Qe |= 4, jl.current = null, _p(e, n), Vd(n, e), np(_o), $s = !!Mo, _o = Mo = null, e.current = n, Ap(n), io(), Qe = j, et = p, ln.transition = f;
    } else e.current = n;
    if (ja && (ja = !1, si = e, wa = l), f = e.pendingLanes, f === 0 && (ri = null), Un(n.stateNode), Yt(e, ft()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (xa) throw xa = !1, e = El, El = null, e;
    return (wa & 1) !== 0 && e.tag !== 0 && cr(), f = e.pendingLanes, (f & 1) !== 0 ? e === Nl ? ss++ : (ss = 0, Nl = e) : ss = 0, ei(), null;
  }
  function cr() {
    if (si !== null) {
      var e = Bu(wa), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, si === null) var s = !1;
        else {
          if (e = si, si = null, wa = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, je = e.current; je !== null; ) {
            var f = je, p = f.child;
            if ((je.flags & 16) !== 0) {
              var j = f.deletions;
              if (j !== null) {
                for (var C = 0; C < j.length; C++) {
                  var D = j[C];
                  for (je = D; je !== null; ) {
                    var Y = je;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        ns(8, Y, f);
                    }
                    var q = Y.child;
                    if (q !== null) q.return = Y, je = q;
                    else for (; je !== null; ) {
                      Y = je;
                      var W = Y.sibling, ve = Y.return;
                      if (Id(Y), Y === D) {
                        je = null;
                        break;
                      }
                      if (W !== null) {
                        W.return = ve, je = W;
                        break;
                      }
                      je = ve;
                    }
                  }
                }
                var Ee = f.alternate;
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
                je = f;
              }
            }
            if ((f.subtreeFlags & 2064) !== 0 && p !== null) p.return = f, je = p;
            else e: for (; je !== null; ) {
              if (f = je, (f.flags & 2048) !== 0) switch (f.tag) {
                case 0:
                case 11:
                case 15:
                  ns(9, f, f.return);
              }
              var L = f.sibling;
              if (L !== null) {
                L.return = f.return, je = L;
                break e;
              }
              je = f.return;
            }
          }
          var _ = e.current;
          for (je = _; je !== null; ) {
            p = je;
            var O = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && O !== null) O.return = p, je = O;
            else e: for (p = _; je !== null; ) {
              if (j = je, (j.flags & 2048) !== 0) try {
                switch (j.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ka(9, j);
                }
              } catch (be) {
                pt(j, j.return, be);
              }
              if (j === p) {
                je = null;
                break e;
              }
              var te = j.sibling;
              if (te !== null) {
                te.return = j.return, je = te;
                break e;
              }
              je = j.return;
            }
          }
          if (Qe = l, ei(), Nt && typeof Nt.onPostCommitFiberRoot == "function") try {
            Nt.onPostCommitFiberRoot(rt, e);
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
  function qd(e, t, n) {
    t = ar(n, t), t = kd(e, t, 1), e = ni(e, t, 1), t = Vt(), e !== null && (Mr(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) qd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        qd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ri === null || !ri.has(s))) {
          e = ar(n, e), e = yd(t, e, 1), t = ni(t, e, 1), e = Vt(), t !== null && (Mr(t, 1, e), Yt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Ip(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Lt & n) === n && (St === 4 || St === 3 && (Lt & 130023424) === Lt && 500 > ft() - Sl ? Mi(e, 0) : wl |= n), Yt(e, t);
  }
  function ef(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Ps, Ps <<= 1, (Ps & 130023424) === 0 && (Ps = 4194304)));
    var n = Vt();
    e = Rn(e, t), e !== null && (Mr(e, t, n), Yt(e, n));
  }
  function Fp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ef(e, n);
  }
  function Dp(e, t) {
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
    s !== null && s.delete(t), ef(e, n);
  }
  var tf;
  tf = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Wt = !1, Cp(e, t, n);
      Wt = (e.flags & 131072) !== 0;
    }
    else Wt = !1, dt && (t.flags & 1048576) !== 0 && Rc(t, ea, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        pa(e, t), e = t.pendingProps;
        var l = Zi(t, $t.current);
        rr(t, n), l = el(null, t, s, e, l, n);
        var f = tl();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Gt(s) ? (f = !0, Xs(t)) : f = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Wo(t), l.updater = ha, t.stateNode = l, l._reactInternals = t, ol(t, s, e, n), t = dl(null, t, s, !0, f, n)) : (t.tag = 0, dt && f && Io(t), zt(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (pa(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = zp(s), e = pn(s, e), l) {
            case 0:
              t = cl(null, t, s, e, n);
              break e;
            case 1:
              t = Td(null, t, s, e, n);
              break e;
            case 11:
              t = wd(null, t, s, e, n);
              break e;
            case 14:
              t = Sd(null, t, s, pn(s.type, e), n);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), cl(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), Td(e, t, s, l, n);
      case 3:
        e: {
          if (bd(t), e === null) throw Error(o(387));
          s = t.pendingProps, f = t.memoizedState, l = f.element, Kc(e, t), aa(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, f.isDehydrated) if (f = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = f, t.memoizedState = f, t.flags & 256) {
            l = ar(Error(o(423)), t), t = Md(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = ar(Error(o(424)), t), t = Md(e, t, s, n, l);
            break e;
          } else for (qt = Xn(t.stateNode.containerInfo.firstChild), Zt = t, dt = !0, mn = null, n = zc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (tr(), s === l) {
              t = $n(e, t, n);
              break e;
            }
            zt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Gc(t), e === null && Bo(t), s = t.type, l = t.pendingProps, f = e !== null ? e.memoizedProps : null, p = l.children, Ao(s, l) ? p = null : f !== null && Ao(s, f) && (t.flags |= 32), Cd(e, t), zt(e, t, p, n), t.child;
      case 6:
        return e === null && Bo(t), null;
      case 13:
        return _d(e, t, n);
      case 4:
        return Qo(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = nr(t, null, s, n) : zt(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), wd(e, t, s, l, n);
      case 7:
        return zt(e, t, t.pendingProps, n), t.child;
      case 8:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, f = t.memoizedProps, p = l.value, ot(ia, s._currentValue), s._currentValue = p, f !== null) if (hn(f.value, p)) {
            if (f.children === l.children && !Ht.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (f = t.child, f !== null && (f.return = t); f !== null; ) {
            var j = f.dependencies;
            if (j !== null) {
              p = f.child;
              for (var C = j.firstContext; C !== null; ) {
                if (C.context === s) {
                  if (f.tag === 1) {
                    C = On(-1, n & -n), C.tag = 2;
                    var D = f.updateQueue;
                    if (D !== null) {
                      D = D.shared;
                      var Y = D.pending;
                      Y === null ? C.next = C : (C.next = Y.next, Y.next = C), D.pending = C;
                    }
                  }
                  f.lanes |= n, C = f.alternate, C !== null && (C.lanes |= n), Ho(
                    f.return,
                    n,
                    t
                  ), j.lanes |= n;
                  break;
                }
                C = C.next;
              }
            } else if (f.tag === 10) p = f.type === t.type ? null : f.child;
            else if (f.tag === 18) {
              if (p = f.return, p === null) throw Error(o(341));
              p.lanes |= n, j = p.alternate, j !== null && (j.lanes |= n), Ho(p, n, t), p = f.sibling;
            } else p = f.child;
            if (p !== null) p.return = f;
            else for (p = f; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (f = p.sibling, f !== null) {
                f.return = p.return, p = f;
                break;
              }
              p = p.return;
            }
            f = p;
          }
          zt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, rr(t, n), l = an(l), s = s(l), t.flags |= 1, zt(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = pn(s, t.pendingProps), l = pn(s.type, l), Sd(e, t, s, l, n);
      case 15:
        return Ed(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), pa(e, t), t.tag = 1, Gt(s) ? (e = !0, Xs(t)) : e = !1, rr(t, n), pd(t, s, l), ol(t, s, l, n), dl(null, t, s, !0, e, n);
      case 19:
        return Pd(e, t, n);
      case 22:
        return Nd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function nf(e, t) {
    return At(e, t);
  }
  function Bp(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, s) {
    return new Bp(e, t, n, s);
  }
  function Al(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function zp(e) {
    if (typeof e == "function") return Al(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Te) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function li(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Ca(e, t, n, s, l, f) {
    var p = 2;
    if (s = e, typeof e == "function") Al(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case I:
        return Ai(n.children, l, f, t);
      case P:
        p = 8, l |= 8;
        break;
      case K:
        return e = un(12, n, t, l | 2), e.elementType = K, e.lanes = f, e;
      case X:
        return e = un(13, n, t, l), e.elementType = X, e.lanes = f, e;
      case re:
        return e = un(19, n, t, l), e.elementType = re, e.lanes = f, e;
      case ce:
        return Ta(n, l, f, t);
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
    return t = un(p, n, t, l), t.elementType = e, t.type = s, t.lanes = f, t;
  }
  function Ai(e, t, n, s) {
    return e = un(7, e, s, t), e.lanes = n, e;
  }
  function Ta(e, t, n, s) {
    return e = un(22, e, s, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Pl(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function Ll(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Vp(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = so(0), this.expirationTimes = so(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = so(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Rl(e, t, n, s, l, f, p, j, C) {
    return e = new Vp(e, t, n, j, C), t === 1 ? (t = 1, f === !0 && (t |= 8)) : t = 0, f = un(3, null, null, t), e.current = f, f.stateNode = e, f.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Wo(f), e;
  }
  function Kp(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function rf(e) {
    if (!e) return qn;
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
      if (Gt(n)) return Ac(e, n, t);
    }
    return t;
  }
  function sf(e, t, n, s, l, f, p, j, C) {
    return e = Rl(n, s, !0, e, l, f, p, j, C), e.context = rf(null), n = e.current, s = Vt(), l = ai(n), f = On(s, l), f.callback = t ?? null, ni(n, f, l), e.current.lanes = l, Mr(e, l, s), Yt(e, s), e;
  }
  function ba(e, t, n, s) {
    var l = t.current, f = Vt(), p = ai(l);
    return n = rf(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(f, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ni(l, t, p), e !== null && (yn(e, l, p, f), sa(e, l, p)), p;
  }
  function Ma(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function af(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Ol(e, t) {
    af(e, t), (e = e.alternate) && af(e, t);
  }
  function Up() {
    return null;
  }
  var of = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function $l(e) {
    this._internalRoot = e;
  }
  _a.prototype.render = $l.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ba(e, t, null, null);
  }, _a.prototype.unmount = $l.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      bi(function() {
        ba(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function _a(e) {
    this._internalRoot = e;
  }
  _a.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ku();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Qn.length && t !== 0 && t < Qn[n].priority; n++) ;
      Qn.splice(n, 0, e), n === 0 && Gu(e);
    }
  };
  function Il(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Aa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function lf() {
  }
  function Hp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var f = s;
        s = function() {
          var D = Ma(p);
          f.call(D);
        };
      }
      var p = sf(t, s, e, 0, null, !1, !1, "", lf);
      return e._reactRootContainer = p, e[_n] = p.current, Kr(e.nodeType === 8 ? e.parentNode : e), bi(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var j = s;
      s = function() {
        var D = Ma(C);
        j.call(D);
      };
    }
    var C = Rl(e, 0, !1, null, null, !1, !1, "", lf);
    return e._reactRootContainer = C, e[_n] = C.current, Kr(e.nodeType === 8 ? e.parentNode : e), bi(function() {
      ba(t, C, n, s);
    }), C;
  }
  function Pa(e, t, n, s, l) {
    var f = n._reactRootContainer;
    if (f) {
      var p = f;
      if (typeof l == "function") {
        var j = l;
        l = function() {
          var C = Ma(p);
          j.call(C);
        };
      }
      ba(t, p, e, l);
    } else p = Hp(n, t, e, l, s);
    return Ma(p);
  }
  zu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = br(t.pendingLanes);
          n !== 0 && (ao(t, n | 1), Yt(t, ft()), (Qe & 6) === 0 && (ur = ft() + 500, ei()));
        }
        break;
      case 13:
        bi(function() {
          var s = Rn(e, 1);
          if (s !== null) {
            var l = Vt();
            yn(s, e, 1, l);
          }
        }), Ol(e, 1);
    }
  }, oo = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = Vt();
        yn(t, e, 134217728, n);
      }
      Ol(e, 134217728);
    }
  }, Vu = function(e) {
    if (e.tag === 13) {
      var t = ai(e), n = Rn(e, t);
      if (n !== null) {
        var s = Vt();
        yn(n, e, t, s);
      }
      Ol(e, t);
    }
  }, Ku = function() {
    return et;
  }, Uu = function(e, t) {
    var n = et;
    try {
      return et = e, t();
    } finally {
      et = n;
    }
  }, Tn = function(e, t, n) {
    switch (t) {
      case "input":
        if (Se(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var s = n[t];
            if (s !== e && s.form === e.form) {
              var l = Ys(s);
              if (!l) throw Error(o(90));
              oe(s), Se(s, l);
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
  }, Es = bl, Nr = bi;
  var Gp = { usingClientEntryPoint: !1, Events: [Gr, Ji, Ys, vi, Er, bl] }, as = { findFiberByHostInstance: xi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Wp = { bundleType: as.bundleType, version: as.version, rendererPackageName: as.rendererPackageName, rendererConfig: as.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ts(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: as.findFiberByHostInstance || Up, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var La = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!La.isDisabled && La.supportsFiber) try {
      rt = La.inject(Wp), Nt = La;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Gp, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Il(t)) throw Error(o(200));
    return Kp(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!Il(e)) throw Error(o(299));
    var n = !1, s = "", l = of;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Rl(e, 1, !1, null, null, n, !1, s, l), e[_n] = t.current, Kr(e.nodeType === 8 ? e.parentNode : e), new $l(t);
  }, Jt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = Ts(t), e = e === null ? null : e.stateNode, e;
  }, Jt.flushSync = function(e) {
    return bi(e);
  }, Jt.hydrate = function(e, t, n) {
    if (!Aa(t)) throw Error(o(200));
    return Pa(null, e, t, !0, n);
  }, Jt.hydrateRoot = function(e, t, n) {
    if (!Il(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, f = "", p = of;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (f = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = sf(t, null, e, 1, n ?? null, l, !1, f, p), e[_n] = t.current, Kr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new _a(t);
  }, Jt.render = function(e, t, n) {
    if (!Aa(t)) throw Error(o(200));
    return Pa(null, e, t, !1, n);
  }, Jt.unmountComponentAtNode = function(e) {
    if (!Aa(e)) throw Error(o(40));
    return e._reactRootContainer ? (bi(function() {
      Pa(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Jt.unstable_batchedUpdates = bl, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!Aa(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Pa(e, t, n, !1, s);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var vf;
function nv() {
  if (vf) return Bl.exports;
  vf = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Bl.exports = tv(), Bl.exports;
}
var kf;
function iv() {
  if (kf) return Ra;
  kf = 1;
  var r = nv();
  return Ra.createRoot = r.createRoot, Ra.hydrateRoot = r.hydrateRoot, Ra;
}
var rv = iv();
const sv = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), d = { pentatonic: 15, "3nps": 17 }, h = 7, m = [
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
  }, w = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, b = 0, N = w.rail, E = 42, M = 54, $ = 34, V = 11, B = (b + N) / 2, z = E + (u.length - 1) * $ + 30, Z = (ne) => N + ne * M, I = (ne) => ne === 0 ? B : Z(ne) - M / 2, P = (ne) => E + ne * $;
  let K = 0;
  function G({ count: ne, cell: ae, row: oe, firstY: we, dimmed: Ae = [] }) {
    const ye = w.rail, ge = ye + ne * ae, Se = we - oe * 0.46, $e = we + oe * 5.46, Pe = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++K;
    let We = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${w.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${w.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${Se}" width="${ne * ae}" height="${$e - Se}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Je = ye + Fe * ae, st = Fe % 12 === 0;
      We += `<text x="${Pe(Fe)}" y="${Se - 10}" fill="${st ? "#e7c78e" : "#afc1c9"}" font-size="${st ? 13 : 12}" font-weight="${st ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Je}" y1="${Se}" x2="${Je}" y2="${$e}" stroke="${w.wire}" stroke-width="2" opacity=".57"/>`;
    }
    We += `<rect x="${ye}" y="${Se}" width="4" height="${$e - Se}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of w.markers.filter((Je) => Je <= ne))
      for (const Je of Fe % 12 ? [2.5] : [1.5, 3.5])
        We += `<circle cx="${Pe(Fe)}" cy="${we + Je * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Je) => {
      const st = we + Je * oe;
      We += `<line x1="${ye}" x2="${ge}" y1="${st}" y2="${st}" stroke="${w.string}" stroke-width="${1 + Je * 0.32}" opacity="${Ae[Je] ? ".35" : 0.49 + Je * 0.06}"/>`;
    }), We;
  }
  function me(ne, ae, oe) {
    const we = i.indexOf(r[ne][0]) + Number(oe.slice(-1)) - 1, Ae = we % i.length, ye = o[Ae] + 12 * Math.floor(we / i.length), ge = ne + ae - ye;
    return i[Ae] + (ge < 0 ? "♭" : "♯").repeat(Math.abs(ge));
  }
  function Te(ne) {
    return [...ne.base, ...ne.add].sort((ae, oe) => ae[0] - oe[0]);
  }
  function X(ne, ae, oe) {
    const we = ae + (oe ? 1 : 0), Ae = m[we % m.length], ye = Math.min(...Ae.map(([Be]) => Be)), ge = Math.max(...Ae.map(([, Be]) => Be));
    let Pe = (ne - c % 12 + 12) % 12 - (oe ? 8 : 5) + 12 * Math.floor(we / m.length);
    return ye + Pe < 0 && (Pe += 12), ge + Pe > d.pentatonic && (Pe -= 12), {
      strings: Ae.map((Be) => Be.map((We) => We + Pe)),
      start: ye + Pe,
      end: ge + Pe
    };
  }
  function re(ne, ae, oe) {
    const we = oe[ae], Ae = (ne + we - c % 12 + 12) % 12, ye = c + Ae - we, ge = u.map((Se, $e) => {
      const Pe = ae + (u.length - 1 - $e) * 3;
      return [Pe, Pe + 1, Pe + 2].map((Be) => {
        const We = Math.floor(Be / oe.length), Fe = oe[Be % oe.length];
        return ye + Fe + 12 * We - Se;
      });
    });
    return {
      strings: ge,
      start: Math.min(...ge.map((Se) => Se[0])),
      end: Math.max(...ge.map((Se) => Se.at(-1)))
    };
  }
  function U(ne, ae) {
    const oe = [], we = Math.ceil(-ne.end / 12) * 12;
    for (let ye = we; ne.start + ye <= ae; ye += 12) {
      const ge = ne.strings.map(($e) => $e.map((Pe) => Pe + ye).filter((Pe) => Pe >= 0 && Pe <= ae)), Se = ge.flat();
      oe.push({
        strings: ge,
        start: Math.min(...Se),
        end: Math.max(...Se),
        partial: ne.start + ye < 0 || ne.end + ye > ae
      });
    }
    const Ae = oe.filter((ye) => !ye.partial);
    return Ae.length ? Ae : oe;
  }
  function de(ne) {
    return Te(ne).length === h;
  }
  function ce(ne, ae, oe) {
    const we = de(ae);
    ne.querySelector('[value="3nps"]').disabled = !we, ne.value = we ? oe ?? "3nps" : "pentatonic";
  }
  function Q(ne, ae, oe, we, Ae) {
    const ye = Te(ae).map(([ge]) => ge);
    return we.map((ge) => {
      const Se = ge - 1, $e = oe === "3nps" ? re(ne, Se, ye) : X(ne, Se, ae.base === g), Pe = Ae === void 0 ? [$e] : U($e, Ae);
      return { number: ge, positions: Pe };
    });
  }
  function le(ne, ae) {
    const oe = ne.getBoundingClientRect(), we = ne.querySelectorAll(ae);
    let Ae = 1 / 0;
    we.forEach((ye) => {
      const ge = ye.getBoundingClientRect();
      let Se = 0;
      ge.left < oe.left ? Se = ge.left - oe.left - 8 : ge.right > oe.right && (Se = ge.right - oe.right + 8), Math.abs(Se) < Math.abs(Ae) && (Ae = Se);
    }), Number.isFinite(Ae) && (ne.scrollLeft += Ae);
  }
  function J(ne, ae = !1) {
    const oe = ne === "3nps" ? h : m.length;
    return Array.from({ length: oe }, (we, Ae) => {
      const ye = Ae + 1;
      return '<label class="box-toggle" data-box="' + ye + '"><input type="checkbox" value="' + ye + '"' + (ae && Ae === 0 ? " checked" : "") + "> Boksi " + ye + "</label>";
    }).join("");
  }
  function T(ne, ae) {
    const oe = Te(ae), we = new Map(oe.map(([ye, ge]) => [ye, me(ne, ye, ge)])), Ae = [
      { suffix: "", base: [[0, "1"], [4, "3"], [7, "5"]] },
      { suffix: "m", base: [[0, "1"], [3, "♭3"], [7, "5"]] },
      { suffix: "°", base: [[0, "1"], [3, "♭3"], [6, "♭5"]] }
    ];
    return oe.flatMap(([ye, ge]) => Ae.flatMap(({ suffix: Se, base: $e }) => {
      const Pe = $e.map(([Be]) => we.get((ye + Be) % 12));
      return Pe.every(Boolean) ? {
        root: (ne + ye) % 12,
        degree: Number(String(ge).replace(/\D/g, "")),
        name: Pe[0] + Se,
        notes: Pe,
        base: $e,
        add: []
      } : [];
    }));
  }
  function S(ne, ae) {
    const oe = ne.base.map(([ye]) => (ne.root + ye) % 12), we = u.map((ye) => {
      const ge = [];
      for (let Se = 0; Se <= ae; Se++) {
        const $e = (ye + Se) % 12;
        oe.includes($e) && ge.push({ fret: Se, pitch: $e });
      }
      return ge;
    }), Ae = [];
    for (let ye = 0; ye <= we.length - 3; ye++)
      for (const ge of we[ye])
        for (const Se of we[ye + 1])
          if (ge.pitch !== Se.pitch)
            for (const $e of we[ye + 2]) {
              if ($e.pitch === ge.pitch || $e.pitch === Se.pitch) continue;
              const Pe = [ge.fret, Se.fret, $e.fret], Be = Math.min(...Pe), We = Math.max(...Pe);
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
  }, ke = [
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
    let we = null;
    return ke.forEach(({ string: Ae, openPC: ye, shapes: ge }) => {
      const Se = ge[ae];
      if (!Se) return;
      let $e = (ne - ye + 12) % 12;
      if ($e + Math.min(...Se.filter((We) => We !== null)) < 0 && ($e += 12), we && we.fret <= $e) return;
      const Pe = Se.map((We) => We === null ? null : $e + We), Be = $e > 0 && Se.at(-1) === 0 ? { fret: $e, from: Ae, to: Se.length - 1 } : null;
      we = { fret: $e, frets: Pe, barre: Be };
    }), we && { frets: we.frets, barre: we.barre };
  }
  function H(ne, { frets: ae, barre: oe }, we) {
    const Pe = [...u].reverse(), Be = ae.filter((Ve) => Ve > 0), Fe = !Be.length || Math.max(...Be) <= 4 && (ae.includes(0) || Math.min(...Be) === 1) ? 1 : Math.min(...Be), Je = (Ve) => 24 + Ve * 14, st = (Ve) => 30 + (Ve - Fe) * 18 + 18 / 2, Ot = 102;
    let at = '<svg class="chord-svg" viewBox="0 0 108 ' + (Ot + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + we + "-ote paksusta kielestä ohueen: " + ae.map((Ve) => Ve ?? "x").join(" ") + '">';
    for (let Ve = 0; Ve <= 4; Ve++)
      at += '<line class="' + (Ve === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + Je(0) + '" y1="' + (30 + Ve * 18) + '" x2="' + Je(5) + '" y2="' + (30 + Ve * 18) + '"/>';
    return ae.forEach((Ve, nt) => {
      at += '<line class="string" x1="' + Je(nt) + '" y1="30" x2="' + Je(nt) + '" y2="' + Ot + '"/>';
    }), Fe > 1 && (at += '<text class="fret-label" x="15" y="' + (st(Fe) + 4) + '">' + Fe + "</text>"), oe && (at += '<rect class="barre" x="' + (Je(oe.from) - 6.5) + '" y="' + (st(oe.fret) - 6.5) + '" width="' + ((oe.to - oe.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ae.forEach((Ve, nt) => {
      if (Ve === null) {
        at += '<text class="marker" x="' + Je(nt) + '" y="22">×</text>';
        return;
      }
      const _t = (Pe[nt] + Ve) % 12 === ne;
      if (Ve === 0) {
        at += '<circle class="open' + (_t ? " root-open" : "") + '" cx="' + Je(nt) + '" cy="18" r="4.5"/>';
        return;
      }
      oe && Ve === oe.fret && nt >= oe.from && nt <= oe.to && !_t || (at += '<circle class="' + (_t ? "root" : "tone") + '" cx="' + Je(nt) + '" cy="' + st(Ve) + '" r="6.5"/>');
    }), at + "</svg>";
  }
  function ie(ne, ae) {
    const oe = new URLSearchParams(location.search), we = r.indexOf(oe.get("toonikka")), Ae = oe.get("asteikko");
    return {
      rootPC: we === -1 ? ne : we,
      scaleId: Object.hasOwn(x, Ae) ? Ae : ae
    };
  }
  function Me(ne, ae, oe) {
    return ne + "?" + new URLSearchParams({ toonikka: r[ae], asteikko: oe });
  }
  function De(ne, ae, oe, {
    boxes: we = [],
    onlyBoxNotes: Ae = !1,
    automatic: ye = !0,
    focusDegree: ge = "",
    grip: Se = null,
    barre: $e = null,
    label: Pe = r[ne] + " " + ae.name,
    notes: Be = null,
    targets: We = !1,
    muteFret: Fe = null
  } = {}) {
    const st = Z(oe) + 2, Ot = ye ? 680 : Math.ceil(st * 0.64), at = we.flatMap((ue) => ue.positions), Ve = {};
    ae.base.forEach(([ue, he]) => Ve[(ne + ue) % 12] = { deg: he, added: !1 }), ae.add.forEach(([ue, he]) => Ve[(ne + ue) % 12] = { deg: he, added: !0 });
    const nt = u.map((ue, he) => !!Se && Se[he] === null), _t = !!Se && Fe !== null, F = y.filter((ue, he) => nt[he]).reverse(), fe = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (F.length ? " Soittamatta jäävät kielet: " + F.join(", ") + "." : "");
    let se = '<svg viewBox="0 0 ' + st + " " + z + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (We ? "group" : "img") + '" aria-label="' + fe + '">';
    if (se += G({
      count: oe,
      cell: M,
      row: $,
      firstY: E,
      dimmed: nt.map((ue) => ue && !_t)
    }), we.forEach(({ number: ue, positions: he }) => {
      he.forEach((xe) => {
        const Oe = xe.partial ? "box-highlight box-partial" : "box-highlight";
        se += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = xe.strings.find((Et) => Et.length), vt = (I(tt[0]) + I(tt.at(-1))) / 2;
        se += '<text class="box-number" x="' + vt + '" y="' + (z - 2) + '">' + ue + "</text>", xe.strings.forEach((Et, Tn) => {
          if (!Et.length) return;
          const nn = I(Et[0]) - 16, Bt = I(Et.at(-1)) - I(Et[0]) + 32;
          se += '<rect class="box-band" x="' + nn + '" y="' + (P(Tn) - 14) + '" width="' + Bt + '" height="28" rx="14"/>';
        }), se += "</g>";
      });
    }), u.forEach((ue, he) => {
      const xe = P(he);
      nt[he] && !_t ? se += '<text class="muted-mark" x="' + B + '" y="' + (xe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : nt[he] && Fe === 0 || (se += '<line x1="' + (b + 4) + '" y1="' + xe + '" x2="' + (N - 4) + '" y2="' + xe + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), se += '<text x="7" y="' + (xe + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[he] + "</text>";
    }), Se && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = P($e.from), he = P($e.to), xe = Math.min(ue, he) - 6, Oe = Math.max(ue, he) + 6;
      se += '<rect class="barre-indicator" x="' + (I($e.fret) - 7) + '" y="' + xe + '" width="14" height="' + (Oe - xe) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return We && (se += '<g class="fret-targets">', u.forEach((ue, he) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = xe ? y[he] + "-kieli, " + xe + ". nauha" : "vapaa " + y[he] + "-kieli", tt = xe ? M : N;
        se += '<rect class="fret-target" role="button" tabindex="0" data-string="' + he + '" data-fret="' + xe + '" data-midi="' + (ue + xe) + '" aria-label="' + Oe + '" x="' + (I(xe) - tt / 2) + '" y="' + (P(he) - $ / 2) + '" width="' + tt + '" height="' + $ + '" fill="transparent"/>';
      }
    }), se += "</g>"), (Be ?? []).forEach(({ string: ue, fret: he, label: xe, kind: Oe }) => {
      se += '<g class="octave-note octave-' + Oe + '">', se += '<circle cx="' + I(he) + '" cy="' + P(ue) + '" r="' + V + '"/>', se += '<text x="' + I(he) + '" y="' + (P(ue) + 3.5) + '" font-size="' + (xe.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + xe + "</text>", se += "</g>";
    }), Se && (se += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, he) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = (ue + xe) % 12;
        if (!(Oe in Ve) || Se && Se[he] !== xe || Ae && !at.some(({ strings: Bt }) => {
          const bn = Bt[he];
          return bn.length > 0 && xe >= bn[0] && xe <= bn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", Et = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Tn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (se += '<circle class="focus-note" cx="' + I(xe) + '" cy="' + P(he) + '" r="14.5"/>');
        const nn = Se ? ' data-string="' + (he + 1) + '" data-fret="' + xe + '" data-degree="' + tt.deg + '"' : "";
        se += "<circle" + nn + ' cx="' + I(xe) + '" cy="' + P(he) + '" r="' + V + '" fill="' + Et + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', se += '<text x="' + I(xe) + '" y="' + (P(he) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Tn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), Se && (se += "</g>"), _t && nt.forEach((ue, he) => {
      if (!ue) return;
      const xe = I(Fe), Oe = P(he);
      se += '<g class="muted-mark grip-mute" data-string="' + (he + 1) + '" data-fret="' + Fe + '">', se += '<circle cx="' + xe + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', se += '<text x="' + xe + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', se += "</g>";
    }), se += "</svg>", se;
  }
  return {
    neckStyle: w,
    neckSurface: G,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: x,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: T,
    triadGrips: S,
    chordGrip: _e,
    renderChordDiagram: H,
    selectionFromURL: ie,
    selectionHref: Me,
    renderBoard: De,
    BOX_FRETS: d,
    supportsThreeNoteBoxes: de,
    syncBoxSystem: ce,
    fingeringBoxes: Q,
    boxOptions: J,
    revealPositions: le
  };
})();
globalThis.MusicMapFretboard = sv;
function Kl(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function av(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function ov(r) {
  const i = av(r), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Ye = (r) => (r % 12 + 12) % 12, lv = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], uv = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (r, i = !1, o = !1) => (i ? uv : lv)[Ye(r)] + (o ? Math.floor(r / 12) - 1 : ""), fi = (r) => Ke.CHROM[Ye(r)], ms = (r, i, o) => Ke.noteName(Ye(r), i, o);
function cv(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ye(r) < 2 ? o - 1 : i[0] === "C" && Ye(r) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], Mu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], fh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], dv = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], $i = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Ge = (r, i) => ({ string: r, fret: i, midi: Ke.OPEN_PITCHES[r] + i });
function wr(r, i, o) {
  return [...r].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, d) => Ge(u, i + d)));
}
const qe = (r) => `${r.string}:${r.fret}`, Oi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, hh = (r, i) => i === "maj" ? `${fi(r)}-duurisointu` : i === "min" ? `${fi(r)}-mollisointu` : `${fi(r)}7-sointu`, ps = [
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
], yf = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function mh(r, i) {
  const o = yf[i] ?? yf.E, u = Ye(r - o.root);
  return o.frets.flatMap((c, d) => c === null ? [] : [Ge(d, c + u)]);
}
const ou = "writes", ph = "writeRevision", vh = "writeId", Ii = 2e3, fv = 5e3, kh = 2e3;
let Pi;
function xs() {
  if (Pi) return Pi;
  const r = new Promise((i, o) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(h);
    }, d = (k) => {
      c(), o(new Error(k));
    }, h = setTimeout(() => d("Selaintietokanta ei vastannut."), Ii), m = () => d("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (y) => {
        u ? y.oldVersion === 0 && k.result.createObjectStore(ou) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const y = k.result;
        if (!u) {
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
const hv = new Uint32Array([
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
function hi(r) {
  const i = new TextEncoder().encode(r), o = i.length + 9 + 63 >>> 6, u = new Uint32Array(o * 16);
  for (let m = 0; m < i.length; m++) u[m >>> 2] |= i[m] << 24 - (m & 3) * 8;
  u[i.length >>> 2] |= 128 << 24 - (i.length & 3) * 8;
  const c = i.length * 8;
  u[o * 16 - 1] = c >>> 0, u[o * 16 - 2] = Math.floor(c / 4294967296);
  const d = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]), h = new Uint32Array(64);
  for (let m = 0; m < o; m++) {
    for (let E = 0; E < 16; E++) h[E] = u[m * 16 + E];
    for (let E = 16; E < 64; E++) {
      const M = h[E - 15], $ = h[E - 2];
      h[E] = h[E - 16] + ((M >>> 7 | M << 25) ^ (M >>> 18 | M << 14) ^ M >>> 3) + h[E - 7] + (($ >>> 17 | $ << 15) ^ ($ >>> 19 | $ << 13) ^ $ >>> 10);
    }
    let k = d[0], y = d[1], v = d[2], g = d[3], x = d[4], w = d[5], b = d[6], N = d[7];
    for (let E = 0; E < 64; E++) {
      const M = N + ((x >>> 6 | x << 26) ^ (x >>> 11 | x << 21) ^ (x >>> 25 | x << 7)) + (x & w ^ ~x & b) + hv[E] + h[E] | 0, $ = ((k >>> 2 | k << 30) ^ (k >>> 13 | k << 19) ^ (k >>> 22 | k << 10)) + (k & y ^ k & v ^ y & v) | 0;
      N = b, b = w, w = x, x = g + M | 0, g = v, v = y, y = k, k = M + $ | 0;
    }
    d[0] += k, d[1] += y, d[2] += v, d[3] += g, d[4] += x, d[5] += w, d[6] += b, d[7] += N;
  }
  return Array.from(d, (m) => m.toString(16).padStart(8, "0")).join("");
}
function pr(r) {
  try {
    const i = JSON.parse(r ?? "null"), o = i?.[ph];
    return {
      version: i?.version,
      id: i?.[vh],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function mv(r, i, o) {
  return i === void 0 ? r : { ...r, [ph]: i, [vh]: o };
}
function pv(r) {
  return r ? "revision" in r ? { last: { ...r, version: pr(r.raw ?? null).version } } : r : {};
}
function Fa(r, i) {
  return r.revision === i.revision && r.id === i.id;
}
function Cn() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function Za(r, i, o, u) {
  return new Promise((c, d) => {
    const h = o - Date.now();
    if (h <= 0) {
      d(Cn());
      return;
    }
    const m = r.transaction(ou, "readwrite", { durability: "strict" });
    let k = !0, y;
    const v = () => {
      k = !1, clearTimeout(x);
    }, g = (w) => {
      if (k) {
        v();
        try {
          m.abort();
        } catch {
        }
        d(w);
      }
    }, x = setTimeout(() => g(Cn()), h);
    m.oncomplete = () => {
      k && (v(), c(y));
    }, m.onabort = () => {
      k && (v(), d(m.error ?? Cn()));
    };
    try {
      const w = m.objectStore(ou), b = w.get(i);
      b.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            g(Cn());
            return;
          }
          try {
            y = u(pv(b.result), w);
          } catch (N) {
            g(N);
          }
        }
      };
    } catch (w) {
      g(w);
    }
  });
}
function _u(r, i) {
  if (r === null) return "tyhja";
  let o;
  try {
    o = JSON.parse(r);
  } catch {
    return "rikkinainen";
  }
  return !o || typeof o != "object" || Array.isArray(o) ? "rikkinainen" : i ? i.includes(o.version) ? "tunnettu" : "tuntematon" : "tunnettu";
}
function vv(r, i) {
  const o = new Set((r.known ?? []).map((c) => c.digest)), u = r.confirmed?.predecessor;
  return u && o.add(u), i !== void 0 && o.add(hi(i)), o;
}
function lu(r, i, o, u, c) {
  if (o === i) return { kind: "ajantasainen" };
  if (o === null) return { kind: "puuttuu" };
  const d = hi(o);
  if (vv(r, c).has(d)) return { kind: "vanhempi", digest: d };
  const h = r.kept?.find((k) => k.digest === d);
  if (h) return { kind: h.reason === "tuntematon" ? "tuntematon" : "talletettu", digest: d };
  const m = _u(o, u);
  return { kind: m === "tunnettu" ? "eriava" : m === "tyhja" ? "puuttuu" : m, digest: d };
}
const uu = (r) => r === "eriava" || r === "tuntematon" || r === "rikkinainen";
function Da(r, i, o, u, c) {
  const d = r ?? [];
  return d.some((h) => h.digest === o) ? d : [...d, { digest: o, raw: i, reason: u, at: Date.now(), revision: c }].slice(-3);
}
function Ul(r, ...i) {
  let o = r ?? [];
  for (const u of i)
    u && !o.some((c) => c.digest === u.digest) && (o = [...o, u]);
  return o.slice(-16);
}
function fr(r, i, o, u) {
  const c = {
    raw: o,
    mirrored: i === "ajantasainen",
    mirror: i,
    kept: (r.kept ?? []).map(({ digest: d, reason: h, at: m, raw: k }) => ({ digest: d, reason: h, at: m, bytes: k.length }))
  };
  return r.ambiguous && (c.ambiguous = r.ambiguous), u && (c.unknown = u), c;
}
function Ri(r) {
  const i = {};
  for (const [o, u] of Object.entries(r))
    u !== void 0 && !(Array.isArray(u) && !u.length) && (i[o] = u);
  return i;
}
function yh(r, i, o) {
  const u = pr(i), c = r.intent;
  let d = r.ambiguous;
  const h = Math.max(r.last?.revision ?? 0, c?.revision ?? 0, u.revision ?? 0), m = Date.now() - o >= kh;
  if (c && Fa(c, u)) return { raw: i, floor: h, ambiguous: d };
  if (c) {
    if (!m) return { raw: i, floor: h, ambiguous: d, wait: !0 };
    d = { kind: "aie", revision: c.revision, id: c.id, mirror: i === null ? null : hi(i), at: Date.now() };
  }
  const k = r.last;
  return !k || Fa(k, u) ? { raw: i, floor: h, ambiguous: d } : k.raw !== void 0 && Fa(k, pr(k.raw)) ? { raw: k.raw, floor: h, ambiguous: d, predecessor: k.predecessor, authoritative: !0 } : m ? (d ??= { kind: "kuittaus", revision: k.revision, id: k.id, mirror: i === null ? null : hi(i), at: Date.now() }, { raw: i, floor: h, ambiguous: d }) : { raw: i, floor: h, ambiguous: d, wait: !0 };
}
const gh = /* @__PURE__ */ Symbol("näkyvyysraja");
function xh(r, i) {
  try {
    return r.getItem(i);
  } catch {
    return;
  }
}
function kv(r, i, o, u, c, d, h, m) {
  const k = xh(u, o);
  if (m.forget && k === void 0) throw Cn();
  const y = r.confirmed;
  let { kept: v, known: g, ambiguous: x } = r, w, b;
  if (y) {
    if (w = y.raw, b = y.revision, k !== void 0) {
      const V = lu(r, y.raw, k, m.versions);
      uu(V.kind) && (v = Da(v, k, V.digest, V.kind, y.revision));
    }
    g = Ul(
      g,
      { revision: y.revision, digest: y.digest ?? hi(y.raw) },
      y.predecessor ? { revision: 0, digest: y.predecessor } : void 0
    );
  } else {
    if (k === void 0) throw Cn();
    const V = yh(r, k, h);
    if (V.wait) return gh;
    if ({ raw: w, floor: b, ambiguous: x } = V, V.authoritative) {
      const B = lu(r, w, k, m.versions, V.predecessor);
      uu(B.kind) && (v = Da(v, k, B.digest, B.kind, b));
    }
  }
  const N = w === null ? null : y?.digest ?? hi(w);
  !y && N && (g = Ul(g, { revision: pr(w).revision ?? 0, digest: N }));
  const E = _u(w, m.versions);
  if (m.replace !== void 0 ? m.replace !== N : E === "tuntematon")
    throw new Error("Tuntematonta tallennusversiota ei korvata ilman erillistä vahvistusta.");
  const M = Math.max(b, pr(w).revision ?? 0, x?.revision ?? 0) + 1;
  if (!Number.isSafeInteger(M)) throw Cn();
  const $ = c(w, M, d);
  if ($ === void 0) {
    const V = Ri(y ? { ...r, kept: v, known: r.known } : { ...r, intent: x && r.intent ? void 0 : r.intent, ambiguous: x, kept: v });
    return JSON.stringify(V) !== JSON.stringify(Ri(r)) && i.put(V, o), { raw: w };
  }
  if (!Fa({ revision: M, id: d }, pr($))) throw Cn();
  if (w !== null && (E === "tuntematon" || E === "rikkinainen") && (v = Da(v, w, N, E, b)), m.forget) {
    const V = [...r.kept ?? [], ...v ?? []].filter((B) => B.reason !== "tuntematon");
    g = Ul(g, ...V.map((B) => ({ revision: 0, digest: B.digest }))), v = void 0, x = void 0;
  }
  return i.put(Ri({
    confirmed: { revision: M, id: d, raw: $, predecessor: N, mirrored: !1, digest: hi($) },
    known: g,
    kept: v,
    ambiguous: x
  }), o), { raw: $ };
}
const jh = /* @__PURE__ */ Symbol("julkaise uudelleen");
function yv(r, i, o, u, c, d) {
  const h = r.confirmed, m = xh(u, o);
  if (!h) {
    if (m === void 0) throw Cn();
    const g = yh(r, m, d), w = _u(g.raw, c.versions) === "tuntematon" && g.raw !== null ? { digest: hi(g.raw), where: "tallenne" } : void 0;
    return fr(
      { ...r, ambiguous: g.wait ? r.ambiguous : g.ambiguous },
      g.raw === m ? "ajantasainen" : "odottaa",
      g.raw,
      w
    );
  }
  if (m === void 0) return fr(r, "lukuvirhe", h.raw);
  const k = lu(r, h.raw, m, c.versions), y = c.forget && (k.kind === "eriava" || k.kind === "rikkinainen");
  if (uu(k.kind) && !y && !r.kept?.some((g) => g.digest === k.digest))
    return i.put(Ri({ ...r, kept: Da(r.kept, m, k.digest, k.kind, h.revision) }), o), jh;
  if (k.kind === "tuntematon" && c.replace !== k.digest)
    return fr(r, "tuntematon", h.raw, { digest: k.digest, where: "peili" });
  if (k.kind !== "ajantasainen")
    try {
      u.setItem(o, h.raw);
    } catch {
      return fr(r, "odottaa", h.raw);
    }
  const v = h.mirrored ? r : { ...r, confirmed: { ...h, mirrored: !0 } };
  return v !== r && i.put(Ri(v), o), fr(v, "ajantasainen", h.raw);
}
async function qa(r, i, o, u, c = {}) {
  const d = Date.now();
  for (let h = 0; h < 3; h++) {
    const m = await Za(r, i, u, (k, y) => yv(k, y, i, o, c, d));
    if (m !== jh) return m;
  }
  throw Cn();
}
const gv = (r) => new Promise((i) => setTimeout(i, r));
function xv(r, i, o, u = {}) {
  return js(r, async () => {
    const c = await xs();
    return qa(c, r, i, Date.now() + Ii, { versions: u.versions });
  }, o);
}
function jv(r, i, o, u, c = {}) {
  return js(r, async () => {
    const d = await xs(), h = Date.now();
    let m = h + Ii;
    const k = crypto.randomUUID();
    let y;
    for (; !y; ) {
      const v = await Za(
        d,
        r,
        m,
        (g, x) => kv(g, x, r, i, o, k, h, c)
      );
      v !== gh ? y = v : (m = Math.max(m, h + kh + Ii), await gv(25));
    }
    try {
      return await qa(d, r, i, Math.max(m, Date.now() + 500), c);
    } catch {
      return { ...fr({}, "odottaa", y.raw), unread: !0 };
    }
  }, u);
}
function wv(r, i) {
  return js(r, async () => {
    const o = await xs();
    return Za(o, r, Date.now() + Ii, (u) => ({ copies: u.kept ?? [], ambiguous: u.ambiguous }));
  }, i);
}
function Sv(r) {
  const i = { digests: r.kept.filter((o) => o.reason !== "tuntematon").map((o) => o.digest) };
  if (r.ambiguous) {
    const { kind: o, revision: u, id: c } = r.ambiguous;
    i.ambiguous = { kind: o, revision: u, id: c };
  }
  return i;
}
const Ev = (r, i) => r.kind === i.kind && r.revision === i.revision && r.id === i.id;
function Nv(r, i, o, u, c = {}) {
  return js(r, async () => {
    const d = await xs(), h = Date.now() + Ii, m = new Set(o.digests);
    return await Za(d, r, h, (k, y) => {
      const v = k.kept?.filter((x) => !m.has(x.digest)), g = k.ambiguous && o.ambiguous && Ev(k.ambiguous, o.ambiguous) ? void 0 : k.ambiguous;
      (v?.length !== k.kept?.length || g !== k.ambiguous) && y.put(Ri({ ...k, kept: v, ambiguous: g }), r);
    }), qa(d, r, i, h, { versions: c.versions });
  }, u);
}
function Cv(r, i, o, u, c = {}) {
  return js(r, async () => {
    const d = await xs();
    return qa(d, r, i, Date.now() + Ii, { versions: c.versions, replace: o });
  }, u);
}
async function js(r, i, o) {
  if (!o) return i();
  const u = new AbortController();
  let c = !1, d;
  try {
    return await new Promise((h, m) => {
      d = setTimeout(() => {
        m(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, fv), o.request(r, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return c = !0, clearTimeout(d), i().then(h, m);
      }).catch(m);
    });
  } catch (h) {
    if (clearTimeout(d), c || u.signal.aborted) throw h;
    return i();
  }
}
const Ba = {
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
}, eo = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, ci = (r, i, o, u) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(o, r)) : u, En = (r, i, o) => i.includes(r) ? r : o;
function vs(r) {
  const i = { ...Ba };
  i.mode = En(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...Ba.strings]), i.min = Math.round(ci(r.min, 0, 24, i.min)), i.max = Math.round(ci(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (i[o] = r[o]);
  return i.check = En(r.check, ["class", "pitch"], i.check), i.input = En(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(ci(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Ke.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(ci(r.box, 0, 5, i.box)), i.order = En(r.order, ["random", "up", "down"], i.order), i.chord = En(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = En(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = En(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...Ba.intervals]), i.direction = En(r.direction, ["up", "down", "both"], i.direction), i.hints = En(r.hints, ["off", "always", "fade"], i.hints), i.activity = En(r.activity, ["play", "degree"], i.activity), i.minRms = ci(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = ci(r.clarity, 0.85, 0.99, i.clarity), i.stability = ci(r.stability, 120, 800, i.stability), i.cents = ci(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function gf(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [c, d] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(u, { [d]: o.get(c) });
  for (const [c, d] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (u[d] = Number(o.get(c)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, d] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (u[d] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), d = c.charAt(0).toUpperCase() + c.slice(1), h = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Ke.CHROM.indexOf(d), h.indexOf(d), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(d));
    m >= 0 && (u.root = m);
  }
  return vs(u);
}
function Tv(r) {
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
const Fi = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Bn = (r) => r.mode === "scale" && r.order !== "random", wh = (r) => ["note", "degree"].includes(Fi(r)) ? "class" : Bn(r) ? "pitch" : r.check, Oa = (r) => Fi(r) === "mic", Fn = "musiikin-kartta:harjoittelu", Au = 3, ls = [1, 2, Au], za = () => ({ version: Au, settings: { ...Ba }, stats: {}, recent: [], sessions: [] }), Sh = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, dn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function bv(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => dn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || dn(r.errors)) && (r.ema === void 0 || dn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || dn(r.emaMs));
}
function Mv(r) {
  return !!r && typeof r.id == "string" && dn(r.count) && dn(r.first) && r.first <= r.count && dn(r.ms) && dn(r.at) && (r.solo === void 0 || dn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || dn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Hl(r) {
  if (!r) return za();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((h) => !bv(h))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((h) => !h || typeof h.id != "string" || !dn(h.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((h) => !Mv(h)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = vs(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const d = {
    version: Au,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([h, m]) => [h, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (d.notice = "hints-default"), dn(i.replacedAt) && (d.replacedAt = i.replacedAt), d;
}
const xf = 2500, _v = 8e3, jf = 0.3, ks = (r) => r.ema ?? r.correct / r.attempts, ys = (r) => r.emaMs ?? r.totalMs / r.attempts;
function Pu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (ys(r) - xf) / (_v - xf)));
  return ks(r) * 0.65 + i * 0.35;
}
function Av(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - Pu(r)) * 3;
}
class wf {
  constructor(i, o) {
    this.storage = i, this.locks = o;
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
  data = za();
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
    return [...this.pending.values()].filter(({ failed: i, result: o }) => i && o.at > (this.data.replacedAt ?? -1) && !this.data.recent.some((u) => u.id === o.id)).map(({ result: i }) => ({ result: i }));
  }
  show(i) {
    this.data = Hl(i), this.cached = i;
  }
  applyResult(i) {
    const { mirror: o, kept: u, ambiguous: c, unknown: d } = i;
    this.evidence = i.unread ? { ...this.evidence, mirror: o } : { mirror: o, kept: u, ambiguous: c, unknown: d }, this.stored = i.raw;
    try {
      this.show(i.raw);
    } catch {
      this.warning = "Selaimessa on tuntematon tai vioittunut harjoitustallenne. Sitä ei korvata tavallisella tallennuksella. Tämän käynnin vastaukset voi ladata erikseen.";
      return;
    }
    for (const [h, m] of this.pending)
      (m.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((k) => k.id === h)) && this.pending.delete(h);
    this.warning = o === "ajantasainen" || o === "tuntematon" ? "" : "Tiedot ovat selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  async recover() {
    try {
      this.storage && this.applyResult(await xv(Fn, this.storage, this.locks, { versions: ls }));
    } catch {
      this.warn();
    }
  }
  evidenceAction(i) {
    const o = this.storage;
    return !o || !this.ordered ? Promise.resolve() : (this.queue = this.queue.then(async () => {
      try {
        this.applyResult(await i(o));
      } catch {
        this.warn();
      }
      this.notify();
    }), this.queue);
  }
  /** Eriävät kopiot, epäselvä aie ja korvaamaton tuntematon tallenne yhtenä vientitiedostona. */
  async evidenceExport() {
    const { copies: i, ambiguous: o } = await wv(Fn, this.locks);
    return {
      type: "eriavat-selaintallenteet",
      key: Fn,
      exportedAt: Date.now(),
      copies: i.map(({ reason: u, at: c, revision: d, digest: h, raw: m }) => ({ reason: u, at: c, revision: d, digest: h, raw: m })),
      ambiguous: o ?? null,
      current: this.evidence.unknown?.where === "tallenne" ? this.stored : null
    };
  }
  /** Käyttäjä poistaa ilmoituksessa näytetyt kopiot ja epäselvän aikeen. Myöhemmin talletetut säilyvät. */
  forgetEvidence(i) {
    return this.evidenceAction((o) => Nv(Fn, o, i, this.locks, { versions: ls }));
  }
  /** Erikseen vahvistettu korvaus: tuntematon yhteensopivuuskopio korvataan vahvistetulla sisällöllä. */
  replaceUnknownMirror() {
    const i = this.evidence.unknown?.where === "peili" ? this.evidence.unknown.digest : void 0;
    return i ? this.evidenceAction((o) => Cv(Fn, o, i, this.locks, { versions: ls })) : Promise.resolve();
  }
  /** Erikseen vahvistettu korvaus: tuntematon tallenne korvataan tyhjillä tuloksilla. Alkuperäinen jää talteen. */
  replaceUnknownStored() {
    const i = this.evidence.unknown?.where === "tallenne" ? this.evidence.unknown.digest : void 0;
    if (!i) return Promise.resolve();
    const o = Date.now();
    return this.edit((u) => ({ ...za(), settings: u.settings, replacedAt: o }), void 0, !0, { replace: i });
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(i, o, u = !1, c = {}) {
    const d = () => {
      const k = o && this.pending.get(o);
      k && (k.failed = !0), this.warn();
    }, h = (k, y, v) => {
      let g;
      try {
        g = Hl(k);
      } catch (w) {
        if (!u) throw w;
        let b;
        try {
          b = JSON.parse(k ?? "null")?.version;
        } catch {
        }
        if (b !== void 0 && !ls.includes(b) && c.replace === void 0) throw w;
        g = this.data;
      }
      const x = i(g);
      return x && JSON.stringify(mv(x, y, v));
    };
    if (!this.ordered || !this.storage) {
      try {
        const k = h(this.storage?.getItem(Fn) ?? this.cached);
        k !== void 0 && this.storage ? (this.storage.setItem(Fn, k), this.show(k)) : k !== void 0 && typeof window > "u" ? this.show(k) : !this.storage && typeof window < "u" && d(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
      } catch {
        d();
      }
      this.notify();
      return;
    }
    const m = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await jv(Fn, m, h, this.locks, { ...c, versions: ls })), o && this.pending.delete(o);
      } catch {
        d();
      }
      this.notify();
    }), this.queue;
  }
  settings(i, o = this.data.settings) {
    const u = Object.keys(i).filter((d) => JSON.stringify(i[d]) !== JSON.stringify(o[d])), c = Object.fromEntries(u.map((d) => [d, i[d]]));
    return this.edit((d) => ({ ...d, settings: vs({ ...d.settings, ...c }) }));
  }
  dismissNotice() {
    return this.edit((i) => (delete i.notice, i));
  }
  record(i, o) {
    return this.pending.set(i.id, { result: i, failed: !1 }), this.notify(), this.edit((u) => {
      if (i.at <= (u.replacedAt ?? -1) || u.recent.some((k) => k.id === i.id)) return;
      const c = Sh(i), d = u.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, h = Number(i.first), m = {
        attempts: d.attempts + 1,
        correct: d.correct + h,
        errors: d.errors + i.errors,
        totalMs: d.totalMs + i.ms,
        lastSeen: i.at,
        ema: d.attempts ? ks(d) + jf * (h - ks(d)) : h,
        emaMs: d.attempts ? ys(d) + jf * (i.ms - ys(d)) : i.ms
      };
      return Object.defineProperty(u.stats, c, { value: m, writable: !0, configurable: !0, enumerable: !0 }), u.recent = [...u.recent, i].slice(-500), this.putSession(u, o?.(u.replacedAt, u.recent)), u;
    }, i.id);
  }
  putSession(i, o) {
    if (o)
      return i.sessions = [...i.sessions.filter((u) => u.id !== o.id), o].slice(-200), i;
  }
  session(i) {
    return this.edit((o) => this.putSession(o, typeof i == "function" ? i(o.replacedAt, o.recent) : i));
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(i) {
    if (!i.trim()) throw new Error("Tyhjä tiedosto");
    const o = Hl(i), u = Date.now();
    return this.edit(() => ({ ...o, replacedAt: u }), void 0, !0);
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    const i = Date.now();
    return this.edit((o) => ({ ...za(), settings: o.settings, replacedAt: i }), void 0, !0, { forget: !0 });
  }
}
const Pv = 4e3, Sf = 12, Lv = 1500;
function Rv(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - Sf : i.right > u && (c = i.right - u + Sf), c === 0) return null;
  const d = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(d - r.scrollLeft) < 1 ? null : d;
}
function Ov(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function Eh(r, i, o, { stickySelector: u, enabled: c = !0, playback: d } = {}) {
  const h = A.useRef(0), m = A.useRef(!1), k = A.useRef(""), y = A.useRef(0), v = A.useRef(d);
  A.useEffect(() => {
    const g = r.current;
    if (!g || !c) return;
    const x = () => {
      h.current = Date.now() + Pv;
    }, w = () => {
      m.current = !0, x();
    }, b = () => {
      m.current && (m.current = !1, x());
    }, N = (E) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(E.key) && x();
    };
    return g.addEventListener("pointerdown", w, { passive: !0 }), g.addEventListener("touchstart", w, { passive: !0 }), g.addEventListener("wheel", x, { passive: !0 }), g.addEventListener("keydown", N), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", w), g.removeEventListener("touchstart", w), g.removeEventListener("wheel", x), g.removeEventListener("keydown", N), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [r, c]), A.useLayoutEffect(() => {
    const g = d !== void 0 && !!d && d !== v.current;
    v.current = d, g && !m.current && (h.current = 0);
  }, [d]), A.useLayoutEffect(() => {
    d === void 0 && k.current === "" && o !== "" && Date.now() - y.current > Lv && !m.current && (h.current = 0), k.current !== "" && o === "" && (y.current = Date.now()), k.current = o;
    const g = r.current;
    if (!g || !c || !o || m.current || Date.now() < h.current) return;
    const x = g.querySelector(i);
    if (!x || u && x.closest(u)) return;
    const w = g.getBoundingClientRect(), b = x.getBoundingClientRect(), N = u ? g.querySelector(u) : null, E = N && getComputedStyle(N).position === "sticky" ? N.getBoundingClientRect().width : 0, M = {
      left: w.left,
      right: w.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: E
    }, $ = Rv(M, b);
    if ($ === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Ov(M, b);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: $, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = $;
  }, [r, i, o, u, c, d]);
}
const $v = new Set(Ke.neckStyle.markers), Iv = Ke.STRING_NAMES;
function cu({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Iv[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Nh = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Fv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Ch({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (o, u) => {
      const c = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : $v.has(c) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function mi({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: d = "Otelauta", follow: h = "hints", playback: m }) {
  const { strings: k, min: y, max: v } = r, g = Math.max(1, y), x = Math.max(0, v - g + 1), w = A.useMemo(() => {
    if (!x) return "";
    const P = 46, K = Ke.neckStyle.rail + (g - 1) * P, G = Ke.neckSurface({ count: v, cell: P, row: P, firstY: P / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${x * P} ${6 * P}" preserveAspectRatio="none">${G}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [g, x, v]), b = { "--cols": x, "--neck-surface": w }, [N, E] = A.useState({ string: Math.min(...k), fret: y }), M = A.useRef(null), $ = new Map(i.map((P) => [qe(P), P])), V = i.map((P) => `${qe(P)}${P.kind}`).join(",");
  A.useEffect(() => {
    if (h !== "hints") return;
    const P = M.current, K = P?.querySelector(".target, .anchor");
    P && K && !K.matches("th.open-fret") && (P.scrollLeft += K.getBoundingClientRect().left - P.getBoundingClientRect().left - P.clientWidth / 2 + K.clientWidth / 2);
  }, [V, h]), A.useEffect(() => {
    h === "playing" && M.current && (M.current.scrollLeft = 0);
  }, [h, y, v]);
  const B = i.find((P) => P.kind === "playing");
  Eh(M, ".playing", B ? qe(B) : "", { stickySelector: "tbody th", enabled: h === "playing", playback: m });
  const [z, Z] = A.useState({ left: !1, right: !1 });
  A.useEffect(() => {
    const P = M.current;
    if (!P) return;
    const K = () => {
      const me = P.scrollLeft > 2, Te = P.scrollLeft + P.clientWidth < P.scrollWidth - 2;
      Z((X) => X.left === me && X.right === Te ? X : { left: me, right: Te });
    };
    K(), P.addEventListener("scroll", K, { passive: !0 });
    const G = typeof ResizeObserver > "u" ? null : new ResizeObserver(K);
    return G?.observe(P), () => {
      P.removeEventListener("scroll", K), G?.disconnect();
    };
  }, [V, y, v]);
  const I = k.includes(N.string) && N.fret >= y && N.fret <= v ? N : { string: Math.min(...k), fret: y };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (z.left ? " more-left" : "") + (z.right ? " more-right" : ""), children: [
    (z.left || z.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      z.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      z.left && z.right ? "molemmilla puolilla" : z.right ? "oikealla" : "vasemmalla",
      z.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: M, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: b, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        d,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Ch, { min: g, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((P, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: Nh(K), children: [
        y > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${tn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(cu, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        wr([K], y, v).map((G) => {
          const me = $.get(qe(G)), Te = `${tn[K]}-kieli, ${$i(G.fret)}`, X = G.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(X, { scope: G.fret === 0 ? "row" : void 0, className: `${G.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": G.fret,
              tabIndex: I.string === K && I.fret === G.fret ? 0 : -1,
              onFocus: () => E(G),
              onKeyDown: (re) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(re.key)) return;
                re.preventDefault();
                const U = [...k].sort((le, J) => le - J), de = U.indexOf(K), ce = re.key === "ArrowUp" ? U[Math.max(0, de - 1)] : re.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : K, Q = re.key === "Home" ? y : re.key === "End" ? v : Math.max(y, Math.min(v, G.fret + (re.key === "ArrowRight" ? 1 : re.key === "ArrowLeft" ? -1 : 0)));
                re.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Te + (me ? `, ${Fv[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => c?.(G),
              children: [
                G.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(cu, { string: K }),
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
function Dv({ area: r, stats: i, input: o, check: u, flats: c }) {
  const { strings: d, min: h, max: m } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - h + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Ch, { min: h, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((y, v) => /* @__PURE__ */ a.jsxs("tr", { className: d.includes(v) ? "" : "unused", style: Nh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(cu, { string: v }) }),
      wr([v], h, m).map((g) => {
        const x = Object.hasOwn(i, k + qe(g)) ? i[k + qe(g)] : void 0, w = Pu(x), b = w === null ? "unseen" : x.attempts < 3 ? "few" : w >= 0.8 ? "strong" : w >= 0.5 ? "growing" : "weak", N = `${tn[v]}-kieli, ${$i(g.fret)}, ${ze(g.midi, c)}`, E = x ? `${Math.round(w * 100)} %, ${x.correct}/${x.attempts} heti oikein, viime aikoina ${Math.round(ks(x) * 100)} % ja ${(ys(x) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${b}`, title: `${N}: ${E}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: w === null ? "·" : x.attempts < 3 ? "?" : Math.round(w * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            N,
            ": ",
            E
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const Bv = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", to = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Oi[r.mode === "caged" ? "maj" : r.chord].tones, Th = (r) => Ke.fingeringBoxes(r.root, Ke.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Di(r) {
  if (r.mode === "caged") {
    const i = mh(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = Th(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function zv(r) {
  const i = Di(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function ws(r) {
  const i = Di(r), o = wr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((d) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ye(d.midi)));
  if (r.mode === "caged") {
    const d = new Set(mh(r.root, r.shape).map(qe));
    return o.filter((h) => d.has(qe(h)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((d) => to(r).some(([h]) => Ye(d.midi - r.root) === h));
  if (r.mode !== "scale" || !r.box) return u;
  const c = Th(r);
  return u.filter((d) => {
    const h = c.strings[d.string];
    return h.length > 0 && d.fret >= h[0] && d.fret <= h.at(-1);
  });
}
function bh(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((d) => i.filter((h) => h.midi === d.midi + (u === "down" ? -c : c)).map((h) => ({ reference: d, target: h })))
  }))).filter((u) => u.pairs.length);
}
function Vv(r) {
  const i = to(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(r.chordTone));
}
function du(r) {
  const i = ws(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = Vv(r).filter(([c]) => !i.some((d) => Ye(d.midi - r.root) === c));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !bh(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Bn(r) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Kv(r, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function Mh(r) {
  return Bn(r) ? new Set(ws(r).map((i) => i.midi)).size : r.rounds;
}
function Uv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function dr(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((h, m) => h + m, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(c * r.length)];
  let d = c * u;
  for (let h = 0; h < r.length; h++)
    if (d -= i[h], d < 0) return r[h];
  return r.at(-1);
}
const Ef = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function Li(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function Hv(r, i, o = {}, u, c = Math.random) {
  const d = du(r);
  if (d) throw new Error(d);
  const h = wh(r), m = Fi(r), k = h === "pitch", y = (I) => r.weak ? Av(o[Sh({ input: m, check: h, hint: !1, item: I })]) : 1, v = (I) => dr(I, I.map(() => 1), c), g = ws(r), x = { check: h, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const I = Li(g, (G) => !!u && qe(G) === qe(u.position)), P = dr(I, I.map((G) => y(`notes:${qe(G)}`)), c), K = ze(P.midi, r.flats, k);
    return {
      ...x,
      position: P,
      midi: P.midi,
      name: K,
      item: `notes:${qe(P)}`,
      prompt: `Etsi ${K} ${Mu[P.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const I = (me) => `ear-note:${Ye(me.midi)}${r.reference ? ":ref" : ""}`, P = Li(g, (me) => !!u && Ye(me.midi) === Ye(u.midi)), K = dr(P, P.map((me) => y(I(me))), c), G = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...x,
      position: K,
      midi: K.midi,
      name: ze(K.midi, r.flats),
      item: I(K),
      choices: "note",
      reference: G,
      sound: G === void 0 ? [K.midi] : [G, K.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const I = Li(g, (K) => !!u && K.midi === u.midi), P = dr(I, I.map((K) => y(`repeat:${K.midi}`)), c);
    return {
      ...x,
      position: P,
      midi: P.midi,
      name: ze(P.midi, r.flats, !0),
      item: `repeat:${P.midi}`,
      sound: [P.midi],
      prompt: "Kuuntele sävel ja etsi se kitarasta."
    };
  }
  if (r.mode === "interval") {
    const I = Li(bh(r, g), (G) => u?.interval === G.iv && u?.direction === G.direction), P = dr(I, I.map((G) => y(`interval:${G.iv}:${G.direction}`)), c), K = v(Li(P.pairs, (G) => u?.reference === G.reference.midi));
    return {
      ...x,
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
  const w = to(r);
  let b, N = 0;
  if (Bn(r)) {
    const I = Kv(r, g);
    N = I.length, b = I[i % I.length];
  } else {
    const I = w.filter(([G]) => g.some((me) => Ye(me.midi - r.root) === G)), P = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [w[i % w.length]] : w.filter(([, G]) => G.endsWith(r.chordTone)) : Li(I, ([G]) => u?.interval === G), [K] = dr(P, P.map(([G]) => y(Ef(r, G))), c);
    b = v(Li(g.filter((G) => Ye(G.midi - r.root) === K), (G) => !!u && qe(G) === qe(u.position)));
  }
  const E = Ye(b.midi - r.root), M = w.find(([I]) => I === E)[1], $ = ms(r.root, E, M), V = k ? $ + cv(b.midi, $) : $, B = r.mode === "scale" ? `${fi(r.root)}-${Ke.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${fi(r.root)}-duurisointu, ${r.shape}-muoto` : hh(r.root, r.chord), z = r.mode !== "caged" && r.activity === "degree", Z = z ? `${B}: mikä aste on ${$}?` : N ? `${B} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % N + 1}/${N}: ${M}. aste (${V}).` : `${B}: etsi ${M}. aste${k ? ` (${V})` : ""}.`;
  return {
    ...x,
    position: b,
    midi: b.midi,
    name: V,
    item: Ef(r, E),
    prompt: Z,
    degree: M,
    interval: E,
    choices: z ? "degree" : "position"
  };
}
function fu(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(r) === Ye(i) : r === i);
}
function _h(r, i, o) {
  return fu(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : Bv(r) ? ws(r).some((u) => qe(u) === qe(o)) : !0 : !1;
}
function Gv(r, i) {
  const o = Di(r);
  return wr(o.strings, o.min, o.max).filter((u) => _h(r, i, u));
}
const Rt = (r, i, o) => ({ ...r, label: i, kind: o }), Wv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function Qv(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Di(r), d = wr(c.strings, c.min, c.max), h = Gv(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: h.map((M) => Rt(M, i.name, "answer")), text: `${i.name} on ${fh[i.position.string]}: ${$i(i.position.fret)}.` };
    const N = d.find((M) => M.string === i.position.string), E = ze(N.midi, r.flats);
    return {
      marks: [Rt(N, E, "anchor")],
      text: `Apupiste: ${dv[N.string]} ${N.fret === 0 ? "vapaa sävel" : N.fret + ". nauhan sävel"} on ${E}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Rt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Rt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${$i(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: h.map((N) => Rt(N, ze(N.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${Mu[i.position.string]}.` };
  if (r.mode === "interval") {
    const N = ze(i.reference, r.flats, !0), E = d.filter((M) => M.midi === i.reference).map((M) => Rt(M, N, "anchor"));
    return u ? {
      marks: [...E, ...h.map((M) => Rt(M, ze(M.midi, r.flats, !0), "answer"))],
      text: `${Wv(ps[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${N} → ${i.name}.`
    } : { marks: E, text: `Alkusävel ${N} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = ws(r), k = to(r), y = (N) => k.find(([E]) => E === Ye(N.midi - r.root))?.[1] ?? "", v = ms(r.root, i.interval, i.degree), g = m.filter((N) => Ye(N.midi - r.root) === 0), x = (N) => h.some((E) => qe(E) === qe(N)), w = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: m.map((N) => Rt(N, y(N), x(N) ? "answer" : "shape")), text: w } : { marks: m.map((N) => Rt(N, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const b = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const N = m.filter((E) => Ye(E.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((E) => Rt(E, "1", "anchor")), ...N.map((E) => Rt(E, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: N.map((E) => Rt(E, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((E) => Rt(E, "1", "anchor")), ...N.map((E) => Rt(E, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((N) => !x(N)).map((N) => Rt(N, "1", "anchor")), ...h.map((N) => Rt(N, i.degree, "answer"))], text: w } : i.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${fi(r.root)}.` } : { marks: g.map((N) => Rt(N, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class Yv {
  constructor(i, o, u, c = () => performance.now(), d = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = d, this.total = Mh(i);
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
      this.question = Hv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Uv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
  answer(i, o, u, c = 0) {
    if (this.phase !== "active" || !this.question) return "ignored";
    const d = this.question;
    if (!(o === "degree" ? i === d.interval : o === "note" ? fu(d.midi, i, "class") : o === "board" ? !!u && _h(this.settings, d, u) : fu(d.midi, i, d.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${qe(m)}` : d.item,
      mode: this.settings.mode,
      input: o,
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
    return m ? k.position = qe(m) : this.settings.mode === "notes" && (k.position = qe(d.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function hu(r) {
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
const mu = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], vr = (r) => mu.find(([i]) => i === r)?.[1] ?? r;
function Kt({ label: r, children: i }) {
  const o = A.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    A.cloneElement(i, { id: o })
  ] });
}
function Nf({ legend: r, name: i, value: o, options: u, onChange: c, disabled: d }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: d, children: [
    /* @__PURE__ */ a.jsx("legend", { children: r }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((h) => /* @__PURE__ */ a.jsxs("label", { className: h.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: h.value, checked: h.value === o, onChange: () => c(h.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: h.title }),
        /* @__PURE__ */ a.jsx("small", { children: h.summary })
      ] })
    ] }, h.value)) })
  ] });
}
function Cf(r) {
  const i = Di(r), o = Mh(r), u = Fi(r), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", d = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, h = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${eo[r.hints].title} · ${c} · ${Bn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${d}${h}`;
}
function Tf({ s: r, change: i, locked: o, problem: u }) {
  const c = A.useId(), d = (v, g) => i({ ...r, [v]: g }), h = Di(r), m = Fi(r) === "note" || Fi(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), y = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => d("mode", v.target.value), children: mu.map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: mu.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => d("root", Number(v.target.value)), children: Ke.CHROM.map((v, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => d("scale", v.target.value), children: Object.entries(Ke.SCALES).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: r.box, onChange: (v) => d("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: r.order, onChange: (v) => d("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => d("chord", v.target.value), children: Object.entries(Oi).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: r.chordTone, onChange: (v) => d("chordTone", v.target.value), children: [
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
      r.mode === "caged" ? /* @__PURE__ */ a.jsx(Kt, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: r.shape, onChange: (v) => d("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Kt, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: r.activity, onChange: (v) => d("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => d("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((x) => x !== v)) }),
        ps[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => d("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      Nf,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => d("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...eo[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(Nf, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => d("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: r.rounds, disabled: Bn(r), onChange: (v) => d("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ a.jsx(Kt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Bn(r) ? "pitch" : r.check, disabled: Bn(r), onChange: (v) => d("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => d("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Bn(r) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      h.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        h.fixed === "shape" ? `${r.shape}-muoto` : `Boksi ${r.box}`,
        " määrää harjoitusalueen: nauhat ",
        h.min,
        "–",
        h.max,
        "."
      ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": r.min === 0 && r.max === v, onClick: () => i({ ...r, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsx(Kt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => d("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Kt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => d("max", Number(v.target.value)) }) })
        ] })
      ] }),
      h.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (x) => d("strings", x.target.checked ? [...r.strings, g] : r.strings.filter((w) => w !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        y && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.accidentals, onChange: (v) => d("accidentals", v.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        r.mode === "ear-note" && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.reference, onChange: (v) => d("reference", v.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.weak, onChange: (v) => d("weak", v.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.advance, onChange: (v) => d("advance", v.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    u && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: u })
  ] });
}
const bf = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function Jv(r) {
  return r && Object.hasOwn(bf, r) ? bf[r] : null;
}
const Xv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function Zv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: Xv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function qv({ onBack: r, onNotes: i }) {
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
const ek = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, pu = 100, Ah = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function Lu(r) {
  if (r === null || r.trim() === "") return pu;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : pu;
}
function tk() {
  try {
    return Lu(localStorage.getItem(Ah));
  } catch {
    return pu;
  }
}
function nk(r) {
  try {
    localStorage.setItem(Ah, String(Lu(String(r))));
  } catch {
  }
}
function Gl(r, i, o = !0) {
  return o ? ek[r] * Lu(String(i)) / 100 : 0;
}
function Ph(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Lh = 0.12, ik = 2e3, Rh = 3, Mf = 1e-3, rk = Lh, _f = 1500, sk = 4e3;
function Oh(r) {
  return r.readyState >= Rh && !r.seeking;
}
function $h(r) {
  return r.every(Oh);
}
function ak(r) {
  let i = 0;
  for (const o of r)
    if (!Oh(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function ok(r, i, o, u = {
  set: (c, d) => setTimeout(c, d),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const d = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let h = !1, m = null;
    const k = u.set(() => y("aikakatkaisu"), i);
    function y(x) {
      if (!h) {
        h = !0, u.clear(k), m !== null && u.clear(m);
        for (const w of r) for (const b of d) w.removeEventListener(b, v);
        c(x);
      }
    }
    function v() {
      o() ? y("ohitettu") : r.some((x) => x.error) ? y("virhe") : $h(r) && y("valmis");
    }
    const g = () => {
      v(), h || (m = u.set(g, 50));
    };
    for (const x of r) for (const w of d) x.addEventListener(w, v);
    v(), h || (m = u.set(g, 50));
  });
}
function lk(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= Lh || r.seeking || r.readyState < Rh ? !1 : r.msSinceLastFix >= ik;
}
const uk = 1.5, ck = 0.4, dk = 0.5;
let vu = null, fk = null;
function hk(r) {
  return vu !== null ? vu : (fk ??= Ph()) ? 0 : ck;
}
class Ih {
  constructor(i = hk()) {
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
  align(i, o, u = !1, c = performance.now(), d = Mf) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const h = o.currentTime - i.currentTime, m = Math.abs(h), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, y = this.lastFix.get(o);
    if (!lk({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: y === void 0 ? 1 / 0 : c - y
    }, u)) return !1;
    const v = !i.paused;
    !u && v && y !== void 0 && (this.latency = Math.min(uk, Math.max(0, this.latency - dk * h)), vu = this.latency);
    let g = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(o.duration) && (g = Math.min(g, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - g) < Math.max(d, Mf)) return !1;
    try {
      o.currentTime = g;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function mk(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function pk(r = mk(), i = () => Ph()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function vk(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const kk = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class yk {
  constructor(i = kk, o = globalThis.navigator) {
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
        vk(this.nav);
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
const gk = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", xk = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function Af(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Fh() {
  const r = A.useRef(null), i = A.useRef(null), [o, u] = A.useState(!1), [c, d] = A.useState(!1), [h, m] = A.useState(!1), [k, y] = A.useState(0), [v, g] = A.useState(0), [x, w] = A.useState(""), b = A.useRef(new Ih());
  function N(B = !1) {
    const z = r.current, Z = i.current;
    !z || !Z || !Number.isFinite(z.currentTime) || b.current.align(z, Z, B);
  }
  function E() {
    r.current?.pause(), i.current?.pause(), u(!1);
  }
  async function M() {
    const B = r.current, z = i.current;
    if (!(!B || !z)) {
      if (o) {
        E();
        return;
      }
      w(""), z.muted = !c, z.volume = 0.55, B.volume = 0.75, N(!0);
      try {
        await Promise.all(c ? [B.play(), z.play()] : [B.play()]), N(), u(!0);
      } catch {
        E(), w("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function $(B) {
    const z = r.current, Z = i.current;
    if (!(!z || !Z || !Number.isFinite(B))) {
      z.currentTime = B;
      try {
        Z.currentTime = B;
      } catch {
      }
      y(B);
    }
  }
  function V(B) {
    const z = r.current, Z = i.current;
    if (d(B), !!Z) {
      if (Z.muted = !B, !B) {
        Z.pause();
        return;
      }
      !z || !o || (N(!0), Z.play().catch(() => w("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return A.useEffect(() => {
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
              checked: c,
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
              checked: h,
              onChange: (B) => m(B.target.checked)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ a.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        M();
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
          onChange: (B) => $(Number(B.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        Af(k),
        " / ",
        Af(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: gk,
        loop: h,
        onLoadedMetadata: (B) => g(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          y(B.currentTarget.currentTime), B.currentTarget.paused || N();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), y(v));
        },
        onPause: () => {
          i.current?.pause(), u(!1);
        },
        onError: () => w("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: xk,
        muted: !0,
        loop: h,
        onLoadedMetadata: () => {
          const B = r.current, z = i.current;
          B?.duration && z?.duration && Math.abs(B.duration - z.duration) > 0.15 && w("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => w("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    x && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: x }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const jk = /audio\s*session|category/i, wk = /fully active|not active|inactive|focus|detached/i;
function Dh(r, i = globalThis.navigator) {
  const o = r;
  if (o?.name !== "InvalidStateError" || !Bh(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return jk.test(u) ? !0 : !wk.test(u);
}
function Bh(r) {
  return r?.audioSession;
}
function ku(r, i) {
  try {
    return r.type = i, !0;
  } catch {
    return !1;
  }
}
function zh(r) {
  try {
    return r.type;
  } catch {
    return "";
  }
}
let Qa = null;
function Pf(r) {
  r.ended || (r.ended = !0, Qa === r && (Qa = null), r.page?.removeEventListener?.("pagehide", r.leave), zh(r.session) === r.expected && ku(r.session, !r.previous || r.previous === "play-and-record" ? "auto" : r.previous));
}
function Sk(r = globalThis.navigator, i = globalThis) {
  const o = Bh(r);
  if (!o) {
    let h = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      h = !0;
    }, get released() {
      return h;
    } };
  }
  let u = Qa;
  if (!u || u.ended || u.session !== o) {
    const h = { session: o, page: i, previous: zh(o), expected: "", holders: 0, ended: !1, leave: () => Pf(h) };
    i?.addEventListener?.("pagehide", h.leave), u = Qa = h;
  }
  const c = u;
  c.holders++, ku(o, "auto") && (c.expected = "auto");
  let d = !1;
  return {
    retryWithPlayAndRecord: () => d || c.ended || !ku(o, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      d || (d = !0, !c.ended && --c.holders <= 0 && Pf(c));
    },
    get released() {
      return d || c.ended;
    }
  };
}
const Ek = 4e3;
class Wl extends Error {
  name = "MicSetupError";
}
async function Nk(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Wl("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = Sk();
  let c;
  try {
    c = await Ck(o, u);
  } catch (h) {
    throw u.release(), h;
  }
  if (u.released)
    throw c.getTracks().forEach((h) => h.stop()), new Wl("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let d;
  try {
    if (d = i ? i() : new AudioContext(), d.state !== "running") {
      let v;
      await Promise.race([
        d.resume(),
        new Promise((g, x) => {
          v = setTimeout(() => x(new Wl("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Ek);
        })
      ]).finally(() => clearTimeout(v));
    }
    const h = d.createMediaStreamSource(c), m = d, k = c.getAudioTracks?.()[0] ?? c.getTracks()[0], y = k?.getSettings?.() ?? {};
    return {
      context: d,
      source: h,
      stream: c,
      label: k?.label ?? "",
      deviceId: y.deviceId ?? "",
      channelCount: y.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((v) => v.stop()), h.disconnect(), i || m.close().catch(() => {
        }), u.release();
      }
    };
  } catch (h) {
    throw c.getTracks().forEach((m) => m.stop()), i || await d?.close().catch(() => {
    }), u.release(), h;
  }
}
async function Ck(r, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(r);
  } catch (o) {
    if (!Dh(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(r);
  }
}
async function Tk() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ql, Lf;
function bk() {
  if (Lf) return Ql;
  Lf = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const y = Math.PI * u / this.size;
      o[u] = Math.cos(y), o[u + 1] = -Math.sin(y);
    }
    this.table = o;
    for (var c = 0, d = 1; this.size > d; d <<= 1)
      c++;
    this._width = c % 2 === 0 ? c - 1 : c, this._bitrev = new Array(1 << this._width);
    for (var h = 0; h < this._bitrev.length; h++) {
      this._bitrev[h] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var k = this._width - m - 2;
        this._bitrev[h] |= (h >>> m & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Ql = r, r.prototype.fromComplexArray = function(o, u) {
    for (var c = u || new Array(o.length >>> 1), d = 0; d < o.length; d += 2)
      c[d >>> 1] = o[d];
    return c;
  }, r.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, r.prototype.toComplexArray = function(o, u) {
    for (var c = u || this.createComplexArray(), d = 0; d < c.length; d += 2)
      c[d] = o[d >>> 1], c[d + 1] = 0;
    return c;
  }, r.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, c = u >>> 1, d = 2; d < c; d += 2)
      o[u - d] = o[d], o[u - d + 1] = -o[d + 1];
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
    for (var c = 0; c < o.length; c++)
      o[c] /= this.size;
    this._out = null, this._data = null;
  }, r.prototype._transform4 = function() {
    var o = this._out, u = this._csize, c = this._width, d = 1 << c, h = u / d << 1, m, k, y = this._bitrev;
    if (h === 4)
      for (m = 0, k = 0; m < u; m += h, k++) {
        const E = y[k];
        this._singleTransform2(m, E, d);
      }
    else
      for (m = 0, k = 0; m < u; m += h, k++) {
        const E = y[k];
        this._singleTransform4(m, E, d);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      h = u / d << 1;
      var x = h >>> 2;
      for (m = 0; m < u; m += h)
        for (var w = m + x, b = m, N = 0; b < w; b += 2, N += d) {
          const E = b, M = E + x, $ = M + x, V = $ + x, B = o[E], z = o[E + 1], Z = o[M], I = o[M + 1], P = o[$], K = o[$ + 1], G = o[V], me = o[V + 1], Te = B, X = z, re = g[N], U = v * g[N + 1], de = Z * re - I * U, ce = Z * U + I * re, Q = g[2 * N], le = v * g[2 * N + 1], J = P * Q - K * le, T = P * le + K * Q, S = g[3 * N], ee = v * g[3 * N + 1], ke = G * S - me * ee, _e = G * ee + me * S, H = Te + J, ie = X + T, Me = Te - J, De = X - T, ne = de + ke, ae = ce + _e, oe = v * (de - ke), we = v * (ce - _e), Ae = H + ne, ye = ie + ae, ge = H - ne, Se = ie - ae, $e = Me + we, Pe = De - oe, Be = Me - we, We = De + oe;
          o[E] = Ae, o[E + 1] = ye, o[M] = $e, o[M + 1] = Pe, o[$] = ge, o[$ + 1] = Se, o[V] = Be, o[V + 1] = We;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, c) {
    const d = this._out, h = this._data, m = h[u], k = h[u + 1], y = h[u + c], v = h[u + c + 1], g = m + y, x = k + v, w = m - y, b = k - v;
    d[o] = g, d[o + 1] = x, d[o + 2] = w, d[o + 3] = b;
  }, r.prototype._singleTransform4 = function(o, u, c) {
    const d = this._out, h = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = h[u], g = h[u + 1], x = h[u + c], w = h[u + c + 1], b = h[u + k], N = h[u + k + 1], E = h[u + y], M = h[u + y + 1], $ = v + b, V = g + N, B = v - b, z = g - N, Z = x + E, I = w + M, P = m * (x - E), K = m * (w - M), G = $ + Z, me = V + I, Te = B + K, X = z - P, re = $ - Z, U = V - I, de = B - K, ce = z + P;
    d[o] = G, d[o + 1] = me, d[o + 2] = Te, d[o + 3] = X, d[o + 4] = re, d[o + 5] = U, d[o + 6] = de, d[o + 7] = ce;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, c = this._width, d = 1 << c, h = u / d << 1, m, k, y = this._bitrev;
    if (h === 4)
      for (m = 0, k = 0; m < u; m += h, k++) {
        const xe = y[k];
        this._singleRealTransform2(m, xe >>> 1, d >>> 1);
      }
    else
      for (m = 0, k = 0; m < u; m += h, k++) {
        const xe = y[k];
        this._singleRealTransform4(m, xe >>> 1, d >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (d >>= 2; d >= 2; d >>= 2) {
      h = u / d << 1;
      var x = h >>> 1, w = x >>> 1, b = w >>> 1;
      for (m = 0; m < u; m += h)
        for (var N = 0, E = 0; N <= b; N += 2, E += d) {
          var M = m + N, $ = M + w, V = $ + w, B = V + w, z = o[M], Z = o[M + 1], I = o[$], P = o[$ + 1], K = o[V], G = o[V + 1], me = o[B], Te = o[B + 1], X = z, re = Z, U = g[E], de = v * g[E + 1], ce = I * U - P * de, Q = I * de + P * U, le = g[2 * E], J = v * g[2 * E + 1], T = K * le - G * J, S = K * J + G * le, ee = g[3 * E], ke = v * g[3 * E + 1], _e = me * ee - Te * ke, H = me * ke + Te * ee, ie = X + T, Me = re + S, De = X - T, ne = re - S, ae = ce + _e, oe = Q + H, we = v * (ce - _e), Ae = v * (Q - H), ye = ie + ae, ge = Me + oe, Se = De + Ae, $e = ne - we;
          if (o[M] = ye, o[M + 1] = ge, o[$] = Se, o[$ + 1] = $e, N === 0) {
            var Pe = ie - ae, Be = Me - oe;
            o[V] = Pe, o[V + 1] = Be;
            continue;
          }
          if (N !== b) {
            var We = De, Fe = -ne, Je = ie, st = -Me, Ot = -v * Ae, at = -v * we, Ve = -v * oe, nt = -v * ae, _t = We + Ot, F = Fe + at, fe = Je + nt, se = st - Ve, ue = m + w - N, he = m + x - N;
            o[ue] = _t, o[ue + 1] = F, o[he] = fe, o[he + 1] = se;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, c) {
    const d = this._out, h = this._data, m = h[u], k = h[u + c], y = m + k, v = m - k;
    d[o] = y, d[o + 1] = 0, d[o + 2] = v, d[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, c) {
    const d = this._out, h = this._data, m = this._inv ? -1 : 1, k = c * 2, y = c * 3, v = h[u], g = h[u + c], x = h[u + k], w = h[u + y], b = v + x, N = v - x, E = g + w, M = m * (g - w), $ = b + E, V = N, B = -M, z = b - E, Z = N, I = M;
    d[o] = $, d[o + 1] = 0, d[o + 2] = V, d[o + 3] = B, d[o + 4] = z, d[o + 5] = 0, d[o + 6] = Z, d[o + 7] = I;
  }, Ql;
}
var Mk = bk();
const _k = /* @__PURE__ */ Yp(Mk);
class cs {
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
    return new cs(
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
    return new cs(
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
    return new cs(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new _k(Lk(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
    for (let c = 0; c < i.length; c++)
      this._paddedInputBuffer[c] = i[c];
    for (let c = i.length; c < this._paddedInputBuffer.length; c++)
      this._paddedInputBuffer[c] = 0;
    this._fft.realTransform(this._transformBuffer, this._paddedInputBuffer), this._fft.completeSpectrum(this._transformBuffer);
    const u = this._transformBuffer;
    for (let c = 0; c < u.length; c += 2)
      u[c] = u[c] * u[c] + u[c + 1] * u[c + 1], u[c + 1] = 0;
    this._fft.inverseTransform(this._inverseBuffer, this._transformBuffer);
    for (let c = 0; c < i.length; c++)
      o[c] = this._inverseBuffer[2 * c];
    return o;
  }
}
function Ak(r) {
  const i = [];
  let o = !1, u = -1 / 0, c = -1;
  for (let d = 1; d < r.length - 1; d++)
    r[d - 1] <= 0 && r[d] > 0 ? (o = !0, c = d, u = r[d]) : r[d - 1] > 0 && r[d] <= 0 ? (o = !1, c !== -1 && i.push(c)) : o && r[d] > u && (u = r[d], c = d);
  return i;
}
function Pk(r, i) {
  const [o, u, c] = [r - 1, r, r + 1], [d, h, m] = [i[o], i[u], i[c]], k = d / 2 - h + m / 2, y = -(d / 2) * (u + c) + h * (o + c) - m / 2 * (o + u), v = d * u * c / 2 - h * o * c + m * o * u / 2, g = -y / (2 * k), x = k * g * g + y * g + v;
  return [g, x];
}
class ds {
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
    return new ds(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new ds(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new ds(i, (o) => Array(o));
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
    this._autocorrelator = new cs(i, o), this._nsdfBuffer = o(i);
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
    const u = Ak(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((k) => this._nsdfBuffer[k])), d = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [h, m] = Pk(
      // @ts-expect-error resultIndex is guaranteed to be defined
      d,
      this._nsdfBuffer
    );
    return [o / h, Math.min(m, 1)];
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
function Lk(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function Rk(r) {
  const i = r * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const Ok = 0.05, $k = 1.5;
class Ik {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, c = Rk(u.sampleRate), d = Math.max(1, Math.min(2, i.channelCount ?? 1));
    d > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(d), i.source.connect(this.splitter));
    for (let h = 0; h < (this.splitter ? d : 1); h++) {
      const m = u.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, h) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * Ok))), this.detector = ds.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new Fk();
  onset = new Dk();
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
      stabilityMs: c = 240,
      centsTolerance: d = 35,
      minFreq: h = 70,
      maxFreq: m = 1450,
      onFrame: k,
      onStableNote: y
    } = this.opts, v = this.analysers.map((I, P) => (I.getFloatTimeDomainData(this.buffers[P]), Rf(this.buffers[P], this.buffers[P].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * $k && (this.channel = g);
    const x = this.buffers[this.channel], w = v[this.channel], b = Bk(x, x.length - this.shortLength), N = { rms: w, peak: b, channel: this.channel, levels: v }, E = w < u, M = this.onset.feed(w, i, u);
    if (E && Rf(x, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...N, status: "silent" });
      return;
    }
    const [$, V] = this.detector.findPitch(x, this.mic.context.sampleRate);
    if (!isFinite($) || V < o) {
      this.gate.feed(null, i, c, E, M), k?.({ ...N, status: E ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if ($ < h || $ > m) {
      this.gate.feed(null, i, c, E, M), k?.({ ...N, status: "out-of-range", frequency: $, clarity: V });
      return;
    }
    const { midi: B, cents: z } = ov($);
    if (Math.abs(z) > d) {
      this.gate.feed(null, i, c, E, M), k?.({ ...N, status: "off-pitch", frequency: $, clarity: V, midi: B, cents: z });
      return;
    }
    k?.({ ...N, status: "pitch", frequency: $, clarity: V, midi: B, cents: z });
    const Z = this.gate.feed(B, i, c, E, M);
    Z !== null && y?.({ midi: B, frequency: $, cents: z, clarity: V, timestamp: i, heldMs: Z.heldMs });
  }
}
class Fk {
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
  feed(i, o, u, c, d) {
    if (c ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, d && (this.armed = !0, this.current = null)), i === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: o, seen: o }), this.current.seen = o;
    const h = o - this.current.since;
    return h < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: h });
  }
}
class Dk {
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
    const c = this.history.length ? Math.min(...this.history.map((d) => d.rms)) : i;
    return this.history.push({ time: o, rms: i }), i < u * 1.5 || i < c * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: i }], !0);
  }
}
function Rf(r, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let c = o; c < r.length; c++) u += r[c] * r[c];
  return Math.sqrt(u / Math.max(1, r.length - o));
}
function Bk(r, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const c = Math.abs(r[u]);
    c > o && (o = c);
  }
  return o;
}
const jr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let hr;
function Vh() {
  return (!hr || hr.state === "closed") && (hr = new AudioContext()), hr;
}
function zk() {
  const r = hr;
  hr = void 0, r?.close().catch(() => {
  });
}
const Kh = (r) => r instanceof Error ? r.name : "";
function Vk(r) {
  const i = Kh(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : Dh(r) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Kk {
  constructor(i = (o) => Nk(o, Vh)) {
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
    const c = this.generation;
    let d, h = !1;
    try {
      d = await this.opener(i || void 0);
    } catch (m) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Kh(m))) throw m;
      d = await this.opener(void 0), h = !0;
    }
    if (c !== this.generation)
      return d.stop(), null;
    this.mic = d;
    try {
      this.loop = new Ik(d, { ...o });
      const m = () => {
        this.mic === d && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return d.stream.getTracks().forEach((y) => y.addEventListener("ended", m, { once: !0, signal: k.signal })), d.context.addEventListener?.("statechange", () => {
        d.context.state !== "running" && m();
      }, { signal: k.signal }), this.loop.start(), { label: d.label, deviceId: d.deviceId, channels: d.channelCount, sampleRate: d.context.sampleRate, fallback: h };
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
function Uh(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const Of = (r) => Math.max(0, Math.min(1, (jr(r) + 60) / 60));
function Uk(r) {
  const i = [...r].sort((u, c) => u - c), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function Yl(r) {
  const i = () => r.state === "running";
  if (i()) return;
  let o;
  try {
    await Promise.race([
      r.resume(),
      new Promise((u, c) => {
        o = setTimeout(() => c(new Error("reference-audio-resume-timeout")), 4e3);
      })
    ]);
  } finally {
    o !== void 0 && clearTimeout(o);
  }
  if (!i()) throw new Error("reference-audio-not-running");
}
function no(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class Ss {
  constructor(i = Vh) {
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
    const u = this.token, c = this.provide();
    if (await Yl(c), u !== this.token) return !1;
    const d = c.createGain();
    d.connect(c.destination), this.master = d;
    const h = Array.from({ length: 12 }, (y, v) => 1 / (v + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...h.map(() => 0)]), new Float32Array([0, ...h]));
    return i.forEach((y, v) => {
      const g = c.createOscillator(), x = c.createGain(), w = c.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Kl(y), x.gain.setValueAtTime(0, w), x.gain.linearRampToValueAtTime(0.22, w + 0.012), x.gain.exponentialRampToValueAtTime(1e-3, w + 0.7), g.connect(x), x.connect(d), g.start(w), g.stop(w + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((y) => {
      this.settle = y, this.timer = setTimeout(() => y(!0), i.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], d.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, o, u, c) {
    if (this.stop(), !i.length) return !1;
    const d = this.token, h = this.provide();
    if (await Yl(h), d !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), k = h.createGain();
    k.connect(h.destination), this.master = k;
    const y = Array.from({ length: 12 }, (b, N) => 1 / (N + 1) ** 1.3), v = h.createPeriodicWave?.(
      new Float32Array([0, ...y.map(() => 0)]),
      new Float32Array([0, ...y])
    ), g = h.currentTime + 0.05;
    let x = 0;
    return i.forEach((b, N) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const E = g + b.beat * m, M = b.duration * m, $ = E + Math.max(0.08, M * 0.94), V = h.createOscillator(), B = h.createGain();
      v ? V.setPeriodicWave(v) : V.type = "triangle", V.frequency.value = Kl(b.midi), B.gain.setValueAtTime(0, E), B.gain.linearRampToValueAtTime(0.22, E + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, $ - 0.01), V.connect(B), B.connect(k), V.start(E), V.stop($), u && this.noteTimers.push(setTimeout(() => {
        d === this.token && u(N);
      }, 50 + b.beat * m * 1e3));
      const z = i[N + 1]?.beat ?? 1 / 0;
      c && z > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        d === this.token && c();
      }, 50 + b.beat * m * 1e3 + M * 1e3)), x = Math.max(x, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + x * m * 1e3 + 150);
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
  async loop(i, o, u = 75) {
    if (this.stop(), !i.length) return !1;
    const c = this.token, d = this.provide();
    if (await Yl(d), c !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const m = Array.from({ length: 12 }, (N, E) => 1 / (E + 1) ** 1.3), k = d.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let y = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (N) => {
      c === this.token && Number.isFinite(N) && (y = 60 / Math.max(40, Math.min(140, N)));
    };
    const v = 1.6;
    let g = d.currentTime + 0.05, x = 0;
    const w = [], b = () => {
      if (c === this.token) {
        if (g < d.currentTime - 0.02) {
          const N = Math.ceil((d.currentTime - g) / y);
          g += N * y, x = (x + N) % i.length, w.length = 0;
        }
        for (; g < d.currentTime + v; ) {
          const N = i[x], E = x, M = g, $ = d.createOscillator(), V = d.createGain();
          k ? $.setPeriodicWave(k) : $.type = "triangle", $.frequency.value = Kl(N), V.gain.setValueAtTime(0, M), V.gain.linearRampToValueAtTime(0.22, M + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, M + y * 0.975), $.connect(V), V.connect(h), $.start(M), $.stop(M + y * 0.985), w.push({ at: M, index: E }), g += y, x = (x + 1) % i.length;
        }
        for (; w.length && w[0].at <= d.currentTime + 0.01; ) {
          const N = w.shift();
          o?.(N.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((N) => {
      this.settle = N;
    });
  }
}
function pi(r, i) {
  let o = 0;
  const u = i.map(([c, d, h]) => {
    const k = { position: c === null || d === null ? null : Ge(c, d), beat: o, duration: h };
    return o += h, k;
  });
  return { label: r, events: u, beats: o };
}
function Jl(r, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const d = c.events.map((h) => ({ ...h, beat: h.beat + o }));
    return o += c.beats, d;
  });
  return { label: r, events: u, beats: o };
}
const $f = pi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), If = pi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Hk = pi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Ff = pi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), Df = pi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Gk = pi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), Bf = pi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), zf = pi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Wk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [$f, If],
    whole: Jl("Melodia · A + B + C", $f, If, Hk),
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
    fragments: [Ff, Df],
    whole: Jl("Ukko Nooa · A + B", Ff, Df),
    bonus: Gk,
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
    fragments: [Bf, zf],
    whole: Jl("Siirtymämelodia · A + B", Bf, zf),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function Qk(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const Vf = ["e", "B", "G", "D", "A", "E"];
function Ru({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = Wk[r], [d, h] = A.useState(i === "fingering" ? "a" : "whole"), [m, k] = A.useState(c.tempo), [y, v] = A.useState(!1), [g, x] = A.useState(!1), [w, b] = A.useState(i !== "memory"), [N, E] = A.useState(!1), [M, $] = A.useState(null), [V, B] = A.useState(""), z = A.useRef(new Ss()), Z = A.useRef(0);
  function I() {
    Z.current++, z.current.stop(), E(!1), $(null);
  }
  A.useEffect(() => {
    u && (u.current = I);
    const S = () => {
      document.hidden && I();
    };
    return document.addEventListener("visibilitychange", S), () => {
      document.removeEventListener("visibilitychange", S), Z.current++, z.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const P = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], K = P.find((S) => S.id === d) ?? P[0], G = K.clip, me = Qk(G), Te = M === null ? null : me[M]?.beat ?? null, X = Te === null ? null : G.events.find((S) => S.beat === Te)?.position ?? null, re = A.useRef(null);
  Eh(re, ".melody-playing", N && Te !== null ? String(Te) : "", { enabled: y && g, playback: N });
  const U = G.beats / 4, de = [...new Map(G.events.filter((S) => S.position).map((S) => [qe(S.position), S.position])).values()], ce = de.map((S) => S.fret), Q = de.filter((S) => w || X?.string === S.string && X.fret === S.fret).map((S) => ({
    ...S,
    label: ze(S.midi),
    kind: X?.string === S.string && X.fret === S.fret ? "playing" : Ye(S.midi) === c.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(de.map((S) => S.string))],
    min: Math.min(...ce),
    max: Math.max(...ce),
    fixed: "box"
  };
  async function J() {
    if (N) {
      I();
      return;
    }
    o?.();
    const S = ++Z.current;
    z.current.stop(), E(!0), $(null), B("");
    try {
      await z.current.playTimed(me, m, (ee) => {
        S === Z.current && $(ee);
      }, () => {
        S === Z.current && $(null);
      });
    } catch (ee) {
      S === Z.current && B(no(ee));
    } finally {
      S === Z.current && (E(!1), $(null));
    }
  }
  function T(S) {
    I(), B(""), h(S);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (S) => {
    const ee = S.currentTarget.open;
    v(ee), ee || I();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    y && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: i === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: c.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        c.qualifier,
        " · 4/4 · ",
        U.toString().replace(".", ","),
        " tahtia ",
        i === "memory" ? "yhdistetyssä melodiassa" : "valitussa osassa"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-instruction", children: i === "fingering" ? "Kokeile osia A ja B erikseen. Kuuntele ja seuraa keltaisella korostettua säveltä otelaudalla." : "Yhdistä aiemmin harjoitellut osat ja soita koko melodia alusta loppuun muistista. Sävelvihjeet ja tabulatuuri ovat aluksi piilossa. Kuunnellessa soiva sävel korostuu otelaudalla. Siirry tämän jälkeen improvisoimaan." }),
      i === "fingering" && c.bonus && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
        "Oma B → C -lisä on ",
        /* @__PURE__ */ a.jsx("strong", { children: "erillinen harjoitus" }),
        ", ei osa ",
        c.title,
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
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": N, onClick: () => {
          J();
        }, children: N ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (S) => {
            I(), k(Number(S.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((S, ee) => S - ee).filter((S, ee, ke) => ke.indexOf(S) === ee).map((S) => /* @__PURE__ */ a.jsxs("option", { value: S, children: [
            S,
            " BPM"
          ] }, S)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => x((S) => !S), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      V && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: V }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: N && M !== null ? `Nyt soi ${ze(me[M].midi)} · ${Vf[X.string]}-kieli, ${X.fret}. nauha` : N ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(mi, { area: le, marks: Q, disabled: !0, follow: "playing", playback: N, caption: `${c.title}, ${K.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": w,
              onClick: () => b((S) => !S),
              children: w ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: re, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            G.events.map((S, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: S.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: S.beat % 4 === 0 ? `T${Math.floor(S.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: S.duration === 1 ? "♩" : `${S.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Vf.map((S, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: S }),
            G.events.map((ke, _e) => {
              const H = ke.position?.string === ee, ie = H && Te === ke.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ke.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${H && Ye(ke.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${S}-kieli, ${ke.position.fret}. nauha, ${ze(ke.position.midi)}` : void 0,
                  children: H ? ke.position.fret : "—"
                },
                _e
              );
            })
          ] }, ee)) })
        ] }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "e = ohut kieli, E = paksu kieli. ♩ = yksi isku. Muut arvot ilmoittavat keston iskuina; tyhjät kentät tarkoittavat ettei kyseistä kieltä soiteta. Sävelen soidessa sen nauha korostuu." })
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: c.note }),
      c.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: c.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const yu = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), Hh = [...new Map(yu.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = Ge(o, u);
  return [qe(c), c];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), Ya = [5, 4, 3, 2, 1, 0].flatMap((r) => Hh.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), gu = [
  ...Ya,
  ...Ya.slice(1, -1).reverse()
], Yk = [...gu, Ya[0]], Kf = new Set(
  yu[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = Ge(i, o);
    return qe(u);
  })).filter((r) => yu[1].positions[0].strings.flatMap((i, o) => i.map((u) => qe(Ge(o, u)))).includes(r))
), Jk = [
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
], Gh = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Wh = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Xl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Uf = (r) => Ye(r) === 9;
function Hf() {
  try {
    const r = Number(localStorage.getItem(Gh));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Xk() {
  try {
    const r = Number(localStorage.getItem(Wh));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function Zk({ onBack: r, onPosition: i }) {
  const [o, u] = A.useState(Hf), [c, d] = A.useState(Hf), [h, m] = A.useState(!1), [k, y] = A.useState("roots"), [v, g] = A.useState(Xk), [x, w] = A.useState(null), [b, N] = A.useState(null), [E, M] = A.useState(""), $ = A.useRef(new Ss()), V = A.useRef(0), B = A.useRef(null), z = b === null ? null : gu[b];
  function Z() {
    B.current?.(), V.current++, $.current.stop(), w(null), N(null);
  }
  A.useEffect(() => {
    const X = () => {
      document.hidden && (V.current++, $.current.stop(), w(null), N(null));
    };
    return document.addEventListener("visibilitychange", X), () => {
      document.removeEventListener("visibilitychange", X), V.current++, $.current.stop();
    };
  }, []);
  async function I(X) {
    B.current?.();
    const re = ++V.current;
    $.current.stop(), N(null), M(""), w(X);
    try {
      X === "transition" ? await $.current.play(Jk.map((U) => U.midi)) : X === "once" ? await $.current.play(Yk.map((U) => U.midi)) : await $.current.loop(gu.map((U) => U.midi), (U) => {
        re === V.current && N(U);
      }, v);
    } catch (U) {
      re === V.current && M(no(U));
    } finally {
      re === V.current && (w(null), N(null));
    }
  }
  function P(X) {
    const re = Math.max(40, Math.min(140, X));
    g(re), $.current.setLoopTempo(re);
    try {
      localStorage.setItem(Wh, String(re));
    } catch {
    }
  }
  function K(X) {
    X > o || (Z(), d(X), m(!1), y("roots"));
  }
  function G() {
    Z();
    const X = Math.min(4, c + 1);
    if (d(X), m(!1), y("roots"), X > o) {
      u(X);
      try {
        localStorage.setItem(Gh, String(X));
      } catch {
      }
    }
  }
  const me = (X, re) => c < 2 || c === 2 && h && Kf.has(re) || c === 3 && (k === "all" || k === "roots" && Uf(X)), Te = Hh.filter((X) => me(X.midi, qe(X))).map((X) => ({
    ...X,
    label: c < 2 || c === 2 && h || c === 3 && k === "all" ? ze(X.midi) : "A",
    kind: c < 2 && z?.string === X.string && z?.fret === X.fret ? "playing" : Uf(X.midi) ? "answer" : Kf.has(qe(X)) ? "anchor" : "shape"
  }));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey scale-bridge", "aria-labelledby": "scale-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      Z(), r();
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
        Z(), i(1);
      }, children: "Positio 1" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        Z(), i(2);
      }, children: "Positio 2" }),
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => K(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Xl.map((X, re) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: re === c ? "journey-step current" : "journey-step",
        "aria-current": re === c ? "step" : void 0,
        disabled: re > o,
        onClick: () => K(re),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: re > o ? "🔒" : re < o ? "✓" : re + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: X.title })
        ]
      },
      X.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Xl[c].title }),
        /* @__PURE__ */ a.jsx("span", { children: c === 4 ? "Valmis" : `Harjoitus ${c + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Xl[c].detail }),
      c < 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        c === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Kummassakin positiossa on 12 sävelpaikkaa, mutta yhteisiä paikkoja on kuusi. Niinpä näet yhteensä 18 erillistä paikkaa, et 24:ää. Koko asteikon mallisoitto käy nämä kaikki läpi kuudella kielellä ylös ja alas." }),
          /* @__PURE__ */ a.jsxs("p", { children: [
            /* @__PURE__ */ a.jsx("strong", { children: "Violetit reunustetut sävelet" }),
            " kuuluvat molempiin bokseihin. Vihreät A:t ovat pohjasäveliä. D-kielen 7. nauha on sekä yhteinen sävel että A-pohjasävel. Koko yhdistetyllä otelaudalla on neljä A-pohjasävelpaikkaa."
          ] })
        ] }),
        c === 1 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("p", { children: [
            "Soita ensin koko yhdistetty asteikko paksulta E-kieleltä ohuelle e-kielelle. Jokaisella kielellä on kolme eri nauhapaikkaa, yhteensä ",
            /* @__PURE__ */ a.jsxs("strong", { children: [
              Ya.length,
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
        c === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita koko yhdistetty 18 paikan asteikko kuudella kielellä ylös ja alas muistista. Sävelet eivät näy oletuksena. Voit pyytää näkyviin vain molempien boksien kuusi yhteistä sävelpaikkaa. Palaa edelliseen vaiheeseen, jos tarvitset koko kuvion." }),
        c === 3 && /* @__PURE__ */ a.jsx("p", { children: "Kuuntele ensin koko yhdistetty asteikko tai lyhyt siirtymäfraasi. Soita Am-taustan päälle sitten kahden tahdin fraasi 1. positiosta ja vastaa siihen 2. positiosta. Käytä samoja yhteisiä säveliä siirtymäkohtina. Kokeile lopettaa A-säveleen ja pidä fraasien välissä taukoja." }),
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Siirtymäharjoituksen tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v <= 40, "aria-label": "Hidasta tempoa 5 BPM", onClick: () => P(v - 5), children: "− 5" }),
          /* @__PURE__ */ a.jsxs("output", { "aria-label": "Nykyinen tempo", children: [
            v,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx("button", { type: "button", disabled: v >= 140, "aria-label": "Nopeuta tempoa 5 BPM", onClick: () => P(v + 5), children: "+ 5" }),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit muuttaa tempoa myös toiston aikana." })
        ] }),
        c < 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "whole",
              onClick: () => x === "whole" ? Z() : void I("whole"),
              children: x === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "once",
              onClick: () => x === "once" ? Z() : void I("once"),
              children: x === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "transition",
              onClick: () => x === "transition" ? Z() : void I("transition"),
              children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": h, onClick: () => m((X) => !X), children: h ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => K(1), children: "← Palaa sormitukseen" })
        ] }),
        c === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
            /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
            [
              { value: "roots", name: "Vain A-pohjasävelet" },
              { value: "all", name: "Molemmat positiot" },
              { value: "none", name: "Ei vihjeitä" }
            ].map((X) => /* @__PURE__ */ a.jsxs("label", { children: [
              /* @__PURE__ */ a.jsx(
                "input",
                {
                  type: "radio",
                  name: "bridge-hints",
                  value: X.value,
                  checked: k === X.value,
                  onChange: () => y(X.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: X.name })
            ] }, X.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "once" ? Z() : void I("once"), children: x === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "transition" ? Z() : void I("transition"), children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: x === "whole" ? z && c < 2 ? `Nyt soi ${ze(z.midi, !1, !0)} · ${tn[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : x === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : x === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        E && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: E }),
        /* @__PURE__ */ a.jsx(
          mi,
          {
            area: { strings: [0, 1, 2, 3, 4, 5], min: 5, max: 10, fixed: "box" },
            disabled: !0,
            follow: "playing",
            playback: x,
            marks: Te,
            caption: "A-mollipentatoninen, positiot 1 ja 2"
          }
        ),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          c === 2 ? h ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ a.jsx(
          Ru,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: B
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(Fh, {}),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: c === 0 ? "Etsi yhteiset sävelet jokaiselta kieleltä ennen siirtymistä varsinaiseen soittoon." : c === 1 ? "Jatka, kun pääset kolmella kielellä kumpaankin suuntaan ilman pysähdyksiä." : c === 2 ? "Jatka, kun löydät siirtymäkohdat ilman koko asteikon kuvaa." : "Jatka, kun olet soittanut kahden position välisiä fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: G, children: c === 3 ? "Kirjaa yhdistäminen harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Eteneminen perustuu omaan arvioosi, ei mikrofonilla mitattuun soittotulokseen." })
        ] })
      ] }),
      c === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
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
const fs = "musiikin-kartta:skaalapolku:v1", Va = "musiikin-kartta:skaalapolku:position-2:v1", Zl = "musiikin-kartta:skaalapolku:position-3:v1", Ka = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ja = "musiikin-kartta:skaalapolku:active-position:v1", Qh = "musiikin-kartta:skaalapolku:tempo:v1", kr = 75, xu = 40, ju = 140;
function qk() {
  try {
    const r = localStorage.getItem(Qh);
    if (r === null) return kr;
    const i = Number(r);
    return Number.isInteger(i) && i >= xu && i <= ju && i % 5 === 0 ? i : kr;
  } catch {
    return kr;
  }
}
const ql = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Gf = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Nn(r = fs) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function eu() {
  try {
    const r = localStorage.getItem(Ja);
    return r === "3" && Nn(Ka) === 4 ? 3 : Nn(fs) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function ey() {
  try {
    return Nn(Va) === 4 && localStorage.getItem(Ja) === "bridge";
  } catch {
    return !1;
  }
}
function ty({ onBack: r }) {
  const [i, o] = A.useState(eu), [u, c] = A.useState(ey), [d, h] = A.useState(() => ({
    1: Nn(fs),
    2: Nn(Va),
    3: Nn(Zl)
  })), [m, k] = A.useState(() => Nn(eu() === 3 ? Zl : eu() === 2 ? Va : fs)), y = d[i], [v, g] = A.useState(!1), [x, w] = A.useState("roots"), [b, N] = A.useState(qk), [E, M] = A.useState(null), [$, V] = A.useState(null), [B, z] = A.useState(""), Z = A.useRef(new Ss()), I = A.useRef(0), P = A.useRef(null);
  function K(H) {
    const ie = Math.max(xu, Math.min(ju, H));
    N(ie), Z.current.setLoopTempo(ie);
    try {
      localStorage.setItem(Qh, String(ie));
    } catch {
    }
  }
  function G() {
    P.current?.(), I.current++, Z.current.stop(), M(null), V(null);
  }
  A.useEffect(() => {
    const H = () => {
      document.hidden && (I.current++, Z.current.stop(), M(null), V(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), I.current++, Z.current.stop();
    };
  }, []);
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((Me) => Ge(ie, Me))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), X = [...Te, ...Te.slice(1, -1).reverse()], re = $ === null ? null : X[$], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Ye(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? v && Q(H) : x === "scale" || x === "roots" && Q(H), J = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && x === "scale" ? ze(H.midi) : "A",
    kind: m < 2 && re?.string === H.string && re.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function T(H) {
    P.current?.();
    const ie = ++I.current;
    Z.current.stop(), V(null), z(""), M(H);
    try {
      H === "phrase" ? await Z.current.play(U) : await Z.current.loop(X.map((Me) => Me.midi), (Me) => {
        ie === I.current && V(Me);
      }, m === 2 ? b : kr);
    } catch (Me) {
      ie === I.current && z(no(Me));
    } finally {
      ie === I.current && (M(null), V(null));
    }
  }
  function S() {
    G();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), w("roots"), H > y) {
      h((Me) => ({ ...Me, [i]: H }));
      const ie = i === 1 ? fs : i === 2 ? Va : Zl;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > y || (G(), k(H), g(!1), w("roots"));
  }
  function ke(H) {
    if (!(H === 2 && d[1] < 4) && !(H === 3 && Nn(Ka) < 4)) {
      G(), c(!1), o(H), k(d[H]), g(!1), w("roots"), z("");
      try {
        localStorage.setItem(Ja, String(H));
      } catch {
      }
    }
  }
  function _e() {
    if (!(d[2] < 4)) {
      G(), c(!0), g(!1), z("");
      try {
        localStorage.setItem(Ja, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(Zk, { onBack: r, onPosition: ke }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === 1, onClick: () => ke(1), children: "Positio 1" }),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 2,
          disabled: d[1] < 4,
          onClick: () => ke(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          disabled: d[2] < 4,
          onClick: _e,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 3,
          disabled: Nn(Ka) < 4,
          onClick: () => ke(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: ql.map((H, ie) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ie === m ? "journey-step current" : "journey-step",
        "aria-current": ie === m ? "step" : void 0,
        disabled: ie > y,
        onClick: () => ee(ie),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ie > y ? "🔒" : ie < y ? "✓" : ie + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: ie === 4 ? `Positio ${i} harjoiteltu` : H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : ql[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: ql[m].detail }),
      m < 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        m === 0 && /* @__PURE__ */ a.jsxs("p", { children: [
          "Toista asteikkoa jatkuvasti ja seuraa, miten juuri soiva sävel korostuu otelaudalla. Asteikko jatkuu tauotta ylös ja alas, kunnes pysäytät sen. ",
          i === 1 ? "Tässä vaiheessa keskitytään vain asteikon säveliin." : "Kuuntele myös lyhyt mallifraasi.",
          " Ääni on syntetisoitu."
        ] }),
        m === 0 && i === 2 && /* @__PURE__ */ a.jsx("p", { children: "Positio 2 alkaa paksun E-kielen C-sävelestä (8. nauha), ei A:sta. A-pohjasävelet löytyvät D-kielen 7. ja B-kielen 10. nauhalta. Huomaa, miten kuvio jatkuu position 1 yläreunasta." }),
        m === 0 && i === 3 && /* @__PURE__ */ a.jsx("p", { children: "Positio 3 alkaa paksun E-kielen D-sävelestä 10. nauhalta ja jatkuu nauhoille 9–13. B-kielen 10. ja A-kielen 12. nauha ovat A-pohjasäveliä. Position 2 ylimmät sävelet ovat tämän position alempia säveliä, joten voit liikkua tutun yhteisen sävelen kautta ilman sävellajin vaihtumista." }),
        m === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita paksulta E-kieleltä alkaen jokaisen kielen alempi ja ylempi sävel, kunnes saavut ohuelle E-kielelle. Palaa samaa reittiä alas. Jatkuva mallisoitto etenee tasaisessa sykkeessä, ja otelauta näyttää juuri soivan sävelen. Soita mukana ja pysäytä toisto tarvittaessa." }),
        m === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita positio ylös ja alas ulkomuistista. Otelauta on aluksi ilman merkintöjä. Säädä mallisoiton tempo itsellesi sopivaksi. Jos tarvitset apua, näytä vain A-pohjasävelet. Jos koko kuvio unohtui, palaa edelliseen opetukseen." }),
        m === 3 && /* @__PURE__ */ a.jsxs("p", { children: [
          i === 1 ? "Käytä aiemmin muistista soitettua melodiaa omien fraasien lähtökohtana. " : "Kuuntele mallifraasi. ",
          "Käynnistä sitten Am-tausta ilman sähkökitaraa ja soita aluksi vain 2–3 eri säveltä. Halutessasi voit kytkeä mallikitaran mukaan kesken toiston. Kokeile taukoja, toistoa ja pitkää lopetussäveltä A."
        ] }),
        m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Asteikon toiston tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Hidasta tempoa 5 BPM",
              disabled: b <= xu,
              onClick: () => K(b - 5),
              children: "− 5"
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-live": "polite", "aria-label": "Nykyinen tempo", children: [
            b,
            " BPM"
          ] }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Nopeuta tempoa 5 BPM",
              disabled: b >= ju,
              onClick: () => K(b + 5),
              children: "+ 5"
            }
          ),
          b !== kr && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => K(kr),
              children: "Palauta 75 BPM"
            }
          ),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit säätää myös toiston aikana." })
        ] }),
        m !== 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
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
        m !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: E === "loop" ? re && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(re.midi, !1, !0)} · ${tn[re.string]}-kieli, nauha ${re.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: B }),
        m >= 1 && m <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Gf.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: x === H.value,
                    onChange: () => w(H.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: E, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Gf.find((H) => H.value === x).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(mi, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: E, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          Ru,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: G,
            stopHandleRef: P
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(Fh, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: S, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      m === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => ke(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: _e, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ke(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        d[1] < 4 ? "🔒 Positio 2" : d[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        d[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Nn(Ka) < 4 ? "🔒 Positio 3" : d[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const ny = ["ionian", "aeolian"], mr = {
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
}, Yh = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", Jh = "musiikin-kartta:moodipolku:active:v1", iy = (r) => {
  const i = mr[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, ry = (r) => [...iy(r), mr[r].positions[0]], Wf = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ua(r) {
  try {
    const i = Number(localStorage.getItem(Yh(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Qf() {
  try {
    return localStorage.getItem(Jh) === "aeolian" && Ua("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function sy({ onBack: r }) {
  const [i, o] = A.useState(Qf), [u, c] = A.useState(() => ({
    ionian: Ua("ionian"),
    aeolian: Ua("aeolian")
  })), [d, h] = A.useState(() => Ua(Qf())), [m, k] = A.useState(null), [y, v] = A.useState(null), [g, x] = A.useState(!1), [w, b] = A.useState("roots"), [N, E] = A.useState(""), [M, $] = A.useState(null), [V, B] = A.useState(null), z = A.useRef(new Ss()), Z = A.useRef(0), I = A.useRef(null), P = mr[i], K = ry(i), G = m === "scale" && y !== null ? K[y] : null;
  function me() {
    I.current?.(), Z.current++, z.current.stop(), k(null), v(null);
  }
  A.useEffect(() => {
    const S = () => {
      document.hidden && (Z.current++, z.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", S), () => {
      document.removeEventListener("visibilitychange", S), Z.current++, z.current.stop();
    };
  }, []);
  async function Te(S, ee, ke = !1) {
    I.current?.();
    const _e = ++Z.current;
    z.current.stop(), v(null), E(""), k(S);
    try {
      const H = ke ? await z.current.loop(ee, void 0, 75) : await z.current.play(ee, (ie) => {
        _e === Z.current && S === "scale" && v(ie);
      });
      return _e === Z.current && H;
    } catch (H) {
      return _e === Z.current && E(no(H)), !1;
    } finally {
      _e === Z.current && (k(null), v(null));
    }
  }
  function X(S) {
    S > u[i] || (me(), h(S), $(null), B(null), x(!1), b("roots"), E(""));
  }
  function re() {
    me();
    const S = Math.min(5, d + 1);
    if (h(S), $(null), B(null), x(!1), b("roots"), S > u[i]) {
      c((ee) => ({ ...ee, [i]: S }));
      try {
        localStorage.setItem(Yh(i), String(S));
      } catch {
      }
    }
  }
  function U(S) {
    if (!(S === "aeolian" && u.ionian < 5)) {
      me(), o(S), h(u[S]), $(null), B(null), x(!1), b("roots"), E("");
      try {
        localStorage.setItem(Jh, S);
      } catch {
      }
    }
  }
  async function de() {
    me(), B(null), $(null);
    const S = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", mr[S].phrase) && $(S);
  }
  const ce = (S) => Ye(S) === P.tonic, Q = P.positions.filter((S) => d < 2 ? !0 : d === 2 ? g && ce(S.midi) : d === 4 ? w === "all" || w === "roots" && ce(S.midi) : !1).map((S) => ({
    ...S,
    label: d === 2 || d === 4 && w === "roots" ? P.tonicName : ze(S.midi),
    kind: G?.string === S.string && G.fret === S.fret ? "playing" : ce(S.midi) ? "answer" : "shape"
  })), le = [...new Set(P.positions.map((S) => S.string))], J = Math.min(...P.positions.map((S) => S.fret)), T = Math.max(...P.positions.map((S) => S.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      me(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      ny.indexOf(i) + 1,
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
      Wf.map((S, ee) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: d === ee ? "journey-step current" : "journey-step",
          "aria-current": d === ee ? "step" : void 0,
          disabled: ee > u[i],
          onClick: () => X(ee),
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
          className: d === 5 ? "journey-step current" : "journey-step",
          disabled: u[i] < 5,
          "aria-current": d === 5 ? "step" : void 0,
          onClick: () => X(5),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: u[i] === 5 ? "✓" : "🔒" }),
            /* @__PURE__ */ a.jsx("span", { children: "Moodi harjoiteltu" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "mode-lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: d === 5 ? "Moodi harjoiteltu" : Wf[d] }),
        /* @__PURE__ */ a.jsx("span", { children: d === 5 ? "Valmis" : "Harjoitus " + (d + 1) + " / 5" })
      ] }),
      d === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
      d === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      d === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        P.tonicName,
        "-pohjasävelen, jos tarvitset vihjettä."
      ] }),
      d === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
              disabled: m !== null,
              onClick: () => {
                de();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          M !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Te("comparison", mr[M].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        M !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: V !== null || m !== null,
                onClick: () => B("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: V !== null || m !== null,
                onClick: () => B("aeolian"),
                children: "A"
              }
            )
          ] }),
          V !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            V === M ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            mr[M].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      d === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
                checked: w === S,
                onChange: () => b(S)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ee })
          ] }, S))
        ] })
      ] }),
      d === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x((S) => !S), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      d < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? me() : void Te("scale", K.map((S) => S.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      d === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? me() : void Te("accompaniment", P.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      d < 2 && m === "scale" && G && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(G.midi, !1, !0),
        " · ",
        tn[G.string],
        "-kieli, nauha ",
        G.fret,
        "."
      ] }),
      d !== 3 && d !== 5 && /* @__PURE__ */ a.jsx(
        mi,
        {
          area: { strings: le, min: J, max: T, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: P.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
        Ru,
        {
          pieceId: "nooa",
          stage: d === 1 ? "fingering" : "memory",
          onBeforePlay: me,
          stopHandleRef: I
        },
        `nooa:${d}`
      ),
      N && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: N }),
      d < 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ a.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: re, children: d === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      d === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          P.title,
          " harjoiteltu"
        ] }),
        /* @__PURE__ */ a.jsx("p", { children: "Kertaa melodian sävelkeskus ja sormitus myös myöhemmin." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => X(2), children: "Kertaa muistiharjoitus" }),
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
function ay({ onBack: r }) {
  const [i, o] = A.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(ty, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(sy, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const us = [0, 2, 4, 5, 7, 9, 11], $a = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function oy({ onBack: r }) {
  const [i, o] = A.useState(0), [u, c] = A.useState([]), [d, h] = A.useState(!1), [m, k] = A.useState(""), [y, v] = A.useState(0), g = i >= us.length, x = us[Math.min(i, us.length - 1)], w = wr($a.strings, $a.min, $a.max).filter((z) => Ye(z.midi) === x), b = w.filter((z) => !u.includes(qe(z))), N = b.length === 0 && !g, E = !N && d ? b[0] : void 0, M = [
    ...w.filter((z) => u.includes(qe(z))).map((z) => ({ ...z, kind: "answer", label: ze(z.midi) })),
    ...E ? [{ ...E, kind: "anchor", label: "?" }] : []
  ];
  function $(z) {
    if (g || N) return;
    const Z = qe(z);
    if (Ye(z.midi) !== x) {
      v((K) => K + 1), k(`Valitsit sävelen ${ze(z.midi)}. Etsi ${ze(x)}.`);
      return;
    }
    if (u.includes(Z)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const I = [...u, Z];
    c(I), h(!1);
    const P = w.length - I.length;
    k(P ? `Oikein! ${ze(x)} löytyi ${tn[z.string]}-kieleltä (${$i(z.fret)}). Vielä ${P}.` : `Löysit kaikki ${w.length} ${ze(x)}-säveltä tällä alueella.`);
  }
  function V() {
    N && (o((z) => z + 1), c([]), h(!1), k(""));
  }
  function B() {
    o(0), c([]), h(!1), k(""), v(0);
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
        y ? `Vääriä valintoja yhteensä ${y}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: B, children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsxs("h3", { children: [
          "Etsi kaikki ",
          ze(x),
          "-sävelet"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sävel ",
          i + 1,
          " / ",
          us.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Napauta otelaudalta kaikki ",
        ze(x),
        "-sävelet. Löydetyt kohdat jäävät näkyviin. Voit käyttää vihjettä tarvittaessa."
      ] }),
      /* @__PURE__ */ a.jsxs("p", { className: "note-progress", role: "status", "aria-live": "polite", children: [
        "Löydetty ",
        u.length,
        " / ",
        w.length
      ] }),
      /* @__PURE__ */ a.jsx(
        mi,
        {
          area: $a,
          marks: M,
          onAnswer: $,
          disabled: N,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: N ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: m
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !N && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": d,
            onClick: () => h((z) => !z),
            children: d ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        N && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: V, children: i === us.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const ly = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, tu = ["C", "G", "D", "Em"], Yf = ["C", "G", "D", "Em", "Am", "E", "A"], uy = { min: 0, max: 3, fixed: "" };
function Jf(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function cy({ onBack: r }) {
  const [i, o] = A.useState(4), [u, c] = A.useState(() => Jf(tu)), [d, h] = A.useState(0), [m, k] = A.useState(null), [y, v] = A.useState([]), [g, x] = A.useState(0), w = d >= u.length, b = ly[u[Math.min(d, u.length - 1)]], N = i === 4 ? tu : Yf, E = b.frets.flatMap((I, P) => I === null ? [] : [P]), M = b.frets.flatMap((I, P) => I === null ? [P] : []), $ = { ...uy, strings: E }, V = b.frets.flatMap((I, P) => I === null ? [] : [{
    ...Ge(P, I),
    kind: I === 0 ? "anchor" : "shape",
    label: I === 0 ? "○" : "●"
  }]);
  function B(I = i) {
    o(I), c(Jf(I === 4 ? tu : Yf)), h(0), k(null), v([]), x(0);
  }
  function z(I) {
    m || w || y.includes(I) || (I === b.name ? k(I) : (v((P) => [...P, I]), x((P) => P + 1)));
  }
  function Z() {
    m && (h((I) => I + 1), k(null), v([]));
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
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: w ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
          d + 1,
          " / ",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ a.jsx(
        mi,
        {
          area: $,
          marks: V,
          mutedStrings: M,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: N.map((I) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: m === I ? "right" : y.includes(I) ? "wrong" : "",
          disabled: !!m || y.includes(I),
          "aria-pressed": m === I,
          onClick: () => z(I),
          children: I
        },
        I
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: m ? "feedback good" : y.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: m ? `Oikein! Tämä on ${b.name}-sointu.` : y.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: d === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ne = (r, i) => ({ first: r, ...i ? { second: i } : {} }), yr = () => [
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("B♭", "F"),
  Ne("Gm"),
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("E♭", "F"),
  Ne("Gm")
], gr = () => [
  Ne("B♭", "F"),
  Ne("Gm", "Dm"),
  Ne("E♭", "F"),
  Ne("Gm", "Dm")
], xr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], Xh = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], dy = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: yr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...gr(), Ne("E♭"), { ...Ne("E♭"), passingBass: "F" }],
    lyrics: xr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ne("Gm", "F"), Ne("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: yr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...gr(), Ne("E♭"), Ne("F")],
    lyrics: xr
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
    bars: yr(),
    lyrics: Xh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...gr(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: xr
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
], fy = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: yr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...gr(), Ne("E♭"), Ne("E♭")],
    lyrics: xr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: yr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...gr(), Ne("E♭"), Ne("F")],
    lyrics: xr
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
    bars: yr(),
    lyrics: Xh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...gr(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: xr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ne("E♭", "F"), Ne("Gm", "F"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], Sr = {
  acoustic: dy,
  normal: fy
}, hy = "normal", wu = "yksi-sointu-kaksi-askelta", Ou = {
  acoustic: wu + "-akustinen",
  normal: wu + "-normaali"
}, Zh = (r) => r === wu || Object.values(Ou).includes(r ?? "");
function my(r) {
  const i = Object.entries(Ou).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const py = (r) => Ou[r], Xf = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function $u(r, i = "acoustic") {
  const o = Sr[i], u = o[r], c = o[r + 1];
  return c ? (c.start - u.start) / u.bars.length : 240 / 69;
}
function Iu(r, i = "acoustic") {
  const o = Sr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let c = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    c = g;
  const d = o[c];
  let h = 0;
  for (; h + 1 < d.bars.length && u >= gs(c, h + 1, i); )
    h++;
  const m = gs(c, h, i), k = $u(c, i) / 4;
  let y = 1;
  for (; y < 4 && u >= m + y * k; ) y++;
  const v = d.bars[h];
  return {
    section: d,
    sectionIndex: c,
    barIndex: h,
    beat: y,
    chord: v.second && y >= 3 ? v.second : v.first
  };
}
function gs(r, i, o = "acoustic") {
  return Sr[o][r].start + $u(r, o) * i;
}
function vy(r) {
  return Sr[r].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const d = gs(o, c, r), h = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: d };
    if (!u.second) return [h];
    const m = $u(o, r) / 2;
    return [h, { ...h, part: "second", chord: u.second, time: d + m }];
  }));
}
function ky(r, i = "acoustic", o = !1) {
  const u = Sr[i], c = Iu(r, i), d = c.section.bars[c.barIndex], h = c.beat >= 3 && d.second ? "second" : "first", m = vy(i), k = m.findIndex((w) => w.sectionIndex === c.sectionIndex && w.barIndex === c.barIndex && w.part === h), v = [
    ...m.slice(k + 1).map((w) => ({ ...w, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((w) => ({ ...w, wrapped: !0 })) : []
  ].find((w) => w.chord !== c.chord) ?? null;
  let g = null;
  const x = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!x || o)) {
    const w = x ? 0 : c.sectionIndex + 1, b = u[w], N = b.bars[0].first;
    g = {
      section: b,
      sectionIndex: w,
      firstChord: N,
      wrapped: x,
      continues: N === (d.second ?? d.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function yy(r) {
  const i = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let c = 0, d = 1 / 0, h = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * h);
    (k < d || k === d && h >= u - h) && (c = m, d = k), m < i.length && (h += o(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const Su = ["Gm", "F", "B♭", "E♭", "Dm", "C"], qh = "musiikin-kartta:kappale-sointuvihjeet:v1", Ha = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Zf = {
  showChords: !0,
  level: 0,
  fadeOrder: Ha
};
function Ia(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function qf(r) {
  if (!r) return { ...Zf, fadeOrder: { ...Ha } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...Ha }, d = o.fadeOrder;
    if (d && typeof d == "object") {
      const h = d;
      for (const m of Su)
        [1, 2, 3, 4].includes(h[m]) && (c[m] = h[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...Zf, fadeOrder: { ...Ha } };
  }
}
function gy() {
  try {
    return qf(localStorage.getItem(qh));
  } catch {
    return qf(null);
  }
}
const xy = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function jy(r) {
  const i = xy.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const wy = (r, i) => i === "power" ? jy(r) : r, Sy = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Ey = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Ny({ version: r, position: i, loop: o = !1, onSeek: u }) {
  const [c, d] = A.useState(gy), [h, m] = A.useState(null), [k, y] = A.useState(!1), [v, g] = A.useState("full"), x = (U) => wy(U, v), w = Sr[r], b = Iu(i, r), { section: N, sectionIndex: E, barIndex: M, beat: $, chord: V } = b, B = $ >= 3 && N.bars[M].second ? "second" : "first", z = (U, de, ce) => `${r}:${U}:${de}:${ce}`, Z = (U, de) => z(N.id, U, de), I = Z(M, B), P = Ia(V, c), K = P && h === I, G = (U, de, ce) => !Ia(U, c) || h === Z(de, ce), me = c.showChords && c.level === 0, Te = Su.filter((U) => Ia(U, c)).length, { nextSection: X } = ky(i, r, o), re = !!X && Ia(X.firstChord, c);
  return A.useEffect(() => {
    m(null);
  }, [I]), A.useEffect(() => {
    try {
      localStorage.setItem(qh, JSON.stringify(c));
    } catch {
    }
  }, [c]), /* @__PURE__ */ a.jsxs("section", { className: "song-chord-panel", "aria-labelledby": "song-chord-heading", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h3", { id: "song-chord-heading", children: "Harjoituskartta" }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        c.showChords && c.level === 0 ? "G-molli · " : "",
        "4/4 · noin 69 BPM"
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "song-hint-controls", role: "group", "aria-label": "Sointujen ja sanojen asetukset", children: [
      /* @__PURE__ */ a.jsxs("label", { className: "song-hints-toggle", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: c.showChords,
            onChange: (U) => {
              d((de) => ({ ...de, showChords: U.target.checked })), m(null);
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
            onChange: (U) => y(U.target.checked)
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
            value: c.level,
            disabled: !c.showChords,
            onChange: (U) => {
              const de = Number(U.target.value);
              d((ce) => ({ ...ce, level: de })), m(null);
            },
            children: Sy.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: Su.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
        U,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: c.fadeOrder[U],
            onChange: (de) => {
              const ce = Number(de.target.value);
              d((Q) => ({ ...Q, fadeOrder: { ...Q.fadeOrder, [U]: ce } })), m(null);
            },
            children: Ey.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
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
            value: N.id,
            onChange: (U) => {
              const de = w.find((ce) => ce.id === U.target.value);
              de && u(de.start);
            },
            children: w.map((U) => /* @__PURE__ */ a.jsxs("option", { value: U.id, children: [
              Xf(U.start),
              " · ",
              U.title
            ] }, U.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          P && !K ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: P && !K ? "?" : x(V) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            N.title,
            ", tahti ",
            M + 1,
            ", isku ",
            $,
            "/4"
          ] }),
          P && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => m(K ? null : I),
              children: K ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        X && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: re ? "?" : x(X.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": N.title + ": tahdit", children: N.bars.map((U, de) => {
      const ce = de === M, Q = ce && ($ < 3 || !U.second), le = ce && $ >= 3 && !!U.second, J = G(U.first, de, "first"), T = U.second ? G(U.second, de, "second") : !1, S = (J ? x(U.first) : "sointu piilossa") + (U.second ? " " + (T ? x(U.second) : "sointu piilossa") : "") + (me && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (me && U.possibleChord ? " (" + x(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + S + ". Siirry kohtaan " + Xf(gs(E, de, r)),
          onClick: () => u(gs(E, de, r)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              de + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && J ? "now" : "", children: J ? x(U.first) : "?" }),
              U.second && /* @__PURE__ */ a.jsx("strong", { className: le && T ? "now" : "", children: T ? x(U.second) : "?" })
            ] }),
            me && U.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              U.passingBass,
              "), isku 4"
            ] }),
            me && U.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              x(U.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        de
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: yy(w).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: ce.title }),
        ce.lyrics?.map((Q, le) => /* @__PURE__ */ a.jsx("p", { children: Q }, le))
      ] }, ce.id)) }, de)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : N.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        N.title,
        ": sanat"
      ] }),
      N.lyrics.map((U, de) => /* @__PURE__ */ a.jsx("p", { children: U }, de))
    ] }),
    me && N.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: N.note })
  ] });
}
const Xa = 7, Cy = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, nu = [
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
    scale: Cy,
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
function Ty(r) {
  return Ke.scaleNotes(r).map(([i, o]) => Ke.noteName(Xa, i, o));
}
const em = (r) => r === "pentatonic" ? 5 : 7;
function by(r, i, o) {
  const u = i.filter((m) => m >= 1 && m <= em(r.system)), c = Ke.fingeringBoxes(Xa, r.scale, r.system, u, o);
  if (r.id !== "blues") return c;
  const d = r.scale.add.map(([m]) => (Xa + m) % 12), h = (m, k) => k >= 0 && k <= o && d.includes((Ke.OPEN_PITCHES[m] + k) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const y = k.strings.map((g, x) => {
      if (!g.length) return g;
      const w = g[g.length - 1];
      return h(x, w + 1) ? [...g.slice(0, -1), w + 1] : g;
    }), v = y.flat();
    return { ...k, strings: y, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const eh = 17;
function My({ open: r }) {
  const [i, o] = A.useState("mp"), [u, c] = A.useState({ pentatonic: [], "3nps": [] }), [d, h] = A.useState(!1), [m, k] = A.useState(!1), y = A.useRef(null), v = nu.find((E) => E.id === i) ?? nu[0], g = u[v.system], x = by(v, g, eh), w = x.some((E) => E.positions.length > 0), b = Ke.renderBoard(Xa, v.scale, eh, {
    automatic: !0,
    boxes: x,
    onlyBoxNotes: w && d,
    label: v.title + (g.length ? ", " + g.map((E) => "boksi " + E).join(", ") : "")
  });
  A.useEffect(() => {
    const E = y.current;
    !E || !r || x.length === 1 && Ke.revealPositions(E, ".box-highlight");
  }, [b, r]);
  function N(E, M) {
    c(($) => ({ ...$, [v.system]: M ? [...$[v.system], E].sort((V, B) => V - B) : $[v.system].filter((V) => V !== E) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (E) => o(E.target.value), children: nu.map((E) => /* @__PURE__ */ a.jsx("option", { value: E.id, children: E.title }, E.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Ty(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: y,
        role: "region",
        tabIndex: 0,
        "aria-label": "Asteikko otelaudalla",
        dangerouslySetInnerHTML: { __html: b }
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
    /* @__PURE__ */ a.jsxs("details", { className: "song-box-settings", open: m, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (E) => {
        E.preventDefault(), k((M) => !M);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: em(v.system) }, (E, M) => M + 1).map((E) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": E, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: E,
            checked: g.includes(E),
            onChange: (M) => N(E, M.target.checked)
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
            checked: w && d,
            disabled: !w,
            onChange: (E) => h(E.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: w ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const Mt = ["backing", "guitar", "vocals"], _y = 0.05, Ay = 5e-3;
function Py(r) {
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
const di = 1152, Ly = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Ry = [44100, 48e3, 32e3];
function Ga(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, d = i;
  for (; d + 4 <= r.length && r[d] === 255 && (r[d + 1] & 224) === 224; ) {
    const w = r[d + 1], b = r[d + 2], N = r[d + 3];
    if ((w >> 3 & 3) !== 3 || (w >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const E = Ly[b >> 4 & 15] * 1e3, M = Ry[b >> 2 & 3];
    if (!E || !M) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${d}`);
    const $ = Math.floor(144 * E / M) + (b >> 1 & 1);
    if (d + $ > r.length) break;
    if (!u)
      u = M, c = (N >> 6 & 3) === 3 ? 1 : 2;
    else if (M !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(d), d += $;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let h = 0, m = 0, k = 0;
  const y = o[0] + 4 + (c === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(y, y + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const w = r[y + 7], b = y + 8 + (w & 1 ? 4 : 0) + (w & 2 ? 4 : 0) + (w & 4 ? 100 : 0) + (w & 8 ? 4 : 0), N = r.subarray(b, b + 4);
    if (b + 24 <= o[1] && N.length === 4 && [...N].every((E) => E >= 32 && E < 127)) {
      const E = b + 21;
      h = r[E] << 4 | r[E + 1] >> 4, m = (r[E + 1] & 15) << 8 | r[E + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), x = Math.max(0, g.length * di - h - m);
  return { sampleRate: u, channels: c, frameOffsets: g, dataEnd: d, delay: h, padding: m, length: x };
}
const tm = 2, Oy = 1;
function iu(r, i, o, u = 0) {
  const c = i + r.delay, d = c + o, h = r.frameOffsets.length, m = Math.max(0, Math.floor(c / di) - tm), k = Math.min(h, Math.ceil(d / di) + Oy + Math.ceil(u / di));
  return { firstFrame: m, endFrame: k, skip: c - m * di + u };
}
const $y = [[100, 160], [1e3, 1060], [3e3, 3060]], hs = 2048, Dn = (tm + 1) * di;
function nm(r) {
  if (r.length < Dn + hs) return !1;
  let i = 0;
  for (let o = Dn; o < Dn + hs; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function Iy(r, i, o, u, c = 1700) {
  if (!nm(i)) return null;
  const d = u * di - o.delay;
  let h = null, m = 1 / 0;
  for (let y = 0; y <= c; y++) {
    const v = d - y;
    if (v + Dn < 0 || v + Dn + hs > r.length) continue;
    let g = 0;
    for (let x = Dn; x < Dn + hs && g < m; x += 8) g = Math.max(g, Math.abs(i[x] - r[v + x]));
    g < m && (m = g, h = y);
  }
  if (h === null) return null;
  let k = 0;
  for (let y = Dn; y < Dn + hs; y++) k = Math.max(k, Math.abs(i[y] - r[d - h + y]));
  return k <= 1e-4 ? h : null;
}
function ru(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function Fy(r, i) {
  let o;
  try {
    o = Ga(r);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const c = u[0], d = u[1] - c;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== d) return null;
  const h = Math.floor((i - c) / d);
  if (h < u.length || c + h * d !== i) return null;
  const m = new Uint32Array(h);
  for (let k = 0; k < h; k++) m[k] = c + k * d;
  return { ...o, frameOffsets: m, dataEnd: i, length: Math.max(0, h * di - o.delay - o.padding) };
}
function Dy(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class By {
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
        const { value: u, done: c } = await o.read();
        if (c) break;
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
      const u = o[this.verified], c = this.bytes[u + 1] << 8 | this.bytes[u + 2] & 254;
      if (this.bytes[u] !== 255 || c !== this.headerKey) {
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
    return o?.aborted ? Promise.reject(o.reason) : this.error ? Promise.reject(this.error) : this.done || this.received >= i ? Promise.resolve() : new Promise((u, c) => {
      const d = {
        need: i,
        resolve: () => {
          o?.removeEventListener("abort", h), u();
        },
        reject: (m) => {
          o?.removeEventListener("abort", h), c(m);
        }
      }, h = () => {
        this.waiters = this.waiters.filter((m) => m !== d), d.reject(o.reason);
      };
      this.waiters.push(d), o?.addEventListener("abort", h, { once: !0 });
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
const th = 16, zy = 0.8;
function Vy(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (r.total - u) / i, d = u + c * th + 4 * (o.frameOffsets[1] - u);
  if (r.received < d) return !1;
  const h = r.rate();
  if (h === null) return !1;
  const m = r.total - zy * h * Math.max(0, i - th);
  return r.received >= m;
}
const Ky = 10, nh = 4, Uy = 6, Hy = 400, Gy = 256, Wy = 480;
class ih extends Error {
}
class rh extends Error {
}
const im = (r, i) => i ? im(i, r % i) : r, sh = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class su {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((d, h) => fetch(d, h)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((d, h) => setInterval(d, h)), this.clearIntervalImpl = o.clearInterval ?? ((d) => clearInterval(d)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((d) => new Promise((h) => setTimeout(h, d)));
    const u = {}, c = {};
    for (const d of Mt)
      u[d] = i.createGain(), c[d] = i.createGain(), u[d].connect(c[d]), c[d].connect(i.destination);
    this.inputs = u, this.levels = c;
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
    return this.slots.reduce((i, o) => i + Mt.reduce((u, c) => {
      const d = o.buffers[c];
      return u + d.length * d.numberOfChannels * 4;
    }, 0), 0);
  }
  /** Ladatut pakatut MP3-tavut. */
  get compressedBytes() {
    return this.data ? Mt.reduce((i, o) => i + this.data[o].bytes.byteLength, 0) : 0;
  }
  /** Lataa yhden version kolme MP3:a ja purkaa ensimmäisen palan valmiiksi. Edellinen versio vapautetaan ensin. */
  async load(i) {
    this.release();
    const o = ++this.loadToken, u = new AbortController();
    this.controller = u;
    const c = () => o === this.loadToken;
    this.error = "", this.errorKind = null, this.setState("ladataan");
    const d = this.now();
    this.record("lataus-alku");
    try {
      const h = {};
      if (this.progressive) {
        const x = await this.loadProgressive(i, u, d);
        if (!c()) return "peruttu";
        Object.assign(h, x);
      } else {
        const x = await Promise.all(Mt.map(async (w) => {
          const b = await this.fetchImpl(i[w], { signal: u.signal });
          if (!b.ok) throw new Error(`${w}: HTTP ${b.status}`);
          const N = new Uint8Array(await b.arrayBuffer());
          return this.record("ladattu", { track: w, bytes: N.byteLength, kesto: Math.round(this.now() - d) }), N;
        }));
        if (!c()) return "peruttu";
        Mt.forEach((w, b) => {
          h[w] = { bytes: x[b], layout: Ga(x[b]) };
        }), this.setState("puretaan");
      }
      if (new Set(Mt.map((x) => h[x].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = h.backing.layout.sampleRate, y = Math.max(...Mt.map((x) => h[x].layout.channels));
      (k !== this.rate || y !== this.channels) && (this.slots = []), this.rate = k, this.channels = y;
      const v = this.grid;
      if (v > Wy) throw new rh(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...Mt.map((x) => h[x].layout.length)) / v) * v, this.data = h, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(h, c), !c()) return "peruttu";
      const g = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((x) => Vy(x, this.duration)); ) {
          const x = this.streams.find((w) => w.error);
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
    } catch (h) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = h instanceof Error ? h.message : String(h), this.errorKind = h instanceof ih ? "kalibrointi" : h instanceof rh ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    for (const i of Mt)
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
    }, Hy), this.pump(), !0;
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
    const u = this.context.currentTime * this.context.sampleRate, c = o.items.findIndex((d, h) => h > 0 && d.timelineStart === 0 && d.frame > u);
    if (c > 0) {
      const d = o.items.splice(c);
      for (const h of d) this.stopItem(h);
      o.nextFrame = d[0].frame, o.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, o) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, Ay) : u.value = o;
  }
  level(i) {
    return this.levels[i].gain.value;
  }
  /** Aikajanan kohta kontekstin kellon hetkellä contextTime: se pala, jonka ajastettu alku on viimeksi ohitettu. */
  position(i = this.context.currentTime) {
    const o = this.session;
    if (!o || !o.items.length) return this.offset;
    const u = i * this.context.sampleRate;
    let c = o.items[0];
    for (const h of o.items)
      if (h.frame <= u) c = h;
      else break;
    if (u <= c.frame) return c.timelineStart / this.rate;
    const d = Math.min((u - c.frame) * this.rate / this.context.sampleRate, c.length);
    return Math.min(c.timelineStart + d, this.length) / this.rate;
  }
  /** Kuuluva kohta nyt (kuten D1): getOutputTimestamp, tai kontekstin kello miinus ilmoitetut viiveet. */
  audiblePosition(i = this.now()) {
    const o = this.context.getOutputTimestamp?.();
    let u;
    return o && typeof o.contextTime == "number" && typeof o.performanceTime == "number" && o.contextTime > 0 ? u = o.contextTime + (i - o.performanceTime) / 1e3 : u = this.context.currentTime - (this.context.outputLatency ?? 0) - (this.context.baseLatency ?? 0), this.position(Math.min(u, this.context.currentTime));
  }
  /** Purkaa aikajanan näytteet [start, start + length) uusiin taulukoihin (testejä ja tarkistuksia varten, ei altaaseen). */
  async readRange(i, o, u) {
    const c = this.data?.[i];
    if (!c) throw new Error("Kappaletta ei ole ladattu");
    const d = iu(c.layout, o, u, this.decoderDelay ?? 0);
    await c.ready?.(sh(c.layout, d.endFrame));
    const h = await this.decoder().decodeAudioData(ru(c.bytes, c.layout, d).buffer);
    return Array.from({ length: h.numberOfChannels }, (m, k) => h.getChannelData(k).slice(d.skip, d.skip + u));
  }
  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  async loadProgressive(i, o, u) {
    const c = new AbortController();
    this.streamController = c, o.signal.addEventListener("abort", () => c.abort(), { once: !0 });
    const d = [];
    this.streams = d;
    const h = await Promise.all(Mt.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: c.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const y = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(y) || y <= 0) {
        const w = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: w.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: w, layout: Ga(w) }];
      }
      const v = new By(y, this.now);
      d.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: y, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(y, Dy(v.bytes.subarray(0, v.received)) ?? y);
      await v.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let x = Fy(v.bytes.subarray(0, Math.max(g, v.received)), y);
      if (x || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(y), x = Ga(v.bytes)), v.useLayout(x), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: x, ready: (w, b) => v.waitForBytes(w, b), has: (w) => v.has(w) }];
    }));
    return Object.fromEntries(h);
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
    const i = this.streams.length === Mt.length;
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
    const u = this.decoder(), c = [], d = [];
    for (const h of Mt) {
      const m = i[h].layout.frameOffsets.length, k = $y.filter(([, y]) => m > y + 2);
      if (!k.length && m >= 16) {
        const y = Math.max(4, Math.floor(m / 3));
        k.push([y, Math.min(m - 2, y + 60)]);
      }
      for (const [y, v] of k) d.push([h, y, v]);
    }
    d.sort((h, m) => h[2] - m[2]);
    for (const [h, m, k] of d) {
      const { bytes: y, layout: v } = i[h];
      if (await i[h].ready?.(v.frameOffsets[k]), !o()) return;
      const g = await u.decodeAudioData(ru(y, v, { firstFrame: m, endFrame: k }).buffer);
      if (!o()) return;
      if (!nm(g.getChannelData(0))) {
        c.push(`${h}@${m}: hiljainen`);
        continue;
      }
      const x = await u.decodeAudioData(y.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const w = Iy(x.getChannelData(0), g.getChannelData(0), v, m);
      if (w !== null) {
        this.decoderDelay = w, this.record("kalibroitu", { track: h, kehys: m, dekooderiviive: w });
        return;
      }
      c.push(`${h}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new ih("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / im(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(Ky * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= nh) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < nh) {
      const u = {};
      for (const d of Mt) u[d] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
      const c = { buffers: u, gen: -1, start: 0, length: 0, ready: !1, filling: !1, users: 0, used: 0 };
      return this.slots.push(c), this.record("allas", { paikat: this.slots.length, bytes: this.bufferBytes }), c;
    }
    return i.length ? i.reduce((u, c) => u.used <= c.used ? u : c) : null;
  }
  /**
   * Pala, joka sisältää aikajanan näytteen start: valmis paikka altaasta, kesken oleva purku samalle kohdalle
   * (ei kahta purkua samasta palasta) tai uusi purku alkaen kohdasta start.
   */
  obtain(i) {
    const o = this.gen, u = this.slots.find((y) => y.ready && y.gen === o && i >= y.start && i < y.start + y.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const c = this.pending.find((y) => y.gen === o && i >= y.start && i < y.start + y.length);
    if (c) return c.promise;
    const d = this.data, h = this.freeSlot();
    if (!h || !d) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(h, d, o, i, m).finally(() => {
      this.pending = this.pending.filter((y) => y !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, c, d) {
    Object.assign(i, { gen: u, start: c, length: d, ready: !1, filling: !0 });
    const h = this.now();
    try {
      const m = this.decoder(), k = this.missingBytes(o, c, d);
      if (k)
        try {
          await k();
        } catch (v) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw v;
        }
      const y = await Promise.all(Mt.map(async (v) => {
        const { bytes: g, layout: x } = o[v], w = iu(x, c, d, this.decoderDelay ?? 0), b = await m.decodeAudioData(ru(g, x, w).buffer);
        return { track: v, buffer: b, plan: w };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: x } of y) {
        const w = i.buffers[v];
        for (let b = 0; b < w.numberOfChannels; b++) {
          const N = g.getChannelData(Math.min(b, g.numberOfChannels - 1)).subarray(x.skip, x.skip + d);
          w.copyToChannel(N, b, 0), N.length < d && (w.copyToChannel(new Float32Array(d - N.length), b, N.length), this.record("pala-lyhyt", { track: v, start: c, puuttuu: d - N.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: d / this.rate, kesto: Math.round(this.now() - h) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = Mt.map((d) => sh(i[d].layout, iu(i[d].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return Mt.every((d, h) => i[d].has?.(c[h]) ?? !0) ? null : (d) => Promise.all(Mt.map((h, m) => i[h].ready?.(c[m], d)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, c = this.gen, d = (k) => k.gen === c && o >= k.start && o < k.start + k.length;
    if (!u || this.slots.some((k) => k.ready && d(k)) || this.pending.some(d)) return !1;
    const h = this.missingBytes(u, o, Math.min(this.segmentLength, this.length - o));
    if (!h) return !1;
    const m = new AbortController();
    return i.byteWait = m, this.setWaiting(!0), h(m.signal).then(() => {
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Uy) return;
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
    const c = this.context.sampleRate, d = u - o.start, h = o.length - d, m = Math.ceil((this.context.currentTime + _y) * c);
    let k = i.nextFrame ?? m;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * c) + Gy && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * c - i.nextFrame) / c * 1e3) }), k = m);
    const y = k / c, v = Math.round(h * c / this.rate), g = Mt.map((w) => {
      const b = this.context.createBufferSource();
      return b.buffer = o.buffers[w], b.connect(this.inputs[w]), b.start(y, d / this.rate), b.stop((k + v) / c), b;
    }), x = { slot: o, frame: k, timelineStart: u, length: h, sources: g, done: !1 };
    o.users++, g[0].onended = () => this.finished(i, x), i.items.push(x), i.items.length === 1 ? this.record("soitto", { when: y, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: y, offset: u / this.rate, pituus: h / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + h;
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
    for (const c of o.sources)
      c.onended = null, c.disconnect();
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
const Qy = 250, Yy = 1e3, rm = 0.5, Jy = 2e3, Xy = 4e3;
class Zy {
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
  status(i = Qy) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const c = this.samples[u], d = o.wall - c.wall;
      if (d < i) continue;
      return (o.context - c.context) * 1e3 < rm * d ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function Eu(r, i, o) {
  return new Promise((u, c) => {
    const d = setTimeout(() => c(new Error(`${o}: aikaraja ${i} ms`)), i);
    r.then((h) => {
      clearTimeout(d), u(h);
    }, (h) => {
      clearTimeout(d), c(h);
    });
  });
}
async function qy(r, i = Xy) {
  try {
    await Eu(r.resume(), i, "resume");
  } catch {
  }
}
async function eg(r, i = Jy) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await Eu(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await Eu(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", c = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${c}` : c };
  }
}
async function tg(r, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (c) => new Promise((d) => setTimeout(d, c))
} = {}) {
  const c = r(), d = o();
  await u(i);
  const h = (r() - c) * 1e3, m = o() - d;
  return h >= rm * Math.max(i, m);
}
const ng = 2e3, au = { visible: !1, text: "", percent: null, announce: "" };
function ig(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class rg {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), au;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = ig(i);
      if (c === null && o === "ladataan") return au;
      this.sawIncomplete = !0;
      const d = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: d } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: d };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + ng, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : au;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const sg = { visible: !1, text: "", percent: null, announce: "" }, ag = 1e3;
function og({ read: r, state: i }) {
  const o = A.useRef(new rg()), [u, c] = A.useState(sg), d = A.useRef(r);
  d.current = r, A.useEffect(() => {
    const m = setInterval(() => {
      const k = d.current(), y = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((v) => v.visible === y.visible && v.text === y.text && v.percent === y.percent && (y.announce === "" || v.announce === y.announce) && (y.visible || v.announce === "") ? v : { ...y, announce: y.visible ? y.announce || v.announce : "" });
    }, ag);
    return () => clearInterval(m);
  }, []);
  const h = i === "ladataan" || i === "puretaan";
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    h && !(u.visible && u.percent !== null) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: i === "ladataan" ? "Ladataan kappaleen raitoja…" : "Valmistellaan raitoja soittoa varten…" }),
    u.visible && /* @__PURE__ */ a.jsxs("div", { className: "song-load", children: [
      /* @__PURE__ */ a.jsx("span", { id: "song-load-label", children: u.text }),
      u.percent !== null && /* @__PURE__ */ a.jsx("progress", { max: 100, value: u.percent, "aria-labelledby": "song-load-label" })
    ] }),
    /* @__PURE__ */ a.jsx("span", { className: "sr-only", role: "status", children: u.announce })
  ] });
}
const lg = A.memo(og, (r, i) => r.state === i.state), Fu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), ug = Fu.get("soitin") === "vanha", cn = !ug, sm = cn && typeof navigator < "u" && navigator.webdriver === !0, cg = sm && Fu.get("naytetaajuus") === "44100" ? 44100 : 48e3, dg = cn && Fu.get("lataus") !== "koko";
function fg() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const hg = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let am = null;
function mg() {
  return my(new URLSearchParams(location.search).get("kappale")) ?? am ?? hy;
}
function pg(r) {
  am = r;
  const i = new URL(location.href);
  Zh(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", py(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const vg = {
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
}, ah = 1e-3;
function oh(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function lh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function kg({ onBack: r }) {
  const i = A.useRef(null), o = A.useRef(null), u = A.useRef(null), c = A.useRef(0), d = A.useRef(new Ih()), h = A.useRef(null), m = A.useRef(null), k = A.useRef(0), y = A.useRef(new Zy()), v = A.useRef(!1), g = A.useRef(!1), x = A.useRef(!1), [w, b] = A.useState(""), [N, E] = A.useState(!1), [M, $] = A.useState("tyhja"), [V, B] = A.useState(!1), [z, Z] = A.useState(mg), I = vg[z], [P, K] = A.useState(!1), [G, me] = A.useState(!0), [Te, X] = A.useState(!0), [re, U] = A.useState(!1), [de, ce] = A.useState(!1), [Q, le] = A.useState(!1), [J, T] = A.useState(tk), [S] = A.useState(() => pk()), ee = A.useRef(null), [ke, _e] = A.useState(""), [H, ie] = A.useState(0), [Me, De] = A.useState(0), [ne, ae] = A.useState("");
  function oe(F = !1, fe, se) {
    const ue = i.current;
    if (ue)
      for (const he of [o.current, u.current])
        he && (!fe || he === fe) && d.current.align(ue, he, F, void 0, se);
  }
  function we() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, G],
      ["vocals", u.current, Te]
    ];
  }
  function Ae(F = J, fe) {
    if (cn) {
      const se = m.current?.player;
      if (se) for (const [ue, , he] of we()) se.setLevel(ue, Gl(ue, F, fe?.[ue] ?? he));
      return;
    }
    for (const [se, ue, he] of we()) {
      if (!ue) continue;
      const xe = Gl(se, F, fe?.[se] ?? he);
      if (S === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, xe);
      else
        try {
          ue.volume = Gl(se, F);
        } catch {
        }
    }
  }
  function ye(F) {
    T(F), nk(F), Ae(F);
  }
  function ge() {
    if (cn) {
      const F = m.current?.player;
      F?.playing && ie(F.pause());
    }
    c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), K(!1);
  }
  function Se(F) {
    if (F !== z) {
      cn && (k.current++, m.current?.player.release()), h.current = null, ge();
      for (const fe of [i.current, o.current, u.current])
        if (fe)
          try {
            fe.currentTime = 0;
          } catch {
          }
      ie(0), De(0), ae(""), E(!1), b(""), Z(F), pg(F);
    }
  }
  function $e(F) {
    if (cn) {
      const ue = m.current?.player, he = Math.max(0, Math.min(F, Me > 0 ? Me : F));
      ie(he), ue?.state === "valmis" ? (h.current = null, ue.seek(he)) : h.current = he;
      return;
    }
    const fe = i.current;
    if (!fe || !Number.isFinite(F)) return;
    const se = Math.max(0, Math.min(F, Number.isFinite(fe.duration) ? fe.duration : F));
    h.current = se, ie(se), oh(fe, se);
  }
  function Pe(F) {
    const fe = h.current;
    if (fe === null || F !== i.current || F.seeking) return;
    const se = Number.isFinite(F.duration) ? Math.min(fe, F.duration) : fe;
    if (se !== fe && (h.current = se, ie(se)), Math.abs(F.currentTime - se) < ah) return;
    const ue = F.seekable;
    for (let he = 0; he < ue.length; he++)
      if (ue.start(he) <= se && se <= ue.end(he)) {
        oh(F, se);
        return;
      }
  }
  function Be(F) {
    if (F !== i.current) return;
    const fe = h.current;
    if (fe === null)
      ie(F.currentTime);
    else if (F.readyState >= 1 && !F.seeking && Math.abs(F.currentTime - fe) < ah) {
      h.current = null, oe(!0);
      return;
    }
    F.paused || oe();
  }
  function We() {
    if (m.current) return m.current;
    try {
      const F = Py({ sampleRate: cg }), fe = new su(F, { progressive: dg });
      return fe.onStateChange = $, fe.onWaitingChange = B, fe.onError = (se) => {
        const ue = fe.position();
        h.current = ue, K(!1), ie(ue), ae(`Toisto keskeytyi (${se}). Paina Soita uudelleen.`);
      }, fe.onEnded = () => {
        K(!1), ie(fe.duration);
      }, F.onstatechange = () => {
        F.state === "interrupted" && (x.current = !0), F.state !== "running" && fe.playing && (ie(fe.pause()), K(!1));
      }, y.current.reset(), v.current = !1, m.current = { context: F, player: fe }, x.current = !1, Ae(), fe.setLoop(re), sm && (window.__kappaleD1 = { context: F, player: fe }), m.current;
    } catch (F) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (F instanceof Error ? F.message : "")), E(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const F = m.current;
    m.current = null, F && (F.context.onstatechange = null, F.player.dispose(), F.context.close().catch(() => {
    })), y.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Je(F, fe) {
    g.current = !0, b("Palautetaan ääntä…");
    try {
      const se = await eg(F), ue = se.ok && await tg(() => F.currentTime);
      if (fe !== k.current) return !1;
      if (y.current.reset(), ue)
        return v.current = !1, !0;
      if (se.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const he = h.current ?? m.current?.player.position() ?? 0;
      return Fe(), h.current = he, ie(he), $("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, b("");
    }
  }
  function st() {
    const F = m.current?.player, fe = h.current ?? (F?.state === "valmis" ? F.position() : H);
    Fe(), h.current = fe > 0 ? fe : null, ie(fe), $("tyhja");
  }
  async function Ot() {
    if (g.current) return;
    b("");
    const F = m.current?.player;
    if (F && (F.state === "ladataan" || F.state === "puretaan")) {
      k.current++, F.cancel();
      return;
    }
    x.current && m.current && !P && st();
    const fe = We();
    if (!fe) return;
    const { context: se, player: ue } = fe;
    if (P) {
      ie(ue.pause()), K(!1);
      return;
    }
    const he = se.state === "running" ? Promise.resolve() : qy(se);
    ae(""), E(!1);
    const xe = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: I.backing, guitar: I.guitar, vocals: I.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof su ? ue.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
        ae(Et ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ue.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), E(Et);
        return;
      }
      if (tt !== "valmis") return;
      De(ue.duration);
    }
    if (await he, xe !== k.current) return;
    if (x.current) {
      b("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (se.state !== "running") {
      ae(`Ääni ei käynnistynyt (Web Audio: ${se.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || y.current.status() === "stalled") {
      if (!await Je(se, xe) || xe !== k.current) return;
      if (x.current) {
        b("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    h.current !== null && (ue.seek(h.current), h.current = null);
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
    const F = i.current, fe = o.current, se = u.current;
    if (!F || !fe || !se) return;
    if (P) {
      ge();
      return;
    }
    ae("");
    const ue = h.current ?? F.currentTime;
    if (Number.isFinite(F.duration) && ue >= F.duration - 0.05 && $e(0), Pe(F), S === "webaudio") {
      const Oe = ee.current ??= new yk(), tt = Oe.unlock() && [F, fe, se].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), fe.muted = !G, se.muted = !Te, oe(!0, void 0, rk);
    const he = ++c.current;
    G || fe.pause(), Te || se.pause();
    const xe = [F, ...G ? [fe] : [], ...Te ? [se] : []];
    if (!$h(xe)) {
      ak(xe);
      const Oe = await ok(xe, sk, () => he !== c.current);
      if (Oe === "ohitettu" || he !== c.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (d.current.hold(performance.now() + _f), await Promise.all(xe.map((Oe) => Oe.play())), he !== c.current) return;
      if (d.current.hold(performance.now() + _f), oe(), K(!0), S === "webaudio" && ee.current?.routed(F)) {
        const Oe = ee.current;
        setTimeout(() => {
          he === c.current && Oe.state !== "running" && ae(`Ääni ei käynnistynyt (Web Audio: ${Oe.state}). Pysäytä ja soita uudelleen.${Oe.lastError ? " " + Oe.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (he !== c.current) return;
      ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
    }
  }
  function Ve(F, fe, se) {
    if (!F) return;
    if (F.muted = !fe, !fe) {
      F.pause();
      return;
    }
    !i.current || !P || (oe(!0, F), F.play().catch(() => ae(se + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function nt(F) {
    me(F), Ae(J, { guitar: F }), Ve(o.current, F, "Kitararaita");
  }
  function _t(F) {
    X(F), Ae(J, { vocals: F }), Ve(u.current, F, "Lauluraita");
  }
  return A.useEffect(() => {
    const F = () => {
      document.hidden && ge();
    };
    return document.addEventListener("visibilitychange", F), () => {
      document.removeEventListener("visibilitychange", F), c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), ee.current?.close(), Fe();
    };
  }, []), A.useEffect(() => {
    if (!cn) return;
    const F = y.current, fe = () => {
      F.reset(), document.hidden && m.current && (x.current = !0);
    };
    document.addEventListener("visibilitychange", fe);
    const se = hg(), ue = () => {
      se?.state === "interrupted" && m.current && (x.current = !0);
    };
    se?.addEventListener?.("statechange", ue);
    const he = setInterval(() => {
      const xe = m.current;
      if (!xe || document.hidden || xe.context.state !== "running" || g.current) {
        F.reset();
        return;
      }
      F.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || F.status(Yy) !== "stalled") && (v.current = !0, ie(xe.player.pause()), K(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(he), document.removeEventListener("visibilitychange", fe), se?.removeEventListener?.("statechange", ue);
    };
  }, []), A.useEffect(() => {
    Ae();
  }, [z]), A.useEffect(() => {
    m.current?.player.setLoop(re);
  }, [re]), A.useEffect(() => {
    if (!cn || !P) return;
    let F = 0, fe = "", se = 0;
    const ue = () => {
      const he = m.current?.player;
      if (he?.playing) {
        const xe = he.audiblePosition(), Oe = Iu(xe, z), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== fe || vt - se > 250) && (fe = tt, se = vt, ie(xe));
      }
      F = requestAnimationFrame(ue);
    };
    return F = requestAnimationFrame(ue), () => cancelAnimationFrame(F);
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
          onChange: (F) => Se(F.target.value),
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
          I.label,
          " · ",
          I.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          at();
        }, children: P ? "■ Tauko" : M === "ladataan" || M === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: Me > 0 ? Me : 1,
            step: 0.1,
            value: Math.min(H, Me > 0 ? Me : 1),
            disabled: Me <= 0,
            onChange: (F) => $e(Number(F.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          lh(H),
          " / ",
          lh(Me)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: G,
              onChange: (F) => nt(F.target.checked)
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
              onChange: (F) => _t(F.target.checked)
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
              onChange: (F) => U(F.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": S, children: [
          /* @__PURE__ */ a.jsxs("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "20", height: "20", children: [
            /* @__PURE__ */ a.jsx("path", { d: "M4 9h4l5-4v14l-5-4H4z", fill: "currentColor" }),
            J > 0 && /* @__PURE__ */ a.jsx("path", { d: "M16 9.5a3.5 3.5 0 0 1 0 5", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" }),
            J > 50 && /* @__PURE__ */ a.jsx("path", { d: "M18.5 7a7 7 0 0 1 0 10", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round" })
          ] }),
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 100,
              step: 1,
              value: J,
              "aria-label": "Äänenvoimakkuus",
              "aria-valuetext": J + " %",
              onChange: (F) => ye(Number(F.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            J,
            " %"
          ] })
        ] })
      ] }),
      ke && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: ke }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: I.download, download: I.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          I.label,
          ", koko kappale · ",
          I.downloadSize
        ] })
      ] }),
      ne && /* @__PURE__ */ a.jsxs("p", { className: "backing-error", role: "alert", children: [
        ne,
        N && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: fg(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      w && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: w }),
      cn && V && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(lg, { state: M, read: () => {
        const F = m.current?.player;
        return F instanceof su ? { status: F.downloadStatus, state: F.state } : null;
      } }),
      !cn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: I.backing,
            preload: "metadata",
            loop: re,
            onLoadedMetadata: (F) => {
              F.currentTarget === i.current && (De(F.currentTarget.duration), Pe(F.currentTarget));
            },
            onProgress: (F) => Pe(F.currentTarget),
            onCanPlay: (F) => Pe(F.currentTarget),
            onTimeUpdate: (F) => Be(F.currentTarget),
            onEnded: (F) => {
              F.currentTarget !== i.current || F.currentTarget.loop || (h.current = null, o.current?.pause(), u.current?.pause(), K(!1), ie(F.currentTarget.duration));
            },
            onPause: (F) => {
              F.currentTarget === i.current && K(!1);
            },
            onError: () => ae(I.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          z + "-backing"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: o,
            src: I.guitar,
            preload: "metadata",
            muted: !G,
            loop: re,
            onLoadedMetadata: () => {
              i.current?.paused && oe(!0);
            },
            onError: () => ae(I.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          z + "-guitar"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: u,
            src: I.vocals,
            preload: "metadata",
            muted: !Te,
            loop: re,
            onLoadedMetadata: () => {
              i.current?.paused && oe(!0);
            },
            onError: () => ae(I.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          z + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: de, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (F) => {
        F.preventDefault(), ce((fe) => !fe);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(Ny, { version: z, position: H, loop: re, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (F) => {
        F.preventDefault(), le((fe) => !fe);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(My, { open: Q })
    ] })
  ] });
}
const Nu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Wa = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), om = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, Cu = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function yg(r, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${Cu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function lm({ frame: r, threshold: i }) {
  const o = r?.rms ?? 0, u = jr(o), c = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${Wa(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${Of(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${Of(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function gg({ mic: r, frame: i, heard: o, s: u, now: c }) {
  const d = Uh(r.phase, i), h = o && c - o.at < 1500 ? o : null, m = d === "pitch" || d === "untuned" || h ? h ? `Kuulen: ${ze(h.midi, u.flats, !0)} · ${om(h.cents)} senttiä${h.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : d === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : d === "silent" ? "Kuuntelen… soita sävel" : Nu[d];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${d}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(lm, { frame: i, threshold: u.minRms })
  ] });
}
function xg({ mic: r, frame: i, heard: o, accepted: u, now: c, s: d, change: h, devices: m, locked: k, calibrating: y, calibration: v, onTest: g, onStop: x, onCalibrate: w }) {
  const b = A.useId(), N = Uh(r.phase, i), E = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", M = r.phase === "on", $ = o && c - o.at < 1500 ? o : null, V = $ && (N === "pitch" || N === "untuned"), B = M && (i?.peak ?? 0) >= 0.98, z = r.phase === "error" ? [] : yg(N, d, r.info, B), Z = !d.device || m.some((P) => P.deviceId === d.device), I = (P, K) => h({ ...d, [P]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: d.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${N}`, "data-testid": "mic-state", "data-reading": N, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : Nu[N],
      N === "pitch" && $ ? ` ${ze($.midi, d.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${Cu(r.info)}.` : r.phase === "error" ? r.error : Nu[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    M && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          Cu(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(lm, { frame: i, threshold: d.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Wa(Math.max(-60, jr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: $ ? ze($.midi, d.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: $ ? `${Wa($.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: $ ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          om($.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${$.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, $.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: $ ? `${Math.round($.clarity * 100)} %` : i?.clarity !== void 0 && N === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(d.clarity * 100)} %` : "–" })
      ] })
    ] }),
    M && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, d.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && M && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: z.map((P) => /* @__PURE__ */ a.jsx("li", { children: P }, P)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      E ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: x, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: d.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      E && M && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: y, onClick: w, children: y ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${b}-device`, value: d.device, onChange: (P) => I("device", P.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !Z && /* @__PURE__ */ a.jsx("option", { value: d.device, children: "Aiemmin valittu laite" }),
              m.map((P, K) => /* @__PURE__ */ a.jsx("option", { value: P.deviceId, children: P.label || `Äänitulo ${K + 1}` }, P.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              Wa(jr(d.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: d.minRms, onChange: (P) => I("minRms", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(d.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: d.clarity, onChange: (P) => I("clarity", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-stability`, children: [
              "Vakaa sävel vähintään · ",
              d.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-stability`, type: "range", min: "120", max: "800", step: "20", value: d.stability, onChange: (P) => I("stability", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-cents`, children: [
              "Vireen toleranssi · ±",
              d.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-cents`, type: "range", min: "10", max: "45", step: "1", value: d.cents, onChange: (P) => I("cents", Number(P.target.value)) })
          ] })
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          m.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
function jg(r, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = r, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function wg({ notice: r, label: i, file: o, actions: u, disabled: c = !1, changed: d }) {
  const { kept: h, ambiguous: m, unknown: k } = r, y = h.filter((b) => b.reason !== "tuntematon").length;
  if (!h.length && !m && !k) return null;
  const v = async () => jg(o, await u.exportEvidence()), g = Sv(r), x = async () => {
    const N = [y === 1 ? "tallessa oleva eriävä kopio" : y > 1 ? `${y} tallessa olevaa eriävää kopiota` : "", m ? `epäselvän tallennuksen merkintä (revisio ${m.revision})` : ""].filter(Boolean).join(" ja ");
    window.confirm(`${i}: poistetaanko ${N}? Poisto koskee vain tässä ilmoituksessa näkyviä kopioita. Lataa ne ensin, jos haluat säilyttää ne. Tätä ei voi perua.`) && (await u.forget(g), d?.());
  }, w = async () => {
    const b = k?.where === "peili" ? "yhteensopivuuskopion" : "tallenteen";
    window.confirm(`Korvataanko tuntemattoman version sisältävä ${b} (${i})? Alkuperäinen jää ladattavaksi eriävien kopioiden joukkoon. Lataa se ensin talteen.`) && (await u.replace?.(), d?.());
  };
  return /* @__PURE__ */ a.jsxs("div", { className: "storage-evidence", role: "status", "data-testid": "storage-evidence", children: [
    k && /* @__PURE__ */ a.jsxs("p", { children: [
      k.where === "peili" ? `${i}: selaimen yhteensopivuuskopiossa on tuntematon tallennusversio. Sitä ei korvattu, ja tallennus jatkuu selaintietokantaan.` : `${i}: selaimessa on tuntematon tallennusversio. Sitä ei korvata tavallisella tallennuksella eikä nollauksella.`,
      " Lataa se talteen ennen mahdollista korvaamista."
    ] }),
    y > 0 && /* @__PURE__ */ a.jsxs("p", { children: [
      i,
      ": selaimessa oli tallennuksesta eriävä kopio, esimerkiksi vanhemman sivuversion kirjoittama. Sitä ei yhdistetty tietoihisi. Eriävä kopio on tallessa ja ladattavissa (",
      y,
      " kpl, enintään 3 uusinta säilyy)."
    ] }),
    m && /* @__PURE__ */ a.jsxs("p", { children: [
      i,
      ": aiemman sivuversion keskeneräinen tallennus (revisio ",
      m.revision,
      ") jäi epäselväksi. Sen sisältöä ei löytynyt selaimesta. Näkyvät tiedot säilytettiin, ja tallennus jatkuu."
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
        v();
      }, children: "Lataa eriävät kopiot" }),
      k && u.replace && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: c, onClick: () => {
        w();
      }, children: k.where === "peili" ? "Korvaa yhteensopivuuskopio" : "Korvaa tuntematon tallenne" }),
      (y > 0 || m) && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: c, onClick: () => {
        x();
      }, children: "Poista eriävät kopiot" })
    ] })
  ] });
}
const Sg = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Oi[r.mode === "caged" ? "maj" : r.chord].tones, uh = (r, i) => Sg(r).find(([o]) => o === i)?.[1], um = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Eg = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function Ng(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Cg(r, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${ms(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : um(r) ? `Oikein! ${i.degree}. aste on ${ms(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${ze(i.reference, r.flats, !0)} → ${i.name} on ${ps[i.interval]} ${Eg(i)}.` : r.mode === "notes" ? o === "board" && c ? `Oikein! ${ze(c.midi, r.flats)} on ${fh[c.string]}: ${$i(c.fret)}.` : `Oikein! Soitit sävelen ${ze(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Tg(r, i, o, u, c) {
  if (o === "note") return `Ei ${ze(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${uh(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const d = Ye(c.midi) === Ye(i.midi);
  if (r.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${tn[c.string]}-kieli. Etsi sävel ${Mu[i.position.string]}.` : d ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(c.midi, r.flats)}. Etsi ${i.name}.`;
  if (um(r)) {
    const h = Ye(c.midi - r.root), m = uh(r, h), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? d && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : d ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${ms(r.root, h, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(c.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return d ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function bg(r, i, o) {
  const u = ze(o, r.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function cm(r, i = !1) {
  const o = r.split(":"), u = (h) => Number(o[h]), c = (...h) => h.every((m) => Number.isInteger(u(m))), d = (h, m) => tn[h] ? `${tn[h]}-kieli, ${$i(m)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? d(u(1), u(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : c(1, 2) && d(u(1), u(2)) ? `Kuule ja toista: ${d(u(1), u(2))}` : null;
    case "interval":
      return c(1) && ps[u(1)] ? `${ps[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const h = o[2];
      if (!c(1, 3) || !Oi[h]) return null;
      const m = Oi[h].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${hh(u(1), h)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const h = Ke.SCALES[o[2]];
      if (!c(1) || !h) return null;
      const m = `${fi(u(1))}-${h.name}`;
      if (o.length === 5 && c(3)) {
        const k = Ke.scaleNotes(h).find(([y]) => y === u(3))?.[1];
        return k ? `${m}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && d(u(3), u(4)) ? `${m}: ${d(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const h = `${fi(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && c(3)) {
        const m = Oi.maj.tones.find(([k]) => k === u(3))?.[1];
        return m ? `${h}: ${m}. aste` : null;
      }
      return c(3, 4) && d(u(3), u(4)) ? `${h}: ${d(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function ch(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, c, d, ...h] = i.split(":");
    return !h.length || !["solo", "guided"].includes(d) ? [] : [{ key: i, input: u, check: c, guided: d === "guided", item: h.join(":"), mode: h[0], stat: o }];
  });
}
const Tu = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Mg = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function _g(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${vr(r.mode)}${r.hints ? ` · ${eo[r.hints].title}` : ""} · ${i} · keskimäärin ${Tu(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function dm(r, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = r, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function fm({ store: r, warning: i = !1 }) {
  const o = r.unconfirmedResults;
  return o.length ? /* @__PURE__ */ a.jsxs("div", { children: [
    i && /* @__PURE__ */ a.jsx("p", { role: "status", children: r.warning }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => dm(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function Ag({ store: r, s: i, locked: o, changed: u }) {
  const [c, d] = A.useState(""), h = A.useRef(null), { recent: m, sessions: k, stats: y } = r.data, v = Fi(i), g = wh(i), x = [...new Set(m.map((M) => M.mode))].map((M) => {
    const $ = m.filter((V) => V.mode === M);
    return { mode: M, ...hu($), last: Math.max(...$.map((V) => V.at)) };
  }).sort((M, $) => $.last - M.last), w = ch(y).filter((M) => !M.guided && M.mode === i.mode && M.input === v && M.check === g && M.stat.attempts >= 3).map((M) => ({ ...M, score: Pu(M.stat), text: cm(M.item, i.flats) })).filter((M) => M.text && M.score < 0.8).sort((M, $) => M.score - $.score).slice(0, 5), b = ch(y).reduce((M, $) => M + $.stat.attempts, 0);
  async function N(M) {
    if (M)
      try {
        const $ = await M.text();
        if (b && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore($), d(r.warning ? "" : "Varmuuskopio palautettu."), u();
      } catch {
        d("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        h.current && (h.current.value = "");
      }
  }
  async function E() {
    const M = r.evidence.kept.some(($) => $.reason !== "tuntematon") || r.evidence.ambiguous ? " Myös tallessa olevat eriävät kopiot poistetaan." : "";
    window.confirm(`Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät.${M} Tätä ei voi perua.`) && (await r.clearProgress(), d(r.warning ? "" : "Harjoitustulokset poistettu."), u());
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "progress-panel", "aria-labelledby": "progress-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "progress-title", children: "Edistymisesi" }),
    b === 0 ? /* @__PURE__ */ a.jsx("p", { children: "Kun vastaat ensimmäiseen kysymykseen, näet tässä, mitä osaat jo ja mitä kannattaa kerrata. Tulokset tallentuvat vain tähän selaimeen." }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        b,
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
        /* @__PURE__ */ a.jsx("tbody", { children: x.map((M) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: vr(M.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: M.count }),
          /* @__PURE__ */ a.jsx("td", { children: M.solo ? `${M.soloFirst}/${M.solo} · ${Math.round(M.soloFirst / M.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: M.guided }),
          /* @__PURE__ */ a.jsx("td", { children: Tu(M.ms / M.count) })
        ] }, M.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    w.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        vr(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: w.map((M) => /* @__PURE__ */ a.jsxs("li", { children: [
        M.text,
        " · viime aikoina ",
        Math.round(ks(M.stat) * 100),
        " % heti oikein · ",
        Tu(ys(M.stat))
      ] }, M.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: b ? `Harjoituksessa ${vr(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Mg[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(Dv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: y, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((M) => /* @__PURE__ */ a.jsx("li", { children: _g(M) }, M.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: r.loading, onClick: () => dm("musiikin-kartta-harjoittelu.json", r.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => h.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: h, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (M) => {
          N(M.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !b, onClick: E, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ a.jsx("p", { role: "status", children: c })
    ] }),
    /* @__PURE__ */ a.jsx(
      wg,
      {
        notice: r.evidence,
        label: "Kitaraharjoittelija",
        file: "musiikin-kartta-eriavat-kopiot.json",
        disabled: o,
        changed: u,
        actions: {
          exportEvidence: () => r.evidenceExport(),
          forget: (M) => r.forgetEvidence(M),
          replace: r.evidence.unknown?.where === "peili" ? () => r.replaceUnknownMirror() : async () => {
            await r.replaceUnknownStored();
          }
        }
      }
    ),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning }),
    r.warning && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => {
      r.retryStorage();
    }, children: "Tarkista selaintallennus uudelleen" }),
    /* @__PURE__ */ a.jsx(fm, { store: r })
  ] });
}
function Pg() {
  try {
    return new wf(localStorage, navigator.locks);
  } catch {
    return new wf();
  }
}
const dh = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Lg = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Rg = [0, 2, 4, 5, 7, 9, 11];
function Og(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function $g() {
  const [r] = A.useState(Pg), [i, o] = A.useState(() => gf(location.search, r.data.settings)), [, u] = A.useReducer((R) => R + 1, 0);
  A.useEffect(() => {
    let R = !0;
    const pe = r.subscribe(u);
    return r.ready.then(() => {
      R && o(gf(location.search, r.data.settings));
    }), () => {
      R = !1, pe();
    };
  }, [r]);
  const c = A.useRef(null), d = A.useRef(new Kk()), h = A.useRef(new Ss()), m = A.useRef(0), k = A.useRef(), y = A.useRef(), v = A.useRef(null), g = A.useRef(0), x = A.useRef(null), w = A.useRef(i);
  w.current = i;
  const [b, N] = A.useState({ phase: "off", purpose: "none" }), E = A.useRef(b), M = (R) => {
    E.current = R, N(R);
  }, [$, V] = A.useState(null), [B, z] = A.useState(null), [Z, I] = A.useState(null), [P, K] = A.useState(0), [G, me] = A.useState([]), [Te, X] = A.useState(!1), [re, U] = A.useState(!1), [de, ce] = A.useState(""), [Q, le] = A.useState("info"), [J, T] = A.useState(""), [S, ee] = A.useState(0), [ke, _e] = A.useState([]), [H, ie] = A.useState([]), [Me, De] = A.useState(null), [ne, ae] = A.useState(!1), [oe, we] = A.useState(""), [Ae, ye] = A.useState(""), [ge, Se] = A.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : Zh(R.get("kappale")) ? "songs" : Jv(R.get("polku"));
  }), [$e, Pe] = A.useState(() => {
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
    Se(null), Pe(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Je = () => {
    Tk().then(me).catch(() => {
    });
  };
  function st() {
    clearTimeout(y.current), v.current = null, ae(!1);
  }
  function Ot() {
    V(null), z(null), I(null);
  }
  function at() {
    d.current.stop(), st(), M({ phase: "off", purpose: "none" }), Ot();
  }
  async function Ve(R) {
    if (d.current.active && E.current.phase === "on")
      return st(), M({ ...E.current, purpose: R }), d.current.rearm(), !0;
    M({ phase: "requesting", purpose: R }), Ot();
    try {
      const pe = await d.current.start(w.current.device, {
        ...dh(w.current),
        onFrame: (Ze) => fe.current.frame(Ze),
        onStableNote: (Ze) => fe.current.stable(Ze)
      }, () => fe.current.lost());
      return pe ? (M({ phase: "on", purpose: R, info: pe }), Je(), !0) : !1;
    } catch (pe) {
      return M({ phase: "error", purpose: "none", error: Vk(pe) }), !1;
    }
  }
  function nt(R) {
    v.current?.push(R.rms);
    const pe = performance.now();
    pe - g.current < 66 || (g.current = pe, V(R), K(pe), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: pe }));
  }
  function _t(R) {
    E.current.purpose === "test" ? I(R) : E.current.purpose === "round" && Bt(R.midi, "mic", void 0, R.heldMs);
  }
  function F() {
    const R = E.current.purpose === "round";
    st(), Ot(), M({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const pe = c.current;
    R && pe && ["active", "feedback", "paused"].includes(pe.phase) && (Oe(), U(!1), pe.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const fe = A.useRef({ frame: nt, stable: _t, lost: F });
  fe.current = { frame: nt, stable: _t, lost: F };
  function se(R) {
    const pe = vs(R), Ze = pe.device !== w.current.device;
    r.settings(pe, w.current), w.current = pe, o(pe), T(""), d.current.active && (Ze && E.current.purpose === "test" ? (at(), Ve("test")) : d.current.setOptions(dh(pe)));
  }
  function ue(R) {
    ye(""), c.current = null, Pe(!1), Se(R);
  }
  function he() {
    we(""), Ve("test");
  }
  function xe() {
    E.current.phase !== "on" || E.current.purpose !== "test" || (st(), v.current = [], ae(!0), we("Mitataan taustakohinaa kolme sekuntia. Älä soita."), y.current = setTimeout(() => {
      const R = v.current ?? [];
      if (st(), R.length < 10) {
        we("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: pe, noise: Ze, loud: jt } = Uk(R);
      se({ ...w.current, minRms: pe }), we(`Taustakohina on ${Math.round(jr(Ze))} dB ja äänikynnys nyt ${Math.round(jr(pe))} dB. ${jt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    m.current++, clearTimeout(k.current), h.current.stop();
  }
  function tt(R, pe) {
    const Ze = [...R.results], jt = Date.now();
    return (rt, Nt) => {
      const Un = Nt && new Set(Nt.map((Vi) => Vi.id)), gt = Ze.filter((Vi) => Vi.at > (rt ?? -1) && (!Un || Un.has(Vi.id)));
      if (!gt.length) return null;
      const gi = hu(gt);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: gi.count,
        first: gi.first,
        ms: gi.ms,
        solo: gi.solo,
        soloFirst: gi.soloFirst,
        hints: R.settings.hints,
        at: jt,
        complete: pe
      };
    };
  }
  async function vt(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    Oe();
    const pe = m.current;
    R.pause(), d.current.pause(), U(!0), le("info"), ce("Kuuntele…"), u();
    try {
      await h.current.play(R.question.sound);
    } catch {
      pe === m.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    pe !== m.current || c.current !== R || (R.resume(), d.current.resume(), U(!1), ce(""), u());
  }
  async function Et(R) {
    _e([]), ie([]), De(null), T(""), ee(R.hintLevel), d.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Tn() {
    const R = w.current, pe = du(R);
    if (pe) {
      T(pe);
      return;
    }
    Oe();
    const Ze = m.current;
    if (T(""), we(""), ye(""), Oa(R)) {
      X(!0);
      const rt = await Ve("round");
      if (Ze !== m.current) return;
      if (X(!1), !rt) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else E.current.phase !== "off" && at();
    const jt = new Yv(
      R,
      () => r.data.stats,
      (rt) => {
        r.record(rt, tt(jt, !1));
      }
    );
    try {
      jt.start();
    } catch (rt) {
      E.current.purpose === "round" && at(), T(rt instanceof Error ? rt.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = jt, requestAnimationFrame(() => x.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(jt);
  }
  function nn() {
    Oe(), X(!1), at();
  }
  function Bt(R, pe, Ze, jt = 0) {
    const rt = c.current, Nt = rt?.question;
    if (!rt || !Nt || rt.phase !== "active") return;
    const Un = rt.answer(R, pe, Ze, jt);
    if (Un !== "ignored") {
      if (Un === "candidate")
        De(R), le("bad"), ce(bg(rt.settings, Nt, R));
      else if (Un === "wrong")
        Ze ? _e((gt) => [...gt, Ze]) : ie((gt) => [...gt, R]), le("bad"), ce(Tg(rt.settings, Nt, pe, R, Ze));
      else if (De(null), le("good"), ce(Cg(rt.settings, Nt, pe, R, Ze)), rt.settings.advance) {
        const gt = m.current;
        k.current = setTimeout(() => {
          gt === m.current && bn();
        }, pe === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function bn() {
    const R = c.current;
    if (!(!R || R.phase !== "feedback")) {
      Oe();
      try {
        R.next();
      } catch (pe) {
        vi(!1), T(pe instanceof Error ? pe.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        vi(!0);
        return;
      }
      await Et(R);
    }
  }
  function vi(R = !1) {
    Oe(), U(!1), X(!1), (E.current.purpose === "round" || E.current.phase === "requesting") && at();
    const pe = c.current, Ze = m.current;
    pe?.stop(), De(null), ee(0), _e([]), ie([]), T("");
    const jt = () => {
      Ze === m.current && (ye(R ? "complete" : "stopped"), le("info"), ce(""), u());
    }, rt = pe && r.session(tt(pe, R));
    rt ? rt.then(jt) : jt();
  }
  function Er() {
    const R = c.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), U(!1), R.pause();
    const pe = E.current.purpose === "round";
    pe && at(), le("info"), ce(`Harjoitus on tauolla.${pe ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function Es() {
    const R = c.current;
    if (!R || R.phase !== "paused" || re) return;
    Oe();
    const pe = m.current;
    if (T(""), Oa(R.settings)) {
      X(!0);
      const Ze = await Ve("round");
      if (pe !== m.current) return;
      if (X(!1), !Ze) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), ce(""), u(), R.phase === "active" && (d.current.rearm(), R.question?.sound.length && await vt(R));
  }
  function Nr(R) {
    const pe = c.current;
    !pe || pe.phase !== "active" || (pe.useHint(R), ee(R), u());
  }
  const ki = A.useRef({ hidden: () => {
  }, restored: () => {
  } });
  ki.current = {
    hidden: () => {
      const R = c.current;
      R && ["active", "feedback"].includes(R.phase) || re ? Er() : E.current.phase !== "off" && E.current.phase !== "error" && (Oe(), X(!1), at());
    },
    restored: () => {
      X(!1), U(!1), M({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, A.useEffect(() => {
    Je();
    const R = () => Je();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const pe = () => {
      m.current++, clearTimeout(k.current), clearTimeout(y.current), d.current.stop(), h.current.stop(), zk(), c.current?.pause();
    }, Ze = () => {
      document.hidden && ki.current.hidden();
    }, jt = (rt) => {
      rt.persisted && ki.current.restored();
    };
    return document.addEventListener("visibilitychange", Ze), window.addEventListener("pagehide", pe), window.addEventListener("pageshow", jt), () => {
      pe(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Ze), window.removeEventListener("pagehide", pe), window.removeEventListener("pageshow", jt);
    };
  }, []);
  const Bi = A.useRef(null), yi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${re}`;
  A.useEffect(() => {
    const R = c.current, pe = x.current, Ze = document.activeElement;
    !R || !pe || !(Ze === document.body || pe.contains(Ze)) || (R.phase === "feedback" ? Bi.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !re && (Ze === document.body || Ze === Bi.current) && pe.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [yi]);
  const He = c.current, it = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = it ? He.settings : i, kt = it ? He.question : void 0, Ut = !!kt && !!He?.answered, fn = it && He.phase === "paused" && !re && !Ut, zn = it && He.phase === "active" && !re, Cr = it ? null : du(i), Tr = it || Te || r.loading, Ns = Di(lt), Mn = zv(lt), Vn = kt && !Ut ? S : 0, zi = kt ? Qv(lt, kt, Ut ? 2 : Vn) : { marks: [], text: "" }, Cs = [...new Map([...zi.marks, ...Ut ? [] : ke.map((R) => ({ ...R, label: ze(R.midi, lt.flats), kind: "wrong" }))].map((R) => [qe(R), R])).values()], Ts = it && Oa(lt), bs = !!kt && !fn && (kt.choices === "position" || Cs.length > 0), At = He ? hu(He.results) : null, Ms = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", _s = He && !it ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [io, ft] = Og(lt), Kn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "LÖYDÄ · KUUNTELE · SOITA" }),
    /* @__PURE__ */ a.jsx("h1", { children: "Kitaraharjoittelija" }),
    /* @__PURE__ */ a.jsx("p", { children: "Harjoittele yksi taito kerrallaan: opi otelauta, kuuntele ja soita." })
  ] }), gn = r.data.notice === "hints-default" && /* @__PURE__ */ a.jsxs("div", { className: "notice", role: "status", "data-testid": "hints-notice", children: [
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
  return !it && ge === null ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(Zv, { onSelect: ue })
  ] }) : !it && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(ay, { onBack: Fe })
  ] }) : !it && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    $e ? /* @__PURE__ */ a.jsx(oy, { onBack: We }) : /* @__PURE__ */ a.jsx(qv, { onBack: Fe, onNotes: Be })
  ] }) : !it && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(cy, { onBack: Fe })
  ] }) : !it && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx(kg, { onBack: Fe })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Kn,
    gn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: io, children: [
      "Lue tämän harjoituksen teoria: ",
      ft,
      " →"
    ] }) }),
    ge !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        it && vi(), Fe();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: ge === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: ge === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    it ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: vr(lt.mode) }),
      " · ",
      Cf(lt)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(Tf, { s: i, change: se, locked: Tr, problem: Cr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(Tf, { s: i, change: se, locked: Tr, problem: Cr })
    ] }),
    !it && (ge === "legacy" || Oa(i)) && /* @__PURE__ */ a.jsx(
      xg,
      {
        mic: b,
        frame: $,
        heard: B,
        accepted: Z,
        now: P,
        s: i,
        change: se,
        devices: G,
        locked: Te || r.loading,
        calibrating: ne,
        calibration: oe,
        onTest: he,
        onStop: at,
        onCalibrate: xe
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: x, onClickCapture: (R) => {
      R.detail > 1 && R.target.closest(".practice-board button, .answer-choices button") && R.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: vr(lt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: it ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${eo[lt.hints].title}${Ms}${He.phase === "paused" && !re ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
              /* @__PURE__ */ a.jsx("dd", { children: Lg(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          _s.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(_s.map((R) => cm(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: Cf(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: r.loading || !!Cr, onClick: () => {
          Tn();
        }, children: r.loading ? "Tarkistetaan selaintallennus…" : He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      it && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: fn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: fn ? "Kysymys palaa näkyviin, kun jatkat." : re ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Ng(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        Ts && /* @__PURE__ */ a.jsx(gg, { mic: b, frame: $, heard: B, s: lt, now: P }),
        kt.choices === "note" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (R, pe) => pe) : Rg).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !zn || H.includes(R), onClick: () => Bt(R, "note"), children: ze(R, lt.flats) }, R)) }),
        kt.choices === "degree" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : Oi[lt.chord].tones).map(([R, pe]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !zn || H.includes(R), onClick: () => Bt(R, "degree"), children: pe }, R)) }),
        bs && /* @__PURE__ */ a.jsx(
          mi,
          {
            area: Mn,
            marks: Cs,
            disabled: !zn || kt.choices !== "position" || lt.input === "mic",
            onAnswer: (R) => Bt(R.midi, "board", R),
            caption: Ns.fixed === "shape" ? `${lt.shape}-muodon alue` : Ns.fixed === "box" ? `Boksin ${lt.box} alue` : "Otelauta"
          }
        ),
        !Ut && !fn && Vn > 0 && zi.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: zi.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: de }),
        Me !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), ce("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Bi, onClick: () => {
            bn();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Ut && !re && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Vn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Nr(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Vn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => Nr(2), children: "Näytä vastaus" }),
            Vn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !zn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !re ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Te, onClick: () => {
            Es();
          }, children: Te ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: Er, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => vi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && lt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx(fm, { store: r, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: At?.count ? `Vastattu ${At.count} · itsenäisesti heti oikein ${At.soloFirst}/${At.solo}${At.guided ? ` · vihjeen kanssa ${At.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !it && J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J })
    ] }),
    !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Tv(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(Ag, { store: r, s: i, locked: Tr, changed: () => {
        const R = vs(r.data.settings);
        w.current = R, o(R), u();
      } }),
      /* @__PURE__ */ a.jsxs("details", { className: "privacy", children: [
        /* @__PURE__ */ a.jsx("summary", { children: "Miten tunnistus ja tallennus toimivat?" }),
        /* @__PURE__ */ a.jsx("p", { children: "Mikrofoni käynnistyy vain, kun painat Testaa mikrofoni tai aloitat harjoituksen, jossa vastaat soittamalla. Ääntä ei tallenneta eikä lähetetä palvelimelle. Mikrofoni on auki kierroksen ajan ja sulkeutuu tauolla, kierroksen lopussa, testin lopettamisessa, välilehden piilottamisessa ja sivulta poistuttaessa." }),
        /* @__PURE__ */ a.jsx("p", { children: "Mikrofoni tunnistaa sävelkorkeuden, ei kieltä, nauhaa tai kokonaista sointuotetta. Sävel hyväksytään vastaukseksi, kun sen voimakkuus, selkeys, vire ja vakaus ylittävät asetetut rajat. Uusi vastaus vaatii uuden näppäyksen tai kielten vaimentamisen. Tehtävästä eriävää havaintoa ei kirjata virheeksi ilman omaa vahvistustasi, koska se voi olla ylä-ääni tai toisen kielen resonanssi." }),
        /* @__PURE__ */ a.jsx("p", { children: "Tulokset ja asetukset tallennetaan tämän selaimen tietokantaan (IndexedDB) ja yhteensopivuuskopioksi LocalStorageen. Tietoihin voi kuulua valitun äänitulon selaintunniste. Sivustotietojen tyhjentäminen poistaa molemmat tallenteet. Oppaan lukumerkinnät säilyvät erillisinä. Mikrofoni tarvitsee HTTPS-yhteyden tai paikallisen localhost-osoitteen." }),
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
rv.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx($g, {}));
//# sourceMappingURL=app.js.map
