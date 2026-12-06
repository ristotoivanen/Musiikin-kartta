function Dp(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Ml = { exports: {} }, ns = {}, bl = { exports: {} }, Ue = {};
var Zd;
function Bp() {
  if (Zd) return Ue;
  Zd = 1;
  var r = /* @__PURE__ */ Symbol.for("react.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.provider"), m = /* @__PURE__ */ Symbol.for("react.context"), h = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.memo"), v = /* @__PURE__ */ Symbol.for("react.lazy"), y = Symbol.iterator;
  function j(T) {
    return T === null || typeof T != "object" ? null : (T = y && T[y] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var S = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, E = {};
  function N(T, w, ee) {
    this.props = T, this.context = w, this.refs = E, this.updater = ee || S;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(T, w) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, w, "setState");
  }, N.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function A() {
  }
  A.prototype = N.prototype;
  function D(T, w, ee) {
    this.props = T, this.context = w, this.refs = E, this.updater = ee || S;
  }
  var H = D.prototype = new A();
  H.constructor = D, b(H, N.prototype), H.isPureReactComponent = !0;
  var z = Array.isArray, B = Object.prototype.hasOwnProperty, Z = { current: null }, $ = { key: !0, ref: !0, __self: !0, __source: !0 };
  function P(T, w, ee) {
    var ke, _e = {}, U = null, ie = null;
    if (w != null) for (ke in w.ref !== void 0 && (ie = w.ref), w.key !== void 0 && (U = "" + w.key), w) B.call(w, ke) && !$.hasOwnProperty(ke) && (_e[ke] = w[ke]);
    var be = arguments.length - 2;
    if (be === 1) _e.children = ee;
    else if (1 < be) {
      for (var De = Array(be), ne = 0; ne < be; ne++) De[ne] = arguments[ne + 2];
      _e.children = De;
    }
    if (T && T.defaultProps) for (ke in be = T.defaultProps, be) _e[ke] === void 0 && (_e[ke] = be[ke]);
    return { $$typeof: r, type: T, key: U, ref: ie, props: _e, _owner: Z.current };
  }
  function V(T, w) {
    return { $$typeof: r, type: T.type, key: w, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function G(T) {
    return typeof T == "object" && T !== null && T.$$typeof === r;
  }
  function me(T) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ee) {
      return w[ee];
    });
  }
  var Te = /\/+/g;
  function X(T, w) {
    return typeof T == "object" && T !== null && T.key != null ? me("" + T.key) : w.toString(36);
  }
  function re(T, w, ee, ke, _e) {
    var U = typeof T;
    (U === "undefined" || U === "boolean") && (T = null);
    var ie = !1;
    if (T === null) ie = !0;
    else switch (U) {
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
    if (ie) return ie = T, _e = _e(ie), T = ke === "" ? "." + X(ie, 0) : ke, z(_e) ? (ee = "", T != null && (ee = T.replace(Te, "$&/") + "/"), re(_e, w, ee, "", function(ne) {
      return ne;
    })) : _e != null && (G(_e) && (_e = V(_e, ee + (!_e.key || ie && ie.key === _e.key ? "" : ("" + _e.key).replace(Te, "$&/") + "/") + T)), w.push(_e)), 1;
    if (ie = 0, ke = ke === "" ? "." : ke + ":", z(T)) for (var be = 0; be < T.length; be++) {
      U = T[be];
      var De = ke + X(U, be);
      ie += re(U, w, ee, De, _e);
    }
    else if (De = j(T), typeof De == "function") for (T = De.call(T), be = 0; !(U = T.next()).done; ) U = U.value, De = ke + X(U, be++), ie += re(U, w, ee, De, _e);
    else if (U === "object") throw w = String(T), Error("Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead.");
    return ie;
  }
  function K(T, w, ee) {
    if (T == null) return T;
    var ke = [], _e = 0;
    return re(T, ke, "", "", function(U) {
      return w.call(ee, U, _e++);
    }), ke;
  }
  function de(T) {
    if (T._status === -1) {
      var w = T._result;
      w = w(), w.then(function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ee);
      }, function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ee);
      }), T._status === -1 && (T._status = 0, T._result = w);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var ce = { current: null }, Q = { transition: null }, le = { ReactCurrentDispatcher: ce, ReactCurrentBatchConfig: Q, ReactCurrentOwner: Z };
  function J() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: K, forEach: function(T, w, ee) {
    K(T, function() {
      w.apply(this, arguments);
    }, ee);
  }, count: function(T) {
    var w = 0;
    return K(T, function() {
      w++;
    }), w;
  }, toArray: function(T) {
    return K(T, function(w) {
      return w;
    }) || [];
  }, only: function(T) {
    if (!G(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Ue.Component = N, Ue.Fragment = o, Ue.Profiler = c, Ue.PureComponent = D, Ue.StrictMode = u, Ue.Suspense = k, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = le, Ue.act = J, Ue.cloneElement = function(T, w, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ke = b({}, T.props), _e = T.key, U = T.ref, ie = T._owner;
    if (w != null) {
      if (w.ref !== void 0 && (U = w.ref, ie = Z.current), w.key !== void 0 && (_e = "" + w.key), T.type && T.type.defaultProps) var be = T.type.defaultProps;
      for (De in w) B.call(w, De) && !$.hasOwnProperty(De) && (ke[De] = w[De] === void 0 && be !== void 0 ? be[De] : w[De]);
    }
    var De = arguments.length - 2;
    if (De === 1) ke.children = ee;
    else if (1 < De) {
      be = Array(De);
      for (var ne = 0; ne < De; ne++) be[ne] = arguments[ne + 2];
      ke.children = be;
    }
    return { $$typeof: r, type: T.type, key: _e, ref: U, props: ke, _owner: ie };
  }, Ue.createContext = function(T) {
    return T = { $$typeof: m, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: f, _context: T }, T.Consumer = T;
  }, Ue.createElement = P, Ue.createFactory = function(T) {
    var w = P.bind(null, T);
    return w.type = T, w;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(T) {
    return { $$typeof: h, render: T };
  }, Ue.isValidElement = G, Ue.lazy = function(T) {
    return { $$typeof: v, _payload: { _status: -1, _result: T }, _init: de };
  }, Ue.memo = function(T, w) {
    return { $$typeof: x, type: T, compare: w === void 0 ? null : w };
  }, Ue.startTransition = function(T) {
    var w = Q.transition;
    Q.transition = {};
    try {
      T();
    } finally {
      Q.transition = w;
    }
  }, Ue.unstable_act = J, Ue.useCallback = function(T, w) {
    return ce.current.useCallback(T, w);
  }, Ue.useContext = function(T) {
    return ce.current.useContext(T);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(T) {
    return ce.current.useDeferredValue(T);
  }, Ue.useEffect = function(T, w) {
    return ce.current.useEffect(T, w);
  }, Ue.useId = function() {
    return ce.current.useId();
  }, Ue.useImperativeHandle = function(T, w, ee) {
    return ce.current.useImperativeHandle(T, w, ee);
  }, Ue.useInsertionEffect = function(T, w) {
    return ce.current.useInsertionEffect(T, w);
  }, Ue.useLayoutEffect = function(T, w) {
    return ce.current.useLayoutEffect(T, w);
  }, Ue.useMemo = function(T, w) {
    return ce.current.useMemo(T, w);
  }, Ue.useReducer = function(T, w, ee) {
    return ce.current.useReducer(T, w, ee);
  }, Ue.useRef = function(T) {
    return ce.current.useRef(T);
  }, Ue.useState = function(T) {
    return ce.current.useState(T);
  }, Ue.useSyncExternalStore = function(T, w, ee) {
    return ce.current.useSyncExternalStore(T, w, ee);
  }, Ue.useTransition = function() {
    return ce.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var qd;
function yu() {
  return qd || (qd = 1, bl.exports = Bp()), bl.exports;
}
var ef;
function zp() {
  if (ef) return ns;
  ef = 1;
  var r = yu(), i = /* @__PURE__ */ Symbol.for("react.element"), o = /* @__PURE__ */ Symbol.for("react.fragment"), u = Object.prototype.hasOwnProperty, c = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function m(h, k, x) {
    var v, y = {}, j = null, S = null;
    x !== void 0 && (j = "" + x), k.key !== void 0 && (j = "" + k.key), k.ref !== void 0 && (S = k.ref);
    for (v in k) u.call(k, v) && !f.hasOwnProperty(v) && (y[v] = k[v]);
    if (h && h.defaultProps) for (v in k = h.defaultProps, k) y[v] === void 0 && (y[v] = k[v]);
    return { $$typeof: i, type: h, key: j, ref: S, props: y, _owner: c.current };
  }
  return ns.Fragment = o, ns.jsx = m, ns.jsxs = m, ns;
}
var tf;
function Vp() {
  return tf || (tf = 1, Ml.exports = zp()), Ml.exports;
}
var a = Vp(), _ = yu(), Ma = {}, _l = { exports: {} }, Jt = {}, Al = { exports: {} }, Pl = {};
var nf;
function Kp() {
  return nf || (nf = 1, (function(r) {
    function i(Q, le) {
      var J = Q.length;
      Q.push(le);
      e: for (; 0 < J; ) {
        var T = J - 1 >>> 1, w = Q[T];
        if (0 < c(w, le)) Q[T] = le, Q[J] = w, J = T;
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
        e: for (var T = 0, w = Q.length, ee = w >>> 1; T < ee; ) {
          var ke = 2 * (T + 1) - 1, _e = Q[ke], U = ke + 1, ie = Q[U];
          if (0 > c(_e, J)) U < w && 0 > c(ie, _e) ? (Q[T] = ie, Q[U] = J, T = U) : (Q[T] = _e, Q[ke] = J, T = ke);
          else if (U < w && 0 > c(ie, J)) Q[T] = ie, Q[U] = J, T = U;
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
      var f = performance;
      r.unstable_now = function() {
        return f.now();
      };
    } else {
      var m = Date, h = m.now();
      r.unstable_now = function() {
        return m.now() - h;
      };
    }
    var k = [], x = [], v = 1, y = null, j = 3, S = !1, b = !1, E = !1, N = typeof setTimeout == "function" ? setTimeout : null, A = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function H(Q) {
      for (var le = o(x); le !== null; ) {
        if (le.callback === null) u(x);
        else if (le.startTime <= Q) u(x), le.sortIndex = le.expirationTime, i(k, le);
        else break;
        le = o(x);
      }
    }
    function z(Q) {
      if (E = !1, H(Q), !b) if (o(k) !== null) b = !0, de(B);
      else {
        var le = o(x);
        le !== null && ce(z, le.startTime - Q);
      }
    }
    function B(Q, le) {
      b = !1, E && (E = !1, A(P), P = -1), S = !0;
      var J = j;
      try {
        for (H(le), y = o(k); y !== null && (!(y.expirationTime > le) || Q && !me()); ) {
          var T = y.callback;
          if (typeof T == "function") {
            y.callback = null, j = y.priorityLevel;
            var w = T(y.expirationTime <= le);
            le = r.unstable_now(), typeof w == "function" ? y.callback = w : y === o(k) && u(k), H(le);
          } else u(k);
          y = o(k);
        }
        if (y !== null) var ee = !0;
        else {
          var ke = o(x);
          ke !== null && ce(z, ke.startTime - le), ee = !1;
        }
        return ee;
      } finally {
        y = null, j = J, S = !1;
      }
    }
    var Z = !1, $ = null, P = -1, V = 5, G = -1;
    function me() {
      return !(r.unstable_now() - G < V);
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
    if (typeof D == "function") X = function() {
      D(Te);
    };
    else if (typeof MessageChannel < "u") {
      var re = new MessageChannel(), K = re.port2;
      re.port1.onmessage = Te, X = function() {
        K.postMessage(null);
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
      b || S || (b = !0, de(B));
    }, r.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : V = 0 < Q ? Math.floor(1e3 / Q) : 5;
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
      var J = j;
      j = le;
      try {
        return Q();
      } finally {
        j = J;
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
      var J = j;
      j = Q;
      try {
        return le();
      } finally {
        j = J;
      }
    }, r.unstable_scheduleCallback = function(Q, le, J) {
      var T = r.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? T + J : T) : J = T, Q) {
        case 1:
          var w = -1;
          break;
        case 2:
          w = 250;
          break;
        case 5:
          w = 1073741823;
          break;
        case 4:
          w = 1e4;
          break;
        default:
          w = 5e3;
      }
      return w = J + w, Q = { id: v++, callback: le, priorityLevel: Q, startTime: J, expirationTime: w, sortIndex: -1 }, J > T ? (Q.sortIndex = J, i(x, Q), o(k) === null && Q === o(x) && (E ? (A(P), P = -1) : E = !0, ce(z, J - T))) : (Q.sortIndex = w, i(k, Q), b || S || (b = !0, de(B))), Q;
    }, r.unstable_shouldYield = me, r.unstable_wrapCallback = function(Q) {
      var le = j;
      return function() {
        var J = j;
        j = le;
        try {
          return Q.apply(this, arguments);
        } finally {
          j = J;
        }
      };
    };
  })(Pl)), Pl;
}
var rf;
function Up() {
  return rf || (rf = 1, Al.exports = Kp()), Al.exports;
}
var sf;
function Hp() {
  if (sf) return Jt;
  sf = 1;
  var r = yu(), i = Up();
  function o(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var u = /* @__PURE__ */ new Set(), c = {};
  function f(e, t) {
    m(e, t), m(e + "Capture", t);
  }
  function m(e, t) {
    for (c[e] = t, e = 0; e < t.length; e++) u.add(t[e]);
  }
  var h = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), k = Object.prototype.hasOwnProperty, x = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, v = {}, y = {};
  function j(e) {
    return k.call(y, e) ? !0 : k.call(v, e) ? !1 : x.test(e) ? y[e] = !0 : (v[e] = !0, !1);
  }
  function S(e, t, n, s) {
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
    if (t === null || typeof t > "u" || S(e, t, n, s)) return !0;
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
  function E(e, t, n, s, l, d, p) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = s, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = d, this.removeEmptyString = p;
  }
  var N = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    N[e] = new E(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    N[t] = new E(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    N[e] = new E(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    N[e] = new E(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    N[e] = new E(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    N[e] = new E(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    N[e] = new E(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    N[e] = new E(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    N[e] = new E(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var A = /[\-:]([a-z])/g;
  function D(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      A,
      D
    );
    N[t] = new E(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(A, D);
    N[t] = new E(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(A, D);
    N[t] = new E(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    N[e] = new E(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), N.xlinkHref = new E("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    N[e] = new E(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function H(e, t, n, s) {
    var l = N.hasOwnProperty(t) ? N[t] : null;
    (l !== null ? l.type !== 0 : s || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (b(t, n, l, s) && (n = null), s || l === null ? j(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, s = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
  }
  var z = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, B = /* @__PURE__ */ Symbol.for("react.element"), Z = /* @__PURE__ */ Symbol.for("react.portal"), $ = /* @__PURE__ */ Symbol.for("react.fragment"), P = /* @__PURE__ */ Symbol.for("react.strict_mode"), V = /* @__PURE__ */ Symbol.for("react.profiler"), G = /* @__PURE__ */ Symbol.for("react.provider"), me = /* @__PURE__ */ Symbol.for("react.context"), Te = /* @__PURE__ */ Symbol.for("react.forward_ref"), X = /* @__PURE__ */ Symbol.for("react.suspense"), re = /* @__PURE__ */ Symbol.for("react.suspense_list"), K = /* @__PURE__ */ Symbol.for("react.memo"), de = /* @__PURE__ */ Symbol.for("react.lazy"), ce = /* @__PURE__ */ Symbol.for("react.offscreen"), Q = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var J = Object.assign, T;
  function w(e) {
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
`), p = l.length - 1, g = d.length - 1; 1 <= p && 0 <= g && l[p] !== d[g]; ) g--;
        for (; 1 <= p && 0 <= g; p--, g--) if (l[p] !== d[g]) {
          if (p !== 1 || g !== 1)
            do
              if (p--, g--, 0 > g || l[p] !== d[g]) {
                var C = `
` + l[p].replace(" at new ", " at ");
                return e.displayName && C.includes("<anonymous>") && (C = C.replace("<anonymous>", e.displayName)), C;
              }
            while (1 <= p && 0 <= g);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? w(e) : "";
  }
  function _e(e) {
    switch (e.tag) {
      case 5:
        return w(e.type);
      case 16:
        return w("Lazy");
      case 13:
        return w("Suspense");
      case 19:
        return w("SuspenseList");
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
  function U(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case $:
        return "Fragment";
      case Z:
        return "Portal";
      case V:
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
      case K:
        return t = e.displayName || null, t !== null ? t : U(e.type) || "Memo";
      case de:
        t = e._payload, e = e._init;
        try {
          return U(e(t));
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
        return U(t);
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
    n = be(t.value != null ? t.value : n), e._wrapperState = { initialChecked: s, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function ge(e, t) {
    t = t.checked, t != null && H(e, "checked", t, !1);
  }
  function Se(e, t) {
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
    (t !== "number" || we(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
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
  var Cn = null, nn = null, Bt = null;
  function Tn(e) {
    if (e = zr(e)) {
      if (typeof Cn != "function") throw Error(o(280));
      var t = e.stateNode;
      t && (t = Ks(t), Cn(e.stateNode, e.type, t));
    }
  }
  function hi(e) {
    nn ? Bt ? Bt.push(e) : Bt = [e] : nn = e;
  }
  function gr() {
    if (nn) {
      var e = nn, t = Bt;
      if (Bt = nn = null, Tn(e), t) for (e = 0; e < t.length; e++) Tn(t[e]);
    }
  }
  function ys(e, t) {
    return e(t);
  }
  function xr() {
  }
  var mi = !1;
  function $i(e, t, n) {
    if (mi) return e(t, n);
    mi = !0;
    try {
      return ys(e, t, n);
    } finally {
      mi = !1, (nn !== null || Bt !== null) && (xr(), gr());
    }
  }
  function pi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var s = Ks(n);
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
  if (h) try {
    var it = {};
    Object.defineProperty(it, "passive", { get: function() {
      He = !0;
    } }), window.addEventListener("test", it, it), window.removeEventListener("test", it, it);
  } catch {
    He = !1;
  }
  function lt(e, t, n, s, l, d, p, g, C) {
    var F = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, F);
    } catch (Y) {
      this.onError(Y);
    }
  }
  var kt = !1, Ut = null, fn = !1, Dn = null, jr = { onError: function(e) {
    kt = !0, Ut = e;
  } };
  function wr(e, t, n, s, l, d, p, g, C) {
    kt = !1, Ut = null, lt.apply(jr, arguments);
  }
  function gs(e, t, n, s, l, d, p, g, C) {
    if (wr.apply(this, arguments), kt) {
      if (kt) {
        var F = Ut;
        kt = !1, Ut = null;
      } else throw Error(o(198));
      fn || (fn = !0, Dn = F);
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
  function Ii(e) {
    if (Mn(e) !== e) throw Error(o(188));
  }
  function xs(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Mn(e), t === null) throw Error(o(188));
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
          if (d === n) return Ii(l), e;
          if (d === s) return Ii(l), t;
          d = d.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== s.return) n = l, s = d;
      else {
        for (var p = !1, g = l.child; g; ) {
          if (g === n) {
            p = !0, n = l, s = d;
            break;
          }
          if (g === s) {
            p = !0, s = l, n = d;
            break;
          }
          g = g.sibling;
        }
        if (!p) {
          for (g = d.child; g; ) {
            if (g === n) {
              p = !0, n = d, s = l;
              break;
            }
            if (g === s) {
              p = !0, s = d, n = l;
              break;
            }
            g = g.sibling;
          }
          if (!p) throw Error(o(189));
        }
      }
      if (n.alternate !== s) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function js(e) {
    return e = xs(e), e !== null ? ws(e) : null;
  }
  function ws(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = ws(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var At = i.unstable_scheduleCallback, Ss = i.unstable_cancelCallback, Es = i.unstable_shouldYield, Wa = i.unstable_requestPaint, ft = i.unstable_now, zn = i.unstable_getCurrentPriorityLevel, gn = i.unstable_ImmediatePriority, R = i.unstable_UserBlockingPriority, pe = i.unstable_NormalPriority, Ze = i.unstable_LowPriority, jt = i.unstable_IdlePriority, rt = null, Nt = null;
  function Vn(e) {
    if (Nt && typeof Nt.onCommitFiberRoot == "function") try {
      Nt.onCommitFiberRoot(rt, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var gt = Math.clz32 ? Math.clz32 : im, vi = Math.log, Fi = Math.LN2;
  function im(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (vi(e) / Fi | 0) | 0;
  }
  var Ns = 64, Cs = 4194304;
  function Sr(e) {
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
  function Ts(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var s = 0, l = e.suspendedLanes, d = e.pingedLanes, p = n & 268435455;
    if (p !== 0) {
      var g = p & ~l;
      g !== 0 ? s = Sr(g) : (d &= p, d !== 0 && (s = Sr(d)));
    } else p = n & ~l, p !== 0 ? s = Sr(p) : d !== 0 && (s = Sr(d));
    if (s === 0) return 0;
    if (t !== 0 && t !== s && (t & l) === 0 && (l = s & -s, d = t & -t, l >= d || l === 16 && (d & 4194240) !== 0)) return t;
    if ((s & 4) !== 0 && (s |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= s; 0 < t; ) n = 31 - gt(t), l = 1 << n, s |= e[n], t &= ~l;
    return s;
  }
  function rm(e, t) {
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
  function sm(e, t) {
    for (var n = e.suspendedLanes, s = e.pingedLanes, l = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
      var p = 31 - gt(d), g = 1 << p, C = l[p];
      C === -1 ? ((g & n) === 0 || (g & s) !== 0) && (l[p] = rm(g, t)) : C <= t && (e.expiredLanes |= g), d &= ~g;
    }
  }
  function Qa(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function bu() {
    var e = Ns;
    return Ns <<= 1, (Ns & 4194240) === 0 && (Ns = 64), e;
  }
  function Ya(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Er(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - gt(t), e[t] = n;
  }
  function am(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var s = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - gt(n), d = 1 << l;
      t[l] = 0, s[l] = -1, e[l] = -1, n &= ~d;
    }
  }
  function Ja(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var s = 31 - gt(n), l = 1 << s;
      l & t | e[s] & t && (e[s] |= t), n &= ~l;
    }
  }
  var et = 0;
  function _u(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Au, Xa, Pu, Lu, Ru, Za = !1, Ms = [], Kn = null, Un = null, Hn = null, Nr = /* @__PURE__ */ new Map(), Cr = /* @__PURE__ */ new Map(), Gn = [], om = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Ou(e, t) {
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
        Nr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Cr.delete(t.pointerId);
    }
  }
  function Tr(e, t, n, s, l, d) {
    return e === null || e.nativeEvent !== d ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: s, nativeEvent: d, targetContainers: [l] }, t !== null && (t = zr(t), t !== null && Xa(t)), e) : (e.eventSystemFlags |= s, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function lm(e, t, n, s, l) {
    switch (t) {
      case "focusin":
        return Kn = Tr(Kn, e, t, n, s, l), !0;
      case "dragenter":
        return Un = Tr(Un, e, t, n, s, l), !0;
      case "mouseover":
        return Hn = Tr(Hn, e, t, n, s, l), !0;
      case "pointerover":
        var d = l.pointerId;
        return Nr.set(d, Tr(Nr.get(d) || null, e, t, n, s, l)), !0;
      case "gotpointercapture":
        return d = l.pointerId, Cr.set(d, Tr(Cr.get(d) || null, e, t, n, s, l)), !0;
    }
    return !1;
  }
  function $u(e) {
    var t = ki(e.target);
    if (t !== null) {
      var n = Mn(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Bn(n), t !== null) {
            e.blockedOn = t, Ru(e.priority, function() {
              Pu(n);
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
  function bs(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = eo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var s = new n.constructor(n.type, n);
        vt = s, n.target.dispatchEvent(s), vt = null;
      } else return t = zr(n), t !== null && Xa(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Iu(e, t, n) {
    bs(e) && n.delete(t);
  }
  function um() {
    Za = !1, Kn !== null && bs(Kn) && (Kn = null), Un !== null && bs(Un) && (Un = null), Hn !== null && bs(Hn) && (Hn = null), Nr.forEach(Iu), Cr.forEach(Iu);
  }
  function Mr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Za || (Za = !0, i.unstable_scheduleCallback(i.unstable_NormalPriority, um)));
  }
  function br(e) {
    function t(l) {
      return Mr(l, e);
    }
    if (0 < Ms.length) {
      Mr(Ms[0], e);
      for (var n = 1; n < Ms.length; n++) {
        var s = Ms[n];
        s.blockedOn === e && (s.blockedOn = null);
      }
    }
    for (Kn !== null && Mr(Kn, e), Un !== null && Mr(Un, e), Hn !== null && Mr(Hn, e), Nr.forEach(t), Cr.forEach(t), n = 0; n < Gn.length; n++) s = Gn[n], s.blockedOn === e && (s.blockedOn = null);
    for (; 0 < Gn.length && (n = Gn[0], n.blockedOn === null); ) $u(n), n.blockedOn === null && Gn.shift();
  }
  var Di = z.ReactCurrentBatchConfig, _s = !0;
  function cm(e, t, n, s) {
    var l = et, d = Di.transition;
    Di.transition = null;
    try {
      et = 1, qa(e, t, n, s);
    } finally {
      et = l, Di.transition = d;
    }
  }
  function dm(e, t, n, s) {
    var l = et, d = Di.transition;
    Di.transition = null;
    try {
      et = 4, qa(e, t, n, s);
    } finally {
      et = l, Di.transition = d;
    }
  }
  function qa(e, t, n, s) {
    if (_s) {
      var l = eo(e, t, n, s);
      if (l === null) yo(e, t, s, As, n), Ou(e, s);
      else if (lm(l, e, t, n, s)) s.stopPropagation();
      else if (Ou(e, s), t & 4 && -1 < om.indexOf(e)) {
        for (; l !== null; ) {
          var d = zr(l);
          if (d !== null && Au(d), d = eo(e, t, n, s), d === null && yo(e, t, s, As, n), d === l) break;
          l = d;
        }
        l !== null && s.stopPropagation();
      } else yo(e, t, s, null, n);
    }
  }
  var As = null;
  function eo(e, t, n, s) {
    if (As = null, e = Et(s), e = ki(e), e !== null) if (t = Mn(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Bn(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return As = e, null;
  }
  function Fu(e) {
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
  var Wn = null, to = null, Ps = null;
  function Du() {
    if (Ps) return Ps;
    var e, t = to, n = t.length, s, l = "value" in Wn ? Wn.value : Wn.textContent, d = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var p = n - e;
    for (s = 1; s <= p && t[n - s] === l[d - s]; s++) ;
    return Ps = l.slice(e, 1 < s ? 1 - s : void 0);
  }
  function Ls(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Rs() {
    return !0;
  }
  function Bu() {
    return !1;
  }
  function Xt(e) {
    function t(n, s, l, d, p) {
      this._reactName = n, this._targetInst = l, this.type = s, this.nativeEvent = d, this.target = p, this.currentTarget = null;
      for (var g in e) e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(d) : d[g]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? Rs : Bu, this.isPropagationStopped = Bu, this;
    }
    return J(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Rs);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Rs);
    }, persist: function() {
    }, isPersistent: Rs }), t;
  }
  var Bi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, no = Xt(Bi), _r = J({}, Bi, { view: 0, detail: 0 }), fm = Xt(_r), io, ro, Ar, Os = J({}, _r, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ao, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Ar && (Ar && e.type === "mousemove" ? (io = e.screenX - Ar.screenX, ro = e.screenY - Ar.screenY) : ro = io = 0, Ar = e), io);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : ro;
  } }), zu = Xt(Os), hm = J({}, Os, { dataTransfer: 0 }), mm = Xt(hm), pm = J({}, _r, { relatedTarget: 0 }), so = Xt(pm), vm = J({}, Bi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), km = Xt(vm), ym = J({}, Bi, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), gm = Xt(ym), xm = J({}, Bi, { data: 0 }), Vu = Xt(xm), jm = {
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
  }, wm = {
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
  }, Sm = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Em(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Sm[e]) ? !!t[e] : !1;
  }
  function ao() {
    return Em;
  }
  var Nm = J({}, _r, { key: function(e) {
    if (e.key) {
      var t = jm[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ls(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? wm[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ao, charCode: function(e) {
    return e.type === "keypress" ? Ls(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ls(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Cm = Xt(Nm), Tm = J({}, Os, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ku = Xt(Tm), Mm = J({}, _r, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ao }), bm = Xt(Mm), _m = J({}, Bi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Am = Xt(_m), Pm = J({}, Os, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Lm = Xt(Pm), Rm = [9, 13, 27, 32], oo = h && "CompositionEvent" in window, Pr = null;
  h && "documentMode" in document && (Pr = document.documentMode);
  var Om = h && "TextEvent" in window && !Pr, Uu = h && (!oo || Pr && 8 < Pr && 11 >= Pr), Hu = " ", Gu = !1;
  function Wu(e, t) {
    switch (e) {
      case "keyup":
        return Rm.indexOf(t.keyCode) !== -1;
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
  function Qu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var zi = !1;
  function $m(e, t) {
    switch (e) {
      case "compositionend":
        return Qu(t);
      case "keypress":
        return t.which !== 32 ? null : (Gu = !0, Hu);
      case "textInput":
        return e = t.data, e === Hu && Gu ? null : e;
      default:
        return null;
    }
  }
  function Im(e, t) {
    if (zi) return e === "compositionend" || !oo && Wu(e, t) ? (e = Du(), Ps = to = Wn = null, zi = !1, e) : null;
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
        return Uu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Fm = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Yu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Fm[e.type] : t === "textarea";
  }
  function Ju(e, t, n, s) {
    hi(s), t = Bs(t, "onChange"), 0 < t.length && (n = new no("onChange", "change", null, n, s), e.push({ event: n, listeners: t }));
  }
  var Lr = null, Rr = null;
  function Dm(e) {
    mc(e, 0);
  }
  function $s(e) {
    var t = Gi(e);
    if (oe(t)) return e;
  }
  function Bm(e, t) {
    if (e === "change") return t;
  }
  var Xu = !1;
  if (h) {
    var lo;
    if (h) {
      var uo = "oninput" in document;
      if (!uo) {
        var Zu = document.createElement("div");
        Zu.setAttribute("oninput", "return;"), uo = typeof Zu.oninput == "function";
      }
      lo = uo;
    } else lo = !1;
    Xu = lo && (!document.documentMode || 9 < document.documentMode);
  }
  function qu() {
    Lr && (Lr.detachEvent("onpropertychange", ec), Rr = Lr = null);
  }
  function ec(e) {
    if (e.propertyName === "value" && $s(Rr)) {
      var t = [];
      Ju(t, Rr, e, Et(e)), $i(Dm, t);
    }
  }
  function zm(e, t, n) {
    e === "focusin" ? (qu(), Lr = t, Rr = n, Lr.attachEvent("onpropertychange", ec)) : e === "focusout" && qu();
  }
  function Vm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return $s(Rr);
  }
  function Km(e, t) {
    if (e === "click") return $s(t);
  }
  function Um(e, t) {
    if (e === "input" || e === "change") return $s(t);
  }
  function Hm(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var hn = typeof Object.is == "function" ? Object.is : Hm;
  function Or(e, t) {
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
  function tc(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function nc(e, t) {
    var n = tc(e);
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
      n = tc(n);
    }
  }
  function ic(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ic(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function rc() {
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
  function co(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Gm(e) {
    var t = rc(), n = e.focusedElem, s = e.selectionRange;
    if (t !== n && n && n.ownerDocument && ic(n.ownerDocument.documentElement, n)) {
      if (s !== null && co(n)) {
        if (t = s.start, e = s.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, d = Math.min(s.start, l);
          s = s.end === void 0 ? d : Math.min(s.end, l), !e.extend && d > s && (l = s, s = d, d = l), l = nc(n, d);
          var p = nc(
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
  var Wm = h && "documentMode" in document && 11 >= document.documentMode, Vi = null, fo = null, $r = null, ho = !1;
  function sc(e, t, n) {
    var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ho || Vi == null || Vi !== we(s) || (s = Vi, "selectionStart" in s && co(s) ? s = { start: s.selectionStart, end: s.selectionEnd } : (s = (s.ownerDocument && s.ownerDocument.defaultView || window).getSelection(), s = { anchorNode: s.anchorNode, anchorOffset: s.anchorOffset, focusNode: s.focusNode, focusOffset: s.focusOffset }), $r && Or($r, s) || ($r = s, s = Bs(fo, "onSelect"), 0 < s.length && (t = new no("onSelect", "select", null, t, n), e.push({ event: t, listeners: s }), t.target = Vi)));
  }
  function Is(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ki = { animationend: Is("Animation", "AnimationEnd"), animationiteration: Is("Animation", "AnimationIteration"), animationstart: Is("Animation", "AnimationStart"), transitionend: Is("Transition", "TransitionEnd") }, mo = {}, ac = {};
  h && (ac = document.createElement("div").style, "AnimationEvent" in window || (delete Ki.animationend.animation, delete Ki.animationiteration.animation, delete Ki.animationstart.animation), "TransitionEvent" in window || delete Ki.transitionend.transition);
  function Fs(e) {
    if (mo[e]) return mo[e];
    if (!Ki[e]) return e;
    var t = Ki[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in ac) return mo[e] = t[n];
    return e;
  }
  var oc = Fs("animationend"), lc = Fs("animationiteration"), uc = Fs("animationstart"), cc = Fs("transitionend"), dc = /* @__PURE__ */ new Map(), fc = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Qn(e, t) {
    dc.set(e, t), f(t, [e]);
  }
  for (var po = 0; po < fc.length; po++) {
    var vo = fc[po], Qm = vo.toLowerCase(), Ym = vo[0].toUpperCase() + vo.slice(1);
    Qn(Qm, "on" + Ym);
  }
  Qn(oc, "onAnimationEnd"), Qn(lc, "onAnimationIteration"), Qn(uc, "onAnimationStart"), Qn("dblclick", "onDoubleClick"), Qn("focusin", "onFocus"), Qn("focusout", "onBlur"), Qn(cc, "onTransitionEnd"), m("onMouseEnter", ["mouseout", "mouseover"]), m("onMouseLeave", ["mouseout", "mouseover"]), m("onPointerEnter", ["pointerout", "pointerover"]), m("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ir = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Jm = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ir));
  function hc(e, t, n) {
    var s = e.type || "unknown-event";
    e.currentTarget = n, gs(s, t, void 0, e), e.currentTarget = null;
  }
  function mc(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var s = e[n], l = s.event;
      s = s.listeners;
      e: {
        var d = void 0;
        if (t) for (var p = s.length - 1; 0 <= p; p--) {
          var g = s[p], C = g.instance, F = g.currentTarget;
          if (g = g.listener, C !== d && l.isPropagationStopped()) break e;
          hc(l, g, F), d = C;
        }
        else for (p = 0; p < s.length; p++) {
          if (g = s[p], C = g.instance, F = g.currentTarget, g = g.listener, C !== d && l.isPropagationStopped()) break e;
          hc(l, g, F), d = C;
        }
      }
    }
    if (fn) throw e = Dn, fn = !1, Dn = null, e;
  }
  function ut(e, t) {
    var n = t[Eo];
    n === void 0 && (n = t[Eo] = /* @__PURE__ */ new Set());
    var s = e + "__bubble";
    n.has(s) || (pc(t, e, 2, !1), n.add(s));
  }
  function ko(e, t, n) {
    var s = 0;
    t && (s |= 4), pc(n, e, s, t);
  }
  var Ds = "_reactListening" + Math.random().toString(36).slice(2);
  function Fr(e) {
    if (!e[Ds]) {
      e[Ds] = !0, u.forEach(function(n) {
        n !== "selectionchange" && (Jm.has(n) || ko(n, !1, e), ko(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ds] || (t[Ds] = !0, ko("selectionchange", !1, t));
    }
  }
  function pc(e, t, n, s) {
    switch (Fu(t)) {
      case 1:
        var l = cm;
        break;
      case 4:
        l = dm;
        break;
      default:
        l = qa;
    }
    n = l.bind(null, t, n, e), l = void 0, !He || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), s ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function yo(e, t, n, s, l) {
    var d = s;
    if ((t & 1) === 0 && (t & 2) === 0 && s !== null) e: for (; ; ) {
      if (s === null) return;
      var p = s.tag;
      if (p === 3 || p === 4) {
        var g = s.stateNode.containerInfo;
        if (g === l || g.nodeType === 8 && g.parentNode === l) break;
        if (p === 4) for (p = s.return; p !== null; ) {
          var C = p.tag;
          if ((C === 3 || C === 4) && (C = p.stateNode.containerInfo, C === l || C.nodeType === 8 && C.parentNode === l)) return;
          p = p.return;
        }
        for (; g !== null; ) {
          if (p = ki(g), p === null) return;
          if (C = p.tag, C === 5 || C === 6) {
            s = d = p;
            continue e;
          }
          g = g.parentNode;
        }
      }
      s = s.return;
    }
    $i(function() {
      var F = d, Y = Et(n), q = [];
      e: {
        var W = dc.get(e);
        if (W !== void 0) {
          var ve = no, Ee = e;
          switch (e) {
            case "keypress":
              if (Ls(n) === 0) break e;
            case "keydown":
            case "keyup":
              ve = Cm;
              break;
            case "focusin":
              Ee = "focus", ve = so;
              break;
            case "focusout":
              Ee = "blur", ve = so;
              break;
            case "beforeblur":
            case "afterblur":
              ve = so;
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
              ve = zu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ve = mm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ve = bm;
              break;
            case oc:
            case lc:
            case uc:
              ve = km;
              break;
            case cc:
              ve = Am;
              break;
            case "scroll":
              ve = fm;
              break;
            case "wheel":
              ve = Lm;
              break;
            case "copy":
            case "cut":
            case "paste":
              ve = gm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ve = Ku;
          }
          var Ce = (t & 4) !== 0, yt = !Ce && e === "scroll", L = Ce ? W !== null ? W + "Capture" : null : W;
          Ce = [];
          for (var M = F, O; M !== null; ) {
            O = M;
            var te = O.stateNode;
            if (O.tag === 5 && te !== null && (O = te, L !== null && (te = pi(M, L), te != null && Ce.push(Dr(M, te, O)))), yt) break;
            M = M.return;
          }
          0 < Ce.length && (W = new ve(W, Ee, null, n, Y), q.push({ event: W, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (W = e === "mouseover" || e === "pointerover", ve = e === "mouseout" || e === "pointerout", W && n !== vt && (Ee = n.relatedTarget || n.fromElement) && (ki(Ee) || Ee[bn])) break e;
          if ((ve || W) && (W = Y.window === Y ? Y : (W = Y.ownerDocument) ? W.defaultView || W.parentWindow : window, ve ? (Ee = n.relatedTarget || n.toElement, ve = F, Ee = Ee ? ki(Ee) : null, Ee !== null && (yt = Mn(Ee), Ee !== yt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (ve = null, Ee = F), ve !== Ee)) {
            if (Ce = zu, te = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = Ku, te = "onPointerLeave", L = "onPointerEnter", M = "pointer"), yt = ve == null ? W : Gi(ve), O = Ee == null ? W : Gi(Ee), W = new Ce(te, M + "leave", ve, n, Y), W.target = yt, W.relatedTarget = O, te = null, ki(Y) === F && (Ce = new Ce(L, M + "enter", Ee, n, Y), Ce.target = O, Ce.relatedTarget = yt, te = Ce), yt = te, ve && Ee) t: {
              for (Ce = ve, L = Ee, M = 0, O = Ce; O; O = Ui(O)) M++;
              for (O = 0, te = L; te; te = Ui(te)) O++;
              for (; 0 < M - O; ) Ce = Ui(Ce), M--;
              for (; 0 < O - M; ) L = Ui(L), O--;
              for (; M--; ) {
                if (Ce === L || L !== null && Ce === L.alternate) break t;
                Ce = Ui(Ce), L = Ui(L);
              }
              Ce = null;
            }
            else Ce = null;
            ve !== null && vc(q, W, ve, Ce, !1), Ee !== null && yt !== null && vc(q, yt, Ee, Ce, !0);
          }
        }
        e: {
          if (W = F ? Gi(F) : window, ve = W.nodeName && W.nodeName.toLowerCase(), ve === "select" || ve === "input" && W.type === "file") var Me = Bm;
          else if (Yu(W)) if (Xu) Me = Um;
          else {
            Me = Vm;
            var Le = zm;
          }
          else (ve = W.nodeName) && ve.toLowerCase() === "input" && (W.type === "checkbox" || W.type === "radio") && (Me = Km);
          if (Me && (Me = Me(e, F))) {
            Ju(q, Me, n, Y);
            break e;
          }
          Le && Le(e, W, F), e === "focusout" && (Le = W._wrapperState) && Le.controlled && W.type === "number" && Pe(W, "number", W.value);
        }
        switch (Le = F ? Gi(F) : window, e) {
          case "focusin":
            (Yu(Le) || Le.contentEditable === "true") && (Vi = Le, fo = F, $r = null);
            break;
          case "focusout":
            $r = fo = Vi = null;
            break;
          case "mousedown":
            ho = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ho = !1, sc(q, n, Y);
            break;
          case "selectionchange":
            if (Wm) break;
          case "keydown":
          case "keyup":
            sc(q, n, Y);
        }
        var Re;
        if (oo) e: {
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
        else zi ? Wu(e, n) && (Ie = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Ie = "onCompositionStart");
        Ie && (Uu && n.locale !== "ko" && (zi || Ie !== "onCompositionStart" ? Ie === "onCompositionEnd" && zi && (Re = Du()) : (Wn = Y, to = "value" in Wn ? Wn.value : Wn.textContent, zi = !0)), Le = Bs(F, Ie), 0 < Le.length && (Ie = new Vu(Ie, e, null, n, Y), q.push({ event: Ie, listeners: Le }), Re ? Ie.data = Re : (Re = Qu(n), Re !== null && (Ie.data = Re)))), (Re = Om ? $m(e, n) : Im(e, n)) && (F = Bs(F, "onBeforeInput"), 0 < F.length && (Y = new Vu("onBeforeInput", "beforeinput", null, n, Y), q.push({ event: Y, listeners: F }), Y.data = Re));
      }
      mc(q, t);
    });
  }
  function Dr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Bs(e, t) {
    for (var n = t + "Capture", s = []; e !== null; ) {
      var l = e, d = l.stateNode;
      l.tag === 5 && d !== null && (l = d, d = pi(e, n), d != null && s.unshift(Dr(e, d, l)), d = pi(e, t), d != null && s.push(Dr(e, d, l))), e = e.return;
    }
    return s;
  }
  function Ui(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function vc(e, t, n, s, l) {
    for (var d = t._reactName, p = []; n !== null && n !== s; ) {
      var g = n, C = g.alternate, F = g.stateNode;
      if (C !== null && C === s) break;
      g.tag === 5 && F !== null && (g = F, l ? (C = pi(n, d), C != null && p.unshift(Dr(n, C, g))) : l || (C = pi(n, d), C != null && p.push(Dr(n, C, g)))), n = n.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var Xm = /\r\n?/g, Zm = /\u0000|\uFFFD/g;
  function kc(e) {
    return (typeof e == "string" ? e : "" + e).replace(Xm, `
`).replace(Zm, "");
  }
  function zs(e, t, n) {
    if (t = kc(t), kc(e) !== t && n) throw Error(o(425));
  }
  function Vs() {
  }
  var go = null, xo = null;
  function jo(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var wo = typeof setTimeout == "function" ? setTimeout : void 0, qm = typeof clearTimeout == "function" ? clearTimeout : void 0, yc = typeof Promise == "function" ? Promise : void 0, ep = typeof queueMicrotask == "function" ? queueMicrotask : typeof yc < "u" ? function(e) {
    return yc.resolve(null).then(e).catch(tp);
  } : wo;
  function tp(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function So(e, t) {
    var n = t, s = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (s === 0) {
          e.removeChild(l), br(t);
          return;
        }
        s--;
      } else n !== "$" && n !== "$?" && n !== "$!" || s++;
      n = l;
    } while (n);
    br(t);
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
  function gc(e) {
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
  var Hi = Math.random().toString(36).slice(2), xn = "__reactFiber$" + Hi, Br = "__reactProps$" + Hi, bn = "__reactContainer$" + Hi, Eo = "__reactEvents$" + Hi, np = "__reactListeners$" + Hi, ip = "__reactHandles$" + Hi;
  function ki(e) {
    var t = e[xn];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[bn] || n[xn]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = gc(e); e !== null; ) {
          if (n = e[xn]) return n;
          e = gc(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function zr(e) {
    return e = e[xn] || e[bn], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Gi(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ks(e) {
    return e[Br] || null;
  }
  var No = [], Wi = -1;
  function Jn(e) {
    return { current: e };
  }
  function ct(e) {
    0 > Wi || (e.current = No[Wi], No[Wi] = null, Wi--);
  }
  function ot(e, t) {
    Wi++, No[Wi] = e.current, e.current = t;
  }
  var Xn = {}, $t = Jn(Xn), Ht = Jn(!1), yi = Xn;
  function Qi(e, t) {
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
  function Us() {
    ct(Ht), ct($t);
  }
  function xc(e, t, n) {
    if ($t.current !== Xn) throw Error(o(168));
    ot($t, t), ot(Ht, n);
  }
  function jc(e, t, n) {
    var s = e.stateNode;
    if (t = t.childContextTypes, typeof s.getChildContext != "function") return n;
    s = s.getChildContext();
    for (var l in s) if (!(l in t)) throw Error(o(108, ie(e) || "Unknown", l));
    return J({}, n, s);
  }
  function Hs(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Xn, yi = $t.current, ot($t, e), ot(Ht, Ht.current), !0;
  }
  function wc(e, t, n) {
    var s = e.stateNode;
    if (!s) throw Error(o(169));
    n ? (e = jc(e, t, yi), s.__reactInternalMemoizedMergedChildContext = e, ct(Ht), ct($t), ot($t, e)) : ct(Ht), ot(Ht, n);
  }
  var _n = null, Gs = !1, Co = !1;
  function Sc(e) {
    _n === null ? _n = [e] : _n.push(e);
  }
  function rp(e) {
    Gs = !0, Sc(e);
  }
  function Zn() {
    if (!Co && _n !== null) {
      Co = !0;
      var e = 0, t = et;
      try {
        var n = _n;
        for (et = 1; e < n.length; e++) {
          var s = n[e];
          do
            s = s(!0);
          while (s !== null);
        }
        _n = null, Gs = !1;
      } catch (l) {
        throw _n !== null && (_n = _n.slice(e + 1)), At(gn, Zn), l;
      } finally {
        et = t, Co = !1;
      }
    }
    return null;
  }
  var Yi = [], Ji = 0, Ws = null, Qs = 0, rn = [], sn = 0, gi = null, An = 1, Pn = "";
  function xi(e, t) {
    Yi[Ji++] = Qs, Yi[Ji++] = Ws, Ws = e, Qs = t;
  }
  function Ec(e, t, n) {
    rn[sn++] = An, rn[sn++] = Pn, rn[sn++] = gi, gi = e;
    var s = An;
    e = Pn;
    var l = 32 - gt(s) - 1;
    s &= ~(1 << l), n += 1;
    var d = 32 - gt(t) + l;
    if (30 < d) {
      var p = l - l % 5;
      d = (s & (1 << p) - 1).toString(32), s >>= p, l -= p, An = 1 << 32 - gt(t) + l | n << l | s, Pn = d + e;
    } else An = 1 << d | n << l | s, Pn = e;
  }
  function To(e) {
    e.return !== null && (xi(e, 1), Ec(e, 1, 0));
  }
  function Mo(e) {
    for (; e === Ws; ) Ws = Yi[--Ji], Yi[Ji] = null, Qs = Yi[--Ji], Yi[Ji] = null;
    for (; e === gi; ) gi = rn[--sn], rn[sn] = null, Pn = rn[--sn], rn[sn] = null, An = rn[--sn], rn[sn] = null;
  }
  var Zt = null, qt = null, dt = !1, mn = null;
  function Nc(e, t) {
    var n = un(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Cc(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = Yn(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, Zt = e, qt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = gi !== null ? { id: An, overflow: Pn } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = un(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Zt = e, qt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function bo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function _o(e) {
    if (dt) {
      var t = qt;
      if (t) {
        var n = t;
        if (!Cc(e, t)) {
          if (bo(e)) throw Error(o(418));
          t = Yn(n.nextSibling);
          var s = Zt;
          t && Cc(e, t) ? Nc(s, n) : (e.flags = e.flags & -4097 | 2, dt = !1, Zt = e);
        }
      } else {
        if (bo(e)) throw Error(o(418));
        e.flags = e.flags & -4097 | 2, dt = !1, Zt = e;
      }
    }
  }
  function Tc(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    Zt = e;
  }
  function Ys(e) {
    if (e !== Zt) return !1;
    if (!dt) return Tc(e), dt = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !jo(e.type, e.memoizedProps)), t && (t = qt)) {
      if (bo(e)) throw Mc(), Error(o(418));
      for (; t; ) Nc(e, t), t = Yn(t.nextSibling);
    }
    if (Tc(e), e.tag === 13) {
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
  function Mc() {
    for (var e = qt; e; ) e = Yn(e.nextSibling);
  }
  function Xi() {
    qt = Zt = null, dt = !1;
  }
  function Ao(e) {
    mn === null ? mn = [e] : mn.push(e);
  }
  var sp = z.ReactCurrentBatchConfig;
  function Vr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(o(309));
          var s = n.stateNode;
        }
        if (!s) throw Error(o(147, e));
        var l = s, d = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === d ? t.ref : (t = function(p) {
          var g = l.refs;
          p === null ? delete g[d] : g[d] = p;
        }, t._stringRef = d, t);
      }
      if (typeof e != "string") throw Error(o(284));
      if (!n._owner) throw Error(o(290, e));
    }
    return e;
  }
  function Js(e, t) {
    throw e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function bc(e) {
    var t = e._init;
    return t(e._payload);
  }
  function _c(e) {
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
      return L = ai(L, M), L.index = 0, L.sibling = null, L;
    }
    function d(L, M, O) {
      return L.index = O, e ? (O = L.alternate, O !== null ? (O = O.index, O < M ? (L.flags |= 2, M) : O) : (L.flags |= 2, M)) : (L.flags |= 1048576, M);
    }
    function p(L) {
      return e && L.alternate === null && (L.flags |= 2), L;
    }
    function g(L, M, O, te) {
      return M === null || M.tag !== 6 ? (M = wl(O, L.mode, te), M.return = L, M) : (M = l(M, O), M.return = L, M);
    }
    function C(L, M, O, te) {
      var Me = O.type;
      return Me === $ ? Y(L, M, O.props.children, te, O.key) : M !== null && (M.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && bc(Me) === M.type) ? (te = l(M, O.props), te.ref = Vr(L, M, O), te.return = L, te) : (te = xa(O.type, O.key, O.props, null, L.mode, te), te.ref = Vr(L, M, O), te.return = L, te);
    }
    function F(L, M, O, te) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== O.containerInfo || M.stateNode.implementation !== O.implementation ? (M = Sl(O, L.mode, te), M.return = L, M) : (M = l(M, O.children || []), M.return = L, M);
    }
    function Y(L, M, O, te, Me) {
      return M === null || M.tag !== 7 ? (M = Mi(O, L.mode, te, Me), M.return = L, M) : (M = l(M, O), M.return = L, M);
    }
    function q(L, M, O) {
      if (typeof M == "string" && M !== "" || typeof M == "number") return M = wl("" + M, L.mode, O), M.return = L, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case B:
            return O = xa(M.type, M.key, M.props, null, L.mode, O), O.ref = Vr(L, null, M), O.return = L, O;
          case Z:
            return M = Sl(M, L.mode, O), M.return = L, M;
          case de:
            var te = M._init;
            return q(L, te(M._payload), O);
        }
        if (Be(M) || le(M)) return M = Mi(M, L.mode, O, null), M.return = L, M;
        Js(L, M);
      }
      return null;
    }
    function W(L, M, O, te) {
      var Me = M !== null ? M.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number") return Me !== null ? null : g(L, M, "" + O, te);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case B:
            return O.key === Me ? C(L, M, O, te) : null;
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
        Js(L, O);
      }
      return null;
    }
    function ve(L, M, O, te, Me) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return L = L.get(O) || null, g(M, L, "" + te, Me);
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case B:
            return L = L.get(te.key === null ? O : te.key) || null, C(M, L, te, Me);
          case Z:
            return L = L.get(te.key === null ? O : te.key) || null, F(M, L, te, Me);
          case de:
            var Le = te._init;
            return ve(L, M, O, Le(te._payload), Me);
        }
        if (Be(te) || le(te)) return L = L.get(O) || null, Y(M, L, te, Me, null);
        Js(M, te);
      }
      return null;
    }
    function Ee(L, M, O, te) {
      for (var Me = null, Le = null, Re = M, Ie = M = 0, Mt = null; Re !== null && Ie < O.length; Ie++) {
        Re.index > Ie ? (Mt = Re, Re = null) : Mt = Re.sibling;
        var Xe = W(L, Re, O[Ie], te);
        if (Xe === null) {
          Re === null && (Re = Mt);
          break;
        }
        e && Re && Xe.alternate === null && t(L, Re), M = d(Xe, M, Ie), Le === null ? Me = Xe : Le.sibling = Xe, Le = Xe, Re = Mt;
      }
      if (Ie === O.length) return n(L, Re), dt && xi(L, Ie), Me;
      if (Re === null) {
        for (; Ie < O.length; Ie++) Re = q(L, O[Ie], te), Re !== null && (M = d(Re, M, Ie), Le === null ? Me = Re : Le.sibling = Re, Le = Re);
        return dt && xi(L, Ie), Me;
      }
      for (Re = s(L, Re); Ie < O.length; Ie++) Mt = ve(Re, L, Ie, O[Ie], te), Mt !== null && (e && Mt.alternate !== null && Re.delete(Mt.key === null ? Ie : Mt.key), M = d(Mt, M, Ie), Le === null ? Me = Mt : Le.sibling = Mt, Le = Mt);
      return e && Re.forEach(function(oi) {
        return t(L, oi);
      }), dt && xi(L, Ie), Me;
    }
    function Ce(L, M, O, te) {
      var Me = le(O);
      if (typeof Me != "function") throw Error(o(150));
      if (O = Me.call(O), O == null) throw Error(o(151));
      for (var Le = Me = null, Re = M, Ie = M = 0, Mt = null, Xe = O.next(); Re !== null && !Xe.done; Ie++, Xe = O.next()) {
        Re.index > Ie ? (Mt = Re, Re = null) : Mt = Re.sibling;
        var oi = W(L, Re, Xe.value, te);
        if (oi === null) {
          Re === null && (Re = Mt);
          break;
        }
        e && Re && oi.alternate === null && t(L, Re), M = d(oi, M, Ie), Le === null ? Me = oi : Le.sibling = oi, Le = oi, Re = Mt;
      }
      if (Xe.done) return n(
        L,
        Re
      ), dt && xi(L, Ie), Me;
      if (Re === null) {
        for (; !Xe.done; Ie++, Xe = O.next()) Xe = q(L, Xe.value, te), Xe !== null && (M = d(Xe, M, Ie), Le === null ? Me = Xe : Le.sibling = Xe, Le = Xe);
        return dt && xi(L, Ie), Me;
      }
      for (Re = s(L, Re); !Xe.done; Ie++, Xe = O.next()) Xe = ve(Re, L, Ie, Xe.value, te), Xe !== null && (e && Xe.alternate !== null && Re.delete(Xe.key === null ? Ie : Xe.key), M = d(Xe, M, Ie), Le === null ? Me = Xe : Le.sibling = Xe, Le = Xe);
      return e && Re.forEach(function(Fp) {
        return t(L, Fp);
      }), dt && xi(L, Ie), Me;
    }
    function yt(L, M, O, te) {
      if (typeof O == "object" && O !== null && O.type === $ && O.key === null && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case B:
            e: {
              for (var Me = O.key, Le = M; Le !== null; ) {
                if (Le.key === Me) {
                  if (Me = O.type, Me === $) {
                    if (Le.tag === 7) {
                      n(L, Le.sibling), M = l(Le, O.props.children), M.return = L, L = M;
                      break e;
                    }
                  } else if (Le.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === de && bc(Me) === Le.type) {
                    n(L, Le.sibling), M = l(Le, O.props), M.ref = Vr(L, Le, O), M.return = L, L = M;
                    break e;
                  }
                  n(L, Le);
                  break;
                } else t(L, Le);
                Le = Le.sibling;
              }
              O.type === $ ? (M = Mi(O.props.children, L.mode, te, O.key), M.return = L, L = M) : (te = xa(O.type, O.key, O.props, null, L.mode, te), te.ref = Vr(L, M, O), te.return = L, L = te);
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
              M = Sl(O, L.mode, te), M.return = L, L = M;
            }
            return p(L);
          case de:
            return Le = O._init, yt(L, M, Le(O._payload), te);
        }
        if (Be(O)) return Ee(L, M, O, te);
        if (le(O)) return Ce(L, M, O, te);
        Js(L, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" ? (O = "" + O, M !== null && M.tag === 6 ? (n(L, M.sibling), M = l(M, O), M.return = L, L = M) : (n(L, M), M = wl(O, L.mode, te), M.return = L, L = M), p(L)) : n(L, M);
    }
    return yt;
  }
  var Zi = _c(!0), Ac = _c(!1), Xs = Jn(null), Zs = null, qi = null, Po = null;
  function Lo() {
    Po = qi = Zs = null;
  }
  function Ro(e) {
    var t = Xs.current;
    ct(Xs), e._currentValue = t;
  }
  function Oo(e, t, n) {
    for (; e !== null; ) {
      var s = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, s !== null && (s.childLanes |= t)) : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function er(e, t) {
    Zs = e, Po = qi = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Wt = !0), e.firstContext = null);
  }
  function an(e) {
    var t = e._currentValue;
    if (Po !== e) if (e = { context: e, memoizedValue: t, next: null }, qi === null) {
      if (Zs === null) throw Error(o(308));
      qi = e, Zs.dependencies = { lanes: 0, firstContext: e };
    } else qi = qi.next = e;
    return t;
  }
  var ji = null;
  function $o(e) {
    ji === null ? ji = [e] : ji.push(e);
  }
  function Pc(e, t, n, s) {
    var l = t.interleaved;
    return l === null ? (n.next = n, $o(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Ln(e, s);
  }
  function Ln(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var qn = !1;
  function Io(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Lc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Rn(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ei(e, t, n) {
    var s = e.updateQueue;
    if (s === null) return null;
    if (s = s.shared, (Qe & 2) !== 0) {
      var l = s.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), s.pending = t, Ln(e, n);
    }
    return l = s.interleaved, l === null ? (t.next = t, $o(s)) : (t.next = l.next, l.next = t), s.interleaved = t, Ln(e, n);
  }
  function qs(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ja(e, n);
    }
  }
  function Rc(e, t) {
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
  function ea(e, t, n, s) {
    var l = e.updateQueue;
    qn = !1;
    var d = l.firstBaseUpdate, p = l.lastBaseUpdate, g = l.shared.pending;
    if (g !== null) {
      l.shared.pending = null;
      var C = g, F = C.next;
      C.next = null, p === null ? d = F : p.next = F, p = C;
      var Y = e.alternate;
      Y !== null && (Y = Y.updateQueue, g = Y.lastBaseUpdate, g !== p && (g === null ? Y.firstBaseUpdate = F : g.next = F, Y.lastBaseUpdate = C));
    }
    if (d !== null) {
      var q = l.baseState;
      p = 0, Y = F = C = null, g = d;
      do {
        var W = g.lane, ve = g.eventTime;
        if ((s & W) === W) {
          Y !== null && (Y = Y.next = {
            eventTime: ve,
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          });
          e: {
            var Ee = e, Ce = g;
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
                qn = !0;
            }
          }
          g.callback !== null && g.lane !== 0 && (e.flags |= 64, W = l.effects, W === null ? l.effects = [g] : W.push(g));
        } else ve = { eventTime: ve, lane: W, tag: g.tag, payload: g.payload, callback: g.callback, next: null }, Y === null ? (F = Y = ve, C = q) : Y = Y.next = ve, p |= W;
        if (g = g.next, g === null) {
          if (g = l.shared.pending, g === null) break;
          W = g, g = W.next, W.next = null, l.lastBaseUpdate = W, l.shared.pending = null;
        }
      } while (!0);
      if (Y === null && (C = q), l.baseState = C, l.firstBaseUpdate = F, l.lastBaseUpdate = Y, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          p |= l.lane, l = l.next;
        while (l !== t);
      } else d === null && (l.shared.lanes = 0);
      Ei |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function Oc(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var s = e[t], l = s.callback;
      if (l !== null) {
        if (s.callback = null, s = n, typeof l != "function") throw Error(o(191, l));
        l.call(s);
      }
    }
  }
  var Kr = {}, jn = Jn(Kr), Ur = Jn(Kr), Hr = Jn(Kr);
  function wi(e) {
    if (e === Kr) throw Error(o(174));
    return e;
  }
  function Fo(e, t) {
    switch (ot(Hr, t), ot(Ur, e), ot(jn, Kr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ve(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ve(t, e);
    }
    ct(jn), ot(jn, t);
  }
  function tr() {
    ct(jn), ct(Ur), ct(Hr);
  }
  function $c(e) {
    wi(Hr.current);
    var t = wi(jn.current), n = Ve(t, e.type);
    t !== n && (ot(Ur, e), ot(jn, n));
  }
  function Do(e) {
    Ur.current === e && (ct(jn), ct(Ur));
  }
  var ht = Jn(0);
  function ta(e) {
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
  var Bo = [];
  function zo() {
    for (var e = 0; e < Bo.length; e++) Bo[e]._workInProgressVersionPrimary = null;
    Bo.length = 0;
  }
  var na = z.ReactCurrentDispatcher, Vo = z.ReactCurrentBatchConfig, Si = 0, mt = null, wt = null, Ct = null, ia = !1, Gr = !1, Wr = 0, ap = 0;
  function It() {
    throw Error(o(321));
  }
  function Ko(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!hn(e[n], t[n])) return !1;
    return !0;
  }
  function Uo(e, t, n, s, l, d) {
    if (Si = d, mt = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, na.current = e === null || e.memoizedState === null ? cp : dp, e = n(s, l), Gr) {
      d = 0;
      do {
        if (Gr = !1, Wr = 0, 25 <= d) throw Error(o(301));
        d += 1, Ct = wt = null, t.updateQueue = null, na.current = fp, e = n(s, l);
      } while (Gr);
    }
    if (na.current = aa, t = wt !== null && wt.next !== null, Si = 0, Ct = wt = mt = null, ia = !1, t) throw Error(o(300));
    return e;
  }
  function Ho() {
    var e = Wr !== 0;
    return Wr = 0, e;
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
  function Qr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Go(e) {
    var t = on(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var s = wt, l = s.baseQueue, d = n.pending;
    if (d !== null) {
      if (l !== null) {
        var p = l.next;
        l.next = d.next, d.next = p;
      }
      s.baseQueue = l = d, n.pending = null;
    }
    if (l !== null) {
      d = l.next, s = s.baseState;
      var g = p = null, C = null, F = d;
      do {
        var Y = F.lane;
        if ((Si & Y) === Y) C !== null && (C = C.next = { lane: 0, action: F.action, hasEagerState: F.hasEagerState, eagerState: F.eagerState, next: null }), s = F.hasEagerState ? F.eagerState : e(s, F.action);
        else {
          var q = {
            lane: Y,
            action: F.action,
            hasEagerState: F.hasEagerState,
            eagerState: F.eagerState,
            next: null
          };
          C === null ? (g = C = q, p = s) : C = C.next = q, mt.lanes |= Y, Ei |= Y;
        }
        F = F.next;
      } while (F !== null && F !== d);
      C === null ? p = s : C.next = g, hn(s, t.memoizedState) || (Wt = !0), t.memoizedState = s, t.baseState = p, t.baseQueue = C, n.lastRenderedState = s;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        d = l.lane, mt.lanes |= d, Ei |= d, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Wo(e) {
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
      hn(d, t.memoizedState) || (Wt = !0), t.memoizedState = d, t.baseQueue === null && (t.baseState = d), n.lastRenderedState = d;
    }
    return [d, s];
  }
  function Ic() {
  }
  function Fc(e, t) {
    var n = mt, s = on(), l = t(), d = !hn(s.memoizedState, l);
    if (d && (s.memoizedState = l, Wt = !0), s = s.queue, Qo(zc.bind(null, n, s, e), [e]), s.getSnapshot !== t || d || Ct !== null && Ct.memoizedState.tag & 1) {
      if (n.flags |= 2048, Yr(9, Bc.bind(null, n, s, l, t), void 0, null), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || Dc(n, t, l);
    }
    return l;
  }
  function Dc(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Bc(e, t, n, s) {
    t.value = n, t.getSnapshot = s, Vc(t) && Kc(e);
  }
  function zc(e, t, n) {
    return n(function() {
      Vc(t) && Kc(e);
    });
  }
  function Vc(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !hn(e, n);
    } catch {
      return !0;
    }
  }
  function Kc(e) {
    var t = Ln(e, 1);
    t !== null && yn(t, e, 1, -1);
  }
  function Uc(e) {
    var t = wn();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Qr, lastRenderedState: e }, t.queue = e, e = e.dispatch = up.bind(null, mt, e), [t.memoizedState, e];
  }
  function Yr(e, t, n, s) {
    return e = { tag: e, create: t, destroy: n, deps: s, next: null }, t = mt.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, mt.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (s = n.next, n.next = e, e.next = s, t.lastEffect = e)), e;
  }
  function Hc() {
    return on().memoizedState;
  }
  function ra(e, t, n, s) {
    var l = wn();
    mt.flags |= e, l.memoizedState = Yr(1 | t, n, void 0, s === void 0 ? null : s);
  }
  function sa(e, t, n, s) {
    var l = on();
    s = s === void 0 ? null : s;
    var d = void 0;
    if (wt !== null) {
      var p = wt.memoizedState;
      if (d = p.destroy, s !== null && Ko(s, p.deps)) {
        l.memoizedState = Yr(t, n, d, s);
        return;
      }
    }
    mt.flags |= e, l.memoizedState = Yr(1 | t, n, d, s);
  }
  function Gc(e, t) {
    return ra(8390656, 8, e, t);
  }
  function Qo(e, t) {
    return sa(2048, 8, e, t);
  }
  function Wc(e, t) {
    return sa(4, 2, e, t);
  }
  function Qc(e, t) {
    return sa(4, 4, e, t);
  }
  function Yc(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function Jc(e, t, n) {
    return n = n != null ? n.concat([e]) : null, sa(4, 4, Yc.bind(null, t, e), n);
  }
  function Yo() {
  }
  function Xc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Ko(t, s[1]) ? s[0] : (n.memoizedState = [e, t], e);
  }
  function Zc(e, t) {
    var n = on();
    t = t === void 0 ? null : t;
    var s = n.memoizedState;
    return s !== null && t !== null && Ko(t, s[1]) ? s[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function qc(e, t, n) {
    return (Si & 21) === 0 ? (e.baseState && (e.baseState = !1, Wt = !0), e.memoizedState = n) : (hn(n, t) || (n = bu(), mt.lanes |= n, Ei |= n, e.baseState = !0), t);
  }
  function op(e, t) {
    var n = et;
    et = n !== 0 && 4 > n ? n : 4, e(!0);
    var s = Vo.transition;
    Vo.transition = {};
    try {
      e(!1), t();
    } finally {
      et = n, Vo.transition = s;
    }
  }
  function ed() {
    return on().memoizedState;
  }
  function lp(e, t, n) {
    var s = ri(e);
    if (n = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null }, td(e)) nd(t, n);
    else if (n = Pc(e, t, n, s), n !== null) {
      var l = Vt();
      yn(n, e, s, l), id(n, t, s);
    }
  }
  function up(e, t, n) {
    var s = ri(e), l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (td(e)) nd(t, l);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = t.lastRenderedReducer, d !== null)) try {
        var p = t.lastRenderedState, g = d(p, n);
        if (l.hasEagerState = !0, l.eagerState = g, hn(g, p)) {
          var C = t.interleaved;
          C === null ? (l.next = l, $o(t)) : (l.next = C.next, C.next = l), t.interleaved = l;
          return;
        }
      } catch {
      }
      n = Pc(e, t, l, s), n !== null && (l = Vt(), yn(n, e, s, l), id(n, t, s));
    }
  }
  function td(e) {
    var t = e.alternate;
    return e === mt || t !== null && t === mt;
  }
  function nd(e, t) {
    Gr = ia = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function id(e, t, n) {
    if ((n & 4194240) !== 0) {
      var s = t.lanes;
      s &= e.pendingLanes, n |= s, t.lanes = n, Ja(e, n);
    }
  }
  var aa = { readContext: an, useCallback: It, useContext: It, useEffect: It, useImperativeHandle: It, useInsertionEffect: It, useLayoutEffect: It, useMemo: It, useReducer: It, useRef: It, useState: It, useDebugValue: It, useDeferredValue: It, useTransition: It, useMutableSource: It, useSyncExternalStore: It, useId: It, unstable_isNewReconciler: !1 }, cp = { readContext: an, useCallback: function(e, t) {
    return wn().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: an, useEffect: Gc, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, ra(
      4194308,
      4,
      Yc.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return ra(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return ra(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wn();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var s = wn();
    return t = n !== void 0 ? n(t) : t, s.memoizedState = s.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, s.queue = e, e = e.dispatch = lp.bind(null, mt, e), [s.memoizedState, e];
  }, useRef: function(e) {
    var t = wn();
    return e = { current: e }, t.memoizedState = e;
  }, useState: Uc, useDebugValue: Yo, useDeferredValue: function(e) {
    return wn().memoizedState = e;
  }, useTransition: function() {
    var e = Uc(!1), t = e[0];
    return e = op.bind(null, e[1]), wn().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var s = mt, l = wn();
    if (dt) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else {
      if (n = t(), Tt === null) throw Error(o(349));
      (Si & 30) !== 0 || Dc(s, t, n);
    }
    l.memoizedState = n;
    var d = { value: n, getSnapshot: t };
    return l.queue = d, Gc(zc.bind(
      null,
      s,
      d,
      e
    ), [e]), s.flags |= 2048, Yr(9, Bc.bind(null, s, d, n, t), void 0, null), n;
  }, useId: function() {
    var e = wn(), t = Tt.identifierPrefix;
    if (dt) {
      var n = Pn, s = An;
      n = (s & ~(1 << 32 - gt(s) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Wr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = ap++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, dp = {
    readContext: an,
    useCallback: Xc,
    useContext: an,
    useEffect: Qo,
    useImperativeHandle: Jc,
    useInsertionEffect: Wc,
    useLayoutEffect: Qc,
    useMemo: Zc,
    useReducer: Go,
    useRef: Hc,
    useState: function() {
      return Go(Qr);
    },
    useDebugValue: Yo,
    useDeferredValue: function(e) {
      var t = on();
      return qc(t, wt.memoizedState, e);
    },
    useTransition: function() {
      var e = Go(Qr)[0], t = on().memoizedState;
      return [e, t];
    },
    useMutableSource: Ic,
    useSyncExternalStore: Fc,
    useId: ed,
    unstable_isNewReconciler: !1
  }, fp = { readContext: an, useCallback: Xc, useContext: an, useEffect: Qo, useImperativeHandle: Jc, useInsertionEffect: Wc, useLayoutEffect: Qc, useMemo: Zc, useReducer: Wo, useRef: Hc, useState: function() {
    return Wo(Qr);
  }, useDebugValue: Yo, useDeferredValue: function(e) {
    var t = on();
    return wt === null ? t.memoizedState = e : qc(t, wt.memoizedState, e);
  }, useTransition: function() {
    var e = Wo(Qr)[0], t = on().memoizedState;
    return [e, t];
  }, useMutableSource: Ic, useSyncExternalStore: Fc, useId: ed, unstable_isNewReconciler: !1 };
  function pn(e, t) {
    if (e && e.defaultProps) {
      t = J({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Jo(e, t, n, s) {
    t = e.memoizedState, n = n(s, t), n = n == null ? t : J({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var oa = { isMounted: function(e) {
    return (e = e._reactInternals) ? Mn(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ri(e), d = Rn(s, l);
    d.payload = t, n != null && (d.callback = n), t = ei(e, d, l), t !== null && (yn(t, e, l, s), qs(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var s = Vt(), l = ri(e), d = Rn(s, l);
    d.tag = 1, d.payload = t, n != null && (d.callback = n), t = ei(e, d, l), t !== null && (yn(t, e, l, s), qs(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Vt(), s = ri(e), l = Rn(n, s);
    l.tag = 2, t != null && (l.callback = t), t = ei(e, l, s), t !== null && (yn(t, e, s, n), qs(t, e, s));
  } };
  function rd(e, t, n, s, l, d, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(s, d, p) : t.prototype && t.prototype.isPureReactComponent ? !Or(n, s) || !Or(l, d) : !0;
  }
  function sd(e, t, n) {
    var s = !1, l = Xn, d = t.contextType;
    return typeof d == "object" && d !== null ? d = an(d) : (l = Gt(t) ? yi : $t.current, s = t.contextTypes, d = (s = s != null) ? Qi(e, l) : Xn), t = new t(n, d), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = oa, e.stateNode = t, t._reactInternals = e, s && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = d), t;
  }
  function ad(e, t, n, s) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, s), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, s), t.state !== e && oa.enqueueReplaceState(t, t.state, null);
  }
  function Xo(e, t, n, s) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Io(e);
    var d = t.contextType;
    typeof d == "object" && d !== null ? l.context = an(d) : (d = Gt(t) ? yi : $t.current, l.context = Qi(e, d)), l.state = e.memoizedState, d = t.getDerivedStateFromProps, typeof d == "function" && (Jo(e, t, d, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && oa.enqueueReplaceState(l, l.state, null), ea(e, n, l, s), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function nr(e, t) {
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
  function Zo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function qo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var hp = typeof WeakMap == "function" ? WeakMap : Map;
  function od(e, t, n) {
    n = Rn(-1, n), n.tag = 3, n.payload = { element: null };
    var s = t.value;
    return n.callback = function() {
      ma || (ma = !0, ml = s), qo(e, t);
    }, n;
  }
  function ld(e, t, n) {
    n = Rn(-1, n), n.tag = 3;
    var s = e.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var l = t.value;
      n.payload = function() {
        return s(l);
      }, n.callback = function() {
        qo(e, t);
      };
    }
    var d = e.stateNode;
    return d !== null && typeof d.componentDidCatch == "function" && (n.callback = function() {
      qo(e, t), typeof s != "function" && (ni === null ? ni = /* @__PURE__ */ new Set([this]) : ni.add(this));
      var p = t.stack;
      this.componentDidCatch(t.value, { componentStack: p !== null ? p : "" });
    }), n;
  }
  function ud(e, t, n) {
    var s = e.pingCache;
    if (s === null) {
      s = e.pingCache = new hp();
      var l = /* @__PURE__ */ new Set();
      s.set(t, l);
    } else l = s.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), s.set(t, l));
    l.has(n) || (l.add(n), e = Tp.bind(null, e, t, n), t.then(e, e));
  }
  function cd(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function dd(e, t, n, s, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Rn(-1, 1), t.tag = 2, ei(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var mp = z.ReactCurrentOwner, Wt = !1;
  function zt(e, t, n, s) {
    t.child = e === null ? Ac(t, null, n, s) : Zi(t, e.child, n, s);
  }
  function fd(e, t, n, s, l) {
    n = n.render;
    var d = t.ref;
    return er(t, l), s = Uo(e, t, n, s, d, l), n = Ho(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (dt && n && To(t), t.flags |= 1, zt(e, t, s, l), t.child);
  }
  function hd(e, t, n, s, l) {
    if (e === null) {
      var d = n.type;
      return typeof d == "function" && !jl(d) && d.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = d, md(e, t, d, s, l)) : (e = xa(n.type, null, s, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (d = e.child, (e.lanes & l) === 0) {
      var p = d.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Or, n(p, s) && e.ref === t.ref) return On(e, t, l);
    }
    return t.flags |= 1, e = ai(d, s), e.ref = t.ref, e.return = t, t.child = e;
  }
  function md(e, t, n, s, l) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (Or(d, s) && e.ref === t.ref) if (Wt = !1, t.pendingProps = s = d, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Wt = !0);
      else return t.lanes = e.lanes, On(e, t, l);
    }
    return el(e, t, n, s, l);
  }
  function pd(e, t, n) {
    var s = t.pendingProps, l = s.children, d = e !== null ? e.memoizedState : null;
    if (s.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ot(rr, en), en |= n;
    else {
      if ((n & 1073741824) === 0) return e = d !== null ? d.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ot(rr, en), en |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, s = d !== null ? d.baseLanes : n, ot(rr, en), en |= s;
    }
    else d !== null ? (s = d.baseLanes | n, t.memoizedState = null) : s = n, ot(rr, en), en |= s;
    return zt(e, t, l, n), t.child;
  }
  function vd(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function el(e, t, n, s, l) {
    var d = Gt(n) ? yi : $t.current;
    return d = Qi(t, d), er(t, l), n = Uo(e, t, n, s, d, l), s = Ho(), e !== null && !Wt ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, On(e, t, l)) : (dt && s && To(t), t.flags |= 1, zt(e, t, n, l), t.child);
  }
  function kd(e, t, n, s, l) {
    if (Gt(n)) {
      var d = !0;
      Hs(t);
    } else d = !1;
    if (er(t, l), t.stateNode === null) ua(e, t), sd(t, n, s), Xo(t, n, s, l), s = !0;
    else if (e === null) {
      var p = t.stateNode, g = t.memoizedProps;
      p.props = g;
      var C = p.context, F = n.contextType;
      typeof F == "object" && F !== null ? F = an(F) : (F = Gt(n) ? yi : $t.current, F = Qi(t, F));
      var Y = n.getDerivedStateFromProps, q = typeof Y == "function" || typeof p.getSnapshotBeforeUpdate == "function";
      q || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (g !== s || C !== F) && ad(t, p, s, F), qn = !1;
      var W = t.memoizedState;
      p.state = W, ea(t, s, p, l), C = t.memoizedState, g !== s || W !== C || Ht.current || qn ? (typeof Y == "function" && (Jo(t, n, Y, s), C = t.memoizedState), (g = qn || rd(t, n, g, s, W, C, F)) ? (q || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = s, t.memoizedState = C), p.props = s, p.state = C, p.context = F, s = g) : (typeof p.componentDidMount == "function" && (t.flags |= 4194308), s = !1);
    } else {
      p = t.stateNode, Lc(e, t), g = t.memoizedProps, F = t.type === t.elementType ? g : pn(t.type, g), p.props = F, q = t.pendingProps, W = p.context, C = n.contextType, typeof C == "object" && C !== null ? C = an(C) : (C = Gt(n) ? yi : $t.current, C = Qi(t, C));
      var ve = n.getDerivedStateFromProps;
      (Y = typeof ve == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (g !== q || W !== C) && ad(t, p, s, C), qn = !1, W = t.memoizedState, p.state = W, ea(t, s, p, l);
      var Ee = t.memoizedState;
      g !== q || W !== Ee || Ht.current || qn ? (typeof ve == "function" && (Jo(t, n, ve, s), Ee = t.memoizedState), (F = qn || rd(t, n, F, s, W, Ee, C) || !1) ? (Y || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(s, Ee, C), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(s, Ee, C)), typeof p.componentDidUpdate == "function" && (t.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), t.memoizedProps = s, t.memoizedState = Ee), p.props = s, p.state = Ee, p.context = C, s = F) : (typeof p.componentDidUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && W === e.memoizedState || (t.flags |= 1024), s = !1);
    }
    return tl(e, t, n, s, d, l);
  }
  function tl(e, t, n, s, l, d) {
    vd(e, t);
    var p = (t.flags & 128) !== 0;
    if (!s && !p) return l && wc(t, n, !1), On(e, t, d);
    s = t.stateNode, mp.current = t;
    var g = p && typeof n.getDerivedStateFromError != "function" ? null : s.render();
    return t.flags |= 1, e !== null && p ? (t.child = Zi(t, e.child, null, d), t.child = Zi(t, null, g, d)) : zt(e, t, g, d), t.memoizedState = s.state, l && wc(t, n, !0), t.child;
  }
  function yd(e) {
    var t = e.stateNode;
    t.pendingContext ? xc(e, t.pendingContext, t.pendingContext !== t.context) : t.context && xc(e, t.context, !1), Fo(e, t.containerInfo);
  }
  function gd(e, t, n, s, l) {
    return Xi(), Ao(l), t.flags |= 256, zt(e, t, n, s), t.child;
  }
  var nl = { dehydrated: null, treeContext: null, retryLane: 0 };
  function il(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function xd(e, t, n) {
    var s = t.pendingProps, l = ht.current, d = !1, p = (t.flags & 128) !== 0, g;
    if ((g = p) || (g = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), g ? (d = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ot(ht, l & 1), e === null)
      return _o(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (p = s.children, e = s.fallback, d ? (s = t.mode, d = t.child, p = { mode: "hidden", children: p }, (s & 1) === 0 && d !== null ? (d.childLanes = 0, d.pendingProps = p) : d = ja(p, s, 0, null), e = Mi(e, s, n, null), d.return = t, e.return = t, d.sibling = e, t.child = d, t.child.memoizedState = il(n), t.memoizedState = nl, e) : rl(t, p));
    if (l = e.memoizedState, l !== null && (g = l.dehydrated, g !== null)) return pp(e, t, p, s, g, l, n);
    if (d) {
      d = s.fallback, p = t.mode, l = e.child, g = l.sibling;
      var C = { mode: "hidden", children: s.children };
      return (p & 1) === 0 && t.child !== l ? (s = t.child, s.childLanes = 0, s.pendingProps = C, t.deletions = null) : (s = ai(l, C), s.subtreeFlags = l.subtreeFlags & 14680064), g !== null ? d = ai(g, d) : (d = Mi(d, p, n, null), d.flags |= 2), d.return = t, s.return = t, s.sibling = d, t.child = s, s = d, d = t.child, p = e.child.memoizedState, p = p === null ? il(n) : { baseLanes: p.baseLanes | n, cachePool: null, transitions: p.transitions }, d.memoizedState = p, d.childLanes = e.childLanes & ~n, t.memoizedState = nl, s;
    }
    return d = e.child, e = d.sibling, s = ai(d, { mode: "visible", children: s.children }), (t.mode & 1) === 0 && (s.lanes = n), s.return = t, s.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = s, t.memoizedState = null, s;
  }
  function rl(e, t) {
    return t = ja({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function la(e, t, n, s) {
    return s !== null && Ao(s), Zi(t, e.child, null, n), e = rl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function pp(e, t, n, s, l, d, p) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, s = Zo(Error(o(422))), la(e, t, p, s)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (d = s.fallback, l = t.mode, s = ja({ mode: "visible", children: s.children }, l, 0, null), d = Mi(d, l, p, null), d.flags |= 2, s.return = t, d.return = t, s.sibling = d, t.child = s, (t.mode & 1) !== 0 && Zi(t, e.child, null, p), t.child.memoizedState = il(p), t.memoizedState = nl, d);
    if ((t.mode & 1) === 0) return la(e, t, p, null);
    if (l.data === "$!") {
      if (s = l.nextSibling && l.nextSibling.dataset, s) var g = s.dgst;
      return s = g, d = Error(o(419)), s = Zo(d, s, void 0), la(e, t, p, s);
    }
    if (g = (p & e.childLanes) !== 0, Wt || g) {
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
        l = (l & (s.suspendedLanes | p)) !== 0 ? 0 : l, l !== 0 && l !== d.retryLane && (d.retryLane = l, Ln(e, l), yn(s, e, l, -1));
      }
      return xl(), s = Zo(Error(o(421))), la(e, t, p, s);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Mp.bind(null, e), l._reactRetry = t, null) : (e = d.treeContext, qt = Yn(l.nextSibling), Zt = t, dt = !0, mn = null, e !== null && (rn[sn++] = An, rn[sn++] = Pn, rn[sn++] = gi, An = e.id, Pn = e.overflow, gi = t), t = rl(t, s.children), t.flags |= 4096, t);
  }
  function jd(e, t, n) {
    e.lanes |= t;
    var s = e.alternate;
    s !== null && (s.lanes |= t), Oo(e.return, t, n);
  }
  function sl(e, t, n, s, l) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: s, tail: n, tailMode: l } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = s, d.tail = n, d.tailMode = l);
  }
  function wd(e, t, n) {
    var s = t.pendingProps, l = s.revealOrder, d = s.tail;
    if (zt(e, t, s.children, n), s = ht.current, (s & 2) !== 0) s = s & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && jd(e, n, t);
        else if (e.tag === 19) jd(e, n, t);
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
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ta(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), sl(t, !1, l, n, d);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ta(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        sl(t, !0, n, null, d);
        break;
      case "together":
        sl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ua(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function On(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Ei |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = ai(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = ai(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function vp(e, t, n) {
    switch (t.tag) {
      case 3:
        yd(t), Xi();
        break;
      case 5:
        $c(t);
        break;
      case 1:
        Gt(t.type) && Hs(t);
        break;
      case 4:
        Fo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var s = t.type._context, l = t.memoizedProps.value;
        ot(Xs, s._currentValue), s._currentValue = l;
        break;
      case 13:
        if (s = t.memoizedState, s !== null)
          return s.dehydrated !== null ? (ot(ht, ht.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? xd(e, t, n) : (ot(ht, ht.current & 1), e = On(e, t, n), e !== null ? e.sibling : null);
        ot(ht, ht.current & 1);
        break;
      case 19:
        if (s = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (s) return wd(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ot(ht, ht.current), s) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, pd(e, t, n);
    }
    return On(e, t, n);
  }
  var Sd, al, Ed, Nd;
  Sd = function(e, t) {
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
  }, al = function() {
  }, Ed = function(e, t, n, s) {
    var l = e.memoizedProps;
    if (l !== s) {
      e = t.stateNode, wi(jn.current);
      var d = null;
      switch (n) {
        case "input":
          l = Ae(e, l), s = Ae(e, s), d = [];
          break;
        case "select":
          l = J({}, l, { value: void 0 }), s = J({}, s, { value: void 0 }), d = [];
          break;
        case "textarea":
          l = Fe(e, l), s = Fe(e, s), d = [];
          break;
        default:
          typeof l.onClick != "function" && typeof s.onClick == "function" && (e.onclick = Vs);
      }
      Oe(n, s);
      var p;
      n = null;
      for (F in l) if (!s.hasOwnProperty(F) && l.hasOwnProperty(F) && l[F] != null) if (F === "style") {
        var g = l[F];
        for (p in g) g.hasOwnProperty(p) && (n || (n = {}), n[p] = "");
      } else F !== "dangerouslySetInnerHTML" && F !== "children" && F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && F !== "autoFocus" && (c.hasOwnProperty(F) ? d || (d = []) : (d = d || []).push(F, null));
      for (F in s) {
        var C = s[F];
        if (g = l?.[F], s.hasOwnProperty(F) && C !== g && (C != null || g != null)) if (F === "style") if (g) {
          for (p in g) !g.hasOwnProperty(p) || C && C.hasOwnProperty(p) || (n || (n = {}), n[p] = "");
          for (p in C) C.hasOwnProperty(p) && g[p] !== C[p] && (n || (n = {}), n[p] = C[p]);
        } else n || (d || (d = []), d.push(
          F,
          n
        )), n = C;
        else F === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, g = g ? g.__html : void 0, C != null && g !== C && (d = d || []).push(F, C)) : F === "children" ? typeof C != "string" && typeof C != "number" || (d = d || []).push(F, "" + C) : F !== "suppressContentEditableWarning" && F !== "suppressHydrationWarning" && (c.hasOwnProperty(F) ? (C != null && F === "onScroll" && ut("scroll", e), d || g === C || (d = [])) : (d = d || []).push(F, C));
      }
      n && (d = d || []).push("style", n);
      var F = d;
      (t.updateQueue = F) && (t.flags |= 4);
    }
  }, Nd = function(e, t, n, s) {
    n !== s && (t.flags |= 4);
  };
  function Jr(e, t) {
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
  function kp(e, t, n) {
    var s = t.pendingProps;
    switch (Mo(t), t.tag) {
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
        return Gt(t.type) && Us(), Ft(t), null;
      case 3:
        return s = t.stateNode, tr(), ct(Ht), ct($t), zo(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (e === null || e.child === null) && (Ys(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, mn !== null && (kl(mn), mn = null))), al(e, t), Ft(t), null;
      case 5:
        Do(t);
        var l = wi(Hr.current);
        if (n = t.type, e !== null && t.stateNode != null) Ed(e, t, n, s, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!s) {
            if (t.stateNode === null) throw Error(o(166));
            return Ft(t), null;
          }
          if (e = wi(jn.current), Ys(t)) {
            s = t.stateNode, n = t.type;
            var d = t.memoizedProps;
            switch (s[xn] = t, s[Br] = d, e = (t.mode & 1) !== 0, n) {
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
                for (l = 0; l < Ir.length; l++) ut(Ir[l], s);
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
              var g = d[p];
              p === "children" ? typeof g == "string" ? s.textContent !== g && (d.suppressHydrationWarning !== !0 && zs(s.textContent, g, e), l = ["children", g]) : typeof g == "number" && s.textContent !== "" + g && (d.suppressHydrationWarning !== !0 && zs(
                s.textContent,
                g,
                e
              ), l = ["children", "" + g]) : c.hasOwnProperty(p) && g != null && p === "onScroll" && ut("scroll", s);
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
                typeof d.onClick == "function" && (s.onclick = Vs);
            }
            s = l, t.updateQueue = s, s !== null && (t.flags |= 4);
          } else {
            p = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = at(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = p.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof s.is == "string" ? e = p.createElement(n, { is: s.is }) : (e = p.createElement(n), n === "select" && (p = e, s.multiple ? p.multiple = !0 : s.size && (p.size = s.size))) : e = p.createElementNS(e, n), e[xn] = t, e[Br] = s, Sd(e, t, !1, !1), t.stateNode = e;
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
                  for (l = 0; l < Ir.length; l++) ut(Ir[l], e);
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
              Oe(n, l), g = l;
              for (d in g) if (g.hasOwnProperty(d)) {
                var C = g[d];
                d === "style" ? he(e, C) : d === "dangerouslySetInnerHTML" ? (C = C ? C.__html : void 0, C != null && _t(e, C)) : d === "children" ? typeof C == "string" ? (n !== "textarea" || C !== "") && I(e, C) : typeof C == "number" && I(e, "" + C) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (c.hasOwnProperty(d) ? C != null && d === "onScroll" && ut("scroll", e) : C != null && H(e, d, C, p));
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
                  typeof l.onClick == "function" && (e.onclick = Vs);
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
        if (e && t.stateNode != null) Nd(e, t, e.memoizedProps, s);
        else {
          if (typeof s != "string" && t.stateNode === null) throw Error(o(166));
          if (n = wi(Hr.current), wi(jn.current), Ys(t)) {
            if (s = t.stateNode, n = t.memoizedProps, s[xn] = t, (d = s.nodeValue !== n) && (e = Zt, e !== null)) switch (e.tag) {
              case 3:
                zs(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && zs(s.nodeValue, n, (e.mode & 1) !== 0);
            }
            d && (t.flags |= 4);
          } else s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s), s[xn] = t, t.stateNode = s;
        }
        return Ft(t), null;
      case 13:
        if (ct(ht), s = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (dt && qt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Mc(), Xi(), t.flags |= 98560, d = !1;
          else if (d = Ys(t), s !== null && s.dehydrated !== null) {
            if (e === null) {
              if (!d) throw Error(o(318));
              if (d = t.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(o(317));
              d[xn] = t;
            } else Xi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ft(t), d = !1;
          } else mn !== null && (kl(mn), mn = null), d = !0;
          if (!d) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (s = s !== null, s !== (e !== null && e.memoizedState !== null) && s && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (ht.current & 1) !== 0 ? St === 0 && (St = 3) : xl())), t.updateQueue !== null && (t.flags |= 4), Ft(t), null);
      case 4:
        return tr(), al(e, t), e === null && Fr(t.stateNode.containerInfo), Ft(t), null;
      case 10:
        return Ro(t.type._context), Ft(t), null;
      case 17:
        return Gt(t.type) && Us(), Ft(t), null;
      case 19:
        if (ct(ht), d = t.memoizedState, d === null) return Ft(t), null;
        if (s = (t.flags & 128) !== 0, p = d.rendering, p === null) if (s) Jr(d, !1);
        else {
          if (St !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (p = ta(e), p !== null) {
              for (t.flags |= 128, Jr(d, !1), s = p.updateQueue, s !== null && (t.updateQueue = s, t.flags |= 4), t.subtreeFlags = 0, s = n, n = t.child; n !== null; ) d = n, e = s, d.flags &= 14680066, p = d.alternate, p === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = p.childLanes, d.lanes = p.lanes, d.child = p.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = p.memoizedProps, d.memoizedState = p.memoizedState, d.updateQueue = p.updateQueue, d.type = p.type, e = p.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ot(ht, ht.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          d.tail !== null && ft() > sr && (t.flags |= 128, s = !0, Jr(d, !1), t.lanes = 4194304);
        }
        else {
          if (!s) if (e = ta(p), e !== null) {
            if (t.flags |= 128, s = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Jr(d, !0), d.tail === null && d.tailMode === "hidden" && !p.alternate && !dt) return Ft(t), null;
          } else 2 * ft() - d.renderingStartTime > sr && n !== 1073741824 && (t.flags |= 128, s = !0, Jr(d, !1), t.lanes = 4194304);
          d.isBackwards ? (p.sibling = t.child, t.child = p) : (n = d.last, n !== null ? n.sibling = p : t.child = p, d.last = p);
        }
        return d.tail !== null ? (t = d.tail, d.rendering = t, d.tail = t.sibling, d.renderingStartTime = ft(), t.sibling = null, n = ht.current, ot(ht, s ? n & 1 | 2 : n & 1), t) : (Ft(t), null);
      case 22:
      case 23:
        return gl(), s = t.memoizedState !== null, e !== null && e.memoizedState !== null !== s && (t.flags |= 8192), s && (t.mode & 1) !== 0 ? (en & 1073741824) !== 0 && (Ft(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ft(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function yp(e, t) {
    switch (Mo(t), t.tag) {
      case 1:
        return Gt(t.type) && Us(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return tr(), ct(Ht), ct($t), zo(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Do(t), null;
      case 13:
        if (ct(ht), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(o(340));
          Xi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ct(ht), null;
      case 4:
        return tr(), null;
      case 10:
        return Ro(t.type._context), null;
      case 22:
      case 23:
        return gl(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ca = !1, Dt = !1, gp = typeof WeakSet == "function" ? WeakSet : Set, je = null;
  function ir(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (s) {
      pt(e, t, s);
    }
    else n.current = null;
  }
  function ol(e, t, n) {
    try {
      n();
    } catch (s) {
      pt(e, t, s);
    }
  }
  var Cd = !1;
  function xp(e, t) {
    if (go = _s, e = rc(), co(e)) {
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
          var p = 0, g = -1, C = -1, F = 0, Y = 0, q = e, W = null;
          t: for (; ; ) {
            for (var ve; q !== n || l !== 0 && q.nodeType !== 3 || (g = p + l), q !== d || s !== 0 && q.nodeType !== 3 || (C = p + s), q.nodeType === 3 && (p += q.nodeValue.length), (ve = q.firstChild) !== null; )
              W = q, q = ve;
            for (; ; ) {
              if (q === e) break t;
              if (W === n && ++F === l && (g = p), W === d && ++Y === s && (C = p), (ve = q.nextSibling) !== null) break;
              q = W, W = q.parentNode;
            }
            q = ve;
          }
          n = g === -1 || C === -1 ? null : { start: g, end: C };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (xo = { focusedElem: e, selectionRange: n }, _s = !1, je = t; je !== null; ) if (t = je, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, je = e;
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
              var Ce = Ee.memoizedProps, yt = Ee.memoizedState, L = t.stateNode, M = L.getSnapshotBeforeUpdate(t.elementType === t.type ? Ce : pn(t.type, Ce), yt);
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
    return Ee = Cd, Cd = !1, Ee;
  }
  function Xr(e, t, n) {
    var s = t.updateQueue;
    if (s = s !== null ? s.lastEffect : null, s !== null) {
      var l = s = s.next;
      do {
        if ((l.tag & e) === e) {
          var d = l.destroy;
          l.destroy = void 0, d !== void 0 && ol(t, n, d);
        }
        l = l.next;
      } while (l !== s);
    }
  }
  function da(e, t) {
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
  function ll(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Td(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Td(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[xn], delete t[Br], delete t[Eo], delete t[np], delete t[ip])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Md(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function bd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Md(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ul(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Vs));
    else if (s !== 4 && (e = e.child, e !== null)) for (ul(e, t, n), e = e.sibling; e !== null; ) ul(e, t, n), e = e.sibling;
  }
  function cl(e, t, n) {
    var s = e.tag;
    if (s === 5 || s === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (s !== 4 && (e = e.child, e !== null)) for (cl(e, t, n), e = e.sibling; e !== null; ) cl(e, t, n), e = e.sibling;
  }
  var Pt = null, vn = !1;
  function ti(e, t, n) {
    for (n = n.child; n !== null; ) _d(e, t, n), n = n.sibling;
  }
  function _d(e, t, n) {
    if (Nt && typeof Nt.onCommitFiberUnmount == "function") try {
      Nt.onCommitFiberUnmount(rt, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Dt || ir(n, t);
      case 6:
        var s = Pt, l = vn;
        Pt = null, ti(e, t, n), Pt = s, vn = l, Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Pt.removeChild(n.stateNode));
        break;
      case 18:
        Pt !== null && (vn ? (e = Pt, n = n.stateNode, e.nodeType === 8 ? So(e.parentNode, n) : e.nodeType === 1 && So(e, n), br(e)) : So(Pt, n.stateNode));
        break;
      case 4:
        s = Pt, l = vn, Pt = n.stateNode.containerInfo, vn = !0, ti(e, t, n), Pt = s, vn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (s = n.updateQueue, s !== null && (s = s.lastEffect, s !== null))) {
          l = s = s.next;
          do {
            var d = l, p = d.destroy;
            d = d.tag, p !== void 0 && ((d & 2) !== 0 || (d & 4) !== 0) && ol(n, t, p), l = l.next;
          } while (l !== s);
        }
        ti(e, t, n);
        break;
      case 1:
        if (!Dt && (ir(n, t), s = n.stateNode, typeof s.componentWillUnmount == "function")) try {
          s.props = n.memoizedProps, s.state = n.memoizedState, s.componentWillUnmount();
        } catch (g) {
          pt(n, t, g);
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
  function Ad(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new gp()), t.forEach(function(s) {
        var l = bp.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      });
    }
  }
  function kn(e, t) {
    var n = t.deletions;
    if (n !== null) for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var d = e, p = t, g = p;
        e: for (; g !== null; ) {
          switch (g.tag) {
            case 5:
              Pt = g.stateNode, vn = !1;
              break e;
            case 3:
              Pt = g.stateNode.containerInfo, vn = !0;
              break e;
            case 4:
              Pt = g.stateNode.containerInfo, vn = !0;
              break e;
          }
          g = g.return;
        }
        if (Pt === null) throw Error(o(160));
        _d(d, p, l), Pt = null, vn = !1;
        var C = l.alternate;
        C !== null && (C.return = null), l.return = null;
      } catch (F) {
        pt(l, t, F);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Pd(t, e), t = t.sibling;
  }
  function Pd(e, t) {
    var n = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (kn(t, e), Sn(e), s & 4) {
          try {
            Xr(3, e, e.return), da(3, e);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
          try {
            Xr(5, e, e.return);
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 1:
        kn(t, e), Sn(e), s & 512 && n !== null && ir(n, n.return);
        break;
      case 5:
        if (kn(t, e), Sn(e), s & 512 && n !== null && ir(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            I(l, "");
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        if (s & 4 && (l = e.stateNode, l != null)) {
          var d = e.memoizedProps, p = n !== null ? n.memoizedProps : d, g = e.type, C = e.updateQueue;
          if (e.updateQueue = null, C !== null) try {
            g === "input" && d.type === "radio" && d.name != null && ge(l, d), tt(g, p);
            var F = tt(g, d);
            for (p = 0; p < C.length; p += 2) {
              var Y = C[p], q = C[p + 1];
              Y === "style" ? he(l, q) : Y === "dangerouslySetInnerHTML" ? _t(l, q) : Y === "children" ? I(l, q) : H(l, Y, q, F);
            }
            switch (g) {
              case "input":
                Se(l, d);
                break;
              case "textarea":
                st(l, d);
                break;
              case "select":
                var W = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!d.multiple;
                var ve = d.value;
                ve != null ? We(l, !!d.multiple, ve, !1) : W !== !!d.multiple && (d.defaultValue != null ? We(
                  l,
                  !!d.multiple,
                  d.defaultValue,
                  !0
                ) : We(l, !!d.multiple, d.multiple ? [] : "", !1));
            }
            l[Br] = d;
          } catch (Ce) {
            pt(e, e.return, Ce);
          }
        }
        break;
      case 6:
        if (kn(t, e), Sn(e), s & 4) {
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
        if (kn(t, e), Sn(e), s & 4 && n !== null && n.memoizedState.isDehydrated) try {
          br(t.containerInfo);
        } catch (Ce) {
          pt(e, e.return, Ce);
        }
        break;
      case 4:
        kn(t, e), Sn(e);
        break;
      case 13:
        kn(t, e), Sn(e), l = e.child, l.flags & 8192 && (d = l.memoizedState !== null, l.stateNode.isHidden = d, !d || l.alternate !== null && l.alternate.memoizedState !== null || (hl = ft())), s & 4 && Ad(e);
        break;
      case 22:
        if (Y = n !== null && n.memoizedState !== null, e.mode & 1 ? (Dt = (F = Dt) || Y, kn(t, e), Dt = F) : kn(t, e), Sn(e), s & 8192) {
          if (F = e.memoizedState !== null, (e.stateNode.isHidden = F) && !Y && (e.mode & 1) !== 0) for (je = e, Y = e.child; Y !== null; ) {
            for (q = je = Y; je !== null; ) {
              switch (W = je, ve = W.child, W.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Xr(4, W, W.return);
                  break;
                case 1:
                  ir(W, W.return);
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
                  ir(W, W.return);
                  break;
                case 22:
                  if (W.memoizedState !== null) {
                    Od(q);
                    continue;
                  }
              }
              ve !== null ? (ve.return = W, je = ve) : Od(q);
            }
            Y = Y.sibling;
          }
          e: for (Y = null, q = e; ; ) {
            if (q.tag === 5) {
              if (Y === null) {
                Y = q;
                try {
                  l = q.stateNode, F ? (d = l.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (g = q.stateNode, C = q.memoizedProps.style, p = C != null && C.hasOwnProperty("display") ? C.display : null, g.style.display = ue("display", p));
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
        kn(t, e), Sn(e), s & 4 && Ad(e);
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
            if (Md(n)) {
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
            var d = bd(e);
            cl(e, d, l);
            break;
          case 3:
          case 4:
            var p = s.stateNode.containerInfo, g = bd(e);
            ul(e, g, p);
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
  function jp(e, t, n) {
    je = e, Ld(e);
  }
  function Ld(e, t, n) {
    for (var s = (e.mode & 1) !== 0; je !== null; ) {
      var l = je, d = l.child;
      if (l.tag === 22 && s) {
        var p = l.memoizedState !== null || ca;
        if (!p) {
          var g = l.alternate, C = g !== null && g.memoizedState !== null || Dt;
          g = ca;
          var F = Dt;
          if (ca = p, (Dt = C) && !F) for (je = l; je !== null; ) p = je, C = p.child, p.tag === 22 && p.memoizedState !== null ? $d(l) : C !== null ? (C.return = p, je = C) : $d(l);
          for (; d !== null; ) je = d, Ld(d), d = d.sibling;
          je = l, ca = g, Dt = F;
        }
        Rd(e);
      } else (l.subtreeFlags & 8772) !== 0 && d !== null ? (d.return = l, je = d) : Rd(e);
    }
  }
  function Rd(e) {
    for (; je !== null; ) {
      var t = je;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Dt || da(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Dt) if (n === null) s.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : pn(t.type, n.memoizedProps);
                s.componentDidUpdate(l, n.memoizedState, s.__reactInternalSnapshotBeforeUpdate);
              }
              var d = t.updateQueue;
              d !== null && Oc(t, d, s);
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
                Oc(t, p, n);
              }
              break;
            case 5:
              var g = t.stateNode;
              if (n === null && t.flags & 4) {
                n = g;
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
                var F = t.alternate;
                if (F !== null) {
                  var Y = F.memoizedState;
                  if (Y !== null) {
                    var q = Y.dehydrated;
                    q !== null && br(q);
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
          Dt || t.flags & 512 && ll(t);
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
  function Od(e) {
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
  function $d(e) {
    for (; je !== null; ) {
      var t = je;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              da(4, t);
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
            var d = t.return;
            try {
              ll(t);
            } catch (C) {
              pt(t, d, C);
            }
            break;
          case 5:
            var p = t.return;
            try {
              ll(t);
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
      var g = t.sibling;
      if (g !== null) {
        g.return = t.return, je = g;
        break;
      }
      je = t.return;
    }
  }
  var wp = Math.ceil, fa = z.ReactCurrentDispatcher, dl = z.ReactCurrentOwner, ln = z.ReactCurrentBatchConfig, Qe = 0, Tt = null, xt = null, Lt = 0, en = 0, rr = Jn(0), St = 0, Zr = null, Ei = 0, ha = 0, fl = 0, qr = null, Qt = null, hl = 0, sr = 1 / 0, $n = null, ma = !1, ml = null, ni = null, pa = !1, ii = null, va = 0, es = 0, pl = null, ka = -1, ya = 0;
  function Vt() {
    return (Qe & 6) !== 0 ? ft() : ka !== -1 ? ka : ka = ft();
  }
  function ri(e) {
    return (e.mode & 1) === 0 ? 1 : (Qe & 2) !== 0 && Lt !== 0 ? Lt & -Lt : sp.transition !== null ? (ya === 0 && (ya = bu()), ya) : (e = et, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Fu(e.type)), e);
  }
  function yn(e, t, n, s) {
    if (50 < es) throw es = 0, pl = null, Error(o(185));
    Er(e, n, s), ((Qe & 2) === 0 || e !== Tt) && (e === Tt && ((Qe & 2) === 0 && (ha |= n), St === 4 && si(e, Lt)), Yt(e, s), n === 1 && Qe === 0 && (t.mode & 1) === 0 && (sr = ft() + 500, Gs && Zn()));
  }
  function Yt(e, t) {
    var n = e.callbackNode;
    sm(e, t);
    var s = Ts(e, e === Tt ? Lt : 0);
    if (s === 0) n !== null && Ss(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = s & -s, e.callbackPriority !== t) {
      if (n != null && Ss(n), t === 1) e.tag === 0 ? rp(Fd.bind(null, e)) : Sc(Fd.bind(null, e)), ep(function() {
        (Qe & 6) === 0 && Zn();
      }), n = null;
      else {
        switch (_u(s)) {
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
        n = Gd(n, Id.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function Id(e, t) {
    if (ka = -1, ya = 0, (Qe & 6) !== 0) throw Error(o(327));
    var n = e.callbackNode;
    if (ar() && e.callbackNode !== n) return null;
    var s = Ts(e, e === Tt ? Lt : 0);
    if (s === 0) return null;
    if ((s & 30) !== 0 || (s & e.expiredLanes) !== 0 || t) t = ga(e, s);
    else {
      t = s;
      var l = Qe;
      Qe |= 2;
      var d = Bd();
      (Tt !== e || Lt !== t) && ($n = null, sr = ft() + 500, Ci(e, t));
      do
        try {
          Np();
          break;
        } catch (g) {
          Dd(e, g);
        }
      while (!0);
      Lo(), fa.current = d, Qe = l, xt !== null ? t = 0 : (Tt = null, Lt = 0, t = St);
    }
    if (t !== 0) {
      if (t === 2 && (l = Qa(e), l !== 0 && (s = l, t = vl(e, l))), t === 1) throw n = Zr, Ci(e, 0), si(e, s), Yt(e, ft()), n;
      if (t === 6) si(e, s);
      else {
        if (l = e.current.alternate, (s & 30) === 0 && !Sp(l) && (t = ga(e, s), t === 2 && (d = Qa(e), d !== 0 && (s = d, t = vl(e, d))), t === 1)) throw n = Zr, Ci(e, 0), si(e, s), Yt(e, ft()), n;
        switch (e.finishedWork = l, e.finishedLanes = s, t) {
          case 0:
          case 1:
            throw Error(o(345));
          case 2:
            Ti(e, Qt, $n);
            break;
          case 3:
            if (si(e, s), (s & 130023424) === s && (t = hl + 500 - ft(), 10 < t)) {
              if (Ts(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & s) !== s) {
                Vt(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = wo(Ti.bind(null, e, Qt, $n), t);
              break;
            }
            Ti(e, Qt, $n);
            break;
          case 4:
            if (si(e, s), (s & 4194240) === s) break;
            for (t = e.eventTimes, l = -1; 0 < s; ) {
              var p = 31 - gt(s);
              d = 1 << p, p = t[p], p > l && (l = p), s &= ~d;
            }
            if (s = l, s = ft() - s, s = (120 > s ? 120 : 480 > s ? 480 : 1080 > s ? 1080 : 1920 > s ? 1920 : 3e3 > s ? 3e3 : 4320 > s ? 4320 : 1960 * wp(s / 1960)) - s, 10 < s) {
              e.timeoutHandle = wo(Ti.bind(null, e, Qt, $n), s);
              break;
            }
            Ti(e, Qt, $n);
            break;
          case 5:
            Ti(e, Qt, $n);
            break;
          default:
            throw Error(o(329));
        }
      }
    }
    return Yt(e, ft()), e.callbackNode === n ? Id.bind(null, e) : null;
  }
  function vl(e, t) {
    var n = qr;
    return e.current.memoizedState.isDehydrated && (Ci(e, t).flags |= 256), e = ga(e, t), e !== 2 && (t = Qt, Qt = n, t !== null && kl(t)), e;
  }
  function kl(e) {
    Qt === null ? Qt = e : Qt.push.apply(Qt, e);
  }
  function Sp(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var s = 0; s < n.length; s++) {
          var l = n[s], d = l.getSnapshot;
          l = l.value;
          try {
            if (!hn(d(), l)) return !1;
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
    for (t &= ~fl, t &= ~ha, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - gt(t), s = 1 << n;
      e[n] = -1, t &= ~s;
    }
  }
  function Fd(e) {
    if ((Qe & 6) !== 0) throw Error(o(327));
    ar();
    var t = Ts(e, 0);
    if ((t & 1) === 0) return Yt(e, ft()), null;
    var n = ga(e, t);
    if (e.tag !== 0 && n === 2) {
      var s = Qa(e);
      s !== 0 && (t = s, n = vl(e, s));
    }
    if (n === 1) throw n = Zr, Ci(e, 0), si(e, t), Yt(e, ft()), n;
    if (n === 6) throw Error(o(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, Ti(e, Qt, $n), Yt(e, ft()), null;
  }
  function yl(e, t) {
    var n = Qe;
    Qe |= 1;
    try {
      return e(t);
    } finally {
      Qe = n, Qe === 0 && (sr = ft() + 500, Gs && Zn());
    }
  }
  function Ni(e) {
    ii !== null && ii.tag === 0 && (Qe & 6) === 0 && ar();
    var t = Qe;
    Qe |= 1;
    var n = ln.transition, s = et;
    try {
      if (ln.transition = null, et = 1, e) return e();
    } finally {
      et = s, ln.transition = n, Qe = t, (Qe & 6) === 0 && Zn();
    }
  }
  function gl() {
    en = rr.current, ct(rr);
  }
  function Ci(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, qm(n)), xt !== null) for (n = xt.return; n !== null; ) {
      var s = n;
      switch (Mo(s), s.tag) {
        case 1:
          s = s.type.childContextTypes, s != null && Us();
          break;
        case 3:
          tr(), ct(Ht), ct($t), zo();
          break;
        case 5:
          Do(s);
          break;
        case 4:
          tr();
          break;
        case 13:
          ct(ht);
          break;
        case 19:
          ct(ht);
          break;
        case 10:
          Ro(s.type._context);
          break;
        case 22:
        case 23:
          gl();
      }
      n = n.return;
    }
    if (Tt = e, xt = e = ai(e.current, null), Lt = en = t, St = 0, Zr = null, fl = ha = Ei = 0, Qt = qr = null, ji !== null) {
      for (t = 0; t < ji.length; t++) if (n = ji[t], s = n.interleaved, s !== null) {
        n.interleaved = null;
        var l = s.next, d = n.pending;
        if (d !== null) {
          var p = d.next;
          d.next = l, s.next = p;
        }
        n.pending = s;
      }
      ji = null;
    }
    return e;
  }
  function Dd(e, t) {
    do {
      var n = xt;
      try {
        if (Lo(), na.current = aa, ia) {
          for (var s = mt.memoizedState; s !== null; ) {
            var l = s.queue;
            l !== null && (l.pending = null), s = s.next;
          }
          ia = !1;
        }
        if (Si = 0, Ct = wt = mt = null, Gr = !1, Wr = 0, dl.current = null, n === null || n.return === null) {
          St = 1, Zr = t, xt = null;
          break;
        }
        e: {
          var d = e, p = n.return, g = n, C = t;
          if (t = Lt, g.flags |= 32768, C !== null && typeof C == "object" && typeof C.then == "function") {
            var F = C, Y = g, q = Y.tag;
            if ((Y.mode & 1) === 0 && (q === 0 || q === 11 || q === 15)) {
              var W = Y.alternate;
              W ? (Y.updateQueue = W.updateQueue, Y.memoizedState = W.memoizedState, Y.lanes = W.lanes) : (Y.updateQueue = null, Y.memoizedState = null);
            }
            var ve = cd(p);
            if (ve !== null) {
              ve.flags &= -257, dd(ve, p, g, d, t), ve.mode & 1 && ud(d, F, t), t = ve, C = F;
              var Ee = t.updateQueue;
              if (Ee === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(C), t.updateQueue = Ce;
              } else Ee.add(C);
              break e;
            } else {
              if ((t & 1) === 0) {
                ud(d, F, t), xl();
                break e;
              }
              C = Error(o(426));
            }
          } else if (dt && g.mode & 1) {
            var yt = cd(p);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), dd(yt, p, g, d, t), Ao(nr(C, g));
              break e;
            }
          }
          d = C = nr(C, g), St !== 4 && (St = 2), qr === null ? qr = [d] : qr.push(d), d = p;
          do {
            switch (d.tag) {
              case 3:
                d.flags |= 65536, t &= -t, d.lanes |= t;
                var L = od(d, C, t);
                Rc(d, L);
                break e;
              case 1:
                g = C;
                var M = d.type, O = d.stateNode;
                if ((d.flags & 128) === 0 && (typeof M.getDerivedStateFromError == "function" || O !== null && typeof O.componentDidCatch == "function" && (ni === null || !ni.has(O)))) {
                  d.flags |= 65536, t &= -t, d.lanes |= t;
                  var te = ld(d, g, t);
                  Rc(d, te);
                  break e;
                }
            }
            d = d.return;
          } while (d !== null);
        }
        Vd(n);
      } catch (Me) {
        t = Me, xt === n && n !== null && (xt = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Bd() {
    var e = fa.current;
    return fa.current = aa, e === null ? aa : e;
  }
  function xl() {
    (St === 0 || St === 3 || St === 2) && (St = 4), Tt === null || (Ei & 268435455) === 0 && (ha & 268435455) === 0 || si(Tt, Lt);
  }
  function ga(e, t) {
    var n = Qe;
    Qe |= 2;
    var s = Bd();
    (Tt !== e || Lt !== t) && ($n = null, Ci(e, t));
    do
      try {
        Ep();
        break;
      } catch (l) {
        Dd(e, l);
      }
    while (!0);
    if (Lo(), Qe = n, fa.current = s, xt !== null) throw Error(o(261));
    return Tt = null, Lt = 0, St;
  }
  function Ep() {
    for (; xt !== null; ) zd(xt);
  }
  function Np() {
    for (; xt !== null && !Es(); ) zd(xt);
  }
  function zd(e) {
    var t = Hd(e.alternate, e, en);
    e.memoizedProps = e.pendingProps, t === null ? Vd(e) : xt = t, dl.current = null;
  }
  function Vd(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = kp(n, t, en), n !== null) {
          xt = n;
          return;
        }
      } else {
        if (n = yp(n, t), n !== null) {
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
  function Ti(e, t, n) {
    var s = et, l = ln.transition;
    try {
      ln.transition = null, et = 1, Cp(e, t, n, s);
    } finally {
      ln.transition = l, et = s;
    }
    return null;
  }
  function Cp(e, t, n, s) {
    do
      ar();
    while (ii !== null);
    if ((Qe & 6) !== 0) throw Error(o(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(o(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var d = n.lanes | n.childLanes;
    if (am(e, d), e === Tt && (xt = Tt = null, Lt = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || pa || (pa = !0, Gd(pe, function() {
      return ar(), null;
    })), d = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || d) {
      d = ln.transition, ln.transition = null;
      var p = et;
      et = 1;
      var g = Qe;
      Qe |= 4, dl.current = null, xp(e, n), Pd(n, e), Gm(xo), _s = !!go, xo = go = null, e.current = n, jp(n), Wa(), Qe = g, et = p, ln.transition = d;
    } else e.current = n;
    if (pa && (pa = !1, ii = e, va = l), d = e.pendingLanes, d === 0 && (ni = null), Vn(n.stateNode), Yt(e, ft()), t !== null) for (s = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], s(l.value, { componentStack: l.stack, digest: l.digest });
    if (ma) throw ma = !1, e = ml, ml = null, e;
    return (va & 1) !== 0 && e.tag !== 0 && ar(), d = e.pendingLanes, (d & 1) !== 0 ? e === pl ? es++ : (es = 0, pl = e) : es = 0, Zn(), null;
  }
  function ar() {
    if (ii !== null) {
      var e = _u(va), t = ln.transition, n = et;
      try {
        if (ln.transition = null, et = 16 > e ? 16 : e, ii === null) var s = !1;
        else {
          if (e = ii, ii = null, va = 0, (Qe & 6) !== 0) throw Error(o(331));
          var l = Qe;
          for (Qe |= 4, je = e.current; je !== null; ) {
            var d = je, p = d.child;
            if ((je.flags & 16) !== 0) {
              var g = d.deletions;
              if (g !== null) {
                for (var C = 0; C < g.length; C++) {
                  var F = g[C];
                  for (je = F; je !== null; ) {
                    var Y = je;
                    switch (Y.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Xr(8, Y, d);
                    }
                    var q = Y.child;
                    if (q !== null) q.return = Y, je = q;
                    else for (; je !== null; ) {
                      Y = je;
                      var W = Y.sibling, ve = Y.return;
                      if (Td(Y), Y === F) {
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
                  Xr(9, d, d.return);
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
            var O = p.child;
            if ((p.subtreeFlags & 2064) !== 0 && O !== null) O.return = p, je = O;
            else e: for (p = M; je !== null; ) {
              if (g = je, (g.flags & 2048) !== 0) try {
                switch (g.tag) {
                  case 0:
                  case 11:
                  case 15:
                    da(9, g);
                }
              } catch (Me) {
                pt(g, g.return, Me);
              }
              if (g === p) {
                je = null;
                break e;
              }
              var te = g.sibling;
              if (te !== null) {
                te.return = g.return, je = te;
                break e;
              }
              je = g.return;
            }
          }
          if (Qe = l, Zn(), Nt && typeof Nt.onPostCommitFiberRoot == "function") try {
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
  function Kd(e, t, n) {
    t = nr(n, t), t = od(e, t, 1), e = ei(e, t, 1), t = Vt(), e !== null && (Er(e, 1, t), Yt(e, t));
  }
  function pt(e, t, n) {
    if (e.tag === 3) Kd(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        Kd(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof s.componentDidCatch == "function" && (ni === null || !ni.has(s))) {
          e = nr(n, e), e = ld(t, e, 1), t = ei(t, e, 1), e = Vt(), t !== null && (Er(t, 1, e), Yt(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Tp(e, t, n) {
    var s = e.pingCache;
    s !== null && s.delete(t), t = Vt(), e.pingedLanes |= e.suspendedLanes & n, Tt === e && (Lt & n) === n && (St === 4 || St === 3 && (Lt & 130023424) === Lt && 500 > ft() - hl ? Ci(e, 0) : fl |= n), Yt(e, t);
  }
  function Ud(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Cs, Cs <<= 1, (Cs & 130023424) === 0 && (Cs = 4194304)));
    var n = Vt();
    e = Ln(e, t), e !== null && (Er(e, t, n), Yt(e, n));
  }
  function Mp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Ud(e, n);
  }
  function bp(e, t) {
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
    s !== null && s.delete(t), Ud(e, n);
  }
  var Hd;
  Hd = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ht.current) Wt = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Wt = !1, vp(e, t, n);
      Wt = (e.flags & 131072) !== 0;
    }
    else Wt = !1, dt && (t.flags & 1048576) !== 0 && Ec(t, Qs, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var s = t.type;
        ua(e, t), e = t.pendingProps;
        var l = Qi(t, $t.current);
        er(t, n), l = Uo(null, t, s, e, l, n);
        var d = Ho();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Gt(s) ? (d = !0, Hs(t)) : d = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Io(t), l.updater = oa, t.stateNode = l, l._reactInternals = t, Xo(t, s, e, n), t = tl(null, t, s, !0, d, n)) : (t.tag = 0, dt && d && To(t), zt(null, t, l, n), t = t.child), t;
      case 16:
        s = t.elementType;
        e: {
          switch (ua(e, t), e = t.pendingProps, l = s._init, s = l(s._payload), t.type = s, l = t.tag = Ap(s), e = pn(s, e), l) {
            case 0:
              t = el(null, t, s, e, n);
              break e;
            case 1:
              t = kd(null, t, s, e, n);
              break e;
            case 11:
              t = fd(null, t, s, e, n);
              break e;
            case 14:
              t = hd(null, t, s, pn(s.type, e), n);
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
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), el(e, t, s, l, n);
      case 1:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), kd(e, t, s, l, n);
      case 3:
        e: {
          if (yd(t), e === null) throw Error(o(387));
          s = t.pendingProps, d = t.memoizedState, l = d.element, Lc(e, t), ea(t, s, null, n);
          var p = t.memoizedState;
          if (s = p.element, d.isDehydrated) if (d = { element: s, isDehydrated: !1, cache: p.cache, pendingSuspenseBoundaries: p.pendingSuspenseBoundaries, transitions: p.transitions }, t.updateQueue.baseState = d, t.memoizedState = d, t.flags & 256) {
            l = nr(Error(o(423)), t), t = gd(e, t, s, n, l);
            break e;
          } else if (s !== l) {
            l = nr(Error(o(424)), t), t = gd(e, t, s, n, l);
            break e;
          } else for (qt = Yn(t.stateNode.containerInfo.firstChild), Zt = t, dt = !0, mn = null, n = Ac(t, null, s, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Xi(), s === l) {
              t = On(e, t, n);
              break e;
            }
            zt(e, t, s, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return $c(t), e === null && _o(t), s = t.type, l = t.pendingProps, d = e !== null ? e.memoizedProps : null, p = l.children, jo(s, l) ? p = null : d !== null && jo(s, d) && (t.flags |= 32), vd(e, t), zt(e, t, p, n), t.child;
      case 6:
        return e === null && _o(t), null;
      case 13:
        return xd(e, t, n);
      case 4:
        return Fo(t, t.stateNode.containerInfo), s = t.pendingProps, e === null ? t.child = Zi(t, null, s, n) : zt(e, t, s, n), t.child;
      case 11:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), fd(e, t, s, l, n);
      case 7:
        return zt(e, t, t.pendingProps, n), t.child;
      case 8:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return zt(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (s = t.type._context, l = t.pendingProps, d = t.memoizedProps, p = l.value, ot(Xs, s._currentValue), s._currentValue = p, d !== null) if (hn(d.value, p)) {
            if (d.children === l.children && !Ht.current) {
              t = On(e, t, n);
              break e;
            }
          } else for (d = t.child, d !== null && (d.return = t); d !== null; ) {
            var g = d.dependencies;
            if (g !== null) {
              p = d.child;
              for (var C = g.firstContext; C !== null; ) {
                if (C.context === s) {
                  if (d.tag === 1) {
                    C = Rn(-1, n & -n), C.tag = 2;
                    var F = d.updateQueue;
                    if (F !== null) {
                      F = F.shared;
                      var Y = F.pending;
                      Y === null ? C.next = C : (C.next = Y.next, Y.next = C), F.pending = C;
                    }
                  }
                  d.lanes |= n, C = d.alternate, C !== null && (C.lanes |= n), Oo(
                    d.return,
                    n,
                    t
                  ), g.lanes |= n;
                  break;
                }
                C = C.next;
              }
            } else if (d.tag === 10) p = d.type === t.type ? null : d.child;
            else if (d.tag === 18) {
              if (p = d.return, p === null) throw Error(o(341));
              p.lanes |= n, g = p.alternate, g !== null && (g.lanes |= n), Oo(p, n, t), p = d.sibling;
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
        return l = t.type, s = t.pendingProps.children, er(t, n), l = an(l), s = s(l), t.flags |= 1, zt(e, t, s, n), t.child;
      case 14:
        return s = t.type, l = pn(s, t.pendingProps), l = pn(s.type, l), hd(e, t, s, l, n);
      case 15:
        return md(e, t, t.type, t.pendingProps, n);
      case 17:
        return s = t.type, l = t.pendingProps, l = t.elementType === s ? l : pn(s, l), ua(e, t), t.tag = 1, Gt(s) ? (e = !0, Hs(t)) : e = !1, er(t, n), sd(t, s, l), Xo(t, s, l, n), tl(null, t, s, !0, e, n);
      case 19:
        return wd(e, t, n);
      case 22:
        return pd(e, t, n);
    }
    throw Error(o(156, t.tag));
  };
  function Gd(e, t) {
    return At(e, t);
  }
  function _p(e, t, n, s) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = s, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function un(e, t, n, s) {
    return new _p(e, t, n, s);
  }
  function jl(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ap(e) {
    if (typeof e == "function") return jl(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Te) return 11;
      if (e === K) return 14;
    }
    return 2;
  }
  function ai(e, t) {
    var n = e.alternate;
    return n === null ? (n = un(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function xa(e, t, n, s, l, d) {
    var p = 2;
    if (s = e, typeof e == "function") jl(e) && (p = 1);
    else if (typeof e == "string") p = 5;
    else e: switch (e) {
      case $:
        return Mi(n.children, l, d, t);
      case P:
        p = 8, l |= 8;
        break;
      case V:
        return e = un(12, n, t, l | 2), e.elementType = V, e.lanes = d, e;
      case X:
        return e = un(13, n, t, l), e.elementType = X, e.lanes = d, e;
      case re:
        return e = un(19, n, t, l), e.elementType = re, e.lanes = d, e;
      case ce:
        return ja(n, l, d, t);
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
          case K:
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
  function Mi(e, t, n, s) {
    return e = un(7, e, s, t), e.lanes = n, e;
  }
  function ja(e, t, n, s) {
    return e = un(22, e, s, t), e.elementType = ce, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function wl(e, t, n) {
    return e = un(6, e, null, t), e.lanes = n, e;
  }
  function Sl(e, t, n) {
    return t = un(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Pp(e, t, n, s, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ya(0), this.expirationTimes = Ya(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ya(0), this.identifierPrefix = s, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function El(e, t, n, s, l, d, p, g, C) {
    return e = new Pp(e, t, n, g, C), t === 1 ? (t = 1, d === !0 && (t |= 8)) : t = 0, d = un(3, null, null, t), e.current = d, d.stateNode = e, d.memoizedState = { element: s, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Io(d), e;
  }
  function Lp(e, t, n) {
    var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Z, key: s == null ? null : "" + s, children: e, containerInfo: t, implementation: n };
  }
  function Wd(e) {
    if (!e) return Xn;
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
      if (Gt(n)) return jc(e, n, t);
    }
    return t;
  }
  function Qd(e, t, n, s, l, d, p, g, C) {
    return e = El(n, s, !0, e, l, d, p, g, C), e.context = Wd(null), n = e.current, s = Vt(), l = ri(n), d = Rn(s, l), d.callback = t ?? null, ei(n, d, l), e.current.lanes = l, Er(e, l, s), Yt(e, s), e;
  }
  function wa(e, t, n, s) {
    var l = t.current, d = Vt(), p = ri(l);
    return n = Wd(n), t.context === null ? t.context = n : t.pendingContext = n, t = Rn(d, p), t.payload = { element: e }, s = s === void 0 ? null : s, s !== null && (t.callback = s), e = ei(l, t, p), e !== null && (yn(e, l, p, d), qs(e, l, p)), p;
  }
  function Sa(e) {
    return e = e.current, e.child ? (e.child.tag === 5, e.child.stateNode) : null;
  }
  function Yd(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Nl(e, t) {
    Yd(e, t), (e = e.alternate) && Yd(e, t);
  }
  function Rp() {
    return null;
  }
  var Jd = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Cl(e) {
    this._internalRoot = e;
  }
  Ea.prototype.render = Cl.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    wa(e, t, null, null);
  }, Ea.prototype.unmount = Cl.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ni(function() {
        wa(null, e, null, null);
      }), t[bn] = null;
    }
  };
  function Ea(e) {
    this._internalRoot = e;
  }
  Ea.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Lu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Gn.length && t !== 0 && t < Gn[n].priority; n++) ;
      Gn.splice(n, 0, e), n === 0 && $u(e);
    }
  };
  function Tl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Na(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Xd() {
  }
  function Op(e, t, n, s, l) {
    if (l) {
      if (typeof s == "function") {
        var d = s;
        s = function() {
          var F = Sa(p);
          d.call(F);
        };
      }
      var p = Qd(t, s, e, 0, null, !1, !1, "", Xd);
      return e._reactRootContainer = p, e[bn] = p.current, Fr(e.nodeType === 8 ? e.parentNode : e), Ni(), p;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof s == "function") {
      var g = s;
      s = function() {
        var F = Sa(C);
        g.call(F);
      };
    }
    var C = El(e, 0, !1, null, null, !1, !1, "", Xd);
    return e._reactRootContainer = C, e[bn] = C.current, Fr(e.nodeType === 8 ? e.parentNode : e), Ni(function() {
      wa(t, C, n, s);
    }), C;
  }
  function Ca(e, t, n, s, l) {
    var d = n._reactRootContainer;
    if (d) {
      var p = d;
      if (typeof l == "function") {
        var g = l;
        l = function() {
          var C = Sa(p);
          g.call(C);
        };
      }
      wa(t, p, e, l);
    } else p = Op(n, t, e, l, s);
    return Sa(p);
  }
  Au = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Sr(t.pendingLanes);
          n !== 0 && (Ja(t, n | 1), Yt(t, ft()), (Qe & 6) === 0 && (sr = ft() + 500, Zn()));
        }
        break;
      case 13:
        Ni(function() {
          var s = Ln(e, 1);
          if (s !== null) {
            var l = Vt();
            yn(s, e, 1, l);
          }
        }), Nl(e, 1);
    }
  }, Xa = function(e) {
    if (e.tag === 13) {
      var t = Ln(e, 134217728);
      if (t !== null) {
        var n = Vt();
        yn(t, e, 134217728, n);
      }
      Nl(e, 134217728);
    }
  }, Pu = function(e) {
    if (e.tag === 13) {
      var t = ri(e), n = Ln(e, t);
      if (n !== null) {
        var s = Vt();
        yn(n, e, t, s);
      }
      Nl(e, t);
    }
  }, Lu = function() {
    return et;
  }, Ru = function(e, t) {
    var n = et;
    try {
      return et = e, t();
    } finally {
      et = n;
    }
  }, Cn = function(e, t, n) {
    switch (t) {
      case "input":
        if (Se(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var s = n[t];
            if (s !== e && s.form === e.form) {
              var l = Ks(s);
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
  }, ys = yl, xr = Ni;
  var $p = { usingClientEntryPoint: !1, Events: [zr, Gi, Ks, hi, gr, yl] }, ts = { findFiberByHostInstance: ki, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Ip = { bundleType: ts.bundleType, version: ts.version, rendererPackageName: ts.rendererPackageName, rendererConfig: ts.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: z.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = js(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: ts.findFiberByHostInstance || Rp, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ta = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ta.isDisabled && Ta.supportsFiber) try {
      rt = Ta.inject(Ip), Nt = Ta;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $p, Jt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Tl(t)) throw Error(o(200));
    return Lp(e, t, null, n);
  }, Jt.createRoot = function(e, t) {
    if (!Tl(e)) throw Error(o(299));
    var n = !1, s = "", l = Jd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (s = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = El(e, 1, !1, null, null, n, !1, s, l), e[bn] = t.current, Fr(e.nodeType === 8 ? e.parentNode : e), new Cl(t);
  }, Jt.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = js(t), e = e === null ? null : e.stateNode, e;
  }, Jt.flushSync = function(e) {
    return Ni(e);
  }, Jt.hydrate = function(e, t, n) {
    if (!Na(t)) throw Error(o(200));
    return Ca(null, e, t, !0, n);
  }, Jt.hydrateRoot = function(e, t, n) {
    if (!Tl(e)) throw Error(o(405));
    var s = n != null && n.hydratedSources || null, l = !1, d = "", p = Jd;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (d = n.identifierPrefix), n.onRecoverableError !== void 0 && (p = n.onRecoverableError)), t = Qd(t, null, e, 1, n ?? null, l, !1, d, p), e[bn] = t.current, Fr(e), s) for (e = 0; e < s.length; e++) n = s[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ea(t);
  }, Jt.render = function(e, t, n) {
    if (!Na(t)) throw Error(o(200));
    return Ca(null, e, t, !1, n);
  }, Jt.unmountComponentAtNode = function(e) {
    if (!Na(e)) throw Error(o(40));
    return e._reactRootContainer ? (Ni(function() {
      Ca(null, null, e, !1, function() {
        e._reactRootContainer = null, e[bn] = null;
      });
    }), !0) : !1;
  }, Jt.unstable_batchedUpdates = yl, Jt.unstable_renderSubtreeIntoContainer = function(e, t, n, s) {
    if (!Na(n)) throw Error(o(200));
    if (e == null || e._reactInternals === void 0) throw Error(o(38));
    return Ca(e, t, n, !1, s);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var af;
function Gp() {
  if (af) return _l.exports;
  af = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (i) {
        console.error(i);
      }
  }
  return r(), _l.exports = Hp(), _l.exports;
}
var of;
function Wp() {
  if (of) return Ma;
  of = 1;
  var r = Gp();
  return Ma.createRoot = r.createRoot, Ma.hydrateRoot = r.hydrateRoot, Ma;
}
var Qp = Wp();
const Yp = (() => {
  const r = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"], i = "CDEFGAB", o = [0, 2, 4, 5, 7, 9, 11], u = [64, 59, 55, 50, 45, 40], c = u.at(-1), f = { pentatonic: 15, "3nps": 17 }, m = 7, h = [
    [[5, 8], [5, 8], [5, 7], [5, 7], [5, 7], [5, 8]],
    [[8, 10], [8, 10], [7, 9], [7, 10], [7, 10], [8, 10]],
    [[10, 12], [10, 13], [9, 12], [10, 12], [10, 12], [10, 12]],
    [[12, 15], [13, 15], [12, 14], [12, 14], [12, 15], [12, 15]],
    [[15, 17], [15, 17], [14, 17], [14, 17], [15, 17], [15, 17]]
  ], k = ["e", "B", "G", "D", "A", "E"], x = ["ohut e", "B", "G", "D", "A", "paksu E"], v = [[0, "1"], [3, "♭3"], [5, "4"], [7, "5"], [10, "♭7"]], y = [[0, "1"], [2, "2"], [4, "3"], [7, "5"], [9, "6"]], j = {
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
      base: y,
      add: [],
      hint: "Kirkas boksi – lisää 2 säveltä, niin syntyy duurimoodi."
    },
    ionian: {
      name: "jooninen",
      base: y,
      add: [[5, "4"], [11, "7"]],
      hint: "Lisäsävelet: 4. ja 7. aste – tavallinen duuri."
    },
    lydian: {
      name: "lyydinen",
      base: y,
      add: [[6, "♯4"], [11, "7"]],
      hint: "Korotettu 4. aste antaa moodille leijuvan sävyn."
    },
    mixolydian: {
      name: "miksolyydinen",
      base: y,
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
  }, b = 0, E = S.rail, N = 42, A = 54, D = 34, H = 11, z = (b + E) / 2, B = N + (u.length - 1) * D + 30, Z = (ne) => E + ne * A, $ = (ne) => ne === 0 ? z : Z(ne) - A / 2, P = (ne) => N + ne * D;
  let V = 0;
  function G({ count: ne, cell: ae, row: oe, firstY: we, dimmed: Ae = [] }) {
    const ye = S.rail, ge = ye + ne * ae, Se = we - oe * 0.46, $e = we + oe * 5.46, Pe = (Fe) => ye + (Fe - 0.5) * ae, Be = "neck-" + ++V;
    let We = `<defs><linearGradient id="${Be}-wood" x2="0" y2="1"><stop stop-color="#2b3f48"/><stop offset=".52" stop-color="${S.wood}"/><stop offset="1" stop-color="#142731"/></linearGradient>
      <linearGradient id="${Be}-nut"><stop stop-color="#938771"/><stop offset=".35" stop-color="#eee1c4"/><stop offset=".7" stop-color="${S.nut}"/><stop offset="1" stop-color="#998d76"/></linearGradient></defs>
      <rect x="${ye}" y="${Se}" width="${ne * ae}" height="${$e - Se}" rx="3" fill="url(#${Be}-wood)" stroke="#728895" stroke-opacity=".42"/>`;
    for (let Fe = 1; Fe <= ne; Fe++) {
      const Je = ye + Fe * ae, st = Fe % 12 === 0;
      We += `<text x="${Pe(Fe)}" y="${Se - 10}" fill="${st ? "#e7c78e" : "#afc1c9"}" font-size="${st ? 13 : 12}" font-weight="${st ? 750 : 550}" text-anchor="middle">${Fe}</text>
        <line x1="${Je}" y1="${Se}" x2="${Je}" y2="${$e}" stroke="${S.wire}" stroke-width="2" opacity=".57"/>`;
    }
    We += `<rect x="${ye}" y="${Se}" width="4" height="${$e - Se}" rx="1.5" fill="url(#${Be}-nut)"/>`;
    for (const Fe of S.markers.filter((Je) => Je <= ne))
      for (const Je of Fe % 12 ? [2.5] : [1.5, 3.5])
        We += `<circle cx="${Pe(Fe)}" cy="${we + Je * oe}" r="6" fill="#a5bdc6" opacity=".28"/>`;
    return k.forEach((Fe, Je) => {
      const st = we + Je * oe;
      We += `<line x1="${ye}" x2="${ge}" y1="${st}" y2="${st}" stroke="${S.string}" stroke-width="${1 + Je * 0.32}" opacity="${Ae[Je] ? ".35" : 0.49 + Je * 0.06}"/>`;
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
    const we = ae + (oe ? 1 : 0), Ae = h[we % h.length], ye = Math.min(...Ae.map(([Be]) => Be)), ge = Math.max(...Ae.map(([, Be]) => Be));
    let Pe = (ne - c % 12 + 12) % 12 - (oe ? 8 : 5) + 12 * Math.floor(we / h.length);
    return ye + Pe < 0 && (Pe += 12), ge + Pe > f.pentatonic && (Pe -= 12), {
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
  function K(ne, ae) {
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
    return Te(ne).length === m;
  }
  function ce(ne, ae, oe) {
    const we = de(ae);
    ne.querySelector('[value="3nps"]').disabled = !we, ne.value = we ? oe ?? "3nps" : "pentatonic";
  }
  function Q(ne, ae, oe, we, Ae) {
    const ye = Te(ae).map(([ge]) => ge);
    return we.map((ge) => {
      const Se = ge - 1, $e = oe === "3nps" ? re(ne, Se, ye) : X(ne, Se, ae.base === y), Pe = Ae === void 0 ? [$e] : K($e, Ae);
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
    const oe = ne === "3nps" ? m : h.length;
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
  function w(ne, ae) {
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
  function U(ne, { frets: ae, barre: oe }, we) {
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
      scaleId: Object.hasOwn(j, Ae) ? Ae : ae
    };
  }
  function be(ne, ae, oe) {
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
    const nt = u.map((ue, he) => !!Se && Se[he] === null), _t = !!Se && Fe !== null, I = x.filter((ue, he) => nt[he]).reverse(), fe = Pe + ". " + oe + " nauhaa. Vapaat kielet satulan vasemmalla puolella." + (I.length ? " Soittamatta jäävät kielet: " + I.join(", ") + "." : "");
    let se = '<svg viewBox="0 0 ' + st + " " + B + '" style="min-width:' + Ot + 'px" xmlns="http://www.w3.org/2000/svg" role="' + (We ? "group" : "img") + '" aria-label="' + fe + '">';
    if (se += G({
      count: oe,
      cell: A,
      row: D,
      firstY: N,
      dimmed: nt.map((ue) => ue && !_t)
    }), we.forEach(({ number: ue, positions: he }) => {
      he.forEach((xe) => {
        const Oe = xe.partial ? "box-highlight box-partial" : "box-highlight";
        se += '<g class="' + Oe + '" data-box="' + ue + '" aria-hidden="true">';
        const tt = xe.strings.find((Et) => Et.length), vt = ($(tt[0]) + $(tt.at(-1))) / 2;
        se += '<text class="box-number" x="' + vt + '" y="' + (B - 2) + '">' + ue + "</text>", xe.strings.forEach((Et, Cn) => {
          if (!Et.length) return;
          const nn = $(Et[0]) - 16, Bt = $(Et.at(-1)) - $(Et[0]) + 32;
          se += '<rect class="box-band" x="' + nn + '" y="' + (P(Cn) - 14) + '" width="' + Bt + '" height="28" rx="14"/>';
        }), se += "</g>";
      });
    }), u.forEach((ue, he) => {
      const xe = P(he);
      nt[he] && !_t ? se += '<text class="muted-mark" x="' + z + '" y="' + (xe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>' : nt[he] && Fe === 0 || (se += '<line x1="' + (b + 4) + '" y1="' + xe + '" x2="' + (E - 4) + '" y2="' + xe + '" stroke="#8b809d" stroke-dasharray="3 3"/>'), se += '<text x="7" y="' + (xe + 4) + '" font-size="14" fill="#efeaff" text-anchor="middle">' + k[he] + "</text>";
    }), Se && $e && $e.fret >= 1 && $e.fret <= oe) {
      const ue = P($e.from), he = P($e.to), xe = Math.min(ue, he) - 6, Oe = Math.max(ue, he) + 6;
      se += '<rect class="barre-indicator" x="' + ($($e.fret) - 7) + '" y="' + xe + '" width="14" height="' + (Oe - xe) + '" rx="7" fill="#d5b5ff" opacity=".53"/>';
    }
    return We && (se += '<g class="fret-targets">', u.forEach((ue, he) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = xe ? x[he] + "-kieli, " + xe + ". nauha" : "vapaa " + x[he] + "-kieli", tt = xe ? A : E;
        se += '<rect class="fret-target" role="button" tabindex="0" data-string="' + he + '" data-fret="' + xe + '" data-midi="' + (ue + xe) + '" aria-label="' + Oe + '" x="' + ($(xe) - tt / 2) + '" y="' + (P(he) - D / 2) + '" width="' + tt + '" height="' + D + '" fill="transparent"/>';
      }
    }), se += "</g>"), (Be ?? []).forEach(({ string: ue, fret: he, label: xe, kind: Oe }) => {
      se += '<g class="octave-note octave-' + Oe + '">', se += '<circle cx="' + $(he) + '" cy="' + P(ue) + '" r="' + H + '"/>', se += '<text x="' + $(he) + '" y="' + (P(ue) + 3.5) + '" font-size="' + (xe.length > 1 ? 9.5 : 11) + '" font-weight="700" text-anchor="middle">' + xe + "</text>", se += "</g>";
    }), Se && (se += '<g class="grip-notes">'), (Be ? [] : u).forEach((ue, he) => {
      for (let xe = 0; xe <= oe; xe++) {
        const Oe = (ue + xe) % 12;
        if (!(Oe in Ve) || Se && Se[he] !== xe || Ae && !at.some(({ strings: Bt }) => {
          const Tn = Bt[he];
          return Tn.length > 0 && xe >= Tn[0] && xe <= Tn.at(-1);
        })) continue;
        const tt = Ve[Oe], vt = tt.deg === "1", Et = tt.added ? "#f0a13c" : vt ? "#4b2fd6" : "#6d4aff", Cn = tt.added ? "#1a1430" : "#fff";
        tt.deg === ge && (se += '<circle class="focus-note" cx="' + $(xe) + '" cy="' + P(he) + '" r="14.5"/>');
        const nn = Se ? ' data-string="' + (he + 1) + '" data-fret="' + xe + '" data-degree="' + tt.deg + '"' : "";
        se += "<circle" + nn + ' cx="' + $(xe) + '" cy="' + P(he) + '" r="' + H + '" fill="' + Et + '" stroke="' + (vt ? "#fff" : "#1a1430") + '" stroke-width="' + (vt ? 2.5 : 1) + '"/>', se += '<text x="' + $(xe) + '" y="' + (P(he) + 3.5) + '" font-size="' + (tt.deg.length > 1 ? 9.5 : 11) + '" font-weight="700" fill="' + Cn + '" text-anchor="middle">' + tt.deg + "</text>";
      }
    }), Se && (se += "</g>"), _t && nt.forEach((ue, he) => {
      if (!ue) return;
      const xe = $(Fe), Oe = P(he);
      se += '<g class="muted-mark grip-mute" data-string="' + (he + 1) + '" data-fret="' + Fe + '">', se += '<circle cx="' + xe + '" cy="' + Oe + '" r="9" fill="' + (Fe === 0 ? "#2a2338" : "#231a12") + '"/>', se += '<text x="' + xe + '" y="' + (Oe + 6) + '" font-size="18" font-weight="700" fill="#efeaff" text-anchor="middle">×</text>', se += "</g>";
    }), se += "</svg>", se;
  }
  return {
    neckStyle: S,
    neckSurface: G,
    STRING_NAMES: k,
    CHROM: r,
    OPEN_PITCHES: u,
    PENT_MAJ: y,
    SCALES: j,
    noteName: me,
    scaleNotes: Te,
    scaleTriads: T,
    triadGrips: w,
    chordGrip: _e,
    renderChordDiagram: U,
    selectionFromURL: ie,
    selectionHref: be,
    renderBoard: De,
    BOX_FRETS: f,
    supportsThreeNoteBoxes: de,
    syncBoxSystem: ce,
    fingeringBoxes: Q,
    boxOptions: J,
    revealPositions: le
  };
})();
globalThis.MusicMapFretboard = Yp;
function Ll(r) {
  return 440 * Math.pow(2, (r - 69) / 12);
}
function Jp(r) {
  return 69 + 12 * Math.log2(r / 440);
}
function Xp(r) {
  const i = Jp(r), o = Math.round(i), u = (i - o) * 100;
  return { midi: o, cents: u };
}
const Ke = globalThis.MusicMapFretboard, Ye = (r) => (r % 12 + 12) % 12, Zp = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], qp = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], ze = (r, i = !1, o = !1) => (i ? qp : Zp)[Ye(r)] + (o ? Math.floor(r / 12) - 1 : ""), ci = (r) => Ke.CHROM[Ye(r)], us = (r, i, o) => Ke.noteName(Ye(r), i, o);
function ev(r, i) {
  const o = Math.floor(r / 12) - 1;
  return i[0] === "B" && Ye(r) < 2 ? o - 1 : i[0] === "C" && Ye(r) > 9 ? o + 1 : o;
}
const tn = ["ohut E", "B", "G", "D", "A", "paksu E"], gu = ["ohuelta E-kieleltä", "B-kieleltä", "G-kieleltä", "D-kieleltä", "A-kieleltä", "paksulta E-kieleltä"], nh = ["ohuella E-kielellä", "B-kielellä", "G-kielellä", "D-kielellä", "A-kielellä", "paksulla E-kielellä"], tv = ["ohuen E-kielen", "B-kielen", "G-kielen", "D-kielen", "A-kielen", "paksun E-kielen"], Li = (r) => r === 0 ? "vapaa kieli" : `${r}. nauha`, Ge = (r, i) => ({ string: r, fret: i, midi: Ke.OPEN_PITCHES[r] + i });
function kr(r, i, o) {
  return [...r].sort((u, c) => u - c).flatMap((u) => Array.from({ length: Math.max(0, o - i + 1) }, (c, f) => Ge(u, i + f)));
}
const qe = (r) => `${r.string}:${r.fret}`, Pi = {
  maj: { name: "Duuri", suffix: "", tones: [[0, "1"], [4, "3"], [7, "5"]] },
  min: { name: "Molli", suffix: "m", tones: [[0, "1"], [3, "♭3"], [7, "5"]] },
  dom7: { name: "Dominanttiseptimi", suffix: "7", tones: [[0, "1"], [4, "3"], [7, "5"], [10, "♭7"]] }
}, ih = (r, i) => i === "maj" ? `${ci(r)}-duurisointu` : i === "min" ? `${ci(r)}-mollisointu` : `${ci(r)}7-sointu`, cs = [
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
], lf = {
  C: { root: 0, frets: [0, 1, 0, 2, 3, null] },
  A: { root: 9, frets: [0, 2, 2, 2, 0, null] },
  G: { root: 7, frets: [3, 0, 0, 0, 2, 3] },
  E: { root: 4, frets: [0, 0, 1, 2, 2, 0] },
  D: { root: 2, frets: [2, 3, 2, 0, null, null] }
};
function rh(r, i) {
  const o = lf[i] ?? lf.E, u = Ye(r - o.root);
  return o.frets.flatMap((c, f) => c === null ? [] : [Ge(f, c + u)]);
}
const Jl = "writes", sh = "writeRevision", ah = "writeId", xu = 2e3, nv = 5e3;
let bi;
function oh() {
  if (bi) return bi;
  const r = new Promise((i, o) => {
    let u = !0;
    const c = () => {
      u = !1, clearTimeout(m);
    }, f = (k) => {
      c(), o(new Error(k));
    }, m = setTimeout(() => f("Selaintietokanta ei vastannut."), xu), h = () => f("Selaintietokantaa ei voitu avata turvallista kirjoitusta varten.");
    try {
      const k = indexedDB.open("musiikin-kartta:tallennusjarjestys", 2);
      k.onupgradeneeded = (x) => {
        u ? x.oldVersion === 0 && k.result.createObjectStore(Jl) : k.transaction?.abort();
      }, k.onsuccess = () => {
        const x = k.result;
        if (!u) {
          x.close();
          return;
        }
        c(), x.onversionchange = x.onclose = () => {
          x.close(), bi === r && (bi = void 0);
        }, i(x);
      }, k.onerror = k.onblocked = h;
    } catch {
      h();
    }
  });
  return bi = r, r.catch(() => {
    bi === r && (bi = void 0);
  }), r;
}
function ds(r) {
  try {
    const i = JSON.parse(r ?? "null"), o = i?.[sh];
    return {
      version: i?.version,
      id: i?.[ah],
      revision: Number.isSafeInteger(o) && o > 0 ? o : void 0
    };
  } catch {
    return {};
  }
}
function iv(r, i, o) {
  return i === void 0 ? r : { ...r, [sh]: i, [ah]: o };
}
function rv(r) {
  return r ? "revision" in r ? { last: { ...r, version: ds(r.raw ?? null).version } } : r : {};
}
function Pa(r, i) {
  return r.revision === i.revision && r.id === i.id;
}
function Ai() {
  return new Error("Selaintietokannan kirjoitusta ei voitu vahvistaa.");
}
function lh(r, i, o, u) {
  return new Promise((c, f) => {
    const m = o - Date.now();
    if (m <= 0) {
      f(Ai());
      return;
    }
    const h = r.transaction(Jl, "readwrite", { durability: "strict" });
    let k = !0, x;
    const v = () => {
      k = !1, clearTimeout(j);
    }, y = (S) => {
      if (k) {
        v();
        try {
          h.abort();
        } catch {
        }
        f(S);
      }
    }, j = setTimeout(() => y(Ai()), m);
    h.oncomplete = () => {
      k && (v(), c(x));
    }, h.onabort = () => {
      k && (v(), f(h.error ?? Ai()));
    };
    try {
      const S = h.objectStore(Jl), b = S.get(i);
      b.onsuccess = () => {
        if (k) {
          if (Date.now() >= o) {
            y(Ai());
            return;
          }
          try {
            x = u(rv(b.result), S);
          } catch (E) {
            y(E);
          }
        }
      };
    } catch (S) {
      y(S);
    }
  });
}
class pr extends Error {
}
async function uh(r, i) {
  const o = r.getItem(i);
  if (o === null) return { raw: o, digest: null };
  const u = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(o)), c = Array.from(new Uint8Array(u), (f) => f.toString(16).padStart(2, "0")).join("");
  return { raw: o, digest: c };
}
function ch(r, i) {
  const o = ds(i);
  if (r.intent) {
    if (Pa(r.intent, o)) return i;
    throw new pr();
  }
  const u = r.last;
  if (!u || Pa(u, o)) return i;
  if (u.raw !== void 0 && Pa(u, ds(u.raw)) && i === u.predecessor) return u.raw;
  throw new pr();
}
function sv(r, i, o) {
  return i === r.raw || i === null || o === r.predecessor;
}
async function Xl(r, i) {
  for (; ; )
    try {
      return await i();
    } catch (o) {
      if (!(o instanceof pr)) throw o;
      if (Date.now() + 25 >= r)
        throw new Error("Selaintallennuksen tilaa ei voitu varmistaa. Eriävää kopiota ei korvattu.");
      await new Promise((u) => setTimeout(u, 25));
    }
}
async function Zl(r, i, o, u) {
  const c = await uh(o, i).catch(() => {
  });
  return lh(r, i, u, (f, m) => {
    const h = f.confirmed;
    if (!h) {
      if (!c) throw Ai();
      const v = o.getItem(i), y = ch(f, v);
      return { raw: y, mirrored: y === v };
    }
    const k = { raw: h.raw, mirrored: !1 };
    if (!c) return k;
    const x = o.getItem(i);
    if (x !== h.raw) {
      if (x !== c.raw) throw new pr();
      if (!sv(h, x, c.digest)) return k;
      try {
        o.setItem(i, h.raw);
      } catch {
        return k;
      }
    }
    return h.mirrored || m.put({ confirmed: { ...h, mirrored: !0 } }, i), { ...k, mirrored: !0 };
  });
}
function av(r, i, o) {
  return dh(r, async () => {
    const u = await oh(), c = Date.now() + xu;
    return Xl(c, () => Zl(u, r, i, c));
  }, o);
}
function ov(r, i, o, u) {
  return dh(r, async () => {
    const c = await oh(), f = Date.now() + xu, m = crypto.randomUUID(), h = await Xl(f, async () => {
      const k = await uh(i, r), x = await lh(c, r, f, (v, y) => {
        const j = i.getItem(r);
        if (j !== k.raw) throw new pr();
        const S = v.confirmed;
        if (S && j !== S.raw) return;
        const b = S ? S.raw : ch(v, j), E = Math.max(S?.revision ?? 0, v.last?.revision ?? 0, ds(b).revision ?? 0) + 1;
        if (!Number.isSafeInteger(E)) throw Ai();
        const N = o(b, E, m);
        if (N === void 0) return { raw: b };
        if (!Pa({ revision: E, id: m }, ds(N))) throw Ai();
        return y.put({ confirmed: { revision: E, id: m, raw: N, predecessor: k.digest, mirrored: !1 } }, r), { raw: N };
      });
      if (x) return x.raw;
      throw await Zl(c, r, i, f), new pr();
    });
    try {
      return await Xl(f, () => Zl(c, r, i, f));
    } catch {
      return { raw: h, mirrored: !1 };
    }
  }, u);
}
async function dh(r, i, o) {
  if (!o) return i();
  const u = new AbortController();
  let c = !1, f;
  try {
    return await new Promise((m, h) => {
      f = setTimeout(() => {
        h(new Error("Selaintallennuksen kirjoitusvuoroa ei saatu.")), u.abort();
      }, nv), o.request(r, { signal: u.signal }, () => {
        if (!u.signal.aborted)
          return c = !0, clearTimeout(f), i().then(m, h);
      }).catch(h);
    });
  } catch (m) {
    if (clearTimeout(f), c || u.signal.aborted) throw m;
    return i();
  }
}
const La = {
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
}, Ua = {
  off: { title: "Testaa osaamistasi", summary: "Vastaus ei näy. Vihjeen saa pyytämällä, ja itse ratkaistut tehtävät tilastoidaan erikseen." },
  always: { title: "Opettele", summary: "Oikea kohta näkyy heti. Tutki otelautaa rauhassa: vastauksia ei lasketa itsenäiseksi osaamiseksi." },
  fade: { title: "Vähennä vihjeitä", summary: "Kolme kysymystä vastaus näkyvissä, kolme apupisteen kanssa ja loput ilman vihjettä." }
}, li = (r, i, o, u) => typeof r == "number" && Number.isFinite(r) ? Math.max(i, Math.min(o, r)) : u, En = (r, i, o) => i.includes(r) ? r : o;
function fs(r) {
  const i = { ...La };
  i.mode = En(r.mode, ["notes", "ear-note", "repeat", "scale", "chord", "caged", "interval"], i.mode), i.strings = Array.isArray(r.strings) ? [...new Set(r.strings.filter((o) => Number.isInteger(o) && o >= 0 && o <= 5))].sort((o, u) => o - u) : i.strings, i.strings.length || (i.strings = [...La.strings]), i.min = Math.round(li(r.min, 0, 24, i.min)), i.max = Math.round(li(r.max, i.min, 24, Math.max(i.min, i.max)));
  for (const o of ["accidentals", "flats", "weak", "advance", "reference"]) typeof r[o] == "boolean" && (i[o] = r[o]);
  return i.check = En(r.check, ["class", "pitch"], i.check), i.input = En(r.input, ["mic", "board"], i.input), i.rounds = [0, 10, 20].includes(r.rounds) ? r.rounds : i.rounds, i.root = Math.round(li(r.root, 0, 11, i.root)), i.scale = typeof r.scale == "string" && Object.hasOwn(Ke.SCALES, r.scale) ? r.scale : i.scale, i.box = Math.round(li(r.box, 0, 5, i.box)), i.order = En(r.order, ["random", "up", "down"], i.order), i.chord = En(r.chord, ["maj", "min", "dom7"], i.chord), i.chordTone = En(r.chordTone, ["build", "random", "1", "3", "5", "7"], i.chordTone), i.chord !== "dom7" && i.chordTone === "7" && (i.chordTone = "build"), i.shape = En(r.shape, ["C", "A", "G", "E", "D"], i.shape), i.intervals = Array.isArray(r.intervals) ? [...new Set(r.intervals.filter((o) => Number.isInteger(o) && o >= 1 && o <= 12))].sort((o, u) => o - u) : i.intervals, i.intervals.length || (i.intervals = [...La.intervals]), i.direction = En(r.direction, ["up", "down", "both"], i.direction), i.hints = En(r.hints, ["off", "always", "fade"], i.hints), i.activity = En(r.activity, ["play", "degree"], i.activity), i.minRms = li(r.minRms, 1e-3, 0.15, i.minRms), i.clarity = li(r.clarity, 0.85, 0.99, i.clarity), i.stability = li(r.stability, 120, 800, i.stability), i.cents = li(r.cents, 10, 45, i.cents), i.device = typeof r.device == "string" ? r.device.slice(0, 256) : "", i;
}
function uf(r, i) {
  const o = new URLSearchParams(r), u = { ...i };
  for (const [c, f] of [["tila", "mode"], ["asteikko", "scale"], ["tarkistus", "check"], ["muoto", "shape"], ["sointu", "chord"], ["jarjestys", "order"], ["vastaus", "input"], ["vihjeet", "hints"], ["tehtava", "activity"], ["sointuaste", "chordTone"], ["suunta", "direction"]])
    o.has(c) && Object.assign(u, { [f]: o.get(c) });
  for (const [c, f] of [["alku", "min"], ["loppu", "max"], ["boksi", "box"], ["kierros", "rounds"]])
    o.has(c) && (u[f] = Number(o.get(c)));
  o.has("kielet") && (u.strings = o.get("kielet").split(",").map((c) => Number(c) - 1)), o.has("intervallit") && (u.intervals = o.get("intervallit").split(",").map(Number));
  for (const [c, f] of [["kromaattinen", "accidentals"], ["alennukset", "flats"], ["kertaus", "weak"], ["vertailu", "reference"]])
    o.has(c) && (u[f] = o.get(c) === "1");
  if (o.has("toonikka")) {
    const c = o.get("toonikka").trim().replace("#", "♯").replace(/^([A-Ga-g])b$/, "$1♭"), f = c.charAt(0).toUpperCase() + c.slice(1), m = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"], h = Math.max(Ke.CHROM.indexOf(f), m.indexOf(f), ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"].indexOf(f));
    h >= 0 && (u.root = h);
  }
  return fs(u);
}
function lv(r) {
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
const Ri = (r) => r.mode === "ear-note" ? "note" : ["scale", "chord"].includes(r.mode) && r.activity === "degree" ? "degree" : r.input, Fn = (r) => r.mode === "scale" && r.order !== "random", fh = (r) => ["note", "degree"].includes(Ri(r)) ? "class" : Fn(r) ? "pitch" : r.check, ba = (r) => Ri(r) === "mic", is = "musiikin-kartta:harjoittelu", ju = 3, ql = () => ({ version: ju, settings: { ...La }, stats: {}, recent: [], sessions: [] }), hh = (r) => `${r.input}:${r.check}:${r.hint ? "guided" : "solo"}:${r.item}`, dn = (r) => typeof r == "number" && Number.isFinite(r) && r >= 0;
function uv(r) {
  return !!r && ["attempts", "correct", "totalMs", "lastSeen"].every((i) => dn(r[i])) && r.correct <= r.attempts && (r.errors === void 0 || dn(r.errors)) && (r.ema === void 0 || dn(r.ema) && r.ema <= 1) && (r.emaMs === void 0 || dn(r.emaMs));
}
function cv(r) {
  return !!r && typeof r.id == "string" && dn(r.count) && dn(r.first) && r.first <= r.count && dn(r.ms) && dn(r.at) && (r.solo === void 0 || dn(r.solo) && r.solo <= r.count) && (r.soloFirst === void 0 || dn(r.soloFirst) && r.soloFirst <= (r.solo ?? r.count));
}
function Rl(r) {
  if (!r) return ql();
  const i = JSON.parse(r);
  if (!i || ![1, 2, 3].includes(i.version) || !i.stats || typeof i.stats != "object" || Array.isArray(i.stats)) throw new Error("Tuntematon tallennusmuoto");
  if (Object.values(i.stats).some((m) => !uv(m))) throw new Error("Virheellisiä tilastoja");
  if (i.recent !== void 0 && (!Array.isArray(i.recent) || i.recent.some((m) => !m || typeof m.id != "string" || !dn(m.ms)))) throw new Error("Virheellisiä tuloksia");
  if (i.sessions !== void 0 && (!Array.isArray(i.sessions) || i.sessions.some((m) => !cv(m)))) throw new Error("Virheellisiä kierroksia");
  const o = i.version < 3, u = fs(i.settings ?? {}), c = o && i.settings?.hints !== "always" && i.settings?.hints !== "off";
  c && (u.hints = "off");
  const f = {
    version: ju,
    settings: u,
    stats: Object.fromEntries(Object.entries(i.stats).map(([m, h]) => [m, { ...h, errors: h.errors ?? 0 }])),
    recent: (i.recent ?? []).slice(-500),
    sessions: (i.sessions ?? []).slice(-200)
  };
  return (c || i.notice === "hints-default") && (f.notice = "hints-default"), dn(i.replacedAt) && (f.replacedAt = i.replacedAt), f;
}
const cf = 2500, dv = 8e3, df = 0.3, hs = (r) => r.ema ?? r.correct / r.attempts, ms = (r) => r.emaMs ?? r.totalMs / r.attempts;
function wu(r) {
  if (!r?.attempts) return null;
  const i = Math.max(0, Math.min(1, 1 - (ms(r) - cf) / (dv - cf)));
  return hs(r) * 0.65 + i * 0.35;
}
function fv(r) {
  return !r || r.attempts < 3 ? 3 : 0.25 + (1 - wu(r)) * 3;
}
class ff {
  constructor(i, o) {
    this.storage = i, this.locks = o;
    try {
      this.show(i?.getItem(is) ?? null);
    } catch {
      this.warn();
    }
    this.loading = this.ordered, this.ready = this.loading ? this.recover().finally(() => {
      this.loading = !1, this.notify();
    }) : Promise.resolve();
  }
  storage;
  locks;
  data = ql();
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
    return [...this.pending.values()].filter(({ failed: i, result: o }) => i && o.at > (this.data.replacedAt ?? -1) && !this.data.recent.some((u) => u.id === o.id)).map(({ result: i, session: o }) => ({ result: i, session: o }));
  }
  show(i) {
    this.data = Rl(i), this.cached = i;
  }
  applyResult(i) {
    this.show(i.raw);
    for (const [o, u] of this.pending)
      (u.result.at <= (this.data.replacedAt ?? -1) || this.data.recent.some((c) => c.id === o)) && this.pending.delete(o);
    this.warning = i.mirrored ? "" : "Selaintallennusta ei voitu vahvistaa. Sisältö on selaintietokannassa. Yhteensopivuuskopio odottaa päivitystä.";
  }
  async recover() {
    try {
      this.storage && this.applyResult(await av(is, this.storage, this.locks));
    } catch {
      this.warn();
    }
  }
  retryStorage() {
    return this.queue = this.queue.then(async () => {
      await this.recover(), this.notify();
    }), this.queue;
  }
  edit(i, o, u = !1) {
    const c = () => {
      const h = o && this.pending.get(o);
      h && (h.failed = !0), this.warn();
    }, f = (h, k, x) => {
      let v;
      try {
        v = Rl(h);
      } catch (j) {
        if (!u) throw j;
        let S;
        try {
          S = JSON.parse(h ?? "null")?.version;
        } catch {
        }
        if (S !== void 0 && S !== 1 && S !== 2 && S !== ju) throw j;
        v = this.data;
      }
      const y = i(v);
      return y && JSON.stringify(iv(y, k, x));
    };
    if (!this.ordered || !this.storage) {
      try {
        const h = f(this.storage?.getItem(is) ?? this.cached);
        h !== void 0 && this.storage ? (this.storage.setItem(is, h), this.show(h)) : h !== void 0 && typeof window > "u" ? this.show(h) : !this.storage && typeof window < "u" && c(), o && (this.storage || typeof window > "u") && this.pending.delete(o);
      } catch {
        c();
      }
      this.notify();
      return;
    }
    const m = this.storage;
    return this.queue = this.queue.then(async () => {
      await this.ready;
      try {
        this.applyResult(await ov(is, m, f, this.locks)), o && this.pending.delete(o);
      } catch {
        c();
      }
      this.notify();
    }), this.queue;
  }
  settings(i, o = this.data.settings) {
    const u = Object.keys(i).filter((f) => JSON.stringify(i[f]) !== JSON.stringify(o[f])), c = Object.fromEntries(u.map((f) => [f, i[f]]));
    return this.edit((f) => ({ ...f, settings: fs({ ...f.settings, ...c }) }));
  }
  dismissNotice() {
    return this.edit((i) => (delete i.notice, i));
  }
  record(i, o) {
    return this.pending.set(i.id, { result: i, session: o?.(this.data.replacedAt) ?? null, failed: !1 }), this.notify(), this.edit((u) => {
      if (i.at <= (u.replacedAt ?? -1) || u.recent.some((k) => k.id === i.id)) return;
      const c = hh(i), f = u.stats[c] ?? { attempts: 0, correct: 0, errors: 0, totalMs: 0 }, m = Number(i.first), h = {
        attempts: f.attempts + 1,
        correct: f.correct + m,
        errors: f.errors + i.errors,
        totalMs: f.totalMs + i.ms,
        lastSeen: i.at,
        ema: f.attempts ? hs(f) + df * (m - hs(f)) : m,
        emaMs: f.attempts ? ms(f) + df * (i.ms - ms(f)) : i.ms
      };
      return Object.defineProperty(u.stats, c, { value: h, writable: !0, configurable: !0, enumerable: !0 }), u.recent = [...u.recent, i].slice(-500), this.putSession(u, o?.(u.replacedAt, u.recent)), u;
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
    const o = Rl(i), u = Date.now();
    return this.edit(() => ({ ...o, replacedAt: u }), void 0, !0);
  }
  /** Poistaa tulokset ja tilastot. Asetukset säilyvät. */
  clearProgress() {
    const i = Date.now();
    return this.edit((o) => ({ ...ql(), settings: o.settings, replacedAt: i }), void 0, !0);
  }
}
const hv = 4e3, hf = 12, mv = 1500;
function pv(r, i) {
  const o = r.left + r.stickyLeft, u = r.right;
  let c = 0;
  if (i.left < o ? c = i.left - o - hf : i.right > u && (c = i.right - u + hf), c === 0) return null;
  const f = Math.max(0, Math.min(r.maxScroll, r.scrollLeft + c));
  return Math.abs(f - r.scrollLeft) < 1 ? null : f;
}
function vv(r, i) {
  return i.right <= r.left + r.stickyLeft || i.left >= r.right;
}
function mh(r, i, o, { stickySelector: u, enabled: c = !0, playback: f } = {}) {
  const m = _.useRef(0), h = _.useRef(!1), k = _.useRef(""), x = _.useRef(0), v = _.useRef(f);
  _.useEffect(() => {
    const y = r.current;
    if (!y || !c) return;
    const j = () => {
      m.current = Date.now() + hv;
    }, S = () => {
      h.current = !0, j();
    }, b = () => {
      h.current && (h.current = !1, j());
    }, E = (N) => {
      ["ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(N.key) && j();
    };
    return y.addEventListener("pointerdown", S, { passive: !0 }), y.addEventListener("touchstart", S, { passive: !0 }), y.addEventListener("wheel", j, { passive: !0 }), y.addEventListener("keydown", E), window.addEventListener("pointerup", b, { passive: !0 }), window.addEventListener("pointercancel", b, { passive: !0 }), window.addEventListener("touchend", b, { passive: !0 }), window.addEventListener("touchcancel", b, { passive: !0 }), () => {
      y.removeEventListener("pointerdown", S), y.removeEventListener("touchstart", S), y.removeEventListener("wheel", j), y.removeEventListener("keydown", E), window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), window.removeEventListener("touchend", b), window.removeEventListener("touchcancel", b);
    };
  }, [r, c]), _.useLayoutEffect(() => {
    const y = f !== void 0 && !!f && f !== v.current;
    v.current = f, y && !h.current && (m.current = 0);
  }, [f]), _.useLayoutEffect(() => {
    f === void 0 && k.current === "" && o !== "" && Date.now() - x.current > mv && !h.current && (m.current = 0), k.current !== "" && o === "" && (x.current = Date.now()), k.current = o;
    const y = r.current;
    if (!y || !c || !o || h.current || Date.now() < m.current) return;
    const j = y.querySelector(i);
    if (!j || u && j.closest(u)) return;
    const S = y.getBoundingClientRect(), b = j.getBoundingClientRect(), E = u ? y.querySelector(u) : null, N = E && getComputedStyle(E).position === "sticky" ? E.getBoundingClientRect().width : 0, A = {
      left: S.left,
      right: S.left + y.clientWidth,
      scrollLeft: y.scrollLeft,
      maxScroll: y.scrollWidth - y.clientWidth,
      stickyLeft: N
    }, D = pv(A, b);
    if (D === null) return;
    const z = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches || vv(A, b);
    typeof y.scrollTo == "function" ? y.scrollTo({ left: D, behavior: z ? "auto" : "smooth" }) : y.scrollLeft = D;
  }, [r, i, o, u, c, f]);
}
const kv = new Set(Ke.neckStyle.markers), yv = Ke.STRING_NAMES;
function eu({ string: r }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "string-label", children: [
    /* @__PURE__ */ a.jsxs("span", { children: [
      r + 1,
      " · ",
      /* @__PURE__ */ a.jsx("strong", { children: yv[r] })
    ] }),
    r === 0 ? /* @__PURE__ */ a.jsx("small", { children: "ohuin" }) : r === 5 ? /* @__PURE__ */ a.jsx("small", { children: "paksuin" }) : null
  ] });
}
const ph = (r) => ({ "--string-thickness": 1.25 + r * 0.45 + "px" }), gv = { answer: "vastaus", anchor: "apupiste", shape: "muodon sävel", wrong: "valintasi, ei oikea", playing: "nyt soi" };
function vh({ min: r, max: i }) {
  return /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
    /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kielet" }),
    Array.from({ length: i - r + 1 }, (o, u) => {
      const c = r + u;
      return /* @__PURE__ */ a.jsxs("th", { scope: "col", className: c === 0 ? "open-fret" : "", children: [
        c,
        c > 0 && c % 12 === 0 ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●●" }) : kv.has(c) ? /* @__PURE__ */ a.jsx("span", { className: "inlay", "aria-hidden": "true", children: "●" }) : null
      ] }, c);
    })
  ] }) });
}
function di({ area: r, marks: i = [], mutedStrings: o = [], disabled: u = !1, onAnswer: c, caption: f = "Otelauta", follow: m = "hints", playback: h }) {
  const { strings: k, min: x, max: v } = r, y = Math.max(1, x), j = Math.max(0, v - y + 1), S = _.useMemo(() => {
    if (!j) return "";
    const P = 46, V = Ke.neckStyle.rail + (y - 1) * P, G = Ke.neckSurface({ count: v, cell: P, row: P, firstY: P / 2 }), me = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${V} 0 ${j * P} ${6 * P}" preserveAspectRatio="none">${G}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(me)}")`;
  }, [y, j, v]), b = { "--cols": j, "--neck-surface": S }, [E, N] = _.useState({ string: Math.min(...k), fret: x }), A = _.useRef(null), D = new Map(i.map((P) => [qe(P), P])), H = i.map((P) => `${qe(P)}${P.kind}`).join(",");
  _.useEffect(() => {
    if (m !== "hints") return;
    const P = A.current, V = P?.querySelector(".target, .anchor");
    P && V && !V.matches("th.open-fret") && (P.scrollLeft += V.getBoundingClientRect().left - P.getBoundingClientRect().left - P.clientWidth / 2 + V.clientWidth / 2);
  }, [H, m]), _.useEffect(() => {
    m === "playing" && A.current && (A.current.scrollLeft = 0);
  }, [m, x, v]);
  const z = i.find((P) => P.kind === "playing");
  mh(A, ".playing", z ? qe(z) : "", { stickySelector: "tbody th", enabled: m === "playing", playback: h });
  const [B, Z] = _.useState({ left: !1, right: !1 });
  _.useEffect(() => {
    const P = A.current;
    if (!P) return;
    const V = () => {
      const me = P.scrollLeft > 2, Te = P.scrollLeft + P.clientWidth < P.scrollWidth - 2;
      Z((X) => X.left === me && X.right === Te ? X : { left: me, right: Te });
    };
    V(), P.addEventListener("scroll", V, { passive: !0 });
    const G = typeof ResizeObserver > "u" ? null : new ResizeObserver(V);
    return G?.observe(P), () => {
      P.removeEventListener("scroll", V), G?.disconnect();
    };
  }, [H, x, v]);
  const $ = k.includes(E.string) && E.fret >= x && E.fret <= v ? E : { string: Math.min(...k), fret: x };
  return /* @__PURE__ */ a.jsxs("div", { className: "fret-wrap" + (B.left ? " more-left" : "") + (B.right ? " more-right" : ""), children: [
    (B.left || B.right) && /* @__PURE__ */ a.jsxs("p", { className: "fret-scroll-hint", children: [
      B.left && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "← " }),
      "Vieritä otelautaa sivusuunnassa: nauhoja on lisää ",
      B.left && B.right ? "molemmilla puolilla" : B.right ? "oikealla" : "vasemmalla",
      B.right && /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: " →" })
    ] }),
    /* @__PURE__ */ a.jsx("div", { ref: A, className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Otelaudan vastausruudukko", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board note-board", style: b, children: [
      /* @__PURE__ */ a.jsxs("caption", { children: [
        f,
        " · ohut e ylhäällä, paksu E alhaalla"
      ] }),
      /* @__PURE__ */ a.jsx(vh, { min: y, max: v }),
      /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((P, V) => /* @__PURE__ */ a.jsxs("tr", { className: k.includes(V) ? "" : "unused", style: ph(V), children: [
        x > 0 && /* @__PURE__ */ a.jsxs("th", { scope: "row", "aria-label": `${V + 1}. kieli: ${tn[V]}${o.includes(V) ? ", ei soiteta" : ""}`, children: [
          /* @__PURE__ */ a.jsx(eu, { string: V }),
          o.includes(V) && /* @__PURE__ */ a.jsx("span", { className: "string-muted", "aria-hidden": "true", children: "×" })
        ] }),
        kr([V], x, v).map((G) => {
          const me = D.get(qe(G)), Te = `${tn[V]}-kieli, ${Li(G.fret)}`, X = G.fret === 0 ? "th" : "td";
          return /* @__PURE__ */ a.jsx(X, { scope: G.fret === 0 ? "row" : void 0, className: `${G.fret === 0 ? "open-fret " : ""}${me ? me.kind === "answer" ? "target" : me.kind : ""}`, children: /* @__PURE__ */ a.jsxs(
            "button",
            {
              type: "button",
              "data-string": V,
              "data-fret": G.fret,
              tabIndex: $.string === V && $.fret === G.fret ? 0 : -1,
              onFocus: () => N(G),
              onKeyDown: (re) => {
                if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(re.key)) return;
                re.preventDefault();
                const K = [...k].sort((le, J) => le - J), de = K.indexOf(V), ce = re.key === "ArrowUp" ? K[Math.max(0, de - 1)] : re.key === "ArrowDown" ? K[Math.min(K.length - 1, de + 1)] : V, Q = re.key === "Home" ? x : re.key === "End" ? v : Math.max(x, Math.min(v, G.fret + (re.key === "ArrowRight" ? 1 : re.key === "ArrowLeft" ? -1 : 0)));
                re.currentTarget.closest("table")?.querySelector(`button[data-string="${ce}"][data-fret="${Q}"]`)?.focus();
              },
              disabled: u || !k.includes(V),
              "aria-label": Te + (me ? `, ${gv[me.kind]}${me.label ? " " + me.label : ""}` : ""),
              onClick: () => c?.(G),
              children: [
                G.fret === 0 && /* @__PURE__ */ a.jsxs("span", { className: "open-string-name", children: [
                  /* @__PURE__ */ a.jsx(eu, { string: V }),
                  o.includes(V) && " ×"
                ] }),
                me ? /* @__PURE__ */ a.jsx("span", { className: "dot", children: me.label || "●" }) : null
              ]
            }
          ) }, G.fret);
        })
      ] }, V)) })
    ] }) })
  ] });
}
function xv({ area: r, stats: i, input: o, check: u, flats: c }) {
  const { strings: f, min: m, max: h } = r, k = `${o}:${u}:solo:notes:`;
  return /* @__PURE__ */ a.jsx("div", { className: "fret-scroll", tabIndex: 0, role: "region", "aria-label": "Harjoiteltujen kohteiden osaamiskartta", children: /* @__PURE__ */ a.jsxs("table", { className: "practice-board mastery", style: { "--cols": h - m + 1 }, children: [
    /* @__PURE__ */ a.jsx("caption", { children: "Osaamiskartta · ohut e ylhäällä, paksu E alhaalla" }),
    /* @__PURE__ */ a.jsx(vh, { min: m, max: h }),
    /* @__PURE__ */ a.jsx("tbody", { children: Ke.OPEN_PITCHES.map((x, v) => /* @__PURE__ */ a.jsxs("tr", { className: f.includes(v) ? "" : "unused", style: ph(v), children: [
      /* @__PURE__ */ a.jsx("th", { scope: "row", "aria-label": `${v + 1}. kieli: ${tn[v]}`, children: /* @__PURE__ */ a.jsx(eu, { string: v }) }),
      kr([v], m, h).map((y) => {
        const j = Object.hasOwn(i, k + qe(y)) ? i[k + qe(y)] : void 0, S = wu(j), b = S === null ? "unseen" : j.attempts < 3 ? "few" : S >= 0.8 ? "strong" : S >= 0.5 ? "growing" : "weak", E = `${tn[v]}-kieli, ${Li(y.fret)}, ${ze(y.midi, c)}`, N = j ? `${Math.round(S * 100)} %, ${j.correct}/${j.attempts} heti oikein, viime aikoina ${Math.round(hs(j) * 100)} % ja ${(ms(j) / 1e3).toFixed(1)} s` : "ei vastauksia";
        return /* @__PURE__ */ a.jsxs("td", { className: `${y.fret === 0 ? "open-fret " : ""}${b}`, title: `${E}: ${N}`, children: [
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: S === null ? "·" : j.attempts < 3 ? "?" : Math.round(S * 100) }),
          /* @__PURE__ */ a.jsxs("span", { className: "sr-only", children: [
            E,
            ": ",
            N
          ] })
        ] }, y.fret);
      })
    ] }, v)) })
  ] }) });
}
const jv = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", Ha = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Pi[r.mode === "caged" ? "maj" : r.chord].tones, kh = (r) => Ke.fingeringBoxes(r.root, Ke.SCALES[r.scale], "pentatonic", [r.box])[0].positions[0];
function Oi(r) {
  if (r.mode === "caged") {
    const i = rh(r.root, r.shape).map((o) => o.fret);
    return { strings: [0, 1, 2, 3, 4, 5], min: Math.min(...i), max: Math.max(...i), fixed: "shape" };
  }
  if (r.mode === "scale" && r.box) {
    const i = kh(r);
    return { strings: r.strings, min: i.start, max: i.end, fixed: "box" };
  }
  return { strings: r.strings, min: r.min, max: r.max, fixed: "" };
}
function wv(r) {
  const i = Oi(r);
  return i.fixed ? { ...i, strings: [0, 1, 2, 3, 4, 5], min: Math.max(0, i.min - 1), max: Math.min(24, i.max + 1) } : i;
}
function vs(r) {
  const i = Oi(r), o = kr(i.strings, i.min, i.max);
  if (r.mode === "notes" || r.mode === "ear-note" || r.mode === "repeat")
    return o.filter((f) => r.accidentals || ![1, 3, 6, 8, 10].includes(Ye(f.midi)));
  if (r.mode === "caged") {
    const f = new Set(rh(r.root, r.shape).map(qe));
    return o.filter((m) => f.has(qe(m)));
  }
  if (r.mode === "interval") return o;
  const u = o.filter((f) => Ha(r).some(([m]) => Ye(f.midi - r.root) === m));
  if (r.mode !== "scale" || !r.box) return u;
  const c = kh(r);
  return u.filter((f) => {
    const m = c.strings[f.string];
    return m.length > 0 && f.fret >= m[0] && f.fret <= m.at(-1);
  });
}
function yh(r, i) {
  return (r.direction === "both" ? ["up", "down"] : [r.direction]).flatMap((u) => r.intervals.map((c) => ({
    iv: c,
    direction: u,
    pairs: i.flatMap((f) => i.filter((m) => m.midi === f.midi + (u === "down" ? -c : c)).map((m) => ({ reference: f, target: m })))
  }))).filter((u) => u.pairs.length);
}
function Sv(r) {
  const i = Ha(r);
  return r.mode !== "chord" || r.chordTone === "random" ? [] : r.chordTone === "build" ? i : i.filter(([, o]) => o.endsWith(r.chordTone));
}
function tu(r) {
  const i = vs(r), o = "Laajenna nauha-aluetta tai valitse lisää kieliä.";
  if (!i.length)
    return r.mode === "scale" ? `Asteikon säveliä ei ole valitulla alueella. ${r.box ? "Valitse lisää kieliä tai toinen boksi." : o}` : r.mode === "chord" ? `Soinnun säveliä ei ole valitulla alueella. ${o}` : r.mode !== "interval" && !r.accidentals ? "Valitulla alueella ei ole luonnollisia säveliä. Laajenna nauha-aluetta, valitse lisää kieliä tai ota mukaan ylennetyt ja alennetut sävelet." : `Valitulla alueella ei ole harjoiteltavia säveliä. ${o}`;
  const u = Sv(r).filter(([c]) => !i.some((f) => Ye(f.midi - r.root) === c));
  return u.length ? `Valitulta alueelta puuttuu soinnun ${u.map(([, c]) => c + ". aste").join(" ja ")}. ${o}` : r.mode === "interval" && !yh(r, i).length ? "Valitulla alueella ei voi soittaa yhtään valituista intervalleista. Laajenna nauha-aluetta tai valitse pienempiä intervalleja." : Fn(r) && new Set(i.map((c) => c.midi)).size < 2 ? `Järjestyksessä soittamiseen tarvitaan vähintään kaksi asteikon säveltä. ${o}` : null;
}
function Ev(r, i) {
  const o = [...new Map([...i].sort((u, c) => u.midi - c.midi || u.string - c.string).map((u) => [u.midi, u])).values()];
  return r.order === "down" ? o.reverse() : o;
}
function gh(r) {
  return Fn(r) ? new Set(vs(r).map((i) => i.midi)).size : r.rounds;
}
function Nv(r, i) {
  return r.hints === "always" ? 2 : r.hints === "fade" ? i <= 3 ? 2 : i <= 6 ? 1 : 0 : 0;
}
function or(r, i, o = Math.random) {
  if (!r.length) throw new Error("Valitulla alueella ei ole harjoiteltavia säveliä. Laajenna aluetta tai vaihda boksia.");
  const u = i.reduce((m, h) => m + h, 0), c = Math.min(0.999999999, Math.max(0, o()));
  if (!(u > 0)) return r[Math.floor(c * r.length)];
  let f = c * u;
  for (let m = 0; m < r.length; m++)
    if (f -= i[m], f < 0) return r[m];
  return r.at(-1);
}
const mf = (r, i) => r.mode === "caged" ? `caged:${r.root}:${r.shape}:${i}` : r.mode === "chord" ? `chord:${r.root}:${r.chord}:${i}:${r.activity}` : `scale:${r.root}:${r.scale}:${i}:${r.activity}`;
function _i(r, i) {
  const o = r.filter((u) => !i(u));
  return o.length ? o : r;
}
function Cv(r, i, o = {}, u, c = Math.random) {
  const f = tu(r);
  if (f) throw new Error(f);
  const m = fh(r), h = Ri(r), k = m === "pitch", x = ($) => r.weak ? fv(o[hh({ input: h, check: m, hint: !1, item: $ })]) : 1, v = ($) => or($, $.map(() => 1), c), y = vs(r), j = { check: m, sound: [], choices: "position" };
  if (r.mode === "notes") {
    const $ = _i(y, (G) => !!u && qe(G) === qe(u.position)), P = or($, $.map((G) => x(`notes:${qe(G)}`)), c), V = ze(P.midi, r.flats, k);
    return {
      ...j,
      position: P,
      midi: P.midi,
      name: V,
      item: `notes:${qe(P)}`,
      prompt: `Etsi ${V} ${gu[P.string]}.`
    };
  }
  if (r.mode === "ear-note") {
    const $ = (me) => `ear-note:${Ye(me.midi)}${r.reference ? ":ref" : ""}`, P = _i(y, (me) => !!u && Ye(me.midi) === Ye(u.midi)), V = or(P, P.map((me) => x($(me))), c), G = r.reference ? 57 + 12 * Math.round((V.midi - 57) / 12) : void 0;
    return {
      ...j,
      position: V,
      midi: V.midi,
      name: ze(V.midi, r.flats),
      item: $(V),
      choices: "note",
      reference: G,
      sound: G === void 0 ? [V.midi] : [G, V.midi],
      prompt: r.reference ? "Kuulet ensin vertailusävelen A ja sitten kysytyn sävelen. Mikä jälkimmäinen sävel on?" : "Mikä sävel soi?"
    };
  }
  if (r.mode === "repeat") {
    const $ = _i(y, (V) => !!u && V.midi === u.midi), P = or($, $.map((V) => x(`repeat:${V.midi}`)), c);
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
    const $ = _i(yh(r, y), (G) => u?.interval === G.iv && u?.direction === G.direction), P = or($, $.map((G) => x(`interval:${G.iv}:${G.direction}`)), c), V = v(_i(P.pairs, (G) => u?.reference === G.reference.midi));
    return {
      ...j,
      position: V.target,
      midi: V.target.midi,
      name: ze(V.target.midi, r.flats, !0),
      item: `interval:${P.iv}:${P.direction}`,
      interval: P.iv,
      direction: P.direction,
      reference: V.reference.midi,
      sound: [V.reference.midi, V.target.midi],
      prompt: `Kuulet ${P.direction === "up" ? "nousevan" : "laskevan"} intervallin. Alkusävel on ${ze(V.reference.midi, r.flats, !0)}. Etsi jälkimmäinen sävel.`
    };
  }
  const S = Ha(r);
  let b, E = 0;
  if (Fn(r)) {
    const $ = Ev(r, y);
    E = $.length, b = $[i % $.length];
  } else {
    const $ = S.filter(([G]) => y.some((me) => Ye(me.midi - r.root) === G)), P = r.mode === "chord" && r.chordTone !== "random" ? r.chordTone === "build" ? [S[i % S.length]] : S.filter(([, G]) => G.endsWith(r.chordTone)) : _i($, ([G]) => u?.interval === G), [V] = or(P, P.map(([G]) => x(mf(r, G))), c);
    b = v(_i(y.filter((G) => Ye(G.midi - r.root) === V), (G) => !!u && qe(G) === qe(u.position)));
  }
  const N = Ye(b.midi - r.root), A = S.find(([$]) => $ === N)[1], D = us(r.root, N, A), H = k ? D + ev(b.midi, D) : D, z = r.mode === "scale" ? `${ci(r.root)}-${Ke.SCALES[r.scale].name}${r.box ? `, boksi ${r.box}` : ""}` : r.mode === "caged" ? `${ci(r.root)}-duurisointu, ${r.shape}-muoto` : ih(r.root, r.chord), B = r.mode !== "caged" && r.activity === "degree", Z = B ? `${z}: mikä aste on ${D}?` : E ? `${z} ${r.order === "up" ? "ylöspäin" : "alaspäin"}, sävel ${i % E + 1}/${E}: ${A}. aste (${H}).` : `${z}: etsi ${A}. aste${k ? ` (${H})` : ""}.`;
  return {
    ...j,
    position: b,
    midi: b.midi,
    name: H,
    item: mf(r, N),
    prompt: Z,
    degree: A,
    interval: N,
    choices: B ? "degree" : "position"
  };
}
function nu(r, i, o) {
  return Number.isInteger(i) && (o === "class" ? Ye(r) === Ye(i) : r === i);
}
function xh(r, i, o) {
  return nu(i.midi, o.midi, i.check) ? r.mode === "notes" ? o.string === i.position.string : jv(r) ? vs(r).some((u) => qe(u) === qe(o)) : !0 : !1;
}
function Tv(r, i) {
  const o = Oi(r);
  return kr(o.strings, o.min, o.max).filter((u) => xh(r, i, u));
}
const Rt = (r, i, o) => ({ ...r, label: i, kind: o }), Mv = (r) => r.charAt(0).toUpperCase() + r.slice(1);
function bv(r, i, o) {
  if (o <= 0) return { marks: [], text: "" };
  const u = o >= 2, c = Oi(r), f = kr(c.strings, c.min, c.max), m = Tv(r, i);
  if (r.mode === "notes") {
    if (u) return { marks: m.map((A) => Rt(A, i.name, "answer")), text: `${i.name} on ${nh[i.position.string]}: ${Li(i.position.fret)}.` };
    const E = f.find((A) => A.string === i.position.string), N = ze(E.midi, r.flats);
    return {
      marks: [Rt(E, N, "anchor")],
      text: `Apupiste: ${tv[E.string]} ${E.fret === 0 ? "vapaa sävel" : E.fret + ". nauhan sävel"} on ${N}. Jokainen nauha nostaa säveltä puoliaskeleen. Vain E–F ja B–C ovat vierekkäisillä nauhoilla.`
    };
  }
  if (r.mode === "ear-note")
    return u ? { marks: [Rt(i.position, i.name, "answer")], text: `Sävel on ${i.name}.` } : { marks: [Rt(i.position, "?", "anchor")], text: `Sävel soi tässä kohdassa: ${tn[i.position.string]}-kieli, ${Li(i.position.fret)}.` };
  if (r.mode === "repeat")
    return u ? { marks: m.map((E) => Rt(E, ze(E.midi, r.flats, i.check === "pitch"), "answer")), text: `Sävel on ${i.name}.` } : { marks: [], text: `Sävel löytyy ${gu[i.position.string]}.` };
  if (r.mode === "interval") {
    const E = ze(i.reference, r.flats, !0), N = f.filter((A) => A.midi === i.reference).map((A) => Rt(A, E, "anchor"));
    return u ? {
      marks: [...N, ...m.map((A) => Rt(A, ze(A.midi, r.flats, !0), "answer"))],
      text: `${Mv(cs[i.interval])} ${i.direction === "up" ? "ylöspäin" : "alaspäin"}: ${E} → ${i.name}.`
    } : { marks: N, text: `Alkusävel ${E} näkyy otelaudalla. Jälkimmäinen sävel on sitä ${i.direction === "up" ? "korkeampi" : "matalampi"}.` };
  }
  const h = vs(r), k = Ha(r), x = (E) => k.find(([N]) => N === Ye(E.midi - r.root))?.[1] ?? "", v = us(r.root, i.interval, i.degree), y = h.filter((E) => Ye(E.midi - r.root) === 0), j = (E) => m.some((N) => qe(N) === qe(E)), S = `${i.degree}. aste on ${v}.`;
  if (r.mode === "caged")
    return u ? { marks: h.map((E) => Rt(E, x(E), j(E) ? "answer" : "shape")), text: S } : { marks: h.map((E) => Rt(E, "", "shape")), text: `${r.shape}-muodon sävelet näkyvät pisteinä. Mikä niistä on ${i.degree}. aste?` };
  const b = r.mode === "scale" ? "asteikon" : "soinnun";
  if (i.choices === "degree") {
    const E = h.filter((N) => Ye(N.midi) === Ye(i.midi));
    return u ? { marks: [...(i.interval === 0 ? [] : y).map((N) => Rt(N, "1", "anchor")), ...E.map((N) => Rt(N, i.degree, "answer"))], text: `${v} on ${i.degree}. aste.` } : i.interval === 0 ? { marks: E.map((N) => Rt(N, v, "shape")), text: `Katso ${b} nimeä: mikä on sen perussävel?` } : {
      marks: [...y.map((N) => Rt(N, "1", "anchor")), ...E.map((N) => Rt(N, v, "shape"))],
      text: `Laske puoliaskeleet lähimmästä perussävelestä (1) sävelen ${v} kohdalle.`
    };
  }
  return u ? { marks: [...y.filter((E) => !j(E)).map((E) => Rt(E, "1", "anchor")), ...m.map((E) => Rt(E, i.degree, "answer"))], text: S } : i.interval === 0 ? { marks: [], text: `1. aste on ${b} perussävel ${ci(r.root)}.` } : { marks: y.map((E) => Rt(E, "1", "anchor")), text: `Apupiste: perussävelet (1). ${i.degree}. aste on ${i.interval} puoliaskelta perussävelen yläpuolella.` };
}
class _v {
  constructor(i, o, u, c = () => performance.now(), f = Math.random) {
    this.settings = i, this.stats = o, this.record = u, this.now = c, this.random = f, this.total = gh(i);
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
      this.question = Cv(this.settings, this.index, this.stats(), this.question, this.random), this.index++, this.errors = 0, this.mismatches = 0, this.pendingMismatch = !1, this.hintLevel = Nv(this.settings, this.index), this.started = this.now(), this.phase = "active";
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
    const f = this.question;
    if (!(o === "degree" ? i === f.interval : o === "note" ? nu(f.midi, i, "class") : o === "board" ? !!u && xh(this.settings, f, u) : nu(f.midi, i, f.check)))
      return o === "mic" ? (this.mismatches++, this.pendingMismatch = !0, "candidate") : (this.errors++, "wrong");
    const h = o === "board" ? u : void 0, k = {
      id: `${this.id}:${this.index}`,
      item: h && this.settings.mode === "notes" ? `notes:${qe(h)}` : f.item,
      mode: this.settings.mode,
      input: o,
      check: f.check,
      expected: f.midi,
      played: i,
      first: this.errors === 0,
      errors: this.errors,
      ms: Math.max(0, this.now() - this.started - Math.max(0, c)),
      hint: this.hintLevel > 0,
      hintLevel: this.hintLevel,
      mismatches: this.mismatches,
      at: Date.now()
    };
    return h ? k.position = qe(h) : this.settings.mode === "notes" && (k.position = qe(f.position)), this.results.push(k), this.record(k), this.phase = "feedback", "correct";
  }
  /** Käyttäjä vahvistaa, että viimeisin eriävä mikrofonihavainto oli oma soittovirhe. */
  confirmWrong() {
    this.phase === "active" && this.pendingMismatch && (this.errors++, this.pendingMismatch = !1);
  }
  stop() {
    this.phase = "done";
  }
}
function iu(r) {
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
const ru = [
  ["notes", "Otelaudan sävelet", "Etsi sävel annetulta kieleltä ja opi kaulan rakenne."],
  ["ear-note", "Tunnista kuultu sävel", "Kuuntele sävel ja valitse sen nimi. Vertailusävel A auttaa kuulemaan välin."],
  ["repeat", "Kuule ja toista", "Kuuntele sävel ja etsi se kitarasta."],
  ["scale", "Pentatoniikka ja asteikot", "Yhdistä asteet, sävelnimet ja sormitusboksit."],
  ["chord", "Sointusävelet", "Rakenna sointu sävel kerrallaan tai etsi yksittäisiä asteita."],
  ["caged", "CAGED", "Etsi duurisoinnun sävelet viidestä siirrettävästä muodosta."],
  ["interval", "Kuule ja toista intervalli", "Kuuntele kaksi säveltä ja etsi niistä jälkimmäinen."]
], cr = (r) => ru.find(([i]) => i === r)?.[1] ?? r;
function Kt({ label: r, children: i }) {
  const o = _.useId();
  return /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
    /* @__PURE__ */ a.jsx("label", { htmlFor: o, children: r }),
    _.cloneElement(i, { id: o })
  ] });
}
function pf({ legend: r, name: i, value: o, options: u, onChange: c, disabled: f }) {
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "choice", disabled: f, children: [
    /* @__PURE__ */ a.jsx("legend", { children: r }),
    /* @__PURE__ */ a.jsx("div", { className: "choice-row", children: u.map((m) => /* @__PURE__ */ a.jsxs("label", { className: m.value === o ? "selected" : "", children: [
      /* @__PURE__ */ a.jsx("input", { type: "radio", name: i, value: m.value, checked: m.value === o, onChange: () => c(m.value) }),
      /* @__PURE__ */ a.jsxs("span", { children: [
        /* @__PURE__ */ a.jsx("strong", { children: m.title }),
        /* @__PURE__ */ a.jsx("small", { children: m.summary })
      ] })
    ] }, m.value)) })
  ] });
}
function vf(r) {
  const i = Oi(r), o = gh(r), u = Ri(r), c = u === "mic" ? "soita kitaralla" : u === "board" ? "vastaa otelaudalta" : u === "note" ? "vastaa sävelnimellä" : "vastaa asteella", f = i.fixed === "shape" ? `${r.shape}-muoto, nauhat ${i.min}–${i.max}` : i.fixed === "box" ? `boksi ${r.box}, nauhat ${i.min}–${i.max}` : `nauhat ${i.min}–${i.max}`, m = i.strings.length === 6 ? "" : ` · kielet ${i.strings.map((h) => h + 1).join(", ")}`;
  return `${Ua[r.hints].title} · ${c} · ${Fn(r) ? `yksi läpisoitto, ${o} säveltä` : o ? `${o} kysymystä` : "vapaa harjoittelu"} · ${f}${m}`;
}
function kf({ s: r, change: i, locked: o, problem: u }) {
  const c = _.useId(), f = (v, y) => i({ ...r, [v]: y }), m = Oi(r), h = Ri(r) === "note" || Ri(r) === "degree", k = ["scale", "chord", "caged"].includes(r.mode), x = ["notes", "ear-note", "repeat"].includes(r.mode);
  return /* @__PURE__ */ a.jsxs("fieldset", { className: "settings", disabled: o, children: [
    /* @__PURE__ */ a.jsx("legend", { children: "Valitse harjoitus" }),
    /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: "Harjoitus", children: /* @__PURE__ */ a.jsx("select", { value: r.mode, onChange: (v) => f("mode", v.target.value), children: ru.map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y }, v)) }) }),
      /* @__PURE__ */ a.jsx("p", { className: "mode-note", children: ru.find(([v]) => v === r.mode)[2] })
    ] }),
    k && /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
      /* @__PURE__ */ a.jsx(Kt, { label: r.mode === "scale" ? "Toonika" : "Soinnun perussävel", children: /* @__PURE__ */ a.jsx("select", { value: r.root, onChange: (v) => f("root", Number(v.target.value)), children: Ke.CHROM.map((v, y) => /* @__PURE__ */ a.jsx("option", { value: y, children: v }, v)) }) }),
      r.mode === "scale" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Asteikko", children: /* @__PURE__ */ a.jsx("select", { value: r.scale, onChange: (v) => f("scale", v.target.value), children: Object.entries(Ke.SCALES).map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Pentatoninen sormitusboksi", children: /* @__PURE__ */ a.jsxs("select", { value: r.box, onChange: (v) => f("box", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Ei boksia · koko valittu alue" }),
          [1, 2, 3, 4, 5].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
            "Boksi ",
            v
          ] }, v))
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelten järjestys", children: /* @__PURE__ */ a.jsxs("select", { value: r.order, onChange: (v) => f("order", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "random", children: "Satunnainen" }),
          /* @__PURE__ */ a.jsx("option", { value: "up", children: "Matalasta korkeaan" }),
          /* @__PURE__ */ a.jsx("option", { value: "down", children: "Korkeasta matalaan" })
        ] }) })
      ] }),
      r.mode === "chord" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Sointutyyppi", children: /* @__PURE__ */ a.jsx("select", { value: r.chord, onChange: (v) => f("chord", v.target.value), children: Object.entries(Pi).map(([v, y]) => /* @__PURE__ */ a.jsx("option", { value: v, children: y.name }, v)) }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Harjoiteltava sointusävel", children: /* @__PURE__ */ a.jsxs("select", { value: r.chordTone, onChange: (v) => f("chordTone", v.target.value), children: [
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
      r.mode === "caged" ? /* @__PURE__ */ a.jsx(Kt, { label: "CAGED-duurimuoto", children: /* @__PURE__ */ a.jsx("select", { value: r.shape, onChange: (v) => f("shape", v.target.value), children: ["C", "A", "G", "E", "D"].map((v) => /* @__PURE__ */ a.jsxs("option", { value: v, children: [
        v,
        "-muoto"
      ] }, v)) }) }) : /* @__PURE__ */ a.jsx(Kt, { label: "Tehtävä", children: /* @__PURE__ */ a.jsxs("select", { value: r.activity, onChange: (v) => f("activity", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "play", children: "Etsi aste otelaudalta" }),
        /* @__PURE__ */ a.jsx("option", { value: "degree", children: "Tunnista sävelen aste" })
      ] }) })
    ] }),
    r.mode === "interval" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
      /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat intervallit" }),
      /* @__PURE__ */ a.jsx("div", { className: "check-row", children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((v) => /* @__PURE__ */ a.jsxs("label", { children: [
        /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.intervals.includes(v), onChange: (y) => f("intervals", y.target.checked ? [...r.intervals, v] : r.intervals.filter((j) => j !== v)) }),
        cs[v]
      ] }, v)) }),
      /* @__PURE__ */ a.jsx("div", { className: "settings-grid", children: /* @__PURE__ */ a.jsx(Kt, { label: "Intervallin suunta", children: /* @__PURE__ */ a.jsxs("select", { value: r.direction, onChange: (v) => f("direction", v.target.value), children: [
        /* @__PURE__ */ a.jsx("option", { value: "both", children: "Nouseva ja laskeva" }),
        /* @__PURE__ */ a.jsx("option", { value: "up", children: "Nouseva" }),
        /* @__PURE__ */ a.jsx("option", { value: "down", children: "Laskeva" })
      ] }) }) })
    ] }),
    /* @__PURE__ */ a.jsx(
      pf,
      {
        legend: "Harjoittelutapa",
        name: `${c}-way`,
        value: r.hints,
        onChange: (v) => f("hints", v),
        options: ["off", "always", "fade"].map((v) => ({ value: v, ...Ua[v] }))
      }
    ),
    h ? /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "input-note", children: "Tässä tehtävässä vastataan painikkeilla. Mikrofonia ei tarvita." }) : /* @__PURE__ */ a.jsx(pf, { legend: "Vastaustapa", name: `${c}-input`, value: r.input, onChange: (v) => f("input", v), options: [
      { value: "board", title: "Napauta otelaudalta", summary: "Vastaa ruudun otelaudalla. Toimii ilman kitaraa ja mikrofonia." },
      { value: "mic", title: "Soita kitaralla", summary: "Mikrofoni tai äänikortti kuuntelee sävelen. Testaa mikrofoni ensin." }
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Lisäasetukset: alue, kierroksen pituus ja tarkistus" }),
      /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
        /* @__PURE__ */ a.jsx(Kt, { label: "Kierroksen pituus", children: /* @__PURE__ */ a.jsxs("select", { value: r.rounds, disabled: Fn(r), onChange: (v) => f("rounds", Number(v.target.value)), children: [
          /* @__PURE__ */ a.jsx("option", { value: "10", children: "10 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "20", children: "20 kysymystä" }),
          /* @__PURE__ */ a.jsx("option", { value: "0", children: "Vapaa harjoittelu" })
        ] }) }),
        !h && /* @__PURE__ */ a.jsx(Kt, { label: "Vastausten tarkistus", children: /* @__PURE__ */ a.jsxs("select", { value: Fn(r) ? "pitch" : r.check, disabled: Fn(r), onChange: (v) => f("check", v.target.value), children: [
          /* @__PURE__ */ a.jsx("option", { value: "class", children: "Sävelnimi · mikä tahansa oktaavi kelpaa" }),
          /* @__PURE__ */ a.jsx("option", { value: "pitch", children: "Tarkka sävelkorkeus · myös oktaavin on täsmättävä" })
        ] }) }),
        /* @__PURE__ */ a.jsx(Kt, { label: "Sävelnimien kirjoitusasu", children: /* @__PURE__ */ a.jsxs("select", { value: String(r.flats), onChange: (v) => f("flats", v.target.value === "true"), children: [
          /* @__PURE__ */ a.jsx("option", { value: "false", children: "Ylennykset · C♯, D♯…" }),
          /* @__PURE__ */ a.jsx("option", { value: "true", children: "Alennukset · D♭, E♭…" })
        ] }) })
      ] }),
      Fn(r) && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Järjestyksessä soitettava asteikko käydään kerran läpi, ja jokaisen sävelen oktaavi tarkistetaan." }),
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
          /* @__PURE__ */ a.jsx(Kt, { label: "Ensimmäinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: "0", max: "24", value: r.min, onChange: (v) => f("min", Number(v.target.value)) }) }),
          /* @__PURE__ */ a.jsx(Kt, { label: "Viimeinen nauha", children: /* @__PURE__ */ a.jsx("input", { type: "number", min: r.min, max: "24", value: r.max, onChange: (v) => f("max", Number(v.target.value)) }) })
        ] })
      ] }),
      m.fixed !== "shape" && /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Harjoiteltavat kielet · 1 = ohut E" }),
        /* @__PURE__ */ a.jsx("div", { className: "check-row", children: tn.map((v, y) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.strings.includes(y), onChange: (j) => f("strings", j.target.checked ? [...r.strings, y] : r.strings.filter((S) => S !== y)) }),
          y + 1,
          " · ",
          v
        ] }, v)) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "check-row", children: [
        x && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.accidentals, onChange: (v) => f("accidentals", v.target.checked) }),
          " Myös ylennetyt ja alennetut sävelet"
        ] }),
        r.mode === "ear-note" && /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.reference, onChange: (v) => f("reference", v.target.checked) }),
          " Soita ensin vertailusävel A"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.weak, onChange: (v) => f("weak", v.target.checked) }),
          " Kysy useammin heikkoja ja vähän harjoiteltuja kohteita"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx("input", { type: "checkbox", checked: r.advance, onChange: (v) => f("advance", v.target.checked) }),
          " Siirry oikean vastauksen jälkeen itse seuraavaan kysymykseen"
        ] })
      ] })
    ] }),
    u && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", "data-testid": "setup-problem", children: u })
  ] });
}
const yf = { otelauta: "ear", asteikot: "scales", soinnut: "chords", kappaleet: "songs" };
function Av(r) {
  return r && Object.hasOwn(yf, r) ? yf[r] : null;
}
const Pv = [
  { id: "ear", number: "01", title: "Sävelkorva ja otelauta", description: "Opettele sävelten sijainnit ja harjoittele musiikkikorvaa lyhyillä peleillä.", example: "Sävelten etsintä · Riffikaiku · Ensikeikka" },
  { id: "scales", number: "02", title: "Skaalat ja moodit", description: "Valitse pentatoniset tai moodit ja etene kuuntelemisesta improvisointiin.", example: "A-mollipentatoninen tai C-jooninen" },
  { id: "chords", number: "03", title: "Soinnut ja musiikin rakenne", description: "Tunnista ensin tavalliset avoimet sointuotteet. Opettele rakenne niiden jälkeen.", example: "Ensimmäinen harjoitus: Tunnista avoin sointu" },
  { id: "songs", number: "04", title: "Kappaleharjoittelu", description: "Soita oikean kappaleen mukana ja säädä mallikitaran sekä laulun kuuluvuutta.", example: "Yksi sointu, kaksi askelta (normaali / akustinen)" }
];
function Lv({ onSelect: r }) {
  return /* @__PURE__ */ a.jsxs("section", { className: "learning-home", "aria-labelledby": "learning-title", children: [
    /* @__PURE__ */ a.jsx("h2", { id: "learning-title", children: "Mitä haluat harjoitella?" }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Valitse yksi polku. Näet vain olennaiset työkalut harjoittelun aloittamiseen." }),
    /* @__PURE__ */ a.jsx("div", { className: "learning-grid", children: Pv.map((i) => /* @__PURE__ */ a.jsxs("button", { type: "button", className: "learning-card", onClick: () => r(i.id), children: [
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
function Rv({ onBack: r, onNotes: i }) {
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
const Ov = { backing: 0.85, guitar: 0.78, vocals: 0.78 }, su = 100, jh = "musiikin-kartta:kappale-aanenvoimakkuus:v1";
function Su(r) {
  if (r === null || r.trim() === "") return su;
  const i = Number(r);
  return Number.isFinite(i) ? Math.round(Math.min(100, Math.max(0, i))) : su;
}
function $v() {
  try {
    return Su(localStorage.getItem(jh));
  } catch {
    return su;
  }
}
function Iv(r) {
  try {
    localStorage.setItem(jh, String(Su(String(r))));
  } catch {
  }
}
function Ol(r, i, o = !0) {
  return o ? Ov[r] * Su(String(i)) / 100 : 0;
}
function wh(r = () => new Audio()) {
  try {
    const i = r();
    return i.volume = 0.5, Math.abs(i.volume - 0.5) < 0.01;
  } catch {
    return !1;
  }
}
const Sh = 0.12, Fv = 2e3, Eh = 3, gf = 1e-3, Dv = Sh, xf = 1500, Bv = 4e3;
function Nh(r) {
  return r.readyState >= Eh && !r.seeking;
}
function Ch(r) {
  return r.every(Nh);
}
function zv(r) {
  let i = 0;
  for (const o of r)
    if (!Nh(o))
      try {
        const u = o.play();
        o.pause(), u && typeof u.catch == "function" && u.catch(() => {
        }), i++;
      } catch {
      }
  return i;
}
function Vv(r, i, o, u = {
  set: (c, f) => setTimeout(c, f),
  clear: (c) => clearTimeout(c)
}) {
  return new Promise((c) => {
    const f = ["loadeddata", "canplay", "canplaythrough", "seeked", "error"];
    let m = !1, h = null;
    const k = u.set(() => x("aikakatkaisu"), i);
    function x(j) {
      if (!m) {
        m = !0, u.clear(k), h !== null && u.clear(h);
        for (const S of r) for (const b of f) S.removeEventListener(b, v);
        c(j);
      }
    }
    function v() {
      o() ? x("ohitettu") : r.some((j) => j.error) ? x("virhe") : Ch(r) && x("valmis");
    }
    const y = () => {
      v(), m || (h = u.set(y, 50));
    };
    for (const j of r) for (const S of f) j.addEventListener(S, v);
    v(), m || (h = u.set(y, 50));
  });
}
function Kv(r, i = !1) {
  return i ? !0 : r.atLoopBoundary || r.drift <= Sh || r.seeking || r.readyState < Eh ? !1 : r.msSinceLastFix >= Fv;
}
const Uv = 1.5, Hv = 0.4, Gv = 0.5;
let au = null, Wv = null;
function Qv(r) {
  return au !== null ? au : (Wv ??= wh()) ? 0 : Hv;
}
class Th {
  constructor(i = Qv()) {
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
  align(i, o, u = !1, c = performance.now(), f = gf) {
    if (o.readyState < 1 || i.readyState < 1 || !u && (o.paused || i.paused) || !u && c < this.holdUntil) return !1;
    const m = o.currentTime - i.currentTime, h = Math.abs(m), k = i.loop && Number.isFinite(i.duration) && Math.abs(h - i.duration) < 0.35, x = this.lastFix.get(o);
    if (!Kv({
      drift: h,
      atLoopBoundary: k,
      seeking: o.seeking,
      readyState: o.readyState,
      msSinceLastFix: x === void 0 ? 1 / 0 : c - x
    }, u)) return !1;
    const v = !i.paused;
    !u && v && x !== void 0 && (this.latency = Math.min(Uv, Math.max(0, this.latency - Gv * m)), au = this.latency);
    let y = i.currentTime + (v ? this.latency : 0);
    if (Number.isFinite(o.duration) && (y = Math.min(y, Math.max(0, o.duration - 0.05))), Math.abs(o.currentTime - y) < Math.max(f, gf)) return !1;
    try {
      o.currentTime = y;
    } catch {
      return !1;
    }
    return v ? this.lastFix.set(o, c) : this.lastFix.delete(o), !0;
  }
}
function Yv(r = globalThis.navigator) {
  return r ? /iPhone|iPad|iPod/.test(r.userAgent) || r.platform === "MacIntel" && r.maxTouchPoints > 1 : !1;
}
function Jv(r = Yv(), i = () => wh()) {
  return r ? "webaudio" : i() ? "element" : "webaudio";
}
function Xv(r = globalThis.navigator) {
  const i = r?.audioSession;
  i && i.type !== "playback" && (i.type = "playback");
}
const Zv = () => {
  const r = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!r) throw new Error("Web Audio API puuttuu");
  return new r();
};
class qv {
  constructor(i = Zv, o = globalThis.navigator) {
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
        Xv(this.nav);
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
const ek = "assets/audio/harjoittelija/am-vamp-without-guitar.mp3", tk = "assets/audio/harjoittelija/am-vamp-electric-guitar.mp3";
function jf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Mh() {
  const r = _.useRef(null), i = _.useRef(null), [o, u] = _.useState(!1), [c, f] = _.useState(!1), [m, h] = _.useState(!1), [k, x] = _.useState(0), [v, y] = _.useState(0), [j, S] = _.useState(""), b = _.useRef(new Th());
  function E(z = !1) {
    const B = r.current, Z = i.current;
    !B || !Z || !Number.isFinite(B.currentTime) || b.current.align(B, Z, z);
  }
  function N() {
    r.current?.pause(), i.current?.pause(), u(!1);
  }
  async function A() {
    const z = r.current, B = i.current;
    if (!(!z || !B)) {
      if (o) {
        N();
        return;
      }
      S(""), B.muted = !c, B.volume = 0.55, z.volume = 0.75, E(!0);
      try {
        await Promise.all(c ? [z.play(), B.play()] : [z.play()]), E(), u(!0);
      } catch {
        N(), S("Ääniraitoja ei voitu käynnistää. Varmista, että molemmat MP3-tiedostot ovat paikallaan.");
      }
    }
  }
  function D(z) {
    const B = r.current, Z = i.current;
    if (!(!B || !Z || !Number.isFinite(z))) {
      B.currentTime = z;
      try {
        Z.currentTime = z;
      } catch {
      }
      x(z);
    }
  }
  function H(z) {
    const B = r.current, Z = i.current;
    if (f(z), !!Z) {
      if (Z.muted = !z, !z) {
        Z.pause();
        return;
      }
      !B || !o || (E(!0), Z.play().catch(() => S("Mallikitaraa ei voitu käynnistää. Kokeile pysäyttää ja soittaa uudelleen.")));
    }
  }
  return _.useEffect(() => {
    const z = () => {
      document.hidden && (r.current?.pause(), i.current?.pause(), u(!1));
    };
    return document.addEventListener("visibilitychange", z), () => {
      document.removeEventListener("visibilitychange", z), r.current?.pause(), i.current?.pause();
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
              onChange: (z) => H(z.target.checked)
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
              onChange: (z) => h(z.target.checked)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: "Soita looppina" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Soita itse taustan päälle. Voit ottaa mallikitaran mukaan ja pois kesken kappaleen." }),
    /* @__PURE__ */ a.jsxs("div", { className: "backing-controls", role: "group", "aria-label": "Am-harjoitustaustan soitin", children: [
      /* @__PURE__ */ a.jsx("button", { type: "button", className: "backing-play", onClick: () => {
        A();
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
          onChange: (z) => D(Number(z.target.value))
        }
      ),
      /* @__PURE__ */ a.jsxs("output", { className: "backing-time", "aria-live": "off", children: [
        jf(k),
        " / ",
        jf(v)
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: r,
        preload: "metadata",
        src: ek,
        loop: m,
        onLoadedMetadata: (z) => y(z.currentTarget.duration),
        onTimeUpdate: (z) => {
          x(z.currentTarget.currentTime), z.currentTarget.paused || E();
        },
        onEnded: () => {
          r.current?.loop || (i.current?.pause(), u(!1), x(v));
        },
        onPause: () => {
          i.current?.pause(), u(!1);
        },
        onError: () => S("Taustaraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-without-guitar.mp3.")
      }
    ),
    /* @__PURE__ */ a.jsx(
      "audio",
      {
        ref: i,
        preload: "metadata",
        src: tk,
        muted: !0,
        loop: m,
        onLoadedMetadata: () => {
          const z = r.current, B = i.current;
          z?.duration && B?.duration && Math.abs(z.duration - B.duration) > 0.15 && S("Ääniraitojen kestot poikkeavat toisistaan. Käytä samaan aikaan vietyjä raitoja.");
        },
        onError: () => S("Mallikitaran ääniraita puuttuu tai sitä ei voida toistaa. Tarkista am-vamp-electric-guitar.mp3.")
      }
    ),
    j && /* @__PURE__ */ a.jsx("p", { className: "backing-error", role: "alert", children: j }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Molemmat raidat etenevät samaan aikaan. Mallikitaran tai loopin voi kytkeä päälle ja pois myös toiston aikana." })
  ] });
}
const nk = /audio\s*session|category/i, ik = /fully active|not active|inactive|focus|detached/i;
function bh(r, i = globalThis.navigator) {
  const o = r;
  if (o?.name !== "InvalidStateError" || !_h(i)) return !1;
  const u = typeof o.message == "string" ? o.message : "";
  return nk.test(u) ? !0 : !ik.test(u);
}
function _h(r) {
  return r?.audioSession;
}
function ou(r, i) {
  try {
    return r.type = i, !0;
  } catch {
    return !1;
  }
}
function Ah(r) {
  try {
    return r.type;
  } catch {
    return "";
  }
}
let Ba = null;
function wf(r) {
  r.ended || (r.ended = !0, Ba === r && (Ba = null), r.page?.removeEventListener?.("pagehide", r.leave), Ah(r.session) === r.expected && ou(r.session, !r.previous || r.previous === "play-and-record" ? "auto" : r.previous));
}
function rk(r = globalThis.navigator, i = globalThis) {
  const o = _h(r);
  if (!o) {
    let m = !1;
    return { retryWithPlayAndRecord: () => !1, release: () => {
      m = !0;
    }, get released() {
      return m;
    } };
  }
  let u = Ba;
  if (!u || u.ended || u.session !== o) {
    const m = { session: o, page: i, previous: Ah(o), expected: "", holders: 0, ended: !1, leave: () => wf(m) };
    i?.addEventListener?.("pagehide", m.leave), u = Ba = m;
  }
  const c = u;
  c.holders++, ou(o, "auto") && (c.expected = "auto");
  let f = !1;
  return {
    retryWithPlayAndRecord: () => f || c.ended || !ou(o, "play-and-record") ? !1 : (c.expected = "play-and-record", !0),
    release: () => {
      f || (f = !0, !c.ended && --c.holders <= 0 && wf(c));
    },
    get released() {
      return f || c.ended;
    }
  };
}
const sk = 4e3;
class $l extends Error {
  name = "MicSetupError";
}
async function ak(r, i) {
  if (!navigator.mediaDevices?.getUserMedia) throw new $l("Mikrofoni tarvitsee HTTPS-yhteyden tai localhost-osoitteen ja sitä tukevan selaimen.");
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
  }, u = rk();
  let c;
  try {
    c = await ok(o, u);
  } catch (m) {
    throw u.release(), m;
  }
  if (u.released)
    throw c.getTracks().forEach((m) => m.stop()), new $l("Mikrofonin avaus keskeytyi, koska sivulta poistuttiin. Avaa mikrofoni uudelleen.");
  let f;
  try {
    if (f = i ? i() : new AudioContext(), f.state !== "running") {
      let v;
      await Promise.race([
        f.resume(),
        new Promise((y, j) => {
          v = setTimeout(() => j(new $l("Äänen käsittely ei käynnistynyt. Napauta painiketta uudelleen tai lataa sivu.")), sk);
        })
      ]).finally(() => clearTimeout(v));
    }
    const m = f.createMediaStreamSource(c), h = f, k = c.getAudioTracks?.()[0] ?? c.getTracks()[0], x = k?.getSettings?.() ?? {};
    return {
      context: f,
      source: m,
      stream: c,
      label: k?.label ?? "",
      deviceId: x.deviceId ?? "",
      channelCount: x.channelCount ?? 1,
      stop: () => {
        c.getTracks().forEach((v) => v.stop()), m.disconnect(), i || h.close().catch(() => {
        }), u.release();
      }
    };
  } catch (m) {
    throw c.getTracks().forEach((h) => h.stop()), i || await f?.close().catch(() => {
    }), u.release(), m;
  }
}
async function ok(r, i) {
  try {
    return await navigator.mediaDevices.getUserMedia(r);
  } catch (o) {
    if (!bh(o) || !i.retryWithPlayAndRecord()) throw o;
    return navigator.mediaDevices.getUserMedia(r);
  }
}
async function lk() {
  return navigator.mediaDevices?.enumerateDevices ? (await navigator.mediaDevices.enumerateDevices()).filter((i) => i.kind === "audioinput" && i.deviceId) : [];
}
var Il, Sf;
function uk() {
  if (Sf) return Il;
  Sf = 1;
  function r(i) {
    if (this.size = i | 0, this.size <= 1 || (this.size & this.size - 1) !== 0)
      throw new Error("FFT size must be a power of two and bigger than 1");
    this._csize = i << 1;
    for (var o = new Array(this.size * 2), u = 0; u < o.length; u += 2) {
      const x = Math.PI * u / this.size;
      o[u] = Math.cos(x), o[u + 1] = -Math.sin(x);
    }
    this.table = o;
    for (var c = 0, f = 1; this.size > f; f <<= 1)
      c++;
    this._width = c % 2 === 0 ? c - 1 : c, this._bitrev = new Array(1 << this._width);
    for (var m = 0; m < this._bitrev.length; m++) {
      this._bitrev[m] = 0;
      for (var h = 0; h < this._width; h += 2) {
        var k = this._width - h - 2;
        this._bitrev[m] |= (m >>> h & 3) << k;
      }
    }
    this._out = null, this._data = null, this._inv = 0;
  }
  return Il = r, r.prototype.fromComplexArray = function(o, u) {
    for (var c = u || new Array(o.length >>> 1), f = 0; f < o.length; f += 2)
      c[f >>> 1] = o[f];
    return c;
  }, r.prototype.createComplexArray = function() {
    const o = new Array(this._csize);
    for (var u = 0; u < o.length; u++)
      o[u] = 0;
    return o;
  }, r.prototype.toComplexArray = function(o, u) {
    for (var c = u || this.createComplexArray(), f = 0; f < c.length; f += 2)
      c[f] = o[f >>> 1], c[f + 1] = 0;
    return c;
  }, r.prototype.completeSpectrum = function(o) {
    for (var u = this._csize, c = u >>> 1, f = 2; f < c; f += 2)
      o[u - f] = o[f], o[u - f + 1] = -o[f + 1];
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
    var o = this._out, u = this._csize, c = this._width, f = 1 << c, m = u / f << 1, h, k, x = this._bitrev;
    if (m === 4)
      for (h = 0, k = 0; h < u; h += m, k++) {
        const N = x[k];
        this._singleTransform2(h, N, f);
      }
    else
      for (h = 0, k = 0; h < u; h += m, k++) {
        const N = x[k];
        this._singleTransform4(h, N, f);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      m = u / f << 1;
      var j = m >>> 2;
      for (h = 0; h < u; h += m)
        for (var S = h + j, b = h, E = 0; b < S; b += 2, E += f) {
          const N = b, A = N + j, D = A + j, H = D + j, z = o[N], B = o[N + 1], Z = o[A], $ = o[A + 1], P = o[D], V = o[D + 1], G = o[H], me = o[H + 1], Te = z, X = B, re = y[E], K = v * y[E + 1], de = Z * re - $ * K, ce = Z * K + $ * re, Q = y[2 * E], le = v * y[2 * E + 1], J = P * Q - V * le, T = P * le + V * Q, w = y[3 * E], ee = v * y[3 * E + 1], ke = G * w - me * ee, _e = G * ee + me * w, U = Te + J, ie = X + T, be = Te - J, De = X - T, ne = de + ke, ae = ce + _e, oe = v * (de - ke), we = v * (ce - _e), Ae = U + ne, ye = ie + ae, ge = U - ne, Se = ie - ae, $e = be + we, Pe = De - oe, Be = be - we, We = De + oe;
          o[N] = Ae, o[N + 1] = ye, o[A] = $e, o[A + 1] = Pe, o[D] = ge, o[D + 1] = Se, o[H] = Be, o[H + 1] = We;
        }
    }
  }, r.prototype._singleTransform2 = function(o, u, c) {
    const f = this._out, m = this._data, h = m[u], k = m[u + 1], x = m[u + c], v = m[u + c + 1], y = h + x, j = k + v, S = h - x, b = k - v;
    f[o] = y, f[o + 1] = j, f[o + 2] = S, f[o + 3] = b;
  }, r.prototype._singleTransform4 = function(o, u, c) {
    const f = this._out, m = this._data, h = this._inv ? -1 : 1, k = c * 2, x = c * 3, v = m[u], y = m[u + 1], j = m[u + c], S = m[u + c + 1], b = m[u + k], E = m[u + k + 1], N = m[u + x], A = m[u + x + 1], D = v + b, H = y + E, z = v - b, B = y - E, Z = j + N, $ = S + A, P = h * (j - N), V = h * (S - A), G = D + Z, me = H + $, Te = z + V, X = B - P, re = D - Z, K = H - $, de = z - V, ce = B + P;
    f[o] = G, f[o + 1] = me, f[o + 2] = Te, f[o + 3] = X, f[o + 4] = re, f[o + 5] = K, f[o + 6] = de, f[o + 7] = ce;
  }, r.prototype._realTransform4 = function() {
    var o = this._out, u = this._csize, c = this._width, f = 1 << c, m = u / f << 1, h, k, x = this._bitrev;
    if (m === 4)
      for (h = 0, k = 0; h < u; h += m, k++) {
        const xe = x[k];
        this._singleRealTransform2(h, xe >>> 1, f >>> 1);
      }
    else
      for (h = 0, k = 0; h < u; h += m, k++) {
        const xe = x[k];
        this._singleRealTransform4(h, xe >>> 1, f >>> 1);
      }
    var v = this._inv ? -1 : 1, y = this.table;
    for (f >>= 2; f >= 2; f >>= 2) {
      m = u / f << 1;
      var j = m >>> 1, S = j >>> 1, b = S >>> 1;
      for (h = 0; h < u; h += m)
        for (var E = 0, N = 0; E <= b; E += 2, N += f) {
          var A = h + E, D = A + S, H = D + S, z = H + S, B = o[A], Z = o[A + 1], $ = o[D], P = o[D + 1], V = o[H], G = o[H + 1], me = o[z], Te = o[z + 1], X = B, re = Z, K = y[N], de = v * y[N + 1], ce = $ * K - P * de, Q = $ * de + P * K, le = y[2 * N], J = v * y[2 * N + 1], T = V * le - G * J, w = V * J + G * le, ee = y[3 * N], ke = v * y[3 * N + 1], _e = me * ee - Te * ke, U = me * ke + Te * ee, ie = X + T, be = re + w, De = X - T, ne = re - w, ae = ce + _e, oe = Q + U, we = v * (ce - _e), Ae = v * (Q - U), ye = ie + ae, ge = be + oe, Se = De + Ae, $e = ne - we;
          if (o[A] = ye, o[A + 1] = ge, o[D] = Se, o[D + 1] = $e, E === 0) {
            var Pe = ie - ae, Be = be - oe;
            o[H] = Pe, o[H + 1] = Be;
            continue;
          }
          if (E !== b) {
            var We = De, Fe = -ne, Je = ie, st = -be, Ot = -v * Ae, at = -v * we, Ve = -v * oe, nt = -v * ae, _t = We + Ot, I = Fe + at, fe = Je + nt, se = st - Ve, ue = h + S - E, he = h + j - E;
            o[ue] = _t, o[ue + 1] = I, o[he] = fe, o[he + 1] = se;
          }
        }
    }
  }, r.prototype._singleRealTransform2 = function(o, u, c) {
    const f = this._out, m = this._data, h = m[u], k = m[u + c], x = h + k, v = h - k;
    f[o] = x, f[o + 1] = 0, f[o + 2] = v, f[o + 3] = 0;
  }, r.prototype._singleRealTransform4 = function(o, u, c) {
    const f = this._out, m = this._data, h = this._inv ? -1 : 1, k = c * 2, x = c * 3, v = m[u], y = m[u + c], j = m[u + k], S = m[u + x], b = v + j, E = v - j, N = y + S, A = h * (y - S), D = b + N, H = E, z = -A, B = b - N, Z = E, $ = A;
    f[o] = D, f[o + 1] = 0, f[o + 2] = H, f[o + 3] = z, f[o + 4] = B, f[o + 5] = 0, f[o + 6] = Z, f[o + 7] = $;
  }, Il;
}
var ck = uk();
const dk = /* @__PURE__ */ Dp(ck);
class ss {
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
    return new ss(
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
    return new ss(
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
    return new ss(i, (o) => Array(o));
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
    this._inputLength = i, this._fft = new dk(mk(2 * i)), this._bufferSupplier = o, this._paddedInputBuffer = this._bufferSupplier(this._fft.size), this._transformBuffer = this._bufferSupplier(2 * this._fft.size), this._inverseBuffer = this._bufferSupplier(2 * this._fft.size);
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
function fk(r) {
  const i = [];
  let o = !1, u = -1 / 0, c = -1;
  for (let f = 1; f < r.length - 1; f++)
    r[f - 1] <= 0 && r[f] > 0 ? (o = !0, c = f, u = r[f]) : r[f - 1] > 0 && r[f] <= 0 ? (o = !1, c !== -1 && i.push(c)) : o && r[f] > u && (u = r[f], c = f);
  return i;
}
function hk(r, i) {
  const [o, u, c] = [r - 1, r, r + 1], [f, m, h] = [i[o], i[u], i[c]], k = f / 2 - m + h / 2, x = -(f / 2) * (u + c) + m * (o + c) - h / 2 * (o + u), v = f * u * c / 2 - m * o * c + h * o * u / 2, y = -x / (2 * k), j = k * y * y + x * y + v;
  return [y, j];
}
class as {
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
    return new as(i, (o) => new Float32Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using {@link Float64Array} buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<Float64Array>}
   */
  static forFloat64Array(i) {
    return new as(i, (o) => new Float64Array(o));
  }
  /**
   * A helper method to create an {@link PitchDetector} using `number[]` buffers.
   *
   * @param inputLength {number} the input array length to support
   * @returns {PitchDetector<number[]>}
   */
  static forNumberArray(i) {
    return new as(i, (o) => Array(o));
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
    this._autocorrelator = new ss(i, o), this._nsdfBuffer = o(i);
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
    const u = fk(this._nsdfBuffer);
    if (u.length === 0)
      return [0, 0];
    const c = Math.max(...u.map((k) => this._nsdfBuffer[k])), f = u.find(
      (k) => this._nsdfBuffer[k] >= this._clarityThreshold * c
    ), [m, h] = hk(
      // @ts-expect-error resultIndex is guaranteed to be defined
      f,
      this._nsdfBuffer
    );
    return [o / m, Math.min(h, 1)];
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
function mk(r) {
  return r--, r |= r >> 1, r |= r >> 2, r |= r >> 4, r |= r >> 8, r |= r >> 16, r++, r;
}
function pk(r) {
  const i = r * 0.17;
  let o = 2048;
  for (; o < i && o < 32768; ) o *= 2;
  return o;
}
const vk = 0.05, kk = 1.5;
class yk {
  constructor(i, o = {}) {
    this.mic = i, this.opts = o;
    const u = i.context, c = pk(u.sampleRate), f = Math.max(1, Math.min(2, i.channelCount ?? 1));
    f > 1 && typeof u.createChannelSplitter == "function" && (this.splitter = u.createChannelSplitter(f), i.source.connect(this.splitter));
    for (let m = 0; m < (this.splitter ? f : 1); m++) {
      const h = u.createAnalyser();
      h.fftSize = c, h.smoothingTimeConstant = 0, this.splitter ? this.splitter.connect(h, m) : i.source.connect(h), this.analysers.push(h), this.buffers.push(new Float32Array(new ArrayBuffer(c * 4)));
    }
    this.shortLength = Math.min(c, Math.max(256, Math.round(u.sampleRate * vk))), this.detector = as.forFloat32Array(c), this.detector.minVolumeDecibels = -60;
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
  gate = new gk();
  onset = new xk();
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
      centsTolerance: f = 35,
      minFreq: m = 70,
      maxFreq: h = 1450,
      onFrame: k,
      onStableNote: x
    } = this.opts, v = this.analysers.map(($, P) => ($.getFloatTimeDomainData(this.buffers[P]), Ef(this.buffers[P], this.buffers[P].length - this.shortLength))), y = v.indexOf(Math.max(...v));
    y !== this.channel && v[y] > (v[this.channel] ?? 0) * kk && (this.channel = y);
    const j = this.buffers[this.channel], S = v[this.channel], b = jk(j, j.length - this.shortLength), E = { rms: S, peak: b, channel: this.channel, levels: v }, N = S < u, A = this.onset.feed(S, i, u);
    if (N && Ef(j, 0) < u) {
      this.gate.feed(null, i, c, !0, !1), k?.({ ...E, status: "silent" });
      return;
    }
    const [D, H] = this.detector.findPitch(j, this.mic.context.sampleRate);
    if (!isFinite(D) || H < o) {
      this.gate.feed(null, i, c, N, A), k?.({ ...E, status: N ? "silent" : "unclear", clarity: isFinite(H) ? H : 0 });
      return;
    }
    if (D < m || D > h) {
      this.gate.feed(null, i, c, N, A), k?.({ ...E, status: "out-of-range", frequency: D, clarity: H });
      return;
    }
    const { midi: z, cents: B } = Xp(D);
    if (Math.abs(B) > f) {
      this.gate.feed(null, i, c, N, A), k?.({ ...E, status: "off-pitch", frequency: D, clarity: H, midi: z, cents: B });
      return;
    }
    k?.({ ...E, status: "pitch", frequency: D, clarity: H, midi: z, cents: B });
    const Z = this.gate.feed(z, i, c, N, A);
    Z !== null && x?.({ midi: z, frequency: D, cents: B, clarity: H, timestamp: i, heldMs: Z.heldMs });
  }
}
class gk {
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
  feed(i, o, u, c, f) {
    if (c ? (this.quietSince ??= o, o - this.quietSince >= this.releaseMs && (this.armed = !0, this.current = null)) : (this.quietSince = null, f && (this.armed = !0, this.current = null)), i === null)
      return this.current && o - this.current.seen > this.gapMs && (this.current = null), null;
    if (!this.armed) return null;
    (!this.current || this.current.midi !== i) && (this.current = { midi: i, since: o, seen: o }), this.current.seen = o;
    const m = o - this.current.since;
    return m < u ? null : (this.armed = !1, this.current = null, { midi: i, heldMs: m });
  }
}
class xk {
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
    const c = this.history.length ? Math.min(...this.history.map((f) => f.rms)) : i;
    return this.history.push({ time: o, rms: i }), i < u * 1.5 || i < c * this.ratio ? !1 : (this.lastOnset = o, this.history = [{ time: o, rms: i }], !0);
  }
}
function Ef(r, i = 0) {
  const o = Math.max(0, i);
  let u = 0;
  for (let c = o; c < r.length; c++) u += r[c] * r[c];
  return Math.sqrt(u / Math.max(1, r.length - o));
}
function jk(r, i = 0) {
  let o = 0;
  for (let u = Math.max(0, i); u < r.length; u++) {
    const c = Math.abs(r[u]);
    c > o && (o = c);
  }
  return o;
}
const vr = (r) => r > 0 ? Math.max(-90, 20 * Math.log10(r)) : -90;
let lr;
function Ph() {
  return (!lr || lr.state === "closed") && (lr = new AudioContext()), lr;
}
function wk() {
  const r = lr;
  lr = void 0, r?.close().catch(() => {
  });
}
const Lh = (r) => r instanceof Error ? r.name : "";
function Sk(r) {
  const i = Lh(r);
  return ["NotAllowedError", "SecurityError", "PermissionDeniedError"].includes(i) ? "Mikrofonilupa evättiin. Salli mikrofoni selaimen osoiterivin lukko- tai mikrofonikuvakkeesta ja yritä uudelleen. Voit myös vastata otelaudalta." : i === "NotFoundError" || i === "OverconstrainedError" ? "Äänituloa ei löydy. Kytke mikrofoni tai äänikortti, valitse se Mikrofonin asetuksista ja yritä uudelleen." : i === "NotReadableError" || i === "AbortError" ? "Äänituloa ei voitu avata. Sulje muut laitetta käyttävät ohjelmat, irrota ja kytke äänikortti uudelleen ja yritä sitten uudestaan." : i === "MicSetupError" ? r.message : bh(r) ? "Safari ei avannut mikrofonia, koska selaimen äänitila on yhä varattu aiemmalle äänentoistolle. Avaa sivu uudessa välilehdessä tai sulje Safari ja avaa se uudelleen. Pelkkä sivun uudelleenlataus ei auta." : "Mikrofonia ei voitu käynnistää. Lataa sivu uudelleen ja yritä vielä kerran.";
}
class Ek {
  constructor(i = (o) => ak(o, Ph)) {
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
    let f, m = !1;
    try {
      f = await this.opener(i || void 0);
    } catch (h) {
      if (!i || c !== this.generation || !["OverconstrainedError", "NotFoundError"].includes(Lh(h))) throw h;
      f = await this.opener(void 0), m = !0;
    }
    if (c !== this.generation)
      return f.stop(), null;
    this.mic = f;
    try {
      this.loop = new yk(f, { ...o });
      const h = () => {
        this.mic === f && (this.stop(), u());
      }, k = this.listeners = new AbortController();
      return f.stream.getTracks().forEach((x) => x.addEventListener("ended", h, { once: !0, signal: k.signal })), f.context.addEventListener?.("statechange", () => {
        f.context.state !== "running" && h();
      }, { signal: k.signal }), this.loop.start(), { label: f.label, deviceId: f.deviceId, channels: f.channelCount, sampleRate: f.context.sampleRate, fallback: m };
    } catch (h) {
      throw this.stop(), h;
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
function Rh(r, i) {
  return r !== "on" ? r : !i || i.status === "silent" ? "silent" : i.status === "pitch" ? "pitch" : i.status === "off-pitch" ? "untuned" : "noise";
}
const Nf = (r) => Math.max(0, Math.min(1, (vr(r) + 60) / 60));
function Nk(r) {
  const i = [...r].sort((u, c) => u - c), o = i[Math.min(i.length - 1, Math.floor(i.length * 0.95))] ?? 2e-3;
  return { threshold: Math.min(0.15, Math.max(3e-3, o * 3)), noise: o, loud: o > 0.04 };
}
async function Fl(r) {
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
function Ga(r) {
  const i = r instanceof Error ? r.message : "";
  return i === "reference-audio-resume-timeout" || i === "reference-audio-not-running" ? "Selaimen äänimoottori ei käynnistynyt. Tarkista, ettei Safari-välilehti ole mykistetty, ja kokeile mallisoittoa uudelleen. Tarvittaessa lataa sivu uudelleen." : r instanceof Error && r.name === "NotAllowedError" ? "Safari esti äänentoiston käynnistämisen. Käynnistä soitto uudelleen painikkeesta ja tarkista sivuston ääniasetukset." : "Mallisoitto ei käynnistynyt. Tarkista selaimen ja tietokoneen ääniasetukset ja yritä uudelleen.";
}
class ks {
  constructor(i = Ph) {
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
    if (await Fl(c), u !== this.token) return !1;
    const f = c.createGain();
    f.connect(c.destination), this.master = f;
    const m = Array.from({ length: 12 }, (x, v) => 1 / (v + 1) ** 1.3), h = c.createPeriodicWave?.(new Float32Array([0, ...m.map(() => 0)]), new Float32Array([0, ...m]));
    return i.forEach((x, v) => {
      const y = c.createOscillator(), j = c.createGain(), S = c.currentTime + 0.05 + v * 0.8;
      h ? y.setPeriodicWave(h) : y.type = "triangle", y.frequency.value = Ll(x), j.gain.setValueAtTime(0, S), j.gain.linearRampToValueAtTime(0.22, S + 0.012), j.gain.exponentialRampToValueAtTime(1e-3, S + 0.7), y.connect(j), j.connect(f), y.start(S), y.stop(S + 0.72), o && this.noteTimers.push(setTimeout(() => {
        u === this.token && o(v);
      }, 50 + v * 800));
    }), !await new Promise((x) => {
      this.settle = x, this.timer = setTimeout(() => x(!0), i.length * 800 + 350);
    }) || u !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], f.disconnect(), this.master = void 0, !0);
  }
  /**
   * Nuotinnettujen melodioiden kertatoisto.
   * beat ja duration ovat neljäsosaiskuja, eivät yhtä pitkiä asteikkonuotteja.
   * Tauot sisältyvät tapahtumien aloituskohtiin; audio ajoitetaan AudioContextin
   * kellolla ja kuvakorostuksen ajastimet siivotaan myös keskeytyksessä.
   */
  async playTimed(i, o, u, c) {
    if (this.stop(), !i.length) return !1;
    const f = this.token, m = this.provide();
    if (await Fl(m), f !== this.token) return !1;
    const h = 60 / Math.max(40, Math.min(140, o)), k = m.createGain();
    k.connect(m.destination), this.master = k;
    const x = Array.from({ length: 12 }, (b, E) => 1 / (E + 1) ** 1.3), v = m.createPeriodicWave?.(
      new Float32Array([0, ...x.map(() => 0)]),
      new Float32Array([0, ...x])
    ), y = m.currentTime + 0.05;
    let j = 0;
    return i.forEach((b, E) => {
      if (!Number.isFinite(b.beat) || b.beat < 0 || !Number.isFinite(b.duration) || b.duration <= 0)
        throw new Error("Virheellinen melodian aika-arvo.");
      const N = y + b.beat * h, A = b.duration * h, D = N + Math.max(0.08, A * 0.94), H = m.createOscillator(), z = m.createGain();
      v ? H.setPeriodicWave(v) : H.type = "triangle", H.frequency.value = Ll(b.midi), z.gain.setValueAtTime(0, N), z.gain.linearRampToValueAtTime(0.22, N + 0.012), z.gain.exponentialRampToValueAtTime(1e-3, D - 0.01), H.connect(z), z.connect(k), H.start(N), H.stop(D), u && this.noteTimers.push(setTimeout(() => {
        f === this.token && u(E);
      }, 50 + b.beat * h * 1e3));
      const B = i[E + 1]?.beat ?? 1 / 0;
      c && B > b.beat + b.duration + 0.02 && this.noteTimers.push(setTimeout(() => {
        f === this.token && c();
      }, 50 + b.beat * h * 1e3 + A * 1e3)), j = Math.max(j, b.beat + b.duration);
    }), !await new Promise((b) => {
      this.settle = b, this.timer = setTimeout(() => b(!0), 50 + j * h * 1e3 + 150);
    }) || f !== this.token ? !1 : (this.settle = void 0, this.noteTimers.forEach(clearTimeout), this.noteTimers = [], k.disconnect(), this.master = void 0, !0);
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
    const c = this.token, f = this.provide();
    if (await Fl(f), c !== this.token) return !1;
    const m = f.createGain();
    m.connect(f.destination), this.master = m;
    const h = Array.from({ length: 12 }, (E, N) => 1 / (N + 1) ** 1.3), k = f.createPeriodicWave?.(new Float32Array([0, ...h.map(() => 0)]), new Float32Array([0, ...h]));
    let x = 60 / Math.max(40, Math.min(140, u));
    this.adjustLoopTempo = (E) => {
      c === this.token && Number.isFinite(E) && (x = 60 / Math.max(40, Math.min(140, E)));
    };
    const v = 1.6;
    let y = f.currentTime + 0.05, j = 0;
    const S = [], b = () => {
      if (c === this.token) {
        if (y < f.currentTime - 0.02) {
          const E = Math.ceil((f.currentTime - y) / x);
          y += E * x, j = (j + E) % i.length, S.length = 0;
        }
        for (; y < f.currentTime + v; ) {
          const E = i[j], N = j, A = y, D = f.createOscillator(), H = f.createGain();
          k ? D.setPeriodicWave(k) : D.type = "triangle", D.frequency.value = Ll(E), H.gain.setValueAtTime(0, A), H.gain.linearRampToValueAtTime(0.22, A + 0.012), H.gain.exponentialRampToValueAtTime(1e-3, A + x * 0.975), D.connect(H), H.connect(m), D.start(A), D.stop(A + x * 0.985), S.push({ at: A, index: N }), y += x, j = (j + 1) % i.length;
        }
        for (; S.length && S[0].at <= f.currentTime + 0.01; ) {
          const E = S.shift();
          o?.(E.index);
        }
      }
    };
    return b(), this.loopTick = setInterval(b, 25), new Promise((E) => {
      this.settle = E;
    });
  }
}
function fi(r, i) {
  let o = 0;
  const u = i.map(([c, f, m]) => {
    const k = { position: c === null || f === null ? null : Ge(c, f), beat: o, duration: m };
    return o += m, k;
  });
  return { label: r, events: u, beats: o };
}
function Dl(r, ...i) {
  let o = 0;
  const u = i.flatMap((c) => {
    const f = c.events.map((m) => ({ ...m, beat: m.beat + o }));
    return o += c.beats, f;
  });
  return { label: r, events: u, beats: o };
}
const Cf = fi("A · Melodian alku", [
  [3, 7, 1],
  [3, 7, 1],
  [1, 5, 1],
  [1, 5, 1],
  [2, 7, 2],
  [null, null, 2]
]), Tf = fi("B · Vastaus", [
  [1, 5, 1],
  [2, 7, 1],
  [2, 5, 1],
  [3, 7, 1],
  [3, 7, 4]
]), Ck = fi("C · Jatko", [
  [2, 5, 1],
  [2, 7, 1],
  [2, 7, 1],
  [3, 7, 1],
  [2, 5, 4]
]), Mf = fi("A · Ukko Nooan alku", [
  [4, 3, 1],
  [4, 3, 1],
  [4, 3, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 5, 1],
  [3, 3, 1]
]), bf = fi("B · Ukko Nooan päätös", [
  [3, 2, 1],
  [3, 2, 1],
  [4, 5, 1],
  [4, 5, 1],
  [4, 3, 4]
]), Tk = fi("Oma lisä: B ratkeaa C:hen", [
  [3, 5, 1],
  [2, 2, 1],
  [2, 4, 1],
  [2, 5, 1],
  [3, 5, 1],
  [2, 4, 1],
  [2, 5, 2]
]), _f = fi("A · Siirry ylöspäin", [
  [5, 5, 1],
  [5, 8, 1],
  [5, 10, 1],
  [4, 7, 1],
  [4, 10, 1],
  [3, 7, 1],
  [3, 10, 1],
  [3, 7, 1]
]), Af = fi("B · Palaa takaisin", [
  [4, 10, 1],
  [4, 7, 1],
  [5, 10, 1],
  [5, 8, 1],
  [5, 5, 4]
]), Mk = {
  wayfaring: {
    id: "wayfaring",
    title: "Wayfaring Stranger",
    qualifier: "Perinnesävelmän alku · oma harjoitusrytmi",
    tempo: 78,
    tonic: 9,
    permitted: [9, 0, 2, 4, 7],
    fragments: [Cf, Tf],
    whole: Dl("Melodia · A + B + C", Cf, Tf, Ck),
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
    fragments: [Mf, bf],
    whole: Dl("Ukko Nooa · A + B", Mf, bf),
    bonus: Tk,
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
    fragments: [_f, Af],
    whole: Dl("Siirtymämelodia · A + B", _f, Af),
    source: "",
    note: "Alkuperäinen harjoitusmelodia opettaa liikkumaan A-mollipentatonisen position 1 ja position 2 välillä. Ei ole osa Wayfaring Stranger -sävelmää."
  }
};
function bk(r) {
  return r.events.filter((i) => i.position !== null).map((i) => ({ midi: i.position.midi, beat: i.beat, duration: i.duration }));
}
const Pf = ["e", "B", "G", "D", "A", "E"];
function Eu({ pieceId: r, stage: i, onBeforePlay: o, stopHandleRef: u }) {
  const c = Mk[r], [f, m] = _.useState(i === "fingering" ? "a" : "whole"), [h, k] = _.useState(c.tempo), [x, v] = _.useState(!1), [y, j] = _.useState(!1), [S, b] = _.useState(i !== "memory"), [E, N] = _.useState(!1), [A, D] = _.useState(null), [H, z] = _.useState(""), B = _.useRef(new ks()), Z = _.useRef(0);
  function $() {
    Z.current++, B.current.stop(), N(!1), D(null);
  }
  _.useEffect(() => {
    u && (u.current = $);
    const w = () => {
      document.hidden && $();
    };
    return document.addEventListener("visibilitychange", w), () => {
      document.removeEventListener("visibilitychange", w), Z.current++, B.current.stop(), u && (u.current = null);
    };
  }, [u]);
  const P = i === "memory" ? [{ id: "whole", name: "Koko melodia", clip: c.whole }] : [
    { id: "a", name: "Osa A", clip: c.fragments[0] },
    { id: "b", name: "Osa B", clip: c.fragments[1] },
    ...c.bonus ? [{ id: "bonus", name: "Oma B → C -lisä", clip: c.bonus }] : []
  ], V = P.find((w) => w.id === f) ?? P[0], G = V.clip, me = bk(G), Te = A === null ? null : me[A]?.beat ?? null, X = Te === null ? null : G.events.find((w) => w.beat === Te)?.position ?? null, re = _.useRef(null);
  mh(re, ".melody-playing", E && Te !== null ? String(Te) : "", { enabled: x && y, playback: E });
  const K = G.beats / 4, de = [...new Map(G.events.filter((w) => w.position).map((w) => [qe(w.position), w.position])).values()], ce = de.map((w) => w.fret), Q = de.filter((w) => S || X?.string === w.string && X.fret === w.fret).map((w) => ({
    ...w,
    label: ze(w.midi),
    kind: X?.string === w.string && X.fret === w.fret ? "playing" : Ye(w.midi) === c.tonic ? "answer" : "shape"
  })), le = {
    strings: [...new Set(de.map((w) => w.string))],
    min: Math.min(...ce),
    max: Math.max(...ce),
    fixed: "box"
  };
  async function J() {
    if (E) {
      $();
      return;
    }
    o?.();
    const w = ++Z.current;
    B.current.stop(), N(!0), D(null), z("");
    try {
      await B.current.playTimed(me, h, (ee) => {
        w === Z.current && D(ee);
      }, () => {
        w === Z.current && D(null);
      });
    } catch (ee) {
      w === Z.current && z(Ga(ee));
    } finally {
      w === Z.current && (N(!1), D(null));
    }
  }
  function T(w) {
    $(), z(""), m(w);
  }
  return /* @__PURE__ */ a.jsx("section", { className: "melody-practice", "aria-label": `Melodiaharjoitus: ${c.title}`, children: /* @__PURE__ */ a.jsxs("details", { onToggle: (w) => {
    const ee = w.currentTarget.open;
    v(ee), ee || $();
  }, children: [
    /* @__PURE__ */ a.jsx("summary", { children: i === "memory" ? `Valinnainen: pidempi melodia muistista · ${c.title}` : `Valinnainen melodiaharjoitus · ${c.title}` }),
    x && /* @__PURE__ */ a.jsxs("div", { className: "melody-practice-content", children: [
      /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: i === "memory" ? "PIDEMPI MELODIA · MUISTISTA" : "HARJOITTELE MELODIAA OTELAUDALLA" }),
      /* @__PURE__ */ a.jsx("h4", { children: c.title }),
      /* @__PURE__ */ a.jsxs("p", { className: "melody-subtitle", children: [
        c.qualifier,
        " · 4/4 · ",
        K.toString().replace(".", ","),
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
      i !== "memory" && /* @__PURE__ */ a.jsx("div", { className: "melody-choices", role: "group", "aria-label": "Valitse melodiaharjoituksen osa", children: P.map((w) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": V.id === w.id,
          onClick: () => T(w.id),
          children: w.name
        },
        w.id
      )) }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-controls", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": E, onClick: () => {
          J();
        }, children: E ? "■ Pysäytä melodia" : i === "memory" ? "▶ Kuuntele koko melodia kerran" : "▶ Kuuntele valittu melodia kerran" }),
        /* @__PURE__ */ a.jsxs("label", { children: [
          "Tempo",
          /* @__PURE__ */ a.jsx("select", { value: h, onChange: (w) => {
            $(), k(Number(w.target.value));
          }, children: [60, 75, 84, 96, 108].concat([c.tempo]).sort((w, ee) => w - ee).filter((w, ee, ke) => ke.indexOf(w) === ee).map((w) => /* @__PURE__ */ a.jsxs("option", { value: w, children: [
            w,
            " BPM"
          ] }, w)) })
        ] }),
        /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": y, onClick: () => j((w) => !w), children: y ? "Piilota tabulatuuri" : "Näytä tabulatuuri" })
      ] }),
      H && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: H }),
      /* @__PURE__ */ a.jsx("p", { className: "melody-now", "aria-live": "polite", children: E && A !== null ? `Nyt soi ${ze(me[A].midi)} · ${Pf[X.string]}-kieli, ${X.fret}. nauha` : E ? "Melodia soi kerran ja pysähtyy itsestään." : "Kuuntele malli tai soita katkelma itse." }),
      /* @__PURE__ */ a.jsxs("div", { className: "melody-board", "aria-label": "Melodian sävelet otelaudalla", children: [
        /* @__PURE__ */ a.jsx(di, { area: le, marks: Q, disabled: !0, follow: "playing", playback: E, caption: `${c.title}, ${V.name}` }),
        /* @__PURE__ */ a.jsxs("div", { className: "melody-board-actions", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": S,
              onClick: () => b((w) => !w),
              children: S ? "Piilota otelaudan sävelvihjeet" : "Näytä otelaudan sävelvihjeet"
            }
          ),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Keltainen korostus kertoo soivan sävelen sekä oikean kielen ja nauhan. Muistiharjoituksessa muut sävelet voi pitää piilossa." })
        ] })
      ] }),
      y && /* @__PURE__ */ a.jsxs("div", { ref: re, className: "melody-tab-scroll", tabIndex: 0, role: "region", "aria-label": "Melodian tabulatuuri", children: [
        /* @__PURE__ */ a.jsxs("table", { className: "melody-tab", "aria-label": `${c.title}, ${V.name}, kitaratabulatuuri`, children: [
          /* @__PURE__ */ a.jsx("thead", { children: /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "col", children: "Kieli" }),
            G.events.map((w, ee) => /* @__PURE__ */ a.jsxs("th", { scope: "col", className: w.beat % 4 === 0 ? "bar-start" : "", children: [
              /* @__PURE__ */ a.jsx("span", { className: "melody-bar", children: w.beat % 4 === 0 ? `T${Math.floor(w.beat / 4) + 1}` : "·" }),
              /* @__PURE__ */ a.jsx("span", { className: "melody-duration", children: w.duration === 1 ? "♩" : `${w.duration} iskua` })
            ] }, ee))
          ] }) }),
          /* @__PURE__ */ a.jsx("tbody", { children: Pf.map((w, ee) => /* @__PURE__ */ a.jsxs("tr", { children: [
            /* @__PURE__ */ a.jsx("th", { scope: "row", children: w }),
            G.events.map((ke, _e) => {
              const U = ke.position?.string === ee, ie = U && Te === ke.beat;
              return /* @__PURE__ */ a.jsx(
                "td",
                {
                  className: `${ke.beat % 4 === 0 ? "bar-start " : ""}${ie ? "melody-playing " : ""}${U && Ye(ke.position.midi) === c.tonic ? "melody-root" : ""}`,
                  "aria-label": U ? `${w}-kieli, ${ke.position.fret}. nauha, ${ze(ke.position.midi)}` : void 0,
                  children: U ? ke.position.fret : "—"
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
const lu = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [1, 2]), Oh = [...new Map(lu.flatMap((r) => r.positions[0].strings.flatMap((i, o) => i.map((u) => {
  const c = Ge(o, u);
  return [qe(c), c];
})))).values()].sort((r, i) => r.midi - i.midi || i.string - r.string), za = [5, 4, 3, 2, 1, 0].flatMap((r) => Oh.filter((i) => i.string === r).sort((i, o) => i.fret - o.fret)), uu = [
  ...za,
  ...za.slice(1, -1).reverse()
], _k = [...uu, za[0]], Lf = new Set(
  lu[0].positions[0].strings.flatMap((r, i) => r.map((o) => {
    const u = Ge(i, o);
    return qe(u);
  })).filter((r) => lu[1].positions[0].strings.flatMap((i, o) => i.map((u) => qe(Ge(o, u)))).includes(r))
), Ak = [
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
], $h = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Ih = "musiikin-kartta:skaalapolku:bridge-tempo:v1", Bl = [
  { title: "Löydä yhteiset sävelet", detail: "Tunnista, missä kaksi boksia liittyvät toisiinsa." },
  { title: "Soita koko asteikko", detail: "Soita kaikkien kuuden kielen sävelpaikat ja harjoittele käsiaseman vaihto." },
  { title: "Yhdistä muistista", detail: "Soita koko 18 sävelpaikan sormitus ilman otelautavihjeitä." },
  { title: "Improvisoi kahdella positiolla", detail: "Rakenna fraaseja molempien boksien sävelistä." },
  { title: "Yhdistäminen harjoiteltu", detail: "Palaa kertaamaan kummankin position yhteistä otelauta-aluetta." }
], Rf = (r) => Ye(r) === 9;
function Of() {
  try {
    const r = Number(localStorage.getItem($h));
    return Number.isInteger(r) ? Math.max(0, Math.min(4, r)) : 0;
  } catch {
    return 0;
  }
}
function Pk() {
  try {
    const r = Number(localStorage.getItem(Ih));
    return Number.isInteger(r) && r >= 40 && r <= 140 && r % 5 === 0 ? r : 75;
  } catch {
    return 75;
  }
}
function Lk({ onBack: r, onPosition: i }) {
  const [o, u] = _.useState(Of), [c, f] = _.useState(Of), [m, h] = _.useState(!1), [k, x] = _.useState("roots"), [v, y] = _.useState(Pk), [j, S] = _.useState(null), [b, E] = _.useState(null), [N, A] = _.useState(""), D = _.useRef(new ks()), H = _.useRef(0), z = _.useRef(null), B = b === null ? null : uu[b];
  function Z() {
    z.current?.(), H.current++, D.current.stop(), S(null), E(null);
  }
  _.useEffect(() => {
    const X = () => {
      document.hidden && (H.current++, D.current.stop(), S(null), E(null));
    };
    return document.addEventListener("visibilitychange", X), () => {
      document.removeEventListener("visibilitychange", X), H.current++, D.current.stop();
    };
  }, []);
  async function $(X) {
    z.current?.();
    const re = ++H.current;
    D.current.stop(), E(null), A(""), S(X);
    try {
      X === "transition" ? await D.current.play(Ak.map((K) => K.midi)) : X === "once" ? await D.current.play(_k.map((K) => K.midi)) : await D.current.loop(uu.map((K) => K.midi), (K) => {
        re === H.current && E(K);
      }, v);
    } catch (K) {
      re === H.current && A(Ga(K));
    } finally {
      re === H.current && (S(null), E(null));
    }
  }
  function P(X) {
    const re = Math.max(40, Math.min(140, X));
    y(re), D.current.setLoopTempo(re);
    try {
      localStorage.setItem(Ih, String(re));
    } catch {
    }
  }
  function V(X) {
    X > o || (Z(), f(X), h(!1), x("roots"));
  }
  function G() {
    Z();
    const X = Math.min(4, c + 1);
    if (f(X), h(!1), x("roots"), X > o) {
      u(X);
      try {
        localStorage.setItem($h, String(X));
      } catch {
      }
    }
  }
  const me = (X, re) => c < 2 || c === 2 && m && Lf.has(re) || c === 3 && (k === "all" || k === "roots" && Rf(X)), Te = Oh.filter((X) => me(X.midi, qe(X))).map((X) => ({
    ...X,
    label: c < 2 || c === 2 && m || c === 3 && k === "all" ? ze(X.midi) : "A",
    kind: c < 2 && B?.string === X.string && B?.fret === X.fret ? "playing" : Rf(X.midi) ? "answer" : Lf.has(qe(X)) ? "anchor" : "shape"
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": "true", onClick: () => V(0), children: "Yhdistä 1 + 2" })
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": "Positioiden 1 ja 2 yhdistämisen harjoitukset", children: Bl.map((X, re) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: re === c ? "journey-step current" : "journey-step",
        "aria-current": re === c ? "step" : void 0,
        disabled: re > o,
        onClick: () => V(re),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: re > o ? "🔒" : re < o ? "✓" : re + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: X.title })
        ]
      },
      X.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: Bl[c].title }),
        /* @__PURE__ */ a.jsx("span", { children: c === 4 ? "Valmis" : `Harjoitus ${c + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Bl[c].detail }),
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
              za.length,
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
              onClick: () => j === "whole" ? Z() : void $("whole"),
              children: j === "whole" ? "■ Pysäytä koko asteikko" : "▶ Toista koko asteikko jatkuvasti"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "once",
              onClick: () => j === "once" ? Z() : void $("once"),
              children: j === "once" ? "■ Pysäytä mallisoitto" : "▶ Kuuntele koko asteikko kerran"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": j === "transition",
              onClick: () => j === "transition" ? Z() : void $("transition"),
              children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele lyhyt siirtymäfraasi"
            }
          )
        ] }),
        c === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": m, onClick: () => h((X) => !X), children: m ? "Piilota yhteiset sävelet" : "Näytä yhteiset sävelet" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => V(1), children: "← Palaa sormitukseen" })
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
                  onChange: () => x(X.value)
                }
              ),
              /* @__PURE__ */ a.jsx("span", { children: X.name })
            ] }, X.value))
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "once" ? Z() : void $("once"), children: j === "once" ? "■ Pysäytä koko asteikko" : "▶ Kuuntele koko asteikko kerran" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j === "transition" ? Z() : void $("transition"), children: j === "transition" ? "■ Pysäytä siirtymäfraasi" : "▶ Kuuntele siirtymäfraasi" })
          ] })
        ] }),
        c !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: j === "whole" ? B && c < 2 ? `Nyt soi ${ze(B.midi, !1, !0)} · ${tn[B.string]}-kieli, nauha ${B.fret}.` : "Koko yhdistetyn asteikon toisto käynnissä. Pysäytä painikkeesta." : j === "once" ? "Koko asteikko soi kerran kuudella kielellä ylös ja alas." : j === "transition" ? "Lyhyt siirtymäfraasi soi kolmella paksuimmalla kielellä." : "Koko mallisoitto kattaa kaikki kuusi kieltä. Lyhyt siirtymäfraasi harjoittaa vain käsiaseman vaihtoa." }),
        N && /* @__PURE__ */ a.jsx("p", { role: "alert", className: "error", children: N }),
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
          c === 2 ? m ? "Näkyvissä ovat vain kuusi yhteistä sävelpaikkaa." : "Otelauta on ilman sävelvihjeitä." : c === 3 ? k === "roots" ? "Näkyvissä ovat vain A-pohjasävelet." : k === "all" ? "Kaikki 18 paikkaa näkyvät, yhteiset sävelet on merkitty." : "Otelauta ilman vihjeitä." : "Yhteiset sävelet on reunustettu, A-pohjasävelet ovat vihreitä.",
          " Arvioit itse, miten soittaminen sujui."
        ] }),
        (c === 1 || c === 2) && /* @__PURE__ */ a.jsx(
          Eu,
          {
            pieceId: "pentatonic-bridge",
            stage: c === 1 ? "fingering" : "memory",
            onBeforePlay: Z,
            stopHandleRef: z
          },
          `bridge:${c}`
        ),
        c === 3 && /* @__PURE__ */ a.jsx(Mh, {}),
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
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => V(2), children: "Kertaa muistiharjoitus" }),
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
const os = "musiikin-kartta:skaalapolku:v1", Ra = "musiikin-kartta:skaalapolku:position-2:v1", zl = "musiikin-kartta:skaalapolku:position-3:v1", Oa = "musiikin-kartta:skaalapolku:bridge-1-2:v1", Va = "musiikin-kartta:skaalapolku:active-position:v1", Fh = "musiikin-kartta:skaalapolku:tempo:v1", dr = 75, cu = 40, du = 140;
function Rk() {
  try {
    const r = localStorage.getItem(Fh);
    if (r === null) return dr;
    const i = Number(r);
    return Number.isInteger(i) && i >= cu && i <= du && i % 5 === 0 ? i : dr;
  } catch {
    return dr;
  }
}
const Vl = [
  { title: "Kuuntele ja tutustu", detail: "Kuule ensin asteikko ja pieni melodinen esimerkki." },
  { title: "Soita ylös ja alas", detail: "Opettele valitun position sormitus rauhallisesti." },
  { title: "Soita muistista", detail: "Soita ilman otelautavihjeitä. Pyydä tarvittaessa vain pohjasävelet näkyviin." },
  { title: "Improvisoi taustan päälle", detail: "Muodosta omia fraaseja samoista sävelistä." },
  { title: "Positio harjoiteltu", detail: "Palaa harjoitukseen ja kertaa myöhemmin." }
], $f = [
  { value: "roots", label: "Vain pohjasävelet", note: "Näkyvissä ovat vain A-pohjasävelet." },
  { value: "scale", label: "Koko pentatoninen", note: "Näkyvissä on valitun position koko A-mollipentatoninen. A-pohjasävelet on korostettu." },
  { value: "none", label: "Ei sävelvihjeitä", note: "Otelauta on ilman sävelmerkintöjä: improvisoi muistista." }
];
function Nn(r = os) {
  try {
    const i = Number(localStorage.getItem(r));
    return Number.isInteger(i) ? Math.max(0, Math.min(4, i)) : 0;
  } catch {
    return 0;
  }
}
function Kl() {
  try {
    const r = localStorage.getItem(Va);
    return r === "3" && Nn(Oa) === 4 ? 3 : Nn(os) === 4 && (r === "2" || r === "bridge") ? 2 : 1;
  } catch {
    return 1;
  }
}
function Ok() {
  try {
    return Nn(Ra) === 4 && localStorage.getItem(Va) === "bridge";
  } catch {
    return !1;
  }
}
function $k({ onBack: r }) {
  const [i, o] = _.useState(Kl), [u, c] = _.useState(Ok), [f, m] = _.useState(() => ({
    1: Nn(os),
    2: Nn(Ra),
    3: Nn(zl)
  })), [h, k] = _.useState(() => Nn(Kl() === 3 ? zl : Kl() === 2 ? Ra : os)), x = f[i], [v, y] = _.useState(!1), [j, S] = _.useState("roots"), [b, E] = _.useState(Rk), [N, A] = _.useState(null), [D, H] = _.useState(null), [z, B] = _.useState(""), Z = _.useRef(new ks()), $ = _.useRef(0), P = _.useRef(null);
  function V(U) {
    const ie = Math.max(cu, Math.min(du, U));
    E(ie), Z.current.setLoopTempo(ie);
    try {
      localStorage.setItem(Fh, String(ie));
    } catch {
    }
  }
  function G() {
    P.current?.(), $.current++, Z.current.stop(), A(null), H(null);
  }
  _.useEffect(() => {
    const U = () => {
      document.hidden && ($.current++, Z.current.stop(), A(null), H(null));
    };
    return document.addEventListener("visibilitychange", U), () => {
      document.removeEventListener("visibilitychange", U), $.current++, Z.current.stop();
    };
  }, []);
  const me = Ke.fingeringBoxes(9, Ke.SCALES.mp, "pentatonic", [i])[0].positions[0], Te = me.strings.flatMap((U, ie) => U.map((be) => Ge(ie, be))).sort((U, ie) => U.midi - ie.midi || ie.string - U.string), X = [...Te, ...Te.slice(1, -1).reverse()], re = D === null ? null : X[D], K = i === 1 ? [69, 72, 69, 67, 64, 67, 69] : i === 2 ? [69, 72, 74, 72, 69, 67, 69] : [69, 72, 74, 76, 74, 72, 69], de = me.start, ce = me.end, Q = (U) => Ye(U) === 9, le = (U) => h < 2 ? !0 : h === 2 ? v && Q(U) : j === "scale" || j === "roots" && Q(U), J = Te.filter((U) => le(U.midi)).map((U) => ({
    ...U,
    label: h < 2 || h === 3 && j === "scale" ? ze(U.midi) : "A",
    kind: h < 2 && re?.string === U.string && re.fret === U.fret ? "playing" : Q(U.midi) ? "answer" : "shape"
  }));
  async function T(U) {
    P.current?.();
    const ie = ++$.current;
    Z.current.stop(), H(null), B(""), A(U);
    try {
      U === "phrase" ? await Z.current.play(K) : await Z.current.loop(X.map((be) => be.midi), (be) => {
        ie === $.current && H(be);
      }, h === 2 ? b : dr);
    } catch (be) {
      ie === $.current && B(Ga(be));
    } finally {
      ie === $.current && (A(null), H(null));
    }
  }
  function w() {
    G();
    const U = Math.min(4, h + 1);
    if (k(U), y(!1), S("roots"), U > x) {
      m((be) => ({ ...be, [i]: U }));
      const ie = i === 1 ? os : i === 2 ? Ra : zl;
      try {
        localStorage.setItem(ie, String(U));
      } catch {
      }
    }
  }
  function ee(U) {
    U > x || (G(), k(U), y(!1), S("roots"));
  }
  function ke(U) {
    if (!(U === 2 && f[1] < 4) && !(U === 3 && Nn(Oa) < 4)) {
      G(), c(!1), o(U), k(f[U]), y(!1), S("roots"), B("");
      try {
        localStorage.setItem(Va, String(U));
      } catch {
      }
    }
  }
  function _e() {
    if (!(f[2] < 4)) {
      G(), c(!0), y(!1), B("");
      try {
        localStorage.setItem(Va, "bridge");
      } catch {
      }
    }
  }
  return u ? /* @__PURE__ */ a.jsx(Lk, { onBack: r, onPosition: ke }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-journey", "aria-labelledby": "scale-path-title", children: [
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
          disabled: f[1] < 4,
          onClick: () => ke(2),
          children: "Positio 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          disabled: f[2] < 4,
          onClick: _e,
          children: "Yhdistä 1 + 2"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": i === 3,
          disabled: Nn(Oa) < 4,
          onClick: () => ke(3),
          children: "Positio 3"
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("nav", { className: "journey-steps", "aria-label": `Position ${i} harjoitukset`, children: Vl.map((U, ie) => /* @__PURE__ */ a.jsxs(
      "button",
      {
        type: "button",
        className: ie === h ? "journey-step current" : "journey-step",
        "aria-current": ie === h ? "step" : void 0,
        disabled: ie > x,
        onClick: () => ee(ie),
        children: [
          /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ie > x ? "🔒" : ie < x ? "✓" : ie + 1 }),
          /* @__PURE__ */ a.jsx("span", { children: ie === 4 ? `Positio ${i} harjoiteltu` : U.title })
        ]
      },
      U.title
    )) }),
    /* @__PURE__ */ a.jsxs("section", { className: "journey-lesson", "aria-labelledby": "lesson-title", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { id: "lesson-title", children: h === 4 ? `Positio ${i} harjoiteltu` : Vl[h].title }),
        /* @__PURE__ */ a.jsx("span", { children: h === 4 ? "Valmis" : `Harjoitus ${h + 1} / 4` })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: Vl[h].detail }),
      h < 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        h === 0 && /* @__PURE__ */ a.jsxs("p", { children: [
          "Toista asteikkoa jatkuvasti ja seuraa, miten juuri soiva sävel korostuu otelaudalla. Asteikko jatkuu tauotta ylös ja alas, kunnes pysäytät sen. ",
          i === 1 ? "Tässä vaiheessa keskitytään vain asteikon säveliin." : "Kuuntele myös lyhyt mallifraasi.",
          " Ääni on syntetisoitu."
        ] }),
        h === 0 && i === 2 && /* @__PURE__ */ a.jsx("p", { children: "Positio 2 alkaa paksun E-kielen C-sävelestä (8. nauha), ei A:sta. A-pohjasävelet löytyvät D-kielen 7. ja B-kielen 10. nauhalta. Huomaa, miten kuvio jatkuu position 1 yläreunasta." }),
        h === 0 && i === 3 && /* @__PURE__ */ a.jsx("p", { children: "Positio 3 alkaa paksun E-kielen D-sävelestä 10. nauhalta ja jatkuu nauhoille 9–13. B-kielen 10. ja A-kielen 12. nauha ovat A-pohjasäveliä. Position 2 ylimmät sävelet ovat tämän position alempia säveliä, joten voit liikkua tutun yhteisen sävelen kautta ilman sävellajin vaihtumista." }),
        h === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita paksulta E-kieleltä alkaen jokaisen kielen alempi ja ylempi sävel, kunnes saavut ohuelle E-kielelle. Palaa samaa reittiä alas. Jatkuva mallisoitto etenee tasaisessa sykkeessä, ja otelauta näyttää juuri soivan sävelen. Soita mukana ja pysäytä toisto tarvittaessa." }),
        h === 2 && /* @__PURE__ */ a.jsx("p", { children: "Soita positio ylös ja alas ulkomuistista. Otelauta on aluksi ilman merkintöjä. Säädä mallisoiton tempo itsellesi sopivaksi. Jos tarvitset apua, näytä vain A-pohjasävelet. Jos koko kuvio unohtui, palaa edelliseen opetukseen." }),
        h === 3 && /* @__PURE__ */ a.jsxs("p", { children: [
          i === 1 ? "Käytä aiemmin muistista soitettua melodiaa omien fraasien lähtökohtana. " : "Kuuntele mallifraasi. ",
          "Käynnistä sitten Am-tausta ilman sähkökitaraa ja soita aluksi vain 2–3 eri säveltä. Halutessasi voit kytkeä mallikitaran mukaan kesken toiston. Kokeile taukoja, toistoa ja pitkää lopetussäveltä A."
        ] }),
        h === 2 && /* @__PURE__ */ a.jsxs("div", { className: "scale-tempo", role: "group", "aria-label": "Asteikon toiston tempo", children: [
          /* @__PURE__ */ a.jsx("span", { children: "Tempo" }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-label": "Hidasta tempoa 5 BPM",
              disabled: b <= cu,
              onClick: () => V(b - 5),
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
              disabled: b >= du,
              onClick: () => V(b + 5),
              children: "+ 5"
            }
          ),
          b !== dr && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "tempo-reset",
              onClick: () => V(dr),
              children: "Palauta 75 BPM"
            }
          ),
          /* @__PURE__ */ a.jsx("small", { children: "Yksi sävel / isku. Voit säätää myös toiston aikana." })
        ] }),
        h !== 3 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              "aria-pressed": N === "loop",
              onClick: () => N === "loop" ? G() : void T("loop"),
              children: N === "loop" ? "■ Pysäytä asteikon toisto" : "▶ Toista asteikkoa jatkuvasti"
            }
          ),
          i !== 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => N === "phrase" ? G() : void T("phrase"), children: N === "phrase" ? "■ Pysäytä fraasi" : "▶ Kuuntele mallifraasi" })
        ] }),
        h !== 3 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", "aria-live": "polite", children: N === "loop" ? re && h < 2 ? `Jatkuva toisto käynnissä · Nyt soi: ${ze(re.midi, !1, !0)} · ${tn[re.string]}-kieli, nauha ${re.fret}.` : "Jatkuva toisto käynnissä. Pysäytä se painikkeesta." : "Toista asteikkoa ilman taukoa kierrosten välillä. Pysäytä painikkeesta tai vaihda vaihetta." }),
        z && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: z }),
        h >= 1 && h <= 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          h === 2 && /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
            /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": v, onClick: () => y((U) => !U), children: v ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
            /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(1), children: "← Palaa edelliseen opetukseen" })
          ] }),
          h === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsxs("fieldset", { className: "hint-segments", children: [
              /* @__PURE__ */ a.jsx("legend", { children: "Sävelvihjeet otelaudalla" }),
              $f.map((U) => /* @__PURE__ */ a.jsxs("label", { children: [
                /* @__PURE__ */ a.jsx(
                  "input",
                  {
                    type: "radio",
                    name: "impro-hints",
                    value: U.value,
                    checked: j === U.value,
                    onChange: () => S(U.value)
                  }
                ),
                /* @__PURE__ */ a.jsx("span", { children: U.label })
              ] }, U.value))
            ] }),
            i !== 1 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
              T("phrase");
            }, children: "▶ Mallifraasi" }) })
          ] }),
          /* @__PURE__ */ a.jsx(di, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: N, caption: `A-mollipentatoninen, positio ${i}` }),
          /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
            h < 2 ? "Vihreällä merkitty A on pohjasävel." : h === 3 ? $f.find((U) => U.value === j).note : v ? "Näkyvissä ovat vain A-pohjasävelet." : "Otelauta on ilman vihjemerkintöjä.",
            " Sovellus ei mittaa soittoasi: arvioit itse, miten harjoitus sujui."
          ] })
        ] }),
        h === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(di, { area: { strings: [0, 1, 2, 3, 4, 5], min: de, max: ce, fixed: "box" }, marks: J, disabled: !0, follow: "playing", playback: N, caption: `Position ${i} sävelet` }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sama sormitus ja samat viisi säveltä palaavat seuraavissa tehtävissä." })
        ] }),
        i === 1 && (h === 1 || h === 2) && /* @__PURE__ */ a.jsx(
          Eu,
          {
            pieceId: "wayfaring",
            stage: h === 1 ? "fingering" : "memory",
            onBeforePlay: G,
            stopHandleRef: P
          },
          `wayfaring:${h}`
        ),
        h === 3 && /* @__PURE__ */ a.jsx(Mh, {}, i),
        /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
          /* @__PURE__ */ a.jsx("p", { children: h === 0 ? "Kun tunnistat äänen ja löydät sävelet kuvasta, jatka sormitukseen." : h === 1 ? "Jatka, kun saat kuljettua position molempiin suuntiin rauhallisesti." : h === 2 ? "Jatka, kun pystyt soittamaan ilman kaikkia vihjeitä." : "Jatka, kun olet kokeillut lyhyitä omia fraaseja taustan päälle." }),
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: w, children: h === 3 ? "Kirjaa harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" }),
          /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Painike perustuu omaan arvioosi. Voit palata aikaisempaan vaiheeseen koska tahansa." })
        ] })
      ] }),
      h === 4 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
        /* @__PURE__ */ a.jsx("h3", { children: i === 1 ? "Valmis seuraavaan positioon" : i === 2 ? "Kaksi positiota harjoiteltu" : "Kolmas positio harjoiteltu" }),
        /* @__PURE__ */ a.jsx("p", { children: i === 1 ? "Kertaa asteikko muistista myös myöhemmin. Voit nyt jatkaa positioon 2." : i === 2 ? "Kertaa molempia positioita erikseen tai harjoittele nyt siirtymään niiden välillä." : "Kertaa kolmannen position kuvio muistista. Positiot 2 ja 3 liittyvät toisiinsa 10. nauhan ympärillä." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(2), children: "Kertaa muistiharjoitus" }),
        i === 1 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => ke(2), children: "Siirry positioon 2 →" }) : i === 2 ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: _e, children: "Yhdistä positiot 1 ja 2 →" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ke(2), children: "Kertaa positio 2" })
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "journey-below", children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi tällä polulla" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        f[1] < 4 ? "🔒 Positio 2" : f[2] === 4 ? "✓ Positio 2 harjoiteltu" : "Positio 2 käytettävissä",
        " · ",
        f[2] === 4 ? "Positioiden 1 ja 2 yhdistäminen käytettävissä" : "🔒 Positioiden 1 ja 2 yhdistäminen",
        " · ",
        Nn(Oa) < 4 ? "🔒 Positio 3" : f[3] === 4 ? "✓ Positio 3 harjoiteltu" : "Positio 3 käytettävissä"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Positio 2 avautuu position 1 jälkeen, yhdistämisharjoitus position 2 jälkeen ja positio 3 yhdistämisharjoituksen valmistuttua. Harjoitukset perustuvat omaan arvioosi." })
    ] })
  ] });
}
const Ik = ["ionian", "aeolian"], ur = {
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
}, Dh = (r) => "musiikin-kartta:moodipolku:" + r + ":v1", Bh = "musiikin-kartta:moodipolku:active:v1", Fk = (r) => {
  const i = ur[r].positions;
  return [...i, ...i.slice(1, -1).reverse()];
}, Dk = (r) => [...Fk(r), ur[r].positions[0]], If = [
  "Kuuntele ja tunnista",
  "Soita yksi oktaavi",
  "Soita muistista",
  "Vertaile sävelkeskuksia",
  "Improvisoi sointupulssin päälle"
];
function $a(r) {
  try {
    const i = Number(localStorage.getItem(Dh(r)));
    return Number.isInteger(i) ? Math.max(0, Math.min(5, i)) : 0;
  } catch {
    return 0;
  }
}
function Ff() {
  try {
    return localStorage.getItem(Bh) === "aeolian" && $a("ionian") === 5 ? "aeolian" : "ionian";
  } catch {
    return "ionian";
  }
}
function Bk({ onBack: r }) {
  const [i, o] = _.useState(Ff), [u, c] = _.useState(() => ({
    ionian: $a("ionian"),
    aeolian: $a("aeolian")
  })), [f, m] = _.useState(() => $a(Ff())), [h, k] = _.useState(null), [x, v] = _.useState(null), [y, j] = _.useState(!1), [S, b] = _.useState("roots"), [E, N] = _.useState(""), [A, D] = _.useState(null), [H, z] = _.useState(null), B = _.useRef(new ks()), Z = _.useRef(0), $ = _.useRef(null), P = ur[i], V = Dk(i), G = h === "scale" && x !== null ? V[x] : null;
  function me() {
    $.current?.(), Z.current++, B.current.stop(), k(null), v(null);
  }
  _.useEffect(() => {
    const w = () => {
      document.hidden && (Z.current++, B.current.stop(), k(null), v(null));
    };
    return document.addEventListener("visibilitychange", w), () => {
      document.removeEventListener("visibilitychange", w), Z.current++, B.current.stop();
    };
  }, []);
  async function Te(w, ee, ke = !1) {
    $.current?.();
    const _e = ++Z.current;
    B.current.stop(), v(null), N(""), k(w);
    try {
      const U = ke ? await B.current.loop(ee, void 0, 75) : await B.current.play(ee, (ie) => {
        _e === Z.current && w === "scale" && v(ie);
      });
      return _e === Z.current && U;
    } catch (U) {
      return _e === Z.current && N(Ga(U)), !1;
    } finally {
      _e === Z.current && (k(null), v(null));
    }
  }
  function X(w) {
    w > u[i] || (me(), m(w), D(null), z(null), j(!1), b("roots"), N(""));
  }
  function re() {
    me();
    const w = Math.min(5, f + 1);
    if (m(w), D(null), z(null), j(!1), b("roots"), w > u[i]) {
      c((ee) => ({ ...ee, [i]: w }));
      try {
        localStorage.setItem(Dh(i), String(w));
      } catch {
      }
    }
  }
  function K(w) {
    if (!(w === "aeolian" && u.ionian < 5)) {
      me(), o(w), m(u[w]), D(null), z(null), j(!1), b("roots"), N("");
      try {
        localStorage.setItem(Bh, w);
      } catch {
      }
    }
  }
  async function de() {
    me(), z(null), D(null);
    const w = Math.random() < 0.5 ? "ionian" : "aeolian";
    await Te("comparison", ur[w].phrase) && D(w);
  }
  const ce = (w) => Ye(w) === P.tonic, Q = P.positions.filter((w) => f < 2 ? !0 : f === 2 ? y && ce(w.midi) : f === 4 ? S === "all" || S === "roots" && ce(w.midi) : !1).map((w) => ({
    ...w,
    label: f === 2 || f === 4 && S === "roots" ? P.tonicName : ze(w.midi),
    kind: G?.string === w.string && G.fret === w.fret ? "playing" : ce(w.midi) ? "answer" : "shape"
  })), le = [...new Set(P.positions.map((w) => w.string))], J = Math.min(...P.positions.map((w) => w.fret)), T = Math.max(...P.positions.map((w) => w.fret));
  return /* @__PURE__ */ a.jsxs("section", { className: "scale-journey mode-journey", "aria-labelledby": "mode-path-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: () => {
      me(), r();
    }, children: "← Valitse harjoittelupolku" }),
    /* @__PURE__ */ a.jsxs("p", { className: "eyebrow", children: [
      "SKAALAT JA MOODIT · MOODIT ",
      Ik.indexOf(i) + 1,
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
      /* @__PURE__ */ a.jsx("button", { type: "button", "aria-pressed": i === "ionian", onClick: () => K("ionian"), children: "1. C-jooninen" }),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          "aria-pressed": i === "aeolian",
          disabled: u.ionian < 5,
          onClick: () => K("aeolian"),
          children: [
            "2. A-aiolinen ",
            u.ionian < 5 ? "🔒" : ""
          ]
        }
      )
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Etenemisjärjestys: C-jooninen → A-aiolinen → myöhemmin A-doorinen ja muut moodit. Nykyinen pentatonisten eteneminen ei muutu." }),
    /* @__PURE__ */ a.jsxs("nav", { className: "journey-steps", "aria-label": "Moodin oppimisvaiheet", children: [
      If.map((w, ee) => /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: f === ee ? "journey-step current" : "journey-step",
          "aria-current": f === ee ? "step" : void 0,
          disabled: ee > u[i],
          onClick: () => X(ee),
          children: [
            /* @__PURE__ */ a.jsx("span", { className: "journey-index", children: ee > u[i] ? "🔒" : ee < u[i] ? "✓" : ee + 1 }),
            /* @__PURE__ */ a.jsx("span", { children: w })
          ]
        },
        w
      )),
      /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: f === 5 ? "journey-step current" : "journey-step",
          disabled: u[i] < 5,
          "aria-current": f === 5 ? "step" : void 0,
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
        /* @__PURE__ */ a.jsx("h3", { id: "mode-lesson-title", children: f === 5 ? "Moodi harjoiteltu" : If[f] }),
        /* @__PURE__ */ a.jsx("span", { children: f === 5 ? "Valmis" : "Harjoitus " + (f + 1) + " / 5" })
      ] }),
      f === 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
      f === 1 && /* @__PURE__ */ a.jsx("p", { children: "Soita kolme kieltä pitkin yksi oktaavi alhaalta ylös ja takaisin. Käynnistä mallisoitto uudelleen painikkeesta ja seuraa korostettua säveltä. Älä vielä yritä opetella koko otelautaa." }),
      f === 2 && /* @__PURE__ */ a.jsxs("p", { children: [
        "Piilota otelaudan sävelet ja soita yksi oktaavi molempiin suuntiin. Voit näyttää vain ",
        P.tonicName,
        "-pohjasävelen, jos tarvitset vihjettä."
      ] }),
      f === 3 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
              disabled: h !== null,
              onClick: () => {
                de();
              },
              children: "▶ Kuuntele satunnainen fraasi"
            }
          ),
          A !== null && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            Te("comparison", ur[A].phrase);
          }, children: "▶ Kuuntele uudelleen" })
        ] }),
        A !== null && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("p", { children: "Fraasi on kuunneltu. Kumpi sävel tuntui kotisäveleltä?" }),
          /* @__PURE__ */ a.jsxs("div", { className: "action-row", role: "group", "aria-label": "Valitse kuulemasi kotisävel", children: [
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: H !== null || h !== null,
                onClick: () => z("ionian"),
                children: "C"
              }
            ),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                disabled: H !== null || h !== null,
                onClick: () => z("aeolian"),
                children: "A"
              }
            )
          ] }),
          H !== null && /* @__PURE__ */ a.jsxs("p", { role: "status", children: [
            H === A ? "Oikein!" : "Ei aivan.",
            " Fraasi päättyi ",
            ur[A].tonicName,
            "-säveleen. Kuuntele uudelleen ja huomaa, miten melodia hakeutuu tähän säveleen."
          ] })
        ] })
      ] }),
      f === 4 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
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
          ].map(([w, ee]) => /* @__PURE__ */ a.jsxs("label", { children: [
            /* @__PURE__ */ a.jsx(
              "input",
              {
                type: "radio",
                name: "mode-hints",
                value: w,
                checked: S === w,
                onChange: () => b(w)
              }
            ),
            /* @__PURE__ */ a.jsx("span", { children: ee })
          ] }, w))
        ] })
      ] }),
      f === 2 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => j((w) => !w), children: y ? "Piilota pohjasävelet" : "Näytä pohjasävelet" }),
      f < 3 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "scale",
          onClick: () => h === "scale" ? me() : void Te("scale", V.map((w) => w.midi)),
          children: h === "scale" ? "■ Pysäytä asteikon toisto" : "▶ Soita asteikko kerran"
        }
      ) }),
      f === 4 && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": h === "accompaniment",
          onClick: () => h === "accompaniment" ? me() : void Te("accompaniment", P.accompaniment, !0),
          children: h === "accompaniment" ? "■ Pysäytä sointupulssi" : "▶ Käynnistä sointupulssi"
        }
      ) }),
      f < 2 && h === "scale" && G && /* @__PURE__ */ a.jsxs("p", { className: "tools-note", role: "status", children: [
        "Nyt soi: ",
        ze(G.midi, !1, !0),
        " · ",
        tn[G.string],
        "-kieli, nauha ",
        G.fret,
        "."
      ] }),
      f !== 3 && f !== 5 && /* @__PURE__ */ a.jsx(
        di,
        {
          area: { strings: le, min: J, max: T, fixed: "box" },
          marks: Q,
          follow: "playing",
          playback: h,
          disabled: !0,
          caption: P.title + " – yhden oktaavin sormitus"
        }
      ),
      i === "ionian" && (f === 1 || f === 2) && /* @__PURE__ */ a.jsx(
        Eu,
        {
          pieceId: "nooa",
          stage: f === 1 ? "fingering" : "memory",
          onBeforePlay: me,
          stopHandleRef: $
        },
        `nooa:${f}`
      ),
      E && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: E }),
      f < 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", children: [
        /* @__PURE__ */ a.jsx("p", { children: "Kun harjoitus sujuu omasta mielestäsi, kirjaa se suoritetuksi. Sovellus ei arvioi kitaransoittoa automaattisesti." }),
        /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: re, children: f === 4 ? "Kirjaa moodi harjoitelluksi" : "Harjoiteltu, seuraava vaihe →" })
      ] }),
      f === 5 && /* @__PURE__ */ a.jsxs("div", { className: "journey-next", role: "status", children: [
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
            onClick: () => K("aeolian"),
            children: "Jatka A-aioliseen →"
          }
        ),
        i === "aeolian" && /* @__PURE__ */ a.jsx("p", { children: "Seuraavaksi voidaan lisätä A-doorinen: luonnollinen kuudes F♯ erottaa sen A-aiolisesta." })
      ] })
    ] })
  ] });
}
function zk({ onBack: r }) {
  const [i, o] = _.useState(null);
  return i === "pentatonic" ? /* @__PURE__ */ a.jsx($k, { onBack: () => o(null) }) : i === "modes" ? /* @__PURE__ */ a.jsx(Bk, { onBack: () => o(null) }) : /* @__PURE__ */ a.jsxs("section", { className: "scale-tracks", "aria-labelledby": "scale-tracks-title", children: [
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
const rs = [0, 2, 4, 5, 7, 9, 11], _a = { strings: [0, 1, 2, 3, 4, 5], min: 0, max: 5, fixed: "" };
function Vk({ onBack: r }) {
  const [i, o] = _.useState(0), [u, c] = _.useState([]), [f, m] = _.useState(!1), [h, k] = _.useState(""), [x, v] = _.useState(0), y = i >= rs.length, j = rs[Math.min(i, rs.length - 1)], S = kr(_a.strings, _a.min, _a.max).filter((B) => Ye(B.midi) === j), b = S.filter((B) => !u.includes(qe(B))), E = b.length === 0 && !y, N = !E && f ? b[0] : void 0, A = [
    ...S.filter((B) => u.includes(qe(B))).map((B) => ({ ...B, kind: "answer", label: ze(B.midi) })),
    ...N ? [{ ...N, kind: "anchor", label: "?" }] : []
  ];
  function D(B) {
    if (y || E) return;
    const Z = qe(B);
    if (Ye(B.midi) !== j) {
      v((V) => V + 1), k(`Valitsit sävelen ${ze(B.midi)}. Etsi ${ze(j)}.`);
      return;
    }
    if (u.includes(Z)) {
      k("Tämä kohta on jo löydetty. Etsi seuraava sijainti.");
      return;
    }
    const $ = [...u, Z];
    c($), m(!1);
    const P = S.length - $.length;
    k(P ? `Oikein! ${ze(j)} löytyi ${tn[B.string]}-kieleltä (${Li(B.fret)}). Vielä ${P}.` : `Löysit kaikki ${S.length} ${ze(j)}-säveltä tällä alueella.`);
  }
  function H() {
    E && (o((B) => B + 1), c([]), m(!1), k(""));
  }
  function z() {
    o(0), c([]), m(!1), k(""), v(0);
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "note-journey", "aria-labelledby": "note-journey-title", children: [
    /* @__PURE__ */ a.jsx("button", { type: "button", className: "back-link", onClick: r, children: "← Harjoitusvalikko" }),
    /* @__PURE__ */ a.jsx("p", { className: "eyebrow", children: "SÄVELKORVA JA OTELAUTA · VAIHE 1" }),
    /* @__PURE__ */ a.jsx("h2", { id: "note-journey-title", children: "Etsi sävelet otelaudalta" }),
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsx("a", { href: "book/osa-5.html#otelauta", children: "Lue tämän harjoituksen teoria: Otelauta ja sävelet →" }) }),
    /* @__PURE__ */ a.jsx("p", { className: "learning-lead", children: "Etsi kaikkien seitsemän luonnollisen sävelen sijainnit nauhoilta 0–5. Aloita C-sävelestä." }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: y ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Otelautakierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Löysit kaikkien seitsemän luonnollisen sävelen sijainnit. ",
        x ? `Vääriä valintoja yhteensä ${x}.` : "Kaikki valinnat osuivat oikeaan."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: z, children: "Harjoittele uudelleen" }) })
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
          rs.length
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
        S.length
      ] }),
      /* @__PURE__ */ a.jsx(
        di,
        {
          area: _a,
          marks: A,
          onAnswer: D,
          disabled: E,
          caption: "Otelauta"
        }
      ),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: E ? "feedback good" : "feedback info",
          "data-testid": "note-feedback",
          role: "status",
          "aria-live": "polite",
          children: h
        }
      ),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        !E && /* @__PURE__ */ a.jsx(
          "button",
          {
            type: "button",
            "aria-pressed": f,
            onClick: () => m((B) => !B),
            children: f ? "Piilota vihje" : "Näytä vihje"
          }
        ),
        E && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: H, children: i === rs.length - 1 ? "Näytä yhteenveto" : "Seuraava sävel →" })
      ] })
    ] }) })
  ] });
}
const Kk = {
  C: { name: "C", frets: [0, 1, 0, 2, 3, null] },
  G: { name: "G", frets: [3, 0, 0, 0, 2, 3] },
  D: { name: "D", frets: [2, 3, 2, 0, null, null] },
  Em: { name: "Em", frets: [0, 0, 0, 2, 2, 0] },
  Am: { name: "Am", frets: [0, 1, 2, 2, 0, null] },
  E: { name: "E", frets: [0, 0, 1, 2, 2, 0] },
  A: { name: "A", frets: [0, 2, 2, 2, 0, null] }
}, Ul = ["C", "G", "D", "Em"], Df = ["C", "G", "D", "Em", "Am", "E", "A"], Uk = { min: 0, max: 3, fixed: "" };
function Bf(r) {
  const i = [...r];
  for (let o = i.length - 1; o > 0; o--) {
    const u = Math.floor(Math.random() * (o + 1));
    [i[o], i[u]] = [i[u], i[o]];
  }
  return i;
}
function Hk({ onBack: r }) {
  const [i, o] = _.useState(4), [u, c] = _.useState(() => Bf(Ul)), [f, m] = _.useState(0), [h, k] = _.useState(null), [x, v] = _.useState([]), [y, j] = _.useState(0), S = f >= u.length, b = Kk[u[Math.min(f, u.length - 1)]], E = i === 4 ? Ul : Df, N = b.frets.flatMap(($, P) => $ === null ? [] : [P]), A = b.frets.flatMap(($, P) => $ === null ? [P] : []), D = { ...Uk, strings: N }, H = b.frets.flatMap(($, P) => $ === null ? [] : [{
    ...Ge(P, $),
    kind: $ === 0 ? "anchor" : "shape",
    label: $ === 0 ? "○" : "●"
  }]);
  function z($ = i) {
    o($), c(Bf($ === 4 ? Ul : Df)), m(0), k(null), v([]), j(0);
  }
  function B($) {
    h || S || x.includes($) || ($ === b.name ? k($) : (v((P) => [...P, $]), j((P) => P + 1)));
  }
  function Z() {
    h && (m(($) => $ + 1), k(null), v([]));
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
            onChange: () => z(4)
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
            onChange: () => z(7)
          }
        ),
        " 7 sointua (lisäksi Am, E, A)"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Valinnan vaihtaminen aloittaa harjoituksen alusta." })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "journey-lesson", children: S ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsx("h3", { children: "Avosointukierros valmis" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Tunnistit kaikki ",
        i,
        " sointua. ",
        y ? `Vääriä valintoja yhteensä ${y}.` : "Kaikki soinnut tunnistettiin ensimmäisellä yrityksellä."
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: () => z(), children: "Harjoittele uudelleen" }) })
    ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h3", { children: "Mikä avoin sointu?" }),
        /* @__PURE__ */ a.jsxs("span", { children: [
          "Sointu ",
          f + 1,
          " / ",
          u.length
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Katso merkityt kielet ja nauhat. Mikä sointu tässä otteessa on?" }),
      /* @__PURE__ */ a.jsx(
        di,
        {
          area: D,
          marks: H,
          mutedStrings: A,
          disabled: !0,
          caption: "Avoin sointu · nauhat 0–3"
        }
      ),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "○ = vapaa kieli · ● = painettu nauha · × = älä soita tätä kieltä." }),
      /* @__PURE__ */ a.jsx("div", { className: "chord-answers", role: "group", "aria-label": "Valitse soinnun nimi", children: E.map(($) => /* @__PURE__ */ a.jsx(
        "button",
        {
          type: "button",
          className: h === $ ? "right" : x.includes($) ? "wrong" : "",
          disabled: !!h || x.includes($),
          "aria-pressed": h === $,
          onClick: () => B($),
          children: $
        },
        $
      )) }),
      /* @__PURE__ */ a.jsx(
        "p",
        {
          className: h ? "feedback good" : x.length ? "feedback bad" : "feedback",
          role: "status",
          "aria-live": "polite",
          "data-testid": "chord-feedback",
          children: h ? `Oikein! Tämä on ${b.name}-sointu.` : x.length ? "Ei aivan. Katso, mitkä kielet soivat vapaina ja missä nauhoissa sormet ovat." : ""
        }
      ),
      h && /* @__PURE__ */ a.jsx("div", { className: "action-row", children: /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", onClick: Z, children: f === u.length - 1 ? "Näytä yhteenveto" : "Seuraava sointu →" }) })
    ] }) }),
    /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Sointujen sävelten rakentamista ja vaikeampia sointumuotoja harjoitellaan myöhemmissä vaiheissa." })
  ] });
}
const Ne = (r, i) => ({ first: r, ...i ? { second: i } : {} }), fr = () => [
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("B♭", "F"),
  Ne("Gm"),
  Ne("Gm", "F"),
  Ne("Gm"),
  Ne("E♭", "F"),
  Ne("Gm")
], hr = () => [
  Ne("B♭", "F"),
  Ne("Gm", "Dm"),
  Ne("E♭", "F"),
  Ne("Gm", "Dm")
], mr = [
  "Yksi sointu, kaksi askelta",
  "sama riffi palaa taas",
  "kun sen soitan vielä kerran",
  "se jo jää mun sormiin, jää"
], zh = [
  "Pidän tauon, annan soida",
  "kuuntelen ja hengitän",
  "pienestäkin sävelestä",
  "löytyy tie eteenpäin"
], Gk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: fr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 43,
    bars: [...hr(), Ne("E♭"), { ...Ne("E♭"), passingBass: "F" }],
    lyrics: mr,
    note: "Lopun F kuullaan basson viimeisellä iskulla. Sitä ei ole vahvistettu erilliseksi F-soinnuksi."
  },
  { id: "interlude", title: "Välisoitto", start: 65, bars: [Ne("Gm", "F"), Ne("Gm")] },
  { id: "verse2", title: "Säkeistö 2", start: 72, bars: fr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 101,
    bars: [...hr(), Ne("E♭"), Ne("F")],
    lyrics: mr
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
    bars: fr(),
    lyrics: zh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 179,
    bars: [...hr(), Ne("E♭", "F"), Ne("Gm")],
    lyrics: mr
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
], Wk = [
  { id: "intro", title: "Intro", start: 0, bars: [Ne("Gm", "F"), Ne("Gm"), Ne("B♭", "F"), Ne("Gm")] },
  { id: "verse1", title: "Säkeistö 1", start: 14, bars: fr(), lyrics: [
    "Aamu piirtää viivan seinään",
    "kahvi jäähtyy pöydälle",
    "mä otan kitaran syliin",
    "ja aloitan uudelleen"
  ] },
  {
    id: "chorus1",
    title: "Kertosäe 1",
    start: 42,
    bars: [...hr(), Ne("E♭"), Ne("E♭")],
    lyrics: mr
  },
  // Kertosäkeen jälkeen ei ole akustisen version kahden tahdin välisoittoa.
  { id: "verse2", title: "Säkeistö 2", start: 63, bars: fr(), lyrics: [
    "Ei tarvitse kiirehtiä",
    "ei tarvitse osata kaikkea",
    "jokainen puhdas sävel",
    "vie lähemmäs omaa ääntä"
  ] },
  {
    id: "chorus2",
    title: "Kertosäe 2",
    start: 91,
    bars: [...hr(), Ne("E♭"), Ne("F")],
    lyrics: mr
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
    bars: fr(),
    lyrics: zh
  },
  {
    id: "chorus3",
    title: "Kertosäe 3",
    start: 167,
    bars: [...hr(), Ne("B♭", "F"), Ne("Gm"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: mr
  },
  {
    id: "outro",
    title: "Outro",
    start: 195,
    bars: [Ne("E♭", "F"), Ne("Gm", "F"), Ne("E♭", "F"), Ne("Gm")],
    lyrics: ["Yksi sointu, kaksi askelta", "sama riffi palaa taas"],
    note: "Viimeinen Gm jää soimaan kappaleen loppuun."
  }
], yr = {
  acoustic: Gk,
  normal: Wk
}, Qk = "normal", fu = "yksi-sointu-kaksi-askelta", Nu = {
  acoustic: fu + "-akustinen",
  normal: fu + "-normaali"
}, Vh = (r) => r === fu || Object.values(Nu).includes(r ?? "");
function Yk(r) {
  const i = Object.entries(Nu).find(([, o]) => o === r);
  return i ? i[0] : null;
}
const Jk = (r) => Nu[r], zf = (r) => {
  const i = Math.max(0, Math.floor(Number.isFinite(r) ? r : 0));
  return `${Math.floor(i / 60)}:${String(i % 60).padStart(2, "0")}`;
};
function Cu(r, i = "acoustic") {
  const o = yr[i], u = o[r], c = o[r + 1];
  return c ? (c.start - u.start) / u.bars.length : 240 / 69;
}
function Tu(r, i = "acoustic") {
  const o = yr[i], u = Math.max(0, Number.isFinite(r) ? r : 0);
  let c = 0;
  for (let y = 1; y < o.length && !(u < o[y].start); y++)
    c = y;
  const f = o[c];
  let m = 0;
  for (; m + 1 < f.bars.length && u >= ps(c, m + 1, i); )
    m++;
  const h = ps(c, m, i), k = Cu(c, i) / 4;
  let x = 1;
  for (; x < 4 && u >= h + x * k; ) x++;
  const v = f.bars[m];
  return {
    section: f,
    sectionIndex: c,
    barIndex: m,
    beat: x,
    chord: v.second && x >= 3 ? v.second : v.first
  };
}
function ps(r, i, o = "acoustic") {
  return yr[o][r].start + Cu(r, o) * i;
}
function Xk(r) {
  return yr[r].flatMap((i, o) => i.bars.flatMap((u, c) => {
    const f = ps(o, c, r), m = { section: i, sectionIndex: o, barIndex: c, part: "first", chord: u.first, time: f };
    if (!u.second) return [m];
    const h = Cu(o, r) / 2;
    return [m, { ...m, part: "second", chord: u.second, time: f + h }];
  }));
}
function Zk(r, i = "acoustic", o = !1) {
  const u = yr[i], c = Tu(r, i), f = c.section.bars[c.barIndex], m = c.beat >= 3 && f.second ? "second" : "first", h = Xk(i), k = h.findIndex((S) => S.sectionIndex === c.sectionIndex && S.barIndex === c.barIndex && S.part === m), v = [
    ...h.slice(k + 1).map((S) => ({ ...S, wrapped: !1 })),
    ...o ? h.slice(0, k + 1).map((S) => ({ ...S, wrapped: !0 })) : []
  ].find((S) => S.chord !== c.chord) ?? null;
  let y = null;
  const j = c.sectionIndex === u.length - 1;
  if (c.barIndex === c.section.bars.length - 1 && (!j || o)) {
    const S = j ? 0 : c.sectionIndex + 1, b = u[S], E = b.bars[0].first;
    y = {
      section: b,
      sectionIndex: S,
      firstChord: E,
      wrapped: j,
      continues: E === (f.second ?? f.first)
    };
  }
  return { nextChord: v, nextSection: y };
}
function qk(r) {
  const i = r.filter((h) => h.lyrics?.length), o = (h) => 1 + (h.lyrics?.length ?? 0), u = i.reduce((h, k) => h + o(k), 0);
  let c = 0, f = 1 / 0, m = 0;
  for (let h = 0; h <= i.length; h++) {
    const k = Math.abs(u - 2 * m);
    (k < f || k === f && m >= u - m) && (c = h, f = k), h < i.length && (m += o(i[h]));
  }
  return [i.slice(0, c), i.slice(c)];
}
const hu = ["Gm", "F", "B♭", "E♭", "Dm", "C"], Kh = "musiikin-kartta:kappale-sointuvihjeet:v1", Ia = {
  Gm: 1,
  F: 1,
  "B♭": 2,
  "E♭": 2,
  Dm: 3,
  C: 4
}, Vf = {
  showChords: !0,
  level: 0,
  fadeOrder: Ia
};
function Aa(r, i) {
  return !i.showChords || i.level >= i.fadeOrder[r];
}
function Kf(r) {
  if (!r) return { ...Vf, fadeOrder: { ...Ia } };
  try {
    const i = JSON.parse(r);
    if (!i || typeof i != "object") throw new Error("Invalid settings");
    const o = i, u = o.level, c = { ...Ia }, f = o.fadeOrder;
    if (f && typeof f == "object") {
      const m = f;
      for (const h of hu)
        [1, 2, 3, 4].includes(m[h]) && (c[h] = m[h]);
    }
    return {
      showChords: typeof o.showChords == "boolean" ? o.showChords : !0,
      level: typeof u == "number" && [0, 1, 2, 3, 4].includes(u) ? u : 0,
      fadeOrder: c
    };
  } catch {
    return { ...Vf, fadeOrder: { ...Ia } };
  }
}
function ey() {
  try {
    return Kf(localStorage.getItem(Kh));
  } catch {
    return Kf(null);
  }
}
const ty = /^([A-H](?:[♭♯b#]*))([^/?]*)(\/[A-H][♭♯b#]*)?(\?)?$/;
function ny(r) {
  const i = ty.exec(r.trim());
  if (!i) return r;
  const [, o, , u = "", c = ""] = i;
  return o + "5" + u + c;
}
const iy = (r, i) => i === "power" ? ny(r) : r, ry = [
  { value: 0, label: "0 · Kaikki näkyvät" },
  { value: 1, label: "1 · Helppo: tutut pois" },
  { value: 2, label: "2 · Keskitaso: lisää pois" },
  { value: 3, label: "3 · Vaikea: viimeiset vihjeet" },
  { value: 4, label: "4 · Muistista: kaikki piilossa" }
], sy = [
  { value: 1, label: "1 · Piilota ensimmäisenä" },
  { value: 2, label: "2 · Piilota toisena" },
  { value: 3, label: "3 · Piilota kolmantena" },
  { value: 4, label: "4 · Piilota viimeisenä" }
];
function ay({ version: r, position: i, loop: o = !1, onSeek: u }) {
  const [c, f] = _.useState(ey), [m, h] = _.useState(null), [k, x] = _.useState(!1), [v, y] = _.useState("full"), j = (K) => iy(K, v), S = yr[r], b = Tu(i, r), { section: E, sectionIndex: N, barIndex: A, beat: D, chord: H } = b, z = D >= 3 && E.bars[A].second ? "second" : "first", B = (K, de, ce) => `${r}:${K}:${de}:${ce}`, Z = (K, de) => B(E.id, K, de), $ = Z(A, z), P = Aa(H, c), V = P && m === $, G = (K, de, ce) => !Aa(K, c) || m === Z(de, ce), me = c.showChords && c.level === 0, Te = hu.filter((K) => Aa(K, c)).length, { nextSection: X } = Zk(i, r, o), re = !!X && Aa(X.firstChord, c);
  return _.useEffect(() => {
    h(null);
  }, [$]), _.useEffect(() => {
    try {
      localStorage.setItem(Kh, JSON.stringify(c));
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
            onChange: (K) => {
              f((de) => ({ ...de, showChords: K.target.checked })), h(null);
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
            onChange: (K) => x(K.target.checked)
          }
        ),
        "Näytä koko sanoitus"
      ] }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "song-chord-display", children: [
        /* @__PURE__ */ a.jsx("legend", { children: "Sointumerkinnät" }),
        [["full", "Täydet soinnut"], ["power", "Power-soinnut"]].map(([K, de]) => /* @__PURE__ */ a.jsxs("label", { children: [
          /* @__PURE__ */ a.jsx(
            "input",
            {
              type: "radio",
              name: "song-chord-display",
              value: K,
              checked: v === K,
              onChange: () => y(K)
            }
          ),
          /* @__PURE__ */ a.jsx("span", { children: de })
        ] }, K))
      ] }),
      /* @__PURE__ */ a.jsxs("label", { className: "song-hint-level", htmlFor: "song-hint-level", children: [
        "Harjoitustaso",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-hint-level",
            value: c.level,
            disabled: !c.showChords,
            onChange: (K) => {
              const de = Number(K.target.value);
              f((ce) => ({ ...ce, level: de })), h(null);
            },
            children: ry.map((K) => /* @__PURE__ */ a.jsx("option", { value: K.value, children: K.label }, K.value))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsx("span", { className: "song-hint-progress", "aria-live": "polite", children: Te === 0 ? "Kaikki kuusi sointua näkyvät" : `Piilossa ${Te}/6 sointua` })
    ] }),
    c.showChords && c.level < 4 && /* @__PURE__ */ a.jsxs("details", { className: "song-fade-customize", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muokkaa sointujen piilotusjärjestystä" }),
      /* @__PURE__ */ a.jsx("p", { children: "Järjestys perustuu aluksi siihen, kuinka usein sointu toistuu kappaleessa, ei otteen tekniseen vaikeuteen. Muuta järjestys oman osaamisesi mukaan. Valinta säilyy molemmissa versioissa." }),
      /* @__PURE__ */ a.jsx("div", { className: "song-fade-order", children: hu.map((K) => /* @__PURE__ */ a.jsxs("label", { children: [
        K,
        /* @__PURE__ */ a.jsx(
          "select",
          {
            "aria-label": K + ": piilotusvaihe",
            value: c.fadeOrder[K],
            onChange: (de) => {
              const ce = Number(de.target.value);
              f((Q) => ({ ...Q, fadeOrder: { ...Q.fadeOrder, [K]: ce } })), h(null);
            },
            children: sy.map((de) => /* @__PURE__ */ a.jsx("option", { value: de.value, children: de.label }, de.value))
          }
        )
      ] }, K)) })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "song-chord-toolbar", children: [
      /* @__PURE__ */ a.jsxs("label", { htmlFor: "song-section-jump", children: [
        "Harjoiteltava osa",
        /* @__PURE__ */ a.jsx(
          "select",
          {
            id: "song-section-jump",
            value: E.id,
            onChange: (K) => {
              const de = S.find((ce) => ce.id === K.target.value);
              de && u(de.start);
            },
            children: S.map((K) => /* @__PURE__ */ a.jsxs("option", { value: K.id, children: [
              zf(K.start),
              " · ",
              K.title
            ] }, K.id))
          }
        )
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "song-now-next", children: [
        /* @__PURE__ */ a.jsxs("p", { className: "song-current-chord", children: [
          P && !V ? "Piilotettu sointu" : "Soiva sointu",
          /* @__PURE__ */ a.jsx("strong", { children: P && !V ? "?" : j(H) }),
          /* @__PURE__ */ a.jsxs("span", { children: [
            E.title,
            ", tahti ",
            A + 1,
            ", isku ",
            D,
            "/4"
          ] }),
          P && /* @__PURE__ */ a.jsx(
            "button",
            {
              type: "button",
              className: "song-reveal-chord",
              onClick: () => h(V ? null : $),
              children: V ? "Piilota vihje" : "Paljasta sointu"
            }
          )
        ] }),
        X && /* @__PURE__ */ a.jsxs("p", { className: "song-ahead song-next-chord", children: [
          "Seuraava sointu ",
          /* @__PURE__ */ a.jsx("strong", { children: re ? "?" : j(X.firstChord) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "song-bar-grid", role: "group", "aria-label": E.title + ": tahdit", children: E.bars.map((K, de) => {
      const ce = de === A, Q = ce && (D < 3 || !K.second), le = ce && D >= 3 && !!K.second, J = G(K.first, de, "first"), T = K.second ? G(K.second, de, "second") : !1, w = (J ? j(K.first) : "sointu piilossa") + (K.second ? " " + (T ? j(K.second) : "sointu piilossa") : "") + (me && K.passingBass ? " (basson kulku " + K.passingBass + ")" : "") + (me && K.possibleChord ? " (" + j(K.possibleChord + "?") + ")" : "");
      return /* @__PURE__ */ a.jsxs(
        "button",
        {
          type: "button",
          className: "song-measure" + (ce ? " active" : ""),
          "aria-pressed": ce,
          "aria-label": "Tahti " + (de + 1) + ": " + w + ". Siirry kohtaan " + zf(ps(N, de, r)),
          onClick: () => u(ps(N, de, r)),
          children: [
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-number", children: [
              "Tahti ",
              de + 1
            ] }),
            /* @__PURE__ */ a.jsxs("span", { className: "song-measure-chords", children: [
              /* @__PURE__ */ a.jsx("strong", { className: Q && J ? "now" : "", children: J ? j(K.first) : "?" }),
              K.second && /* @__PURE__ */ a.jsx("strong", { className: le && T ? "now" : "", children: T ? j(K.second) : "?" })
            ] }),
            me && K.passingBass && /* @__PURE__ */ a.jsxs("small", { children: [
              "Basso: (",
              K.passingBass,
              "), isku 4"
            ] }),
            me && K.possibleChord && /* @__PURE__ */ a.jsxs("small", { children: [
              "Mahdollinen (",
              j(K.possibleChord + "?"),
              ")"
            ] })
          ]
        },
        de
      );
    }) }),
    k ? /* @__PURE__ */ a.jsxs("div", { className: "song-all-lyrics", "aria-label": "Koko kappaleen sanat", children: [
      /* @__PURE__ */ a.jsx("h4", { children: "Koko kappaleen sanat" }),
      /* @__PURE__ */ a.jsx("div", { className: "song-all-lyrics-grid", children: qk(S).map((K, de) => /* @__PURE__ */ a.jsx("div", { className: "song-lyrics-column", children: K.map((ce) => /* @__PURE__ */ a.jsxs("section", { className: "song-lyrics-stanza", children: [
        /* @__PURE__ */ a.jsx("h5", { children: ce.title }),
        ce.lyrics?.map((Q, le) => /* @__PURE__ */ a.jsx("p", { children: Q }, le))
      ] }, ce.id)) }, de)) }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Instrumentaaliosissa ei ole laulunsanoja. Kolmannen säkeistökierron sanat ovat vahvistamatta." })
    ] }) : E.lyrics && /* @__PURE__ */ a.jsxs("div", { className: "song-section-lyrics", children: [
      /* @__PURE__ */ a.jsxs("h4", { children: [
        E.title,
        ": sanat"
      ] }),
      E.lyrics.map((K, de) => /* @__PURE__ */ a.jsx("p", { children: K }, de))
    ] }),
    me && E.note && /* @__PURE__ */ a.jsx("p", { className: "song-chord-note", children: E.note })
  ] });
}
const Ka = 7, oy = { name: "bluesasteikko", base: Ke.SCALES.mp.base, add: [[6, "♭5"]] }, Hl = [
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
    scale: oy,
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
function ly(r) {
  return Ke.scaleNotes(r).map(([i, o]) => Ke.noteName(Ka, i, o));
}
const Uh = (r) => r === "pentatonic" ? 5 : 7;
function uy(r, i, o) {
  const u = i.filter((h) => h >= 1 && h <= Uh(r.system)), c = Ke.fingeringBoxes(Ka, r.scale, r.system, u, o);
  if (r.id !== "blues") return c;
  const f = r.scale.add.map(([h]) => (Ka + h) % 12), m = (h, k) => k >= 0 && k <= o && f.includes((Ke.OPEN_PITCHES[h] + k) % 12);
  return c.map((h) => ({ ...h, positions: h.positions.map((k) => {
    const x = k.strings.map((y, j) => {
      if (!y.length) return y;
      const S = y[y.length - 1];
      return m(j, S + 1) ? [...y.slice(0, -1), S + 1] : y;
    }), v = x.flat();
    return { ...k, strings: x, start: Math.min(...v), end: Math.max(...v) };
  }) }));
}
const Uf = 17;
function cy({ open: r }) {
  const [i, o] = _.useState("mp"), [u, c] = _.useState({ pentatonic: [], "3nps": [] }), [f, m] = _.useState(!1), [h, k] = _.useState(!1), x = _.useRef(null), v = Hl.find((N) => N.id === i) ?? Hl[0], y = u[v.system], j = uy(v, y, Uf), S = j.some((N) => N.positions.length > 0), b = Ke.renderBoard(Ka, v.scale, Uf, {
    automatic: !0,
    boxes: j,
    onlyBoxNotes: S && f,
    label: v.title + (y.length ? ", " + y.map((N) => "boksi " + N).join(", ") : "")
  });
  _.useEffect(() => {
    const N = x.current;
    !N || !r || j.length === 1 && Ke.revealPositions(N, ".box-highlight");
  }, [b, r]);
  function E(N, A) {
    c((D) => ({ ...D, [v.system]: A ? [...D[v.system], N].sort((H, z) => H - z) : D[v.system].filter((H) => H !== N) }));
  }
  return /* @__PURE__ */ a.jsxs("section", { className: "song-scales-panel", "aria-label": "Kappaleeseen sopivat asteikot", children: [
    /* @__PURE__ */ a.jsx("div", { className: "song-scale-controls", children: /* @__PURE__ */ a.jsxs("label", { children: [
      "Asteikko",
      /* @__PURE__ */ a.jsx("select", { value: i, onChange: (N) => o(N.target.value), children: Hl.map((N) => /* @__PURE__ */ a.jsx("option", { value: N.id, children: N.title }, N.id)) })
    ] }) }),
    /* @__PURE__ */ a.jsxs("p", { className: "song-scale-notes", children: [
      /* @__PURE__ */ a.jsx("strong", { children: v.title }),
      /* @__PURE__ */ a.jsx("span", { children: ly(v.scale).join(" · ") })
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
    /* @__PURE__ */ a.jsxs("details", { className: "song-box-settings", open: h, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (N) => {
        N.preventDefault(), k((A) => !A);
      }, children: "Sormitusboksit ja näyttöasetukset" }),
      /* @__PURE__ */ a.jsx("p", { className: "song-box-system", children: v.system === "pentatonic" ? "Pentatoniset boksit (5)" : "3NPS: kolme säveltä per kieli (7)" }),
      /* @__PURE__ */ a.jsx("div", { className: "box-options", role: "group", "aria-label": "Näytettävät sormitusboksit", children: Array.from({ length: Uh(v.system) }, (N, A) => A + 1).map((N) => /* @__PURE__ */ a.jsxs("label", { className: "box-toggle", "data-box": N, children: [
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "checkbox",
            value: N,
            checked: y.includes(N),
            onChange: (A) => E(N, A.target.checked)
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
            checked: S && f,
            disabled: !S,
            onChange: (N) => m(N.target.checked)
          }
        ),
        "Näytä vain valittujen boksien sävelet"
      ] }),
      /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: S ? "Voit valita useita bokseja ja halutessasi piilottaa niiden ulkopuoliset sävelet." : "Valitse boksi, jos haluat korostaa sen sormituksen. Voit valita myös useita." })
    ] })
  ] });
}
const bt = ["backing", "guitar", "vocals"], dy = 0.05, fy = 5e-3;
function hy(r) {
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
const ui = 1152, my = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], py = [44100, 48e3, 32e3];
function Fa(r) {
  let i = 0;
  for (r.length >= 10 && r[0] === 73 && r[1] === 68 && r[2] === 51 && (i = 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0)); i + 4 <= r.length && !(r[i] === 255 && (r[i + 1] & 224) === 224); ) i++;
  const o = [];
  let u = 0, c = 0, f = i;
  for (; f + 4 <= r.length && r[f] === 255 && (r[f + 1] & 224) === 224; ) {
    const S = r[f + 1], b = r[f + 2], E = r[f + 3];
    if ((S >> 3 & 3) !== 3 || (S >> 1 & 3) !== 1) throw new Error("MP3: vain MPEG-1 Layer III on tuettu");
    const N = my[b >> 4 & 15] * 1e3, A = py[b >> 2 & 3];
    if (!N || !A) throw new Error(`MP3: virheellinen kehysotsake kohdassa ${f}`);
    const D = Math.floor(144 * N / A) + (b >> 1 & 1);
    if (f + D > r.length) break;
    if (!u)
      u = A, c = (E >> 6 & 3) === 3 ? 1 : 2;
    else if (A !== u) throw new Error("MP3: näytetaajuus vaihtuu kesken tiedoston");
    o.push(f), f += D;
  }
  if (!o.length) throw new Error("MP3: kehyksiä ei löytynyt");
  let m = 0, h = 0, k = 0;
  const x = o[0] + 4 + (c === 1 ? 17 : 32), v = String.fromCharCode(...r.subarray(x, x + 4));
  if (v === "Xing" || v === "Info") {
    k = 1;
    const S = r[x + 7], b = x + 8 + (S & 1 ? 4 : 0) + (S & 2 ? 4 : 0) + (S & 4 ? 100 : 0) + (S & 8 ? 4 : 0), E = r.subarray(b, b + 4);
    if (b + 24 <= o[1] && E.length === 4 && [...E].every((N) => N >= 32 && N < 127)) {
      const N = b + 21;
      m = r[N] << 4 | r[N + 1] >> 4, h = (r[N + 1] & 15) << 8 | r[N + 2];
    }
  }
  const y = Uint32Array.from(o.slice(k)), j = Math.max(0, y.length * ui - m - h);
  return { sampleRate: u, channels: c, frameOffsets: y, dataEnd: f, delay: m, padding: h, length: j };
}
const Hh = 2, vy = 1;
function Gl(r, i, o, u = 0) {
  const c = i + r.delay, f = c + o, m = r.frameOffsets.length, h = Math.max(0, Math.floor(c / ui) - Hh), k = Math.min(m, Math.ceil(f / ui) + vy + Math.ceil(u / ui));
  return { firstFrame: h, endFrame: k, skip: c - h * ui + u };
}
const ky = [[100, 160], [1e3, 1060], [3e3, 3060]], ls = 2048, In = (Hh + 1) * ui;
function Gh(r) {
  if (r.length < In + ls) return !1;
  let i = 0;
  for (let o = In; o < In + ls; o++) i += r[o] * r[o];
  return i >= 1e-6;
}
function yy(r, i, o, u, c = 1700) {
  if (!Gh(i)) return null;
  const f = u * ui - o.delay;
  let m = null, h = 1 / 0;
  for (let x = 0; x <= c; x++) {
    const v = f - x;
    if (v + In < 0 || v + In + ls > r.length) continue;
    let y = 0;
    for (let j = In; j < In + ls && y < h; j += 8) y = Math.max(y, Math.abs(i[j] - r[v + j]));
    y < h && (h = y, m = x);
  }
  if (m === null) return null;
  let k = 0;
  for (let x = In; x < In + ls; x++) k = Math.max(k, Math.abs(i[x] - r[f - m + x]));
  return k <= 1e-4 ? m : null;
}
function Wl(r, i, o) {
  const u = o.endFrame < i.frameOffsets.length ? i.frameOffsets[o.endFrame] : i.dataEnd;
  return r.slice(i.frameOffsets[o.firstFrame], u);
}
function gy(r, i) {
  let o;
  try {
    o = Fa(r);
  } catch {
    return null;
  }
  const u = o.frameOffsets;
  if (u.length < 3) return null;
  const c = u[0], f = u[1] - c;
  for (let k = 2; k < u.length; k++) if (u[k] - u[k - 1] !== f) return null;
  const m = Math.floor((i - c) / f);
  if (m < u.length || c + m * f !== i) return null;
  const h = new Uint32Array(m);
  for (let k = 0; k < m; k++) h[k] = c + k * f;
  return { ...o, frameOffsets: h, dataEnd: i, length: Math.max(0, m * ui - o.delay - o.padding) };
}
function xy(r) {
  return r.length < 10 ? null : (r[0] === 73 && r[1] === 68 && r[2] === 51 ? 10 + ((r[6] & 127) << 21 | (r[7] & 127) << 14 | (r[8] & 127) << 7 | r[9] & 127) + (r[5] & 16 ? 10 : 0) : 0) + 5 * 1441;
}
class jy {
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
      const f = {
        need: i,
        resolve: () => {
          o?.removeEventListener("abort", m), u();
        },
        reject: (h) => {
          o?.removeEventListener("abort", m), c(h);
        }
      }, m = () => {
        this.waiters = this.waiters.filter((h) => h !== f), f.reject(o.reason);
      };
      this.waiters.push(f), o?.addEventListener("abort", m, { once: !0 });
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
const Hf = 16, wy = 0.8;
function Sy(r, i) {
  if (r.done) return !0;
  const o = r.layout;
  if (!o || i <= 0) return !1;
  const u = o.frameOffsets[0], c = (r.total - u) / i, f = u + c * Hf + 4 * (o.frameOffsets[1] - u);
  if (r.received < f) return !1;
  const m = r.rate();
  if (m === null) return !1;
  const h = r.total - wy * m * Math.max(0, i - Hf);
  return r.received >= h;
}
const Ey = 10, Gf = 4, Ny = 6, Cy = 400, Ty = 256, My = 480;
class Wf extends Error {
}
class Qf extends Error {
}
const Wh = (r, i) => i ? Wh(i, r % i) : r, Yf = (r, i) => i < r.frameOffsets.length ? r.frameOffsets[i] : r.dataEnd;
class Ql {
  constructor(i, o = {}) {
    this.context = i, this.fetchImpl = o.fetch ?? ((f, m) => fetch(f, m)), this.now = o.now ?? (() => performance.now()), this.setIntervalImpl = o.setInterval ?? ((f, m) => setInterval(f, m)), this.clearIntervalImpl = o.clearInterval ?? ((f) => clearInterval(f)), this.decoderFor = o.decoderFor, this.progressive = o.progressive ?? !1, this.sleep = o.sleep ?? ((f) => new Promise((m) => setTimeout(m, f)));
    const u = {}, c = {};
    for (const f of bt)
      u[f] = i.createGain(), c[f] = i.createGain(), u[f].connect(c[f]), c[f].connect(i.destination);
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
      const f = o.buffers[c];
      return u + f.length * f.numberOfChannels * 4;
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
    const f = this.now();
    this.record("lataus-alku");
    try {
      const m = {};
      if (this.progressive) {
        const j = await this.loadProgressive(i, u, f);
        if (!c()) return "peruttu";
        Object.assign(m, j);
      } else {
        const j = await Promise.all(bt.map(async (S) => {
          const b = await this.fetchImpl(i[S], { signal: u.signal });
          if (!b.ok) throw new Error(`${S}: HTTP ${b.status}`);
          const E = new Uint8Array(await b.arrayBuffer());
          return this.record("ladattu", { track: S, bytes: E.byteLength, kesto: Math.round(this.now() - f) }), E;
        }));
        if (!c()) return "peruttu";
        bt.forEach((S, b) => {
          m[S] = { bytes: j[b], layout: Fa(j[b]) };
        }), this.setState("puretaan");
      }
      if (new Set(bt.map((j) => m[j].layout.sampleRate)).size !== 1) throw new Error("Raitojen näytetaajuudet eroavat");
      const k = m.backing.layout.sampleRate, x = Math.max(...bt.map((j) => m[j].layout.channels));
      (k !== this.rate || x !== this.channels) && (this.slots = []), this.rate = k, this.channels = x;
      const v = this.grid;
      if (v > My) throw new Qf(`Äänikontekstin näytetaajuus ${this.context.sampleRate} Hz ei sovi ${k} Hz:n raitojen näytetarkkaan paloitukseen`);
      if (this.length = Math.floor(Math.min(...bt.map((j) => m[j].layout.length)) / v) * v, this.data = m, this.gen++, k !== this.context.sampleRate && this.record("naytetaajuus-ero", { mp3: k, konteksti: this.context.sampleRate, ruudukko: v }), this.decoderDelay === null && await this.calibrate(m, c), !c()) return "peruttu";
      const y = await this.obtain(0);
      if (!c()) return "peruttu";
      if (!y) throw new Error("Puskurialtaassa ei ole tilaa");
      if (this.streams.length) {
        for (; !this.streams.every((j) => Sy(j, this.duration)); ) {
          const j = this.streams.find((S) => S.error);
          if (j) throw j.error;
          if (await this.sleep(100), !c()) return "peruttu";
        }
        this.record("alku-valmis", { tavut: this.streams.map((j) => j.received), kesto: Math.round(this.now() - f) });
      }
      return this.controller = null, this.record("valmis", {
        kesto: Math.round(this.now() - f),
        bytes: this.bufferBytes,
        compressed: this.compressedBytes,
        duration: this.duration,
        sampleRate: k
      }), this.setState("valmis"), "valmis";
    } catch (m) {
      return c() ? (this.controller = null, this.abortStreams(), this.data = null, this.length = 0, this.error = m instanceof Error ? m.message : String(m), this.errorKind = m instanceof Wf ? "kalibrointi" : m instanceof Qf ? "naytetaajuus" : "lataus", this.record("virhe", { message: this.error, laji: this.errorKind }), this.setState("virhe"), "virhe") : "peruttu";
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
    }, Cy), this.pump(), !0;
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
    const u = this.context.currentTime * this.context.sampleRate, c = o.items.findIndex((f, m) => m > 0 && f.timelineStart === 0 && f.frame > u);
    if (c > 0) {
      const f = o.items.splice(c);
      for (const m of f) this.stopItem(m);
      o.nextFrame = f[0].frame, o.nextTimeline = this.length;
    }
  }
  /** Raidan taso (äänenvoimakkuus × tasapaino, 0 kun raita on pois). Soitto ei katkea. */
  setLevel(i, o) {
    const u = this.levels[i].gain;
    typeof u.setTargetAtTime == "function" ? u.setTargetAtTime(o, this.context.currentTime, fy) : u.value = o;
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
    for (const m of o.items)
      if (m.frame <= u) c = m;
      else break;
    if (u <= c.frame) return c.timelineStart / this.rate;
    const f = Math.min((u - c.frame) * this.rate / this.context.sampleRate, c.length);
    return Math.min(c.timelineStart + f, this.length) / this.rate;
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
    const f = Gl(c.layout, o, u, this.decoderDelay ?? 0);
    await c.ready?.(Yf(c.layout, f.endFrame));
    const m = await this.decoder().decodeAudioData(Wl(c.bytes, c.layout, f).buffer);
    return Array.from({ length: m.numberOfChannels }, (h, k) => m.getChannelData(k).slice(f.skip, f.skip + u));
  }
  /**
   * Käynnistää raitojen virtalatauksen ja palauttaa rakenteen heti, kun alkutavut riittävät
   * ennustukseen. Jos ennustus ei ole varma (tai virtaa ei ole), raita ladataan kokonaan ennen jäsennystä.
   */
  async loadProgressive(i, o, u) {
    const c = new AbortController();
    this.streamController = c, o.signal.addEventListener("abort", () => c.abort(), { once: !0 });
    const f = [];
    this.streams = f;
    const m = await Promise.all(bt.map(async (h) => {
      const k = await this.fetchImpl(i[h], { signal: c.signal });
      if (!k.ok) throw new Error(`${h}: HTTP ${k.status}`);
      const x = Number(k.headers.get("Content-Length"));
      if (!k.body || !Number.isSafeInteger(x) || x <= 0) {
        const S = new Uint8Array(await k.arrayBuffer());
        return this.record("ladattu", { track: h, bytes: S.byteLength, kesto: Math.round(this.now() - u), virta: !1 }), [h, { bytes: S, layout: Fa(S) }];
      }
      const v = new jy(x, this.now);
      f.push(v), v.run(k.body).then(() => {
        v.done && this.record("ladattu", { track: h, bytes: x, kesto: Math.round((v.doneAt ?? this.now()) - u), virta: !0 });
      }), await v.waitForBytes(10);
      const y = Math.min(x, xy(v.bytes.subarray(0, v.received)) ?? x);
      await v.waitForBytes(y), this.record("ensitavut", { track: h, kesto: Math.round((v.firstByteAt ?? this.now()) - u) });
      let j = gy(v.bytes.subarray(0, Math.max(y, v.received)), x);
      if (j || (this.record("virta-ei-ennustetta", { track: h }), await v.waitForBytes(x), j = Fa(v.bytes)), v.useLayout(j), v.error) throw v.error;
      return [h, { bytes: v.bytes, layout: j, ready: (S, b) => v.waitForBytes(S, b), has: (S) => v.has(S) }];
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
    const u = this.decoder(), c = [], f = [];
    for (const m of bt) {
      const h = i[m].layout.frameOffsets.length, k = ky.filter(([, x]) => h > x + 2);
      if (!k.length && h >= 16) {
        const x = Math.max(4, Math.floor(h / 3));
        k.push([x, Math.min(h - 2, x + 60)]);
      }
      for (const [x, v] of k) f.push([m, x, v]);
    }
    f.sort((m, h) => m[2] - h[2]);
    for (const [m, h, k] of f) {
      const { bytes: x, layout: v } = i[m];
      if (await i[m].ready?.(v.frameOffsets[k]), !o()) return;
      const y = await u.decodeAudioData(Wl(x, v, { firstFrame: h, endFrame: k }).buffer);
      if (!o()) return;
      if (!Gh(y.getChannelData(0))) {
        c.push(`${m}@${h}: hiljainen`);
        continue;
      }
      const j = await u.decodeAudioData(x.slice(0, v.frameOffsets[k]).buffer);
      if (!o()) return;
      const S = yy(j.getChannelData(0), y.getChannelData(0), v, h);
      if (S !== null) {
        this.decoderDelay = S, this.record("kalibroitu", { track: m, kehys: h, dekooderiviive: S });
        return;
      }
      c.push(`${m}@${h}: ei bittitarkkaa vastaavuutta`);
    }
    throw this.record("kalibrointi-epaonnistui", { yritykset: c }), new Wf("Selaimen MP3-purkua ei voitu kohdistaa aikajanaan");
  }
  decoder() {
    return this.rate === this.context.sampleRate ? this.context : this.decoderFor ? this.decoderFor(this.rate) : new OfflineAudioContext(1, 1, this.rate);
  }
  /** Kohdistusruudukko MP3-näytteinä: 1, kun taajuudet ovat samat; muuten pienin pituus, joka on kokonainen kontekstin kehysmäärä. */
  get grid() {
    const i = Math.round(this.context.sampleRate);
    return this.rate && i !== this.rate ? this.rate / Wh(this.rate, i) : 1;
  }
  get segmentLength() {
    const i = this.grid;
    return Math.floor(Math.round(Ey * this.rate) / i) * i;
  }
  /** Vapaa allaspaikka: varaamaton tai vanhentunut ensin, sitten pisimpään käyttämätön; uusi vain tarvittaessa. */
  freeSlot() {
    const i = this.slots.filter((u) => u.users === 0 && !u.filling), o = i.find((u) => !u.ready || u.gen !== this.gen);
    if (o) return o;
    if (i.length && this.slots.length >= Gf) return i.reduce((u, c) => u.used <= c.used ? u : c);
    if (this.slots.length < Gf) {
      const u = {};
      for (const f of bt) u[f] = this.context.createBuffer(this.channels, this.segmentLength, this.rate);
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
    const o = this.gen, u = this.slots.find((x) => x.ready && x.gen === o && i >= x.start && i < x.start + x.length);
    if (u)
      return u.used = ++this.useCounter, Promise.resolve(u);
    const c = this.pending.find((x) => x.gen === o && i >= x.start && i < x.start + x.length);
    if (c) return c.promise;
    const f = this.data, m = this.freeSlot();
    if (!m || !f) return Promise.resolve(null);
    const h = Math.min(this.segmentLength, this.length - i), k = { gen: o, start: i, length: h, promise: Promise.resolve(null) };
    return k.promise = this.fill(m, f, o, i, h).finally(() => {
      this.pending = this.pending.filter((x) => x !== k);
    }), this.pending.push(k), k.promise;
  }
  async fill(i, o, u, c, f) {
    Object.assign(i, { gen: u, start: c, length: f, ready: !1, filling: !0 });
    const m = this.now();
    try {
      const h = this.decoder(), k = this.missingBytes(o, c, f);
      if (k)
        try {
          await k();
        } catch (v) {
          if (u !== this.gen)
            return i.filling = !1, i.gen = -1, null;
          throw v;
        }
      const x = await Promise.all(bt.map(async (v) => {
        const { bytes: y, layout: j } = o[v], S = Gl(j, c, f, this.decoderDelay ?? 0), b = await h.decodeAudioData(Wl(y, j, S).buffer);
        return { track: v, buffer: b, plan: S };
      }));
      if (i.filling = !1, u !== this.gen)
        return i.gen = -1, null;
      for (const { track: v, buffer: y, plan: j } of x) {
        const S = i.buffers[v];
        for (let b = 0; b < S.numberOfChannels; b++) {
          const E = y.getChannelData(Math.min(b, y.numberOfChannels - 1)).subarray(j.skip, j.skip + f);
          S.copyToChannel(E, b, 0), E.length < f && (S.copyToChannel(new Float32Array(f - E.length), b, E.length), this.record("pala-lyhyt", { track: v, start: c, puuttuu: f - E.length }));
        }
      }
      return i.ready = !0, i.used = ++this.useCounter, this.record("pala", { start: c / this.rate, length: f / this.rate, kesto: Math.round(this.now() - m) }), i;
    } catch (h) {
      throw i.filling = !1, i.gen = -1, h;
    }
  }
  /** Palan puuttuvien tavujen odotus tai null, jos kaikkien raitojen tavut ovat jo saapuneet. */
  missingBytes(i, o, u) {
    const c = bt.map((f) => Yf(i[f].layout, Gl(i[f].layout, o, u, this.decoderDelay ?? 0).endFrame));
    return bt.every((f, m) => i[f].has?.(c[m]) ?? !0) ? null : (f) => Promise.all(bt.map((m, h) => i[m].ready?.(c[h], f)));
  }
  /**
   * Virtalataus: odotetaanko kohdasta start alkavan palan tavuja. Odotus ei pidä pumppua eikä allaspaikkaa varattuna,
   * joten kelaus jo ladattuun kohtaan soi heti. Vain odottanut istunto jatkaa (tai kaatuu) odotuksen päätyttyä.
   */
  awaitBytes(i, o) {
    const u = this.data, c = this.gen, f = (k) => k.gen === c && o >= k.start && o < k.start + k.length;
    if (!u || this.slots.some((k) => k.ready && f(k)) || this.pending.some(f)) return !1;
    const m = this.missingBytes(u, o, Math.min(this.segmentLength, this.length - o));
    if (!m) return !1;
    const h = new AbortController();
    return i.byteWait = h, this.setWaiting(!0), m(h.signal).then(() => {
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
          if (i.nextFrame !== null && i.nextFrame / this.context.sampleRate - this.context.currentTime >= Ny) return;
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
    const c = this.context.sampleRate, f = u - o.start, m = o.length - f, h = Math.ceil((this.context.currentTime + dy) * c);
    let k = i.nextFrame ?? h;
    i.nextFrame !== null && i.nextFrame < Math.ceil(this.context.currentTime * c) + Ty && (this.record("alivuoto", { myohassa: Math.round((this.context.currentTime * c - i.nextFrame) / c * 1e3) }), k = h);
    const x = k / c, v = Math.round(m * c / this.rate), y = bt.map((S) => {
      const b = this.context.createBufferSource();
      return b.buffer = o.buffers[S], b.connect(this.inputs[S]), b.start(x, f / this.rate), b.stop((k + v) / c), b;
    }), j = { slot: o, frame: k, timelineStart: u, length: m, sources: y, done: !1 };
    o.users++, y[0].onended = () => this.finished(i, j), i.items.push(j), i.items.length === 1 ? this.record("soitto", { when: x, offset: u / this.rate, contextTime: this.context.currentTime }) : this.record("pala-ajastettu", { when: x, offset: u / this.rate, pituus: m / this.rate }), i.nextFrame = k + v, i.nextTimeline = u + m;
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
const by = 250, _y = 1e3, Qh = 0.5, Ay = 2e3, Py = 4e3;
class Ly {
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
  status(i = by) {
    const o = this.samples[this.samples.length - 1];
    if (!o) return "unknown";
    for (let u = this.samples.length - 2; u >= 0; u--) {
      const c = this.samples[u], f = o.wall - c.wall;
      if (f < i) continue;
      return (o.context - c.context) * 1e3 < Qh * f ? "stalled" : "ok";
    }
    return "unknown";
  }
}
function mu(r, i, o) {
  return new Promise((u, c) => {
    const f = setTimeout(() => c(new Error(`${o}: aikaraja ${i} ms`)), i);
    r.then((m) => {
      clearTimeout(f), u(m);
    }, (m) => {
      clearTimeout(f), c(m);
    });
  });
}
async function Ry(r, i = Py) {
  try {
    await mu(r.resume(), i, "resume");
  } catch {
  }
}
async function Oy(r, i = Ay) {
  try {
    return r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (typeof r.suspend == "function" && r.state === "running" && await mu(r.suspend(), i, "suspend"), r.state === "closed" ? { ok: !1, reason: "konteksti suljettu" } : (await mu(r.resume(), i, "resume"), r.state !== "running" ? { ok: !1, reason: `tila ${r.state}` } : { ok: !0 }));
  } catch (o) {
    const u = o instanceof DOMException || o instanceof Error ? o.name : "", c = o instanceof Error ? o.message : String(o);
    return { ok: !1, reason: u && u !== "Error" ? `${u}: ${c}` : c };
  }
}
async function $y(r, {
  ms: i = 300,
  now: o = () => performance.now(),
  wait: u = (c) => new Promise((f) => setTimeout(f, c))
} = {}) {
  const c = r(), f = o();
  await u(i);
  const m = (r() - c) * 1e3, h = o() - f;
  return m >= Qh * Math.max(i, h);
}
const Iy = 2e3, Yl = { visible: !1, text: "", percent: null, announce: "" };
function Fy(r) {
  return r.complete ? 100 : r.total ? Math.min(99, Math.floor(r.received / r.total * 100)) : null;
}
class Dy {
  sawIncomplete = !1;
  doneUntil = 0;
  announcedStart = !1;
  update(i, o, u) {
    if (!i || o === "tyhja" || o === "virhe")
      return this.reset(), Yl;
    if (!i.complete) {
      this.doneUntil = 0;
      const c = Fy(i);
      if (c === null && o === "ladataan") return Yl;
      this.sawIncomplete = !0;
      const f = this.announcedStart ? "" : "Kappaleen lataus jatkuu taustalla.";
      return this.announcedStart = !0, c === null ? { visible: !0, text: "Ladataan kappaletta…", percent: null, announce: f } : { visible: !0, text: `Ladattu ${c} %`, percent: c, announce: f };
    }
    return this.sawIncomplete ? (this.sawIncomplete = !1, this.doneUntil = u + Iy, { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "Kappale ladattu." }) : u < this.doneUntil ? { visible: !0, text: "Ladattu 100 %", percent: 100, announce: "" } : Yl;
  }
  reset() {
    this.sawIncomplete = !1, this.doneUntil = 0, this.announcedStart = !1;
  }
}
const By = { visible: !1, text: "", percent: null, announce: "" }, zy = 1e3;
function Vy({ read: r, state: i }) {
  const o = _.useRef(new Dy()), [u, c] = _.useState(By), f = _.useRef(r);
  f.current = r, _.useEffect(() => {
    const h = setInterval(() => {
      const k = f.current(), x = o.current.update(k?.status ?? null, k?.state ?? "tyhja", performance.now());
      c((v) => v.visible === x.visible && v.text === x.text && v.percent === x.percent && (x.announce === "" || v.announce === x.announce) && (x.visible || v.announce === "") ? v : { ...x, announce: x.visible ? x.announce || v.announce : "" });
    }, zy);
    return () => clearInterval(h);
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
const Ky = _.memo(Vy, (r, i) => r.state === i.state), Mu = typeof location < "u" ? new URLSearchParams(location.search) : new URLSearchParams(), Uy = Mu.get("soitin") === "vanha", cn = !Uy, Yh = cn && typeof navigator < "u" && navigator.webdriver === !0, Hy = Yh && Mu.get("naytetaajuus") === "44100" ? 44100 : 48e3, Gy = cn && Mu.get("lataus") !== "koko";
function Wy() {
  const r = new URL(location.href);
  return r.searchParams.set("soitin", "vanha"), r.pathname + r.search + r.hash;
}
const Qy = () => typeof navigator < "u" ? navigator.audioSession : void 0;
let Jh = null;
function Yy() {
  return Yk(new URLSearchParams(location.search).get("kappale")) ?? Jh ?? Qk;
}
function Jy(r) {
  Jh = r;
  const i = new URL(location.href);
  Vh(i.searchParams.get("kappale")) && (i.searchParams.set("kappale", Jk(r)), history.replaceState(history.state, "", i.pathname + i.search + i.hash));
}
const Xy = {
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
}, Jf = 1e-3;
function Xf(r, i) {
  try {
    r.currentTime = i;
  } catch {
  }
}
function Zf(r) {
  if (!Number.isFinite(r) || r < 0) return "0:00";
  const i = Math.floor(r);
  return String(Math.floor(i / 60)) + ":" + String(i % 60).padStart(2, "0");
}
function Zy({ onBack: r }) {
  const i = _.useRef(null), o = _.useRef(null), u = _.useRef(null), c = _.useRef(0), f = _.useRef(new Th()), m = _.useRef(null), h = _.useRef(null), k = _.useRef(0), x = _.useRef(new Ly()), v = _.useRef(!1), y = _.useRef(!1), j = _.useRef(!1), [S, b] = _.useState(""), [E, N] = _.useState(!1), [A, D] = _.useState("tyhja"), [H, z] = _.useState(!1), [B, Z] = _.useState(Yy), $ = Xy[B], [P, V] = _.useState(!1), [G, me] = _.useState(!0), [Te, X] = _.useState(!0), [re, K] = _.useState(!1), [de, ce] = _.useState(!1), [Q, le] = _.useState(!1), [J, T] = _.useState($v), [w] = _.useState(() => Jv()), ee = _.useRef(null), [ke, _e] = _.useState(""), [U, ie] = _.useState(0), [be, De] = _.useState(0), [ne, ae] = _.useState("");
  function oe(I = !1, fe, se) {
    const ue = i.current;
    if (ue)
      for (const he of [o.current, u.current])
        he && (!fe || he === fe) && f.current.align(ue, he, I, void 0, se);
  }
  function we() {
    return [
      ["backing", i.current, !0],
      ["guitar", o.current, G],
      ["vocals", u.current, Te]
    ];
  }
  function Ae(I = J, fe) {
    if (cn) {
      const se = h.current?.player;
      if (se) for (const [ue, , he] of we()) se.setLevel(ue, Ol(ue, I, fe?.[ue] ?? he));
      return;
    }
    for (const [se, ue, he] of we()) {
      if (!ue) continue;
      const xe = Ol(se, I, fe?.[se] ?? he);
      if (w === "webaudio" && ee.current?.routed(ue))
        ee.current.setLevel(ue, xe);
      else
        try {
          ue.volume = Ol(se, I);
        } catch {
        }
    }
  }
  function ye(I) {
    T(I), Iv(I), Ae(I);
  }
  function ge() {
    if (cn) {
      const I = h.current?.player;
      I?.playing && ie(I.pause());
    }
    c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), V(!1);
  }
  function Se(I) {
    if (I !== B) {
      cn && (k.current++, h.current?.player.release()), m.current = null, ge();
      for (const fe of [i.current, o.current, u.current])
        if (fe)
          try {
            fe.currentTime = 0;
          } catch {
          }
      ie(0), De(0), ae(""), N(!1), b(""), Z(I), Jy(I);
    }
  }
  function $e(I) {
    if (cn) {
      const ue = h.current?.player, he = Math.max(0, Math.min(I, be > 0 ? be : I));
      ie(he), ue?.state === "valmis" ? (m.current = null, ue.seek(he)) : m.current = he;
      return;
    }
    const fe = i.current;
    if (!fe || !Number.isFinite(I)) return;
    const se = Math.max(0, Math.min(I, Number.isFinite(fe.duration) ? fe.duration : I));
    m.current = se, ie(se), Xf(fe, se);
  }
  function Pe(I) {
    const fe = m.current;
    if (fe === null || I !== i.current || I.seeking) return;
    const se = Number.isFinite(I.duration) ? Math.min(fe, I.duration) : fe;
    if (se !== fe && (m.current = se, ie(se)), Math.abs(I.currentTime - se) < Jf) return;
    const ue = I.seekable;
    for (let he = 0; he < ue.length; he++)
      if (ue.start(he) <= se && se <= ue.end(he)) {
        Xf(I, se);
        return;
      }
  }
  function Be(I) {
    if (I !== i.current) return;
    const fe = m.current;
    if (fe === null)
      ie(I.currentTime);
    else if (I.readyState >= 1 && !I.seeking && Math.abs(I.currentTime - fe) < Jf) {
      m.current = null, oe(!0);
      return;
    }
    I.paused || oe();
  }
  function We() {
    if (h.current) return h.current;
    try {
      const I = hy({ sampleRate: Hy }), fe = new Ql(I, { progressive: Gy });
      return fe.onStateChange = D, fe.onWaitingChange = z, fe.onError = (se) => {
        const ue = fe.position();
        m.current = ue, V(!1), ie(ue), ae(`Toisto keskeytyi (${se}). Paina Soita uudelleen.`);
      }, fe.onEnded = () => {
        V(!1), ie(fe.duration);
      }, I.onstatechange = () => {
        I.state === "interrupted" && (j.current = !0), I.state !== "running" && fe.playing && (ie(fe.pause()), V(!1));
      }, x.current.reset(), v.current = !1, h.current = { context: I, player: fe }, j.current = !1, Ae(), fe.setLoop(re), Yh && (window.__kappaleD1 = { context: I, player: fe }), h.current;
    } catch (I) {
      return ae("Web Audio ei ole käytettävissä tässä selaimessa. " + (I instanceof Error ? I.message : "")), N(!0), null;
    }
  }
  function Fe() {
    k.current++;
    const I = h.current;
    h.current = null, I && (I.context.onstatechange = null, I.player.dispose(), I.context.close().catch(() => {
    })), x.current.reset(), v.current = !1, delete window.__kappaleD1;
  }
  async function Je(I, fe) {
    y.current = !0, b("Palautetaan ääntä…");
    try {
      const se = await Oy(I), ue = se.ok && await $y(() => I.currentTime);
      if (fe !== k.current) return !1;
      if (x.current.reset(), ue)
        return v.current = !1, !0;
      if (se.reason?.startsWith("NotAllowedError"))
        return ae("Ääni ei käynnistynyt. Paina Soita uudelleen."), !1;
      const he = m.current ?? h.current?.player.position() ?? 0;
      return Fe(), m.current = he, ie(he), D("tyhja"), ae("Ääntä ei saatu palautettua. Paina Soita, niin soitin käynnistetään uudelleen samasta kohdasta."), !1;
    } finally {
      y.current = !1, b("");
    }
  }
  function st() {
    const I = h.current?.player, fe = m.current ?? (I?.state === "valmis" ? I.position() : U);
    Fe(), m.current = fe > 0 ? fe : null, ie(fe), D("tyhja");
  }
  async function Ot() {
    if (y.current) return;
    b("");
    const I = h.current?.player;
    if (I && (I.state === "ladataan" || I.state === "puretaan")) {
      k.current++, I.cancel();
      return;
    }
    j.current && h.current && !P && st();
    const fe = We();
    if (!fe) return;
    const { context: se, player: ue } = fe;
    if (P) {
      ie(ue.pause()), V(!1);
      return;
    }
    const he = se.state === "running" ? Promise.resolve() : Ry(se);
    ae(""), N(!1);
    const xe = ++k.current;
    if (ue.state !== "valmis") {
      const tt = await ue.load({ backing: $.backing, guitar: $.guitar, vocals: $.vocals });
      if (xe !== k.current) return;
      if (tt === "virhe") {
        const vt = ue instanceof Ql ? ue.errorKind : "lataus", Et = vt === "kalibrointi" || vt === "naytetaajuus";
        ae(Et ? `Soitin ei voi purkaa kappaleen ääntä tässä selaimessa (${ue.error}).` : "Kappaleen lataus epäonnistui. Tarkista yhteys ja paina Soita uudelleen."), N(Et);
        return;
      }
      if (tt !== "valmis") return;
      De(ue.duration);
    }
    if (await he, xe !== k.current) return;
    if (j.current) {
      b("Soitin oli taustalla latauksen aikana. Paina Soita aloittaaksesi.");
      return;
    }
    if (se.state !== "running") {
      ae(`Ääni ei käynnistynyt (Web Audio: ${se.state}). Paina Soita uudelleen.`);
      return;
    }
    if (v.current || x.current.status() === "stalled") {
      if (!await Je(se, xe) || xe !== k.current) return;
      if (j.current) {
        b("Soitin oli taustalla. Paina Soita jatkaaksesi samasta kohdasta.");
        return;
      }
    }
    m.current !== null && (ue.seek(m.current), m.current = null);
    let Oe = ue.position();
    if (Oe >= ue.duration - 0.05 && (Oe = 0), !ue.play(Oe)) {
      ae("Toisto epäonnistui. Paina Soita uudelleen.");
      return;
    }
    ie(Oe), V(!0);
  }
  async function at() {
    if (cn) {
      await Ot();
      return;
    }
    const I = i.current, fe = o.current, se = u.current;
    if (!I || !fe || !se) return;
    if (P) {
      ge();
      return;
    }
    ae("");
    const ue = m.current ?? I.currentTime;
    if (Number.isFinite(I.duration) && ue >= I.duration - 0.05 && $e(0), Pe(I), w === "webaudio") {
      const Oe = ee.current ??= new qv(), tt = Oe.unlock() && [I, fe, se].map((vt) => Oe.route(vt)).every(Boolean);
      _e(tt ? "" : "Äänenvoimakkuutta ei voi säätää tässä selaimessa. Käytä laitteen äänenvoimakkuuspainikkeita. " + Oe.lastError);
    }
    Ae(), fe.muted = !G, se.muted = !Te, oe(!0, void 0, Dv);
    const he = ++c.current;
    G || fe.pause(), Te || se.pause();
    const xe = [I, ...G ? [fe] : [], ...Te ? [se] : []];
    if (!Ch(xe)) {
      zv(xe);
      const Oe = await Vv(xe, Bv, () => he !== c.current);
      if (Oe === "ohitettu" || he !== c.current) return;
      if (Oe === "virhe") {
        ge(), ae("Toisto epäonnistui. Tarkista, että valitun version kaikki kolme MP3-raitaa ovat paikallaan.");
        return;
      }
    }
    try {
      if (f.current.hold(performance.now() + xf), await Promise.all(xe.map((Oe) => Oe.play())), he !== c.current) return;
      if (f.current.hold(performance.now() + xf), oe(), V(!0), w === "webaudio" && ee.current?.routed(I)) {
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
  function Ve(I, fe, se) {
    if (!I) return;
    if (I.muted = !fe, !fe) {
      I.pause();
      return;
    }
    !i.current || !P || (oe(!0, I), I.play().catch(() => ae(se + " ei käynnistynyt. Pysäytä ja soita uudelleen.")));
  }
  function nt(I) {
    me(I), Ae(J, { guitar: I }), Ve(o.current, I, "Kitararaita");
  }
  function _t(I) {
    X(I), Ae(J, { vocals: I }), Ve(u.current, I, "Lauluraita");
  }
  return _.useEffect(() => {
    const I = () => {
      document.hidden && ge();
    };
    return document.addEventListener("visibilitychange", I), () => {
      document.removeEventListener("visibilitychange", I), c.current++, i.current?.pause(), o.current?.pause(), u.current?.pause(), ee.current?.close(), Fe();
    };
  }, []), _.useEffect(() => {
    if (!cn) return;
    const I = x.current, fe = () => {
      I.reset(), document.hidden && h.current && (j.current = !0);
    };
    document.addEventListener("visibilitychange", fe);
    const se = Qy(), ue = () => {
      se?.state === "interrupted" && h.current && (j.current = !0);
    };
    se?.addEventListener?.("statechange", ue);
    const he = setInterval(() => {
      const xe = h.current;
      if (!xe || document.hidden || xe.context.state !== "running" || y.current) {
        I.reset();
        return;
      }
      I.sample(xe.context.currentTime, performance.now()), !(!xe.player.playing || I.status(_y) !== "stalled") && (v.current = !0, ie(xe.player.pause()), V(!1), ae("Ääni pysähtyi (esimerkiksi näytön lukituksen jälkeen). Paina Soita jatkaaksesi samasta kohdasta."));
    }, 250);
    return () => {
      clearInterval(he), document.removeEventListener("visibilitychange", fe), se?.removeEventListener?.("statechange", ue);
    };
  }, []), _.useEffect(() => {
    Ae();
  }, [B]), _.useEffect(() => {
    h.current?.player.setLoop(re);
  }, [re]), _.useEffect(() => {
    if (!cn || !P) return;
    let I = 0, fe = "", se = 0;
    const ue = () => {
      const he = h.current?.player;
      if (he?.playing) {
        const xe = he.audiblePosition(), Oe = Tu(xe, B), tt = `${Oe.sectionIndex}:${Oe.barIndex}:${Oe.beat}`, vt = performance.now();
        (tt !== fe || vt - se > 250) && (fe = tt, se = vt, ie(xe));
      }
      I = requestAnimationFrame(ue);
    };
    return I = requestAnimationFrame(ue), () => cancelAnimationFrame(I);
  }, [P, B]), /* @__PURE__ */ a.jsxs("section", { className: "song-journey", "aria-labelledby": "song-journey-title", children: [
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
          value: B,
          onChange: (I) => Se(I.target.value),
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
          at();
        }, children: P ? "■ Tauko" : A === "ladataan" || A === "puretaan" ? "■ Peruuta lataus" : "▶ Soita kappale" }),
        /* @__PURE__ */ a.jsx(
          "input",
          {
            type: "range",
            "aria-label": "Siirry kappaleessa",
            min: 0,
            max: be > 0 ? be : 1,
            step: 0.1,
            value: Math.min(U, be > 0 ? be : 1),
            disabled: be <= 0,
            onChange: (I) => $e(Number(I.target.value))
          }
        ),
        /* @__PURE__ */ a.jsxs("output", { "aria-live": "off", className: "song-time", children: [
          Zf(U),
          " / ",
          Zf(be)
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
              onChange: (I) => K(I.target.checked)
            }
          ),
          " Soita looppina"
        ] }),
        /* @__PURE__ */ a.jsxs("label", { className: "song-volume", "data-volume-mode": w, children: [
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
      ke && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: ke }),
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
        E && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          " ",
          /* @__PURE__ */ a.jsx("a", { href: Wy(), children: "Käytä vanhaa soitinta" }),
          "."
        ] })
      ] }),
      S && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: S }),
      cn && H && /* @__PURE__ */ a.jsx("p", { className: "tools-note song-load-wait", role: "status", children: "Ladataan valittua kohtaa…" }),
      cn && /* @__PURE__ */ a.jsx(Ky, { state: A, read: () => {
        const I = h.current?.player;
        return I instanceof Ql ? { status: I.downloadStatus, state: I.state } : null;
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
              I.currentTarget !== i.current || I.currentTarget.loop || (m.current = null, o.current?.pause(), u.current?.pause(), V(!1), ie(I.currentTarget.duration));
            },
            onPause: (I) => {
              I.currentTarget === i.current && V(!1);
            },
            onError: () => ae($.label + ": säestysraita puuttuu. Pura kyseisen version ZIP-paketti projektin juureen.")
          },
          B + "-backing"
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
          B + "-guitar"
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
          B + "-vocals"
        )
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-chart-collapse", open: de, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), ce((fe) => !fe);
      }, children: "Soinnut ja sanat" }),
      /* @__PURE__ */ a.jsx(ay, { version: B, position: U, loop: re, onSeek: $e })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { className: "song-scales-collapse", open: Q, children: [
      /* @__PURE__ */ a.jsx("summary", { onClick: (I) => {
        I.preventDefault(), le((fe) => !fe);
      }, children: "Skaalat ja moodit" }),
      /* @__PURE__ */ a.jsx(cy, { open: Q })
    ] })
  ] });
}
const pu = {
  off: "Mikrofoni ei ole käytössä.",
  requesting: "Pyydetään mikrofonilupaa… Hyväksy selaimen kysymys.",
  silent: "Mikrofoni kuuntelee, mutta ääntä ei kuulu.",
  noise: "Ääntä kuuluu, mutta säveltä ei tunnisteta.",
  untuned: "Sävel kuuluu, mutta vire on liian kaukana lähimmästä sävelestä.",
  pitch: "Sävel tunnistettu.",
  error: "Mikrofoni ei toimi."
}, Da = (r, i = 1) => r.toFixed(i).replace(".", ",").replace("-", "−"), Xh = (r) => {
  const i = Math.round(r);
  return (i > 0 ? "+" : i < 0 ? "−" : "±") + Math.abs(i);
}, vu = (r) => r ? r.label || "Järjestelmän oletustulo" : "";
function qy(r, i, o, u) {
  if (u) return ["Signaali on liian voimakas ja leikkautuu. Laske äänikortin gain-säädintä, kunnes mittari ei käy täydessä."];
  switch (r) {
    case "silent":
      return [
        "Soita yksi kieli selvästi ja katso, liikkuuko äänitason mittari.",
        `Tarkista äänitulo: nyt käytössä ${vu(o)}. Vaihda laite Mikrofonin asetuksista.`,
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
function Zh({ frame: r, threshold: i }) {
  const o = r?.rms ?? 0, u = vr(o), c = (r?.peak ?? 0) >= 0.98 ? "clip" : o >= i ? "over" : "under";
  return /* @__PURE__ */ a.jsxs(
    "div",
    {
      className: `meter ${c}`,
      role: "meter",
      "aria-label": "Äänitaso",
      "aria-valuemin": -60,
      "aria-valuemax": 0,
      "aria-valuenow": Math.round(Math.max(-60, u)),
      "aria-valuetext": `${Da(Math.max(-60, u), 0)} desibeliä${o >= i ? ", yli äänikynnyksen" : ", alle äänikynnyksen"}`,
      children: [
        /* @__PURE__ */ a.jsx("div", { className: "meter-fill", style: { width: `${Nf(o) * 100}%` } }),
        /* @__PURE__ */ a.jsx("div", { className: "meter-threshold", style: { left: `${Nf(i) * 100}%` }, title: "Äänikynnys" })
      ]
    }
  );
}
function eg({ mic: r, frame: i, heard: o, s: u, now: c }) {
  const f = Rh(r.phase, i), m = o && c - o.at < 1500 ? o : null, h = f === "pitch" || f === "untuned" || m ? m ? `Kuulen: ${ze(m.midi, u.flats, !0)} · ${Xh(m.cents)} senttiä${m.tuned ? "" : " · viritä"}` : "Kuulen sävelen" : f === "noise" ? "Ääntä kuuluu, sävel ei vielä selvä" : f === "silent" ? "Kuuntelen… soita sävel" : pu[f];
  return /* @__PURE__ */ a.jsxs("div", { className: `mic-live ${f}`, children: [
    /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
    /* @__PURE__ */ a.jsx("span", { className: "mic-live-text", "data-testid": "mic-live", children: h }),
    r.phase === "on" && /* @__PURE__ */ a.jsx(Zh, { frame: i, threshold: u.minRms })
  ] });
}
function tg({ mic: r, frame: i, heard: o, accepted: u, now: c, s: f, change: m, devices: h, locked: k, calibrating: x, calibration: v, onTest: y, onStop: j, onCalibrate: S }) {
  const b = _.useId(), E = Rh(r.phase, i), N = r.purpose === "test" && r.phase !== "off" && r.phase !== "error", A = r.phase === "on", D = o && c - o.at < 1500 ? o : null, H = D && (E === "pitch" || E === "untuned"), z = A && (i?.peak ?? 0) >= 0.98, B = r.phase === "error" ? [] : qy(E, f, r.info, z), Z = !f.device || h.some((P) => P.deviceId === f.device), $ = (P, V) => m({ ...f, [P]: V });
  return /* @__PURE__ */ a.jsxs("section", { className: "mic-panel", "aria-labelledby": `${b}-title`, children: [
    /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
      /* @__PURE__ */ a.jsx("h2", { id: `${b}-title`, children: "Mikrofoni" }),
      /* @__PURE__ */ a.jsx("span", { children: f.input === "mic" ? "Valittu vastaustavaksi" : "Ei tarvita otelautavastauksissa" })
    ] }),
    /* @__PURE__ */ a.jsxs("p", { className: `mic-state ${E}`, "data-testid": "mic-state", "data-reading": E, children: [
      /* @__PURE__ */ a.jsx("span", { className: "mic-dot", "aria-hidden": "true" }),
      r.phase === "error" ? r.error : pu[E],
      E === "pitch" && D ? ` ${ze(D.midi, f.flats, !0)}.` : ""
    ] }),
    /* @__PURE__ */ a.jsx("p", { className: "sr-only", role: "status", "aria-live": "polite", children: r.phase === "on" ? `Mikrofoni kuuntelee: ${vu(r.info)}.` : r.phase === "error" ? r.error : pu[r.phase] }),
    r.phase === "off" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Testi näyttää, kuuleeko selain kitarasi ja tunnistuuko sävel. Ääni käsitellään vain tässä selaimessa: sitä ei tallenneta eikä lähetetä. Testi ei vaikuta harjoitustuloksiin." }),
    A && /* @__PURE__ */ a.jsxs("dl", { className: "mic-readout", children: [
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitulo" }),
        /* @__PURE__ */ a.jsxs("dd", { "data-testid": "mic-device", children: [
          vu(r.info),
          r.info && r.info.channels > 1 ? ` · kanava ${(i?.channel ?? 0) + 1}/${r.info.channels}` : "",
          r.info?.fallback ? " · valittua laitetta ei löytynyt, käytössä oletustulo" : ""
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Äänitaso" }),
        /* @__PURE__ */ a.jsxs("dd", { children: [
          /* @__PURE__ */ a.jsx(Zh, { frame: i, threshold: f.minRms }),
          /* @__PURE__ */ a.jsxs("span", { className: "meter-value", "data-testid": "mic-level", children: [
            Da(Math.max(-60, vr(i?.rms ?? 0)), 0),
            " dB"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: H ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Sävel" }),
        /* @__PURE__ */ a.jsx("dd", { className: "mic-note", "data-testid": "mic-note", children: D ? ze(D.midi, f.flats, !0) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: H ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Taajuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-frequency", children: D ? `${Da(D.frequency)} Hz` : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: H ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Vire" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-cents", children: D ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          Xh(D.cents),
          " senttiä",
          /* @__PURE__ */ a.jsx("span", { className: `cents ${D.tuned ? "in" : "out"}`, "aria-hidden": "true", children: /* @__PURE__ */ a.jsx("span", { style: { left: `${50 + Math.max(-50, Math.min(50, D.cents))}%` } }) })
        ] }) : "–" })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: H ? "" : "stale", children: [
        /* @__PURE__ */ a.jsx("dt", { children: "Tunnistuksen varmuus" }),
        /* @__PURE__ */ a.jsx("dd", { "data-testid": "mic-clarity", children: D ? `${Math.round(D.clarity * 100)} %` : i?.clarity !== void 0 && E === "noise" ? `${Math.round(i.clarity * 100)} % · alle rajan ${Math.round(f.clarity * 100)} %` : "–" })
      ] })
    ] }),
    A && u && c - u.timestamp < 4e3 && /* @__PURE__ */ a.jsxs("p", { className: "mic-accepted", "data-testid": "mic-accepted", children: [
      "Vakaa sävel ",
      ze(u.midi, f.flats, !0),
      " kelpaisi vastaukseksi."
    ] }),
    B.length > 0 && A && /* @__PURE__ */ a.jsx("ul", { className: "mic-advice", children: B.map((P) => /* @__PURE__ */ a.jsx("li", { children: P }, P)) }),
    r.phase === "error" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Voit harjoitella ilman mikrofonia valitsemalla vastaustavaksi otelaudan." }),
    v && /* @__PURE__ */ a.jsx("p", { className: "tools-note", role: "status", children: v }),
    /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
      N ? /* @__PURE__ */ a.jsx("button", { type: "button", onClick: j, children: "Lopeta testi" }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: f.input === "mic" && r.phase !== "on" ? "primary" : "", disabled: k, onClick: y, children: "Testaa mikrofoni" }),
      N && A && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: x, onClick: S, children: x ? "Mitataan… ole hiljaa" : "Mittaa taustakohina" })
    ] }),
    k && r.purpose !== "test" && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Mikrofonitesti on käytettävissä, kun harjoitus ei ole käynnissä." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Mikrofonin asetukset" }),
      /* @__PURE__ */ a.jsxs("fieldset", { className: "plain", disabled: k, children: [
        /* @__PURE__ */ a.jsxs("div", { className: "settings-grid", children: [
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsx("label", { htmlFor: `${b}-device`, children: "Äänitulo" }),
            /* @__PURE__ */ a.jsxs("select", { id: `${b}-device`, value: f.device, onChange: (P) => $("device", P.target.value), children: [
              /* @__PURE__ */ a.jsx("option", { value: "", children: "Järjestelmän oletustulo" }),
              !Z && /* @__PURE__ */ a.jsx("option", { value: f.device, children: "Aiemmin valittu laite" }),
              h.map((P, V) => /* @__PURE__ */ a.jsx("option", { value: P.deviceId, children: P.label || `Äänitulo ${V + 1}` }, P.deviceId))
            ] })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-rms`, children: [
              "Äänikynnys · ",
              Da(vr(f.minRms), 0),
              " dB"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-rms`, type: "range", min: "0.001", max: "0.15", step: "0.001", value: f.minRms, onChange: (P) => $("minRms", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-clarity`, children: [
              "Varmuuskynnys · ",
              Math.round(f.clarity * 100),
              " %"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-clarity`, type: "range", min: "0.85", max: "0.99", step: "0.01", value: f.clarity, onChange: (P) => $("clarity", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-stability`, children: [
              "Vakaa sävel vähintään · ",
              f.stability,
              " ms"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-stability`, type: "range", min: "120", max: "800", step: "20", value: f.stability, onChange: (P) => $("stability", Number(P.target.value)) })
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "field", children: [
            /* @__PURE__ */ a.jsxs("label", { htmlFor: `${b}-cents`, children: [
              "Vireen toleranssi · ±",
              f.cents,
              " senttiä"
            ] }),
            /* @__PURE__ */ a.jsx("input", { id: `${b}-cents`, type: "range", min: "10", max: "45", step: "1", value: f.cents, onChange: (P) => $("cents", Number(P.target.value)) })
          ] })
        ] }),
        /* @__PURE__ */ a.jsxs("p", { className: "tools-note", children: [
          h.length ? "Valitse äänikortin soitintulo, jos kitara on kytketty siihen." : "Laitteet näkyvät luettelossa, kun olet sallinut mikrofonin kerran.",
          " Oletusarvot sopivat useimmille. Jos hiljaiset sävelet eivät rekisteröidy, laske äänikynnystä. Jos taustamelu häiritsee, mittaa taustakohina testin aikana."
        ] })
      ] })
    ] })
  ] });
}
const ng = (r) => r.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[r.scale]) : Pi[r.mode === "caged" ? "maj" : r.chord].tones, qf = (r, i) => ng(r).find(([o]) => o === i)?.[1], qh = (r) => r.mode === "scale" || r.mode === "chord" || r.mode === "caged", ig = (r) => r.direction === "up" ? "ylöspäin" : "alaspäin";
function rg(r, i) {
  return i.choices === "note" ? "Valitse sävelnimi." : i.choices === "degree" ? "Valitse aste." : r.input === "mic" ? "Soita sävel kitaralla. Mikrofoni kuulee sävelkorkeuden, ei kieltä tai nauhaa." : "Napauta oikeaa kohtaa otelaudalla.";
}
function sg(r, i, o, u, c) {
  return i.choices === "degree" ? `Oikein! ${us(r.root, i.interval, i.degree)} on ${i.degree}. aste.` : qh(r) ? `Oikein! ${i.degree}. aste on ${us(r.root, i.interval, i.degree)}.` : r.mode === "interval" ? `Oikein! ${ze(i.reference, r.flats, !0)} → ${i.name} on ${cs[i.interval]} ${ig(i)}.` : r.mode === "notes" ? o === "board" && c ? `Oikein! ${ze(c.midi, r.flats)} on ${nh[c.string]}: ${Li(c.fret)}.` : `Oikein! Soitit sävelen ${ze(u, r.flats, !0)}.` : `Oikein! Sävel oli ${i.name}.`;
}
function ag(r, i, o, u, c) {
  if (o === "note") return `Ei ${ze(u, r.flats)}. Kuuntele uudelleen ja yritä vielä.`;
  if (o === "degree") return `Ei ${qf(r, u) ?? "?"}. aste. Yritä uudelleen tai pyydä vihje.`;
  if (!c) return "Vastaus ei osunut. Yritä uudelleen.";
  const f = Ye(c.midi) === Ye(i.midi);
  if (r.mode === "notes")
    return c.string !== i.position.string ? `Tuo on ${tn[c.string]}-kieli. Etsi sävel ${gu[i.position.string]}.` : f ? `Oikea sävelnimi, mutta eri oktaavi. Etsi ${i.name}.` : `Tuo on ${ze(c.midi, r.flats)}. Etsi ${i.name}.`;
  if (qh(r)) {
    const m = Ye(c.midi - r.root), h = qf(r, m), k = r.mode === "scale" ? "asteikkoon" : "sointuun";
    return h ? f && i.check === "pitch" && c.midi !== i.midi ? `Oikea aste, mutta eri oktaavi. Etsi ${i.name}.` : f ? `Oikea sävel, mutta ${r.mode === "caged" ? "muodon" : r.box ? "boksin" : "harjoitusalueen"} ulkopuolelta. Etsi ${i.degree}. aste sen sisältä.` : `Tuo on ${us(r.root, m, h)} eli ${h}. aste. Etsi ${i.degree}. aste.` : `Tuo on ${ze(c.midi, r.flats)}, joka ei kuulu ${k}. Etsi ${i.degree}. aste.`;
  }
  return f ? "Oikea sävelnimi, mutta eri oktaavi. Kuuntele uudelleen." : `Tuo on ${ze(c.midi, r.flats, !0)}. Kuuntele uudelleen ja etsi oikea sävel.`;
}
function og(r, i, o) {
  const u = ze(o, r.flats, !0);
  return Ye(o) === Ye(i.midi) ? `Kuulin sävelen ${u}: oikea sävelnimi, mutta eri oktaavi. Soita uudelleen. Tätä ei kirjattu virheeksi.` : `Kuulin sävelen ${u}. Se ei vastaa tehtävää. Vaimenna kielet ja soita uudelleen. Tätä ei kirjattu virheeksi.`;
}
function em(r, i = !1) {
  const o = r.split(":"), u = (m) => Number(o[m]), c = (...m) => m.every((h) => Number.isInteger(u(h))), f = (m, h) => tn[m] ? `${tn[m]}-kieli, ${Li(h)}` : null;
  switch (o[0]) {
    case "notes":
      return c(1, 2) ? f(u(1), u(2)) : null;
    case "ear-note":
      return c(1) ? `Kuultu sävel ${ze(u(1), i)}${o[2] === "ref" ? " (vertailusävelen kanssa)" : ""}` : null;
    case "repeat":
      return o.length === 2 && c(1) ? `Kuule ja toista: ${ze(u(1), i, !0)}` : c(1, 2) && f(u(1), u(2)) ? `Kuule ja toista: ${f(u(1), u(2))}` : null;
    case "interval":
      return c(1) && cs[u(1)] ? `${cs[u(1)]} ${o[2] === "up" ? "ylöspäin" : "alaspäin"}` : null;
    case "chord": {
      const m = o[2];
      if (!c(1, 3) || !Pi[m]) return null;
      const h = Pi[m].tones.find(([k]) => k === u(3))?.[1];
      return h ? `${ih(u(1), m)}: ${h}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
    }
    case "scale": {
      const m = Ke.SCALES[o[2]];
      if (!c(1) || !m) return null;
      const h = `${ci(u(1))}-${m.name}`;
      if (o.length === 5 && c(3)) {
        const k = Ke.scaleNotes(m).find(([x]) => x === u(3))?.[1];
        return k ? `${h}: ${k}. aste${o[4] === "degree" ? " (asteen tunnistus)" : ""}` : null;
      }
      return c(3, 4) && f(u(3), u(4)) ? `${h}: ${f(u(3), u(4))}` : null;
    }
    case "caged": {
      if (!c(1) || !"CAGED".includes(o[2] ?? "?")) return null;
      const m = `${ci(u(1))}-duuri, ${o[2]}-muoto`;
      if (o.length === 4 && c(3)) {
        const h = Pi.maj.tones.find(([k]) => k === u(3))?.[1];
        return h ? `${m}: ${h}. aste` : null;
      }
      return c(3, 4) && f(u(3), u(4)) ? `${m}: ${f(u(3), u(4))}` : null;
    }
    default:
      return null;
  }
}
function eh(r) {
  return Object.entries(r).flatMap(([i, o]) => {
    const [u, c, f, ...m] = i.split(":");
    return !m.length || !["solo", "guided"].includes(f) ? [] : [{ key: i, input: u, check: c, guided: f === "guided", item: m.join(":"), mode: m[0], stat: o }];
  });
}
const ku = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", lg = { mic: "mikrofoni", board: "otelauta", note: "sävelnimet", degree: "asteet" };
function ug(r) {
  const i = r.solo === void 0 ? `${r.first}/${r.count} heti oikein` : r.solo ? `itsenäisesti ${r.soloFirst ?? 0}/${r.solo} heti oikein${r.count > r.solo ? ` · ${r.count - r.solo} vihjeen kanssa` : ""}` : `${r.count} vastausta vihjeen kanssa`;
  return `${new Date(r.at).toLocaleString("fi-FI", { dateStyle: "short", timeStyle: "short" })} · ${cr(r.mode)}${r.hints ? ` · ${Ua[r.hints].title}` : ""} · ${i} · keskimäärin ${ku(r.ms / Math.max(1, r.count))}${r.complete ? "" : " · keskeytetty"}`;
}
function tm(r, i) {
  const o = new Blob([JSON.stringify(i, null, 2)], { type: "application/json" }), u = URL.createObjectURL(o), c = document.createElement("a");
  c.href = u, c.download = r, c.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
function nm({ store: r, warning: i = !1 }) {
  const o = r.unconfirmedResults;
  return o.length ? /* @__PURE__ */ a.jsxs("div", { children: [
    i && /* @__PURE__ */ a.jsx("p", { role: "status", children: r.warning }),
    /* @__PURE__ */ a.jsxs("p", { children: [
      o.length,
      " vahvistamatonta vastausta on tämän sivun muistissa. Ne eivät sisälly varmuuskopioon."
    ] }),
    /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => tm(
      "musiikin-kartta-vahvistamattomat-vastaukset.json",
      { type: "vahvistamattomat-harjoitusvastaukset", results: o }
    ), children: "Lataa vahvistamattomat vastaukset" })
  ] }) : null;
}
function cg({ store: r, s: i, locked: o, changed: u }) {
  const [c, f] = _.useState(""), m = _.useRef(null), { recent: h, sessions: k, stats: x } = r.data, v = Ri(i), y = fh(i), j = [...new Set(h.map((A) => A.mode))].map((A) => {
    const D = h.filter((H) => H.mode === A);
    return { mode: A, ...iu(D), last: Math.max(...D.map((H) => H.at)) };
  }).sort((A, D) => D.last - A.last), S = eh(x).filter((A) => !A.guided && A.mode === i.mode && A.input === v && A.check === y && A.stat.attempts >= 3).map((A) => ({ ...A, score: wu(A.stat), text: em(A.item, i.flats) })).filter((A) => A.text && A.score < 0.8).sort((A, D) => A.score - D.score).slice(0, 5), b = eh(x).reduce((A, D) => A + D.stat.attempts, 0);
  async function E(A) {
    if (A)
      try {
        const D = await A.text();
        if (b && !window.confirm("Varmuuskopio korvaa tämän selaimen nykyiset harjoitustulokset ja asetukset. Jatketaanko?")) return;
        await r.restore(D), f(r.warning ? "" : "Varmuuskopio palautettu."), u();
      } catch {
        f("Tiedostoa ei voitu lukea. Valitse tästä harjoittelijasta ladattu varmuuskopio.");
      } finally {
        m.current && (m.current.value = "");
      }
  }
  async function N() {
    window.confirm("Poistetaanko kaikki harjoitustulokset ja tilastot tästä selaimesta? Asetukset säilyvät. Tätä ei voi perua.") && (await r.clearProgress(), f(r.warning ? "" : "Harjoitustulokset poistettu."), u());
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
        /* @__PURE__ */ a.jsx("tbody", { children: j.map((A) => /* @__PURE__ */ a.jsxs("tr", { children: [
          /* @__PURE__ */ a.jsx("th", { scope: "row", children: cr(A.mode) }),
          /* @__PURE__ */ a.jsx("td", { children: A.count }),
          /* @__PURE__ */ a.jsx("td", { children: A.solo ? `${A.soloFirst}/${A.solo} · ${Math.round(A.soloFirst / A.solo * 100)} %` : "–" }),
          /* @__PURE__ */ a.jsx("td", { children: A.guided }),
          /* @__PURE__ */ a.jsx("td", { children: ku(A.ms / A.count) })
        ] }, A.mode)) })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsx("h3", { children: "Seuraavaksi" }),
    S.length ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Nämä kohteet ovat harjoituksessa ",
        cr(i.mode),
        " vielä epävarmoja. Kun asetus ”Kysy useammin heikkoja kohteita” on päällä, ne tulevat vastaan muita useammin."
      ] }),
      /* @__PURE__ */ a.jsx("ul", { children: S.map((A) => /* @__PURE__ */ a.jsxs("li", { children: [
        A.text,
        " · viime aikoina ",
        Math.round(hs(A.stat) * 100),
        " % heti oikein · ",
        ku(ms(A.stat))
      ] }, A.key)) })
    ] }) : /* @__PURE__ */ a.jsx("p", { children: b ? `Harjoituksessa ${cr(i.mode)} ei ole vielä kohteita, joista olisi vähintään kolme itsenäistä vastausta ja jotka olisivat epävarmoja. Jatka samalla alueella tai laajenna sitä.` : "Aloita otelaudan sävelistä nauhoilla 0–5. Laajenna aluetta, kun sävelet löytyvät varmasti." }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Otelaudan sävelten osaamiskartta" }),
      /* @__PURE__ */ a.jsxs("p", { children: [
        "Kartta näyttää harjoituksen Otelaudan sävelet itsenäiset vastaukset nykyisellä vastaustavalla (",
        lg[i.input],
        ") ja tarkistuksella (",
        i.check === "class" ? "sävelnimi" : "tarkka sävelkorkeus",
        "). Mikrofonivastaus kertoo, että soitit oikean sävelen, ei sitä, miltä kieleltä."
      ] }),
      /* @__PURE__ */ a.jsx("p", { children: "Luku on osaamisarvio 0–100: heti oikein -osuus (65 %) ja nopeus (35 %), viimeisimmät vastaukset painottuvat. · = ei vastauksia, ? = alle kolme vastausta. Vihreä vähintään 80, violetti vähintään 50, ruskea alle 50." }),
      /* @__PURE__ */ a.jsx(xv, { area: { strings: i.strings, min: i.min, max: i.max, fixed: "" }, stats: x, input: i.input, check: i.check, flats: i.flats })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Viimeisimmät harjoituskerrat" }),
      k.length ? /* @__PURE__ */ a.jsx("ul", { children: k.slice(-10).reverse().map((A) => /* @__PURE__ */ a.jsx("li", { children: ug(A) }, A.id)) }) : /* @__PURE__ */ a.jsx("p", { children: "Ensimmäisen vastauksen jälkeen harjoituskerta näkyy tässä." })
    ] }),
    /* @__PURE__ */ a.jsxs("details", { children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Varmuuskopio ja tietojen poisto" }),
      /* @__PURE__ */ a.jsx("p", { children: "Varmuuskopio sisältää näkyvät tallennetut tulokset ja asetukset. Tarkista alla oleva tallennusvaroitus ennen varmuuskopiointia." }),
      /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: r.loading, onClick: () => tm("musiikin-kartta-harjoittelu.json", r.data), children: "Lataa varmuuskopio" }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => m.current?.click(), children: "Palauta varmuuskopio" }),
        /* @__PURE__ */ a.jsx("input", { ref: m, type: "file", accept: "application/json,.json", hidden: !0, "aria-label": "Varmuuskopiotiedosto", onChange: (A) => {
          E(A.target.files?.[0]);
        } }),
        /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o || !b, onClick: N, children: "Poista harjoitustulokset" })
      ] }),
      c && /* @__PURE__ */ a.jsx("p", { role: "status", children: c })
    ] }),
    r.warning && /* @__PURE__ */ a.jsx("p", { role: "status", className: "error", children: r.warning }),
    r.warning && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: o, onClick: () => {
      r.retryStorage();
    }, children: "Tarkista selaintallennus uudelleen" }),
    /* @__PURE__ */ a.jsx(nm, { store: r })
  ] });
}
function dg() {
  try {
    return new ff(localStorage, navigator.locks);
  } catch {
    return new ff();
  }
}
const th = (r) => ({ minRms: r.minRms, minClarity: r.clarity, stabilityMs: r.stability, centsTolerance: r.cents }), fg = (r) => (r / 1e3).toFixed(1).replace(".", ",") + " s", hg = [0, 2, 4, 5, 7, 9, 11];
function mg(r) {
  return r.mode === "notes" ? ["book/osa-5.html#otelauta", "Otelauta ja oktaavimuodot"] : r.mode === "caged" ? ["book/osa-6.html#caged", "CAGED"] : r.mode === "chord" ? r.chord === "dom7" ? ["book/osa-10.html#septimisoinnut", "Septimisoinnut"] : ["book/osa-3.html#harmoninen-kentta", "Harmoninen kenttä"] : r.mode === "scale" ? ["mp", "majp"].includes(r.scale) ? ["book/osa-8.html#pentatoniikka", "Pentatoniikka"] : ["book/osa-11.html#moodit", "Moodit käytännössä"] : ["book/osa-7.html#intervallit", "Asteet ja intervallit korvalla"];
}
function pg() {
  const [r] = _.useState(dg), [i, o] = _.useState(() => uf(location.search, r.data.settings)), [, u] = _.useReducer((R) => R + 1, 0);
  _.useEffect(() => {
    let R = !0;
    const pe = r.subscribe(u);
    return r.ready.then(() => {
      R && o(uf(location.search, r.data.settings));
    }), () => {
      R = !1, pe();
    };
  }, [r]);
  const c = _.useRef(null), f = _.useRef(new Ek()), m = _.useRef(new ks()), h = _.useRef(0), k = _.useRef(), x = _.useRef(), v = _.useRef(null), y = _.useRef(0), j = _.useRef(null), S = _.useRef(i);
  S.current = i;
  const [b, E] = _.useState({ phase: "off", purpose: "none" }), N = _.useRef(b), A = (R) => {
    N.current = R, E(R);
  }, [D, H] = _.useState(null), [z, B] = _.useState(null), [Z, $] = _.useState(null), [P, V] = _.useState(0), [G, me] = _.useState([]), [Te, X] = _.useState(!1), [re, K] = _.useState(!1), [de, ce] = _.useState(""), [Q, le] = _.useState("info"), [J, T] = _.useState(""), [w, ee] = _.useState(0), [ke, _e] = _.useState([]), [U, ie] = _.useState([]), [be, De] = _.useState(null), [ne, ae] = _.useState(!1), [oe, we] = _.useState(""), [Ae, ye] = _.useState(""), [ge, Se] = _.useState(() => {
    const R = new URLSearchParams(location.search);
    return R.has("tila") || R.has("vanha") ? "legacy" : Vh(R.get("kappale")) ? "songs" : Av(R.get("polku"));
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
    Se(null), Pe(!1);
    const R = new URL(location.href);
    R.searchParams.delete("polku"), R.searchParams.delete("harjoitus"), history.replaceState(history.state, "", R.pathname + R.search + R.hash);
  }
  const Je = () => {
    lk().then(me).catch(() => {
    });
  };
  function st() {
    clearTimeout(x.current), v.current = null, ae(!1);
  }
  function Ot() {
    H(null), B(null), $(null);
  }
  function at() {
    f.current.stop(), st(), A({ phase: "off", purpose: "none" }), Ot();
  }
  async function Ve(R) {
    if (f.current.active && N.current.phase === "on")
      return st(), A({ ...N.current, purpose: R }), f.current.rearm(), !0;
    A({ phase: "requesting", purpose: R }), Ot();
    try {
      const pe = await f.current.start(S.current.device, {
        ...th(S.current),
        onFrame: (Ze) => fe.current.frame(Ze),
        onStableNote: (Ze) => fe.current.stable(Ze)
      }, () => fe.current.lost());
      return pe ? (A({ phase: "on", purpose: R, info: pe }), Je(), !0) : !1;
    } catch (pe) {
      return A({ phase: "error", purpose: "none", error: Sk(pe) }), !1;
    }
  }
  function nt(R) {
    v.current?.push(R.rms);
    const pe = performance.now();
    pe - y.current < 66 || (y.current = pe, H(R), V(pe), R.midi !== void 0 && R.frequency !== void 0 && B({ midi: R.midi, frequency: R.frequency, cents: R.cents ?? 0, clarity: R.clarity ?? 0, tuned: R.status === "pitch", at: pe }));
  }
  function _t(R) {
    N.current.purpose === "test" ? $(R) : N.current.purpose === "round" && Bt(R.midi, "mic", void 0, R.heldMs);
  }
  function I() {
    const R = N.current.purpose === "round";
    st(), Ot(), A({ phase: "error", purpose: "none", error: "Äänitulo katkesi. Kytke mikrofoni tai äänikortti takaisin ja yritä uudelleen." });
    const pe = c.current;
    R && pe && ["active", "feedback", "paused"].includes(pe.phase) && (Oe(), K(!1), pe.pause(), T("Äänitulo katkesi, joten harjoitus on tauolla. Kytke laite takaisin ja jatka, tai lopeta harjoitus."), u());
  }
  const fe = _.useRef({ frame: nt, stable: _t, lost: I });
  fe.current = { frame: nt, stable: _t, lost: I };
  function se(R) {
    const pe = fs(R), Ze = pe.device !== S.current.device;
    r.settings(pe, S.current), S.current = pe, o(pe), T(""), f.current.active && (Ze && N.current.purpose === "test" ? (at(), Ve("test")) : f.current.setOptions(th(pe)));
  }
  function ue(R) {
    ye(""), c.current = null, Pe(!1), Se(R);
  }
  function he() {
    we(""), Ve("test");
  }
  function xe() {
    N.current.phase !== "on" || N.current.purpose !== "test" || (st(), v.current = [], ae(!0), we("Mitataan taustakohinaa kolme sekuntia. Älä soita."), x.current = setTimeout(() => {
      const R = v.current ?? [];
      if (st(), R.length < 10) {
        we("Mittaus ei onnistunut. Yritä uudelleen.");
        return;
      }
      const { threshold: pe, noise: Ze, loud: jt } = Nk(R);
      se({ ...S.current, minRms: pe }), we(`Taustakohina on ${Math.round(vr(Ze))} dB ja äänikynnys nyt ${Math.round(vr(pe))} dB. ${jt ? "Ympäristö on äänekäs: vähennä taustamelua ja mittaa uudelleen." : "Soita yksi sävel ja tarkista, että mittari nousee kynnysviivan yli."}`);
    }, 3e3));
  }
  function Oe() {
    h.current++, clearTimeout(k.current), m.current.stop();
  }
  function tt(R, pe) {
    const Ze = [...R.results], jt = Date.now();
    return (rt, Nt) => {
      const Vn = Nt && new Set(Nt.map((Fi) => Fi.id)), gt = Ze.filter((Fi) => Fi.at > (rt ?? -1) && (!Vn || Vn.has(Fi.id)));
      if (!gt.length) return null;
      const vi = iu(gt);
      return {
        id: R.id,
        mode: R.settings.mode,
        count: vi.count,
        first: vi.first,
        ms: vi.ms,
        solo: vi.solo,
        soloFirst: vi.soloFirst,
        hints: R.settings.hints,
        at: jt,
        complete: pe
      };
    };
  }
  async function vt(R) {
    if (!R.question?.sound.length || R.phase !== "active") return;
    Oe();
    const pe = h.current;
    R.pause(), f.current.pause(), K(!0), le("info"), ce("Kuuntele…"), u();
    try {
      await m.current.play(R.question.sound);
    } catch {
      pe === h.current && T("Esimerkkiääntä ei voitu soittaa. Tarkista laitteen äänenvoimakkuus ja paina Kuuntele uudelleen.");
    }
    pe !== h.current || c.current !== R || (R.resume(), f.current.resume(), K(!1), ce(""), u());
  }
  async function Et(R) {
    _e([]), ie([]), De(null), T(""), ee(R.hintLevel), f.current.rearm(), le("info"), ce(""), u(), R.question?.sound.length && await vt(R);
  }
  async function Cn() {
    const R = S.current, pe = tu(R);
    if (pe) {
      T(pe);
      return;
    }
    Oe();
    const Ze = h.current;
    if (T(""), we(""), ye(""), ba(R)) {
      X(!0);
      const rt = await Ve("round");
      if (Ze !== h.current) return;
      if (X(!1), !rt) {
        T("Mikrofoni ei käynnistynyt, joten harjoitus ei alkanut. Katso ohje kohdasta Mikrofoni tai vaihda vastaustavaksi otelauta.");
        return;
      }
    } else N.current.phase !== "off" && at();
    const jt = new _v(
      R,
      () => r.data.stats,
      (rt) => {
        r.record(rt, tt(jt, !1));
      }
    );
    try {
      jt.start();
    } catch (rt) {
      N.current.purpose === "round" && at(), T(rt instanceof Error ? rt.message : "Harjoitusta ei voitu aloittaa.");
      return;
    }
    c.current = jt, requestAnimationFrame(() => j.current?.scrollIntoView({ block: "start", behavior: "auto" })), await Et(jt);
  }
  function nn() {
    Oe(), X(!1), at();
  }
  function Bt(R, pe, Ze, jt = 0) {
    const rt = c.current, Nt = rt?.question;
    if (!rt || !Nt || rt.phase !== "active") return;
    const Vn = rt.answer(R, pe, Ze, jt);
    if (Vn !== "ignored") {
      if (Vn === "candidate")
        De(R), le("bad"), ce(og(rt.settings, Nt, R));
      else if (Vn === "wrong")
        Ze ? _e((gt) => [...gt, Ze]) : ie((gt) => [...gt, R]), le("bad"), ce(ag(rt.settings, Nt, pe, R, Ze));
      else if (De(null), le("good"), ce(sg(rt.settings, Nt, pe, R, Ze)), rt.settings.advance) {
        const gt = h.current;
        k.current = setTimeout(() => {
          gt === h.current && Tn();
        }, pe === "mic" ? 1800 : 1400);
      }
      u();
    }
  }
  async function Tn() {
    const R = c.current;
    if (!(!R || R.phase !== "feedback")) {
      Oe();
      try {
        R.next();
      } catch (pe) {
        hi(!1), T(pe instanceof Error ? pe.message : "Seuraavaa kysymystä ei voitu muodostaa.");
        return;
      }
      if (R.phase === "done") {
        hi(!0);
        return;
      }
      await Et(R);
    }
  }
  function hi(R = !1) {
    Oe(), K(!1), X(!1), (N.current.purpose === "round" || N.current.phase === "requesting") && at();
    const pe = c.current, Ze = h.current;
    pe?.stop(), De(null), ee(0), _e([]), ie([]), T("");
    const jt = () => {
      Ze === h.current && (ye(R ? "complete" : "stopped"), le("info"), ce(""), u());
    }, rt = pe && r.session(tt(pe, R));
    rt ? rt.then(jt) : jt();
  }
  function gr() {
    const R = c.current;
    if (!R || !["active", "feedback", "paused"].includes(R.phase)) return;
    Oe(), K(!1), R.pause();
    const pe = N.current.purpose === "round";
    pe && at(), le("info"), ce(`Harjoitus on tauolla.${pe ? " Mikrofoni on suljettu." : ""}`), u();
  }
  async function ys() {
    const R = c.current;
    if (!R || R.phase !== "paused" || re) return;
    Oe();
    const pe = h.current;
    if (T(""), ba(R.settings)) {
      X(!0);
      const Ze = await Ve("round");
      if (pe !== h.current) return;
      if (X(!1), !Ze) {
        T("Mikrofoni ei käynnistynyt. Harjoitus on yhä tauolla.");
        return;
      }
    }
    R.resume(), le("info"), ce(""), u(), R.phase === "active" && (f.current.rearm(), R.question?.sound.length && await vt(R));
  }
  function xr(R) {
    const pe = c.current;
    !pe || pe.phase !== "active" || (pe.useHint(R), ee(R), u());
  }
  const mi = _.useRef({ hidden: () => {
  }, restored: () => {
  } });
  mi.current = {
    hidden: () => {
      const R = c.current;
      R && ["active", "feedback"].includes(R.phase) || re ? gr() : N.current.phase !== "off" && N.current.phase !== "error" && (Oe(), X(!1), at());
    },
    restored: () => {
      X(!1), K(!1), A({ phase: "off", purpose: "none" }), Ot(), u();
    }
  }, _.useEffect(() => {
    Je();
    const R = () => Je();
    navigator.mediaDevices?.addEventListener?.("devicechange", R);
    const pe = () => {
      h.current++, clearTimeout(k.current), clearTimeout(x.current), f.current.stop(), m.current.stop(), wk(), c.current?.pause();
    }, Ze = () => {
      document.hidden && mi.current.hidden();
    }, jt = (rt) => {
      rt.persisted && mi.current.restored();
    };
    return document.addEventListener("visibilitychange", Ze), window.addEventListener("pagehide", pe), window.addEventListener("pageshow", jt), () => {
      pe(), navigator.mediaDevices?.removeEventListener?.("devicechange", R), document.removeEventListener("visibilitychange", Ze), window.removeEventListener("pagehide", pe), window.removeEventListener("pageshow", jt);
    };
  }, []);
  const $i = _.useRef(null), pi = `${c.current?.id}:${c.current?.index}:${c.current?.phase}:${re}`;
  _.useEffect(() => {
    const R = c.current, pe = j.current, Ze = document.activeElement;
    !R || !pe || !(Ze === document.body || pe.contains(Ze)) || (R.phase === "feedback" ? $i.current?.focus({ preventScroll: !0 }) : R.phase === "active" && !re && (Ze === document.body || Ze === $i.current) && pe.querySelector('.practice-board button[tabindex="0"]:not(:disabled), .answer-choices button:not(:disabled)')?.focus({ preventScroll: !0 }));
  }, [pi]);
  const He = c.current, it = !!He && ["active", "paused", "feedback"].includes(He.phase), lt = it ? He.settings : i, kt = it ? He.question : void 0, Ut = !!kt && !!He?.answered, fn = it && He.phase === "paused" && !re && !Ut, Dn = it && He.phase === "active" && !re, jr = it ? null : tu(i), wr = it || Te || r.loading, gs = Oi(lt), Mn = wv(lt), Bn = kt && !Ut ? w : 0, Ii = kt ? bv(lt, kt, Ut ? 2 : Bn) : { marks: [], text: "" }, xs = [...new Map([...Ii.marks, ...Ut ? [] : ke.map((R) => ({ ...R, label: ze(R.midi, lt.flats), kind: "wrong" }))].map((R) => [qe(R), R])).values()], js = it && ba(lt), ws = !!kt && !fn && (kt.choices === "position" || xs.length > 0), At = He ? iu(He.results) : null, Ss = !He || lt.hints !== "fade" ? "" : He.index <= 3 ? " · vastaus näkyy" : He.index <= 6 ? " · apupiste näkyy" : " · ilman vihjettä", Es = He && !it ? He.results.filter((R) => R.errors > 0 || R.hint) : [], [Wa, ft] = mg(lt), zn = /* @__PURE__ */ a.jsxs("div", { className: "intro", children: [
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
    /* @__PURE__ */ a.jsx(Lv, { onSelect: ue })
  ] }) : !it && ge === "scales" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(zk, { onBack: Fe })
  ] }) : !it && ge === "ear" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    $e ? /* @__PURE__ */ a.jsx(Vk, { onBack: We }) : /* @__PURE__ */ a.jsx(Rv, { onBack: Fe, onNotes: Be })
  ] }) : !it && ge === "chords" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(Hk, { onBack: Fe })
  ] }) : !it && ge === "songs" ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx(Zy, { onBack: Fe })
  ] }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    zn,
    gn,
    /* @__PURE__ */ a.jsx("p", { className: "exercise-theory", children: /* @__PURE__ */ a.jsxs("a", { href: Wa, children: [
      "Lue tämän harjoituksen teoria: ",
      ft,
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
      /* @__PURE__ */ a.jsx("strong", { children: cr(lt.mode) }),
      " · ",
      vf(lt)
    ] }) : ge === "legacy" ? /* @__PURE__ */ a.jsx(kf, { s: i, change: se, locked: wr, problem: jr }) : /* @__PURE__ */ a.jsxs("details", { className: "track-settings", children: [
      /* @__PURE__ */ a.jsx("summary", { children: "Muuta harjoituksen asetuksia" }),
      /* @__PURE__ */ a.jsx(kf, { s: i, change: se, locked: wr, problem: jr })
    ] }),
    !it && (ge === "legacy" || ba(i)) && /* @__PURE__ */ a.jsx(
      tg,
      {
        mic: b,
        frame: D,
        heard: z,
        accepted: Z,
        now: P,
        s: i,
        change: se,
        devices: G,
        locked: Te,
        calibrating: ne,
        calibration: oe,
        onTest: he,
        onStop: at,
        onCalibrate: xe
      }
    ),
    /* @__PURE__ */ a.jsxs("section", { className: "session-panel", "aria-labelledby": "session-title", ref: j, onClickCapture: (R) => {
      R.detail > 1 && R.target.closest(".practice-board button, .answer-choices button") && R.stopPropagation();
    }, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "session-top", children: [
        /* @__PURE__ */ a.jsx("h2", { id: "session-title", children: cr(lt.mode) }),
        /* @__PURE__ */ a.jsx("span", { "data-testid": "round-status", children: it ? `Kysymys ${He.index}${He.total ? " / " + He.total : " · vapaa harjoittelu"} · ${Ua[lt.hints].title}${Ss}${He.phase === "paused" && !re ? " · tauolla" : ""}` : Ae === "complete" ? "Kierros valmis" : "Valmis aloittamaan" })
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
              /* @__PURE__ */ a.jsx("dd", { children: fg(At.ms / At.count) })
            ] })
          ] }),
          At.solo === 0 && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Kaikissa vastauksissa oli vihje näkyvissä. Kokeile seuraavaksi tapaa Testaa osaamistasi tai Vähennä vihjeitä." }),
          Es.length > 0 && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            /* @__PURE__ */ a.jsx("p", { children: "Näitä kannattaa kerrata:" }),
            /* @__PURE__ */ a.jsx("ul", { children: [...new Set(Es.map((R) => em(R.item, i.flats)).filter(Boolean))].slice(0, 6).map((R) => /* @__PURE__ */ a.jsx("li", { children: R }, R)) })
          ] })
        ] }) : /* @__PURE__ */ a.jsx("p", { className: "question idle", children: vf(i) }),
        /* @__PURE__ */ a.jsx("div", { className: "action-row", children: Te ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: !0, children: "Avataan mikrofonia…" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: nn, children: "Peru" })
        ] }) : /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: r.loading || !!jr, onClick: () => {
          Cn();
        }, children: He?.results.length ? "Aloita uusi kierros" : "Aloita harjoitus" }) }),
        !He && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Harjoitus ei näytä oikeaa vastausta, ellet valitse tapaa Opettele tai pyydä vihjettä." })
      ] }),
      it && kt && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
        /* @__PURE__ */ a.jsx("p", { className: "question", id: "question", "aria-live": "polite", children: fn ? "Harjoitus on tauolla." : kt.prompt }),
        /* @__PURE__ */ a.jsx("p", { className: "how", "data-testid": "instruction", children: fn ? "Kysymys palaa näkyviin, kun jatkat." : re ? "Kuuntele esimerkki. Vastaa, kun ääni on päättynyt." : rg(lt, kt) }),
        He.hintLevel > 0 && !Ut && /* @__PURE__ */ a.jsx("p", { className: "hint-note", "data-testid": "hint-note", children: lt.hints === "always" ? "Opettelutila: vastaus näkyy, eikä tätä lasketa itsenäiseksi osaamiseksi." : "Vihje käytetty: tämä vastaus tilastoidaan vihjeen kanssa annetuksi." }),
        js && /* @__PURE__ */ a.jsx(eg, { mic: b, frame: D, heard: z, s: lt, now: P }),
        kt.choices === "note" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Sävelnimet", children: (lt.accidentals ? Array.from({ length: 12 }, (R, pe) => pe) : hg).map((R) => /* @__PURE__ */ a.jsx("button", { type: "button", className: U.includes(R) ? "wrong" : Ut && R === kt.midi % 12 ? "right" : "", disabled: !Dn || U.includes(R), onClick: () => Bt(R, "note"), children: ze(R, lt.flats) }, R)) }),
        kt.choices === "degree" && !fn && /* @__PURE__ */ a.jsx("div", { className: "answer-choices", role: "group", "aria-label": "Asteet", children: (lt.mode === "scale" ? Ke.scaleNotes(Ke.SCALES[lt.scale]) : Pi[lt.chord].tones).map(([R, pe]) => /* @__PURE__ */ a.jsx("button", { type: "button", className: U.includes(R) ? "wrong" : Ut && R === kt.interval ? "right" : "", disabled: !Dn || U.includes(R), onClick: () => Bt(R, "degree"), children: pe }, R)) }),
        ws && /* @__PURE__ */ a.jsx(
          di,
          {
            area: Mn,
            marks: xs,
            disabled: !Dn || kt.choices !== "position" || lt.input === "mic",
            onAnswer: (R) => Bt(R.midi, "board", R),
            caption: gs.fixed === "shape" ? `${lt.shape}-muodon alue` : gs.fixed === "box" ? `Boksin ${lt.box} alue` : "Otelauta"
          }
        ),
        !Ut && !fn && Bn > 0 && Ii.text && /* @__PURE__ */ a.jsx("p", { className: "hint-text", "data-testid": "hint-text", children: Ii.text }),
        /* @__PURE__ */ a.jsx("p", { className: `feedback ${Q}`, role: "status", "aria-live": "polite", "data-testid": "feedback", children: de }),
        be !== null && He.phase === "active" && /* @__PURE__ */ a.jsxs("div", { className: "candidate", children: [
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => {
            He.confirmWrong(), De(null), ce("Kirjattu virheeksi. Etsi sävel uudelleen."), u();
          }, children: "Soitin väärän sävelen · kirjaa virhe" }),
          /* @__PURE__ */ a.jsx("span", { className: "tools-note", children: "Jos havainto oli ylä-ääni tai toisen kielen resonanssi, soita vain uudelleen." })
        ] }),
        J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J }),
        /* @__PURE__ */ a.jsxs("div", { className: "action-row", children: [
          He.phase === "feedback" && /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", ref: $i, onClick: () => {
            Tn();
          }, children: He.isLast ? "Näytä kierroksen tulokset" : "Seuraava kysymys" }),
          He.phase === "active" && !Ut && !re && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
            Bn === 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => xr(Math.max(1, He.hintLevel)), children: He.hintLevel ? "Näytä vihje uudelleen" : "Näytä vihje" }),
            Bn === 1 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => xr(2), children: "Näytä vastaus" }),
            Bn > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => ee(0), children: "Piilota vihje" })
          ] }),
          kt.sound.length > 0 && /* @__PURE__ */ a.jsx("button", { type: "button", disabled: !Dn, onClick: () => {
            vt(He);
          }, children: "Kuuntele uudelleen" }),
          He.phase === "paused" && !re ? /* @__PURE__ */ a.jsx("button", { type: "button", className: "primary", disabled: Te, onClick: () => {
            ys();
          }, children: Te ? "Avataan mikrofonia…" : "Jatka harjoitusta" }) : /* @__PURE__ */ a.jsx("button", { type: "button", onClick: gr, children: "Tauko" }),
          /* @__PURE__ */ a.jsx("button", { type: "button", onClick: () => hi(), children: "Lopeta harjoitus" })
        ] }),
        He.phase === "feedback" && lt.advance && /* @__PURE__ */ a.jsx("p", { className: "tools-note", children: "Seuraava kysymys tulee hetken kuluttua itsestään." }),
        /* @__PURE__ */ a.jsx(nm, { store: r, warning: !0 }),
        /* @__PURE__ */ a.jsx("p", { className: "tools-note", "data-testid": "tally", children: At?.count ? `Vastattu ${At.count} · itsenäisesti heti oikein ${At.soloFirst}/${At.solo}${At.guided ? ` · vihjeen kanssa ${At.guided}` : ""}` : "Ei vielä vastattuja kysymyksiä." })
      ] }),
      !it && J && /* @__PURE__ */ a.jsx("p", { className: "error", role: "alert", children: J })
    ] }),
    !it && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
      /* @__PURE__ */ a.jsxs("p", { className: "link-row", children: [
        i.mode === "scale" && /* @__PURE__ */ a.jsx("a", { href: `otelautaharjoittelija.html?toonikka=${encodeURIComponent(Ke.CHROM[i.root])}&asteikko=${i.scale}`, children: "Katso asteikko otelautakartassa" }),
        /* @__PURE__ */ a.jsx("a", { href: lv(i), children: "Linkki tähän harjoitukseen" })
      ] }),
      /* @__PURE__ */ a.jsx(cg, { store: r, s: i, locked: wr, changed: () => {
        const R = fs(r.data.settings);
        S.current = R, o(R), u();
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
Qp.createRoot(document.getElementById("guitar-practice")).render(/* @__PURE__ */ a.jsx(pg, {}));
//# sourceMappingURL=app.js.map
