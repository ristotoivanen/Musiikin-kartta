function xp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var xl = { exports: {} }, Xr = {}, jl = { exports: {} }, Ue = {};
var Fd;
function jp() {
  if (Fd) return Ue;
  Fd = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), d = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), S = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), g = Symbol.iterator;
  function x(C) {
    return C === null || typeof C != "object" ? null : (C = g && C[g] || C["@@iterator"], typeof C == "function" ? C : null);
  }
  var T = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, w = {};
  function N(C, j, ee) {
    this.props = C, this.context = j, this.refs = w, this.updater = ee || T;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(C, j) {
    if (typeof C != "object" && typeof C != "function" && C != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, C, j, "setState");
  }, N.prototype.forceUpdate = function(C) {
    this.updater.enqueueForceUpdate(this, C, "forceUpdate");
  };
  function D() {
  }
  D.prototype = N.prototype;
  function A(C, j, ee) {
    this.props = C, this.context = j, this.refs = w, this.updater = ee || T;
  }
  var V = A.prototype = new D();
  V.constructor = A, b(V, N.prototype), V.isPureReactComponent = !0;
  var B = Array.isArray, z = Object.prototype.hasOwnProperty, Z = { current: null }, $ = { key: !0, ref: !0, __self: !0, __source: !0 };
  function P(C, j, ee) {
    var ve, be = {}, H = null, ie = null;
    if (j != null) for (ve in j.ref !== void 0 && (ie = j.ref), j.key !== void 0 && (H = "" + j.key), j) z.call(j, ve) && !$.hasOwnProperty(ve) && (be[ve] = j[ve]);
    var _e = arguments.length - 2;
    if (_e === 1) be.children = ee;
    else if (1 < _e) {
      for (var De = Array(_e), ne = 0; ne < _e; ne++) De[ne] = arguments[ne + 2];
      be.children = De;
    }
    if (C && C.defaultProps) for (ve in _e = C.defaultProps, _e) be[ve] === void 0 && (be[ve] = _e[ve]);
    return { $$typeof: r, type: C, key: H, ref: ie, props: be, _owner: Z.current };
  }
  function K(C, j) {
    return { $$typeof: r, type: C.type, key: j, ref: C.ref, props: C.props, _owner: C._owner };
  }
  function G(C) {
    return typeof C == "object" && C !== null && C.$$typeof === r;
  }
  function me(C) {
    var j = { "=": "=0", ":": "=2" };
    return "$" + C.replace(/[=:]/g, function(ee) {
      return j[ee];
    });
  }
  var Te = /\/+/g;
  function X(C, j) {
    return typeof C == "object" && C !== null && C.key != null ? me("" + C.key) : j.toString(36);
  }
  function re(C, j, ee, ve, be) {
    var H = typeof C;
    (H === "undefined" || H === "boolean") && (C = null);
    var ie = !1;
    if (C === null) ie = !0;
    else switch (H) {
      case "string":
      case "number":
        ie = !0;
        break;
      case "object":
        switch (C.$$typeof) {
          case r:
          case i:
            ie = !0;
        }
    }
    if (ie) return ie = C, be = be(ie), C = ve === "" ? "." + X(ie, 0) : ve, B(be) ? (ee = "", C != null && (ee = C.replace(Te, "$&/") + "/"), re(be, j, ee, "", function(ne) {
      return ne;
    })) : be != null && (G(be) && (be = K(be, ee + (!be.key || ie && ie.key === be.key ? "" : ("" + be.key).replace(Te, "$&/") + "/") + C)), j.push(be)), 1;
    if (ie = 0, ve = ve === "" ? "." : ve + ":", B(C)) for (var _e = 0; _e < C.length; _e++) {
      H = C[_e];
      var De = ve + X(H, _e);
      ie += re(H, j, ee, De, be);
    }
    else if (De = x(C), typeof De == "function") for (C = De.call(C), _e = 0; !(H = C.next()).done; ) H = H.value, De = ve + X(H, _e++), ie += re(H, j, ee, De, be);
    else if (H === "object") throw j = String(C), Error("Objects are not valid as a React child (found: " + (j === "[object Object]" ? "object with keys {" + Object.keys(C).join(", ") + "}" : j) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function U(C, j, ee) {
    if (C == null) return C;
    var ve = [], be = 0;
    return re(C, ve, "", "", function(H) {
      return j.call(ee, H, be++);
    }), ve;
  }
  function de(C) {
    if (C._status === -1) {
      var j = C._result;
      j = j(), j.then(function(ee) {
        (C._status === 0 || C._status === -1) && (C._status = 1, C._result = ee);
      }, function(ee) {
        (C._status === 0 || C._status === -1) && (C._status = 2, C._result = ee);
      }), C._status === -1 && (C._status = 0, C._result = j);
    }
    if (C._status === 1) return C._result.default;
    throw C._result;
  }
  var ce = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Q, ReactCurrentOwner: Z };
  function J() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: U, forEach: function(C, j, ee) {
    U(C, function() {
      j.apply(this, arguments);
    }, ee);
  }, count: function(C) {
    var j = 0;
    return U(C, function() {
      j++;
    }), j;
  }, toArray: function(C) {
    return U(C, function(j) {
      return j;
    }) || [];
  }, only: function(C) {
    if (!G(C)) throw Error("React.Children.only expected to receive a single React element child.");
    return C;
  } }, Ue.Component = N, Ue.Fragment = o, Ue.Profiler = d, Ue.PureComponent = A, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = J, Ue.cloneElement = function(C, j, ee) {
    if (C == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + C + ".");
    var ve = b({}, C.props), be = C.key, H = C.ref, ie = C._owner;
    if (j != null) {
      if (j.ref !== void 0 && (H = j.ref, ie = Z.current), j.key !== void 0 && (be = "" + j.key), C.type && C.type.defaultProps) var _e = C.type.defaultProps;
      for (De in j) z.call(j, De) && !$.hasOwnProperty(De) && (ve[De] = j[De] === void 0 && _e !== void 0 ? _e[De] : j[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) ve.children = ee;
    else if (1 < De) {
      _e = Array(De);
      for (var ne = 0; ne < De; ne++) _e[ne] = arguments[ne + 2];
      ve.children = _e;
    }
    return { $$typeof: r, type: C.type, key: be, ref: H, props: ve, _owner: ie };
  }, Ue.createContext = function(C) {
    return C = { $$typeof: f, _currentValue: C, _currentValue2: C, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, C.Provider = { $$typeof: h, _context: C }, C.Consumer = C;
  }, Ue.createElement = P, Ue.createFactory = function(C) {
    var j = P.bind(null, C);
    return j.type = C, j;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(C) {
    return { $$typeof: m, render: C };
  }, Ue.isValidElement = G, Ue.lazy = function(C) {
    return { $$typeof: v, _payload: { _status: -1, _result: C }, _init: de };
  }, Ue.memo = function(C, j) {
    return { $$typeof: S, type: C, compare: j === void 0 ? null : j };
  }, Ue.startTransition = function(C) {
    var j = Q.transition;
    Q.transition = {};
    try {
      C();
    } finally {
      Q.transition = j;
    }
  }, Ue.unstable_act = J, Ue.useCallback = function(C, j) {
    return ce.current.useCallback(C, j);
  }, Ue.useContext = function(C) {
    return ce.current.useContext(C);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(C) {
    return ce.current.useDeferredValue(C);
  }, Ue.useEffect = function(C, j) {
    return ce.current.useEffect(C, j);
  }, Ue.useId = function() {
    return ce.current.useId();
  }, Ue.useImperativeHandle = function(C, j, ee) {
    return ce.current.useImperativeHandle(C, j, ee);
  }, Ue.useInsertionEffect = function(C, j) {
    return ce.current.useInsertionEffect(C, j);
  }, Ue.useLayoutEffect = function(C, j) {
    return ce.current.useLayoutEffect(C, j);
  }, Ue.useMemo = function(C, j) {
    return ce.current.useMemo(C, j);
  }, Ue.useReducer = function(C, j, ee) {
    return ce.current.useReducer(C, j, ee);
  }, Ue.useRef = function(C) {
    return ce.current.useRef(C);
  }, Ue.useState = function(C) {
    return ce.current.useState(C);
  }, Ue.useSyncExternalStore = function(C, j, ee) {
    return ce.current.useSyncExternalStore(C, j, ee);
  }, Ue.useTransition = function() {
    return ce.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var Dd;
function au() {
  return Dd || (Dd = 1, jl.exports = jp()), jl.exports;
}
var Bd;
function Sp() {
  if (Bd) return Xr;
  Bd = 1;
  var r = au(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, d = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, k, S) {
    var v, g = {}, x = null, T = null;
    S !== void 0 && (x = "" + S), k.key !== void 0 && (x = "" + k.key), k.ref !== void 0 && (T = k.ref);
    for (v in k) u.call(k, v) && !h.hasOwnProperty(v) && (g[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) g[v] === void 0 && (g[v] = k[v]);
    return { $$typeof: i, type: m, key: x, ref: T, props: g, _owner: d.current };
  }
  return Xr.Fragment = o, Xr.jsx = f, Xr.jsxs = f, Xr;
}
var zd;
function wp() {
  return zd || (zd = 1, xl.exports = Sp()), xl.exports;
}
var a = wp(), _ = au(), xa = {}, Sl = { exports: {} }, Yt = {}, wl = { exports: {} }, El = {};
var Vd;
function Ep() {
  return Vd || (Vd = 1, (function(r) {
    function i(Q, le) {
      var J = Q.length;
      Q.push(le);
      e: for (; 0 < J; ) {
        var C = J - 1 >>> 1, j = Q[C];
        if (0 < d(j, le)) Q[C] = le, Q[J] = j, J = C;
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
        e: for (var C = 0, j = Q.length, ee = j >>> 1; C < ee; ) {
          var ve = 2 * (C + 1) - 1, be = Q[ve], H = ve + 1, ie = Q[H];
          if (0 > d(be, J)) H < j && 0 > d(ie, be) ? (Q[C] = ie, Q[H] = J, C = H) : (Q[C] = be, Q[ve] = J, C = ve);
          else if (H < j && 0 > d(ie, J)) Q[C] = ie, Q[H] = J, C = H;
          else break e;
        }
      }
      return le;
    }
    function d(Q, le) {
      var J = Q.sortIndex - le.sortIndex;
      return J !== 0 ? J : Q.id - le.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      r.unstable_now = function() {
        return h.now();
      };
    } else {
      var f = Date, m = f.now();
      r.unstable_now = function() {
        return f.now() - m;
      };
    }
    var k = [], S = [], v = 1, g = null, x = 3, T = !1, b = !1, w = !1, N = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function V(Q) {
      for (var le = o(S); le !== null; ) {
        if (le.callback === null) u(S);
        else if (le.startTime <= Q) u(S), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = o(S);
      }
    }
    function B(Q) {
      if (w = !1, V(Q), !b) if (o(k) !== null) b = !0, de(z);
      else {
        var le = o(S);
        le !== null && ce(B, le.startTime - Q);
      }
    }
    function z(Q, le) {
      b = !1, w && (w = !1, D(P), P = -1), T = !0;
      var J = x;
      try {
        for (V(le), g = o(k); g !== null && (!(g.expirationTime > le) || Q && !me()); ) {
          var C = g.callback;
          if (typeof C == "function") {
            g.callback = null, x = g.priorityLevel;
            var j = C(g.expirationTime <= le);
            le = r.unstable_now(), typeof j == "function" ? g.callback = j : g === o(k) && u(k), V(le);
          } else u(k);
          g = o(k);
        }
        if (g !== null) var ee = !0;
        else {
          var ve = o(S);
          ve !== null && ce(B, ve.startTime - le), ee = !1;
        }
        return ee;
      } finally {
        g = null, x = J, T = !1;
      }
    }
    var Z = !1, $ = null, P = -1, K = 5, G = -1;
    function me() {
      return !(r.unstable_now() - G < K);
    }
    function Te() {
      if ($ !== null) {
        var Q = r.unstable_now();
        G = Q;
        var le = !0;
        try {
          le = $(!0, Q);
        } finally {
          le ? X() : (Z = !1, $ = null);
        }
      } else Z = !1;
    }
    var X;
    if (typeof A == "function") X = function() {
      A(Te);
    };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), U = re.port2;
      re.port1.onmessage = Te, X = function() {
        U.postMessage(null);
      };
    } else X = function() {
      N(Te, 0);
    };
    function de(Q) {
      $ = Q, Z || (Z = !0, X());
    }
    function ce(Q, le) {
      P = N(function() {
        Q(r.unstable_now());
      }, le);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, r.unstable_continueExecution = function() {
      b || T || (b = !0, de(z));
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
      var C = r.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? C + J : C) : J = C, Q) {
        case 1:
          var j = -1;
          break;
        case 2:
          j = 250;
          break;
        case 5:
          j = 1073741823;
          break;
        case 4:
          j = 1e4;
          break;
        default:
          j = 5e3;
      }
      return j = J + j, Q = { id: v++, callback: le, priorityLevel: Q, startTime: J, expirationTime: j, sortIndex: -1 }, J > C ? (Q.sortIndex = J, i(S, Q), o(k) === null && Q === o(S) && (w ? (D(P), P = -1) : w = !0, ce(B, J - C))) : (Q.sortIndex = j, i(k, Q), b || T || (b = !0, de(z))), Q;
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
  })(El)), El;
}
var Kd;
function Np() {
  return Kd || (Kd = 1, wl.exports = Ep()), wl.exports;
}
var Ud;
function Cp() {
  if (Ud) return Yt;
  Ud = 1;
  var r = au(), i = Np();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), d = {};
  function h(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, S = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, g = {};
  function x(e) {
    return k.call(g, e) ? !0 : k.call(v, e) ? !1 : S.test(e) ? g[e] = !0 : (v[e] = !0, !1);
  }
  function T(e, t, n, s) {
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
    if (t === null || typeof t > "u" || T(e, t, n, s)) return !0;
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
  var D = /[\-:]([a-z])/g;
  function A(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      D,
      A
    );
    N[t] = new w(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(D, A);
    N[t] = new w(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(D, A);
    N[t] = new w(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    N[e] = new w(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), N.xlinkHref = new w("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    N[e] = new w(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function V(e, t, n, s) {
    var l = N.hasOwnProperty(t) ? N[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, s) && (n = null), s || l === null ? x(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var B = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, z = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), $ = /* @__PURE__ */ Symbol.for("react.fragment"), P = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), G = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), X = /* @__PURE__ */ Symbol.for("react.suspense"), re = /* @__PURE__ */ Symbol.for("react.suspense_list"), U = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Object.assign, C;
  function j(e) {
    if (C === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      C = t && t[1] || "";
    }
    return `
` + C + e;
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
                var E = `
` + l[p].replace(" at new ", " at ");
                return e.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", e.displayName)), E;
              }
            while (1 <= p && 0 <= y);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? j(e) : "";
  }
  function be(e) {
    switch (e.tag) {
      case 5:
        return j(e.type);
      case 16:
        return j("Lazy");
      case 13:
        return j("Suspense");
      case 19:
        return j("SuspenseList");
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
      case $:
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
  function _e(e) {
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
    return J({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function ye(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, s = t.checked != null ? t.checked : t.defaultChecked;
    n = _e(t.value != null ? t.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && V(e, "checked", t, !1);
  }
  function we(e, t) {
    ge(e, t);
    var n = _e(t.value), s = t.type;
    if (n != null) s === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (s === "submit" || s === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Pe(e, t.type, n) : t.hasOwnProperty("defaultValue") && Pe(e, t.type, _e(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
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
      for (n = "" + _e(n), t = null, l = 0; l < e.length; l++) {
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
  function Xe(e, t) {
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
    e._wrapperState = { initialValue: _e(n) };
  }
  function rt(e, t) {
    var n = _e(t.value), s = _e(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), s != null && (e.defaultValue = "" + s);
  }
  function Lt(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function st(e) {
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
    return e == null || e === "http://www.w3.org/1999/xhtml" ? st(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var nt, Tt = (function(e) {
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
  function St(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Cn = null, nn = null, Ft = null;
  function Tn(e) {
    if (e = $r(e)) {
      if (typeof Cn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Os(t), Cn(e.stateNode, e.type, t));
    }
  }
  function hi(e) {
    nn ? Ft ? Ft.push(e) : Ft = [e] : nn = e;
  }
  function fr() {
    if (nn) {
      var e = nn, t = Ft;
      if (Ft = nn = null, Tn(e), t) for (e = 0; e < t.length; e++) Tn(t[e]);
    }
  }
  function cs(e, t) {
    return e(t);
  }
  function mr() {
  }
  var fi = !1;
  function Pi(e, t, n) {
    if (fi) return e(t, n);
    fi = !0;
    try {
      return cs(e, t, n);
    } finally {
      fi = !1, (nn !== null || Ft !== null) && (mr(), fr());
    }
  }
  function mi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Os(n);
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
  function ot(e, t, n, s, l, c, p, y, E) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Kt = null, dn = !1, Dn = null, pr = { onError: function(e) {
    kt = !0, Kt = e;
  } };
  function vr(e, t, n, s, l, c, p, y, E) {
    kt = !1, Kt = null, ot.apply(pr, arguments);
  }
  function ds(e, t, n, s, l, c, p, y, E) {
    if (vr.apply(this, arguments), kt) {
      if (kt) {
        var F = Kt;
        kt = !1, Kt = null;
      } else throw Error(o(198));
      dn || (dn = !0, Dn = F);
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
  function Bn(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Li(e) {
    if (Mn(e) !== e) throw Error(o(188));
  }
  function hs(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Mn(e), t === null) throw Error(o(188));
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
          if (c === n) return Li(l), e;
          if (c === s) return Li(l), t;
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
  function fs(e) {
    return e = hs(e), e !== null ? ms(e) : null;
  }
  function ms(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ms(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Mt = i.unstable_scheduleCallback, ps = i.unstable_cancelCallback, vs = i.unstable_shouldYield, Da = i.unstable_requestPaint, dt = i.unstable_now, zn = i.unstable_getCurrentPriorityLevel, gn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, ke = i.unstable_NormalPriority, Qe = i.unstable_LowPriority, Jt = i.unstable_IdlePriority, ht = null, Dt = null;
  function kr(e) {
    if (Dt && typeof Dt.onCommitFiberRoot == "function") try {
      Dt.onCommitFiberRoot(ht, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var _t = Math.clz32 ? Math.clz32 : Ff, $f = Math.log, If = Math.LN2;
  function Ff(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - ($f(e) / If | 0) | 0;
  }
  var ks = 64, ys = 4194304;
  function yr(e) {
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
  function gs(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0, l = e.suspendedLanes, c = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var y = p & ~l;
      y !== 0 ? s = yr(y) : (c &= p, c !== 0 && (s = yr(c)));
    } else p = n & ~l, p !== 0 ? s = yr(p) : c !== 0 && (s = yr(c));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, c = t & -t, l >= c || l === 16 && (c & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - _t(t), l = 1 << n, s |= e[n], t &= ~l;
    return s;
  }
  function Df(e, t) {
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
  function Bf(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, c = e.pendingLanes; 0 < c; ) {
      var p = 31 - _t(c), y = 1 << p, E = l[p];
      E === -1 ? ((y & n) === 0 || (y & s) !== 0) && (l[p] = Df(y, t)) : E <= t && (e.expiredLanes |= y), c &= ~y;
    }
  }
  function Ba(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function pu() {
    var e = ks;
    return ks <<= 1, (ks & 4194240) === 0 && (ks = 64), e;
  }
  function za(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function gr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - _t(t), e[t] = n;
  }
  function zf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - _t(n), c = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~c;
    }
  }
  function Va(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - _t(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var et = 0;
  function vu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ku, Ka, yu, gu, xu, Ua = !1, xs = [], Vn = null, Kn = null, Un = null, xr = /* @__PURE__ */ new Map(), jr = /* @__PURE__ */ new Map(), Hn = [], Vf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ju(e, t) {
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
        jr.delete(t.pointerId);
    }
  }
  function Sr(e, t, n, s, l, c) {
    return e === null || e.nativeEvent !== c ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: c, targetContainers: [l] }, t !== null && (t = $r(t), t !== null && Ka(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Kf(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Vn = Sr(Vn, e, t, n, s, l), !0;
      case "dragenter":
        return Kn = Sr(Kn, e, t, n, s, l), !0;
      case "mouseover":
        return Un = Sr(Un, e, t, n, s, l), !0;
      case "pointerover":
        var c = l.pointerId;
        return xr.set(c, Sr(xr.get(c) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return c = l.pointerId, jr.set(c, Sr(jr.get(c) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function Su(e) {
    var t = pi(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Bn(n), t !== null) {
            e.blockedOn = t, xu(e.priority, function() {
              yu(n);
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
      var n = Ga(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        vt = s, n.target.dispatchEvent(s), vt = null;
      } else return t = $r(n), t !== null && Ka(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function wu(e, t, n) {
    js(e) && n.delete(t);
  }
  function Uf() {
    Ua = !1, Vn !== null && js(Vn) && (Vn = null), Kn !== null && js(Kn) && (Kn = null), Un !== null && js(Un) && (Un = null), xr.forEach(wu), jr.forEach(wu);
  }
  function wr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ua || (Ua = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Uf)));
  }
  function Er(e) {
    function t(l) {
      return wr(l, e);
    }
    if (0 < xs.length) {
      wr(xs[0], e);
      for (var n = 1; n < xs.length; n++) {
        var s = xs[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Vn !== null && wr(Vn, e), Kn !== null && wr(Kn, e), Un !== null && wr(Un, e), xr.forEach(t), jr.forEach(t), n = 0; n < Hn.length; n++) s = Hn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Hn.length && (n = Hn[0], n.blockedOn === null); ) Su(n), n.blockedOn === null && Hn.shift();
  }
  var Ri = B.ReactCurrentBatchConfig, Ss = !0;
  function Hf(e, t, n, s) {
    var l = et, c = Ri.transition;
    Ri.transition = null;
    try {
      et = 1, Ha(e, t, n, s);
    } finally {
      et = l, Ri.transition = c;
    }
  }
  function Gf(e, t, n, s) {
    var l = et, c = Ri.transition;
    Ri.transition = null;
    try {
      et = 4, Ha(e, t, n, s);
    } finally {
      et = l, Ri.transition = c;
    }
  }
  function Ha(e, t, n, s) {
    if (Ss) {
      var l = Ga(e, t, n, s);
      if (l === null) uo(e, t, s, ws, n), ju(e, s);
      else if (Kf(l, e, t, n, s)) s.stopPropagation();
      else if (ju(e, s), t & 4 && -1 < Vf.indexOf(e)) {
        for (; l !== null; ) {
          var c = $r(l);
          if (c !== null && ku(c), c = Ga(e, t, n, s), c === null && uo(e, t, s, ws, n), c === l) break;
          l = c;
        }
        l !== null && s.stopPropagation();
      } else uo(e, t, s, null, n);
    }
  }
  var ws = null;
  function Ga(e, t, n, s) {
    if (ws = null, e = St(s), e = pi(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return ws = e, null;
  }
  function Eu(e) {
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
          case ke:
          case Qe:
            return 16;
          case Jt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Gn = null, Wa = null, Es = null;
  function Nu() {
    if (Es) return Es;
    var e, t = Wa, n = t.length, s, l = "value" in Gn ? Gn.value : Gn.textContent, c = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[c - s]; s++) ;
    return Es = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Ns(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Cs() {
    return !0;
  }
  function Cu() {
    return !1;
  }
  function Xt(e) {
    function t(n, s, l, c, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(c) : c[y]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Cs : Cu, this.isPropagationStopped = Cu, this;
    }
    return J(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Cs);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Cs);
    }, persist: function() {
    }, isPersistent: Cs }), t;
  }
  var Oi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Qa = Xt(Oi), Nr = J({}, Oi, { view: 0, detail: 0 }), Wf = Xt(Nr), Ya, Ja, Cr, Ts = J({}, Nr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Za, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Cr && (Cr && e.type === "mousemove" ? (Ya = e.screenX - Cr.screenX, Ja = e.screenY - Cr.screenY) : Ja = Ya = 0, Cr = e), Ya);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Ja;
  } }), Tu = Xt(Ts), Qf = J({}, Ts, { dataTransfer: 0 }), Yf = Xt(Qf), Jf = J({}, Nr, { relatedTarget: 0 }), Xa = Xt(Jf), Xf = J({}, Oi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Zf = Xt(Xf), qf = J({}, Oi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), em = Xt(qf), tm = J({}, Oi, { data: 0 }), Mu = Xt(tm), nm = {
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
  }, im = {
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
  }, rm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function sm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = rm[e]) ? !!t[e] : !1;
  }
  function Za() {
    return sm;
  }
  var am = J({}, Nr, { key: function(e) {
    if (e.key) {
      var t = nm[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ns(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? im[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Za, charCode: function(e) {
    return e.type === "keypress" ? Ns(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ns(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), om = Xt(am), lm = J({}, Ts, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), _u = Xt(lm), um = J({}, Nr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Za }), cm = Xt(um), dm = J({}, Oi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), hm = Xt(dm), fm = J({}, Ts, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), mm = Xt(fm), pm = [9, 13, 27, 32], qa = m && "CompositionEvent" in window, Tr = null;
  m && "documentMode" in document && (Tr = document.documentMode);
  var vm = m && "TextEvent" in window && !Tr, bu = m && (!qa || Tr && 8 < Tr && 11 >= Tr), Au = " ", Pu = !1;
  function Lu(e, t) {
    switch (e) {
      case "keyup":
        return pm.indexOf(t.keyCode) !== -1;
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
  function Ru(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var $i = !1;
  function km(e, t) {
    switch (e) {
      case "compositionend":
        return Ru(t);
      case "keypress":
        return t.which !== 32 ? null : (Pu = !0, Au);
      case "textInput":
        return e = t.data, e === Au && Pu ? null : e;
      default:
        return null;
    }
  }
  function ym(e, t) {
    if ($i) return e === "compositionend" || !qa && Lu(e, t) ? (e = Nu(), Es = Wa = Gn = null, $i = !1, e) : null;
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
        return bu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var gm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Ou(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!gm[e.type] : t === "textarea";
  }
  function $u(e, t, n, s) {
    hi(s), t = Ps(t, "onChange"), 0 < t.length && (n = new Qa("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var Mr = null, _r = null;
  function xm(e) {
    ec(e, 0);
  }
  function Ms(e) {
    var t = zi(e);
    if (oe(t)) return e;
  }
  function jm(e, t) {
    if (e === "change") return t;
  }
  var Iu = !1;
  if (m) {
    var eo;
    if (m) {
      var to = "oninput" in document;
      if (!to) {
        var Fu = document.createElement("div");
        Fu.setAttribute("oninput", "return;"), to = typeof Fu.oninput == "function";
      }
      eo = to;
    } else eo = !1;
    Iu = eo && (!document.documentMode || 9 < document.documentMode);
  }
  function Du() {
    Mr && (Mr.detachEvent("onpropertychange", Bu), _r = Mr = null);
  }
  function Bu(e) {
    if (e.propertyName === "value" && Ms(_r)) {
      var t = [];
      $u(t, _r, e, St(e)), Pi(xm, t);
    }
  }
  function Sm(e, t, n) {
    e === "focusin" ? (Du(), Mr = t, _r = n, Mr.attachEvent("onpropertychange", Bu)) : e === "focusout" && Du();
  }
  function wm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return Ms(_r);
  }
  function Em(e, t) {
    if (e === "click") return Ms(t);
  }
  function Nm(e, t) {
    if (e === "input" || e === "change") return Ms(t);
  }
  function Cm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : Cm;
  function br(e, t) {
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
  function zu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Vu(e, t) {
    var n = zu(e);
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
      n = zu(n);
    }
  }
  function Ku(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ku(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Uu() {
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
  function no(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Tm(e) {
    var t = Uu(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ku(n.ownerDocument.documentElement, n)) {
      if (s !== null && no(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, c = Math.min(s.start, l);
          s = s.end === void 0 ? c : Math.min(s.end, l), !e.extend && c > s && (l = s, s = c, c = l), l = Vu(n, c);
          var p = Vu(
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
  var Mm = m && "documentMode" in document && 11 >= document.documentMode, Ii = null, io = null, Ar = null, ro = !1;
  function Hu(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ro || Ii == null || Ii !== Se(s) || (s = Ii, "selectionStart" in s && no(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Ar && br(Ar, s) || (Ar = s, s = Ps(io, "onSelect"), 0 < s.length && (t = new Qa("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Ii)));
  }
  function _s(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Fi = { animationend: _s("Animation", "AnimationEnd"), animationiteration: _s("Animation", "AnimationIteration"), animationstart: _s("Animation", "AnimationStart"), transitionend: _s("Transition", "TransitionEnd") }, so = {}, Gu = {};
  m && (Gu = document.createElement("div").style, "AnimationEvent" in window || (delete Fi.animationend.animation, delete Fi.animationiteration.animation, delete Fi.animationstart.animation), "TransitionEvent" in window || delete Fi.transitionend.transition);
  function bs(e) {
    if (so[e]) return so[e];
    if (!Fi[e]) return e;
    var t = Fi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Gu) return so[e] = t[n];
    return e;
  }
  var Wu = bs("animationend"), Qu = bs("animationiteration"), Yu = bs("animationstart"), Ju = bs("transitionend"), Xu = /* @__PURE__ */ new Map(), Zu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Wn(e, t) {
    Xu.set(e, t), h(t, [e]);
  }
  for (var ao = 0; ao < Zu.length; ao++) {
    var oo = Zu[ao], _m = oo.toLowerCase(), bm = oo[0].toUpperCase() + oo.slice(1);
    Wn(_m, "on" + bm);
  }
  Wn(Wu, "onAnimationEnd"), Wn(Qu, "onAnimationIteration"), Wn(Yu, "onAnimationStart"), Wn("dblclick", "onDoubleClick"), Wn("focusin", "onFocus"), Wn("focusout", "onBlur"), Wn(Ju, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Pr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Am = new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));
  function qu(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, ds(s, t, void 0, e), e.currentTarget = null;
  }
  function ec(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var c = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var y = s[p], E = y.instance, F = y.currentTarget;
          if (y = y.listener, E !== c && l.isPropagationStopped()) break e;
          qu(l, y, F), c = E;
        }
        else for (p = 0; p < s.length; p++) {
          if (y = s[p], E = y.instance, F = y.currentTarget, y = y.listener, E !== c && l.isPropagationStopped()) break e;
          qu(l, y, F), c = E;
        }
      }
    }
    if (dn) throw e = Dn, dn = !1, Dn = null, e;
  }
  function lt(e, t) {
    var n = t[vo];
    n === void 0 && (n = t[vo] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (tc(t, e, 2, !1), n.add(s));
  }
  function lo(e, t, n) {
    var s = 0;
    t && (s |= 4), tc(n, e, s, t);
  }
  var As = "_reactListening" + Math.random().toString(36).slice(2);
  function Lr(e) {
    if (!e[As]) {
      e[As] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Am.has(n) || lo(n, !1, e), lo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[As] || (t[As] = !0, lo("selectionchange", !1, t));
    }
  }
  function tc(e, t, n, s) {
    switch (Eu(t)) {
      case 1:
        var l = Hf;
        break;
      case 4:
        l = Gf;
        break;
      default:
        l = Ha;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function uo(e, t, n, s, l) {
    var c = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var p = s.tag;
      if (p === 3 || p === 4) {
        var y = s.stateNode.containerInfo;
        if (y === l || y.nodeType === 8 && y.parentNode === l) break;
        if (p === 4) for (p = s.return; p !== null; ) {
          var E = p.tag;
          if ((E === 3 || E === 4) && (E = p.stateNode.containerInfo, E === l || E.nodeType === 8 && E.parentNode === l)) return;
          p = p.return;
        }
        for (; y !== null; ) {
          if (p = pi(y), p === null) return;
          if (E = p.tag, E === 5 || E === 6) {
            s = c = p;
            continue e;
          }
          y = y.parentNode;
        }
      }
      s = s.return;
    }
    Pi(function() {
      var F = c, Y = St(n), q = [];
      e: {
        var W = Xu.get(e);
        if (W !== void 0) {
          var pe = Qa, Ee = e;
          switch (e) {
            case "keypress":
              if (Ns(n) === 0) break e;
            case "keydown":
            case "keyup":
              pe = om;
              break;
            case "focusin":
              Ee = "focus", pe = Xa;
              break;
            case "focusout":
              Ee = "blur", pe = Xa;
              break;
            case "beforeblur":
            case "afterblur":
              pe = Xa;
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
              pe = Tu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              pe = Yf;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              pe = cm;
              break;
            case Wu:
            case Qu:
            case Yu:
              pe = Zf;
              break;
            case Ju:
              pe = hm;
              break;
            case "scroll":
              pe = Wf;
              break;
            case "wheel":
              pe = mm;
              break;
            case "copy":
            case "cut":
            case "paste":
              pe = em;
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
          for (var M = F, O; M !== null; ) {
            O = M;
            var te = O.stateNode;
            if (O.tag === 5 && te !== null && (O = te, L !== null && (te = mi(M, L), te != null && Ce.push(Rr(M, te, O)))), yt) break;
            M = M.return;
          }
          0 < Ce.length && (W = new pe(W, Ee, null, n, Y), q.push({ event: W, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (W = e === "mouseover" || e === "pointerover", pe = e === "mouseout" || e === "pointerout", W && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (pi(Ee) || Ee[_n])) break e;
          if ((pe || W) && (W = Y.window === Y ? Y : (W = Y.ownerDocument) ? W.defaultView || W.parentWindow : window, pe ? (Ee = n.relatedTarget || n.toElement, pe = F, Ee = Ee ? pi(Ee) : null, Ee !== null && (yt = Mn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (pe = null, Ee = F), pe !== Ee)) {
            if (Ce = Tu, te = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = _u, te = "onPointerLeave", L = "onPointerEnter", M = "pointer"), yt = pe == null ? W : zi(pe), O = Ee == null ? W : zi(Ee), W = new Ce(te, M + "leave", pe, n, Y), W.target = yt, W.relatedTarget = O, te = null, pi(Y) === F && (Ce = new Ce(L, M + "enter", Ee, n, Y), Ce.target = O, Ce.relatedTarget = yt, te = Ce), yt = te, pe && Ee) t: {
              for (Ce = pe, L = Ee, M = 0, O = Ce; O; O = Di(O)) M++;
              for (O = 0, te = L; te; te = Di(te)) O++;
              for (; 0 < M - O; ) Ce = Di(Ce), M--;
              for (; 0 < O - M; ) L = Di(L), O--;
              for (; M--; ) {
                if (Ce === L || L !== null && Ce === L.alternate) break t;
                Ce = Di(Ce), L = Di(L);
              }
              Ce = null;
            }
            else Ce = null;
            pe !== null && nc(q, W, pe, Ce, !1), Ee !== null && yt !== null && nc(q, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (W = F ? zi(F) : window, pe = W.nodeName && W.nodeName.toLowerCase(), pe === "select" || pe === "input" && W.type === "file") var Me = jm;
          else if (Ou(W)) if (Iu) Me = Nm;
          else {
            Me = wm;
            var Le = Sm;
          }
          else (pe = W.nodeName) && pe.toLowerCase() === "input" && (W.type === "checkbox" || W.type === "radio") && (Me = Em);
          if (Me && (Me = Me(e, F))) {
            $u(q, Me, n, Y);
            break e;
          }
          Le && Le(e, W, F), e === "focusout" && (Le = W._wrapperState) && Le.controlled && W.type === "number" && Pe(W, "number", W.value);
        }
        switch (Le = F ? zi(F) : window, e) {
          case "focusin":
            (Ou(Le) || Le.contentEditable === "true") && (Ii = Le, io = F, Ar = null);
            break;
          case "focusout":
            Ar = io = Ii = null;
            break;
          case "mousedown":
            ro = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ro = !1, Hu(q, n, Y);
            break;
          case "selectionchange":
            if (Mm) break;
          case "keydown":
          case "keyup":
            Hu(q, n, Y);
        }
        var Re;
        if (qa) e: {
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
        else $i ? Lu(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (bu && n.locale !== "ko" && ($i || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && $i && (Re = Nu()) : (Gn = Y, Wa = "value" in Gn ? Gn.value : Gn.textContent, $i = !0)), Le = Ps(F, Ie), 0 < Le.length && (Ie = new Mu(Ie, e, null, n, Y), q.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = Ru(n), Re !== null && (Ie.data = Re)))), (Re = vm ? km(e, n) : ym(e, n)) && (F = Ps(F, "onBeforeInput"), 0 < F.length && (Y = new Mu("onBeforeInput", "beforeinput", null, n, Y), q.push({ event: Y, listeners: F }), Y.data = Re));
      }
      ec(q, t);
    });
  }
  function Rr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Ps(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, c = l.stateNode;
      l.tag === 5 && c !== null && (l = c, c = mi(e, n), c != null && s.unshift(Rr(e, c, l)), c = mi(e, t), c != null && s.push(Rr(e, c, l))), e = e.return;
    }
    return s;
  }
  function Di(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function nc(e, t, n, s, l) {
    for (var c = t._reactName, p = []; n !== null && n !== s; ) {
      var y = n, E = y.alternate, F = y.stateNode;
      if (E !== null && E === s) break;
      y.tag === 5 && F !== null && (y = F, l ? (E = mi(n, c), E != null && p.unshift(Rr(n, E, y))) : l || (E = mi(n, c), E != null && p.push(Rr(n, E, y)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Pm = /\r\n?/g, Lm = /\u0000|\uFFFD/g;
  function ic(e) {
    return (typeof e == "string" ? e : "" + e).replace(Pm, `
`).replace(Lm, "");
  }
  function Ls(e, t, n) {
    if (t = ic(t), ic(e) !== t && n) throw Error(o(425));
  }
  function Rs() {
  }
  var co = null, ho = null;
  function fo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var mo = typeof setTimeout == "function" ? setTimeout : void 0, Rm = typeof clearTimeout == "function" ? clearTimeout : void 0, rc = typeof Promise == "function" ? Promise : void 0, Om = typeof queueMicrotask == "function" ? queueMicrotask : typeof rc < "u" ? function(e) {
    return rc.resolve(null).then(e).catch($m);
  } : mo;
  function $m(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function po(e, t) {
    var n = t, s = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (s === 0) {
          e.removeChild(l), Er(t);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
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
  function sc(e) {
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
  var Bi = Math.random().toString(36).slice(2), xn = "__reactFiber$" + Bi, Or = "__reactProps$" + Bi, _n = "__reactContainer$" + Bi, vo = "__reactEvents$" + Bi, Im = "__reactListeners$" + Bi, Fm = "__reactHandles$" + Bi;
  function pi(e) {
    var t = e[xn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[xn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = sc(e); e !== null; ) {
          if (n = e[xn]) return n;
          e = sc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function $r(e) {
    return e = e[xn] || e[_n], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function zi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Os(e) {
    return e[Or] || null;
  }
  var ko = [], Vi = -1;
  function Yn(e) {
    return { current: e };
  }
  function ut(e) {
    0 > Vi || (e.current = ko[Vi], ko[Vi] = null, Vi--);
  }
  function at(e, t) {
    Vi++, ko[Vi] = e.current, e.current = t;
  }
  var Jn = {}, Rt = Yn(Jn), Ut = Yn(!1), vi = Jn;
  function Ki(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Jn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, c;
    for (c in n) l[c] = t[c];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Ht(e) {
    return e = e.childContextTypes, e != null;
  }
  function $s() {
    ut(Ut), ut(Rt);
  }
  function ac(e, t, n) {
    if (Rt.current !== Jn) throw Error(o(168));
    at(Rt, t), at(Ut, n);
  }
  function oc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return J({}, n, s);
  }
  function Is(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Jn, vi = Rt.current, at(Rt, e), at(Ut, Ut.current), !0;
  }
  function lc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = oc(e, t, vi), s.__reactInternalMemoizedMergedChildContext = e, ut(Ut), ut(Rt), at(Rt, e)) : ut(Ut), at(Ut, n);
  }
  var bn = null, Fs = !1, yo = !1;
  function uc(e) {
    bn === null ? bn = [e] : bn.push(e);
  }
  function Dm(e) {
    Fs = !0, uc(e);
  }
  function Xn() {
    if (!yo && bn !== null) {
      yo = !0;
      var e = 0, t = et;
      try {
        var n = bn;
        for (et = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        bn = null, Fs = !1;
      } catch (l) {
        throw bn !== null && (bn = bn.slice(e + 1)), Mt(gn, Xn), l;
      } finally {
        et = t, yo = !1;
      }
    }
    return null;
  }
  var Ui = [], Hi = 0, Ds = null, Bs = 0, rn = [], sn = 0, ki = null, An = 1, Pn = "";
  function yi(e, t) {
    Ui[Hi++] = Bs, Ui[Hi++] = Ds, Ds = e, Bs = t;
  }
  function cc(e, t, n) {
    rn[sn++] = An, rn[sn++] = Pn, rn[sn++] = ki, ki = e;
    var s = An;
    e = Pn;
    var l = 32 - _t(s) - 1;
    s &= ~(1 << l), n += 1;
    var c = 32 - _t(t) + l;
    if (30 < c) {
      var p = l - l % 5;
      c = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, An = 1 << 32 - _t(t) + l | n << l | s, Pn = c + e;
    } else An = 1 << c | n << l | s, Pn = e;
  }
  function go(e) {
    e.return !== null && (yi(e, 1), cc(e, 1, 0));
  }
  function xo(e) {
    for (; e === Ds; ) Ds = Ui[--Hi], Ui[Hi] = null, Bs = Ui[--Hi], Ui[Hi] = null;
    for (; e === ki; ) ki = rn[--sn], rn[sn] = null, Pn = rn[--sn], rn[sn] = null, An = rn[--sn], rn[sn] = null;
  }
  var Zt = null, qt = null, ct = !1, fn = null;
  function dc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function hc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = Qn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = ki !== null ? { id: An, overflow: Pn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Zt = e, qt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function jo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function So(e) {
    if (ct) {
      var t = qt;
      if (t) {
        var n = t;
        if (!hc(e, t)) {
          if (jo(e)) throw Error(o(418));
          t = Qn(n.nextSibling);
          var s = Zt;
          t && hc(e, t) ? dc(s, n) : (e.flags = e.flags & -4097 | 2, ct = !1, Zt = e);
        }
      } else {
        if (jo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, ct = !1, Zt = e;
      }
    }
  }
  function fc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function zs(e) {
    if (e !== Zt) return !1;
    if (!ct) return fc(e), ct = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !fo(e.type, e.memoizedProps)), t && (t = qt)) {
      if (jo(e)) throw mc(), Error(o(418));
      for (; t; ) dc(e, t), t = Qn(t.nextSibling);
    }
    if (fc(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                qt = Qn(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        qt = null;
      }
    } else qt = Zt ? Qn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function mc() {
    for (var e = qt; e; ) e = Qn(e.nextSibling);
  }
  function Gi() {
    qt = Zt = null, ct = !1;
  }
  function wo(e) {
    fn === null ? fn = [e] : fn.push(e);
  }
  var Bm = B.ReactCurrentBatchConfig;
  function Ir(e, t, n) {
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
  function Vs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function pc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function vc(e) {
    function t(L, M) {
      if (e) {
        var O = L.deletions;
        O === null ? (L.deletions = [M], L.flags |= 16) : O.push(M);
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
      return L = si(L, M), L.index = 0, L.sibling = null, L;
    }
    function c(L, M, O) {
      return L.index = O, e ? (O = L.alternate, O !== null ? (O = O.index, O < M ? (L.flags |= 2, M) : O) : (L.flags |= 2, M)) : (L.flags |= 1048576, M);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function y(L, M, O, te) {
      return M === null || M.tag !== 6 ? (M = ml(O, L.mode, te), M.return = L, M) : (M = l(M, O), M.return = L, M);
    }
    function E(L, M, O, te) {
      var Me = O.type;
      return Me === $ ? Y(L, M, O.props.children, te, O.key) : M !== null && (M.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && pc(Me) === M.type) ? (te = l(M, O.props), te.ref = Ir(L, M, O), te.return = L, te) : (te = ha(O.type, O.key, O.props, null, L.mode, te), te.ref = Ir(L, M, O), te.return = L, te);
    }
    function F(L, M, O, te) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== O.containerInfo || M.stateNode.implementation !== O.implementation ? (M = pl(O, L.mode, te), M.return = L, M) : (M = l(M, O.children || []), M.return = L, M);
    }
    function Y(L, M, O, te, Me) {
      return M === null || M.tag !== 7 ? (M = Ci(O, L.mode, te, Me), M.return = L, M) : (M = l(M, O), M.return = L, M);
    }
    function q(L, M, O) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = ml("" + M, L.mode, O), M.return = L, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case z:
            return O = ha(M.type, M.key, M.props, null, L.mode, O), O.ref = Ir(L, null, M), O.return = L, O;
          case Z:
            return M = pl(M, L.mode, O), M.return = L, M;
          case de:
            var te = M._init;
            return q(L, te(M._payload), O);
        }
        if (Be(M) || le(M)) return M = Ci(M, L.mode, O, null), M.return = L, M;
        Vs(L, M);
      }
      return null;
    }
    function W(L, M, O, te) {
      var Me = M !== null ? M.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return Me !== null ? null : y(L, M, "" + O, te);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            return O.key === Me ? E(L, M, O, te) : null;
          case Z:
            return O.key === Me ? F(L, M, O, te) : null;
          case de:
            return Me = O._init, W(
              L,
              M,
              Me(O._payload),
              te
            );
        }
        if (Be(O) || le(O)) return Me !== null ? null : Y(L, M, O, te, null);
        Vs(L, O);
      }
      return null;
    }
    function pe(L, M, O, te, Me) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return L = L.get(O) || null, y(M, L, "" + te, Me);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case z:
            return L = L.get(te.key === null ? O : te.key) || null, E(M, L, te, Me);
          case Z:
            return L = L.get(te.key === null ? O : te.key) || null, F(M, L, te, Me);
          case de:
            var Le = te._init;
            return pe(L, M, O, Le(te._payload), Me);
        }
        if (Be(te) || le(te)) return L = L.get(O) || null, Y(M, L, te, Me, null);
        Vs(M, te);
      }
      return null;
    }
    function Ee(L, M, O, te) {
      for (var Me = null, Le = null, Re = M, Ie = M = 0, Nt = null; Re !== null && Ie < O.length; Ie++) {
        Re.index > Ie ? (Nt = Re, Re = null) : Nt = Re.sibling;
        var Ze = W(L, Re, O[Ie], te);
        if (Ze === null) {
          Re === null && (Re = Nt);
          break;
        }
        e && Re && Ze.alternate === null && t(L, Re), M = c(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze, Re = Nt;
      }
      if (Ie === O.length) return n(L, Re), ct && yi(L, Ie), Me;
      if (Re === null) {
        for (; Ie < O.length; Ie++) Re = q(L, O[Ie], te), Re !== null && (M = c(Re, M, Ie), Le === null ? Me = Re : Le.sibling = Re, Le = Re);
        return ct && yi(L, Ie), Me;
      }
      for (Re = s(L, Re); Ie < O.length; Ie++) Nt = pe(Re, L, Ie, O[Ie], te), Nt !== null && (e && Nt.alternate !== null && Re.delete(Nt.key === null ? Ie : Nt.key), M = c(Nt, M, Ie), Le === null ? Me = Nt : Le.sibling = Nt, Le = Nt);
      return e && Re.forEach(function(ai) {
        return t(L, ai);
      }), ct && yi(L, Ie), Me;
    }
    function Ce(L, M, O, te) {
      var Me = le(O);
      if (typeof Me != "function") throw Error(o(150));
      if (O = Me.call(O), O == null) throw Error(o(151));
      for (var Le = Me = null, Re = M, Ie = M = 0, Nt = null, Ze = O.next(); Re !== null && !Ze.done; Ie++, Ze = O.next()) {
        Re.index > Ie ? (Nt = Re, Re = null) : Nt = Re.sibling;
        var ai = W(L, Re, Ze.value, te);
        if (ai === null) {
          Re === null && (Re = Nt);
          break;
        }
        e && Re && ai.alternate === null && t(L, Re), M = c(ai, M, Ie), Le === null ? Me = ai : Le.sibling = ai, Le = ai, Re = Nt;
      }
      if (Ze.done) return n(
        L,
        Re
      ), ct && yi(L, Ie), Me;
      if (Re === null) {
        for (; !Ze.done; Ie++, Ze = O.next()) Ze = q(L, Ze.value, te), Ze !== null && (M = c(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
        return ct && yi(L, Ie), Me;
      }
      for (Re = s(L, Re); !Ze.done; Ie++, Ze = O.next()) Ze = pe(Re, L, Ie, Ze.value, te), Ze !== null && (e && Ze.alternate !== null && Re.delete(Ze.key === null ? Ie : Ze.key), M = c(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
      return e && Re.forEach(function(gp) {
        return t(L, gp);
      }), ct && yi(L, Ie), Me;
    }
    function yt(L, M, O, te) {
      if (typeof O == "object" && O !== null && O.type === $ && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case z:
            e: {
              for (var Me = O.key, Le = M; Le !== null; ) {
                if (Le.key === Me) {
                  if (Me = O.type, Me === $) {
                    if (Le.tag === 7) {
                      n(L, Le.sibling), M = l(Le, O.props.children), M.return = L, L = M;
                      break e;
                    }
                  } else if (Le.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && pc(Me) === Le.type) {
                    n(L, Le.sibling), M = l(Le, O.props), M.ref = Ir(L, Le, O), M.return = L, L = M;
                    break e;
                  }
                  n(L, Le);
                  break;
                } else t(L, Le);
                Le = Le.sibling;
              }
              O.type === $ ? (M = Ci(O.props.children, L.mode, te, O.key), M.return = L, L = M) : (te = ha(O.type, O.key, O.props, null, L.mode, te), te.ref = Ir(L, M, O), te.return = L, L = te);
            }
            return p(L);
          case Z:
            e: {
              for (Le = O.key; M !== null; ) {
                if (M.key === Le) if (M.tag === 4 && M.stateNode.containerInfo === O.containerInfo && M.stateNode.implementation === O.implementation) {
                  n(L, M.sibling), M = l(M, O.children || []), M.return = L, L = M;
                  break e;
                } else {
                  n(L, M);
                  break;
                }
                else t(L, M);
                M = M.sibling;
              }
              M = pl(O, L.mode, te), M.return = L, L = M;
            }
            return p(L);
          case de:
            return Le = O._init, yt(L, M, Le(O._payload), te);
        }
        if (Be(O)) return Ee(L, M, O, te);
        if (le(O)) return Ce(L, M, O, te);
        Vs(L, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, M !== null && M.tag === 6 ? (n(L, M.sibling), M = l(M, O), M.return = L, L = M) : (n(L, M), M = ml(O, L.mode, te), M.return = L, L = M), p(L)) : n(L, M);
    }
    return yt;
  }
  var Wi = vc(!0), kc = vc(!1), Ks = Yn(null), Us = null, Qi = null, Eo = null;
  function No() {
    Eo = Qi = Us = null;
  }
  function Co(e) {
    var t = Ks.current;
    ut(Ks), e._currentValue = t;
  }
  function To(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Yi(e, t) {
    Us = e, Eo = Qi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Gt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Eo !== e) if (e = { context: e, memoizedValue: t, next: null }, Qi === null) {
      if (Us === null) throw Error(o(308));
      Qi = e, Us.dependencies = { lanes: 0, firstContext: e };
    } else Qi = Qi.next = e;
    return t;
  }
  var gi = null;
  function Mo(e) {
    gi === null ? gi = [e] : gi.push(e);
  }
  function yc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Mo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ln(e, s);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Zn = !1;
  function _o(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function gc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Rn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function qn(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Ye & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Ln(e, n);
    }
    return l = s.interleaved, l === null ? (t.next = t, Mo(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Ln(e, n);
  }
  function Hs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Va(e, n);
    }
  }
  function xc(e, t) {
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
  function Gs(e, t, n, s) {
    var l = e.updateQueue;
    Zn = !1;
    var c = l.firstBaseUpdate, p = l.lastBaseUpdate, y = l.shared.pending;
    if (y !== null) {
      l.shared.pending = null;
      var E = y, F = E.next;
      E.next = null, p === null ? c = F : p.next = F, p = E;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, y = Y.lastBaseUpdate, y !== p && (y === null ? Y.firstBaseUpdate = F : y.next = F, Y.lastBaseUpdate = E));
    }
    if (c !== null) {
      var q = l.baseState;
      p = 0, Y = F = E = null, y = c;
      do {
        var W = y.lane, pe = y.eventTime;
        if ((s & W) === W) {
          Y !== null && (Y = Y.next = {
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
                q = J({}, q, W);
                break e;
              case 2:
                Zn = !0;
            }
          }
          y.callback !== null && y.lane !== 0 && (e.flags |= 64, W = l.effects, W === null ? l.effects = [y] : W.push(y));
        } else pe = { eventTime: pe, lane: W, tag: y.tag, payload: y.payload, callback: y.callback, next: null }, Y === null ? (F = Y = pe, E = q) : Y = Y.next = pe, p |= W;
        if (y = y.next, y === null) {
          if (y = l.shared.pending, y === null) break;
          W = y, y = W.next, W.next = null, l.lastBaseUpdate = W, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (E = q), l.baseState = E, l.firstBaseUpdate = F, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else c === null && (l.shared.lanes = 0);
      Si |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function jc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = n, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Fr = {}, jn = Yn(Fr), Dr = Yn(Fr), Br = Yn(Fr);
  function xi(e) {
    if (e === Fr) throw Error(o(174));
    return e;
  }
  function bo(e, t) {
    switch (at(Br, t), at(Dr, e), at(jn, Fr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ve(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ve(t, e);
    }
    ut(jn), at(jn, t);
  }
  function Ji() {
    ut(jn), ut(Dr), ut(Br);
  }
  function Sc(e) {
    xi(Br.current);
    var t = xi(jn.current), n = Ve(t, e.type);
    t !== n && (at(Dr, e), at(jn, n));
  }
  function Ao(e) {
    Dr.current === e && (ut(jn), ut(Dr));
  }
  var ft = Yn(0);
  function Ws(e) {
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
  var Po = [];
  function Lo() {
    for (var e = 0; e < Po.length; e++) Po[e]._workInProgressVersionPrimary = null;
    Po.length = 0;
  }
  var Qs = B.ReactCurrentDispatcher, Ro = B.ReactCurrentBatchConfig, ji = 0, mt = null, xt = null, wt = null, Ys = !1, zr = !1, Vr = 0, zm = 0;
  function Ot() {
    throw Error(o(321));
  }
  function Oo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!hn(e[n], t[n])) return !1;
    return !0;
  }
  function $o(e, t, n, s, l, c) {
    if (ji = c, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Qs.current = e === null || e.memoizedState === null ? Hm : Gm, e = n(s, l), zr) {
      c = 0;
      do {
        if (zr = !1, Vr = 0, 25 <= c) throw Error(o(301));
        c += 1, wt = xt = null, t.updateQueue = null, Qs.current = Wm, e = n(s, l);
      } while (zr);
    }
    if (Qs.current = Zs, t = xt !== null && xt.next !== null, ji = 0, wt = xt = mt = null, Ys = !1, t) throw Error(o(300));
    return e;
  }
  function Io() {
    var e = Vr !== 0;
    return Vr = 0, e;
  }
  function Sn() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return wt === null ? mt.memoizedState = wt = e : wt = wt.next = e, wt;
  }
  function on() {
    if (xt === null) {
      var e = mt.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = xt.next;
    var t = wt === null ? mt.memoizedState : wt.next;
    if (t !== null) wt = t, xt = e;
    else {
      if (e === null) throw Error(o(310));
      xt = e, e = { memoizedState: xt.memoizedState, baseState: xt.baseState, baseQueue: xt.baseQueue, queue: xt.queue, next: null }, wt === null ? mt.memoizedState = wt = e : wt = wt.next = e;
    }
    return wt;
  }
  function Kr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Fo(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = xt, l = s.baseQueue, c = n.pending;
    if (c !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = c.next, c.next = p;
      }
      s.baseQueue = l = c, n.pending = null;
    }
    if (l !== null) {
      c = l.next, s = s.baseState;
      var y = p = null, E = null, F = c;
      do {
        var Y = F.lane;
        if ((ji & Y) === Y) E !== null && (E = E.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), s = F.hasEagerState ? F.eagerState : e(s, F.action);
        else {
          var q = {
            lane: Y,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          E === null ? (y = E = q, p = s) : E = E.next = q, mt.lanes |= Y, Si |= Y;
        }
        F = F.next;
      } while (F !== null && F !== c);
      E === null ? p = s : E.next = y, hn(s, t.memoizedState) || (Gt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = E, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        c = l.lane, mt.lanes |= c, Si |= c, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Do(e) {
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
      hn(c, t.memoizedState) || (Gt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, s];
  }
  function wc() {
  }
  function Ec(e, t) {
    var n = mt, s = on(), l = t(), c = !hn(s.memoizedState, l);
    if (c && (s.memoizedState = l, Gt = !0), s = s.queue, Bo(Tc.bind(null, n, s, e), [e]), s.getSnapshot !== t || c || wt !== null && wt.memoizedState.tag & 1) {
      if (n.flags |= 2048, Ur(9, Cc.bind(null, n, s, l, t), void 0, null), Et === null) throw Error(o(349));
      (ji & 30) !== 0 || Nc(n, t, l);
    }
    return l;
  }
  function Nc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Cc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, Mc(t) && _c(e);
  }
  function Tc(e, t, n) {
    return n(function() {
      Mc(t) && _c(e);
    });
  }
  function Mc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !hn(e, n);
    } catch {
      return !0;
    }
  }
  function _c(e) {
    var t = Ln(e, 1);
    t !== null && kn(t, e, 1, -1);
  }
  function bc(e) {
    var t = Sn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Kr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Um.bind(null, mt, e), [t.memoizedState, e];
  }
  function Ur(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Ac() {
    return on().memoizedState;
  }
  function Js(e, t, n, s) {
    var l = Sn();
    mt.flags |= e, l.memoizedState = Ur(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function Xs(e, t, n, s) {
    var l = on();
    s = s === void 0 ? null : s;
    var c = void 0;
    if (xt !== null) {
      var p = xt.memoizedState;
      if (c = p.destroy, s !== null && Oo(s, p.deps)) {
        l.memoizedState = Ur(t, n, c, s);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = Ur(1 | t, n, c, s);
  }
  function Pc(e, t) {
    return Js(8390656, 8, e, t);
  }
  function Bo(e, t) {
    return Xs(2048, 8, e, t);
  }
  function Lc(e, t) {
    return Xs(4, 2, e, t);
  }
  function Rc(e, t) {
    return Xs(4, 4, e, t);
  }
  function Oc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function $c(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Xs(4, 4, Oc.bind(null, t, e), n);
  }
  function zo() {
  }
  function Ic(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Oo(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Fc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Oo(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Dc(e, t, n) {
    return (ji & 21) === 0 ? (e.baseState && (e.baseState = !1, Gt = !0), e.memoizedState = n) : (hn(n, t) || (n = pu(), mt.lanes |= n, Si |= n, e.baseState = !0), t);
  }
  function Vm(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Ro.transition;
    Ro.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, Ro.transition = s;
    }
  }
  function Bc() {
    return on().memoizedState;
  }
  function Km(e, t, n) {
    var s = ii(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, zc(e)) Vc(t, n);
    else if (n = yc(e, t, n, s), n !== null) {
      var l = zt();
      kn(n, e, s, l), Kc(n, t, s);
    }
  }
  function Um(e, t, n) {
    var s = ii(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (zc(e)) Vc(t, l);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null)) try {
        var p = t.lastRenderedState, y = c(p, n);
        if (l.hasEagerState = !0, l.eagerState = y, hn(y, p)) {
          var E = t.interleaved;
          E === null ? (l.next = l, Mo(t)) : (l.next = E.next, E.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = yc(e, t, l, s), n !== null && (l = zt(), kn(n, e, s, l), Kc(n, t, s));
    }
  }
  function zc(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function Vc(e, t) {
    zr = Ys = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Kc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Va(e, n);
    }
  }
  var Zs = { readContext: an, useCallback: Ot, useContext: Ot, useEffect: Ot, useImperativeHandle: Ot, useInsertionEffect: Ot, useLayoutEffect: Ot, useMemo: Ot, useReducer: Ot, useRef: Ot, useState: Ot, useDebugValue: Ot, useDeferredValue: Ot, useTransition: Ot, useMutableSource: Ot, useSyncExternalStore: Ot, useId: Ot, unstable_isNewReconciler: !1 }, Hm = { readContext: an, useCallback: function(e, t) {
    return Sn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: Pc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Js(
      4194308,
      4,
      Oc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return Js(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return Js(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Sn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = Sn();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = Km.bind(null, mt, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = Sn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: bc, useDebugValue: zo, useDeferredValue: function(e) {
    return Sn().memoizedState = e;
  }, useTransition: function() {
    var e = bc(!1), t = e[0];
    return e = Vm.bind(null, e[1]), Sn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = mt, l = Sn();
    if (ct) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Et === null) throw Error(o(349));
      (ji & 30) !== 0 || Nc(s, t, n);
    }
    l.memoizedState = n;
    var c = { value: n, getSnapshot: t };
    return l.queue = c, Pc(Tc.bind(
      null,
      s,
      c,
      e
    ), [e]), s.flags |= 2048, Ur(9, Cc.bind(null, s, c, n, t), void 0, null), n;
  }, useId: function() {
    var e = Sn(), t = Et.identifierPrefix;
    if (ct) {
      var n = Pn, s = An;
      n = (s & ~(1 << 32 - _t(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Vr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = zm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Gm = {
    readContext: an,
    useCallback: Ic,
    useContext: an,
    useEffect: Bo,
    useImperativeHandle: $c,
    useInsertionEffect: Lc,
    useLayoutEffect: Rc,
    useMemo: Fc,
    useReducer: Fo,
    useRef: Ac,
    useState: function() {
      return Fo(Kr);
    },
    useDebugValue: zo,
    useDeferredValue: function(e) {
      var t = on();
      return Dc(t, xt.memoizedState, e);
    },
    useTransition: function() {
      var e = Fo(Kr)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: wc,
    useSyncExternalStore: Ec,
    useId: Bc,
    unstable_isNewReconciler: !1
  }, Wm = { readContext: an, useCallback: Ic, useContext: an, useEffect: Bo, useImperativeHandle: $c, useInsertionEffect: Lc, useLayoutEffect: Rc, useMemo: Fc, useReducer: Do, useRef: Ac, useState: function() {
    return Do(Kr);
  }, useDebugValue: zo, useDeferredValue: function(e) {
    var t = on();
    return xt === null ? t.memoizedState = e : Dc(t, xt.memoizedState, e);
  }, useTransition: function() {
    var e = Do(Kr)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: wc, useSyncExternalStore: Ec, useId: Bc, unstable_isNewReconciler: !1 };
  function mn(e, t) {
    if (e && e.defaultProps) {
      t = J({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Vo(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : J({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var qs = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = zt(), l = ii(e), c = Rn(s, l);
    c.payload = t, n != null && (c.callback = n), t = qn(e, c, l), t !== null && (kn(t, e, l, s), Hs(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = zt(), l = ii(e), c = Rn(s, l);
    c.tag = 1, c.payload = t, n != null && (c.callback = n), t = qn(e, c, l), t !== null && (kn(t, e, l, s), Hs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = zt(), s = ii(e), l = Rn(n, s);
    l.tag = 2, t != null && (l.callback = t), t = qn(e, l, s), t !== null && (kn(t, e, s, n), Hs(t, e, s));
  } };
  function Uc(e, t, n, s, l, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, c, p) : t.prototype && t.prototype.isPureReactComponent ? !br(n, s) || !br(l, c) : !0;
  }
  function Hc(e, t, n) {
    var s = !1, l = Jn, c = t.contextType;
    return typeof c == "object" && c !== null ? c = an(c) : (l = Ht(t) ? vi : Rt.current, s = t.contextTypes, c = (s = s != null) ? Ki(e, l) : Jn), t = new t(n, c), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = qs, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = c), t;
  }
  function Gc(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && qs.enqueueReplaceState(t, t.state, null);
  }
  function Ko(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, _o(e);
    var c = t.contextType;
    typeof c == "object" && c !== null ? l.context = an(c) : (c = Ht(t) ? vi : Rt.current, l.context = Ki(e, c)), l.state = e.memoizedState, c = t.getDerivedStateFromProps, typeof c == "function" && (Vo(e, t, c, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && qs.enqueueReplaceState(l, l.state, null), Gs(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Xi(e, t) {
    try {
      var n = "", s = t;
      do
        n += be(s), s = s.return;
      while (s);
      var l = n;
    } catch (c) {
      l = `
Error generating stack: ` + c.message + `
` + c.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Uo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Ho(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Qm = typeof WeakMap == "function" ? WeakMap : Map;
  function Wc(e, t, n) {
    n = Rn(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      aa || (aa = !0, al = s), Ho(e, t);
    }, n;
  }
  function Qc(e, t, n) {
    n = Rn(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        Ho(e, t);
      };
    }
    var c = e.stateNode;
    return c !== null && typeof c.componentDidCatch == "function" && (n.callback = function() {
      Ho(e, t), typeof s != "function" && (ti === null ? ti = /* @__PURE__ */ new Set([this]) : ti.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function Yc(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new Qm();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = lp.bind(null, e, t, n), t.then(e, e));
  }
  function Jc(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Xc(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Rn(-1, 1), t.tag = 2, qn(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Ym = B.ReactCurrentOwner, Gt = !1;
  function Bt(e, t, n, s) {
    t.child = e === null ? kc(t, null, n, s) : Wi(t, e.child, n, s);
  }
  function Zc(e, t, n, s, l) {
    n = n.render;
    var c = t.ref;
    return Yi(t, l), s = $o(e, t, n, s, c, l), n = Io(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (ct && n && go(t), t.flags |= 1, Bt(e, t, s, l), t.child);
  }
  function qc(e, t, n, s, l) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !fl(c) && c.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = c, ed(e, t, c, s, l)) : (e = ha(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, (e.lanes & l) === 0) {
      var p = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : br, n(p, s) && e.ref === t.ref) return On(e, t, l);
    }
    return t.flags |= 1, e = si(c, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ed(e, t, n, s, l) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (br(c, s) && e.ref === t.ref) if (Gt = !1, t.pendingProps = s = c, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Gt = !0);
      else return t.lanes = e.lanes, On(e, t, l);
    }
    return Go(e, t, n, s, l);
  }
  function td(e, t, n) {
    var s = t.pendingProps, l = s.children, c = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, at(qi, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = c !== null ? c.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, at(qi, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = c !== null ? c.baseLanes : n, at(qi, en), en |= s;
    }
    else c !== null ? (s = c.baseLanes | n, t.memoizedState = null) : s = n, at(qi, en), en |= s;
    return Bt(e, t, l, n), t.child;
  }
  function nd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Go(e, t, n, s, l) {
    var c = Ht(n) ? vi : Rt.current;
    return c = Ki(t, c), Yi(t, l), n = $o(e, t, n, s, c, l), s = Io(), e !== null && !Gt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (ct && s && go(t), t.flags |= 1, Bt(e, t, n, l), t.child);
  }
  function id(e, t, n, s, l) {
    if (Ht(n)) {
      var c = !0;
      Is(t);
    } else c = !1;
    if (Yi(t, l), t.stateNode === null) ta(e, t), Hc(t, n, s), Ko(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, y = t.memoizedProps;
      p.props = y;
      var E = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Ht(n) ? vi : Rt.current, F = Ki(t, F));
      var Y = n.getDerivedStateFromProps, q = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== s || E !== F) && Gc(t, p, s, F), Zn = !1;
      var W = t.memoizedState;
      p.state = W, Gs(t, s, p, l), E = t.memoizedState, y !== s || W !== E || Ut.current || Zn ? (typeof Y == "function" && (Vo(t, n, Y, s), E = t.memoizedState), (y = Zn || Uc(t, n, y, s, W, E, F)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = E), p.props = s, p.state = E, p.context = F, s = y) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, gc(e, t), y = t.memoizedProps, F = t.type === t.elementType ? y : mn(t.type, y), p.props = F, q = t.pendingProps, W = p.context, E = n.contextType, typeof E == "object" && E !== null ? E = an(E) : (E = Ht(n) ? vi : Rt.current, E = Ki(t, E));
      var pe = n.getDerivedStateFromProps;
      (Y = typeof pe == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== q || W !== E) && Gc(t, p, s, E), Zn = !1, W = t.memoizedState, p.state = W, Gs(t, s, p, l);
      var Ee = t.memoizedState;
      y !== q || W !== Ee || Ut.current || Zn ? (typeof pe == "function" && (Vo(t, n, pe, s), Ee = t.memoizedState), (F = Zn || Uc(t, n, F, s, W, Ee, E) || !1) ? (Y || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Ee, E), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Ee, E)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Ee), p.props = s, p.state = Ee, p.context = E, s = F) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Wo(e, t, n, s, c, l);
  }
  function Wo(e, t, n, s, l, c) {
    nd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && lc(t, n, !1), On(e, t, c);
    s = t.stateNode, Ym.current = t;
    var y = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = Wi(t, e.child, null, c), t.child = Wi(t, null, y, c)) : Bt(e, t, y, c), t.memoizedState = s.state, l && lc(t, n, !0), t.child;
  }
  function rd(e) {
    var t = e.stateNode;
    t.pendingContext ? ac(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ac(e, t.context, !1), bo(e, t.containerInfo);
  }
  function sd(e, t, n, s, l) {
    return Gi(), wo(l), t.flags |= 256, Bt(e, t, n, s), t.child;
  }
  var Qo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Yo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function ad(e, t, n) {
    var s = t.pendingProps, l = ft.current, c = !1, p = (t.flags & 128) !== 0, y;
    if ((y = p) || (y = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), y ? (c = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), at(ft, l & 1), e === null)
      return So(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, c ? (s = t.mode, c = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && c !== null ? (c.childLanes = 0, c.pendingProps = p) : c = fa(p, s, 0, null), e = Ci(e, s, n, null), c.return = t, e.return = t, c.sibling = e, t.child = c, t.child.memoizedState = Yo(n), t.memoizedState = Qo, e) : Jo(t, p));
    if (l = e.memoizedState, l !== null && (y = l.dehydrated, y !== null)) return Jm(e, t, p, s, y, l, n);
    if (c) {
      c = s.fallback, p = t.mode, l = e.child, y = l.sibling;
      var E = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = E, t.deletions = null) : (s = si(l, E), s.subtreeFlags = l.subtreeFlags & 14680064), y !== null ? c = si(y, c) : (c = Ci(c, p, n, null), c.flags |= 2), c.return = t, s.return = t, s.sibling = c, t.child = s, s = c, c = t.child, p = e.child.memoizedState, p = p === null ? Yo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, c.memoizedState = p, c.childLanes = e.childLanes & ~n, t.memoizedState = Qo, s;
    }
    return c = e.child, e = c.sibling, s = si(c, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Jo(e, t) {
    return t = fa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ea(e, t, n, s) {
    return s !== null && wo(s), Wi(t, e.child, null, n), e = Jo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Jm(e, t, n, s, l, c, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = Uo(Error(o(422))), ea(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (c = s.fallback, l = t.mode, s = fa({ mode: "visible", children: s.children }, l, 0, null), c = Ci(c, l, p, null), c.flags |= 2, s.return = t, c.return = t, s.sibling = c, t.child = s, (t.mode & 1) !== 0 && Wi(t, e.child, null, p), t.child.memoizedState = Yo(p), t.memoizedState = Qo, c);
    if ((t.mode & 1) === 0) return ea(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var y = s.dgst;
      return s = y, c = Error(o(419)), s = Uo(c, s, void 0), ea(e, t, p, s);
    }
    if (y = (p & e.childLanes) !== 0, Gt || y) {
      if (s = Et, s !== null) {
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
        l = (l & (s.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== c.retryLane && (c.retryLane = l, Ln(e, l), kn(s, e, l, -1));
      }
      return hl(), s = Uo(Error(o(421))), ea(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = up.bind(null, e), l._reactRetry = t, null) : (e = c.treeContext, qt = Qn(l.nextSibling), Zt = t, ct = !0, fn = null, e !== null && (rn[sn++] = An, rn[sn++] = Pn, rn[sn++] = ki, An = e.id, Pn = e.overflow, ki = t), t = Jo(t, s.children), t.flags |= 4096, t);
  }
  function od(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), To(e.return, t, n);
  }
  function Xo(e, t, n, s, l) {
    var c = e.memoizedState;
    c === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (c.isBackwards = t, c.rendering = null, c.renderingStartTime = 0, c.last = s, c.tail = n, c.tailMode = l);
  }
  function ld(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, c = s.tail;
    if (Bt(e, t, s.children, n), s = ft.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && od(e, n, t);
        else if (e.tag === 19) od(e, n, t);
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
    if (at(ft, s), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Ws(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Xo(t, !1, l, n, c);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Ws(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Xo(t, !0, n, null, c);
        break;
      case "together":
        Xo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ta(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function On(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Si |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = si(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = si(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Xm(e, t, n) {
    switch (t.tag) {
      case 3:
        rd(t), Gi();
        break;
      case 5:
        Sc(t);
        break;
      case 1:
        Ht(t.type) && Is(t);
        break;
      case 4:
        bo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        at(Ks, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (at(ft, ft.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? ad(e, t, n) : (at(ft, ft.current & 1), e = On(e, t, n), e !== null ? e.sibling : null);
        at(ft, ft.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return ld(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), at(ft, ft.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, td(e, t, n);
    }
    return On(e, t, n);
  }
  var ud, Zo, cd, dd;
  ud = function(e, t) {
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
  }, Zo = function() {
  }, cd = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, xi(jn.current);
      var c = null;
      switch (n) {
        case "input":
          l = Ae(e, l), s = Ae(e, s), c = [];
          break;
        case "select":
          l = J({}, l, { value: void 0 }), s = J({}, s, { value: void 0 }), c = [];
          break;
        case "textarea":
          l = Fe(e, l), s = Fe(e, s), c = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Rs);
      }
      Oe(n, s);
      var p;
      n = null;
      for (F in l) if (!s.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var y = l[F];
        for (p in y) y.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (d.hasOwnProperty(F) ? c || (c = []) : (c = c || []).push(F, null));
      for (F in s) {
        var E = s[F];
        if (y = l?.[F], s.hasOwnProperty(F) && E !== y && (E != null || y != null)) if (F === "style") if (y) {
          for (p in y) !y.hasOwnProperty(p) || E && E.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in E) E.hasOwnProperty(p) && y[p] !== E[p] && (n || (n = {}), n[p] = E[p]);
        } else n || (c || (c = []), c.push(
          F,
          n
        )), n = E;
        else F === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, y = y ? y.__html : void 0, E != null && y !== E && (c = c || []).push(F, E)) : F === "children" ? typeof E != "string" && typeof E != "number" || (c = c || []).push(F, "" + E) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (d.hasOwnProperty(F) ? (E != null && F === "onScroll" && lt("scroll", e), c || y === E || (c = [])) : (c = c || []).push(F, E));
      }
      n && (c = c || []).push("style", n);
      var F = c;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, dd = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function Hr(e, t) {
    if (!ct) switch (e.tailMode) {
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
  function $t(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, s = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags & 14680064, s |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, s |= l.subtreeFlags, s |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= s, e.childLanes = n, t;
  }
  function Zm(e, t, n) {
    var s = t.pendingProps;
    switch (xo(t), t.tag) {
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
        return $t(t), null;
      case 1:
        return Ht(t.type) && $s(), $t(t), null;
      case 3:
        return s = t.stateNode, Ji(), ut(Ut), ut(Rt), Lo(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (zs(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, fn !== null && (ul(fn), fn = null))), Zo(e, t), $t(t), null;
      case 5:
        Ao(t);
        var l = xi(Br.current);
        if (n = t.type, e !== null && t.stateNode != null) cd(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return $t(t), null;
          }
          if (e = xi(jn.current), zs(t)) {
            s = t.stateNode, n = t.type;
            var c = t.memoizedProps;
            switch (s[xn] = t, s[Or] = c, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                lt("cancel", s), lt("close", s);
                break;
              case "iframe":
              case "object":
              case "embed":
                lt("load", s);
                break;
              case "video":
              case "audio":
                for (l = 0; l < Pr.length; l++) lt(Pr[l], s);
                break;
              case "source":
                lt("error", s);
                break;
              case "img":
              case "image":
              case "link":
                lt(
                  "error",
                  s
                ), lt("load", s);
                break;
              case "details":
                lt("toggle", s);
                break;
              case "input":
                ye(s, c), lt("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!c.multiple }, lt("invalid", s);
                break;
              case "textarea":
                Xe(s, c), lt("invalid", s);
            }
            Oe(n, c), l = null;
            for (var p in c) if (c.hasOwnProperty(p)) {
              var y = c[p];
              p === "children" ? typeof y == "string" ? s.textContent !== y && (c.suppressHydrationWarning !== !0 && Ls(s.textContent, y, e), l = ["children", y]) : typeof y == "number" && s.textContent !== "" + y && (c.suppressHydrationWarning !== !0 && Ls(
                s.textContent,
                y,
                e
              ), l = ["children", "" + y]) : d.hasOwnProperty(p) && y != null && p === "onScroll" && lt("scroll", s);
            }
            switch (n) {
              case "input":
                ae(s), $e(s, c, !0);
                break;
              case "textarea":
                ae(s), Lt(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof c.onClick == "function" && (s.onclick = Rs);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = st(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[xn] = t, e[Or] = s, ud(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (p = tt(n, s), n) {
                case "dialog":
                  lt("cancel", e), lt("close", e), l = s;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  lt("load", e), l = s;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < Pr.length; l++) lt(Pr[l], e);
                  l = s;
                  break;
                case "source":
                  lt("error", e), l = s;
                  break;
                case "img":
                case "image":
                case "link":
                  lt(
                    "error",
                    e
                  ), lt("load", e), l = s;
                  break;
                case "details":
                  lt("toggle", e), l = s;
                  break;
                case "input":
                  ye(e, s), l = Ae(e, s), lt("invalid", e);
                  break;
                case "option":
                  l = s;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!s.multiple }, l = J({}, s, { value: void 0 }), lt("invalid", e);
                  break;
                case "textarea":
                  Xe(e, s), l = Fe(e, s), lt("invalid", e);
                  break;
                default:
                  l = s;
              }
              Oe(n, l), y = l;
              for (c in y) if (y.hasOwnProperty(c)) {
                var E = y[c];
                c === "style" ? fe(e, E) : c === "dangerouslySetInnerHTML" ? (E = E ? E.__html : void 0, E != null && Tt(e, E)) : c === "children" ? typeof E == "string" ? (n !== "textarea" || E !== "") && I(e, E) : typeof E == "number" && I(e, "" + E) : c !== "suppressContentEditableWarning" && c !== "suppressHydrationWarning" && c !== "autoFocus" && (d.hasOwnProperty(c) ? E != null && c === "onScroll" && lt("scroll", e) : E != null && V(e, c, E, p));
              }
              switch (n) {
                case "input":
                  ae(e), $e(e, s, !1);
                  break;
                case "textarea":
                  ae(e), Lt(e);
                  break;
                case "option":
                  s.value != null && e.setAttribute("value", "" + _e(s.value));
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
                  typeof l.onClick == "function" && (e.onclick = Rs);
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
        return $t(t), null;
      case 6:
        if (e && t.stateNode != null) dd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = xi(Br.current), xi(jn.current), zs(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[xn] = t, (c = s.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                Ls(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ls(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            c && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[xn] = t, t.stateNode = s;
        }
        return $t(t), null;
      case 13:
        if (ut(ft), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ct && qt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) mc(), Gi(), t.flags |= 98560, c = !1;
          else if (c = zs(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(o(318));
              if (c = t.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
              c[xn] = t;
            } else Gi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $t(t), c = !1;
          } else fn !== null && (ul(fn), fn = null), c = !0;
          if (!c) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ft.current & 1) !== 0 ? jt === 0 && (jt = 3) : hl())), t.updateQueue !== null && (t.flags |= 4), $t(t), null);
      case 4:
        return Ji(), Zo(e, t), e === null && Lr(t.stateNode.containerInfo), $t(t), null;
      case 10:
        return Co(t.type._context), $t(t), null;
      case 17:
        return Ht(t.type) && $s(), $t(t), null;
      case 19:
        if (ut(ft), c = t.memoizedState, c === null) return $t(t), null;
        if (s = (t.flags & 128) !== 0, p = c.rendering, p === null) if (s) Hr(c, !1);
        else {
          if (jt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Ws(e), p !== null) {
              for (t.flags |= 128, Hr(c, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) c = n, e = s, c.flags &= 14680066, p = c.alternate, p === null ? (c.childLanes = 0, c.lanes = e, c.child = null, c.subtreeFlags = 0, c.memoizedProps = null, c.memoizedState = null, c.updateQueue = null, c.dependencies = null, c.stateNode = null) : (c.childLanes = p.childLanes, c.lanes = p.lanes, c.child = p.child, c.subtreeFlags = 0, c.deletions = null, c.memoizedProps = p.memoizedProps, c.memoizedState = p.memoizedState, c.updateQueue = p.updateQueue, c.type = p.type, e = p.dependencies, c.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return at(ft, ft.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          c.tail !== null && dt() > er && (t.flags |= 128, s = !0, Hr(c, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = Ws(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Hr(c, !0), c.tail === null && c.tailMode === "hidden" && !p.alternate && !ct) return $t(t), null;
          } else 2 * dt() - c.renderingStartTime > er && n !== 1073741824 && (t.flags |= 128, s = !0, Hr(c, !1), t.lanes = 4194304);
          c.isBackwards ? (p.sibling = t.child, t.child = p) : (n = c.last, n !== null ? n.sibling = p : t.child = p, c.last = p);
        }
        return c.tail !== null ? (t = c.tail, c.rendering = t, c.tail = t.sibling, c.renderingStartTime = dt(), t.sibling = null, n = ft.current, at(ft, s ? n & 1 | 2 : n & 1), t) : ($t(t), null);
      case 22:
      case 23:
        return dl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && ($t(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $t(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function qm(e, t) {
    switch (xo(t), t.tag) {
      case 1:
        return Ht(t.type) && $s(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Ji(), ut(Ut), ut(Rt), Lo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ao(t), null;
      case 13:
        if (ut(ft), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Gi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ut(ft), null;
      case 4:
        return Ji(), null;
      case 10:
        return Co(t.type._context), null;
      case 22:
      case 23:
        return dl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var na = !1, It = !1, ep = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function Zi(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      pt(e, t, s);
    }
    else n.current = null;
  }
  function qo(e, t, n) {
    try {
      n();
    } catch (s) {
      pt(e, t, s);
    }
  }
  var hd = !1;
  function tp(e, t) {
    if (co = Ss, e = Uu(), no(e)) {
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
          var p = 0, y = -1, E = -1, F = 0, Y = 0, q = e, W = null;
          t: for (; ; ) {
            for (var pe; q !== n || l !== 0 && q.nodeType !== 3 || (y = p + l), q !== c || s !== 0 && q.nodeType !== 3 || (E = p + s), q.nodeType === 3 && (p += q.nodeValue.length), (pe = q.firstChild) !== null; )
              W = q, q = pe;
            for (; ; ) {
              if (q === e) break t;
              if (W === n && ++F === l && (y = p), W === c && ++Y === s && (E = p), (pe = q.nextSibling) !== null) break;
              q = W, W = q.parentNode;
            }
            q = pe;
          }
          n = y === -1 || E === -1 ? null : { start: y, end: E };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (ho = { focusedElem: e, selectionRange: n }, Ss = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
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
              var Ce = Ee.memoizedProps, yt = Ee.memoizedState, L = t.stateNode, M = L.getSnapshotBeforeUpdate(t.elementType === t.type ? Ce : mn(t.type, Ce), yt);
              L.__reactInternalSnapshotBeforeUpdate = M;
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
    return Ee = hd, hd = !1, Ee;
  }
  function Gr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var c = l.destroy;
          l.destroy = void 0, c !== void 0 && qo(t, n, c);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function ia(e, t) {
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
  function el(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function fd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, fd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xn], delete t[Or], delete t[vo], delete t[Im], delete t[Fm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function md(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function pd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || md(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function tl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Rs));
    else if (s !== 4 && (e = e.child, e !== null)) for (tl(e, t, n), e = e.sibling; e !== null; ) tl(e, t, n), e = e.sibling;
  }
  function nl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (nl(e, t, n), e = e.sibling; e !== null; ) nl(e, t, n), e = e.sibling;
  }
  var bt = null, pn = !1;
  function ei(e, t, n) {
    for (n = n.child; n !== null; ) vd(e, t, n), n = n.sibling;
  }
  function vd(e, t, n) {
    if (Dt && typeof Dt.onCommitFiberUnmount == "function") try {
      Dt.onCommitFiberUnmount(ht, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        It || Zi(n, t);
      case 6:
        var s = bt, l = pn;
        bt = null, ei(e, t, n), bt = s, pn = l, bt !== null && (pn ? (e = bt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : bt.removeChild(n.stateNode));
        break;
      case 18:
        bt !== null && (pn ? (e = bt, n = n.stateNode, e.nodeType === 8 ? po(e.parentNode, n) : e.nodeType === 1 && po(e, n), Er(e)) : po(bt, n.stateNode));
        break;
      case 4:
        s = bt, l = pn, bt = n.stateNode.containerInfo, pn = !0, ei(e, t, n), bt = s, pn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!It && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var c = l, p = c.destroy;
            c = c.tag, p !== void 0 && ((c & 2) !== 0 || (c & 4) !== 0) && qo(n, t, p), l = l.next;
          } while (l !== s);
        }
        ei(e, t, n);
        break;
      case 1:
        if (!It && (Zi(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (y) {
          pt(n, t, y);
        }
        ei(e, t, n);
        break;
      case 21:
        ei(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (It = (s = It) || n.memoizedState !== null, ei(e, t, n), It = s) : ei(e, t, n);
        break;
      default:
        ei(e, t, n);
    }
  }
  function kd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new ep()), t.forEach(function(s) {
        var l = cp.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function vn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var c = e, p = t, y = p;
        e: for (; y !== null; ) {
          switch (y.tag) {
            case 5:
              bt = y.stateNode, pn = !1;
              break e;
            case 3:
              bt = y.stateNode.containerInfo, pn = !0;
              break e;
            case 4:
              bt = y.stateNode.containerInfo, pn = !0;
              break e;
          }
          y = y.return;
        }
        if (bt === null) throw Error(o(160));
        vd(c, p, l), bt = null, pn = !1;
        var E = l.alternate;
        E !== null && (E.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) yd(t, e), t = t.sibling;
  }
  function yd(e, t) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (vn(t, e), wn(e), s & 4) {
          try {
            Gr(3, e, e.return), ia(3, e);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
          try {
            Gr(5, e, e.return);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 1:
        vn(t, e), wn(e), s & 512 && n !== null && Zi(n, n.return);
        break;
      case 5:
        if (vn(t, e), wn(e), s & 512 && n !== null && Zi(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            I(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var c = e.memoizedProps, p = n !== null ? n.memoizedProps : c, y = e.type, E = e.updateQueue;
          if (e.updateQueue = null, E !== null) try {
            y === "input" && c.type === "radio" && c.name != null && ge(l, c), tt(y, p);
            var F = tt(y, c);
            for (p = 0; p < E.length; p += 2) {
              var Y = E[p], q = E[p + 1];
              Y === "style" ? fe(l, q) : Y === "dangerouslySetInnerHTML" ? Tt(l, q) : Y === "children" ? I(l, q) : V(l, Y, q, F);
            }
            switch (y) {
              case "input":
                we(l, c);
                break;
              case "textarea":
                rt(l, c);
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
            l[Or] = c;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (vn(t, e), wn(e), s & 4) {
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
        if (vn(t, e), wn(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Er(t.containerInfo);
        } catch (Ce) {
          pt(e, e.return, Ce);
        }
        break;
      case 4:
        vn(t, e), wn(e);
        break;
      case 13:
        vn(t, e), wn(e), l = e.child, l.flags & 8192 && (c = l.memoizedState !== null, l.stateNode.isHidden = c, !c || l.alternate !== null && l.alternate.memoizedState !== null || (sl = dt())), s & 4 && kd(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (It = (F = It) || Y, vn(t, e), It = F) : vn(t, e), wn(e), s & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !Y && (e.mode & 1) !== 0) for (je = e, Y = e.child; Y !== null; ) {
            for (q = je = Y; je !== null; ) {
              switch (W = je, pe = W.child, W.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Gr(4, W, W.return);
                  break;
                case 1:
                  Zi(W, W.return);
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
                  Zi(W, W.return);
                  break;
                case 22:
                  if (W.memoizedState !== null) {
                    jd(q);
                    continue;
                  }
              }
              pe !== null ? (pe.return = W, je = pe) : jd(q);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, q = e; ; ) {
            if (q.tag === 5) {
              if (Y === null) {
                Y = q;
                try {
                  l = q.stateNode, F ? (c = l.style, typeof c.setProperty == "function" ? c.setProperty("display", "none", "important") : c.display = "none") : (y = q.stateNode, E = q.memoizedProps.style, p = E != null && E.hasOwnProperty("display") ? E.display : null, y.style.display = ue("display", p));
                } catch (Ce) {
                  pt(e, e.return, Ce);
                }
              }
            } else if (q.tag === 6) {
              if (Y === null) try {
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
              Y === q && (Y = null), q = q.return;
            }
            Y === q && (Y = null), q.sibling.return = q.return, q = q.sibling;
          }
        }
        break;
      case 19:
        vn(t, e), wn(e), s & 4 && kd(e);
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
            if (md(n)) {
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
            var c = pd(e);
            nl(e, c, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, y = pd(e);
            tl(e, y, p);
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        pt(e, e.return, E);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function np(e, t, n) {
    je = e, gd(e);
  }
  function gd(e, t, n) {
    for (var s = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, c = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || na;
        if (!p) {
          var y = l.alternate, E = y !== null && y.memoizedState !== null || It;
          y = na;
          var F = It;
          if (na = p, (It = E) && !F) for (je = l; je !== null; ) p = je, E = p.child, p.tag === 22 && p.memoizedState !== null ? Sd(l) : E !== null ? (E.return = p, je = E) : Sd(l);
          for (; c !== null; ) je = c, gd(c), c = c.sibling;
          je = l, na = y, It = F;
        }
        xd(e);
      } else (l.subtreeFlags & 8772) !== 0 && c !== null ? (c.return = l, je = c) : xd(e);
    }
  }
  function xd(e) {
    for (; je !== null; ) {
      var t = je;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              It || ia(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !It) if (n === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : mn(t.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var c = t.updateQueue;
              c !== null && jc(t, c, s);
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
                jc(t, p, n);
              }
              break;
            case 5:
              var y = t.stateNode;
              if (n === null && t.flags & 4) {
                n = y;
                var E = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    E.autoFocus && n.focus();
                    break;
                  case "img":
                    E.src && (n.src = E.src);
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
                  var Y = F.memoizedState;
                  if (Y !== null) {
                    var q = Y.dehydrated;
                    q !== null && Er(q);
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
          It || t.flags & 512 && el(t);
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
  function jd(e) {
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
  function Sd(e) {
    for (; je !== null; ) {
      var t = je;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              ia(4, t);
            } catch (E) {
              pt(t, n, E);
            }
            break;
          case 1:
            var s = t.stateNode;
            if (typeof s.componentDidMount == "function") {
              var l = t.return;
              try {
                s.componentDidMount();
              } catch (E) {
                pt(t, l, E);
              }
            }
            var c = t.return;
            try {
              el(t);
            } catch (E) {
              pt(t, c, E);
            }
            break;
          case 5:
            var p = t.return;
            try {
              el(t);
            } catch (E) {
              pt(t, p, E);
            }
        }
      } catch (E) {
        pt(t, t.return, E);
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
  var ip = Math.ceil, ra = B.ReactCurrentDispatcher, il = B.ReactCurrentOwner, ln = B.ReactCurrentBatchConfig, Ye = 0, Et = null, gt = null, At = 0, en = 0, qi = Yn(0), jt = 0, Wr = null, Si = 0, sa = 0, rl = 0, Qr = null, Wt = null, sl = 0, er = 1 / 0, $n = null, aa = !1, al = null, ti = null, oa = !1, ni = null, la = 0, Yr = 0, ol = null, ua = -1, ca = 0;
  function zt() {
    return (Ye & 6) !== 0 ? dt() : ua !== -1 ? ua : ua = dt();
  }
  function ii(e) {
    return (e.mode & 1) === 0 ? 1 : (Ye & 2) !== 0 && At !== 0 ? At & -At : Bm.transition !== null ? (ca === 0 && (ca = pu()), ca) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Eu(e.type)), e);
  }
  function kn(e, t, n, s) {
    if (50 < Yr) throw Yr = 0, ol = null, Error(o(185));
    gr(e, n, s), ((Ye & 2) === 0 || e !== Et) && (e === Et && ((Ye & 2) === 0 && (sa |= n), jt === 4 && ri(e, At)), Qt(e, s), n === 1 && Ye === 0 && (t.mode & 1) === 0 && (er = dt() + 500, Fs && Xn()));
  }
  function Qt(e, t) {
    var n = e.callbackNode;
    Bf(e, t);
    var s = gs(e, e === Et ? At : 0);
    if (s === 0) n !== null && ps(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && ps(n), t === 1) e.tag === 0 ? Dm(Ed.bind(null, e)) : uc(Ed.bind(null, e)), Om(function() {
        (Ye & 6) === 0 && Xn();
      }), n = null;
      else {
        switch (vu(s)) {
          case 1:
            n = gn;
            break;
          case 4:
            n = R;
            break;
          case 16:
            n = ke;
            break;
          case 536870912:
            n = Jt;
            break;
          default:
            n = ke;
        }
        n = Pd(n, wd.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function wd(e, t) {
    if (ua = -1, ca = 0, (Ye & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (tr() && e.callbackNode !== n) return null;
    var s = gs(e, e === Et ? At : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = da(e, s);
    else {
      t = s;
      var l = Ye;
      Ye |= 2;
      var c = Cd();
      (Et !== e || At !== t) && ($n = null, er = dt() + 500, Ei(e, t));
      do
        try {
          ap();
          break;
        } catch (y) {
          Nd(e, y);
        }
      while (!0);
      No(), ra.current = c, Ye = l, gt !== null ? t = 0 : (Et = null, At = 0, t = jt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Ba(e), l !== 0 && (s = l, t = ll(e, l))), t === 1) throw n = Wr, Ei(e, 0), ri(e, s), Qt(e, dt()), n;
      if (t === 6) ri(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !rp(l) && (t = da(e, s), t === 2 && (c = Ba(e), c !== 0 && (s = c, t = ll(e, c))), t === 1)) throw n = Wr, Ei(e, 0), ri(e, s), Qt(e, dt()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ni(e, Wt, $n);
            break;
          case 3:
            if (ri(e, s), (s & 130023424) === s && (t = sl + 500 - dt(), 10 < t)) {
              if (gs(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                zt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = mo(Ni.bind(null, e, Wt, $n), t);
              break;
            }
            Ni(e, Wt, $n);
            break;
          case 4:
            if (ri(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - _t(s);
              c = 1 << p, p = t[p], p > l && (l = p), s &= ~c;
            }
            if (s = l, s = dt() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * ip(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = mo(Ni.bind(null, e, Wt, $n), s);
              break;
            }
            Ni(e, Wt, $n);
            break;
          case 5:
            Ni(e, Wt, $n);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Qt(e, dt()), e.callbackNode === n ? wd.bind(null, e) : null;
  }
  function ll(e, t) {
    var n = Qr;
    return e.current.memoizedState.isDehydrated && (Ei(e, t).flags |= 256), e = da(e, t), e !== 2 && (t = Wt, Wt = n, t !== null && ul(t)), e;
  }
  function ul(e) {
    Wt === null ? Wt = e : Wt.push.apply(Wt, e);
  }
  function rp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var l = n[s], c = l.getSnapshot;
          l = l.value;
          try {
            if (!hn(c(), l)) return !1;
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
    for (t &= ~rl, t &= ~sa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - _t(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function Ed(e) {
    if ((Ye & 6) !== 0) throw Error(o(327));
    tr();
    var t = gs(e, 0);
    if ((t & 1) === 0) return Qt(e, dt()), null;
    var n = da(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = Ba(e);
      s !== 0 && (t = s, n = ll(e, s));
    }
    if (n === 1) throw n = Wr, Ei(e, 0), ri(e, t), Qt(e, dt()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ni(e, Wt, $n), Qt(e, dt()), null;
  }
  function cl(e, t) {
    var n = Ye;
    Ye |= 1;
    try {
      return e(t);
    } finally {
      Ye = n, Ye === 0 && (er = dt() + 500, Fs && Xn());
    }
  }
  function wi(e) {
    ni !== null && ni.tag === 0 && (Ye & 6) === 0 && tr();
    var t = Ye;
    Ye |= 1;
    var n = ln.transition, s = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = s, ln.transition = n, Ye = t, (Ye & 6) === 0 && Xn();
    }
  }
  function dl() {
    en = qi.current, ut(qi);
  }
  function Ei(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Rm(n)), gt !== null) for (n = gt.return; n !== null; ) {
      var s = n;
      switch (xo(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && $s();
          break;
        case 3:
          Ji(), ut(Ut), ut(Rt), Lo();
          break;
        case 5:
          Ao(s);
          break;
        case 4:
          Ji();
          break;
        case 13:
          ut(ft);
          break;
        case 19:
          ut(ft);
          break;
        case 10:
          Co(s.type._context);
          break;
        case 22:
        case 23:
          dl();
      }
      n = n.return;
    }
    if (Et = e, gt = e = si(e.current, null), At = en = t, jt = 0, Wr = null, rl = sa = Si = 0, Wt = Qr = null, gi !== null) {
      for (t = 0; t < gi.length; t++) if (n = gi[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, c = n.pending;
        if (c !== null) {
          var p = c.next;
          c.next = l, s.next = p;
        }
        n.pending = s;
      }
      gi = null;
    }
    return e;
  }
  function Nd(e, t) {
    do {
      var n = gt;
      try {
        if (No(), Qs.current = Zs, Ys) {
          for (var s = mt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          Ys = !1;
        }
        if (ji = 0, wt = xt = mt = null, zr = !1, Vr = 0, il.current = null, n === null || n.return === null) {
          jt = 1, Wr = t, gt = null;
          break;
        }
        e: {
          var c = e, p = n.return, y = n, E = t;
          if (t = At, y.flags |= 32768, E !== null && typeof E == "object" && typeof E.then == "function") {
            var F = E, Y = y, q = Y.tag;
            if ((Y.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var W = Y.alternate;
              W ? (Y.updateQueue = W.updateQueue, Y.memoizedState = W.memoizedState, Y.lanes = W.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var pe = Jc(p);
            if (pe !== null) {
              pe.flags &= -257, Xc(pe, p, y, c, t), pe.mode & 1 && Yc(c, F, t), t = pe, E = F;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(E), t.updateQueue = Ce;
              } else Ee.add(E);
              break e;
            } else {
              if ((t & 1) === 0) {
                Yc(c, F, t), hl();
                break e;
              }
              E = Error(o(426));
            }
          } else if (ct && y.mode & 1) {
            var yt = Jc(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), Xc(yt, p, y, c, t), wo(Xi(E, y));
              break e;
            }
          }
          c = E = Xi(E, y), jt !== 4 && (jt = 2), Qr === null ? Qr = [c] : Qr.push(c), c = p;
          do {
            switch (c.tag) {
              case 3:
                c.flags |= 65536, t &= -t, c.lanes |= t;
                var L = Wc(c, E, t);
                xc(c, L);
                break e;
              case 1:
                y = E;
                var M = c.type, O = c.stateNode;
                if ((c.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (ti === null || !ti.has(O)))) {
                  c.flags |= 65536, t &= -t, c.lanes |= t;
                  var te = Qc(c, y, t);
                  xc(c, te);
                  break e;
                }
            }
            c = c.return;
          } while (c !== null);
        }
        Md(n);
      } catch (Me) {
        t = Me, gt === n && n !== null && (gt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Cd() {
    var e = ra.current;
    return ra.current = Zs, e === null ? Zs : e;
  }
  function hl() {
    (jt === 0 || jt === 3 || jt === 2) && (jt = 4), Et === null || (Si & 268435455) === 0 && (sa & 268435455) === 0 || ri(Et, At);
  }
  function da(e, t) {
    var n = Ye;
    Ye |= 2;
    var s = Cd();
    (Et !== e || At !== t) && ($n = null, Ei(e, t));
    do
      try {
        sp();
        break;
      } catch (l) {
        Nd(e, l);
      }
    while (!0);
    if (No(), Ye = n, ra.current = s, gt !== null) throw Error(o(261));
    return Et = null, At = 0, jt;
  }
  function sp() {
    for (; gt !== null; ) Td(gt);
  }
  function ap() {
    for (; gt !== null && !vs(); ) Td(gt);
  }
  function Td(e) {
    var t = Ad(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Md(e) : gt = t, il.current = null;
  }
  function Md(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Zm(n, t, en), n !== null) {
          gt = n;
          return;
        }
      } else {
        if (n = qm(n, t), n !== null) {
          n.flags &= 32767, gt = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          jt = 6, gt = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        gt = t;
        return;
      }
      gt = t = e;
    } while (t !== null);
    jt === 0 && (jt = 5);
  }
  function Ni(e, t, n) {
    var s = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, op(e, t, n, s);
    } finally {
      ln.transition = l, et = s;
    }
    return null;
  }
  function op(e, t, n, s) {
    do
      tr();
    while (ni !== null);
    if ((Ye & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var c = n.lanes | n.childLanes;
    if (zf(e, c), e === Et && (gt = Et = null, At = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || oa || (oa = !0, Pd(ke, function() {
      return tr(), null;
    })), c = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || c) {
      c = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var y = Ye;
      Ye |= 4, il.current = null, tp(e, n), yd(n, e), Tm(ho), Ss = !!co, ho = co = null, e.current = n, np(n), Da(), Ye = y, et = p, ln.transition = c;
    } else e.current = n;
    if (oa && (oa = !1, ni = e, la = l), c = e.pendingLanes, c === 0 && (ti = null), kr(n.stateNode), Qt(e, dt()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (aa) throw aa = !1, e = al, al = null, e;
    return (la & 1) !== 0 && e.tag !== 0 && tr(), c = e.pendingLanes, (c & 1) !== 0 ? e === ol ? Yr++ : (Yr = 0, ol = e) : Yr = 0, Xn(), null;
  }
  function tr() {
    if (ni !== null) {
      var e = vu(la), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ni === null) var s = !1;
        else {
          if (e = ni, ni = null, la = 0, (Ye & 6) !== 0) throw Error(o(331));
          var l = Ye;
          for (Ye |= 4, je = e.current; je !== null; ) {
            var c = je, p = c.child;
            if ((je.flags & 16) !== 0) {
              var y = c.deletions;
              if (y !== null) {
                for (var E = 0; E < y.length; E++) {
                  var F = y[E];
                  for (je = F; je !== null; ) {
                    var Y = je;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gr(8, Y, c);
                    }
                    var q = Y.child;
                    if (q !== null) q.return = Y, je = q;
                    else for (; je !== null; ) {
                      Y = je;
                      var W = Y.sibling, pe = Y.return;
                      if (fd(Y), Y === F) {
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
                  Gr(9, c, c.return);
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
            var O = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && O !== null) O.return = p, je = O;
            else e: for (p = M; je !== null; ) {
              if (y = je, (y.flags & 2048) !== 0) try {
                switch (y.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ia(9, y);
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
          if (Ye = l, Xn(), Dt && typeof Dt.onPostCommitFiberRoot == "function") try {
            Dt.onPostCommitFiberRoot(ht, e);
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
    t = Xi(n, t), t = Wc(e, t, 1), e = qn(e, t, 1), t = zt(), e !== null && (gr(e, 1, t), Qt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) _d(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        _d(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ti === null || !ti.has(s))) {
          e = Xi(n, e), e = Qc(t, e, 1), t = qn(t, e, 1), e = zt(), t !== null && (gr(t, 1, e), Qt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function lp(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = zt(), e.pingedLanes |= e.suspendedLanes & n, Et === e && (At & n) === n && (jt === 4 || jt === 3 && (At & 130023424) === At && 500 > dt() - sl ? Ei(e, 0) : rl |= n), Qt(e, t);
  }
  function bd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = ys, ys <<= 1, (ys & 130023424) === 0 && (ys = 4194304)));
    var n = zt();
    e = Ln(e, t), e !== null && (gr(e, t, n), Qt(e, n));
  }
  function up(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), bd(e, n);
  }
  function cp(e, t) {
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
    s !== null && s.delete(t), bd(e, n);
  }
  var Ad;
  Ad = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ut.current) Gt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Gt = !1, Xm(e, t, n);
      Gt = (e.flags & 131072) !== 0;
    }
    else Gt = !1, ct && (t.flags & 1048576) !== 0 && cc(t, Bs, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ta(e, t), e = t.pendingProps;
        var l = Ki(t, Rt.current);
        Yi(t, n), l = $o(null, t, s, e, l, n);
        var c = Io();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ht(s) ? (c = !0, Is(t)) : c = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, _o(t), l.updater = qs, t.stateNode = l, l._reactInternals = t, Ko(t, s, e, n), t = Wo(null, t, s, !0, c, n)) : (t.tag = 0, ct && c && go(t), Bt(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ta(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = hp(s), e = mn(s, e), l) {
            case 0:
              t = Go(null, t, s, e, n);
              break e;
            case 1:
              t = id(null, t, s, e, n);
              break e;
            case 11:
              t = Zc(null, t, s, e, n);
              break e;
            case 14:
              t = qc(null, t, s, mn(s.type, e), n);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), Go(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), id(e, t, s, l, n);
      case 3:
        e: {
          if (rd(t), e === null) throw Error(o(387));
          s = t.pendingProps, c = t.memoizedState, l = c.element, gc(e, t), Gs(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, c.isDehydrated) if (c = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
            l = Xi(Error(o(423)), t), t = sd(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = Xi(Error(o(424)), t), t = sd(e, t, s, n, l);
            break e;
          } else for (qt = Qn(t.stateNode.containerInfo.firstChild), Zt = t, ct = !0, fn = null, n = kc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Gi(), s === l) {
              t = On(e, t, n);
              break e;
            }
            Bt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Sc(t), e === null && So(t), s = t.type, l = t.pendingProps, c = e !== null ? e.memoizedProps : null, p = l.children, fo(s, l) ? p = null : c !== null && fo(s, c) && (t.flags |= 32), nd(e, t), Bt(e, t, p, n), t.child;
      case 6:
        return e === null && So(t), null;
      case 13:
        return ad(e, t, n);
      case 4:
        return bo(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = Wi(t, null, s, n) : Bt(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), Zc(e, t, s, l, n);
      case 7:
        return Bt(e, t, t.pendingProps, n), t.child;
      case 8:
        return Bt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Bt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, c = t.memoizedProps, p = l.value, at(Ks, s._currentValue), s._currentValue = p, c !== null) if (hn(c.value, p)) {
            if (c.children === l.children && !Ut.current) {
              t = On(e, t, n);
              break e;
            }
          } else for (c = t.child, c !== null && (c.return = t); c !== null; ) {
            var y = c.dependencies;
            if (y !== null) {
              p = c.child;
              for (var E = y.firstContext; E !== null; ) {
                if (E.context === s) {
                  if (c.tag === 1) {
                    E = Rn(-1, n & -n), E.tag = 2;
                    var F = c.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var Y = F.pending;
                      Y === null ? E.next = E : (E.next = Y.next, Y.next = E), F.pending = E;
                    }
                  }
                  c.lanes |= n, E = c.alternate, E !== null && (E.lanes |= n), To(
                    c.return,
                    n,
                    t
                  ), y.lanes |= n;
                  break;
                }
                E = E.next;
              }
            } else if (c.tag === 10) p = c.type === t.type ? null : c.child;
            else if (c.tag === 18) {
              if (p = c.return, p === null) throw Error(o(341));
              p.lanes |= n, y = p.alternate, y !== null && (y.lanes |= n), To(p, n, t), p = c.sibling;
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
          Bt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, Yi(t, n), l = an(l), s = s(l), t.flags |= 1, Bt(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = mn(s, t.pendingProps), l = mn(s.type, l), qc(e, t, s, l, n);
      case 15:
        return ed(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : mn(s, l), ta(e, t), t.tag = 1, Ht(s) ? (e = !0, Is(t)) : e = !1, Yi(t, n), Hc(t, s, l), Ko(t, s, l, n), Wo(null, t, s, !0, e, n);
      case 19:
        return ld(e, t, n);
      case 22:
        return td(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Pd(e, t) {
    return Mt(e, t);
  }
  function dp(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, s) {
    return new dp(e, t, n, s);
  }
  function fl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function hp(e) {
    if (typeof e == "function") return fl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Te) return 11;
      if (e === U) return 14;
    }
    return 2;
  }
  function si(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function ha(e, t, n, s, l, c) {
    var p = 2;
    if (s = e, typeof e == "function") fl(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case $:
        return Ci(n.children, l, c, t);
      case P:
        p = 8, l |= 8;
        break;
      case K:
        return e = un(12, n, t, l | 2), e.elementType = K, e.lanes = c, e;
      case X:
        return e = un(13, n, t, l), e.elementType = X, e.lanes = c, e;
      case re:
        return e = un(19, n, t, l), e.elementType = re, e.lanes = c, e;
      case ce:
        return fa(n, l, c, t);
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
  function Ci(e, t, n, s) {
    return e = un(7, e, s, t), e.lanes = n, e;
  }
  function fa(e, t, n, s) {
    return e = un(22, e, s, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function ml(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function pl(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function fp(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = za(0), this.expirationTimes = za(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = za(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function vl(e, t, n, s, l, c, p, y, E) {
    return e = new fp(e, t, n, y, E), t === 1 ? (t = 1, c === !0 && (t |= 8)) : t = 0, c = un(3, null, null, t), e.current = c, c.stateNode = e, c.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, _o(c), e;
  }
  function mp(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function Ld(e) {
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
            if (Ht(t.type)) {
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
      if (Ht(n)) return oc(e, n, t);
    }
    return t;
  }
  function Rd(e, t, n, s, l, c, p, y, E) {
    return e = vl(n, s, !0, e, l, c, p, y, E), e.context = Ld(null), n = e.current, s = zt(), l = ii(n), c = Rn(s, l), c.callback = t ?? null, qn(n, c, l), e.current.lanes = l, gr(e, l, s), Qt(e, s), e;
  }
  function ma(e, t, n, s) {
    var l = t.current, c = zt(), p = ii(l);
    return n = Ld(n), t.context === null ? t.context = n : t.pendingContext = n, t = Rn(c, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = qn(l, t, p), e !== null && (kn(e, l, p, c), Hs(e, l, p)), p;
  }
  function pa(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Od(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function kl(e, t) {
    Od(e, t), (e = e.alternate) && Od(e, t);
  }
  function pp() {
    return null;
  }
  var $d = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function yl(e) {
    this._internalRoot = e;
  }
  va.prototype.render = yl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ma(e, t, null, null);
  }, va.prototype.unmount = yl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      wi(function() {
        ma(null, e, null, null);
      }), t[_n] = null;
    }
  };
  function va(e) {
    this._internalRoot = e;
  }
  va.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = gu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Hn.length && t !== 0 && t < Hn[n].priority; n++) ;
      Hn.splice(n, 0, e), n === 0 && Su(e);
    }
  };
  function gl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ka(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Id() {
  }
  function vp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var c = s;
        s = function() {
          var F = pa(p);
          c.call(F);
        };
      }
      var p = Rd(t, s, e, 0, null, !1, !1, "", Id);
      return e._reactRootContainer = p, e[_n] = p.current, Lr(e.nodeType === 8 ? e.parentNode : e), wi(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var y = s;
      s = function() {
        var F = pa(E);
        y.call(F);
      };
    }
    var E = vl(e, 0, !1, null, null, !1, !1, "", Id);
    return e._reactRootContainer = E, e[_n] = E.current, Lr(e.nodeType === 8 ? e.parentNode : e), wi(function() {
      ma(t, E, n, s);
    }), E;
  }
  function ya(e, t, n, s, l) {
    var c = n._reactRootContainer;
    if (c) {
      var p = c;
      if (typeof l == "function") {
        var y = l;
        l = function() {
          var E = pa(p);
          y.call(E);
        };
      }
      ma(t, p, e, l);
    } else p = vp(n, t, e, l, s);
    return pa(p);
  }
  ku = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = yr(t.pendingLanes);
          n !== 0 && (Va(t, n | 1), Qt(t, dt()), (Ye & 6) === 0 && (er = dt() + 500, Xn()));
        }
        break;
      case 13:
        wi(function() {
          var s = Ln(e, 1);
          if (s !== null) {
            var l = zt();
            kn(s, e, 1, l);
          }
        }), kl(e, 1);
    }
  }, Ka = function(e) {
    if (e.tag === 13) {
      var t = Ln(e, 134217728);
      if (t !== null) {
        var n = zt();
        kn(t, e, 134217728, n);
      }
      kl(e, 134217728);
    }
  }, yu = function(e) {
    if (e.tag === 13) {
      var t = ii(e), n = Ln(e, t);
      if (n !== null) {
        var s = zt();
        kn(n, e, t, s);
      }
      kl(e, t);
    }
  }, gu = function() {
    return et;
  }, xu = function(e, t) {
    var n = et;
    try {
      return et = e, t();
    } finally {
      et = n;
    }
  }, Cn = function(e, t, n) {
    switch (t) {
      case "input":
        if (we(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var s = n[t];
            if (s !== e && s.form === e.form) {
              var l = Os(s);
              if (!l) throw Error(o(90));
              oe(s), we(s, l);
            }
          }
        }
        break;
      case "textarea":
        rt(e, n);
        break;
      case "select":
        t = n.value, t != null && We(e, !!n.multiple, t, !1);
    }
  }, cs = cl, mr = wi;
  var kp = { usingClientEntryPoint: !1, Events: [$r, zi, Os, hi, fr, cl] }, Jr = { findFiberByHostInstance: pi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, yp = { bundleType: Jr.bundleType, version: Jr.version, rendererPackageName: Jr.rendererPackageName, rendererConfig: Jr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = fs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Jr.findFiberByHostInstance || pp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ga = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ga.isDisabled && ga.supportsFiber) try {
      ht = ga.inject(yp), Dt = ga;
    } catch {
    }
  }
  return Yt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = kp, Yt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!gl(t)) throw Error(o(200));
    return mp(e, t, null, n);
  }, Yt.createRoot = function(e, t) {
    if (!gl(e)) throw Error(o(299));
    var n = !1, s = "", l = $d;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = vl(e, 1, !1, null, null, n, !1, s, l), e[_n] = t.current, Lr(e.nodeType === 8 ? e.parentNode : e), new yl(t);
  }, Yt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = fs(t), e = e === null ? null : e.stateNode, e;
  }, Yt.flushSync = function(e) {
    return wi(e);
  }, Yt.hydrate = function(e, t, n) {
    if (!ka(t)) throw Error(o(200));
    return ya(null, e, t, !0, n);
  }, Yt.hydrateRoot = function(e, t, n) {
    if (!gl(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, c = "", p = $d;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (c = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Rd(t, null, e, 1, n ?? null, l, !1, c, p), e[_n] = t.current, Lr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new va(t);
  }, Yt.render = function(e, t, n) {
    if (!ka(t)) throw Error(o(200));
    return ya(null, e, t, !1, n);
  }, Yt.unmountComponentAtNode = function(e) {
    if (!ka(e)) throw Error(o(40));
    return e._reactRootContainer ? (wi(function() {
      ya(null, null, e, !1, function() {
        e._reactRootContainer = null, e[_n] = null;
      });
    }), !0) : !1;
  }, Yt.unstable_batchedUpdates = cl, Yt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!ka(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ya(e, t, n, !1, s);
  }, Yt.version = "18.3.1-next-f1338f8080-20240426", Yt;
}
var Hd;
function Tp() {
  if (Hd) return Sl.exports;
  Hd = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), Sl.exports = Cp(), Sl.exports;
}
var Gd;
function Mp() {
  if (Gd) return xa;
  Gd = 1;
  var r = Tp();
  return xa.createRoot = r.createRoot, xa.hydrateRoot = r.hydrateRoot, xa;
}
var _p = Mp();
const bp = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], d = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], S = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], g = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], x = {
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
  }, T = {
    rail: 46,
    wood: "#21343e",
    wire: "#8ca9b0",
    string: "#c4d2d3",
    nut: "#e2d1ad",
    markers: [3, 5, 7, 9, 12, 15, 17, 19, 21, 24]
  }, b = 0, w = T.rail, N = 42, D = 54, A = 34, V = 11, B = (b + w) / 2, z = N + (u.length - 1) * A + 30, Z = (ne) => w + ne * D, $ = (ne) => ne === 0 ? B : Z(ne) - D / 2, P = (ne) => N + ne * A;
  let K = 0;
  function G({ count: ne, cell: ae, row: oe, firstY: Se, dimmed: Ae = [] }) {
    const ye = T.rail, ge = ye + ne * ae, we = Se - oe * 0.46, $e = Se + oe * 5.46, Pe = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++K;
    let We = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${T.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${T.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${we}" width="${ne * ae}" height="${$e - we}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Xe = ye + Fe * ae, rt = Fe % 12 === 0;
      We += `<text x="${Pe(Fe)}" y="${we - 10}" fill="${rt ? "#e7c78e" : "#afc1c9"}" font-size="${rt ? 13 : 12}" font-weight="${rt ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Xe}" y1="${we}" x2="${Xe}" y2="${$e}" stroke="${T.wire}" stroke-width="2" opacity=".57"/>`;
    }
    We += `<rect x="${ye}" y="${we}" width="4" height="${$e - we}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of T.markers.filter((Xe) => Xe <= ne))
      for (const Xe of Fe % 12 ? [2.5] : [1.5, 3.5])
        We += `<circle cx="${Pe(Fe)}" cy="${Se + Xe * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Xe) => {
      const rt = Se + Xe * oe;
      We += `<line x1="${ye}" x2="${ge}" y1="${rt}" y2="${rt}" stroke="${T.string}" stroke-width="${1 + Xe * 0.32}" opacity="${Ae[Xe] ? ".35" : 0.49 + Xe * 0.06}"/>`;
    }), We;
  }
  function me(ne, ae, oe) {
    const Se = i.indexOf(r[ne][0]) + Number(oe.slice(-1)) - 1, Ae = Se % i.length, ye = o[Ae] + 12 * Math.floor(Se / i.length), ge = ne + ae - ye;
    return i[Ae] + (ge < 0 ? "♭" : "♯").repeat(Math.abs(ge));
  }
  function Te(ne) {
    return [...ne.base, ...ne.add].sort((ae, oe) => ae[0] - oe[0]);
  }
  function X(ne, ae, oe) {
    const Se = ae + (oe ? 1 : 0), Ae = m[Se % m.length], ye = Math.min(...Ae.map(([Be]) => Be)), ge = Math.max(...Ae.map(([, Be]) => Be));
    let Pe = (ne - d % 12 + 12) % 12 - (oe ? 8 : 5) + 12 * Math.floor(Se / m.length);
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
    return Te(ne).length === f;
  }
  function ce(ne, ae, oe) {
    const Se = de(ae);
    ne.querySelector('[value="3nps"]').disabled = !Se, ne.value = Se ? oe ?? "3nps" : "pentatonic";
  }
  function Q(ne, ae, oe, Se, Ae) {
    const ye = Te(ae).map(([ge]) => ge);
    return Se.map((ge) => {
      const we = ge - 1, $e = oe === "3nps" ? re(ne, we, ye) : X(ne, we, ae.base === g), Pe = Ae === void 0 ? [$e] : U($e, Ae);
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
  function J(ne, ae = !1) {
    const oe = ne === "3nps" ? f : m.length;
    return Array.from({ length: oe }, (Se, Ae) => {
      const ye = Ae + 1;
      return '<label class="box-toggle" data-box="' + ye + '"><input type="checkbox" value="' + ye + '"' + (ae && Ae === 0 ? " checked" : "") + "> Boksi " + ye + "</label>";
    }).join("");
  }
  function C(ne, ae) {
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
  function j(ne, ae) {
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
  function be(ne, ae) {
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
    const Pe = [...u].reverse(), Be = ae.filter((Ve) => Ve > 0), Fe = !Be.length || Math.max(...Be) <= 4 && (ae.includes(0) || Math.min(...Be) === 1) ? 1 : Math.min(...Be), Xe = (Ve) => 24 + Ve * 14, rt = (Ve) => 30 + (Ve - Fe) * 18 + 18 / 2, Lt = 102;
    let st = '<svg class="chord-svg" viewBox="0 0 108 ' + (Lt + 8) + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + Se + "-ote paksusta kielestä ohueen: " + ae.map((Ve) => Ve ?? "x").join(" ") + '">';
    for (let Ve = 0; Ve <= 4; Ve++)
      st += '<line class="' + (Ve === 0 && Fe === 1 ? "nut" : "fret") + '" x1="' + Xe(0) + '" y1="' + (30 + Ve * 18) + '" x2="' + Xe(5) + '" y2="' + (30 + Ve * 18) + '"/>';
    return ae.forEach((Ve, nt) => {
      st += '<line class="string" x1="' + Xe(nt) + '" y1="30" x2="' + Xe(nt) + '" y2="' + Lt + '"/>';
    }), Fe > 1 && (st += '<text class="fret-label" x="15" y="' + (rt(Fe) + 4) + '">' + Fe + "</text>"), oe && (st += '<rect class="barre" x="' + (Xe(oe.from) - 6.5) + '" y="' + (rt(oe.fret) - 6.5) + '" width="' + ((oe.to - oe.from) * 14 + 13) + '" height="13" rx="6.5"/>'), ae.forEach((Ve, nt) => {
      if (Ve === null) {
        st += '<text class="marker" x="' + Xe(nt) + '" y="22">×</text>';
        return;
      }
      const Tt = (Pe[nt] + Ve) % 12 === ne;
      if (Ve === 0) {
        st += '<circle class="open' + (Tt ? " root-open" : "") + '" cx="' + Xe(nt) + '" cy="18" r="4.5"/>';
        return;
      }
      oe && Ve === oe.fret && nt >= oe.from && nt <= oe.to && !Tt || (st += '<circle class="' + (Tt ? "root" : "tone") + '" cx="' + Xe(nt) + '" cy="' + rt(Ve) + '" r="6.5"/>');
    }), st + "</svg>";
  }
  function ie(ne, ae) {
    const oe = new URLSearchParams(location.search), Se = r.indexOf(oe.get("toonikka")), Ae = oe.get("asteikko");
    return {
      rootPC: Se === -1 ? ne : Se,
      scaleId: Object.hasOwn(x, Ae) ? Ae : ae
    };
  }
  function _e(ne, ae, oe) {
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
    const rt = Z(oe) + 2, Lt = ye ? 680 : Math.ceil(rt * 0.64), st = Se.flatMap((ue) => ue.positions), Ve = {};
    ae.base.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !1 }), ae.add.forEach(([ue, fe]) => Ve[(ne + ue) % 12] = { deg: fe, added: !0 });
    const nt = u.map((ue, fe) => !!we && we[fe] === null), Tt = !!we && Fe !== null, I = S.filter((ue, fe) => nt[fe]).reverse(), he = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
    let se = '<svg viewBox="0 0 ' + rt + " " + z + '" style="min-width:' + Lt + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (We ? "group" : "img") + '" aria-label="' + he + '">';
    if (se += G({
      count: oe,
      cell: D,
      row: A,
      firstY: N,
      dimmed: nt.map((ue) => ue && !Tt)
    }), Se.forEach(({ number: ue, positions: fe }) => {
      fe.forEach((xe) => {
        const Oe = xe.partial ? "box-highlight box-partial" : "box-highlight";
        se += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = xe.strings.find((St) => St.length), vt = ($(tt[0]) + $(tt.at(-1))) / 2;
        se += '<text class="box-number" x="' + vt + '" y="' + (z - 2) + '">' + ue + "</text>", xe.strings.forEach((St, Cn) => {
          if (!St.length) return;
          const nn = $(St[0]) - 16, Ft = $(St.at(-1)) - $(St[0]) + 32;
          se += '<rect class="box-band" x="' + nn + '" y="' + (P(Cn) - 14) + '" width="' + Ft + '" height="28" rx="14"/>';
        }), se += "</g>";
      });
    }), u.forEach((ue, fe) => {
      const xe = P(fe);
      nt[fe] && !Tt ? se += '<text class="muted-mark" x="' + B + '" y="' + (xe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : nt[fe] && Fe === 0 || (se += '<line x1="' + (b + 4) + '" y1="' + xe + '" x2="' + (w - 4) + '" y2="' + xe + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), se += '<text x="7" y="' + (xe + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[fe] + "</text>";
    }), we && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = P($e.from), fe = P($e.to), xe = Math.min(ue, fe) - 6, Oe = Math.max(ue, fe) + 6;
      se += '<rect class="barre-indicator" x="' + ($($e.fret) - 7) + '" y="' + xe + '" width="14" height="' + (Oe - xe) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return We && (se += '<g class="fret-targets">', u.forEach((ue, fe) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = xe ? S[fe] + "-kieli, " + xe + ". nauha" : "vapaa " + S[fe] + "-kieli", tt = xe ? D : w;
        se += '<rect class="fret-target" role="button" tabindex="0" data-string="' + fe + '" data-fret="' + xe + '" data-midi="' + (ue + xe) + '" aria-label="' + Oe + '" x="' + ($(xe) - tt / 2) + '" y="' + (P(fe) - A / 2) + '" width="' + tt + '" height="' + A + '" fill="transparent"/>';
      }
    }), se += "</g>"), (Be ?? []).forEach(({ string: ue, fret: fe, label: xe, kind: Oe }) => {
      se += '<g class="octave-note octave-' + Oe + '">', se += '<circle cx="' + $(fe) + '" cy="' + P(ue) + '" r="' + V + '"/>', se += '<text x="' + $(fe) + '" y="' + (P(ue) + 3.5) + '" font-size="' + (xe.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + xe + "</text>", se += "</g>";
    }), we && (se += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, fe) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = (ue + xe) % 12;
        if (!(Oe in Ve) || we && we[fe] !== xe || Ae && !st.some(({ strings: Ft }) => {
          const Tn = Ft[fe];
          return Tn.length > 0 && xe >= Tn[0] && xe <= Tn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", St = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Cn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (se += '<circle class="focus-note" cx="' + $(xe) + '" cy="' + P(fe) + '" r="14.5"/>');
        const nn = we ? ' data-string="' + (fe + 1) + '" data-fret="' + xe + '" data-degree="' + tt.deg + '"' : "";
        se += "<circle" + nn + ' cx="' + $(xe) + '" cy="' + P(fe) + '" r="' + V + '" fill="' + St + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', se += '<text x="' + $(xe) + '" y="' + (P(fe) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Cn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), we && (se += "</g>"), Tt && nt.forEach((ue, fe) => {
      if (!ue) return;
      const xe = $(Fe), Oe = P(fe);
      se += '<g class="muted-mark grip-mute" data-string="' + (fe + 1) + '" data-fret="' + Fe + '">', se += '<circle cx="' + xe + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', se += '<text x="' + xe + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', se += "</g>";
    }), se += "</svg>", se;
  }
  return {
    neckStyle: T,
    neckSurface: G,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: g,
    SCALES: x,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: C,
    triadGrips: j,
    chordGrip: be,
    renderChordDiagram: H,
    selectionFromURL: ie,
    selectionHref: _e,
    renderBoard: De,
    BOX_FRETS: h,
    supportsThreeNoteBoxes: de,
    syncBoxSystem: ce,
    fingeringBoxes: Q,
    boxOptions: J,
    revealPositions: le
  };
})();
globalThis.MusicMapFretboard = bp;
function Nl(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function Ap(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function Pp(r) {
  const i = Ap(r), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Je = (r) => (r % 12 + 12) % 12, Lp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], Rp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (r, i = !1, o = !1) => (i ? Rp : Lp)[Je(r)] + (o ? Math.floor(r / 12) - 1 : ""), ui = (r) => Ke.CHROM[Je(r)], is = (r, i, o) => Ke.noteName(Je(r), i, o);
function Op(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && Je(r) < 2 ? o - 1 : i[0] === "C" && Je(r) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], ou = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Vh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], $p = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], _i = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Ge = (r, i) => ({ string: r, fret: i, midi: Ke.OPEN_PITCHES[r] + i });
function dr(r, i, o) {
  return [...r].sort((u, d) => u - d).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (d, h) => Ge(u, i + h)));
}
const qe = (r) => `${r.string}:${r.fret}`, Mi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Kh = (r, i) => i === "maj" ? `${ui(r)}-duurisointu` : i === "min" ? `${ui(r)}-mollisointu` : `${ui(r)}7-sointu`, rs = [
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
], Wd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Uh(r, i) {
  const o = Wd[i] ?? Wd.E, u = Je(r - o.root);
  return o.frets.flatMap((d, h) => d === null ? [] : [Ge(h, d + u)]);
}
const Ea = {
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
}, $a = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, oi = (r, i, o, u) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(o, r)) : u, En = (r, i, o) => i.includes(r) ? r : o;
function Aa(r) {
  const i = { ...Ea };
  i.mode = En(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...Ea.strings]), i.min = Math.round(oi(r.min, 0, 24, i.min)), i.max = Math.round(oi(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (i[o] = r[o]);
  return i.check = En(r.check, ["class", "pitch"], i.check), i.input = En(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(oi(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Ke.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(oi(r.box, 0, 5, i.box)), i.order = En(r.order, ["random", "up", "down"], i.order), i.chord = En(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = En(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = En(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...Ea.intervals]), i.direction = En(r.direction, ["up", "down", "both"], i.direction), i.hints = En(r.hints, ["off", "always", "fade"], i.hints), i.activity = En(r.activity, ["play", "degree"], i.activity), i.minRms = oi(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = oi(r.clarity, 0.85, 0.99, i.clarity), i.stability = oi(r.stability, 120, 800, i.stability), i.cents = oi(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function Ip(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [d, h] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(d) && Object.assign(u, { [h]: o.get(d) });
  for (const [d, h] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(d) && (u[h] = Number(o.get(d)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((d) => Number(d) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [d, h] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(d) && (u[h] = o.get(d) === "1");
  if (o.has("toonikka")) {
    const d = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), h = d.charAt(0).toUpperCase() + d.slice(1), f = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Ke.CHROM.indexOf(h), f.indexOf(h), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(h));
    m >= 0 && (u.root = m);
  }
  return Aa(u);
}
function Fp(r) {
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
const bi = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Fn = (r) => r.mode === "scale" && r.order !== "random", Hh = (r) => ["note", "degree"].includes(bi(r)) ? "class" : Fn(r) ? "pitch" : r.check, ja = (r) => bi(r) === "mic", Qd = "musiikin-kartta:harjoittelu", Gh = 3, zl = () => ({ version: Gh, settings: { ...Ea }, stats: {}, recent: [], sessions: [] }), Wh = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, yn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function Dp(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => yn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || yn(r.errors)) && (r.ema === void 0 || yn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || yn(r.emaMs));
}
function Bp(r) {
  return !!r && typeof r.id == "string" && yn(r.count) && yn(r.first) && r.first <= r.count && yn(r.ms) && yn(r.at) && (r.solo === void 0 || yn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || yn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Yd(r) {
  if (!r) return zl();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((f) => !Dp(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !yn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !Bp(f)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = Aa(i.settings ?? {}), d = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  d && (u.hints = "off");
  const h = {
    version: Gh,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (d || i.notice === "hints-default") && (h.notice = "hints-default"), h;
}
const Jd = 2500, zp = 8e3, Xd = 0.3, ss = (r) => r.ema ?? r.correct / r.attempts, as = (r) => r.emaMs ?? r.totalMs / r.attempts;
function lu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (as(r) - Jd) / (zp - Jd)));
  return ss(r) * 0.65 + i * 0.35;
}
function Vp(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - lu(r)) * 3;
}
class Zd {
  constructor(i) {
    this.storage = i;
    try {
      this.data = Yd(i?.getItem(Qd) ?? null);
    } catch {
      this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.";
    }
  }
  storage;
  data = zl();
  warning = "";
  writable = !0;
  save() {
    if (this.writable)
      try {
        if (!this.storage) throw new Error("Ei tallennusta");
        this.storage.setItem(Qd, JSON.stringify(this.data)), this.warning = "";
      } catch {
        this.warning = "Selaintallennus ei onnistu. Tämän käynnin tulokset säilyvät vain sivun aukiolon ajan. Voit ladata varmuuskopion.";
      }
  }
  settings(i) {
    this.data.settings = i, this.save();
  }
  dismissNotice() {
    delete this.data.notice, this.save();
  }
  record(i) {
    if (this.data.recent.some((f) => f.id === i.id)) return;
    const o = Wh(i), u = this.data.stats[o] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, d = Number(i.first), h = {
      attempts: u.attempts + 1,
      correct: u.correct + d,
      errors: u.errors + i.errors,
      totalMs: u.totalMs + i.ms,
      lastSeen: i.at,
      ema: u.attempts ? ss(u) + Xd * (d - ss(u)) : d,
      emaMs: u.attempts ? as(u) + Xd * (i.ms - as(u)) : i.ms
    };
    Object.defineProperty(this.data.stats, o, { value: h, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, i].slice(-500), this.save();
  }
  session(i) {
    this.data.sessions = [...this.data.sessions.filter((o) => o.id !== i.id), i].slice(-200), this.save();
  }
  /** Korvaa tiedot varmuuskopiolla. Heittää virheen, jos tiedosto ei ole kelvollinen. */
  restore(i) {
    if (!i.trim()) throw new Error("Tyhjä tiedosto");
    const o = Yd(i);
    this.data = o, this.writable = !0, this.warning = "", this.save();
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    this.data = { ...zl(), settings: this.data.settings }, this.writable = !0, this.save();
  }
}
const Kp = 4e3, qd = 12, Up = 1500;
function Hp(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let d = 0;
  if (i.left < o ? d = i.left - o - qd : i.right > u && (d = i.right - u + qd), d === 0) return null;
  const h = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + d));
  return Math.abs(h - r.scrollLeft) < 1 ? null : h;
}
function Gp(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function Qh(r, i, o, { stickySelector: u, enabled: d = !0, playback: h } = {}) {
  const f = _.useRef(0), m = _.useRef(!1), k = _.useRef(""), S = _.useRef(0), v = _.useRef(h);
  _.useEffect(() => {
    const g = r.current;
    if (!g || !d) return;
    const x = () => {
      f.current = Date.now() + Kp;
    }, T = () => {
      m.current = !0, x();
    }, b = () => {
      m.current && (m.current = !1, x());
    }, w = (N) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(N.key) && x();
    };
    return g.addEventListener("pointerdown", T, { passive: !0 }), g.addEventListener("touchstart", T, { passive: !0 }), g.addEventListener("wheel", x, { passive: !0 }), g.addEventListener("keydown", w), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      g.removeEventListener("pointerdown", T), g.removeEventListener("touchstart", T), g.removeEventListener("wheel", x), g.removeEventListener("keydown", w), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [r, d]), _.useLayoutEffect(() => {
    const g = h !== void 0 && !!h && h !== v.current;
    v.current = h, g && !m.current && (f.current = 0);
  }, [h]), _.useLayoutEffect(() => {
    h === void 0 && k.current === "" && o !== "" && Date.now() - S.current > Up && !m.current && (f.current = 0), k.current !== "" && o === "" && (S.current = Date.now()), k.current = o;
    const g = r.current;
    if (!g || !d || !o || m.current || Date.now() < f.current) return;
    const x = g.querySelector(i);
    if (!x || u && x.closest(u)) return;
    const T = g.getBoundingClientRect(), b = x.getBoundingClientRect(), w = u ? g.querySelector(u) : null, N = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, D = {
      left: T.left,
      right: T.left + g.clientWidth,
      scrollLeft: g.scrollLeft,
      maxScroll: g.scrollWidth - g.clientWidth,
      stickyLeft: N
    }, A = Hp(D, b);
    if (A === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || Gp(D, b);
    typeof g.scrollTo == "function" ? g.scrollTo({ left: A, behavior: B ? "auto" : "smooth" }) : g.scrollLeft = A;
  }, [r, i, o, u, d, h]);
}
const Wp = new Set(Ke.neckStyle.markers), Qp = Ke.STRING_NAMES;
function Vl({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: Qp[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const Yh = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), Yp = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function Jh({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (o, u) => {
      const d = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: d === 0 ? "open-fret" : "", children: [
        d,
        d > 0 && d % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : Wp.has(d) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, d);
    })
  ] }) });
}
function ci({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: d, caption: h = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: k, min: S, max: v } = r, g = Math.max(1, S), x = Math.max(0, v - g + 1), T = _.useMemo(() => {
    if (!x) return "";
    const P = 46, K = Ke.neckStyle.rail + (g - 1) * P, G = Ke.neckSurface({ count: v, cell: P, row: P, firstY: P / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${x * P} ${6 * P}" preserveAspectRatio="none">${G}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [g, x, v]), b = { "--cols": x, "--neck-surface": T }, [w, N] = _.useState({ string: Math.min(...k), fret: S }), D = _.useRef(null), A = new Map(i.map((P) => [qe(P), P])), V = i.map((P) => `${qe(P)}${P.kind}`).join(",");
  _.useEffect(() => {
    if (f !== "hints") return;
    const P = D.current, K = P?.querySelector(".target, .anchor");
    P && K && !K.matches("th.open-fret") && (P.scrollLeft += K.getBoundingClientRect().left - P.getBoundingClientRect().left - P.clientWidth / 2 + K.clientWidth / 2);
  }, [V, f]), _.useEffect(() => {
    f === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [f, S, v]);
  const B = i.find((P) => P.kind === "playing");
  Qh(D, ".playing", B ? qe(B) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
  const [z, Z] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const P = D.current;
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
  }, [V, S, v]);
  const $ = k.includes(w.string) && w.fret >= S && w.fret <= v ? w : { string: Math.min(...k), fret: S };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (z.left ? " more-left" : "") + (z.right ? " more-right" : ""), children: [
    (z.left || z.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      z.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      z.left && z.right ? "molemmilla puolilla" : z.right ? "oikealla" : "vasemmalla",
      z.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: D, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: b, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        h,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(Jh, { min: g, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((P, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: Yh(K), children: [
        S > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${tn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(Vl, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        dr([K], S, v).map((G) => {
          const me = A.get(qe(G)), Te = `${tn[K]}-kieli, ${_i(G.fret)}`, X = G.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(X, { scope: G.fret === 0 ? "row" : void 0, className: `${G.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": K,
              "data-fret": G.fret,
              tabIndex: $.string === K && $.fret === G.fret ? 0 : -1,
              onFocus: () => N(G),
              onKeyDown: (re) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(re.key)) return;
                re.preventDefault();
                const U = [...k].sort((le, J) => le - J), de = U.indexOf(K), ce = re.key === "ArrowUp" ? U[Math.max(0, de - 1)] : re.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : K, Q = re.key === "Home" ? S : re.key === "End" ? v : Math.max(S, Math.min(v, G.fret + (re.key === "ArrowRight" ? 1 : re.key === "ArrowLeft" ? -1 : 0)));
                re.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Te + (me ? `, ${Yp[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => d?.(G),
              children: [
                G.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(Vl, { string: K }),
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
function Jp({ area: r, stats: i, input: o, check: u, flats: d }) {
  const { strings: h, min: f, max: m } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(Jh, { min: f, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((S, v) => /* @__PURE__ */ a.jsxs("tr", { className: h.includes(v) ? "" : "unused", style: Yh(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(Vl, { string: v }) }),
      dr([v], f, m).map((g) => {
        const x = Object.hasOwn(i, k + qe(g)) ? i[k + qe(g)] : void 0, T = lu(x), b = T === null ? "unseen" : x.attempts < 3 ? "few" : T >= 0.8 ? "strong" : T >= 0.5 ? "growing" : "weak", w = `${tn[v]}-kieli, ${_i(g.fret)}, ${ze(g.midi, d)}`, N = x ? `${Math.round(T * 100)} %, ${x.correct}/${x.attempts} heti oikein, viime aikoina ${Math.round(ss(x) * 100)} % ja ${(as(x) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${g.fret === 0 ? "open-fret " : ""}${b}`, title: `${w}: ${N}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: T === null ? "·" : x.attempts < 3 ? "?" : Math.round(T * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            w,
            ": ",
            N
          ] })
        ] }, g.fret);
      })
    ] }, v)) })
  ] }) });
}
const Xp = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Ia = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Mi[r.mode === "caged" ? "maj" : r.chord].tones, Xh = (r) => Ke.fingeringBoxes(r.root, Ke.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Ai(r) {
  if (r.mode === "caged") {
    const i = Uh(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = Xh(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function Zp(r) {
  const i = Ai(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function ls(r) {
  const i = Ai(r), o = dr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((h) => r.accidentals || ![1, 3, 6, 8, 10].includes(Je(h.midi)));
  if (r.mode === "caged") {
    const h = new Set(Uh(r.root, r.shape).map(qe));
    return o.filter((f) => h.has(qe(f)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((h) => Ia(r).some(([f]) => Je(h.midi - r.root) === f));
  if (r.mode !== "scale" || !r.box) return u;
  const d = Xh(r);
  return u.filter((h) => {
    const f = d.strings[h.string];
    return f.length > 0 && h.fret >= f[0] && h.fret <= f.at(-1);
  });
}
function Zh(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((d) => ({
    iv: d,
    direction: u,
    pairs: i.flatMap((h) => i.filter((f) => f.midi === h.midi + (u === "down" ? -d : d)).map((f) => ({ reference: h, target: f })))
  }))).filter((u) => u.pairs.length);
}
function qp(r) {
  const i = Ia(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(r.chordTone));
}
function Kl(r) {
  const i = ls(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = qp(r).filter(([d]) => !i.some((h) => Je(h.midi - r.root) === d));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, d]) => d + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !Zh(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Fn(r) && new Set(i.map((d) => d.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function ev(r, i) {
  const o = [...new Map([...i].sort((u, d) => u.midi - d.midi || u.string - d.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function qh(r) {
  return Fn(r) ? new Set(ls(r).map((i) => i.midi)).size : r.rounds;
}
function tv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function nr(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((f, m) => f + m, 0), d = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(d * r.length)];
  let h = d * u;
  for (let f = 0; f < r.length; f++)
    if (h -= i[f], h < 0) return r[f];
  return r.at(-1);
}
const eh = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function Ti(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function nv(r, i, o = {}, u, d = Math.random) {
  const h = Kl(r);
  if (h) throw new Error(h);
  const f = Hh(r), m = bi(r), k = f === "pitch", S = ($) => r.weak ? Vp(o[Wh({ input: m, check: f, hint: !1, item: $ })]) : 1, v = ($) => nr($, $.map(() => 1), d), g = ls(r), x = { check: f, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const $ = Ti(g, (G) => !!u && qe(G) === qe(u.position)), P = nr($, $.map((G) => S(`notes:${qe(G)}`)), d), K = ze(P.midi, r.flats, k);
    return {
      ...x,
      position: P,
      midi: P.midi,
      name: K,
      item: `notes:${qe(P)}`,
      prompt: `Etsi ${K} ${ou[P.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const $ = (me) => `ear-note:${Je(me.midi)}${r.reference ? ":ref" : ""}`, P = Ti(g, (me) => !!u && Je(me.midi) === Je(u.midi)), K = nr(P, P.map((me) => S($(me))), d), G = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
    return {
      ...x,
      position: K,
      midi: K.midi,
      name: ze(K.midi, r.flats),
      item: $(K),
      choices: "note",
      reference: G,
      sound: G === void 0 ? [K.midi] : [G, K.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const $ = Ti(g, (K) => !!u && K.midi === u.midi), P = nr($, $.map((K) => S(`repeat:${K.midi}`)), d);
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
    const $ = Ti(Zh(r, g), (G) => u?.interval === G.iv && u?.direction === G.direction), P = nr($, $.map((G) => S(`interval:${G.iv}:${G.direction}`)), d), K = v(Ti(P.pairs, (G) => u?.reference === G.reference.midi));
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
  const T = Ia(r);
  let b, w = 0;
  if (Fn(r)) {
    const $ = ev(r, g);
    w = $.length, b = $[i % $.length];
  } else {
    const $ = T.filter(([G]) => g.some((me) => Je(me.midi - r.root) === G)), P = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [T[i % T.length]] : T.filter(([, G]) => G.endsWith(r.chordTone)) : Ti($, ([G]) => u?.interval === G), [K] = nr(P, P.map(([G]) => S(eh(r, G))), d);
    b = v(Ti(g.filter((G) => Je(G.midi - r.root) === K), (G) => !!u && qe(G) === qe(u.position)));
  }
  const N = Je(b.midi - r.root), D = T.find(([$]) => $ === N)[1], A = is(r.root, N, D), V = k ? A + Op(b.midi, A) : A, B = r.mode === "scale" ? `${ui(r.root)}-${Ke.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${ui(r.root)}-duurisointu, ${r.shape}-muoto` : Kh(r.root, r.chord), z = r.mode !== "caged" && r.activity === "degree", Z = z ? `${B}: mikä aste on ${A}?` : w ? `${B} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % w + 1}/${w}: ${D}. aste (${V}).` : `${B}: etsi ${D}. aste${k ? ` (${V})` : ""}.`;
  return {
    ...x,
    position: b,
    midi: b.midi,
    name: V,
    item: eh(r, N),
    prompt: Z,
    degree: D,
    interval: N,
    choices: z ? "degree" : "position"
  };
}
function Ul(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? Je(r) === Je(i) : r === i);
}
function ef(r, i, o) {
  return Ul(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : Xp(r) ? ls(r).some((u) => qe(u) === qe(o)) : !0 : !1;
}
function iv(r, i) {
  const o = Ai(r);
  return dr(o.strings, o.min, o.max).filter((u) => ef(r, i, u));
}
const Pt = (r, i, o) => ({ ...r, label: i, kind: o }), rv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function sv(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, d = Ai(r), h = dr(d.strings, d.min, d.max), f = iv(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: f.map((D) => Pt(D, i.name, "answer")), text: `${i.name} on ${Vh[i.position.string]}: ${_i(i.position.fret)}.` };
    const w = h.find((D) => D.string === i.position.string), N = ze(w.midi, r.flats);
    return {
      marks: [Pt(w, N, "anchor")],
      text: `Apupiste: ${$p[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${N}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Pt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Pt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${_i(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: f.map((w) => Pt(w, ze(w.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${ou[i.position.string]}.` };
  if (r.mode === "interval") {
    const w = ze(i.reference, r.flats, !0), N = h.filter((D) => D.midi === i.reference).map((D) => Pt(D, w, "anchor"));
    return u ? {
      marks: [...N, ...f.map((D) => Pt(D, ze(D.midi, r.flats, !0), "answer"))],
      text: `${rv(rs[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${i.name}.`
    } : { marks: N, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = ls(r), k = Ia(r), S = (w) => k.find(([N]) => N === Je(w.midi - r.root))?.[1] ?? "", v = is(r.root, i.interval, i.degree), g = m.filter((w) => Je(w.midi - r.root) === 0), x = (w) => f.some((N) => qe(N) === qe(w)), T = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: m.map((w) => Pt(w, S(w), x(w) ? "answer" : "shape")), text: T } : { marks: m.map((w) => Pt(w, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const b = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const w = m.filter((N) => Je(N.midi) === Je(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : g).map((N) => Pt(N, "1", "anchor")), ...w.map((N) => Pt(N, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: w.map((N) => Pt(N, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...g.map((N) => Pt(N, "1", "anchor")), ...w.map((N) => Pt(N, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...g.filter((w) => !x(w)).map((w) => Pt(w, "1", "anchor")), ...f.map((w) => Pt(w, i.degree, "answer"))], text: T } : i.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${ui(r.root)}.` } : { marks: g.map((w) => Pt(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class av {
  constructor(i, o, u, d = () => performance.now(), h = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = d, this.random = h, this.total = qh(i);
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
      this.question = nv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = tv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    if (!(o === "degree" ? i === h.interval : o === "note" ? Ul(h.midi, i, "class") : o === "board" ? !!u && ef(this.settings, h, u) : Ul(h.midi, i, h.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const m = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: m && this.settings.mode === "notes" ? `notes:${qe(m)}` : h.item,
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
    return m ? k.position = qe(m) : this.settings.mode === "notes" && (k.position = qe(h.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function Hl(r) {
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
const Gl = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], sr = (r) => Gl.find(([i]) => i === r)?.[1] ?? r;
function Vt({ label: r, children: i }) {
  const o = _.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    _.cloneElement(i, { id: o })
  ] });
}
function th({ legend: r, name: i, value: o, options: u, onChange: d, disabled: h }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: h, children: [
    /* @__PURE__ */ a.jsx("legend", { children: r }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((f) => /* @__PURE__ */ a.jsxs("label", { className: f.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: f.value, checked: f.value === o, onChange: () => d(f.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: f.title }),
        /* @__PURE__ */ a.jsx("small", { children: f.summary })
      ] })
    ] }, f.value)) })
  ] });
}
function nh(r) {
  const i = Ai(r), o = qh(r), u = bi(r), d = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", h = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${$a[r.hints].title} · ${d} · ${Fn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${h}${f}`;
}
function ih({ s: r, change: i, locked: o, problem: u }) {
  const d = _.useId(), h = (v, g) => i({ ...r, [v]: g }), f = Ai(r), m = bi(r) === "note" || bi(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), S = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Vt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => h("mode", v.target.value), children: Gl.map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: Gl.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Vt, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => h("root", Number(v.target.value)), children: Ke.CHROM.map((v, g) => /* @__PURE__ */ a.jsx("option", { value: g, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => h("scale", v.target.value), children: Object.entries(Ke.SCALES).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: r.box, onChange: (v) => h("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: r.order, onChange: (v) => h("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => h("chord", v.target.value), children: Object.entries(Mi).map(([v, g]) => /* @__PURE__ */ a.jsx("option", { value: v, children: g.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: r.chordTone, onChange: (v) => h("chordTone", v.target.value), children: [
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
      r.mode === "caged" ? /* @__PURE__ */ a.jsx(Vt, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: r.shape, onChange: (v) => h("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Vt, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: r.activity, onChange: (v) => h("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (g) => h("intervals", g.target.checked ? [...r.intervals, v] : r.intervals.filter((x) => x !== v)) }),
        rs[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Vt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => h("direction", v.target.value), children: [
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
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...$a[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(th, { legend: "Vastaustapa", name: `${d}-input`, value: r.input, onChange: (v) => h("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Vt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: r.rounds, disabled: Fn(r), onChange: (v) => h("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !m && /* @__PURE__ */ a.jsx(Vt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Fn(r) ? "pitch" : r.check, disabled: Fn(r), onChange: (v) => h("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Vt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => h("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Fn(r) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
      f.fixed ? /* @__PURE__ */ a.jsxs("p", { className: "tools-note", "data-testid": "area-note", children: [
        f.fixed === "shape" ? `${r.shape}-muoto` : `Boksi ${r.box}`,
        " määrää harjoitusalueen: nauhat ",
        f.min,
        "–",
        f.max,
        "."
      ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("div", { className: "check-row", role: "group", "aria-label": "Nauha-alueen pikavalinnat", children: [5, 12, 24].map((v) => /* @__PURE__ */ a.jsxs("button", { type: "button", "aria-pressed": r.min === 0 && r.max === v, onClick: () => i({ ...r, min: 0, max: v }), children: [
          "Nauhat 0–",
          v,
          v === 24 ? " · koko otelauta" : ""
        ] }, v)) }),
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsx(Vt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => h("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Vt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => h("max", Number(v.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, g) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(g), onChange: (x) => h("strings", x.target.checked ? [...r.strings, g] : r.strings.filter((T) => T !== g)) }),
          g + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        S && /* @__PURE__ */ a.jsxs("label", { children: [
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
function ov(r) {
  return r && Object.hasOwn(rh, r) ? rh[r] : null;
}
const lv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function uv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: lv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function cv({ onBack: r, onNotes: i }) {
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
const dv = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Wl = 100, tf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function uu(r) {
  if (r === null || r.trim() === "") return Wl;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : Wl;
}
function hv() {
  try {
    return uu(localStorage.getItem(tf));
  } catch {
    return Wl;
  }
}
function fv(r) {
  try {
    localStorage.setItem(tf, String(uu(String(r))));
  } catch {
  }
}
function Cl(r, i, o = !0) {
  return o ? dv[r] * uu(String(i)) / 100 : 0;
}
function nf(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const rf = 0.12, mv = 2e3, sf = 3, sh = 1e-3, pv = rf, ah = 1500, vv = 4e3;
function af(r) {
  return r.readyState >= sf && !r.seeking;
}
function of(r) {
  return r.every(af);
}
function kv(r) {
  let i = 0;
  for (const o of r)
    if (!af(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function yv(r, i, o, u = {
  set: (d, h) => setTimeout(d, h),
  clear: (d) => clearTimeout(d)
}) {
  return new Promise((d) => {
    const h = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let f = !1, m = null;
    const k = u.set(() => S("aikakatkaisu"), i);
    function S(x) {
      if (!f) {
        f = !0, u.clear(k), m !== null && u.clear(m);
        for (const T of r) for (const b of h) T.removeEventListener(b, v);
        d(x);
      }
    }
    function v() {
      o() ? S("ohitettu") : r.some((x) => x.error) ? S("virhe") : of(r) && S("valmis");
    }
    const g = () => {
      v(), f || (m = u.set(g, 50));
    };
    for (const x of r) for (const T of h) x.addEventListener(T, v);
    v(), f || (m = u.set(g, 50));
  });
}
function gv(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= rf || r.seeking || r.readyState < sf ? !1 : r.msSinceLastFix >= mv;
}
const xv = 1.5, jv = 0.4, Sv = 0.5;
let Ql = null, wv = null;
function Ev(r) {
  return Ql !== null ? Ql : (wv ??= nf()) ? 0 : jv;
}
class lf {
  constructor(i = Ev()) {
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
    const f = o.currentTime - i.currentTime, m = Math.abs(f), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, S = this.lastFix.get(o);
    if (!gv({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: S === void 0 ? 1 / 0 : d - S
    }, u)) return !1;
    const v = !i.paused;
    !u && v && S !== void 0 && (this.latency = Math.min(xv, Math.max(0, this.latency - Sv * f)), Ql = this.latency);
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
function Nv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function Cv(r = Nv(), i = () => nf()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function Tv(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Mv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class _v {
  constructor(i = Mv, o = globalThis.navigator) {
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
        Tv(this.nav);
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
const bv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Av = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function oh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function uf() {
  const r = _.useRef(null), i = _.useRef(null), [o, u] = _.useState(!1), [d, h] = _.useState(!1), [f, m] = _.useState(!1), [k, S] = _.useState(0), [v, g] = _.useState(0), [x, T] = _.useState(""), b = _.useRef(new lf());
  function w(B = !1) {
    const z = r.current, Z = i.current;
    !z || !Z || !Number.isFinite(z.currentTime) || b.current.align(z, Z, B);
  }
  function N() {
    r.current?.pause(), i.current?.pause(), u(!1);
  }
  async function D() {
    const B = r.current, z = i.current;
    if (!(!B || !z)) {
      if (o) {
        N();
        return;
      }
      T(""), z.muted = !d, z.volume = 0.55, B.volume = 0.75, w(!0);
      try {
        await Promise.all(d ? [B.play(), z.play()] : [B.play()]), w(), u(!0);
      } catch {
        N(), T("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function A(B) {
    const z = r.current, Z = i.current;
    if (!(!z || !Z || !Number.isFinite(B))) {
      z.currentTime = B;
      try {
        Z.currentTime = B;
      } catch {
      }
      S(B);
    }
  }
  function V(B) {
    const z = r.current, Z = i.current;
    if (h(B), !!Z) {
      if (Z.muted = !B, !B) {
        Z.pause();
        return;
      }
      !z || !o || (w(!0), Z.play().catch(() => T("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return _.useEffect(() => {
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
              checked: f,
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
        src: bv,
        loop: f,
        onLoadedMetadata: (B) => g(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          S(B.currentTarget.currentTime), B.currentTarget.paused || w();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), S(v));
        },
        onPause: () => {
          i.current?.pause(), u(!1);
        },
        onError: () => T("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: Av,
        muted: !0,
        loop: f,
        onLoadedMetadata: () => {
          const B = r.current, z = i.current;
          B?.duration && z?.duration && Math.abs(B.duration - z.duration) > 0.15 && T("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => T("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    x && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: x }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const Pv = /audio\s*session|category/i, Lv = /fully active|not active|inactive|focus|detached/i;
function cf(r, i = globalThis.navigator) {
  const o = r;
  if (o?.name !== "InvalidStateError" || !df(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return Pv.test(u) ? !0 : !Lv.test(u);
}
function df(r) {
  return r?.audioSession;
}
function Yl(r, i) {
  try {
    return r.type = i, !0;
  } catch {
    return !1;
  }
}
function hf(r) {
  try {
    return r.type;
  } catch {
    return "";
  }
}
let Pa = null;
function lh(r) {
  r.ended || (r.ended = !0, Pa === r && (Pa = null), r.page?.removeEventListener?.("pagehide", r.leave), hf(r.session) === r.expected && Yl(r.session, !r.previous || r.previous === "play-and-record" ? "auto" : r.previous));
}
function Rv(r = globalThis.navigator, i = globalThis) {
  const o = df(r);
  if (!o) {
    let f = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      f = !0;
    }, get released() {
      return f;
    } };
  }
  let u = Pa;
  if (!u || u.ended || u.session !== o) {
    const f = { session: o, page: i, previous: hf(o), expected: "", holders: 0, ended: !1, leave: () => lh(f) };
    i?.addEventListener?.("pagehide", f.leave), u = Pa = f;
  }
  const d = u;
  d.holders++, Yl(o, "auto") && (d.expected = "auto");
  let h = !1;
  return {
    retryWithPlayAndRecord: () => h || d.ended || !Yl(o, "play-and-record") ? !1 : (d.expected = "play-and-record", !0),
    release: () => {
      h || (h = !0, !d.ended && --d.holders <= 0 && lh(d));
    },
    get released() {
      return h || d.ended;
    }
  };
}
const Ov = 4e3;
class Tl extends Error {
  name = "MicSetupError";
}
async function $v(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Tl("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = Rv();
  let d;
  try {
    d = await Iv(o, u);
  } catch (f) {
    throw u.release(), f;
  }
  if (u.released)
    throw d.getTracks().forEach((f) => f.stop()), new Tl("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let h;
  try {
    if (h = i ? i() : new AudioContext(), h.state !== "running") {
      let v;
      await Promise.race([
        h.resume(),
        new Promise((g, x) => {
          v = setTimeout(() => x(new Tl("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Ov);
        })
      ]).finally(() => clearTimeout(v));
    }
    const f = h.createMediaStreamSource(d), m = h, k = d.getAudioTracks?.()[0] ?? d.getTracks()[0], S = k?.getSettings?.() ?? {};
    return {
      context: h,
      source: f,
      stream: d,
      label: k?.label ?? "",
      deviceId: S.deviceId ?? "",
      channelCount: S.channelCount ?? 1,
      stop: () => {
        d.getTracks().forEach((v) => v.stop()), f.disconnect(), i || m.close().catch(() => {
        }), u.release();
      }
    };
  } catch (f) {
    throw d.getTracks().forEach((m) => m.stop()), i || await h?.close().catch(() => {
    }), u.release(), f;
  }
}
async function Iv(r, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(r);
  } catch (o) {
    if (!cf(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(r);
  }
}
async function Fv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Ml, uh;
function Dv() {
  if (uh) return Ml;
  uh = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const S = Math.PI * u / this.size;
      o[u] = Math.cos(S), o[u + 1] = -Math.sin(S);
    }
    this.table = o;
    for (var d = 0, h = 1; this.size > h; h <<= 1)
      d++;
    this._width = d % 2 === 0 ? d - 1 : d, this._bitrev = new Array(1 << this._width);
    for (var f = 0; f < this._bitrev.length; f++) {
      this._bitrev[f] = 0;
      for (var m = 0; m < this._width; m += 2) {
        var k = this._width - m - 2;
        this._bitrev[f] |= (f >>> m & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Ml = r, r.prototype.fromComplexArray = function(o, u) {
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
    var o = this._out, u = this._csize, d = this._width, h = 1 << d, f = u / h << 1, m, k, S = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const N = S[k];
        this._singleTransform2(m, N, h);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const N = S[k];
        this._singleTransform4(m, N, h);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      f = u / h << 1;
      var x = f >>> 2;
      for (m = 0; m < u; m += f)
        for (var T = m + x, b = m, w = 0; b < T; b += 2, w += h) {
          const N = b, D = N + x, A = D + x, V = A + x, B = o[N], z = o[N + 1], Z = o[D], $ = o[D + 1], P = o[A], K = o[A + 1], G = o[V], me = o[V + 1], Te = B, X = z, re = g[w], U = v * g[w + 1], de = Z * re - $ * U, ce = Z * U + $ * re, Q = g[2 * w], le = v * g[2 * w + 1], J = P * Q - K * le, C = P * le + K * Q, j = g[3 * w], ee = v * g[3 * w + 1], ve = G * j - me * ee, be = G * ee + me * j, H = Te + J, ie = X + C, _e = Te - J, De = X - C, ne = de + ve, ae = ce + be, oe = v * (de - ve), Se = v * (ce - be), Ae = H + ne, ye = ie + ae, ge = H - ne, we = ie - ae, $e = _e + Se, Pe = De - oe, Be = _e - Se, We = De + oe;
          o[N] = Ae, o[N + 1] = ye, o[D] = $e, o[D + 1] = Pe, o[A] = ge, o[A + 1] = we, o[V] = Be, o[V + 1] = We;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, d) {
    const h = this._out, f = this._data, m = f[u], k = f[u + 1], S = f[u + d], v = f[u + d + 1], g = m + S, x = k + v, T = m - S, b = k - v;
    h[o] = g, h[o + 1] = x, h[o + 2] = T, h[o + 3] = b;
  }, r.prototype._singleTransform4 = function(o, u, d) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = d * 2, S = d * 3, v = f[u], g = f[u + 1], x = f[u + d], T = f[u + d + 1], b = f[u + k], w = f[u + k + 1], N = f[u + S], D = f[u + S + 1], A = v + b, V = g + w, B = v - b, z = g - w, Z = x + N, $ = T + D, P = m * (x - N), K = m * (T - D), G = A + Z, me = V + $, Te = B + K, X = z - P, re = A - Z, U = V - $, de = B - K, ce = z + P;
    h[o] = G, h[o + 1] = me, h[o + 2] = Te, h[o + 3] = X, h[o + 4] = re, h[o + 5] = U, h[o + 6] = de, h[o + 7] = ce;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, d = this._width, h = 1 << d, f = u / h << 1, m, k, S = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const xe = S[k];
        this._singleRealTransform2(m, xe >>> 1, h >>> 1);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const xe = S[k];
        this._singleRealTransform4(m, xe >>> 1, h >>> 1);
      }
    var v = this._inv ? -1 : 1, g = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      f = u / h << 1;
      var x = f >>> 1, T = x >>> 1, b = T >>> 1;
      for (m = 0; m < u; m += f)
        for (var w = 0, N = 0; w <= b; w += 2, N += h) {
          var D = m + w, A = D + T, V = A + T, B = V + T, z = o[D], Z = o[D + 1], $ = o[A], P = o[A + 1], K = o[V], G = o[V + 1], me = o[B], Te = o[B + 1], X = z, re = Z, U = g[N], de = v * g[N + 1], ce = $ * U - P * de, Q = $ * de + P * U, le = g[2 * N], J = v * g[2 * N + 1], C = K * le - G * J, j = K * J + G * le, ee = g[3 * N], ve = v * g[3 * N + 1], be = me * ee - Te * ve, H = me * ve + Te * ee, ie = X + C, _e = re + j, De = X - C, ne = re - j, ae = ce + be, oe = Q + H, Se = v * (ce - be), Ae = v * (Q - H), ye = ie + ae, ge = _e + oe, we = De + Ae, $e = ne - Se;
          if (o[D] = ye, o[D + 1] = ge, o[A] = we, o[A + 1] = $e, w === 0) {
            var Pe = ie - ae, Be = _e - oe;
            o[V] = Pe, o[V + 1] = Be;
            continue;
          }
          if (w !== b) {
            var We = De, Fe = -ne, Xe = ie, rt = -_e, Lt = -v * Ae, st = -v * Se, Ve = -v * oe, nt = -v * ae, Tt = We + Lt, I = Fe + st, he = Xe + nt, se = rt - Ve, ue = m + T - w, fe = m + x - w;
            o[ue] = Tt, o[ue + 1] = I, o[fe] = he, o[fe + 1] = se;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, d) {
    const h = this._out, f = this._data, m = f[u], k = f[u + d], S = m + k, v = m - k;
    h[o] = S, h[o + 1] = 0, h[o + 2] = v, h[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, d) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = d * 2, S = d * 3, v = f[u], g = f[u + d], x = f[u + k], T = f[u + S], b = v + x, w = v - x, N = g + T, D = m * (g - T), A = b + N, V = w, B = -D, z = b - N, Z = w, $ = D;
    h[o] = A, h[o + 1] = 0, h[o + 2] = V, h[o + 3] = B, h[o + 4] = z, h[o + 5] = 0, h[o + 6] = Z, h[o + 7] = $;
  }, Ml;
}
var Bv = Dv();
const zv = /* @__PURE__ */ xp(Bv);
class qr {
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
    return new qr(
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
    return new qr(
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
    return new qr(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new zv(Uv(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function Vv(r) {
  const i = [];
  let o = !1, u = -1 / 0, d = -1;
  for (let h = 1; h < r.length - 1; h++)
    r[h - 1] <= 0 && r[h] > 0 ? (o = !0, d = h, u = r[h]) : r[h - 1] > 0 && r[h] <= 0 ? (o = !1, d !== -1 && i.push(d)) : o && r[h] > u && (u = r[h], d = h);
  return i;
}
function Kv(r, i) {
  const [o, u, d] = [r - 1, r, r + 1], [h, f, m] = [i[o], i[u], i[d]], k = h / 2 - f + m / 2, S = -(h / 2) * (u + d) + f * (o + d) - m / 2 * (o + u), v = h * u * d / 2 - f * o * d + m * o * u / 2, g = -S / (2 * k), x = k * g * g + S * g + v;
  return [g, x];
}
class es {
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
    return new es(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new es(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new es(i, (o) => Array(o));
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
    this._autocorrelator = new qr(i, o), this._nsdfBuffer = o(i);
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
    const u = Vv(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const d = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * d
    ), [f, m] = Kv(
      // @ts-expect-error resultIndex is guaranteed to be defined
      h,
      this._nsdfBuffer
    );
    return [o / f, Math.min(m, 1)];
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
function Uv(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function Hv(r) {
  const i = r * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const Gv = 0.05, Wv = 1.5;
class Qv {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, d = Hv(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let f = 0; f < (this.splitter ? h : 1); f++) {
      const m = u.createAnalyser();
      m.fftSize = d, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(d * 4)));
    }
    this.shortLength = Math.min(d, Math.max(256, Math.round(u.sampleRate * Gv))), this.detector = es.forFloat32Array(d), this.detector.minVolumeDecibels = -60;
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
  gate = new Yv();
  onset = new Jv();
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
      minFreq: f = 70,
      maxFreq: m = 1450,
      onFrame: k,
      onStableNote: S
    } = this.opts, v = this.analysers.map(($, P) => ($.getFloatTimeDomainData(this.buffers[P]), ch(this.buffers[P], this.buffers[P].length - this.shortLength))), g = v.indexOf(Math.max(...v));
    g !== this.channel && v[g] > (v[this.channel] ?? 0) * Wv && (this.channel = g);
    const x = this.buffers[this.channel], T = v[this.channel], b = Xv(x, x.length - this.shortLength), w = { rms: T, peak: b, channel: this.channel, levels: v }, N = T < u, D = this.onset.feed(T, i, u);
    if (N && ch(x, 0) < u) {
      this.gate.feed(null, i, d, !0, !1), k?.({ ...w, status: "silent" });
      return;
    }
    const [A, V] = this.detector.findPitch(x, this.mic.context.sampleRate);
    if (!isFinite(A) || V < o) {
      this.gate.feed(null, i, d, N, D), k?.({ ...w, status: N ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if (A < f || A > m) {
      this.gate.feed(null, i, d, N, D), k?.({ ...w, status: "out-of-range", frequency: A, clarity: V });
      return;
    }
    const { midi: B, cents: z } = Pp(A);
    if (Math.abs(z) > h) {
      this.gate.feed(null, i, d, N, D), k?.({ ...w, status: "off-pitch", frequency: A, clarity: V, midi: B, cents: z });
      return;
    }
    k?.({ ...w, status: "pitch", frequency: A, clarity: V, midi: B, cents: z });
    const Z = this.gate.feed(B, i, d, N, D);
    Z !== null && S?.({ midi: B, frequency: A, cents: z, clarity: V, timestamp: i, heldMs: Z.heldMs });
  }
}
class Yv {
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
    const f = o - this.current.since;
    return f < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: f });
  }
}
class Jv {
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
function Xv(r, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const d = Math.abs(r[u]);
    d > o && (o = d);
  }
  return o;
}
const cr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let ir;
function ff() {
  return (!ir || ir.state === "closed") && (ir = new AudioContext()), ir;
}
function Zv() {
  const r = ir;
  ir = void 0, r?.close().catch(() => {
  });
}
const mf = (r) => r instanceof Error ? r.name : "";
function qv(r) {
  const i = mf(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : cf(r) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class ek {
  constructor(i = (o) => $v(o, ff)) {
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
    let h, f = !1;
    try {
      h = await this.opener(i || void 0);
    } catch (m) {
      if (!i || d !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(mf(m))) throw m;
      h = await this.opener(void 0), f = !0;
    }
    if (d !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new Qv(h, { ...o });
      const m = () => {
        this.mic === h && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((S) => S.addEventListener("ended", m, { once: !0, signal: k.signal })), h.context.addEventListener?.("statechange", () => {
        h.context.state !== "running" && m();
      }, { signal: k.signal }), this.loop.start(), { label: h.label, deviceId: h.deviceId, channels: h.channelCount, sampleRate: h.context.sampleRate, fallback: f };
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
function pf(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const dh = (r) => Math.max(0, Math.min(1, (cr(r) + 60) / 60));
function tk(r) {
  const i = [...r].sort((u, d) => u - d), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function _l(r) {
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
function Fa(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class us {
  constructor(i = ff) {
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
    if (await _l(d), u !== this.token) return !1;
    const h = d.createGain();
    h.connect(d.destination), this.master = h;
    const f = Array.from({ length: 12 }, (S, v) => 1 / (v + 1) ** 1.3), m = d.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((S, v) => {
      const g = d.createOscillator(), x = d.createGain(), T = d.currentTime + 0.05 + v * 0.8;
      m ? g.setPeriodicWave(m) : g.type = "triangle", g.frequency.value = Nl(S), x.gain.setValueAtTime(0, T), x.gain.linearRampToValueAtTime(0.22, T + 0.012), x.gain.exponentialRampToValueAtTime(1e-3, T + 0.7), g.connect(x), x.connect(h), g.start(T), g.stop(T + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((S) => {
      this.settle = S, this.timer = setTimeout(() => S(!0), i.length * 800 + 350);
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
    const h = this.token, f = this.provide();
    if (await _l(f), h !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), k = f.createGain();
    k.connect(f.destination), this.master = k;
    const S = Array.from({ length: 12 }, (b, w) => 1 / (w + 1) ** 1.3), v = f.createPeriodicWave?.(
      new Float32Array([0, ...S.map(() => 0)]),
      new Float32Array([0, ...S])
    ), g = f.currentTime + 0.05;
    let x = 0;
    return i.forEach((b, w) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const N = g + b.beat * m, D = b.duration * m, A = N + Math.max(0.08, D * 0.94), V = f.createOscillator(), B = f.createGain();
      v ? V.setPeriodicWave(v) : V.type = "triangle", V.frequency.value = Nl(b.midi), B.gain.setValueAtTime(0, N), B.gain.linearRampToValueAtTime(0.22, N + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, A - 0.01), V.connect(B), B.connect(k), V.start(N), V.stop(A), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(w);
      }, 50 + b.beat * m * 1e3));
      const z = i[w + 1]?.beat ?? 1 / 0;
      d && z > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && d();
      }, 50 + b.beat * m * 1e3 + D * 1e3)), x = Math.max(x, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + x * m * 1e3 + 150);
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
    if (await _l(h), d !== this.token) return !1;
    const f = h.createGain();
    f.connect(h.destination), this.master = f;
    const m = Array.from({ length: 12 }, (w, N) => 1 / (N + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let S = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (w) => {
      d === this.token && Number.isFinite(w) && (S = 60 / Math.max(40, Math.min(140, w)));
    };
    const v = 1.6;
    let g = h.currentTime + 0.05, x = 0;
    const T = [], b = () => {
      if (d === this.token) {
        if (g < h.currentTime - 0.02) {
          const w = Math.ceil((h.currentTime - g) / S);
          g += w * S, x = (x + w) % i.length, T.length = 0;
        }
        for (; g < h.currentTime + v; ) {
          const w = i[x], N = x, D = g, A = h.createOscillator(), V = h.createGain();
          k ? A.setPeriodicWave(k) : A.type = "triangle", A.frequency.value = Nl(w), V.gain.setValueAtTime(0, D), V.gain.linearRampToValueAtTime(0.22, D + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, D + S * 0.975), A.connect(V), V.connect(f), A.start(D), A.stop(D + S * 0.985), T.push({ at: D, index: N }), g += S, x = (x + 1) % i.length;
        }
        for (; T.length && T[0].at <= h.currentTime + 0.01; ) {
          const w = T.shift();
          o?.(w.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((w) => {
      this.settle = w;
    });
  }
}
function di(r, i) {
  let o = 0;
  const u = i.map(([d, h, f]) => {
    const k = { position: d === null || h === null ? null : Ge(d, h), beat: o, duration: f };
    return o += f, k;
  });
  return { label: r, events: u, beats: o };
}
function bl(r, ...i) {
  let o = 0;
  const u = i.flatMap((d) => {
    const h = d.events.map((f) => ({ ...f, beat: f.beat + o }));
    return o += d.beats, h;
  });
  return { label: r, events: u, beats: o };
}
const hh = di("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), fh = di("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), nk = di("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), mh = di("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), ph = di("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), ik = di("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), vh = di("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), kh = di("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), rk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [hh, fh],
    whole: bl("Melodia · A + B + C", hh, fh, nk),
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
    whole: bl("Ukko Nooa · A + B", mh, ph),
    bonus: ik,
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
    whole: bl("Siirtymämelodia · A + B", vh, kh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function sk(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const yh = ["e", "B", "G", "D", "A", "E"];
function cu({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const d = rk[r], [h, f] = _.useState(i === "fingering" ? "a" : "whole"), [m, k] = _.useState(d.tempo), [S, v] = _.useState(!1), [g, x] = _.useState(!1), [T, b] = _.useState(i !== "memory"), [w, N] = _.useState(!1), [D, A] = _.useState(null), [V, B] = _.useState(""), z = _.useRef(new us()), Z = _.useRef(0);
  function $() {
    Z.current++, z.current.stop(), N(!1), A(null);
  }
  _.useEffect(() => {
    u && (u.current = $);
    const j = () => {
      document.hidden && $();
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), Z.current++, z.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const P = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: d.whole }] : [
    { id: "a", name: "Osa A", clip: d.fragments[0] },
    { id: "b", name: "Osa B", clip: d.fragments[1] },
    ...d.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: d.bonus }] : []
  ], K = P.find((j) => j.id === h) ?? P[0], G = K.clip, me = sk(G), Te = D === null ? null : me[D]?.beat ?? null, X = Te === null ? null : G.events.find((j) => j.beat === Te)?.position ?? null, re = _.useRef(null);
  Qh(re, ".melody-playing", w && Te !== null ? String(Te) : "", { enabled: S && g, playback: w });
  const U = G.beats / 4, de = [...new Map(G.events.filter((j) => j.position).map((j) => [qe(j.position), j.position])).values()], ce = de.map((j) => j.fret), Q = de.filter((j) => T || X?.string === j.string && X.fret === j.fret).map((j) => ({
    ...j,
    label: ze(j.midi),
    kind: X?.string === j.string && X.fret === j.fret ? "playing" : Je(j.midi) === d.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(de.map((j) => j.string))],
    min: Math.min(...ce),
    max: Math.max(...ce),
    fixed: "box"
  };
  async function J() {
    if (w) {
      $();
      return;
    }
    o?.();
    const j = ++Z.current;
    z.current.stop(), N(!0), A(null), B("");
    try {
      await z.current.playTimed(me, m, (ee) => {
        j === Z.current && A(ee);
      }, () => {
        j === Z.current && A(null);
      });
    } catch (ee) {
      j === Z.current && B(Fa(ee));
    } finally {
      j === Z.current && (N(!1), A(null));
    }
  }
  function C(j) {
    $(), B(""), f(j);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${d.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (j) => {
    const ee = j.currentTarget.open;
    v(ee), ee || $();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${d.title}` : `Valinnainen melodiaharjoitus · ${d.title}` }),
    S && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: P.map((j) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": K.id === j.id,
          onClick: () => C(j.id),
          children: j.name
        },
        j.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          J();
        }, children: w ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (j) => {
            $(), k(Number(j.target.value));
          }, children: [60, 75, 84, 96, 108].concat([d.tempo]).sort((j, ee) => j - ee).filter((j, ee, ve) => ve.indexOf(j) === ee).map((j) => /* @__PURE__ */ a.jsxs("option", { value: j, children: [
            j,
            " BPM"
          ] }, j)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": g, onClick: () => x((j) => !j), children: g ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      V && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: V }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && D !== null ? `Nyt soi ${ze(me[D].midi)} · ${yh[X.string]}-kieli, ${X.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(ci, { area: le, marks: Q, disabled: !0, follow: "playing", playback: w, caption: `${d.title}, ${K.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": T,
              onClick: () => b((j) => !j),
              children: T ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      g && /* @__PURE__ */ a.jsxs("div", { ref: re, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${d.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            G.events.map((j, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: j.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: j.beat % 4 === 0 ? `T${Math.floor(j.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: j.duration === 1 ? "♩" : `${j.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: yh.map((j, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: j }),
            G.events.map((ve, be) => {
              const H = ve.position?.string === ee, ie = H && Te === ve.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ve.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${H && Je(ve.position.midi) === d.tonic ? "melody-root" : ""}`,
                  "aria-label": H ? `${j}-kieli, ${ve.position.fret}. nauha, ${ze(ve.position.midi)}` : void 0,
                  children: H ? ve.position.fret : "—"
                },
                be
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
const Jl = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), vf = [...new Map(Jl.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const d = Ge(o, u);
  return [qe(d), d];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), La = [5, 4, 3, 2, 1, 0].flatMap((r) => vf.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), Xl = [
  ...La,
  ...La.slice(1, -1).reverse()
], ak = [...Xl, La[0]], gh = new Set(
  Jl[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = Ge(i, o);
    return qe(u);
  })).filter((r) => Jl[1].positions[0].strings.flatMap((i, o) => i.map((u) => qe(Ge(o, u)))).includes(r))
), ok = [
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
], kf = "musiikin-kartta:skaalapolku:bridge-1-2:v1", yf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Al = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], xh = (r) => Je(r) === 9;
function jh() {
  try {
    const r = Number(localStorage.getItem(kf));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function lk() {
  try {
    const r = Number(localStorage.getItem(yf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function uk({ onBack: r, onPosition: i }) {
  const [o, u] = _.useState(jh), [d, h] = _.useState(jh), [f, m] = _.useState(!1), [k, S] = _.useState("roots"), [v, g] = _.useState(lk), [x, T] = _.useState(null), [b, w] = _.useState(null), [N, D] = _.useState(""), A = _.useRef(new us()), V = _.useRef(0), B = _.useRef(null), z = b === null ? null : Xl[b];
  function Z() {
    B.current?.(), V.current++, A.current.stop(), T(null), w(null);
  }
  _.useEffect(() => {
    const X = () => {
      document.hidden && (V.current++, A.current.stop(), T(null), w(null));
    };
    return document.addEventListener("visibilitychange", X), () => {
      document.removeEventListener("visibilitychange", X), V.current++, A.current.stop();
    };
  }, []);
  async function $(X) {
    B.current?.();
    const re = ++V.current;
    A.current.stop(), w(null), D(""), T(X);
    try {
      X === "transition" ? await A.current.play(ok.map((U) => U.midi)) : X === "once" ? await A.current.play(ak.map((U) => U.midi)) : await A.current.loop(Xl.map((U) => U.midi), (U) => {
        re === V.current && w(U);
      }, v);
    } catch (U) {
      re === V.current && D(Fa(U));
    } finally {
      re === V.current && (T(null), w(null));
    }
  }
  function P(X) {
    const re = Math.max(40, Math.min(140, X));
    g(re), A.current.setLoopTempo(re);
    try {
      localStorage.setItem(yf, String(re));
    } catch {
    }
  }
  function K(X) {
    X > o || (Z(), h(X), m(!1), S("roots"));
  }
  function G() {
    Z();
    const X = Math.min(4, d + 1);
    if (h(X), m(!1), S("roots"), X > o) {
      u(X);
      try {
        localStorage.setItem(kf, String(X));
      } catch {
      }
    }
  }
  const me = (X, re) => d < 2 || d === 2 && f && gh.has(re) || d === 3 && (k === "all" || k === "roots" && xh(X)), Te = vf.filter((X) => me(X.midi, qe(X))).map((X) => ({
    ...X,
    label: d < 2 || d === 2 && f || d === 3 && k === "all" ? ze(X.midi) : "A",
    kind: d < 2 && z?.string === X.string && z?.fret === X.fret ? "playing" : xh(X.midi) ? "answer" : gh.has(qe(X)) ? "anchor" : "shape"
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
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Al.map((X, re) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: re === d ? "journey-step current" : "journey-step",
        "aria-current": re === d ? "step" : void 0,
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
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Al[d].title }),
        /* @__PURE__ */ a.jsx("span", { children: d === 4 ? "Valmis" : `Harjoitus ${d + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Al[d].detail }),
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
              La.length,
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
              "aria-pressed": x === "whole",
              onClick: () => x === "whole" ? Z() : void $("whole"),
              children: x === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "once",
              onClick: () => x === "once" ? Z() : void $("once"),
              children: x === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": x === "transition",
              onClick: () => x === "transition" ? Z() : void $("transition"),
              children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        d === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": f, onClick: () => m((X) => !X), children: f ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => K(1), children: "← Palaa sormitukseen" })
        ] }),
        d === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
                  onChange: () => S(X.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: X.name })
            ] }, X.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "once" ? Z() : void $("once"), children: x === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x === "transition" ? Z() : void $("transition"), children: x === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        d !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: x === "whole" ? z && d < 2 ? `Nyt soi ${ze(z.midi, !1, !0)} · ${tn[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : x === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : x === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        N && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: N }),
        /* @__PURE__ */ a.jsx(
          ci,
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
          d === 2 ? f ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : d === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (d === 1 || d === 2) && /* @__PURE__ */ a.jsx(
          cu,
          {
            pieceId: "pentatonic-bridge",
            stage: d === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: B
          },
          `bridge:${d}`
        ),
        d === 3 && /* @__PURE__ */ a.jsx(uf, {}),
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
const ts = "musiikin-kartta:skaalapolku:v1", Na = "musiikin-kartta:skaalapolku:position-2:v1", Pl = "musiikin-kartta:skaalapolku:position-3:v1", Ca = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ra = "musiikin-kartta:skaalapolku:active-position:v1", gf = "musiikin-kartta:skaalapolku:tempo:v1", ar = 75, Zl = 40, ql = 140;
function ck() {
  try {
    const r = localStorage.getItem(gf);
    if (r === null) return ar;
    const i = Number(r);
    return Number.isInteger(i) && i >= Zl && i <= ql && i % 5 === 0 ? i : ar;
  } catch {
    return ar;
  }
}
const Ll = [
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
function Nn(r = ts) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function Rl() {
  try {
    const r = localStorage.getItem(Ra);
    return r === "3" && Nn(Ca) === 4 ? 3 : Nn(ts) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function dk() {
  try {
    return Nn(Na) === 4 && localStorage.getItem(Ra) === "bridge";
  } catch {
    return !1;
  }
}
function hk({ onBack: r }) {
  const [i, o] = _.useState(Rl), [u, d] = _.useState(dk), [h, f] = _.useState(() => ({
    1: Nn(ts),
    2: Nn(Na),
    3: Nn(Pl)
  })), [m, k] = _.useState(() => Nn(Rl() === 3 ? Pl : Rl() === 2 ? Na : ts)), S = h[i], [v, g] = _.useState(!1), [x, T] = _.useState("roots"), [b, w] = _.useState(ck), [N, D] = _.useState(null), [A, V] = _.useState(null), [B, z] = _.useState(""), Z = _.useRef(new us()), $ = _.useRef(0), P = _.useRef(null);
  function K(H) {
    const ie = Math.max(Zl, Math.min(ql, H));
    w(ie), Z.current.setLoopTempo(ie);
    try {
      localStorage.setItem(gf, String(ie));
    } catch {
    }
  }
  function G() {
    P.current?.(), $.current++, Z.current.stop(), D(null), V(null);
  }
  _.useEffect(() => {
    const H = () => {
      document.hidden && ($.current++, Z.current.stop(), D(null), V(null));
    };
    return document.addEventListener("visibilitychange", H), () => {
      document.removeEventListener("visibilitychange", H), $.current++, Z.current.stop();
    };
  }, []);
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((_e) => Ge(ie, _e))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), X = [...Te, ...Te.slice(1, -1).reverse()], re = A === null ? null : X[A], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Je(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? v && Q(H) : x === "scale" || x === "roots" && Q(H), J = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && x === "scale" ? ze(H.midi) : "A",
    kind: m < 2 && re?.string === H.string && re.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function C(H) {
    P.current?.();
    const ie = ++$.current;
    Z.current.stop(), V(null), z(""), D(H);
    try {
      H === "phrase" ? await Z.current.play(U) : await Z.current.loop(X.map((_e) => _e.midi), (_e) => {
        ie === $.current && V(_e);
      }, m === 2 ? b : ar);
    } catch (_e) {
      ie === $.current && z(Fa(_e));
    } finally {
      ie === $.current && (D(null), V(null));
    }
  }
  function j() {
    G();
    const H = Math.min(4, m + 1);
    if (k(H), g(!1), T("roots"), H > S) {
      f((_e) => ({ ..._e, [i]: H }));
      const ie = i === 1 ? ts : i === 2 ? Na : Pl;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > S || (G(), k(H), g(!1), T("roots"));
  }
  function ve(H) {
    if (!(H === 2 && h[1] < 4) && !(H === 3 && Nn(Ca) < 4)) {
      G(), d(!1), o(H), k(h[H]), g(!1), T("roots"), z("");
      try {
        localStorage.setItem(Ra, String(H));
      } catch {
      }
    }
  }
  function be() {
    if (!(h[2] < 4)) {
      G(), d(!0), g(!1), z("");
      try {
        localStorage.setItem(Ra, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(uk, { onBack: r, onPosition: ve }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
          onClick: be,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 3,
          disabled: Nn(Ca) < 4,
          onClick: () => ve(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Ll.map((H, ie) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ie === m ? "journey-step current" : "journey-step",
        "aria-current": ie === m ? "step" : void 0,
        disabled: ie > S,
        onClick: () => ee(ie),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ie > S ? "🔒" : ie < S ? "✓" : ie + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: ie === 4 ? `Positio ${i} harjoiteltu` : H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : Ll[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Ll[m].detail }),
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
              disabled: b <= Zl,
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
              disabled: b >= ql,
              onClick: () => K(b + 5),
              children: "+ 5"
            }
          ),
          b !== ar && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => K(ar),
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
              "aria-pressed": N === "loop",
              onClick: () => N === "loop" ? G() : void C("loop"),
              children: N === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => N === "phrase" ? G() : void C("phrase"), children: N === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        m !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: N === "loop" ? re && m < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(re.midi, !1, !0)} · ${tn[re.string]}-kieli, nauha ${re.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        B && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: B }),
        m >= 1 && m <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          m === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => g((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Sh.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: H.value,
                    checked: x === H.value,
                    onChange: () => T(H.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: H.label })
              ] }, H.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              C("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: N, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Sh.find((H) => H.value === x).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(ci, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: N, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          cu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: G,
            stopHandleRef: P
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(uf, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: m === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : m === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : m === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: j, children: m === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      m === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => ve(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: be, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ve(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        h[1] < 4 ? "🔒 Positio 2" : h[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        h[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Nn(Ca) < 4 ? "🔒 Positio 3" : h[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const fk = ["ionian", "aeolian"], rr = {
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
}, xf = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", jf = "musiikin-kartta:moodipolku:active:v1", mk = (r) => {
  const i = rr[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, pk = (r) => [...mk(r), rr[r].positions[0]], wh = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function Ta(r) {
  try {
    const i = Number(localStorage.getItem(xf(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Eh() {
  try {
    return localStorage.getItem(jf) === "aeolian" && Ta("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function vk({ onBack: r }) {
  const [i, o] = _.useState(Eh), [u, d] = _.useState(() => ({
    ionian: Ta("ionian"),
    aeolian: Ta("aeolian")
  })), [h, f] = _.useState(() => Ta(Eh())), [m, k] = _.useState(null), [S, v] = _.useState(null), [g, x] = _.useState(!1), [T, b] = _.useState("roots"), [w, N] = _.useState(""), [D, A] = _.useState(null), [V, B] = _.useState(null), z = _.useRef(new us()), Z = _.useRef(0), $ = _.useRef(null), P = rr[i], K = pk(i), G = m === "scale" && S !== null ? K[S] : null;
  function me() {
    $.current?.(), Z.current++, z.current.stop(), k(null), v(null);
  }
  _.useEffect(() => {
    const j = () => {
      document.hidden && (Z.current++, z.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", j), () => {
      document.removeEventListener("visibilitychange", j), Z.current++, z.current.stop();
    };
  }, []);
  async function Te(j, ee, ve = !1) {
    $.current?.();
    const be = ++Z.current;
    z.current.stop(), v(null), N(""), k(j);
    try {
      const H = ve ? await z.current.loop(ee, void 0, 75) : await z.current.play(ee, (ie) => {
        be === Z.current && j === "scale" && v(ie);
      });
      return be === Z.current && H;
    } catch (H) {
      return be === Z.current && N(Fa(H)), !1;
    } finally {
      be === Z.current && (k(null), v(null));
    }
  }
  function X(j) {
    j > u[i] || (me(), f(j), A(null), B(null), x(!1), b("roots"), N(""));
  }
  function re() {
    me();
    const j = Math.min(5, h + 1);
    if (f(j), A(null), B(null), x(!1), b("roots"), j > u[i]) {
      d((ee) => ({ ...ee, [i]: j }));
      try {
        localStorage.setItem(xf(i), String(j));
      } catch {
      }
    }
  }
  function U(j) {
    if (!(j === "aeolian" && u.ionian < 5)) {
      me(), o(j), f(u[j]), A(null), B(null), x(!1), b("roots"), N("");
      try {
        localStorage.setItem(jf, j);
      } catch {
      }
    }
  }
  async function de() {
    me(), B(null), A(null);
    const j = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", rr[j].phrase) && A(j);
  }
  const ce = (j) => Je(j) === P.tonic, Q = P.positions.filter((j) => h < 2 ? !0 : h === 2 ? g && ce(j.midi) : h === 4 ? T === "all" || T === "roots" && ce(j.midi) : !1).map((j) => ({
    ...j,
    label: h === 2 || h === 4 && T === "roots" ? P.tonicName : ze(j.midi),
    kind: G?.string === j.string && G.fret === j.fret ? "playing" : ce(j.midi) ? "answer" : "shape"
  })), le = [...new Set(P.positions.map((j) => j.string))], J = Math.min(...P.positions.map((j) => j.fret)), C = Math.max(...P.positions.map((j) => j.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      me(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      fk.indexOf(i) + 1,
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
      wh.map((j, ee) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: h === ee ? "journey-step current" : "journey-step",
          "aria-current": h === ee ? "step" : void 0,
          disabled: ee > u[i],
          onClick: () => X(ee),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ee > u[i] ? "🔒" : ee < u[i] ? "✓" : ee + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: j })
          ]
        },
        j
      )),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: h === 5 ? "journey-step current" : "journey-step",
          disabled: u[i] < 5,
          "aria-current": h === 5 ? "step" : void 0,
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
              disabled: m !== null,
              onClick: () => {
                de();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          D !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Te("comparison", rr[D].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        D !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
            V === D ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            rr[D].tonicName,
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
          ].map(([j, ee]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: j,
                checked: T === j,
                onChange: () => b(j)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ee })
          ] }, j))
        ] })
      ] }),
      h === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => x((j) => !j), children: g ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      h < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? me() : void Te("scale", K.map((j) => j.midi)),
          children: m === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      h === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "accompaniment",
          onClick: () => m === "accompaniment" ? me() : void Te("accompaniment", P.accompaniment, !0),
          children: m === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      h < 2 && m === "scale" && G && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(G.midi, !1, !0),
        " · ",
        tn[G.string],
        "-kieli, nauha ",
        G.fret,
        "."
      ] }),
      h !== 3 && h !== 5 && /* @__PURE__ */ a.jsx(
        ci,
        {
          area: { strings: le, min: J, max: C, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: P.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
        cu,
        {
          pieceId: "nooa",
          stage: h === 1 ? "fingering" : "memory",
          onBeforePlay: me,
          stopHandleRef: $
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
function kk({ onBack: r }) {
  const [i, o] = _.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(hk, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(vk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const Zr = [0, 2, 4, 5, 7, 9, 11], Sa = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function yk({ onBack: r }) {
  const [i, o] = _.useState(0), [u, d] = _.useState([]), [h, f] = _.useState(!1), [m, k] = _.useState(""), [S, v] = _.useState(0), g = i >= Zr.length, x = Zr[Math.min(i, Zr.length - 1)], T = dr(Sa.strings, Sa.min, Sa.max).filter((z) => Je(z.midi) === x), b = T.filter((z) => !u.includes(qe(z))), w = b.length === 0 && !g, N = !w && h ? b[0] : void 0, D = [
    ...T.filter((z) => u.includes(qe(z))).map((z) => ({ ...z, kind: "answer", label: ze(z.midi) })),
    ...N ? [{ ...N, kind: "anchor", label: "?" }] : []
  ];
  function A(z) {
    if (g || w) return;
    const Z = qe(z);
    if (Je(z.midi) !== x) {
      v((K) => K + 1), k(`Valitsit sävelen ${ze(z.midi)}. Etsi ${ze(x)}.`);
      return;
    }
    if (u.includes(Z)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const $ = [...u, Z];
    d($), f(!1);
    const P = T.length - $.length;
    k(P ? `Oikein! ${ze(x)} löytyi ${tn[z.string]}-kieleltä (${_i(z.fret)}). Vielä ${P}.` : `Löysit kaikki ${T.length} ${ze(x)}-säveltä tällä alueella.`);
  }
  function V() {
    w && (o((z) => z + 1), d([]), f(!1), k(""));
  }
  function B() {
    o(0), d([]), f(!1), k(""), v(0);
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
        S ? `Vääriä valintoja yhteensä ${S}.` : "Kaikki valinnat osuivat oikeaan."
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
          Zr.length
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
        T.length
      ] }),
      /* @__PURE__ */ a.jsx(
        ci,
        {
          area: Sa,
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
          children: m
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !w && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": h,
            onClick: () => f((z) => !z),
            children: h ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        w && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: V, children: i === Zr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const gk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Ol = ["C", "G", "D", "Em"], Nh = ["C", "G", "D", "Em", "Am", "E", "A"], xk = { min: 0, max: 3, fixed: "" };
function Ch(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function jk({ onBack: r }) {
  const [i, o] = _.useState(4), [u, d] = _.useState(() => Ch(Ol)), [h, f] = _.useState(0), [m, k] = _.useState(null), [S, v] = _.useState([]), [g, x] = _.useState(0), T = h >= u.length, b = gk[u[Math.min(h, u.length - 1)]], w = i === 4 ? Ol : Nh, N = b.frets.flatMap(($, P) => $ === null ? [] : [P]), D = b.frets.flatMap(($, P) => $ === null ? [P] : []), A = { ...xk, strings: N }, V = b.frets.flatMap(($, P) => $ === null ? [] : [{
    ...Ge(P, $),
    kind: $ === 0 ? "anchor" : "shape",
    label: $ === 0 ? "○" : "●"
  }]);
  function B($ = i) {
    o($), d(Ch($ === 4 ? Ol : Nh)), f(0), k(null), v([]), x(0);
  }
  function z($) {
    m || T || S.includes($) || ($ === b.name ? k($) : (v((P) => [...P, $]), x((P) => P + 1)));
  }
  function Z() {
    m && (f(($) => $ + 1), k(null), v([]));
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
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: T ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
        ci,
        {
          area: A,
          marks: V,
          mutedStrings: D,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: w.map(($) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: m === $ ? "right" : S.includes($) ? "wrong" : "",
          disabled: !!m || S.includes($),
          "aria-pressed": m === $,
          onClick: () => z($),
          children: $
        },
        $
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: m ? "feedback good" : S.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: m ? `Oikein! Tämä on ${b.name}-sointu.` : S.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: h === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ne = (r, i) => ({ first: r, ...i ? { second: i } : {} }), or = () => [
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("B♭", "F"),
  Ne("Gm"),
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("E♭", "F"),
  Ne("Gm")
], lr = () => [
  Ne("B♭", "F"),
  Ne("Gm", "Dm"),
  Ne("E♭", "F"),
  Ne("Gm", "Dm")
], ur = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], Sf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Sk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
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
    bars: [...lr(), Ne("E♭"), { ...Ne("E♭"), passingBass: "F" }],
    lyrics: ur,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ne("Gm", "F"), Ne("Gm")] },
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
    bars: [...lr(), Ne("E♭"), Ne("F")],
    lyrics: ur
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
    bars: or(),
    lyrics: Sf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...lr(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ur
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
], wk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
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
    bars: [...lr(), Ne("E♭"), Ne("E♭")],
    lyrics: ur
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
    bars: [...lr(), Ne("E♭"), Ne("F")],
    lyrics: ur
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
    bars: or(),
    lyrics: Sf
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...lr(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ur
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ne("E♭", "F"), Ne("Gm", "F"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], hr = {
  acoustic: Sk,
  normal: wk
}, Ek = "normal", eu = "yksi-sointu-kaksi-askelta", du = {
  acoustic: eu + "-akustinen",
  normal: eu + "-normaali"
}, wf = (r) => r === eu || Object.values(du).includes(r ?? "");
function Nk(r) {
  const i = Object.entries(du).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const Ck = (r) => du[r], Th = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function hu(r, i = "acoustic") {
  const o = hr[i], u = o[r], d = o[r + 1];
  return d ? (d.start - u.start) / u.bars.length : 240 / 69;
}
function fu(r, i = "acoustic") {
  const o = hr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let d = 0;
  for (let g = 1; g < o.length && !(u < o[g].start); g++)
    d = g;
  const h = o[d];
  let f = 0;
  for (; f + 1 < h.bars.length && u >= os(d, f + 1, i); )
    f++;
  const m = os(d, f, i), k = hu(d, i) / 4;
  let S = 1;
  for (; S < 4 && u >= m + S * k; ) S++;
  const v = h.bars[f];
  return {
    section: h,
    sectionIndex: d,
    barIndex: f,
    beat: S,
    chord: v.second && S >= 3 ? v.second : v.first
  };
}
function os(r, i, o = "acoustic") {
  return hr[o][r].start + hu(r, o) * i;
}
function Tk(r) {
  return hr[r].flatMap((i, o) => i.bars.flatMap((u, d) => {
    const h = os(o, d, r), f = { section: i, sectionIndex: o, barIndex: d, part: "first", chord: u.first, time: h };
    if (!u.second) return [f];
    const m = hu(o, r) / 2;
    return [f, { ...f, part: "second", chord: u.second, time: h + m }];
  }));
}
function Mk(r, i = "acoustic", o = !1) {
  const u = hr[i], d = fu(r, i), h = d.section.bars[d.barIndex], f = d.beat >= 3 && h.second ? "second" : "first", m = Tk(i), k = m.findIndex((T) => T.sectionIndex === d.sectionIndex && T.barIndex === d.barIndex && T.part === f), v = [
    ...m.slice(k + 1).map((T) => ({ ...T, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((T) => ({ ...T, wrapped: !0 })) : []
  ].find((T) => T.chord !== d.chord) ?? null;
  let g = null;
  const x = d.sectionIndex === u.length - 1;
  if (d.barIndex === d.section.bars.length - 1 && (!x || o)) {
    const T = x ? 0 : d.sectionIndex + 1, b = u[T], w = b.bars[0].first;
    g = {
      section: b,
      sectionIndex: T,
      firstChord: w,
      wrapped: x,
      continues: w === (h.second ?? h.first)
    };
  }
  return { nextChord: v, nextSection: g };
}
function _k(r) {
  const i = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let d = 0, h = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * f);
    (k < h || k === h && f >= u - f) && (d = m, h = k), m < i.length && (f += o(i[m]));
  }
  return [i.slice(0, d), i.slice(d)];
}
const tu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], Ef = "musiikin-kartta:kappale-sointuvihjeet:v1", Ma = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Mh = {
  showChords: !0,
  level: 0,
  fadeOrder: Ma
};
function wa(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function _h(r) {
  if (!r) return { ...Mh, fadeOrder: { ...Ma } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, d = { ...Ma }, h = o.fadeOrder;
    if (h && typeof h == "object") {
      const f = h;
      for (const m of tu)
        [1, 2, 3, 4].includes(f[m]) && (d[m] = f[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: d
    };
  } catch {
    return { ...Mh, fadeOrder: { ...Ma } };
  }
}
function bk() {
  try {
    return _h(localStorage.getItem(Ef));
  } catch {
    return _h(null);
  }
}
const Ak = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Pk(r) {
  const i = Ak.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", d = ""] = i;
  return o + "5" + u + d;
}
const Lk = (r, i) => i === "power" ? Pk(r) : r, Rk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Ok = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function $k({ version: r, position: i, loop: o = !1, onSeek: u }) {
  const [d, h] = _.useState(bk), [f, m] = _.useState(null), [k, S] = _.useState(!1), [v, g] = _.useState("full"), x = (U) => Lk(U, v), T = hr[r], b = fu(i, r), { section: w, sectionIndex: N, barIndex: D, beat: A, chord: V } = b, B = A >= 3 && w.bars[D].second ? "second" : "first", z = (U, de, ce) => `${r}:${U}:${de}:${ce}`, Z = (U, de) => z(w.id, U, de), $ = Z(D, B), P = wa(V, d), K = P && f === $, G = (U, de, ce) => !wa(U, d) || f === Z(de, ce), me = d.showChords && d.level === 0, Te = tu.filter((U) => wa(U, d)).length, { nextSection: X } = Mk(i, r, o), re = !!X && wa(X.firstChord, d);
  return _.useEffect(() => {
    m(null);
  }, [$]), _.useEffect(() => {
    try {
      localStorage.setItem(Ef, JSON.stringify(d));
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
              h((de) => ({ ...de, showChords: U.target.checked })), m(null);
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
            onChange: (U) => S(U.target.checked)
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
              h((ce) => ({ ...ce, level: de })), m(null);
            },
            children: Rk.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    d.showChords && d.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: tu.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
        U,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: d.fadeOrder[U],
            onChange: (de) => {
              const ce = Number(de.target.value);
              h((Q) => ({ ...Q, fadeOrder: { ...Q.fadeOrder, [U]: ce } })), m(null);
            },
            children: Ok.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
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
              const de = T.find((ce) => ce.id === U.target.value);
              de && u(de.start);
            },
            children: T.map((U) => /* @__PURE__ */ a.jsxs("option", { value: U.id, children: [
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
          /* @__PURE__ */ a.jsx("strong", { children: P && !K ? "?" : x(V) }),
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
              onClick: () => m(K ? null : $),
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
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": w.title + ": tahdit", children: w.bars.map((U, de) => {
      const ce = de === D, Q = ce && (A < 3 || !U.second), le = ce && A >= 3 && !!U.second, J = G(U.first, de, "first"), C = U.second ? G(U.second, de, "second") : !1, j = (J ? x(U.first) : "sointu piilossa") + (U.second ? " " + (C ? x(U.second) : "sointu piilossa") : "") + (me && U.passingBass ? " (basson kulku " + U.passingBass + ")" : "") + (me && U.possibleChord ? " (" + x(U.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + j + ". Siirry kohtaan " + Th(os(N, de, r)),
          onClick: () => u(os(N, de, r)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              de + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && J ? "now" : "", children: J ? x(U.first) : "?" }),
              U.second && /* @__PURE__ */ a.jsx("strong", { className: le && C ? "now" : "", children: C ? x(U.second) : "?" })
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
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: _k(T).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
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
const Oa = 7, Ik = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, $l = [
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
    scale: Ik,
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
function Fk(r) {
  return Ke.scaleNotes(r).map(([i, o]) => Ke.noteName(Oa, i, o));
}
const Nf = (r) => r === "pentatonic" ? 5 : 7;
function Dk(r, i, o) {
  const u = i.filter((m) => m >= 1 && m <= Nf(r.system)), d = Ke.fingeringBoxes(Oa, r.scale, r.system, u, o);
  if (r.id !== "blues") return d;
  const h = r.scale.add.map(([m]) => (Oa + m) % 12), f = (m, k) => k >= 0 && k <= o && h.includes((Ke.OPEN_PITCHES[m] + k) % 12);
  return d.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const S = k.strings.map((g, x) => {
      if (!g.length) return g;
      const T = g[g.length - 1];
      return f(x, T + 1) ? [...g.slice(0, -1), T + 1] : g;
    }), v = S.flat();
    return { ...k, strings: S, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const bh = 17;
function Bk({ open: r }) {
  const [i, o] = _.useState("mp"), [u, d] = _.useState({ pentatonic: [], "3nps": [] }), [h, f] = _.useState(!1), [m, k] = _.useState(!1), S = _.useRef(null), v = $l.find((N) => N.id === i) ?? $l[0], g = u[v.system], x = Dk(v, g, bh), T = x.some((N) => N.positions.length > 0), b = Ke.renderBoard(Oa, v.scale, bh, {
    automatic: !0,
    boxes: x,
    onlyBoxNotes: T && h,
    label: v.title + (g.length ? ", " + g.map((N) => "boksi " + N).join(", ") : "")
  });
  _.useEffect(() => {
    const N = S.current;
    !N || !r || x.length === 1 && Ke.revealPositions(N, ".box-highlight");
  }, [b, r]);
  function w(N, D) {
    d((A) => ({ ...A, [v.system]: D ? [...A[v.system], N].sort((V, B) => V - B) : A[v.system].filter((V) => V !== N) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (N) => o(N.target.value), children: $l.map((N) => /* @__PURE__ */ a.jsx("option", { value: N.id, children: N.title }, N.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Fk(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: S,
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
      /* @__PURE__ */ a.jsx("summary", { onClick: (N) => {
        N.preventDefault(), k((D) => !D);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Nf(v.system) }, (N, D) => D + 1).map((N) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": N, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: N,
            checked: g.includes(N),
            onChange: (D) => w(N, D.target.checked)
          }
        ),
        " Boksi ",
        N
      ] }, v.system + N)) }),
      /* @__PURE__ */ a.jsxs("label", { className: "box-toggle box-filter", children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            checked: T && h,
            disabled: !T,
            onChange: (N) => f(N.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: T ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const Ct = ["backing", "guitar", "vocals"], zk = 0.05, Vk = 5e-3;
function Kk(r) {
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
const li = 1152, Uk = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], Hk = [44100, 48e3, 32e3];
function _a(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, d = 0, h = i;
  for (; h + 4 <= r.length && r[h] === 255 && (r[h + 1] & 224) === 224; ) {
    const T = r[h + 1], b = r[h + 2], w = r[h + 3];
    if ((T >> 3 & 3) !== 3 || (T >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const N = Uk[b >> 4 & 15] * 1e3, D = Hk[b >> 2 & 3];
    if (!N || !D) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${h}`);
    const A = Math.floor(144 * N / D) + (b >> 1 & 1);
    if (h + A > r.length) break;
    if (!u)
      u = D, d = (w >> 6 & 3) === 3 ? 1 : 2;
    else if (D !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(h), h += A;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, k = 0;
  const S = o[0] + 4 + (d === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(S, S + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const T = r[S + 7], b = S + 8 + (T & 1 ? 4 : 0) + (T & 2 ? 4 : 0) + (T & 4 ? 100 : 0) + (T & 8 ? 4 : 0), w = r.subarray(b, b + 4);
    if (b + 24 <= o[1] && w.length === 4 && [...w].every((N) => N >= 32 && N < 127)) {
      const N = b + 21;
      f = r[N] << 4 | r[N + 1] >> 4, m = (r[N + 1] & 15) << 8 | r[N + 2];
    }
  }
  const g = Uint32Array.from(o.slice(k)), x = Math.max(0, g.length * li - f - m);
  return { sampleRate: u, channels: d, frameOffsets: g, dataEnd: h, delay: f, padding: m, length: x };
}
const Cf = 2, Gk = 1;
function Il(r, i, o, u = 0) {
  const d = i + r.delay, h = d + o, f = r.frameOffsets.length, m = Math.max(0, Math.floor(d / li) - Cf), k = Math.min(f, Math.ceil(h / li) + Gk + Math.ceil(u / li));
  return { firstFrame: m, endFrame: k, skip: d - m * li + u };
}
const Wk = [[100, 160], [1e3, 1060], [3e3, 3060]], ns = 2048, In = (Cf + 1) * li;
function Tf(r) {
  if (r.length < In + ns) return !1;
  let i = 0;
  for (let o = In; o < In + ns; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function Qk(r, i, o, u, d = 1700) {
  if (!Tf(i)) return null;
  const h = u * li - o.delay;
  let f = null, m = 1 / 0;
  for (let S = 0; S <= d; S++) {
    const v = h - S;
    if (v + In < 0 || v + In + ns > r.length) continue;
    let g = 0;
    for (let x = In; x < In + ns && g < m; x += 8) g = Math.max(g, Math.abs(i[x] - r[v + x]));
    g < m && (m = g, f = S);
  }
  if (f === null) return null;
  let k = 0;
  for (let S = In; S < In + ns; S++) k = Math.max(k, Math.abs(i[S] - r[h - f + S]));
  return k <= 1e-4 ? f : null;
}
function Fl(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function Yk(r, i) {
  let o;
  try {
    o = _a(r);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const d = u[0], h = u[1] - d;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== h) return null;
  const f = Math.floor((i - d) / h);
  if (f < u.length || d + f * h !== i) return null;
  const m = new Uint32Array(f);
  for (let k = 0; k < f; k++) m[k] = d + k * h;
  return { ...o, frameOffsets: m, dataEnd: i, length: Math.max(0, f * li - o.delay - o.padding) };
}
function Jk(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class Xk {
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
          o?.removeEventListener("abort", f), u();
        },
        reject: (m) => {
          o?.removeEventListener("abort", f), d(m);
        }
      }, f = () => {
        this.waiters = this.waiters.filter((m) => m !== h), h.reject(o.reason);
      };
      this.waiters.push(h), o?.addEventListener("abort", f, { once: !0 });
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
const Ah = 16, Zk = 0.8;
function qk(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], d = (r.total - u) / i, h = u + d * Ah + 4 * (o.frameOffsets[1] - u);
  if (r.received < h) return !1;
  const f = r.rate();
  if (f === null) return !1;
  const m = r.total - Zk * f * Math.max(0, i - Ah);
  return r.received >= m;
}
const ey = 10, Ph = 4, ty = 6, ny = 400, iy = 256, ry = 480;
class Lh extends Error {
}
class Rh extends Error {
}
const Mf = (r, i) => i ? Mf(i, r % i) : r, Oh = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class Dl {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((h, f) => fetch(h, f)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((h, f) => setInterval(h, f)), this.clearIntervalImpl = o.clearInterval ?? ((h) => clearInterval(h)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((h) => new Promise((f) => setTimeout(f, h)));
    const u = {}, d = {};
    for (const h of Ct)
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
    return this.slots.reduce((i, o) => i + Ct.reduce((u, d) => {
      const h = o.buffers[d];
      return u + h.length * h.numberOfChannels * 4;
    }, 0), 0);
  }
  /** Ladatut pakatut MP3-tavut. */
  get compressedBytes() {
    return this.data ? Ct.reduce((i, o) => i + this.data[o].bytes.byteLength, 0) : 0;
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
      const f = {};
      if (this.progressive) {
        const x = await this.loadProgressive(i, u, h);
        if (!d()) return "peruttu";
        Object.assign(f, x);
      } else {
        const x = await Promise.all(Ct.map(async (T) => {
          const b = await this.fetchImpl(i[T], { signal: u.signal });
          if (!b.ok) throw new Error(`${T}: HTTP ${b.status}`);
          const w = new Uint8Array(await b.arrayBuffer());
          return this.record("ladattu", { track: T, bytes: w.byteLength, kesto: Math.round(this.now() - h) }), w;
        }));
        if (!d()) return "peruttu";
        Ct.forEach((T, b) => {
          f[T] = { bytes: x[b], layout: _a(x[b]) };
        }), this.setState("puretaan");
      }
      if (new Set(Ct.map((x) => f[x].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = f.backing.layout.sampleRate, S = Math.max(...Ct.map((x) => f[x].layout.channels));
      (k !== this.rate || S !== this.channels) && (this.slots = []), this.rate = k, this.channels = S;
      const v = this.grid;
      if (v > ry) throw new Rh(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...Ct.map((x) => f[x].layout.length)) / v) * v, this.data = f, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(f, d), !d()) return "peruttu";
      const g = await this.obtain(0);
      if (!d()) return "peruttu";
      if (!g) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((x) => qk(x, this.duration)); ) {
          const x = this.streams.find((T) => T.error);
          if (x) throw x.error;
          if (await this.sleep(100), !d()) return "peruttu";
        }
        this.record("alku-valmis", { tavut: this.streams.map((x) => x.received), kesto: Math.round(this.now() - h) });
      }
      return this.controller = null, this.record("valmis", {
        kesto: Math.round(this.now() - h),
        bytes: this.bufferBytes,
        compressed: this.compressedBytes,
        duration: this.duration,
        sampleRate: k
      }), this.setState("valmis"), "valmis";
    } catch (f) {
      return d() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = f instanceof Error ? f.message : String(f), this.errorKind = f instanceof Lh ? "kalibrointi" : f instanceof Rh ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    for (const i of Ct)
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
    }, ny), this.pump(), !0;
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
    const u = this.context.currentTime * this.context.sampleRate, d = o.items.findIndex((h, f) => f > 0 && h.timelineStart === 0 && h.frame > u);
    if (d > 0) {
      const h = o.items.splice(d);
      for (const f of h) this.stopItem(f);
      o.nextFrame = h[0].frame, o.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, o) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, Vk) : u.value = o;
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
    for (const f of o.items)
      if (f.frame <= u) d = f;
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
    const h = Il(d.layout, o, u, this.decoderDelay ?? 0);
    await d.ready?.(Oh(d.layout, h.endFrame));
    const f = await this.decoder().decodeAudioData(Fl(d.bytes, d.layout, h).buffer);
    return Array.from({ length: f.numberOfChannels }, (m, k) => f.getChannelData(k).slice(h.skip, h.skip + u));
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
    const f = await Promise.all(Ct.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: d.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const S = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(S) || S <= 0) {
        const T = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: T.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: T, layout: _a(T) }];
      }
      const v = new Xk(S, this.now);
      h.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: S, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const g = Math.min(S, Jk(v.bytes.subarray(0, v.received)) ?? S);
      await v.waitForBytes(g), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let x = Yk(v.bytes.subarray(0, Math.max(g, v.received)), S);
      if (x || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(S), x = _a(v.bytes)), v.useLayout(x), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: x, ready: (T, b) => v.waitForBytes(T, b), has: (T) => v.has(T) }];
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
    const i = this.streams.length === Ct.length;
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
    for (const f of Ct) {
      const m = i[f].layout.frameOffsets.length, k = Wk.filter(([, S]) => m > S + 2);
      if (!k.length && m >= 16) {
        const S = Math.max(4, Math.floor(m / 3));
        k.push([S, Math.min(m - 2, S + 60)]);
      }
      for (const [S, v] of k) h.push([f, S, v]);
    }
    h.sort((f, m) => f[2] - m[2]);
    for (const [f, m, k] of h) {
      const { bytes: S, layout: v } = i[f];
      if (await i[f].ready?.(v.frameOffsets[k]), !o()) return;
      const g = await u.decodeAudioData(Fl(S, v, { firstFrame: m, endFrame: k }).buffer);
      if (!o()) return;
      if (!Tf(g.getChannelData(0))) {
        d.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const x = await u.decodeAudioData(S.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const T = Qk(x.getChannelData(0), g.getChannelData(0), v, m);
      if (T !== null) {
        this.decoderDelay = T, this.record("kalibroitu", { track: f, kehys: m, dekooderiviive: T });
        return;
      }
      d.push(`${f}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: d }), new Lh("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / Mf(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(ey * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= Ph) return i.reduce((u, d) => u.used <= d.used ? u : d);
    if (this.slots.length < Ph) {
      const u = {};
      for (const h of Ct) u[h] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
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
    const o = this.gen, u = this.slots.find((S) => S.ready && S.gen === o && i >= S.start && i < S.start + S.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const d = this.pending.find((S) => S.gen === o && i >= S.start && i < S.start + S.length);
    if (d) return d.promise;
    const h = this.data, f = this.freeSlot();
    if (!f || !h) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(f, h, o, i, m).finally(() => {
      this.pending = this.pending.filter((S) => S !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, d, h) {
    Object.assign(i, { gen: u, start: d, length: h, ready: !1, filling: !0 });
    const f = this.now();
    try {
      const m = this.decoder(), k = this.missingBytes(o, d, h);
      if (k)
        try {
          await k();
        } catch (v) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw v;
        }
      const S = await Promise.all(Ct.map(async (v) => {
        const { bytes: g, layout: x } = o[v], T = Il(x, d, h, this.decoderDelay ?? 0), b = await m.decodeAudioData(Fl(g, x, T).buffer);
        return { track: v, buffer: b, plan: T };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: g, plan: x } of S) {
        const T = i.buffers[v];
        for (let b = 0; b < T.numberOfChannels; b++) {
          const w = g.getChannelData(Math.min(b, g.numberOfChannels - 1)).subarray(x.skip, x.skip + h);
          T.copyToChannel(w, b, 0), w.length < h && (T.copyToChannel(new Float32Array(h - w.length), b, w.length), this.record("pala-lyhyt", { track: v, start: d, puuttuu: h - w.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: d / this.rate, length: h / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const d = Ct.map((h) => Oh(i[h].layout, Il(i[h].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return Ct.every((h, f) => i[h].has?.(d[f]) ?? !0) ? null : (h) => Promise.all(Ct.map((f, m) => i[f].ready?.(d[m], h)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, d = this.gen, h = (k) => k.gen === d && o >= k.start && o < k.start + k.length;
    if (!u || this.slots.some((k) => k.ready && h(k)) || this.pending.some(h)) return !1;
    const f = this.missingBytes(u, o, Math.min(this.segmentLength, this.length - o));
    if (!f) return !1;
    const m = new AbortController();
    return i.byteWait = m, this.setWaiting(!0), f(m.signal).then(() => {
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= ty) return;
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
    const d = this.context.sampleRate, h = u - o.start, f = o.length - h, m = Math.ceil((this.context.currentTime + zk) * d);
    let k = i.nextFrame ?? m;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * d) + iy && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * d - i.nextFrame) / d * 1e3) }), k = m);
    const S = k / d, v = Math.round(f * d / this.rate), g = Ct.map((T) => {
      const b = this.context.createBufferSource();
      return b.buffer = o.buffers[T], b.connect(this.inputs[T]), b.start(S, h / this.rate), b.stop((k + v) / d), b;
    }), x = { slot: o, frame: k, timelineStart: u, length: f, sources: g, done: !1 };
    o.users++, g[0].onended = () => this.finished(i, x), i.items.push(x), i.items.length === 1 ? this.record("soitto", { when: S, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: S, offset: u / this.rate, pituus: f / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + f;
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
const sy = 250, ay = 1e3, _f = 0.5, oy = 2e3, ly = 4e3;
class uy {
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
  status(i = sy) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const d = this.samples[u], h = o.wall - d.wall;
      if (h < i) continue;
      return (o.context - d.context) * 1e3 < _f * h ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function nu(r, i, o) {
  return new Promise((u, d) => {
    const h = setTimeout(() => d(new Error(`${o}: aikaraja ${i} ms`)), i);
    r.then((f) => {
      clearTimeout(h), u(f);
    }, (f) => {
      clearTimeout(h), d(f);
    });
  });
}
async function cy(r, i = ly) {
  try {
    await nu(r.resume(), i, "resume");
  } catch {
  }
}
async function dy(r, i = oy) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await nu(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await nu(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", d = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${d}` : d };
  }
}
async function hy(r, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (d) => new Promise((h) => setTimeout(h, d))
} = {}) {
  const d = r(), h = o();
  await u(i);
  const f = (r() - d) * 1e3, m = o() - h;
  return f >= _f * Math.max(i, m);
}
const fy = 2e3, Bl = { visible: !1, text: "", percent: null, announce: "" };
function my(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class py {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), Bl;
    if (!i.complete) {
      this.doneUntil = 0;
      const d = my(i);
      if (d === null && o === "ladataan") return Bl;
      this.sawIncomplete = !0;
      const h = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, d === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: h } : { visible: !0, text: `Ladattu ${d} %`, percent: d, announce: h };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + fy, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : Bl;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const vy = { visible: !1, text: "", percent: null, announce: "" }, ky = 1e3;
function yy({ read: r, state: i }) {
  const o = _.useRef(new py()), [u, d] = _.useState(vy), h = _.useRef(r);
  h.current = r, _.useEffect(() => {
    const m = setInterval(() => {
      const k = h.current(), S = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      d((v) => v.visible === S.visible && v.text === S.text && v.percent === S.percent && (S.announce === "" || v.announce === S.announce) && (S.visible || v.announce === "") ? v : { ...S, announce: S.visible ? S.announce || v.announce : "" });
    }, ky);
    return () => clearInterval(m);
  }, []);
  const f = i === "ladataan" || i === "puretaan";
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    f && !(u.visible && u.percent !== null) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: i === "ladataan" ? "Ladataan kappaleen raitoja…" : "Valmistellaan raitoja soittoa varten…" }),
    u.visible && /* @__PURE__ */ a.jsxs("div", { className: "song-load", children: [
      /* @__PURE__ */ a.jsx("span", { id: "song-load-label", children: u.text }),
      u.percent !== null && /* @__PURE__ */ a.jsx("progress", { max: 100, value: u.percent, "aria-labelledby": "song-load-label" })
    ] }),
    /* @__PURE__ */ a.jsx("span", { className: "sr-only", role: "status", children: u.announce })
  ] });
}
const gy = _.memo(yy, (r, i) => r.state === i.state), mu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), xy = mu.get("soitin") === "vanha", cn = !xy, bf = cn && typeof navigator < "u" && navigator.webdriver === !0, jy = bf && mu.get("naytetaajuus") === "44100" ? 44100 : 48e3, Sy = cn && mu.get("lataus") !== "koko";
function wy() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const Ey = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let Af = null;
function Ny() {
  return Nk(new URLSearchParams(location.search).get("kappale")) ?? Af ?? Ek;
}
function Cy(r) {
  Af = r;
  const i = new URL(location.href);
  wf(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", Ck(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const Ty = {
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
function My({ onBack: r }) {
  const i = _.useRef(null), o = _.useRef(null), u = _.useRef(null), d = _.useRef(0), h = _.useRef(new lf()), f = _.useRef(null), m = _.useRef(null), k = _.useRef(0), S = _.useRef(new uy()), v = _.useRef(!1), g = _.useRef(!1), x = _.useRef(!1), [T, b] = _.useState(""), [w, N] = _.useState(!1), [D, A] = _.useState("tyhja"), [V, B] = _.useState(!1), [z, Z] = _.useState(Ny), $ = Ty[z], [P, K] = _.useState(!1), [G, me] = _.useState(!0), [Te, X] = _.useState(!0), [re, U] = _.useState(!1), [de, ce] = _.useState(!1), [Q, le] = _.useState(!1), [J, C] = _.useState(hv), [j] = _.useState(() => Cv()), ee = _.useRef(null), [ve, be] = _.useState(""), [H, ie] = _.useState(0), [_e, De] = _.useState(0), [ne, ae] = _.useState("");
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
  function Ae(I = J, he) {
    if (cn) {
      const se = m.current?.player;
      if (se) for (const [ue, , fe] of Se()) se.setLevel(ue, Cl(ue, I, he?.[ue] ?? fe));
      return;
    }
    for (const [se, ue, fe] of Se()) {
      if (!ue) continue;
      const xe = Cl(se, I, he?.[se] ?? fe);
      if (j === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, xe);
      else
        try {
          ue.volume = Cl(se, I);
        } catch {
        }
    }
  }
  function ye(I) {
    C(I), fv(I), Ae(I);
  }
  function ge() {
    if (cn) {
      const I = m.current?.player;
      I?.playing && ie(I.pause());
    }
    d.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), K(!1);
  }
  function we(I) {
    if (I !== z) {
      cn && (k.current++, m.current?.player.release()), f.current = null, ge();
      for (const he of [i.current, o.current, u.current])
        if (he)
          try {
            he.currentTime = 0;
          } catch {
          }
      ie(0), De(0), ae(""), N(!1), b(""), Z(I), Cy(I);
    }
  }
  function $e(I) {
    if (cn) {
      const ue = m.current?.player, fe = Math.max(0, Math.min(I, _e > 0 ? _e : I));
      ie(fe), ue?.state === "valmis" ? (f.current = null, ue.seek(fe)) : f.current = fe;
      return;
    }
    const he = i.current;
    if (!he || !Number.isFinite(I)) return;
    const se = Math.max(0, Math.min(I, Number.isFinite(he.duration) ? he.duration : I));
    f.current = se, ie(se), Ih(he, se);
  }
  function Pe(I) {
    const he = f.current;
    if (he === null || I !== i.current || I.seeking) return;
    const se = Number.isFinite(I.duration) ? Math.min(he, I.duration) : he;
    if (se !== he && (f.current = se, ie(se)), Math.abs(I.currentTime - se) < $h) return;
    const ue = I.seekable;
    for (let fe = 0; fe < ue.length; fe++)
      if (ue.start(fe) <= se && se <= ue.end(fe)) {
        Ih(I, se);
        return;
      }
  }
  function Be(I) {
    if (I !== i.current) return;
    const he = f.current;
    if (he === null)
      ie(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - he) < $h) {
      f.current = null, oe(!0);
      return;
    }
    I.paused || oe();
  }
  function We() {
    if (m.current) return m.current;
    try {
      const I = Kk({ sampleRate: jy }), he = new Dl(I, { progressive: Sy });
      return he.onStateChange = A, he.onWaitingChange = B, he.onError = (se) => {
        const ue = he.position();
        f.current = ue, K(!1), ie(ue), ae(`Toisto keskeytyi (${se}). Paina Soita uudelleen.`);
      }, he.onEnded = () => {
        K(!1), ie(he.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (x.current = !0), I.state !== "running" && he.playing && (ie(he.pause()), K(!1));
      }, S.current.reset(), v.current = !1, m.current = { context: I, player: he }, x.current = !1, Ae(), he.setLoop(re), bf && (window.__kappaleD1 = { context: I, player: he }), m.current;
    } catch (I) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), N(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = m.current;
    m.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), S.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Xe(I, he) {
    g.current = !0, b("Palautetaan ääntä…");
    try {
      const se = await dy(I), ue = se.ok && await hy(() => I.currentTime);
      if (he !== k.current) return !1;
      if (S.current.reset(), ue)
        return v.current = !1, !0;
      if (se.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const fe = f.current ?? m.current?.player.position() ?? 0;
      return Fe(), f.current = fe, ie(fe), A("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      g.current = !1, b("");
    }
  }
  function rt() {
    const I = m.current?.player, he = f.current ?? (I?.state === "valmis" ? I.position() : H);
    Fe(), f.current = he > 0 ? he : null, ie(he), A("tyhja");
  }
  async function Lt() {
    if (g.current) return;
    b("");
    const I = m.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    x.current && m.current && !P && rt();
    const he = We();
    if (!he) return;
    const { context: se, player: ue } = he;
    if (P) {
      ie(ue.pause()), K(!1);
      return;
    }
    const fe = se.state === "running" ? Promise.resolve() : cy(se);
    ae(""), N(!1);
    const xe = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: $.backing, guitar: $.guitar, vocals: $.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof Dl ? ue.errorKind : "lataus", St = vt === "kalibrointi" || vt === "naytetaajuus";
        ae(St ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ue.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), N(St);
        return;
      }
      if (tt !== "valmis") return;
      De(ue.duration);
    }
    if (await fe, xe !== k.current) return;
    if (x.current) {
      b("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (se.state !== "running") {
      ae(`Ääni ei käynnistynyt (Web Audio: ${se.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || S.current.status() === "stalled") {
      if (!await Xe(se, xe) || xe !== k.current) return;
      if (x.current) {
        b("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    f.current !== null && (ue.seek(f.current), f.current = null);
    let Oe = ue.position();
    if (Oe >= ue.duration - 0.05 && (Oe = 0), !ue.play(Oe)) {
      ae("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    ie(Oe), K(!0);
  }
  async function st() {
    if (cn) {
      await Lt();
      return;
    }
    const I = i.current, he = o.current, se = u.current;
    if (!I || !he || !se) return;
    if (P) {
      ge();
      return;
    }
    ae("");
    const ue = f.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && ue >= I.duration - 0.05 && $e(0), Pe(I), j === "webaudio") {
      const Oe = ee.current ??= new _v(), tt = Oe.unlock() && [I, he, se].map((vt) => Oe.route(vt)).every(Boolean);
      be(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), he.muted = !G, se.muted = !Te, oe(!0, void 0, pv);
    const fe = ++d.current;
    G || he.pause(), Te || se.pause();
    const xe = [I, ...G ? [he] : [], ...Te ? [se] : []];
    if (!of(xe)) {
      kv(xe);
      const Oe = await yv(xe, vv, () => fe !== d.current);
      if (Oe === "ohitettu" || fe !== d.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (h.current.hold(performance.now() + ah), await Promise.all(xe.map((Oe) => Oe.play())), fe !== d.current) return;
      if (h.current.hold(performance.now() + ah), oe(), K(!0), j === "webaudio" && ee.current?.routed(I)) {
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
  function nt(I) {
    me(I), Ae(J, { guitar: I }), Ve(o.current, I, "Kitararaita");
  }
  function Tt(I) {
    X(I), Ae(J, { vocals: I }), Ve(u.current, I, "Lauluraita");
  }
  return _.useEffect(() => {
    const I = () => {
      document.hidden && ge();
    };
    return document.addEventListener("visibilitychange", I), () => {
      document.removeEventListener("visibilitychange", I), d.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), ee.current?.close(), Fe();
    };
  }, []), _.useEffect(() => {
    if (!cn) return;
    const I = S.current, he = () => {
      I.reset(), document.hidden && m.current && (x.current = !0);
    };
    document.addEventListener("visibilitychange", he);
    const se = Ey(), ue = () => {
      se?.state === "interrupted" && m.current && (x.current = !0);
    };
    se?.addEventListener?.("statechange", ue);
    const fe = setInterval(() => {
      const xe = m.current;
      if (!xe || document.hidden || xe.context.state !== "running" || g.current) {
        I.reset();
        return;
      }
      I.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || I.status(ay) !== "stalled") && (v.current = !0, ie(xe.player.pause()), K(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(fe), document.removeEventListener("visibilitychange", he), se?.removeEventListener?.("statechange", ue);
    };
  }, []), _.useEffect(() => {
    Ae();
  }, [z]), _.useEffect(() => {
    m.current?.player.setLoop(re);
  }, [re]), _.useEffect(() => {
    if (!cn || !P) return;
    let I = 0, he = "", se = 0;
    const ue = () => {
      const fe = m.current?.player;
      if (fe?.playing) {
        const xe = fe.audiblePosition(), Oe = fu(xe, z), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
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
          $.label,
          " · ",
          $.length,
          " · kolme ääniraitaa"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-player-controls", role: "group", "aria-label": "Kappaleen soitin", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary song-play", onClick: () => {
          st();
        }, children: P ? "■ Tauko" : D === "ladataan" || D === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: _e > 0 ? _e : 1,
            step: 0.1,
            value: Math.min(H, _e > 0 ? _e : 1),
            disabled: _e <= 0,
            onChange: (I) => $e(Number(I.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          Fh(H),
          " / ",
          Fh(_e)
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-toggles", children: [
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "checkbox",
              checked: G,
              onChange: (I) => nt(I.target.checked)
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
              onChange: (I) => Tt(I.target.checked)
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
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": j, children: [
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
              onChange: (I) => ye(Number(I.target.value))
            }
          ),
          /* @__PURE__ */ a.jsxs("output", { "aria-hidden": "true", children: [
            J,
            " %"
          ] })
        ] })
      ] }),
      ve && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: ve }),
      /* @__PURE__ */ a.jsxs("p", { className: "song-download", children: [
        /* @__PURE__ */ a.jsxs("a", { href: $.download, download: $.download.split("/").pop(), type: "audio/mpeg", children: [
          /* @__PURE__ */ a.jsx("svg", { "aria-hidden": "true", viewBox: "0 0 24 24", width: "18", height: "18", children: /* @__PURE__ */ a.jsx("path", { d: "M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14", stroke: "currentColor", strokeWidth: "2", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          "Lataa MP3"
        ] }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          $.label,
          ", koko kappale · ",
          $.downloadSize
        ] })
      ] }),
      ne && /* @__PURE__ */ a.jsxs("p", { className: "backing-error", role: "alert", children: [
        ne,
        w && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: wy(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      T && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: T }),
      cn && V && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(gy, { state: D, read: () => {
        const I = m.current?.player;
        return I instanceof Dl ? { status: I.downloadStatus, state: I.state } : null;
      } }),
      !cn && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: i,
            src: $.backing,
            preload: "metadata",
            loop: re,
            onLoadedMetadata: (I) => {
              I.currentTarget === i.current && (De(I.currentTarget.duration), Pe(I.currentTarget));
            },
            onProgress: (I) => Pe(I.currentTarget),
            onCanPlay: (I) => Pe(I.currentTarget),
            onTimeUpdate: (I) => Be(I.currentTarget),
            onEnded: (I) => {
              I.currentTarget !== i.current || I.currentTarget.loop || (f.current = null, o.current?.pause(), u.current?.pause(), K(!1), ie(I.currentTarget.duration));
            },
            onPause: (I) => {
              I.currentTarget === i.current && K(!1);
            },
            onError: () => ae($.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          z + "-backing"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: o,
            src: $.guitar,
            preload: "metadata",
            muted: !G,
            loop: re,
            onLoadedMetadata: () => {
              i.current?.paused && oe(!0);
            },
            onError: () => ae($.label + ": kitararaita puuttuu tai ei lataudu.")
          },
          z + "-guitar"
        ),
        /* @__PURE__ */ a.jsx(
          "audio",
          {
            ref: u,
            src: $.vocals,
            preload: "metadata",
            muted: !Te,
            loop: re,
            onLoadedMetadata: () => {
              i.current?.paused && oe(!0);
            },
            onError: () => ae($.label + ": lauluraita puuttuu tai ei lataudu.")
          },
          z + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: de, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), ce((he) => !he);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx($k, { version: z, position: H, loop: re, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((he) => !he);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(Bk, { open: Q })
    ] })
  ] });
}
const iu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, ba = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), Pf = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, ru = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function _y(r, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${ru(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function Lf({ frame: r, threshold: i }) {
  const o = r?.rms ?? 0, u = cr(o), d = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${d}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${ba(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${dh(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${dh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function by({ mic: r, frame: i, heard: o, s: u, now: d }) {
  const h = pf(r.phase, i), f = o && d - o.at < 1500 ? o : null, m = h === "pitch" || h === "untuned" || f ? f ? `Kuulen: ${ze(f.midi, u.flats, !0)} · ${Pf(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : h === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : h === "silent" ? "Kuuntelen… soita sävel" : iu[h];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${h}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(Lf, { frame: i, threshold: u.minRms })
  ] });
}
function Ay({ mic: r, frame: i, heard: o, accepted: u, now: d, s: h, change: f, devices: m, locked: k, calibrating: S, calibration: v, onTest: g, onStop: x, onCalibrate: T }) {
  const b = _.useId(), w = pf(r.phase, i), N = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", D = r.phase === "on", A = o && d - o.at < 1500 ? o : null, V = A && (w === "pitch" || w === "untuned"), B = D && (i?.peak ?? 0) >= 0.98, z = r.phase === "error" ? [] : _y(w, h, r.info, B), Z = !h.device || m.some((P) => P.deviceId === h.device), $ = (P, K) => f({ ...h, [P]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: h.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : iu[w],
      w === "pitch" && A ? ` ${ze(A.midi, h.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${ru(r.info)}.` : r.phase === "error" ? r.error : iu[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    D && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          ru(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Lf, { frame: i, threshold: h.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            ba(Math.max(-60, cr(i?.rms ?? 0)), 0),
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
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: A ? `${ba(A.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: A ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Pf(A.cents),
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
      N ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: x, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: h.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: g, children: "Testaa mikrofoni" }),
      N && D && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: S, onClick: T, children: S ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${b}-device`, value: h.device, onChange: (P) => $("device", P.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !Z && /* @__PURE__ */ a.jsx("option", { value: h.device, children: "Aiemmin valittu laite" }),
              m.map((P, K) => /* @__PURE__ */ a.jsx("option", { value: P.deviceId, children: P.label || `Äänitulo ${K + 1}` }, P.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              ba(cr(h.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: h.minRms, onChange: (P) => $("minRms", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(h.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: h.clarity, onChange: (P) => $("clarity", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-stability`, children: [
              "Vakaa sävel vähintään · ",
              h.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-stability`, type: "range", min: "120", max: "800", step: "20", value: h.stability, onChange: (P) => $("stability", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-cents`, children: [
              "Vireen toleranssi · ±",
              h.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-cents`, type: "range", min: "10", max: "45", step: "1", value: h.cents, onChange: (P) => $("cents", Number(P.target.value)) })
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
const Py = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Mi[r.mode === "caged" ? "maj" : r.chord].tones, Dh = (r, i) => Py(r).find(([o]) => o === i)?.[1], Rf = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Ly = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function Ry(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Oy(r, i, o, u, d) {
  return i.choices === "degree" ? `Oikein! ${is(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : Rf(r) ? `Oikein! ${i.degree}. aste on ${is(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${ze(i.reference, r.flats, !0)} → ${i.name} on ${rs[i.interval]} ${Ly(i)}.` : r.mode === "notes" ? o === "board" && d ? `Oikein! ${ze(d.midi, r.flats)} on ${Vh[d.string]}: ${_i(d.fret)}.` : `Oikein! Soitit sävelen ${ze(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function $y(r, i, o, u, d) {
  if (o === "note") return `Ei ${ze(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Dh(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!d) return "Vastaus ei osunut. Yritä uudelleen.";
  const h = Je(d.midi) === Je(i.midi);
  if (r.mode === "notes")
    return d.string !== i.position.string ? `Tuo on ${tn[d.string]}-kieli. Etsi sävel ${ou[i.position.string]}.` : h ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(d.midi, r.flats)}. Etsi ${i.name}.`;
  if (Rf(r)) {
    const f = Je(d.midi - r.root), m = Dh(r, f), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? h && i.check === "pitch" && d.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : h ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${is(r.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(d.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return h ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(d.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Iy(r, i, o) {
  const u = ze(o, r.flats, !0);
  return Je(o) === Je(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function Of(r, i = !1) {
  const o = r.split(":"), u = (f) => Number(o[f]), d = (...f) => f.every((m) => Number.isInteger(u(m))), h = (f, m) => tn[f] ? `${tn[f]}-kieli, ${_i(m)}` : null;
  switch (o[0]) {
    case "notes":
      return d(1, 2) ? h(u(1), u(2)) : null;
    case "ear-note":
      return d(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && d(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : d(1, 2) && h(u(1), u(2)) ? `Kuule ja toista: ${h(u(1), u(2))}` : null;
    case "interval":
      return d(1) && rs[u(1)] ? `${rs[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const f = o[2];
      if (!d(1, 3) || !Mi[f]) return null;
      const m = Mi[f].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${Kh(u(1), f)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const f = Ke.SCALES[o[2]];
      if (!d(1) || !f) return null;
      const m = `${ui(u(1))}-${f.name}`;
      if (o.length === 5 && d(3)) {
        const k = Ke.scaleNotes(f).find(([S]) => S === u(3))?.[1];
        return k ? `${m}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return d(3, 4) && h(u(3), u(4)) ? `${m}: ${h(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!d(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const f = `${ui(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && d(3)) {
        const m = Mi.maj.tones.find(([k]) => k === u(3))?.[1];
        return m ? `${f}: ${m}. aste` : null;
      }
      return d(3, 4) && h(u(3), u(4)) ? `${f}: ${h(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function Bh(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, d, h, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(h) ? [] : [{ key: i, input: u, check: d, guided: h === "guided", item: f.join(":"), mode: f[0], stat: o }];
  });
}
const su = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Fy = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Dy(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${sr(r.mode)}${r.hints ? ` · ${$a[r.hints].title}` : ""} · ${i} · keskimäärin ${su(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function By({ store: r, s: i, locked: o, changed: u }) {
  const [d, h] = _.useState(""), f = _.useRef(null), { recent: m, sessions: k, stats: S } = r.data, v = bi(i), g = Hh(i), x = [...new Set(m.map((A) => A.mode))].map((A) => {
    const V = m.filter((B) => B.mode === A);
    return { mode: A, ...Hl(V), last: Math.max(...V.map((B) => B.at)) };
  }).sort((A, V) => V.last - A.last), T = Bh(S).filter((A) => !A.guided && A.mode === i.mode && A.input === v && A.check === g && A.stat.attempts >= 3).map((A) => ({ ...A, score: lu(A.stat), text: Of(A.item, i.flats) })).filter((A) => A.text && A.score < 0.8).sort((A, V) => A.score - V.score).slice(0, 5), b = Bh(S).reduce((A, V) => A + V.stat.attempts, 0);
  function w() {
    const A = new Blob([JSON.stringify(r.data, null, 2)], { type: "application/json" }), V = URL.createObjectURL(A), B = document.createElement("a");
    B.href = V, B.download = "musiikin-kartta-harjoittelu.json", B.click(), setTimeout(() => URL.revokeObjectURL(V), 1e3);
  }
  async function N(A) {
    if (A)
      try {
        const V = await A.text();
        if (b && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        r.restore(V), h("Varmuuskopio palautettu."), u();
      } catch {
        h("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        f.current && (f.current.value = "");
      }
  }
  function D() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (r.clearProgress(), h("Harjoitustulokset poistettu."), u());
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
        /* @__PURE__ */ a.jsx("tbody", { children: x.map((A) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: sr(A.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: A.count }),
          /* @__PURE__ */ a.jsx("td", { children: A.solo ? `${A.soloFirst}/${A.solo} · ${Math.round(A.soloFirst / A.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: A.guided }),
          /* @__PURE__ */ a.jsx("td", { children: su(A.ms / A.count) })
        ] }, A.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    T.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        sr(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: T.map((A) => /* @__PURE__ */ a.jsxs("li", { children: [
        A.text,
        " · viime aikoina ",
        Math.round(ss(A.stat) * 100),
        " % heti oikein · ",
        su(as(A.stat))
      ] }, A.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: b ? `Harjoituksessa ${sr(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Fy[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(Jp, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: S, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((A) => /* @__PURE__ */ a.jsx("li", { children: Dy(A) }, A.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: w, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => f.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: f, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (A) => {
          N(A.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !b, onClick: D, children: "Poista harjoitustulokset" })
      ] }),
      d && /* @__PURE__ */ a.jsx("p", { role: "status", children: d })
    ] }),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function zy() {
  try {
    return new Zd(localStorage);
  } catch {
    return new Zd();
  }
}
const zh = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), Vy = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Ky = [0, 2, 4, 5, 7, 9, 11];
function Uy(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function Hy() {
  const [r] = _.useState(zy), [i, o] = _.useState(() => Ip(location.search, r.data.settings)), [, u] = _.useReducer((R) => R + 1, 0), d = _.useRef(null), h = _.useRef(new ek()), f = _.useRef(new us()), m = _.useRef(0), k = _.useRef(), S = _.useRef(), v = _.useRef(null), g = _.useRef(0), x = _.useRef(null), T = _.useRef(i);
  T.current = i;
  const [b, w] = _.useState({ phase: "off", purpose: "none" }), N = _.useRef(b), D = (R) => {
    N.current = R, w(R);
  }, [A, V] = _.useState(null), [B, z] = _.useState(null), [Z, $] = _.useState(null), [P, K] = _.useState(0), [G, me] = _.useState([]), [Te, X] = _.useState(!1), [re, U] = _.useState(!1), [de, ce] = _.useState(""), [Q, le] = _.useState("info"), [J, C] = _.useState(""), [j, ee] = _.useState(0), [ve, be] = _.useState([]), [H, ie] = _.useState([]), [_e, De] = _.useState(null), [ne, ae] = _.useState(!1), [oe, Se] = _.useState(""), [Ae, ye] = _.useState(""), [ge, we] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : wf(R.get("kappale")) ? "songs" : ov(R.get("polku"));
  }), [$e, Pe] = _.useState(() => {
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
  const Xe = () => {
    Fv().then(me).catch(() => {
    });
  };
  function rt() {
    clearTimeout(S.current), v.current = null, ae(!1);
  }
  function Lt() {
    V(null), z(null), $(null);
  }
  function st() {
    h.current.stop(), rt(), D({ phase: "off", purpose: "none" }), Lt();
  }
  async function Ve(R) {
    if (h.current.active && N.current.phase === "on")
      return rt(), D({ ...N.current, purpose: R }), h.current.rearm(), !0;
    D({ phase: "requesting", purpose: R }), Lt();
    try {
      const ke = await h.current.start(T.current.device, {
        ...zh(T.current),
        onFrame: (Qe) => he.current.frame(Qe),
        onStableNote: (Qe) => he.current.stable(Qe)
      }, () => he.current.lost());
      return ke ? (D({ phase: "on", purpose: R, info: ke }), Xe(), !0) : !1;
    } catch (ke) {
      return D({ phase: "error", purpose: "none", error: qv(ke) }), !1;
    }
  }
  function nt(R) {
    v.current?.push(R.rms);
    const ke = performance.now();
    ke - g.current < 66 || (g.current = ke, V(R), K(ke), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: ke }));
  }
  function Tt(R) {
    N.current.purpose === "test" ? $(R) : N.current.purpose === "round" && Ft(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = N.current.purpose === "round";
    rt(), Lt(), D({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ke = d.current;
    R && ke && ["active", "feedback", "paused"].includes(ke.phase) && (Oe(), U(!1), ke.pause(), C("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const he = _.useRef({ frame: nt, stable: Tt, lost: I });
  he.current = { frame: nt, stable: Tt, lost: I };
  function se(R) {
    const ke = Aa(R), Qe = ke.device !== T.current.device;
    T.current = ke, o(ke), r.settings(ke), C(""), h.current.active && (Qe && N.current.purpose === "test" ? (st(), Ve("test")) : h.current.setOptions(zh(ke)));
  }
  function ue(R) {
    ye(""), d.current = null, Pe(!1), we(R);
  }
  function fe() {
    Se(""), Ve("test");
  }
  function xe() {
    N.current.phase !== "on" || N.current.purpose !== "test" || (rt(), v.current = [], ae(!0), Se("Mitataan taustakohinaa kolme sekuntia. Älä soita."), S.current = setTimeout(() => {
      const R = v.current ?? [];
      if (rt(), R.length < 10) {
        Se("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ke, noise: Qe, loud: Jt } = tk(R);
      se({ ...T.current, minRms: ke }), Se(`Taustakohina on ${Math.round(cr(Qe))} dB ja äänikynnys nyt ${Math.round(cr(ke))} dB. ${Jt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    m.current++, clearTimeout(k.current), f.current.stop();
  }
  function tt(R, ke) {
    if (!R.results.length) return;
    const Qe = Hl(R.results);
    r.session({
      id: R.id,
      mode: R.settings.mode,
      count: Qe.count,
      first: Qe.first,
      ms: Qe.ms,
      solo: Qe.solo,
      soloFirst: Qe.soloFirst,
      hints: R.settings.hints,
      at: Date.now(),
      complete: ke
    });
  }
  async function vt(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    Oe();
    const ke = m.current;
    R.pause(), h.current.pause(), U(!0), le("info"), ce("Kuuntele…"), u();
    try {
      await f.current.play(R.question.sound);
    } catch {
      ke === m.current && C("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ke !== m.current || d.current !== R || (R.resume(), h.current.resume(), U(!1), ce(""), u());
  }
  async function St(R) {
    be([]), ie([]), De(null), C(""), ee(R.hintLevel), h.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Cn() {
    const R = T.current, ke = Kl(R);
    if (ke) {
      C(ke);
      return;
    }
    Oe();
    const Qe = m.current;
    if (C(""), Se(""), ye(""), ja(R)) {
      X(!0);
      const ht = await Ve("round");
      if (Qe !== m.current) return;
      if (X(!1), !ht) {
        C("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else N.current.phase !== "off" && st();
    const Jt = new av(R, () => r.data.stats, (ht) => r.record(ht));
    try {
      Jt.start();
    } catch (ht) {
      N.current.purpose === "round" && st(), C(ht instanceof Error ? ht.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    d.current = Jt, requestAnimationFrame(() => x.current?.scrollIntoView({ block: "start", behavior: "auto" })), await St(Jt);
  }
  function nn() {
    Oe(), X(!1), st();
  }
  function Ft(R, ke, Qe, Jt = 0) {
    const ht = d.current, Dt = ht?.question;
    if (!ht || !Dt || ht.phase !== "active") return;
    const kr = ht.answer(R, ke, Qe, Jt);
    if (kr !== "ignored") {
      if (kr === "candidate")
        De(R), le("bad"), ce(Iy(ht.settings, Dt, R));
      else if (kr === "wrong")
        Qe ? be((_t) => [..._t, Qe]) : ie((_t) => [..._t, R]), le("bad"), ce($y(ht.settings, Dt, ke, R, Qe));
      else if (De(null), le("good"), ce(Oy(ht.settings, Dt, ke, R, Qe)), tt(ht, !1), ht.settings.advance) {
        const _t = m.current;
        k.current = setTimeout(() => {
          _t === m.current && Tn();
        }, ke === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function Tn() {
    const R = d.current;
    if (!(!R || R.phase !== "feedback")) {
      Oe();
      try {
        R.next();
      } catch (ke) {
        hi(!1), C(ke instanceof Error ? ke.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        hi(!0);
        return;
      }
      await St(R);
    }
  }
  function hi(R = !1) {
    Oe(), U(!1), X(!1), (N.current.purpose === "round" || N.current.phase === "requesting") && st();
    const ke = d.current;
    ke && (ke.stop(), tt(ke, R)), De(null), ee(0), be([]), ie([]), C(""), ye(R ? "complete" : "stopped"), le("info"), ce(""), u();
  }
  function fr() {
    const R = d.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), U(!1), R.pause();
    const ke = N.current.purpose === "round";
    ke && st(), le("info"), ce(`Harjoitus on tauolla.${ke ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function cs() {
    const R = d.current;
    if (!R || R.phase !== "paused" || re) return;
    Oe();
    const ke = m.current;
    if (C(""), ja(R.settings)) {
      X(!0);
      const Qe = await Ve("round");
      if (ke !== m.current) return;
      if (X(!1), !Qe) {
        C("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), ce(""), u(), R.phase === "active" && (h.current.rearm(), R.question?.sound.length && await vt(R));
  }
  function mr(R) {
    const ke = d.current;
    !ke || ke.phase !== "active" || (ke.useHint(R), ee(R), u());
  }
  const fi = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  fi.current = {
    hidden: () => {
      const R = d.current;
      R && ["active", "feedback"].includes(R.phase) || re ? fr() : N.current.phase !== "off" && N.current.phase !== "error" && (Oe(), X(!1), st());
    },
    restored: () => {
      X(!1), U(!1), D({ phase: "off", purpose: "none" }), Lt(), u();
    }
  }, _.useEffect(() => {
    Xe();
    const R = () => Xe();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const ke = () => {
      m.current++, clearTimeout(k.current), clearTimeout(S.current), h.current.stop(), f.current.stop(), Zv(), d.current?.pause();
    }, Qe = () => {
      document.hidden && fi.current.hidden();
    }, Jt = (ht) => {
      ht.persisted && fi.current.restored();
    };
    return document.addEventListener("visibilitychange", Qe), window.addEventListener("pagehide", ke), window.addEventListener("pageshow", Jt), () => {
      ke(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Qe), window.removeEventListener("pagehide", ke), window.removeEventListener("pageshow", Jt);
    };
  }, []);
  const Pi = _.useRef(null), mi = `${d.current?.id}:${d.current?.index}:${d.current?.phase}:${re}`;
  _.useEffect(() => {
    const R = d.current, ke = x.current, Qe = document.activeElement;
    !R || !ke || !(Qe === document.body || ke.contains(Qe)) || (R.phase === "feedback" ? Pi.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !re && (Qe === document.body || Qe === Pi.current) && ke.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [mi]);
  const He = d.current, it = !!He && ["active", "paused", "feedback"].includes(He.phase), ot = it ? He.settings : i, kt = it ? He.question : void 0, Kt = !!kt && !!He?.answered, dn = it && He.phase === "paused" && !re && !Kt, Dn = it && He.phase === "active" && !re, pr = it ? null : Kl(i), vr = it || Te, ds = Ai(ot), Mn = Zp(ot), Bn = kt && !Kt ? j : 0, Li = kt ? sv(ot, kt, Kt ? 2 : Bn) : { marks: [], text: "" }, hs = [...new Map([...Li.marks, ...Kt ? [] : ve.map((R) => ({ ...R, label: ze(R.midi, ot.flats), kind: "wrong" }))].map((R) => [qe(R), R])).values()], fs = it && ja(ot), ms = !!kt && !dn && (kt.choices === "position" || hs.length > 0), Mt = He ? Hl(He.results) : null, ps = !He || ot.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", vs = He && !it ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [Da, dt] = Uy(ot), zn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
    zn,
    gn,
    /* @__PURE__ */ a.jsx(uv, { onSelect: ue })
  ] }) : !it && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(kk, { onBack: Fe })
  ] }) : !it && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    $e ? /* @__PURE__ */ a.jsx(yk, { onBack: We }) : /* @__PURE__ */ a.jsx(cv, { onBack: Fe, onNotes: Be })
  ] }) : !it && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(jk, { onBack: Fe })
  ] }) : !it && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(My, { onBack: Fe })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Da, children: [
      "Lue tämän harjoituksen teoria: ",
      dt,
      " →"
    ] }) }),
    ge !== "legacy" && /* @__PURE__ */ a.jsxs("section", { className: "selected-track", "aria-label": "Valittu oppimispolku", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
        it && hi(), Fe();
      }, children: "← Oppimispolut" }),
      /* @__PURE__ */ a.jsx("h2", { children: ge === "ear" ? "Sävelkorva ja otelauta" : "Soinnut ja musiikin rakenne" }),
      /* @__PURE__ */ a.jsx("p", { children: ge === "ear" ? "Ensimmäinen harjoitus: Kuule sävel ja etsi se kitarasta. Sama vanha kuunteluharjoitus selkeässä aloitusnäkymässä." : "Ensimmäinen harjoitus: Rakenna C-duurisointua sen sävelistä C, E ja G. Tämä käyttää nykyistä Sointusävelet-harjoitusta." }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Muut tämän polun harjoitukset lisätään myöhemmin. Alla on yksi oikeasti toimiva vanha harjoitus." })
    ] }),
    it ? /* @__PURE__ */ a.jsxs("p", { className: "round-setup", "data-testid": "round-setup", children: [
      /* @__PURE__ */ a.jsx("strong", { children: sr(ot.mode) }),
      " · ",
      nh(ot)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(ih, { s: i, change: se, locked: vr, problem: pr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(ih, { s: i, change: se, locked: vr, problem: pr })
    ] }),
    !it && (ge === "legacy" || ja(i)) && /* @__PURE__ */ a.jsx(
      Ay,
      {
        mic: b,
        frame: A,
        heard: B,
        accepted: Z,
        now: P,
        s: i,
        change: se,
        devices: G,
        locked: Te,
        calibrating: ne,
        calibration: oe,
        onTest: fe,
        onStop: st,
        onCalibrate: xe
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: x, onClickCapture: (R) => {
      R.detail > 1 && R.target.closest(".practice-board button, .answer-choices button") && R.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: sr(ot.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: it ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${$a[ot.hints].title}${ps}${He.phase === "paused" && !re ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
      ] }),
      !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        He && He.results.length > 0 && Mt ? /* @__PURE__ */ a.jsxs("div", { className: "round-summary", "data-testid": "round-summary", children: [
          /* @__PURE__ */ a.jsx("h3", { children: Ae === "complete" ? "Kierros valmis" : "Harjoitus lopetettu" }),
          /* @__PURE__ */ a.jsxs("dl", { children: [
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Itsenäisesti heti oikein" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-solo", children: Mt.solo ? `${Mt.soloFirst} / ${Mt.solo}` : "–" })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Vihjeen kanssa" }),
              /* @__PURE__ */ a.jsx("dd", { "data-testid": "summary-guided", children: Mt.guided })
            ] }),
            /* @__PURE__ */ a.jsxs("div", { children: [
              /* @__PURE__ */ a.jsx("dt", { children: "Keskimääräinen aika" }),
              /* @__PURE__ */ a.jsx("dd", { children: Vy(Mt.ms / Mt.count) })
            ] })
          ] }),
          Mt.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          vs.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(vs.map((R) => Of(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: nh(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !!pr, onClick: () => {
          Cn();
        }, children: He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      it && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: dn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: dn ? "Kysymys palaa näkyviin, kun jatkat." : re ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Ry(ot, kt) }),
        He.hintLevel > 0 && !Kt && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: ot.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        fs && /* @__PURE__ */ a.jsx(by, { mic: b, frame: A, heard: B, s: ot, now: P }),
        kt.choices === "note" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (ot.accidentals ? Array.from({ length: 12 }, (R, ke) => ke) : Ky).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Kt && R === kt.midi % 12 ? "right" : "", disabled: !Dn || H.includes(R), onClick: () => Ft(R, "note"), children: ze(R, ot.flats) }, R)) }),
        kt.choices === "degree" && !dn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (ot.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[ot.scale]) : Mi[ot.chord].tones).map(([R, ke]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Kt && R === kt.interval ? "right" : "", disabled: !Dn || H.includes(R), onClick: () => Ft(R, "degree"), children: ke }, R)) }),
        ms && /* @__PURE__ */ a.jsx(
          ci,
          {
            area: Mn,
            marks: hs,
            disabled: !Dn || kt.choices !== "position" || ot.input === "mic",
            onAnswer: (R) => Ft(R.midi, "board", R),
            caption: ds.fixed === "shape" ? `${ot.shape}-muodon alue` : ds.fixed === "box" ? `Boksin ${ot.box} alue` : "Otelauta"
          }
        ),
        !Kt && !dn && Bn > 0 && Li.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Li.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: de }),
        _e !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), ce("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Pi, onClick: () => {
            Tn();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Kt && !re && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Bn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => mr(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Bn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => mr(2), children: "Näytä vastaus" }),
            Bn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Dn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !re ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Te, onClick: () => {
            cs();
          }, children: Te ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: fr, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => hi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && ot.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: Mt?.count ? `Vastattu ${Mt.count} · itsenäisesti heti oikein ${Mt.soloFirst}/${Mt.solo}${Mt.guided ? ` · vihjeen kanssa ${Mt.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !it && J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J })
    ] }),
    !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: Fp(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(By, { store: r, s: i, locked: vr, changed: () => {
        const R = Aa(r.data.settings);
        T.current = R, o(R), u();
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
_p.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(Hy, {}));
//# sourceMappingURL=app.js.map
