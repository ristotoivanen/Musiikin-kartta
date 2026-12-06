function Tp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Sl = { exports: {} }, Zr = {}, wl = { exports: {} }, Ue = {};
var Vd;
function Mp() {
  if (Vd) return Ue;
  Vd = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.provider"), f = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), x = Symbol.iterator;
  function j(T) {
    return T === null || typeof T != "object" ? null : (T = x && T[x] || T["@@iterator"], typeof T == "function" ? T : null);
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
  } }, Ue.Component = E, Ue.Fragment = o, Ue.Profiler = c, Ue.PureComponent = A, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = X, Ue.cloneElement = function(T, S, ee) {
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
    return T = { $$typeof: f, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: h, _context: T }, T.Consumer = T;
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
    return { $$typeof: g, type: T, compare: S === void 0 ? null : S };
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
var Kd;
function cu() {
  return Kd || (Kd = 1, wl.exports = Mp()), wl.exports;
}
var Ud;
function bp() {
  if (Ud) return Zr;
  Ud = 1;
  var r = cu(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function f(m, k, g) {
    var v, x = {}, j = null, C = null;
    g !== void 0 && (j = "" + g), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (C = k.ref);
    for (v in k) u.call(k, v) && !h.hasOwnProperty(v) && (x[v] = k[v]);
    if (m && m.defaultProps) for (v in k = m.defaultProps, k) x[v] === void 0 && (x[v] = k[v]);
    return { $$typeof: i, type: m, key: j, ref: C, props: x, _owner: c.current };
  }
  return Zr.Fragment = o, Zr.jsx = f, Zr.jsxs = f, Zr;
}
var Hd;
function _p() {
  return Hd || (Hd = 1, Sl.exports = bp()), Sl.exports;
}
var a = _p(), b = cu(), wa = {}, El = { exports: {} }, Jt = {}, Nl = { exports: {} }, Cl = {};
var Gd;
function Ap() {
  return Gd || (Gd = 1, (function(r) {
    function i(Q, le) {
      var X = Q.length;
      Q.push(le);
      e: for (; 0 < X; ) {
        var T = X - 1 >>> 1, S = Q[T];
        if (0 < c(S, le)) Q[T] = le, Q[X] = S, X = T;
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
          if (0 > c(_e, X)) H < S && 0 > c(ie, _e) ? (Q[T] = ie, Q[H] = X, T = H) : (Q[T] = _e, Q[ve] = X, T = ve);
          else if (H < S && 0 > c(ie, X)) Q[T] = ie, Q[H] = X, T = H;
          else break e;
        }
      }
      return le;
    }
    function c(Q, le) {
      var X = Q.sortIndex - le.sortIndex;
      return X !== 0 ? X : Q.id - le.id;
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
    var k = [], g = [], v = 1, x = null, j = 3, C = !1, _ = !1, w = !1, E = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function V(Q) {
      for (var le = o(g); le !== null; ) {
        if (le.callback === null) u(g);
        else if (le.startTime <= Q) u(g), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = o(g);
      }
    }
    function B(Q) {
      if (w = !1, V(Q), !_) if (o(k) !== null) _ = !0, de(z);
      else {
        var le = o(g);
        le !== null && ce(B, le.startTime - Q);
      }
    }
    function z(Q, le) {
      _ = !1, w && (w = !1, D(P), P = -1), C = !0;
      var X = j;
      try {
        for (V(le), x = o(k); x !== null && (!(x.expirationTime > le) || Q && !me()); ) {
          var T = x.callback;
          if (typeof T == "function") {
            x.callback = null, j = x.priorityLevel;
            var S = T(x.expirationTime <= le);
            le = r.unstable_now(), typeof S == "function" ? x.callback = S : x === o(k) && u(k), V(le);
          } else u(k);
          x = o(k);
        }
        if (x !== null) var ee = !0;
        else {
          var ve = o(g);
          ve !== null && ce(B, ve.startTime - le), ee = !1;
        }
        return ee;
      } finally {
        x = null, j = X, C = !1;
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
      return S = X + S, Q = { id: v++, callback: le, priorityLevel: Q, startTime: X, expirationTime: S, sortIndex: -1 }, X > T ? (Q.sortIndex = X, i(g, Q), o(k) === null && Q === o(g) && (w ? (D(P), P = -1) : w = !0, ce(B, X - T))) : (Q.sortIndex = S, i(k, Q), _ || C || (_ = !0, de(z))), Q;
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
  })(Cl)), Cl;
}
var Wd;
function Pp() {
  return Wd || (Wd = 1, Nl.exports = Ap()), Nl.exports;
}
var Qd;
function Lp() {
  if (Qd) return Jt;
  Qd = 1;
  var r = cu(), i = Pp();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function h(e, t) {
    f(e, t), f(e + "Capture", t);
  }
  function f(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var m = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, g = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, x = {};
  function j(e) {
    return k.call(x, e) ? !0 : k.call(v, e) ? !1 : g.test(e) ? x[e] = !0 : (v[e] = !0, !1);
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
  function w(e, t, n, s, l, d, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = d, this.removeEmptyString = p;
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
`), d = s.stack.split(`
`), p = l.length - 1, y = d.length - 1; 1 <= p && 0 <= y && l[p] !== d[y]; ) y--;
        for (; 1 <= p && 0 <= y; p--, y--) if (l[p] !== d[y]) {
          if (p !== 1 || y !== 1)
            do
              if (p--, y--, 0 > y || l[p] !== d[y]) {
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
      var l = n.get, d = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(p) {
        s = "" + p, d.call(this, p);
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
  function Ri(e, t, n) {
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
  if (m) try {
    var rt = {};
    Object.defineProperty(rt, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", rt, rt), window.removeEventListener("test", rt, rt);
  } catch {
    He = !1;
  }
  function lt(e, t, n, s, l, d, p, y, N) {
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
  function yr(e, t, n, s, l, d, p, y, N) {
    kt = !1, Ut = null, lt.apply(kr, arguments);
  }
  function ms(e, t, n, s, l, d, p, y, N) {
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
  function Oi(e) {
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
      var d = l.alternate;
      if (d === null) {
        if (s = l.return, s !== null) {
          n = s;
          continue;
        }
        break;
      }
      if (l.child === d.child) {
        for (d = l.child; d; ) {
          if (d === n) return Oi(l), e;
          if (d === s) return Oi(l), t;
          d = d.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = d;
      else {
        for (var p = !1, y = l.child; y; ) {
          if (y === n) {
            p = !0, n = l, s = d;
            break;
          }
          if (y === s) {
            p = !0, s = l, n = d;
            break;
          }
          y = y.sibling;
        }
        if (!p) {
          for (y = d.child; y; ) {
            if (y === n) {
              p = !0, n = d, s = l;
              break;
            }
            if (y === s) {
              p = !0, s = d, n = l;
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
  var At = i.unstable_scheduleCallback, ys = i.unstable_cancelCallback, gs = i.unstable_shouldYield, za = i.unstable_requestPaint, ht = i.unstable_now, Vn = i.unstable_getCurrentPriorityLevel, xn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, ke = i.unstable_NormalPriority, Xe = i.unstable_LowPriority, xt = i.unstable_IdlePriority, nt = null, Nt = null;
  function fn(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(nt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : Hf, Kf = Math.log, Uf = Math.LN2;
  function Hf(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Kf(e) / Uf | 0) | 0;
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
    var s = 0, l = e.suspendedLanes, d = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var y = p & ~l;
      y !== 0 ? s = gr(y) : (d &= p, d !== 0 && (s = gr(d)));
    } else p = n & ~l, p !== 0 ? s = gr(p) : d !== 0 && (s = gr(d));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, d = t & -t, l >= d || l === 16 && (d & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - jt(t), l = 1 << n, s |= e[n], t &= ~l;
    return s;
  }
  function Gf(e, t) {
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
  function Wf(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var p = 31 - jt(d), y = 1 << p, N = l[p];
      N === -1 ? ((y & n) === 0 || (y & s) !== 0) && (l[p] = Gf(y, t)) : N <= t && (e.expiredLanes |= y), d &= ~y;
    }
  }
  function Va(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function gu() {
    var e = xs;
    return xs <<= 1, (xs & 4194240) === 0 && (xs = 64), e;
  }
  function Ka(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function xr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - jt(t), e[t] = n;
  }
  function Qf(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - jt(n), d = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~d;
    }
  }
  function Ua(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - jt(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var et = 0;
  function xu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ju, Ha, Su, wu, Eu, Ga = !1, ws = [], Kn = null, Un = null, Hn = null, jr = /* @__PURE__ */ new Map(), Sr = /* @__PURE__ */ new Map(), Gn = [], Yf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Nu(e, t) {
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
  function wr(e, t, n, s, l, d) {
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: d, targetContainers: [l] }, t !== null && (t = Ir(t), t !== null && Ha(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Jf(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Kn = wr(Kn, e, t, n, s, l), !0;
      case "dragenter":
        return Un = wr(Un, e, t, n, s, l), !0;
      case "mouseover":
        return Hn = wr(Hn, e, t, n, s, l), !0;
      case "pointerover":
        var d = l.pointerId;
        return jr.set(d, wr(jr.get(d) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return d = l.pointerId, Sr.set(d, wr(Sr.get(d) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function Cu(e) {
    var t = vi(e.target);
    if (t !== null) {
      var n = bn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = zn(n), t !== null) {
            e.blockedOn = t, Eu(e.priority, function() {
              Su(n);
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
      var n = Qa(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        vt = s, n.target.dispatchEvent(s), vt = null;
      } else return t = Ir(n), t !== null && Ha(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Tu(e, t, n) {
    Es(e) && n.delete(t);
  }
  function Xf() {
    Ga = !1, Kn !== null && Es(Kn) && (Kn = null), Un !== null && Es(Un) && (Un = null), Hn !== null && Es(Hn) && (Hn = null), jr.forEach(Tu), Sr.forEach(Tu);
  }
  function Er(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ga || (Ga = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, Xf)));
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
    for (; 0 < Gn.length && (n = Gn[0], n.blockedOn === null); ) Cu(n), n.blockedOn === null && Gn.shift();
  }
  var $i = B.ReactCurrentBatchConfig, Ns = !0;
  function Zf(e, t, n, s) {
    var l = et, d = $i.transition;
    $i.transition = null;
    try {
      et = 1, Wa(e, t, n, s);
    } finally {
      et = l, $i.transition = d;
    }
  }
  function qf(e, t, n, s) {
    var l = et, d = $i.transition;
    $i.transition = null;
    try {
      et = 4, Wa(e, t, n, s);
    } finally {
      et = l, $i.transition = d;
    }
  }
  function Wa(e, t, n, s) {
    if (Ns) {
      var l = Qa(e, t, n, s);
      if (l === null) ho(e, t, s, Cs, n), Nu(e, s);
      else if (Jf(l, e, t, n, s)) s.stopPropagation();
      else if (Nu(e, s), t & 4 && -1 < Yf.indexOf(e)) {
        for (; l !== null; ) {
          var d = Ir(l);
          if (d !== null && ju(d), d = Qa(e, t, n, s), d === null && ho(e, t, s, Cs, n), d === l) break;
          l = d;
        }
        l !== null && s.stopPropagation();
      } else ho(e, t, s, null, n);
    }
  }
  var Cs = null;
  function Qa(e, t, n, s) {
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
  function Mu(e) {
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
  var Wn = null, Ya = null, Ts = null;
  function bu() {
    if (Ts) return Ts;
    var e, t = Ya, n = t.length, s, l = "value" in Wn ? Wn.value : Wn.textContent, d = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[d - s]; s++) ;
    return Ts = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Ms(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function bs() {
    return !0;
  }
  function _u() {
    return !1;
  }
  function Xt(e) {
    function t(n, s, l, d, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = d, this.target = p, this.currentTarget = null;
      for (var y in e) e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(d) : d[y]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? bs : _u, this.isPropagationStopped = _u, this;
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
  var Ii = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Ja = Xt(Ii), Cr = X({}, Ii, { view: 0, detail: 0 }), em = Xt(Cr), Xa, Za, Tr, _s = X({}, Cr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: eo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Tr && (Tr && e.type === "mousemove" ? (Xa = e.screenX - Tr.screenX, Za = e.screenY - Tr.screenY) : Za = Xa = 0, Tr = e), Xa);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Za;
  } }), Au = Xt(_s), tm = X({}, _s, { dataTransfer: 0 }), nm = Xt(tm), im = X({}, Cr, { relatedTarget: 0 }), qa = Xt(im), rm = X({}, Ii, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), sm = Xt(rm), am = X({}, Ii, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), om = Xt(am), lm = X({}, Ii, { data: 0 }), Pu = Xt(lm), um = {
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
  }, cm = {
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
  }, dm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function hm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = dm[e]) ? !!t[e] : !1;
  }
  function eo() {
    return hm;
  }
  var fm = X({}, Cr, { key: function(e) {
    if (e.key) {
      var t = um[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ms(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? cm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: eo, charCode: function(e) {
    return e.type === "keypress" ? Ms(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ms(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), mm = Xt(fm), pm = X({}, _s, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Lu = Xt(pm), vm = X({}, Cr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: eo }), km = Xt(vm), ym = X({}, Ii, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), gm = Xt(ym), xm = X({}, _s, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), jm = Xt(xm), Sm = [9, 13, 27, 32], to = m && "CompositionEvent" in window, Mr = null;
  m && "documentMode" in document && (Mr = document.documentMode);
  var wm = m && "TextEvent" in window && !Mr, Ru = m && (!to || Mr && 8 < Mr && 11 >= Mr), Ou = " ", $u = !1;
  function Iu(e, t) {
    switch (e) {
      case "keyup":
        return Sm.indexOf(t.keyCode) !== -1;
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
  function Fu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Fi = !1;
  function Em(e, t) {
    switch (e) {
      case "compositionend":
        return Fu(t);
      case "keypress":
        return t.which !== 32 ? null : ($u = !0, Ou);
      case "textInput":
        return e = t.data, e === Ou && $u ? null : e;
      default:
        return null;
    }
  }
  function Nm(e, t) {
    if (Fi) return e === "compositionend" || !to && Iu(e, t) ? (e = bu(), Ts = Ya = Wn = null, Fi = !1, e) : null;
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
        return Ru && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Cm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Du(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Cm[e.type] : t === "textarea";
  }
  function Bu(e, t, n, s) {
    fi(s), t = Os(t, "onChange"), 0 < t.length && (n = new Ja("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var br = null, _r = null;
  function Tm(e) {
    rc(e, 0);
  }
  function As(e) {
    var t = Ki(e);
    if (oe(t)) return e;
  }
  function Mm(e, t) {
    if (e === "change") return t;
  }
  var zu = !1;
  if (m) {
    var no;
    if (m) {
      var io = "oninput" in document;
      if (!io) {
        var Vu = document.createElement("div");
        Vu.setAttribute("oninput", "return;"), io = typeof Vu.oninput == "function";
      }
      no = io;
    } else no = !1;
    zu = no && (!document.documentMode || 9 < document.documentMode);
  }
  function Ku() {
    br && (br.detachEvent("onpropertychange", Uu), _r = br = null);
  }
  function Uu(e) {
    if (e.propertyName === "value" && As(_r)) {
      var t = [];
      Bu(t, _r, e, Et(e)), Ri(Tm, t);
    }
  }
  function bm(e, t, n) {
    e === "focusin" ? (Ku(), br = t, _r = n, br.attachEvent("onpropertychange", Uu)) : e === "focusout" && Ku();
  }
  function _m(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return As(_r);
  }
  function Am(e, t) {
    if (e === "click") return As(t);
  }
  function Pm(e, t) {
    if (e === "input" || e === "change") return As(t);
  }
  function Lm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var mn = typeof Object.is == "function" ? Object.is : Lm;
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
  function Hu(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Gu(e, t) {
    var n = Hu(e);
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
      n = Hu(n);
    }
  }
  function Wu(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Wu(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Qu() {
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
  function ro(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Rm(e) {
    var t = Qu(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Wu(n.ownerDocument.documentElement, n)) {
      if (s !== null && ro(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, d = Math.min(s.start, l);
          s = s.end === void 0 ? d : Math.min(s.end, l), !e.extend && d > s && (l = s, s = d, d = l), l = Gu(n, d);
          var p = Gu(
            n,
            s
          );
          l && p && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== p.node || e.focusOffset !== p.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), d > s ? (e.addRange(t), e.extend(p.node, p.offset)) : (t.setEnd(p.node, p.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Om = m && "documentMode" in document && 11 >= document.documentMode, Di = null, so = null, Pr = null, ao = !1;
  function Yu(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ao || Di == null || Di !== Se(s) || (s = Di, "selectionStart" in s && ro(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), Pr && Ar(Pr, s) || (Pr = s, s = Os(so, "onSelect"), 0 < s.length && (t = new Ja("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Di)));
  }
  function Ps(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Bi = { animationend: Ps("Animation", "AnimationEnd"), animationiteration: Ps("Animation", "AnimationIteration"), animationstart: Ps("Animation", "AnimationStart"), transitionend: Ps("Transition", "TransitionEnd") }, oo = {}, Ju = {};
  m && (Ju = document.createElement("div").style, "AnimationEvent" in window || (delete Bi.animationend.animation, delete Bi.animationiteration.animation, delete Bi.animationstart.animation), "TransitionEvent" in window || delete Bi.transitionend.transition);
  function Ls(e) {
    if (oo[e]) return oo[e];
    if (!Bi[e]) return e;
    var t = Bi[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Ju) return oo[e] = t[n];
    return e;
  }
  var Xu = Ls("animationend"), Zu = Ls("animationiteration"), qu = Ls("animationstart"), ec = Ls("transitionend"), tc = /* @__PURE__ */ new Map(), nc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Qn(e, t) {
    tc.set(e, t), h(t, [e]);
  }
  for (var lo = 0; lo < nc.length; lo++) {
    var uo = nc[lo], $m = uo.toLowerCase(), Im = uo[0].toUpperCase() + uo.slice(1);
    Qn($m, "on" + Im);
  }
  Qn(Xu, "onAnimationEnd"), Qn(Zu, "onAnimationIteration"), Qn(qu, "onAnimationStart"), Qn("dblclick", "onDoubleClick"), Qn("focusin", "onFocus"), Qn("focusout", "onBlur"), Qn(ec, "onTransitionEnd"), f("onMouseEnter", ["mouseout", "mouseover"]), f("onMouseLeave", ["mouseout", "mouseover"]), f("onPointerEnter", ["pointerout", "pointerover"]), f("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Lr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Fm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Lr));
  function ic(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, ms(s, t, void 0, e), e.currentTarget = null;
  }
  function rc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var d = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var y = s[p], N = y.instance, F = y.currentTarget;
          if (y = y.listener, N !== d && l.isPropagationStopped()) break e;
          ic(l, y, F), d = N;
        }
        else for (p = 0; p < s.length; p++) {
          if (y = s[p], N = y.instance, F = y.currentTarget, y = y.listener, N !== d && l.isPropagationStopped()) break e;
          ic(l, y, F), d = N;
        }
      }
    }
    if (hn) throw e = Bn, hn = !1, Bn = null, e;
  }
  function ut(e, t) {
    var n = t[yo];
    n === void 0 && (n = t[yo] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (sc(t, e, 2, !1), n.add(s));
  }
  function co(e, t, n) {
    var s = 0;
    t && (s |= 4), sc(n, e, s, t);
  }
  var Rs = "_reactListening" + Math.random().toString(36).slice(2);
  function Rr(e) {
    if (!e[Rs]) {
      e[Rs] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Fm.has(n) || co(n, !1, e), co(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Rs] || (t[Rs] = !0, co("selectionchange", !1, t));
    }
  }
  function sc(e, t, n, s) {
    switch (Mu(t)) {
      case 1:
        var l = Zf;
        break;
      case 4:
        l = qf;
        break;
      default:
        l = Wa;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function ho(e, t, n, s, l) {
    var d = s;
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
            s = d = p;
            continue e;
          }
          y = y.parentNode;
        }
      }
      s = s.return;
    }
    Ri(function() {
      var F = d, J = Et(n), q = [];
      e: {
        var W = tc.get(e);
        if (W !== void 0) {
          var pe = Ja, Ee = e;
          switch (e) {
            case "keypress":
              if (Ms(n) === 0) break e;
            case "keydown":
            case "keyup":
              pe = mm;
              break;
            case "focusin":
              Ee = "focus", pe = qa;
              break;
            case "focusout":
              Ee = "blur", pe = qa;
              break;
            case "beforeblur":
            case "afterblur":
              pe = qa;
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
              pe = Au;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              pe = nm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              pe = km;
              break;
            case Xu:
            case Zu:
            case qu:
              pe = sm;
              break;
            case ec:
              pe = gm;
              break;
            case "scroll":
              pe = em;
              break;
            case "wheel":
              pe = jm;
              break;
            case "copy":
            case "cut":
            case "paste":
              pe = om;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              pe = Lu;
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
            if (Ce = Au, te = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = Lu, te = "onPointerLeave", L = "onPointerEnter", M = "pointer"), yt = pe == null ? W : Ki(pe), $ = Ee == null ? W : Ki(Ee), W = new Ce(te, M + "leave", pe, n, J), W.target = yt, W.relatedTarget = $, te = null, vi(J) === F && (Ce = new Ce(L, M + "enter", Ee, n, J), Ce.target = $, Ce.relatedTarget = yt, te = Ce), yt = te, pe && Ee) t: {
              for (Ce = pe, L = Ee, M = 0, $ = Ce; $; $ = zi($)) M++;
              for ($ = 0, te = L; te; te = zi(te)) $++;
              for (; 0 < M - $; ) Ce = zi(Ce), M--;
              for (; 0 < $ - M; ) L = zi(L), $--;
              for (; M--; ) {
                if (Ce === L || L !== null && Ce === L.alternate) break t;
                Ce = zi(Ce), L = zi(L);
              }
              Ce = null;
            }
            else Ce = null;
            pe !== null && ac(q, W, pe, Ce, !1), Ee !== null && yt !== null && ac(q, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (W = F ? Ki(F) : window, pe = W.nodeName && W.nodeName.toLowerCase(), pe === "select" || pe === "input" && W.type === "file") var Me = Mm;
          else if (Du(W)) if (zu) Me = Pm;
          else {
            Me = _m;
            var Le = bm;
          }
          else (pe = W.nodeName) && pe.toLowerCase() === "input" && (W.type === "checkbox" || W.type === "radio") && (Me = Am);
          if (Me && (Me = Me(e, F))) {
            Bu(q, Me, n, J);
            break e;
          }
          Le && Le(e, W, F), e === "focusout" && (Le = W._wrapperState) && Le.controlled && W.type === "number" && Pe(W, "number", W.value);
        }
        switch (Le = F ? Ki(F) : window, e) {
          case "focusin":
            (Du(Le) || Le.contentEditable === "true") && (Di = Le, so = F, Pr = null);
            break;
          case "focusout":
            Pr = so = Di = null;
            break;
          case "mousedown":
            ao = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ao = !1, Yu(q, n, J);
            break;
          case "selectionchange":
            if (Om) break;
          case "keydown":
          case "keyup":
            Yu(q, n, J);
        }
        var Re;
        if (to) e: {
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
        else Fi ? Iu(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (Ru && n.locale !== "ko" && (Fi || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && Fi && (Re = bu()) : (Wn = J, Ya = "value" in Wn ? Wn.value : Wn.textContent, Fi = !0)), Le = Os(F, Ie), 0 < Le.length && (Ie = new Pu(Ie, e, null, n, J), q.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = Fu(n), Re !== null && (Ie.data = Re)))), (Re = wm ? Em(e, n) : Nm(e, n)) && (F = Os(F, "onBeforeInput"), 0 < F.length && (J = new Pu("onBeforeInput", "beforeinput", null, n, J), q.push({ event: J, listeners: F }), J.data = Re));
      }
      rc(q, t);
    });
  }
  function Or(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Os(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, d = l.stateNode;
      l.tag === 5 && d !== null && (l = d, d = pi(e, n), d != null && s.unshift(Or(e, d, l)), d = pi(e, t), d != null && s.push(Or(e, d, l))), e = e.return;
    }
    return s;
  }
  function zi(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function ac(e, t, n, s, l) {
    for (var d = t._reactName, p = []; n !== null && n !== s; ) {
      var y = n, N = y.alternate, F = y.stateNode;
      if (N !== null && N === s) break;
      y.tag === 5 && F !== null && (y = F, l ? (N = pi(n, d), N != null && p.unshift(Or(n, N, y))) : l || (N = pi(n, d), N != null && p.push(Or(n, N, y)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Dm = /\r\n?/g, Bm = /\u0000|\uFFFD/g;
  function oc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Dm, `
`).replace(Bm, "");
  }
  function $s(e, t, n) {
    if (t = oc(t), oc(e) !== t && n) throw Error(o(425));
  }
  function Is() {
  }
  var fo = null, mo = null;
  function po(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var vo = typeof setTimeout == "function" ? setTimeout : void 0, zm = typeof clearTimeout == "function" ? clearTimeout : void 0, lc = typeof Promise == "function" ? Promise : void 0, Vm = typeof queueMicrotask == "function" ? queueMicrotask : typeof lc < "u" ? function(e) {
    return lc.resolve(null).then(e).catch(Km);
  } : vo;
  function Km(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ko(e, t) {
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
  function uc(e) {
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
  var Vi = Math.random().toString(36).slice(2), jn = "__reactFiber$" + Vi, $r = "__reactProps$" + Vi, _n = "__reactContainer$" + Vi, yo = "__reactEvents$" + Vi, Um = "__reactListeners$" + Vi, Hm = "__reactHandles$" + Vi;
  function vi(e) {
    var t = e[jn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_n] || n[jn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = uc(e); e !== null; ) {
          if (n = e[jn]) return n;
          e = uc(e);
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
  function Ki(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Fs(e) {
    return e[$r] || null;
  }
  var go = [], Ui = -1;
  function Jn(e) {
    return { current: e };
  }
  function ct(e) {
    0 > Ui || (e.current = go[Ui], go[Ui] = null, Ui--);
  }
  function ot(e, t) {
    Ui++, go[Ui] = e.current, e.current = t;
  }
  var Xn = {}, $t = Jn(Xn), Ht = Jn(!1), ki = Xn;
  function Hi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Xn;
    var s = e.stateNode;
    if (s && s.__reactInternalMemoizedUnmaskedChildContext === t) return s.__reactInternalMemoizedMaskedChildContext;
    var l = {}, d;
    for (d in n) l[d] = t[d];
    return s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Gt(e) {
    return e = e.childContextTypes, e != null;
  }
  function Ds() {
    ct(Ht), ct($t);
  }
  function cc(e, t, n) {
    if ($t.current !== Xn) throw Error(o(168));
    ot($t, t), ot(Ht, n);
  }
  function dc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return X({}, n, s);
  }
  function Bs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Xn, ki = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function hc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = dc(e, t, ki), s.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var An = null, zs = !1, xo = !1;
  function fc(e) {
    An === null ? An = [e] : An.push(e);
  }
  function Gm(e) {
    zs = !0, fc(e);
  }
  function Zn() {
    if (!xo && An !== null) {
      xo = !0;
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
        et = t, xo = !1;
      }
    }
    return null;
  }
  var Gi = [], Wi = 0, Vs = null, Ks = 0, rn = [], sn = 0, yi = null, Pn = 1, Ln = "";
  function gi(e, t) {
    Gi[Wi++] = Ks, Gi[Wi++] = Vs, Vs = e, Ks = t;
  }
  function mc(e, t, n) {
    rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = yi, yi = e;
    var s = Pn;
    e = Ln;
    var l = 32 - jt(s) - 1;
    s &= ~(1 << l), n += 1;
    var d = 32 - jt(t) + l;
    if (30 < d) {
      var p = l - l % 5;
      d = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, Pn = 1 << 32 - jt(t) + l | n << l | s, Ln = d + e;
    } else Pn = 1 << d | n << l | s, Ln = e;
  }
  function jo(e) {
    e.return !== null && (gi(e, 1), mc(e, 1, 0));
  }
  function So(e) {
    for (; e === Vs; ) Vs = Gi[--Wi], Gi[Wi] = null, Ks = Gi[--Wi], Gi[Wi] = null;
    for (; e === yi; ) yi = rn[--sn], rn[sn] = null, Ln = rn[--sn], rn[sn] = null, Pn = rn[--sn], rn[sn] = null;
  }
  var Zt = null, qt = null, dt = !1, pn = null;
  function pc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function vc(e, t) {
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
  function wo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Eo(e) {
    if (dt) {
      var t = qt;
      if (t) {
        var n = t;
        if (!vc(e, t)) {
          if (wo(e)) throw Error(o(418));
          t = Yn(n.nextSibling);
          var s = Zt;
          t && vc(e, t) ? pc(s, n) : (e.flags = e.flags & -4097 | 2, dt = !1, Zt = e);
        }
      } else {
        if (wo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, Zt = e;
      }
    }
  }
  function kc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function Us(e) {
    if (e !== Zt) return !1;
    if (!dt) return kc(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !po(e.type, e.memoizedProps)), t && (t = qt)) {
      if (wo(e)) throw yc(), Error(o(418));
      for (; t; ) pc(e, t), t = Yn(t.nextSibling);
    }
    if (kc(e), e.tag === 13) {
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
  function yc() {
    for (var e = qt; e; ) e = Yn(e.nextSibling);
  }
  function Qi() {
    qt = Zt = null, dt = !1;
  }
  function No(e) {
    pn === null ? pn = [e] : pn.push(e);
  }
  var Wm = B.ReactCurrentBatchConfig;
  function Fr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, d = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === d ? t.ref : (t = function(p) {
          var y = l.refs;
          p === null ? delete y[d] : y[d] = p;
        }, t._stringRef = d, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Hs(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function gc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function xc(e) {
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
    function d(L, M, $) {
      return L.index = $, e ? ($ = L.alternate, $ !== null ? ($ = $.index, $ < M ? (L.flags |= 2, M) : $) : (L.flags |= 2, M)) : (L.flags |= 1048576, M);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function y(L, M, $, te) {
      return M === null || M.tag !== 6 ? (M = vl($, L.mode, te), M.return = L, M) : (M = l(M, $), M.return = L, M);
    }
    function N(L, M, $, te) {
      var Me = $.type;
      return Me === O ? J(L, M, $.props.children, te, $.key) : M !== null && (M.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && gc(Me) === M.type) ? (te = l(M, $.props), te.ref = Fr(L, M, $), te.return = L, te) : (te = pa($.type, $.key, $.props, null, L.mode, te), te.ref = Fr(L, M, $), te.return = L, te);
    }
    function F(L, M, $, te) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== $.containerInfo || M.stateNode.implementation !== $.implementation ? (M = kl($, L.mode, te), M.return = L, M) : (M = l(M, $.children || []), M.return = L, M);
    }
    function J(L, M, $, te, Me) {
      return M === null || M.tag !== 7 ? (M = Ti($, L.mode, te, Me), M.return = L, M) : (M = l(M, $), M.return = L, M);
    }
    function q(L, M, $) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = vl("" + M, L.mode, $), M.return = L, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case z:
            return $ = pa(M.type, M.key, M.props, null, L.mode, $), $.ref = Fr(L, null, M), $.return = L, $;
          case Y:
            return M = kl(M, L.mode, $), M.return = L, M;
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
        e && Re && Ze.alternate === null && t(L, Re), M = d(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze, Re = Mt;
      }
      if (Ie === $.length) return n(L, Re), dt && gi(L, Ie), Me;
      if (Re === null) {
        for (; Ie < $.length; Ie++) Re = q(L, $[Ie], te), Re !== null && (M = d(Re, M, Ie), Le === null ? Me = Re : Le.sibling = Re, Le = Re);
        return dt && gi(L, Ie), Me;
      }
      for (Re = s(L, Re); Ie < $.length; Ie++) Mt = pe(Re, L, Ie, $[Ie], te), Mt !== null && (e && Mt.alternate !== null && Re.delete(Mt.key === null ? Ie : Mt.key), M = d(Mt, M, Ie), Le === null ? Me = Mt : Le.sibling = Mt, Le = Mt);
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
        e && Re && oi.alternate === null && t(L, Re), M = d(oi, M, Ie), Le === null ? Me = oi : Le.sibling = oi, Le = oi, Re = Mt;
      }
      if (Ze.done) return n(
        L,
        Re
      ), dt && gi(L, Ie), Me;
      if (Re === null) {
        for (; !Ze.done; Ie++, Ze = $.next()) Ze = q(L, Ze.value, te), Ze !== null && (M = d(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
        return dt && gi(L, Ie), Me;
      }
      for (Re = s(L, Re); !Ze.done; Ie++, Ze = $.next()) Ze = pe(Re, L, Ie, Ze.value, te), Ze !== null && (e && Ze.alternate !== null && Re.delete(Ze.key === null ? Ie : Ze.key), M = d(Ze, M, Ie), Le === null ? Me = Ze : Le.sibling = Ze, Le = Ze);
      return e && Re.forEach(function(Cp) {
        return t(L, Cp);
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
                  } else if (Le.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && gc(Me) === Le.type) {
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
              M = kl($, L.mode, te), M.return = L, L = M;
            }
            return p(L);
          case de:
            return Le = $._init, yt(L, M, Le($._payload), te);
        }
        if (Be($)) return Ee(L, M, $, te);
        if (le($)) return Ce(L, M, $, te);
        Hs(L, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" ? ($ = "" + $, M !== null && M.tag === 6 ? (n(L, M.sibling), M = l(M, $), M.return = L, L = M) : (n(L, M), M = vl($, L.mode, te), M.return = L, L = M), p(L)) : n(L, M);
    }
    return yt;
  }
  var Yi = xc(!0), jc = xc(!1), Gs = Jn(null), Ws = null, Ji = null, Co = null;
  function To() {
    Co = Ji = Ws = null;
  }
  function Mo(e) {
    var t = Gs.current;
    ct(Gs), e._currentValue = t;
  }
  function bo(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Xi(e, t) {
    Ws = e, Co = Ji = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Wt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Co !== e) if (e = { context: e, memoizedValue: t, next: null }, Ji === null) {
      if (Ws === null) throw Error(o(308));
      Ji = e, Ws.dependencies = { lanes: 0, firstContext: e };
    } else Ji = Ji.next = e;
    return t;
  }
  var xi = null;
  function _o(e) {
    xi === null ? xi = [e] : xi.push(e);
  }
  function Sc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, _o(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Rn(e, s);
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var qn = !1;
  function Ao(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function wc(e, t) {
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
    return l = s.interleaved, l === null ? (t.next = t, _o(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Rn(e, n);
  }
  function Qs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ua(e, n);
    }
  }
  function Ec(e, t) {
    var n = e.updateQueue, s = e.alternate;
    if (s !== null && (s = s.updateQueue, n === s)) {
      var l = null, d = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var p = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          d === null ? l = d = p : d = d.next = p, n = n.next;
        } while (n !== null);
        d === null ? l = d = t : d = d.next = t;
      } else l = d = t;
      n = { baseState: s.baseState, firstBaseUpdate: l, lastBaseUpdate: d, shared: s.shared, effects: s.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function Ys(e, t, n, s) {
    var l = e.updateQueue;
    qn = !1;
    var d = l.firstBaseUpdate, p = l.lastBaseUpdate, y = l.shared.pending;
    if (y !== null) {
      l.shared.pending = null;
      var N = y, F = N.next;
      N.next = null, p === null ? d = F : p.next = F, p = N;
      var J = e.alternate;
      J !== null && (J = J.updateQueue, y = J.lastBaseUpdate, y !== p && (y === null ? J.firstBaseUpdate = F : y.next = F, J.lastBaseUpdate = N));
    }
    if (d !== null) {
      var q = l.baseState;
      p = 0, J = F = N = null, y = d;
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
      } else d === null && (l.shared.lanes = 0);
      wi |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function Nc(e, t, n) {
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
  function Po(e, t) {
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
  function Zi() {
    ct(Sn), ct(Br), ct(zr);
  }
  function Cc(e) {
    ji(zr.current);
    var t = ji(Sn.current), n = Ve(t, e.type);
    t !== n && (ot(Br, e), ot(Sn, n));
  }
  function Lo(e) {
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
  var Ro = [];
  function Oo() {
    for (var e = 0; e < Ro.length; e++) Ro[e]._workInProgressVersionPrimary = null;
    Ro.length = 0;
  }
  var Xs = B.ReactCurrentDispatcher, $o = B.ReactCurrentBatchConfig, Si = 0, mt = null, St = null, Ct = null, Zs = !1, Vr = !1, Kr = 0, Qm = 0;
  function It() {
    throw Error(o(321));
  }
  function Io(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!mn(e[n], t[n])) return !1;
    return !0;
  }
  function Fo(e, t, n, s, l, d) {
    if (Si = d, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Xs.current = e === null || e.memoizedState === null ? Zm : qm, e = n(s, l), Vr) {
      d = 0;
      do {
        if (Vr = !1, Kr = 0, 25 <= d) throw Error(o(301));
        d += 1, Ct = St = null, t.updateQueue = null, Xs.current = ep, e = n(s, l);
      } while (Vr);
    }
    if (Xs.current = ta, t = St !== null && St.next !== null, Si = 0, Ct = St = mt = null, Zs = !1, t) throw Error(o(300));
    return e;
  }
  function Do() {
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
  function Bo(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = St, l = s.baseQueue, d = n.pending;
    if (d !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = d.next, d.next = p;
      }
      s.baseQueue = l = d, n.pending = null;
    }
    if (l !== null) {
      d = l.next, s = s.baseState;
      var y = p = null, N = null, F = d;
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
      } while (F !== null && F !== d);
      N === null ? p = s : N.next = y, mn(s, t.memoizedState) || (Wt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = N, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        d = l.lane, mt.lanes |= d, wi |= d, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function zo(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = n.dispatch, l = n.pending, d = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var p = l = l.next;
      do
        d = e(d, p.action), p = p.next;
      while (p !== l);
      mn(d, t.memoizedState) || (Wt = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), n.lastRenderedState = d;
    }
    return [d, s];
  }
  function Tc() {
  }
  function Mc(e, t) {
    var n = mt, s = on(), l = t(), d = !mn(s.memoizedState, l);
    if (d && (s.memoizedState = l, Wt = !0), s = s.queue, Vo(Ac.bind(null, n, s, e), [e]), s.getSnapshot !== t || d || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, Hr(9, _c.bind(null, n, s, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || bc(n, t, l);
    }
    return l;
  }
  function bc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function _c(e, t, n, s) {
    t.value = n, t.getSnapshot = s, Pc(t) && Lc(e);
  }
  function Ac(e, t, n) {
    return n(function() {
      Pc(t) && Lc(e);
    });
  }
  function Pc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !mn(e, n);
    } catch {
      return !0;
    }
  }
  function Lc(e) {
    var t = Rn(e, 1);
    t !== null && gn(t, e, 1, -1);
  }
  function Rc(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ur, lastRenderedState: e }, t.queue = e, e = e.dispatch = Xm.bind(null, mt, e), [t.memoizedState, e];
  }
  function Hr(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Oc() {
    return on().memoizedState;
  }
  function qs(e, t, n, s) {
    var l = wn();
    mt.flags |= e, l.memoizedState = Hr(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function ea(e, t, n, s) {
    var l = on();
    s = s === void 0 ? null : s;
    var d = void 0;
    if (St !== null) {
      var p = St.memoizedState;
      if (d = p.destroy, s !== null && Io(s, p.deps)) {
        l.memoizedState = Hr(t, n, d, s);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = Hr(1 | t, n, d, s);
  }
  function $c(e, t) {
    return qs(8390656, 8, e, t);
  }
  function Vo(e, t) {
    return ea(2048, 8, e, t);
  }
  function Ic(e, t) {
    return ea(4, 2, e, t);
  }
  function Fc(e, t) {
    return ea(4, 4, e, t);
  }
  function Dc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Bc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ea(4, 4, Dc.bind(null, t, e), n);
  }
  function Ko() {
  }
  function zc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Io(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Vc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Io(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Kc(e, t, n) {
    return (Si & 21) === 0 ? (e.baseState && (e.baseState = !1, Wt = !0), e.memoizedState = n) : (mn(n, t) || (n = gu(), mt.lanes |= n, wi |= n, e.baseState = !0), t);
  }
  function Ym(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = $o.transition;
    $o.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, $o.transition = s;
    }
  }
  function Uc() {
    return on().memoizedState;
  }
  function Jm(e, t, n) {
    var s = ri(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, Hc(e)) Gc(t, n);
    else if (n = Sc(e, t, n, s), n !== null) {
      var l = Vt();
      gn(n, e, s, l), Wc(n, t, s);
    }
  }
  function Xm(e, t, n) {
    var s = ri(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Hc(e)) Gc(t, l);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) try {
        var p = t.lastRenderedState, y = d(p, n);
        if (l.hasEagerState = !0, l.eagerState = y, mn(y, p)) {
          var N = t.interleaved;
          N === null ? (l.next = l, _o(t)) : (l.next = N.next, N.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Sc(e, t, l, s), n !== null && (l = Vt(), gn(n, e, s, l), Wc(n, t, s));
    }
  }
  function Hc(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function Gc(e, t) {
    Vr = Zs = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Wc(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ua(e, n);
    }
  }
  var ta = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, Zm = { readContext: an, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: $c, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, qs(
      4194308,
      4,
      Dc.bind(null, t, e),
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
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = Jm.bind(null, mt, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Rc, useDebugValue: Ko, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = Rc(!1), t = e[0];
    return e = Ym.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = mt, l = wn();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || bc(s, t, n);
    }
    l.memoizedState = n;
    var d = { value: n, getSnapshot: t };
    return l.queue = d, $c(Ac.bind(
      null,
      s,
      d,
      e
    ), [e]), s.flags |= 2048, Hr(9, _c.bind(null, s, d, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Ln, s = Pn;
      n = (s & ~(1 << 32 - jt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Kr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Qm++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, qm = {
    readContext: an,
    useCallback: zc,
    useContext: an,
    useEffect: Vo,
    useImperativeHandle: Bc,
    useInsertionEffect: Ic,
    useLayoutEffect: Fc,
    useMemo: Vc,
    useReducer: Bo,
    useRef: Oc,
    useState: function() {
      return Bo(Ur);
    },
    useDebugValue: Ko,
    useDeferredValue: function(e) {
      var t = on();
      return Kc(t, St.memoizedState, e);
    },
    useTransition: function() {
      var e = Bo(Ur)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Tc,
    useSyncExternalStore: Mc,
    useId: Uc,
    unstable_isNewReconciler: !1
  }, ep = { readContext: an, useCallback: zc, useContext: an, useEffect: Vo, useImperativeHandle: Bc, useInsertionEffect: Ic, useLayoutEffect: Fc, useMemo: Vc, useReducer: zo, useRef: Oc, useState: function() {
    return zo(Ur);
  }, useDebugValue: Ko, useDeferredValue: function(e) {
    var t = on();
    return St === null ? t.memoizedState = e : Kc(t, St.memoizedState, e);
  }, useTransition: function() {
    var e = zo(Ur)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Tc, useSyncExternalStore: Mc, useId: Uc, unstable_isNewReconciler: !1 };
  function vn(e, t) {
    if (e && e.defaultProps) {
      t = X({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Uo(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : X({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var na = { isMounted: function(e) {
    return (e = e._reactInternals) ? bn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ri(e), d = On(s, l);
    d.payload = t, n != null && (d.callback = n), t = ei(e, d, l), t !== null && (gn(t, e, l, s), Qs(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ri(e), d = On(s, l);
    d.tag = 1, d.payload = t, n != null && (d.callback = n), t = ei(e, d, l), t !== null && (gn(t, e, l, s), Qs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), s = ri(e), l = On(n, s);
    l.tag = 2, t != null && (l.callback = t), t = ei(e, l, s), t !== null && (gn(t, e, s, n), Qs(t, e, s));
  } };
  function Qc(e, t, n, s, l, d, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, d, p) : t.prototype && t.prototype.isPureReactComponent ? !Ar(n, s) || !Ar(l, d) : !0;
  }
  function Yc(e, t, n) {
    var s = !1, l = Xn, d = t.contextType;
    return typeof d == "object" && d !== null ? d = an(d) : (l = Gt(t) ? ki : $t.current, s = t.contextTypes, d = (s = s != null) ? Hi(e, l) : Xn), t = new t(n, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = na, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = d), t;
  }
  function Jc(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && na.enqueueReplaceState(t, t.state, null);
  }
  function Ho(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Ao(e);
    var d = t.contextType;
    typeof d == "object" && d !== null ? l.context = an(d) : (d = Gt(t) ? ki : $t.current, l.context = Hi(e, d)), l.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (Uo(e, t, d, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && na.enqueueReplaceState(l, l.state, null), Ys(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function qi(e, t) {
    try {
      var n = "", s = t;
      do
        n += _e(s), s = s.return;
      while (s);
      var l = n;
    } catch (d) {
      l = `
Error generating stack: ` + d.message + `
` + d.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Go(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Wo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var tp = typeof WeakMap == "function" ? WeakMap : Map;
  function Xc(e, t, n) {
    n = On(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      ua || (ua = !0, ll = s), Wo(e, t);
    }, n;
  }
  function Zc(e, t, n) {
    n = On(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        Wo(e, t);
      };
    }
    var d = e.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (n.callback = function() {
      Wo(e, t), typeof s != "function" && (ni === null ? ni = /* @__PURE__ */ new Set([this]) : ni.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function qc(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new tp();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = pp.bind(null, e, t, n), t.then(e, e));
  }
  function ed(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function td(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = On(-1, 1), t.tag = 2, ei(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var np = B.ReactCurrentOwner, Wt = !1;
  function zt(e, t, n, s) {
    t.child = e === null ? jc(t, null, n, s) : Yi(t, e.child, n, s);
  }
  function nd(e, t, n, s, l) {
    n = n.render;
    var d = t.ref;
    return Xi(t, l), s = Fo(e, t, n, s, d, l), n = Do(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && n && jo(t), t.flags |= 1, zt(e, t, s, l), t.child);
  }
  function id(e, t, n, s, l) {
    if (e === null) {
      var d = n.type;
      return typeof d == "function" && !pl(d) && d.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = d, rd(e, t, d, s, l)) : (e = pa(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, (e.lanes & l) === 0) {
      var p = d.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Ar, n(p, s) && e.ref === t.ref) return $n(e, t, l);
    }
    return t.flags |= 1, e = ai(d, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function rd(e, t, n, s, l) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (Ar(d, s) && e.ref === t.ref) if (Wt = !1, t.pendingProps = s = d, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Wt = !0);
      else return t.lanes = e.lanes, $n(e, t, l);
    }
    return Qo(e, t, n, s, l);
  }
  function sd(e, t, n) {
    var s = t.pendingProps, l = s.children, d = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(tr, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = d !== null ? d.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(tr, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = d !== null ? d.baseLanes : n, ot(tr, en), en |= s;
    }
    else d !== null ? (s = d.baseLanes | n, t.memoizedState = null) : s = n, ot(tr, en), en |= s;
    return zt(e, t, l, n), t.child;
  }
  function ad(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Qo(e, t, n, s, l) {
    var d = Gt(n) ? ki : $t.current;
    return d = Hi(t, d), Xi(t, l), n = Fo(e, t, n, s, d, l), s = Do(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, $n(e, t, l)) : (dt && s && jo(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function od(e, t, n, s, l) {
    if (Gt(n)) {
      var d = !0;
      Bs(t);
    } else d = !1;
    if (Xi(t, l), t.stateNode === null) ra(e, t), Yc(t, n, s), Ho(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, y = t.memoizedProps;
      p.props = y;
      var N = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Gt(n) ? ki : $t.current, F = Hi(t, F));
      var J = n.getDerivedStateFromProps, q = typeof J == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== s || N !== F) && Jc(t, p, s, F), qn = !1;
      var W = t.memoizedState;
      p.state = W, Ys(t, s, p, l), N = t.memoizedState, y !== s || W !== N || Ht.current || qn ? (typeof J == "function" && (Uo(t, n, J, s), N = t.memoizedState), (y = qn || Qc(t, n, y, s, W, N, F)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = N), p.props = s, p.state = N, p.context = F, s = y) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, wc(e, t), y = t.memoizedProps, F = t.type === t.elementType ? y : vn(t.type, y), p.props = F, q = t.pendingProps, W = p.context, N = n.contextType, typeof N == "object" && N !== null ? N = an(N) : (N = Gt(n) ? ki : $t.current, N = Hi(t, N));
      var pe = n.getDerivedStateFromProps;
      (J = typeof pe == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (y !== q || W !== N) && Jc(t, p, s, N), qn = !1, W = t.memoizedState, p.state = W, Ys(t, s, p, l);
      var Ee = t.memoizedState;
      y !== q || W !== Ee || Ht.current || qn ? (typeof pe == "function" && (Uo(t, n, pe, s), Ee = t.memoizedState), (F = qn || Qc(t, n, F, s, W, Ee, N) || !1) ? (J || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Ee, N), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Ee, N)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Ee), p.props = s, p.state = Ee, p.context = N, s = F) : (typeof p.componentDidUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || y === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return Yo(e, t, n, s, d, l);
  }
  function Yo(e, t, n, s, l, d) {
    ad(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && hc(t, n, !1), $n(e, t, d);
    s = t.stateNode, np.current = t;
    var y = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = Yi(t, e.child, null, d), t.child = Yi(t, null, y, d)) : zt(e, t, y, d), t.memoizedState = s.state, l && hc(t, n, !0), t.child;
  }
  function ld(e) {
    var t = e.stateNode;
    t.pendingContext ? cc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && cc(e, t.context, !1), Po(e, t.containerInfo);
  }
  function ud(e, t, n, s, l) {
    return Qi(), No(l), t.flags |= 256, zt(e, t, n, s), t.child;
  }
  var Jo = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Xo(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function cd(e, t, n) {
    var s = t.pendingProps, l = ft.current, d = !1, p = (t.flags & 128) !== 0, y;
    if ((y = p) || (y = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), y ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ft, l & 1), e === null)
      return Eo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, d ? (s = t.mode, d = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = p) : d = va(p, s, 0, null), e = Ti(e, s, n, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = Xo(n), t.memoizedState = Jo, e) : Zo(t, p));
    if (l = e.memoizedState, l !== null && (y = l.dehydrated, y !== null)) return ip(e, t, p, s, y, l, n);
    if (d) {
      d = s.fallback, p = t.mode, l = e.child, y = l.sibling;
      var N = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = N, t.deletions = null) : (s = ai(l, N), s.subtreeFlags = l.subtreeFlags & 14680064), y !== null ? d = ai(y, d) : (d = Ti(d, p, n, null), d.flags |= 2), d.return = t, s.return = t, s.sibling = d, t.child = s, s = d, d = t.child, p = e.child.memoizedState, p = p === null ? Xo(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, d.memoizedState = p, d.childLanes = e.childLanes & ~n, t.memoizedState = Jo, s;
    }
    return d = e.child, e = d.sibling, s = ai(d, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function Zo(e, t) {
    return t = va({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ia(e, t, n, s) {
    return s !== null && No(s), Yi(t, e.child, null, n), e = Zo(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function ip(e, t, n, s, l, d, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = Go(Error(o(422))), ia(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = s.fallback, l = t.mode, s = va({ mode: "visible", children: s.children }, l, 0, null), d = Ti(d, l, p, null), d.flags |= 2, s.return = t, d.return = t, s.sibling = d, t.child = s, (t.mode & 1) !== 0 && Yi(t, e.child, null, p), t.child.memoizedState = Xo(p), t.memoizedState = Jo, d);
    if ((t.mode & 1) === 0) return ia(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var y = s.dgst;
      return s = y, d = Error(o(419)), s = Go(d, s, void 0), ia(e, t, p, s);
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
        l = (l & (s.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== d.retryLane && (d.retryLane = l, Rn(e, l), gn(s, e, l, -1));
      }
      return ml(), s = Go(Error(o(421))), ia(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = vp.bind(null, e), l._reactRetry = t, null) : (e = d.treeContext, qt = Yn(l.nextSibling), Zt = t, dt = !0, pn = null, e !== null && (rn[sn++] = Pn, rn[sn++] = Ln, rn[sn++] = yi, Pn = e.id, Ln = e.overflow, yi = t), t = Zo(t, s.children), t.flags |= 4096, t);
  }
  function dd(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), bo(e.return, t, n);
  }
  function qo(e, t, n, s, l) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = s, d.tail = n, d.tailMode = l);
  }
  function hd(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, d = s.tail;
    if (zt(e, t, s.children, n), s = ft.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && dd(e, n, t);
        else if (e.tag === 19) dd(e, n, t);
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
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), qo(t, !1, l, n, d);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Js(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        qo(t, !0, n, null, d);
        break;
      case "together":
        qo(t, !1, null, null, void 0);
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
  function rp(e, t, n) {
    switch (t.tag) {
      case 3:
        ld(t), Qi();
        break;
      case 5:
        Cc(t);
        break;
      case 1:
        Gt(t.type) && Bs(t);
        break;
      case 4:
        Po(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        ot(Gs, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (ot(ft, ft.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? cd(e, t, n) : (ot(ft, ft.current & 1), e = $n(e, t, n), e !== null ? e.sibling : null);
        ot(ft, ft.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return hd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ft, ft.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, sd(e, t, n);
    }
    return $n(e, t, n);
  }
  var fd, el, md, pd;
  fd = function(e, t) {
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
  }, el = function() {
  }, md = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, ji(Sn.current);
      var d = null;
      switch (n) {
        case "input":
          l = Ae(e, l), s = Ae(e, s), d = [];
          break;
        case "select":
          l = X({}, l, { value: void 0 }), s = X({}, s, { value: void 0 }), d = [];
          break;
        case "textarea":
          l = Fe(e, l), s = Fe(e, s), d = [];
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
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (c.hasOwnProperty(F) ? d || (d = []) : (d = d || []).push(F, null));
      for (F in s) {
        var N = s[F];
        if (y = l?.[F], s.hasOwnProperty(F) && N !== y && (N != null || y != null)) if (F === "style") if (y) {
          for (p in y) !y.hasOwnProperty(p) || N && N.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in N) N.hasOwnProperty(p) && y[p] !== N[p] && (n || (n = {}), n[p] = N[p]);
        } else n || (d || (d = []), d.push(
          F,
          n
        )), n = N;
        else F === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, y = y ? y.__html : void 0, N != null && y !== N && (d = d || []).push(F, N)) : F === "children" ? typeof N != "string" && typeof N != "number" || (d = d || []).push(F, "" + N) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (c.hasOwnProperty(F) ? (N != null && F === "onScroll" && ut("scroll", e), d || y === N || (d = [])) : (d = d || []).push(F, N));
      }
      n && (d = d || []).push("style", n);
      var F = d;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, pd = function(e, t, n, s) {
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
  function sp(e, t, n) {
    var s = t.pendingProps;
    switch (So(t), t.tag) {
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
        return s = t.stateNode, Zi(), ct(Ht), ct($t), Oo(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Us(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, pn !== null && (dl(pn), pn = null))), el(e, t), Ft(t), null;
      case 5:
        Lo(t);
        var l = ji(zr.current);
        if (n = t.type, e !== null && t.stateNode != null) md(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = ji(Sn.current), Us(t)) {
            s = t.stateNode, n = t.type;
            var d = t.memoizedProps;
            switch (s[jn] = t, s[$r] = d, e = (t.mode & 1) !== 0, n) {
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
                ye(s, d), ut("invalid", s);
                break;
              case "select":
                s._wrapperState = { wasMultiple: !!d.multiple }, ut("invalid", s);
                break;
              case "textarea":
                Je(s, d), ut("invalid", s);
            }
            Oe(n, d), l = null;
            for (var p in d) if (d.hasOwnProperty(p)) {
              var y = d[p];
              p === "children" ? typeof y == "string" ? s.textContent !== y && (d.suppressHydrationWarning !== !0 && $s(s.textContent, y, e), l = ["children", y]) : typeof y == "number" && s.textContent !== "" + y && (d.suppressHydrationWarning !== !0 && $s(
                s.textContent,
                y,
                e
              ), l = ["children", "" + y]) : c.hasOwnProperty(p) && y != null && p === "onScroll" && ut("scroll", s);
            }
            switch (n) {
              case "input":
                ae(s), $e(s, d, !0);
                break;
              case "textarea":
                ae(s), Ot(s);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof d.onClick == "function" && (s.onclick = Is);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[jn] = t, e[$r] = s, fd(e, t, !1, !1), t.stateNode = e;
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
              for (d in y) if (y.hasOwnProperty(d)) {
                var N = y[d];
                d === "style" ? fe(e, N) : d === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, N != null && _t(e, N)) : d === "children" ? typeof N == "string" ? (n !== "textarea" || N !== "") && I(e, N) : typeof N == "number" && I(e, "" + N) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (c.hasOwnProperty(d) ? N != null && d === "onScroll" && ut("scroll", e) : N != null && V(e, d, N, p));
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
                  e.multiple = !!s.multiple, d = s.value, d != null ? We(e, !!s.multiple, d, !1) : s.defaultValue != null && We(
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
        if (e && t.stateNode != null) pd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = ji(zr.current), ji(Sn.current), Us(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[jn] = t, (d = s.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                $s(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && $s(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            d && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[jn] = t, t.stateNode = s;
        }
        return Ft(t), null;
      case 13:
        if (ct(ft), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && qt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) yc(), Qi(), t.flags |= 98560, d = !1;
          else if (d = Us(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(o(318));
              if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(o(317));
              d[jn] = t;
            } else Qi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), d = !1;
          } else pn !== null && (dl(pn), pn = null), d = !0;
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ft.current & 1) !== 0 ? wt === 0 && (wt = 3) : ml())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return Zi(), el(e, t), e === null && Rr(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Mo(t.type._context), Ft(t), null;
      case 17:
        return Gt(t.type) && Ds(), Ft(t), null;
      case 19:
        if (ct(ft), d = t.memoizedState, d === null) return Ft(t), null;
        if (s = (t.flags & 128) !== 0, p = d.rendering, p === null) if (s) Gr(d, !1);
        else {
          if (wt !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = Js(e), p !== null) {
              for (t.flags |= 128, Gr(d, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) d = n, e = s, d.flags &= 14680066, p = d.alternate, p === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = p.childLanes, d.lanes = p.lanes, d.child = p.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = p.memoizedProps, d.memoizedState = p.memoizedState, d.updateQueue = p.updateQueue, d.type = p.type, e = p.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ft, ft.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          d.tail !== null && ht() > nr && (t.flags |= 128, s = !0, Gr(d, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = Js(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Gr(d, !0), d.tail === null && d.tailMode === "hidden" && !p.alternate && !dt) return Ft(t), null;
          } else 2 * ht() - d.renderingStartTime > nr && n !== 1073741824 && (t.flags |= 128, s = !0, Gr(d, !1), t.lanes = 4194304);
          d.isBackwards ? (p.sibling = t.child, t.child = p) : (n = d.last, n !== null ? n.sibling = p : t.child = p, d.last = p);
        }
        return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = ht(), t.sibling = null, n = ft.current, ot(ft, s ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return fl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function ap(e, t) {
    switch (So(t), t.tag) {
      case 1:
        return Gt(t.type) && Ds(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Zi(), ct(Ht), ct($t), Oo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Lo(t), null;
      case 13:
        if (ct(ft), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Qi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(ft), null;
      case 4:
        return Zi(), null;
      case 10:
        return Mo(t.type._context), null;
      case 22:
      case 23:
        return fl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var sa = !1, Dt = !1, op = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function er(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      pt(e, t, s);
    }
    else n.current = null;
  }
  function tl(e, t, n) {
    try {
      n();
    } catch (s) {
      pt(e, t, s);
    }
  }
  var vd = !1;
  function lp(e, t) {
    if (fo = Ns, e = Qu(), ro(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var l = s.anchorOffset, d = s.focusNode;
          s = s.focusOffset;
          try {
            n.nodeType, d.nodeType;
          } catch {
            n = null;
            break e;
          }
          var p = 0, y = -1, N = -1, F = 0, J = 0, q = e, W = null;
          t: for (; ; ) {
            for (var pe; q !== n || l !== 0 && q.nodeType !== 3 || (y = p + l), q !== d || s !== 0 && q.nodeType !== 3 || (N = p + s), q.nodeType === 3 && (p += q.nodeValue.length), (pe = q.firstChild) !== null; )
              W = q, q = pe;
            for (; ; ) {
              if (q === e) break t;
              if (W === n && ++F === l && (y = p), W === d && ++J === s && (N = p), (pe = q.nextSibling) !== null) break;
              q = W, W = q.parentNode;
            }
            q = pe;
          }
          n = y === -1 || N === -1 ? null : { start: y, end: N };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (mo = { focusedElem: e, selectionRange: n }, Ns = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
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
    return Ee = vd, vd = !1, Ee;
  }
  function Wr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var d = l.destroy;
          l.destroy = void 0, d !== void 0 && tl(t, n, d);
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
  function nl(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function kd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, kd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[jn], delete t[$r], delete t[yo], delete t[Um], delete t[Hm])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function yd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function gd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || yd(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function il(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Is));
    else if (s !== 4 && (e = e.child, e !== null)) for (il(e, t, n), e = e.sibling; e !== null; ) il(e, t, n), e = e.sibling;
  }
  function rl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (rl(e, t, n), e = e.sibling; e !== null; ) rl(e, t, n), e = e.sibling;
  }
  var Pt = null, kn = !1;
  function ti(e, t, n) {
    for (n = n.child; n !== null; ) xd(e, t, n), n = n.sibling;
  }
  function xd(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(nt, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || er(n, t);
      case 6:
        var s = Pt, l = kn;
        Pt = null, ti(e, t, n), Pt = s, kn = l, Pt !== null && (kn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (kn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? ko(e.parentNode, n) : e.nodeType === 1 && ko(e, n), Nr(e)) : ko(Pt, n.stateNode));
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
            var d = l, p = d.destroy;
            d = d.tag, p !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && tl(n, t, p), l = l.next;
          } while (l !== s);
        }
        ti(e, t, n);
        break;
      case 1:
        if (!Dt && (er(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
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
  function jd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new op()), t.forEach(function(s) {
        var l = kp.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function yn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var d = e, p = t, y = p;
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
        xd(d, p, l), Pt = null, kn = !1;
        var N = l.alternate;
        N !== null && (N.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Sd(t, e), t = t.sibling;
  }
  function Sd(e, t) {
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
        yn(t, e), En(e), s & 512 && n !== null && er(n, n.return);
        break;
      case 5:
        if (yn(t, e), En(e), s & 512 && n !== null && er(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            I(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var d = e.memoizedProps, p = n !== null ? n.memoizedProps : d, y = e.type, N = e.updateQueue;
          if (e.updateQueue = null, N !== null) try {
            y === "input" && d.type === "radio" && d.name != null && ge(l, d), tt(y, p);
            var F = tt(y, d);
            for (p = 0; p < N.length; p += 2) {
              var J = N[p], q = N[p + 1];
              J === "style" ? fe(l, q) : J === "dangerouslySetInnerHTML" ? _t(l, q) : J === "children" ? I(l, q) : V(l, J, q, F);
            }
            switch (y) {
              case "input":
                we(l, d);
                break;
              case "textarea":
                st(l, d);
                break;
              case "select":
                var W = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!d.multiple;
                var pe = d.value;
                pe != null ? We(l, !!d.multiple, pe, !1) : W !== !!d.multiple && (d.defaultValue != null ? We(
                  l,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : We(l, !!d.multiple, d.multiple ? [] : "", !1));
            }
            l[$r] = d;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (yn(t, e), En(e), s & 4) {
          if (e.stateNode === null) throw Error(o(162));
          l = e.stateNode, d = e.memoizedProps;
          try {
            l.nodeValue = d;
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
        yn(t, e), En(e), l = e.child, l.flags & 8192 && (d = l.memoizedState !== null, l.stateNode.isHidden = d, !d || l.alternate !== null && l.alternate.memoizedState !== null || (ol = ht())), s & 4 && jd(e);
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
                  er(W, W.return);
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
                  er(W, W.return);
                  break;
                case 22:
                  if (W.memoizedState !== null) {
                    Nd(q);
                    continue;
                  }
              }
              pe !== null ? (pe.return = W, je = pe) : Nd(q);
            }
            J = J.sibling;
          }
          e: for (J = null, q = e; ; ) {
            if (q.tag === 5) {
              if (J === null) {
                J = q;
                try {
                  l = q.stateNode, F ? (d = l.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (y = q.stateNode, N = q.memoizedProps.style, p = N != null && N.hasOwnProperty("display") ? N.display : null, y.style.display = ue("display", p));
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
        yn(t, e), En(e), s & 4 && jd(e);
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
            if (yd(n)) {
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
            var d = gd(e);
            rl(e, d, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, y = gd(e);
            il(e, y, p);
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
  function up(e, t, n) {
    je = e, wd(e);
  }
  function wd(e, t, n) {
    for (var s = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, d = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || sa;
        if (!p) {
          var y = l.alternate, N = y !== null && y.memoizedState !== null || Dt;
          y = sa;
          var F = Dt;
          if (sa = p, (Dt = N) && !F) for (je = l; je !== null; ) p = je, N = p.child, p.tag === 22 && p.memoizedState !== null ? Cd(l) : N !== null ? (N.return = p, je = N) : Cd(l);
          for (; d !== null; ) je = d, wd(d), d = d.sibling;
          je = l, sa = y, Dt = F;
        }
        Ed(e);
      } else (l.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = l, je = d) : Ed(e);
    }
  }
  function Ed(e) {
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
              var d = t.updateQueue;
              d !== null && Nc(t, d, s);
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
                Nc(t, p, n);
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
          Dt || t.flags & 512 && nl(t);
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
  function Nd(e) {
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
  function Cd(e) {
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
            var d = t.return;
            try {
              nl(t);
            } catch (N) {
              pt(t, d, N);
            }
            break;
          case 5:
            var p = t.return;
            try {
              nl(t);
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
  var cp = Math.ceil, oa = B.ReactCurrentDispatcher, sl = B.ReactCurrentOwner, ln = B.ReactCurrentBatchConfig, Qe = 0, Tt = null, gt = null, Lt = 0, en = 0, tr = Jn(0), wt = 0, Qr = null, wi = 0, la = 0, al = 0, Yr = null, Qt = null, ol = 0, nr = 1 / 0, In = null, ua = !1, ll = null, ni = null, ca = !1, ii = null, da = 0, Jr = 0, ul = null, ha = -1, fa = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ht() : ha !== -1 ? ha : ha = ht();
  }
  function ri(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Lt !== 0 ? Lt & -Lt : Wm.transition !== null ? (fa === 0 && (fa = gu()), fa) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Mu(e.type)), e);
  }
  function gn(e, t, n, s) {
    if (50 < Jr) throw Jr = 0, ul = null, Error(o(185));
    xr(e, n, s), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (la |= n), wt === 4 && si(e, Lt)), Yt(e, s), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (nr = ht() + 500, zs && Zn()));
  }
  function Yt(e, t) {
    var n = e.callbackNode;
    Wf(e, t);
    var s = Ss(e, e === Tt ? Lt : 0);
    if (s === 0) n !== null && ys(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && ys(n), t === 1) e.tag === 0 ? Gm(Md.bind(null, e)) : fc(Md.bind(null, e)), Vm(function() {
        (Qe & 6) === 0 && Zn();
      }), n = null;
      else {
        switch (xu(s)) {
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
        n = $d(n, Td.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Td(e, t) {
    if (ha = -1, fa = 0, (Qe & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (ir() && e.callbackNode !== n) return null;
    var s = Ss(e, e === Tt ? Lt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = ma(e, s);
    else {
      t = s;
      var l = Qe;
      Qe |= 2;
      var d = _d();
      (Tt !== e || Lt !== t) && (In = null, nr = ht() + 500, Ni(e, t));
      do
        try {
          fp();
          break;
        } catch (y) {
          bd(e, y);
        }
      while (!0);
      To(), oa.current = d, Qe = l, gt !== null ? t = 0 : (Tt = null, Lt = 0, t = wt);
    }
    if (t !== 0) {
      if (t === 2 && (l = Va(e), l !== 0 && (s = l, t = cl(e, l))), t === 1) throw n = Qr, Ni(e, 0), si(e, s), Yt(e, ht()), n;
      if (t === 6) si(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !dp(l) && (t = ma(e, s), t === 2 && (d = Va(e), d !== 0 && (s = d, t = cl(e, d))), t === 1)) throw n = Qr, Ni(e, 0), si(e, s), Yt(e, ht()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ci(e, Qt, In);
            break;
          case 3:
            if (si(e, s), (s & 130023424) === s && (t = ol + 500 - ht(), 10 < t)) {
              if (Ss(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Vt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = vo(Ci.bind(null, e, Qt, In), t);
              break;
            }
            Ci(e, Qt, In);
            break;
          case 4:
            if (si(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - jt(s);
              d = 1 << p, p = t[p], p > l && (l = p), s &= ~d;
            }
            if (s = l, s = ht() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * cp(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = vo(Ci.bind(null, e, Qt, In), s);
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
    return Yt(e, ht()), e.callbackNode === n ? Td.bind(null, e) : null;
  }
  function cl(e, t) {
    var n = Yr;
    return e.current.memoizedState.isDehydrated && (Ni(e, t).flags |= 256), e = ma(e, t), e !== 2 && (t = Qt, Qt = n, t !== null && dl(t)), e;
  }
  function dl(e) {
    Qt === null ? Qt = e : Qt.push.apply(Qt, e);
  }
  function dp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var l = n[s], d = l.getSnapshot;
          l = l.value;
          try {
            if (!mn(d(), l)) return !1;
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
    for (t &= ~al, t &= ~la, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - jt(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function Md(e) {
    if ((Qe & 6) !== 0) throw Error(o(327));
    ir();
    var t = Ss(e, 0);
    if ((t & 1) === 0) return Yt(e, ht()), null;
    var n = ma(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = Va(e);
      s !== 0 && (t = s, n = cl(e, s));
    }
    if (n === 1) throw n = Qr, Ni(e, 0), si(e, t), Yt(e, ht()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ci(e, Qt, In), Yt(e, ht()), null;
  }
  function hl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (nr = ht() + 500, zs && Zn());
    }
  }
  function Ei(e) {
    ii !== null && ii.tag === 0 && (Qe & 6) === 0 && ir();
    var t = Qe;
    Qe |= 1;
    var n = ln.transition, s = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = s, ln.transition = n, Qe = t, (Qe & 6) === 0 && Zn();
    }
  }
  function fl() {
    en = tr.current, ct(tr);
  }
  function Ni(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, zm(n)), gt !== null) for (n = gt.return; n !== null; ) {
      var s = n;
      switch (So(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Ds();
          break;
        case 3:
          Zi(), ct(Ht), ct($t), Oo();
          break;
        case 5:
          Lo(s);
          break;
        case 4:
          Zi();
          break;
        case 13:
          ct(ft);
          break;
        case 19:
          ct(ft);
          break;
        case 10:
          Mo(s.type._context);
          break;
        case 22:
        case 23:
          fl();
      }
      n = n.return;
    }
    if (Tt = e, gt = e = ai(e.current, null), Lt = en = t, wt = 0, Qr = null, al = la = wi = 0, Qt = Yr = null, xi !== null) {
      for (t = 0; t < xi.length; t++) if (n = xi[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, d = n.pending;
        if (d !== null) {
          var p = d.next;
          d.next = l, s.next = p;
        }
        n.pending = s;
      }
      xi = null;
    }
    return e;
  }
  function bd(e, t) {
    do {
      var n = gt;
      try {
        if (To(), Xs.current = ta, Zs) {
          for (var s = mt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          Zs = !1;
        }
        if (Si = 0, Ct = St = mt = null, Vr = !1, Kr = 0, sl.current = null, n === null || n.return === null) {
          wt = 1, Qr = t, gt = null;
          break;
        }
        e: {
          var d = e, p = n.return, y = n, N = t;
          if (t = Lt, y.flags |= 32768, N !== null && typeof N == "object" && typeof N.then == "function") {
            var F = N, J = y, q = J.tag;
            if ((J.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var W = J.alternate;
              W ? (J.updateQueue = W.updateQueue, J.memoizedState = W.memoizedState, J.lanes = W.lanes) : (J.updateQueue = null, J.memoizedState = null);
            }
            var pe = ed(p);
            if (pe !== null) {
              pe.flags &= -257, td(pe, p, y, d, t), pe.mode & 1 && qc(d, F, t), t = pe, N = F;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(N), t.updateQueue = Ce;
              } else Ee.add(N);
              break e;
            } else {
              if ((t & 1) === 0) {
                qc(d, F, t), ml();
                break e;
              }
              N = Error(o(426));
            }
          } else if (dt && y.mode & 1) {
            var yt = ed(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), td(yt, p, y, d, t), No(qi(N, y));
              break e;
            }
          }
          d = N = qi(N, y), wt !== 4 && (wt = 2), Yr === null ? Yr = [d] : Yr.push(d), d = p;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, t &= -t, d.lanes |= t;
                var L = Xc(d, N, t);
                Ec(d, L);
                break e;
              case 1:
                y = N;
                var M = d.type, $ = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || $ !== null && typeof $.componentDidCatch == "function" && (ni === null || !ni.has($)))) {
                  d.flags |= 65536, t &= -t, d.lanes |= t;
                  var te = Zc(d, y, t);
                  Ec(d, te);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        Pd(n);
      } catch (Me) {
        t = Me, gt === n && n !== null && (gt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function _d() {
    var e = oa.current;
    return oa.current = ta, e === null ? ta : e;
  }
  function ml() {
    (wt === 0 || wt === 3 || wt === 2) && (wt = 4), Tt === null || (wi & 268435455) === 0 && (la & 268435455) === 0 || si(Tt, Lt);
  }
  function ma(e, t) {
    var n = Qe;
    Qe |= 2;
    var s = _d();
    (Tt !== e || Lt !== t) && (In = null, Ni(e, t));
    do
      try {
        hp();
        break;
      } catch (l) {
        bd(e, l);
      }
    while (!0);
    if (To(), Qe = n, oa.current = s, gt !== null) throw Error(o(261));
    return Tt = null, Lt = 0, wt;
  }
  function hp() {
    for (; gt !== null; ) Ad(gt);
  }
  function fp() {
    for (; gt !== null && !gs(); ) Ad(gt);
  }
  function Ad(e) {
    var t = Od(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Pd(e) : gt = t, sl.current = null;
  }
  function Pd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = sp(n, t, en), n !== null) {
          gt = n;
          return;
        }
      } else {
        if (n = ap(n, t), n !== null) {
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
      ln.transition = null, et = 1, mp(e, t, n, s);
    } finally {
      ln.transition = l, et = s;
    }
    return null;
  }
  function mp(e, t, n, s) {
    do
      ir();
    while (ii !== null);
    if ((Qe & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = n.lanes | n.childLanes;
    if (Qf(e, d), e === Tt && (gt = Tt = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || ca || (ca = !0, $d(ke, function() {
      return ir(), null;
    })), d = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || d) {
      d = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var y = Qe;
      Qe |= 4, sl.current = null, lp(e, n), Sd(n, e), Rm(mo), Ns = !!fo, mo = fo = null, e.current = n, up(n), za(), Qe = y, et = p, ln.transition = d;
    } else e.current = n;
    if (ca && (ca = !1, ii = e, da = l), d = e.pendingLanes, d === 0 && (ni = null), fn(n.stateNode), Yt(e, ht()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (ua) throw ua = !1, e = ll, ll = null, e;
    return (da & 1) !== 0 && e.tag !== 0 && ir(), d = e.pendingLanes, (d & 1) !== 0 ? e === ul ? Jr++ : (Jr = 0, ul = e) : Jr = 0, Zn(), null;
  }
  function ir() {
    if (ii !== null) {
      var e = xu(da), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ii === null) var s = !1;
        else {
          if (e = ii, ii = null, da = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, je = e.current; je !== null; ) {
            var d = je, p = d.child;
            if ((je.flags & 16) !== 0) {
              var y = d.deletions;
              if (y !== null) {
                for (var N = 0; N < y.length; N++) {
                  var F = y[N];
                  for (je = F; je !== null; ) {
                    var J = je;
                    switch (J.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Wr(8, J, d);
                    }
                    var q = J.child;
                    if (q !== null) q.return = J, je = q;
                    else for (; je !== null; ) {
                      J = je;
                      var W = J.sibling, pe = J.return;
                      if (kd(J), J === F) {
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
                var Ee = d.alternate;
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
                je = d;
              }
            }
            if ((d.subtreeFlags & 2064) !== 0 && p !== null) p.return = d, je = p;
            else e: for (; je !== null; ) {
              if (d = je, (d.flags & 2048) !== 0) switch (d.tag) {
                case 0:
                case 11:
                case 15:
                  Wr(9, d, d.return);
              }
              var L = d.sibling;
              if (L !== null) {
                L.return = d.return, je = L;
                break e;
              }
              je = d.return;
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
  function Ld(e, t, n) {
    t = qi(n, t), t = Xc(e, t, 1), e = ei(e, t, 1), t = Vt(), e !== null && (xr(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) Ld(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Ld(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ni === null || !ni.has(s))) {
          e = qi(n, e), e = Zc(t, e, 1), t = ei(t, e, 1), e = Vt(), t !== null && (xr(t, 1, e), Yt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function pp(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Lt & n) === n && (wt === 4 || wt === 3 && (Lt & 130023424) === Lt && 500 > ht() - ol ? Ni(e, 0) : al |= n), Yt(e, t);
  }
  function Rd(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = js, js <<= 1, (js & 130023424) === 0 && (js = 4194304)));
    var n = Vt();
    e = Rn(e, t), e !== null && (xr(e, t, n), Yt(e, n));
  }
  function vp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Rd(e, n);
  }
  function kp(e, t) {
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
    s !== null && s.delete(t), Rd(e, n);
  }
  var Od;
  Od = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Wt = !1, rp(e, t, n);
      Wt = (e.flags & 131072) !== 0;
    }
    else Wt = !1, dt && (t.flags & 1048576) !== 0 && mc(t, Ks, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ra(e, t), e = t.pendingProps;
        var l = Hi(t, $t.current);
        Xi(t, n), l = Fo(null, t, s, e, l, n);
        var d = Do();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Gt(s) ? (d = !0, Bs(t)) : d = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Ao(t), l.updater = na, t.stateNode = l, l._reactInternals = t, Ho(t, s, e, n), t = Yo(null, t, s, !0, d, n)) : (t.tag = 0, dt && d && jo(t), zt(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ra(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = gp(s), e = vn(s, e), l) {
            case 0:
              t = Qo(null, t, s, e, n);
              break e;
            case 1:
              t = od(null, t, s, e, n);
              break e;
            case 11:
              t = nd(null, t, s, e, n);
              break e;
            case 14:
              t = id(null, t, s, vn(s.type, e), n);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), Qo(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), od(e, t, s, l, n);
      case 3:
        e: {
          if (ld(t), e === null) throw Error(o(387));
          s = t.pendingProps, d = t.memoizedState, l = d.element, wc(e, t), Ys(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, d.isDehydrated) if (d = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
            l = qi(Error(o(423)), t), t = ud(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = qi(Error(o(424)), t), t = ud(e, t, s, n, l);
            break e;
          } else for (qt = Yn(t.stateNode.containerInfo.firstChild), Zt = t, dt = !0, pn = null, n = jc(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Qi(), s === l) {
              t = $n(e, t, n);
              break e;
            }
            zt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return Cc(t), e === null && Eo(t), s = t.type, l = t.pendingProps, d = e !== null ? e.memoizedProps : null, p = l.children, po(s, l) ? p = null : d !== null && po(s, d) && (t.flags |= 32), ad(e, t), zt(e, t, p, n), t.child;
      case 6:
        return e === null && Eo(t), null;
      case 13:
        return cd(e, t, n);
      case 4:
        return Po(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = Yi(t, null, s, n) : zt(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), nd(e, t, s, l, n);
      case 7:
        return zt(e, t, t.pendingProps, n), t.child;
      case 8:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, d = t.memoizedProps, p = l.value, ot(Gs, s._currentValue), s._currentValue = p, d !== null) if (mn(d.value, p)) {
            if (d.children === l.children && !Ht.current) {
              t = $n(e, t, n);
              break e;
            }
          } else for (d = t.child, d !== null && (d.return = t); d !== null; ) {
            var y = d.dependencies;
            if (y !== null) {
              p = d.child;
              for (var N = y.firstContext; N !== null; ) {
                if (N.context === s) {
                  if (d.tag === 1) {
                    N = On(-1, n & -n), N.tag = 2;
                    var F = d.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var J = F.pending;
                      J === null ? N.next = N : (N.next = J.next, J.next = N), F.pending = N;
                    }
                  }
                  d.lanes |= n, N = d.alternate, N !== null && (N.lanes |= n), bo(
                    d.return,
                    n,
                    t
                  ), y.lanes |= n;
                  break;
                }
                N = N.next;
              }
            } else if (d.tag === 10) p = d.type === t.type ? null : d.child;
            else if (d.tag === 18) {
              if (p = d.return, p === null) throw Error(o(341));
              p.lanes |= n, y = p.alternate, y !== null && (y.lanes |= n), bo(p, n, t), p = d.sibling;
            } else p = d.child;
            if (p !== null) p.return = d;
            else for (p = d; p !== null; ) {
              if (p === t) {
                p = null;
                break;
              }
              if (d = p.sibling, d !== null) {
                d.return = p.return, p = d;
                break;
              }
              p = p.return;
            }
            d = p;
          }
          zt(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, s = t.pendingProps.children, Xi(t, n), l = an(l), s = s(l), t.flags |= 1, zt(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = vn(s, t.pendingProps), l = vn(s.type, l), id(e, t, s, l, n);
      case 15:
        return rd(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : vn(s, l), ra(e, t), t.tag = 1, Gt(s) ? (e = !0, Bs(t)) : e = !1, Xi(t, n), Yc(t, s, l), Ho(t, s, l, n), Yo(null, t, s, !0, e, n);
      case 19:
        return hd(e, t, n);
      case 22:
        return sd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function $d(e, t) {
    return At(e, t);
  }
  function yp(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, s) {
    return new yp(e, t, n, s);
  }
  function pl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function gp(e) {
    if (typeof e == "function") return pl(e) ? 1 : 0;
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
  function pa(e, t, n, s, l, d) {
    var p = 2;
    if (s = e, typeof e == "function") pl(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case O:
        return Ti(n.children, l, d, t);
      case P:
        p = 8, l |= 8;
        break;
      case K:
        return e = un(12, n, t, l | 2), e.elementType = K, e.lanes = d, e;
      case Z:
        return e = un(13, n, t, l), e.elementType = Z, e.lanes = d, e;
      case re:
        return e = un(19, n, t, l), e.elementType = re, e.lanes = d, e;
      case ce:
        return va(n, l, d, t);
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
    return t = un(p, n, t, l), t.elementType = e, t.type = s, t.lanes = d, t;
  }
  function Ti(e, t, n, s) {
    return e = un(7, e, s, t), e.lanes = n, e;
  }
  function va(e, t, n, s) {
    return e = un(22, e, s, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function vl(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function kl(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function xp(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ka(0), this.expirationTimes = Ka(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ka(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function yl(e, t, n, s, l, d, p, y, N) {
    return e = new xp(e, t, n, y, N), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = un(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ao(d), e;
  }
  function jp(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Y, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function Id(e) {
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
      if (Gt(n)) return dc(e, n, t);
    }
    return t;
  }
  function Fd(e, t, n, s, l, d, p, y, N) {
    return e = yl(n, s, !0, e, l, d, p, y, N), e.context = Id(null), n = e.current, s = Vt(), l = ri(n), d = On(s, l), d.callback = t ?? null, ei(n, d, l), e.current.lanes = l, xr(e, l, s), Yt(e, s), e;
  }
  function ka(e, t, n, s) {
    var l = t.current, d = Vt(), p = ri(l);
    return n = Id(n), t.context === null ? t.context = n : t.pendingContext = n, t = On(d, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ei(l, t, p), e !== null && (gn(e, l, p, d), Qs(e, l, p)), p;
  }
  function ya(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Dd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function gl(e, t) {
    Dd(e, t), (e = e.alternate) && Dd(e, t);
  }
  function Sp() {
    return null;
  }
  var Bd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function xl(e) {
    this._internalRoot = e;
  }
  ga.prototype.render = xl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    ka(e, t, null, null);
  }, ga.prototype.unmount = xl.prototype.unmount = function() {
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
      var t = wu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gn.length && t !== 0 && t < Gn[n].priority; n++) ;
      Gn.splice(n, 0, e), n === 0 && Cu(e);
    }
  };
  function jl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function xa(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function zd() {
  }
  function wp(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var d = s;
        s = function() {
          var F = ya(p);
          d.call(F);
        };
      }
      var p = Fd(t, s, e, 0, null, !1, !1, "", zd);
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
    var N = yl(e, 0, !1, null, null, !1, !1, "", zd);
    return e._reactRootContainer = N, e[_n] = N.current, Rr(e.nodeType === 8 ? e.parentNode : e), Ei(function() {
      ka(t, N, n, s);
    }), N;
  }
  function ja(e, t, n, s, l) {
    var d = n._reactRootContainer;
    if (d) {
      var p = d;
      if (typeof l == "function") {
        var y = l;
        l = function() {
          var N = ya(p);
          y.call(N);
        };
      }
      ka(t, p, e, l);
    } else p = wp(n, t, e, l, s);
    return ya(p);
  }
  ju = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = gr(t.pendingLanes);
          n !== 0 && (Ua(t, n | 1), Yt(t, ht()), (Qe & 6) === 0 && (nr = ht() + 500, Zn()));
        }
        break;
      case 13:
        Ei(function() {
          var s = Rn(e, 1);
          if (s !== null) {
            var l = Vt();
            gn(s, e, 1, l);
          }
        }), gl(e, 1);
    }
  }, Ha = function(e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = Vt();
        gn(t, e, 134217728, n);
      }
      gl(e, 134217728);
    }
  }, Su = function(e) {
    if (e.tag === 13) {
      var t = ri(e), n = Rn(e, t);
      if (n !== null) {
        var s = Vt();
        gn(n, e, t, s);
      }
      gl(e, t);
    }
  }, wu = function() {
    return et;
  }, Eu = function(e, t) {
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
  }, fs = hl, vr = Ei;
  var Ep = { usingClientEntryPoint: !1, Events: [Ir, Ki, Fs, fi, pr, hl] }, Xr = { findFiberByHostInstance: vi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Np = { bundleType: Xr.bundleType, version: Xr.version, rendererPackageName: Xr.rendererPackageName, rendererConfig: Xr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: B.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = vs(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Xr.findFiberByHostInstance || Sp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Sa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Sa.isDisabled && Sa.supportsFiber) try {
      nt = Sa.inject(Np), Nt = Sa;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Ep, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!jl(t)) throw Error(o(200));
    return jp(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!jl(e)) throw Error(o(299));
    var n = !1, s = "", l = Bd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = yl(e, 1, !1, null, null, n, !1, s, l), e[_n] = t.current, Rr(e.nodeType === 8 ? e.parentNode : e), new xl(t);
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
    if (!jl(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, d = "", p = Bd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (d = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Fd(t, null, e, 1, n ?? null, l, !1, d, p), e[_n] = t.current, Rr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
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
  }, Jt.unstable_batchedUpdates = hl, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!xa(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return ja(e, t, n, !1, s);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var Yd;
function Rp() {
  if (Yd) return El.exports;
  Yd = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), El.exports = Lp(), El.exports;
}
var Jd;
function Op() {
  if (Jd) return wa;
  Jd = 1;
  var r = Rp();
  return wa.createRoot = r.createRoot, wa.hydrateRoot = r.hydrateRoot, wa;
}
var $p = Op();
const Ip = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), h = { pentatonic: 15, "3nps": 17 }, f = 7, m = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], g = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], x = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], j = {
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
    const Se = ae + (oe ? 1 : 0), Ae = m[Se % m.length], ye = Math.min(...Ae.map(([Be]) => Be)), ge = Math.max(...Ae.map(([, Be]) => Be));
    let Pe = (ne - c % 12 + 12) % 12 - (oe ? 8 : 5) + 12 * Math.floor(Se / m.length);
    return ye + Pe < 0 && (Pe += 12), ge + Pe > h.pentatonic && (Pe -= 12), {
      strings: Ae.map((Be) => Be.map((We) => We + Pe)),
      start: ye + Pe,
      end: ge + Pe
    };
  }
  function re(ne, ae, oe) {
    const Se = oe[ae], Ae = (ne + Se - c % 12 + 12) % 12, ye = c + Ae - Se, ge = u.map((we, $e) => {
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
      const we = ge - 1, $e = oe === "3nps" ? re(ne, we, ye) : Z(ne, we, ae.base === x), Pe = Ae === void 0 ? [$e] : U($e, Ae);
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
    const oe = ne === "3nps" ? f : m.length;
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
    const it = u.map((ue, fe) => !!we && we[fe] === null), _t = !!we && Fe !== null, I = g.filter((ue, fe) => it[fe]).reverse(), he = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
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
        const Oe = xe ? g[fe] + "-kieli, " + xe + ". nauha" : "vapaa " + g[fe] + "-kieli", tt = xe ? D : w;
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
    PENT_MAJ: x,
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
globalThis.MusicMapFretboard = Ip;
function Tl(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function Fp(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function Dp(r) {
  const i = Fp(r), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Ye = (r) => (r % 12 + 12) % 12, Bp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], zp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (r, i = !1, o = !1) => (i ? zp : Bp)[Ye(r)] + (o ? Math.floor(r / 12) - 1 : ""), ci = (r) => Ke.CHROM[Ye(r)], rs = (r, i, o) => Ke.noteName(Ye(r), i, o);
function Vp(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ye(r) < 2 ? o - 1 : i[0] === "C" && Ye(r) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], du = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], Hh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], Kp = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Ai = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Ge = (r, i) => ({ string: r, fret: i, midi: Ke.OPEN_PITCHES[r] + i });
function fr(r, i, o) {
  return [...r].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, h) => Ge(u, i + h)));
}
const qe = (r) => `${r.string}:${r.fret}`, _i = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, Gh = (r, i) => i === "maj" ? `${ci(r)}-duurisointu` : i === "min" ? `${ci(r)}-mollisointu` : `${ci(r)}7-sointu`, ss = [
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
], Xd = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function Wh(r, i) {
  const o = Xd[i] ?? Xd.E, u = Ye(r - o.root);
  return o.frets.flatMap((c, h) => c === null ? [] : [Ge(h, c + u)]);
}
const as = "writes", Qh = "writeRevision", Yh = 2e3, Jh = 2e3, Up = 5e3;
let Mi;
class Xh extends Error {
}
function Hp() {
  if (Mi) return Mi;
  const r = new Promise((o, u) => {
    let c = !0;
    const h = () => {
      c = !1, clearTimeout(f);
    }, f = setTimeout(() => {
      h(), u(new Xh("Selaintietokanta ei vastannut."));
    }, Jh), m = () => {
      h(), o(null);
    };
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 1);
      k.onupgradeneeded = () => {
        c ? k.result.createObjectStore(as) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const g = k.result;
        if (!c) {
          g.close();
          return;
        }
        h(), g.onversionchange = g.onclose = () => {
          g.close(), Mi === r && (Mi = void 0);
        }, o(g);
      }, k.onerror = k.onblocked = m;
    } catch {
      m();
    }
  });
  Mi = r;
  const i = () => {
    Mi === r && (Mi = void 0);
  };
  return r.then((o) => {
    o || i();
  }, i), r;
}
function Ul(r) {
  try {
    const i = JSON.parse(r ?? "null"), o = i?.[Qh];
    return { version: i?.version, revision: Number.isSafeInteger(o) && o > 0 ? o : void 0 };
  } catch {
    return {};
  }
}
function Gp(r, i) {
  return i === void 0 ? r : { ...r, [Qh]: i };
}
function Wp(r, i, o) {
  setTimeout(() => {
    try {
      const c = r.transaction(as, "readwrite").objectStore(as), h = c.get(i);
      h.onsuccess = () => {
        h.result?.revision === o && c.delete(i);
      };
    } catch {
    }
  }, Yh);
}
function Qp(r, i, o, u) {
  return new Promise((c, h) => {
    let f;
    try {
      f = r.transaction(as, "readwrite");
    } catch {
      c(!1);
      return;
    }
    let m = !0, k = !1, g;
    const v = () => {
      m = !1, clearTimeout(j);
    }, x = () => {
      try {
        f.abort();
      } catch {
      }
    }, j = setTimeout(() => {
      v(), x(), h(new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa."));
    }, Jh);
    f.oncomplete = () => {
      m && (v(), g !== void 0 && Wp(r, i, g), c(k));
    }, f.onabort = () => {
      m && (v(), k ? h(f.error ?? new Error("Kirjoituksen vahvistus keskeytyi.")) : c(!1));
    };
    try {
      const C = f.objectStore(as), _ = C.get(i);
      _.onsuccess = () => {
        if (m)
          try {
            const w = _.result, E = o(), { revision: D, version: A } = Ul(E), V = Date.now(), B = w && V >= w.writtenAt && V - w.writtenAt <= Yh, z = B && E !== null && (D === void 0 ? E === w.predecessor : D < w.revision && A === Ul(w.raw).version), Y = Math.max(w?.revision ?? 0, D ?? 0) + 1;
            k = !0;
            const O = u(z ? w.raw : E, Y);
            if (O !== void 0) {
              const P = z ? w.predecessor : D === void 0 ? E ?? void 0 : void 0;
              C.put({ revision: Y, raw: O, predecessor: P, writtenAt: V }, i), g = Y;
            } else w && (!B || E === null) && C.delete(i);
          } catch (w) {
            v(), x(), h(w);
          }
      };
    } catch {
      v(), x(), c(!1);
    }
  });
}
async function Yp(r, i, o, u) {
  async function c(k) {
    const g = await Hp().catch((x) => {
      if (k && x instanceof Xh) return null;
      throw x;
    });
    if (g && await Qp(g, r, i, o)) return;
    const v = i();
    o(v, (Ul(v).revision ?? 0) + 1);
  }
  if (!u) return c(!1);
  const h = new AbortController();
  let f = !1, m;
  try {
    await new Promise((k, g) => {
      m = setTimeout(() => {
        g(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), h.abort();
      }, Up), u.request(r, { signal: h.signal }, () => {
        if (!h.signal.aborted)
          return f = !0, clearTimeout(m), c(!0).then(k, g);
      }).catch(g);
    });
  } catch (k) {
    if (clearTimeout(m), f || h.signal.aborted) throw k;
    await c(!1);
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
}, Fa = {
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
function Jp(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [c, h] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(u, { [h]: o.get(c) });
  for (const [c, h] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (u[h] = Number(o.get(c)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, h] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (u[h] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), h = c.charAt(0).toUpperCase() + c.slice(1), f = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], m = Math.max(Ke.CHROM.indexOf(h), f.indexOf(h), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(h));
    m >= 0 && (u.root = m);
  }
  return os(u);
}
function Xp(r) {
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
const Pi = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Dn = (r) => r.mode === "scale" && r.order !== "random", Zh = (r) => ["note", "degree"].includes(Pi(r)) ? "class" : Dn(r) ? "pitch" : r.check, Ea = (r) => Pi(r) === "mic", Ml = "musiikin-kartta:harjoittelu", qh = 3, Hl = () => ({ version: qh, settings: { ...Ta }, stats: {}, recent: [], sessions: [] }), ef = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, dn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function Zp(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => dn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || dn(r.errors)) && (r.ema === void 0 || dn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || dn(r.emaMs));
}
function qp(r) {
  return !!r && typeof r.id == "string" && dn(r.count) && dn(r.first) && r.first <= r.count && dn(r.ms) && dn(r.at) && (r.solo === void 0 || dn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || dn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Zd(r) {
  if (!r) return Hl();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((f) => !Zp(f))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((f) => !f || typeof f.id != "string" || !dn(f.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((f) => !qp(f)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = os(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const h = {
    version: qh,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([f, m]) => [f, { ...m, errors: m.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (h.notice = "hints-default"), dn(i.replacedAt) && (h.replacedAt = i.replacedAt), h;
}
const qd = 2500, ev = 8e3, eh = 0.3, ls = (r) => r.ema ?? r.correct / r.attempts, us = (r) => r.emaMs ?? r.totalMs / r.attempts;
function hu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (us(r) - qd) / (ev - qd)));
  return ls(r) * 0.65 + i * 0.35;
}
function tv(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - hu(r)) * 3;
}
class th {
  constructor(i, o) {
    this.storage = i, this.locks = o, this.refresh();
  }
  storage;
  locks;
  data = Hl();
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
        i !== this.saved && (this.data = Zd(i), this.saved = i);
      } catch {
        this.writable = !1, this.warning = "Vanhaa harjoitustallennusta ei voitu lukea. Se säilytetään koskemattomana; tämän käynnin tulokset ovat vain muistissa.";
      }
  }
  save(i) {
    if (this.writable)
      try {
        if (!this.storage) throw new Error("Ei tallennusta");
        const o = JSON.stringify(Gp(this.data, i));
        return this.storage.setItem(Ml, o), this.saved = o, this.warning = "", o;
      } catch {
        this.warning = "Selaintallennus ei onnistu. Tämän käynnin tulokset säilyvät vain sivun aukiolon ajan. Voit ladata varmuuskopion.";
      }
  }
  edit(i) {
    const o = (u, c) => {
      this.refresh(u);
      const h = i() === !1 ? void 0 : this.save(c);
      return this.listeners.forEach((f) => f()), h;
    };
    if (!this.storage || !this.locks && typeof window > "u") {
      o(this.current());
      return;
    }
    return Yp(Ml, () => this.current(), o, this.locks).catch(() => {
      this.warning = "Selaintallennusta ei voitu vahvistaa. Tarkista harjoitustulokset ennen sivulta poistumista.", this.listeners.forEach((u) => u());
    });
  }
  settings(i, o = this.data.settings) {
    const u = Object.keys(i).filter((h) => JSON.stringify(i[h]) !== JSON.stringify(o[h])), c = Object.fromEntries(u.map((h) => [h, i[h]]));
    return this.edit(() => {
      this.data.settings = os({ ...this.data.settings, ...c });
    });
  }
  dismissNotice() {
    return this.edit(() => {
      delete this.data.notice;
    });
  }
  record(i, o) {
    return this.edit(() => {
      if (i.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((m) => m.id === i.id)) return !1;
      const u = ef(i), c = this.data.stats[u] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, h = Number(i.first), f = {
        attempts: c.attempts + 1,
        correct: c.correct + h,
        errors: c.errors + i.errors,
        totalMs: c.totalMs + i.ms,
        lastSeen: i.at,
        ema: c.attempts ? ls(c) + eh * (h - ls(c)) : h,
        emaMs: c.attempts ? us(c) + eh * (i.ms - us(c)) : i.ms
      };
      Object.defineProperty(this.data.stats, u, { value: f, writable: !0, configurable: !0, enumerable: !0 }), this.data.recent = [...this.data.recent, i].slice(-500), this.putSession(o?.(this.data.replacedAt));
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
    const o = Zd(i);
    return this.edit(() => {
      this.data = { ...o, replacedAt: Date.now() }, this.writable = !0, this.warning = "";
    });
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    return this.edit(() => {
      this.data = { ...Hl(), settings: this.data.settings, replacedAt: Date.now() }, this.writable = !0;
    });
  }
}
const nv = 4e3, nh = 12, iv = 1500;
function rv(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - nh : i.right > u && (c = i.right - u + nh), c === 0) return null;
  const h = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(h - r.scrollLeft) < 1 ? null : h;
}
function sv(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function tf(r, i, o, { stickySelector: u, enabled: c = !0, playback: h } = {}) {
  const f = b.useRef(0), m = b.useRef(!1), k = b.useRef(""), g = b.useRef(0), v = b.useRef(h);
  b.useEffect(() => {
    const x = r.current;
    if (!x || !c) return;
    const j = () => {
      f.current = Date.now() + nv;
    }, C = () => {
      m.current = !0, j();
    }, _ = () => {
      m.current && (m.current = !1, j());
    }, w = (E) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(E.key) && j();
    };
    return x.addEventListener("pointerdown", C, { passive: !0 }), x.addEventListener("touchstart", C, { passive: !0 }), x.addEventListener("wheel", j, { passive: !0 }), x.addEventListener("keydown", w), window.addEventListener("pointerup", _, { passive: !0 }), window.addEventListener("pointercancel", _, { passive: !0 }), window.addEventListener("touchend", _, { passive: !0 }), window.addEventListener("touchcancel", _, { passive: !0 }), () => {
      x.removeEventListener("pointerdown", C), x.removeEventListener("touchstart", C), x.removeEventListener("wheel", j), x.removeEventListener("keydown", w), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), window.removeEventListener("touchend", _), window.removeEventListener("touchcancel", _);
    };
  }, [r, c]), b.useLayoutEffect(() => {
    const x = h !== void 0 && !!h && h !== v.current;
    v.current = h, x && !m.current && (f.current = 0);
  }, [h]), b.useLayoutEffect(() => {
    h === void 0 && k.current === "" && o !== "" && Date.now() - g.current > iv && !m.current && (f.current = 0), k.current !== "" && o === "" && (g.current = Date.now()), k.current = o;
    const x = r.current;
    if (!x || !c || !o || m.current || Date.now() < f.current) return;
    const j = x.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const C = x.getBoundingClientRect(), _ = j.getBoundingClientRect(), w = u ? x.querySelector(u) : null, E = w && getComputedStyle(w).position === "sticky" ? w.getBoundingClientRect().width : 0, D = {
      left: C.left,
      right: C.left + x.clientWidth,
      scrollLeft: x.scrollLeft,
      maxScroll: x.scrollWidth - x.clientWidth,
      stickyLeft: E
    }, A = rv(D, _);
    if (A === null) return;
    const B = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || sv(D, _);
    typeof x.scrollTo == "function" ? x.scrollTo({ left: A, behavior: B ? "auto" : "smooth" }) : x.scrollLeft = A;
  }, [r, i, o, u, c, h]);
}
const av = new Set(Ke.neckStyle.markers), ov = Ke.STRING_NAMES;
function Gl({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: ov[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const nf = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), lv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function rf({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (o, u) => {
      const c = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : av.has(c) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function di({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: h = "Otelauta", follow: f = "hints", playback: m }) {
  const { strings: k, min: g, max: v } = r, x = Math.max(1, g), j = Math.max(0, v - x + 1), C = b.useMemo(() => {
    if (!j) return "";
    const P = 46, K = Ke.neckStyle.rail + (x - 1) * P, G = Ke.neckSurface({ count: v, cell: P, row: P, firstY: P / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${K} 0 ${j * P} ${6 * P}" preserveAspectRatio="none">${G}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [x, j, v]), _ = { "--cols": j, "--neck-surface": C }, [w, E] = b.useState({ string: Math.min(...k), fret: g }), D = b.useRef(null), A = new Map(i.map((P) => [qe(P), P])), V = i.map((P) => `${qe(P)}${P.kind}`).join(",");
  b.useEffect(() => {
    if (f !== "hints") return;
    const P = D.current, K = P?.querySelector(".target, .anchor");
    P && K && !K.matches("th.open-fret") && (P.scrollLeft += K.getBoundingClientRect().left - P.getBoundingClientRect().left - P.clientWidth / 2 + K.clientWidth / 2);
  }, [V, f]), b.useEffect(() => {
    f === "playing" && D.current && (D.current.scrollLeft = 0);
  }, [f, g, v]);
  const B = i.find((P) => P.kind === "playing");
  tf(D, ".playing", B ? qe(B) : "", { stickySelector: "tbody th", enabled: f === "playing", playback: m });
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
  }, [V, g, v]);
  const O = k.includes(w.string) && w.fret >= g && w.fret <= v ? w : { string: Math.min(...k), fret: g };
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
      /* @__PURE__ */ a.jsx(rf, { min: x, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((P, K) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(K) ? "" : "unused", style: nf(K), children: [
        g > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${K + 1}. kieli: ${tn[K]}${o.includes(K) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(Gl, { string: K }),
          o.includes(K) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        fr([K], g, v).map((G) => {
          const me = A.get(qe(G)), Te = `${tn[K]}-kieli, ${Ai(G.fret)}`, Z = G.fret === 0 ? "th" : "td";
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
                const U = [...k].sort((le, X) => le - X), de = U.indexOf(K), ce = re.key === "ArrowUp" ? U[Math.max(0, de - 1)] : re.key === "ArrowDown" ? U[Math.min(U.length - 1, de + 1)] : K, Q = re.key === "Home" ? g : re.key === "End" ? v : Math.max(g, Math.min(v, G.fret + (re.key === "ArrowRight" ? 1 : re.key === "ArrowLeft" ? -1 : 0)));
                re.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(K),
              "aria-label": Te + (me ? `, ${lv[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => c?.(G),
              children: [
                G.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(Gl, { string: K }),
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
function uv({ area: r, stats: i, input: o, check: u, flats: c }) {
  const { strings: h, min: f, max: m } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": m - f + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(rf, { min: f, max: m }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((g, v) => /* @__PURE__ */ a.jsxs("tr", { className: h.includes(v) ? "" : "unused", style: nf(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(Gl, { string: v }) }),
      fr([v], f, m).map((x) => {
        const j = Object.hasOwn(i, k + qe(x)) ? i[k + qe(x)] : void 0, C = hu(j), _ = C === null ? "unseen" : j.attempts < 3 ? "few" : C >= 0.8 ? "strong" : C >= 0.5 ? "growing" : "weak", w = `${tn[v]}-kieli, ${Ai(x.fret)}, ${ze(x.midi, c)}`, E = j ? `${Math.round(C * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(ls(j) * 100)} % ja ${(us(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${x.fret === 0 ? "open-fret " : ""}${_}`, title: `${w}: ${E}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: C === null ? "·" : j.attempts < 3 ? "?" : Math.round(C * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            w,
            ": ",
            E
          ] })
        ] }, x.fret);
      })
    ] }, v)) })
  ] }) });
}
const cv = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Da = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, sf = (r) => Ke.fingeringBoxes(r.root, Ke.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Li(r) {
  if (r.mode === "caged") {
    const i = Wh(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = sf(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function dv(r) {
  const i = Li(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function ds(r) {
  const i = Li(r), o = fr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((h) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ye(h.midi)));
  if (r.mode === "caged") {
    const h = new Set(Wh(r.root, r.shape).map(qe));
    return o.filter((f) => h.has(qe(f)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((h) => Da(r).some(([f]) => Ye(h.midi - r.root) === f));
  if (r.mode !== "scale" || !r.box) return u;
  const c = sf(r);
  return u.filter((h) => {
    const f = c.strings[h.string];
    return f.length > 0 && h.fret >= f[0] && h.fret <= f.at(-1);
  });
}
function af(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((h) => i.filter((f) => f.midi === h.midi + (u === "down" ? -c : c)).map((f) => ({ reference: h, target: f })))
  }))).filter((u) => u.pairs.length);
}
function hv(r) {
  const i = Da(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(r.chordTone));
}
function Wl(r) {
  const i = ds(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = hv(r).filter(([c]) => !i.some((h) => Ye(h.midi - r.root) === c));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !af(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Dn(r) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function fv(r, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function of(r) {
  return Dn(r) ? new Set(ds(r).map((i) => i.midi)).size : r.rounds;
}
function mv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function rr(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((f, m) => f + m, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(c * r.length)];
  let h = c * u;
  for (let f = 0; f < r.length; f++)
    if (h -= i[f], h < 0) return r[f];
  return r.at(-1);
}
const ih = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function bi(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function pv(r, i, o = {}, u, c = Math.random) {
  const h = Wl(r);
  if (h) throw new Error(h);
  const f = Zh(r), m = Pi(r), k = f === "pitch", g = (O) => r.weak ? tv(o[ef({ input: m, check: f, hint: !1, item: O })]) : 1, v = (O) => rr(O, O.map(() => 1), c), x = ds(r), j = { check: f, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const O = bi(x, (G) => !!u && qe(G) === qe(u.position)), P = rr(O, O.map((G) => g(`notes:${qe(G)}`)), c), K = ze(P.midi, r.flats, k);
    return {
      ...j,
      position: P,
      midi: P.midi,
      name: K,
      item: `notes:${qe(P)}`,
      prompt: `Etsi ${K} ${du[P.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const O = (me) => `ear-note:${Ye(me.midi)}${r.reference ? ":ref" : ""}`, P = bi(x, (me) => !!u && Ye(me.midi) === Ye(u.midi)), K = rr(P, P.map((me) => g(O(me))), c), G = r.reference ? 57 + 12 * Math.round((K.midi - 57) / 12) : void 0;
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
    const O = bi(x, (K) => !!u && K.midi === u.midi), P = rr(O, O.map((K) => g(`repeat:${K.midi}`)), c);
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
    const O = bi(af(r, x), (G) => u?.interval === G.iv && u?.direction === G.direction), P = rr(O, O.map((G) => g(`interval:${G.iv}:${G.direction}`)), c), K = v(bi(P.pairs, (G) => u?.reference === G.reference.midi));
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
  const C = Da(r);
  let _, w = 0;
  if (Dn(r)) {
    const O = fv(r, x);
    w = O.length, _ = O[i % O.length];
  } else {
    const O = C.filter(([G]) => x.some((me) => Ye(me.midi - r.root) === G)), P = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [C[i % C.length]] : C.filter(([, G]) => G.endsWith(r.chordTone)) : bi(O, ([G]) => u?.interval === G), [K] = rr(P, P.map(([G]) => g(ih(r, G))), c);
    _ = v(bi(x.filter((G) => Ye(G.midi - r.root) === K), (G) => !!u && qe(G) === qe(u.position)));
  }
  const E = Ye(_.midi - r.root), D = C.find(([O]) => O === E)[1], A = rs(r.root, E, D), V = k ? A + Vp(_.midi, A) : A, B = r.mode === "scale" ? `${ci(r.root)}-${Ke.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${ci(r.root)}-duurisointu, ${r.shape}-muoto` : Gh(r.root, r.chord), z = r.mode !== "caged" && r.activity === "degree", Y = z ? `${B}: mikä aste on ${A}?` : w ? `${B} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % w + 1}/${w}: ${D}. aste (${V}).` : `${B}: etsi ${D}. aste${k ? ` (${V})` : ""}.`;
  return {
    ...j,
    position: _,
    midi: _.midi,
    name: V,
    item: ih(r, E),
    prompt: Y,
    degree: D,
    interval: E,
    choices: z ? "degree" : "position"
  };
}
function Ql(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(r) === Ye(i) : r === i);
}
function lf(r, i, o) {
  return Ql(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : cv(r) ? ds(r).some((u) => qe(u) === qe(o)) : !0 : !1;
}
function vv(r, i) {
  const o = Li(r);
  return fr(o.strings, o.min, o.max).filter((u) => lf(r, i, u));
}
const Rt = (r, i, o) => ({ ...r, label: i, kind: o }), kv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function yv(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Li(r), h = fr(c.strings, c.min, c.max), f = vv(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: f.map((D) => Rt(D, i.name, "answer")), text: `${i.name} on ${Hh[i.position.string]}: ${Ai(i.position.fret)}.` };
    const w = h.find((D) => D.string === i.position.string), E = ze(w.midi, r.flats);
    return {
      marks: [Rt(w, E, "anchor")],
      text: `Apupiste: ${Kp[w.string]} ${w.fret === 0 ? "vapaa sävel" : w.fret + ". nauhan sävel"} on ${E}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Rt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Rt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${Ai(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: f.map((w) => Rt(w, ze(w.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${du[i.position.string]}.` };
  if (r.mode === "interval") {
    const w = ze(i.reference, r.flats, !0), E = h.filter((D) => D.midi === i.reference).map((D) => Rt(D, w, "anchor"));
    return u ? {
      marks: [...E, ...f.map((D) => Rt(D, ze(D.midi, r.flats, !0), "answer"))],
      text: `${kv(ss[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${w} → ${i.name}.`
    } : { marks: E, text: `Alkusävel ${w} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const m = ds(r), k = Da(r), g = (w) => k.find(([E]) => E === Ye(w.midi - r.root))?.[1] ?? "", v = rs(r.root, i.interval, i.degree), x = m.filter((w) => Ye(w.midi - r.root) === 0), j = (w) => f.some((E) => qe(E) === qe(w)), C = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: m.map((w) => Rt(w, g(w), j(w) ? "answer" : "shape")), text: C } : { marks: m.map((w) => Rt(w, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const _ = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const w = m.filter((E) => Ye(E.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : x).map((E) => Rt(E, "1", "anchor")), ...w.map((E) => Rt(E, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: w.map((E) => Rt(E, v, "shape")), text: `Katso ${_} nimeä: mikä on sen perussävel?` } : {
      marks: [...x.map((E) => Rt(E, "1", "anchor")), ...w.map((E) => Rt(E, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...x.filter((w) => !j(w)).map((w) => Rt(w, "1", "anchor")), ...f.map((w) => Rt(w, i.degree, "answer"))], text: C } : i.interval === 0 ? { marks: [], text: `1. aste on ${_} perussävel ${ci(r.root)}.` } : { marks: x.map((w) => Rt(w, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class gv {
  constructor(i, o, u, c = () => performance.now(), h = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = h, this.total = of(i);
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
      this.question = pv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = mv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    const h = this.question;
    if (!(o === "degree" ? i === h.interval : o === "note" ? Ql(h.midi, i, "class") : o === "board" ? !!u && lf(this.settings, h, u) : Ql(h.midi, i, h.check)))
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
      ms: Math.max(0, this.now() - this.started - Math.max(0, c)),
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
function Yl(r) {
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
const Jl = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], or = (r) => Jl.find(([i]) => i === r)?.[1] ?? r;
function Kt({ label: r, children: i }) {
  const o = b.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    b.cloneElement(i, { id: o })
  ] });
}
function rh({ legend: r, name: i, value: o, options: u, onChange: c, disabled: h }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: h, children: [
    /* @__PURE__ */ a.jsx("legend", { children: r }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((f) => /* @__PURE__ */ a.jsxs("label", { className: f.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: f.value, checked: f.value === o, onChange: () => c(f.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: f.title }),
        /* @__PURE__ */ a.jsx("small", { children: f.summary })
      ] })
    ] }, f.value)) })
  ] });
}
function sh(r) {
  const i = Li(r), o = of(r), u = Pi(r), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", h = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, f = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((m) => m + 1).join(", ")}`;
  return `${Fa[r.hints].title} · ${c} · ${Dn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${h}${f}`;
}
function ah({ s: r, change: i, locked: o, problem: u }) {
  const c = b.useId(), h = (v, x) => i({ ...r, [v]: x }), f = Li(r), m = Pi(r) === "note" || Pi(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), g = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => h("mode", v.target.value), children: Jl.map(([v, x]) => /* @__PURE__ */ a.jsx("option", { value: v, children: x }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: Jl.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => h("root", Number(v.target.value)), children: Ke.CHROM.map((v, x) => /* @__PURE__ */ a.jsx("option", { value: x, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => h("scale", v.target.value), children: Object.entries(Ke.SCALES).map(([v, x]) => /* @__PURE__ */ a.jsx("option", { value: v, children: x.name }, v)) }) }),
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
        /* @__PURE__ */ a.jsx(Kt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => h("chord", v.target.value), children: Object.entries(_i).map(([v, x]) => /* @__PURE__ */ a.jsx("option", { value: v, children: x.name }, v)) }) }),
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
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (x) => h("intervals", x.target.checked ? [...r.intervals, v] : r.intervals.filter((j) => j !== v)) }),
        ss[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => h("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      rh,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => h("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Fa[v] }))
      }
    ),
    m ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(rh, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => h("input", v), options: [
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
        !m && /* @__PURE__ */ a.jsx(Kt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Dn(r) ? "pitch" : r.check, disabled: Dn(r), onChange: (v) => h("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => h("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Dn(r) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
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
          /* @__PURE__ */ a.jsx(Kt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => h("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Kt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => h("max", Number(v.target.value)) }) })
        ] })
      ] }),
      f.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, x) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(x), onChange: (j) => h("strings", j.target.checked ? [...r.strings, x] : r.strings.filter((C) => C !== x)) }),
          x + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        g && /* @__PURE__ */ a.jsxs("label", { children: [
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
const oh = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function xv(r) {
  return r && Object.hasOwn(oh, r) ? oh[r] : null;
}
const jv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function Sv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: jv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function wv({ onBack: r, onNotes: i }) {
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
const Ev = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, Xl = 100, uf = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function fu(r) {
  if (r === null || r.trim() === "") return Xl;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : Xl;
}
function Nv() {
  try {
    return fu(localStorage.getItem(uf));
  } catch {
    return Xl;
  }
}
function Cv(r) {
  try {
    localStorage.setItem(uf, String(fu(String(r))));
  } catch {
  }
}
function bl(r, i, o = !0) {
  return o ? Ev[r] * fu(String(i)) / 100 : 0;
}
function cf(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const df = 0.12, Tv = 2e3, hf = 3, lh = 1e-3, Mv = df, uh = 1500, bv = 4e3;
function ff(r) {
  return r.readyState >= hf && !r.seeking;
}
function mf(r) {
  return r.every(ff);
}
function _v(r) {
  let i = 0;
  for (const o of r)
    if (!ff(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function Av(r, i, o, u = {
  set: (c, h) => setTimeout(c, h),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const h = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let f = !1, m = null;
    const k = u.set(() => g("aikakatkaisu"), i);
    function g(j) {
      if (!f) {
        f = !0, u.clear(k), m !== null && u.clear(m);
        for (const C of r) for (const _ of h) C.removeEventListener(_, v);
        c(j);
      }
    }
    function v() {
      o() ? g("ohitettu") : r.some((j) => j.error) ? g("virhe") : mf(r) && g("valmis");
    }
    const x = () => {
      v(), f || (m = u.set(x, 50));
    };
    for (const j of r) for (const C of h) j.addEventListener(C, v);
    v(), f || (m = u.set(x, 50));
  });
}
function Pv(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= df || r.seeking || r.readyState < hf ? !1 : r.msSinceLastFix >= Tv;
}
const Lv = 1.5, Rv = 0.4, Ov = 0.5;
let Zl = null, $v = null;
function Iv(r) {
  return Zl !== null ? Zl : ($v ??= cf()) ? 0 : Rv;
}
class pf {
  constructor(i = Iv()) {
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
  align(i, o, u = !1, c = performance.now(), h = lh) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const f = o.currentTime - i.currentTime, m = Math.abs(f), k = i.loop && Number.isFinite(i.duration) && Math.abs(m - i.duration) < 0.35, g = this.lastFix.get(o);
    if (!Pv({
      drift: m,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: g === void 0 ? 1 / 0 : c - g
    }, u)) return !1;
    const v = !i.paused;
    !u && v && g !== void 0 && (this.latency = Math.min(Lv, Math.max(0, this.latency - Ov * f)), Zl = this.latency);
    let x = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(o.duration) && (x = Math.min(x, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - x) < Math.max(h, lh)) return !1;
    try {
      o.currentTime = x;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function Fv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function Dv(r = Fv(), i = () => cf()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function Bv(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const zv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class Vv {
  constructor(i = zv, o = globalThis.navigator) {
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
        Bv(this.nav);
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
const Kv = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", Uv = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function ch(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function vf() {
  const r = b.useRef(null), i = b.useRef(null), [o, u] = b.useState(!1), [c, h] = b.useState(!1), [f, m] = b.useState(!1), [k, g] = b.useState(0), [v, x] = b.useState(0), [j, C] = b.useState(""), _ = b.useRef(new pf());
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
      C(""), z.muted = !c, z.volume = 0.55, B.volume = 0.75, w(!0);
      try {
        await Promise.all(c ? [B.play(), z.play()] : [B.play()]), w(), u(!0);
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
      g(B);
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
        ch(k),
        " / ",
        ch(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: Kv,
        loop: f,
        onLoadedMetadata: (B) => x(B.currentTarget.duration),
        onTimeUpdate: (B) => {
          g(B.currentTarget.currentTime), B.currentTarget.paused || w();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), g(v));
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
        src: Uv,
        muted: !0,
        loop: f,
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
const Hv = /audio\s*session|category/i, Gv = /fully active|not active|inactive|focus|detached/i;
function kf(r, i = globalThis.navigator) {
  const o = r;
  if (o?.name !== "InvalidStateError" || !yf(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return Hv.test(u) ? !0 : !Gv.test(u);
}
function yf(r) {
  return r?.audioSession;
}
function ql(r, i) {
  try {
    return r.type = i, !0;
  } catch {
    return !1;
  }
}
function gf(r) {
  try {
    return r.type;
  } catch {
    return "";
  }
}
let Ra = null;
function dh(r) {
  r.ended || (r.ended = !0, Ra === r && (Ra = null), r.page?.removeEventListener?.("pagehide", r.leave), gf(r.session) === r.expected && ql(r.session, !r.previous || r.previous === "play-and-record" ? "auto" : r.previous));
}
function Wv(r = globalThis.navigator, i = globalThis) {
  const o = yf(r);
  if (!o) {
    let f = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      f = !0;
    }, get released() {
      return f;
    } };
  }
  let u = Ra;
  if (!u || u.ended || u.session !== o) {
    const f = { session: o, page: i, previous: gf(o), expected: "", holders: 0, ended: !1, leave: () => dh(f) };
    i?.addEventListener?.("pagehide", f.leave), u = Ra = f;
  }
  const c = u;
  c.holders++, ql(o, "auto") && (c.expected = "auto");
  let h = !1;
  return {
    retryWithPlayAndRecord: () => h || c.ended || !ql(o, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      h || (h = !0, !c.ended && --c.holders <= 0 && dh(c));
    },
    get released() {
      return h || c.ended;
    }
  };
}
const Qv = 4e3;
class _l extends Error {
  name = "MicSetupError";
}
async function Yv(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new _l("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = Wv();
  let c;
  try {
    c = await Jv(o, u);
  } catch (f) {
    throw u.release(), f;
  }
  if (u.released)
    throw c.getTracks().forEach((f) => f.stop()), new _l("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let h;
  try {
    if (h = i ? i() : new AudioContext(), h.state !== "running") {
      let v;
      await Promise.race([
        h.resume(),
        new Promise((x, j) => {
          v = setTimeout(() => j(new _l("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), Qv);
        })
      ]).finally(() => clearTimeout(v));
    }
    const f = h.createMediaStreamSource(c), m = h, k = c.getAudioTracks?.()[0] ?? c.getTracks()[0], g = k?.getSettings?.() ?? {};
    return {
      context: h,
      source: f,
      stream: c,
      label: k?.label ?? "",
      deviceId: g.deviceId ?? "",
      channelCount: g.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((v) => v.stop()), f.disconnect(), i || m.close().catch(() => {
        }), u.release();
      }
    };
  } catch (f) {
    throw c.getTracks().forEach((m) => m.stop()), i || await h?.close().catch(() => {
    }), u.release(), f;
  }
}
async function Jv(r, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(r);
  } catch (o) {
    if (!kf(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(r);
  }
}
async function Xv() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Al, hh;
function Zv() {
  if (hh) return Al;
  hh = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const g = Math.PI * u / this.size;
      o[u] = Math.cos(g), o[u + 1] = -Math.sin(g);
    }
    this.table = o;
    for (var c = 0, h = 1; this.size > h; h <<= 1)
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
  return Al = r, r.prototype.fromComplexArray = function(o, u) {
    for (var c = u || new Array(o.length >>> 1), h = 0; h < o.length; h += 2)
      c[h >>> 1] = o[h];
    return c;
  }, r.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, r.prototype.toComplexArray = function(o, u) {
    for (var c = u || this.createComplexArray(), h = 0; h < c.length; h += 2)
      c[h] = o[h >>> 1], c[h + 1] = 0;
    return c;
  }, r.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, c = u >>> 1, h = 2; h < c; h += 2)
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
    for (var c = 0; c < o.length; c++)
      o[c] /= this.size;
    this._out = null, this._data = null;
  }, r.prototype._transform4 = function() {
    var o = this._out, u = this._csize, c = this._width, h = 1 << c, f = u / h << 1, m, k, g = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const E = g[k];
        this._singleTransform2(m, E, h);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const E = g[k];
        this._singleTransform4(m, E, h);
      }
    var v = this._inv ? -1 : 1, x = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      f = u / h << 1;
      var j = f >>> 2;
      for (m = 0; m < u; m += f)
        for (var C = m + j, _ = m, w = 0; _ < C; _ += 2, w += h) {
          const E = _, D = E + j, A = D + j, V = A + j, B = o[E], z = o[E + 1], Y = o[D], O = o[D + 1], P = o[A], K = o[A + 1], G = o[V], me = o[V + 1], Te = B, Z = z, re = x[w], U = v * x[w + 1], de = Y * re - O * U, ce = Y * U + O * re, Q = x[2 * w], le = v * x[2 * w + 1], X = P * Q - K * le, T = P * le + K * Q, S = x[3 * w], ee = v * x[3 * w + 1], ve = G * S - me * ee, _e = G * ee + me * S, H = Te + X, ie = Z + T, be = Te - X, De = Z - T, ne = de + ve, ae = ce + _e, oe = v * (de - ve), Se = v * (ce - _e), Ae = H + ne, ye = ie + ae, ge = H - ne, we = ie - ae, $e = be + Se, Pe = De - oe, Be = be - Se, We = De + oe;
          o[E] = Ae, o[E + 1] = ye, o[D] = $e, o[D + 1] = Pe, o[A] = ge, o[A + 1] = we, o[V] = Be, o[V + 1] = We;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, c) {
    const h = this._out, f = this._data, m = f[u], k = f[u + 1], g = f[u + c], v = f[u + c + 1], x = m + g, j = k + v, C = m - g, _ = k - v;
    h[o] = x, h[o + 1] = j, h[o + 2] = C, h[o + 3] = _;
  }, r.prototype._singleTransform4 = function(o, u, c) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, g = c * 3, v = f[u], x = f[u + 1], j = f[u + c], C = f[u + c + 1], _ = f[u + k], w = f[u + k + 1], E = f[u + g], D = f[u + g + 1], A = v + _, V = x + w, B = v - _, z = x - w, Y = j + E, O = C + D, P = m * (j - E), K = m * (C - D), G = A + Y, me = V + O, Te = B + K, Z = z - P, re = A - Y, U = V - O, de = B - K, ce = z + P;
    h[o] = G, h[o + 1] = me, h[o + 2] = Te, h[o + 3] = Z, h[o + 4] = re, h[o + 5] = U, h[o + 6] = de, h[o + 7] = ce;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, c = this._width, h = 1 << c, f = u / h << 1, m, k, g = this._bitrev;
    if (f === 4)
      for (m = 0, k = 0; m < u; m += f, k++) {
        const xe = g[k];
        this._singleRealTransform2(m, xe >>> 1, h >>> 1);
      }
    else
      for (m = 0, k = 0; m < u; m += f, k++) {
        const xe = g[k];
        this._singleRealTransform4(m, xe >>> 1, h >>> 1);
      }
    var v = this._inv ? -1 : 1, x = this.table;
    for (h >>= 2; h >= 2; h >>= 2) {
      f = u / h << 1;
      var j = f >>> 1, C = j >>> 1, _ = C >>> 1;
      for (m = 0; m < u; m += f)
        for (var w = 0, E = 0; w <= _; w += 2, E += h) {
          var D = m + w, A = D + C, V = A + C, B = V + C, z = o[D], Y = o[D + 1], O = o[A], P = o[A + 1], K = o[V], G = o[V + 1], me = o[B], Te = o[B + 1], Z = z, re = Y, U = x[E], de = v * x[E + 1], ce = O * U - P * de, Q = O * de + P * U, le = x[2 * E], X = v * x[2 * E + 1], T = K * le - G * X, S = K * X + G * le, ee = x[3 * E], ve = v * x[3 * E + 1], _e = me * ee - Te * ve, H = me * ve + Te * ee, ie = Z + T, be = re + S, De = Z - T, ne = re - S, ae = ce + _e, oe = Q + H, Se = v * (ce - _e), Ae = v * (Q - H), ye = ie + ae, ge = be + oe, we = De + Ae, $e = ne - Se;
          if (o[D] = ye, o[D + 1] = ge, o[A] = we, o[A + 1] = $e, w === 0) {
            var Pe = ie - ae, Be = be - oe;
            o[V] = Pe, o[V + 1] = Be;
            continue;
          }
          if (w !== _) {
            var We = De, Fe = -ne, Je = ie, st = -be, Ot = -v * Ae, at = -v * Se, Ve = -v * oe, it = -v * ae, _t = We + Ot, I = Fe + at, he = Je + it, se = st - Ve, ue = m + C - w, fe = m + j - w;
            o[ue] = _t, o[ue + 1] = I, o[fe] = he, o[fe + 1] = se;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, c) {
    const h = this._out, f = this._data, m = f[u], k = f[u + c], g = m + k, v = m - k;
    h[o] = g, h[o + 1] = 0, h[o + 2] = v, h[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, c) {
    const h = this._out, f = this._data, m = this._inv ? -1 : 1, k = c * 2, g = c * 3, v = f[u], x = f[u + c], j = f[u + k], C = f[u + g], _ = v + j, w = v - j, E = x + C, D = m * (x - C), A = _ + E, V = w, B = -D, z = _ - E, Y = w, O = D;
    h[o] = A, h[o + 1] = 0, h[o + 2] = V, h[o + 3] = B, h[o + 4] = z, h[o + 5] = 0, h[o + 6] = Y, h[o + 7] = O;
  }, Al;
}
var qv = Zv();
const ek = /* @__PURE__ */ Tp(qv);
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
    this._inputLength = i, this._fft = new ek(ik(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function tk(r) {
  const i = [];
  let o = !1, u = -1 / 0, c = -1;
  for (let h = 1; h < r.length - 1; h++)
    r[h - 1] <= 0 && r[h] > 0 ? (o = !0, c = h, u = r[h]) : r[h - 1] > 0 && r[h] <= 0 ? (o = !1, c !== -1 && i.push(c)) : o && r[h] > u && (u = r[h], c = h);
  return i;
}
function nk(r, i) {
  const [o, u, c] = [r - 1, r, r + 1], [h, f, m] = [i[o], i[u], i[c]], k = h / 2 - f + m / 2, g = -(h / 2) * (u + c) + f * (o + c) - m / 2 * (o + u), v = h * u * c / 2 - f * o * c + m * o * u / 2, x = -g / (2 * k), j = k * x * x + g * x + v;
  return [x, j];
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
    const u = tk(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((k) => this._nsdfBuffer[k])), h = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [f, m] = nk(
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
function ik(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function rk(r) {
  const i = r * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const sk = 0.05, ak = 1.5;
class ok {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, c = rk(u.sampleRate), h = Math.max(1, Math.min(2, i.channelCount ?? 1));
    h > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(h), i.source.connect(this.splitter));
    for (let f = 0; f < (this.splitter ? h : 1); f++) {
      const m = u.createAnalyser();
      m.fftSize = c, m.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(m, f) : i.source.connect(m), this.analysers.push(m), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * sk))), this.detector = ts.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new lk();
  onset = new uk();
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
      centsTolerance: h = 35,
      minFreq: f = 70,
      maxFreq: m = 1450,
      onFrame: k,
      onStableNote: g
    } = this.opts, v = this.analysers.map((O, P) => (O.getFloatTimeDomainData(this.buffers[P]), fh(this.buffers[P], this.buffers[P].length - this.shortLength))), x = v.indexOf(Math.max(...v));
    x !== this.channel && v[x] > (v[this.channel] ?? 0) * ak && (this.channel = x);
    const j = this.buffers[this.channel], C = v[this.channel], _ = ck(j, j.length - this.shortLength), w = { rms: C, peak: _, channel: this.channel, levels: v }, E = C < u, D = this.onset.feed(C, i, u);
    if (E && fh(j, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...w, status: "silent" });
      return;
    }
    const [A, V] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(A) || V < o) {
      this.gate.feed(null, i, c, E, D), k?.({ ...w, status: E ? "silent" : "unclear", clarity: isFinite(V) ? V : 0 });
      return;
    }
    if (A < f || A > m) {
      this.gate.feed(null, i, c, E, D), k?.({ ...w, status: "out-of-range", frequency: A, clarity: V });
      return;
    }
    const { midi: B, cents: z } = Dp(A);
    if (Math.abs(z) > h) {
      this.gate.feed(null, i, c, E, D), k?.({ ...w, status: "off-pitch", frequency: A, clarity: V, midi: B, cents: z });
      return;
    }
    k?.({ ...w, status: "pitch", frequency: A, clarity: V, midi: B, cents: z });
    const Y = this.gate.feed(B, i, c, E, D);
    Y !== null && g?.({ midi: B, frequency: A, cents: z, clarity: V, timestamp: i, heldMs: Y.heldMs });
  }
}
class lk {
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
  feed(i, o, u, c, h) {
    if (c ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, h && (this.armed = !0, this.current = null)), i === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: o, seen: o }), this.current.seen = o;
    const f = o - this.current.since;
    return f < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: f });
  }
}
class uk {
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
    const c = this.history.length ? Math.min(...this.history.map((h) => h.rms)) : i;
    return this.history.push({ time: o, rms: i }), i < u * 1.5 || i < c * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: i }], !0);
  }
}
function fh(r, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let c = o; c < r.length; c++) u += r[c] * r[c];
  return Math.sqrt(u / Math.max(1, r.length - o));
}
function ck(r, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const c = Math.abs(r[u]);
    c > o && (o = c);
  }
  return o;
}
const hr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let sr;
function xf() {
  return (!sr || sr.state === "closed") && (sr = new AudioContext()), sr;
}
function dk() {
  const r = sr;
  sr = void 0, r?.close().catch(() => {
  });
}
const jf = (r) => r instanceof Error ? r.name : "";
function hk(r) {
  const i = jf(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : kf(r) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class fk {
  constructor(i = (o) => Yv(o, xf)) {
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
    let h, f = !1;
    try {
      h = await this.opener(i || void 0);
    } catch (m) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(jf(m))) throw m;
      h = await this.opener(void 0), f = !0;
    }
    if (c !== this.generation)
      return h.stop(), null;
    this.mic = h;
    try {
      this.loop = new ok(h, { ...o });
      const m = () => {
        this.mic === h && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return h.stream.getTracks().forEach((g) => g.addEventListener("ended", m, { once: !0, signal: k.signal })), h.context.addEventListener?.("statechange", () => {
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
function Sf(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const mh = (r) => Math.max(0, Math.min(1, (hr(r) + 60) / 60));
function mk(r) {
  const i = [...r].sort((u, c) => u - c), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function Pl(r) {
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
function Ba(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class hs {
  constructor(i = xf) {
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
    if (await Pl(c), u !== this.token) return !1;
    const h = c.createGain();
    h.connect(c.destination), this.master = h;
    const f = Array.from({ length: 12 }, (g, v) => 1 / (v + 1) ** 1.3), m = c.createPeriodicWave?.(new Float32Array([0, ...f.map(() => 0)]), new Float32Array([0, ...f]));
    return i.forEach((g, v) => {
      const x = c.createOscillator(), j = c.createGain(), C = c.currentTime + 0.05 + v * 0.8;
      m ? x.setPeriodicWave(m) : x.type = "triangle", x.frequency.value = Tl(g), j.gain.setValueAtTime(0, C), j.gain.linearRampToValueAtTime(0.22, C + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, C + 0.7), x.connect(j), j.connect(h), x.start(C), x.stop(C + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((g) => {
      this.settle = g, this.timer = setTimeout(() => g(!0), i.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], h.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, o, u, c) {
    if (this.stop(), !i.length) return !1;
    const h = this.token, f = this.provide();
    if (await Pl(f), h !== this.token) return !1;
    const m = 60 / Math.max(40, Math.min(140, o)), k = f.createGain();
    k.connect(f.destination), this.master = k;
    const g = Array.from({ length: 12 }, (_, w) => 1 / (w + 1) ** 1.3), v = f.createPeriodicWave?.(
      new Float32Array([0, ...g.map(() => 0)]),
      new Float32Array([0, ...g])
    ), x = f.currentTime + 0.05;
    let j = 0;
    return i.forEach((_, w) => {
      if (!Number.isFinite(_.beat) || _.beat < 0 || !Number.isFinite(_.duration) || _.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const E = x + _.beat * m, D = _.duration * m, A = E + Math.max(0.08, D * 0.94), V = f.createOscillator(), B = f.createGain();
      v ? V.setPeriodicWave(v) : V.type = "triangle", V.frequency.value = Tl(_.midi), B.gain.setValueAtTime(0, E), B.gain.linearRampToValueAtTime(0.22, E + 0.012), B.gain.exponentialRampToValueAtTime(1e-3, A - 0.01), V.connect(B), B.connect(k), V.start(E), V.stop(A), u && this.noteTimers.push(setTimeout(() => {
        h === this.token && u(w);
      }, 50 + _.beat * m * 1e3));
      const z = i[w + 1]?.beat ?? 1 / 0;
      c && z > _.beat + _.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        h === this.token && c();
      }, 50 + _.beat * m * 1e3 + D * 1e3)), j = Math.max(j, _.beat + _.duration);
    }), !await new Promise((_) => {
      this.settle = _, this.timer = setTimeout(() => _(!0), 50 + j * m * 1e3 + 150);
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
    const c = this.token, h = this.provide();
    if (await Pl(h), c !== this.token) return !1;
    const f = h.createGain();
    f.connect(h.destination), this.master = f;
    const m = Array.from({ length: 12 }, (w, E) => 1 / (E + 1) ** 1.3), k = h.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    let g = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (w) => {
      c === this.token && Number.isFinite(w) && (g = 60 / Math.max(40, Math.min(140, w)));
    };
    const v = 1.6;
    let x = h.currentTime + 0.05, j = 0;
    const C = [], _ = () => {
      if (c === this.token) {
        if (x < h.currentTime - 0.02) {
          const w = Math.ceil((h.currentTime - x) / g);
          x += w * g, j = (j + w) % i.length, C.length = 0;
        }
        for (; x < h.currentTime + v; ) {
          const w = i[j], E = j, D = x, A = h.createOscillator(), V = h.createGain();
          k ? A.setPeriodicWave(k) : A.type = "triangle", A.frequency.value = Tl(w), V.gain.setValueAtTime(0, D), V.gain.linearRampToValueAtTime(0.22, D + 0.012), V.gain.exponentialRampToValueAtTime(1e-3, D + g * 0.975), A.connect(V), V.connect(f), A.start(D), A.stop(D + g * 0.985), C.push({ at: D, index: E }), x += g, j = (j + 1) % i.length;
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
  const u = i.map(([c, h, f]) => {
    const k = { position: c === null || h === null ? null : Ge(c, h), beat: o, duration: f };
    return o += f, k;
  });
  return { label: r, events: u, beats: o };
}
function Ll(r, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const h = c.events.map((f) => ({ ...f, beat: f.beat + o }));
    return o += c.beats, h;
  });
  return { label: r, events: u, beats: o };
}
const ph = hi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), vh = hi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), pk = hi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), kh = hi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), yh = hi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), vk = hi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), gh = hi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), xh = hi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), kk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [ph, vh],
    whole: Ll("Melodia · A + B + C", ph, vh, pk),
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
    fragments: [kh, yh],
    whole: Ll("Ukko Nooa · A + B", kh, yh),
    bonus: vk,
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
    fragments: [gh, xh],
    whole: Ll("Siirtymämelodia · A + B", gh, xh),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function yk(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const jh = ["e", "B", "G", "D", "A", "E"];
function mu({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = kk[r], [h, f] = b.useState(i === "fingering" ? "a" : "whole"), [m, k] = b.useState(c.tempo), [g, v] = b.useState(!1), [x, j] = b.useState(!1), [C, _] = b.useState(i !== "memory"), [w, E] = b.useState(!1), [D, A] = b.useState(null), [V, B] = b.useState(""), z = b.useRef(new hs()), Y = b.useRef(0);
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
  const P = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], K = P.find((S) => S.id === h) ?? P[0], G = K.clip, me = yk(G), Te = D === null ? null : me[D]?.beat ?? null, Z = Te === null ? null : G.events.find((S) => S.beat === Te)?.position ?? null, re = b.useRef(null);
  tf(re, ".melody-playing", w && Te !== null ? String(Te) : "", { enabled: g && x, playback: w });
  const U = G.beats / 4, de = [...new Map(G.events.filter((S) => S.position).map((S) => [qe(S.position), S.position])).values()], ce = de.map((S) => S.fret), Q = de.filter((S) => C || Z?.string === S.string && Z.fret === S.fret).map((S) => ({
    ...S,
    label: ze(S.midi),
    kind: Z?.string === S.string && Z.fret === S.fret ? "playing" : Ye(S.midi) === c.tonic ? "answer" : "shape"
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
      await z.current.playTimed(me, m, (ee) => {
        S === Y.current && A(ee);
      }, () => {
        S === Y.current && A(null);
      });
    } catch (ee) {
      S === Y.current && B(Ba(ee));
    } finally {
      S === Y.current && (E(!1), A(null));
    }
  }
  function T(S) {
    O(), B(""), f(S);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (S) => {
    const ee = S.currentTarget.open;
    v(ee), ee || O();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    g && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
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
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": w, onClick: () => {
          X();
        }, children: w ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: m, onChange: (S) => {
            O(), k(Number(S.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((S, ee) => S - ee).filter((S, ee, ve) => ve.indexOf(S) === ee).map((S) => /* @__PURE__ */ a.jsxs("option", { value: S, children: [
            S,
            " BPM"
          ] }, S)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": x, onClick: () => j((S) => !S), children: x ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      V && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: V }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: w && D !== null ? `Nyt soi ${ze(me[D].midi)} · ${jh[Z.string]}-kieli, ${Z.fret}. nauha` : w ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(di, { area: le, marks: Q, disabled: !0, follow: "playing", playback: w, caption: `${c.title}, ${K.name}` }),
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
      x && /* @__PURE__ */ a.jsxs("div", { ref: re, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${K.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            G.events.map((S, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: S.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: S.beat % 4 === 0 ? `T${Math.floor(S.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: S.duration === 1 ? "♩" : `${S.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: jh.map((S, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: S }),
            G.events.map((ve, _e) => {
              const H = ve.position?.string === ee, ie = H && Te === ve.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ve.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${H && Ye(ve.position.midi) === c.tonic ? "melody-root" : ""}`,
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
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: c.note }),
      c.source && /* @__PURE__ */ a.jsx("p", { className: "melody-source", children: /* @__PURE__ */ a.jsx("a", { href: c.source, target: "_blank", rel: "noreferrer", children: "Melodian lähde" }) })
    ] })
  ] }) });
}
const eu = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), wf = [...new Map(eu.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = Ge(o, u);
  return [qe(c), c];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), Oa = [5, 4, 3, 2, 1, 0].flatMap((r) => wf.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), tu = [
  ...Oa,
  ...Oa.slice(1, -1).reverse()
], gk = [...tu, Oa[0]], Sh = new Set(
  eu[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = Ge(i, o);
    return qe(u);
  })).filter((r) => eu[1].positions[0].strings.flatMap((i, o) => i.map((u) => qe(Ge(o, u)))).includes(r))
), xk = [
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
], Ef = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Nf = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Rl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], wh = (r) => Ye(r) === 9;
function Eh() {
  try {
    const r = Number(localStorage.getItem(Ef));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function jk() {
  try {
    const r = Number(localStorage.getItem(Nf));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function Sk({ onBack: r, onPosition: i }) {
  const [o, u] = b.useState(Eh), [c, h] = b.useState(Eh), [f, m] = b.useState(!1), [k, g] = b.useState("roots"), [v, x] = b.useState(jk), [j, C] = b.useState(null), [_, w] = b.useState(null), [E, D] = b.useState(""), A = b.useRef(new hs()), V = b.useRef(0), B = b.useRef(null), z = _ === null ? null : tu[_];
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
      Z === "transition" ? await A.current.play(xk.map((U) => U.midi)) : Z === "once" ? await A.current.play(gk.map((U) => U.midi)) : await A.current.loop(tu.map((U) => U.midi), (U) => {
        re === V.current && w(U);
      }, v);
    } catch (U) {
      re === V.current && D(Ba(U));
    } finally {
      re === V.current && (C(null), w(null));
    }
  }
  function P(Z) {
    const re = Math.max(40, Math.min(140, Z));
    x(re), A.current.setLoopTempo(re);
    try {
      localStorage.setItem(Nf, String(re));
    } catch {
    }
  }
  function K(Z) {
    Z > o || (Y(), h(Z), m(!1), g("roots"));
  }
  function G() {
    Y();
    const Z = Math.min(4, c + 1);
    if (h(Z), m(!1), g("roots"), Z > o) {
      u(Z);
      try {
        localStorage.setItem(Ef, String(Z));
      } catch {
      }
    }
  }
  const me = (Z, re) => c < 2 || c === 2 && f && Sh.has(re) || c === 3 && (k === "all" || k === "roots" && wh(Z)), Te = wf.filter((Z) => me(Z.midi, qe(Z))).map((Z) => ({
    ...Z,
    label: c < 2 || c === 2 && f || c === 3 && k === "all" ? ze(Z.midi) : "A",
    kind: c < 2 && z?.string === Z.string && z?.fret === Z.fret ? "playing" : wh(Z.midi) ? "answer" : Sh.has(qe(Z)) ? "anchor" : "shape"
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
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Rl.map((Z, re) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: re === c ? "journey-step current" : "journey-step",
        "aria-current": re === c ? "step" : void 0,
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
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Rl[c].title }),
        /* @__PURE__ */ a.jsx("span", { children: c === 4 ? "Valmis" : `Harjoitus ${c + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Rl[c].detail }),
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
              Oa.length,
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
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": f, onClick: () => m((Z) => !Z), children: f ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => K(1), children: "← Palaa sormitukseen" })
        ] }),
        c === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
                  onChange: () => g(Z.value)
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
        c !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: j === "whole" ? z && c < 2 ? `Nyt soi ${ze(z.midi, !1, !0)} · ${tn[z.string]}-kieli, nauha ${z.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : j === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : j === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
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
          c === 2 ? f ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ a.jsx(
          mu,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: Y,
            stopHandleRef: B
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(vf, {}),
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
const ns = "musiikin-kartta:skaalapolku:v1", Ma = "musiikin-kartta:skaalapolku:position-2:v1", Ol = "musiikin-kartta:skaalapolku:position-3:v1", ba = "musiikin-kartta:skaalapolku:bridge-1-2:v1", $a = "musiikin-kartta:skaalapolku:active-position:v1", Cf = "musiikin-kartta:skaalapolku:tempo:v1", lr = 75, nu = 40, iu = 140;
function wk() {
  try {
    const r = localStorage.getItem(Cf);
    if (r === null) return lr;
    const i = Number(r);
    return Number.isInteger(i) && i >= nu && i <= iu && i % 5 === 0 ? i : lr;
  } catch {
    return lr;
  }
}
const $l = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], Nh = [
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
function Il() {
  try {
    const r = localStorage.getItem($a);
    return r === "3" && Cn(ba) === 4 ? 3 : Cn(ns) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function Ek() {
  try {
    return Cn(Ma) === 4 && localStorage.getItem($a) === "bridge";
  } catch {
    return !1;
  }
}
function Nk({ onBack: r }) {
  const [i, o] = b.useState(Il), [u, c] = b.useState(Ek), [h, f] = b.useState(() => ({
    1: Cn(ns),
    2: Cn(Ma),
    3: Cn(Ol)
  })), [m, k] = b.useState(() => Cn(Il() === 3 ? Ol : Il() === 2 ? Ma : ns)), g = h[i], [v, x] = b.useState(!1), [j, C] = b.useState("roots"), [_, w] = b.useState(wk), [E, D] = b.useState(null), [A, V] = b.useState(null), [B, z] = b.useState(""), Y = b.useRef(new hs()), O = b.useRef(0), P = b.useRef(null);
  function K(H) {
    const ie = Math.max(nu, Math.min(iu, H));
    w(ie), Y.current.setLoopTempo(ie);
    try {
      localStorage.setItem(Cf, String(ie));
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
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((H, ie) => H.map((be) => Ge(ie, be))).sort((H, ie) => H.midi - ie.midi || ie.string - H.string), Z = [...Te, ...Te.slice(1, -1).reverse()], re = A === null ? null : Z[A], U = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (H) => Ye(H) === 9, le = (H) => m < 2 ? !0 : m === 2 ? v && Q(H) : j === "scale" || j === "roots" && Q(H), X = Te.filter((H) => le(H.midi)).map((H) => ({
    ...H,
    label: m < 2 || m === 3 && j === "scale" ? ze(H.midi) : "A",
    kind: m < 2 && re?.string === H.string && re.fret === H.fret ? "playing" : Q(H.midi) ? "answer" : "shape"
  }));
  async function T(H) {
    P.current?.();
    const ie = ++O.current;
    Y.current.stop(), V(null), z(""), D(H);
    try {
      H === "phrase" ? await Y.current.play(U) : await Y.current.loop(Z.map((be) => be.midi), (be) => {
        ie === O.current && V(be);
      }, m === 2 ? _ : lr);
    } catch (be) {
      ie === O.current && z(Ba(be));
    } finally {
      ie === O.current && (D(null), V(null));
    }
  }
  function S() {
    G();
    const H = Math.min(4, m + 1);
    if (k(H), x(!1), C("roots"), H > g) {
      f((be) => ({ ...be, [i]: H }));
      const ie = i === 1 ? ns : i === 2 ? Ma : Ol;
      try {
        localStorage.setItem(ie, String(H));
      } catch {
      }
    }
  }
  function ee(H) {
    H > g || (G(), k(H), x(!1), C("roots"));
  }
  function ve(H) {
    if (!(H === 2 && h[1] < 4) && !(H === 3 && Cn(ba) < 4)) {
      G(), c(!1), o(H), k(h[H]), x(!1), C("roots"), z("");
      try {
        localStorage.setItem($a, String(H));
      } catch {
      }
    }
  }
  function _e() {
    if (!(h[2] < 4)) {
      G(), c(!0), x(!1), z("");
      try {
        localStorage.setItem($a, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(Sk, { onBack: r, onPosition: ve }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: $l.map((H, ie) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ie === m ? "journey-step current" : "journey-step",
        "aria-current": ie === m ? "step" : void 0,
        disabled: ie > g,
        onClick: () => ee(ie),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ie > g ? "🔒" : ie < g ? "✓" : ie + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: ie === 4 ? `Positio ${i} harjoiteltu` : H.title })
        ]
      },
      H.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: m === 4 ? `Positio ${i} harjoiteltu` : $l[m].title }),
        /* @__PURE__ */ a.jsx("span", { children: m === 4 ? "Valmis" : `Harjoitus ${m + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: $l[m].detail }),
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
              disabled: _ <= nu,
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
              disabled: _ >= iu,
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
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => x((H) => !H), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          m === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              Nh.map((H) => /* @__PURE__ */ a.jsxs("label", { children: [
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
            m < 2 ? "Vihreällä merkitty A on pohjasävel." : m === 3 ? Nh.find((H) => H.value === j).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        m === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(di, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: X, disabled: !0, follow: "playing", playback: E, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (m === 1 || m === 2) && /* @__PURE__ */ a.jsx(
          mu,
          {
            pieceId: "wayfaring",
            stage: m === 1 ? "fingering" : "memory",
            onBeforePlay: G,
            stopHandleRef: P
          },
          `wayfaring:${m}`
        ),
        m === 3 && /* @__PURE__ */ a.jsx(vf, {}, i),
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
const Ck = ["ionian", "aeolian"], ar = {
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
}, Tf = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", Mf = "musiikin-kartta:moodipolku:active:v1", Tk = (r) => {
  const i = ar[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, Mk = (r) => [...Tk(r), ar[r].positions[0]], Ch = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function _a(r) {
  try {
    const i = Number(localStorage.getItem(Tf(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Th() {
  try {
    return localStorage.getItem(Mf) === "aeolian" && _a("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function bk({ onBack: r }) {
  const [i, o] = b.useState(Th), [u, c] = b.useState(() => ({
    ionian: _a("ionian"),
    aeolian: _a("aeolian")
  })), [h, f] = b.useState(() => _a(Th())), [m, k] = b.useState(null), [g, v] = b.useState(null), [x, j] = b.useState(!1), [C, _] = b.useState("roots"), [w, E] = b.useState(""), [D, A] = b.useState(null), [V, B] = b.useState(null), z = b.useRef(new hs()), Y = b.useRef(0), O = b.useRef(null), P = ar[i], K = Mk(i), G = m === "scale" && g !== null ? K[g] : null;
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
      return _e === Y.current && E(Ba(H)), !1;
    } finally {
      _e === Y.current && (k(null), v(null));
    }
  }
  function Z(S) {
    S > u[i] || (me(), f(S), A(null), B(null), j(!1), _("roots"), E(""));
  }
  function re() {
    me();
    const S = Math.min(5, h + 1);
    if (f(S), A(null), B(null), j(!1), _("roots"), S > u[i]) {
      c((ee) => ({ ...ee, [i]: S }));
      try {
        localStorage.setItem(Tf(i), String(S));
      } catch {
      }
    }
  }
  function U(S) {
    if (!(S === "aeolian" && u.ionian < 5)) {
      me(), o(S), f(u[S]), A(null), B(null), j(!1), _("roots"), E("");
      try {
        localStorage.setItem(Mf, S);
      } catch {
      }
    }
  }
  async function de() {
    me(), B(null), A(null);
    const S = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", ar[S].phrase) && A(S);
  }
  const ce = (S) => Ye(S) === P.tonic, Q = P.positions.filter((S) => h < 2 ? !0 : h === 2 ? x && ce(S.midi) : h === 4 ? C === "all" || C === "roots" && ce(S.midi) : !1).map((S) => ({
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
      Ck.indexOf(i) + 1,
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
      Ch.map((S, ee) => /* @__PURE__ */ a.jsxs(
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
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: h === 5 ? "Moodi harjoiteltu" : Ch[h] }),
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
      h === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j((S) => !S), children: x ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      h < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": m === "scale",
          onClick: () => m === "scale" ? me() : void Te("scale", K.map((S) => S.midi)),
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
        di,
        {
          area: { strings: le, min: X, max: T, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: m,
          disabled: !0,
          caption: P.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
        mu,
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
function _k({ onBack: r }) {
  const [i, o] = b.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx(Nk, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(bk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
function Ak({ onBack: r }) {
  const [i, o] = b.useState(0), [u, c] = b.useState([]), [h, f] = b.useState(!1), [m, k] = b.useState(""), [g, v] = b.useState(0), x = i >= qr.length, j = qr[Math.min(i, qr.length - 1)], C = fr(Na.strings, Na.min, Na.max).filter((z) => Ye(z.midi) === j), _ = C.filter((z) => !u.includes(qe(z))), w = _.length === 0 && !x, E = !w && h ? _[0] : void 0, D = [
    ...C.filter((z) => u.includes(qe(z))).map((z) => ({ ...z, kind: "answer", label: ze(z.midi) })),
    ...E ? [{ ...E, kind: "anchor", label: "?" }] : []
  ];
  function A(z) {
    if (x || w) return;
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
    c(O), f(!1);
    const P = C.length - O.length;
    k(P ? `Oikein! ${ze(j)} löytyi ${tn[z.string]}-kieleltä (${Ai(z.fret)}). Vielä ${P}.` : `Löysit kaikki ${C.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function V() {
    w && (o((z) => z + 1), c([]), f(!1), k(""));
  }
  function B() {
    o(0), c([]), f(!1), k(""), v(0);
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Harjoitusvalikko" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SÄVELKORVA JA OTELAUTA · VAIHE 1" }),
    /* @__PURE__ */ a.jsx("h2", { id: "note-journey-title", children: "Etsi sävelet otelaudalta" }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-5.html#otelauta", children: "Lue tämän harjoituksen teoria: Otelauta ja sävelet →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Etsi kaikkien seitsemän luonnollisen sävelen sijainnit nauhoilta 0–5. Aloita C-sävelestä." }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: x ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        g ? `Vääriä valintoja yhteensä ${g}.` : "Kaikki valinnat osuivat oikeaan."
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
        w && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: V, children: i === qr.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const Pk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Fl = ["C", "G", "D", "Em"], Mh = ["C", "G", "D", "Em", "Am", "E", "A"], Lk = { min: 0, max: 3, fixed: "" };
function bh(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function Rk({ onBack: r }) {
  const [i, o] = b.useState(4), [u, c] = b.useState(() => bh(Fl)), [h, f] = b.useState(0), [m, k] = b.useState(null), [g, v] = b.useState([]), [x, j] = b.useState(0), C = h >= u.length, _ = Pk[u[Math.min(h, u.length - 1)]], w = i === 4 ? Fl : Mh, E = _.frets.flatMap((O, P) => O === null ? [] : [P]), D = _.frets.flatMap((O, P) => O === null ? [P] : []), A = { ...Lk, strings: E }, V = _.frets.flatMap((O, P) => O === null ? [] : [{
    ...Ge(P, O),
    kind: O === 0 ? "anchor" : "shape",
    label: O === 0 ? "○" : "●"
  }]);
  function B(O = i) {
    o(O), c(bh(O === 4 ? Fl : Mh)), f(0), k(null), v([]), j(0);
  }
  function z(O) {
    m || C || g.includes(O) || (O === _.name ? k(O) : (v((P) => [...P, O]), j((P) => P + 1)));
  }
  function Y() {
    m && (f((O) => O + 1), k(null), v([]));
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
        x ? `Vääriä valintoja yhteensä ${x}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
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
          className: m === O ? "right" : g.includes(O) ? "wrong" : "",
          disabled: !!m || g.includes(O),
          "aria-pressed": m === O,
          onClick: () => z(O),
          children: O
        },
        O
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: m ? "feedback good" : g.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: m ? `Oikein! Tämä on ${_.name}-sointu.` : g.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      m && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Y, children: h === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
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
], bf = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Ok = [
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
    lyrics: bf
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
], $k = [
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
    lyrics: bf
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
  acoustic: Ok,
  normal: $k
}, Ik = "normal", ru = "yksi-sointu-kaksi-askelta", pu = {
  acoustic: ru + "-akustinen",
  normal: ru + "-normaali"
}, _f = (r) => r === ru || Object.values(pu).includes(r ?? "");
function Fk(r) {
  const i = Object.entries(pu).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const Dk = (r) => pu[r], _h = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function vu(r, i = "acoustic") {
  const o = mr[i], u = o[r], c = o[r + 1];
  return c ? (c.start - u.start) / u.bars.length : 240 / 69;
}
function ku(r, i = "acoustic") {
  const o = mr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let c = 0;
  for (let x = 1; x < o.length && !(u < o[x].start); x++)
    c = x;
  const h = o[c];
  let f = 0;
  for (; f + 1 < h.bars.length && u >= cs(c, f + 1, i); )
    f++;
  const m = cs(c, f, i), k = vu(c, i) / 4;
  let g = 1;
  for (; g < 4 && u >= m + g * k; ) g++;
  const v = h.bars[f];
  return {
    section: h,
    sectionIndex: c,
    barIndex: f,
    beat: g,
    chord: v.second && g >= 3 ? v.second : v.first
  };
}
function cs(r, i, o = "acoustic") {
  return mr[o][r].start + vu(r, o) * i;
}
function Bk(r) {
  return mr[r].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const h = cs(o, c, r), f = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: h };
    if (!u.second) return [f];
    const m = vu(o, r) / 2;
    return [f, { ...f, part: "second", chord: u.second, time: h + m }];
  }));
}
function zk(r, i = "acoustic", o = !1) {
  const u = mr[i], c = ku(r, i), h = c.section.bars[c.barIndex], f = c.beat >= 3 && h.second ? "second" : "first", m = Bk(i), k = m.findIndex((C) => C.sectionIndex === c.sectionIndex && C.barIndex === c.barIndex && C.part === f), v = [
    ...m.slice(k + 1).map((C) => ({ ...C, wrapped: !1 })),
    ...o ? m.slice(0, k + 1).map((C) => ({ ...C, wrapped: !0 })) : []
  ].find((C) => C.chord !== c.chord) ?? null;
  let x = null;
  const j = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!j || o)) {
    const C = j ? 0 : c.sectionIndex + 1, _ = u[C], w = _.bars[0].first;
    x = {
      section: _,
      sectionIndex: C,
      firstChord: w,
      wrapped: j,
      continues: w === (h.second ?? h.first)
    };
  }
  return { nextChord: v, nextSection: x };
}
function Vk(r) {
  const i = r.filter((m) => m.lyrics?.length), o = (m) => 1 + (m.lyrics?.length ?? 0), u = i.reduce((m, k) => m + o(k), 0);
  let c = 0, h = 1 / 0, f = 0;
  for (let m = 0; m <= i.length; m++) {
    const k = Math.abs(u - 2 * f);
    (k < h || k === h && f >= u - f) && (c = m, h = k), m < i.length && (f += o(i[m]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const su = ["Gm", "F", "B♭", "E♭", "Dm", "C"], Af = "musiikin-kartta:kappale-sointuvihjeet:v1", Aa = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Ah = {
  showChords: !0,
  level: 0,
  fadeOrder: Aa
};
function Ca(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function Ph(r) {
  if (!r) return { ...Ah, fadeOrder: { ...Aa } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...Aa }, h = o.fadeOrder;
    if (h && typeof h == "object") {
      const f = h;
      for (const m of su)
        [1, 2, 3, 4].includes(f[m]) && (c[m] = f[m]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...Ah, fadeOrder: { ...Aa } };
  }
}
function Kk() {
  try {
    return Ph(localStorage.getItem(Af));
  } catch {
    return Ph(null);
  }
}
const Uk = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function Hk(r) {
  const i = Uk.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const Gk = (r, i) => i === "power" ? Hk(r) : r, Wk = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], Qk = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function Yk({ version: r, position: i, loop: o = !1, onSeek: u }) {
  const [c, h] = b.useState(Kk), [f, m] = b.useState(null), [k, g] = b.useState(!1), [v, x] = b.useState("full"), j = (U) => Gk(U, v), C = mr[r], _ = ku(i, r), { section: w, sectionIndex: E, barIndex: D, beat: A, chord: V } = _, B = A >= 3 && w.bars[D].second ? "second" : "first", z = (U, de, ce) => `${r}:${U}:${de}:${ce}`, Y = (U, de) => z(w.id, U, de), O = Y(D, B), P = Ca(V, c), K = P && f === O, G = (U, de, ce) => !Ca(U, c) || f === Y(de, ce), me = c.showChords && c.level === 0, Te = su.filter((U) => Ca(U, c)).length, { nextSection: Z } = zk(i, r, o), re = !!Z && Ca(Z.firstChord, c);
  return b.useEffect(() => {
    m(null);
  }, [O]), b.useEffect(() => {
    try {
      localStorage.setItem(Af, JSON.stringify(c));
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
            onChange: (U) => g(U.target.checked)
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
              onChange: () => x(U)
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
              h((ce) => ({ ...ce, level: de })), m(null);
            },
            children: Wk.map((U) => /* @__PURE__ */ a.jsx("option", { value: U.value, children: U.label }, U.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: su.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
        U,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": U + ": piilotusvaihe",
            value: c.fadeOrder[U],
            onChange: (de) => {
              const ce = Number(de.target.value);
              h((Q) => ({ ...Q, fadeOrder: { ...Q.fadeOrder, [U]: ce } })), m(null);
            },
            children: Qk.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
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
              _h(U.start),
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
              onClick: () => m(K ? null : O),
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
          "aria-label": "Tahti " + (de + 1) + ": " + S + ". Siirry kohtaan " + _h(cs(E, de, r)),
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
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: Vk(C).map((U, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: U.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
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
const Ia = 7, Jk = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, Dl = [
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
    scale: Jk,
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
function Xk(r) {
  return Ke.scaleNotes(r).map(([i, o]) => Ke.noteName(Ia, i, o));
}
const Pf = (r) => r === "pentatonic" ? 5 : 7;
function Zk(r, i, o) {
  const u = i.filter((m) => m >= 1 && m <= Pf(r.system)), c = Ke.fingeringBoxes(Ia, r.scale, r.system, u, o);
  if (r.id !== "blues") return c;
  const h = r.scale.add.map(([m]) => (Ia + m) % 12), f = (m, k) => k >= 0 && k <= o && h.includes((Ke.OPEN_PITCHES[m] + k) % 12);
  return c.map((m) => ({ ...m, positions: m.positions.map((k) => {
    const g = k.strings.map((x, j) => {
      if (!x.length) return x;
      const C = x[x.length - 1];
      return f(j, C + 1) ? [...x.slice(0, -1), C + 1] : x;
    }), v = g.flat();
    return { ...k, strings: g, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Lh = 17;
function qk({ open: r }) {
  const [i, o] = b.useState("mp"), [u, c] = b.useState({ pentatonic: [], "3nps": [] }), [h, f] = b.useState(!1), [m, k] = b.useState(!1), g = b.useRef(null), v = Dl.find((E) => E.id === i) ?? Dl[0], x = u[v.system], j = Zk(v, x, Lh), C = j.some((E) => E.positions.length > 0), _ = Ke.renderBoard(Ia, v.scale, Lh, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: C && h,
    label: v.title + (x.length ? ", " + x.map((E) => "boksi " + E).join(", ") : "")
  });
  b.useEffect(() => {
    const E = g.current;
    !E || !r || j.length === 1 && Ke.revealPositions(E, ".box-highlight");
  }, [_, r]);
  function w(E, D) {
    c((A) => ({ ...A, [v.system]: D ? [...A[v.system], E].sort((V, B) => V - B) : A[v.system].filter((V) => V !== E) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (E) => o(E.target.value), children: Dl.map((E) => /* @__PURE__ */ a.jsx("option", { value: E.id, children: E.title }, E.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: Xk(v.scale).join(" · ") })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "song-scale-note", children: v.note }),
    /* @__PURE__ */ a.jsx(
      "div",
      {
        className: "song-scale-board",
        ref: g,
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
    /* @__PURE__ */ a.jsxs("details", { className: "song-box-settings", open: m, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (E) => {
        E.preventDefault(), k((D) => !D);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Pf(v.system) }, (E, D) => D + 1).map((E) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": E, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: E,
            checked: x.includes(E),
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
            onChange: (E) => f(E.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: C ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const bt = ["backing", "guitar", "vocals"], ey = 0.05, ty = 5e-3;
function ny(r) {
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
const ui = 1152, iy = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], ry = [44100, 48e3, 32e3];
function Pa(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, h = i;
  for (; h + 4 <= r.length && r[h] === 255 && (r[h + 1] & 224) === 224; ) {
    const C = r[h + 1], _ = r[h + 2], w = r[h + 3];
    if ((C >> 3 & 3) !== 3 || (C >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const E = iy[_ >> 4 & 15] * 1e3, D = ry[_ >> 2 & 3];
    if (!E || !D) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${h}`);
    const A = Math.floor(144 * E / D) + (_ >> 1 & 1);
    if (h + A > r.length) break;
    if (!u)
      u = D, c = (w >> 6 & 3) === 3 ? 1 : 2;
    else if (D !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(h), h += A;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let f = 0, m = 0, k = 0;
  const g = o[0] + 4 + (c === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(g, g + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const C = r[g + 7], _ = g + 8 + (C & 1 ? 4 : 0) + (C & 2 ? 4 : 0) + (C & 4 ? 100 : 0) + (C & 8 ? 4 : 0), w = r.subarray(_, _ + 4);
    if (_ + 24 <= o[1] && w.length === 4 && [...w].every((E) => E >= 32 && E < 127)) {
      const E = _ + 21;
      f = r[E] << 4 | r[E + 1] >> 4, m = (r[E + 1] & 15) << 8 | r[E + 2];
    }
  }
  const x = Uint32Array.from(o.slice(k)), j = Math.max(0, x.length * ui - f - m);
  return { sampleRate: u, channels: c, frameOffsets: x, dataEnd: h, delay: f, padding: m, length: j };
}
const Lf = 2, sy = 1;
function Bl(r, i, o, u = 0) {
  const c = i + r.delay, h = c + o, f = r.frameOffsets.length, m = Math.max(0, Math.floor(c / ui) - Lf), k = Math.min(f, Math.ceil(h / ui) + sy + Math.ceil(u / ui));
  return { firstFrame: m, endFrame: k, skip: c - m * ui + u };
}
const ay = [[100, 160], [1e3, 1060], [3e3, 3060]], is = 2048, Fn = (Lf + 1) * ui;
function Rf(r) {
  if (r.length < Fn + is) return !1;
  let i = 0;
  for (let o = Fn; o < Fn + is; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function oy(r, i, o, u, c = 1700) {
  if (!Rf(i)) return null;
  const h = u * ui - o.delay;
  let f = null, m = 1 / 0;
  for (let g = 0; g <= c; g++) {
    const v = h - g;
    if (v + Fn < 0 || v + Fn + is > r.length) continue;
    let x = 0;
    for (let j = Fn; j < Fn + is && x < m; j += 8) x = Math.max(x, Math.abs(i[j] - r[v + j]));
    x < m && (m = x, f = g);
  }
  if (f === null) return null;
  let k = 0;
  for (let g = Fn; g < Fn + is; g++) k = Math.max(k, Math.abs(i[g] - r[h - f + g]));
  return k <= 1e-4 ? f : null;
}
function zl(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function ly(r, i) {
  let o;
  try {
    o = Pa(r);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const c = u[0], h = u[1] - c;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== h) return null;
  const f = Math.floor((i - c) / h);
  if (f < u.length || c + f * h !== i) return null;
  const m = new Uint32Array(f);
  for (let k = 0; k < f; k++) m[k] = c + k * h;
  return { ...o, frameOffsets: m, dataEnd: i, length: Math.max(0, f * ui - o.delay - o.padding) };
}
function uy(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class cy {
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
      const h = {
        need: i,
        resolve: () => {
          o?.removeEventListener("abort", f), u();
        },
        reject: (m) => {
          o?.removeEventListener("abort", f), c(m);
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
const Rh = 16, dy = 0.8;
function hy(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (r.total - u) / i, h = u + c * Rh + 4 * (o.frameOffsets[1] - u);
  if (r.received < h) return !1;
  const f = r.rate();
  if (f === null) return !1;
  const m = r.total - dy * f * Math.max(0, i - Rh);
  return r.received >= m;
}
const fy = 10, Oh = 4, my = 6, py = 400, vy = 256, ky = 480;
class $h extends Error {
}
class Ih extends Error {
}
const Of = (r, i) => i ? Of(i, r % i) : r, Fh = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class Vl {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((h, f) => fetch(h, f)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((h, f) => setInterval(h, f)), this.clearIntervalImpl = o.clearInterval ?? ((h) => clearInterval(h)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((h) => new Promise((f) => setTimeout(f, h)));
    const u = {}, c = {};
    for (const h of bt)
      u[h] = i.createGain(), c[h] = i.createGain(), u[h].connect(c[h]), c[h].connect(i.destination);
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
    return this.slots.reduce((i, o) => i + bt.reduce((u, c) => {
      const h = o.buffers[c];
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
    const c = () => o === this.loadToken;
    this.error = "", this.errorKind = null, this.setState("ladataan");
    const h = this.now();
    this.record("lataus-alku");
    try {
      const f = {};
      if (this.progressive) {
        const j = await this.loadProgressive(i, u, h);
        if (!c()) return "peruttu";
        Object.assign(f, j);
      } else {
        const j = await Promise.all(bt.map(async (C) => {
          const _ = await this.fetchImpl(i[C], { signal: u.signal });
          if (!_.ok) throw new Error(`${C}: HTTP ${_.status}`);
          const w = new Uint8Array(await _.arrayBuffer());
          return this.record("ladattu", { track: C, bytes: w.byteLength, kesto: Math.round(this.now() - h) }), w;
        }));
        if (!c()) return "peruttu";
        bt.forEach((C, _) => {
          f[C] = { bytes: j[_], layout: Pa(j[_]) };
        }), this.setState("puretaan");
      }
      if (new Set(bt.map((j) => f[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = f.backing.layout.sampleRate, g = Math.max(...bt.map((j) => f[j].layout.channels));
      (k !== this.rate || g !== this.channels) && (this.slots = []), this.rate = k, this.channels = g;
      const v = this.grid;
      if (v > ky) throw new Ih(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...bt.map((j) => f[j].layout.length)) / v) * v, this.data = f, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(f, c), !c()) return "peruttu";
      const x = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!x) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => hy(j, this.duration)); ) {
          const j = this.streams.find((C) => C.error);
          if (j) throw j.error;
          if (await this.sleep(100), !c()) return "peruttu";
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
    } catch (f) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = f instanceof Error ? f.message : String(f), this.errorKind = f instanceof $h ? "kalibrointi" : f instanceof Ih ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    }, py), this.pump(), !0;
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
    const u = this.context.currentTime * this.context.sampleRate, c = o.items.findIndex((h, f) => f > 0 && h.timelineStart === 0 && h.frame > u);
    if (c > 0) {
      const h = o.items.splice(c);
      for (const f of h) this.stopItem(f);
      o.nextFrame = h[0].frame, o.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, o) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, ty) : u.value = o;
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
    for (const f of o.items)
      if (f.frame <= u) c = f;
      else break;
    if (u <= c.frame) return c.timelineStart / this.rate;
    const h = Math.min((u - c.frame) * this.rate / this.context.sampleRate, c.length);
    return Math.min(c.timelineStart + h, this.length) / this.rate;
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
    const h = Bl(c.layout, o, u, this.decoderDelay ?? 0);
    await c.ready?.(Fh(c.layout, h.endFrame));
    const f = await this.decoder().decodeAudioData(zl(c.bytes, c.layout, h).buffer);
    return Array.from({ length: f.numberOfChannels }, (m, k) => f.getChannelData(k).slice(h.skip, h.skip + u));
  }
  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  async loadProgressive(i, o, u) {
    const c = new AbortController();
    this.streamController = c, o.signal.addEventListener("abort", () => c.abort(), { once: !0 });
    const h = [];
    this.streams = h;
    const f = await Promise.all(bt.map(async (m) => {
      const k = await this.fetchImpl(i[m], { signal: c.signal });
      if (!k.ok) throw new Error(`${m}: HTTP ${k.status}`);
      const g = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(g) || g <= 0) {
        const C = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: m, bytes: C.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [m, { bytes: C, layout: Pa(C) }];
      }
      const v = new cy(g, this.now);
      h.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: m, bytes: g, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const x = Math.min(g, uy(v.bytes.subarray(0, v.received)) ?? g);
      await v.waitForBytes(x), this.record("ensitavut", { track: m, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let j = ly(v.bytes.subarray(0, Math.max(x, v.received)), g);
      if (j || (this.record("virta-ei-ennustetta", { track: m }), await v.waitForBytes(g), j = Pa(v.bytes)), v.useLayout(j), v.error) throw v.error;
      return [m, { bytes: v.bytes, layout: j, ready: (C, _) => v.waitForBytes(C, _), has: (C) => v.has(C) }];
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
    const u = this.decoder(), c = [], h = [];
    for (const f of bt) {
      const m = i[f].layout.frameOffsets.length, k = ay.filter(([, g]) => m > g + 2);
      if (!k.length && m >= 16) {
        const g = Math.max(4, Math.floor(m / 3));
        k.push([g, Math.min(m - 2, g + 60)]);
      }
      for (const [g, v] of k) h.push([f, g, v]);
    }
    h.sort((f, m) => f[2] - m[2]);
    for (const [f, m, k] of h) {
      const { bytes: g, layout: v } = i[f];
      if (await i[f].ready?.(v.frameOffsets[k]), !o()) return;
      const x = await u.decodeAudioData(zl(g, v, { firstFrame: m, endFrame: k }).buffer);
      if (!o()) return;
      if (!Rf(x.getChannelData(0))) {
        c.push(`${f}@${m}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(g.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const C = oy(j.getChannelData(0), x.getChannelData(0), v, m);
      if (C !== null) {
        this.decoderDelay = C, this.record("kalibroitu", { track: f, kehys: m, dekooderiviive: C });
        return;
      }
      c.push(`${f}@${m}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new $h("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / Of(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(fy * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= Oh) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < Oh) {
      const u = {};
      for (const h of bt) u[h] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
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
    const o = this.gen, u = this.slots.find((g) => g.ready && g.gen === o && i >= g.start && i < g.start + g.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const c = this.pending.find((g) => g.gen === o && i >= g.start && i < g.start + g.length);
    if (c) return c.promise;
    const h = this.data, f = this.freeSlot();
    if (!f || !h) return Promise.resolve(null);
    const m = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: m, promise: Promise.resolve(null) };
    return k.promise = this.fill(f, h, o, i, m).finally(() => {
      this.pending = this.pending.filter((g) => g !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, c, h) {
    Object.assign(i, { gen: u, start: c, length: h, ready: !1, filling: !0 });
    const f = this.now();
    try {
      const m = this.decoder(), k = this.missingBytes(o, c, h);
      if (k)
        try {
          await k();
        } catch (v) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw v;
        }
      const g = await Promise.all(bt.map(async (v) => {
        const { bytes: x, layout: j } = o[v], C = Bl(j, c, h, this.decoderDelay ?? 0), _ = await m.decodeAudioData(zl(x, j, C).buffer);
        return { track: v, buffer: _, plan: C };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: x, plan: j } of g) {
        const C = i.buffers[v];
        for (let _ = 0; _ < C.numberOfChannels; _++) {
          const w = x.getChannelData(Math.min(_, x.numberOfChannels - 1)).subarray(j.skip, j.skip + h);
          C.copyToChannel(w, _, 0), w.length < h && (C.copyToChannel(new Float32Array(h - w.length), _, w.length), this.record("pala-lyhyt", { track: v, start: c, puuttuu: h - w.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: h / this.rate, kesto: Math.round(this.now() - f) }), i;
    } catch (m) {
      throw i.filling = !1, i.gen = -1, m;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = bt.map((h) => Fh(i[h].layout, Bl(i[h].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return bt.every((h, f) => i[h].has?.(c[f]) ?? !0) ? null : (h) => Promise.all(bt.map((f, m) => i[f].ready?.(c[m], h)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, c = this.gen, h = (k) => k.gen === c && o >= k.start && o < k.start + k.length;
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= my) return;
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
    const c = this.context.sampleRate, h = u - o.start, f = o.length - h, m = Math.ceil((this.context.currentTime + ey) * c);
    let k = i.nextFrame ?? m;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * c) + vy && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * c - i.nextFrame) / c * 1e3) }), k = m);
    const g = k / c, v = Math.round(f * c / this.rate), x = bt.map((C) => {
      const _ = this.context.createBufferSource();
      return _.buffer = o.buffers[C], _.connect(this.inputs[C]), _.start(g, h / this.rate), _.stop((k + v) / c), _;
    }), j = { slot: o, frame: k, timelineStart: u, length: f, sources: x, done: !1 };
    o.users++, x[0].onended = () => this.finished(i, j), i.items.push(j), i.items.length === 1 ? this.record("soitto", { when: g, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: g, offset: u / this.rate, pituus: f / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + f;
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
const yy = 250, gy = 1e3, $f = 0.5, xy = 2e3, jy = 4e3;
class Sy {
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
  status(i = yy) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const c = this.samples[u], h = o.wall - c.wall;
      if (h < i) continue;
      return (o.context - c.context) * 1e3 < $f * h ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function au(r, i, o) {
  return new Promise((u, c) => {
    const h = setTimeout(() => c(new Error(`${o}: aikaraja ${i} ms`)), i);
    r.then((f) => {
      clearTimeout(h), u(f);
    }, (f) => {
      clearTimeout(h), c(f);
    });
  });
}
async function wy(r, i = jy) {
  try {
    await au(r.resume(), i, "resume");
  } catch {
  }
}
async function Ey(r, i = xy) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await au(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await au(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", c = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${c}` : c };
  }
}
async function Ny(r, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (c) => new Promise((h) => setTimeout(h, c))
} = {}) {
  const c = r(), h = o();
  await u(i);
  const f = (r() - c) * 1e3, m = o() - h;
  return f >= $f * Math.max(i, m);
}
const Cy = 2e3, Kl = { visible: !1, text: "", percent: null, announce: "" };
function Ty(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class My {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), Kl;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = Ty(i);
      if (c === null && o === "ladataan") return Kl;
      this.sawIncomplete = !0;
      const h = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: h } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: h };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + Cy, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : Kl;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const by = { visible: !1, text: "", percent: null, announce: "" }, _y = 1e3;
function Ay({ read: r, state: i }) {
  const o = b.useRef(new My()), [u, c] = b.useState(by), h = b.useRef(r);
  h.current = r, b.useEffect(() => {
    const m = setInterval(() => {
      const k = h.current(), g = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((v) => v.visible === g.visible && v.text === g.text && v.percent === g.percent && (g.announce === "" || v.announce === g.announce) && (g.visible || v.announce === "") ? v : { ...g, announce: g.visible ? g.announce || v.announce : "" });
    }, _y);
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
const Py = b.memo(Ay, (r, i) => r.state === i.state), yu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), Ly = yu.get("soitin") === "vanha", cn = !Ly, If = cn && typeof navigator < "u" && navigator.webdriver === !0, Ry = If && yu.get("naytetaajuus") === "44100" ? 44100 : 48e3, Oy = cn && yu.get("lataus") !== "koko";
function $y() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const Iy = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let Ff = null;
function Fy() {
  return Fk(new URLSearchParams(location.search).get("kappale")) ?? Ff ?? Ik;
}
function Dy(r) {
  Ff = r;
  const i = new URL(location.href);
  _f(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", Dk(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const By = {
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
}, Dh = 1e-3;
function Bh(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function zh(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function zy({ onBack: r }) {
  const i = b.useRef(null), o = b.useRef(null), u = b.useRef(null), c = b.useRef(0), h = b.useRef(new pf()), f = b.useRef(null), m = b.useRef(null), k = b.useRef(0), g = b.useRef(new Sy()), v = b.useRef(!1), x = b.useRef(!1), j = b.useRef(!1), [C, _] = b.useState(""), [w, E] = b.useState(!1), [D, A] = b.useState("tyhja"), [V, B] = b.useState(!1), [z, Y] = b.useState(Fy), O = By[z], [P, K] = b.useState(!1), [G, me] = b.useState(!0), [Te, Z] = b.useState(!0), [re, U] = b.useState(!1), [de, ce] = b.useState(!1), [Q, le] = b.useState(!1), [X, T] = b.useState(Nv), [S] = b.useState(() => Dv()), ee = b.useRef(null), [ve, _e] = b.useState(""), [H, ie] = b.useState(0), [be, De] = b.useState(0), [ne, ae] = b.useState("");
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
      const se = m.current?.player;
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
    T(I), Cv(I), Ae(I);
  }
  function ge() {
    if (cn) {
      const I = m.current?.player;
      I?.playing && ie(I.pause());
    }
    c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), K(!1);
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
      ie(0), De(0), ae(""), E(!1), _(""), Y(I), Dy(I);
    }
  }
  function $e(I) {
    if (cn) {
      const ue = m.current?.player, fe = Math.max(0, Math.min(I, be > 0 ? be : I));
      ie(fe), ue?.state === "valmis" ? (f.current = null, ue.seek(fe)) : f.current = fe;
      return;
    }
    const he = i.current;
    if (!he || !Number.isFinite(I)) return;
    const se = Math.max(0, Math.min(I, Number.isFinite(he.duration) ? he.duration : I));
    f.current = se, ie(se), Bh(he, se);
  }
  function Pe(I) {
    const he = f.current;
    if (he === null || I !== i.current || I.seeking) return;
    const se = Number.isFinite(I.duration) ? Math.min(he, I.duration) : he;
    if (se !== he && (f.current = se, ie(se)), Math.abs(I.currentTime - se) < Dh) return;
    const ue = I.seekable;
    for (let fe = 0; fe < ue.length; fe++)
      if (ue.start(fe) <= se && se <= ue.end(fe)) {
        Bh(I, se);
        return;
      }
  }
  function Be(I) {
    if (I !== i.current) return;
    const he = f.current;
    if (he === null)
      ie(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - he) < Dh) {
      f.current = null, oe(!0);
      return;
    }
    I.paused || oe();
  }
  function We() {
    if (m.current) return m.current;
    try {
      const I = ny({ sampleRate: Ry }), he = new Vl(I, { progressive: Oy });
      return he.onStateChange = A, he.onWaitingChange = B, he.onError = (se) => {
        const ue = he.position();
        f.current = ue, K(!1), ie(ue), ae(`Toisto keskeytyi (${se}). Paina Soita uudelleen.`);
      }, he.onEnded = () => {
        K(!1), ie(he.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (j.current = !0), I.state !== "running" && he.playing && (ie(he.pause()), K(!1));
      }, g.current.reset(), v.current = !1, m.current = { context: I, player: he }, j.current = !1, Ae(), he.setLoop(re), If && (window.__kappaleD1 = { context: I, player: he }), m.current;
    } catch (I) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), E(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = m.current;
    m.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), g.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Je(I, he) {
    x.current = !0, _("Palautetaan ääntä…");
    try {
      const se = await Ey(I), ue = se.ok && await Ny(() => I.currentTime);
      if (he !== k.current) return !1;
      if (g.current.reset(), ue)
        return v.current = !1, !0;
      if (se.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const fe = f.current ?? m.current?.player.position() ?? 0;
      return Fe(), f.current = fe, ie(fe), A("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      x.current = !1, _("");
    }
  }
  function st() {
    const I = m.current?.player, he = f.current ?? (I?.state === "valmis" ? I.position() : H);
    Fe(), f.current = he > 0 ? he : null, ie(he), A("tyhja");
  }
  async function Ot() {
    if (x.current) return;
    _("");
    const I = m.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    j.current && m.current && !P && st();
    const he = We();
    if (!he) return;
    const { context: se, player: ue } = he;
    if (P) {
      ie(ue.pause()), K(!1);
      return;
    }
    const fe = se.state === "running" ? Promise.resolve() : wy(se);
    ae(""), E(!1);
    const xe = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: O.backing, guitar: O.guitar, vocals: O.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof Vl ? ue.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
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
    if (v.current || g.current.status() === "stalled") {
      if (!await Je(se, xe) || xe !== k.current) return;
      if (j.current) {
        _("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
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
    const ue = f.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && ue >= I.duration - 0.05 && $e(0), Pe(I), S === "webaudio") {
      const Oe = ee.current ??= new Vv(), tt = Oe.unlock() && [I, he, se].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), he.muted = !G, se.muted = !Te, oe(!0, void 0, Mv);
    const fe = ++c.current;
    G || he.pause(), Te || se.pause();
    const xe = [I, ...G ? [he] : [], ...Te ? [se] : []];
    if (!mf(xe)) {
      _v(xe);
      const Oe = await Av(xe, bv, () => fe !== c.current);
      if (Oe === "ohitettu" || fe !== c.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (h.current.hold(performance.now() + uh), await Promise.all(xe.map((Oe) => Oe.play())), fe !== c.current) return;
      if (h.current.hold(performance.now() + uh), oe(), K(!0), S === "webaudio" && ee.current?.routed(I)) {
        const Oe = ee.current;
        setTimeout(() => {
          fe === c.current && Oe.state !== "running" && ae(`Ääni ei käynnistynyt (Web Audio: ${Oe.state}). Pysäytä ja soita uudelleen.${Oe.lastError ? " " + Oe.lastError : ""}`);
        }, 800);
      }
    } catch {
      if (fe !== c.current) return;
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
      document.removeEventListener("visibilitychange", I), c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), ee.current?.close(), Fe();
    };
  }, []), b.useEffect(() => {
    if (!cn) return;
    const I = g.current, he = () => {
      I.reset(), document.hidden && m.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", he);
    const se = Iy(), ue = () => {
      se?.state === "interrupted" && m.current && (j.current = !0);
    };
    se?.addEventListener?.("statechange", ue);
    const fe = setInterval(() => {
      const xe = m.current;
      if (!xe || document.hidden || xe.context.state !== "running" || x.current) {
        I.reset();
        return;
      }
      I.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || I.status(gy) !== "stalled") && (v.current = !0, ie(xe.player.pause()), K(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(fe), document.removeEventListener("visibilitychange", he), se?.removeEventListener?.("statechange", ue);
    };
  }, []), b.useEffect(() => {
    Ae();
  }, [z]), b.useEffect(() => {
    m.current?.player.setLoop(re);
  }, [re]), b.useEffect(() => {
    if (!cn || !P) return;
    let I = 0, he = "", se = 0;
    const ue = () => {
      const fe = m.current?.player;
      if (fe?.playing) {
        const xe = fe.audiblePosition(), Oe = ku(xe, z), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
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
          zh(H),
          " / ",
          zh(be)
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
          /* @__PURE__ */ a.jsx("a", { href: $y(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      C && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: C }),
      cn && V && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(Py, { state: D, read: () => {
        const I = m.current?.player;
        return I instanceof Vl ? { status: I.downloadStatus, state: I.state } : null;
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
              I.currentTarget !== i.current || I.currentTarget.loop || (f.current = null, o.current?.pause(), u.current?.pause(), K(!1), ie(I.currentTarget.duration));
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
      /* @__PURE__ */ a.jsx(Yk, { version: z, position: H, loop: re, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((he) => !he);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(qk, { open: Q })
    ] })
  ] });
}
const ou = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, La = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), Df = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, lu = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function Vy(r, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${lu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function Bf({ frame: r, threshold: i }) {
  const o = r?.rms ?? 0, u = hr(o), c = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${La(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${mh(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${mh(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function Ky({ mic: r, frame: i, heard: o, s: u, now: c }) {
  const h = Sf(r.phase, i), f = o && c - o.at < 1500 ? o : null, m = h === "pitch" || h === "untuned" || f ? f ? `Kuulen: ${ze(f.midi, u.flats, !0)} · ${Df(f.cents)} senttiä${f.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : h === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : h === "silent" ? "Kuuntelen… soita sävel" : ou[h];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${h}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: m }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(Bf, { frame: i, threshold: u.minRms })
  ] });
}
function Uy({ mic: r, frame: i, heard: o, accepted: u, now: c, s: h, change: f, devices: m, locked: k, calibrating: g, calibration: v, onTest: x, onStop: j, onCalibrate: C }) {
  const _ = b.useId(), w = Sf(r.phase, i), E = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", D = r.phase === "on", A = o && c - o.at < 1500 ? o : null, V = A && (w === "pitch" || w === "untuned"), B = D && (i?.peak ?? 0) >= 0.98, z = r.phase === "error" ? [] : Vy(w, h, r.info, B), Y = !h.device || m.some((P) => P.deviceId === h.device), O = (P, K) => f({ ...h, [P]: K });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${_}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${_}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: h.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${w}`, "data-testid": "mic-state", "data-reading": w, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : ou[w],
      w === "pitch" && A ? ` ${ze(A.midi, h.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${lu(r.info)}.` : r.phase === "error" ? r.error : ou[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    D && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          lu(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Bf, { frame: i, threshold: h.minRms }),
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
          Df(A.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${A.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, A.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: V ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: A ? `${Math.round(A.clarity * 100)} %` : i?.clarity !== void 0 && w === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(h.clarity * 100)} %` : "–" })
      ] })
    ] }),
    D && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, h.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    z.length > 0 && D && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: z.map((P) => /* @__PURE__ */ a.jsx("li", { children: P }, P)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      E ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: j, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: h.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: x, children: "Testaa mikrofoni" }),
      E && D && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: g, onClick: C, children: g ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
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
              m.map((P, K) => /* @__PURE__ */ a.jsx("option", { value: P.deviceId, children: P.label || `Äänitulo ${K + 1}` }, P.deviceId))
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
          m.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
const Hy = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : _i[r.mode === "caged" ? "maj" : r.chord].tones, Vh = (r, i) => Hy(r).find(([o]) => o === i)?.[1], zf = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Gy = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function Wy(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function Qy(r, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${rs(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : zf(r) ? `Oikein! ${i.degree}. aste on ${rs(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${ze(i.reference, r.flats, !0)} → ${i.name} on ${ss[i.interval]} ${Gy(i)}.` : r.mode === "notes" ? o === "board" && c ? `Oikein! ${ze(c.midi, r.flats)} on ${Hh[c.string]}: ${Ai(c.fret)}.` : `Oikein! Soitit sävelen ${ze(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function Yy(r, i, o, u, c) {
  if (o === "note") return `Ei ${ze(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${Vh(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const h = Ye(c.midi) === Ye(i.midi);
  if (r.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${tn[c.string]}-kieli. Etsi sävel ${du[i.position.string]}.` : h ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(c.midi, r.flats)}. Etsi ${i.name}.`;
  if (zf(r)) {
    const f = Ye(c.midi - r.root), m = Vh(r, f), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return m ? h && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : h ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${rs(r.root, f, m)} eli ${m}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(c.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return h ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function Jy(r, i, o) {
  const u = ze(o, r.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function Vf(r, i = !1) {
  const o = r.split(":"), u = (f) => Number(o[f]), c = (...f) => f.every((m) => Number.isInteger(u(m))), h = (f, m) => tn[f] ? `${tn[f]}-kieli, ${Ai(m)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? h(u(1), u(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : c(1, 2) && h(u(1), u(2)) ? `Kuule ja toista: ${h(u(1), u(2))}` : null;
    case "interval":
      return c(1) && ss[u(1)] ? `${ss[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const f = o[2];
      if (!c(1, 3) || !_i[f]) return null;
      const m = _i[f].tones.find(([k]) => k === u(3))?.[1];
      return m ? `${Gh(u(1), f)}: ${m}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const f = Ke.SCALES[o[2]];
      if (!c(1) || !f) return null;
      const m = `${ci(u(1))}-${f.name}`;
      if (o.length === 5 && c(3)) {
        const k = Ke.scaleNotes(f).find(([g]) => g === u(3))?.[1];
        return k ? `${m}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && h(u(3), u(4)) ? `${m}: ${h(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const f = `${ci(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && c(3)) {
        const m = _i.maj.tones.find(([k]) => k === u(3))?.[1];
        return m ? `${f}: ${m}. aste` : null;
      }
      return c(3, 4) && h(u(3), u(4)) ? `${f}: ${h(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function Kh(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, c, h, ...f] = i.split(":");
    return !f.length || !["solo", "guided"].includes(h) ? [] : [{ key: i, input: u, check: c, guided: h === "guided", item: f.join(":"), mode: f[0], stat: o }];
  });
}
const uu = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", Xy = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function Zy(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${or(r.mode)}${r.hints ? ` · ${Fa[r.hints].title}` : ""} · ${i} · keskimäärin ${uu(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function qy({ store: r, s: i, locked: o, changed: u }) {
  const [c, h] = b.useState(""), f = b.useRef(null), { recent: m, sessions: k, stats: g } = r.data, v = Pi(i), x = Zh(i), j = [...new Set(m.map((A) => A.mode))].map((A) => {
    const V = m.filter((B) => B.mode === A);
    return { mode: A, ...Yl(V), last: Math.max(...V.map((B) => B.at)) };
  }).sort((A, V) => V.last - A.last), C = Kh(g).filter((A) => !A.guided && A.mode === i.mode && A.input === v && A.check === x && A.stat.attempts >= 3).map((A) => ({ ...A, score: hu(A.stat), text: Vf(A.item, i.flats) })).filter((A) => A.text && A.score < 0.8).sort((A, V) => A.score - V.score).slice(0, 5), _ = Kh(g).reduce((A, V) => A + V.stat.attempts, 0);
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
        f.current && (f.current.value = "");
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
          /* @__PURE__ */ a.jsx("td", { children: uu(A.ms / A.count) })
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
        uu(us(A.stat))
      ] }, A.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: _ ? `Harjoituksessa ${or(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        Xy[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(uv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: g, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((A) => /* @__PURE__ */ a.jsx("li", { children: Zy(A) }, A.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Tulokset ovat vain tämän selaimen muistissa. Lataa varmuuskopio, jos haluat siirtää ne toiseen selaimeen tai säilyttää ne selaintietojen tyhjennyksen yli." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: w, children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => f.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: f, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (A) => {
          E(A.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !_, onClick: D, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ a.jsx("p", { role: "status", children: c })
    ] }),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning })
  ] });
}
function eg() {
  try {
    return new th(localStorage, navigator.locks);
  } catch {
    return new th();
  }
}
const Uh = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), tg = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", ng = [0, 2, 4, 5, 7, 9, 11];
function ig(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function rg() {
  const [r] = b.useState(eg), [i, o] = b.useState(() => Jp(location.search, r.data.settings)), [, u] = b.useReducer((R) => R + 1, 0);
  b.useEffect(() => r.subscribe(u), [r]);
  const c = b.useRef(null), h = b.useRef(new fk()), f = b.useRef(new hs()), m = b.useRef(0), k = b.useRef(), g = b.useRef(), v = b.useRef(null), x = b.useRef(0), j = b.useRef(null), C = b.useRef(i);
  C.current = i;
  const [_, w] = b.useState({ phase: "off", purpose: "none" }), E = b.useRef(_), D = (R) => {
    E.current = R, w(R);
  }, [A, V] = b.useState(null), [B, z] = b.useState(null), [Y, O] = b.useState(null), [P, K] = b.useState(0), [G, me] = b.useState([]), [Te, Z] = b.useState(!1), [re, U] = b.useState(!1), [de, ce] = b.useState(""), [Q, le] = b.useState("info"), [X, T] = b.useState(""), [S, ee] = b.useState(0), [ve, _e] = b.useState([]), [H, ie] = b.useState([]), [be, De] = b.useState(null), [ne, ae] = b.useState(!1), [oe, Se] = b.useState(""), [Ae, ye] = b.useState(""), [ge, we] = b.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : _f(R.get("kappale")) ? "songs" : xv(R.get("polku"));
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
    Xv().then(me).catch(() => {
    });
  };
  function st() {
    clearTimeout(g.current), v.current = null, ae(!1);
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
        ...Uh(C.current),
        onFrame: (Xe) => he.current.frame(Xe),
        onStableNote: (Xe) => he.current.stable(Xe)
      }, () => he.current.lost());
      return ke ? (D({ phase: "on", purpose: R, info: ke }), Je(), !0) : !1;
    } catch (ke) {
      return D({ phase: "error", purpose: "none", error: hk(ke) }), !1;
    }
  }
  function it(R) {
    v.current?.push(R.rms);
    const ke = performance.now();
    ke - x.current < 66 || (x.current = ke, V(R), K(ke), R.midi !== void 0 && R.frequency !== void 0 && z({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: ke }));
  }
  function _t(R) {
    E.current.purpose === "test" ? O(R) : E.current.purpose === "round" && Bt(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = E.current.purpose === "round";
    st(), Ot(), D({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const ke = c.current;
    R && ke && ["active", "feedback", "paused"].includes(ke.phase) && (Oe(), U(!1), ke.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const he = b.useRef({ frame: it, stable: _t, lost: I });
  he.current = { frame: it, stable: _t, lost: I };
  function se(R) {
    const ke = os(R), Xe = ke.device !== C.current.device;
    r.settings(ke, C.current), C.current = ke, o(ke), T(""), h.current.active && (Xe && E.current.purpose === "test" ? (at(), Ve("test")) : h.current.setOptions(Uh(ke)));
  }
  function ue(R) {
    ye(""), c.current = null, Pe(!1), we(R);
  }
  function fe() {
    Se(""), Ve("test");
  }
  function xe() {
    E.current.phase !== "on" || E.current.purpose !== "test" || (st(), v.current = [], ae(!0), Se("Mitataan taustakohinaa kolme sekuntia. Älä soita."), g.current = setTimeout(() => {
      const R = v.current ?? [];
      if (st(), R.length < 10) {
        Se("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: ke, noise: Xe, loud: xt } = mk(R);
      se({ ...C.current, minRms: ke }), Se(`Taustakohina on ${Math.round(hr(Xe))} dB ja äänikynnys nyt ${Math.round(hr(ke))} dB. ${xt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    m.current++, clearTimeout(k.current), f.current.stop();
  }
  function tt(R, ke) {
    const Xe = [...R.results], xt = Date.now();
    return (nt) => {
      const Nt = nt === void 0 ? Xe : Xe.filter((jt) => jt.at > nt);
      if (!Nt.length) return null;
      const fn = Yl(Nt);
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
    const ke = m.current;
    R.pause(), h.current.pause(), U(!0), le("info"), ce("Kuuntele…"), u();
    try {
      await f.current.play(R.question.sound);
    } catch {
      ke === m.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    ke !== m.current || c.current !== R || (R.resume(), h.current.resume(), U(!1), ce(""), u());
  }
  async function Et(R) {
    _e([]), ie([]), De(null), T(""), ee(R.hintLevel), h.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Tn() {
    const R = C.current, ke = Wl(R);
    if (ke) {
      T(ke);
      return;
    }
    Oe();
    const Xe = m.current;
    if (T(""), Se(""), ye(""), Ea(R)) {
      Z(!0);
      const nt = await Ve("round");
      if (Xe !== m.current) return;
      if (Z(!1), !nt) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else E.current.phase !== "off" && at();
    const xt = new gv(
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
    c.current = xt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(xt);
  }
  function nn() {
    Oe(), Z(!1), at();
  }
  function Bt(R, ke, Xe, xt = 0) {
    const nt = c.current, Nt = nt?.question;
    if (!nt || !Nt || nt.phase !== "active") return;
    const fn = nt.answer(R, ke, Xe, xt);
    if (fn !== "ignored") {
      if (fn === "candidate")
        De(R), le("bad"), ce(Jy(nt.settings, Nt, R));
      else if (fn === "wrong")
        Xe ? _e((jt) => [...jt, Xe]) : ie((jt) => [...jt, R]), le("bad"), ce(Yy(nt.settings, Nt, ke, R, Xe));
      else if (De(null), le("good"), ce(Qy(nt.settings, Nt, ke, R, Xe)), nt.settings.advance) {
        const jt = m.current;
        k.current = setTimeout(() => {
          jt === m.current && Mn();
        }, ke === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function Mn() {
    const R = c.current;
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
    const ke = c.current, Xe = m.current;
    ke?.stop(), De(null), ee(0), _e([]), ie([]), T("");
    const xt = () => {
      Xe === m.current && (ye(R ? "complete" : "stopped"), le("info"), ce(""), u());
    }, nt = ke && r.session(tt(ke, R));
    nt ? nt.then(xt) : xt();
  }
  function pr() {
    const R = c.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), U(!1), R.pause();
    const ke = E.current.purpose === "round";
    ke && at(), le("info"), ce(`Harjoitus on tauolla.${ke ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function fs() {
    const R = c.current;
    if (!R || R.phase !== "paused" || re) return;
    Oe();
    const ke = m.current;
    if (T(""), Ea(R.settings)) {
      Z(!0);
      const Xe = await Ve("round");
      if (ke !== m.current) return;
      if (Z(!1), !Xe) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), ce(""), u(), R.phase === "active" && (h.current.rearm(), R.question?.sound.length && await vt(R));
  }
  function vr(R) {
    const ke = c.current;
    !ke || ke.phase !== "active" || (ke.useHint(R), ee(R), u());
  }
  const mi = b.useRef({ hidden: () => {
  }, restored: () => {
  } });
  mi.current = {
    hidden: () => {
      const R = c.current;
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
      m.current++, clearTimeout(k.current), clearTimeout(g.current), h.current.stop(), f.current.stop(), dk(), c.current?.pause();
    }, Xe = () => {
      document.hidden && mi.current.hidden();
    }, xt = (nt) => {
      nt.persisted && mi.current.restored();
    };
    return document.addEventListener("visibilitychange", Xe), window.addEventListener("pagehide", ke), window.addEventListener("pageshow", xt), () => {
      ke(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Xe), window.removeEventListener("pagehide", ke), window.removeEventListener("pageshow", xt);
    };
  }, []);
  const Ri = b.useRef(null), pi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${re}`;
  b.useEffect(() => {
    const R = c.current, ke = j.current, Xe = document.activeElement;
    !R || !ke || !(Xe === document.body || ke.contains(Xe)) || (R.phase === "feedback" ? Ri.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !re && (Xe === document.body || Xe === Ri.current) && ke.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [pi]);
  const He = c.current, rt = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = rt ? He.settings : i, kt = rt ? He.question : void 0, Ut = !!kt && !!He?.answered, hn = rt && He.phase === "paused" && !re && !Ut, Bn = rt && He.phase === "active" && !re, kr = rt ? null : Wl(i), yr = rt || Te, ms = Li(lt), bn = dv(lt), zn = kt && !Ut ? S : 0, Oi = kt ? yv(lt, kt, Ut ? 2 : zn) : { marks: [], text: "" }, ps = [...new Map([...Oi.marks, ...Ut ? [] : ve.map((R) => ({ ...R, label: ze(R.midi, lt.flats), kind: "wrong" }))].map((R) => [qe(R), R])).values()], vs = rt && Ea(lt), ks = !!kt && !hn && (kt.choices === "position" || ps.length > 0), At = He ? Yl(He.results) : null, ys = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", gs = He && !rt ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [za, ht] = ig(lt), Vn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
    /* @__PURE__ */ a.jsx(Sv, { onSelect: ue })
  ] }) : !rt && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx(_k, { onBack: Fe })
  ] }) : !rt && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    $e ? /* @__PURE__ */ a.jsx(Ak, { onBack: We }) : /* @__PURE__ */ a.jsx(wv, { onBack: Fe, onNotes: Be })
  ] }) : !rt && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx(Rk, { onBack: Fe })
  ] }) : !rt && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx(zy, { onBack: Fe })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    Vn,
    xn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: za, children: [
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
      sh(lt)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(ah, { s: i, change: se, locked: yr, problem: kr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(ah, { s: i, change: se, locked: yr, problem: kr })
    ] }),
    !rt && (ge === "legacy" || Ea(i)) && /* @__PURE__ */ a.jsx(
      Uy,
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
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: rt ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${Fa[lt.hints].title}${ys}${He.phase === "paused" && !re ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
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
              /* @__PURE__ */ a.jsx("dd", { children: tg(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          gs.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(gs.map((R) => Vf(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: sh(i) }),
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
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: hn ? "Kysymys palaa näkyviin, kun jatkat." : re ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : Wy(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        vs && /* @__PURE__ */ a.jsx(Ky, { mic: _, frame: A, heard: B, s: lt, now: P }),
        kt.choices === "note" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (R, ke) => ke) : ng).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !Bn || H.includes(R), onClick: () => Bt(R, "note"), children: ze(R, lt.flats) }, R)) }),
        kt.choices === "degree" && !hn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : _i[lt.chord].tones).map(([R, ke]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: H.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !Bn || H.includes(R), onClick: () => Bt(R, "degree"), children: ke }, R)) }),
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
        !Ut && !hn && zn > 0 && Oi.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Oi.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: de }),
        be !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), ce("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        X && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: X }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: Ri, onClick: () => {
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
        /* @__PURE__ */ a.jsx("a", { href: Xp(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(qy, { store: r, s: i, locked: yr, changed: () => {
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
$p.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(rg, {}));
//# sourceMappingURL=app.js.map
